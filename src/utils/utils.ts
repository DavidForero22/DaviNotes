import type { Category, LanguageItem } from "../data/languages";
import type { Framework } from "../data/frameworks";
import type { Lang } from "../i18n/ui";
import { localizePath } from "../i18n/utils";

/**
 * Calculates the relative luminance of a hex color.
 * Returns a number between 0 (dark) and 1 (light).
 */
export function getLuminance(hex: string): number {
	const cleanedHex = hex.replace("#", "");
	const r = parseInt(cleanedHex.substring(0, 2), 16) / 255;
	const g = parseInt(cleanedHex.substring(2, 4), 16) / 255;
	const b = parseInt(cleanedHex.substring(4, 6), 16) / 255;

	/** Apply gamma correction for accurate WCAG luminance */
	const getLinear = (c: number) =>
		c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

	return 0.2126 * getLinear(r) + 0.7152 * getLinear(g) + 0.0722 * getLinear(b);
}

/**
 * Returns a readable text color (#000 or #fff) depending on the background color.
 * Chooses the color with the higher contrast ratio.
 */
export function getTextColorForBackground(hex: string): string {
	const bgLuminance = getLuminance(hex);

	/** Luminance of white (1) and black (0) */
	const contrastWhite = (1 + 0.05) / (bgLuminance + 0.05);
	const contrastBlack = (bgLuminance + 0.05) / (0 + 0.05);

	/** Return the color with the higher contrast ratio */
	return contrastBlack > contrastWhite ? "#000" : "#fff";
}

/**
 * Receives a list of categories and returns a NEW list
 * with each category's items sorted alphabetically (A-Z).
 */
export function getSortedCategories(data: Category[]): Category[] {
  return data.map((category) => ({
    ...category,
    items: [...category.items].sort((a, b) =>
      a.title.localeCompare(b.title)
    ),
  }));
}

/**
 * Returns every language item without its category.
 */
export function getAllLanguageItems(data: Category[]): LanguageItem[] {
	return data.flatMap((category) => category.items);
}

export type PlaceholderPart = string | { href: string; title: string };

/**
 * Turns a translated text with placeholders such as "{html}" into plain text and links, so the
 * names of languages inside a sentence can point to their guide in every language.
 */
export function linkPlaceholders(text: string, items: LanguageItem[], lang: Lang): PlaceholderPart[] {
	return text
		.split(/(\{[a-z0-9-]+\})/)
		.filter(Boolean)
		.map((part) => {
			const slug = /^\{([a-z0-9-]+)\}$/.exec(part)?.[1];
			const item = slug && items.find((entry) => entry.slug === slug);
			return item ? { href: languageHref(item, lang), title: item.title } : part;
		});
}

/**
 * Returns the frameworks that belong to a given language, e.g. Laravel for "php".
 */
export function getFrameworksForLanguage(frameworks: Framework[], languageSlug: string): Framework[] {
	return frameworks.filter((framework) => framework.language === languageSlug);
}

/** URL segment of the page that lists every language and tool. */
export const TECHNOLOGIES_SLUG = "technologies";

/** URL segment of the "Learn more" page: what the project is, and its version history. */
export const ABOUT_SLUG = "about";

/** Localized URL of the "Learn more" page. */
export function aboutHref(lang: Lang): string {
	return localizePath(`/${ABOUT_SLUG}`, lang);
}

/** Localized URL of the page that lists every language and tool. */
export function technologiesHref(lang: Lang): string {
	return localizePath(`/${TECHNOLOGIES_SLUG}`, lang);
}

/**
 * Path of a language landing page or one of its pages, without the language prefix.
 * Every technology hangs from the page that lists them: "/technologies/java/oop".
 */
export function technologyPath(slug: string, pageSlug?: string): string {
	const path = `/${TECHNOLOGIES_SLUG}/${slug}`;
	return pageSlug ? `${path}/${pageSlug}` : path;
}

/**
 * Builds the localized URL of a language landing page or one of its pages.
 * languageHref(java, "es") -> "/es/technologies/java"
 * languageHref(java, "es", "oop") -> "/es/technologies/java/oop"
 */
export function languageHref(item: LanguageItem, lang: Lang, pageSlug?: string): string {
	return localizePath(technologyPath(item.slug, pageSlug), lang);
}
