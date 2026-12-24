---
title: "Modelo de caja y maquetación en CSS"
---

# Modelo de caja y maquetación

Cómo ocupa espacio cada elemento y cómo colocarlos en la página con Flexbox, Grid y posicionamiento, con ejemplos que se ven funcionando.

---

## 1. El modelo de caja

Cada elemento es una caja con cuatro capas, de dentro hacia fuera: **contenido**, `padding` (relleno), `border` (borde) y `margin` (separación con otras cajas).

```html live

    <style>
        .margen {
            border: 2px dashed #f5c46b;
            width: fit-content;
        }
        .caja {
            margin: 20px;
            border: 8px solid #b07ce8;
            padding: 20px;
            background: #2c2540;
        }
        .contenido { background: #3d6b8f; }
    </style>

    <div class="margen">
        <div class="caja">
            <div class="contenido">Contenido</div>
        </div>
    </div>


```

De forma predeterminada, `width` mide solo el contenido, y el relleno y el borde se suman por fuera. Con `box-sizing: border-box` el ancho ya los incluye:

```html live

    <style>
        .caja {
            width: 250px;
            padding: 20px;
            border: 5px solid #b07ce8;
            margin-bottom: 10px;
        }
        .border-box { box-sizing: border-box; }
    </style>

    <div class="caja">content-box: mide 300px</div>
    <div class="caja border-box">border-box: mide 250px</div>


```

**Consejo:** muchos proyectos empiezan con `*, *::before, *::after { box-sizing: border-box; }` para que las medidas sean predecibles.

---

## 2. display y desbordamiento

Un elemento `block` ocupa toda la línea; uno `inline` sigue el texto e ignora `width` y `height`; `inline-block` sigue el texto pero acepta medidas; `none` lo quita de la página.

Cuando el contenido no cabe, decide `overflow`:

```html live

    <style>
        .caja {
            display: inline-block;
            vertical-align: top;
            width: 160px;
            height: 70px;
            margin: 0 16px 50px 0;
            border: 2px solid #b07ce8;
        }
    </style>

    <div class="caja" style="overflow: visible">visible: el texto que no cabe se sale de la caja y se ve igual.</div>
    <div class="caja" style="overflow: hidden">hidden: el texto que no cabe se corta y desaparece sin más.</div>
    <div class="caja" style="overflow: auto">auto: el texto que no cabe se alcanza con una barra de desplazamiento.</div>


```

---

## 3. Flexbox

**Flexbox** coloca los elementos en una dimensión: en fila o en columna. Se activa en el padre con `display: flex`.

- `justify-content` reparte en el eje principal (la fila).
- `align-items` alinea en el eje cruzado (la altura).
- `gap` separa los elementos entre sí.

Cambia los desplegables y mira qué pasa:

```html live

    <style>
        #contenedor {
            display: flex;
            gap: 8px;
            height: 200px;
            margin-top: 12px;
            border: 2px dashed #6b6b80;
        }
        #contenedor div {
            padding: 12px 18px;
            background: #6d3fc0;
        }
    </style>

    <label>justify-content
        <select onchange="contenedor.style.justifyContent = this.value">
            <option>flex-start</option>
            <option>center</option>
            <option>flex-end</option>
            <option>space-between</option>
            <option>space-around</option>
        </select>
    </label>
    <label>align-items
        <select onchange="contenedor.style.alignItems = this.value">
            <option>stretch</option>
            <option>flex-start</option>
            <option>center</option>
            <option>flex-end</option>
        </select>
    </label>
    <label>flex-direction
        <select onchange="contenedor.style.flexDirection = this.value">
            <option>row</option>
            <option>column</option>
        </select>
    </label>

    <div id="contenedor">
        <div>1</div>
        <div>2</div>
        <div>3</div>
    </div>


```

En los hijos, `flex: 1` reparte el espacio sobrante a partes iguales:

```html live

    <style>
        nav {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px;
            background: #2c2540;
        }
        .buscador { flex: 1; }
    </style>

    <nav>
        <strong>Logo</strong>
        <input class="buscador" placeholder="Ocupa lo que sobra">
        <button>Entrar</button>
    </nav>


```

**Error habitual:** con `flex-direction: column` los ejes se intercambian. Entonces `justify-content` mueve en vertical y `align-items` en horizontal.

---

## 4. Grid

**Grid** coloca en dos dimensiones: filas y columnas a la vez. La unidad `fr` reparte el espacio libre.

```html live

    <style>
        .pagina {
            display: grid;
            grid-template-columns: 120px 1fr;
            grid-template-areas:
                "cabecera cabecera"
                "menu     contenido"
                "pie      pie";
            gap: 8px;
        }
        .pagina > * { padding: 12px; background: #2c2540; }
        header { grid-area: cabecera; }
        nav { grid-area: menu; }
        main { grid-area: contenido; min-height: 90px; }
        footer { grid-area: pie; }
    </style>

    <div class="pagina">
        <header>Cabecera</header>
        <nav>Menú</nav>
        <main>Contenido</main>
        <footer>Pie</footer>
    </div>


```

Con `repeat`, `auto-fill` y `minmax` la rejilla pone tantas columnas como quepan, sin escribir ninguna media query:

```html live

    <style>
        .galeria {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
            gap: 8px;
        }
        .galeria div {
            padding: 24px 0;
            text-align: center;
            background: #6d3fc0;
        }
        .ancha { grid-column: span 2; }
    </style>

    <div class="galeria">
        <div class="ancha">1 (span 2)</div>
        <div>2</div>
        <div>3</div>
        <div>4</div>
        <div>5</div>
        <div>6</div>
        <div>7</div>
    </div>


```

**Consejo:** Flexbox para una fila o una columna de elementos, como un menú; Grid para una estructura de filas y columnas, como una página o una galería. Se combinan sin problema.

---

## 5. Posicionamiento

| `position` | Comportamiento |
|---|---|
| `static` | El normal; no responde a `top` ni `left` |
| `relative` | Se desplaza desde su sitio, que queda reservado |
| `absolute` | Sale del flujo y se coloca respecto al antecesor posicionado |
| `fixed` | Fijo respecto a la ventana |
| `sticky` | Se mueve con la página hasta que se queda pegado |

Desplaza la caja para ver el título pegado arriba:

```html live

    <style>
        .tarjeta {
            position: relative;
            padding: 20px;
            margin-bottom: 16px;
            background: #2c2540;
        }
        .insignia {
            position: absolute;
            top: 6px;
            right: 6px;
            padding: 2px 10px;
            border-radius: 99px;
            background: #e0457b;
        }
        .lista { height: 110px; overflow: auto; border: 1px solid #6b6b80; }
        .lista h3 { position: sticky; top: 0; margin: 0; padding: 6px; background: #6d3fc0; }
    </style>

    <div class="tarjeta">
        <span class="insignia">Nuevo</span>
        Tarjeta con <code>relative</code>;
        la insignia es <code>absolute</code>.
    </div>

    <div class="lista">
        <h3>Frutas (sticky)</h3>
        <p>Manzana</p>
        <p>Pera</p>
        <p>Naranja</p>
        <p>Plátano</p>
    </div>


```

Cuando las cajas se solapan, `z-index` decide cuál queda encima. Solo funciona en elementos posicionados o hijos de flex y grid.

**Error habitual:** usar `absolute` y que la caja se vaya a la esquina de la página. Falta `position: relative` en el padre.

Más sobre maquetación en la <a href="https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout" class="doc-link" target="_blank" rel="noopener noreferrer" title="Maquetación con CSS en MDN">guía de maquetación de MDN</a>.
