---
title: "JavaScript fundamentals"
---

# Fundamentals

JavaScript is the programming language of the web: HTML provides the content, CSS the look and JavaScript the behavior. With it a page can react to what you do, calculate, request data and change without reloading.

Examples with a "Result" box run on this very page. The most useful way to see what happens is `console.log`, which writes to the console.

---

## 1. Variables

A **variable** is a box with a name where you keep a value. They are declared with two words:

- `const`: the name always points to the same value.
- `let`: the value can change.

```js live

    const name = "Ana";
    let points = 10;

    points = points + 5;
    console.log(name, points);


```

**Tip:** use `const` by default and switch to `let` only when you need to reassign. You will see `var` in old code; new code does not need it.

**Common mistake:** reassigning a constant. The program stops with a `TypeError`.

```js

    // ❌ WRONG (TypeError: Assignment to constant variable)
    const total = 10;
    total = 20;

    // ✅ CORRECT: if it is going to change, declare it with let
    let score = 10;
    score = 20;


```

---

## 2. Data types

Every value has a **type**, which decides what you can do with it.

| Type | What it holds | Example |
| :--- | :--- | :--- |
| `string` | Text | `"hello"` |
| `number` | Numbers, with or without decimals | `42`, `3.5` |
| `boolean` | True or false | `true`, `false` |
| `undefined` | No value yet | `let x;` |
| `null` | Empty on purpose | `null` |
| `object` | Groups of data | `{ age: 20 }`, `[1, 2]` |

The `typeof` operator tells the type of a value:

```js live

    let city;

    console.log(typeof "hello");
    console.log(typeof 3.5);
    console.log(typeof true);
    console.log(city);


```

**Note:** because of an old mistake in the language, `typeof null` returns `"object"`. To know whether a value is `null`, compare it with `=== null`.

### 2.1. Template strings

With backticks you can put values inside a text using `${}`:

```js live

    const product = "Notebook";
    const price = 2.5;

    console.log(`${product}: ${price} euros`);
    console.log(`Three cost ${price * 3} euros`);


```

---

## 3. Operators

The arithmetic operators are `+`, `-`, `*`, `/`, `%` (remainder of a division) and `**` (power). To compare, use `===`, `!==`, `>`, `<`, `>=` and `<=`. To combine conditions, `&&` (and), `||` (or) and `!` (not).

```js live

    console.log(7 % 2);          // remainder
    console.log(2 ** 3);         // power
    console.log(5 > 3 && 2 > 4);
    console.log(5 > 3 || 2 > 4);


```

**Common mistake:** comparing with `==`. It converts the types before comparing and gives unexpected results. Use `===`, which requires the same type and the same value.

```js

    // ❌ WRONG: both give true
    console.log(0 == "");
    console.log("1" == 1);

    // ✅ CORRECT: both give false
    console.log(0 === "");
    console.log("1" === 1);


```

The `??` operator gives a fallback value only when the left side is `null` or `undefined`:

```js live

    const savedVolume = 0;

    console.log(savedVolume ?? 50); // 0 is a valid value
    console.log(savedVolume || 50); // || also discards 0


```

---

## 4. Conditionals

`if` runs a block only if the condition is true. With `else if` and `else` you cover the other cases.

```js live

    const grade = 7;

    if (grade >= 9) {
        console.log("Outstanding");
    } else if (grade >= 5) {
        console.log("Passed");
    } else {
        console.log("Failed");
    }

    // Ternary operator: condition ? ifTrue : ifFalse
    console.log(grade >= 5 ? "Goes on" : "Repeats");


```

---

## 5. Loops

A **loop** repeats a block. Use `for` when you know how many times, `while` as long as a condition is true and `for...of` to go through a list.

```js live

    for (let i = 1; i <= 3; i++) {
        console.log("Round " + i);
    }

    for (const fruit of ["pear", "kiwi"]) {
        console.log(fruit);
    }

    let fuel = 3;
    while (fuel > 0) {
        fuel--;
    }
    console.log("Fuel:", fuel);


```

**Important:** make sure the condition of a `while` eventually becomes false. Otherwise the loop never ends and the tab freezes.

---

## 6. Functions

A **function** is a named block of code that you can use many times. It receives data (parameters) and can give back a result with `return`.

```js live

    function add(a, b) {
        return a + b;
    }

    // Arrow function: the short form
    const double = (number) => number * 2;

    // Parameter with a default value
    const greet = (name = "visitor") => `Hello, ${name}`;

    console.log(add(2, 3));
    console.log(double(8));
    console.log(greet());


```

**Common mistake:** forgetting `return`. The function does the calculation, but gives back `undefined`.

```js

    // ❌ WRONG: it returns nothing
    function area(side) {
        side * side;
    }

    // ✅ CORRECT: it returns the result
    function square(side) {
        return side * side;
    }


```

---

## 7. Variable scope

The **scope** is the area of the code where a variable exists. With `const` and `let`, it is the `{}` block where it is declared.

```js live

    const outside = "visible in the whole program";

    if (true) {
        const inside = "only exists in here";
        console.log(outside);
        console.log(inside);
    }

    console.log(typeof inside); // outside the block it no longer exists


```

In the next lesson you will group data with arrays and objects. The best reference is <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" class="doc-link" target="_blank" rel="noopener noreferrer" title="JavaScript documentation on MDN">MDN Web Docs</a>.
