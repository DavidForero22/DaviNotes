---
title: "Código de calidad en JavaScript"
---

# Código de calidad

Que un programa funcione hoy no basta: hay que entender por qué falla y poder cambiarlo sin romper nada. Aquí verás cómo manejar errores, depurar, escribir pruebas y apoyarte en las herramientas que revisan el código por ti.

---

## 1. Errores que dicen algo

Con `throw` avisas de que algo no se puede hacer. Lanza siempre un **Error**, no un texto: guarda el mensaje y el lugar donde ocurrió.

Si creas tus propias clases de error, quien los recoja podrá distinguirlos:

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
            throw new ValidationError("email", "Falta la arroba");
        }
        return "Usuario registrado";
    }

    try {
        console.log(register({ email: "ana.example.com" }));
    } catch (error) {
        if (!(error instanceof ValidationError)) throw error;
        console.log(`${error.field}: ${error.message}`);
    } finally {
        console.log("Esto se ejecuta siempre");
    }


```

Recoge solo los errores que sabes resolver y vuelve a lanzar el resto. Para añadir contexto sin perder el error original, usa `cause`:

```js live

    function readSettings(text) {
        try {
            return JSON.parse(text);
        } catch (error) {
            throw new Error("Ajustes no válidos", { cause: error });
        }
    }

    try {
        readSettings("{tema: oscuro}");
    } catch (error) {
        console.log(error.message);
        console.log("Causa:", error.cause.name);
    }


```

**Error habitual:** un `catch` vacío. El fallo desaparece, el programa sigue con datos incorrectos y nadie sabe por qué.

```js

    // ❌ INCORRECTO: el error se pierde
    try {
        await saveOrder(order);
    } catch {}

    // ✅ CORRECTO: se registra y se avisa a quien usa la página
    try {
        await saveOrder(order);
    } catch (error) {
        console.error(error);
        showMessage("No se ha podido guardar el pedido");
    }


```

---

## 2. Depurar

**Depurar** es buscar la causa de un fallo mirando qué hace el programa paso a paso.

1. Lee el mensaje entero. Debajo aparece la **pila de llamadas**: qué función llamó a cuál, con archivo y línea.
2. Abre las herramientas del navegador con `F12` y ve a **Fuentes** (o **Depurador**).
3. Pulsa sobre un número de línea para poner un **punto de interrupción**.
4. Repite la acción. El programa se para ahí y puedes ver las variables y avanzar línea a línea.

La palabra `debugger` hace lo mismo desde el código. Y la consola tiene más que `log`:

```js

    debugger;                    // se para aquí si F12 está abierto

    console.table(users);        // una lista de objetos como tabla
    console.group("Pedido 42");  // agrupa los mensajes siguientes
    console.warn("Sin stock");
    console.groupEnd();
    console.time("ordenar");     // mide cuánto tarda algo
    items.sort(byDate);
    console.timeEnd("ordenar");


```

---

## 3. Pruebas

Una **prueba** es código que comprueba otro código. Si un cambio rompe algo, te enteras al momento y no cuando lo descubre otra persona.

Node.js trae lo necesario sin instalar nada. Primero, la función:

```js

    // price.js
    export function applyDiscount(price, percent) {
        if (percent < 0 || percent > 100) {
            throw new RangeError("Descuento no válido");
        }
        return price - (price * percent) / 100;
    }


```

Después, sus pruebas, en un archivo que termina en `.test.js`:

```js

    // price.test.js
    import { test } from "node:test";
    import assert from "node:assert/strict";
    import { applyDiscount } from "./price.js";

    test("resta el porcentaje indicado", () => {
        assert.equal(applyDiscount(80, 25), 60);
    });

    test("rechaza un descuento imposible", () => {
        assert.throws(() => applyDiscount(80, 120), RangeError);
    });


```

```bash

    node --test           # ejecuta todas las pruebas
    node --test --watch   # las repite al guardar cambios


```

Prueba sobre todo los casos límite: cero, listas vacías, datos que faltan y valores fuera de rango. Ahí se esconden los fallos.

**Consejo:** cuando aparezca un error, escribe primero una prueba que lo reproduzca y arréglalo después. Así no volverá sin que lo sepas.

---

## 4. Proyectos con npm

**npm** instala código de otras personas y guarda la lista en `package.json`.

```bash

    npm init -y               # crea package.json
    npm pkg set type=module   # permite usar import y export
    npm install date-fns      # dependencia del programa
    npm install -D prettier   # herramienta solo para desarrollar


```

En `scripts` das nombre a las tareas habituales, que se lanzan con `npm run`:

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

El signo `^` admite versiones más nuevas sin cambiar el primer número. El archivo `package-lock.json` anota las versiones exactas: **súbelo a Git**, y en un servidor instala con `npm ci`. La carpeta `node_modules` no se sube.

**Importante:** antes de instalar un paquete, comprueba que el nombre está bien escrito y que se mantiene. Hay paquetes maliciosos con nombres casi iguales a los populares.

---

## 5. Herramientas que revisan por ti

| Herramienta | Qué hace |
|---|---|
| <a href="https://eslint.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de ESLint (en inglés)">ESLint</a> | Señala errores probables, como variables sin usar |
| <a href="https://prettier.io/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de Prettier (en inglés)">Prettier</a> | Da el mismo formato a todo el código |
| <a href="https://www.typescriptlang.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de TypeScript (en inglés)">TypeScript</a> | Añade tipos y avisa antes de ejecutar |

```bash

    npm init @eslint/config@latest   # crea la configuración
    npx eslint .                     # revisa el proyecto
    npx prettier . --write           # ordena el formato


```

Para profundizar, consulta los <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Error" class="doc-link" target="_blank" rel="noopener noreferrer" title="Error en MDN">errores en MDN</a> y el <a href="https://nodejs.org/api/test.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="Pruebas en Node.js (en inglés)">sistema de pruebas de Node.js</a>.
