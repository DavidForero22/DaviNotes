/**
 * Scans the built site (`dist/`) for resources loaded from another domain
 * (scripts, styles, images, iframes, fonts, @import, url(), fetch...).
 * Plain links (<a href>) are ignored: they are navigation, not transfers.
 *
 * Usage: npm run build && npm run check:third-party
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
if (!existsSync(DIST)) {
	console.error("dist/ not found. Run `npm run build` first.");
	process.exit(2);
}

const findings = new Map();
const report = (kind, url, file) => {
	const key = `${kind} ${url}`;
	if (!findings.has(key)) findings.set(key, new Set());
	findings.get(key).add(file);
};

const walk = (dir) => {
	for (const entry of readdirSync(dir)) {
		const path = join(dir, entry);
		if (statSync(path).isDirectory()) walk(path);
		else if (/\.(html|css|js|svg)$/.test(entry)) scan(path);
	}
};

const scan = (file) => {
	// Code samples shown in the guides are text, not real requests
	const text = readFileSync(file, "utf8")
		.replace(/<pre[\s\S]*?<\/pre>/g, "")
		.replace(/<code[\s\S]*?<\/code>/g, "");

	for (const tag of text.matchAll(/<(link|script|img|iframe|source|video|audio|embed|object|use|image)\b[^>]*>/g)) {
		const [html, name] = tag;
		if (name === "link" && /rel="(alternate|canonical)"/.test(html)) continue;
		const url = html.match(/\s(?:src|href|data|xlink:href)=["'](https?:\/\/[^"']+)/)?.[1];
		if (url) report(name, url, file);
	}
	for (const m of text.matchAll(/url\(\s*["']?(https?:\/\/[^)"']+)/g)) report("css-url", m[1], file);
	for (const m of text.matchAll(/@import\s+(?:url\()?["']?(https?:\/\/[^)"';]+)/g)) report("@import", m[1], file);
	for (const m of text.matchAll(/(?:fetch|sendBeacon|WebSocket)\(\s*["'`](https?:\/\/[^"'`]+)/g)) report("request", m[1], file);
};

walk(DIST);

if (findings.size === 0) {
	console.log("✓ No third-party resources found in dist/.");
} else {
	console.error("✗ Third-party resources found:");
	for (const [key, files] of findings) console.error(`  ${key}  (${files.size} file${files.size > 1 ? "s" : ""})`);
	console.error("Review them against docs/legal-pending.md (PRIV-08) before releasing.");
	process.exit(1);
}
