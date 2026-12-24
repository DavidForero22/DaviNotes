---
title: "Fundamentos de CSS"
---

# Fundamentos

Las bases de CSS: cómo se escribe una regla, a qué elementos apunta, cuál gana cuando dos chocan y cómo dar color, tamaño y estilo al texto.

---

## 1. Anatomía de una regla

Una regla tiene un **selector**, que dice a qué elementos afecta, y un bloque de **declaraciones**. Cada declaración es una pareja `propiedad: valor;`.

```css

    p {
        color: tomato;      /* propiedad: valor */
        font-size: 18px;
    }


```

**Error habitual:** olvidar el `;` entre declaraciones. El navegador no avisa: ignora las dos líneas que quedan pegadas.

---

## 2. Selectores

| Selector | Apunta a |
|---|---|
| `p` | Todos los párrafos |
| `.nota` | Los elementos con `class="nota"` |
| `#menu` | El elemento con `id="menu"` |
| `nav a` | Los enlaces dentro de `nav`, a cualquier profundidad |
| `ul > li` | Solo los hijos directos |
| `a:hover` | Un enlace mientras tiene el cursor encima (*pseudoclase*) |
| `p::first-line` | La primera línea de un párrafo (*pseudoelemento*) |

Pasa el cursor por la lista para ver `:hover` en acción:

```html live

    <style>
        .nota { color: #f5c46b; }
        #total { font-weight: bold; }
        li:hover { background: #2c2540; }
        li:nth-child(odd) { color: #8fd3ff; }
    </style>

    <ul>
        <li>Manzanas</li>
        <li>Peras</li>
        <li>Naranjas</li>
    </ul>

    <p class="nota">Párrafo con la clase "nota".</p>
    <p id="total">Párrafo con el id "total".</p>


```

**Consejo:** usa clases para dar estilo. Un `id` solo puede aparecer una vez y pesa mucho más, así que cuesta sobrescribirlo.

---

## 3. Cascada, especificidad y herencia

Cuando dos reglas cambian la misma propiedad de un elemento, gana la **más específica**. Si empatan, gana la que está escrita **más abajo**. La especificidad se cuenta en tres columnas, de izquierda a derecha:

| Selector | ID, clase, etiqueta |
|---|---|
| `p` | 0-0-1 |
| `.aviso` | 0-1-0 |
| `p.aviso` | 0-1-1 |
| `#principal` | 1-0-0 |

Las pseudoclases y los atributos cuentan como clases. `:where()` vale siempre cero, y `:is()`, `:not()` y `:has()` valen lo que su argumento más específico.

```html live

    <style>
        #principal { color: #7ee0a1; }   /* 1-0-0: gana */
        p.aviso { color: #f5c46b; }      /* 0-1-1 */
        p { color: #ff7a7a; }            /* 0-0-1: pierde aunque esté al final */
    </style>

    <p class="aviso" id="principal">¿De qué color soy?</p>
    <p class="aviso">¿Y yo?</p>
    <p>¿Y yo?</p>


```

Algunas propiedades, como `color` o `font-family`, se **heredan**: se las das al padre y llegan a los hijos. Otras, como `border` o `margin`, no.

**Importante:** `!important` se salta todo lo anterior y luego solo se vence con otro `!important`. Antes de usarlo, baja la especificidad de la regla que estorba.

Para proyectos grandes existen las **capas** (`@layer`), que fijan el orden de prioridad sin pelear con la especificidad. Más en <a href="https://developer.mozilla.org/es/docs/Web/CSS/Specificity" class="doc-link" target="_blank" rel="noopener noreferrer" title="Especificidad en MDN">especificidad en MDN</a>.

---

## 4. Colores

El mismo color se puede escribir de varias maneras:

```html live

    <style>
        div {
            padding: 8px 12px;
            margin-bottom: 6px;
            border-radius: 6px;
            color: black;
            font-family: monospace;
        }
        .nombre { background: orchid; }
        .hex    { background: #da70d6; }
        .rgb    { background: rgb(218 112 214); }
        .hsl    { background: hsl(302 59% 65%); }
        .alfa   { background: rgb(218 112 214 / 50%); }
    </style>

    <div class="nombre">orchid</div>
    <div class="hex">#da70d6</div>
    <div class="rgb">rgb(218 112 214)</div>
    <div class="hsl">hsl(302 59% 65%)</div>
    <div class="alfa">rgb(218 112 214 / 50%)</div>


```

`hsl` es cómodo para hacer variantes: deja el tono y cambia la última cifra, la luminosidad.

---

## 5. Unidades

| Unidad | Relativa a | Útil para |
|---|---|---|
| `px` | Nada: tamaño fijo | Bordes y detalles |
| `rem` | El tamaño de letra de la raíz | Texto y espaciado |
| `em` | El tamaño de letra del elemento | Espacios que crecen con el texto |
| `%` | El elemento padre | Anchos fluidos |
| `vw` / `vh` | El ancho o alto de la ventana | Secciones a pantalla completa |

```html live

    <style>
        .barra {
            background: #6d3fc0;
            color: white;
            margin-bottom: 6px;
            padding: 4px 8px;
        }
    </style>

    <div class="barra" style="width: 200px">200px</div>
    <div class="barra" style="width: 50%">50%</div>
    <div class="barra" style="width: 20rem">20rem</div>
    <div class="barra" style="width: 60vw">60vw</div>


```

**Consejo:** usa `rem` para el texto. Respeta el tamaño de letra que cada persona haya elegido en su navegador; los `px` no.

---

## 6. Texto y tipografía

```html live

    <style>
        h2 {
            font-family: Georgia, serif;
            letter-spacing: 2px;
            text-transform: uppercase;
            text-align: center;
        }
        p {
            line-height: 1.8;
            font-style: italic;
        }
        a {
            text-decoration: underline wavy;
            color: #c9a3ff;
        }
    </style>

    <h2>Un título con estilo</h2>
    <p>El interlineado (line-height) hace que un texto largo sea mucho más cómodo de leer. Aquí tienes un <a href="#">enlace decorado</a>.</p>


```

**Nota:** en `font-family` escribe varias fuentes separadas por comas y termina con una genérica (`serif`, `sans-serif`, `monospace`). El navegador usa la primera que tenga.
