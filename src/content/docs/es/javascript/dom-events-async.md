---
title: "DOM, eventos y asincronía en JavaScript"
---

# DOM, eventos y asincronía

Aquí JavaScript toca la página: cambiar lo que se ve, responder a clics y formularios, y pedir datos sin recargar. En los ejemplos con «Resultado» puedes hacer clic y escribir.

---

## 1. El DOM

El **DOM** es la representación de la página como un árbol de objetos. Cambiando esos objetos cambias lo que se ve. Con `querySelector` eliges un elemento usando un selector de CSS.

```html live

    <p id="status">Sin conexión</p>

    <style>
        .online { color: #72f088; font-weight: bold; }
    </style>

    <script>
        const status = document.querySelector("#status");
        status.textContent = "Conectado";
        status.classList.add("online");
    </script>


```

**Nota:** `querySelectorAll` devuelve todos los elementos que coinciden, no solo el primero.

---

## 2. Crear elementos

```html live

    <ul id="list"></ul>

    <script>
        const list = document.querySelector("#list");

        for (const task of ["Estudiar", "Practicar", "Descansar"]) {
            const item = document.createElement("li");
            item.textContent = task;
            list.append(item);
        }
    </script>


```

**Error habitual:** meter con `innerHTML` un texto escrito por el usuario. El navegador lo interpreta como HTML, y alguien puede colar código propio en tu página. Usa `textContent`.

```js

    // ❌ PELIGROSO: el comentario se interpreta como HTML
    box.innerHTML = userComment;

    // ✅ SEGURO: se muestra como texto
    box.textContent = userComment;


```

---

## 3. Eventos

Un **evento** es algo que ocurre: un clic, una tecla, el envío de un formulario. Con `addEventListener` dices qué función ejecutar cuando ocurra.

```html live

    <button type="button" id="counter">Clics: 0</button>

    <script>
        const counter = document.querySelector("#counter");
        let clicks = 0;

        counter.addEventListener("click", () => {
            clicks++;
            counter.textContent = `Clics: ${clicks}`;
        });
    </script>


```

**Error habitual:** llamar a la función en vez de pasarla. Con los paréntesis se ejecuta al momento, y no al hacer clic.

```js

    // ❌ INCORRECTO: save() se ejecuta ya
    button.addEventListener("click", save());

    // ✅ CORRECTO: se pasa la función para después
    button.addEventListener("click", save);


```

---

## 4. Formularios

Al enviar un formulario, la página se recarga. `event.preventDefault()` lo evita para que puedas tratar los datos tú.

```html live

    <form id="greeting">
        <label for="name">Tu nombre:</label>
        <input id="name" name="name" required>
        <button type="submit">Saludar</button>
    </form>
    <p id="answer"></p>

    <script>
        const form = document.querySelector("#greeting");

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const data = new FormData(form);
            document.querySelector("#answer").textContent =
                `Hola, ${data.get("name")}`;
        });
    </script>


```

---

## 5. Asincronía

JavaScript hace una cosa cada vez. Las tareas que tardan (un temporizador, una petición) son **asíncronas**: se encargan y el programa sigue sin esperar.

```js live

    console.log("1. Pido el café");

    setTimeout(() => {
        console.log("3. El café está listo");
    }, 1000); // milisegundos

    console.log("2. Mientras, leo el periódico");


```

---

## 6. Promesas y async/await

Una **promesa** es el resultado de una tarea que aún no ha terminado. Con `await` esperas ese resultado dentro de una función `async`, y con `try...catch` recoges los errores.

```js live

    const wait = (ms) => new Promise((done) => setTimeout(done, ms));

    async function getUser(id) {
        await wait(800); // simula una petición
        if (id !== 1) throw new Error("Usuario no encontrado");
        return { id, name: "Ana" };
    }

    try {
        console.log("Cargando...");
        console.log(await getUser(1));
        console.log(await getUser(2));
    } catch (error) {
        console.log(error.message);
    }


```

**Error habitual:** olvidar `await`. Recibes la promesa en lugar del resultado.

```js

    // ❌ INCORRECTO: user es una promesa, user.name es undefined
    const user = getUser(1);

    // ✅ CORRECTO: se espera al resultado
    const found = await getUser(1);


```

---

## 7. Pedir datos con fetch

`fetch` pide datos a un servidor. Para practicar usaremos <a href="https://jsonplaceholder.typicode.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de JSONPlaceholder">JSONPlaceholder</a>, un **servidor de pruebas** gratuito y sin registro que se usa mucho para aprender. Sus datos son inventados.

La respuesta llega en dos pasos: primero las cabeceras y después el contenido.

```js

    const API = "https://jsonplaceholder.typicode.com";

    async function showUser(id) {
        try {
            const response = await fetch(`${API}/users/${id}`);

            // fetch no falla con un 404: hay que comprobarlo
            if (!response.ok) {
                throw new Error(`Error ${response.status}`);
            }

            const user = await response.json();
            console.log(user.name, "-", user.address.city);
        } catch (error) {
            console.log(error.message);
        }
    }

    showUser(1);   // Muestra: Leanne Graham - Gwenborough
    showUser(999); // Muestra: Error 404


```

**Resultado esperado:** al pedir `/users/1`, el servidor responde con este JSON:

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

Y el programa escribe en la consola estas dos líneas. El orden puede variar: depende de qué respuesta llegue antes.

```plaintext

    showUser(1)    Leanne Graham - Gwenborough
    showUser(999)  Error 404


```

**Nota:** JSONPlaceholder finge que guarda lo que le envías, pero no cambia nada. Si alguna vez no respondiera, puedes levantar un servidor igual en tu ordenador con <a href="https://github.com/typicode/json-server" class="doc-link" target="_blank" rel="noopener noreferrer" title="json-server en GitHub">json-server</a>, del mismo autor.

Con esto ya puedes seguir con <a href="https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model" class="doc-link" target="_blank" rel="noopener noreferrer" title="DOM en MDN">la documentación del DOM</a> o dar el paso a React, Node.js o Three.js.
