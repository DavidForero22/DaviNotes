// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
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
});
