import { test } from "node:test";
import assert from "node:assert/strict";
import { inlineSiteImages } from "../src/utils/site-images.ts";

const load = async (path: string) => `data:${path.split("/").pop()}`;

test("writes this site's images into the preview, wherever they are named", async () => {
    const code = `<img src="/images/a.svg"><source srcset="/images/a.svg 1x, /images/b.png 2x">
        <style>div { background: url(/images/c.webp); }</style>`;
    assert.equal(
        await inlineSiteImages(code, load),
        `<img src="data:a.svg"><source srcset="data:a.svg 1x, data:b.png 2x">
        <style>div { background: url(data:c.webp); }</style>`,
    );
});

test("leaves other addresses and file names alone", async () => {
    const code = `<img src="https://example.com/images/a.svg"><img src="photo.jpg">`;
    assert.equal(await inlineSiteImages(code, load), code);
});
