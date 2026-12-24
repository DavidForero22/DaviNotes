---
title: "Luces, modelos e interacción en Three.js"
---

# Luces, modelos e interacción

Con las formas ya en pantalla, toca hacer que parezcan reales y que respondan a quien las mira: luces, sombras, texturas, modelos hechos en otros programas, controles de cámara y clics.

---

## 1. Luces

Materiales como `MeshStandardMaterial` necesitan luz: sin ella se ven negros.

| Luz | Cómo ilumina | Ejemplo real |
| :--- | :--- | :--- |
| `AmbientLight` | Todo por igual, sin sombras | La claridad general de un día nublado |
| `HemisphereLight` | Un color desde arriba y otro desde abajo | El cielo y el reflejo del suelo |
| `DirectionalLight` | Rayos paralelos en una dirección | El sol |
| `PointLight` | Desde un punto hacia todos lados | Una bombilla |
| `SpotLight` | En forma de cono | Un foco de teatro |

**Error habitual:** usar `MeshStandardMaterial` sin ninguna luz. No hay ningún mensaje de error: solo una silueta negra.

```js

    // ❌ INCORRECTO: no hay luz que rebote en el material
    scene.add(cube);

    // ✅ CORRECTO: una luz suave general y otra con dirección
    const sunLight = new THREE.DirectionalLight(0xffffff, 2);
    sunLight.position.set(3, 4, 2);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5), sunLight, cube);


```

---

## 2. Sombras

Calcular sombras cuesta, así que vienen apagadas. Hay que activarlas en cuatro sitios: el renderer, la luz, el objeto que la proyecta y el que la recibe.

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
    renderer.shadowMap.enabled = true;              // 1. el renderer
    document.body.appendChild(renderer.domElement);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunLight.position.set(3, 5, 2);
    sunLight.castShadow = true;                     // 2. la luz
    scene.add(sunLight, new THREE.AmbientLight(0xffffff, 0.4));

    const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.6, 0.2, 128, 16),
        new THREE.MeshStandardMaterial({ color: 0x7c3aed })
    );
    knot.position.y = 1.2;
    knot.castShadow = true;                         // 3. quien la proyecta

    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshStandardMaterial({ color: 0x9ca3af })
    );
    floor.rotation.x = -Math.PI / 2;                // tumbado
    floor.receiveShadow = true;                     // 4. quien la recibe
    scene.add(knot, floor);

    renderer.setAnimationLoop((time) => {
        knot.rotation.y = time / 1500;
        renderer.render(scene, camera);
    });


```

---

## 3. Texturas

Una **textura** es una imagen que envuelve la geometría, como el papel de un regalo. Se carga con `TextureLoader`:

```js

    const texture = new THREE.TextureLoader().load('/textures/wood.jpg');
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.MeshStandardMaterial({ map: texture });


```

En un proyecto de Vite, los archivos de la carpeta `public` se piden desde la raíz: `public/textures/wood.jpg` es `/textures/wood.jpg`.

**Importante:** marca como `SRGBColorSpace` las texturas de color. Si no, se ven lavadas. Los mapas de datos (relieve, rugosidad) se dejan como están.

---

## 4. Modelos 3D con glTF

Para figuras complejas se modela en un programa como Blender y se exporta a **glTF** (`.glb`), el formato pensado para la web. Guarda mallas, materiales, texturas y animaciones.

```js

    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync('/models/robot.glb');
    scene.add(gltf.scene);


```

Los **complementos** (cargadores, controles, efectos) no vienen en el núcleo de Three.js: se importan uno a uno desde `three/addons/`.

**Nota:** si un modelo carga y no lo ves, suele ser cuestión de tamaño o de luz. Un modelo puede medir 0,01 o 500 unidades.

---

## 5. Animaciones de un modelo

Un modelo puede traer **clips** (animaciones con nombre, como «caminar»). Un `AnimationMixer` los reproduce, y necesita saber cuánto tiempo ha pasado desde el fotograma anterior. Eso lo mide `Timer`.

```js

    const mixer = new THREE.AnimationMixer(gltf.scene);
    mixer.clipAction(gltf.animations[0]).play();

    const timer = new THREE.Timer();

    renderer.setAnimationLoop((time) => {
        timer.update(time);
        mixer.update(timer.getDelta()); // segundos desde el último
        renderer.render(scene, camera);
    });


```

---

## 6. Controles de cámara y clics

`OrbitControls` permite girar y acercar la cámara con el ratón o el dedo. Para saber en qué objeto se ha hecho clic se usa un `Raycaster`: lanza un rayo desde la cámara a través del puntero y devuelve lo que atraviesa.

Arrastra para girar la cámara y haz clic en un cubo para cambiar su color:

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
    controls.enableDamping = true; // movimiento con inercia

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
        // El rayo usa coordenadas de -1 a 1, con la y hacia arriba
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

**Recuerda:** con `enableDamping`, llama a `controls.update()` en cada fotograma.
