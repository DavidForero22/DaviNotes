import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { transformWithEsbuild } from "vite";
import type { APIRoute } from "astro";
import { VENDOR_FILES } from "../../data/vendor";

/** Serves the libraries of data/vendor.ts. They are only requested when an example needs them. */
export function getStaticPaths() {
	return Object.keys(VENDOR_FILES).map((file) => ({ params: { file } }));
}

export const GET: APIRoute = async ({ params }) => {
	const source = join(process.cwd(), "node_modules", VENDOR_FILES[params.file!]);
	let code = await readFile(source, "utf8");

	if (source.includes(".min.")) {
		// its source map is not served
		code = code.replace(/\/[/*]# sourceMappingURL=.*$/m, "");
	} else {
		// keeps the copyright notice required by the license
		({ code } = await transformWithEsbuild(code, source, { minify: true, legalComments: "inline" }));
	}

	const type = source.endsWith(".css") ? "text/css" : "text/javascript";
	return new Response(code, { headers: { "Content-Type": `${type}; charset=utf-8` } });
};
