/**
 * Live previews are sandboxed frames without an origin of their own, so browsers may stop them from
 * loading this site's files. The guide loads the images itself and writes them into the preview.
 */
const SITE_IMAGE = /(?<=["'(\s,])\/images\/[\w./-]+\.(?:svg|png|jpe?g|webp|avif|gif)\b/g;

/** Replaces every image of this site named in `code` with what `load` returns for its path. */
export async function inlineSiteImages(code: string, load: (path: string) => Promise<string>): Promise<string> {
    const paths = [...new Set(code.match(SITE_IMAGE))];
    if (paths.length === 0) return code;

    const loaded = new Map(await Promise.all(paths.map(async (path) => [path, await load(path)] as const)));
    return code.replace(SITE_IMAGE, (path) => loaded.get(path)!);
}
