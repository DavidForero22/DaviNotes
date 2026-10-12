// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	/** Production URL: used for canonical links, hreflang, Open Graph and the sitemap. */
	site: 'https://davinotes.vercel.app',

	/**
	 * One URL per page, without trailing slash or extension (/java/oop).
	 * Keep in sync with `cleanUrls` and `trailingSlash` in vercel.json.
	 */
	trailingSlash: 'never',
	build: { format: 'file' },

	/** High contrast theme so code comments reach 4.5:1 (WCAG 1.4.3). */
	markdown: {
		shikiConfig: { theme: 'github-dark-high-contrast' },
	},

	/**
	 * English is served without a prefix (/java/oop), while the other
	 * languages live under their own folder (/es/java/oop).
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
