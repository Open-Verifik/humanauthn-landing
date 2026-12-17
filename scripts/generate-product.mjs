import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ciamDocument } from "../src/products/ciamPage.js";
import { digitalIdDocument } from "../src/products/digitalIdPage.js";
import { encryptionDocument } from "../src/products/encryptionPage.js";
import { faceDocument } from "../src/products/facePage.js";
import { passwordlessDocument } from "../src/products/passwordlessPage.js";
import { pkiDocument } from "../src/products/pkiPage.js";
import { ssoDocument } from "../src/products/ssoPage.js";
import { vcDocument } from "../src/products/vcPage.js";
import { ciamDocumentEs } from "../src/products/es/ciamPage.js";
import { digitalIdDocumentEs } from "../src/products/es/digitalIdPage.js";
import { encryptionDocumentEs } from "../src/products/es/encryptionPage.js";
import { faceDocumentEs } from "../src/products/es/facePage.js";
import { passwordlessDocumentEs } from "../src/products/es/passwordlessPage.js";
import { pkiDocumentEs } from "../src/products/es/pkiPage.js";
import { ssoDocumentEs } from "../src/products/es/ssoPage.js";
import { vcDocumentEs } from "../src/products/es/vcPage.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const PAGES = [
	["products/passwordless-login/index.html", passwordlessDocument],
	["products/passwordless-sso/index.html", ssoDocument],
	["products/face-authentication/index.html", faceDocument],
	["products/digital-id-platform/index.html", digitalIdDocument],
	["products/verifiable-credentials/index.html", vcDocument],
	["solutions/customer-iam/index.html", ciamDocument],
	["products/data-encryption/index.html", encryptionDocument],
	["products/public-key-infrastructure/index.html", pkiDocument],
	["es/products/passwordless-login/index.html", passwordlessDocumentEs],
	["es/products/passwordless-sso/index.html", ssoDocumentEs],
	["es/products/face-authentication/index.html", faceDocumentEs],
	["es/products/digital-id-platform/index.html", digitalIdDocumentEs],
	["es/products/verifiable-credentials/index.html", vcDocumentEs],
	["es/solutions/customer-iam/index.html", ciamDocumentEs],
	["es/products/data-encryption/index.html", encryptionDocumentEs],
	["es/products/public-key-infrastructure/index.html", pkiDocumentEs],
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
