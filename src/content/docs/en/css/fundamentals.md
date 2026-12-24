---
title: "CSS fundamentals"
---

# Fundamentals

The basics of CSS: how a rule is written, which elements it targets, which one wins when two collide, and how to set color, size and text style.

---

## 1. Anatomy of a rule

A rule has a **selector**, which says which elements it affects, and a block of **declarations**. Each declaration is a `property: value;` pair.

```css

    p {
        color: tomato;      /* property: value */
        font-size: 18px;
    }


```

**Common mistake:** forgetting the `;` between declarations. The browser does not warn you: it ignores the two lines that end up joined.

---

## 2. Selectors

| Selector | Targets |
|---|---|
| `p` | Every paragraph |
| `.nota` | Elements with `class="nota"` |
| `#menu` | The element with `id="menu"` |
| `nav a` | Links inside `nav`, at any depth |
| `ul > li` | Direct children only |
| `a:hover` | A link while the pointer is over it (*pseudo-class*) |
| `p::first-line` | The first line of a paragraph (*pseudo-element*) |

Move the pointer over the list to see `:hover` in action:

```html live

    <style>
        .nota { color: #f5c46b; }
        #total { font-weight: bold; }
        li:hover { background: #2c2540; }
        li:nth-child(odd) { color: #8fd3ff; }
    </style>

    <ul>
        <li>Apples</li>
        <li>Pears</li>
        <li>Oranges</li>
    </ul>

    <p class="nota">Paragraph with the "nota" class.</p>
    <p id="total">Paragraph with the "total" id.</p>


```

**Tip:** use classes for styling. An `id` can only appear once and weighs much more, so it is hard to override.

---

## 3. Cascade, specificity and inheritance

When two rules change the same property of an element, the **more specific** one wins. If they tie, the one written **further down** wins. Specificity is counted in three columns, from left to right:

| Selector | ID, class, type |
|---|---|
| `p` | 0-0-1 |
| `.aviso` | 0-1-0 |
| `p.aviso` | 0-1-1 |
| `#principal` | 1-0-0 |

Pseudo-classes and attributes count as classes. `:where()` is always worth zero, and `:is()`, `:not()` and `:has()` are worth their most specific argument.

```html live

    <style>
        #principal { color: #7ee0a1; }   /* 1-0-0: wins */
        p.aviso { color: #f5c46b; }      /* 0-1-1 */
        p { color: #ff7a7a; }            /* 0-0-1: loses even though it comes last */
    </style>

    <p class="aviso" id="principal">What color am I?</p>
    <p class="aviso">And me?</p>
    <p>And me?</p>


```

Some properties, such as `color` or `font-family`, are **inherited**: you set them on the parent and they reach the children. Others, such as `border` or `margin`, are not.

**Important:** `!important` skips everything above, and after that only another `!important` beats it. Before using it, lower the specificity of the rule in the way.

Large projects can use **cascade layers** (`@layer`), which set the order of priority without fighting over specificity. More in <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity" class="doc-link" target="_blank" rel="noopener noreferrer" title="Specificity on MDN">specificity on MDN</a>.

---

## 4. Colors

The same color can be written in several ways:

```html live

    <style>
        div {
            padding: 8px 12px;
            margin-bottom: 6px;
            border-radius: 6px;
            color: black;
            font-family: monospace;
        }
        .nombre { background: orchid; }
        .hex    { background: #da70d6; }
        .rgb    { background: rgb(218 112 214); }
        .hsl    { background: hsl(302 59% 65%); }
        .alfa   { background: rgb(218 112 214 / 50%); }
    </style>

    <div class="nombre">orchid</div>
    <div class="hex">#da70d6</div>
    <div class="rgb">rgb(218 112 214)</div>
    <div class="hsl">hsl(302 59% 65%)</div>
    <div class="alfa">rgb(218 112 214 / 50%)</div>


```

`hsl` is handy for making variants: keep the hue and change the last number, the lightness.

---

## 5. Units

| Unit | Relative to | Useful for |
|---|---|---|
| `px` | Nothing: fixed size | Borders and details |
| `rem` | The root font size | Text and spacing |
| `em` | The element's font size | Spaces that grow with the text |
| `%` | The parent element | Fluid widths |
| `vw` / `vh` | The width or height of the window | Full-screen sections |

```html live

    <style>
        .barra {
            background: #6d3fc0;
            color: white;
            margin-bottom: 6px;
            padding: 4px 8px;
        }
    </style>

    <div class="barra" style="width: 200px">200px</div>
    <div class="barra" style="width: 50%">50%</div>
    <div class="barra" style="width: 20rem">20rem</div>
    <div class="barra" style="width: 60vw">60vw</div>


```

**Tip:** use `rem` for text. It respects the font size each person chose in their browser; `px` does not.

---

## 6. Text and fonts

```html live

    <style>
        h2 {
            font-family: Georgia, serif;
            letter-spacing: 2px;
            text-transform: uppercase;
            text-align: center;
        }
        p {
            line-height: 1.8;
            font-style: italic;
        }
        a {
            text-decoration: underline wavy;
            color: #c9a3ff;
        }
    </style>

    <h2>A styled title</h2>
    <p>Line height makes long text much more comfortable to read. Here is a <a href="#">decorated link</a>.</p>


```

**Note:** in `font-family`, list several fonts separated by commas and end with a generic one (`serif`, `sans-serif`, `monospace`). The browser uses the first one it has.
