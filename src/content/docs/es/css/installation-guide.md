---
title: "Guía de instalación de CSS"
---

# Guía de instalación

CSS (*Cascading Style Sheets*) es el lenguaje que da aspecto a las páginas web: colores, tipografía, tamaños y colocación. No hay que instalarlo, porque el navegador ya lo entiende.

---

## 1. Qué necesitas

- Un **navegador** actualizado, como Firefox, Chrome, Edge o Safari.
- Un **editor de código**, como <a href="https://code.visualstudio.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web de Visual Studio Code">Visual Studio Code</a>.
- Saber lo básico de HTML: CSS da estilo a los elementos que escribes con HTML.

---

## 2. Tu primera hoja de estilos

Crea una carpeta con dos archivos. El primero es `index.html`:

```html

    <!DOCTYPE html>
    <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Mi primer estilo</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <h1>¡Hola, CSS!</h1>
            <p>Esta página ya tiene estilo.</p>
        </body>
    </html>


```

El segundo es `styles.css`:

```css

    body {
        font-family: system-ui, sans-serif;
        text-align: center;
    }

    h1 {
        color: rebeccapurple;
    }


```

Abre `index.html` con el navegador. Este es el resultado, con el mismo CSS escrito dentro de la página:

```html live

    <style>
        body {
            font-family: system-ui, sans-serif;
            text-align: center;
        }

        h1 {
            color: #b07ce8;
        }
    </style>

    <h1>¡Hola, CSS!</h1>
    <p>Esta página ya tiene estilo.</p>


```

**Nota:** los ejemplos en vivo de esta guía usan fondo oscuro, por eso el morado es aquí algo más claro.

---

## 3. Las tres formas de añadir CSS

| Forma | Dónde se escribe | Cuándo usarla |
|---|---|---|
| Externa | En un archivo `.css` enlazado con `<link>` | Casi siempre |
| Interna | En una etiqueta `<style>` | Pruebas y páginas sueltas |
| En línea | En el atributo `style` de un elemento | Casos puntuales |

**Error habitual:** escribir mal la ruta en `href`. Si la página sale sin estilos, comprueba que `styles.css` está en la misma carpeta y que el nombre coincide, con sus mayúsculas.

---

## 4. Las herramientas del navegador

Pulsa `F12`, o haz clic derecho sobre un elemento y elige «Inspeccionar». En el panel verás las reglas que se le aplican, las que están tachadas porque otra ha ganado, y podrás cambiar valores para probar al momento. Es la forma normal de depurar CSS.

**Consejo:** ten a mano la <a href="https://developer.mozilla.org/es/docs/Web/CSS" class="doc-link" target="_blank" rel="noopener noreferrer" title="Referencia de CSS en MDN">referencia de CSS de MDN</a>. Para cada propiedad muestra sus valores y en qué navegadores funciona.
