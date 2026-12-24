# Difficulty system

⬅️ [Back to README](../README.md)

🌐 English · [Español](difficulty-system.es.md)

Every technology (languages, tools and frameworks) has **two independent difficulties**:

- **Getting started** ("Iniciación" in Spanish): how hard it is to start learning it from scratch or with the stated prerequisites.
- **Mastery** ("Dominio"): how hard it is to know it in depth and use it confidently in complex scenarios.

There is no single level that tries to represent both.

All the logic lives in [`src/data/difficulty.ts`](../src/data/difficulty.ts), which is the only source of truth. The data only stores the criteria scores; the score and the level are always computed by that function. No component should repeat the formula or the thresholds.

## 1. Levels

### 1.1. Getting started

| Internal level | English      | Spanish      | Meaning                                                                     |
| -------------- | ------------ | ------------ | --------------------------------------------------------------------------- |
| `fundamental`  | Fundamental  | Fundamental  | Essential technology within the learning path. It does not mean it is easy. |
| `beginner`     | Beginner     | Principiante | Suitable for a first contact; requires little previous experience.          |
| `basic`        | Basic        | Básico       | Requires some previous notions or has a moderate entry curve.               |
| `intermediate` | Intermediate | Intermedio   | Demands a solid base and understanding several related concepts.            |
| `advanced`     | Advanced     | Avanzado     | Entry is demanding and assumes broad previous knowledge.                    |

### 1.2. Mastery

| Internal level | English      | Spanish    | Meaning                                                                                |
| -------------- | ------------ | ---------- | -------------------------------------------------------------------------------------- |
| `basic`        | Basic        | Básico     | Using the common functions and solving simple tasks.                                   |
| `intermediate` | Intermediate | Intermedio | Building complete solutions and solving common problems independently.                 |
| `advanced`     | Advanced     | Avanzado   | Deep knowledge, solving complex scenarios and making well-founded technical decisions. |
| `expert`       | Expert       | Experto    | Exceptional command, including internals, limits, optimization and production.         |

"Professional level" does not automatically mean `expert`.

## 2. Criteria and formula

Both dimensions and every category use the same six criteria with the same weights. What changes is how each criterion is read depending on the kind of technology; there are no different weights per category.

| Criterion (in code)    | Weight | What it assesses                                                     |
| ---------------------- | -----: | -------------------------------------------------------------------- |
| `prerequisites`        |   15 % | Previous knowledge needed to start or to go deeper.                  |
| `conceptualComplexity` |   20 % | Difficulty of the concepts and mental models to understand.          |
| `syntaxApi`            |   10 % | Complexity of the syntax, APIs, conventions and ways of use.         |
| `debuggingTools`       |   15 % | Difficulty of debugging and of handling the environment's own tools. |
| `architecturePractice` |   25 % | Complexity of applying it in real projects and designing solutions.  |
| `ecosystem`            |   15 % | Breadth and complexity of the ecosystem, tools and integrations.     |

Each criterion is an **integer from 1 to 5**: 1 very low, 2 low, 3 moderate, 4 high and 5 very high.

```
score = Σ(criterion score × weight) / 100
```

The sum is done with integers, so the result is exact. It is rounded to two decimals and is always a multiple of 0.05.

## 3. Thresholds

Each upper bound belongs to its level: 2.60 is Beginner and 2.61 is already Basic.

| Getting started | Level by score |
| --------------- | -------------- |
| 1.00 – 1.80     | Beginner \*    |
| 1.81 – 2.60     | Beginner       |
| 2.61 – 3.40     | Basic          |
| 3.41 – 4.20     | Intermediate   |
| 4.21 – 5.00     | Advanced       |

\* The 1.00 to 1.80 band is the one of Fundamental technologies, but **the score never assigns Fundamental by itself**. If a technology falls in that band and is not marked as essential, it is shown as Beginner.

| Mastery     | Level        |
| ----------- | ------------ |
| 1.00 – 1.80 | Basic        |
| 1.81 – 2.60 | Intermediate |
| 2.61 – 3.60 | Advanced     |
| 3.61 – 5.00 | Expert       |

Mastery has one level fewer, so its bands differ from those of getting started. This is intentional.

## 4. The Fundamental rule

`Fundamental` represents **curricular importance, not a score**:

- It is only assigned with `isFundamental: true` in the data, and only when the technology is essential for the learning path. Never because it is simple.
- Its getting started score is computed like any other and kept. On the technology page it appears next to the badge, for example "By score: Beginner · 2.40 / 5".
- It does not affect mastery.
- In the interface it has a star icon and a double outline, so that it is not confused with the lowest level.

Right now only **HTML**, **CSS**, **Git** and **JavaScript** are Fundamental.

## 5. How it is stored in the data

`LanguageItem` (in [`languages.ts`](../src/data/languages.ts)) and `Framework` (in [`frameworks.ts`](../src/data/frameworks.ts)) have a `difficulty` field of type `DifficultyRating`:

```typescript
difficulty: {
    initiation: { prerequisites: 1, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 1 },
    mastery: { prerequisites: 2, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 4, ecosystem: 4 },
    isFundamental: true, // Only for essential technologies; otherwise omit it
},
```

The score and the level are **not stored**. They are obtained with `resolveDifficulty(rating, name)`, which also validates the data and throws if something is off. Since components call it while rendering, `npm run build` fails with invalid data.

The validation checks:

- That both dimensions are present.
- That all six criteria are present, with no unknown ones, and that each is an integer from 1 to 5.
- That the weights are positive integers and add up to 100.
- That the score is between 1 and 5.
- That `isFundamental`, if present, is a boolean.

## 6. Rating a new technology

1. Score the six **getting started** criteria thinking of someone who starts with the stated prerequisites.
2. Score the six **mastery** criteria thinking of using it confidently in complex real projects.
3. Add `isFundamental: true` only if it is essential in the learning path. Never because it is easy.
4. Add the technology, with the score and level you expect, to the `expected` table of [`tests/data-difficulty.test.ts`](../tests/data-difficulty.test.ts).
5. Run `npm test` and `npm run build`.

There is no need to touch components or translations: the levels and their texts already exist.

## 7. Current ratings

The criteria appear in this order: prerequisites, conceptualComplexity, syntaxApi, debuggingTools, architecturePractice and ecosystem.

| Technology | Getting started criteria | Getting started      | Mastery criteria | Mastery           |
| ---------- | ------------------------ | -------------------- | ---------------- | ----------------- |
| Java       | 2 3 3 3 3 3              | 2.85 Basic           | 3 5 4 4 5 4      | 4.30 Expert       |
| Python     | 1 2 2 2 2 2              | 1.85 Beginner        | 2 4 3 3 4 3      | 3.30 Advanced     |
| PHP        | 2 2 3 2 2 3              | 2.25 Beginner        | 2 4 3 4 4 3      | 3.45 Advanced     |
| Astro      | 3 2 2 2 3 3              | 2.55 Beginner        | 3 4 3 3 4 4      | 3.60 Advanced     |
| React      | 3 3 3 3 4 4              | 3.40 Basic           | 3 5 4 4 5 5      | 4.45 Expert       |
| HTML       | 1 1 1 2 2 1              | 1.40 **Fundamental** | 1 3 2 3 3 3      | 2.60 Intermediate |
| Docker     | 3 3 2 3 3 3              | 2.90 Basic           | 3 4 3 4 4 4      | 3.75 Expert       |
| Git        | 1 3 3 3 3 1              | 2.40 **Fundamental** | 2 4 3 4 4 4      | 3.60 Advanced     |
| Node.js    | 3 3 2 3 4 4              | 3.30 Basic           | 3 5 4 4 5 5      | 4.45 Expert       |
| MySQL      | 2 3 3 3 4 3              | 3.10 Basic           | 3 5 4 4 5 4      | 4.30 Expert       |
| MongoDB    | 2 4 2 3 3 4              | 3.10 Basic           | 3 4 4 4 5 4      | 4.10 Expert       |
| JavaScript | 2 3 2 2 3 3              | 2.60 **Fundamental** | 2 5 3 3 4 5      | 3.80 Expert       |
| CSS        | 2 3 2 3 2 2              | 2.35 **Fundamental** | 2 4 3 4 4 4      | 3.60 Advanced     |
| Three.js   | 4 4 3 4 3 3              | 3.50 Intermediate    | 4 5 4 5 5 4      | 4.60 Expert       |
| Laravel    | 4 4 3 4 4 5              | 4.05 Intermediate    | 4 5 4 4 5 5      | 4.60 Expert       |

The computed scores match the initial estimates of the previous analysis, with no discrepancies.

## 8. Where it is shown

- **Technology list and framework rows:** both levels, each next to the name of its dimension ([`DifficultySummary.astro`](../src/components/difficulty/DifficultySummary.astro)).
- **Page of each technology:** both levels with their score out of 5 ([`InfoBox.astro`](../src/components/languages/InfoBox.astro)).
- **Legends** of the technologies page and of the help: what each level of each dimension means ([`DifficultyLegend.astro`](../src/components/difficulty/DifficultyLegend.astro)).
- **Badge** of a level ([`DifficultyBadge.astro`](../src/components/difficulty/DifficultyBadge.astro)): the level always appears as text and the color only reinforces it.

The texts are in `src/i18n/ui.ts`, under the `difficulty.*` and `info.*` keys, in English and Spanish. For now there are no filters or sorting by difficulty.
