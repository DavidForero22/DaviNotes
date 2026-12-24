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
	java: { initiation: [2.85, "basic"], mastery: [4.35, "expert"] },
	python: { initiation: [1.85, "beginner"], mastery: [3.45, "advanced"] },
	php: { initiation: [2.25, "beginner"], mastery: [3.1, "intermediate"] },
	astro: { initiation: [2.55, "beginner"], mastery: [3, "intermediate"] },
	react: { initiation: [3, "basic"], mastery: [3.9, "advanced"] },
	html: { initiation: [1.4, "beginner"], mastery: [2.05, "basic"], fundamental: true },
	git: { initiation: [2.4, "beginner"], mastery: [2.7, "intermediate"], fundamental: true },
	node: { initiation: [2.9, "basic"], mastery: [3.9, "advanced"] },
	mysql: { initiation: [2.85, "basic"], mastery: [4.2, "advanced"] },
	mongodb: { initiation: [2.95, "basic"], mastery: [4.2, "advanced"] },
	javascript: { initiation: [2.6, "beginner"], mastery: [3.7, "advanced"], fundamental: true },
	docker: { initiation: [2.9, "basic"], mastery: [3.6, "advanced"] },
	css: { initiation: [2.35, "beginner"], mastery: [3.4, "intermediate"], fundamental: true },
	threejs: { initiation: [3.5, "intermediate"], mastery: [4.35, "expert"] },
	"css/bootstrap": { initiation: [2.1, "beginner"], mastery: [2.9, "intermediate"] },
	"css/tailwind": { initiation: [2.25, "beginner"], mastery: [3.1, "intermediate"] },
	"php/laravel": { initiation: [3.5, "intermediate"], mastery: [4, "advanced"] },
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
