import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { classNames } from "../src/utils/live-examples.mjs";
import { customStyles, tailwindCompiler } from "../src/utils/tailwind-examples.mjs";

/** Classes that only mark an element for others: they generate no CSS of their own. */
const MARKERS = /^(group|peer)(\/.+)?$|^@container(\/.+)?$|^dark$/;

const guides = ["en", "es"].flatMap((lang) => {
	const folder = `src/content/docs/${lang}/css/tailwind`;
	return readdirSync(folder).map((file) => `${folder}/${file}`);
});

// A misspelled class, or one renamed by a new version of Tailwind, would just show no style
for (const guide of guides) {
	test(`${guide}: Tailwind knows every class of its examples`, async () => {
		const text = readFileSync(guide, "utf8").replace(/\r\n/g, "\n");
		const examples = [...text.matchAll(/```html tailwind\n([\s\S]*?)\n```/g)].map((match) => match[1]);
		assert.ok(examples.length > 0, "no examples found");

		for (const code of examples) {
			const custom = customStyles(code);
			const { build } = await tailwindCompiler(custom);
			let css = build([]);
			for (const name of classNames(code)) {
				if (MARKERS.test(name) || custom.includes(`.${name} `)) continue;
				const next = build([name]);
				assert.ok(next.length > css.length, `unknown class "${name}"`);
				css = next;
			}
		}
	});
}
