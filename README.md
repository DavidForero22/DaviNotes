<h1 align="center">DaviNotes</h1>

<p align="center">
English · <a href="README.es.md">Español</a>
</p>

<p align="center">
<em>A friendly space to explore, learn, and understand programming through visual notes.</em>
</p>

<div align="center">
    <img src="https://img.shields.io/badge/Astro-FF5F00?style=for-the-badge&logo=astro&logoColor=white">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white">
    <img src="https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white">
    <img src="https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white" />
</div>

---

## Table of Contents
- [Description](#description "Learn more about the project's concept and purpose")
- [Installation](#installation "Instructions to install and run the project locally")
- [How to Use](#how-to-use "Step-by-step guide on how to use the website")
- [Architecture](#architecture "Understand the structure and logic behind the project")
- [Technologies](#technologies "See which technologies were used to build the project")
- [License](#license "Licenses of the code and the content")
- [Documentation](#documentation "Every documentation file of the repository")

---


## Description

Originally conceived as an academic assignment, **DaviNotes** evolved into a comprehensive personal knowledge base. It functions as a structured documentation hub for the technologies and programming languages I have worked with.

The main objective is to guide the user through different technologies in a basic and visual way. The information is organized into specific pages to facilitate understanding, covering aspects such as difficulty levels, recommended prerequisites, and key concepts.

---

## Installation

To run this project locally, you will need **Node.js** installed (version 22.18 or later, so that `npm test` can run the TypeScript tests). This project uses the standard Astro setup.

1. **Clone the repository:**

```bash
    git clone https://github.com/DavidForero22/DaviNotes.git
    cd DaviNotes
```

2. **Install dependencies:**

```bash
    npm install
```

3. **Start the development server:**

```bash
    npm run dev
```

Open your browser and navigate to `http://localhost:4321`.

4. **Run the tests** (difficulty system and its data, with the test runner built into Node.js):

```bash
    npm test
```

---

## How to Use

Navigating through DaviNotes is intuitive and designed for quick access to information:

- **Home Page:** A single question, "What do you want to learn?", answered by a big search that checks whether a language or tool has notes. Below it, three short statements explain how the notes work, and a link leads to the page that lists everything.

- **All languages and tools:** The page `/technologies`, with every language and tool grouped by category, each with its level, a filter by category and the explanation of each level.
- **About:** The page `/about`, with what the project is and its version history.

![Home page showcase](/public/images/docs/home-showcase.png)

- **Technology Overview:** Clicking on a technology takes you to its specific DocIndexLayout. Here you will find:

    - **Difficulty:** Two separate levels, each with its score out of 5: getting started (how hard it is to start learning it) and mastery (how hard it is to know it in depth). Some technologies are marked **Fundamental** because they are essential to the learning path. See [the difficulty system](docs/difficulty-system.md).

    - **Prerequisites:** Concepts recommended before starting.

    - **Key Concepts:** A numbered path that starts with the installation guide (0) and follows the lessons in order.

    - **Frameworks:** If the technology has at least one framework built on top of it (e.g. Laravel for PHP), a "Frameworks" section lists each one as a row with its description and both difficulty levels, right below Key Concepts. Opening a row (only one is open at a time) shows that framework's own lessons as a numbered path, each a full guide with its own learning path.

![Language index showcase](/public/images/docs/doc-index-showcase.png)

- **Documentation Pages:** Inside a topic (e.g., "Basic Syntax" or "Hooks"), you can read the detailed documentation.

- **Help System:** A built-in, accessible help modal is located next to the language selector in the header of every page except the home page. It provides quick guidance for newcomers, explaining the site's purpose, what each level of both difficulty dimensions means, and recommended starting paths.

![Language documentation showcase](/public/images/docs/doc-showcase.png)

---

## Architecture

### 1. Project Structure
The project is built with **Astro**. The guides are Markdown files stored in a **content collection**, and a single dynamic route generates every page of the site in every supported language (English and Spanish).

```mermaid
flowchart LR
    data["languages.ts<br>frameworks.ts"]
    guides["Markdown guides<br>content/docs/en, content/docs/es"]
    ui["Interface texts<br>i18n/ui.ts"]
    router["[...path].astro"]
    search["search/[lang].json.ts"]
    pages["Static pages<br>/ and /es/"]
    index["Search index<br>one per language"]

    data --> router
    guides --> router
    ui --> router
    data --> search
    guides --> search
    ui --> search
    router --> pages
    search --> index
```

The data files, the guides and the interface texts feed two build routes: `[...path].astro` generates the pages of both languages, and `search/[lang].json.ts` generates one search index per language.

**File Structure Overview:**

```plaintext
    src
    ├───components          # UI components
    │   ├───difficulty      # Level badges, summary and legend
    │   ├───head            # SEO tags and font preload
    │   ├───languages       # InfoBox, LanguagePicker, LanguageRow
    │   ├───layout          # SideBar, Breadcrumbs, Footer, ScrollToTop...
    │   ├───lessons         # Numbered lesson path and previous/next links
    │   ├───pages           # Home, technologies, about and "not found" screens
    │   └───ui              # Search and help modal
    ├───content
    │   └───docs            # Guides, one folder per language
    │       ├───en
    │       │   ├───astro
    │       │   ├───git
    │       │   ├───html
    │       │   ├───java
    │       │   ├───mongodb
    │       │   ├───mysql
    │       │   ├───node
    │       │   ├───php
    │       │   │   └───laravel   # Framework guides, nested under their parent language
    │       │   ├───python
    │       │   └───react
    │       └───es          # Same structure as en
    ├───data                # languages.ts, frameworks.ts, difficulty.ts and changelog.ts
    ├───i18n                # Interface translations (ui.ts) and language helpers (utils.ts)
    ├───layouts             # Page wrappers (HomeLayout, DocInfoLayout, DocIndexLayout)
    ├───pages
    │   ├───[...path].astro # Generates home, about, technologies, language landing pages and guides for every language
    │   ├───404.astro
    │   └───search          # Search index of each language, generated at build time
    ├───styles              # Global and layout-specific CSS
    ├───utils               # Helpers (links, breadcrumbs, search, code examples, notes)
    └───content.config.ts   # Content collection definition
```

**Key Components:**

- `[...path].astro:` The only route of the site. It reads `languages.ts` and the `docs` collection and generates `/`, `/about`, `/technologies`, `/technologies/java`, `/technologies/java/oop`... for English, and the same pages under `/es/`.

- `DocIndexLayout.astro:` The "Landing Page" of a specific language. It receives the language item from `languages.ts` and uses its color for the text highlights.

- `DocInfoLayout.astro:` The main wrapper for documentation content. It includes the `ClientRouter` (for View Transitions), the header (logo, `SiteSearch`, help, `LanguagePicker` and, below them, the `Breadcrumbs`) and, in guides, the `SideBar`. Language landing pages have no sidebar.

- `SideBar.astro:` The menu of a guide. It only lists the lessons of the current language or framework, as a numbered path, with the index of the page (built from its headings) under the lesson being read. The index highlights the section on screen while scrolling.

- `LanguagePicker.astro:` Links to the current page in every available language. It is shown on the home page and in the header of every other page.

- `SiteSearch.astro:` The only search of the site: in the header, and as the big, bare field of the home page and of the 404. It lists the matching languages and tools first, then lessons, then matches in the text of the guides. The index of each locale is a static file generated at build time (`pages/search/[lang].json.ts`, built by `utils/search.ts`) and downloaded the first time the field is used. Text matches link to their section and, in browsers that support text fragments, highlight the searched word.

- `LessonNav.astro:` The previous and next lesson links at the bottom of a guide. In a language's very last guide, when that language has at least one framework, the next link is replaced by a prompt that leads to the "Frameworks" section of the language's landing page.

- `HelpModal.astro:` A native HTML `<dialog>` component that acts as a quick-reference guide for beginners. It features custom entry/exit animations, backdrop click-to-close behavior, and full multi-language support.

- `NotFound.astro:` The "page not found" screen: header, notebook icon, search and a link home. `pages/404.astro` renders it once per locale and shows the one matching the missing URL.

- `PageChange.astro:` Keeps the header and the menu still between pages: the default cross-fade of the whole screen is off and only the new content fades in.

- `utils/code-examples.mjs:` A build step for the code blocks of the guides: comments marked with `❌` or `✅` become tinted wrong and correct cases whose long lines wrap. See the [writing rules](docs/writing-guides.md).

- `utils/notes.mjs:` Another build step: paragraphs starting with a label such as "Common mistake:" or "Tip:" become notes with their own heading and icon. Bold terms of the guides look highlighted with a marker (`styles/doc-layout.css`).

- `styles/fonts.css:` The typefaces of the site, served by the site itself: Recursive for text and code, Figtree for titles. `FontPreload.astro` asks for the first two along with each page. Their licenses are in `public/licenses/`.

- `TechnologiesPage.astro:` The page that lists every language and tool, grouped by category, with both difficulty levels of each one. The filter by category is added by the browser; without it the whole list is simply there. Each row is a `LanguageRow.astro`.

### 2. Core Data Model

The heart of the application is located at `data/languages.ts`. This file acts as the single source of truth for the entire site. It exports a strictly typed JSON-like structure that dictates:

- **Navigation:** Populates the home page and the lesson list of the `SideBar`.

- **Routing:** Maps each technology and concept to its URL and Markdown file (e.g., `java` + `basic-syntax` → `/technologies/java/basic-syntax`).

- **Theming:** Defines specific colors (`#f89820`) and icons for each technology.

- **Metadata:** Stores the difficulty criteria and prerequisites. Difficulty scores and levels are derived from the criteria by [`data/difficulty.ts`](src/data/difficulty.ts) and never stored.

**Type Definitions:** The data adheres to strict TypeScript interfaces to ensure consistency across the UI. Every text a visitor reads is `Localized`, which means it is written once per language:

```typescript

    type Localized = { en: string; es: string; };

    interface Concept {
        title: Localized;    // e.g., { en: "Collections", es: "Colecciones" }
        desc: Localized;     // Short description of the doc page
        slug: string;        // Markdown file name, e.g., "collections"
    }

    interface LanguageItem {
        title: string;       // e.g., "Java"
        desc: Localized;     // Short description for the home page list
        intro: Localized;    // Introduction of the landing page
        theme: { color: string }; // Landing page accent color
        slug: string;        // e.g., "java" -> /technologies/java
        icon: string;        // Icon for the sidebar item
        difficulty: DifficultyRating; // Criteria of both difficulty dimensions, see docs/difficulty-system.md
        prerequisites: Localized[]; // Recommended prior knowledge
        concepts: Concept[]; // List of documentation topics
    }

    interface Category {
        category: Localized; // e.g., { en: "Backend", es: "Backend" }
        items: LanguageItem[];
    }
```

By modifying this single file, you can add new categories, languages, or topics without altering the UI components.

**Frameworks:** Libraries built on top of a language (e.g. Laravel for PHP) are modeled separately, in [`data/frameworks.ts`](src/data/frameworks.ts), so they never grow `languages.ts`. A `Framework` links back to its parent language by slug, and reuses the same `Concept` shape languages use for its own key concepts:

```typescript

    interface Framework {
        language: string;    // Slug of the parent LanguageItem, e.g. "php"
        name: string;        // e.g., "Laravel" (not localized: proper nouns aren't translated)
        desc: Localized;     // Short description shown on the collapsed row
        difficulty: DifficultyRating; // Criteria of both difficulty dimensions, see docs/difficulty-system.md
        slug: string;        // e.g., "laravel" -> /technologies/php/laravel
        icon: string;        // Framework logo
        concepts: Concept[]; // Same shape as a language's own concepts
    }
```

A language with at least one entry in `frameworks.ts` automatically gets a collapsible "Frameworks" section on its landing page (each row expanding to show that framework's concepts) and a "discover frameworks" prompt at the end of its own last guide, in place of the usual "next lesson" link. Framework guides live at `content/docs/<locale>/<language-slug>/<framework-slug>/<slug>.md` and have no landing page of their own — see [Adding a new framework](docs/adding-a-guide.md#adding-a-new-framework-optional) for the full walkthrough.

### 3. Translations

The site is available in English (default, no URL prefix) and Spanish (`/es/`).

- **Guides:** each guide exists once per language, with the same file name: `src/content/docs/en/java/oop.md`, `src/content/docs/es/java/oop.md`. If a translation is missing, the English version is shown with a notice.

- **Interface texts** (buttons, labels, 404 page...): `src/i18n/ui.ts`.

- **Technology and topic names/descriptions:** the `Localized` fields of `src/data/languages.ts`.

- **Framework names/descriptions:** the `Localized` fields of `src/data/frameworks.ts` (a framework's `name`, e.g. "Laravel", stays a plain, untranslated string since it's a proper noun).

**Adding a new guide:** add the concept (with its `slug`) to `languages.ts`, then create the Markdown file in each language folder. Each file only needs a `title` in its frontmatter:

```markdown

    ---
    title: "Collections in Java"
    ---


```

**Adding a new language:** add it to `locales` and `ui` in `src/i18n/ui.ts`, to `i18n.locales` in `astro.config.mjs`, to every `Localized` value in `languages.ts`, and create its folder in `src/content/docs/`.

---

## Technologies

This project is built with modern web standards, focusing on performance and type safety.

| Technology | Description |
|------------|-------------|
| ![Astro](https://img.shields.io/badge/Astro-Core-FF5F00?logo=astro&logoColor=white) | The core web framework used for its performance and content-focused approach. |
| ![TypeScript](https://img.shields.io/badge/TypeScript-Logic-007ACC?logo=typescript&logoColor=white) | Used for logic, components, and ensuring type safety across the project (interfaces for props, data structures). |
| ![CSS](https://img.shields.io/badge/CSS-Styling-1572B6?logo=css&logoColor=white) | Custom vanilla CSS variables and scoping are used for styling. |
| ![View Transitions](https://img.shields.io/badge/View%20Transitions-SPA-6E5494?logo=astro&logoColor=white) | Provides a SPA-like feel (smooth fading between pages) while maintaining the benefits of a multi-page application using Astro ClientRouter. |
| ![Markdown](https://img.shields.io/badge/Markdown-Content-000000?logo=markdown&logoColor=white) | Used for the actual documentation content, making it easy to write and format technical notes. |

Want to contribute a guide? See [Adding or Updating a Language Guide](docs/adding-a-guide.md) for the step-by-step process, and the [writing rules](docs/writing-guides.md) for how to write the content.

---

## License

- Source code is licensed under the [MIT License](LICENSE).
- Written content is licensed under [Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0)](CONTENT_LICENSE.md). Logos and other third-party material are excluded.

---

## Documentation

| Document | Contents | Español |
|---|---|---|
| [README](README.md) | Project overview | [README](README.es.md) |
| [Adding or updating a guide](docs/adding-a-guide.md) | How to add guides, technologies, frameworks and locales | [Versión en español](docs/adding-a-guide.es.md) |
| [Writing rules](docs/writing-guides.md) | How to write the content of a guide | [Versión en español](docs/writing-guides.es.md) |
| [Difficulty system](docs/difficulty-system.md) | Levels, criteria, formula and current ratings | [Versión en español](docs/difficulty-system.es.md) |
| [Content license](CONTENT_LICENSE.md) | License of the written content | [Versión en español](CONTENT_LICENSE.es.md) |
