import { INSTALLATION_GUIDE_SLUG, languages } from "../data/languages";
import { frameworks } from "../data/frameworks";
import type { Lang } from "../i18n/ui";
import { localizePath, normalizePath, pick, stripLang, useTranslations } from "../i18n/utils";
import { TECHNOLOGIES_SLUG, getAllLanguageItems } from "./utils";

export type Breadcrumb = { label: string; href: string };

/**
 * Builds the breadcrumb trail of a page (without the "Home" crumb), shared by the visible
 * breadcrumbs and the BreadcrumbList structured data so both always say the same thing.
 *
 * Each segment gets a readable, translated label from `languages.ts` and `frameworks.ts`;
 * unknown segments fall back to converting hyphens into spaces and capitalizing each word.
 * A framework has no landing page of its own (it is only ever the middle of a 3-segment path
 * like /php/laravel/routing), so its crumb links back to the "Frameworks" section of its
 * language's landing page.
 */
export function getBreadcrumbs(pathname: string, lang: Lang): Breadcrumb[] {
	const t = useTranslations(lang);
	const segments = stripLang(normalizePath(pathname)).split("/").filter(Boolean);

	const item = getAllLanguageItems(languages).find((entry) => entry.slug === segments[0]);
	const framework =
		item && segments.length >= 2
			? frameworks.find((entry) => entry.language === item.slug && entry.slug === segments[1])
			: undefined;

	const getLabel = (segment: string, index: number) => {
		if (index === 0 && segment === TECHNOLOGIES_SLUG) return t("nav.technologies");
		if (index === 0 && item) return item.title;
		if (index === 1 && framework) return framework.name;
		if (segment === INSTALLATION_GUIDE_SLUG) return t("index.installGuide");

		const concept = framework
			? framework.concepts.find((entry) => entry.slug === segment)
			: item?.concepts.find((entry) => entry.slug === segment);
		if (concept) return pick(concept.title, lang);

		return segment.replace(/-/g, " ").replace(/\w/g, (char) => char.toUpperCase());
	};

	return segments.map((segment, index) => ({
		label: getLabel(segment, index),
		href:
			index === 1 && framework
				? `${localizePath("/" + segments[0], lang)}#frameworks`
				: localizePath("/" + segments.slice(0, index + 1).join("/"), lang),
	}));
}
