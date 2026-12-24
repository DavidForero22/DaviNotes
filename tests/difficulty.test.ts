import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
	CRITERIA,
	CRITERION_WEIGHTS,
	DifficultyError,
	INITIATION_LEVELS,
	MASTERY_LEVELS,
	assertValidCriteria,
	assertValidWeights,
	computeScore,
	initiationLevelForScore,
	isInitiationLevel,
	isMasteryLevel,
	masteryLevelForScore,
	resolveDifficulty,
	type CriteriaScores,
} from "../src/data/difficulty.ts";

const all = (value: number): CriteriaScores =>
	Object.fromEntries(CRITERIA.map((criterion) => [criterion, value])) as CriteriaScores;

const react = {
	initiation: {
		prerequisites: 3,
		conceptualComplexity: 3,
		syntaxApi: 3,
		debuggingTools: 3,
		architecturePractice: 4,
		ecosystem: 4,
	},
	mastery: {
		prerequisites: 3,
		conceptualComplexity: 5,
		syntaxApi: 4,
		debuggingTools: 4,
		architecturePractice: 5,
		ecosystem: 5,
	},
};

describe("weights", () => {
	test("the configured weights add up to 100", () => {
		const total = CRITERIA.reduce((sum, criterion) => sum + CRITERION_WEIGHTS[criterion], 0);
		assert.equal(total, 100);
		assert.doesNotThrow(() => assertValidWeights(CRITERION_WEIGHTS));
	});

	test("weights that do not add up to 100 are rejected", () => {
		assert.throws(() => assertValidWeights({ ...CRITERION_WEIGHTS, ecosystem: 20 }), DifficultyError);
		assert.throws(() => computeScore(all(3), { ...CRITERION_WEIGHTS, ecosystem: 10 }), /add up to 100/);
	});

	test("missing, unknown, negative or decimal weights are rejected", () => {
		const { ecosystem: _, ...missing } = CRITERION_WEIGHTS;
		assert.throws(() => assertValidWeights(missing), /missing: ecosystem/);
		assert.throws(() => assertValidWeights({ ...CRITERION_WEIGHTS, extra: 0 }), /unknown: extra/);
		assert.throws(
			() => assertValidWeights({ ...CRITERION_WEIGHTS, prerequisites: -15, ecosystem: 45 }),
			/positive integer/,
		);
		assert.throws(
			() => assertValidWeights({ ...CRITERION_WEIGHTS, prerequisites: 14.5, ecosystem: 15.5 }),
			/positive integer/,
		);
	});
});

describe("computeScore", () => {
	test("applies the weighted formula", () => {
		assert.equal(computeScore(react.initiation), 3.4);
		assert.equal(computeScore(react.mastery), 4.45);
	});

	test("covers the whole 1–5 range", () => {
		assert.equal(computeScore(all(1)), 1);
		assert.equal(computeScore(all(5)), 5);
		assert.equal(computeScore(all(3)), 3);
	});

	test("rounds to two decimals and is deterministic", () => {
		const criteria = { ...all(2), conceptualComplexity: 3, ecosystem: 4 };
		const first = computeScore(criteria);
		assert.equal(first, 2.5);
		for (let i = 0; i < 10; i++) assert.equal(computeScore(criteria), first);
		assert.equal(Math.round(first * 100) / 100, first);
	});

	test("rejects criteria out of range, decimal, missing or unknown", () => {
		assert.throws(() => computeScore({ ...all(3), syntaxApi: 0 }), /integer from 1 to 5/);
		assert.throws(() => computeScore({ ...all(3), syntaxApi: 6 }), /integer from 1 to 5/);
		assert.throws(() => computeScore({ ...all(3), syntaxApi: 2.5 }), /integer from 1 to 5/);
		const { ecosystem: _, ...missing } = all(3);
		assert.throws(() => computeScore(missing as CriteriaScores), /"ecosystem"/);
		assert.throws(() => assertValidCriteria({ ...all(3), popularity: 3 }), /unknown criteria popularity/);
		assert.throws(() => assertValidCriteria(null), /required/);
	});
});

describe("level thresholds", () => {
	const cases: Array<[number, string, string]> = [
		[1, "beginner", "basic"],
		[2.6, "beginner", "basic"],
		[2.61, "basic", "intermediate"],
		[3.4, "basic", "intermediate"],
		[3.41, "intermediate", "advanced"],
		[4.2, "intermediate", "advanced"],
		[4.21, "advanced", "expert"],
		[5, "advanced", "expert"],
	];
	for (const [score, initiation, mastery] of cases) {
		test(`${score} → ${initiation} to get started, ${mastery} in mastery`, () => {
			assert.equal(initiationLevelForScore(score), initiation);
			assert.equal(masteryLevelForScore(score), mastery);
		});
	}

	test("scores out of range are rejected", () => {
		for (const levelForScore of [initiationLevelForScore, masteryLevelForScore]) {
			assert.throws(() => levelForScore(0.99), DifficultyError);
			assert.throws(() => levelForScore(5.01), DifficultyError);
			assert.throws(() => levelForScore(Number.NaN), DifficultyError);
		}
	});
});

describe("Fundamental mark", () => {
	test("only an explicit mark makes a technology fundamental", () => {
		assert.equal(resolveDifficulty({ initiation: all(1), mastery: all(1) }).isFundamental, false);
		assert.equal(resolveDifficulty({ initiation: all(1), mastery: all(1), isFundamental: true }).isFundamental, true);
	});

	test("it changes neither scores nor levels", () => {
		const marked = resolveDifficulty({ ...react, isFundamental: true });
		const unmarked = resolveDifficulty(react);
		assert.deepEqual(marked.initiation, unmarked.initiation);
		assert.deepEqual(marked.mastery, unmarked.mastery);
	});
});

describe("resolveDifficulty", () => {
	test("derives both dimensions", () => {
		const resolved = resolveDifficulty(react);
		assert.equal(resolved.initiation.score, 3.4);
		assert.equal(resolved.initiation.level, "basic");
		assert.equal(resolved.mastery.score, 4.45);
		assert.equal(resolved.mastery.level, "expert");
		assert.ok(isInitiationLevel(resolved.initiation.level));
		assert.ok(isMasteryLevel(resolved.mastery.level));
	});

	test("requires both dimensions", () => {
		assert.throws(() => resolveDifficulty({ initiation: all(2) } as never), /both "initiation" and "mastery"/);
		assert.throws(() => resolveDifficulty({ mastery: all(2) } as never), /both "initiation" and "mastery"/);
		assert.throws(() => resolveDifficulty(undefined as never), /required/);
	});

	test("rejects invalid criteria and a non-boolean fundamental mark", () => {
		assert.throws(() => resolveDifficulty({ initiation: { ...all(2), ecosystem: 9 }, mastery: all(2) }), /initiation/);
		assert.throws(() => resolveDifficulty({ initiation: all(2), mastery: all(2), isFundamental: "yes" as never }), /boolean/);
	});

	test("level helpers only accept known levels", () => {
		for (const level of INITIATION_LEVELS) assert.ok(isInitiationLevel(level));
		for (const level of MASTERY_LEVELS) assert.ok(isMasteryLevel(level));
		assert.equal(isInitiationLevel("Elementary"), false);
				assert.equal(isInitiationLevel("fundamental"), false);
		assert.equal(isInitiationLevel("expert"), false);
		assert.equal(isMasteryLevel("beginner"), false);
	});
});
