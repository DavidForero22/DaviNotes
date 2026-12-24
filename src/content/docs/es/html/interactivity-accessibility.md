---
title: "Interactividad, accesibilidad y buscadores en HTML"
---

# Interactividad, accesibilidad y buscadores

HTML ya trae desplegables, ventanas y menús emergentes que funcionan con ratón y con teclado. Aquí verás cómo usarlos, cómo hacer que tu página sirva a todo el mundo y qué leen de ella los buscadores y las redes sociales.

---

## 1. Desplegables: details y summary

Sin una línea de JavaScript, `<details>` muestra u oculta su contenido al pulsar el `<summary>`. Si varios comparten el mismo `name`, solo puede haber uno abierto a la vez:

```html live

    <details name="faq" open>
        <summary>¿Qué es HTML?</summary>
        <p>El lenguaje que da estructura a una página.</p>
    </details>
    <details name="faq">
        <summary>¿Es un lenguaje de programación?</summary>
        <p>No: es un lenguaje de marcado.</p>
    </details>


```

---

## 2. Ventanas con dialog

`<dialog>` es una ventana sobre la página. Abierta con `showModal()`, bloquea el resto, lleva el foco dentro y se cierra con la tecla `Esc`. Un formulario con `method="dialog"` la cierra y guarda qué botón se pulsó:

```html live

    <style>
        body { min-height: 11rem; }
    </style>

    <button id="open">Borrar apunte</button>
    <p id="answer"></p>

    <dialog id="confirm">
        <form method="dialog">
            <p>¿Seguro que quieres borrarlo?</p>
            <button value="no">Cancelar</button>
            <button value="yes">Borrar</button>
        </form>
    </dialog>

    <script>
        const dialog = document.querySelector("#confirm");
        document.querySelector("#open").addEventListener("click", () => {
            dialog.returnValue = "";
            dialog.showModal();
        });
        dialog.addEventListener("close", () => {
            document.querySelector("#answer").textContent =
                dialog.returnValue === "yes" ? "Borrado" : "No se ha borrado";
        });
    </script>


```

**Nota:** los navegadores recientes permiten abrirla sin JavaScript, con `<button commandfor="confirm" command="show-modal">`. Los anteriores a finales de 2025 lo ignoran.

---

## 3. Elementos emergentes con popover

El atributo `popover` convierte cualquier elemento en una capa que aparece por encima. El botón se conecta con `popovertarget`, y se cierra al pulsar fuera o con `Esc`:

```html live

    <style>
        body { min-height: 9rem; }
    </style>

    <button popovertarget="help">¿Qué es esto?</button>

    <div id="help" popover>
        <p>Un atajo para guardar es Ctrl + S.</p>
    </div>


```

| Necesitas | Usa |
|---|---|
| Que la persona responda antes de seguir | `<dialog>` con `showModal()` |
| Un menú, una ayuda o un aviso que se cierra solo | `popover` |
| Mostrar u ocultar texto en su sitio | `<details>` |

**Nota:** `popover` funciona en los navegadores actualizados desde 2025. Si tu público usa otros más antiguos, comprueba que el contenido no se pierda.

---

## 4. Accesibilidad

Una página **accesible** se puede usar sin ratón, sin ver la pantalla o con la vista cansada. La mayor parte se consigue usando bien el HTML:

- Un `<button>` para actuar y un `<a href>` para ir a otro sitio. Un `<div>` con un clic no se puede usar con el teclado.
- Un solo `<h1>` y títulos en orden, sin saltar niveles.
- Texto alternativo en las imágenes y `<label>` en los campos.
- Contraste suficiente entre el texto y el fondo.
- El contorno del elemento que tiene el foco siempre visible.

**Error habitual:** quitar ese contorno porque «queda feo». Quien navega con el teclado deja de saber dónde está.

```css

    /* ❌ INCORRECTO: desaparece la pista del foco */
    button:focus { outline: none; }

    /* ✅ CORRECTO: se cambia el estilo, sin quitarlo */
    button:focus-visible { outline: 3px solid #a78bfa; }


```

---

## 5. ARIA, solo cuando hace falta

Los atributos **ARIA** explican a los lectores de pantalla lo que HTML no dice. No cambian el aspecto ni añaden comportamiento, así que la primera regla es: si existe un elemento de HTML que hace lo que quieres, usa ese.

| Atributo | Para qué |
|---|---|
| `aria-label` | Nombre de un botón que solo tiene un icono |
| `aria-expanded` | Dice si algo que se despliega está abierto |
| `aria-live` | Anuncia un texto cuando cambia |
| `aria-hidden` | Oculta un adorno a los lectores de pantalla |

```html live

    <button id="add" aria-label="Añadir a favoritos">★</button>
    <p id="status" aria-live="polite">Sin favoritos</p>

    <script>
        let total = 0;
        document.querySelector("#add").addEventListener("click", () => {
            total += 1;
            document.querySelector("#status").textContent =
                `Favoritos: ${total}`;
        });
    </script>


```

Un ARIA mal puesto confunde más que no poner nada.

---

## 6. Buscadores y redes sociales

En el `<head>` está lo que se ve fuera de tu página: en los resultados de un buscador y en la tarjeta que aparece al compartir un enlace.

```html

    <title>Guía de HTML | DaviNotes</title>
    <meta name="description"
          content="Aprende HTML desde cero, con ejemplos en vivo.">
    <link rel="canonical" href="https://ejemplo.com/guia-html">

    <!-- Open Graph: la tarjeta al compartir -->
    <meta property="og:title" content="Guía de HTML">
    <meta property="og:description" content="Aprende HTML desde cero.">
    <meta property="og:image" content="https://ejemplo.com/portada.png">
    <meta property="og:url" content="https://ejemplo.com/guia-html">


```

- `title` y `description` deben ser distintos en cada página. El buscador puede mostrar otro texto si le parece más útil.
- `canonical` indica la dirección principal cuando el mismo contenido está en varias.
- `<meta name="robots" content="noindex">` pide que una página no aparezca en los buscadores.
- Google no usa la antigua etiqueta `keywords`.

---

## 7. Comprobarlo

1. Recorre la página solo con `Tab`, `Enter` y `Esc`.
2. Amplía el texto al 200 % y mira que no se corte nada.
3. En Chrome, abre las herramientas con `F12` y pasa **Lighthouse**, que revisa accesibilidad y buscadores.

Las herramientas automáticas solo detectan una parte de los problemas: la prueba con teclado sigue siendo necesaria.

Para profundizar, MDN explica el <a href="https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/dialog" class="doc-link" target="_blank" rel="noopener noreferrer" title="El elemento dialog en MDN">elemento dialog</a>, la <a href="https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" class="doc-link" target="_blank" rel="noopener noreferrer" title="Popover API en MDN (en inglés)">API popover</a> y la <a href="https://developer.mozilla.org/es/docs/Web/Accessibility" class="doc-link" target="_blank" rel="noopener noreferrer" title="Accesibilidad en MDN">accesibilidad</a>.
