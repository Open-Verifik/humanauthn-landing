import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCompanyBreaches } from "../src/company-breach/companies.js";
import { companyBreachDocument } from "../src/company-breach/render.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function write(file, contents) {
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, contents.endsWith("\n") ? contents : `${contents}\n`);
}

export function generateCompanyBreachPages(targetRoot = root) {
	const companies = loadCompanyBreaches();
	if (!companies.length) throw new Error("No company breach data files found");
	const files = [];
	for (const company of companies) {
		if (!company.slug || !company.paths?.en || !company.paths?.es || !company.en || !company.es) {
			throw new Error(`Incomplete company breach data: ${company.slug || "unknown"}`);
		}
		for (const lang of ["en", "es"]) {
			const rel = `${company.paths[lang].replace(/^\//, "").replace(/\/$/, "")}/index.html`;
			const file = join(targetRoot, rel);
			write(file, companyBreachDocument(company, lang));
			files.push(file);
		}
	}
	return files;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) console.log(generateCompanyBreachPages().length);
