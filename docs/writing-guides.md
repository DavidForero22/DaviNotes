# How to write a guide

⬅️ [Back to README](../README.md)

🌐 English · [Español](writing-guides.es.md)

Rules and advice for writing DaviNotes guides. To find out where each file goes and how to register it, see [adding-a-guide.md](adding-a-guide.md).

## Who you are writing for

Someone who is just starting and reaches the guide without knowing the vocabulary of the trade.

- Address the reader as **you**, with short sentences and one idea per paragraph.
- Explain **what something is for** first, and how to write it afterwards.
- Take nothing for granted: if you use a concept from another guide, say so.
- When it helps, compare with something from everyday life: "a variable is a box with a name".
- Write in your own words. Don't copy the official documentation; link to it.

## Structure

```markdown
---
title: "PHP Fundamentals"
---

# PHP Fundamentals

What you are going to learn and what the technology is, in one or two paragraphs.

---

## 1. Basic syntax

Explanation, example and, if there is one, the common mistake.

### 1.1. Embedding PHP in HTML

---

## 2. Variables and constants
```

- Only one `#` title per guide.
- The **first paragraph** is used as the page description in search engines: it must make sense on its own.
- Numbered sections: `## 1.`, `### 1.1.` and, if a third level is needed, `#### A)`.
- Separate the `##` sections with a `---` line.
- Don't write a table of contents: it is generated. It lists every `##` and, from the lower levels, only the numbered (`1.1.`) or lettered (`A)`) ones.
- Numbering starts at 1 in every guide. To refer to another section: "section 3" (same guide) or "section 3 of lesson 2" (another guide; lessons carry the number of the side menu).
- Title each section with what will be found inside ("Variables and constants", not "More things"): the search links to those sections.

Installation guides work the same way, and end by checking that everything runs (a command that prints the version, a first program).

## Text

- The first time a term appears, write it in **bold** (it looks highlighted) and explain it in the same sentence. If it is a short clarification, use parentheses: "*compile* (translate into a program the computer can run)".
- Command, file, function and value names go as `code`.
- To enumerate things that have a name, use a list with the name in bold. To compare several features, use a table.
- In the Spanish guides, mark interface texts that are in English: `<span lang="en">Add to PATH</span>`. That way screen readers pronounce them correctly.
- **Don't use emojis.** They change with the operating system. The only two exceptions are the `❌` and `✅` marks inside code blocks, which the site replaces at build time.

## The highlighter: bold text

In the guides, everything you write in **bold** appears as if marked with a violet highlighter. It is part of the personality of the site, and it only works if used sparingly:

- Mark the **term being explained**, or the idea the reader must not miss.
- Few words: a term or an expression, not a whole sentence.
- As a rule of thumb, one or two marks per paragraph. If everything is highlighted, nothing stands out.
- For file names, commands or code use `code`, not bold.
- Inside a "Common mistake" note, bold text is not highlighted: the note already has its own color.

## Notes with a label

A paragraph that starts with one of these words in bold, followed by a colon, becomes a note with its own label and icon:

| Write (English) | Write (Spanish) | Purpose | Look |
| :--- | :--- | :--- | :--- |
| `**Common mistake:**` | `**Error habitual:**` | A mistake beginners really make | Reddish, with `!` |
| `**Note:**` | `**Nota:**` | A fact that completes the explanation | Violet, with `i` |
| `**Tip:**` / `**Remember:**` | `**Consejo:**` / `**Recuerda:**` | A good practice | Violet, with `+` |
| `**Important:**` | `**Importante:**` | Something that breaks things if skipped | Violet, with `!` |

```markdown
**Tip:** always write `type="button"` on buttons that don't submit the form.
```

- The note is **that paragraph**: write everything in it. Whatever comes after is normal text again.
- There is no need to start with a capital letter: the site adds it, since the text moves to its own line.
- Use them sparingly. Two notes in a row are usually one.
- Other bold text with a colon ("**Syntax:**", "**Rule of thumb:**") is not a note: it just looks highlighted.

Inside a list written in HTML (the steps of the installation guides) Markdown is not interpreted, so the note is written by hand:

```html
<li>
  <div class="note note-important">
    <span class="note-label">Important</span>
    Before clicking "Install Now", tick the box below.
  </div>
</li>
```

The classes are `note-error`, `note-note`, `note-tip` and `note-important`.

## Code blocks

Always state the language (`php`, `js`, `jsx`, `java`, `python`, `html`, `sql`, `bash`, `astro`, `json`, `plaintext`...) and keep this format: one blank line at the start, the code indented four spaces and two blank lines before closing. That space is the margin seen on the page.

````markdown
```php

    <?php
    echo "Hello, world!"; // Output: Hello, world!
    ?>


```
````

- Small examples that teach a single thing. If it goes over about 30 lines, split it.
- They must be copyable and work. If you leave a part out, write `...` where it is missing.
- Try to keep lines under about 70 characters: on mobile, blocks without correct or wrong examples scroll sideways.
- To request data, use <a href="https://jsonplaceholder.typicode.com/">JSONPlaceholder</a> and show the expected response. Do not point at it a wrong example that sends requests without end.
- Show the result in a comment: `// Output: 15.5`, `# Output: 15.5` (`Muestra:` or `Resultado:` in Spanish).
- Use English names for variables and functions (`$age`, `addTax`) and translate the comments and the texts the user sees.

## Live examples

A word after the language of a block lets the reader see the example working under the code:

| Block | What is shown | When it loads |
| :--- | :--- | :--- |
| `html live` | The result of the HTML, with its CSS (`<style>`) and JavaScript (`<script>`) | By itself, when the reader gets close |
| `js live` | What `console.log` writes | By itself, when the reader gets close |
| `html tailwind` | Like `html live`, with the Tailwind CSS generated while the site builds. It accepts a `<style type="text/tailwindcss">`, and only generates the classes written in `class` attributes | On its own, when it comes near |
| `html bootstrap` | Like `html live`, with the Bootstrap the site serves, in dark mode. Give the box enough height if there is a dropdown or a modal | On its own, when it comes near |
| `js three` | A Three.js 3D scene | When "Run" is pressed |

````markdown
```js live

    console.log(2 + 2); // Output: 4


```
````

- The code must work **as a whole**: it is exactly what runs.
- `js live` blocks run as a module: in strict mode and with `await` available.
- In 3D examples, import `three` as in a project and add the canvas to `document.body` using `window.innerWidth` and `window.innerHeight`.
- If a 3D example imports a new addon (`three/addons/...`), first add it to the list in [`vendor.ts`](../src/data/vendor.ts).
- Do not mark as live a block with `❌` and `✅` cases, or one that loads files from another domain.
- Links and forms do not leave the box: it shows where they would go and what they would send.

## Correct and wrong examples

They show a mistake beginners really make, next to its fix. They have two parts:

1. A **Common mistake:** [note](#notes-with-a-label) that says what is done wrong, what happens and how to fix it.
2. A code block with the wrong case and then the correct one.

````markdown
**Common mistake:** comparing strings with `==`. It checks whether they are the same object, not whether they contain the same text. Use `.equals()`.

```java

    String password = new String("secret");

    // ❌ WRONG: compares memory positions
    if (password == "secret") { ... }

    // ✅ CORRECT: compares the characters
    if (password.equals("secret")) { ... }


```
````

On the site, the wrong case appears on a reddish background with a cross in the margin, and the correct one on a greenish background with a tick. Long lines wrap, so nothing is cut off on mobile. The code before the first mark is not tinted.

### How to write the mark

- At the **start of a comment**, on its own line, with the comment syntax of the language: `//`, `#`, `--`, `<!-- -->` or `{/* */}`. In `plaintext`, at the start of the line.
- After the mark, a word in capitals, a colon and the explanation. The site shows the word with only its first letter capitalized.
- The comment has **the same indentation** as the code it refers to.
- `❌` first, then `✅`. There can be more than two cases.

| When | English | Spanish |
| :--- | :--- | :--- |
| The usual | `WRONG` / `CORRECT` | `INCORRECTO` / `CORRECTO` |
| There is a security or data loss risk | `DANGEROUS` / `SAFE` | `PELIGROSO` / `SEGURO` |
| Comparing the effect of using something | `WITHOUT` / `WITH` | `SIN` / `CON` |

If you need to be more precise, use parentheses: `❌ WRONG (if you want the value): ...`. If the mistake produces a message, quote it: `(Parse error: ...)`. That way whoever sees it on their screen recognizes it.

### Where a case ends

A case runs from its mark until the first of these:

- the next mark;
- a line indented less than the mark's comment (the end of a class or a tag);
- the PHP `?>`, or the `---` that closes the Astro block the mark is in;
- **two blank lines in a row**.

The two blank lines are useful when the code that follows belongs to no case and has the same indentation:

```jsx
    // ✅ WITH useCallback: React keeps the same function
    const handleClick = useCallback(() => {}, []);


    return <ChildButton onClick={handleClick} />;
```

### What not to do

- Don't use `❌` or `✅` for anything else inside a code block (for instance, in a text the program prints): they would be taken as a mark and disappear.
- Don't put the mark at the end of a line of code.
- Don't use them outside a code block: in normal text or in a table they would look like emojis.
- Don't mark as wrong something that is just another valid way of doing it.

## Links and images

External links are written in HTML, so that they open in a new tab and carry the ↗ arrow:

```html
<a href="https://laravel.com/docs" class="doc-link" target="_blank" rel="noopener noreferrer" title="Official Laravel documentation">official Laravel documentation</a>
```

- Link to the official source, with a text that says where it leads (not "here").
- Images go in `public/images/`, inside `<figure class="doc-img">`, with an alternative text that describes them and a `<figcaption>`. Leave a blank line around the image so that Markdown is interpreted.
- If a diagram carries information, repeat it in text below.
- Use your own images or ones whose license allows it.

## The two languages

- Every guide exists in `en` and `es`, with the same file name, the same sections and the same examples.
- If you change one, change the other.
- Notes use their own words in each language (see the table in [notes](#notes-with-a-label)).

## Before publishing

- [ ] The first paragraph explains what the guide is about.
- [ ] The side menu index shows the sections you expect.
- [ ] The highlighting points at few things, and the important ones.
- [ ] Notes show their label.
- [ ] Every code block has its language.
- [ ] In the correct and wrong examples, exactly what belongs to each case is tinted.
- [ ] You have looked at it on a narrow screen (mobile).
- [ ] Links work.
- [ ] The English and Spanish versions say the same.
- [ ] `npm run build` finishes without errors.
