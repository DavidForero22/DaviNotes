/**
 * Generates every icon and the social preview image of the site from the master files in
 * `assets-src/`, into `public/`:
 *
 *   icon-small.svg  -> favicon.svg, favicon.ico (16/32/48)   simplified, for tiny sizes
 *   icon.svg        -> icon-192.png, icon-512.png             full logo, transparent background
 *   icon.svg        -> icon-maskable-512.png, apple-touch-icon.png (180)
 *                      the full logo centered on a violet, opaque background
 *   og-image.svg    -> og-image.png (1200x630)
 *
 * To change the design, edit the SVG masters and run: npm run generate:icons
 * See docs/favicon-guide.md for the full list of files and their purpose.
 */
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const SRC = "assets-src";
const OUT = "public";

/** Background of the maskable and Apple icons (the site's accent violet). */
const BACKGROUND = "#a78bfa";

/** Rasterizes an SVG master at a square size (or at width x height) keeping transparency. */
const render = (file, width, height = width) =>
	sharp(readFileSync(`${SRC}/${file}`), { density: 384 })
		.resize(width, height, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toBuffer();

const png = async (file, size, out, height = size) => writeFileSync(`${OUT}/${out}`, await render(file, size, height));

/**
 * Full-bleed, opaque icon: the logo is centered on a solid background and sized so that all of
 * it stays inside the central safe zone (`logoRatio` of the canvas) that Android/iOS never crop.
 */
async function onBackground(file, size, out, logoRatio) {
	const logo = await render(file, Math.round(size * logoRatio));
	await sharp({ create: { width: size, height: size, channels: 3, background: BACKGROUND } })
		.composite([{ input: logo, gravity: "center" }])
		.removeAlpha()
		.png()
		.toFile(`${OUT}/${out}`);
}

/** Builds an .ico container holding PNG images (supported by every current browser). */
async function buildIco(file, sizes, out) {
	const images = await Promise.all(sizes.map((size) => render(file, size)));
	const header = Buffer.alloc(6);
	header.writeUInt16LE(0, 0); // reserved
	header.writeUInt16LE(1, 2); // type: icon
	header.writeUInt16LE(images.length, 4);

	let offset = 6 + images.length * 16;
	const entries = images.map((data, index) => {
		const entry = Buffer.alloc(16);
		entry.writeUInt8(sizes[index] === 256 ? 0 : sizes[index], 0);
		entry.writeUInt8(sizes[index] === 256 ? 0 : sizes[index], 1);
		entry.writeUInt16LE(1, 4); // color planes
		entry.writeUInt16LE(32, 6); // bits per pixel
		entry.writeUInt32LE(data.length, 8);
		entry.writeUInt32LE(offset, 12);
		offset += data.length;
		return entry;
	});

	writeFileSync(`${OUT}/${out}`, Buffer.concat([header, ...entries, ...images]));
}

copyFileSync(`${SRC}/icon-small.svg`, `${OUT}/favicon.svg`);
await buildIco("icon-small.svg", [16, 32, 48], "favicon.ico");
await png("icon.svg", 192, "icon-192.png");
await png("icon.svg", 512, "icon-512.png");
await onBackground("icon.svg", 512, "icon-maskable-512.png", 0.6); // inside the 80% safe circle
await onBackground("icon.svg", 180, "apple-touch-icon.png", 0.72); // iOS rounds the corners itself
await png("og-image.svg", 1200, "og-image.png", 630);

console.log("✓ Icons and social image generated in public/");
