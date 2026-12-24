---
title: "Bootstrap Fundamentals"
---

# Fundamentals

Bootstrap is a **CSS framework** that ships ready-made components (buttons, menus, cards), a grid for layout and classes to adjust them. With a few classes you get a tidy page that adapts to phones.

Before starting, you should know <a href="/technologies/css/fundamentals" class="doc-link" title="CSS Fundamentals">CSS fundamentals</a> and <a href="/technologies/css/layout" class="doc-link" title="CSS layout">layout</a>. This guide uses version 5.3.

---

## 1. What Bootstrap gives you

You do not write CSS rules: you put in your HTML the classes Bootstrap has already defined. `card` draws a card and `btn btn-primary` a main button.

```html bootstrap

    <div class="card" style="max-width: 20rem">
        <div class="card-body">
            <h2 class="card-title h5">CSS notes</h2>
            <p class="card-text">Selectors, colors and layout.</p>
            <button type="button" class="btn btn-primary">Open</button>
        </div>
    </div>


```

**Note:** Bootstrap 6 is in alpha (a test version). For real projects use 5.3.

---

## 2. Installation

### 2.1. With a link

The quickest way is to load the files from a **CDN** (a server that distributes libraries). Copy this template:

```html

    <!doctype html>
    <html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
            integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"
            crossorigin="anonymous">
    </head>
    <body>
        <h1>Hello, Bootstrap</h1>
        <script
            src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-WyOxWvTyr1QaMPfiPJSv76iReVthorl5uWlFtZPyK0IEB0hGzo9y5Bp9mYanr8Bu"
            crossorigin="anonymous"></script>
    </body>
    </html>


```

The `integrity` attribute makes the browser reject the file if someone has changed it. The `bundle` file includes **Popper**, the library that positions dropdown menus.

### 2.2. With npm

In a project with <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Node.js website">Node.js</a> and a tool such as Vite:

```bash

    npm install bootstrap@5.3.9


```

And in your main JavaScript file:

```js

    import "bootstrap/dist/css/bootstrap.min.css";
    import "bootstrap/dist/js/bootstrap.bundle.min.js";


```

---

## 3. Containers

A **container** centers the content and leaves room on the sides. `container` changes its width in steps; `container-fluid` always takes the full width.

```html bootstrap

    <div class="container bg-primary-subtle p-3">container</div>
    <div class="container-fluid bg-success-subtle p-3 mt-2">
        container-fluid
    </div>


```

---

## 4. The grid

The grid splits each row into **12 columns**. It uses three pieces: a container, a row (`row`) and columns (`col`). `col` classes without a number share the space equally.

```html bootstrap

    <div class="container text-center">
        <div class="row g-2">
            <div class="col-12 col-sm-8">
                <div class="bg-primary-subtle rounded p-3">8 of 12</div>
            </div>
            <div class="col-12 col-sm-4">
                <div class="bg-success-subtle rounded p-3">4 of 12</div>
            </div>
            <div class="col">
                <div class="bg-warning-subtle rounded p-3">col</div>
            </div>
            <div class="col">
                <div class="bg-warning-subtle rounded p-3">col</div>
            </div>
        </div>
    </div>


```

`g-2` sets the gap between columns. A name such as `col-sm-4` means "4 columns from the `sm` step up"; below it, `col-12` applies.

| Step | Written | From |
|---|---|---|
| Extra small | `col-` | 0 px |
| Small | `col-sm-` | 576 px |
| Medium | `col-md-` | 768 px |
| Large | `col-lg-` | 992 px |
| Extra large | `col-xl-` | 1200 px |
| Huge | `col-xxl-` | 1400 px |

**Common mistake:** placing columns without their row. Spacing and sharing depend on `row`, so without it the layout breaks.

```html

    <!-- ❌ WRONG: the column hangs from the container -->
    <div class="container">
        <div class="col-6">Content</div>
    </div>

    <!-- ✅ CORRECT: container, row and column -->
    <div class="container">
        <div class="row">
            <div class="col-6">Content</div>
        </div>
    </div>


```

---

## 5. Utilities: spacing, text and color

**Utilities** are classes that do one thing. For spacing, the first letter says what (`m` margin, `p` padding), the second the side (`t` top, `b` bottom, `s` start, `e` end, `x` horizontal, `y` vertical) and the number how much, from `0` to `5`.

```html bootstrap

    <p class="mb-1">Small bottom margin</p>
    <p class="mt-4 ps-3 border-start border-4 border-primary">
        Top margin and padding at the start
    </p>
    <p class="text-success fw-bold">Green and bold</p>
    <p class="text-bg-warning rounded px-3 py-2">Background with readable text</p>
    <div class="d-flex justify-content-between align-items-center">
        <span>Left</span>
        <span class="badge text-bg-secondary">Right</span>
    </div>


```

You can look up every class in the <a href="https://getbootstrap.com/docs/5.3/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Bootstrap documentation">official documentation</a>.
