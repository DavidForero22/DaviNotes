import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { CRITERIA, computeScore, resolveDifficulty } from "../src/data/difficulty.ts";
import { languages } from "../src/data/languages.ts";
import { frameworks } from "../src/data/frameworks.ts";

/**
 * Expected result of the migration: the initial estimates agreed for every technology.
 * The criteria in the data must reproduce these scores exactly.
 */
const expected: Record<string, { initiation: [number, string]; mastery: [number, string]; fundamental?: true }> = {
	java: { initiation: [2.85, "basic"], mastery: [4.3, "expert"] },
	python: { initiation: [1.85, "beginner"], mastery: [3.3, "advanced"] },
	php: { initiation: [2.25, "beginner"], mastery: [3.45, "advanced"] },
	astro: { initiation: [2.55, "beginner"], mastery: [3.6, "advanced"] },
	react: { initiation: [3.4, "basic"], mastery: [4.45, "expert"] },
	html: { initiation: [1.4, "fundamental"], mastery: [2.6, "intermediate"], fundamental: true },
	git: { initiation: [2.4, "fundamental"], mastery: [3.6, "advanced"], fundamental: true },
	node: { initiation: [3.3, "basic"], mastery: [4.45, "expert"] },
	mysql: { initiation: [3.1, "basic"], mastery: [4.3, "expert"] },
	mongodb: { initiation: [3.1, "basic"], mastery: [4.1, "expert"] },
	javascript: { initiation: [2.6, "fundamental"], mastery: [3.8, "expert"], fundamental: true },
	docker: { initiation: [2.9, "basic"], mastery: [3.75, "expert"] },
	css: { initiation: [2.35, "fundamental"], mastery: [3.6, "advanced"], fundamental: true },
	threejs: { initiation: [3.5, "intermediate"], mastery: [4.6, "expert"] },
	"php/laravel": { initiation: [4.05, "intermediate"], mastery: [4.6, "expert"] },
};

const technologies = [
	...languages.flatMap((category) => category.items.map((item) => ({ key: item.slug, rating: item.difficulty }))),
	...frameworks.map((framework) => ({ key: `${framework.language}/${framework.slug}`, rating: framework.difficulty })),
];

describe("migrated technologies", () => {
	test("every technology is rated once and none is missing or extra", () => {
		const keys = technologies.map(({ key }) => key);
		assert.equal(new Set(keys).size, keys.length, "duplicated technology");
		assert.deepEqual([...keys].sort(), Object.keys(expected).sort());
	});

	for (const { key, rating } of technologies) {
		test(`${key} has valid criteria and the agreed scores and levels`, () => {
			const difficulty = resolveDifficulty(rating, key);
			for (const dimension of [rating.initiation, rating.mastery]) {
				assert.deepEqual(Object.keys(dimension).sort(), [...CRITERIA].sort());
			}
			const want = expected[key];
			assert.ok(want, `${key} is not in the expected table`);
			assert.equal(difficulty.initiation.score, want.initiation[0]);
			assert.equal(difficulty.initiation.level, want.initiation[1]);
			assert.equal(difficulty.mastery.score, want.mastery[0]);
			assert.equal(difficulty.mastery.level, want.mastery[1]);
			assert.equal(difficulty.initiation.score, computeScore(rating.initiation));
			assert.equal(difficulty.mastery.score, computeScore(rating.mastery));
		});
	}

	test("only HTML, CSS, Git and JavaScript are Fundamental", () => {
		const fundamentals = technologies
			.filter(({ rating }) => rating.isFundamental === true)
			.map(({ key }) => key)
			.sort();
		assert.deepEqual(fundamentals, ["css", "git", "html", "javascript"]);
	});
});
