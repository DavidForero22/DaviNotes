---
title: "Three.js fundamentals"
---

# Fundamentals

Three.js is a JavaScript library for drawing 3D graphics in the browser. Under the hood it uses **WebGL** (the browser technology that talks to the graphics card), but it saves you hundreds of lines: you describe what is in the scene and Three.js paints it.

In the 3D examples of these guides, press "Run" to see them. The code is complete: you can copy it into the `main.js` of your project.

---

## 1. The three pieces: scene, camera and renderer

Think of a film shoot. You need a set, a camera looking at it and someone who turns what the camera sees into a picture.

- **Scene** (`Scene`): the set. Everything you want to see is added to it.
- **Camera** (`PerspectiveCamera`): where you look from. Far things look smaller, as in real life.
- **Renderer** (`WebGLRenderer`): paints what the camera sees on a `<canvas>`.

```js

    const scene = new THREE.Scene();

    // Field of view, aspect ratio, near and far distance
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);


```

The camera only draws what is between the near distance (`0.1`) and the far one (`100`). Anything outside does not appear.

---

## 2. Meshes: geometry and material

A visible object is called a **mesh** (`Mesh`) and has two parts:

- The **geometry** is the shape: its points and triangles.
- The **material** is the look: color, shine, transparency.

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // Three shapes, each with its own material
    const box = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshBasicMaterial({ color: 0x7c3aed })
    );
    const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.7, 32, 16),
        new THREE.MeshBasicMaterial({ color: 0x049ef4, wireframe: true })
    );
    const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.45, 0.16, 96, 16),
        new THREE.MeshNormalMaterial()
    );
    box.position.x = -2;
    knot.position.x = 2;
    scene.add(box, sphere, knot);

    renderer.setAnimationLoop(() => {
        for (const mesh of [box, sphere, knot]) {
            mesh.rotation.x += 0.005;
            mesh.rotation.y += 0.01;
        }
        renderer.render(scene, camera);
    });


```

| Material | Reacts to light | Use it for |
| :--- | :--- | :--- |
| `MeshBasicMaterial` | No | Flat color, tests |
| `MeshNormalMaterial` | No | Colors each face by its direction |
| `MeshStandardMaterial` | Yes | The usual one for a realistic look |

**Common mistake:** creating a mesh and not seeing it because it is where the camera is. Everything starts at the center (`0, 0, 0`), the camera included. Move the camera back.

```js

    // ❌ WRONG: the camera is inside the cube
    scene.add(cube);
    renderer.render(scene, camera);

    // ✅ CORRECT: the camera moves back before painting
    camera.position.z = 3;
    scene.add(cube);
    renderer.render(scene, camera);


```

---

## 3. The animation loop

`renderer.render()` paints **a single picture**. To make something move you have to paint many in a row, usually 60 per second. `setAnimationLoop` calls your function before each frame and passes it the time in milliseconds.

```js

    renderer.setAnimationLoop((time) => {
        // Depends on time: the same speed on every screen
        cube.rotation.y = time / 1000;
        renderer.render(scene, camera);
    });


```

**Tip:** base movements on time. If you add a fixed amount on every frame, everything runs twice as fast on a 120 Hz screen.

---

## 4. Position, rotation and scale

Every object has `position`, `rotation` and `scale`, with three axes: **x** (right), **y** (up) and **z** (towards you).

```js

    cube.position.set(1, 2, 0);
    cube.scale.set(2, 1, 1); // twice as wide
    cube.rotation.y = THREE.MathUtils.degToRad(45);


```

Rotations are measured in **radians**, not degrees. Half a turn is 180 degrees, or `Math.PI` radians:

```js live

    const toRadians = (degrees) => degrees * Math.PI / 180;

    for (const degrees of [45, 90, 180, 360]) {
        console.log(degrees + "° = " + toRadians(degrees).toFixed(3));
    }


```

**Common mistake:** writing degrees where radians are expected. `rotation.y = 90` does not turn a quarter: it turns more than 14 times.

```js

    // ❌ WRONG: these are 90 radians
    cube.rotation.y = 90;

    // ✅ CORRECT: a quarter turn
    cube.rotation.y = Math.PI / 2;


```

---

## 5. Groups and hierarchy

Objects can have **children**. The position of a child is measured from its parent, so moving or rotating the parent moves the whole set. A `Group` is an empty object used as a pivot.

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.set(0, 4, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const ball = (radius, color) => new THREE.Mesh(
        new THREE.SphereGeometry(radius, 32, 16),
        new THREE.MeshBasicMaterial({ color, wireframe: true })
    );

    const sun = ball(1, 0xfbbf24);
    const earthOrbit = new THREE.Group();
    const earth = ball(0.4, 0x049ef4);
    earth.position.x = 3;
    const moonOrbit = new THREE.Group();
    const moon = ball(0.15, 0xe4e4e7);
    moon.position.x = 0.8;

    moonOrbit.add(moon);
    earth.add(moonOrbit);       // the moon follows the Earth
    earthOrbit.add(earth);      // the Earth goes around the sun
    scene.add(sun, earthOrbit);

    renderer.setAnimationLoop((time) => {
        const seconds = time / 1000;
        earthOrbit.rotation.y = seconds * 0.5;
        moonOrbit.rotation.y = seconds * 2;
        renderer.render(scene, camera);
    });


```

---

## 6. Adapting to the window size

If the window changes size, the picture gets distorted. You have to tell the camera and the renderer:

```js

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix(); // applies the camera changes
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Sharpness on high density screens, with a limit for phones
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));


```

In the next lesson you will add lights, shadows, models and controls. To look up any class, use the <a href="https://threejs.org/docs/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Official Three.js reference">official Three.js documentation</a>.
