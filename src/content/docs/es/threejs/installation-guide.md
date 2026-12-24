---
title: "Guía de instalación de Three.js"
---

# Guía de instalación de Three.js

Esta guía explica cómo crear en tu ordenador un proyecto de Three.js, la librería de JavaScript que dibuja gráficos 3D en el navegador, y termina con tu primer cubo girando.

Varios pasos usan la **terminal** (también llamada *línea de comandos*, *Símbolo del sistema* o *PowerShell* en Windows): una ventana en la que escribes órdenes en lugar de hacer clic en botones.

---

## 1. Requisitos previos

- **Node.js**, un programa que ejecuta JavaScript fuera del navegador. Al instalarlo también se instala **npm**, la herramienta que descarga las librerías de un proyecto. Descarga la versión **LTS** desde la <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Web oficial de Node.js">web oficial de Node.js</a>.
- Un editor de código, como Visual Studio Code.
- Un navegador actualizado (Chrome, Edge, Firefox o Safari).

Abre una terminal **nueva** y comprueba que Node.js funciona:

```bash

    node -v


```

Debería mostrar un número de versión, como `v22.12.0`.

---

## 2. Crear el proyecto

Usaremos **Vite**, una herramienta que arranca un servidor en tu ordenador y recarga la página cada vez que guardas. Es la opción que recomienda el <a href="https://threejs.org/manual/pages/installation.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="Instalación en el manual oficial de Three.js">manual de Three.js</a>.

```bash

    # Crear un proyecto de JavaScript sin framework
    npm create vite@latest my-3d-project -- --template vanilla

    # Entrar en la carpeta e instalar Three.js
    cd my-3d-project
    npm install
    npm install three


```

Si el asistente te hace preguntas, las respuestas por defecto son una buena opción.

---

## 3. Tu primera escena

Abre el archivo `src/main.js`, borra todo lo que tenga y pega este código. No hace falta que lo entiendas todavía: la siguiente lección lo explica línea a línea.

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const cube = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshNormalMaterial()
    );
    scene.add(cube);

    renderer.setAnimationLoop(() => {
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
        renderer.render(scene, camera);
    });


```

---

## 4. Arrancar el proyecto

```bash

    npm run dev


```

Abre en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173`). Deberías ver un cubo de colores girando. Pulsa `Ctrl+C` en la terminal para detener el servidor.

**Error habitual:** abrir `index.html` con doble clic. El navegador no resuelve `import ... from 'three'` desde un archivo suelto y la página queda en blanco. Usa siempre el servidor de desarrollo.

---

## 5. Sin instalar nada: import map

Para hacer una prueba rápida sin Vite puedes cargar Three.js desde un **CDN** (un servidor público que reparte librerías). Un *import map* (una lista que dice dónde está cada librería) permite escribir el mismo `import` de antes:

```html

    <script type="importmap">
    {
        "imports": {
            "three": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js",
            "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/"
        }
    }
    </script>
    <script type="module" src="main.js"></script>


```

Aun así necesitas un servidor local, por ejemplo con `npx serve .`.

**Importante:** usa la misma versión en las dos líneas. Si mezclas versiones, los complementos dejan de funcionar.
