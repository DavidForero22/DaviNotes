/**
 * Values shared by the search index (built on the server) and the search script (run in the browser).
 * Kept in its own file so the browser bundle does not include any server-only code.
 */

/** Separator placed between the cells of a table row in the search index. */
export const CELL_SEPARATOR = " · ";

/** A language, tool or framework that has notes on the site. */
export interface SearchTechnology {
	name: string;
	href: string;
	icon: string;
	/** Slug of its language: used to list first what belongs to the one being read. */
	tech: string;
}

export interface SearchLesson {
	title: string;
	desc: string;
	href: string;
	/** Name of the language or framework the lesson belongs to. */
	course: string;
	tech: string;
}

/**
 * A searchable part of a guide: the text under one heading, until the next heading.
 */
export interface SearchSection {
	/** Title of the guide the section belongs to, e.g. "PHP — PHP Fundamentals". */
	page: string;
	/** URL of the guide, already localized. */
	href: string;
	/** Heading of the section, e.g. "2. Variables and Constants". */
	heading: string;
	/** Id of the heading, used to link directly to the section. */
	slug: string;
	/** Paragraphs, list items and table rows of the section as plain text (code blocks excluded). */
	blocks: string[];
	tech: string;
}

/** Everything the search of one language of the site looks into. */
export interface SearchIndex {
	technologies: SearchTechnology[];
	lessons: SearchLesson[];
	sections: SearchSection[];
}
