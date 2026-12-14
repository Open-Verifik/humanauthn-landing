import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { digitalIdDocument } from "../src/products/digitalIdPage.js";
import { faceDocument } from "../src/products/facePage.js";
import { passwordlessDocument } from "../src/products/passwordlessPage.js";
import { ssoDocument } from "../src/products/ssoPage.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const PAGES = [
	["products/passwordless-login/index.html", passwordlessDocument],
	["products/passwordless-sso/index.html", ssoDocument],
	["products/face-authentication/index.html", faceDocument],
	["products/digital-id-platform/index.html", digitalIdDocument],
];

export function generateProductPage(targetRoot = root) {
	return PAGES.map(([rel, render]) => {
		const file = join(targetRoot, rel);
		mkdirSync(dirname(file), { recursive: true });
		const html = render();
		writeFileSync(file, html.endsWith("\n") ? html : `${html}\n`);
		return file;
	});
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	console.log(generateProductPage());
}
