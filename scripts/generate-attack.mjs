import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { attackDocument } from "../src/attack/render.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const PAGES = [
	["under-attack/index.html", "en"],
	["es/bajo-ataque/index.html", "es"],
];

export function generateAttackPages(targetRoot = root) {
	return PAGES.map(([rel, lang]) => {
		const file = join(targetRoot, rel);
		mkdirSync(dirname(file), { recursive: true });
		const html = attackDocument(lang);
		writeFileSync(file, html.endsWith("\n") ? html : `${html}\n`);
		return file;
	});
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) console.log(generateAttackPages());
