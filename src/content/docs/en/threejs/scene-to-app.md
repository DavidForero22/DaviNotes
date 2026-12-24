---
title: "From Scene to Application with Three.js"
---

# From scene to application

A demo with a cube loads instantly. A real application has heavy models and textures, needs to tell people while they arrive, has to look well lit and must not drain the battery when nobody is watching.

---

## 1. Loading screen

A **LoadingManager** counts what is being downloaded. You give it to each loader and it reports the progress, the end and the errors:

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        50, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // The notice is ordinary HTML, placed on top of the canvas
    const status = document.createElement('p');
    status.style.cssText =
        'position: fixed; left: 12px; bottom: 0; ' +
        'color: white; font: 14px system-ui';
    document.body.appendChild(status);

    const logos = new THREE.Group();
    logos.visible = false;
    scene.add(logos);

    const manager = new THREE.LoadingManager();
    manager.onProgress = (url, loaded, total) => {
        status.textContent = `Loading ${loaded} of ${total}`;
    };
    manager.onLoad = () => {
        status.textContent = 'All loaded';
        logos.visible = true;
    };
    manager.onError = (url) => {
        status.textContent = `Could not load ${url}`;
    };

    const loader = new THREE.TextureLoader(manager);
    const names = ['html', 'css', 'javascript', 'git', 'docker'];
    names.forEach((name, i) => {
        const map = loader.load(`/images/logos/language/${name}-logo.svg`);
        map.colorSpace = THREE.SRGBColorSpace;
        const logo = new THREE.Sprite(new THREE.SpriteMaterial({ map }));
        logo.position.x = (i - 2) * 1.3;
        logos.add(logo);
    });

    renderer.setAnimationLoop((time) => {
        logos.children.forEach((logo, i) => {
            logo.position.y = Math.sin(time / 500 + i) * 0.5;
        });
        renderer.render(scene, camera);
    });


```

Progress counts **files**, not bytes: with a single huge model it will jump from 0 to 1. On your computer you will hardly see it; try it with the network throttled from the browser tools.

---

## 2. Lighter models

Before publishing a model, inspect it and compress it with <a href="https://gltf-transform.dev/cli" class="doc-link" target="_blank" rel="noopener noreferrer" title="glTF Transform">glTF Transform</a>:

```bash

    npm install --global @gltf-transform/cli
    gltf-transform inspect robot.glb    # what takes up the space
    gltf-transform optimize robot.glb robot-web.glb \
        --compress meshopt --texture-compress webp


```

A compressed model needs its **decoder**, or it will not load:

```js

    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
    import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
    import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

    const loader = new GLTFLoader(manager);
    loader.setMeshoptDecoder(MeshoptDecoder);   // --compress meshopt
    loader.setDRACOLoader(new DRACOLoader());   // --compress draco

    const gltf = await loader.loadAsync('/models/robot-web.glb');
    scene.add(gltf.scene);


```

Textures in **KTX2** format also take less graphics memory, and are read with `KTX2Loader` and `loader.setKTX2Loader()`.

---

## 3. Lighting with the environment

A metallic material reflects what surrounds it; if there is nothing, it looks black. An **environment map** lights the whole scene as if it were in a place. `RoomEnvironment` generates a room without downloading anything:

```js three

    import * as THREE from 'three';
    import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        45, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    document.body.appendChild(renderer.domElement);

    // PMREM prepares the image so it can be used as light
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const geometry = new THREE.SphereGeometry(0.55, 48, 32);
    const balls = new THREE.Group();
    for (let i = 0; i < 5; i++) {
        for (const metalness of [1, 0]) {
            const material = new THREE.MeshStandardMaterial({
                color: metalness ? 0xffd27a : 0x8b5cf6,
                metalness,
                roughness: i / 4,   // from mirror to matte
            });
            const ball = new THREE.Mesh(geometry, material);
            ball.position.set((i - 2) * 1.3, metalness ? 0.7 : -0.7, 0);
            balls.add(ball);
        }
    }
    scene.add(balls);

    renderer.setAnimationLoop((time) => {
        balls.rotation.y = Math.sin(time / 2000) * 0.3;
        renderer.render(scene, camera);
    });


```

Metal on top, plastic below. There is not a single light in the scene. To use a panoramic photograph in HDR format:

```js

    import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

    const texture = await new HDRLoader().loadAsync('/textures/studio.hdr');
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture;   // lights the scene
    scene.background = texture;    // and also shows as background


```

**Note:** in older examples you will see `RGBELoader`. Since version r180 it is deprecated and is called `HDRLoader`.

---

## 4. Physics

A physics engine works out speed and collisions on every frame, and you copy the result to the meshes. Here is the idea by hand, with gravity and bouncing on the floor. Click to launch the balls again:

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        50, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.set(0, 3, 10);
    camera.lookAt(0, 2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    scene.add(new THREE.GridHelper(10, 10));

    const radius = 0.3;
    const geometry = new THREE.SphereGeometry(radius, 24, 16);
    const balls = Array.from({ length: 12 }, () => {
        const ball = new THREE.Mesh(geometry, new THREE.MeshNormalMaterial());
        ball.velocity = new THREE.Vector3();
        scene.add(ball);
        return ball;
    });

    function launch() {
        for (const ball of balls) {
            ball.position.set(Math.random() * 6 - 3, 2 + Math.random() * 4, 0);
            ball.velocity.set(Math.random() * 4 - 2, 0, 0);
        }
    }
    launch();
    renderer.domElement.addEventListener('click', launch);

    const timer = new THREE.Timer();
    renderer.setAnimationLoop((time) => {
        timer.update(time);
        const delta = Math.min(timer.getDelta(), 0.05);

        for (const ball of balls) {
            ball.velocity.y -= 9.81 * delta;             // gravity
            ball.position.addScaledVector(ball.velocity, delta);
            if (ball.position.y < radius) {              // floor
                ball.position.y = radius;
                ball.velocity.y *= -0.75;                // loses energy
            }
            if (Math.abs(ball.position.x) > 5) {         // walls
                const inward = -Math.sign(ball.position.x);
                ball.velocity.x = inward * Math.abs(ball.velocity.x);
            }
        }
        renderer.render(scene, camera);
    });


```

Here the balls pass through each other. For real collisions you use an engine such as <a href="https://rapier.rs/docs/user_guides/javascript/getting_started_js" class="doc-link" target="_blank" rel="noopener noreferrer" title="Rapier for JavaScript">Rapier</a> (`npm install @dimforge/rapier3d-compat`):

```js

    import RAPIER from '@dimforge/rapier3d-compat';

    await RAPIER.init();
    const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });

    // The floor: sizes are given from the center
    world.createCollider(RAPIER.ColliderDesc.cuboid(5, 0.1, 5));

    const body = world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic().setTranslation(0, 4, 0)
    );
    world.createCollider(RAPIER.ColliderDesc.ball(0.5), body);

    const timer = new THREE.Timer();
    let pending = 0;

    renderer.setAnimationLoop((time) => {
        timer.update(time);
        pending += Math.min(timer.getDelta(), 0.1);
        while (pending >= world.timestep) {    // steps of 1/60 of a second
            world.step();
            pending -= world.timestep;
        }
        ball.position.copy(body.translation());
        ball.quaternion.copy(body.rotation());
        renderer.render(scene, camera);
    });


```

`world.step()` always moves the same amount, so it is called as many times as the real time asks for. Calling it once per frame would make everything fall twice as fast on a 120 Hz screen.

---

## 5. Spending nothing when unseen

The browser already slows down hidden tabs, but a scene that has scrolled off the screen keeps being drawn. Stop it:

```js

    const frame = () => renderer.render(scene, camera);

    new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
    }).observe(renderer.domElement);


```

If nothing moves on its own, draw only when something changes:

```js

    // With OrbitControls without enableDamping
    controls.addEventListener('change', () => renderer.render(scene, camera));


```

---

## 6. Before publishing

1. Build with `npm run build` and try the result with `npm run preview`.
2. Check how much is downloaded in the browser's **Network** tab.
3. Have a notice for those without WebGL or when a download fails.
4. Try it on a real phone, not only on the computer.

To go further, the Three.js documentation explains <a href="https://threejs.org/docs/pages/LoadingManager.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="LoadingManager">LoadingManager</a> and <a href="https://threejs.org/docs/pages/GLTFLoader.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="GLTFLoader">GLTFLoader</a>.
