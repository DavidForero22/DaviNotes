/**
 * Builds a meta description from the Markdown of a guide: the first real paragraph of text,
 * stripped of Markdown/HTML and cut at a word boundary. Used when a guide has no `description`
 * in its frontmatter.
 */
export function descriptionFromMarkdown(markdown: string, max = 155): string {
	const lines = markdown.replace(/\r\n/g, "\n").split("\n");
	let inCode = false;
	let paragraph: string[] = [];

	for (const raw of lines) {
		const line = raw.trim();
		if (line.startsWith("```")) {
			inCode = !inCode;
			continue;
		}
		const isText = line !== "" && !inCode && !/^(#|---|<|>|\||-|\*|\d+\.|!\[)/.test(line);
		if (isText) {
			paragraph.push(line);
		} else if (paragraph.length) {
			if (paragraph.join(" ").length >= 40) break;
			paragraph = [];
		}
	}

	const text = paragraph
		.join(" ")
		.replace(/!\[[^\]]*\]\([^)]*\)/g, "")
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/<[^>]+>/g, "")
		.replace(/[`*_]/g, "")
		.replace(/\s+/g, " ")
		.trim();

	if (text.length <= max) return text;
	const cut = text.slice(0, max);
	return cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:\s]+$/, "") + "…";
}
