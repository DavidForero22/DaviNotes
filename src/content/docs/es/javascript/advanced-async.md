---
title: "Asincronía avanzada en JavaScript"
---

# Asincronía avanzada

Ya usas `async` y `await`. Aquí verás en qué orden se ejecuta de verdad el código, cómo lanzar varias tareas a la vez y cómo cancelar o reintentar las que van mal.

---

## 1. El bucle de eventos

JavaScript ejecuta una sola cosa a la vez. Lo asíncrono espera en colas, y el **bucle de eventos** va sacando tareas de ellas cuando no queda código en marcha.

Hay dos colas, y no tienen la misma prioridad:

| Cola | Qué entra | Cuándo se ejecuta |
|---|---|---|
| Microtareas | `then`, lo que sigue a un `await` | Todas, justo al acabar el código actual |
| Tareas | `setTimeout`, clics, mensajes | De una en una, después de las microtareas |

```js live

    console.log("1. Código normal");

    setTimeout(() => console.log("4. Temporizador de 0 ms"), 0);

    Promise.resolve().then(() => console.log("3. Promesa resuelta"));

    console.log("2. Más código normal");


```

Un temporizador de `0` milisegundos no se ejecuta «ya»: espera a que terminen el código actual y las microtareas.

**Error habitual:** hacer un cálculo muy largo de golpe. Mientras dura, nada más se ejecuta: ni los clics ni las animaciones, y la página parece colgada.

```js

    // ❌ INCORRECTO: la página no responde hasta que acaba
    for (let i = 0; i < 5_000_000_000; i++) total += i;

    // ✅ CORRECTO: por partes, dejando respirar entre una y otra
    function processChunk(start) {
        const end = Math.min(start + 1000, items.length);
        for (let i = start; i < end; i++) process(items[i]);
        if (end < items.length) setTimeout(processChunk, 0, end);
    }


```

---

## 2. Varias tareas a la vez

### 2.1. En serie o en paralelo

Cada `await` detiene la función. Si dos tareas no dependen entre sí, ponlas en marcha juntas y espera a las dos con `Promise.all`:

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const elapsed = (start) =>
        Math.round((Date.now() - start) / 500) * 500;

    let start = Date.now();
    await wait(500);
    await wait(500);
    console.log("En serie:", elapsed(start), "ms");

    start = Date.now();
    await Promise.all([wait(500), wait(500)]);
    console.log("En paralelo:", elapsed(start), "ms");


```

### 2.2. Cuatro formas de combinar

| Método | Termina cuando | Si alguna falla |
|---|---|---|
| `Promise.all` | Terminan todas bien | Falla en el acto |
| `Promise.allSettled` | Terminan todas | Lo anota y sigue |
| `Promise.race` | Termina la primera | Falla si la primera falla |
| `Promise.any` | Una termina bien | Solo falla si fallan todas |

```js live

    const wait = (ms, value) =>
        new Promise((done) => setTimeout(done, ms, value));
    const fail = (ms, reason) =>
        new Promise((_, reject) => {
            setTimeout(reject, ms, new Error(reason));
        });

    // El resultado respeta el orden de la lista, no el de llegada
    console.log(await Promise.all([wait(200, "a"), wait(100, "b")]));

    const results = await Promise.allSettled([
        wait(100, "correcto"),
        fail(50, "sin red"),
    ]);
    for (const result of results) {
        console.log(result.status, result.value ?? result.reason.message);
    }

    const first = [wait(200, "lento"), wait(50, "veloz")];
    console.log(await Promise.race(first));

    const successful = [fail(50, "caído"), wait(100, "copia")];
    console.log(await Promise.any(successful));


```

---

## 3. Fallos difíciles de ver

### 3.1. await dentro de forEach

`forEach` no espera a las funciones `async`: las lanza y sigue. Para ir de una en una usa `for...of`; para hacerlo en paralelo, `map` con `Promise.all`.

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const files = ["foto.png", "cv.pdf"];

    files.forEach(async (file) => {
        await wait(100);
        console.log("Subido", file);
    });
    console.log("¿Ya está todo? forEach no ha esperado");

    await wait(300);
    console.log("--- Con for...of");

    for (const file of files) {
        await wait(100);
        console.log("Subido", file);
    }
    console.log("Ahora sí está todo");


```

### 3.2. El catch que no atrapa

`try...catch` solo ve el error si la promesa se espera **dentro** del `try`.

```js

    // ❌ INCORRECTO: la función sale antes de que falle
    try {
        return saveUser(user);
    } catch (error) {
        showError(error);
    }

    // ✅ CORRECTO: se espera dentro del try
    try {
        return await saveUser(user);
    } catch (error) {
        showError(error);
    }


```

---

## 4. Cancelar una tarea

Un **AbortController** da una señal (`signal`) que se entrega a la tarea. Al llamar a `abort()`, la tarea se entera y se detiene.

```html live

    <button id="start">Descargar</button>
    <button id="cancel" disabled>Cancelar</button>
    <p id="status">Sin descargas.</p>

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
                status.textContent = `Descargando: ${done} %`;
                if (done === 100) finish("Descarga completa.");
            }, 400);

            function finish(message) {
                clearInterval(timer);
                status.textContent = message;
                start.disabled = false;
                cancel.disabled = true;
            }

            controller.signal.addEventListener("abort", () => {
                finish(`Cancelada al ${done} %.`);
            });
        });

        cancel.addEventListener("click", () => controller.abort());
    </script>


```

### 4.1. Cancelar peticiones

`fetch` ya entiende las señales. `AbortSignal.timeout` crea una que se activa sola pasado un tiempo:

```js

    const API = "https://jsonplaceholder.typicode.com";

    try {
        const response = await fetch(`${API}/users`, {
            signal: AbortSignal.timeout(5000), // 5 segundos como mucho
        });
        console.log((await response.json()).length); // Muestra: 10
    } catch (error) {
        if (error.name !== "TimeoutError") throw error;
        console.log("El servidor tarda demasiado");
    }


```

En un buscador, cancela la petición anterior antes de lanzar la nueva. Así una respuesta lenta y antigua no pisa a la reciente:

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
            // AbortError: la canceló una búsqueda más nueva
            if (error.name !== "AbortError") throw error;
        }
    }


```

---

## 5. Reintentar

Los fallos de red suelen ser pasajeros. Vuelve a intentarlo unas pocas veces, esperando cada vez un poco más:

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));

    async function retry(task, attempts = 3, delay = 200) {
        for (let attempt = 1; ; attempt++) {
            try {
                return await task();
            } catch (error) {
                console.log(`Intento ${attempt}: ${error.message}`);
                if (attempt === attempts) throw error;
                await wait(delay * attempt);
            }
        }
    }

    let calls = 0;
    async function unstableRequest() {
        calls += 1;
        if (calls < 3) throw new Error("sin red");
        return "datos recibidos";
    }

    console.log(await retry(unstableRequest));


```

**Importante:** reintenta solo lo que se puede repetir sin consecuencias, como leer datos. Repetir un pago o un envío puede duplicarlo.

---

## 6. Datos que llegan poco a poco

Un **generador asíncrono** (`async function*`) entrega valores de uno en uno con `yield`, y `for await` los recoge según llegan. Sirve para listados por páginas o respuestas largas.

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));

    async function* loadPages(total) {
        for (let page = 1; page <= total; page++) {
            await wait(500); // aquí iría la petición
            yield `Página ${page} recibida`;
        }
    }

    for await (const message of loadPages(3)) {
        console.log(message);
    }
    console.log("No hay más páginas");


```

Para profundizar, MDN explica las <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide" class="doc-link" target="_blank" rel="noopener noreferrer" title="Microtareas en MDN (en inglés)">microtareas</a>, las <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise" class="doc-link" target="_blank" rel="noopener noreferrer" title="Promise en MDN">promesas</a> y <a href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController" class="doc-link" target="_blank" rel="noopener noreferrer" title="AbortController en MDN (en inglés)">AbortController</a>.
