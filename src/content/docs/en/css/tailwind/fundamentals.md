---
title: "Tailwind CSS Fundamentals"
---

# Fundamentals

Tailwind is a **CSS framework** (a set of ready-made tools) for styling without leaving your HTML. Instead of inventing names and writing rules elsewhere, you give each element small classes that do one thing.

It does not replace CSS: every class is a CSS property under another name. Before starting, you should be comfortable with <a href="/technologies/css/fundamentals" class="doc-link" title="CSS Fundamentals">CSS fundamentals</a> and <a href="/technologies/css/layout" class="doc-link" title="CSS layout">layout</a>.

---

## 1. What a utility class is

A **utility class** does a single job: `p-5` adds padding, `rounded-xl` rounds the corners, `text-white` makes the text white. In CSS you would write this:

```css

    .card {
        padding: 1.25rem;
        border-radius: 0.75rem;
        background: #1d293d;
    }


```

With Tailwind you say it on the element itself, with no stylesheet:

```html tailwind

    <div class="max-w-sm rounded-xl bg-slate-800 p-5">
        <h2 class="text-xl font-bold text-white">CSS notes</h2>
        <p class="mt-2 text-slate-300">Selectors, colors and layout.</p>
        <button type="button" class="mt-4 rounded-lg bg-violet-600
            px-4 py-2
            font-semibold text-white">Open</button>
    </div>


```

**Note:** the examples of this guide carry the CSS Tailwind generates for them. You can follow the design by reading the HTML alone.

---

## 2. Installation

You need <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Node.js website">Node.js</a> installed. Tailwind 4 works in Chrome 111, Safari 16.4, Firefox 128 and later.

### 2.1. In a Vite project

Install Tailwind and its Vite plugin:

```bash

    npm install tailwindcss @tailwindcss/vite


```

Add the plugin to `vite.config.js`:

```js

    import { defineConfig } from "vite";
    import tailwindcss from "@tailwindcss/vite";

    export default defineConfig({
        plugins: [tailwindcss()],
    });


```

And load Tailwind from your main CSS file:

```css

    @import "tailwindcss";


```

### 2.2. Without Vite, from the command line

```bash

    npm install tailwindcss @tailwindcss/cli
    npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch


```

Write the `@import "tailwindcss";` line in `input.css` and link `output.css` from your HTML. The `--watch` option builds the file again every time you save.

**Note:** there is a version you load with a `<script>` tag, called the Play CDN. It is meant for trying things out, not for publishing a site.

---

## 3. The classes you will use most

### 3.1. Spacing and sizes

The numbers follow a **scale**: each unit is `0.25rem` (normally 4 px). So `p-4` is `1rem` of padding and `w-32` is `8rem` wide. The letters say which side: `mt-2` is a top margin and `px-4` is padding on the left and right.

```html tailwind

    <div class="h-4 w-8 rounded bg-violet-500"></div>
    <div class="mt-2 h-4 w-16 rounded bg-violet-500"></div>
    <div class="mt-2 h-4 w-32 rounded bg-violet-500"></div>
    <div class="mt-2 h-4 w-full rounded bg-violet-500"></div>


```

### 3.2. Colors

A color is written with its name and **shade**, from `50` (very light) to `950` (very dark). The same color works for the background (`bg-`), the text (`text-`) or the border (`border-`). A slash adds transparency: `bg-sky-500/50`.

```html tailwind

    <div class="flex gap-2">
        <div class="h-12 w-12 rounded bg-sky-200"></div>
        <div class="h-12 w-12 rounded bg-sky-400"></div>
        <div class="h-12 w-12 rounded bg-sky-600"></div>
        <div class="h-12 w-12 rounded bg-sky-800"></div>
        <div class="h-12 w-12 rounded bg-sky-500/30"></div>
    </div>
    <p class="mt-3 text-emerald-400">Green text</p>
    <p class="mt-2 border-l-4 border-amber-400 pl-3">Amber border</p>


```

### 3.3. Text

```html tailwind

    <p class="text-sm text-slate-400">Small and grey</p>
    <p class="text-lg font-semibold">Large and semibold</p>
    <p class="text-3xl font-bold tracking-tight">Heading</p>
    <p class="text-center italic underline">Centered, italic and
        underlined</p>


```

### 3.4. Borders and shadows

```html tailwind

    <div class="flex flex-wrap items-center gap-3">
        <span class="rounded-md border border-slate-500 px-3
            py-2">border</span>
        <span class="rounded-full border-2 border-violet-400
            px-4 py-2">full</span>
        <span class="rounded-lg bg-white px-3 py-2 text-slate-900
            shadow-lg
            shadow-violet-500/50">shadow-lg</span>
    </div>


```

---

## 4. Custom values

When the scale does not have what you need, write the value in square brackets. Spaces become underscores:

```html tailwind

    <div class="w-[230px] rounded bg-[#316ff6] p-2 text-white">230
        pixels</div>
    <div class="mt-3 grid grid-cols-[1fr_2fr] gap-2">
        <div class="rounded bg-slate-700 p-2">1fr</div>
        <div class="rounded bg-slate-700 p-2">2fr</div>
    </div>


```

**Tip:** use the scale whenever you can. If everything is in brackets, you lose the consistency Tailwind gives you.

---

## 5. How Tailwind decides which CSS to generate

Tailwind reads your files **as plain text**, looks for the names of its classes and generates only those. That is why the final stylesheet is small.

**Common mistake:** building a class name from pieces. Tailwind does not run your code, so it does not find the class and does not generate it. Always write complete names.

```js

    // ❌ WRONG: "bg-red-600" is not written anywhere
    const badge = `bg-${color}-600`;

    // ✅ CORRECT: the classes are written in full
    const colors = { ok: "bg-green-600", error: "bg-red-600" };
    const badge = colors[state];


```

You can look up every class in the <a href="https://tailwindcss.com/docs" class="doc-link" target="_blank" rel="noopener noreferrer" title="Tailwind CSS documentation">official documentation</a>.
