import { INSTALLATION_GUIDE_SLUG, languages } from "../data/languages";
import { frameworks } from "../data/frameworks";
import type { Lang } from "../i18n/ui";
import { localizePath, normalizePath, pick, stripLang, useTranslations } from "../i18n/utils";
import { ABOUT_SLUG, TECHNOLOGIES_SLUG, getAllLanguageItems } from "./utils";

/** `short` is the label of narrow screens, for the crumbs that have one. */
export type Breadcrumb = { label: string; short?: string; href: string };

/**
 * Builds the breadcrumb trail of a page (without the "Home" crumb), shared by the visible
 * breadcrumbs and the BreadcrumbList structured data so both always say the same thing.
 *
 * Each segment gets a readable, translated label from `languages.ts` and `frameworks.ts`;
 * unknown segments fall back to converting hyphens into spaces and capitalizing each word.
 * A framework has no landing page of its own (it is only ever in the middle of a path
 * like /technologies/php/laravel/routing), so its crumb links back to the "Frameworks" section of its
 * language's landing page.
 */
export function getBreadcrumbs(pathname: string, lang: Lang): Breadcrumb[] {
	const t = useTranslations(lang);
	const segments = stripLang(normalizePath(pathname)).split("/").filter(Boolean);

	// Position 0 is "technologies", 1 the language and, for framework guides, 2 the framework
	const inTechnologies = segments[0] === TECHNOLOGIES_SLUG;
	const item = inTechnologies ? getAllLanguageItems(languages).find((entry) => entry.slug === segments[1]) : undefined;
	const framework =
		item && segments.length >= 3
			? frameworks.find((entry) => entry.language === item.slug && entry.slug === segments[2])
			: undefined;

	const getLabel = (segment: string, index: number) => {
		if (index === 0 && inTechnologies) return t("nav.technologies");
		if (index === 0 && segment === ABOUT_SLUG) return t("about.title");
		if (index === 1 && item) return item.title;
		if (index === 2 && framework) return framework.name;
		if (segment === INSTALLATION_GUIDE_SLUG) return t("index.installGuide");

		const concept = framework
			? framework.concepts.find((entry) => entry.slug === segment)
			: item?.concepts.find((entry) => entry.slug === segment);
		if (concept) return pick(concept.title, lang);

		return segment.replace(/-/g, " ").replace(/\w/g, (char) => char.toUpperCase());
	};

	return segments.map((segment, index) => ({
		label: getLabel(segment, index),
		short: index === 0 && inTechnologies ? t("nav.technologiesShort") : undefined,
		href:
			index === 2 && framework
				? `${localizePath("/" + segments.slice(0, 2).join("/"), lang)}#frameworks`
				: localizePath("/" + segments.slice(0, index + 1).join("/"), lang),
	}));
}
