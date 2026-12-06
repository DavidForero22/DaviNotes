import type { Localized } from "../i18n/ui";

/**
 * Version history shown on the "Learn more" page, newest first.
 * Keep each entry short: the important steps, not every change.
 *
 * To publish a new version, add it at the top. A version still being developed has no `date`:
 * set it (as "YYYY-MM-DD") when it is released.
 */
export interface Release {
	version: string;
	/** Release date as "YYYY-MM-DD". Missing while the version is in development. */
	date?: string;
	/** One sentence that says what the version is about. */
	intro: Localized;
	changes: Localized[];
}

/** A major version ends in ".0" and is not a 0.x one: it is the one that marks a stage of the project. */
export function isMajorVersion(version: string): boolean {
	return version.endsWith(".0") && !version.startsWith("0.");
}

export const changelog: Release[] = [
	{
		version: "2.0",
		date: "2026-12-06",
		intro: {
			en: "A redesign of the whole site: new navigation and home page, fewer cards and animations, new typography and a difficulty system with two dimensions and a breakdown.",
			es: "Rediseño de toda la web: navegación y portada nuevas, menos tarjetas y animaciones, nuevas tipografías y un sistema de dificultad con dos dimensiones y desglose.",
		},
		changes: [
			{
				en: "New difficulty system: Getting started and Mastery, with an expandable breakdown",
				es: "Nuevo sistema de dificultad: Iniciación y Dominio, con desglose desplegable",
			},
			{
				en: "Simpler navigation, a new home page and a page of its own for all the languages and tools",
				es: "Navegación simplificada, portada nueva y una página propia para todos los lenguajes y herramientas",
			},
			{
				en: "Fewer cards and animations everywhere, and new typography and lesson format",
				es: "Menos tarjetas y animaciones por todo el sitio, y nuevas tipografías y formato de lección",
			},
			{
				en: "Technologies now live under /technologies",
				es: "Las tecnologías pasan a colgar de /technologies",
			},
			{
				en: "Back button, wider content, page transitions and a new footer",
				es: "Botón de volver atrás, contenido más ancho, transiciones entre páginas y footer nuevo",
			},
		],
	},
	{
		version: "1.1",
		date: "2026-10-12",
		intro: {
			en: "A full pass on accessibility and SEO, with new icons and the legal aspects reviewed.",
			es: "Una pasada completa de accesibilidad y SEO, con iconos nuevos y los aspectos legales revisados.",
		},
		changes: [
			{
				en: "Accessibility: contrast, reflow, images, HTML semantics and keyboard use",
				es: "Accesibilidad: contraste, reflujo, imágenes, semántica HTML y uso con teclado",
			},
			{ en: "SEO improvements", es: "Mejoras de SEO" },
			{ en: "New icons", es: "Iconos nuevos" },
			{ en: "Licenses and legal notes reviewed", es: "Licencias y avisos legales revisados" },
		],
	},
	{
		version: "1.0",
		date: "2026-09-29",
		intro: {
			en: "The first complete version: the site becomes multilingual, with search, help, frameworks and new guides, and its scope is set to Spanish and English.",
			es: "La primera versión completa: el sitio pasa a ser multidioma, con buscador, ayuda, frameworks y nuevas guías, y el alcance queda fijado en español e inglés.",
		},
		changes: [
			{
				en: "Translations of the whole site and a review of all the content",
				es: "Traducciones de todo el sitio y revisión de todo el contenido",
			},
			{ en: "Site search and help window", es: "Buscador y ventana de ayuda" },
			{ en: "Previous and next lesson buttons", es: "Botones de lección anterior y siguiente" },
			{ en: "New guides: Node.js, MySQL and MongoDB", es: "Guías nuevas: Node.js, MySQL y MongoDB" },
			{
				en: "Frameworks inside each language, starting with Laravel, and SVG logos",
				es: "Frameworks dentro de cada lenguaje, empezando por Laravel, y logotipos SVG",
			},
			{
				en: "French is removed: the site stays in Spanish and English",
				es: "Se retira el francés: el sitio queda en español e inglés",
			},
		],
	},
	{
		version: "0.2",
		date: "2026-01-03",
		intro: {
			en: "HTML and PHP join the notes, along with mobile navigation and a 404 page; the project is also documented and licensed.",
			es: "Se suman HTML y PHP, la navegación móvil y la página 404; además, el proyecto se documenta y se licencia.",
		},
		changes: [
			{ en: "HTML and PHP guides, with their installation", es: "Guías de HTML y PHP, con su instalación" },
			{ en: "Responsive sidebar with a mobile menu", es: "Barra lateral responsive con menú móvil" },
			{ en: "Custom 404 page", es: "Página 404 personalizada" },
			{
				en: "Full README and licenses: MIT for the code and CC BY-NC 4.0 for the content",
				es: "README completo y licencias: MIT para el código y CC BY-NC 4.0 para el contenido",
			},
		],
	},
	{
		version: "0.1",
		date: "2025-12-30",
		intro: {
			en: "The first skeleton: an Astro project with a sidebar and the first guides for Java, Python, Astro and React.",
			es: "El primer esqueleto: un proyecto Astro con barra lateral y las primeras guías de Java, Python, Astro y React.",
		},
		changes: [
			{
				en: "Astro project with a sidebar, a documentation layout and a page for each language",
				es: "Proyecto Astro con barra lateral, diseño de documentación y una página por lenguaje",
			},
			{
				en: "First guides: Java, Python, Astro and React",
				es: "Primeras guías: Java, Python, Astro y React",
			},
			{
				en: "Installation guides, difficulty and prerequisites box, and breadcrumbs",
				es: "Guías de instalación, caja de dificultad y requisitos, y migas de pan",
			},
		],
	},
];
