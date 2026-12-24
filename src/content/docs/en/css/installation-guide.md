---
title: "CSS installation guide"
---

# Installation guide

CSS (*Cascading Style Sheets*) is the language that gives web pages their look: colors, fonts, sizes and placement. There is nothing to install, because the browser already understands it.

---

## 1. What you need

- An up-to-date **browser**, such as Firefox, Chrome, Edge or Safari.
- A **code editor**, such as <a href="https://code.visualstudio.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Visual Studio Code website">Visual Studio Code</a>.
- Basic HTML: CSS styles the elements you write with HTML.

---

## 2. Your first stylesheet

Create a folder with two files. The first one is `index.html`:

```html

    <!DOCTYPE html>
    <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>My first style</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <h1>Hello, CSS!</h1>
            <p>This page already has style.</p>
        </body>
    </html>


```

The second one is `styles.css`:

```css

    body {
        font-family: system-ui, sans-serif;
        text-align: center;
    }

    h1 {
        color: rebeccapurple;
    }


```

Open `index.html` with the browser. This is the result, with the same CSS written inside the page:

```html live

    <style>
        body {
            font-family: system-ui, sans-serif;
            text-align: center;
        }

        h1 {
            color: #b07ce8;
        }
    </style>

    <h1>Hello, CSS!</h1>
    <p>This page already has style.</p>


```

**Note:** the live examples in this guide use a dark background, which is why the purple is a bit lighter here.

---

## 3. The three ways of adding CSS

| Way | Where it goes | When to use it |
|---|---|---|
| External | In a `.css` file linked with `<link>` | Almost always |
| Internal | In a `<style>` tag | Tests and single pages |
| Inline | In the `style` attribute of an element | One-off cases |

**Common mistake:** writing the wrong path in `href`. If the page shows up without styles, check that `styles.css` is in the same folder and that the name matches, including capital letters.

---

## 4. The browser developer tools

Press `F12`, or right-click on an element and choose "Inspect". In the panel you will see the rules that apply to it, the ones crossed out because another one won, and you can change values to try them instantly. It is the normal way to debug CSS.

**Tip:** keep the <a href="https://developer.mozilla.org/en-US/docs/Web/CSS" class="doc-link" target="_blank" rel="noopener noreferrer" title="CSS reference on MDN">MDN CSS reference</a> at hand. For every property it shows its values and which browsers support it.
