---
title: "Advanced Asynchrony in JavaScript"
---

# Advanced asynchrony

You already use `async` and `await`. Here you will see the order in which code really runs, how to start several tasks at once and how to cancel or retry the ones that go wrong.

---

## 1. The event loop

JavaScript runs one thing at a time. Asynchronous work waits in queues, and the **event loop** takes tasks from them when no code is running.

There are two queues, and they do not have the same priority:

| Queue | What goes in | When it runs |
|---|---|---|
| Microtasks | `then`, what follows an `await` | All of them, right after the current code |
| Tasks | `setTimeout`, clicks, messages | One at a time, after the microtasks |

```js live

    console.log("1. Normal code");

    setTimeout(() => console.log("4. Timer of 0 ms"), 0);

    Promise.resolve().then(() => console.log("3. Resolved promise"));

    console.log("2. More normal code");


```

A timer of `0` milliseconds does not run "now": it waits for the current code and the microtasks to finish.

**Common mistake:** doing a very long calculation in one go. While it lasts nothing else runs, neither clicks nor animations, and the page looks frozen.

```js

    // ❌ WRONG: the page does not respond until it ends
    for (let i = 0; i < 5_000_000_000; i++) total += i;

    // ✅ CORRECT: in parts, with room to breathe in between
    function processChunk(start) {
        const end = Math.min(start + 1000, items.length);
        for (let i = start; i < end; i++) process(items[i]);
        if (end < items.length) setTimeout(processChunk, 0, end);
    }


```

---

## 2. Several tasks at once

### 2.1. One after another or in parallel

Each `await` pauses the function. If two tasks do not depend on each other, start them together and wait for both with `Promise.all`:

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const elapsed = (start) =>
        Math.round((Date.now() - start) / 500) * 500;

    let start = Date.now();
    await wait(500);
    await wait(500);
    console.log("One after another:", elapsed(start), "ms");

    start = Date.now();
    await Promise.all([wait(500), wait(500)]);
    console.log("In parallel:", elapsed(start), "ms");


```

### 2.2. Four ways to combine

| Method | Finishes when | If one fails |
|---|---|---|
| `Promise.all` | All succeed | It fails right away |
| `Promise.allSettled` | All finish | It notes it and goes on |
| `Promise.race` | The first one finishes | Fails if the first one fails |
| `Promise.any` | One succeeds | Only fails if all fail |

```js live

    const wait = (ms, value) =>
        new Promise((done) => setTimeout(done, ms, value));
    const fail = (ms, reason) =>
        new Promise((_, reject) => {
            setTimeout(reject, ms, new Error(reason));
        });

    // The result keeps the order of the list, not of arrival
    console.log(await Promise.all([wait(200, "a"), wait(100, "b")]));

    const results = await Promise.allSettled([
        wait(100, "success"),
        fail(50, "no network"),
    ]);
    for (const result of results) {
        console.log(result.status, result.value ?? result.reason.message);
    }

    const first = [wait(200, "slow"), wait(50, "fast")];
    console.log(await Promise.race(first));

    const successful = [fail(50, "down"), wait(100, "backup")];
    console.log(await Promise.any(successful));


```

---

## 3. Failures that are hard to see

### 3.1. await inside forEach

`forEach` does not wait for `async` functions: it starts them and moves on. To go one by one use `for...of`; to run them in parallel, `map` with `Promise.all`.

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const files = ["photo.png", "cv.pdf"];

    files.forEach(async (file) => {
        await wait(100);
        console.log("Uploaded", file);
    });
    console.log("All done? forEach has not waited");

    await wait(300);
    console.log("--- With for...of");

    for (const file of files) {
        await wait(100);
        console.log("Uploaded", file);
    }
    console.log("Now it is all done");


```

### 3.2. The catch that catches nothing

`try...catch` only sees the error if the promise is awaited **inside** the `try`.

```js

    // ❌ WRONG: the function leaves before it fails
    try {
        return saveUser(user);
    } catch (error) {
        showError(error);
    }

    // ✅ CORRECT: it is awaited inside the try
    try {
        return await saveUser(user);
    } catch (error) {
        showError(error);
    }


```

---

## 4. Canceling a task

An **AbortController** gives a signal (`signal`) that you hand to the task. When you call `abort()`, the task finds out and stops.

```html live

    <button id="start">Download</button>
    <button id="cancel" disabled>Cancel</button>
    <p id="status">No downloads.</p>

    <script>
        const start = document.querySelector("#start");
        const cancel = document.querySelector("#cancel");
        const status = document.querySelector("#status");
        let controller;

        start.addEventListener("click", () => {
            controller = new AbortController();
            let done = 0;
            start.disabled = true;
            cancel.disabled = false;

            const timer = setInterval(() => {
                done += 10;
                status.textContent = `Downloading: ${done}%`;
                if (done === 100) finish("Download complete.");
            }, 400);

            function finish(message) {
                clearInterval(timer);
                status.textContent = message;
                start.disabled = false;
                cancel.disabled = true;
            }

            controller.signal.addEventListener("abort", () => {
                finish(`Canceled at ${done}%.`);
            });
        });

        cancel.addEventListener("click", () => controller.abort());
    </script>


```

### 4.1. Canceling requests

`fetch` already understands signals. `AbortSignal.timeout` creates one that fires on its own after a while:

```js

    const API = "https://jsonplaceholder.typicode.com";

    try {
        const response = await fetch(`${API}/users`, {
            signal: AbortSignal.timeout(5000), // 5 seconds at most
        });
        console.log((await response.json()).length); // Shows: 10
    } catch (error) {
        if (error.name !== "TimeoutError") throw error;
        console.log("The server takes too long");
    }


```

In a search box, cancel the previous request before starting the new one. That way a slow, old answer does not overwrite the recent one:

```js

    let controller;

    async function search(name) {
        controller?.abort();
        controller = new AbortController();

        try {
            const query = encodeURIComponent(name);
            const response = await fetch(`${API}/users?username=${query}`, {
                signal: controller.signal,
            });
            show(await response.json());
        } catch (error) {
            // AbortError: a newer search canceled it
            if (error.name !== "AbortError") throw error;
        }
    }


```

---

## 5. Retrying

Network failures are often temporary. Try again a few times, waiting a bit longer each time:

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));

    async function retry(task, attempts = 3, delay = 200) {
        for (let attempt = 1; ; attempt++) {
            try {
                return await task();
            } catch (error) {
                console.log(`Attempt ${attempt}: ${error.message}`);
                if (attempt === attempts) throw error;
                await wait(delay * attempt);
            }
        }
    }

    let calls = 0;
    async function unstableRequest() {
        calls += 1;
        if (calls < 3) throw new Error("no network");
        return "data received";
    }

    console.log(await retry(unstableRequest));


```

**Important:** only retry what can be repeated without consequences, such as reading data. Repeating a payment or a submission may duplicate it.

---

## 6. Data that arrives bit by bit

An **async generator** (`async function*`) hands out values one at a time with `yield`, and `for await` collects them as they arrive. It suits paginated lists or long responses.

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));

    async function* loadPages(total) {
        for (let page = 1; page <= total; page++) {
            await wait(500); // the request would go here
            yield `Page ${page} received`;
        }
    }

    for await (const message of loadPages(3)) {
        console.log(message);
    }
    console.log("No more pages");


```

To go further, MDN explains <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide" class="doc-link" target="_blank" rel="noopener noreferrer" title="Microtasks on MDN">microtasks</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" class="doc-link" target="_blank" rel="noopener noreferrer" title="Promise on MDN">promises</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController" class="doc-link" target="_blank" rel="noopener noreferrer" title="AbortController on MDN">AbortController</a>.
