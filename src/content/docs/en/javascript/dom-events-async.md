---
title: "DOM, events and asynchrony in JavaScript"
---

# DOM, events and asynchrony

This is where JavaScript touches the page: changing what you see, responding to clicks and forms, and requesting data without reloading. In the examples with a "Result" box you can click and type.

---

## 1. The DOM

The **DOM** is the representation of the page as a tree of objects. By changing those objects you change what is shown. With `querySelector` you pick an element using a CSS selector.

```html live

    <p id="status">Offline</p>

    <style>
        .online { color: #72f088; font-weight: bold; }
    </style>

    <script>
        const status = document.querySelector("#status");
        status.textContent = "Online";
        status.classList.add("online");
    </script>


```

**Note:** `querySelectorAll` returns every element that matches, not just the first one.

---

## 2. Creating elements

```html live

    <ul id="list"></ul>

    <script>
        const list = document.querySelector("#list");

        for (const task of ["Study", "Practice", "Rest"]) {
            const item = document.createElement("li");
            item.textContent = task;
            list.append(item);
        }
    </script>


```

**Common mistake:** putting text written by the user into `innerHTML`. The browser reads it as HTML, and someone can slip their own code into your page. Use `textContent`.

```js

    // ❌ DANGEROUS: the comment is read as HTML
    box.innerHTML = userComment;

    // ✅ SAFE: it is shown as text
    box.textContent = userComment;


```

---

## 3. Events

An **event** is something that happens: a click, a key, a form being sent. With `addEventListener` you say which function to run when it does.

```html live

    <button type="button" id="counter">Clicks: 0</button>

    <script>
        const counter = document.querySelector("#counter");
        let clicks = 0;

        counter.addEventListener("click", () => {
            clicks++;
            counter.textContent = `Clicks: ${clicks}`;
        });
    </script>


```

**Common mistake:** calling the function instead of passing it. With the parentheses it runs right away, not on click.

```js

    // ❌ WRONG: save() runs now
    button.addEventListener("click", save());

    // ✅ CORRECT: the function is passed for later
    button.addEventListener("click", save);


```

---

## 4. Forms

Sending a form reloads the page. `event.preventDefault()` stops that so you can handle the data yourself.

```html live

    <form id="greeting">
        <label for="name">Your name:</label>
        <input id="name" name="name" required>
        <button type="submit">Say hello</button>
    </form>
    <p id="answer"></p>

    <script>
        const form = document.querySelector("#greeting");

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const data = new FormData(form);
            document.querySelector("#answer").textContent =
                `Hello, ${data.get("name")}`;
        });
    </script>


```

---

## 5. Asynchrony

JavaScript does one thing at a time. Tasks that take a while (a timer, a request) are **asynchronous**: you ask for them and the program goes on without waiting.

```js live

    console.log("1. I order the coffee");

    setTimeout(() => {
        console.log("3. The coffee is ready");
    }, 1000); // milliseconds

    console.log("2. Meanwhile, I read the paper");


```

---

## 6. Promises and async/await

A **promise** is the result of a task that has not finished yet. With `await` you wait for that result inside an `async` function, and with `try...catch` you collect errors.

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));

    async function getUser(id) {
        await wait(800); // simulates a request
        if (id !== 1) throw new Error("User not found");
        return { id, name: "Ana" };
    }

    try {
        console.log("Loading...");
        console.log(await getUser(1));
        console.log(await getUser(2));
    } catch (error) {
        console.log(error.message);
    }


```

**Common mistake:** forgetting `await`. You get the promise instead of the result.

```js

    // ❌ WRONG: user is a promise, user.name is undefined
    const user = getUser(1);

    // ✅ CORRECT: it waits for the result
    const found = await getUser(1);


```

---

## 7. Requesting data with fetch

`fetch` requests data from a server. To practice we will use <a href="https://jsonplaceholder.typicode.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="JSONPlaceholder website">JSONPlaceholder</a>, a free **test server** with no sign-up that is widely used for learning. Its data is made up.

The response arrives in two steps: first the headers and then the content.

```js

    const API = "https://jsonplaceholder.typicode.com";

    async function showUser(id) {
        try {
            const response = await fetch(`${API}/users/${id}`);

            // fetch does not fail on a 404: you have to check
            if (!response.ok) {
                throw new Error(`Error ${response.status}`);
            }

            const user = await response.json();
            console.log(user.name, "-", user.address.city);
        } catch (error) {
            console.log(error.message);
        }
    }

    showUser(1);   // Shows: Leanne Graham - Gwenborough
    showUser(999); // Shows: Error 404


```

**Expected result:** when you request `/users/1`, the server answers with this JSON:

```json

    {
        "id": 1,
        "name": "Leanne Graham",
        "username": "Bret",
        "email": "Sincere@april.biz",
        "address": {
            "street": "Kulas Light",
            "suite": "Apt. 556",
            "city": "Gwenborough",
            "zipcode": "92998-3874",
            "geo": {
                "lat": "-37.3159",
                "lng": "81.1496"
            }
        },
        "phone": "1-770-736-8031 x56442",
        "website": "hildegard.org",
        "company": {
            "name": "Romaguera-Crona",
            "catchPhrase": "Multi-layered client-server neural-net",
            "bs": "harness real-time e-markets"
        }
    }


```

And the program writes these two lines to the console. The order may vary: it depends on which response arrives first.

```plaintext

    showUser(1)    Leanne Graham - Gwenborough
    showUser(999)  Error 404


```

**Note:** JSONPlaceholder pretends to save what you send, but changes nothing. If it ever stopped answering, you can run a server like it on your computer with <a href="https://github.com/typicode/json-server" class="doc-link" target="_blank" rel="noopener noreferrer" title="json-server on GitHub">json-server</a>, by the same author.

Now you can go on with <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model" class="doc-link" target="_blank" rel="noopener noreferrer" title="DOM on MDN">the DOM documentation</a> or move on to React, Node.js or Three.js.
