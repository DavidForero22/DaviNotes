# Cómo escribir una guía

⬅️ [Volver al README](../README.es.md)

🌐 [English](writing-guides.md) · Español

Reglas y consejos para redactar las guías de DaviNotes. Para saber dónde va cada archivo y cómo registrarlo, consulta [adding-a-guide.md](adding-a-guide.es.md).

## Para quién escribes

Para alguien que está empezando y llega a la guía sin saber las palabras del oficio.

- Habla de **tú**, con frases cortas y una idea por párrafo.
- Explica primero **para qué sirve** algo y después cómo se escribe.
- No des nada por sabido: si usas un concepto de otra guía, dilo.
- Cuando ayude, usa una comparación con algo cotidiano: «una variable es una caja con nombre».
- Escribe con tus propias palabras. No copies la documentación oficial; enlázala.

## Estructura

```markdown
---
title: "Fundamentos de PHP"
---

# Fundamentos de PHP

Qué vas a aprender y qué es la tecnología, en uno o dos párrafos.

---

## 1. Sintaxis básica

Explicación, ejemplo y, si lo hay, el error habitual.

### 1.1. Insertar PHP en HTML

---

## 2. Variables y constantes
```

- Un solo título `#` por guía.
- El **primer párrafo** se usa como descripción de la página en los buscadores: que se entienda por sí solo.
- Apartados numerados: `## 1.`, `### 1.1.` y, si hace falta un tercer nivel, `#### A)`.
- Separa los apartados `##` con una línea `---`.
- No escribas un índice: se genera solo. En él aparecen todos los `##` y, de los niveles inferiores, solo los numerados (`1.1.`) o con letra (`A)`).
- La numeración empieza en 1 en cada guía. Para remitir a otro apartado: «la sección 3» (misma guía) o «la sección 3 de la lección 2» (otra guía; las lecciones llevan el número del menú lateral).
- Titula con lo que se va a encontrar dentro («Variables y constantes», no «Más cosas»): el buscador enlaza a esos apartados.

Las guías de instalación van igual, y terminan comprobando que todo funciona (una orden que muestra la versión, un primer programa).

## Texto

- La primera vez que aparece un término, ponlo en **negrita** (se ve subrayado) y explícalo en la misma frase. Si es una aclaración corta, entre paréntesis: «*compilar* (traducir a un programa que el ordenador pueda ejecutar)».
- Los nombres de órdenes, archivos, funciones y valores van como `código`.
- Para enumerar cosas con nombre, una lista con el nombre en negrita. Para comparar varias características, una tabla.
- En las guías en español, marca los textos de interfaz que están en inglés: `<span lang="en">Add to PATH</span>`. Así los lectores de pantalla los pronuncian bien.
- **No uses emojis.** Cambian según el sistema operativo. Las dos excepciones son las marcas `❌` y `✅` dentro de los bloques de código, que la web sustituye al compilar.

## El subrayador: las negritas

En las guías, todo lo que escribes en **negrita** aparece marcado como con un rotulador morado. Es parte de la personalidad del sitio, y solo funciona si se usa con medida:

- Marca el **término que se está explicando**, o la idea que el lector no puede pasar por alto.
- Pocas palabras: un término o una expresión, no una frase entera.
- Como orientación, una o dos marcas por párrafo. Si todo está subrayado, nada destaca.
- Para nombres de archivos, órdenes o código usa `código`, no negrita.
- Dentro de un «Error habitual» las negritas no se subrayan: ese aviso ya tiene su propio color.

## Avisos con rótulo

Un párrafo que empieza por una de estas palabras en negrita, seguida de dos puntos, se convierte en un aviso con su propio rótulo y su icono:

| Escribe (español) | Escribe (inglés) | Para qué | Aspecto |
| :--- | :--- | :--- | :--- |
| `**Error habitual:**` | `**Common mistake:**` | Un fallo que se comete de verdad al empezar | Rojizo, con `!` |
| `**Nota:**` | `**Note:**` | Un dato que completa la explicación | Morado, con `i` |
| `**Consejo:**` / `**Recuerda:**` | `**Tip:**` / `**Remember:**` | Una buena práctica | Morado, con `+` |
| `**Importante:**` | `**Important:**` | Algo que, si se salta, hace que no funcione | Morado, con `!` |

```markdown
**Consejo:** escribe siempre `type="button"` en los botones que no envían el formulario.
```

- El aviso es **ese párrafo**: escribe todo en él. Lo que venga después ya es texto normal.
- No hace falta empezar en mayúscula: la web la pone, porque el texto pasa a su propia línea.
- Úsalos poco. Dos avisos seguidos suelen ser uno.
- Otras negritas con dos puntos («**Sintaxis:**», «**Regla práctica:**») no son avisos: se ven subrayadas.

Dentro de una lista escrita en HTML (los pasos de las guías de instalación) el Markdown no se interpreta, así que el aviso se escribe a mano:

```html
<li>
  <div class="note note-important">
    <span class="note-label">Importante</span>
    Antes de pulsar «<span lang="en">Install Now</span>», marca la casilla de abajo.
  </div>
</li>
```

Las clases son `note-error`, `note-note`, `note-tip` y `note-important`.

## Bloques de código

Indica siempre el lenguaje (`php`, `js`, `jsx`, `java`, `python`, `html`, `sql`, `bash`, `astro`, `json`, `plaintext`...) y deja este formato: una línea en blanco al abrir, el código sangrado con cuatro espacios y dos líneas en blanco antes de cerrar. Ese espacio es el margen que se ve en la página.

````markdown
```php

    <?php
    echo "¡Hola, mundo!"; // Muestra: ¡Hola, mundo!
    ?>


```
````

- Ejemplos pequeños que enseñen una sola cosa. Si pasa de unas 30 líneas, divídelo.
- Que se puedan copiar y funcionen. Si omites una parte, escribe `...` donde falta.
- Intenta que las líneas no pasen de unos 70 caracteres: en móvil, los bloques sin ejemplos correctos o incorrectos se desplazan de lado.
- Para pedir datos, usa <a href="https://jsonplaceholder.typicode.com/">JSONPlaceholder</a> y enseña la respuesta esperada. No apuntes a él un ejemplo incorrecto que repita peticiones sin fin.
- Muestra el resultado en un comentario: `// Muestra: 15.5`, `# Resultado: 15.5` (`Output:` en inglés).
- Usa nombres en inglés para variables y funciones (`$age`, `addTax`) y traduce los comentarios y los textos que ve el usuario.

## Ejemplos en vivo

Una palabra después del lenguaje del bloque hace que el ejemplo se pueda ver funcionando debajo del código:

| Bloque | Qué se ve | Cuándo se carga |
| :--- | :--- | :--- |
| `html live` | El resultado del HTML, con su CSS (`<style>`) y su JavaScript (`<script>`) | Solo, al acercarse a él |
| `js live` | Lo que escribe `console.log` | Solo, al acercarse a él |
| `html tailwind` | Como `html live`, con el CSS de Tailwind generado al compilar la web. Admite un `<style type="text/tailwindcss">`, y solo genera las clases escritas en atributos `class` | Solo, al acercarse a él |
| `html bootstrap` | Como `html live`, con el Bootstrap que sirve la web, en modo oscuro. Da altura de sobra al recuadro si hay un menú desplegable o un modal | Solo, al acercarse a él |
| `js three` | Una escena 3D de Three.js | Al pulsar «Ejecutar» |

````markdown
```js live

    console.log(2 + 2); // Muestra: 4


```
````

- El código tiene que funcionar **completo**: es exactamente lo que se ejecuta.
- Los bloques `js live` se ejecutan como módulo: en modo estricto y con `await` disponible.
- En los ejemplos 3D, importa `three` como en un proyecto y añade el lienzo a `document.body` usando `window.innerWidth` y `window.innerHeight`.
- Si un ejemplo 3D importa un complemento nuevo (`three/addons/...`), añádelo antes a la lista de [`vendor.ts`](../src/data/vendor.ts).
- No marques como vivo un bloque con casos `❌` y `✅`, ni uno que cargue archivos de otro dominio.
- Los enlaces y los formularios no salen del recuadro: se muestra adónde irían y qué enviarían.

## Ejemplos correctos e incorrectos

Sirven para enseñar un fallo que se comete de verdad al empezar, junto a su arreglo. Van en dos partes:

1. Un [aviso](#avisos-con-rótulo) **Error habitual:** que dice qué se hace mal, qué ocurre y cómo se arregla.
2. Un bloque de código con el caso incorrecto y, después, el correcto.

````markdown
**Error habitual:** comparar textos con `==`. Compara si son el mismo objeto, no si contienen el mismo texto. Usa `.equals()`.

```java

    String password = new String("secreto");

    // ❌ INCORRECTO: compara posiciones de memoria
    if (password == "secreto") { ... }

    // ✅ CORRECTO: compara los caracteres
    if (password.equals("secreto")) { ... }


```
````

En la web, el caso incorrecto aparece sobre fondo rojizo con un aspa en el margen y el correcto sobre fondo verdoso con una marca. Las líneas largas se parten, así que en móvil no se corta nada. El código anterior a la primera marca queda sin teñir.

### Cómo se escribe la marca

- Al **principio de un comentario**, en su propia línea, con el comentario propio del lenguaje: `//`, `#`, `--`, `<!-- -->` o `{/* */}`. En `plaintext`, al principio de la línea.
- Después de la marca, una palabra en mayúsculas, dos puntos y la explicación. La web muestra la palabra con solo la inicial en mayúscula.
- El comentario, con **la misma sangría** que el código al que se refiere.
- Primero `❌`, después `✅`. Puede haber más de dos casos.

| Cuándo | Español | Inglés |
| :--- | :--- | :--- |
| Lo normal | `INCORRECTO` / `CORRECTO` | `WRONG` / `CORRECT` |
| Hay un riesgo de seguridad o de perder datos | `PELIGROSO` / `SEGURO` | `DANGEROUS` / `SAFE` |
| Se compara el efecto de usar algo | `SIN` / `CON` | `WITHOUT` / `WITH` |

Si hace falta precisar, ponlo entre paréntesis: `❌ INCORRECTO (si quieres el valor): ...`. Si el error produce un mensaje, cítalo: `(Parse error: ...)`. Así quien lo vea en su pantalla lo reconoce.

### Dónde termina un caso

Un caso ocupa desde su marca hasta lo primero que ocurra:

- la siguiente marca;
- una línea con menos sangría que el comentario de la marca (el cierre de una clase o de una etiqueta);
- el `?>` de PHP, o el `---` que cierra el bloque de Astro en el que está la marca;
- **dos líneas en blanco seguidas**.

Las dos líneas en blanco sirven cuando después viene código que no es de ningún caso y tiene la misma sangría:

```jsx
    // ✅ CON useCallback: React conserva la misma función
    const handleClick = useCallback(() => {}, []);


    return <ChildButton onClick={handleClick} />;
```

### Lo que no hay que hacer

- No uses `❌` ni `✅` para otra cosa dentro de un bloque de código (por ejemplo, en un texto que imprime el programa): se tomarían como una marca y desaparecerían.
- No pongas la marca al final de una línea de código.
- No las uses fuera de un bloque de código: en el texto normal o en una tabla se verían como emojis.
- No marques como incorrecto algo que solo es otra forma válida de hacerlo.

## Enlaces e imágenes

Los enlaces externos se escriben en HTML, para que se abran en otra pestaña y lleven la flecha ↗:

```html
<a href="https://laravel.com/docs" class="doc-link" target="_blank" rel="noopener noreferrer" title="Documentación oficial de Laravel">documentación oficial de Laravel</a>
```

- Enlaza a la fuente oficial, con un texto que diga adónde lleva (no «aquí»).
- Las imágenes van en `public/images/`, dentro de `<figure class="doc-img">`, con un texto alternativo que las describa y un `<figcaption>`. Deja una línea en blanco alrededor de la imagen para que se interprete el Markdown.
- Si un diagrama contiene información, repítela en texto debajo.
- Usa imágenes propias o con una licencia que lo permita.

## Los dos idiomas

- Cada guía existe en `en` y en `es`, con el mismo nombre de archivo, los mismos apartados y los mismos ejemplos.
- Si cambias una, cambia la otra.
- Los avisos usan en cada idioma sus propias palabras (la tabla de [avisos](#avisos-con-rótulo)).

## Antes de publicar

- [ ] El primer párrafo explica de qué va la guía.
- [ ] El índice del menú lateral muestra los apartados que esperas.
- [ ] El subrayado señala pocas cosas y las importantes.
- [ ] Los avisos se ven con su rótulo.
- [ ] Cada bloque de código tiene su lenguaje.
- [ ] En los ejemplos correctos e incorrectos, lo teñido es justo lo que corresponde a cada caso.
- [ ] La has mirado en una pantalla estrecha (móvil).
- [ ] Los enlaces funcionan.
- [ ] Las versiones en inglés y en español dicen lo mismo.
- [ ] `npm run build` termina sin errores.
