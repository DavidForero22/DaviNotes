/**
 * Generates every icon and the social preview image of the site from the master files in
 * `assets-src/`, into `public/`:
 *
 *   icon.svg           -> favicon.svg, favicon.ico (16/32/48), icon-192.png, icon-512.png
 *   icon-maskable.svg  -> icon-maskable-512.png, apple-touch-icon.png (180)
 *   og-image.svg       -> og-image.png (1200x630)
 *
 * To change the design, edit the SVG masters and run: npm run generate:icons
 * See docs/favicon-guide.md for the full list of files and their purpose.
 */
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const SRC = "assets-src";
const OUT = "public";

const png = (file, size, out, options = {}) =>
	sharp(readFileSync(`${SRC}/${file}`), { density: 384 })
		.resize(size, options.height ?? size)
		.flatten(options.opaque ? { background: "#13151a" } : false)
		.png()
		.toFile(`${OUT}/${out}`);

/** Builds an .ico container holding PNG images (supported by every current browser). */
async function buildIco(file, sizes, out) {
	const images = await Promise.all(
		sizes.map((size) => sharp(readFileSync(`${SRC}/${file}`), { density: 384 }).resize(size, size).png().toBuffer()),
	);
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

copyFileSync(`${SRC}/icon.svg`, `${OUT}/favicon.svg`);
await buildIco("icon.svg", [16, 32, 48], "favicon.ico");
await png("icon.svg", 192, "icon-192.png");
await png("icon.svg", 512, "icon-512.png");
// iOS and maskable icons must not contain transparency
await png("icon-maskable.svg", 512, "icon-maskable-512.png", { opaque: true });
await png("icon-maskable.svg", 180, "apple-touch-icon.png", { opaque: true });
await png("og-image.svg", 1200, "og-image.png", { height: 630 });

console.log("✓ Icons and social image generated in public/");
