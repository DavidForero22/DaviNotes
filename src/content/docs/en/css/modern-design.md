---
title: "Modern Design in CSS: subgrid, container queries, oklch and transitions"
---

# Modern design

Lining up cards, adapting a component to the room it takes, building a consistent palette or animating a change on the page used to need tricks or JavaScript. Today CSS solves most of it on its own.

---

## 1. subgrid: lining up across cards

Each card is a separate grid, so its parts do not line up with those next to it. With `subgrid`, the card uses the rows of the **outer** grid:

```html live

    <style>
        .list {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
        }
        .card {
            display: grid;
            grid-row: span 3;                 /* takes three rows... */
            grid-template-rows: subgrid;      /* ...and shares them */
            gap: 4px;
            padding: 8px;
            border: 1px solid #a78bfa;
            border-radius: 8px;
        }
        h3, p { margin: 0; font-size: 0.9rem; }
        small { color: #c4b5fd; }
    </style>

    <div class="list">
        <article class="card">
            <h3>HTML</h3><p>Structure.</p><small>5 lessons</small>
        </article>
        <article class="card">
            <h3>Interface and user experience design</h3><p>Looks.</p><small>2 lessons</small>
        </article>
        <article class="card">
            <h3>JavaScript</h3><p>How the page behaves.</p><small>7 lessons</small>
        </article>
    </div>


```

---

## 2. More on container queries

You have seen that `@container` looks at the width of a container. You can give it a **name**, to ask a specific one, and use the `cqi` unit, which is 1% of its width:

```html live

    <style>
        .slot {
            container: card / inline-size;    /* name / type */
            resize: horizontal;
            overflow: auto;
            border: 2px dashed #6b6b80;
            padding: 8px;
        }
        h3 { margin: 0; font-size: clamp(1rem, 7cqi, 2.2rem); }

        @container card (width >= 400px) {
            .content { display: flex; gap: 1rem; align-items: center; }
        }
    </style>

    <div class="slot">
        <div class="content">
            <h3>CSS notes</h3>
            <p>Drag the corner to narrow the slot.</p>
        </div>
    </div>


```

The title grows with the slot, and `clamp()` gives it a minimum and a maximum.

---

## 3. Colors with oklch

`oklch(lightness chroma hue)` follows the way we see: two colors with the same lightness **look** equally light, which does not happen with `hsl`.

From one color you can get the others: by mixing it with `color-mix()` or by changing one of its parts with `from`.

```html live

    <style>
        .palette {
            --main: oklch(65% 0.18 300);
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }
        span { padding: 10px 14px; border-radius: 6px; color: black; }
        .base  { background: var(--main); }
        .light { background: color-mix(in oklab, var(--main), white 50%); }
        .dark  { background: oklch(from var(--main) calc(l - 0.15) c h); }
        .other { background: oklch(from var(--main) l c 150); }
    </style>

    <div class="palette">
        <span class="base">Base</span>
        <span class="light">Light</span>
        <span class="dark">Dark</span>
        <span class="other">Other hue</span>
    </div>


```

Change `--main` and the whole palette follows.

---

## 4. Light and dark with light-dark()

`light-dark()` takes two colors and uses one or the other depending on the active scheme. It needs `color-scheme` to accept both:

```html live

    <style>
        .note {
            background: light-dark(#f4f1ff, #2a2140);
            color: light-dark(#2a2140, #f4f1ff);
            padding: 0.75rem;
            margin-bottom: 6px;
            border-radius: 8px;
        }
    </style>

    <div class="note" style="color-scheme: light">Light scheme</div>
    <div class="note" style="color-scheme: dark">Dark scheme</div>


```

On a real site you write `:root { color-scheme: light dark; }` and each person's system decides. There is no need to repeat the variables inside a media query any more.

---

## 5. View transitions

The browser takes a picture of the page, applies your change and animates from one to the other. Each element with its own `view-transition-name` moves to its new place:

```html live

    <style>
        ul { list-style: none; padding: 0; }
        li {
            margin-bottom: 4px;
            padding: 6px 10px;
            border: 1px solid #a78bfa;
            border-radius: 6px;
        }
    </style>

    <button id="move">Move the last one up</button>
    <ul id="list">
        <li style="view-transition-name: one">Review HTML</li>
        <li style="view-transition-name: two">Practice CSS</li>
        <li style="view-transition-name: three">Read about Git</li>
    </ul>

    <script>
        const list = document.querySelector("#list");
        const calm = matchMedia("(prefers-reduced-motion: reduce)");

        document.querySelector("#move").addEventListener("click", () => {
            const change = () => list.prepend(list.lastElementChild);
            if (!document.startViewTransition || calm.matches) change();
            else document.startViewTransition(change);
        });
    </script>


```

Two visible elements cannot have the same name: the transition is cancelled. And whoever asks for less motion in their system should not get it.

Between two pages of the same site CSS is enough, written in **both**:

```css

    @media (prefers-reduced-motion: no-preference) {
        @view-transition { navigation: auto; }
    }


```

**Note:** where the browser does not support it, the page changes all the same, without animation. Do not make anything depend on seeing it.

---

## 6. Can I use it now?

| Feature | Browsers updated since |
|---|---|
| `subgrid`, `@container`, `oklch()`, `color-mix()` | 2023 |
| `light-dark()` and colors with `from` | 2024 |
| View transitions | Not all in all yet |

To go further, MDN explains <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid" class="doc-link" target="_blank" rel="noopener noreferrer" title="Subgrid on MDN">subgrid</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries" class="doc-link" target="_blank" rel="noopener noreferrer" title="Container queries on MDN">container queries</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch" class="doc-link" target="_blank" rel="noopener noreferrer" title="oklch() on MDN">oklch()</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using" class="doc-link" target="_blank" rel="noopener noreferrer" title="View transitions on MDN">view transitions</a>.
