import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { passwordlessDocument } from "../src/products/passwordlessPage.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export function generateProductPage(targetRoot = root) {
	const file = join(targetRoot, "products", "passwordless-login", "index.html");
	mkdirSync(dirname(file), { recursive: true });
	const html = passwordlessDocument();
	writeFileSync(file, html.endsWith("\n") ? html : `${html}\n`);
	return file;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	console.log(generateProductPage());
}
