---
title: "Herramientas del navegador en JavaScript"
---

# Herramientas del navegador

El navegador trae de serie muchas utilidades que se suelen resolver con librerías sin necesidad. Aquí verás cómo guardar datos, leer direcciones, escribir fechas y precios, saber qué se está viendo y calcular sin congelar la página.

---

## 1. Guardar datos

| Dónde | Cuánto dura | Para qué |
|---|---|---|
| `sessionStorage` | Hasta cerrar la pestaña | Un formulario a medias |
| `localStorage` | Hasta que se borre | Preferencias, como el tema |
| `IndexedDB` | Hasta que se borre | Muchos datos o archivos |
| Cookies | Lo que se indique | Lo que debe leer el servidor |

`localStorage` y `sessionStorage` guardan **solo texto**, con un nombre para cada valor. Para objetos y listas se usa JSON:

```js

    const settings = { theme: "oscuro", fontSize: 16 };
    localStorage.setItem("settings", JSON.stringify(settings));

    function loadSettings() {
        const fallback = { theme: "claro", fontSize: 16 };
        try {
            const saved = localStorage.getItem("settings");
            return saved ? JSON.parse(saved) : fallback;
        } catch {
            // Texto estropeado o almacenamiento bloqueado
            return fallback;
        }
    }

    console.log(loadSettings().theme); // Muestra: oscuro
    localStorage.removeItem("settings");


```

**Nota:** este ejemplo no es en vivo porque el recuadro de resultados está aislado y no puede guardar datos. Pruébalo en la consola de tu navegador.

**Importante:** no guardes contraseñas ni datos delicados. Cualquier script de la página puede leerlos.

---

## 2. Leer y montar direcciones

`URL` separa una dirección en partes, y `URLSearchParams` maneja lo que va detrás de `?`. Así no tienes que cortar texto a mano ni preocuparte por espacios y tildes.

```js live

    const url = new URL("https://example.com/notes?tag=css&page=2#grid");

    console.log(url.hostname);
    console.log(url.pathname);
    console.log(url.hash);
    console.log(url.searchParams.get("tag"));
    console.log(Number(url.searchParams.get("page")) + 1);

    url.searchParams.set("page", "3");
    url.searchParams.set("q", "diseño web");
    console.log(url.href);


```

---

## 3. Formatos de cada idioma

`Intl` escribe números, fechas y listas como se hace en cada país. El primer dato es el idioma: `es-ES` es español de España.

```js live

    const price = new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
    });
    console.log(price.format(1234.5));

    const date = new Intl.DateTimeFormat("es-ES", {
        dateStyle: "full",
        timeZone: "UTC",
    });
    console.log(date.format(new Date("2027-03-15")));

    const relative = new Intl.RelativeTimeFormat("es", { numeric: "auto" });
    console.log(relative.format(-1, "day"));
    console.log(relative.format(3, "week"));

    const list = new Intl.ListFormat("es");
    console.log(list.format(["HTML", "CSS", "JavaScript"]));

    // Ordena teniendo en cuenta las tildes y la ñ
    const words = ["oso", "ñu", "nube", "árbol"];
    console.log(words.toSorted(new Intl.Collator("es").compare));


```

**Error habitual:** montar fechas y precios uniendo texto. Lo que se lee bien en un país confunde en otro: `03/04` es abril en España y marzo en Estados Unidos.

---

## 4. Saber qué se está viendo

Un **IntersectionObserver** avisa cuando un elemento entra en pantalla. Sirve para cargar más contenido al llegar al final sin vigilar el desplazamiento todo el rato.

```html live

    <div id="box">
        <ul id="list"></ul>
        <p id="end">Cargando más...</p>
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
                item.textContent = `Apunte ${count}`;
                list.append(item);
            }
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            addItems();
            if (count >= 40) {
                observer.disconnect();
                end.textContent = "No hay más";
            }
        }, { root: box });

        addItems();
        observer.observe(end);
    </script>


```

Hay otros dos parecidos: `ResizeObserver` avisa cuando un elemento cambia de tamaño y `MutationObserver`, cuando cambia el HTML.

---

## 5. Web Workers

Un **Web Worker** ejecuta código en un hilo aparte, así que un cálculo largo no congela la página. No puede tocar el DOM: se comunica con mensajes, con `postMessage` y `onmessage`.

En un proyecto son dos archivos:

```js

    // main.js
    const worker = new Worker("worker.js", { type: "module" });
    worker.postMessage(200_000);
    worker.onmessage = (event) => console.log(event.data);

    // worker.js (countPrimes es tu función de cálculo)
    onmessage = (event) => {
        postMessage(countPrimes(event.data));
    };


```

En este ejemplo el código del worker se crea al vuelo para que quepa en un solo bloque. Mientras calcula, el contador sigue avanzando:

```html live

    <p>Contador: <span id="ticks">0</span></p>
    <button id="run">Contar números primos</button>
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
            result.textContent = "Calculando...";
            worker.postMessage(5_000_000);
        });

        worker.onmessage = (event) => {
            result.textContent = `Hay ${event.data} números primos.`;
            run.disabled = false;
        };
    </script>


```

**Consejo:** usa un worker solo cuando el cálculo se note. Crear el hilo y enviarle los datos también cuesta.

---

Para profundizar, MDN explica el <a href="https://developer.mozilla.org/es/docs/Web/API/Web_Storage_API" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web Storage en MDN">almacenamiento web</a>, <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Intl" class="doc-link" target="_blank" rel="noopener noreferrer" title="Intl en MDN">Intl</a> y los <a href="https://developer.mozilla.org/es/docs/Web/API/Web_Workers_API" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web Workers en MDN">Web Workers</a>.
