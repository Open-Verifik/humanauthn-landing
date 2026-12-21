import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { blogPages } from "../src/blog/render.js";

const defaultRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

export function generateBlogPages(root = defaultRoot) {
	const pages = blogPages();
	for (const [rel, html] of Object.entries(pages)) {
		const abs = join(root, rel);
		mkdirSync(dirname(abs), { recursive: true });
		writeFileSync(abs, html.endsWith("\n") ? html : `${html}\n`);
	}
	return Object.keys(pages).length;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	console.log(`Wrote ${generateBlogPages()} blog pages`);
}
