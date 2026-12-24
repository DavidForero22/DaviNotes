---
title: "Diseño moderno en CSS: subgrid, container queries, oklch y transiciones"
---

# Diseño moderno

Alinear tarjetas, adaptar un componente al hueco que ocupa, crear una paleta coherente o animar un cambio de la página exigían trucos o JavaScript. Hoy CSS resuelve todo eso casi solo.

---

## 1. subgrid: alinear entre tarjetas

Cada tarjeta es una rejilla distinta, así que sus partes no se alinean con las de al lado. Con `subgrid`, la tarjeta usa las filas de la rejilla **de fuera**:

```html live

    <style>
        .lista {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
        }
        .ficha {
            display: grid;
            grid-row: span 3;                 /* ocupa tres filas... */
            grid-template-rows: subgrid;      /* ...y las comparte */
            gap: 4px;
            padding: 8px;
            border: 1px solid #a78bfa;
            border-radius: 8px;
        }
        h3, p { margin: 0; font-size: 0.9rem; }
        small { color: #c4b5fd; }
    </style>

    <div class="lista">
        <article class="ficha">
            <h3>HTML</h3><p>Estructura.</p><small>5 lecciones</small>
        </article>
        <article class="ficha">
            <h3>Diseño de interfaces y experiencia de usuario</h3><p>Aspecto.</p><small>2 lecciones</small>
        </article>
        <article class="ficha">
            <h3>JavaScript</h3><p>Lo que hace la página.</p><small>7 lecciones</small>
        </article>
    </div>


```

---

## 2. Más sobre container queries

Ya viste que `@container` mira el ancho de un contenedor. Puedes ponerle **nombre**, para preguntar a uno concreto, y usar la unidad `cqi`, que es el 1 % de su ancho:

```html live

    <style>
        .hueco {
            container: ficha / inline-size;   /* nombre / tipo */
            resize: horizontal;
            overflow: auto;
            border: 2px dashed #6b6b80;
            padding: 8px;
        }
        h3 { margin: 0; font-size: clamp(1rem, 7cqi, 2.2rem); }

        @container ficha (width >= 400px) {
            .contenido { display: flex; gap: 1rem; align-items: center; }
        }
    </style>

    <div class="hueco">
        <div class="contenido">
            <h3>Apuntes de CSS</h3>
            <p>Arrastra la esquina para estrechar el hueco.</p>
        </div>
    </div>


```

El título crece con el hueco, y `clamp()` le pone un mínimo y un máximo.

---

## 3. Colores con oklch

`oklch(claridad saturación tono)` se ajusta a cómo vemos: dos colores con la misma claridad **se ven** igual de claros, cosa que con `hsl` no pasa.

A partir de un color puedes sacar los demás: mezclándolo con `color-mix()` o cambiando una de sus partes con `from`.

```html live

    <style>
        .paleta {
            --principal: oklch(65% 0.18 300);
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }
        span { padding: 10px 14px; border-radius: 6px; color: black; }
        .base   { background: var(--principal); }
        .claro  { background: color-mix(in oklab, var(--principal), white 50%); }
        .oscuro { background: oklch(from var(--principal) calc(l - 0.15) c h); }
        .otro   { background: oklch(from var(--principal) l c 150); }
    </style>

    <div class="paleta">
        <span class="base">Base</span>
        <span class="claro">Claro</span>
        <span class="oscuro">Oscuro</span>
        <span class="otro">Otro tono</span>
    </div>


```

Cambia `--principal` y toda la paleta le sigue.

---

## 4. Claro y oscuro con light-dark()

`light-dark()` recibe dos colores y usa uno u otro según el esquema activo. Necesita que `color-scheme` admita los dos:

```html live

    <style>
        .nota {
            background: light-dark(#f4f1ff, #2a2140);
            color: light-dark(#2a2140, #f4f1ff);
            padding: 0.75rem;
            margin-bottom: 6px;
            border-radius: 8px;
        }
    </style>

    <div class="nota" style="color-scheme: light">Esquema claro</div>
    <div class="nota" style="color-scheme: dark">Esquema oscuro</div>


```

En una web real se escribe `:root { color-scheme: light dark; }` y el sistema de cada persona decide. Ya no hace falta repetir las variables dentro de una media query.

---

## 5. Transiciones de vista

El navegador hace una foto de la página, aplica tu cambio y anima de una a otra. Cada elemento con un `view-transition-name` propio se mueve hasta su nuevo sitio:

```html live

    <style>
        ul { list-style: none; padding: 0; }
        li {
            margin-bottom: 4px;
            padding: 6px 10px;
            border: 1px solid #a78bfa;
            border-radius: 6px;
        }
    </style>

    <button id="move">Subir el último</button>
    <ul id="list">
        <li style="view-transition-name: uno">Repasar HTML</li>
        <li style="view-transition-name: dos">Practicar CSS</li>
        <li style="view-transition-name: tres">Leer sobre Git</li>
    </ul>

    <script>
        const list = document.querySelector("#list");
        const calm = matchMedia("(prefers-reduced-motion: reduce)");

        document.querySelector("#move").addEventListener("click", () => {
            const change = () => list.prepend(list.lastElementChild);
            if (!document.startViewTransition || calm.matches) change();
            else document.startViewTransition(change);
        });
    </script>


```

Dos elementos visibles no pueden tener el mismo nombre: la transición se cancela. Y quien pide menos movimiento en su sistema no debe recibirlo.

Entre dos páginas de la misma web basta con CSS, escrito en **las dos**:

```css

    @media (prefers-reduced-motion: no-preference) {
        @view-transition { navigation: auto; }
    }


```

**Nota:** donde el navegador no lo admite, la página cambia igual, sin animación. No hagas que nada dependa de verla.

---

## 6. ¿Puedo usarlo ya?

| Función | Navegadores actualizados desde |
|---|---|
| `subgrid`, `@container`, `oklch()`, `color-mix()` | 2023 |
| `light-dark()` y colores con `from` | 2024 |
| Transiciones de vista | Aún no todas en todos |

Para profundizar, MDN explica <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid" class="doc-link" target="_blank" rel="noopener noreferrer" title="Subgrid en MDN (en inglés)">subgrid</a>, las <a href="https://developer.mozilla.org/es/docs/Web/CSS/Guides/Containment/Container_queries" class="doc-link" target="_blank" rel="noopener noreferrer" title="Container queries en MDN">container queries</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch" class="doc-link" target="_blank" rel="noopener noreferrer" title="oklch() en MDN (en inglés)">oklch()</a> y las <a href="https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using" class="doc-link" target="_blank" rel="noopener noreferrer" title="Transiciones de vista en MDN (en inglés)">transiciones de vista</a>.
