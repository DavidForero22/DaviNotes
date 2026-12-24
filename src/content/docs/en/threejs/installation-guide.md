---
title: "Three.js installation guide"
---

# Three.js installation guide

This guide explains how to set up a Three.js project on your computer. Three.js is the JavaScript library that draws 3D graphics in the browser, and you will finish with your first spinning cube.

Several steps use the **terminal** (also called *command line*, *Command Prompt* or *PowerShell* on Windows): a window where you type commands instead of clicking buttons.

---

## 1. Requirements

- **Node.js**, a program that runs JavaScript outside the browser. Installing it also installs **npm**, the tool that downloads the libraries of a project. Get the **LTS** version from the <a href="https://nodejs.org/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Official Node.js website">official Node.js website</a>.
- A code editor, such as Visual Studio Code.
- An up-to-date browser (Chrome, Edge, Firefox or Safari).

Open a **new** terminal and check that Node.js works:

```bash

    node -v


```

It should print a version number, such as `v22.12.0`.

---

## 2. Create the project

We will use **Vite**, a tool that starts a server on your computer and reloads the page every time you save. It is the option recommended by the <a href="https://threejs.org/manual/pages/installation.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="Installation in the official Three.js manual">Three.js manual</a>.

```bash

    # Create a JavaScript project without a framework
    npm create vite@latest my-3d-project -- --template vanilla

    # Go into the folder and install Three.js
    cd my-3d-project
    npm install
    npm install three


```

If the assistant asks you questions, the default answers are a good choice.

---

## 3. Your first scene

Open the file `src/main.js`, delete everything in it and paste this code. You do not need to understand it yet: the next lesson explains it line by line.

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

## 4. Start the project

```bash

    npm run dev


```

Open the address shown in the terminal (usually `http://localhost:5173`) in your browser. You should see a colored cube spinning. Press `Ctrl+C` in the terminal to stop the server.

**Common mistake:** opening `index.html` with a double click. The browser cannot resolve `import ... from 'three'` from a loose file and the page stays blank. Always use the development server.

---

## 5. Without installing anything: import map

For a quick test without Vite you can load Three.js from a **CDN** (a public server that delivers libraries). An *import map* (a list that says where each library is) lets you write the same `import` as before:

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

You still need a local server, for example with `npx serve .`.

**Important:** use the same version on both lines. If you mix versions, the addons stop working.
