---
title: "Arrays and objects in JavaScript"
---

# Arrays and objects

You almost never work with a single piece of data. Arrays hold ordered lists and objects group data by name. Between them you can represent almost anything: a shopping cart, a list of users or the response of a server.

---

## 1. Arrays

An **array** is an ordered list. Each element has a position, and the first one is `0`.

```js live

    const colors = ["red", "green"];

    colors.push("blue");            // adds at the end
    console.log(colors);
    console.log(colors[0]);         // first element
    console.log(colors.at(-1));     // last element
    console.log(colors.length);     // how many there are

    colors.pop();                   // removes the last one
    console.log(colors.includes("blue"));


```

---

## 2. Methods to loop and transform

These methods receive a function and apply it to each element. They do not change the original array.

| Method | Returns |
| :--- | :--- |
| `map` | A new array with every element transformed |
| `filter` | Only the elements that meet a condition |
| `find` | The first element that meets it |
| `reduce` | A single value built from all of them |

```js live

    const prices = [12, 5, 30, 8];

    console.log(prices.map((price) => price * 2));
    console.log(prices.filter((price) => price > 10));
    console.log(prices.find((price) => price < 10));
    console.log(prices.reduce((total, price) => total + price, 0));


```

**Common mistake:** sorting numbers with a bare `sort()`. It compares them as text, so `100` comes before `25`. Pass it a comparison function.

```js

    const scores = [100, 25, 9];

    // ❌ WRONG: the result is [100, 25, 9]
    scores.sort();

    // ✅ CORRECT: the result is [9, 25, 100]
    scores.sort((a, b) => a - b);


```

**Note:** `sort` does change the array. If you want to keep the original, use `toSorted`.

---

## 3. Objects

An **object** groups related data. Each piece is a **property** with a name and a value. When the value is a function, it is called a **method**.

```js live

    const user = {
        name: "Ana",
        age: 28,
        greet() {
            return `I am ${this.name}`; // this is the object itself
        },
    };

    user.age = 29;
    user.city = "Seville";

    console.log(user.name);
    console.log(user["age"]);
    console.log(user.greet());
    console.log(Object.keys(user));


```

---

## 4. Destructuring and spread

**Destructuring** takes values out of an object or array into separate variables. **Spread** (`...`) copies its content into another one.

```js live

    const product = { title: "Keyboard", price: 40, stock: 3 };
    const { title, price } = product;
    console.log(title, price);

    const [first, second] = ["gold", "silver"];
    console.log(first, second);

    const sale = { ...product, price: 30 };
    console.log(sale);
    console.log(product.price); // the original does not change


```

---

## 5. Assigning is not copying

A variable with an object holds a **reference** (the address of the object), not the whole object.

```js live

    const original = { theme: "dark" };

    const sameObject = original;
    const copy = { ...original };

    original.theme = "light";

    console.log(sameObject.theme); // changes: it is the same object
    console.log(copy.theme);       // does not change: it is a copy


```

**Remember:** `...` copies only the first level. If there are objects inside objects, use `structuredClone`.

---

## 6. Classes

A **class** is a mold to create objects with the same properties and methods. `extends` creates a class from another one.

```js live

    class Animal {
        constructor(name) {
            this.name = name;
        }

        speak() {
            return `${this.name} makes a noise`;
        }
    }

    class Dog extends Animal {
        speak() {
            return `${this.name} barks`;
        }
    }

    console.log(new Animal("Creature").speak());
    console.log(new Dog("Toby").speak());


```

---

## 7. Modules

A **module** is a file that shares part of its code. `export` publishes and `import` picks up.

```js

    // math.js
    export const TAX = 0.21;

    export default function addTax(price) {
        return price * (1 + TAX);
    }


```

```js

    // main.js
    import addTax, { TAX } from "./math.js";

    console.log(TAX, addTax(100));


```

In the browser, the main file is loaded with `<script type="module" src="main.js"></script>`.

**Important:** modules do not work when you open the file with a double click. You need a local server, for example with `npx serve .`.

---

## 8. JSON

**JSON** is a text format to store and send data. It looks like a JavaScript object, but it is a string.

```js live

    const settings = { sound: true, level: 3 };

    const text = JSON.stringify(settings); // object to text
    console.log(text);

    const data = JSON.parse(text);         // text to object
    console.log(data.level + 1);


```
