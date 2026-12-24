---
title: "Fundamentos de Bootstrap"
---

# Fundamentos

Bootstrap es un **framework de CSS** que trae componentes ya diseñados (botones, menús, tarjetas), una rejilla para maquetar y clases para retocarlos. Con unas pocas clases tienes una página ordenada que se adapta al móvil.

Antes de empezar conviene que conozcas los <a href="/es/technologies/css/fundamentals" class="doc-link" title="Fundamentos de CSS">fundamentos de CSS</a> y la <a href="/es/technologies/css/layout" class="doc-link" title="Maquetación con CSS">maquetación</a>. Esta guía usa la versión 5.3.

---

## 1. Qué te da Bootstrap

No escribes reglas de CSS: pones en el HTML las clases que Bootstrap ya ha definido. `card` dibuja una tarjeta y `btn btn-primary` un botón principal.

```html bootstrap

    <div class="card" style="max-width: 20rem">
        <div class="card-body">
            <h2 class="card-title h5">Apuntes de CSS</h2>
            <p class="card-text">Selectores, colores y maquetación.</p>
            <button type="button" class="btn btn-primary">Abrir</button>
        </div>
    </div>


```

**Nota:** Bootstrap 6 está en fase alfa (una versión de pruebas). Para proyectos reales usa la 5.3.

---

## 2. Instalación

### 2.1. Con un enlace

La forma más rápida es cargar los archivos desde una **CDN** (un servidor que reparte librerías). Copia esta plantilla:

```html

    <!doctype html>
    <html lang="es">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
            integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"
            crossorigin="anonymous">
    </head>
    <body>
        <h1>Hola, Bootstrap</h1>
        <script
            src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-WyOxWvTyr1QaMPfiPJSv76iReVthorl5uWlFtZPyK0IEB0hGzo9y5Bp9mYanr8Bu"
            crossorigin="anonymous"></script>
    </body>
    </html>


```

El atributo `integrity` hace que el navegador rechace el archivo si alguien lo ha cambiado. El archivo `bundle` incluye **Popper**, la librería que coloca los menús desplegables.

### 2.2. Con npm

En un proyecto con <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de Node.js">Node.js</a> y una herramienta como Vite:

```bash

    npm install bootstrap@5.3.9


```

Y en tu archivo principal de JavaScript:

```js

    import "bootstrap/dist/css/bootstrap.min.css";
    import "bootstrap/dist/js/bootstrap.bundle.min.js";


```

---

## 3. Contenedores

Un **contenedor** centra el contenido y le deja margen a los lados. `container` cambia de ancho por tramos; `container-fluid` ocupa siempre todo el ancho.

```html bootstrap

    <div class="container bg-primary-subtle p-3">container</div>
    <div class="container-fluid bg-success-subtle p-3 mt-2">
        container-fluid
    </div>


```

---

## 4. La rejilla

La rejilla divide cada fila en **12 columnas**. Se usa con tres piezas: un contenedor, una fila (`row`) y columnas (`col`). Las clases `col` sin número se reparten el espacio por igual.

```html bootstrap

    <div class="container text-center">
        <div class="row g-2">
            <div class="col-12 col-sm-8">
                <div class="bg-primary-subtle rounded p-3">8 de 12</div>
            </div>
            <div class="col-12 col-sm-4">
                <div class="bg-success-subtle rounded p-3">4 de 12</div>
            </div>
            <div class="col">
                <div class="bg-warning-subtle rounded p-3">col</div>
            </div>
            <div class="col">
                <div class="bg-warning-subtle rounded p-3">col</div>
            </div>
        </div>
    </div>


```

`g-2` controla la separación entre columnas. Un nombre como `col-sm-4` significa «4 columnas a partir del tramo `sm`»; por debajo, manda `col-12`.

| Tramo | Se escribe | A partir de |
|---|---|---|
| Muy pequeño | `col-` | 0 px |
| Pequeño | `col-sm-` | 576 px |
| Mediano | `col-md-` | 768 px |
| Grande | `col-lg-` | 992 px |
| Muy grande | `col-xl-` | 1200 px |
| Enorme | `col-xxl-` | 1400 px |

**Error habitual:** poner columnas sin su fila. La separación y el reparto dependen de `row`, así que sin ella el diseño se descuadra.

```html

    <!-- ❌ INCORRECTO: la columna cuelga del contenedor -->
    <div class="container">
        <div class="col-6">Contenido</div>
    </div>

    <!-- ✅ CORRECTO: contenedor, fila y columna -->
    <div class="container">
        <div class="row">
            <div class="col-6">Contenido</div>
        </div>
    </div>


```

---

## 5. Utilidades: espacios, texto y color

Las **utilidades** son clases que hacen una sola cosa. Para los espacios, la primera letra dice qué (`m` margen, `p` relleno), la segunda el lado (`t` arriba, `b` abajo, `s` inicio, `e` fin, `x` horizontal, `y` vertical) y el número cuánto, de `0` a `5`.

```html bootstrap

    <p class="mb-1">Margen inferior pequeño</p>
    <p class="mt-4 ps-3 border-start border-4 border-primary">
        Margen arriba y relleno al inicio
    </p>
    <p class="text-success fw-bold">Verde y en negrita</p>
    <p class="text-bg-warning rounded px-3 py-2">Fondo con texto legible</p>
    <div class="d-flex justify-content-between align-items-center">
        <span>Izquierda</span>
        <span class="badge text-bg-secondary">Derecha</span>
    </div>


```

Todas las clases se pueden consultar en la <a href="https://getbootstrap.com/docs/5.3/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Documentación de Bootstrap (en inglés)">documentación oficial</a>.
