---
title: "Fundamentos de Tailwind CSS"
---

# Fundamentos

Tailwind es un **framework de CSS** (un conjunto de herramientas ya preparadas) para dar estilo sin salir del HTML. En vez de inventar nombres y escribir reglas aparte, pones en cada elemento clases pequeñas que hacen una sola cosa.

No sustituye a CSS: cada clase es una propiedad de CSS con otro nombre. Antes de empezar conviene que domines los <a href="/es/technologies/css/fundamentals" class="doc-link" title="Fundamentos de CSS">fundamentos de CSS</a> y la <a href="/es/technologies/css/layout" class="doc-link" title="Maquetación con CSS">maquetación</a>.

---

## 1. Qué es una clase de utilidad

Una **clase de utilidad** hace un único trabajo: `p-5` pone relleno, `rounded-xl` redondea las esquinas, `text-white` pinta el texto de blanco. En CSS escribirías esto:

```css

    .card {
        padding: 1.25rem;
        border-radius: 0.75rem;
        background: #1d293d;
    }


```

Con Tailwind lo dices en el propio elemento, sin archivo de estilos:

```html tailwind

    <div class="max-w-sm rounded-xl bg-slate-800 p-5">
        <h2 class="text-xl font-bold text-white">Apuntes de CSS</h2>
        <p class="mt-2 text-slate-300">Selectores, colores y
            maquetación.</p>
        <button type="button" class="mt-4 rounded-lg bg-violet-600
            px-4 py-2
            font-semibold text-white">Abrir</button>
    </div>


```

**Nota:** los ejemplos de esta guía llevan el CSS que Tailwind genera para ellos. Puedes cambiar de idea sobre el diseño leyendo solo el HTML.

---

## 2. Instalación

Necesitas tener instalado <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de Node.js">Node.js</a>. Tailwind 4 funciona en Chrome 111, Safari 16.4, Firefox 128 y versiones posteriores.

### 2.1. En un proyecto con Vite

Instala Tailwind y su complemento para Vite:

```bash

    npm install tailwindcss @tailwindcss/vite


```

Añade el complemento en `vite.config.js`:

```js

    import { defineConfig } from "vite";
    import tailwindcss from "@tailwindcss/vite";

    export default defineConfig({
        plugins: [tailwindcss()],
    });


```

Y carga Tailwind desde tu archivo CSS principal:

```css

    @import "tailwindcss";


```

### 2.2. Sin Vite, con la línea de órdenes

```bash

    npm install tailwindcss @tailwindcss/cli
    npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch


```

En `input.css` escribe el `@import "tailwindcss";` de antes y enlaza `output.css` en tu HTML. La opción `--watch` vuelve a generar el archivo cada vez que guardas.

**Nota:** existe una versión que se enlaza con una etiqueta `<script>`, llamada <span lang="en">Play CDN</span>. Sirve para hacer pruebas, no para publicar una web.

---

## 3. Las clases que más usarás

### 3.1. Espacios y tamaños

Los números siguen una **escala**: cada unidad son `0.25rem` (4 px normalmente). Así, `p-4` es `1rem` de relleno y `w-32` son `8rem` de ancho. Las letras indican el lado: `mt-2` es margen arriba y `px-4` es relleno a izquierda y derecha.

```html tailwind

    <div class="h-4 w-8 rounded bg-violet-500"></div>
    <div class="mt-2 h-4 w-16 rounded bg-violet-500"></div>
    <div class="mt-2 h-4 w-32 rounded bg-violet-500"></div>
    <div class="mt-2 h-4 w-full rounded bg-violet-500"></div>


```

### 3.2. Colores

Un color se escribe con su nombre y su **tono**, de `50` (muy claro) a `950` (muy oscuro). El mismo color sirve para el fondo (`bg-`), el texto (`text-`) o el borde (`border-`). Una barra añade transparencia: `bg-sky-500/50`.

```html tailwind

    <div class="flex gap-2">
        <div class="h-12 w-12 rounded bg-sky-200"></div>
        <div class="h-12 w-12 rounded bg-sky-400"></div>
        <div class="h-12 w-12 rounded bg-sky-600"></div>
        <div class="h-12 w-12 rounded bg-sky-800"></div>
        <div class="h-12 w-12 rounded bg-sky-500/30"></div>
    </div>
    <p class="mt-3 text-emerald-400">Texto verde</p>
    <p class="mt-2 border-l-4 border-amber-400 pl-3">Borde ámbar</p>


```

### 3.3. Texto

```html tailwind

    <p class="text-sm text-slate-400">Pequeño y gris</p>
    <p class="text-lg font-semibold">Grande y seminegrita</p>
    <p class="text-3xl font-bold tracking-tight">Título</p>
    <p class="text-center italic underline">Centrado, cursiva y
        subrayado</p>


```

### 3.4. Bordes y sombras

```html tailwind

    <div class="flex flex-wrap items-center gap-3">
        <span class="rounded-md border border-slate-500 px-3
            py-2">border</span>
        <span class="rounded-full border-2 border-violet-400
            px-4 py-2">full</span>
        <span class="rounded-lg bg-white px-3 py-2 text-slate-900
            shadow-lg
            shadow-violet-500/50">shadow-lg</span>
    </div>


```

---

## 4. Valores a medida

Cuando la escala no tiene lo que necesitas, escribe el valor entre corchetes. Los espacios se cambian por guiones bajos:

```html tailwind

    <div class="w-[230px] rounded bg-[#316ff6] p-2 text-white">230
        píxeles</div>
    <div class="mt-3 grid grid-cols-[1fr_2fr] gap-2">
        <div class="rounded bg-slate-700 p-2">1fr</div>
        <div class="rounded bg-slate-700 p-2">2fr</div>
    </div>


```

**Consejo:** usa la escala siempre que puedas. Si todo son corchetes, pierdes la coherencia que Tailwind te da.

---

## 5. Cómo decide Tailwind qué CSS generar

Tailwind lee tus archivos **como texto**, busca los nombres de sus clases y genera solo esas. Por eso la hoja final es pequeña.

**Error habitual:** construir el nombre de una clase por trozos. Tailwind no ejecuta tu código, así que no encuentra la clase y no la genera. Escribe siempre los nombres completos.

```js

    // ❌ INCORRECTO: "bg-red-600" no aparece escrito en ningún sitio
    const badge = `bg-${color}-600`;

    // ✅ CORRECTO: las clases están escritas enteras
    const colors = { ok: "bg-green-600", error: "bg-red-600" };
    const badge = colors[state];


```

Todas las clases se pueden buscar en la <a href="https://tailwindcss.com/docs" class="doc-link" target="_blank" rel="noopener noreferrer" title="Documentación de Tailwind CSS (en inglés)">documentación oficial</a>.
