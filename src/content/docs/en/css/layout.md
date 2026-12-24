---
title: "CSS box model and layout"
---

# Box model and layout

How every element takes up space and how to place them on the page with Flexbox, Grid and positioning, with examples you can see working.

---

## 1. The box model

Every element is a box with four layers, from the inside out: **content**, `padding`, `border` and `margin` (the space between boxes).

```html live

    <style>
        .margen {
            border: 2px dashed #f5c46b;
            width: fit-content;
        }
        .caja {
            margin: 20px;
            border: 8px solid #b07ce8;
            padding: 20px;
            background: #2c2540;
        }
        .contenido { background: #3d6b8f; }
    </style>

    <div class="margen">
        <div class="caja">
            <div class="contenido">Content</div>
        </div>
    </div>


```

By default, `width` measures only the content, and padding and border are added outside. With `box-sizing: border-box` the width already includes them:

```html live

    <style>
        .caja {
            width: 250px;
            padding: 20px;
            border: 5px solid #b07ce8;
            margin-bottom: 10px;
        }
        .border-box { box-sizing: border-box; }
    </style>

    <div class="caja">content-box: it is 300px</div>
    <div class="caja border-box">border-box: it is 250px</div>


```

**Tip:** many projects start with `*, *::before, *::after { box-sizing: border-box; }` so that sizes are predictable.

---

## 2. display and overflow

A `block` element takes the whole line; an `inline` one follows the text and ignores `width` and `height`; `inline-block` follows the text but accepts sizes; `none` removes it from the page.

When the content does not fit, `overflow` decides:

```html live

    <style>
        .caja {
            display: inline-block;
            vertical-align: top;
            width: 160px;
            height: 70px;
            margin: 0 16px 50px 0;
            border: 2px solid #b07ce8;
        }
    </style>

    <div class="caja" style="overflow: visible">visible: text that does not fit spills out of the box and is still shown.</div>
    <div class="caja" style="overflow: hidden">hidden: text that does not fit is cut off and simply disappears.</div>
    <div class="caja" style="overflow: auto">auto: text that does not fit can be reached with a scrollbar.</div>


```

---

## 3. Flexbox

**Flexbox** places elements in one dimension: in a row or in a column. You turn it on in the parent with `display: flex`.

- `justify-content` distributes along the main axis (the row).
- `align-items` aligns along the cross axis (the height).
- `gap` separates the items.

Change the drop-downs and see what happens:

```html live

    <style>
        #contenedor {
            display: flex;
            gap: 8px;
            height: 200px;
            margin-top: 12px;
            border: 2px dashed #6b6b80;
        }
        #contenedor div {
            padding: 12px 18px;
            background: #6d3fc0;
        }
    </style>

    <label>justify-content
        <select onchange="contenedor.style.justifyContent = this.value">
            <option>flex-start</option>
            <option>center</option>
            <option>flex-end</option>
            <option>space-between</option>
            <option>space-around</option>
        </select>
    </label>
    <label>align-items
        <select onchange="contenedor.style.alignItems = this.value">
            <option>stretch</option>
            <option>flex-start</option>
            <option>center</option>
            <option>flex-end</option>
        </select>
    </label>
    <label>flex-direction
        <select onchange="contenedor.style.flexDirection = this.value">
            <option>row</option>
            <option>column</option>
        </select>
    </label>

    <div id="contenedor">
        <div>1</div>
        <div>2</div>
        <div>3</div>
    </div>


```

On the children, `flex: 1` shares the leftover space equally:

```html live

    <style>
        nav {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px;
            background: #2c2540;
        }
        .buscador { flex: 1; }
    </style>

    <nav>
        <strong>Logo</strong>
        <input class="buscador" placeholder="Takes the rest">
        <button>Log in</button>
    </nav>


```

**Common mistake:** with `flex-direction: column` the axes swap. Then `justify-content` moves things vertically and `align-items` horizontally.

---

## 4. Grid

**Grid** places things in two dimensions: rows and columns at once. The `fr` unit shares out the free space.

```html live

    <style>
        .pagina {
            display: grid;
            grid-template-columns: 120px 1fr;
            grid-template-areas:
                "cabecera cabecera"
                "menu     contenido"
                "pie      pie";
            gap: 8px;
        }
        .pagina > * { padding: 12px; background: #2c2540; }
        header { grid-area: cabecera; }
        nav { grid-area: menu; }
        main { grid-area: contenido; min-height: 90px; }
        footer { grid-area: pie; }
    </style>

    <div class="pagina">
        <header>Header</header>
        <nav>Menu</nav>
        <main>Content</main>
        <footer>Footer</footer>
    </div>


```

With `repeat`, `auto-fill` and `minmax` the grid fits as many columns as possible, without writing a single media query:

```html live

    <style>
        .galeria {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
            gap: 8px;
        }
        .galeria div {
            padding: 24px 0;
            text-align: center;
            background: #6d3fc0;
        }
        .ancha { grid-column: span 2; }
    </style>

    <div class="galeria">
        <div class="ancha">1 (span 2)</div>
        <div>2</div>
        <div>3</div>
        <div>4</div>
        <div>5</div>
        <div>6</div>
        <div>7</div>
    </div>


```

**Tip:** Flexbox for a row or a column of items, such as a menu; Grid for a structure of rows and columns, such as a page or a gallery. They combine well.

---

## 5. Positioning

| `position` | Behaviour |
|---|---|
| `static` | The default; ignores `top` and `left` |
| `relative` | Moves from its place, which stays reserved |
| `absolute` | Leaves the flow and is placed against the positioned ancestor |
| `fixed` | Fixed to the window |
| `sticky` | Scrolls with the page until it sticks |

Scroll the box to see the title stick to the top:

```html live

    <style>
        .tarjeta {
            position: relative;
            padding: 20px;
            margin-bottom: 16px;
            background: #2c2540;
        }
        .insignia {
            position: absolute;
            top: 6px;
            right: 6px;
            padding: 2px 10px;
            border-radius: 99px;
            background: #e0457b;
        }
        .lista { height: 110px; overflow: auto; border: 1px solid #6b6b80; }
        .lista h3 { position: sticky; top: 0; margin: 0; padding: 6px; background: #6d3fc0; }
    </style>

    <div class="tarjeta">
        <span class="insignia">New</span>
        Card with <code>relative</code>;
        the badge is <code>absolute</code>.
    </div>

    <div class="lista">
        <h3>Fruit (sticky)</h3>
        <p>Apple</p>
        <p>Pear</p>
        <p>Orange</p>
        <p>Banana</p>
    </div>


```

When boxes overlap, `z-index` decides which one goes on top. It only works on positioned elements or flex and grid children.

**Common mistake:** using `absolute` and having the box jump to the corner of the page. The parent is missing `position: relative`.

More about layout in the <a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout" class="doc-link" target="_blank" rel="noopener noreferrer" title="CSS layout on MDN">MDN layout guide</a>.
