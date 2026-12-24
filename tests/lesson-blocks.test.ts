import { test } from "node:test";
import assert from "node:assert/strict";
import { splitByLevel } from "../src/utils/course.ts";
import { languages } from "../src/data/languages.ts";
import { frameworks } from "../src/data/frameworks.ts";

test("a path without advanced lessons stays in one unnamed block", () => {
	const lessons = [{ advanced: false }, {}];
	assert.deepEqual(splitByLevel(lessons), [{ start: 0, lessons }]);
});

test("advanced lessons form a second block that carries on the numbering", () => {
	const lessons = [{ id: 1 }, { id: 2 }, { id: 3, advanced: true }];
	assert.deepEqual(splitByLevel(lessons), [
		{ level: "base", start: 0, lessons: lessons.slice(0, 2) },
		{ level: "advanced", start: 2, lessons: lessons.slice(2) },
	]);
});

// The split is made at the first one, so a basic lesson after it would be shown as advanced
test("advanced lessons go last in every path", () => {
	const paths = [...languages.flatMap((category) => category.items), ...frameworks];
	for (const path of paths) {
		const levels = path.concepts.map((concept) => Boolean(concept.advanced));
		assert.deepEqual(levels, [...levels].sort((a, b) => Number(a) - Number(b)));
	}
});
