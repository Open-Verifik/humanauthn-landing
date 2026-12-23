import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COPY_A } from "../copyA.js";
import { LINKS } from "../i18n.js";
import { IA, footer, logo } from "../pageA.js";
import { orgRef, pageGraph, websiteRef } from "../seo/schema.js";
import { companyAnalysisCards } from "../company-breach/companies.js";
import { companyBreachCopy } from "../company-breach/copy.js";
import { analysisPath } from "../company-breach/slugs.js";
import { breachCopy } from "./copy.js";
import { COUNTRIES, HUB_COUNTRIES, REGISTER_COUNTRY_CODES, countryByCode, hubCountryByCode, indexPath, pagePath } from "./countries.js";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "../data");
const SITE = "https://humanauthn.com";
const FONT_HREF =
	"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap";

export function loadBreaches() {
	return JSON.parse(readFileSync(join(dataDir, "breaches.json"), "utf8"));
}

export function loadContext() {
	return JSON.parse(readFileSync(join(dataDir, "country_context.json"), "utf8"));
}

function loadGlobePayload() {
	const publicData = join(dataDir, "../../public/data");
	return {
		incidents: JSON.parse(readFileSync(join(publicData, "globe-incidents.json"), "utf8")).incidents || [],
		details: JSON.parse(readFileSync(join(publicData, "globe-hibp-details.json"), "utf8")),
		geo: JSON.parse(readFileSync(join(publicData, "countries-110m.geojson"), "utf8")),
	};
}

function flagEmoji(code) {
	if (!code || code.length !== 2) return "";
	return String.fromCodePoint(...[...code.toUpperCase()].map((char) => 127397 + char.charCodeAt(0)));
}

function incidentOrg(row) {
	return row.organization || row.org || "";
}

function byNewestDate(a, b) {
	const dateCmp = String(b.date || "").localeCompare(String(a.date || ""));
	if (dateCmp) return dateCmp;
	return incidentOrg(a).localeCompare(incidentOrg(b));
}

function riskFromClasses(classes = []) {
	const text = classes.join(" ").toLowerCase();
	if (/(health|medical|genetic|biometric|passport|government|social security|tax file|credit card|password.*credit)/.test(text) && /(health|medical|genetic|biometric|passport|government id|social security|credit card)/.test(text)) {
		return "very_high";
	}
	if (/(health|medical|genetic|biometric|passport|government|social security|credit cards?(?!.*partial))/.test(text)) return "very_high";
	if (/(bank|password|credential|security question|partial credit|phone.*address|private message)/.test(text)) return "high";
	if (/(name|address|date of birth|purchase|employer|gender)/.test(text)) return "medium";
	return "low";
}

export function loadGlobeSummary() {
	try {
		return JSON.parse(readFileSync(join(dataDir, "globe-summary.json"), "utf8"));
	} catch {
		return { summary: { total: 124, countries: 7, data_breaches: 124, iam_hacks: 0 } };
	}
}

const esc = (value) =>
	String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function formatValue(value, lang) {
	if (value === null || value === undefined) return null;
	return new Intl.NumberFormat(lang === "es" ? "es" : "en").format(value);
}

function dataTypes(row, lang) {
	const list = lang === "es" ? row.data_types_es : row.data_types;
	return Array.isArray(list) ? list : [];
}

function searchBlob(row) {
	const country = countryByCode(row.country);
	return [
		row.organization,
		row.domain,
		row.sector,
		country?.en,
		country?.es,
		row.summary_en,
		row.summary_es,
		...(row.data_types || []),
		...(row.data_types_es || []),
	]
		.filter(Boolean)
		.join(" ")
		.toLowerCase();
}

function tags(row, copy, { older = true } = {}) {
	const items = [];
	if (older && (row.flags || []).includes("older_incident")) items.push(copy.tagOlder);
	if (row.org_type === "public") items.push(copy.tagPublic);
	if ((row.flags || []).includes("scope_unconfirmed")) items.push(copy.tagScope);
	return items.map((label) => `<span class="db-tag">${esc(label)}</span>`).join("");
}

function analysisPill(row, copy) {
	if (!row.company_slug) return "";
	const href = analysisPath(copy.lang, row.company_slug);
	return `<a class="db-analysis-pill" href="${esc(href)}" data-analysis-link>${esc(copy.fullAnalysis)}</a>`;
}

function riskPopover(copy) {
	return `
		<div class="db-risk-pop" id="db-risk-pop" hidden role="dialog" aria-labelledby="db-risk-pop-title">
			<p class="db-risk-pop__title" id="db-risk-pop-title">${esc(copy.riskTitle)}</p>
			<p>${esc(copy.riskLead)}</p>
			<ul>${copy.riskItems.map(([level, text]) => `<li><strong>${esc(level)}.</strong> ${esc(text)}</li>`).join("")}</ul>
			<p>${esc(copy.riskNote)}</p>
		</div>`;
}

function reportChips(copy) {
	const all = `<button type="button" class="db-chip is-active" data-report-chip="ALL" aria-pressed="true">${esc(copy.all)}</button>`;
	const rest = HUB_COUNTRIES.map((country) => {
		const name = country[copy.lang];
		return `<button type="button" class="db-chip" data-report-chip="${country.code}" aria-pressed="false"><span aria-hidden="true">${country.flag}</span> ${esc(name)}</button>`;
	}).join("");
	return `<div class="db-chips" role="group" aria-label="${esc(copy.countryLabel)}">${all}${rest}</div>`;
}

function recommendedActions(lang) {
	const copy = companyBreachCopy[lang];
	return `
		<section class="cb-section cb-convert" id="recommended-actions" aria-labelledby="cb-actions-title">
			<div class="va-container">
				<h2 id="cb-actions-title">${esc(copy.actionsTitle)}</h2>
				<p class="cb-convert__lead">${esc(copy.actionsLead)}</p>
				<div class="cb-actions">
					<article class="cb-card cb-card--b2b">
						<p class="cb-badge">${esc(copy.b2bBadge)}</p>
						<h3>${esc(copy.b2bTitle)}</h3>
						<p>${esc(copy.b2bBody)}</p>
						<div class="cb-card__actions">
							<a class="va-btn va-btn--violet va-btn--lg" href="${esc(copy.b2bCtaHref)}">${esc(copy.b2bCta)}</a>
							<a class="cb-secondary" href="${esc(copy.b2bSecondaryHref)}">${esc(copy.b2bSecondary)}</a>
						</div>
					</article>
					<article class="cb-card cb-card--sponsor">
						<div class="cb-card__badges">
							<p class="cb-badge">${esc(copy.b2cBadge)}</p>
							<p class="cb-badge cb-badge--sponsor">${esc(copy.sponsorBadge)}</p>
						</div>
						<h3>${esc(copy.b2cTitle)}</h3>
						<p>${esc(copy.b2cBody)}</p>
						<p class="cb-sponsor-note">${esc(copy.sponsorNote)}</p>
						<div class="cb-card__actions">
							<a class="va-btn va-btn--violet va-btn--lg" href="${esc(copy.b2cCtaHref)}" target="_blank" rel="noopener sponsored">${esc(copy.b2cCta)}</a>
						</div>
					</article>
				</div>
			</div>
		</section>`;
}

function analysesStrip(copy) {
	const cards = companyAnalysisCards()
		.map((card) => {
			const href = card.href?.[copy.lang] || analysisPath(copy.lang, card.slug);
			const year = copy.latestYear(card.latestYear);
			return `<a class="db-analysis-card" href="${esc(href)}">
				<span class="db-analysis-card__name">${esc(card.company)}</span>
				<span class="db-analysis-card__meta">${esc(copy.incidentCount(card.incidents))}${year ? ` · ${esc(year)}` : ""}</span>
				<span class="db-analysis-card__cta">${esc(copy.fullAnalysis)}</span>
			</a>`;
		})
		.join("");
	return `
		<section class="db-analyses db-panel" id="company-analyses" data-hub-panel="company-analyses" hidden aria-labelledby="db-analyses-title">
			<div class="va-container">
				<div class="db-analyses__head">
					<h2 id="db-analyses-title">${esc(copy.analysesTitle)}</h2>
					<p>${esc(copy.analysesLead)}</p>
					<p class="db-blog-link">${esc(copy.blogLead)} <a href="${esc(copy.blogHref)}">${esc(copy.blogCta)}</a></p>
				</div>
				<div class="db-analyses__grid">${cards}</div>
			</div>
		</section>`;
}

function rowHtml(row, copy, { riskPop = false, older = true } = {}) {
	const types = dataTypes(row, copy.lang);
	const summary = copy.lang === "es" ? row.summary_es : row.summary_en;
	const records = formatValue(row.records_affected, copy.lang);
	const sources = (row.sources || [])
		.map(
			(source) =>
				`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a> <span class="db-publisher">${esc(source.publisher || "")}</span></li>`,
		)
		.join("");
	const country = countryByCode(row.country);
	const countryName = country ? country[copy.lang] : row.country;
	const flag = country?.flag || flagEmoji(row.country);
	const slugAttr = row.company_slug ? ` data-company-slug="${esc(row.company_slug)}"` : "";
	return `
		<details class="db-row" id="${esc(row.id)}" data-country="${esc(row.country)}" data-risk="${esc(row.risk)}" data-status="${esc(row.status)}" data-search="${esc(searchBlob(row))}"${slugAttr}>
			<summary>
				<span class="db-date"><span class="db-k">${esc(copy.colDate)}</span>${esc(row.date)}</span>
				<span class="db-who">
					<span class="db-flag" title="${esc(countryName)}"><span aria-hidden="true">${flag}</span><span class="db-sr">${esc(countryName)}</span></span>
					<span class="db-org"><span class="db-k">${esc(copy.colOrg)}</span><span class="db-org__name">${esc(row.organization)}</span>${analysisPill(row, copy)}${tags(row, copy, { older })}</span>
				</span>
				<span class="db-data"><span class="db-k">${esc(copy.colData)}</span>${esc(types.join(", "))}</span>
				${
					riskPop
						? `<button type="button" class="db-badge db-badge--${esc(row.risk)}" data-risk-pop aria-describedby="db-risk-pop">${esc(copy.risk[row.risk] || row.risk)}</button>`
						: `<span class="db-badge db-badge--${esc(row.risk)}">${esc(copy.risk[row.risk] || row.risk)}</span>`
				}
				<span class="db-badge db-badge--${esc(row.status)}">${esc(copy.status[row.status] || row.status)}</span>
			</summary>
			<div class="db-detail">
				<h3>${esc(copy.summary)}</h3>
				<p>${esc(summary)}</p>
				${row.date_basis ? `<p class="db-basis"><strong>${esc(copy.dateBasis)}.</strong> ${esc(row.date_basis)}</p>` : ""}
				${
					records || row.records_note
						? `<p class="db-records"><strong>${esc(copy.records)}.</strong> ${records ? esc(records) : esc(copy.notPublished)}${row.records_note ? `. ${esc(row.records_note)}` : ""}</p>`
						: ""
				}
				<h3>${esc(copy.sources)}</h3>
				<ul class="db-sources">${sources}</ul>
			</div>
		</details>`;
}

function contextPanel(code, context, copy, { link } = {}) {
	const country = hubCountryByCode(code);
	const name = country[copy.lang];
	const block = context.countries[code];
	const rule = block.notification_rule;
	const figures = (block.statistics || [])
		.map((stat) => {
			const value = formatValue(stat.value, copy.lang);
			const label = copy.lang === "es" ? stat.label_es : stat.label_en;
			return `<li>
				<span class="db-fig__label">${esc(label)}</span>
				<strong>${value ? esc(value) : esc(copy.notPublished)}</strong>
				<span class="db-fig__meta">${esc(copy.period)}: ${esc(stat.period)}. <a href="${esc(stat.source_url)}" target="_blank" rel="noopener noreferrer">${esc(copy.source)}</a></span>
				${stat.note ? `<span class="db-fig__note">${esc(stat.note)}</span>` : ""}
			</li>`;
		})
		.join("");
	const extra = rule.additional_source_url
		? ` <a href="${esc(rule.additional_source_url)}" target="_blank" rel="noopener noreferrer">${esc(copy.additionalSource)}</a>`
		: "";
	return `
		<article class="db-context" id="country-${esc(code)}" data-country="${esc(code)}">
			<h3><span aria-hidden="true">${country.flag}</span> ${esc(name)}</h3>
			${link && country.slug ? `<p><a href="${esc(pagePath(copy.lang, code))}">${esc(copy.openCountry(name))}</a></p>` : ""}
			<h4>${esc(copy.regulator)}</h4>
			<p><a href="${esc(block.regulator.url)}" target="_blank" rel="noopener noreferrer">${esc(block.regulator.name)}</a></p>
			<h4>${esc(copy.deadline)}</h4>
			<p>${esc(rule[copy.lang])}</p>
			<p><a href="${esc(rule.source_url)}" target="_blank" rel="noopener noreferrer">${esc(copy.source)}</a>${extra}</p>
			<h4>${esc(copy.figures)}</h4>
			${figures ? `<ul class="db-figs">${figures}</ul>` : `<p>${esc(copy.notPublished)}</p>`}
			<h4>${esc(copy.where)}</h4>
			<p>${esc(block.report_or_check[copy.lang])}</p>
			<p><a href="${esc(block.report_or_check.url)}" target="_blank" rel="noopener noreferrer">${esc(copy.source)}</a></p>
			<h4>${esc(copy.officialList)}</h4>
			<p>${esc(block.official_incident_list[copy.lang])}</p>
		</article>`;
}

function chips(copy, activeCode) {
	const allCurrent = activeCode ? "" : ` aria-current="page"`;
	const all = activeCode
		? `<a class="db-chip" href="${esc(indexPath(copy.lang))}">${esc(copy.all)}</a>`
		: `<button type="button" class="db-chip is-active" data-country-chip="ALL" aria-pressed="true">${esc(copy.all)}</button>`;
	const pillCountries = activeCode ? COUNTRIES : HUB_COUNTRIES;
	const rest = pillCountries.map((country) => {
		const name = country[copy.lang];
		const label = `<span aria-hidden="true">${country.flag}</span> ${esc(name)}`;
		if (activeCode) {
			const current = country.code === activeCode ? ` aria-current="page" class="db-chip is-active"` : ` class="db-chip"`;
			return `<a${current} href="${esc(pagePath(copy.lang, country.code))}">${label}</a>`;
		}
		return `<button type="button" class="db-chip" data-country-chip="${country.code}" aria-pressed="false">${label}</button>`;
	}).join("");
	const more = activeCode ? "" : moreCountriesSelect(copy);
	return `<div class="db-chips" role="group" aria-label="${esc(copy.countryLabel)}">${all}${rest}${more}</div>`;
}

function moreCountriesSelect(copy) {
	const { incidents, geo } = loadGlobePayload();
	const counts = new Map();
	for (const incident of incidents) {
		if (!incident.country || REGISTER_COUNTRY_CODES.has(incident.country) || incident.country === "CA" || incident.country === "AU") continue;
		counts.set(incident.country, (counts.get(incident.country) || 0) + 1);
	}
	const names = new Map((geo.features || []).map((feature) => [feature.properties.iso, feature.properties]));
	const options = [...counts.entries()]
		.map(([code, count]) => {
			const props = names.get(code) || {};
			const name = copy.lang === "es" ? props.name_es || props.name_en || code : props.name_en || code;
			return { code, count, name, flag: flagEmoji(code) };
		})
		.sort((a, b) => a.name.localeCompare(b.name, copy.lang === "es" ? "es" : "en"));
	const items = options
		.map((item) => `<option value="${esc(item.code)}">${esc(item.flag)} ${esc(item.name)} (${item.count})</option>`)
		.join("");
	return `<label class="db-more"><span class="db-sr">${esc(copy.moreCountries)}</span><select id="db-more-countries"><option value="">${esc(copy.moreCountries)}</option>${items}</select></label>`;
}

function globeRowHtml(incident, details, copy) {
	const extra = details[incident.id] || {};
	const classes = extra.dataClasses || [];
	const risk = riskFromClasses(classes);
	const status = "confirmed";
	const country = hubCountryByCode(incident.country);
	const geoName = incident.country;
	const countryName = country ? country[copy.lang] : geoName;
	const flag = country?.flag || flagEmoji(incident.country);
	const summary = extra.summary || "";
	const records = formatValue(extra.pwnCount ?? incident.pwnCount, copy.lang);
	const sourceUrl = extra.url || "https://haveibeenpwned.com";
	const slug = incident.cs || "";
	const pill = slug
		? `<a class="db-analysis-pill" href="${esc(analysisPath(copy.lang, slug))}" data-analysis-link>${esc(copy.fullAnalysis)}</a>`
		: "";
	const search = [incident.org, extra.domain, countryName, summary, ...classes].filter(Boolean).join(" ").toLowerCase();
	return `
		<details class="db-row db-row--globe" id="${esc(incident.id)}" data-country="${esc(incident.country)}" data-risk="${esc(risk)}" data-status="${esc(status)}" data-search="${esc(search)}" data-globe-row="1"${slug ? ` data-company-slug="${esc(slug)}"` : ""} hidden>
			<summary>
				<span class="db-date"><span class="db-k">${esc(copy.colDate)}</span>${esc(incident.date)}</span>
				<span class="db-who">
					<span class="db-flag" title="${esc(countryName)}"><span aria-hidden="true">${flag}</span><span class="db-sr">${esc(countryName)}</span></span>
					<span class="db-org"><span class="db-k">${esc(copy.colOrg)}</span><span class="db-org__name">${esc(incident.org)}</span>${pill}</span>
				</span>
				<span class="db-data"><span class="db-k">${esc(copy.colData)}</span>${esc(classes.join(", "))}</span>
				<button type="button" class="db-badge db-badge--${esc(risk)}" data-risk-pop aria-describedby="db-risk-pop">${esc(copy.risk[risk] || risk)}</button>
				<span class="db-badge db-badge--${esc(status)}">${esc(copy.status[status] || status)}</span>
			</summary>
			<div class="db-detail">
				<h3>${esc(copy.summary)}</h3>
				<p>${esc(summary)}</p>
				${records ? `<p class="db-records"><strong>${esc(copy.records)}.</strong> ${esc(records)}</p>` : ""}
				<h3>${esc(copy.sources)}</h3>
				<ul class="db-sources"><li><a href="${esc(sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.globeOpenHibp)}</a> <span class="db-publisher">Have I Been Pwned</span></li></ul>
			</div>
		</details>`;
}

function selectOptions(map, anyLabel) {
	const items = Object.entries(map)
		.map(([value, label]) => `<option value="${esc(value)}">${esc(label)}</option>`)
		.join("");
	return `<option value="all">${esc(anyLabel)}</option>${items}`;
}

function jsonLd(copy, url, code, downloads, description) {
	const places = (code ? [countryByCode(code)] : COUNTRIES).map((country) => ({
		"@type": "Place",
		name: country[copy.lang],
	}));
	return pageGraph([
		{
			"@type": "Dataset",
			name: code ? copy.countryTitle(countryByCode(code)[copy.lang]).replace(" | HumanAuthn", "") : copy.name,
			description,
			url,
			inLanguage: copy.lang,
			dateModified: "2026-12-16",
			creator: orgRef(),
			isAccessibleForFree: true,
			spatialCoverage: places,
			distribution: [
				{
					"@type": "DataDownload",
					encodingFormat: "text/csv",
					contentUrl: `${SITE}${downloads.csv}`,
				},
				{
					"@type": "DataDownload",
					encodingFormat: "application/json",
					contentUrl: `${SITE}${downloads.json}`,
				},
			],
			isPartOf: websiteRef(),
		},
		{
			"@type": "WebPage",
			name: code ? copy.countryTitle(countryByCode(code)[copy.lang]) : copy.title,
			url,
			inLanguage: copy.lang,
			isPartOf: websiteRef(),
		},
	]);
}

function downloadsFor(code) {
	if (!code) return { csv: "/data/breaches.csv", json: "/data/breaches.json" };
	const slug = countryByCode(code).slug.en;
	return { csv: `/data/breaches-${slug}.csv`, json: `/data/breaches-${slug}.json` };
}

export function breachDocument(lang, code = null) {
	const copy = breachCopy[lang];
	const t = COPY_A[lang];
	const links = LINKS[lang];
	const country = code ? countryByCode(code) : null;
	const name = country ? country[lang] : "";
	const context = loadContext();
	const rows = loadBreaches()
		.filter((row) => !code || row.country === code)
		.sort(byNewestDate);
	const self = pagePath(lang, code);
	const url = `${SITE}${self}`;
	const enUrl = `${SITE}${pagePath("en", code)}`;
	const esUrl = `${SITE}${pagePath("es", code)}`;
	const title = country ? copy.countryTitle(name) : copy.title;
	const regulator = country ? context.countries[code].regulator.name : "";
	const globe = !code ? loadGlobeSummary().summary : null;
	const description = country
		? copy.countryDescription(name, regulator)
		: copy.description(globe.total, globe.countries);
	const lead = country ? copy.countryLead(name) : copy.heroLead;
	const files = downloadsFor(code);
	const panels = (code ? [code] : HUB_COUNTRIES.map((item) => item.code))
		.map((item) => contextPanel(item, context, copy, { link: !code }))
		.join("");
	const globeTable = !code ? loadGlobePayload() : null;
	const extraRows = globeTable
		? globeTable.incidents
				.filter((incident) => incident.country && !REGISTER_COUNTRY_CODES.has(incident.country))
				.sort(byNewestDate)
				.map((incident) => globeRowHtml(incident, globeTable.details, copy))
				.join("")
		: "";
	const home = copy.home;
	const foot = { logoHref: home, hashBase: home, playLogo: true, lang };
	const hero = code
		? `<section class="db-hero">
				<div class="va-container db-hero__inner">
					<p class="db-pill">${esc(copy.eyebrow)}</p>
					<h1>${esc(lang === "es" ? `Brechas en ${name}` : `Data breaches in ${name}`)}</h1>
					<p>${esc(lead)}</p>
				</div>
			</section>`
		: `<section class="db-hero db-hub-hero">
				<div class="va-container db-hero__inner">
					<p class="db-pill">${esc(copy.eyebrow)}</p>
					<h1>${esc(copy.name)}</h1>
					<p>${esc(copy.heroLead)}</p>
				</div>
			</section>`;
	const globeSection = code
		? ""
		: `<section class="db-panel db-globe-hero" id="incident-globe" data-globe-hero data-hub-panel="incident-globe">
				<div class="va-container">
					<div class="db-globe-hero__copy">
						<h2>${esc(copy.globeSectionTitle)}</h2>
						<p>${esc(copy.globeSectionLead)}</p>
					</div>
					<div class="db-globe-stage">
						<div class="db-globe-filters" role="group" aria-label="${esc(copy.globeFilterAll)}">
							<button type="button" class="db-globe-filter is-active" data-globe-filter="all" aria-pressed="true">${esc(copy.globeFilterAll)}</button>
							<button type="button" class="db-globe-filter" data-globe-filter="data_breach" aria-pressed="false">${esc(copy.globeFilterBreach)}</button>
							<button type="button" class="db-globe-filter" data-globe-filter="iam_hack" aria-pressed="false">${esc(copy.globeFilterIam)}</button>
						</div>
						<aside class="db-globe-panel" data-globe-panel hidden>
							<div class="db-globe-panel__head">
								<div>
									<p class="db-globe-panel__title" data-globe-panel-title></p>
									<p class="db-globe-panel__meta" data-globe-panel-meta></p>
								</div>
								<button type="button" class="db-globe-panel__close" data-globe-close aria-label="${esc(copy.globeClose)}">×</button>
							</div>
							<div class="db-globe-panel__list" data-globe-panel-list></div>
						</aside>
						<div class="db-globe-canvas" data-globe-canvas></div>
						<p class="db-globe-status" data-globe-status>${esc(copy.globeLoading)}</p>
					</div>
					<div class="db-globe-foot">
						<p class="db-globe-summary" data-globe-summary>${esc(copy.globeSummary(globe.total, globe.countries))}</p>
						<p class="db-globe-attr"><a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer">${esc(copy.globeAttributionShort)}</a> · ${esc(copy.globeAttribution)}</p>
					</div>
					<noscript><p class="db-globe-fallback">${esc(copy.globeFallback)}</p></noscript>
				</div>
			</section>`;
	const tabs = code
		? ""
		: `<nav class="db-tabs" aria-label="${esc(copy.tabsLabel)}">
				<div class="va-container db-tabs__row" role="tablist">
					<a class="db-tab is-active" role="tab" href="#incident-globe" data-hub-tab="incident-globe" aria-selected="true">${esc(copy.tabGlobe)}</a>
					<a class="db-tab" role="tab" href="#incident-table" data-hub-tab="incident-table" aria-selected="false">${esc(copy.tabTable)}</a>
					<a class="db-tab" role="tab" href="#company-analyses" data-hub-tab="company-analyses" aria-selected="false">${esc(copy.tabAnalyses)}</a>
					<a class="db-tab" role="tab" href="#where-to-report" data-hub-tab="where-to-report" aria-selected="false">${esc(copy.tabReport)}</a>
				</div>
			</nav>`;
	const body = `
	<div class="db-wash" aria-hidden="true"></div>
	<main>
		<div class="db-top">
			<header class="db-bar">
				<div class="va-container db-bar__inner">
					<a class="va-logo va-logo--play" href="${esc(home)}" aria-label="HumanAuthn">${logo}</a>
					<div class="db-bar__actions">
						<a class="va-attack" href="${lang === "es" ? "/es/bajo-ataque/" : "/under-attack/"}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1" fill="currentColor"/></svg><span>${lang === "es" ? "¿Bajo ataque?" : "Under attack?"}</span></a>
						${
							code
								? ""
								: `<a class="va-btn va-btn--violet db-protect" href="${esc(copy.ctaHref)}"><span class="db-protect__full">${esc(copy.ctaButton)}</span><span class="db-protect__short">${lang === "es" ? "Proteger" : "Protect"}</span></a>`
						}
						<div class="va-lang">
							<button type="button" class="va-lang__btn" aria-label="${esc(copy.langLabel)}" aria-expanded="false" aria-haspopup="true" data-dropdown>${IA.globe}<span class="va-lang__code">${lang.toUpperCase()}</span></button>
							<div class="va-nav__menu va-nav__menu--right">
								<button type="button" data-lang="es" data-href="${esc(pagePath("es", code))}" class="${lang === "es" ? "is-active" : ""}">Español</button>
								<button type="button" data-lang="en" data-href="${esc(pagePath("en", code))}" class="${lang === "en" ? "is-active" : ""}">English</button>
							</div>
						</div>
					</div>
				</div>
			</header>
			${hero}
			${tabs}
		</div>
		${globeSection}
		<section class="db-tool db-panel" id="${code ? "incidents" : "incident-table"}" ${code ? "" : `data-hub-panel="incident-table" hidden`} aria-labelledby="db-tool-title">
			<div class="va-container">
				<h2 id="db-tool-title" class="${code ? "db-sr" : ""}">${esc(code ? copy.name : copy.tabTable)}</h2>
				<div id="register"></div>
				${code ? "" : `<div id="globe-incident-detail" class="db-globe-detail" hidden></div>`}
				${chips(copy, code)}
				<div class="db-filters">
					<label class="db-search">${esc(copy.searchLabel)}
						<input id="db-search" type="search" placeholder="${esc(copy.searchPlaceholder)}" autocomplete="off" />
					</label>
					<label>${esc(copy.riskLabel)}
						<select id="db-risk">${selectOptions(copy.risk, copy.any)}</select>
					</label>
					<label>${esc(copy.statusLabel)}
						<select id="db-status">${selectOptions(copy.status, copy.any)}</select>
					</label>
					${
						code
							? ""
							: `<button type="button" class="db-chip db-analysis-filter" id="db-analysis" aria-pressed="false">${esc(copy.analysisFilter)}</button>`
					}
				</div>
				${
					code
						? ""
						: `<button type="button" class="db-risk-help" data-risk-pop>${esc(copy.riskInfoLabel)} <span aria-hidden="true">?</span></button>`
				}
				<p id="db-count" class="db-count" aria-live="polite">${esc(copy.count(rows.length))}</p>
				<div class="db-head"><span>${esc(copy.colDate)}</span><span class="db-head__who"><span>${esc(copy.colCountry)}</span><span>${esc(copy.colOrg)}</span></span><span>${esc(copy.colData)}</span><span class="db-head__risk">${esc(copy.colRisk)}${
					code
						? ""
						: ` <button type="button" class="db-risk-info" data-risk-pop aria-label="${esc(copy.riskInfoLabel)}">?</button>`
				}</span><span>${esc(copy.colStatus)}</span></div>
				<div class="db-list">${rows.map((row) => rowHtml(row, copy, { riskPop: !code, older: Boolean(code) })).join("")}${extraRows}</div>
				<p id="db-empty" class="db-empty" hidden>${esc(copy.empty)}</p>
				<div class="db-downloads" aria-label="${esc(copy.downloadsLabel)}">
					<a class="va-btn va-btn--outline-dark" href="${esc(files.csv)}" download>${esc(copy.downloadCsv)}</a>
					<a class="va-btn va-btn--outline-dark" href="${esc(files.json)}" download>${esc(copy.downloadJson)}</a>
				</div>
				${
					code
						? ""
						: `<div class="db-method">
					<h3>${esc(copy.methodTitle)}</h3>
					<ul>${copy.method.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
				</div>`
				}
			</div>
		</section>
		${code ? "" : analysesStrip(copy)}
		<section class="db-contexts db-panel" id="${code ? "regulators" : "where-to-report"}" ${code ? "" : `data-hub-panel="where-to-report" hidden`}>
			<div class="va-container">
				<h2>${esc(code ? copy.regulatorsTitle : copy.reportTitle)}</h2>
				<p class="db-lead">${esc(copy.regulatorsLead)}</p>
				${code ? "" : reportChips(copy)}
				<div class="db-context-grid">${panels}</div>
			</div>
		</section>
		${
			code
				? `<section class="db-notes" id="method">
			<div class="va-container db-notes__grid">
				<div>
					<h2>${esc(copy.methodTitle)}</h2>
					<ul>${copy.method.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
				</div>
				<div>
					<h2>${esc(copy.riskTitle)}</h2>
					<p>${esc(copy.riskLead)}</p>
					<ul>${copy.riskItems.map(([level, text]) => `<li><strong>${esc(level)}.</strong> ${esc(text)}</li>`).join("")}</ul>
					<p>${esc(copy.riskNote)}</p>
				</div>
			</div>
		</section>`
				: ""
		}
		${code ? "" : recommendedActions(lang)}
		<section class="db-disclaimer">
			<div class="va-container">
				<h2>${esc(copy.disclaimerTitle)}</h2>
				<p>${esc(copy.disclaimer)}</p>
			</div>
		</section>
		${
			code
				? `<section class="db-cta">
			<div class="va-container">
				<h2>${esc(copy.ctaTitle)}</h2>
				<p>${esc(copy.ctaBody)}</p>
				<div class="db-cta__actions">
					<a class="va-btn va-btn--violet" href="${esc(copy.ctaHref)}">${esc(copy.ctaButton)}</a>
				</div>
			</div>
		</section>`
				: riskPopover(copy)
		}
	</main>
	${footer(t, links, foot)}`;

	return `<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(title)}</title>
	<meta name="description" content="${esc(description)}" />
	<link rel="canonical" href="${esc(url)}" />
	<link rel="alternate" hreflang="en" href="${esc(enUrl)}" />
	<link rel="alternate" hreflang="es" href="${esc(esUrl)}" />
	<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#f9f6f3" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:url" content="${esc(url)}" />
	<meta property="og:title" content="${esc(title)}" />
	<meta property="og:description" content="${esc(description)}" />
	<meta property="og:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="${esc(title)}" />
	<meta name="twitter:description" content="${esc(description)}" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="${FONT_HREF}" rel="stylesheet" />${
		code
			? ""
			: `
	<link rel="preload" href="/data/countries-110m.geojson" as="fetch" crossorigin />
	<link rel="preload" href="/data/globe-incidents.json" as="fetch" crossorigin />`
	}
	<script type="application/ld+json">${jsonLd(copy, url, code, files, description)}</script>
</head>
<body class="va page-breach"${code ? ` data-page-country="${esc(code)}"` : " data-hub-tabs"}>
	${body}
	<script type="module" src="/src/breaches/filter.js"></script>
</body>
</html>
`;
}
