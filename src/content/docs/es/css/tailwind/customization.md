---
title: "Personalización y producción en Tailwind CSS"
---

# Personalización y producción

Tailwind trae colores y medidas de serie, pero una web real tiene los suyos. Aquí verás cómo añadirlos, cómo no repetir clases y qué hacer antes de publicar.

---

## 1. Tu propio tema

La directiva `@theme` define **variables de diseño**. Cada variable crea sus clases: `--color-brand-500` permite usar `bg-brand-500`, `text-brand-500` o `border-brand-500`.

```html tailwind

    <style type="text/tailwindcss">
        @theme {
            --color-brand-500: #f97316;
            --color-brand-900: #431407;
            --font-display: Georgia, serif;
        }
    </style>

    <div class="rounded-xl bg-brand-900 p-5">
        <h2 class="font-display text-2xl text-brand-500">Mi marca</h2>
        <p class="mt-1 text-white">Colores y letra propios.</p>
    </div>


```

Ya no hace falta un archivo `tailwind.config.js`: la configuración se escribe en CSS.

---

## 2. No repetir clases

Si el mismo botón aparece en diez sitios, lo mejor es crear un **componente** con tu herramienta (React, Astro, una plantilla...). Así las clases están escritas una sola vez.

Cuando solo tienes HTML, puedes agrupar clases con `@apply` dentro de la capa de componentes:

```html tailwind

    <style type="text/tailwindcss">
        @layer components {
            .btn {
                @apply rounded-lg px-4 py-2 font-semibold text-white;
            }
        }
    </style>

    <div class="flex gap-3">
        <button type="button" class="btn bg-violet-600">Guardar</button>
        <button type="button" class="btn rounded-full bg-slate-700">
            Cancelar</button>
    </div>


```

El segundo botón usa `rounded-full` para cambiar las esquinas: las utilidades ganan siempre a los componentes.

**Consejo:** usa `@apply` con moderación. Si conviertes todo en clases propias, vuelves a escribir CSS a mano.

---

## 3. Utilidades propias

Con `@utility` creas una clase nueva que admite los mismos prefijos que las demás, como `hover:`:

```html tailwind

    <style type="text/tailwindcss">
        @utility striped {
            background-image: repeating-linear-gradient(
                45deg, #7c3aed 0 10px, #4c1d95 10px 20px);
        }
    </style>

    <div class="striped rounded-lg p-6 font-bold text-white">
        Siempre a rayas
    </div>
    <div class="mt-3 rounded-lg bg-slate-800 p-6 text-white
        hover:striped">
        A rayas al pasar el cursor
    </div>


```

---

## 4. Antes de publicar

La versión final solo contiene las clases que usas. Con Vite basta la orden de siempre; con la línea de órdenes, añade `--minify` para comprimir el archivo:

```bash

    npm run build
    npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --minify


```

Si falta un estilo en la versión final, revisa primero que el nombre de la clase esté escrito completo (sección 5 de la lección 1).

---

## 5. Si vienes de Tailwind 3

Muchos tutoriales y proyectos usan todavía la versión 3. Estos son los cambios que más confunden:

| Antes (v3) | Ahora (v4) |
|---|---|
| `@tailwind base;` y compañía | `@import "tailwindcss";` |
| `tailwind.config.js` | `@theme` en el CSS |
| `shadow-sm`, `shadow` | `shadow-xs`, `shadow-sm` |
| `rounded-sm`, `rounded` | `rounded-xs`, `rounded-sm` |
| `outline-none` | `outline-hidden` |
| `ring` | `ring-3` |
| `bg-opacity-50` | `bg-black/50` |
| `!flex` | `flex!` |

Para pasar un proyecto antiguo existe una herramienta oficial. Necesita Node.js 20 o superior:

```bash

    npx @tailwindcss/upgrade


```

**Importante:** revisa los cambios que haga antes de guardarlos, y lee la <a href="https://tailwindcss.com/docs/upgrade-guide" class="doc-link" target="_blank" rel="noopener noreferrer" title="Guía de actualización de Tailwind CSS (en inglés)">guía de actualización</a>.
