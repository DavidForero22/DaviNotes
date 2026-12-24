---
title: "Customizing Bootstrap"
---

# Customization

A site built with untouched Bootstrap looks like many others. Here you will see how to give it your colors, switch between light and dark themes and load only what you use.

---

## 1. Light and dark theme

The `data-bs-theme` attribute chooses the **color mode**. On the `<html>` tag it affects the whole page; on any other element, only what it contains.

```html bootstrap

    <div class="d-flex flex-wrap gap-3">
        <div data-bs-theme="light"
            class="bg-body text-body border rounded p-3">
            Light theme
            <button type="button" class="btn btn-primary ms-2">Button</button>
        </div>
        <div data-bs-theme="dark"
            class="bg-body text-body border rounded p-3">
            Dark theme
            <button type="button" class="btn btn-primary ms-2">Button</button>
        </div>
    </div>


```

---

## 2. Changing colors with CSS variables

Components read **CSS variables** that start with `--bs-`. Change those of a button and you have your own variant without rewriting its styles:

```html bootstrap

    <style>
        .btn-brand {
            --bs-btn-color: #fff;
            --bs-btn-bg: #7c3aed;
            --bs-btn-border-color: #7c3aed;
            --bs-btn-hover-color: #fff;
            --bs-btn-hover-bg: #6d28d9;
            --bs-btn-hover-border-color: #6d28d9;
        }
    </style>

    <button type="button" class="btn btn-brand">My button</button>
    <button type="button" class="btn btn-brand btn-lg">Large</button>


```

**Tip:** write your styles in your own file and load it after Bootstrap's. Never edit `bootstrap.css`: you would lose the changes when updating.

---

## 3. Customizing with Sass

Bootstrap is written in <a href="https://sass-lang.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Sass website">Sass</a>, a language that turns into CSS. If you install its sources you can change the starting values. Your variables go **before** the import:

```scss

    $primary: #7c3aed;
    $border-radius: 0.75rem;

    @import "../node_modules/bootstrap/scss/bootstrap";


```

```bash

    npm install --save-dev sass@1
    npx sass scss/custom.scss css/custom.css


```

**Important:** install Sass 1, as `@1` says. Sass 2, released in December 2026, removed color functions that Bootstrap 5.3 still uses, and compiling fails.

**Note:** when compiling you will see warnings that `@import` is deprecated in Sass. The Bootstrap 5.3 documentation still uses it and says they do not stop the build.

---

## 4. Loading only the JavaScript you use

If you only need modals, import that piece and not the whole library:

```js

    import { Modal } from "bootstrap";

    const modal = new Modal("#confirm");
    modal.show();


```

---

## 5. Coming from Bootstrap 4

Many version 4 tutorials are still around. These are the changes that confuse people most:

| Before (v4) | Now (v5) |
|---|---|
| `data-toggle` | `data-bs-toggle` |
| `ml-2`, `mr-2` | `ms-2`, `me-2` |
| `float-left`, `float-right` | `float-start`, `float-end` |
| `custom-select` | `form-select` |
| `badge-primary` | `text-bg-primary` |
| `close` | `btn-close` |
| `btn-block` | `d-grid` on the parent |
| `font-weight-bold` | `fw-bold` |
| `sr-only` | `visually-hidden` |

Version 5 also no longer needs **jQuery**. Read the <a href="https://getbootstrap.com/docs/5.3/migration/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Bootstrap migration guide">migration guide</a> before updating a project.
