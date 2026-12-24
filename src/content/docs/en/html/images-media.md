---
title: "Images and Media in HTML"
---

# Images and media

Images and videos are usually the heaviest part of a page. Here you will see how to show them so they adapt to each screen, load quickly and can also be understood by people who cannot see or hear them.

---

## 1. Choosing the format

| Format | Use it for |
|---|---|
| **AVIF** and **WebP** | Photos and illustrations with little weight |
| **JPEG** | Photos, when you need the widest compatibility |
| **PNG** | Screenshots and images with transparency |
| **SVG** | Logos, icons and graphics that must stay sharp |

---

## 2. An image done right

```html live

    <style>
        img { max-width: 100%; height: auto; }
    </style>

    <img src="/images/logos/language/html-logo.svg" alt="HTML5 logo"
         width="120" height="120">


```

- `alt` describes what the image adds. If it is only decoration, leave it empty (`alt=""`) and screen readers will skip it.
- `width` and `height` give the proportion, so the browser saves the space and the page does not jump while loading.
- The CSS rule stops a large image from overflowing a narrow screen.

For images further down, `loading="lazy"` delays the download until they are close to being seen. Do not put it on the main one: you can give that one priority with `fetchpriority="high"`.

```html

    <img src="cover.jpg" alt="A classroom with computers" width="1200"
         height="600" fetchpriority="high">
    <img src="team.jpg" alt="The team gathered together" width="800"
         height="500" loading="lazy">


```

With a caption, use `<figure>` and `<figcaption>`:

```html live

    <figure>
        <img src="/images/logos/language/javascript-logo.svg"
             alt="Yellow shield with the letters JS" width="100" height="100">
        <figcaption>Figure 1. The JavaScript logo.</figcaption>
    </figure>


```

---

## 3. A size for each screen

A phone does not need to download the same photo as a large monitor. With `srcset` you offer several copies and the browser chooses:

```html

    <img src="beach-800.jpg"
         srcset="beach-400.jpg 400w, beach-800.jpg 800w,
                 beach-1600.jpg 1600w"
         sizes="(width <= 600px) 100vw, 600px"
         alt="A beach at sunset" width="800" height="533">


```

`400w` is the real width of each file in pixels. `sizes` says how much room the image will take: the full width on screens up to 600 pixels and 600 pixels on the rest.

---

## 4. Changing the image or the format

`<picture>` decides **which** image to show. The `<img>` at the end is required: it is the one you see and the one that carries the `alt`.

On a narrow screen, this example changes the logo. Try it by narrowing the window:

```html live

    <picture>
        <source media="(width < 500px)"
                srcset="/images/logos/language/css-logo.svg">
        <img src="/images/logos/language/html-logo.svg" width="120" height="120"
             alt="Logo of a web technology">
    </picture>


```

It also lets you offer a modern format with a fallback. The browser uses the first one it understands:

```html

    <picture>
        <source srcset="photo.avif" type="image/avif">
        <source srcset="photo.webp" type="image/webp">
        <img src="photo.jpg" alt="A lighthouse on the coast" width="800"
             height="600">
    </picture>


```

---

## 5. SVG inside the HTML

An **SVG** describes shapes instead of pixels: it looks sharp at any size. Written in the page itself, CSS can change its colors.

```html live

    <style>
        svg { width: 100%; max-width: 260px; }
        circle { fill: #a78bfa; }
        circle:hover { fill: #f472b6; }
        text { fill: currentColor; font: 14px sans-serif; }
    </style>

    <svg viewBox="0 0 200 100" role="img" aria-label="A sun over the sea">
        <circle cx="150" cy="45" r="30" />
        <path d="M0 75 Q50 60 100 75 T200 75 V100 H0 Z" fill="#38bdf8" />
        <text x="8" y="16">Hover the sun</text>
    </svg>


```

`viewBox` sets the coordinates of the drawing; CSS decides the size on screen. If the SVG is decorative, give it `aria-hidden="true"`.

---

## 6. Video and audio

```html

    <video controls width="640" height="360" poster="cover.jpg"
           preload="metadata">
        <source src="lesson.webm" type="video/webm">
        <source src="lesson.mp4" type="video/mp4">
        <track kind="captions" src="lesson.en.vtt" srclang="en"
               label="English" default>
        <a href="lesson.mp4">Download the video</a>
    </video>

    <audio controls src="episode.mp3"></audio>


```

| Attribute | What it does |
|---|---|
| `controls` | Shows the playback buttons |
| `poster` | Image seen before it starts |
| `preload` | How much is downloaded in advance |
| `autoplay` | Starts on its own; browsers block it if there is sound |
| `muted`, `loop`, `playsinline` | No sound, repeating and without going full screen |

Captions go in a **WebVTT** file:

```text

    WEBVTT

    00:00:01.000 --> 00:00:04.000
    Hello, today we will look at images in HTML.


```

For audio, also offer the transcript on the page itself.

**Common mistake:** a video with sound that starts on its own. It is annoying, uses up data and the browser usually stops it. For an animated background, use `autoplay muted loop playsinline` and leave a way to stop it.

---

## 7. Videos from other sites

To embed a video from YouTube or another service you use an `<iframe>`:

```html

    <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
            title="Introduction to HTML" width="560" height="315"
            loading="lazy" allowfullscreen></iframe>


```

The `title` attribute says what is inside. Remember that third-party content can collect data about your visitors.

To go further, MDN explains <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images" class="doc-link" target="_blank" rel="noopener noreferrer" title="Responsive images on MDN">responsive images</a> and the <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video" class="doc-link" target="_blank" rel="noopener noreferrer" title="The video element on MDN">video element</a>.
