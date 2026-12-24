import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { classNames } from "../src/utils/live-examples.mjs";

const css = readFileSync("node_modules/bootstrap/dist/css/bootstrap.css", "utf8");
/** Every class Bootstrap gives a style to. */
const known = new Set([...css.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((match) => match[1]));

const guides = ["en", "es"].flatMap((lang) => {
	const folder = `src/content/docs/${lang}/css/bootstrap`;
	return readdirSync(folder).map((file) => `${folder}/${file}`);
});

// A misspelled class, or one removed by a new version of Bootstrap, would just show no style
for (const guide of guides) {
	test(`${guide}: Bootstrap styles every class of its examples`, () => {
		const text = readFileSync(guide, "utf8").replace(/\r\n/g, "\n");
		const examples = [...text.matchAll(/```html bootstrap\n([\s\S]*?)\n```/g)].map((match) => match[1]);
		assert.ok(examples.length > 0, "no examples found");

		for (const code of examples) {
			// classes the example styles itself
			const own = new Set([...code.matchAll(/^\s*\.([a-zA-Z_][\w-]*)\s*\{/gm)].map((match) => match[1]));
			const unknown = classNames(code).filter((name) => !known.has(name) && !own.has(name));
			assert.deepEqual(unknown, [], "classes Bootstrap does not have");
		}
	});
}
