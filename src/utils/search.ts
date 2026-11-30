import { getCollection } from "astro:content";
import { INSTALLATION_GUIDE_SLUG, languages } from "../data/languages";
import { frameworks } from "../data/frameworks";
import { defaultLang, type Lang } from "../i18n/ui";
import { pick, useTranslations } from "../i18n/utils";
import { CELL_SEPARATOR, type SearchIndex } from "./search-shared";
import { getAllLanguageItems, getFrameworksForLanguage, languageHref } from "./utils";

const NAMED_ENTITIES: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
	nbsp: " ",
	copy: "©",
	rarr: "→",
};

function decodeEntities(text: string): string {
	return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
		if (code[0] !== "#") return NAMED_ENTITIES[code.toLowerCase()] ?? entity;
		const value = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
		return String.fromCodePoint(value);
	});
}

/** Removes the tags of an HTML fragment and returns its readable text on a single line. */
function stripTags(html: string): string {
	return decodeEntities(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

/**
 * Splits an HTML fragment into blocks of text: one per paragraph, list item, quote or table row.
 */
function toBlocks(html: string): string[] {
	const BLOCK_TAGS = "p|li|ul|ol|table|thead|tbody|tr|blockquote|div|br|hr|img";

	return html
		.replace(/<thead\b[\s\S]*?<\/thead>/gi, "") // Column titles ("Type · Description") add noise to the results
		.replace(/<\/t[dh]>/gi, CELL_SEPARATOR)
		.replace(new RegExp(`<\\/?(${BLOCK_TAGS})\\b[^>]*>`, "gi"), "\n")
		.split("\n")
		.map((block) => stripTags(block).replace(/^[\s·]+|[\s·]+$/g, ""))
		.filter(Boolean);
}

/**
 * Splits the rendered HTML of a guide into sections, one per heading.
 * The rendered HTML is used (instead of the Markdown source) so the indexed text is exactly
 * what the visitor reads, including typographic quotes, and the ids match the real headings.
 * Code blocks are skipped because they only add noise to the results.
 */
function splitIntoSections(html: string) {
	const withoutCode = html.replace(/<pre\b[\s\S]*?<\/pre>/gi, "");
	const parts = withoutCode.split(/(<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>)/i);

	const sections: { heading: string; slug: string; blocks: string[] }[] = [];

	for (const part of parts) {
		const heading = part.match(/^<h[1-6]\b([^>]*)>([\s\S]*?)<\/h[1-6]>$/i);

		if (heading) {
			const slug = heading[1].match(/\bid="([^"]*)"/)?.[1] ?? "";
			sections.push({ heading: stripTags(heading[2]), slug, blocks: [] });
			continue;
		}

		sections[sections.length - 1]?.blocks.push(...toBlocks(part));
	}

	return sections;
}

/**
 * Builds the search index of the whole site in one language: every language, tool and framework,
 * their lessons, and the text of their guides (falling back to English when a translation is missing).
 */
export async function buildSearchIndex(lang: Lang): Promise<SearchIndex> {
	const t = useTranslations(lang);
	const docs = await getCollection("docs");
	const index: SearchIndex = { technologies: [], lessons: [], sections: [] };

	for (const item of getAllLanguageItems(languages)) {
		const tech = item.slug;
		const itemFrameworks = getFrameworksForLanguage(frameworks, item.slug);

		index.technologies.push(
			{ name: item.title, href: languageHref(item, lang), icon: item.icon, tech },
			...itemFrameworks.map((framework) => ({
				name: framework.name,
				href: `${languageHref(item, lang)}#frameworks`,
				icon: framework.icon,
				tech,
			})),
		);

		/** Every guide of the language, in the order of its learning paths. */
		const pages = [
			{ slug: INSTALLATION_GUIDE_SLUG, title: t("index.installGuide"), desc: "", course: item.title },
			...item.concepts.map((concept) => ({
				slug: concept.slug,
				title: pick(concept.title, lang),
				desc: pick(concept.desc, lang),
				course: item.title,
			})),
			...itemFrameworks.flatMap((framework) =>
				framework.concepts.map((concept) => ({
					slug: `${framework.slug}/${concept.slug}`,
					title: pick(concept.title, lang),
					desc: pick(concept.desc, lang),
					course: framework.name,
				})),
			),
		];

		for (const { slug, title, desc, course } of pages) {
			const id = `${item.slug}/${slug}`;
			const entry =
				docs.find((doc) => doc.id === `${lang}/${id}`) ?? docs.find((doc) => doc.id === `${defaultLang}/${id}`);
			const html = entry?.rendered?.html;
			if (!html) continue;

			const href = languageHref(item, lang, slug);
			index.lessons.push({ title, desc, href, course, tech });
			index.sections.push(
				...splitIntoSections(html).map((section) => ({ page: `${course} — ${title}`, href, tech, ...section })),
			);
		}
	}

	return index;
}
