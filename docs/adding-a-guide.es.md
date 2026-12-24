# Añadir o actualizar una guía

⬅️ [Volver al README](../README.es.md)

🌐 [English](adding-a-guide.md) · Español

Este documento explica cómo añadir una guía (tema o concepto) a una tecnología existente, o actualizar una que ya existe, en DaviNotes.

> ¿Quieres añadir una tecnología nueva (por ejemplo, un lenguaje nuevo en la página de tecnologías) en lugar de un tema dentro de una existente? Se usan los mismos archivos, pero además tendrás que añadir un `LanguageItem` a `src/data/languages.ts` (ver el paso 1) en lugar de solo un `Concept`. ¿Y un framework construido sobre un lenguaje existente (por ejemplo, Laravel para PHP)? Consulta [«Añadir un framework nuevo»](#añadir-un-framework-nuevo-opcional): los frameworks viven en otro archivo, `src/data/frameworks.ts`.

## Visión general

Cada página de documentación («guía») se compone de dos cosas:

1. **Metadatos** en [`src/data/languages.ts`](../src/data/languages.ts): el título, la descripción y el `slug` de la guía, dentro de su tecnología.
2. **Contenido** en un archivo Markdown en `src/content/docs/<idioma>/<tecnología>/<slug>.md`, repetido una vez por idioma (`en`, `es`).

El `slug` definido en `languages.ts` debe coincidir exactamente con el nombre del archivo Markdown, porque es lo que usa el enrutador (`src/pages/[...path].astro`) para asociar `/technologies/<tecnología>/<slug>` con su contenido.

---

## Añadir una guía nueva

### 1. Registrar el concepto en `languages.ts`

Abre [`src/data/languages.ts`](../src/data/languages.ts) y busca el `LanguageItem` de la tecnología que vas a documentar (`java`, `python`, `react`...). Añade una entrada a su lista `concepts`:

```typescript
{
    title: { en: "Collections", es: "Colecciones" },
    desc: {
        en: "Arrays, stacks, queues, ArrayList, HashMap and the Stream API.",
        es: "Arrays, pilas, colas, ArrayList, HashMap y la API Stream.",
    },
    slug: "collections",
},
```

- `title` y `desc` deben rellenarse en **los dos idiomas** (`en`, `es`): estos textos alimentan directamente el menú lateral y la ficha del lenguaje; no se traducen solos.
- `slug` debe ser un identificador corto en kebab-case. Forma parte de la URL (`/technologies/<tecnología>/<slug>`) y debe coincidir con el nombre del archivo del paso siguiente.
- `advanced: true` (opcional) marca una lección que va más allá de la base. Con una o más, el índice lateral y la ficha separan el recorrido en **Base** y **Avanzado**. Las avanzadas van siempre al final de la lista.

### 2. Crear el archivo Markdown de cada idioma

Crea un archivo por idioma, todos con el mismo nombre:

```
src/content/docs/en/<tecnología>/<slug>.md
src/content/docs/es/<tecnología>/<slug>.md
```

Por ejemplo, para añadir la guía `collections` a `java`:

```
src/content/docs/en/java/collections.md
src/content/docs/es/java/collections.md
```

Cada archivo solo necesita un `title` en el frontmatter, seguido del contenido en Markdown:

```markdown
---
title: "Colecciones en Java"
---

# Colecciones

El contenido va aquí...
```

El esquema de la colección `docs`, en [`src/content.config.ts`](../src/content.config.ts), valida `title`, que solo se usa como metadato (por ejemplo, el `<title>` de la página); no tiene que coincidir con el `title` de `languages.ts`.

**Índice de la página:** no escribas un índice dentro de la guía. El menú lateral lo construye a partir de los títulos: aparecen todos los `##`, y los de niveles inferiores solo si están numerados (`### 1.1. Constantes`) o con letra (`### A) Arrays`).

**Redactar el contenido:** la estructura, el tono, las negritas, los avisos, los bloques de código, los ejemplos correctos e incorrectos, los enlaces y las imágenes se explican en [writing-guides.es.md](writing-guides.es.md).

> **Si una traducción aún no está lista:** puedes dejar el archivo `es` para más adelante. El sitio muestra la versión en inglés con un aviso. Evita que falte el archivo `en`, ya que el inglés es el respaldo de todos los idiomas.

### 3. Verificar en local

Arranca el servidor de desarrollo y abre la guía nueva en el navegador:

```bash
npm run dev
```

Comprueba que:

- El tema aparece en la ficha de la tecnología y en el menú lateral, con el título y la descripción correctos en cada idioma.
- La guía se ve bien en `/technologies/<tecnología>/<slug>` (y en `/es/technologies/<tecnología>/<slug>` si está traducida).
- Los enlaces internos, los títulos y el índice del menú lateral funcionan como esperas.
- La guía aparece en el buscador de la cabecera, ya que el índice de búsqueda se genera al compilar a partir del contenido.

---

## Actualizar una guía existente

1. Localiza los archivos Markdown de la guía en `src/content/docs/<idioma>/<tecnología>/<slug>.md`.
2. Edita el contenido. Si el cambio afecta al título de la página, actualiza el campo `title` del frontmatter.
3. Si solo cambias un idioma, recuerda que los demás quedarán desactualizados: actualízalos también, salvo que el cambio solo afecte a uno y el resto siga siendo una traducción válida.
4. Si renombras el tema (no solo su contenido), actualiza también `title`/`desc` en `src/data/languages.ts`. Cambia el `slug` (y los nombres de archivo) solo si vas a renombrar el archivo en todos los idiomas y aceptas que cambie la URL de la guía.
5. Vuelve a ejecutar `npm run dev` y revisa la guía, su entrada en el menú lateral y su resultado en el buscador.

---

## Añadir una tecnología nueva (opcional)

Para incorporar una tecnología que aún no existe, además tienes que:

1. Añadir un `LanguageItem` a la `Category` correspondiente (o crear una `Category`) en `src/data/languages.ts`, con `title`, `desc`, `intro`, `theme`, `slug`, `icon`, `difficulty` y `prerequisites`. Para `difficulty`, puntúa los seis criterios de las dos dimensiones como explica [el sistema de dificultad](difficulty-system.es.md) y añade la tecnología a la tabla esperada de `tests/data-difficulty.test.ts`. La etiqueta `category` de una `Category` también es `Localized` (`{ en, es }`), porque se muestra traducida.
2. Crear la carpeta de la tecnología en `src/content/docs/<idioma>/<tecnología-nueva>/` para cada idioma.
3. Toda tecnología incluye por convención una guía `installation-guide.md`, cuyo slug se exporta como `INSTALLATION_GUIDE_SLUG` en `languages.ts`: añádela como primer concepto para mantener la coherencia.
4. Seguir los pasos de «Añadir una guía nueva» para cada tema.

---

## Añadir un framework nuevo (opcional)

Un **framework** (por ejemplo, Laravel para PHP) es una librería construida sobre un lenguaje existente, documentada en su propia ruta de aprendizaje dentro de ese lenguaje. Se modelan aparte, en [`src/data/frameworks.ts`](../src/data/frameworks.ts), así que añadir uno no toca `languages.ts`. Cada lenguaje con al menos un framework obtiene automáticamente una sección **«Frameworks»** plegable en su ficha, justo debajo de «Conceptos clave», y al final de su última guía una invitación a descubrirlos en lugar del enlace a la lección siguiente. No hay que conectar nada más a mano.

### 1. Registrar el framework en `frameworks.ts`

Abre [`src/data/frameworks.ts`](../src/data/frameworks.ts) y añade una entrada a la lista `frameworks`:

```typescript
{
    language: "php", // Slug del LanguageItem al que pertenece
    name: "Laravel", // Nombre propio, sin traducir
    desc: {
        en: "The most popular PHP framework, for building elegant, full-featured web applications fast.",
        es: "El framework de PHP más popular, para crear aplicaciones web elegantes y completas con rapidez.",
    },
    difficulty: { // El mismo DifficultyRating que los lenguajes: ver difficulty-system.es.md
        initiation: { prerequisites: 4, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 4, ecosystem: 5 },
        mastery: { prerequisites: 4, conceptualComplexity: 5, syntaxApi: 4, debuggingTools: 4, architecturePractice: 5, ecosystem: 5 },
    },
    icon: "/images/logos/framework/laravel-logo.svg",
    slug: "laravel", // Segmento de la URL: /technologies/php/laravel
    concepts: [ /* la misma forma que los conceptos de un LanguageItem */ ],
},
```

- `difficulty` se puntúa con los seis criterios del [sistema de dificultad](difficulty-system.es.md); recuerda añadir el framework a la tabla esperada de `tests/data-difficulty.test.ts`.
- `language` debe coincidir con un `LanguageItem.slug` de `languages.ts`: es el único vínculo entre los dos archivos.
- `concepts` reutiliza exactamente la forma `Concept` (`title`, `desc`, `slug`) de los lenguajes, y cada uno es una guía completa con su propio recorrido de «lección siguiente», limitado al framework (el último concepto no tiene siguiente, y los frameworks no tienen guía de instalación propia).

### 2. Crear los archivos Markdown

Las guías de un framework van un nivel más abajo que las del lenguaje, dentro de su carpeta:

```
src/content/docs/en/<slug-del-lenguaje>/<slug-del-framework>/<slug-del-concepto>.md
src/content/docs/es/<slug-del-lenguaje>/<slug-del-framework>/<slug-del-concepto>.md
```

Por ejemplo, una guía `routing` de Laravel (dentro de `php`) requiere:

```
src/content/docs/en/php/laravel/routing.md
src/content/docs/es/php/laravel/routing.md
```

Cada archivo sigue la misma convención que cualquier guía (un `title` en el frontmatter y contenido en Markdown); consulta el paso 2 de «Añadir una guía nueva». Enlaza en algún punto a la documentación oficial del framework, con el estilo de enlace externo del sitio: `<a href="https://laravel.com/docs" class="doc-link" target="_blank" rel="noopener noreferrer" title="...">documentación oficial</a>`.

### 3. Verificar en local

Ejecuta `npm run dev` y comprueba que:

- La ficha de la tecnología (`/technologies/<slug-del-lenguaje>`) muestra la sección «Frameworks» con una fila para el framework, con su nombre, su descripción corta y sus dos niveles de dificultad; al abrirla (solo una a la vez) lista sus conceptos como una ruta numerada, con enlaces a `/technologies/<slug-del-lenguaje>/<slug-del-framework>/<slug-del-concepto>`.
- Cada guía del framework se genera en esa URL anidada, con las migas `Inicio / Lenguajes / <Lenguaje> / <Framework> / <Concepto>`, y enlaza a la lección siguiente de su propia ruta.
- La última guía del lenguaje (su último `concepts`) muestra ahora la invitación a descubrir los frameworks en lugar de «lección siguiente», y lleva a la sección `#frameworks` de la ficha.
- El framework y su contenido aparecen en el buscador de la cabecera.

Un framework **no** tiene ficha propia (no existe la ruta `/technologies/<slug-del-lenguaje>/<slug-del-framework>`): la fila plegable de la ficha de su lenguaje es su única puerta de entrada, además de los enlaces directos a sus guías.

---

## Añadir un idioma nuevo (opcional)

Añadir una guía se hace idioma por idioma, pero incorporar un idioma nuevo al sitio es un cambio aparte y mayor. Consulta la sección «Traducciones» del [README](../README.es.md#traducciones) para ver la lista de archivos que hay que actualizar (`src/i18n/ui.ts`, `astro.config.mjs`, `src/data/languages.ts` y la carpeta del idioma en `src/content/docs/`).
