# Difficulty system

⬅️ [Back to README](../README.md)

🌐 English · [Español](difficulty-system.es.md)

Every technology (languages, tools and frameworks) has **two independent difficulties**:

- **Getting started** ("Iniciación" in Spanish): how hard it is to start learning it from scratch or with the stated prerequisites.
- **Mastery** ("Dominio"): how hard it is to know it in depth and use it confidently in complex scenarios.

There is no single level that tries to represent both.

All the logic lives in [`src/data/difficulty.ts`](../src/data/difficulty.ts), which is the only source of truth. The data only stores the criteria scores; the score and the level are always computed by that function. No component should repeat the formula or the thresholds.

## 1. Levels

Each dimension has **four levels**. They share colors and most names, but mastery starts one name higher: nobody masters something at a beginner level.

| Internal level | Spanish      | English      | Dimension       | Meaning                                                                        |
| -------------- | ------------ | ------------ | --------------- | ------------------------------------------------------------------------------ |
| `beginner`     | Principiante | Beginner     | Getting started | It needs little previous experience, so it is good for a first contact.        |
| `basic`        | Básico       | Basic        | Both            | It needs some previous notions. It covers the usual features and simple tasks. |
| `intermediate` | Intermedio   | Intermediate | Both            | It needs a solid base and understanding several related concepts.              |
| `advanced`     | Avanzado     | Advanced     | Both            | It assumes broad knowledge and requires solving complex scenarios.             |
| `expert`       | Experto      | Expert       | Mastery         | Exceptional command, including its internals, limits and optimization.         |

"Fundamental" is not a level but a separate mark (see section 4).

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

### 2.1. What each score means

Scoring rules:

1. **Getting started** measures what a first small, useful project needs. **Mastery**, what solving the hard problems needs.
2. Judge **the technology only**, not its field: mastering CSS does not include knowing how to design, and mastering Docker does not include Kubernetes.
3. **5 is reserved**: it needs a concrete fact from its row. If in doubt between two scores, take the lower one.
4. For getting started, **architecture and ecosystem do not go above 3**: a first project does not require them.

| Criterion                 | 1                            | 2                                   | 3                                           | 4                                                 | 5                                                                     |
| ------------------------- | ---------------------------- | ----------------------------------- | ------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------- |
| Previous knowledge        | None                         | The terminal or a simple technology | A language or base technology               | Several bases from different areas                | Also a separate discipline (mathematics, systems)                     |
| Conceptual complexity     | Understood on sight          | Close to what you know              | A mental model of its own                   | Several models that interact and surprise         | Theory that is hard by itself (concurrency, consistency, 3D geometry) |
| Syntax and API            | A few dozen elements         | Small and regular                   | Broad, with conventions; you look things up | Very broad, with quirks or several ways           | Rules that are hard by themselves                                     |
| Debugging and tools       | The error is visible         | Clear messages                      | Needs an inspector or debugger              | Silent or indirect failures                       | Failures that cannot be reproduced at will                            |
| Architecture and practice | The project organises itself | Simple conventions                  | Known patterns to choose from               | Decisions that affect performance and maintenance | A bad design puts data at risk or forces a rewrite                    |
| Ecosystem                 | Almost nothing around it     | A few optional tools                | A settled usual set                         | Several competing options                         | Huge and changing                                                     |

## 3. Thresholds

Both dimensions have the same cut points; the names differ. Each upper bound belongs to its level: to get started, 2.60 is Beginner and 2.61 is already Basic.

| Score       | Getting started | Mastery      |
| ----------- | --------------- | ------------ |
| 1.00 – 2.60 | Beginner        | Basic        |
| 2.61 – 3.40 | Basic           | Intermediate |
| 3.41 – 4.20 | Intermediate    | Advanced     |
| 4.21 – 5.00 | Advanced        | Expert       |

The bands are defined once, in `INITIATION_THRESHOLDS` and `MASTERY_THRESHOLDS`, and the legend on the site reads them from there.

## 4. The Fundamental mark

`Fundamental` represents **curricular importance, not a score**:

- It is only assigned with `isFundamental: true` in the data, and only when the technology is essential for the learning path. Never because it is simple.
- It changes no score and no level: the technology shows its levels like any other.
- In the interface it is a **blue star to the right of the name** in the list of technologies, and at the end of the title on its page ([`FundamentalStar.astro`](../src/components/difficulty/FundamentalStar.astro)). The legend explains what it means.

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

1. Score the six **getting started** criteria thinking of someone who starts with the stated prerequisites, using the [rubric](#21-what-each-score-means).
2. Score the six **mastery** criteria with the same rubric, comparing with the technologies already rated.
3. Add `isFundamental: true` only if it is essential in the learning path. Never because it is easy.
4. Add the technology, with the score and level you expect, to the `expected` table of [`tests/data-difficulty.test.ts`](../tests/data-difficulty.test.ts).
5. Run `npm test` and `npm run build`.

There is no need to touch components or translations: the levels and their texts already exist.

## 7. Current ratings

The criteria appear in this order: prerequisites, conceptualComplexity, syntaxApi, debuggingTools, architecturePractice and ecosystem.

| Technology   | Getting started criteria | Getting started   | Mastery criteria | Mastery           |
| ------------ | ------------------------ | ----------------- | ---------------- | ----------------- |
| Java         | 2 3 3 3 3 3              | 2.85 Basic        | 3 5 4 5 4 5      | 4.35 Expert       |
| Python       | 1 2 2 2 2 2              | 1.85 Beginner     | 2 4 3 3 4 4      | 3.45 Advanced     |
| PHP          | 2 2 3 2 2 3              | 2.25 Beginner     | 2 3 3 3 4 3      | 3.10 Intermediate |
| Astro        | 3 2 2 2 3 3              | 2.55 Beginner     | 3 3 3 3 3 3      | 3.00 Intermediate |
| React        | 3 3 3 3 3 3              | 3.00 Basic        | 3 4 3 4 4 5      | 3.90 Advanced     |
| ★ HTML       | 1 1 1 2 2 1              | 1.40 Beginner     | 1 3 2 2 2 2      | 2.05 Basic        |
| Docker       | 3 3 2 3 3 3              | 2.90 Basic        | 3 4 3 4 4 3      | 3.60 Advanced     |
| ★ Git        | 1 3 3 3 3 1              | 2.40 Beginner     | 2 3 3 3 3 2      | 2.70 Intermediate |
| Node.js      | 3 3 2 3 3 3              | 2.90 Basic        | 3 4 3 4 4 5      | 3.90 Advanced     |
| MySQL        | 2 3 3 3 3 3              | 2.85 Basic        | 3 5 3 5 5 3      | 4.20 Advanced     |
| MongoDB      | 2 4 2 3 3 3              | 2.95 Basic        | 3 5 3 5 5 3      | 4.20 Advanced     |
| ★ JavaScript | 2 3 2 2 3 3              | 2.60 Beginner     | 2 4 4 3 4 5      | 3.70 Advanced     |
| ★ CSS        | 2 3 2 3 2 2              | 2.35 Beginner     | 2 4 4 3 4 3      | 3.40 Intermediate |
| Three.js     | 4 4 3 4 3 3              | 3.50 Intermediate | 5 5 4 4 4 4      | 4.35 Expert       |
| Laravel      | 4 4 3 4 3 3              | 3.50 Intermediate | 4 4 4 4 4 4      | 4.00 Advanced     |
| Tailwind CSS | 3 2 3 2 2 2              | 2.25 Beginner     | 3 3 4 3 3 3      | 3.10 Intermediate |
| Bootstrap    | 2 2 3 2 2 2              | 2.10 Beginner     | 3 2 4 3 3 3      | 2.90 Intermediate |

The star (★) marks the Fundamental technologies. These ratings were reviewed with the rubric of section 2.1.

## 8. Where it is shown

- **Technology list and framework rows:** both levels, each next to the name of its dimension ([`DifficultySummary.astro`](../src/components/difficulty/DifficultySummary.astro)).
- **Fundamental star:** in the row of the list and in the title of the page.
- **Page of each technology:** both levels with their score out of 5 ([`InfoBox.astro`](../src/components/languages/InfoBox.astro)).
- **Legends** of the technologies page and of the help: what each level of each dimension means ([`DifficultyLegend.astro`](../src/components/difficulty/DifficultyLegend.astro)).
- **Badge** of a level ([`DifficultyBadge.astro`](../src/components/difficulty/DifficultyBadge.astro)): the level always appears as text and the color only reinforces it.

The texts are in `src/i18n/ui.ts`, under the `difficulty.*` and `info.*` keys, in English and Spanish. For now there are no filters or sorting by difficulty.
