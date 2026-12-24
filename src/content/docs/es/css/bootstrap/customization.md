---
title: "Personalización de Bootstrap"
---

# Personalización

Una web hecha con Bootstrap sin tocar nada se parece a muchas otras. Aquí verás cómo darle tus colores, cambiar entre tema claro y oscuro y cargar solo lo que usas.

---

## 1. Tema claro y oscuro

El atributo `data-bs-theme` elige el **modo de color**. En la etiqueta `<html>` afecta a toda la página; en cualquier otro elemento, solo a lo que contiene.

```html bootstrap

    <div class="d-flex flex-wrap gap-3">
        <div data-bs-theme="light"
            class="bg-body text-body border rounded p-3">
            Tema claro
            <button type="button" class="btn btn-primary ms-2">Botón</button>
        </div>
        <div data-bs-theme="dark"
            class="bg-body text-body border rounded p-3">
            Tema oscuro
            <button type="button" class="btn btn-primary ms-2">Botón</button>
        </div>
    </div>


```

---

## 2. Cambiar colores con variables CSS

Los componentes leen **variables de CSS** que empiezan por `--bs-`. Si cambias las de un botón, creas tu propia variante sin reescribir sus estilos:

```html bootstrap

    <style>
        .btn-brand {
            --bs-btn-color: #fff;
            --bs-btn-bg: #7c3aed;
            --bs-btn-border-color: #7c3aed;
            --bs-btn-hover-color: #fff;
            --bs-btn-hover-bg: #6d28d9;
            --bs-btn-hover-border-color: #6d28d9;
        }
    </style>

    <button type="button" class="btn btn-brand">Mi botón</button>
    <button type="button" class="btn btn-brand btn-lg">Grande</button>


```

**Consejo:** escribe tus estilos en un archivo propio y cárgalo después del de Bootstrap. No edites nunca `bootstrap.css`: perderías los cambios al actualizar.

---

## 3. Personalizar con Sass

Bootstrap está escrito en <a href="https://sass-lang.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de Sass (en inglés)">Sass</a>, un lenguaje que se convierte en CSS. Si instalas sus fuentes puedes cambiar los valores de partida. Tus variables van **antes** de la importación:

```scss

    $primary: #7c3aed;
    $border-radius: 0.75rem;

    @import "../node_modules/bootstrap/scss/bootstrap";


```

```bash

    npm install --save-dev sass@1
    npx sass scss/custom.scss css/custom.css


```

**Importante:** instala Sass 1, como indica el `@1`. Sass 2, publicado en diciembre de 2026, eliminó funciones de color que Bootstrap 5.3 todavía usa, y la compilación falla.

**Nota:** al compilar verás avisos de que `@import` está obsoleto en Sass. La documentación de Bootstrap 5.3 lo sigue usando y dice que no impiden compilar.

---

## 4. Cargar solo el JavaScript que usas

Si solo necesitas las modales, importa esa pieza y no la librería entera:

```js

    import { Modal } from "bootstrap";

    const modal = new Modal("#confirm");
    modal.show();


```

---

## 5. Si vienes de Bootstrap 4

Quedan muchos tutoriales de la versión 4. Estos son los cambios que más confunden:

| Antes (v4) | Ahora (v5) |
|---|---|
| `data-toggle` | `data-bs-toggle` |
| `ml-2`, `mr-2` | `ms-2`, `me-2` |
| `float-left`, `float-right` | `float-start`, `float-end` |
| `custom-select` | `form-select` |
| `badge-primary` | `text-bg-primary` |
| `close` | `btn-close` |
| `btn-block` | `d-grid` en el contenedor |
| `font-weight-bold` | `fw-bold` |
| `sr-only` | `visually-hidden` |

Además, la versión 5 ya no necesita **jQuery**. Lee la <a href="https://getbootstrap.com/docs/5.3/migration/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Guía de migración de Bootstrap (en inglés)">guía de migración</a> antes de actualizar un proyecto.
