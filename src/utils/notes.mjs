/**
 * Notices of the guides: a paragraph that starts with **Error habitual:**, **Nota:**, **Consejo:**…
 * becomes a note with its own heading. The heading's icon is drawn by CSS (styles/doc-layout.css).
 */

const KINDS = {
	"error habitual": "error",
	"common mistake": "error",
	nota: "note",
	note: "note",
	consejo: "tip",
	tip: "tip",
	recuerda: "tip",
	remember: "tip",
	importante: "important",
	important: "important",
};

const textOf = (node) => (node.type === "text" ? node.value : (node.children ?? []).map(textOf).join(""));

function toNote(paragraph) {
	const [lead, next] = paragraph.children;
	if (lead?.type !== "element" || lead.tagName !== "strong") return;

	const label = textOf(lead).trim();
	const kind = label.endsWith(":") && KINDS[label.slice(0, -1).toLowerCase()];
	if (!kind) return;

	paragraph.properties.className = ["note", `note-${kind}`];
	lead.tagName = "span";
	lead.properties = { className: ["note-label"] };
	lead.children = [{ type: "text", value: label.slice(0, -1) }];

	// the text now starts its own line, so it starts with a capital letter
	if (next?.type === "text") next.value = next.value.replace(/^(\s*)(\p{Ll})/u, (_, space, letter) => space + letter.toUpperCase());
}

function walk(node) {
	if (node.type === "element" && node.tagName === "p") toNote(node);
	else node.children?.forEach(walk);
}

export const notes = () => walk;
