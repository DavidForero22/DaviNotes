import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Every guide lives in `src/content/docs/<locale>/<technology>/<page>.md`.
 * The entry id mirrors that path (e.g. "es/java/basic-syntax"), which lets the
 * router find the translation of a page just by swapping the locale prefix.
 */
const docs = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
	schema: z.object({
		title: z.string(),
		/** Optional meta description. When missing, it is taken from the first paragraph of the guide. */
		description: z.string().optional(),
	}),
});

export const collections = { docs };
