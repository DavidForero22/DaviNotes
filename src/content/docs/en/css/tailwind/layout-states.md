---
title: "Layout, Responsive Design and States in Tailwind CSS"
---

# Layout and states

Here you will place elements, change the design depending on the available space and react to what the visitor does. The ideas are those of CSS: what changes is how you write them.

---

## 1. Flexbox

`flex` puts elements in a row, `gap-4` separates them and `justify-between` shares the spare space between them:

```html tailwind

    <nav class="flex items-center justify-between rounded-lg
        bg-slate-800 p-3">
        <span class="font-bold text-white">Logo</span>
        <ul class="flex gap-4 text-slate-300">
            <li>Home</li>
            <li>Notes</li>
        </ul>
    </nav>


```

With `flex-col` the direction becomes a column, and `flex-1` makes an element take the space that is left.

---

## 2. Grid

`grid-cols-3` creates three equal columns and `col-span-2` makes an element take two:

```html tailwind

    <div class="grid grid-cols-3 gap-3 text-center text-white">
        <div class="col-span-2 rounded bg-violet-600 p-4">Two
            columns</div>
        <div class="rounded bg-violet-800 p-4">One</div>
        <div class="rounded bg-violet-800 p-4">One</div>
        <div class="col-span-2 rounded bg-violet-600 p-4">Two
            columns</div>
    </div>


```

---

## 3. Responsive design

A **breakpoint** is a screen width from which the design changes. You write it as a prefix of the class: `md:flex-row` means "in a row from `md` up".

| Prefix | From |
|---|---|
| `sm:` | 640 px |
| `md:` | 768 px |
| `lg:` | 1024 px |
| `xl:` | 1280 px |
| `2xl:` | 1536 px |

Tailwind is **mobile first**: a class without a prefix applies to every screen, and prefixes change it on larger ones.

**Common mistake:** thinking `sm:` means "on mobile". It means "from 640 px", so phones are left out. Write the small case without a prefix.

```html

    <!-- ❌ WRONG: the text is not centered on a phone -->
    <p class="sm:text-center">Hello</p>

    <!-- ✅ CORRECT: centered on a phone, left aligned from 640 px -->
    <p class="text-center sm:text-left">Hello</p>


```

### 3.1. Container queries

Sometimes the design should depend on **the space the component sits in**, not on the screen. Mark that space with `@container` and use prefixes such as `@sm:`. Drag the bottom right corner of the box to make it narrower:

```html tailwind

    <div class="w-full resize-x overflow-auto rounded-lg border
        border-slate-600 p-3">
        <div class="@container">
            <div class="flex flex-col gap-3 text-white @sm:flex-row">
                <div class="flex-1 rounded bg-sky-700 p-3">First</div>
                <div class="flex-1 rounded bg-sky-800 p-3">Second</div>
            </div>
        </div>
    </div>


```

**Note:** dragging the corner works with a mouse. On a touch screen you will see the version that fits.

---

## 4. States

A prefix can also be a **state**: `hover:` (pointer over it), `focus-visible:` (reached with the keyboard) or `disabled:`.

```html tailwind

    <div class="flex flex-wrap gap-3">
        <button type="button" class="rounded-lg bg-violet-600 px-4 py-2
            text-white transition hover:bg-violet-500
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-violet-300">Hover me</button>
        <button type="button" disabled class="rounded-lg
            bg-violet-600 px-4
            py-2 text-white disabled:opacity-40">Disabled</button>
    </div>


```

**Note:** since version 4, `hover:` only applies on devices that have a pointer. Do not hide anything important behind it.

### 4.1. Reacting to another element: group and peer

With `group` on the parent, its children react to it with `group-hover:`. With `peer` on an element, the **siblings that come after it** react to its state:

```html tailwind

    <a href="#" class="group block max-w-xs rounded-lg bg-slate-800 p-4">
        <span class="font-semibold text-white">See the notes</span>
        <span class="inline-block transition
            group-hover:translate-x-2">→</span>
    </a>

    <label class="mt-4 block">
        Email
        <input type="email" value="hello"
            class="peer mt-1 block rounded border border-slate-500
            px-2 py-1 invalid:border-red-400">
        <span class="invisible text-sm text-red-400 peer-invalid:visible">
            The @ symbol is missing</span>
    </label>


```

---

## 5. Dark mode

By default, the `dark:` prefix applies when the visitor's system is in dark mode. If you would rather decide it with a button, redefine the variant so it depends on a class:

```html tailwind

    <style type="text/tailwindcss">
        @custom-variant dark (&:where(.dark, .dark *));
    </style>

    <div id="panel" class="rounded-xl bg-white p-5 text-slate-900
        dark:bg-slate-800 dark:text-white">
        <p class="font-semibold">A panel with two themes</p>
        <button type="button" id="toggle" class="mt-3 rounded-lg
            bg-violet-600
            px-4 py-2 text-white">Change theme</button>
    </div>

    <script>
        document.querySelector("#toggle").addEventListener("click",
            () => {
            document.querySelector("#panel").classList.toggle("dark");
        });
    </script>


```

In a project, that `@custom-variant` goes in your CSS file, below the `@import`. More in the <a href="https://tailwindcss.com/docs/dark-mode" class="doc-link" target="_blank" rel="noopener noreferrer" title="Dark mode in Tailwind CSS">dark mode documentation</a>.
