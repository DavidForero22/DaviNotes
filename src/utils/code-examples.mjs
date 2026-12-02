/**
 * Code examples of the guides: a comment that starts with ❌ or ✅ opens a wrong or a correct case,
 * and the build turns each case into a tinted group of lines. The marks never reach the page:
 * the icon is drawn by CSS (styles/doc-layout.css).
 *
 * A case ends at the next mark, at two blank lines, where the code goes back to a lower indentation
 * than its mark, at the `?>` of PHP, or at the `---` that closes the Astro fence the mark is in.
 */

const MARK = /[❌✅]/u;
const COMMENT_START = /^\s*(\/\/|#|--|<!--|\{\/\*|\/\*)\s*/;

/** Splits the lines of a block into neutral groups and cases. Blank lines around a group are dropped. */
function groupLines(lines) {
	const groups = [];
	let current;
	let blanks = [];
	let markIndent = 0;
	let markInFence = false;
	let fences = 0;

	lines.forEach((text, index) => {
		if (!text.trim()) {
			blanks.push(index);
			return;
		}

		const indent = text.length - text.trimStart().length;
		const mark = text.match(MARK)?.[0];
		let kind = current?.kind ?? null;

		if (mark) {
			kind = mark === "❌" ? "no" : "yes";
			markIndent = indent;
			markInFence = fences % 2 === 1;
		} else if (kind) {
			const closes = text.trim() === "?>" || (markInFence && text.trim() === "---");
			if (closes || blanks.length > 1 || indent < markIndent) kind = null;
		}
		if (text.trim() === "---") fences++;

		if (!current || mark || kind !== current.kind) {
			current = { kind, lines: [index] };
			groups.push(current);
		} else {
			current.lines.push(...blanks.slice(0, 1), index);
		}
		blanks = [];
	});

	return groups;
}

const textOf = (node) => (node.type === "text" ? node.value : (node.children ?? []).map(textOf).join(""));

const textNodes = (node) => (node.type === "text" ? [node] : (node.children ?? []).flatMap(textNodes));

/** Removes the first `count` characters of a line, whatever token they belong to. */
function trimStart(line, count) {
	for (const node of textNodes(line)) {
		const cut = Math.min(count, node.value.length);
		node.value = node.value.slice(cut);
		count -= cut;
		if (!count) return;
	}
}

/** "// ❌ WRONG: …" reads as "// Wrong: …" */
function removeMark(line) {
	const node = textNodes(line).find((text) => MARK.test(text.value));
	node.value = node.value.replace(
		/[❌✅]️?\s*(\p{Lu}{3,})?/u,
		(_, word) => (word ? word[0] + word.slice(1).toLowerCase() : ""),
	);
}

/** How far the rows of a wrapped line are indented: under the text of a comment, or past the code. */
function hang(text) {
	const comment = text.match(COMMENT_START);
	return comment ? comment[0].length : text.length - text.trimStart().length + 2;
}

const element = (className, children) => ({
	type: "element",
	tagName: "span",
	properties: { class: className },
	children,
});

export function codeExamples() {
	return {
		name: "davinotes:code-examples",
		code(code) {
			const lines = code.children.filter((child) => child.type === "element");
			const raw = lines.map(textOf);
			if (!raw.some((text) => MARK.test(text))) return;

			// the guides indent their examples: in these blocks the space comes from CSS instead
			const common = Math.min(...raw.filter((t) => t.trim()).map((t) => t.length - t.trimStart().length));
			lines.forEach((line) => trimStart(line, common));
			const texts = lines.map(textOf);

			code.children = groupLines(texts).map((group) =>
				element(
					group.kind ? `case case-${group.kind}` : "shared",
					group.lines.map((index) => {
						const line = lines[index];
						const columns = hang(texts[index]);
						if (MARK.test(texts[index])) removeMark(line);
						line.properties.style = `--hang: ${columns}ch`;
						// each line is a block; its newline keeps copied text and the search index apart
						line.children.push({ type: "text", value: "\n" });
						return line;
					}),
				),
			);
			this.addClassToHast(this.pre, "examples");
		},
	};
}
