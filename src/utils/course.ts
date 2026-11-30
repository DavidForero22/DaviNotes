import type { MarkdownHeading } from "astro";

/**
 * The learning path a guide belongs to: a language, or one of its frameworks.
 * It is everything the sidebar of a guide shows.
 */
export interface Course {
	title: string;
	/** Page that presents the whole path (the language landing page, or its frameworks section). */
	href: string;
	icon: string;
	/** 0 when the path starts with the installation guide, 1 otherwise. */
	firstNumber: 0 | 1;
	lessons: { href: string; title: string; current: boolean }[];
}

/**
 * Numbered ("1.2. Constants") or lettered ("A) Arrays") subsections.
 * Other minor headings, such as "Example", are left out.
 */
const LISTED_SUBSECTION = /^(\d+\.\d+|[A-Z]\) )/;

/** Returns the headings of a guide that make up the index of the page. */
export function getPageSections(headings: MarkdownHeading[]): MarkdownHeading[] {
	return headings.filter(({ depth, text }) => depth === 2 || (depth > 2 && LISTED_SUBSECTION.test(text)));
}
