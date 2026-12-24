---
title: "CSS a gran escala: anidamiento, capas, :has() y @scope"
---

# CSS a gran escala

En una hoja pequeña cualquier selector vale. Cuando crece, las reglas empiezan a pisarse y cada arreglo necesita un selector más largo que el anterior. CSS trae hoy herramientas para ordenarlo sin librerías ni compiladores.

---

## 1. Anidamiento

Puedes escribir unas reglas dentro de otras, así lo que pertenece a un componente queda junto. El símbolo `&` representa al selector de fuera:

```html live

    <style>
        .card {
            padding: 1rem;
            border: 2px solid #a78bfa;
            border-radius: 8px;

            h3 { margin: 0; }              /* .card h3 */
            &:hover { background: #2a2140; }   /* .card:hover */
            &.featured { border-color: #f472b6; }

            @media (width < 400px) {
                padding: 0.5rem;
            }
        }
    </style>

    <div class="card"><h3>Apunte</h3></div>
    <div class="card featured"><h3>Destacado</h3></div>


```

- Sin `&`, el selector de dentro se entiende como un descendiente. Para pseudoclases y para unir clases necesitas `&`.
- No se pueden pegar trozos de nombres: `&__titulo` no funciona, a diferencia de Sass.
- No anides más de dos o tres niveles: el selector final se vuelve muy específico.

---

## 2. Capas con @layer

La <a href="/es/technologies/css/fundamentals" class="doc-link" title="Cascada y especificidad en CSS">especificidad</a> decide qué regla gana. Las **capas** ponen un criterio por delante: primero se mira la capa, y solo dentro de ella, la especificidad.

La primera línea fija el orden, de menos a más prioridad:

```html live

    <style>
        @layer base, componentes, utilidades;

        @layer utilidades {
            .rojo { color: #ff7a7a; }          /* 0-1-0: gana */
        }

        @layer componentes {
            #aviso.caja { color: #7ee0a1; }    /* 1-1-0: pierde */
        }
    </style>

    <p id="aviso" class="caja rojo">Manda la capa, no la especificidad</p>


```

Dos cosas que sorprenden:

- El CSS que **no está en ninguna capa** gana a todo el que sí lo está.
- Con `!important` el orden se invierte: gana la capa declarada primero.

Al traer una librería, métela en una capa baja y tus estilos la superarán sin esfuerzo:

```css

    @layer libreria, base, componentes;

    @import url("libreria.css") layer(libreria);


```

El `@import` va al principio del archivo. Antes de él solo puede ir `@charset` o una línea `@layer` como la del ejemplo.

---

## 3. :has(), mirar hacia dentro

`:has()` elige un elemento según **lo que contiene**. Hasta ahora esto exigía JavaScript:

```html live

    <style>
        label {
            display: block;
            padding: 0.5rem 0.75rem;
            border: 1px solid #52525b;
            border-radius: 8px;
        }
        label:has(input:checked) {
            border-color: #a78bfa;
            background: #2a2140;
        }
    </style>

    <label><input type="checkbox"> Marcar como estudiado</label>


```

Otros ejemplos:

```css

    /* Tarjetas que llevan imagen */
    .card:has(> img) { padding: 0; }

    /* Campos con un valor no válido, una vez usados */
    .campo:has(input:user-invalid) { color: #ff7a7a; }


```

**Consejo:** pon `:has()` en un elemento concreto, no en `body` ni en `*`, y usa `>` si basta con los hijos. El navegador tiene que revisarlo cada vez que cambia la página.

---

## 4. @scope, estilos con límites

`@scope` aplica reglas solo dentro de una parte de la página y, con `to`, puede parar antes de llegar a otra:

```html live

    <style>
        @scope (.articulo) to (.comentarios) {
            :scope { border-left: 3px solid #a78bfa; padding-left: 1rem; }
            p { color: #c4b5fd; }
        }
    </style>

    <div class="articulo">
        <p>Texto del artículo: recibe el estilo.</p>
        <div class="comentarios">
            <p>Un comentario: queda fuera.</p>
        </div>
    </div>


```

`:scope` es el propio elemento de partida. Los selectores de dentro no suman especificidad por el alcance, y si dos alcances compiten con la misma especificidad, gana el más cercano al elemento.

**Importante:** `@scope` funciona en los navegadores actualizados desde 2026. En uno anterior, el bloque entero se ignora. MDN avisa además de que los navegadores no calculan igual la especificidad de `&` dentro de él.

---

## 5. Juntarlo en un proyecto

Un reparto sencillo que aguanta bien el crecimiento:

| Capa | Qué va dentro |
|---|---|
| `reset` | Quitar los estilos por defecto del navegador |
| `base` | Tipografía, colores y variables |
| `componentes` | Botones, tarjetas, menús |
| `utilidades` | Clases de un solo efecto, que deben ganar |

| Herramienta | Navegadores actualizados desde |
|---|---|
| `@layer` | 2022 |
| Anidamiento y `:has()` | 2023 |
| `@scope` | 2026 |

Para preguntar al navegador si entiende un selector antes de depender de él, usa `@supports`:

```css

    @supports selector(:has(a)) {
        .card:has(a) { cursor: pointer; }
    }


```

Para profundizar, MDN explica el <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/Using" class="doc-link" target="_blank" rel="noopener noreferrer" title="Anidamiento en MDN (en inglés)">anidamiento</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer" class="doc-link" target="_blank" rel="noopener noreferrer" title="@layer en MDN (en inglés)">@layer</a>, <a href="https://developer.mozilla.org/es/docs/Web/CSS/Reference/Selectors/:has" class="doc-link" target="_blank" rel="noopener noreferrer" title=":has() en MDN">:has()</a> y <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope" class="doc-link" target="_blank" rel="noopener noreferrer" title="@scope en MDN (en inglés)">@scope</a>.
