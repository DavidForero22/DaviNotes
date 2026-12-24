import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { transformWithEsbuild } from "vite";
import type { APIRoute } from "astro";

/**
 * Serves Three.js from this site, so the 3D examples load nothing from another domain. The files come
 * from the installed package (its version is the one in `package-lock.json`) and are only requested
 * when a visitor runs an example. Add an addon here before an example imports it.
 */
const FILES: Record<string, string> = {
	"three.module.js": "build/three.module.js",
	"three.core.js": "build/three.core.js",
	"addons/controls/OrbitControls.js": "examples/jsm/controls/OrbitControls.js",
};

export function getStaticPaths() {
	return Object.keys(FILES).map((file) => ({ params: { file } }));
}

export const GET: APIRoute = async ({ params }) => {
	const source = join(process.cwd(), "node_modules", "three", FILES[params.file!]);
	const { code } = await transformWithEsbuild(await readFile(source, "utf8"), source, {
		minify: true,
		// keeps the copyright notice required by the MIT license
		legalComments: "inline",
	});

	return new Response(code, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
};
