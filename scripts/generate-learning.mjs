import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLearningPages } from "../src/learning/render.js";

const defaultRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Writes /learning/**\/index.html from src/learning/content.js. */
export function generateLearningPages(root = defaultRoot) {
	const pages = buildLearningPages();
	const learningRoot = join(root, "learning");
	const prefix = learningRoot.endsWith(sep) ? learningRoot : learningRoot + sep;
	if (existsSync(learningRoot)) rmSync(learningRoot, { recursive: true, force: true });
	for (const [rel, html] of Object.entries(pages)) {
		const abs = join(root, rel);
		if (!abs.startsWith(prefix)) throw new Error(`Refusing to write outside learning/: ${rel}`);
		mkdirSync(dirname(abs), { recursive: true });
		writeFileSync(abs, html.endsWith("\n") ? html : `${html}\n`);
	}
	return Object.keys(pages).length;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	const count = generateLearningPages();
	console.log(`Wrote ${count} learning pages`);
}
