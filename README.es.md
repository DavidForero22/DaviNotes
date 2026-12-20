<h1 align="center">DaviNotes</h1>

<p align="center">
🌐 <a href="README.md">English</a> · Español
</p>

<p align="center">
<em>Un espacio amable para explorar, aprender y entender programación a través de apuntes visuales.</em>
</p>

<div align="center">
    <img src="https://img.shields.io/badge/Astro-FF5F00?style=for-the-badge&logo=astro&logoColor=white">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white">
    <img src="https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white">
    <img src="https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white">
</div>

---

## Descripción

Concebido como un trabajo académico, **DaviNotes** se convirtió en una base de conocimiento personal: documentación estructurada, en inglés y español, sobre las tecnologías y los lenguajes de programación con los que he trabajado. Está construido con **Astro**, TypeScript, CSS propio y Markdown.

- **Buscador:** la portada pregunta qué quieres aprender y comprueba si hay apuntes sobre ello.
- **Dificultad:** cada tecnología tiene dos niveles, iniciación y dominio, explicados en [el sistema de dificultad](docs/difficulty-system.es.md).
- **Ruta de aprendizaje:** requisitos previos, lecciones numeradas y, si los hay, guías de frameworks (por ejemplo, Laravel para PHP).

![Portada](/public/images/docs/home-showcase.png)

![Ficha de una tecnología](/public/images/docs/doc-index-showcase.png)

![Página de una guía](/public/images/docs/doc-showcase.png)

---

## Instalación

Necesitas **Node.js** 22.18 o posterior.

```bash
git clone https://github.com/DavidForero22/DaviNotes.git
cd DaviNotes
npm install
npm run dev
```

Después abre `http://localhost:4321`. Las pruebas se ejecutan con `npm test`.

---

## Arquitectura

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

```plaintext
src
├── components      # Componentes de la interfaz
├── content/docs    # Guías, una carpeta por idioma (en, es)
├── data            # Tecnologías, frameworks, dificultad e historial de cambios
├── i18n            # Traducciones de la interfaz
├── layouts         # Plantillas de página
├── pages           # Rutas e índice de búsqueda
├── styles          # CSS global y de las plantillas
└── utils           # Utilidades
```

`data/languages.ts` es la única fuente de verdad de las tecnologías y sus lecciones; `data/frameworks.ts` hace lo mismo con los frameworks. Para añadir contenido, sigue [Añadir o actualizar una guía](docs/adding-a-guide.es.md) y las [reglas de redacción](docs/writing-guides.es.md).

---

## Traducciones

El inglés es el idioma por defecto (sin prefijo en la URL) y el español está bajo `/es/`. Cada guía tiene un archivo por idioma con el mismo nombre; si falta una traducción, se muestra la versión en inglés con un aviso.

Para añadir un idioma, actualiza `src/i18n/ui.ts`, `astro.config.mjs` y cada valor `Localized` de los archivos de datos, y crea su carpeta en `src/content/docs/`.

---

## Licencia

- Código fuente: [licencia MIT](LICENSE).
- Contenido escrito: [CC BY-NC 4.0](CONTENT_LICENSE.es.md). Los logotipos y demás material de terceros quedan excluidos.

---

## Documentación

| Documento | Contenido |
|---|---|
| [Añadir o actualizar una guía](docs/adding-a-guide.es.md) | Cómo añadir guías, tecnologías y frameworks |
| [Reglas de redacción](docs/writing-guides.es.md) | Cómo escribir el contenido de una guía |
| [Sistema de dificultad](docs/difficulty-system.es.md) | Niveles, criterios, fórmula y valoraciones actuales |
| [Licencia del contenido](CONTENT_LICENSE.es.md) | Licencia del contenido escrito |
