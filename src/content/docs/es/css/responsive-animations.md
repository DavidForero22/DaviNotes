---
title: "Diseño adaptable y animaciones en CSS"
---

# Diseño adaptable y animaciones

Cómo hacer que una página funcione en cualquier pantalla y cómo añadir variables, transiciones y animaciones sin molestar a nadie.

---

## 1. La etiqueta viewport y los tamaños fluidos

Sin esta línea en el `<head>`, el móvil dibuja la página como si fuera un monitor y la encoge:

```html

    <meta name="viewport" content="width=device-width, initial-scale=1.0">


```

Después, evita los anchos fijos. `max-width` pone un tope sin impedir que encoja, y `clamp(mínimo, ideal, máximo)` crea tamaños que crecen con la pantalla:

```html live

    <style>
        article { max-width: 30rem; margin: auto; }
        h2 { font-size: clamp(1.2rem, 6vw, 2.4rem); }
        svg { max-width: 100%; height: auto; }
    </style>

    <article>
        <h2>Título fluido</h2>
        <svg width="800" height="60" viewBox="0 0 800 60">
            <rect width="800" height="60" fill="#6d3fc0"/>
        </svg>
        <p>La imagen mide 800px, pero nunca se sale de su caja.</p>
    </article>


```

---

## 2. Media queries

Una *media query* aplica reglas solo si se cumple una condición, como un ancho mínimo. Arrastra la esquina inferior derecha del recuadro para estrecharlo:

```html live

    <style>
        .marco {
            resize: horizontal;
            overflow: auto;
            border: 2px dashed #6b6b80;
            container-type: inline-size;
        }
        .tarjetas { display: grid; gap: 8px; padding: 8px; }
        .tarjetas div { padding: 16px; background: #6d3fc0; }

        @container (min-width: 400px) {
            .tarjetas { grid-template-columns: 1fr 1fr 1fr; }
        }
    </style>

    <div class="marco">
        <div class="tarjetas">
            <div>Uno</div>
            <div>Dos</div>
            <div>Tres</div>
        </div>
    </div>


```

Ese ejemplo usa una **container query** (`@container`), que mira el ancho de un contenedor. Una media query se escribe igual, pero mira el ancho de la ventana:

```css

    .tarjetas {
        display: grid;           /* Móvil primero: una columna */
        gap: 8px;
    }

    @media (min-width: 600px) {  /* Ventanas anchas: tres columnas */
        .tarjetas {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }


```

Usa media queries para la estructura de la página y container queries para componentes que se reutilizan en huecos de distinto tamaño. Las <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries" class="doc-link" target="_blank" rel="noopener noreferrer" title="Container queries en MDN (en inglés)">container queries</a> funcionan en los navegadores principales desde 2023.

---

## 3. Variables y modo oscuro

Las **propiedades personalizadas**, o variables, empiezan por `--` y se leen con `var()`. Cambiarlas en un solo sitio cambia toda la página:

```html live

    <style>
        .tema {
            --principal: #b07ce8;
            --radio: 8px;
        }
        .tema button, .tema .aviso {
            border: 2px solid var(--principal);
            border-radius: var(--radio);
            padding: 8px 14px;
        }
        .tema button { background: var(--principal); color: black; }
    </style>

    <div class="tema" id="tema">
        <p class="aviso">Un aviso</p>
        <button>Un botón</button>
        <label>Color principal
            <input type="color" value="#b07ce8"
                oninput="tema.style.setProperty('--principal', this.value)">
        </label>
        <label>Esquinas
            <input type="range" min="0" max="24" value="8"
                oninput="tema.style.setProperty('--radio', this.value + 'px')">
        </label>
    </div>


```

Con ellas, respetar el modo oscuro del sistema son pocas líneas:

```css

    :root {
        --fondo: white;
        --texto: black;
    }

    @media (prefers-color-scheme: dark) {
        :root {
            --fondo: #13151a;
            --texto: #e6e6ef;
        }
    }

    body {
        background: var(--fondo);
        color: var(--texto);
    }


```

---

## 4. Transiciones y transformaciones

`transition` suaviza el paso de un valor a otro. `transform` mueve, gira o escala un elemento sin descolocar a los demás. Pasa el cursor por los botones:

```html live

    <style>
        button {
            margin: 8px;
            padding: 12px 20px;
            border: 0;
            border-radius: 8px;
            background: #6d3fc0;
            color: white;
            transition: transform 0.2s ease-out, background 0.2s;
        }
        .sube:hover { transform: translateY(-6px); }
        .crece:hover { transform: scale(1.15); }
        .gira:hover { transform: rotate(8deg); background: #e0457b; }
    </style>

    <button class="sube">translateY</button>
    <button class="crece">scale</button>
    <button class="gira">rotate</button>


```

---

## 5. Animaciones

`@keyframes` define los pasos de una animación, y `animation` la aplica sin necesidad de que el usuario haga nada:

```html live

    <style>
        @keyframes girar {
            to { transform: rotate(360deg); }
        }
        @keyframes latir {
            50% { transform: scale(1.3); }
        }
        .cargando {
            width: 40px;
            height: 40px;
            border: 5px solid #3a3350;
            border-top-color: #b07ce8;
            border-radius: 50%;
            animation: girar 1s linear infinite;
        }
        .punto {
            width: 24px;
            height: 24px;
            margin-top: 16px;
            border-radius: 50%;
            background: #e0457b;
            animation: latir 1.2s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
            .cargando, .punto { animation-duration: 4s; }
            .punto { animation: none; }
        }
    </style>

    <div class="cargando"></div>
    <div class="punto"></div>


```

---

## 6. Accesibilidad

- Respeta `prefers-reduced-motion`: a algunas personas el movimiento les marea. Reduce o quita las animaciones, como en el ejemplo anterior.
- No quites el contorno de foco sin poner otro. Quien navega con teclado lo necesita para saber dónde está.
- Cuida el contraste: el texto gris claro sobre blanco no se lee.
- No transmitas algo solo con color: añade un texto o un icono.

Muévete por los botones con la tecla `Tab` y compara:

```html live

    <style>
        button { padding: 10px 16px; margin: 6px; }
        .mal:focus { outline: none; }
        .bien:focus-visible { outline: 3px solid #f5c46b; outline-offset: 3px; }
    </style>

    <button class="bien">Primero</button>
    <button class="mal">Sin contorno</button>
    <button class="bien">Tercero</button>


```

**Recuerda:** al inspeccionar con las herramientas del navegador puedes simular el modo oscuro y el movimiento reducido sin cambiar tu sistema.
