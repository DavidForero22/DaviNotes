---
title: "Customization and Production in Tailwind CSS"
---

# Customization and production

Tailwind ships with its own colors and sizes, but a real site has its own. Here you will see how to add them, how to avoid repeating classes and what to do before publishing.

---

## 1. Your own theme

The `@theme` directive defines **design variables**. Each variable creates its classes: `--color-brand-500` lets you use `bg-brand-500`, `text-brand-500` or `border-brand-500`.

```html tailwind

    <style type="text/tailwindcss">
        @theme {
            --color-brand-500: #f97316;
            --color-brand-900: #431407;
            --font-display: Georgia, serif;
        }
    </style>

    <div class="rounded-xl bg-brand-900 p-5">
        <h2 class="font-display text-2xl text-brand-500">My brand</h2>
        <p class="mt-1 text-white">Its own colors and font.</p>
    </div>


```

A `tailwind.config.js` file is no longer needed: the configuration is written in CSS.

---

## 2. Do not repeat classes

If the same button appears in ten places, the best choice is a **component** in your tool (React, Astro, a template...). The classes are then written only once.

When you only have HTML, you can group classes with `@apply` inside the components layer:

```html tailwind

    <style type="text/tailwindcss">
        @layer components {
            .btn {
                @apply rounded-lg px-4 py-2 font-semibold text-white;
            }
        }
    </style>

    <div class="flex gap-3">
        <button type="button" class="btn bg-violet-600">Save</button>
        <button type="button" class="btn rounded-full bg-slate-700">
            Cancel</button>
    </div>


```

The second button uses `rounded-full` to change its corners: utilities always beat components.

**Tip:** use `@apply` sparingly. If you turn everything into your own classes, you are writing CSS by hand again.

---

## 3. Your own utilities

With `@utility` you create a new class that accepts the same prefixes as the others, such as `hover:`:

```html tailwind

    <style type="text/tailwindcss">
        @utility striped {
            background-image: repeating-linear-gradient(
                45deg, #7c3aed 0 10px, #4c1d95 10px 20px);
        }
    </style>

    <div class="striped rounded-lg p-6 font-bold text-white">
        Always striped
    </div>
    <div class="mt-3 rounded-lg bg-slate-800 p-6 text-white
        hover:striped">
        Striped on hover
    </div>


```

---

## 4. Before publishing

The final version only contains the classes you use. With Vite the usual command is enough; from the command line, add `--minify` to compress the file:

```bash

    npm run build
    npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --minify


```

If a style is missing in the final version, first check that the class name is written in full (section 5 of lesson 1).

---

## 5. Coming from Tailwind 3

Many tutorials and projects still use version 3. These are the changes that confuse people most:

| Before (v3) | Now (v4) |
|---|---|
| `@tailwind base;` and friends | `@import "tailwindcss";` |
| `tailwind.config.js` | `@theme` in the CSS |
| `shadow-sm`, `shadow` | `shadow-xs`, `shadow-sm` |
| `rounded-sm`, `rounded` | `rounded-xs`, `rounded-sm` |
| `outline-none` | `outline-hidden` |
| `ring` | `ring-3` |
| `bg-opacity-50` | `bg-black/50` |
| `!flex` | `flex!` |

There is an official tool to move an old project. It needs Node.js 20 or higher:

```bash

    npx @tailwindcss/upgrade


```

**Important:** review the changes it makes before saving them, and read the <a href="https://tailwindcss.com/docs/upgrade-guide" class="doc-link" target="_blank" rel="noopener noreferrer" title="Tailwind CSS upgrade guide">upgrade guide</a>.
