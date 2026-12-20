<h1 align="center">DaviNotes</h1>

<p align="center">
<a href="README.md">English</a> · Español
</p>

<p align="center">
<em>Un espacio amable para explorar, aprender y entender programación a través de apuntes visuales.</em>
</p>

<div align="center">
    <img src="https://img.shields.io/badge/Astro-FF5F00?style=for-the-badge&logo=astro&logoColor=white">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white">
    <img src="https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white">
    <img src="https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white" />
</div>

---

## Índice
- [Descripción](#descripción "Qué es el proyecto y para qué sirve")
- [Instalación](#instalación "Cómo instalar y ejecutar el proyecto en local")
- [Cómo se usa](#cómo-se-usa "Guía paso a paso del sitio web")
- [Arquitectura](#arquitectura "La estructura y la lógica del proyecto")
- [Tecnologías](#tecnologías "Con qué está construido el proyecto")
- [Licencia](#licencia "Licencias del código y del contenido")
- [Documentación](#documentación "Todos los archivos de documentación del repositorio")

---


## Descripción

Concebido en un principio como un trabajo académico, **DaviNotes** se convirtió en una base de conocimiento personal. Funciona como un centro de documentación estructurado sobre las tecnologías y los lenguajes de programación con los que he trabajado.

El objetivo principal es guiar al usuario por distintas tecnologías de forma básica y visual. La información se organiza en páginas específicas para facilitar la comprensión, con aspectos como los niveles de dificultad, los requisitos previos recomendados y los conceptos clave.

---

## Instalación

Para ejecutar el proyecto en local necesitas tener **Node.js** instalado (versión 22.18 o posterior, para que `npm test` pueda ejecutar las pruebas en TypeScript). El proyecto usa la configuración habitual de Astro.

1. **Clona el repositorio:**

```bash
    git clone https://github.com/DavidForero22/DaviNotes.git
    cd DaviNotes
```

2. **Instala las dependencias:**

```bash
    npm install
```

3. **Arranca el servidor de desarrollo:**

```bash
    npm run dev
```

Abre el navegador en `http://localhost:4321`.

4. **Ejecuta las pruebas** (el sistema de dificultad y sus datos, con el ejecutor de pruebas incluido en Node.js):

```bash
    npm test
```

---

## Cómo se usa

Navegar por DaviNotes es intuitivo y está pensado para llegar rápido a la información:

- **Portada:** una sola pregunta, «¿Qué quieres aprender?», respondida por un buscador grande que comprueba si un lenguaje o herramienta tiene apuntes. Debajo, tres frases cortas explican cómo funcionan los apuntes y un enlace lleva a la página que lo lista todo.

- **Todos los lenguajes y herramientas:** la página `/es/technologies`, con cada lenguaje y herramienta agrupado por categoría, cada uno con su nivel, un filtro por categoría y la explicación de cada nivel.

- **Saber más:** la página `/es/about`, con lo que es el proyecto y su historial de versiones.

![Captura de la portada](/public/images/docs/home-showcase.png)

- **Ficha de cada tecnología:** al pulsar en una tecnología se abre su `DocIndexLayout`. Allí encontrarás:

    - **Dificultad:** dos niveles independientes, cada uno con su puntuación sobre 5: iniciación (lo que cuesta empezar a aprenderla) y dominio (lo que cuesta conocerla a fondo). Algunas tecnologías están marcadas como **Fundamentales** porque son esenciales en el itinerario. Consulta [el sistema de dificultad](docs/difficulty-system.es.md).

    - **Requisitos previos:** conceptos recomendados antes de empezar.

    - **Conceptos clave:** una ruta numerada que empieza con la guía de instalación (0) y sigue las lecciones en orden.

    - **Frameworks:** si la tecnología tiene al menos un framework construido sobre ella (por ejemplo, Laravel para PHP), una sección «Frameworks» muestra cada uno como una fila con su descripción y sus dos niveles de dificultad, justo debajo de los conceptos clave. Al abrir una fila (solo una a la vez) se ven las lecciones de ese framework como una ruta numerada, cada una con su guía completa.

![Captura de la ficha de un lenguaje](/public/images/docs/doc-index-showcase.png)

- **Páginas de documentación:** dentro de un tema (por ejemplo, «Sintaxis básica» o «Hooks») puedes leer la documentación detallada.

- **Sistema de ayuda:** una ventana de ayuda accesible, junto al selector de idioma en la cabecera de todas las páginas salvo la portada. Orienta a quien llega por primera vez: explica para qué sirve el sitio, qué significa cada nivel de las dos dimensiones de dificultad y por dónde empezar.

![Captura de una guía](/public/images/docs/doc-showcase.png)

---

## Arquitectura

### 1. Estructura del proyecto
El proyecto está construido con **Astro**. Las guías son archivos Markdown guardados en una **colección de contenido**, y una sola ruta dinámica genera todas las páginas del sitio en todos los idiomas (inglés y español).

```mermaid
flowchart LR
    data["languages.ts<br>frameworks.ts"]
    guides["Guías Markdown<br>content/docs/en, content/docs/es"]
    ui["Textos de la interfaz<br>i18n/ui.ts"]
    router["[...path].astro"]
    search["search/[lang].json.ts"]
    pages["Páginas estáticas<br>/ y /es/"]
    index["Índice de búsqueda<br>uno por idioma"]

    data --> router
    guides --> router
    ui --> router
    data --> search
    guides --> search
    ui --> search
    router --> pages
    search --> index
```

Los archivos de datos, las guías y los textos de la interfaz alimentan dos rutas de compilación: `[...path].astro` genera las páginas de los dos idiomas y `search/[lang].json.ts` genera un índice de búsqueda por idioma.

**Vista general de los archivos:**

```plaintext
    src
    ├───components          # Componentes de la interfaz
    │   ├───difficulty      # Insignias de nivel, resumen y leyenda
    │   ├───head            # Etiquetas SEO y precarga de fuentes
    │   ├───languages       # InfoBox, LanguagePicker, LanguageRow
    │   ├───layout          # SideBar, Breadcrumbs, Footer, ScrollToTop...
    │   ├───lessons         # Ruta numerada de lecciones y enlaces anterior/siguiente
    │   ├───pages           # Portada, tecnologías, «saber más» y «página no encontrada»
    │   └───ui              # Buscador y ventana de ayuda
    ├───content
    │   └───docs            # Guías, una carpeta por idioma
    │       ├───en
    │       │   ├───astro
    │       │   ├───git
    │       │   ├───html
    │       │   ├───java
    │       │   ├───mongodb
    │       │   ├───mysql
    │       │   ├───node
    │       │   ├───php
    │       │   │   └───laravel   # Guías de framework, dentro de su lenguaje
    │       │   ├───python
    │       │   └───react
    │       └───es          # La misma estructura que en
    ├───data                # languages.ts, frameworks.ts, difficulty.ts y changelog.ts
    ├───i18n                # Textos de la interfaz (ui.ts) y utilidades de idioma (utils.ts)
    ├───layouts             # Plantillas de página (HomeLayout, DocInfoLayout, DocIndexLayout)
    ├───pages
    │   ├───[...path].astro # Genera la portada, «saber más», tecnologías, fichas y guías de cada idioma
    │   ├───404.astro
    │   └───search          # Índice de búsqueda de cada idioma, generado al compilar
    ├───styles              # CSS global y de las plantillas
    ├───utils               # Utilidades (enlaces, migas, búsqueda, ejemplos de código, avisos)
    └───content.config.ts   # Definición de la colección de contenido
```

**Componentes principales:**

- `[...path].astro:` la única ruta del sitio. Lee `languages.ts` y la colección `docs` y genera `/`, `/about`, `/technologies`, `/technologies/java`, `/technologies/java/oop`... en inglés, y las mismas páginas bajo `/es/`.

- `DocIndexLayout.astro:` la página principal de un lenguaje. Recibe el elemento del lenguaje desde `languages.ts` y usa su color para los textos destacados.

- `DocInfoLayout.astro:` la plantilla principal de la documentación. Incluye el `ClientRouter` (para las View Transitions), la cabecera (logotipo, `SiteSearch`, ayuda, `LanguagePicker` y, debajo, las `Breadcrumbs`) y, en las guías, la `SideBar`. Las fichas de los lenguajes no tienen menú lateral.

- `SideBar.astro:` el menú de una guía. Solo lista las lecciones del lenguaje o framework actual, como una ruta numerada, con el índice de la página (generado a partir de sus títulos) bajo la lección que se está leyendo. El índice resalta el apartado que está en pantalla al desplazarse.

- `LanguagePicker.astro:` enlaza a la página actual en todos los idiomas disponibles. Aparece en la portada y en la cabecera del resto de páginas.

- `SiteSearch.astro:` el único buscador del sitio: en la cabecera, y como campo grande y limpio en la portada y en la 404. Muestra primero los lenguajes y herramientas que coinciden, después las lecciones y por último las coincidencias en el texto de las guías. El índice de cada idioma es un archivo estático generado al compilar (`pages/search/[lang].json.ts`, construido por `utils/search.ts`) que se descarga la primera vez que se usa el campo. Las coincidencias de texto enlazan a su apartado y, en los navegadores que admiten fragmentos de texto, resaltan la palabra buscada.

- `LessonNav.astro:` los enlaces a la lección anterior y siguiente al final de una guía. En la última guía de un lenguaje, si ese lenguaje tiene al menos un framework, el enlace siguiente se sustituye por una invitación que lleva a la sección «Frameworks» de su ficha.

- `HelpModal.astro:` un elemento `<dialog>` nativo que sirve de guía rápida para principiantes. Tiene animaciones propias de entrada y salida, se cierra al pulsar fuera y está disponible en los dos idiomas.

- `NotFound.astro:` la pantalla de «página no encontrada»: cabecera, icono del cuaderno, buscador y un enlace al inicio. `pages/404.astro` la genera una vez por idioma y muestra la que corresponde a la URL que falta.

- `PageChange.astro:` mantiene quietos la cabecera y el menú entre páginas: se desactiva el fundido de toda la pantalla y solo aparece gradualmente el contenido nuevo.

- `utils/code-examples.mjs:` un paso de compilación para los bloques de código de las guías: los comentarios marcados con `❌` o `✅` se convierten en casos incorrectos y correctos teñidos, con las líneas largas partidas. Consulta las [reglas de redacción](docs/writing-guides.es.md).

- `utils/notes.mjs:` otro paso de compilación: los párrafos que empiezan con un rótulo como «Error habitual:» o «Consejo:» se convierten en avisos con su propio título e icono. Las negritas de las guías se ven resaltadas como con un rotulador (`styles/doc-layout.css`).

- `styles/fonts.css:` las tipografías del sitio, servidas por el propio sitio: Recursive para el texto y el código, Figtree para los títulos. `FontPreload.astro` pide las dos primeras con cada página. Sus licencias están en `public/licenses/`.

- `TechnologiesPage.astro:` la página que lista todos los lenguajes y herramientas, agrupados por categoría, con los dos niveles de dificultad de cada uno. El filtro por categoría lo añade el navegador; sin él, la lista completa sigue ahí. Cada fila es un `LanguageRow.astro`.

### 2. Modelo de datos principal

El corazón de la aplicación está en `data/languages.ts`. Este archivo es la única fuente de verdad del sitio. Exporta una estructura fuertemente tipada, similar a JSON, que determina:

- **Navegación:** alimenta la portada y la lista de lecciones de la `SideBar`.

- **Rutas:** asocia cada tecnología y concepto con su URL y su archivo Markdown (por ejemplo, `java` + `basic-syntax` → `/technologies/java/basic-syntax`).

- **Tema:** define colores (`#f89820`) e iconos para cada tecnología.

- **Metadatos:** guarda los criterios de dificultad y los requisitos previos. Las puntuaciones y los niveles se calculan a partir de los criterios en [`data/difficulty.ts`](src/data/difficulty.ts) y nunca se guardan.

**Definiciones de tipos:** los datos cumplen interfaces estrictas de TypeScript para mantener la coherencia en toda la interfaz. Todo texto que lee un visitante es `Localized`, es decir, se escribe una vez por idioma:

```typescript

    type Localized = { en: string; es: string; };

    interface Concept {
        title: Localized;    // p. ej. { en: "Collections", es: "Colecciones" }
        desc: Localized;     // Descripción corta de la página
        slug: string;        // Nombre del archivo Markdown, p. ej. "collections"
    }

    interface LanguageItem {
        title: string;       // p. ej. "Java"
        desc: Localized;     // Descripción corta para la lista
        intro: Localized;    // Introducción de la ficha
        theme: { color: string }; // Color de acento de la ficha
        slug: string;        // p. ej. "java" -> /technologies/java
        icon: string;        // Icono de la tecnología
        difficulty: DifficultyRating; // Criterios de las dos dimensiones, ver docs/difficulty-system.es.md
        prerequisites: Localized[]; // Conocimientos previos recomendados
        concepts: Concept[]; // Lista de temas documentados
    }

    interface Category {
        category: Localized; // p. ej. { en: "Backend", es: "Backend" }
        items: LanguageItem[];
    }
```

Con solo modificar este archivo puedes añadir categorías, lenguajes o temas sin tocar los componentes de la interfaz.

**Frameworks:** las librerías construidas sobre un lenguaje (por ejemplo, Laravel para PHP) se modelan aparte, en [`data/frameworks.ts`](src/data/frameworks.ts), para que `languages.ts` no crezca con ellas. Un `Framework` enlaza con su lenguaje mediante el slug y reutiliza la misma forma `Concept` que usan los lenguajes:

```typescript

    interface Framework {
        language: string;    // Slug del LanguageItem padre, p. ej. "php"
        name: string;        // p. ej. "Laravel" (sin traducir: es un nombre propio)
        desc: Localized;     // Descripción corta de la fila cerrada
        difficulty: DifficultyRating; // Criterios de las dos dimensiones, ver docs/difficulty-system.es.md
        slug: string;        // p. ej. "laravel" -> /technologies/php/laravel
        icon: string;        // Logotipo del framework
        concepts: Concept[]; // La misma forma que los conceptos de un lenguaje
    }
```

Un lenguaje con al menos una entrada en `frameworks.ts` obtiene automáticamente una sección «Frameworks» plegable en su ficha (cada fila se abre para mostrar los conceptos del framework) y, al final de su última guía, una invitación a descubrir los frameworks en lugar del enlace a la lección siguiente. Las guías de un framework viven en `content/docs/<idioma>/<slug-del-lenguaje>/<slug-del-framework>/<slug>.md` y no tienen ficha propia: consulta [Añadir un framework nuevo](docs/adding-a-guide.es.md#añadir-un-framework-nuevo-opcional) para ver el proceso completo.

### 3. Traducciones

El sitio está disponible en inglés (por defecto, sin prefijo en la URL) y en español (`/es/`).

- **Guías:** cada guía existe una vez por idioma, con el mismo nombre de archivo: `src/content/docs/en/java/oop.md`, `src/content/docs/es/java/oop.md`. Si falta una traducción, se muestra la versión en inglés con un aviso.

- **Textos de la interfaz** (botones, etiquetas, página 404...): `src/i18n/ui.ts`.

- **Nombres y descripciones de tecnologías y temas:** los campos `Localized` de `src/data/languages.ts`.

- **Nombres y descripciones de frameworks:** los campos `Localized` de `src/data/frameworks.ts` (el `name` de un framework, como "Laravel", es una cadena sin traducir porque es un nombre propio).

**Añadir una guía:** añade el concepto (con su `slug`) a `languages.ts` y crea el archivo Markdown en la carpeta de cada idioma. Cada archivo solo necesita un `title` en el frontmatter:

```markdown

    ---
    title: "Colecciones en Java"
    ---


```

**Añadir un idioma:** añádelo a `locales` y `ui` en `src/i18n/ui.ts`, a `i18n.locales` en `astro.config.mjs` y a cada valor `Localized` de `languages.ts`, y crea su carpeta en `src/content/docs/`.

---

## Tecnologías

El proyecto se basa en estándares web actuales, con atención al rendimiento y a la seguridad de tipos.

| Tecnología | Descripción |
|------------|-------------|
| ![Astro](https://img.shields.io/badge/Astro-Core-FF5F00?logo=astro&logoColor=white) | El framework web principal, elegido por su rendimiento y su enfoque en el contenido. |
| ![TypeScript](https://img.shields.io/badge/TypeScript-Logic-007ACC?logo=typescript&logoColor=white) | Lógica, componentes y seguridad de tipos en todo el proyecto (interfaces para props y estructuras de datos). |
| ![CSS](https://img.shields.io/badge/CSS-Styling-1572B6?logo=css&logoColor=white) | Estilos con CSS propio, variables y ámbito por componente. |
| ![View Transitions](https://img.shields.io/badge/View%20Transitions-SPA-6E5494?logo=astro&logoColor=white) | Da una sensación de SPA (transiciones suaves entre páginas) conservando las ventajas de un sitio de varias páginas, con el `ClientRouter` de Astro. |
| ![Markdown](https://img.shields.io/badge/Markdown-Content-000000?logo=markdown&logoColor=white) | El contenido de la documentación, fácil de escribir y de formatear. |

¿Quieres aportar una guía? Consulta [Añadir o actualizar una guía](docs/adding-a-guide.es.md) para ver el proceso paso a paso, y las [reglas de redacción](docs/writing-guides.es.md) para saber cómo escribir el contenido.

---

## Licencia

- El código fuente tiene [licencia MIT](LICENSE).
- El contenido escrito tiene licencia [Creative Commons Atribución-NoComercial 4.0 (CC BY-NC 4.0)](CONTENT_LICENSE.es.md). Los logotipos y demás material de terceros quedan excluidos.

---

## Documentación

| Documento | Contenido | English |
|---|---|---|
| [README](README.es.md) | Presentación del proyecto | [README](README.md) |
| [Añadir o actualizar una guía](docs/adding-a-guide.es.md) | Cómo añadir guías, tecnologías, frameworks e idiomas | [English version](docs/adding-a-guide.md) |
| [Reglas de redacción](docs/writing-guides.es.md) | Cómo escribir el contenido de una guía | [English version](docs/writing-guides.md) |
| [Sistema de dificultad](docs/difficulty-system.es.md) | Niveles, criterios, fórmula y valoraciones actuales | [English version](docs/difficulty-system.md) |
| [Licencia del contenido](CONTENT_LICENSE.es.md) | Licencia del contenido escrito | [English version](CONTENT_LICENSE.md) |
