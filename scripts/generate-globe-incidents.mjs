import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { classifyIncidentType, countryFromDomain, normalizeDomain } from "./hibp-country-map.mjs";
import { companyBySlugToken, matchCompanySlug } from "../src/company-breach/slugs.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const HIBP_URL = "https://haveibeenpwned.com/api/v3/breaches";
const USER_AGENT = "HumanAuthn-landing-build/1.0 (https://humanauthn.com; data-breaches globe)";

function stripHtml(value) {
	return String(value || "")
		.replace(/<[^>]+>/g, " ")
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/\s+/g, " ")
		.trim();
}

function slug(value) {
	return String(value || "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "")
		.slice(0, 48);
}

async function fetchHibp() {
	const response = await fetch(HIBP_URL, {
		headers: {
			"User-Agent": USER_AGENT,
			Accept: "application/json",
		},
	});
	if (!response.ok) {
		throw new Error(`HIBP breaches request failed: ${response.status} ${response.statusText}`);
	}
	const rows = await response.json();
	if (!Array.isArray(rows) || rows.length < 100) {
		throw new Error(`HIBP breaches payload looked incomplete (${Array.isArray(rows) ? rows.length : typeof rows})`);
	}
	return rows;
}

function registerIncident(row) {
	const summary = row.summary_en || "";
	return {
		id: row.id,
		source: "humanauthn",
		register_id: row.id,
		country: row.country,
		date: row.date,
		organization: row.organization,
		domain: row.domain || "",
		company_slug:
			row.company_slug ||
			matchCompanySlug({
				organization: row.organization,
				domain: row.domain,
			}),
		incident_type: classifyIncidentType({
			dataTypes: row.data_types || [],
			summary,
		}),
		records_affected: row.records_affected ?? null,
		data_classes: row.data_types || [],
		data_classes_es: row.data_types_es || [],
		summary_en: row.summary_en || "",
		summary_es: row.summary_es || "",
		sources: row.sources || [],
	};
}

function hibpIncident(row, country) {
	const description = stripHtml(row.Description);
	const date = row.BreachDate || (row.AddedDate || "").slice(0, 10);
	const name = row.Name || slug(row.Title);
	return {
		id: `hibp-${slug(name)}-${date}`,
		source: "hibp",
		register_id: null,
		hibp_name: name,
		country,
		date,
		organization: row.Title || row.Name,
		domain: normalizeDomain(row.Domain),
		incident_type: classifyIncidentType({
			dataClasses: row.DataClasses || [],
			summary: description,
			stealerLog: Boolean(row.IsStealerLog),
		}),
		records_affected: row.PwnCount ?? null,
		data_classes: row.DataClasses || [],
		data_classes_es: row.DataClasses || [],
		summary_en: description,
		summary_es: description,
		company_slug: matchCompanySlug({
			organization: row.Title || row.Name,
			domain: normalizeDomain(row.Domain),
			hibpName: row.Name,
		}),
		added_date: row.AddedDate || null,
		modified_date: row.ModifiedDate || null,
		is_verified: Boolean(row.IsVerified),
		is_sensitive: Boolean(row.IsSensitive),
		disclosure_url: row.DisclosureUrl || null,
		logo: row.LogoPath || null,
		sources: [
			{
				title: `${row.Title || row.Name} on Have I Been Pwned`,
				url: `https://haveibeenpwned.com/PwnedWebsites#${encodeURIComponent(name)}`,
				publisher: "Have I Been Pwned",
			},
		],
	};
}

function incidentYear(value) {
	return String(value || "").slice(0, 4);
}

function hibpTitleKey(row) {
	return String(row.Title || row.Name || "")
		.toLowerCase()
		.replace(/\(\s*(?:19|20)\d{2}\s*\)/g, "")
		.replace(/[^a-z0-9]+/g, "");
}

function isDuplicateRegisterIncident(register, hibpRow, domain, companySlug) {
	const hibpYear = incidentYear(hibpRow.BreachDate || hibpRow.AddedDate);
	const hibpKey = hibpTitleKey(hibpRow);
	for (const row of register) {
		const rowDomain = normalizeDomain(row.domain);
		if (!rowDomain || rowDomain !== domain) continue;
		if (!row.company_slug) return true;
		if (companySlug !== row.company_slug) continue;
		const orgKey = String(row.organization || "")
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, "");
		if (hibpKey === orgKey || hibpKey.startsWith(orgKey) || orgKey.startsWith(hibpKey)) {
			const registerYear = incidentYear(row.date);
			const yearGap = hibpYear && registerYear ? Math.abs(Number(hibpYear) - Number(registerYear)) : 0;
			if (!hibpYear || yearGap <= 2 || String(hibpRow.Title || "").includes(registerYear)) {
				return true;
			}
		}
	}
	return false;
}

function summarize(incidents) {
	const countries = new Set(incidents.map((row) => row.country));
	return {
		total: incidents.length,
		countries: countries.size,
		data_breaches: incidents.filter((row) => row.incident_type === "data_breach").length,
		iam_hacks: incidents.filter((row) => row.incident_type === "iam_hack").length,
		humanauthn: incidents.filter((row) => row.source === "humanauthn").length,
		hibp: incidents.filter((row) => row.source === "hibp").length,
	};
}

export async function generateGlobeIncidents(targetRoot = root) {
	const dataDir = join(targetRoot, "src/data");
	const publicData = join(targetRoot, "public/data");
	mkdirSync(publicData, { recursive: true });

	const register = JSON.parse(readFileSync(join(dataDir, "breaches.json"), "utf8"));
	if (!Array.isArray(register) || register.length !== 124) {
		throw new Error(`Expected 124 register incidents, found ${register.length}`);
	}

	const incidents = register.map(registerIncident);

	let hibpRows = [];
	let hibpFetched = false;
	try {
		hibpRows = await fetchHibp();
		hibpFetched = true;
	} catch (error) {
		const fallback = join(publicData, "globe-incidents.json");
		if (!existsSync(fallback)) throw error;
		console.warn(`HIBP fetch failed (${error.message}); keeping existing globe-incidents.json`);
		return JSON.parse(readFileSync(fallback, "utf8"));
	}

	const skipped = {
		spam_or_fabricated_or_retired: 0,
		no_domain: 0,
		duplicate_domain: 0,
		unmapped_country: 0,
		unverified: 0,
	};

	const seenHibp = new Set();
	for (const row of hibpRows) {
		if (row.IsSpamList || row.IsFabricated || row.IsRetired || row.IsMalware) {
			skipped.spam_or_fabricated_or_retired += 1;
			continue;
		}
		if (!row.IsVerified) {
			skipped.unverified += 1;
			continue;
		}
		const domain = normalizeDomain(row.Domain);
		const companySlug = matchCompanySlug({
			organization: row.Title || row.Name,
			domain,
			hibpName: row.Name,
		});
		if (!domain && !companySlug) {
			skipped.no_domain += 1;
			continue;
		}
		if (domain && isDuplicateRegisterIncident(register, row, domain, companySlug)) {
			skipped.duplicate_domain += 1;
			continue;
		}
		const country = (domain && countryFromDomain(domain)) || companyBySlugToken(companySlug)?.country || null;
		if (!country) {
			skipped.unmapped_country += 1;
			continue;
		}
		const incident = hibpIncident(row, country);
		if (seenHibp.has(incident.id)) {
			incident.id = `${incident.id}-${slug(domain)}`;
		}
		seenHibp.add(incident.id);
		incidents.push(incident);
	}

	incidents.sort((a, b) => {
		if (a.date === b.date) return a.organization.localeCompare(b.organization);
		return a.date < b.date ? 1 : -1;
	});

	const generatedAt = new Date().toISOString();
	const slim = incidents.map((row) => {
		const item = {
			id: row.id,
			country: row.country,
			date: row.date,
			org: row.organization,
			type: row.incident_type,
			source: row.source,
		};
		if (row.register_id) item.registerId = row.register_id;
		if (row.source === "hibp" && row.records_affected != null) item.pwnCount = row.records_affected;
		if (row.company_slug) item.cs = row.company_slug;
		return item;
	});
	const details = {};
	for (const row of incidents) {
		if (row.source !== "hibp") continue;
		details[row.id] = {
			domain: row.domain || "",
			summary: row.summary_en || "",
			dataClasses: row.data_classes || [],
			pwnCount: row.records_affected ?? null,
			hibpName: row.hibp_name || "",
			url: row.sources?.[0]?.url || "https://haveibeenpwned.com",
		};
	}

	const payload = {
		generated_at: generatedAt,
		hibp_fetched: hibpFetched,
		attribution: {
			text: "Breach data includes Have I Been Pwned (CC BY 4.0)",
			url: "https://haveibeenpwned.com",
			license: "CC BY 4.0",
		},
		summary: summarize(incidents),
		skipped,
		incidents: slim,
	};

	writeFileSync(join(publicData, "globe-incidents.json"), `${JSON.stringify(payload)}\n`);
	writeFileSync(join(publicData, "globe-hibp-details.json"), `${JSON.stringify(details)}\n`);
	writeFileSync(join(dataDir, "globe-summary.json"), `${JSON.stringify({ summary: payload.summary, skipped, generated_at: generatedAt }, null, 2)}\n`);
	return payload;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	const payload = await generateGlobeIncidents();
	console.log(JSON.stringify({ summary: payload.summary, skipped: payload.skipped }, null, 2));
}
