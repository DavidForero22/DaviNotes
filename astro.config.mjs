// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { codeExamples } from './src/utils/code-examples.mjs';
import { notes } from './src/utils/notes.mjs';
import { liveExamples } from './src/utils/live-examples.mjs';
import { tailwindExamples } from './src/utils/tailwind-examples.mjs';

// https://astro.build/config
export default defineConfig({
	/** Production URL: used for canonical links, hreflang, Open Graph and the sitemap. */
	site: 'https://davinotes.vercel.app',

	/**
	 * One URL per page, without trailing slash or extension (/technologies/java/oop).
	 * Keep in sync with `cleanUrls` and `trailingSlash` in vercel.json.
	 */
	trailingSlash: 'never',
	build: { format: 'file' },

	/**
	 * High contrast theme so code comments reach 4.5:1 (WCAG 1.4.3). The transformer turns the
	 * ❌ / ✅ comments of the guides into tinted wrong and correct cases. The plugin gives the
	 * "Error habitual", "Nota", "Consejo"… paragraphs their own heading. A second transformer marks
	 * the blocks that can be run (```html live, ```js three…) and Tailwind gets the CSS of its own.
	 */
	markdown: {
		rehypePlugins: [notes, tailwindExamples],
		shikiConfig: { theme: 'github-dark-high-contrast', transformers: [codeExamples(), liveExamples()] },
	},

	/**
	 * English is served without a prefix (/technologies/java/oop), while the other
	 * languages live under their own folder (/es/technologies/java/oop).
	 */
	i18n: {
		locales: ['en', 'es'],
		defaultLocale: 'en',
		routing: {
			prefixDefaultLocale: false,
		},
	},

	integrations: [
		sitemap({
			i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
			filter: (page) => !page.includes('/404'),
		}),
	],
});
