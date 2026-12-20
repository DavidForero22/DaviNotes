<h1 align="center">DaviNotes</h1>

<p align="center">
🌐 English · <a href="README.es.md">Español</a>
</p>

<p align="center">
<em>A friendly space to explore, learn, and understand programming through visual notes.</em>
</p>

<div align="center">
    <img src="https://img.shields.io/badge/Astro-FF5F00?style=for-the-badge&logo=astro&logoColor=white">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white">
    <img src="https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white">
    <img src="https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white">
</div>

---

## Description

Originally an academic assignment, **DaviNotes** evolved into a personal knowledge base: structured documentation, in English and Spanish, for the technologies and programming languages I have worked with. It is built with **Astro**, TypeScript, plain CSS and Markdown.

- **Search:** the home page asks what you want to learn and checks whether there are notes about it.
- **Difficulty:** every technology has two levels, getting started and mastery, explained in [the difficulty system](docs/difficulty-system.md).
- **Learning path:** prerequisites, numbered lessons and, where they exist, framework guides (e.g. Laravel for PHP).

![Home page](/public/images/docs/home-showcase.png)

![Technology page](/public/images/docs/doc-index-showcase.png)

![Guide page](/public/images/docs/doc-showcase.png)

---

## Installation

You need **Node.js** 22.18 or later.

```bash
git clone https://github.com/DavidForero22/DaviNotes.git
cd DaviNotes
npm install
npm run dev
```

Then open `http://localhost:4321`. Run the tests with `npm test`.

---

## Architecture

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

Data files, guides and interface texts feed two build routes: `[...path].astro` generates the pages of both languages, and `search/[lang].json.ts` generates one search index per language.

```plaintext
src
├── components      # UI components
├── content/docs    # Guides, one folder per language (en, es)
├── data            # Technologies, frameworks, difficulty and changelog
├── i18n            # Interface translations
├── layouts         # Page wrappers
├── pages           # Routes and search index
├── styles          # Global and layout CSS
└── utils           # Helpers
```

`data/languages.ts` is the single source of truth for technologies and their lessons; `data/frameworks.ts` does the same for frameworks. To add content, follow [Adding or updating a guide](docs/adding-a-guide.md) and the [writing rules](docs/writing-guides.md).

---

## Translations

English is the default (no URL prefix) and Spanish lives under `/es/`. Each guide has one file per language with the same name; if a translation is missing, the English version is shown with a notice.

To add a language, update `src/i18n/ui.ts`, `astro.config.mjs` and every `Localized` value in the data files, then create its folder in `src/content/docs/`.

---

## License

- Source code: [MIT License](LICENSE).
- Written content: [CC BY-NC 4.0](CONTENT_LICENSE.md). Logos and other third-party material are excluded.

---

## Documentation

| Document | Contents |
|---|---|
| [Adding or updating a guide](docs/adding-a-guide.md) | How to add guides, technologies and frameworks |
| [Writing rules](docs/writing-guides.md) | How to write the content of a guide |
| [Difficulty system](docs/difficulty-system.md) | Levels, criteria, formula and current ratings |
| [Content license](CONTENT_LICENSE.md) | License of the written content |
