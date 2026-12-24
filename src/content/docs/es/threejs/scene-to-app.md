---
title: "De la escena a la aplicación con Three.js"
---

# De la escena a la aplicación

Una demo con un cubo carga al instante. Una aplicación real tiene modelos y texturas que pesan, necesita avisar mientras llegan, verse bien iluminada y no gastar batería cuando nadie la mira.

---

## 1. Pantalla de carga

Un **LoadingManager** cuenta lo que se está descargando. Se lo das a cada cargador y él te avisa del progreso, del final y de los errores:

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

    // El aviso es HTML normal, colocado encima del lienzo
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
        status.textContent = `Cargando ${loaded} de ${total}`;
    };
    manager.onLoad = () => {
        status.textContent = 'Todo cargado';
        logos.visible = true;
    };
    manager.onError = (url) => {
        status.textContent = `No se pudo cargar ${url}`;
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

El progreso cuenta **archivos**, no bytes: con un solo modelo enorme pasará de 0 a 1 de golpe. En tu ordenador casi no lo verás; pruébalo con la red limitada desde las herramientas del navegador.

---

## 2. Modelos que pesan menos

Antes de publicar un modelo, revísalo y comprímelo con <a href="https://gltf-transform.dev/cli" class="doc-link" target="_blank" rel="noopener noreferrer" title="glTF Transform (en inglés)">glTF Transform</a>:

```bash

    npm install --global @gltf-transform/cli
    gltf-transform inspect robot.glb    # qué es lo que pesa
    gltf-transform optimize robot.glb robot-web.glb \
        --compress meshopt --texture-compress webp


```

Un modelo comprimido necesita su **decodificador**, o no cargará:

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

Las texturas en formato **KTX2** ocupan además menos memoria gráfica, y se leen con `KTX2Loader` y `loader.setKTX2Loader()`.

---

## 3. Iluminar con el entorno

Un material metálico refleja lo que le rodea; si no hay nada, se ve negro. Un **mapa de entorno** ilumina toda la escena como si estuviera en un lugar. `RoomEnvironment` genera una habitación sin descargar nada:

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

    // PMREM prepara la imagen para que sirva como luz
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
                roughness: i / 4,   // de espejo a mate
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

Arriba, metal; abajo, plástico. No hay ninguna luz en la escena. Para usar una fotografía panorámica en formato HDR:

```js

    import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

    const texture = await new HDRLoader().loadAsync('/textures/estudio.hdr');
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture;   // ilumina
    scene.background = texture;    // y además se ve de fondo


```

**Nota:** en ejemplos antiguos verás `RGBELoader`. Desde la versión r180 está obsoleto y se llama `HDRLoader`.

---

## 4. Física

Un motor de física calcula en cada fotograma la velocidad y los choques, y tú copias el resultado a las mallas. La idea, a mano, con gravedad y rebote en el suelo. Haz clic para volver a lanzar las bolas:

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
            ball.velocity.y -= 9.81 * delta;             // gravedad
            ball.position.addScaledVector(ball.velocity, delta);
            if (ball.position.y < radius) {              // suelo
                ball.position.y = radius;
                ball.velocity.y *= -0.75;                // pierde energía
            }
            if (Math.abs(ball.position.x) > 5) {         // paredes
                const inward = -Math.sign(ball.position.x);
                ball.velocity.x = inward * Math.abs(ball.velocity.x);
            }
        }
        renderer.render(scene, camera);
    });


```

Aquí las bolas se atraviesan entre sí. Para choques de verdad se usa un motor como <a href="https://rapier.rs/docs/user_guides/javascript/getting_started_js" class="doc-link" target="_blank" rel="noopener noreferrer" title="Rapier para JavaScript (en inglés)">Rapier</a> (`npm install @dimforge/rapier3d-compat`):

```js

    import RAPIER from '@dimforge/rapier3d-compat';

    await RAPIER.init();
    const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });

    // El suelo: se indican las medidas desde el centro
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
        while (pending >= world.timestep) {    // pasos de 1/60 de segundo
            world.step();
            pending -= world.timestep;
        }
        ball.position.copy(body.translation());
        ball.quaternion.copy(body.rotation());
        renderer.render(scene, camera);
    });


```

`world.step()` avanza siempre lo mismo, así que se llama las veces que pida el tiempo real. Una sola vez por fotograma haría que en una pantalla de 120 Hz todo cayera el doble de rápido.

---

## 5. No gastar cuando no se ve

El navegador ya frena las pestañas ocultas, pero una escena que ha quedado fuera de la pantalla al hacer scroll sigue dibujándose. Detenla:

```js

    const frame = () => renderer.render(scene, camera);

    new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
    }).observe(renderer.domElement);


```

Si nada se mueve solo, dibuja únicamente cuando cambie algo:

```js

    // Con OrbitControls sin enableDamping
    controls.addEventListener('change', () => renderer.render(scene, camera));


```

---

## 6. Antes de publicar

1. Compila con `npm run build` y prueba el resultado con `npm run preview`.
2. Comprueba cuánto se descarga en la pestaña **Red** del navegador.
3. Ten un aviso para quien no tenga WebGL o falle una descarga.
4. Pruébalo en un móvil de verdad, no solo en el ordenador.

Para profundizar, la documentación de Three.js explica <a href="https://threejs.org/docs/pages/LoadingManager.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="LoadingManager (en inglés)">LoadingManager</a> y <a href="https://threejs.org/docs/pages/GLTFLoader.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="GLTFLoader (en inglés)">GLTFLoader</a>.
