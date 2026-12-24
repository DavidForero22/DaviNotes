---
title: "CSS at Scale: nesting, layers, :has() and @scope"
---

# CSS at scale

In a small style sheet any selector will do. As it grows, rules start overriding each other and every fix needs a longer selector than the last one. CSS now has tools to keep it in order without libraries or compilers.

---

## 1. Nesting

You can write rules inside other rules, so everything that belongs to a component stays together. The `&` symbol stands for the outer selector:

```html live

    <style>
        .card {
            padding: 1rem;
            border: 2px solid #a78bfa;
            border-radius: 8px;

            h3 { margin: 0; }              /* .card h3 */
            &:hover { background: #2a2140; }   /* .card:hover */
            &.featured { border-color: #f472b6; }

            @media (width < 400px) {
                padding: 0.5rem;
            }
        }
    </style>

    <div class="card"><h3>Note</h3></div>
    <div class="card featured"><h3>Featured</h3></div>


```

- Without `&`, the inner selector is read as a descendant. For pseudo-classes and to join classes you need `&`.
- You cannot glue pieces of names: `&__title` does not work, unlike in Sass.
- Do not nest more than two or three levels: the final selector becomes very specific.

---

## 2. Layers with @layer

<a href="/technologies/css/fundamentals" class="doc-link" title="Cascade and specificity in CSS">Specificity</a> decides which rule wins. **Layers** put a criterion before it: first the layer is checked, and only inside it, the specificity.

The first line sets the order, from lowest to highest priority:

```html live

    <style>
        @layer base, components, utilities;

        @layer utilities {
            .red { color: #ff7a7a; }           /* 0-1-0: wins */
        }

        @layer components {
            #notice.box { color: #7ee0a1; }    /* 1-1-0: loses */
        }
    </style>

    <p id="notice" class="box red">The layer rules, not specificity</p>


```

Two things that surprise people:

- CSS that is **not in any layer** beats all the CSS that is.
- With `!important` the order is reversed: the layer declared first wins.

When you bring in a library, put it in a low layer and your styles will beat it with no effort:

```css

    @layer library, base, components;

    @import url("library.css") layer(library);


```

`@import` rules go at the start of the file. Only `@charset` and `@layer` lines like the one in the example can come before them.

---

## 3. :has(), looking inside

`:has()` picks an element according to **what it contains**. Until now this needed JavaScript:

```html live

    <style>
        label {
            display: block;
            padding: 0.5rem 0.75rem;
            border: 1px solid #52525b;
            border-radius: 8px;
        }
        label:has(input:checked) {
            border-color: #a78bfa;
            background: #2a2140;
        }
    </style>

    <label><input type="checkbox"> Mark as studied</label>


```

Other examples:

```css

    /* Cards that carry an image */
    .card:has(> img) { padding: 0; }

    /* Fields with an invalid value, once used */
    .field:has(input:user-invalid) { color: #ff7a7a; }


```

**Tip:** put `:has()` on a specific element, not on `body` or `*`, and use `>` if the children are enough. The browser has to check it again every time the page changes.

---

## 4. @scope, styles with limits

`@scope` applies rules only inside one part of the page and, with `to`, can stop before reaching another:

```html live

    <style>
        @scope (.article) to (.comments) {
            :scope { border-left: 3px solid #a78bfa; padding-left: 1rem; }
            p { color: #c4b5fd; }
        }
    </style>

    <div class="article">
        <p>Text of the article: it gets the style.</p>
        <div class="comments">
            <p>A comment: it stays out.</p>
        </div>
    </div>


```

`:scope` is the starting element itself. Selectors inside gain no specificity from the scope, and if two scopes compete with the same specificity, the one closest to the element wins.

**Important:** `@scope` works in browsers updated since 2026. In an older one, the whole block is ignored. MDN also warns that browsers do not calculate the specificity of `&` inside it in the same way.

---

## 5. Putting it together in a project

A simple split that copes well with growth:

| Layer | What goes in it |
|---|---|
| `reset` | Removing the browser's default styles |
| `base` | Typography, colors and variables |
| `components` | Buttons, cards, menus |
| `utilities` | Single-effect classes, which must win |

| Tool | Browsers updated since |
|---|---|
| `@layer` | 2022 |
| Nesting and `:has()` | 2023 |
| `@scope` | 2026 |

To ask the browser whether it understands a selector before relying on it, use `@supports`:

```css

    @supports selector(:has(a)) {
        .card:has(a) { cursor: pointer; }
    }


```

To go further, MDN explains <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/Using" class="doc-link" target="_blank" rel="noopener noreferrer" title="Nesting on MDN">nesting</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer" class="doc-link" target="_blank" rel="noopener noreferrer" title="@layer on MDN">@layer</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has" class="doc-link" target="_blank" rel="noopener noreferrer" title=":has() on MDN">:has()</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope" class="doc-link" target="_blank" rel="noopener noreferrer" title="@scope on MDN">@scope</a>.
