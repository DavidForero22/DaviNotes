---
title: "Browser Tools in JavaScript"
---

# Browser tools

The browser ships with many utilities that people often solve with libraries they do not need. Here you will see how to store data, read addresses, write dates and prices, know what is on screen and calculate without freezing the page.

---

## 1. Storing data

| Where | How long it lasts | What for |
|---|---|---|
| `sessionStorage` | Until the tab is closed | A half-filled form |
| `localStorage` | Until it is deleted | Preferences, such as the theme |
| `IndexedDB` | Until it is deleted | Lots of data or files |
| Cookies | As long as you set | What the server must read |

`localStorage` and `sessionStorage` store **only text**, with a name for each value. For objects and lists you use JSON:

```js

    const settings = { theme: "dark", fontSize: 16 };
    localStorage.setItem("settings", JSON.stringify(settings));

    function loadSettings() {
        const fallback = { theme: "light", fontSize: 16 };
        try {
            const saved = localStorage.getItem("settings");
            return saved ? JSON.parse(saved) : fallback;
        } catch {
            // Broken text or blocked storage
            return fallback;
        }
    }

    console.log(loadSettings().theme); // Shows: dark
    localStorage.removeItem("settings");


```

**Note:** this example is not live because the result box is isolated and cannot store data. Try it in your browser console.

**Important:** do not store passwords or sensitive data. Any script on the page can read them.

---

## 2. Reading and building addresses

`URL` splits an address into parts, and `URLSearchParams` handles what comes after `?`. You do not have to cut text by hand or worry about spaces and accents.

```js live

    const url = new URL("https://example.com/notes?tag=css&page=2#grid");

    console.log(url.hostname);
    console.log(url.pathname);
    console.log(url.hash);
    console.log(url.searchParams.get("tag"));
    console.log(Number(url.searchParams.get("page")) + 1);

    url.searchParams.set("page", "3");
    url.searchParams.set("q", "web design");
    console.log(url.href);


```

---

## 3. Formats for each language

`Intl` writes numbers, dates and lists the way each country does. The first value is the language: `en-GB` is British English.

```js live

    const price = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
    });
    console.log(price.format(1234.5));

    const date = new Intl.DateTimeFormat("en-GB", {
        dateStyle: "full",
        timeZone: "UTC",
    });
    console.log(date.format(new Date("2027-03-15")));

    const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
    console.log(relative.format(-1, "day"));
    console.log(relative.format(3, "week"));

    const list = new Intl.ListFormat("en-GB");
    console.log(list.format(["HTML", "CSS", "JavaScript"]));

    // Sorts taking accents into account
    const words = ["zebra", "apple", "éclair", "egg"];
    console.log(words.toSorted(new Intl.Collator("en").compare));


```

**Common mistake:** building dates and prices by joining text. What reads well in one country confuses in another: `03/04` is April in Spain and March in the United States.

---

## 4. Knowing what is on screen

An **IntersectionObserver** tells you when an element comes into view. It is useful to load more content when the end is reached, without watching the scroll all the time.

```html live

    <div id="box">
        <ul id="list"></ul>
        <p id="end">Loading more...</p>
    </div>

    <style>
        #box { height: 10rem; overflow: auto; border: 1px solid #555; }
        #end { text-align: center; color: #a78bfa; }
    </style>

    <script>
        const box = document.querySelector("#box");
        const list = document.querySelector("#list");
        const end = document.querySelector("#end");
        let count = 0;

        function addItems() {
            for (let i = 0; i < 8; i++) {
                count += 1;
                const item = document.createElement("li");
                item.textContent = `Note ${count}`;
                list.append(item);
            }
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            addItems();
            if (count >= 40) {
                observer.disconnect();
                end.textContent = "No more";
            }
        }, { root: box });

        addItems();
        observer.observe(end);
    </script>


```

There are two similar ones: `ResizeObserver` tells you when an element changes size and `MutationObserver`, when the HTML changes.

---

## 5. Web Workers

A **Web Worker** runs code in a separate thread, so a long calculation does not freeze the page. It cannot touch the DOM: it communicates with messages, using `postMessage` and `onmessage`.

In a project they are two files:

```js

    // main.js
    const worker = new Worker("worker.js", { type: "module" });
    worker.postMessage(200_000);
    worker.onmessage = (event) => console.log(event.data);

    // worker.js (countPrimes is your calculation function)
    onmessage = (event) => {
        postMessage(countPrimes(event.data));
    };


```

In this example the worker code is created on the fly so it fits in one block. While it calculates, the counter keeps going:

```html live

    <p>Counter: <span id="ticks">0</span></p>
    <button id="run">Count prime numbers</button>
    <p id="result"></p>

    <script>
        const code = `
            onmessage = ({ data: limit }) => {
                let total = 0;
                for (let n = 2; n <= limit; n++) {
                    let prime = true;
                    for (let d = 2; d * d <= n; d++) {
                        if (n % d === 0) { prime = false; break; }
                    }
                    if (prime) total++;
                }
                postMessage(total);
            };
        `;
        const url = URL.createObjectURL(new Blob([code]));
        const worker = new Worker(url);
        const run = document.querySelector("#run");
        const result = document.querySelector("#result");
        let ticks = 0;

        setInterval(() => {
            document.querySelector("#ticks").textContent = ++ticks;
        }, 100);

        run.addEventListener("click", () => {
            run.disabled = true;
            result.textContent = "Calculating...";
            worker.postMessage(5_000_000);
        });

        worker.onmessage = (event) => {
            result.textContent = `There are ${event.data} prime numbers.`;
            run.disabled = false;
        };
    </script>


```

**Tip:** use a worker only when the calculation is noticeable. Creating the thread and sending it the data also costs something.

---

To go further, MDN explains <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web Storage on MDN">web storage</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl" class="doc-link" target="_blank" rel="noopener noreferrer" title="Intl on MDN">Intl</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web Workers on MDN">Web Workers</a>.
