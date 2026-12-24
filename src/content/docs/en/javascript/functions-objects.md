---
title: "Functions and Objects in Depth in JavaScript"
---

# Functions and objects in depth

You already know how to write functions and create objects. Here you will see what happens underneath: why a function remembers variables, where `this` comes from and how objects share methods. These three cause the strangest bugs.

---

## 1. Functions are values

In JavaScript a function can be stored, passed and returned like any other value. A function that receives or returns another one is a **higher-order function**.

```js live

    const shout = (text) => text.toUpperCase() + "!";
    const whisper = (text) => text.toLowerCase() + "...";

    // Receives a function and uses it
    function speak(format) {
        return format("Hello");
    }

    console.log(speak(shout));
    console.log(speak(whisper));

    // Returns a new function
    const multiplyBy = (factor) => (number) => number * factor;
    const triple = multiplyBy(3);
    console.log(triple(5));


```

**Common mistake:** calling the function when you only meant to pass it. With parentheses it runs right away and what travels is its result.

```js

    // ❌ WRONG: save runs now, without waiting for the click
    button.addEventListener("click", save());

    // ✅ CORRECT: the function is passed
    button.addEventListener("click", save);


```

---

## 2. Closures

A function remembers the variables of the place where it was **created**, even after that place has finished running. That function, together with what it remembers, is called a **closure**.

```js live

    function createCounter() {
        let count = 0; // only the inner function can touch it

        return () => {
            count += 1;
            return count;
        };
    }

    const visits = createCounter();
    const clicks = createCounter();

    console.log(visits());
    console.log(visits());
    console.log(clicks()); // each counter has its own variable


```

### 2.1. What they are for

They keep data that nothing else can change. A very common case is **waiting until the user stops typing** before doing something (called *debounce*): the closure remembers the pending timer.

```html live

    <label for="search">Search for something</label>
    <input id="search" type="text">
    <p id="status">Type and wait a moment.</p>

    <script>
        function debounce(action, delay) {
            let timer; // remembered from one key to the next

            return (value) => {
                clearTimeout(timer);
                timer = setTimeout(() => action(value), delay);
            };
        }

        const status = document.querySelector("#status");
        const search = debounce((text) => {
            status.textContent = `Searching for "${text}"`;
        }, 600);

        document.querySelector("#search")
            .addEventListener("input", (event) => {
                search(event.target.value);
            });
    </script>


```

### 2.2. The case of loops

A closure remembers the **variable**, not the value it had. With `var` there is a single variable for the whole loop; with `let`, a new one on each turn.

```js live

    const withVar = [];
    for (var i = 0; i < 3; i++) withVar.push(() => i);

    const withLet = [];
    for (let j = 0; j < 3; j++) withLet.push(() => j);

    console.log(withVar.map((read) => read()));
    console.log(withLet.map((read) => read()));


```

**Tip:** always use `const` and `let`. `var` is only for reading old code.

---

## 3. The value of this

`this` does not depend on where the function is written, but on **how it is called**. In `user.greet()`, `this` is what comes before the dot.

| How it is called | `this` is |
|---|---|
| `object.method()` | The object before the dot |
| `method()` on its own, in a module or class | `undefined` |
| `new Thing()` | The new object |
| `fn.call(value)` or `fn.apply(value)` | The value you pass |
| An arrow function | The `this` of where it was written |

### 3.1. When it gets lost

If you take a method out of its object, there is nothing before the dot when you call it:

```js live

    const user = {
        name: "Ana",
        greet() {
            return `Hi, I am ${this.name}`;
        },
    };

    console.log(user.greet());

    const greet = user.greet; // just the function, without the object

    try {
        greet();
    } catch (error) {
        console.log(error.name);
    }


```

It often happens when you hand a method to `setTimeout` or to an event. Fix it with `bind`, which creates a copy with `this` fixed, or by wrapping the call in an arrow:

```js live

    const timer = {
        label: "Tea",
        finish() {
            console.log(`${this.label}: time is up`);
        },
    };

    setTimeout(timer.finish.bind(timer), 100);
    setTimeout(() => timer.finish(), 200);


```

### 3.2. Arrow functions

An arrow has no `this` of its own: it uses that of the surrounding function. That is handy inside a method, and a problem if the arrow **is** the method.

```js

    // ✅ CORRECT: the arrow uses the this of show
    const list = {
        owner: "Ana",
        items: ["bread", "milk"],
        show() {
            this.items.forEach((item) => {
                console.log(`${this.owner}: ${item}`);
            });
        },
    };

    // ❌ WRONG: the arrow does not get the object as this
    const user = {
        name: "Ana",
        greet: () => `I am ${this.name}`,
    };


```

---

## 4. Prototypes

Every object has a hidden link to another one, its **prototype**. If you ask for a property it does not have, JavaScript looks for it in the prototype, then in the prototype's prototype, and so on to the end: the **prototype chain**.

```js live

    const animal = {
        eats: true,
        describe() {
            return `${this.name} eats`;
        },
    };

    const rabbit = Object.create(animal); // animal is its prototype
    rabbit.name = "Snowball";

    console.log(rabbit.describe());             // inherited method
    console.log(rabbit.eats);
    console.log(Object.hasOwn(rabbit, "eats")); // not its own
    console.log(Object.getPrototypeOf(rabbit) === animal);


```

Classes use this same mechanism. Methods exist only once, in the prototype, and all objects share them:

```js live

    class User {
        constructor(name) {
            this.name = name; // each object has its own
        }

        greet() {             // shared in User.prototype
            return `Hi, ${this.name}`;
        }
    }

    const ana = new User("Ana");
    const luis = new User("Luis");

    console.log(ana.greet === luis.greet);
    console.log(Object.getPrototypeOf(ana) === User.prototype);
    console.log(Object.keys(ana));


```

**Important:** do not add methods to `Array.prototype` or `Object.prototype`. The whole program would inherit them, libraries included.

---

## 5. Classes in depth

Besides `extends`, classes let you hide data, compute properties and define methods that belong to the class and not to each object.

```js live

    class Account {
        #balance = 0; // private: only used inside the class

        constructor(owner) {
            this.owner = owner;
        }

        deposit(amount) {
            if (amount <= 0) {
                throw new Error("The amount must be positive");
            }
            this.#balance += amount;
        }

        get balance() {           // read like a property
            return this.#balance;
        }

        static compare(a, b) {    // called on the class
            return a.balance - b.balance;
        }
    }

    class SavingsAccount extends Account {
        constructor(owner, rate) {
            super(owner);         // required before using this
            this.rate = rate;
        }

        addInterest() {
            this.deposit(this.balance * this.rate);
        }
    }

    const savings = new SavingsAccount("Ana", 0.02);
    savings.deposit(1000);
    savings.addInterest();

    console.log(savings.balance);
    console.log(savings instanceof Account);
    const accounts = [savings, new Account("Luis")];
    accounts.sort(Account.compare); // lowest balance first
    console.log(accounts.map((account) => account.owner));


```

`super.method()` calls the parent's version, to extend it instead of replacing it.

---

## 6. What to use in each case

| You need | A good choice |
|---|---|
| To remember data between calls | A closure |
| Many objects with the same methods | A class |
| To hide the state of an object | A `#private` field |
| To combine separate abilities | Functions that receive objects |

Inheritance only fits when the child **is a** kind of the parent: a savings account is an account. For "a car has an engine", keep the engine in a property. That is called **composition** and usually causes fewer problems.

To go further, MDN explains <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures" class="doc-link" target="_blank" rel="noopener noreferrer" title="Closures on MDN">closures</a>, the <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this" class="doc-link" target="_blank" rel="noopener noreferrer" title="this on MDN">this</a> operator and the <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain" class="doc-link" target="_blank" rel="noopener noreferrer" title="Prototype chain on MDN">prototype chain</a>.
