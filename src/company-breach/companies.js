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

function latestYear(company) {
	const timeline = company.en?.timeline || [];
	const latest = timeline.find((item) => item.latest) || timeline[0] || {};
	const years = String(latest.date || latest.datePill || "").match(/(?:19|20)\d{2}/g);
	return years ? years[years.length - 1] : "";
}

export function companyAnalysisCards() {
	return loadCompanyBreaches()
		.map((company) => ({
			slug: company.slug,
			company: company.company,
			incidents: (company.en?.timeline || []).length,
			latestYear: latestYear(company),
			href: company.paths,
		}))
		.sort((a, b) => {
			if (a.latestYear !== b.latestYear) return a.latestYear < b.latestYear ? 1 : -1;
			return a.company.localeCompare(b.company);
		});
}
