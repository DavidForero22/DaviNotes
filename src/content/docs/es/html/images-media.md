---
title: "Imágenes y multimedia en HTML"
---

# Imágenes y multimedia

Las imágenes y los vídeos suelen ser lo que más pesa de una página. Aquí verás cómo mostrarlos para que se adapten a cada pantalla, carguen deprisa y los entienda también quien no puede verlos u oírlos.

---

## 1. Elegir el formato

| Formato | Úsalo para |
|---|---|
| **AVIF** y **WebP** | Fotos e ilustraciones con poco peso |
| **JPEG** | Fotos, cuando necesitas la máxima compatibilidad |
| **PNG** | Capturas e imágenes con transparencia |
| **SVG** | Logotipos, iconos y gráficos que no deben pixelarse |

---

## 2. Una imagen bien puesta

```html live

    <style>
        img { max-width: 100%; height: auto; }
    </style>

    <img src="/images/logos/language/html-logo.svg" alt="Logotipo de HTML5"
         width="120" height="120">


```

- `alt` describe lo que la imagen aporta. Si solo es un adorno, déjalo vacío (`alt=""`) y el lector de pantalla la saltará.
- `width` y `height` indican la proporción, así el navegador reserva el hueco y la página no salta al cargar.
- La regla CSS impide que una imagen grande se salga de una pantalla estrecha.

Para las imágenes que quedan más abajo, `loading="lazy"` retrasa la descarga hasta que están cerca de verse. No lo pongas en la principal: a esa puedes darle prioridad con `fetchpriority="high"`.

```html

    <img src="portada.jpg" alt="Aula con ordenadores" width="1200"
         height="600" fetchpriority="high">
    <img src="equipo.jpg" alt="El equipo reunido" width="800"
         height="500" loading="lazy">


```

Con un pie de foto, usa `<figure>` y `<figcaption>`:

```html live

    <figure>
        <img src="/images/logos/language/javascript-logo.svg"
             alt="Escudo amarillo con las letras JS" width="100" height="100">
        <figcaption>Figura 1. El logotipo de JavaScript.</figcaption>
    </figure>


```

---

## 3. Un tamaño para cada pantalla

Un móvil no necesita descargar la misma foto que un monitor grande. Con `srcset` ofreces varias copias y el navegador elige:

```html

    <img src="playa-800.jpg"
         srcset="playa-400.jpg 400w, playa-800.jpg 800w,
                 playa-1600.jpg 1600w"
         sizes="(width <= 600px) 100vw, 600px"
         alt="Playa al atardecer" width="800" height="533">


```

`400w` es el ancho real de cada archivo en píxeles. `sizes` dice cuánto ocupará la imagen: todo el ancho en pantallas de hasta 600 píxeles y 600 píxeles en las demás.

---

## 4. Cambiar de imagen o de formato

`<picture>` decide **qué** imagen mostrar. El `<img>` del final es obligatorio: es el que se ve y el que lleva el `alt`.

En una pantalla estrecha, este ejemplo cambia de logotipo. Pruébalo estrechando la ventana:

```html live

    <picture>
        <source media="(width < 500px)"
                srcset="/images/logos/language/css-logo.svg">
        <img src="/images/logos/language/html-logo.svg" width="120" height="120"
             alt="Logotipo de una tecnología web">
    </picture>


```

También sirve para ofrecer un formato moderno con una alternativa. El navegador usa el primero que entiende:

```html

    <picture>
        <source srcset="foto.avif" type="image/avif">
        <source srcset="foto.webp" type="image/webp">
        <img src="foto.jpg" alt="Un faro en la costa" width="800" height="600">
    </picture>


```

---

## 5. SVG dentro del HTML

Un **SVG** describe formas en lugar de píxeles: se ve nítido a cualquier tamaño. Escrito en la propia página, CSS puede cambiar sus colores.

```html live

    <style>
        svg { width: 100%; max-width: 260px; }
        circle { fill: #a78bfa; }
        circle:hover { fill: #f472b6; }
        text { fill: currentColor; font: 14px sans-serif; }
    </style>

    <svg viewBox="0 0 200 100" role="img" aria-label="Un sol sobre el mar">
        <circle cx="150" cy="45" r="30" />
        <path d="M0 75 Q50 60 100 75 T200 75 V100 H0 Z" fill="#38bdf8" />
        <text x="8" y="16">Pasa por el sol</text>
    </svg>


```

`viewBox` define las coordenadas del dibujo; el tamaño en pantalla lo decide CSS. Si el SVG es decorativo, ponle `aria-hidden="true"`.

---

## 6. Vídeo y audio

```html

    <video controls width="640" height="360" poster="portada.jpg"
           preload="metadata">
        <source src="clase.webm" type="video/webm">
        <source src="clase.mp4" type="video/mp4">
        <track kind="captions" src="clase.es.vtt" srclang="es"
               label="Español" default>
        <a href="clase.mp4">Descargar el vídeo</a>
    </video>

    <audio controls src="episodio.mp3"></audio>


```

| Atributo | Qué hace |
|---|---|
| `controls` | Muestra los botones de reproducción |
| `poster` | Imagen que se ve antes de empezar |
| `preload` | Cuánto se descarga por adelantado |
| `autoplay` | Empieza solo; los navegadores lo bloquean si hay sonido |
| `muted`, `loop`, `playsinline` | Sin sonido, en bucle y sin pasar a pantalla completa |

Los subtítulos van en un archivo **WebVTT**:

```text

    WEBVTT

    00:00:01.000 --> 00:00:04.000
    Hola, hoy vamos a ver las imágenes en HTML.


```

Para un audio, ofrece además la transcripción en la propia página.

**Error habitual:** un vídeo con sonido que arranca solo. Molesta, gasta datos y el navegador suele impedirlo. Para un fondo animado, usa `autoplay muted loop playsinline` y deja forma de pararlo.

---

## 7. Vídeos de otras webs

Para insertar un vídeo de YouTube u otro servicio se usa un `<iframe>`:

```html

    <iframe src="https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO"
            title="Introducción a HTML" width="560" height="315"
            loading="lazy" allowfullscreen></iframe>


```

El atributo `title` dice qué hay dentro. Recuerda que un contenido de terceros puede recoger datos de quien te visita.

Para profundizar, MDN explica las <a href="https://developer.mozilla.org/es/docs/Web/HTML/Guides/Responsive_images" class="doc-link" target="_blank" rel="noopener noreferrer" title="Imágenes adaptables en MDN">imágenes adaptables</a> y el <a href="https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/video" class="doc-link" target="_blank" rel="noopener noreferrer" title="El elemento video en MDN">elemento video</a>.
