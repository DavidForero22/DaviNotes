---
title: "Guía de instalación de JavaScript"
---

# Guía de instalación de JavaScript

JavaScript ya viene instalado: todos los navegadores saben ejecutarlo. En esta guía prepararás un editor, escribirás tu primer programa y, si quieres, instalarás Node.js para ejecutar código fuera del navegador.

---

## 1. Lo que necesitas

- Un navegador actualizado (Chrome, Edge, Firefox o Safari).
- Un editor de código, como <a href="https://code.visualstudio.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web oficial de Visual Studio Code">Visual Studio Code</a>.

---

## 2. Probar en la consola del navegador

La **consola** es un panel del navegador donde puedes escribir JavaScript y ver el resultado al momento.

1. Abre cualquier página y pulsa `F12` (en Mac, `Cmd + Option + I`).
2. Entra en la pestaña <span lang="en">Console</span>.
3. Escribe `2 + 2` y pulsa `Enter`.

Es el mejor sitio para probar ideas cortas. Lo que escribas ahí se pierde al recargar la página.

---

## 3. Tu primer programa

Crea una carpeta con dos archivos: `index.html`, la página, y `script.js`, el código.

```html

    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Mi primer programa</title>
        <script src="script.js" defer></script>
    </head>
    <body>
        <h1>Hola</h1>
    </body>
    </html>


```

```js

    // script.js
    const title = document.querySelector("h1");
    title.textContent = "Hola desde JavaScript";

    console.log("El programa se ha ejecutado");


```

Abre `index.html` con doble clic. El título habrá cambiado y en la consola verás el mensaje.

**Importante:** el atributo `defer` hace que el código se ejecute cuando la página ya está leída. Sin él, el script buscaría un título que todavía no existe.

En estas guías, los ejemplos con «Resultado» se ejecutan en la propia página. `console.log` sirve para mostrar valores:

```js live

    const name = "Ana";
    console.log("Hola, " + name);
    console.log(2 + 2);


```

---

## 4. Node.js (opcional)

**Node.js** ejecuta JavaScript en tu ordenador, sin navegador. Lo necesitarás para programar servidores o usar herramientas como Vite y React.

Descarga la versión **LTS** desde la <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web oficial de Node.js">web oficial de Node.js</a>, abre una terminal nueva y comprueba que funciona:

```bash

    node -v

    # Ejecutar un archivo
    node script.js


```

**Nota:** en Node.js no existe `document`, porque no hay ninguna página. El ejemplo anterior funciona en el navegador, pero no con `node`.
