---
title: "Fundamentos de Three.js"
---

# Fundamentos

Three.js es una librería de JavaScript para dibujar gráficos 3D en el navegador. Por debajo usa **WebGL** (la tecnología del navegador que habla con la tarjeta gráfica), pero te ahorra escribir a mano cientos de líneas: tú describes qué hay en la escena y Three.js se encarga de pintarlo.

En los ejemplos 3D de estas guías, pulsa «Ejecutar» para verlos. El código está completo: puedes copiarlo en el `main.js` de tu proyecto.

---

## 1. Las tres piezas: escena, cámara y renderer

Piensa en un rodaje. Necesitas un decorado, una cámara que lo mire y alguien que convierta lo que ve la cámara en una imagen.

- **Escena** (`Scene`): el decorado. Todo lo que quieras ver se añade a ella.
- **Cámara** (`PerspectiveCamera`): desde dónde se mira. Las cosas lejanas se ven más pequeñas, como en la vida real.
- **Renderer** (`WebGLRenderer`): pinta en un `<canvas>` lo que ve la cámara.

```js

    const scene = new THREE.Scene();

    // Ángulo de visión, proporción, distancia mínima y máxima
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);


```

La cámara solo dibuja lo que está entre la distancia mínima (`0.1`) y la máxima (`100`). Lo que quede fuera no aparece.

---

## 2. Mallas: geometría y material

Un objeto visible se llama **malla** (`Mesh`) y se compone de dos partes:

- La **geometría** es la forma: los puntos y triángulos.
- El **material** es el aspecto: color, brillo, transparencia.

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

    // Tres formas, cada una con su material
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

| Material | Reacciona a la luz | Para qué |
| :--- | :--- | :--- |
| `MeshBasicMaterial` | No | Color plano, pruebas |
| `MeshNormalMaterial` | No | Colorea según la orientación de cada cara |
| `MeshStandardMaterial` | Sí | El habitual para un aspecto realista |

**Error habitual:** crear una malla y no verla porque está donde la cámara. Todo nace en el centro (`0, 0, 0`), la cámara incluida. Aleja la cámara.

```js

    // ❌ INCORRECTO: la cámara está dentro del cubo
    scene.add(cube);
    renderer.render(scene, camera);

    // ✅ CORRECTO: se aleja la cámara antes de pintar
    camera.position.z = 3;
    scene.add(cube);
    renderer.render(scene, camera);


```

---

## 3. El bucle de animación

`renderer.render()` pinta **una sola imagen**. Para que algo se mueva hay que pintar muchas seguidas, normalmente 60 por segundo. `setAnimationLoop` llama a tu función antes de cada fotograma y le pasa el tiempo en milisegundos.

```js

    renderer.setAnimationLoop((time) => {
        // Depende del tiempo: va igual de rápido en cualquier pantalla
        cube.rotation.y = time / 1000;
        renderer.render(scene, camera);
    });


```

**Consejo:** calcula los movimientos con el tiempo. Si sumas una cantidad fija en cada fotograma, en una pantalla de 120 Hz todo irá el doble de rápido.

---

## 4. Posición, rotación y escala

Todos los objetos tienen `position`, `rotation` y `scale`, con tres ejes: **x** (derecha), **y** (arriba) y **z** (hacia ti).

```js

    cube.position.set(1, 2, 0);
    cube.scale.set(2, 1, 1); // el doble de ancho
    cube.rotation.y = THREE.MathUtils.degToRad(45);


```

Las rotaciones se miden en **radianes**, no en grados. Media vuelta son 180 grados, o `Math.PI` radianes:

```js live

    const toRadians = (degrees) => degrees * Math.PI / 180;

    for (const degrees of [45, 90, 180, 360]) {
        console.log(degrees + "° = " + toRadians(degrees).toFixed(3));
    }


```

**Error habitual:** escribir grados donde se esperan radianes. `rotation.y = 90` no gira un cuarto de vuelta: gira más de 14 vueltas.

```js

    // ❌ INCORRECTO: son 90 radianes
    cube.rotation.y = 90;

    // ✅ CORRECTO: un cuarto de vuelta
    cube.rotation.y = Math.PI / 2;


```

---

## 5. Grupos y jerarquía

Los objetos pueden tener **hijos**. La posición de un hijo se mide desde su padre, así que al mover o girar el padre se mueve todo el conjunto. Un `Group` es un objeto vacío que sirve de eje.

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
    earth.add(moonOrbit);       // la luna sigue a la Tierra
    earthOrbit.add(earth);      // la Tierra gira alrededor del sol
    scene.add(sun, earthOrbit);

    renderer.setAnimationLoop((time) => {
        const seconds = time / 1000;
        earthOrbit.rotation.y = seconds * 0.5;
        moonOrbit.rotation.y = seconds * 2;
        renderer.render(scene, camera);
    });


```

---

## 6. Adaptarse al tamaño de la ventana

Si la ventana cambia de tamaño, la imagen se deforma. Hay que avisar a la cámara y al renderer:

```js

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix(); // aplica los cambios de la cámara
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Nitidez en pantallas de alta densidad, con un límite para el móvil
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));


```

En la siguiente lección añadirás luces, sombras, modelos y controles. Para consultar cada clase, usa la <a href="https://threejs.org/docs/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Referencia oficial de Three.js">documentación oficial de Three.js</a>.
