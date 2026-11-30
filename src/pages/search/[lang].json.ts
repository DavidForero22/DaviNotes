import type { APIRoute } from "astro";
import type { Lang } from "../../i18n/ui";
import { langs } from "../../i18n/utils";
import { buildSearchIndex } from "../../utils/search";

/**
 * Search index of each language of the site, written as a static file (/search/en.json).
 * The browser only downloads it when somebody uses the search.
 */
export const getStaticPaths = () => langs.map((lang) => ({ params: { lang } }));

export const GET: APIRoute = async ({ params }) =>
	new Response(JSON.stringify(await buildSearchIndex(params.lang as Lang)), {
		headers: { "Content-Type": "application/json" },
	});
