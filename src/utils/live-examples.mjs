/**
 * Live examples of the guides. A word after the language of a code block says how to run it:
 *
 *   ```html live    the result is shown under the code
 *   ```js live      what `console.log` writes is shown under the code
 *   ```js three     a 3D scene: nothing is loaded until the visitor presses "Run"
 *   ```html tailwind  like `html live`, with the CSS Tailwind generates for it while building
 *   ```html bootstrap like `html live`, with the Bootstrap served by this site
 *
 * The build only wraps the block in `<div class="live" data-live="…">`. The preview is added in the
 * browser (components/lessons/LiveExamples.astro), so without JavaScript the code is still there.
 */

const RUNNABLE = {
	live: { html: "html", js: "js", javascript: "js" },
	three: { js: "three", javascript: "three" },
	tailwind: { html: "tailwind" },
	bootstrap: { html: "bootstrap" },
};

/** Kind of preview of a block: `null` when it is an ordinary one. */
export function liveMode(lang, meta = "") {
	const flag = meta.split(/\s+/).find((word) => Object.hasOwn(RUNNABLE, word));
	if (!flag) return null;

	const mode = RUNNABLE[flag][lang];
	if (!mode) throw new Error(`A "${lang}" code block cannot be marked "${flag}".`);
	return mode;
}

/** Every class written in a `class` attribute of an example, once each. */
export function classNames(code) {
	const lists = [...code.matchAll(/\sclass=(?:"([^"]*)"|'([^']*)')/g)].map((match) => match[1] ?? match[2]);
	return [...new Set(lists.join(" ").split(/\s+/).filter(Boolean))];
}

export function liveExamples() {
	return {
		name: "davinotes:live-examples",
		root(root) {
			const mode = liveMode(this.options.lang, this.options.meta?.__raw);
			if (!mode) return;

			root.children = [
				{
					type: "element",
					tagName: "div",
					properties: { class: "live", "data-live": mode },
					children: root.children,
				},
			];
		},
	};
}
