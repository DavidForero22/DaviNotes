---
title: "Responsive design and animations in CSS"
---

# Responsive design and animations

How to make a page work on any screen and how to add variables, transitions and animations without bothering anyone.

---

## 1. The viewport tag and fluid sizes

Without this line in the `<head>`, a phone draws the page as if it were a monitor and shrinks it:

```html

    <meta name="viewport" content="width=device-width, initial-scale=1.0">


```

Then avoid fixed widths. `max-width` sets a limit without stopping it from shrinking, and `clamp(minimum, ideal, maximum)` creates sizes that grow with the screen:

```html live

    <style>
        article { max-width: 30rem; margin: auto; }
        h2 { font-size: clamp(1.2rem, 6vw, 2.4rem); }
        svg { max-width: 100%; height: auto; }
    </style>

    <article>
        <h2>Fluid title</h2>
        <svg width="800" height="60" viewBox="0 0 800 60">
            <rect width="800" height="60" fill="#6d3fc0"/>
        </svg>
        <p>The image is 800px wide, but never overflows its box.</p>
    </article>


```

---

## 2. Media queries

A *media query* applies rules only when a condition is true, such as a minimum width. Drag the bottom right corner of the frame to make it narrower:

```html live

    <style>
        .marco {
            resize: horizontal;
            overflow: auto;
            border: 2px dashed #6b6b80;
            container-type: inline-size;
        }
        .tarjetas { display: grid; gap: 8px; padding: 8px; }
        .tarjetas div { padding: 16px; background: #6d3fc0; }

        @container (min-width: 400px) {
            .tarjetas { grid-template-columns: 1fr 1fr 1fr; }
        }
    </style>

    <div class="marco">
        <div class="tarjetas">
            <div>One</div>
            <div>Two</div>
            <div>Three</div>
        </div>
    </div>


```

That example uses a **container query** (`@container`), which looks at the width of a container. A media query is written the same way, but looks at the width of the window:

```css

    .tarjetas {
        display: grid;           /* Mobile first: one column */
        gap: 8px;
    }

    @media (min-width: 600px) {  /* Wide windows: three columns */
        .tarjetas {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }


```

Use media queries for the structure of the page and container queries for components reused in spaces of different sizes. <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries" class="doc-link" target="_blank" rel="noopener noreferrer" title="Container queries on MDN">Container queries</a> work in the main browsers since 2023.

---

## 3. Custom properties and dark mode

**Custom properties**, or variables, start with `--` and are read with `var()`. Changing them in one place changes the whole page:

```html live

    <style>
        .tema {
            --principal: #b07ce8;
            --radio: 8px;
        }
        .tema button, .tema .aviso {
            border: 2px solid var(--principal);
            border-radius: var(--radio);
            padding: 8px 14px;
        }
        .tema button { background: var(--principal); color: black; }
    </style>

    <div class="tema" id="tema">
        <p class="aviso">A notice</p>
        <button>A button</button>
        <label>Main color
            <input type="color" value="#b07ce8"
                oninput="tema.style.setProperty('--principal', this.value)">
        </label>
        <label>Corners
            <input type="range" min="0" max="24" value="8"
                oninput="tema.style.setProperty('--radio', this.value + 'px')">
        </label>
    </div>


```

With them, respecting the system's dark mode takes a few lines:

```css

    :root {
        --fondo: white;
        --texto: black;
    }

    @media (prefers-color-scheme: dark) {
        :root {
            --fondo: #13151a;
            --texto: #e6e6ef;
        }
    }

    body {
        background: var(--fondo);
        color: var(--texto);
    }


```

---

## 4. Transitions and transforms

`transition` smooths the change from one value to another. `transform` moves, rotates or scales an element without pushing the others around. Hover over the buttons:

```html live

    <style>
        button {
            margin: 8px;
            padding: 12px 20px;
            border: 0;
            border-radius: 8px;
            background: #6d3fc0;
            color: white;
            transition: transform 0.2s ease-out, background 0.2s;
        }
        .sube:hover { transform: translateY(-6px); }
        .crece:hover { transform: scale(1.15); }
        .gira:hover { transform: rotate(8deg); background: #e0457b; }
    </style>

    <button class="sube">translateY</button>
    <button class="crece">scale</button>
    <button class="gira">rotate</button>


```

---

## 5. Animations

`@keyframes` defines the steps of an animation, and `animation` applies it without the user doing anything:

```html live

    <style>
        @keyframes girar {
            to { transform: rotate(360deg); }
        }
        @keyframes latir {
            50% { transform: scale(1.3); }
        }
        .cargando {
            width: 40px;
            height: 40px;
            border: 5px solid #3a3350;
            border-top-color: #b07ce8;
            border-radius: 50%;
            animation: girar 1s linear infinite;
        }
        .punto {
            width: 24px;
            height: 24px;
            margin-top: 16px;
            border-radius: 50%;
            background: #e0457b;
            animation: latir 1.2s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
            .cargando, .punto { animation-duration: 4s; }
            .punto { animation: none; }
        }
    </style>

    <div class="cargando"></div>
    <div class="punto"></div>


```

---

## 6. Accessibility

- Respect `prefers-reduced-motion`: movement makes some people dizzy. Reduce or remove animations, as in the example above.
- Do not remove the focus outline without adding another one. Keyboard users need it to know where they are.
- Mind the contrast: light grey text on white cannot be read.
- Do not convey something with color alone: add a text or an icon.

Move through the buttons with the `Tab` key and compare:

```html live

    <style>
        button { padding: 10px 16px; margin: 6px; }
        .mal:focus { outline: none; }
        .bien:focus-visible { outline: 3px solid #f5c46b; outline-offset: 3px; }
    </style>

    <button class="bien">First</button>
    <button class="mal">No outline</button>
    <button class="bien">Third</button>


```

**Remember:** with the browser developer tools you can simulate dark mode and reduced motion without changing your system.
