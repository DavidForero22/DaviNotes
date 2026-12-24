---
title: "Interactivity, Accessibility and Search Engines in HTML"
---

# Interactivity, accessibility and search engines

HTML already comes with disclosures, windows and popups that work with a mouse and with a keyboard. Here you will see how to use them, how to make your page work for everybody and what search engines and social networks read from it.

---

## 1. Disclosures: details and summary

Without a line of JavaScript, `<details>` shows or hides its content when you press the `<summary>`. If several share the same `name`, only one can be open at a time:

```html live

    <details name="faq" open>
        <summary>What is HTML?</summary>
        <p>The language that gives a page its structure.</p>
    </details>
    <details name="faq">
        <summary>Is it a programming language?</summary>
        <p>No: it is a markup language.</p>
    </details>


```

---

## 2. Windows with dialog

`<dialog>` is a window on top of the page. Opened with `showModal()`, it blocks the rest, moves the focus inside and closes with the `Esc` key. A form with `method="dialog"` closes it and keeps which button was pressed:

```html live

    <style>
        body { min-height: 11rem; }
    </style>

    <button id="open">Delete note</button>
    <p id="answer"></p>

    <dialog id="confirm">
        <form method="dialog">
            <p>Are you sure you want to delete it?</p>
            <button value="no">Cancel</button>
            <button value="yes">Delete</button>
        </form>
    </dialog>

    <script>
        const dialog = document.querySelector("#confirm");
        document.querySelector("#open").addEventListener("click", () => {
            dialog.returnValue = "";
            dialog.showModal();
        });
        dialog.addEventListener("close", () => {
            document.querySelector("#answer").textContent =
                dialog.returnValue === "yes" ? "Deleted" : "Not deleted";
        });
    </script>


```

**Note:** recent browsers can open it without JavaScript, with `<button commandfor="confirm" command="show-modal">`. Those older than late 2025 ignore it.

---

## 3. Popups with popover

The `popover` attribute turns any element into a layer that appears on top. The button is connected with `popovertarget`, and it closes when you click outside or press `Esc`:

```html live

    <style>
        body { min-height: 9rem; }
    </style>

    <button popovertarget="help">What is this?</button>

    <div id="help" popover>
        <p>A shortcut to save is Ctrl + S.</p>
    </div>


```

| You need | Use |
|---|---|
| The person to answer before going on | `<dialog>` with `showModal()` |
| A menu, a hint or a notice that closes itself | `popover` |
| To show or hide text where it is | `<details>` |

**Note:** `popover` works in browsers updated since 2025. If your audience uses older ones, check that the content is not lost.

---

## 4. Accessibility

An **accessible** page can be used without a mouse, without seeing the screen or with tired eyes. Most of it comes from using HTML well:

- A `<button>` to act and an `<a href>` to go somewhere. A `<div>` with a click cannot be used with a keyboard.
- A single `<h1>` and headings in order, without skipping levels.
- Alternative text on images and a `<label>` on fields.
- Enough contrast between text and background.
- The outline of the focused element always visible.

**Common mistake:** removing that outline because "it looks ugly". Whoever browses with the keyboard no longer knows where they are.

```css

    /* ❌ WRONG: the clue about the focus disappears */
    button:focus { outline: none; }

    /* ✅ CORRECT: the style changes, without removing it */
    button:focus-visible { outline: 3px solid #a78bfa; }


```

---

## 5. ARIA, only when needed

**ARIA** attributes explain to screen readers what HTML does not say. They do not change the look or add behavior, so the first rule is: if there is an HTML element that does what you want, use that one.

| Attribute | What for |
|---|---|
| `aria-label` | The name of a button that only has an icon |
| `aria-expanded` | Says whether something that unfolds is open |
| `aria-live` | Announces a text when it changes |
| `aria-hidden` | Hides a decoration from screen readers |

```html live

    <button id="add" aria-label="Add to favorites">★</button>
    <p id="status" aria-live="polite">No favorites</p>

    <script>
        let total = 0;
        document.querySelector("#add").addEventListener("click", () => {
            total += 1;
            document.querySelector("#status").textContent =
                `Favorites: ${total}`;
        });
    </script>


```

Badly used ARIA confuses more than using none.

---

## 6. Search engines and social networks

The `<head>` holds what is seen outside your page: in the results of a search engine and in the card that appears when a link is shared.

```html

    <title>HTML guide | DaviNotes</title>
    <meta name="description"
          content="Learn HTML from scratch, with live examples.">
    <link rel="canonical" href="https://example.com/html-guide">

    <!-- Open Graph: the card shown when sharing -->
    <meta property="og:title" content="HTML guide">
    <meta property="og:description" content="Learn HTML from scratch.">
    <meta property="og:image" content="https://example.com/cover.png">
    <meta property="og:url" content="https://example.com/html-guide">


```

- `title` and `description` should be different on each page. The search engine may show another text if it finds it more useful.
- `canonical` points out the main address when the same content is at several.
- `<meta name="robots" content="noindex">` asks for a page not to appear in search engines.
- Google does not use the old `keywords` tag.

---

## 7. Checking it

1. Go through the page using only `Tab`, `Enter` and `Esc`.
2. Zoom the text to 200% and check that nothing gets cut.
3. In Chrome, open the tools with `F12` and run **Lighthouse**, which reviews accessibility and search engines.

Automatic tools only find part of the problems: the keyboard test is still needed.

To go further, MDN explains the <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" class="doc-link" target="_blank" rel="noopener noreferrer" title="The dialog element on MDN">dialog element</a>, the <a href="https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" class="doc-link" target="_blank" rel="noopener noreferrer" title="Popover API on MDN">popover API</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/Accessibility" class="doc-link" target="_blank" rel="noopener noreferrer" title="Accessibility on MDN">accessibility</a>.
