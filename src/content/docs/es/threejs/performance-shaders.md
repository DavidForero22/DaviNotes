---
title: "Rendimiento y shaders en Three.js"
---

# Rendimiento y shaders

Una escena que va bien en tu ordenador puede ir a tirones en un móvil. Aquí aprenderás a medir y reducir el trabajo de la tarjeta gráfica, y a programarla directamente para conseguir efectos propios.

---

## 1. Medir antes de optimizar

Cada vez que Three.js le pide a la tarjeta gráfica que pinte algo hace una **llamada de dibujo** (*draw call*). Como norma, cada malla es una llamada, y miles de llamadas son el cuello de botella más común.

```js

    renderer.render(scene, camera);

    console.log(renderer.info.render.calls);     // llamadas de dibujo
    console.log(renderer.info.render.triangles); // triángulos pintados


```

---

## 2. Instancias: mil objetos en una llamada

Si repites la misma geometría y el mismo material, usa `InstancedMesh`. La tarjeta gráfica pinta todas las copias de una vez, cada una con su posición y color.

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.z = 16;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const cubes = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.3, 0.3, 0.3),
        new THREE.MeshBasicMaterial(),
        1000
    );
    const dummy = new THREE.Object3D(); // sirve para calcular cada copia
    const color = new THREE.Color();

    for (let i = 0; i < cubes.count; i++) {
        dummy.position.randomDirection().multiplyScalar(Math.random() * 8);
        dummy.rotation.set(Math.random() * 3, Math.random() * 3, 0);
        dummy.updateMatrix();
        cubes.setMatrixAt(i, dummy.matrix);
        color.setHSL(0.55 + Math.random() * 0.25, 0.8, 0.6);
        cubes.setColorAt(i, color);
    }
    scene.add(cubes);

    const label = document.createElement('p');
    label.style.cssText = 'position:fixed;top:0;left:12px;color:white';
    document.body.appendChild(label);

    renderer.setAnimationLoop((time) => {
        cubes.rotation.y = time / 5000;
        renderer.render(scene, camera);
        const { calls } = renderer.info.render;
        label.textContent = `1000 cubos, ${calls} llamada`;
    });


```

---

## 3. Liberar memoria

Quitar un objeto de la escena no borra lo que ocupa en la tarjeta gráfica. Hay que liberar geometrías, materiales y texturas con `dispose()`.

```js

    // ❌ INCORRECTO: la memoria de la GPU sigue ocupada
    scene.remove(mesh);

    // ✅ CORRECTO: además de quitarlo, se libera
    scene.remove(mesh);
    mesh.geometry.dispose();
    mesh.material.dispose();
    mesh.material.map?.dispose(); // la textura, si tiene


```

**Consejo:** otras mejoras habituales son compartir geometrías y materiales, limitar `setPixelRatio` a 2, reducir las luces con sombra y comprimir los modelos.

---

## 4. Postprocesado

El **postprocesado** aplica efectos a la imagen ya pintada: resplandor, desenfoque, color. Con `WebGLRenderer` se usa `EffectComposer`, que encadena **pasadas** (pasos, uno detrás de otro).

```js

    import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
    import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
    import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
    import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

    const size = new THREE.Vector2(window.innerWidth, window.innerHeight);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));    // la escena
    composer.addPass(new UnrealBloomPass(size, 1, 0.4, 0.8)); // brillo
    composer.addPass(new OutputPass());                 // color final

    renderer.setAnimationLoop(() => composer.render());


```

---

## 5. Shaders

Un **shader** es un programa pequeño que se ejecuta en la tarjeta gráfica, escrito en **GLSL**. Hay dos que trabajan en equipo:

- El **vertex shader** decide dónde va cada punto de la geometría.
- El **fragment shader** decide el color de cada píxel.

Con `ShaderMaterial` escribes los tuyos. Los **uniforms** son los datos que les envías desde JavaScript, como el tiempo.

```js three

    import * as THREE from 'three';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        60, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.set(0, -2, 2.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const material = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
            uniform float uTime;
            varying float vHeight;
            void main() {
                vec3 p = position;
                p.z = sin(p.x * 4.0 + uTime) * cos(p.y * 3.0 + uTime) * 0.25;
                vHeight = p.z;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
            }
        `,
        fragmentShader: `
            varying float vHeight;
            void main() {
                vec3 low = vec3(0.49, 0.23, 0.93);
                vec3 high = vec3(0.02, 0.62, 0.96);
                gl_FragColor = vec4(mix(low, high, vHeight * 2.0 + 0.5), 1.0);
            }
        `,
        wireframe: true,
    });

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(4, 3, 60, 45), material));

    renderer.setAnimationLoop((time) => {
        material.uniforms.uTime.value = time / 500;
        renderer.render(scene, camera);
    });


```

---

## 6. WebGPU y TSL

**WebGPU** es la sucesora de WebGL. Three.js la usa con `WebGPURenderer`, que recurre a WebGL 2 si el navegador no la admite. Los shaders se escriben en **TSL** (Three.js Shading Language), que es JavaScript.

```js

    import * as THREE from 'three/webgpu';
    import { color, mix, uv } from 'three/tsl';

    const renderer = new THREE.WebGPURenderer({ antialias: true });

    const material = new THREE.MeshBasicNodeMaterial();
    material.colorNode = mix(color(0x7c3aed), color(0x049ef4), uv().x);


```

**Importante:** `WebGPURenderer` todavía es experimental. No admite `ShaderMaterial` ni `EffectComposer`, así que el código de las secciones 4 y 5 no vale tal cual. Consulta su <a href="https://threejs.org/manual/pages/webgpurenderer.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="WebGPURenderer en el manual oficial de Three.js">estado actual en el manual</a>.

---

## 7. Por dónde seguir

- Los <a href="https://threejs.org/examples/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Ejemplos oficiales de Three.js">ejemplos oficiales</a>, cada uno con su código.
- <a href="https://r3f.docs.pmnd.rs/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Documentación de React Three Fiber">React Three Fiber</a>, para escribir escenas como componentes de React.
