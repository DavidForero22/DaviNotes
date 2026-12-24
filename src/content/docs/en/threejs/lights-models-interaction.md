---
title: "Lights, models and interaction in Three.js"
---

# Lights, models and interaction

With shapes on screen, it is time to make them look real and respond to whoever is looking: lights, shadows, textures, models made in other programs, camera controls and clicks.

---

## 1. Lights

Materials such as `MeshStandardMaterial` need light: without it they look black.

| Light | How it lights | Real example |
| :--- | :--- | :--- |
| `AmbientLight` | Everything equally, without shadows | The overall brightness of a cloudy day |
| `HemisphereLight` | One color from above, another from below | The sky and the light off the ground |
| `DirectionalLight` | Parallel rays in one direction | The sun |
| `PointLight` | From one point in every direction | A light bulb |
| `SpotLight` | In a cone | A stage spotlight |

**Common mistake:** using `MeshStandardMaterial` without any light. There is no error message: just a black shape.

```js

    // ❌ WRONG: there is no light to bounce off the material
    scene.add(cube);

    // ✅ CORRECT: a soft general light and another with a direction
    const sunLight = new THREE.DirectionalLight(0xffffff, 2);
    sunLight.position.set(3, 4, 2);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5), sunLight, cube);


```

---

## 2. Shadows

Shadows are expensive to compute, so they are off by default. You have to turn them on in four places: the renderer, the light, the object that casts them and the one that receives them.

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        50, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.set(0, 3, 6);
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;              // 1. the renderer
    document.body.appendChild(renderer.domElement);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunLight.position.set(3, 5, 2);
    sunLight.castShadow = true;                     // 2. the light
    scene.add(sunLight, new THREE.AmbientLight(0xffffff, 0.4));

    const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.6, 0.2, 128, 16),
        new THREE.MeshStandardMaterial({ color: 0x7c3aed })
    );
    knot.position.y = 1.2;
    knot.castShadow = true;                         // 3. who casts it

    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshStandardMaterial({ color: 0x9ca3af })
    );
    floor.rotation.x = -Math.PI / 2;                // laid flat
    floor.receiveShadow = true;                     // 4. who receives it
    scene.add(knot, floor);

    renderer.setAnimationLoop((time) => {
        knot.rotation.y = time / 1500;
        renderer.render(scene, camera);
    });


```

---

## 3. Textures

A **texture** is an image that wraps the geometry, like wrapping paper. It is loaded with `TextureLoader`:

```js

    const texture = new THREE.TextureLoader().load('/textures/wood.jpg');
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.MeshStandardMaterial({ map: texture });


```

In a Vite project, the files in the `public` folder are requested from the root: `public/textures/wood.jpg` is `/textures/wood.jpg`.

**Important:** mark color textures as `SRGBColorSpace`. Otherwise they look washed out. Data maps (bumps, roughness) are left as they are.

---

## 4. 3D models with glTF

Complex shapes are modeled in a program such as Blender and exported to **glTF** (`.glb`), the format designed for the web. It stores meshes, materials, textures and animations.

```js

    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync('/models/robot.glb');
    scene.add(gltf.scene);


```

**Addons** (loaders, controls, effects) are not part of the Three.js core: they are imported one by one from `three/addons/`.

**Note:** if a model loads and you do not see it, it is usually a matter of size or light. A model can measure 0.01 or 500 units.

---

## 5. Animations of a model

A model may include **clips** (named animations, such as "walk"). An `AnimationMixer` plays them, and needs to know how much time has passed since the previous frame. `Timer` measures it.

```js

    const mixer = new THREE.AnimationMixer(gltf.scene);
    mixer.clipAction(gltf.animations[0]).play();

    const timer = new THREE.Timer();

    renderer.setAnimationLoop((time) => {
        timer.update(time);
        mixer.update(timer.getDelta()); // seconds since the last one
        renderer.render(scene, camera);
    });


```

---

## 6. Camera controls and clicks

`OrbitControls` lets you rotate and zoom the camera with the mouse or a finger. To know which object was clicked you use a `Raycaster`: it shoots a ray from the camera through the pointer and returns what it crosses.

Drag to rotate the camera and click a cube to change its color:

```js three

    import * as THREE from 'three';
    import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.set(3, 3, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // movement with inertia

    const geometry = new THREE.BoxGeometry(0.9, 0.9, 0.9);
    for (let x = -1; x <= 1; x++) {
        for (let z = -1; z <= 1; z++) {
            const material = new THREE.MeshNormalMaterial();
            const cube = new THREE.Mesh(geometry, material);
            cube.position.set(x * 1.3, 0, z * 1.3);
            scene.add(cube);
        }
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    renderer.domElement.addEventListener('click', (event) => {
        // The ray uses coordinates from -1 to 1, with y pointing up
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);

        const [hit] = raycaster.intersectObjects(scene.children);
        const color = Math.random() * 0xffffff;
        if (hit) hit.object.material = new THREE.MeshBasicMaterial({ color });
    });

    renderer.setAnimationLoop(() => {
        controls.update();
        renderer.render(scene, camera);
    });


```

**Remember:** with `enableDamping`, call `controls.update()` on every frame.
