import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { signatureDocument } from "../src/signature/render.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const PAGES = [
	["signature-generator/index.html", "en"],
	["es/generador-de-firmas/index.html", "es"],
];

export function generateSignaturePages(targetRoot = root) {
	return PAGES.map(([rel, lang]) => {
		const file = join(targetRoot, rel);
		mkdirSync(dirname(file), { recursive: true });
		const html = signatureDocument(lang);
		writeFileSync(file, html.endsWith("\n") ? html : `${html}\n`);
		return file;
	});
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) console.log(generateSignaturePages());
