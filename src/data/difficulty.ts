/**
 * Single source of truth for the difficulty system. See `docs/difficulty-system.md`.
 *
 * Every technology is rated on two independent dimensions:
 * - Initiation: how hard it is to start learning it.
 * - Mastery: how hard it is to reach deep knowledge and use it in complex scenarios.
 *
 * The data only stores the six criteria of each dimension (and whether the technology is
 * Fundamental). Scores and levels are always derived here, never stored or recomputed elsewhere.
 *
 * This file must stay free of runtime imports so `node --test` can load it directly.
 */

/** The six criteria, in the order they are shown and documented. */
export const CRITERIA = [
	"prerequisites",
	"conceptualComplexity",
	"syntaxApi",
	"debuggingTools",
	"architecturePractice",
	"ecosystem",
] as const;

export type Criterion = (typeof CRITERIA)[number];

/** An integer from 1 (very low) to 5 (very high) for each criterion. */
export type CriteriaScores = Record<Criterion, number>;

/** Weights in percent. They are the same for both dimensions and every category, and add up to 100. */
export const CRITERION_WEIGHTS: Readonly<Record<Criterion, number>> = {
	prerequisites: 15,
	conceptualComplexity: 20,
	syntaxApi: 10,
	debuggingTools: 15,
	architecturePractice: 25,
	ecosystem: 15,
};

export const MIN_SCORE = 1;
export const MAX_SCORE = 5;

/** Visible initiation levels, from easiest to hardest. */
export const INITIATION_LEVELS = ["beginner", "basic", "intermediate", "advanced"] as const;
export type InitiationLevel = (typeof INITIATION_LEVELS)[number];

/** Mastery starts one name higher: nobody masters something at a beginner level. */
export const MASTERY_LEVELS = ["basic", "intermediate", "advanced", "expert"] as const;
export type MasteryLevel = (typeof MASTERY_LEVELS)[number];

/**
 * Upper bound (inclusive) of each level, in points. A new band starts one hundredth above the
 * previous bound. The cut points are the same in both dimensions; the names are not.
 */
export const INITIATION_THRESHOLDS: ReadonlyArray<{ max: number; level: InitiationLevel }> = [
	{ max: 2.6, level: "beginner" },
	{ max: 3.4, level: "basic" },
	{ max: 4.2, level: "intermediate" },
	{ max: 5, level: "advanced" },
];

export const MASTERY_THRESHOLDS: ReadonlyArray<{ max: number; level: MasteryLevel }> = [
	{ max: 2.6, level: "basic" },
	{ max: 3.4, level: "intermediate" },
	{ max: 4.2, level: "advanced" },
	{ max: 5, level: "expert" },
];

/**
 * What the data of a technology stores: the criteria of both dimensions and, only for
 * technologies essential to the learning path, `isFundamental: true`.
 */
export interface DifficultyRating {
	initiation: CriteriaScores;
	mastery: CriteriaScores;
	isFundamental?: boolean;
}

export interface InitiationDifficulty {
	/** Weighted score, rounded to two decimals. */
	score: number;
	level: InitiationLevel;
	criteria: CriteriaScores;
}

export interface MasteryDifficulty {
	score: number;
	level: MasteryLevel;
	criteria: CriteriaScores;
}

export interface Difficulty {
	initiation: InitiationDifficulty;
	mastery: MasteryDifficulty;
	/** Curricular mark, shown as a star. It never changes a score or a level. */
	isFundamental: boolean;
}

export class DifficultyError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "DifficultyError";
	}
}

/** Score in hundredths, so thresholds are compared without floating point surprises. */
const toHundredths = (score: number) => Math.round(score * 100);

/** Throws unless the weights cover exactly the six criteria with positive integers adding up to 100. */
export function assertValidWeights(weights: Readonly<Record<string, number>>): void {
	const keys = Object.keys(weights);
	const missing = CRITERIA.filter((criterion) => !(criterion in weights));
	const unknown = keys.filter((key) => !(CRITERIA as readonly string[]).includes(key));
	if (missing.length > 0 || unknown.length > 0) {
		throw new DifficultyError(
			`Weights must cover exactly the six criteria (missing: ${missing.join(", ") || "none"}; unknown: ${unknown.join(", ") || "none"}).`,
		);
	}
	for (const criterion of CRITERIA) {
		const weight = weights[criterion];
		if (!Number.isInteger(weight) || weight <= 0) {
			throw new DifficultyError(`Weight of "${criterion}" must be a positive integer, got ${weight}.`);
		}
	}
	const total = CRITERIA.reduce((sum, criterion) => sum + weights[criterion], 0);
	if (total !== 100) {
		throw new DifficultyError(`Weights must add up to 100, got ${total}.`);
	}
}

/** Throws unless every criterion is present and is an integer from 1 to 5. */
export function assertValidCriteria(criteria: unknown, context = "criteria"): asserts criteria is CriteriaScores {
	if (typeof criteria !== "object" || criteria === null) {
		throw new DifficultyError(`${context}: the six criteria are required.`);
	}
	const record = criteria as Record<string, unknown>;
	const unknown = Object.keys(record).filter((key) => !(CRITERIA as readonly string[]).includes(key));
	if (unknown.length > 0) {
		throw new DifficultyError(`${context}: unknown criteria ${unknown.join(", ")}.`);
	}
	for (const criterion of CRITERIA) {
		const value = record[criterion];
		if (typeof value !== "number" || !Number.isInteger(value) || value < MIN_SCORE || value > MAX_SCORE) {
			throw new DifficultyError(
				`${context}: "${criterion}" must be an integer from ${MIN_SCORE} to ${MAX_SCORE}, got ${String(value)}.`,
			);
		}
	}
}

function assertScoreInRange(score: number): void {
	if (!Number.isFinite(score) || score < MIN_SCORE || score > MAX_SCORE) {
		throw new DifficultyError(`Score must be from ${MIN_SCORE} to ${MAX_SCORE}, got ${score}.`);
	}
}

/**
 * Weighted score: Σ(criterion × weight) / 100, rounded to two decimals.
 * The sum is computed with integers, so the result is exact and deterministic.
 */
export function computeScore(
	criteria: CriteriaScores,
	weights: Readonly<Record<Criterion, number>> = CRITERION_WEIGHTS,
): number {
	assertValidWeights(weights);
	assertValidCriteria(criteria);
	const weighted = CRITERIA.reduce((sum, criterion) => sum + criteria[criterion] * weights[criterion], 0);
	const score = Math.round(weighted) / 100;
	assertScoreInRange(score);
	return score;
}

function levelFor<L>(score: number, thresholds: ReadonlyArray<{ max: number; level: L }>): L {
	assertScoreInRange(score);
	const value = toHundredths(score);
	const band = thresholds.find(({ max }) => value <= toHundredths(max));
	// The last band ends at 5, so a score in range always has one.
	return band!.level;
}

export function initiationLevelForScore(score: number): InitiationLevel {
	return levelFor(score, INITIATION_THRESHOLDS);
}

export function masteryLevelForScore(score: number): MasteryLevel {
	return levelFor(score, MASTERY_THRESHOLDS);
}

export function isInitiationLevel(value: unknown): value is InitiationLevel {
	return (INITIATION_LEVELS as readonly unknown[]).includes(value);
}

export function isMasteryLevel(value: unknown): value is MasteryLevel {
	return (MASTERY_LEVELS as readonly unknown[]).includes(value);
}

/**
 * Validates the stored rating of a technology and derives its scores and levels.
 * This is the only function the rest of the site should use to read a difficulty.
 */
export function resolveDifficulty(rating: DifficultyRating, context = "difficulty"): Difficulty {
	if (typeof rating !== "object" || rating === null) {
		throw new DifficultyError(`${context}: a difficulty rating is required.`);
	}
	if (!("initiation" in rating) || !("mastery" in rating)) {
		throw new DifficultyError(`${context}: both "initiation" and "mastery" are required.`);
	}
	if (rating.isFundamental !== undefined && typeof rating.isFundamental !== "boolean") {
		throw new DifficultyError(`${context}: "isFundamental" must be a boolean.`);
	}
	assertValidCriteria(rating.initiation, `${context}.initiation`);
	assertValidCriteria(rating.mastery, `${context}.mastery`);

	const isFundamental = rating.isFundamental === true;
	const initiationScore = computeScore(rating.initiation);
	const masteryScore = computeScore(rating.mastery);

	return {
		initiation: {
			score: initiationScore,
			level: initiationLevelForScore(initiationScore),
			criteria: { ...rating.initiation },
		},
		mastery: {
			score: masteryScore,
			level: masteryLevelForScore(masteryScore),
			criteria: { ...rating.mastery },
		},
		isFundamental,
	};
}

// The configured weights are checked as soon as the module loads.
assertValidWeights(CRITERION_WEIGHTS);
