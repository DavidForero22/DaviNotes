---
title: "Code Quality in JavaScript"
---

# Code quality

A program that works today is not enough: you have to understand why it fails and be able to change it without breaking anything. Here you will see how to handle errors, debug, write tests and lean on the tools that review code for you.

---

## 1. Errors that say something

With `throw` you report that something cannot be done. Always throw an **Error**, not a piece of text: it keeps the message and the place where it happened.

If you create your own error classes, whoever catches them can tell them apart:

```js live

    class ValidationError extends Error {
        constructor(field, message) {
            super(message);
            this.name = "ValidationError";
            this.field = field;
        }
    }

    function register(user) {
        if (!user.email.includes("@")) {
            throw new ValidationError("email", "The @ is missing");
        }
        return "User registered";
    }

    try {
        console.log(register({ email: "ana.example.com" }));
    } catch (error) {
        if (!(error instanceof ValidationError)) throw error;
        console.log(`${error.field}: ${error.message}`);
    } finally {
        console.log("This always runs");
    }


```

Catch only the errors you know how to solve and throw the rest again. To add context without losing the original error, use `cause`:

```js live

    function readSettings(text) {
        try {
            return JSON.parse(text);
        } catch (error) {
            throw new Error("Invalid settings", { cause: error });
        }
    }

    try {
        readSettings("{theme: dark}");
    } catch (error) {
        console.log(error.message);
        console.log("Cause:", error.cause.name);
    }


```

**Common mistake:** an empty `catch`. The failure vanishes, the program goes on with wrong data and nobody knows why.

```js

    // ❌ WRONG: the error gets lost
    try {
        await saveOrder(order);
    } catch {}

    // ✅ CORRECT: it is logged and the person using the page is told
    try {
        await saveOrder(order);
    } catch (error) {
        console.error(error);
        showMessage("The order could not be saved");
    }


```

---

## 2. Debugging

**Debugging** is looking for the cause of a failure by watching what the program does step by step.

1. Read the whole message. Below it is the **call stack**: which function called which, with file and line.
2. Open the browser tools with `F12` and go to **Sources** (or **Debugger**).
3. Click a line number to set a **breakpoint**.
4. Repeat the action. The program stops there and you can see the variables and move line by line.

The `debugger` word does the same from the code. And the console has more than `log`:

```js

    debugger;                    // stops here if F12 is open

    console.table(users);        // a list of objects as a table
    console.group("Order 42");   // groups the next messages
    console.warn("Out of stock");
    console.groupEnd();
    console.time("sort");        // measures how long something takes
    items.sort(byDate);
    console.timeEnd("sort");


```

---

## 3. Tests

A **test** is code that checks other code. If a change breaks something, you find out right away and not when somebody else does.

Node.js ships what you need with nothing to install. First, the function:

```js

    // price.js
    export function applyDiscount(price, percent) {
        if (percent < 0 || percent > 100) {
            throw new RangeError("Invalid discount");
        }
        return price - (price * percent) / 100;
    }


```

Then its tests, in a file that ends in `.test.js`:

```js

    // price.test.js
    import { test } from "node:test";
    import assert from "node:assert/strict";
    import { applyDiscount } from "./price.js";

    test("subtracts the given percentage", () => {
        assert.equal(applyDiscount(80, 25), 60);
    });

    test("rejects an impossible discount", () => {
        assert.throws(() => applyDiscount(80, 120), RangeError);
    });


```

```bash

    node --test           # runs all the tests
    node --test --watch   # repeats them when you save


```

Test the edge cases above all: zero, empty lists, missing data and values out of range. That is where failures hide.

**Tip:** when a bug shows up, first write a test that reproduces it and fix it afterwards. That way it will not come back without you knowing.

---

## 4. Projects with npm

**npm** installs other people's code and keeps the list in `package.json`.

```bash

    npm init -y               # creates package.json
    npm pkg set type=module   # allows import and export
    npm install date-fns      # a dependency of the program
    npm install -D prettier   # a tool only for development


```

In `scripts` you name your usual tasks, which you launch with `npm run`:

```json

    {
        "type": "module",
        "scripts": {
            "test": "node --test",
            "format": "prettier . --write"
        },
        "dependencies": {
            "date-fns": "^4.1.0"
        }
    }


```

The `^` sign accepts newer versions that do not change the first number. The `package-lock.json` file records the exact versions: **commit it to Git**, and on a server install with `npm ci`. The `node_modules` folder is not committed.

**Important:** before installing a package, check that the name is spelled right and that it is maintained. There are malicious packages with names almost identical to popular ones.

---

## 5. Tools that review for you

| Tool | What it does |
|---|---|
| <a href="https://eslint.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="ESLint website">ESLint</a> | Points out likely mistakes, such as unused variables |
| <a href="https://prettier.io/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Prettier website">Prettier</a> | Gives all the code the same format |
| <a href="https://www.typescriptlang.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="TypeScript website">TypeScript</a> | Adds types and warns before running |

```bash

    npm init @eslint/config@latest   # creates the configuration
    npx eslint .                     # reviews the project
    npx prettier . --write           # tidies the format


```

To go further, see <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" class="doc-link" target="_blank" rel="noopener noreferrer" title="Error on MDN">errors on MDN</a> and the <a href="https://nodejs.org/api/test.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="Tests in Node.js">Node.js test runner</a>.
