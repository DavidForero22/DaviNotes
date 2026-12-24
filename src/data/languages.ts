import type { Localized } from "../i18n/ui";
import type { DifficultyRating } from "./difficulty";

/**
 * Represents a high-level grouping of technologies, such as "Frontend" or "Backend".
 * This structure is used to organize the sidebar navigation and separate content into logical sections on the homepage.
 */
export interface Category {
    category: Localized;
    items: LanguageItem[];
}

/**
 * Defines the comprehensive metadata for a specific programming language or framework.
 * This includes visual assets like icons and brand colors, educational metadata like difficulty and prerequisites, and the actual list of topics covered.
 * Every text a visitor reads is `Localized`, so it is written once per language.
 */
export interface LanguageItem {
    title: string;
    /** Short text shown on the home page card. */
    desc: Localized;
    /** Introduction shown at the top of the language landing page. */
    intro: Localized;
    /** Accent color used on the language landing page (highlights). */
    theme: { color: string };
    /** URL segment of the language, e.g. "java" -> /technologies/java */
    slug: string;
    icon: string;
    /**
     * Criteria of both difficulty dimensions, plus `isFundamental` for essential technologies.
     * Scores and levels are derived with `resolveDifficulty` (see `docs/difficulty-system.md`).
     */
    difficulty: DifficultyRating;
    prerequisites: Localized[];
    concepts: Concept[];
}

/**
 * Represents an individual article or topic within a language.
 * The `slug` must match the Markdown file name in `src/content/docs/<locale>/<language>/`.
 */
export interface Concept {
    title: Localized;
    desc: Localized;
    slug: string;
    /** Lessons that go beyond the basics. They go last: the path is then split into two blocks. */
    advanced?: boolean;
}

/**
 * Shared prerequisite labels.
 */
const prereq = {
    none: { en: "None", es: "Ninguno" },
    html: { en: "HTML", es: "HTML" },
    css: { en: "CSS", es: "CSS" },
    js: { en: "JavaScript", es: "JavaScript" },
    basicJs: { en: "Basic JavaScript", es: "JavaScript básico" },
    terminal: { en: "Basic terminal", es: "Terminal básica" },
    basicMath: { en: "Basic geometry", es: "Geometría básica" },
    markdown: { en: "Markdown", es: "Markdown" },
} satisfies Record<string, Localized>;

/**
 * Every language has an installation guide stored as `installation-guide.md`.
 */
export const INSTALLATION_GUIDE_SLUG = "installation-guide";

/**
 * The central static data source for the application.
 * This array contains the complete hierarchy of categories, languages, and concepts used to populate the sidebar, generate landing pages, and manage routing structure throughout the site.
 */
export const languages: Category[] = [
    {
        category: { en: "Backend", es: "Backend" },
        items: [
            {
                title: "Java",
                desc: {
                    en: "Robust, scalable enterprise applications and backend systems",
                    es: "Aplicaciones empresariales y sistemas de servidor robustos y escalables",
                },
                intro: {
                    en: "Robust, cross-platform object-oriented language.",
                    es: "Lenguaje orientado a objetos, robusto y multiplataforma.",
                },
                theme: { color: "#f7b72e" },
                slug: "java",
                icon: "/images/logos/language/java-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 2, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 5, syntaxApi: 4, debuggingTools: 5, architecturePractice: 4, ecosystem: 5 },
                },
                prerequisites: [prereq.none],
                concepts: [
                    {
                        title: { en: "Basic Syntax", es: "Sintaxis básica" },
                        desc: {
                            en: "Variables, operators and control structures.",
                            es: "Variables, operadores y estructuras de control.",
                        },
                        slug: "basic-syntax",
                    },
                    {
                        title: { en: "Collections", es: "Colecciones" },
                        desc: {
                            en: "Arrays, stacks, queues, ArrayList, HashMap and the Stream API.",
                            es: "Arrays, pilas, colas, ArrayList, HashMap y la API Stream.",
                        },
                        slug: "collections",
                    },
                    {
                        title: {
                            en: "Object-Oriented Programming",
                            es: "Programación orientada a objetos",
                        },
                        desc: {
                            en: "Classes, inheritance, polymorphism, and interfaces.",
                            es: "Clases, herencia, polimorfismo e interfaces.",
                        },
                        slug: "oop",
                    },
                ],
            },
            {
                title: "Python",
                desc: {
                    en: "Versatile language for data science, AI, and web development",
                    es: "Lenguaje versátil para ciencia de datos, IA y desarrollo web",
                },
                intro: {
                    en: "Versatile language ideal for scripting, data science, and backend.",
                    es: "Lenguaje versátil, ideal para automatizar tareas, ciencia de datos y servidores.",
                },
                theme: { color: "#3776ab" },
                slug: "python",
                icon: "/images/logos/language/python-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 1, conceptualComplexity: 2, syntaxApi: 2, debuggingTools: 2, architecturePractice: 2, ecosystem: 2 },
                    mastery: { prerequisites: 2, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 3, architecturePractice: 4, ecosystem: 4 },
                },
                prerequisites: [prereq.none],
                concepts: [
                    {
                        title: { en: "Basic Syntax", es: "Sintaxis básica" },
                        desc: {
                            en: "Variables, data types, operators, and indentation rules.",
                            es: "Variables, tipos de datos, operadores y reglas de sangría.",
                        },
                        slug: "basic-syntax",
                    },
                    {
                        title: { en: "Data Structures", es: "Estructuras de datos" },
                        desc: {
                            en: "Lists, tuples, dictionaries, and sets.",
                            es: "Listas, tuplas, diccionarios y conjuntos.",
                        },
                        slug: "data-structures",
                    },
                    {
                        title: {
                            en: "Object-Oriented Programming",
                            es: "Programación orientada a objetos",
                        },
                        desc: {
                            en: "Classes, inheritance, and methods.",
                            es: "Clases, herencia y métodos.",
                        },
                        slug: "oop",
                    },
                ],
            },
            {
                title: "PHP",
                desc: {
                    en: "Dynamic, data-driven web applications on the server",
                    es: "Aplicaciones web dinámicas y basadas en datos desde el servidor",
                },
                intro: {
                    en: "A widely used server-side scripting language designed for web development.",
                    es: "Un lenguaje de servidor muy utilizado, pensado para el desarrollo web.",
                },
                theme: { color: "#777bb4" },
                slug: "php",
                icon: "/images/logos/language/php-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 2, conceptualComplexity: 2, syntaxApi: 3, debuggingTools: 2, architecturePractice: 2, ecosystem: 3 },
                    mastery: { prerequisites: 2, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 4, ecosystem: 3 },
                },
                prerequisites: [prereq.html],
                concepts: [
                    {
                        title: { en: "PHP Fundamentals", es: "Fundamentos de PHP" },
                        desc: {
                            en: "Core concepts: syntax, variables, types, operators, and control structures.",
                            es: "Conceptos básicos: sintaxis, variables, tipos, operadores y estructuras de control.",
                        },
                        slug: "fundamentals",
                    },
                    {
                        title: {
                            en: "Functions & Data Handling",
                            es: "Funciones y manejo de datos",
                        },
                        desc: {
                            en: "Structuring code with functions, managing arrays, and string manipulation.",
                            es: "Organizar el código con funciones, trabajar con arrays y manipular textos.",
                        },
                        slug: "functions-data",
                    },
                    {
                        title: {
                            en: "Forms & Server Interaction",
                            es: "Formularios e interacción con el servidor",
                        },
                        desc: {
                            en: "Processing user input via forms, validation, and using superglobals like $_POST.",
                            es: "Procesar los datos que envía el usuario en formularios, validarlos y usar superglobales como $_POST.",
                        },
                        slug: "forms-server",
                    },
                ],
            }
        ],
    },
    {
        category: { en: "Frontend", es: "Frontend" },
        items: [
            {
                title: "Astro",
                desc: {
                    en: "Build fast websites with modern frontend frameworks",
                    es: "Crea sitios web rápidos con frameworks frontend modernos",
                },
                intro: {
                    en: "The web framework for content-driven websites.",
                    es: "El framework web para sitios centrados en el contenido.",
                },
                theme: { color: "#ff5a03" },
                slug: "astro",
                icon: "/images/logos/language/astro-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 3, conceptualComplexity: 2, syntaxApi: 2, debuggingTools: 2, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                },
                prerequisites: [prereq.html, prereq.css, prereq.basicJs, prereq.markdown],
                concepts: [
                    {
                        title: { en: "Components", es: "Componentes" },
                        desc: {
                            en: "Creating reusable UI components using Astro or framework components.",
                            es: "Crear piezas de interfaz reutilizables con componentes de Astro o de otros frameworks.",
                        },
                        slug: "components",
                    },
                    {
                        title: { en: "Pages & Routing", es: "Páginas y rutas" },
                        desc: {
                            en: "How to create pages and manage routes in an Astro project.",
                            es: "Cómo crear páginas y gestionar las rutas en un proyecto de Astro.",
                        },
                        slug: "pages-routing",
                    },
                    {
                        title: { en: "Markdown Content", es: "Contenido en Markdown" },
                        desc: {
                            en: "Generate pages automatically from Markdown files or content collections.",
                            es: "Generar páginas automáticamente a partir de archivos Markdown o colecciones de contenido.",
                        },
                        slug: "markdown-content",
                    },
                ],
            },
            {
                title: "JavaScript",
                desc: {
                    en: "The programming language of the web, in the browser and on the server",
                    es: "El lenguaje de programación de la web, en el navegador y en el servidor",
                },
                intro: {
                    en: "The language that makes web pages interactive.",
                    es: "El lenguaje que hace interactivas las páginas web.",
                },
                theme: { color: "#f7df1e" },
                slug: "javascript",
                icon: "/images/logos/language/javascript-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 2, conceptualComplexity: 3, syntaxApi: 2, debuggingTools: 2, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 2, conceptualComplexity: 4, syntaxApi: 4, debuggingTools: 3, architecturePractice: 4, ecosystem: 5 },
                    isFundamental: true,
                },
                prerequisites: [prereq.html],
                concepts: [
                    {
                        title: { en: "Fundamentals", es: "Fundamentos" },
                        desc: {
                            en: "Variables, types, operators, conditionals, loops and functions.",
                            es: "Variables, tipos, operadores, condicionales, bucles y funciones.",
                        },
                        slug: "fundamentals",
                    },
                    {
                        title: { en: "Arrays & Objects", es: "Arrays y objetos" },
                        desc: {
                            en: "Array methods, objects, destructuring, classes, modules and JSON.",
                            es: "Métodos de array, objetos, desestructuración, clases, módulos y JSON.",
                        },
                        slug: "arrays-objects",
                    },
                    {
                        title: { en: "DOM, Events & Asynchrony", es: "DOM, eventos y asincronía" },
                        desc: {
                            en: "Changing the page, reacting to events, promises, async/await and fetch.",
                            es: "Cambiar la página, reaccionar a eventos, promesas, async/await y fetch.",
                        },
                        slug: "dom-events-async",
                    },
                    {
                        title: { en: "Functions & Objects in Depth", es: "Funciones y objetos a fondo" },
                        desc: {
                            en: "Closures, the value of this, prototypes and classes with private fields.",
                            es: "Closures, el valor de this, prototipos y clases con campos privados.",
                        },
                        slug: "functions-objects",
                        advanced: true,
                    },
                    {
                        title: { en: "Advanced Asynchrony", es: "Asincronía avanzada" },
                        desc: {
                            en: "The event loop, promises in parallel, canceling and retrying.",
                            es: "El bucle de eventos, promesas en paralelo, cancelar y reintentar.",
                        },
                        slug: "advanced-async",
                        advanced: true,
                    },
                    {
                        title: { en: "Browser Tools", es: "Herramientas del navegador" },
                        desc: {
                            en: "Storing data, addresses, formats by language, observers and Web Workers.",
                            es: "Guardar datos, direcciones, formatos por idioma, observadores y Web Workers.",
                        },
                        slug: "browser-tools",
                        advanced: true,
                    },
                    {
                        title: { en: "Code Quality", es: "Código de calidad" },
                        desc: {
                            en: "Handling errors, debugging, testing, npm and automatic code review.",
                            es: "Gestionar errores, depurar, probar, npm y revisión automática del código.",
                        },
                        slug: "code-quality",
                        advanced: true,
                    },
                ],
            },
            {
                title: "React",
                desc: {
                    en: "A powerful library for building reusable and interactive components",
                    es: "Una potente librería para crear componentes reutilizables e interactivos",
                },
                intro: {
                    en: "A JavaScript library for building interactive user interfaces from reusable components.",
                    es: "Una librería de JavaScript para crear interfaces interactivas a partir de componentes reutilizables.",
                },
                theme: { color: "#61dafb" },
                slug: "react",
                icon: "/images/logos/language/react-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 3, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 4, ecosystem: 5 },
                },
                prerequisites: [prereq.html, prereq.css, prereq.js],
                concepts: [
                    {
                        title: { en: "Fundamentals", es: "Fundamentos" },
                        desc: {
                            en: "JSX, props, state and one-way data flow.",
                            es: "JSX, props, estado y flujo de datos en un solo sentido.",
                        },
                        slug: "fundamentals",
                    },
                    {
                        title: { en: "Hooks", es: "Hooks" },
                        desc: {
                            en: "Managing state, side effects and performance with useState, useEffect, useMemo and useCallback.",
                            es: "Gestionar el estado, los efectos secundarios y el rendimiento con useState, useEffect, useMemo y useCallback.",
                        },
                        slug: "hooks",
                    },
                    {
                        title: { en: "Context API", es: "Context API" },
                        desc: {
                            en: "Sharing global data between components without prop drilling.",
                            es: "Compartir datos globales entre componentes sin pasar props nivel a nivel.",
                        },
                        slug: "context",
                    },
                ],
            },
            {
                title: "HTML",
                desc: {
                    en: "The standard markup language for creating web pages and applications",
                    es: "El lenguaje de marcado estándar para crear páginas y aplicaciones web",
                },
                intro: {
                    en: "The standard markup language for creating web pages.",
                    es: "El lenguaje de marcado estándar para crear páginas web.",
                },
                theme: { color: "#e34c26" },
                slug: "html",
                icon: "/images/logos/language/html-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 1, conceptualComplexity: 1, syntaxApi: 1, debuggingTools: 2, architecturePractice: 2, ecosystem: 1 },
                    mastery: { prerequisites: 1, conceptualComplexity: 3, syntaxApi: 2, debuggingTools: 2, architecturePractice: 2, ecosystem: 2 },
                    isFundamental: true,
                },
                prerequisites: [prereq.none],
                concepts: [
                    {
                        title: { en: "Structure", es: "Estructura" },
                        desc: {
                            en: "Understanding tags, attributes, nesting, and the basic document skeleton.",
                            es: "Etiquetas, atributos, anidamiento y el esqueleto básico de un documento.",
                        },
                        slug: "structure",
                    },
                    {
                        title: { en: "Semantic HTML", es: "HTML semántico" },
                        desc: {
                            en: "Using meaningful tags (header, article, footer) for better accessibility and SEO.",
                            es: "Usar etiquetas con significado (header, article, footer) para mejorar la accesibilidad y el SEO.",
                        },
                        slug: "semantic",
                    },
                    {
                        title: { en: "Forms", es: "Formularios" },
                        desc: {
                            en: "Collecting user data with form elements, input types, and validation.",
                            es: "Recoger datos del usuario con formularios, tipos de campo y validación.",
                        },
                        slug: "forms",
                    },
                    {
                        title: { en: "Images & Media", es: "Imágenes y multimedia" },
                        desc: {
                            en: "Responsive images, modern formats, SVG, video, audio and captions.",
                            es: "Imágenes adaptables, formatos modernos, SVG, vídeo, audio y subtítulos.",
                        },
                        slug: "images-media",
                        advanced: true,
                    },
                    {
                        title: { en: "Interactivity & Accessibility", es: "Interactividad y accesibilidad" },
                        desc: {
                            en: "Dialogs, popovers, accessibility, ARIA and the metadata search engines read.",
                            es: "Ventanas, elementos emergentes, accesibilidad, ARIA y los datos que leen los buscadores.",
                        },
                        slug: "interactivity-accessibility",
                        advanced: true,
                    },
                ],
            },
            {
                title: "CSS",
                desc: {
                    en: "The style language of the web: colors, layouts, responsive design and animations",
                    es: "El lenguaje de estilos de la web: colores, maquetación, diseño adaptable y animaciones",
                },
                intro: {
                    en: "The language that gives web pages their look.",
                    es: "El lenguaje que da aspecto a las páginas web.",
                },
                theme: { color: "#2a9fd8" },
                slug: "css",
                icon: "/images/logos/language/css-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 2, conceptualComplexity: 3, syntaxApi: 2, debuggingTools: 3, architecturePractice: 2, ecosystem: 2 },
                    mastery: { prerequisites: 2, conceptualComplexity: 4, syntaxApi: 4, debuggingTools: 3, architecturePractice: 4, ecosystem: 3 },
                    isFundamental: true,
                },
                prerequisites: [prereq.html],
                concepts: [
                    {
                        title: { en: "Fundamentals", es: "Fundamentos" },
                        desc: {
                            en: "Selectors, cascade, specificity, colors, units and text.",
                            es: "Selectores, cascada, especificidad, colores, unidades y texto.",
                        },
                        slug: "fundamentals",
                    },
                    {
                        title: { en: "Box Model & Layout", es: "Modelo de caja y maquetación" },
                        desc: {
                            en: "Box model, Flexbox, Grid, positioning and overflow.",
                            es: "Modelo de caja, Flexbox, Grid, posicionamiento y desbordamiento.",
                        },
                        slug: "layout",
                    },
                    {
                        title: { en: "Responsive Design & Animations", es: "Diseño adaptable y animaciones" },
                        desc: {
                            en: "Media and container queries, variables, transitions and accessibility.",
                            es: "Media y container queries, variables, transiciones y accesibilidad.",
                        },
                        slug: "responsive-animations",
                    },
                    {
                        title: { en: "CSS at Scale", es: "CSS a gran escala" },
                        desc: {
                            en: "Nesting, cascade layers, :has() and @scope to keep large style sheets in order.",
                            es: "Anidamiento, capas, :has() y @scope para ordenar hojas de estilo grandes.",
                        },
                        slug: "css-at-scale",
                        advanced: true,
                    },
                    {
                        title: { en: "Modern Design", es: "Diseño moderno" },
                        desc: {
                            en: "Subgrid, container queries, oklch colors, light-dark() and view transitions.",
                            es: "Subgrid, container queries, colores oklch, light-dark() y transiciones de vista.",
                        },
                        slug: "modern-design",
                        advanced: true,
                    },
                ],
            },
            {
                title: "Three.js",
                desc: {
                    en: "3D scenes, models and animations that run in the browser",
                    es: "Escenas, modelos y animaciones 3D que funcionan en el navegador",
                },
                intro: {
                    en: "JavaScript library to draw 3D graphics in the browser with WebGL and WebGPU.",
                    es: "Librería de JavaScript para dibujar gráficos 3D en el navegador con WebGL y WebGPU.",
                },
                theme: { color: "#049ef4" },
                slug: "threejs",
                icon: "/images/logos/language/threejs-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 4, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 5, conceptualComplexity: 5, syntaxApi: 4, debuggingTools: 4, architecturePractice: 4, ecosystem: 4 },
                },
                prerequisites: [prereq.html, prereq.js, prereq.basicMath],
                concepts: [
                    {
                        title: { en: "Fundamentals", es: "Fundamentos" },
                        desc: {
                            en: "Scene, camera, renderer, animation loop, meshes and object hierarchy.",
                            es: "Escena, cámara, renderer, bucle de animación, mallas y jerarquía de objetos.",
                        },
                        slug: "fundamentals",
                    },
                    {
                        title: { en: "Lights, Models & Interaction", es: "Luces, modelos e interacción" },
                        desc: {
                            en: "Lights, shadows, textures, glTF models, camera controls and clicks on objects.",
                            es: "Luces, sombras, texturas, modelos glTF, controles de cámara y clics en objetos.",
                        },
                        slug: "lights-models-interaction",
                    },
                    {
                        title: { en: "Performance & Shaders", es: "Rendimiento y shaders" },
                        desc: {
                            en: "Draw calls, instancing, memory, post-processing, shaders and WebGPU.",
                            es: "Llamadas de dibujo, instancias, memoria, postprocesado, shaders y WebGPU.",
                        },
                        slug: "performance-shaders",
                    },
                    {
                        title: { en: "From Scene to Application", es: "De la escena a la aplicación" },
                        desc: {
                            en: "Loading screens, lighter models, environment lighting, physics and saving battery.",
                            es: "Pantallas de carga, modelos ligeros, luz de entorno, física y ahorro de batería.",
                        },
                        slug: "scene-to-app",
                        advanced: true,
                    },
                ],
            },
        ],
    },
    {
        category: { en: "Tools", es: "Herramientas" },
        items: [
            {
                title: "Docker",
                desc: {
                    en: "Package applications in containers that run the same on any machine",
                    es: "Empaqueta aplicaciones en contenedores que funcionan igual en cualquier máquina",
                },
                intro: {
                    en: "The most widely used tool for working with containers.",
                    es: "La herramienta más usada para trabajar con contenedores.",
                },
                theme: { color: "#2496ed" },
                slug: "docker",
                icon: "/images/logos/language/docker-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 3, conceptualComplexity: 3, syntaxApi: 2, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 4, ecosystem: 3 },
                },
                prerequisites: [prereq.terminal],
                concepts: [
                    {
                        title: { en: "Images & Containers", es: "Imágenes y contenedores" },
                        desc: {
                            en: "What a container is, how to run it, publish its ports and look inside.",
                            es: "Qué es un contenedor, cómo arrancarlo, publicar sus puertos y ver qué hace dentro.",
                        },
                        slug: "images-containers",
                    },
                    {
                        title: { en: "Dockerfile", es: "Dockerfile" },
                        desc: {
                            en: "Build your own images: layers, cache, multi-stage builds and good practices.",
                            es: "Crea tus propias imágenes: capas, caché, builds multietapa y buenas prácticas.",
                        },
                        slug: "dockerfile",
                    },
                    {
                        title: { en: "Data, Networks & Compose", es: "Datos, redes y Compose" },
                        desc: {
                            en: "Keep your data, connect containers and start them all with one command.",
                            es: "Conserva los datos, conecta contenedores y levántalos todos con un comando.",
                        },
                        slug: "compose",
                    },
                    {
                        title: { en: "Containers in Production", es: "Contenedores en producción" },
                        desc: {
                            en: "Restarts, healthchecks, resource limits, logs, security and secrets.",
                            es: "Reinicios, comprobaciones de salud, límites, registros, seguridad y secretos.",
                        },
                        slug: "production",
                        advanced: true,
                    },
                    {
                        title: { en: "Publishing Images", es: "Publicar imágenes" },
                        desc: {
                            en: "Registries, version tags, several architectures and automatic publishing.",
                            es: "Registros, etiquetas de versión, varias arquitecturas y publicación automática.",
                        },
                        slug: "publishing",
                        advanced: true,
                    },
                ],
            },
            {
                title: "Git",
                desc: {
                    en: "Track changes, collaborate with branches, and sync your code with remote repositories",
                    es: "Registra cambios, colabora con ramas y sincroniza tu código con repositorios remotos",
                },
                intro: {
                    en: "The distributed version control system every developer needs to know.",
                    es: "El sistema de control de versiones distribuido que todo desarrollador necesita conocer.",
                },
                theme: { color: "#f05033" },
                slug: "git",
                icon: "/images/logos/language/git-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 1, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 1 },
                    mastery: { prerequisites: 2, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 2 },
                    isFundamental: true,
                },
                prerequisites: [prereq.none],
                concepts: [
                    {
                        title: {
                            en: "Fundamentals & Local Environment",
                            es: "Fundamentos y Entorno Local",
                        },
                        desc: {
                            en: "Understand the Git mindset and master the basic workflow without leaving your machine.",
                            es: "Entiende la mentalidad de Git y domina el flujo básico de trabajo sin salir de tu máquina.",
                        },
                        slug: "local-environment",
                    },
                    {
                        title: {
                            en: "Branching & Remote Collaboration",
                            es: "Ramificaciones y Colaboración Remota",
                        },
                        desc: {
                            en: "Work in parallel with isolated branches and sync changes with remote platforms like GitHub, GitLab or Bitbucket.",
                            es: "Trabaja en paralelo con ramas aisladas y sincroniza tus cambios con plataformas remotas como GitHub, GitLab o Bitbucket.",
                        },
                        slug: "branching-collaboration",
                    },
                    {
                        title: {
                            en: "Advanced Control & Fixing Mistakes",
                            es: "Control Avanzado y Corrección de Errores",
                        },
                        desc: {
                            en: "Learn to solve common problems, safely travel back in time, and keep a clean history.",
                            es: "Aprende a solucionar problemas comunes, volver atrás en el tiempo de forma segura y mantener un historial limpio.",
                        },
                        slug: "advanced-control",
                    },
                    {
                        title: { en: "Teamwork on GitHub", es: "GitHub en equipo" },
                        desc: {
                            en: "Pull requests, reviews, forks, issues and protecting the main branch.",
                            es: "Pull requests, revisiones, forks, issues y protección de la rama principal.",
                        },
                        slug: "github-teamwork",
                        advanced: true,
                    },
                    {
                        title: { en: "Automation with GitHub Actions", es: "Automatización con GitHub Actions" },
                        desc: {
                            en: "Testing every pull request, handling secrets, versioning and publishing releases.",
                            es: "Probar cada pull request, manejar secretos, numerar versiones y publicar releases.",
                        },
                        slug: "github-actions",
                        advanced: true,
                    },
                ],
            },
            {
                title: "Node.js",
                desc: {
                    en: "Build fast, scalable backend applications and APIs using JavaScript on the server",
                    es: "Crea aplicaciones backend rápidas y escalables y APIs usando JavaScript en el servidor",
                },
                intro: {
                    en: "A JavaScript runtime built on Chrome's V8 engine for server-side development.",
                    es: "Un entorno de ejecución de JavaScript basado en el motor V8 de Chrome para el desarrollo del lado del servidor.",
                },
                theme: { color: "#339933" },
                slug: "node",
                icon: "/images/logos/language/nodejs-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 3, conceptualComplexity: 3, syntaxApi: 2, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 4, ecosystem: 5 },
                },
                prerequisites: [prereq.js],
                concepts: [
                    {
                        title: {
                            en: "Fundamentals & First Steps",
                            es: "Fundamentos y Primeros Pasos",
                        },
                        desc: {
                            en: "Understand what Node.js is, how its asynchronous architecture works internally, and master its core native modules.",
                            es: "Comprende qué es Node.js, cómo funciona internamente su arquitectura asíncrona y domina el uso de sus módulos nativos básicos.",
                        },
                        slug: "fundamentals",
                    },
                    {
                        title: {
                            en: "Building Applications & APIs",
                            es: "Desarrollo de Aplicaciones y APIs",
                        },
                        desc: {
                            en: "Move from theory to practice by building functional, robust, structured APIs connected to real data.",
                            es: "Pasa de la teoría a la práctica construyendo APIs funcionales, robustas, estructuradas y conectadas a datos.",
                        },
                        slug: "apis-and-apps",
                    },
                    {
                        title: {
                            en: "Advanced Concepts & Production",
                            es: "Conceptos Avanzados y Producción",
                        },
                        desc: {
                            en: "Scale the application, optimize CPU/memory performance, ensure security, and prepare it for production.",
                            es: "Escala la aplicación, optimiza el rendimiento de CPU/memoria, garantiza la seguridad y prepárala para producción.",
                        },
                        slug: "advanced-production",
                    },
                ],
            },
        ],
    },
    {
        category: { en: "Databases", es: "Bases de Datos" },
        items: [
            {
                title: "MySQL",
                desc: {
                    en: "Store, organize and query structured data using the world's most popular relational database",
                    es: "Almacena, organiza y consulta datos estructurados con la base de datos relacional más popular del mundo",
                },
                intro: {
                    en: "A relational database that organizes information in tables, like a set of linked spreadsheets.",
                    es: "Una base de datos relacional que organiza la información en tablas, como un conjunto de hojas de cálculo enlazadas.",
                },
                theme: { color: "#00758f" },
                slug: "mysql",
                icon: "/images/logos/language/mysql-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 2, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 5, syntaxApi: 3, debuggingTools: 5, architecturePractice: 5, ecosystem: 3 },
                },
                prerequisites: [prereq.none],
                concepts: [
                    {
                        title: {
                            en: "Fundamentals & Relational Design",
                            es: "Fundamentos y Diseño Relacional",
                        },
                        desc: {
                            en: "Understand the relational model, structure tables with normalized schemas, and run basic data queries.",
                            es: "Entiende el modelo relacional, estructura tablas mediante esquemas normalizados y realiza consultas básicas de manipulación de datos.",
                        },
                        slug: "fundamentals-relational-design",
                    },
                    {
                        title: {
                            en: "Advanced Queries & Operations",
                            es: "Consultas Avanzadas y Operativa",
                        },
                        desc: {
                            en: "Master complex data retrieval, ensure relational integrity, and automate logic inside the database engine.",
                            es: "Domina la extracción compleja de información, asegura la integridad relacional y automatiza lógica dentro del motor de base de datos.",
                        },
                        slug: "advanced-queries",
                    },
                    {
                        title: {
                            en: "Optimization, Security & Production",
                            es: "Optimización, Seguridad y Producción",
                        },
                        desc: {
                            en: "Speed up slow queries, manage users and permissions, and prepare a database for real-world production use.",
                            es: "Acelera consultas lentas, gestiona usuarios y permisos, y prepara una base de datos para un entorno real de producción.",
                        },
                        slug: "optimization-security-production",
                    },
                ],
            },
            {
                title: "MongoDB",
                desc: {
                    en: "Store flexible, JSON-like data and scale applications with the leading NoSQL document database",
                    es: "Almacena datos flexibles en formato JSON y escala aplicaciones con la base de datos NoSQL documental líder",
                },
                intro: {
                    en: "A document-oriented NoSQL database that stores data as flexible, JSON-like records.",
                    es: "Una base de datos NoSQL orientada a documentos que almacena la información en registros flexibles, similares a JSON.",
                },
                theme: { color: "#47a248" },
                slug: "mongodb",
                icon: "/images/logos/language/mongodb-logo.svg",
                difficulty: {
                    initiation: { prerequisites: 2, conceptualComplexity: 4, syntaxApi: 2, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
                    mastery: { prerequisites: 3, conceptualComplexity: 5, syntaxApi: 3, debuggingTools: 5, architecturePractice: 5, ecosystem: 3 },
                },
                prerequisites: [prereq.none],
                concepts: [
                    {
                        title: {
                            en: "Fundamentals & the Document Model",
                            es: "Fundamentos y Modelo Documental",
                        },
                        desc: {
                            en: "Understand the schema-less document paradigm and learn to model data around access patterns rather than normalization.",
                            es: "Comprende el paradigma de documentos sin esquema estricto y aprende a modelar datos priorizando patrones de acceso sobre normalización.",
                        },
                        slug: "fundamentals-document-model",
                    },
                    {
                        title: {
                            en: "Advanced Queries & Aggregation",
                            es: "Consultas Avanzadas y Agregación",
                        },
                        desc: {
                            en: "Process and transform large volumes of data through advanced aggregation pipelines and speed up searches with proper indexing.",
                            es: "Procesa y transforma grandes volúmenes de datos mediante tuberías de agregación avanzadas y optimiza búsquedas con indexación adecuada.",
                        },
                        slug: "advanced-queries-aggregation",
                    },
                    {
                        title: {
                            en: "Scalability, Security & Production",
                            es: "Escalabilidad, Seguridad y Producción",
                        },
                        desc: {
                            en: "Scale a database horizontally, secure access to it, and deploy it reliably to the cloud.",
                            es: "Escala una base de datos de forma horizontal, protege el acceso a ella y despliégala de forma fiable en la nube.",
                        },
                        slug: "scalability-security-production",
                    },
                ],
            },
        ],
    },
];
