import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "../data/company-breaches");

export function loadCompanyBreaches() {
	return readdirSync(dataDir)
		.filter((name) => name.endsWith(".json"))
		.sort()
		.map((name) => JSON.parse(readFileSync(join(dataDir, name), "utf8")));
}

export function companyBySlug(slug) {
	return loadCompanyBreaches().find((company) => company.slug === slug) || null;
}
