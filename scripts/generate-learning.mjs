import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { learningEn, learningEs } from "../src/learning/content.js";
import { buildAllLearningPages } from "../src/learning/render.js";

const defaultRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Writes /learning and /es/aprendizaje from the locale bundles. Does not touch /es/index.html. */
export function generateLearningPages(root = defaultRoot) {
	const pages = buildAllLearningPages([learningEn, learningEs]);
	const roots = [join(root, "learning"), join(root, "es", "aprendizaje")];
	for (const dir of roots) {
		if (existsSync(dir)) rmSync(dir, { recursive: true, force: true });
	}
	for (const [rel, html] of Object.entries(pages)) {
		const abs = join(root, rel);
		const allowed = roots.some((dir) => {
			const prefix = dir.endsWith(sep) ? dir : dir + sep;
			return abs.startsWith(prefix);
		});
		if (!allowed) throw new Error(`Refusing to write outside learning locales: ${rel}`);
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
