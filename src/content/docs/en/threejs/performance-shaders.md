---
title: "Performance and shaders in Three.js"
---

# Performance and shaders

A scene that runs well on your computer may stutter on a phone. Here you will learn to measure and reduce the work of the graphics card, and to program it directly to create your own effects.

---

## 1. Measure before optimizing

Every time Three.js asks the graphics card to paint something it makes a **draw call**. As a rule, each mesh is one call, and thousands of calls are the most common bottleneck.

```js

    renderer.render(scene, camera);

    console.log(renderer.info.render.calls);     // draw calls
    console.log(renderer.info.render.triangles); // triangles painted


```

---

## 2. Instancing: a thousand objects in one call

If you repeat the same geometry and material, use `InstancedMesh`. The graphics card paints all the copies at once, each with its own position and color.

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
    const dummy = new THREE.Object3D(); // used to compute each copy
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
        label.textContent = `1000 cubes, ${calls} call`;
    });


```

---

## 3. Freeing memory

Removing an object from the scene does not erase what it uses on the graphics card. Geometries, materials and textures are freed with `dispose()`.

```js

    // ❌ WRONG: the GPU memory is still in use
    scene.remove(mesh);

    // ✅ CORRECT: it is removed and also freed
    scene.remove(mesh);
    mesh.geometry.dispose();
    mesh.material.dispose();
    mesh.material.map?.dispose(); // the texture, if it has one


```

**Tip:** other common improvements are sharing geometries and materials, limiting `setPixelRatio` to 2, using fewer lights with shadows and compressing models.

---

## 4. Post-processing

**Post-processing** applies effects to the picture once it is painted: glow, blur, color. With `WebGLRenderer` you use `EffectComposer`, which chains **passes** (steps, one after another).

```js

    import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
    import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
    import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
    import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

    const size = new THREE.Vector2(window.innerWidth, window.innerHeight);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));    // the scene
    composer.addPass(new UnrealBloomPass(size, 1, 0.4, 0.8)); // glow
    composer.addPass(new OutputPass());                 // final color

    renderer.setAnimationLoop(() => composer.render());


```

---

## 5. Shaders

A **shader** is a small program that runs on the graphics card, written in **GLSL**. Two of them work as a team:

- The **vertex shader** decides where each point of the geometry goes.
- The **fragment shader** decides the color of each pixel.

With `ShaderMaterial` you write your own. **Uniforms** are the data you send them from JavaScript, such as the time.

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

## 6. WebGPU and TSL

**WebGPU** is the successor of WebGL. Three.js uses it through `WebGPURenderer`, which falls back to WebGL 2 if the browser does not support it. Shaders are written in **TSL** (Three.js Shading Language), which is JavaScript.

```js

    import * as THREE from 'three/webgpu';
    import { color, mix, uv } from 'three/tsl';

    const renderer = new THREE.WebGPURenderer({ antialias: true });

    const material = new THREE.MeshBasicNodeMaterial();
    material.colorNode = mix(color(0x7c3aed), color(0x049ef4), uv().x);


```

**Important:** `WebGPURenderer` is still experimental. It does not support `ShaderMaterial` or `EffectComposer`, so the code of sections 4 and 5 does not work as it is. Check its <a href="https://threejs.org/manual/pages/webgpurenderer.html" class="doc-link" target="_blank" rel="noopener noreferrer" title="WebGPURenderer in the official Three.js manual">current status in the manual</a>.

---

## 7. Where to go next

- The <a href="https://threejs.org/examples/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Official Three.js examples">official examples</a>, each with its code.
- <a href="https://r3f.docs.pmnd.rs/" class="doc-link" target="_blank" rel="noopener noreferrer" title="React Three Fiber documentation">React Three Fiber</a>, to write scenes as React components.
