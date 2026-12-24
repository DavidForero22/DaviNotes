---
title: "JavaScript installation guide"
---

# JavaScript installation guide

JavaScript is already installed: every browser can run it. In this guide you will set up an editor, write your first program and, if you wish, install Node.js to run code outside the browser.

---

## 1. What you need

- An up-to-date browser (Chrome, Edge, Firefox or Safari).
- A code editor, such as <a href="https://code.visualstudio.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Official Visual Studio Code website">Visual Studio Code</a>.

---

## 2. Try it in the browser console

The **console** is a panel of the browser where you can type JavaScript and see the result right away.

1. Open any page and press `F12` (on Mac, `Cmd + Option + I`).
2. Go to the Console tab.
3. Type `2 + 2` and press `Enter`.

It is the best place to try short ideas. What you type there is lost when you reload the page.

---

## 3. Your first program

Create a folder with two files: `index.html`, the page, and `script.js`, the code.

```html

    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>My first program</title>
        <script src="script.js" defer></script>
    </head>
    <body>
        <h1>Hello</h1>
    </body>
    </html>


```

```js

    // script.js
    const title = document.querySelector("h1");
    title.textContent = "Hello from JavaScript";

    console.log("The program has run");


```

Open `index.html` with a double click. The title will have changed and you will see the message in the console.

**Important:** the `defer` attribute makes the code run once the page has been read. Without it, the script would look for a title that does not exist yet.

In these guides, examples with a "Result" box run on the page itself. `console.log` is used to show values:

```js live

    const name = "Ana";
    console.log("Hello, " + name);
    console.log(2 + 2);


```

---

## 4. Node.js (optional)

**Node.js** runs JavaScript on your computer, without a browser. You will need it to program servers or to use tools such as Vite and React.

Download the **LTS** version from the <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Official Node.js website">official Node.js website</a>, open a new terminal and check that it works:

```bash

    node -v

    # Run a file
    node script.js


```

**Note:** Node.js has no `document`, because there is no page. The example above works in the browser, but not with `node`.
