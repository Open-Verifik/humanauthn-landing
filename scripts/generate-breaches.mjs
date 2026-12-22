import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { COUNTRIES } from "../src/breaches/countries.js";
import { breachDocument } from "../src/breaches/render.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "src/data");

const CSV_FIELDS = [
	"id",
	"country",
	"date",
	"organization",
	"domain",
	"sector",
	"org_type",
	"data_types",
	"data_types_es",
	"records_affected",
	"records_note",
	"risk",
	"status",
	"summary_en",
	"summary_es",
	"flags",
	"date_basis",
	"sources",
	"company_slug",
];

function csvCell(value) {
	const text = value === null || value === undefined ? "" : String(value);
	if (/[",\n\r]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
	return text;
}

function toCsv(rows) {
	const lines = [CSV_FIELDS.join(",")];
	for (const row of rows) {
		const flat = {
			...row,
			data_types: (row.data_types || []).join("; "),
			data_types_es: (row.data_types_es || []).join("; "),
			records_affected: row.records_affected ?? "",
			flags: (row.flags || []).join("|"),
			sources: (row.sources || []).map((source) => source.url).join(" "),
		};
		lines.push(CSV_FIELDS.map((field) => csvCell(flat[field] ?? "")).join(","));
	}
	return `${lines.join("\n")}\n`;
}

function write(file, contents) {
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, contents.endsWith("\n") ? contents : `${contents}\n`);
}

export function generateBreachPages(targetRoot = root) {
	const breaches = JSON.parse(readFileSync(join(dataDir, "breaches.json"), "utf8"));
	const context = readFileSync(join(dataDir, "country_context.json"), "utf8");
	if (!Array.isArray(breaches) || breaches.length !== 127) {
		throw new Error(`Expected 127 incidents, found ${breaches.length}`);
	}
	const globeSummary = join(dataDir, "globe-summary.json");
	try {
		readFileSync(globeSummary, "utf8");
	} catch {
		throw new Error("Missing src/data/globe-summary.json. Run generate-globe-incidents.mjs first.");
	}
	const publicData = join(targetRoot, "public/data");
	mkdirSync(publicData, { recursive: true });
	writeFileSync(join(publicData, "breaches.json"), `${JSON.stringify(breaches, null, 2)}\n`);
	writeFileSync(join(publicData, "country_context.json"), context.endsWith("\n") ? context : `${context}\n`);
	writeFileSync(join(publicData, "breaches.csv"), toCsv(breaches));

	const pages = [
		["data-breaches/index.html", "en", null],
		["es/brechas/index.html", "es", null],
	];
	for (const country of COUNTRIES) {
		const subset = breaches.filter((row) => row.country === country.code);
		writeFileSync(join(publicData, `breaches-${country.slug.en}.json`), `${JSON.stringify(subset, null, 2)}\n`);
		writeFileSync(join(publicData, `breaches-${country.slug.en}.csv`), toCsv(subset));
		pages.push([`data-breaches/${country.slug.en}/index.html`, "en", country.code]);
		pages.push([`es/brechas/${country.slug.es}/index.html`, "es", country.code]);
	}

	return pages.map(([rel, lang, code]) => {
		const file = join(targetRoot, rel);
		write(file, breachDocument(lang, code));
		return file;
	});
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) console.log(generateBreachPages().length);
