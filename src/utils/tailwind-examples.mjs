/**
 * Live Tailwind examples (```html tailwind). The CSS of each one is generated while the site is
 * built, with only the classes it uses, so the visitor downloads no library. An example can
 * configure Tailwind with a `<style type="text/tailwindcss">` block.
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { compile } from "tailwindcss";
import { transformWithEsbuild } from "vite";

const STYLESHEET = join(process.cwd(), "node_modules", "tailwindcss", "index.css");

/** The Tailwind configuration written inside an example. */
export function customStyles(code) {
	return [...code.matchAll(/<style type="text\/tailwindcss">([\s\S]*?)<\/style>/g)].map((match) => match[1]).join("\n");
}

/** Every class written in a `class` attribute of an example, once each. */
export function classNames(code) {
	const lists = [...code.matchAll(/\sclass=(?:"([^"]*)"|'([^']*)')/g)].map((match) => match[1] ?? match[2]);
	return [...new Set(lists.join(" ").split(/\s+/).filter(Boolean))];
}

export function tailwindCompiler(custom = "") {
	return compile(`@import "tailwindcss";\n${custom}`, {
		loadStylesheet: async (id) => {
			if (id !== "tailwindcss") throw new Error(`A Tailwind example cannot import "${id}".`);
			return { path: STYLESHEET, base: dirname(STYLESHEET), content: await readFile(STYLESHEET, "utf8") };
		},
	});
}

const textOf = (node) => (node.type === "text" ? node.value : (node.children ?? []).map(textOf).join(""));

/** Rehype plugin: adds its CSS to every block that `liveExamples` marked as a Tailwind one. */
export function tailwindExamples() {
	return async (tree) => {
		const blocks = [];
		const visit = (node) => {
			if (node.properties?.["data-live"] === "tailwind") blocks.push(node);
			else node.children?.forEach(visit);
		};
		visit(tree);

		for (const block of blocks) {
			const code = textOf(block);
			const { build } = await tailwindCompiler(customStyles(code));
			const { code: css } = await transformWithEsbuild(build(classNames(code)), "example.css", {
				loader: "css",
				minify: true,
				// keeps the notice required by the MIT license
				legalComments: "inline",
			});
			block.properties["data-css"] = css.trim();
		}
	};
}
