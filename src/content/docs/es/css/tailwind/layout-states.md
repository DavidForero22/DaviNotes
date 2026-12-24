---
title: "Maquetación, diseño adaptable y estados en Tailwind CSS"
---

# Maquetación y estados

Aquí vas a colocar elementos, a cambiar el diseño según el espacio disponible y a reaccionar a lo que hace la persona que visita la página. Las ideas son las de CSS: lo que cambia es cómo se escriben.

---

## 1. Flexbox

`flex` coloca los elementos en fila, `gap-4` los separa y `justify-between` reparte el espacio sobrante entre ellos:

```html tailwind

    <nav class="flex items-center justify-between rounded-lg
        bg-slate-800 p-3">
        <span class="font-bold text-white">Logo</span>
        <ul class="flex gap-4 text-slate-300">
            <li>Inicio</li>
            <li>Apuntes</li>
        </ul>
    </nav>


```

Con `flex-col` la dirección pasa a ser una columna, y `flex-1` hace que un elemento ocupe el hueco que quede.

---

## 2. Grid

`grid-cols-3` crea tres columnas iguales y `col-span-2` hace que un elemento ocupe dos:

```html tailwind

    <div class="grid grid-cols-3 gap-3 text-center text-white">
        <div class="col-span-2 rounded bg-violet-600 p-4">Dos
            columnas</div>
        <div class="rounded bg-violet-800 p-4">Una</div>
        <div class="rounded bg-violet-800 p-4">Una</div>
        <div class="col-span-2 rounded bg-violet-600 p-4">Dos
            columnas</div>
    </div>


```

---

## 3. Diseño adaptable

Un **punto de corte** es un ancho de pantalla a partir del cual cambia el diseño. Se escribe como prefijo de la clase: `md:flex-row` significa «en fila a partir de `md`».

| Prefijo | A partir de |
|---|---|
| `sm:` | 640 px |
| `md:` | 768 px |
| `lg:` | 1024 px |
| `xl:` | 1280 px |
| `2xl:` | 1536 px |

Tailwind piensa **primero en el móvil**: una clase sin prefijo vale para todas las pantallas, y los prefijos la cambian en las grandes.

**Error habitual:** creer que `sm:` es «en el móvil». Significa «desde 640 px», así que el móvil queda fuera. Escribe el caso pequeño sin prefijo.

```html

    <!-- ❌ INCORRECTO: en el móvil el texto no se centra -->
    <p class="sm:text-center">Hola</p>

    <!-- ✅ CORRECTO: centrado en el móvil, a la izquierda desde 640 px -->
    <p class="text-center sm:text-left">Hola</p>


```

### 3.1. Container queries

A veces el diseño debe depender del **hueco donde está el componente**, no de la pantalla. Marca el hueco con `@container` y usa prefijos como `@sm:`. Arrastra la esquina inferior derecha del recuadro para estrecharlo:

```html tailwind

    <div class="w-full resize-x overflow-auto rounded-lg border
        border-slate-600 p-3">
        <div class="@container">
            <div class="flex flex-col gap-3 text-white @sm:flex-row">
                <div class="flex-1 rounded bg-sky-700 p-3">Primero</div>
                <div class="flex-1 rounded bg-sky-800 p-3">Segundo</div>
            </div>
        </div>
    </div>


```

**Nota:** arrastrar la esquina funciona con ratón. En una pantalla táctil verás directamente la versión que quepa.

---

## 4. Estados

El prefijo también puede ser un **estado**: `hover:` (con el cursor encima), `focus-visible:` (al llegar con el teclado) o `disabled:` (desactivado).

```html tailwind

    <div class="flex flex-wrap gap-3">
        <button type="button" class="rounded-lg bg-violet-600 px-4 py-2
            text-white transition hover:bg-violet-500
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-violet-300">Pásame el cursor</button>
        <button type="button" disabled class="rounded-lg
            bg-violet-600 px-4
            py-2 text-white disabled:opacity-40">Desactivado</button>
    </div>


```

**Nota:** desde la versión 4, `hover:` solo se aplica en dispositivos que tienen cursor. No escondas nada importante detrás de él.

### 4.1. Reaccionar a otro elemento: group y peer

Con `group` en el padre, sus hijos reaccionan a él con `group-hover:`. Con `peer` en un elemento, los **hermanos que van después** reaccionan a su estado:

```html tailwind

    <a href="#" class="group block max-w-xs rounded-lg bg-slate-800 p-4">
        <span class="font-semibold text-white">Ver apuntes</span>
        <span class="inline-block transition
            group-hover:translate-x-2">→</span>
    </a>

    <label class="mt-4 block">
        Correo
        <input type="email" value="hola"
            class="peer mt-1 block rounded border border-slate-500
            px-2 py-1 invalid:border-red-400">
        <span class="invisible text-sm text-red-400 peer-invalid:visible">
            Falta el símbolo @</span>
    </label>


```

---

## 5. Modo oscuro

El prefijo `dark:` se aplica, de entrada, cuando el sistema del visitante está en modo oscuro. Si prefieres decidirlo con un botón, redefine la variante para que dependa de una clase:

```html tailwind

    <style type="text/tailwindcss">
        @custom-variant dark (&:where(.dark, .dark *));
    </style>

    <div id="panel" class="rounded-xl bg-white p-5 text-slate-900
        dark:bg-slate-800 dark:text-white">
        <p class="font-semibold">Panel con dos temas</p>
        <button type="button" id="toggle" class="mt-3 rounded-lg
            bg-violet-600
            px-4 py-2 text-white">Cambiar tema</button>
    </div>

    <script>
        document.querySelector("#toggle").addEventListener("click",
            () => {
            document.querySelector("#panel").classList.toggle("dark");
        });
    </script>


```

En un proyecto, ese `@custom-variant` va en tu archivo CSS, debajo del `@import`. Más en la <a href="https://tailwindcss.com/docs/dark-mode" class="doc-link" target="_blank" rel="noopener noreferrer" title="Modo oscuro en Tailwind CSS (en inglés)">documentación del modo oscuro</a>.
