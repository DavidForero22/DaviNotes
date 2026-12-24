import type { Concept } from "./languages";
import type { DifficultyRating } from "./difficulty";
import type { Localized } from "../i18n/ui";

/**
 * Represents a framework or major library built on top of a language (e.g. Laravel on PHP).
 * Frameworks are modeled separately from `LanguageItem` so new ones can be added without
 * growing `languages.ts`. Each one links back to its parent language through `language`.
 */
export interface Framework {
    /** Slug of the parent `LanguageItem` this framework belongs to, e.g. "php". */
    language: string;
    /** Display name of the framework, e.g. "Laravel". Not localized: framework names are proper nouns. */
    name: string;
    /** Short text shown on the collapsed framework row. */
    desc: Localized;
    /** Same difficulty rating languages use (see `docs/difficulty-system.md`). */
    difficulty: DifficultyRating;
    /** URL segment of the framework, nested under its language: "laravel" -> /php/laravel */
    slug: string;
    icon: string;
    /** List of documentation topics. Reuses the same `Concept` shape languages use for their own topics. */
    concepts: Concept[];
}

/**
 * Every framework available on the site, across every language. A language with no entries
 * here simply shows no "Frameworks" section and no "discover frameworks" prompt on its last guide.
 */
export const frameworks: Framework[] = [
    {
        language: "php",
        name: "Laravel",
        desc: {
            en: "The most popular PHP framework, for building elegant, full-featured web applications fast.",
            es: "El framework de PHP más popular, para crear aplicaciones web elegantes y completas con rapidez.",
        },
        difficulty: {
            initiation: { prerequisites: 4, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 3, ecosystem: 3 },
            mastery: { prerequisites: 4, conceptualComplexity: 4, syntaxApi: 4, debuggingTools: 4, architecturePractice: 4, ecosystem: 4 },
        },
        icon: "/images/logos/framework/laravel-logo.svg",
        slug: "laravel",
        concepts: [
            {
                title: {
                    en: "Fundamentals & MVC Architecture",
                    es: "Fundamentos y Arquitectura MVC",
                },
                desc: {
                    en: "Understand Laravel's workflow, the MVC pattern, and building dynamic interfaces with Blade.",
                    es: "Comprende el flujo de trabajo de Laravel, el patrón MVC y la creación de interfaces dinámicas con Blade.",
                },
                slug: "fundamentals-mvc-architecture",
            },
            {
                title: {
                    en: "Database, Eloquent & Business Logic",
                    es: "Base de Datos, Eloquent y Lógica",
                },
                desc: {
                    en: "Master data persistence without raw SQL, ensure data integrity, and apply robust business logic.",
                    es: "Domina la persistencia de datos sin escribir SQL puro, asegura la integridad de la información y aplica lógica de negocio robusta.",
                },
                slug: "database-eloquent-logic",
            },
            {
                title: {
                    en: "Ecosystem, APIs & Advanced Level",
                    es: "Ecosistema, APIs y Nivel Avanzado",
                },
                desc: {
                    en: "Prepare the application for the real world, connect it to modern frontends, and use Laravel's official ecosystem.",
                    es: "Prepara la aplicación para el mundo real, comunícala con frontends modernos e integra el ecosistema oficial de Laravel.",
                },
                slug: "ecosystem-apis-advanced",
            },
        ],
    },
    {
        language: "css",
        name: "Tailwind CSS",
        desc: {
            en: "A utility-first CSS framework: you build your design with small classes, right in the HTML.",
            es: "Un framework de CSS de utilidades: montas tu diseño con clases pequeñas, directamente en el HTML.",
        },
        difficulty: {
            initiation: { prerequisites: 3, conceptualComplexity: 2, syntaxApi: 3, debuggingTools: 2, architecturePractice: 2, ecosystem: 2 },
            mastery: { prerequisites: 3, conceptualComplexity: 3, syntaxApi: 4, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
        },
        icon: "/images/logos/framework/tailwind-logo.svg",
        slug: "tailwind",
        concepts: [
            {
                title: { en: "Fundamentals & Utility Classes", es: "Fundamentos y Clases de Utilidad" },
                desc: {
                    en: "Install Tailwind and style with its classes: spacing, colors, text and custom values.",
                    es: "Instala Tailwind y da estilo con sus clases: espacios, colores, texto y valores a medida.",
                },
                slug: "fundamentals",
            },
            {
                title: { en: "Layout, Responsive Design & States", es: "Maquetación, Diseño Adaptable y Estados" },
                desc: {
                    en: "Flexbox and grid, breakpoints, container queries, hover, focus and dark mode.",
                    es: "Flexbox y grid, puntos de corte, container queries, hover, foco y modo oscuro.",
                },
                slug: "layout-states",
            },
            {
                title: { en: "Customization & Production", es: "Personalización y Producción" },
                desc: {
                    en: "Your own theme, reusable classes, the production build and what changed since version 3.",
                    es: "Tu propio tema, clases reutilizables, la versión final y qué cambió desde la versión 3.",
                },
                slug: "customization",
            },
        ],
    },
    {
        language: "css",
        name: "Bootstrap",
        desc: {
            en: "A CSS framework with ready-made components and a grid, to build responsive pages quickly.",
            es: "Un framework de CSS con componentes ya diseñados y una rejilla, para montar rápido páginas adaptables.",
        },
        difficulty: {
            initiation: { prerequisites: 2, conceptualComplexity: 2, syntaxApi: 3, debuggingTools: 2, architecturePractice: 2, ecosystem: 2 },
            mastery: { prerequisites: 3, conceptualComplexity: 2, syntaxApi: 4, debuggingTools: 3, architecturePractice: 3, ecosystem: 3 },
        },
        icon: "/images/logos/framework/bootstrap-logo.svg",
        slug: "bootstrap",
        concepts: [
            {
                title: { en: "Fundamentals & Grid", es: "Fundamentos y Rejilla" },
                desc: {
                    en: "Install Bootstrap, lay out pages with containers and the 12 column grid, and use utilities.",
                    es: "Instala Bootstrap, maqueta con contenedores y la rejilla de 12 columnas, y usa utilidades.",
                },
                slug: "fundamentals",
            },
            {
                title: { en: "Components", es: "Componentes" },
                desc: {
                    en: "Buttons, cards, forms, the navigation bar, dropdowns and modal windows.",
                    es: "Botones, tarjetas, formularios, barra de navegación, desplegables y ventanas modales.",
                },
                slug: "components",
            },
            {
                title: { en: "Customization", es: "Personalización" },
                desc: {
                    en: "Color modes, CSS variables, Sass and what changed since version 4.",
                    es: "Modos de color, variables CSS, Sass y qué cambió desde la versión 4.",
                },
                slug: "customization",
            },
        ],
    },
];
