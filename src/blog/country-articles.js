/** Country roundups built only from the HumanAuthn register, HIBP globe rows, and country_context. */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { analysisPath, matchCompanySlug } from "../company-breach/slugs.js";
import { australiaArticle } from "./australia-2026.js";
import { CLUSTER_COUNTRIES, countryInName, countryPostPath } from "./cluster.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

const MONTHS = {
	en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
	es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
};

const DATA_CLASS_ES = {
	"Dates of birth": "Fechas de nacimiento",
	"Email addresses": "Direcciones de correo electrónico",
	Genders: "Género",
	"Geographic locations": "Ubicaciones geográficas",
	Names: "Nombres",
	Usernames: "Nombres de usuario",
	"Job titles": "Cargos",
	"Phone numbers": "Números de teléfono",
	"Physical addresses": "Direcciones físicas",
	Salutations: "Tratamientos",
	"Support tickets": "Tickets de soporte",
	Purchases: "Compras",
	Passwords: "Contraseñas",
	"Social media profiles": "Perfiles de redes sociales",
	"Browser user agent details": "Datos del agente de usuario del navegador",
	"IP addresses": "Direcciones IP",
	"Vehicle registration plates": "Matrículas de vehículos",
};

function loadJson(rel) {
	return JSON.parse(readFileSync(join(root, rel), "utf8"));
}

function formatDate(iso, lang) {
	const match = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (!match) return iso || "";
	const year = match[1];
	const month = MONTHS[lang][Number(match[2]) - 1];
	const day = String(Number(match[3]));
	return lang === "es" ? `${day} de ${month} de ${year}` : `${day} ${month} ${year}`;
}

function formatCount(value, lang) {
	if (value === null || value === undefined || value === "") return "";
	return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US").format(value);
}

function yearOf(iso) {
	return String(iso || "").slice(0, 4);
}

function slugify(value) {
	return String(value || "")
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "")
		.slice(0, 48);
}

function companySlugFor(row) {
	return (
		row.company_slug ||
		matchCompanySlug({
			organization: row.organization,
			domain: row.domain,
		})
	);
}

function badgeForRegister(row) {
	if (row.status !== "confirmed") return "claim";
	const note = `${row.records_note || ""} ${row.summary_en || ""}`;
	if (/Have I Been Pwned/i.test(row.records_note || "")) return "hibp";
	if (row.records_affected == null) return "none";
	if (/gives no count|published no headcount|has not confirmed a headcount|has not said how many/i.test(note)) return "none";
	return "confirmed";
}

function scopeForRegister(row, lang) {
	const badge = badgeForRegister(row);
	const count = formatCount(row.records_affected, lang);
	if (badge === "hibp") {
		return lang === "es"
			? `${count} correos únicos en HIBP; la empresa no confirmó un recuento`
			: `${count} unique emails in HIBP; company headcount not confirmed`;
	}
	if (badge === "claim") {
		if (row.records_affected != null) {
			return lang === "es" ? `Afirmación no verificada: ${count}` : `Unverified claim: ${count}`;
		}
		return lang === "es" ? "Afirmación no verificada; sin recuento confirmado" : "Unverified claim; no confirmed headcount";
	}
	if (badge === "confirmed") {
		return lang === "es" ? `Recuento reportado: ${count}` : `Reported count: ${count}`;
	}
	if (row.records_affected != null) {
		return lang === "es"
			? `Cifra de ficha: ${count}; la empresa no publicó un recuento propio`
			: `Filing or tally figure: ${count}; company statement gives no count`;
	}
	return lang === "es" ? "Cifra de afectados no publicada" : "Headcount not published";
}

function olderNote(row, lang) {
	const flags = row.flags || [];
	if (!flags.includes("older_incident") && !/20(1|2)\d/.test(row.date_basis || "")) return "";
		if (flags.includes("older_incident") || /occurred|dates from|began in|earlier|two years|2024|2025|January 2025|early 2025/i.test(row.date_basis || "")) {
		const basis = row.date_basis || "";
		if (lang === "es") {
			return `La fecha del registro es ${formatDate(row.date, "es")}. El incidente subyacente es anterior a esa fecha de 2026. No se presenta como una brecha nueva de 2026.`;
		}
		return basis
			? `The register date is ${formatDate(row.date, "en")}. The underlying incident is earlier: ${basis}.`
			: `The register date is ${formatDate(row.date, "en")}. The underlying incident is earlier than 2026.`;
	}
	return "";
}

function dossierHref(lang, slug) {
	return slug ? analysisPath(lang, slug) : "";
}

function registerRows(countryCode) {
	return loadJson("src/data/breaches.json")
		.filter((row) => row.country === countryCode)
		.sort((a, b) => b.date.localeCompare(a.date) || a.organization.localeCompare(b.organization));
}

function hibpRows(countryCode) {
	const globe = loadJson("public/data/globe-incidents.json");
	const details = loadJson("public/data/globe-hibp-details.json");
	return globe.incidents
		.filter((row) => row.country === countryCode && row.source === "hibp")
		.map((row) => ({ ...row, detail: details[row.id] || {} }))
		.sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function countryContext(countryCode) {
	return loadJson("src/data/country_context.json").countries[countryCode] || null;
}

function overlapsRegister(hibp, register) {
	const domain = String(hibp.detail.domain || hibp.domain || "").toLowerCase();
	const name = String(hibp.org || "").toLowerCase();
	return register.some((row) => {
		const rowDomain = String(row.domain || "").toLowerCase();
		const org = String(row.organization || "").toLowerCase();
		if (domain && rowDomain && (domain === rowDomain || domain.endsWith(`.${rowDomain}`) || rowDomain.endsWith(`.${domain}`))) return true;
		if (name && org.includes(name)) return true;
		if (name === "zara" && org.includes("inditex")) return true;
		if (name.includes("exact sciences") && org.includes("abbott")) return true;
		return false;
	});
}

function uniqueSources(items) {
	const seen = new Set();
	const out = [];
	for (const item of items) {
		if (!item?.href || seen.has(item.href)) continue;
		seen.add(item.href);
		out.push(item);
	}
	return out;
}

function minutesFor(article) {
	const text = [
		...(article.intro || []),
		...(article.takeaways || []),
		...(article.sections || []).flatMap((section) => [section.heading, ...(section.paragraphs || [])]),
		...(article.faq || []).flatMap((item) => [item.question, item.answer]),
	]
		.join(" ")
		.replace(/<[^>]+>/g, " ");
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(8, Math.round(words / 220));
}

function clusterLinks(lang, currentSlug) {
	return CLUSTER_COUNTRIES.filter((country) => country.slug !== currentSlug).map((country) => ({
		href: countryPostPath(lang, country),
		label: lang === "es" ? `Mayores brechas de 2026 en ${countryInName(country, "es")}` : `Biggest data breaches of 2026 in ${countryInName(country, "en")}`,
	}));
}

function mainPostPath(lang) {
	return lang === "es" ? "/es/blog/biggest-data-breaches-of-2026/" : "/blog/biggest-data-breaches-of-2026/";
}

function breachesIndex(lang) {
	return lang === "es" ? "/es/brechas/" : "/data-breaches/";
}

function buildRegisterArticle(country, lang) {
	const rows = registerRows(country.code);
	const y2026 = rows.filter((row) => yearOf(row.date) === "2026");
	const older = rows.filter((row) => yearOf(row.date) !== "2026");
	const hibp = hibpRows(country.code);
	const hibp2026 = hibp.filter((row) => yearOf(row.date) === "2026" && !overlapsRegister(row, y2026));
	const hibpOlder = hibp.filter((row) => yearOf(row.date) !== "2026");
	const context = countryContext(country.code);
	const name = countryInName(country, lang);
	const registerHref = country.register?.[lang];
	const mainHref = mainPostPath(lang);
	const confirmed = y2026.filter((row) => row.status === "confirmed");
	const claims = y2026.filter((row) => row.status !== "confirmed");
	const withCount = y2026.filter((row) => badgeForRegister(row) === "confirmed");
	const hibpLabeled = y2026.filter((row) => badgeForRegister(row) === "hibp");

	const intro =
		lang === "es"
			? [
					`En 2026 el registro de <a href="${registerHref}">brechas en ${name}</a> recoge ${y2026.length} incidentes. Cada cifra se marca como recuento reportado, conjunto de Have I Been Pwned, afirmación no verificada o recuento que la organización no publicó.`,
					`La comparación global está en <a href="${mainHref}">las mayores brechas de datos de 2026</a>. Esta página se centra en ${name}: qué ocurrió, qué año corresponde a cada incidente y cuáles de esa comparación afectan a este país.`,
				]
			: [
					`The <a href="${registerHref}">${name} breach register</a> lists ${y2026.length} incidents dated 2026. Each figure is marked as a reported count, a Have I Been Pwned dataset, an unverified claim, or a headcount the organisation did not publish.`,
					`The global comparison is <a href="${mainHref}">Biggest Data Breaches of 2026</a>. This page covers ${name}: what happened, which year each incident belongs to, and which incidents from that comparison touch this country.`,
				];

	const takeaways = [];
	if (lang === "es") {
		takeaways.push(`En ${name} hay ${y2026.length} incidentes fechados en 2026 y ${older.length} de años anteriores.`);
		takeaways.push(`${confirmed.length} de las filas de 2026 están marcadas como confirmadas y ${claims.length} como no confirmadas o afirmaciones.`);
		if (withCount.length) {
			takeaways.push(
				`Hay recuento reportado en ${withCount.length} fila${withCount.length === 1 ? "" : "s"} de 2026. Esas cifras no se suman entre sí: cada una cuenta una cosa distinta y lleva su nota.`,
			);
		} else {
			takeaways.push("Ninguna fila confirmada de 2026 en este país publica un recuento de personas en el registro.");
		}
		if (hibpLabeled.length) takeaways.push("Cuando el registro guarda una cifra de Have I Been Pwned, esa cifra se etiqueta como conjunto HIBP, no como censo de la empresa.");
		if (hibp2026.length) takeaways.push(`El mapa global añade ${hibp2026.length} conjunto${hibp2026.length === 1 ? "" : "s"} de HIBP de 2026 para ${name} que no están como fila propia del registro.`);
		takeaways.push("Las filas con fecha de 2026 cuyo incidente subyacente es anterior se marcan con el año real. No se presentan como brechas nuevas de 2026.");
	} else {
		takeaways.push(`${name} has ${y2026.length} incidents dated 2026 and ${older.length} from earlier years.`);
		takeaways.push(`${confirmed.length} of the 2026 rows are marked confirmed and ${claims.length} ${claims.length === 1 ? "is" : "are"} unconfirmed or claims.`);
		if (withCount.length) {
			takeaways.push(
				`${withCount.length} of the 2026 rows carry a reported count. Those figures are not added together: each counts a different thing and keeps its note.`,
			);
		} else {
			takeaways.push("No confirmed 2026 row in this country publishes a people count in the register.");
		}
		if (hibpLabeled.length) takeaways.push("When the register stores a Have I Been Pwned figure, that figure is labeled as a HIBP dataset, not a company census.");
		if (hibp2026.length) takeaways.push(`The globe map adds ${hibp2026.length} HIBP 2026 dataset${hibp2026.length === 1 ? "" : "s"} for ${name} that are not their own register row.`);
		takeaways.push("Rows dated 2026 whose underlying incident is earlier keep the real year. They are not presented as new 2026 breaches.");
	}

	const tableRows = y2026.map((row) => {
		const slug = companySlugFor(row);
		const href = dossierHref(lang, slug) || registerHref;
		return {
			company: row.organization,
			date: formatDate(row.date, lang),
			scope: scopeForRegister(row, lang),
			badge: badgeForRegister(row),
			what: lang === "es" ? row.summary_es : row.summary_en,
			href,
		};
	});

	const sections = [
		{
			id: lang === "es" ? "comparacion" : "comparison",
			heading: lang === "es" ? `Incidentes de 2026 en el registro de ${name}` : `2026 incidents in the ${name} register`,
			html: "TABLE",
		},
	];

	for (const row of y2026) {
		const slug = companySlugFor(row);
		const href = dossierHref(lang, slug);
		const data = (lang === "es" ? row.data_types_es : row.data_types) || [];
		const paragraphs = [];
		paragraphs.push(lang === "es" ? row.summary_es : row.summary_en);
		if (row.records_note && lang === "en") {
			paragraphs.push(`Register scope note: ${row.records_note}`);
		}
		const earlier = olderNote(row, lang);
		if (earlier) paragraphs.push(earlier);
		if (data.length) {
			paragraphs.push(
				lang === "es"
					? `Clases de datos listadas en el registro: ${data.join(", ")}.`
					: `Data classes listed in the register: ${data.join(", ")}.`,
			);
		}
		if (row.status !== "confirmed") {
			paragraphs.push(
				lang === "es"
					? "El registro marca esta fila como no confirmada. Las cifras que aparecen en la nota son afirmaciones, no un recuento confirmado por la organización."
					: "The register marks this row unconfirmed. Figures in the note are claims, not an organization-confirmed headcount.",
			);
		}
		const relatedHibp = hibp.find((item) => yearOf(item.date) === "2026" && overlapsRegister(item, [row]));
		if (relatedHibp) {
			const hibpCount = formatCount(relatedHibp.detail.pwnCount, lang);
			paragraphs.push(
				lang === "es"
					? `Have I Been Pwned tiene un conjunto de 2026 ligado a este incidente: ${relatedHibp.org}, ${hibpCount} cuentas. Es un recuento de conjunto HIBP, no un censo de la empresa. <a href="${relatedHibp.detail.url}" rel="noopener noreferrer">Have I Been Pwned</a>.`
					: `Have I Been Pwned has a 2026 dataset tied to this incident: ${relatedHibp.org}, ${hibpCount} accounts. That is a HIBP dataset count, not a company census. <a href="${relatedHibp.detail.url}" rel="noopener noreferrer">Have I Been Pwned</a>.`,
			);
		}
		const sourceLine = (row.sources || [])
			.map((source) => `<a href="${source.url}" rel="noopener noreferrer">${source.publisher || source.title}</a>`)
			.join(lang === "es" ? "; " : "; ");
		if (sourceLine) {
			paragraphs.push(lang === "es" ? `Fuentes citadas en el registro: ${sourceLine}.` : `Sources cited in the register: ${sourceLine}.`);
		}
		sections.push({
			id: slugify(row.id),
			heading: `${row.organization} (${yearOf(row.date)})`,
			paragraphs,
			cta: href
				? {
						href,
						label: lang === "es" ? `Leer el dossier de ${row.organization}` : `Read the ${row.organization} dossier`,
					}
				: registerHref
					? {
							href: registerHref,
							label: lang === "es" ? `Ver el registro de ${name}` : `Open the ${name} register`,
						}
					: undefined,
		});
	}

	if (hibp2026.length) {
		const paragraphs = [
			lang === "es"
				? `Have I Been Pwned indexó estos conjuntos de 2026 para ${name}. El recuento es el del conjunto, no una confirmación de la empresa.`
				: `Have I Been Pwned indexed these 2026 datasets for ${name}. The count is the dataset count, not a company confirmation.`,
		];
		for (const row of hibp2026) {
			const count = formatCount(row.detail.pwnCount, lang);
			const classes = (row.detail.dataClasses || []).map((item) => (lang === "es" ? DATA_CLASS_ES[item] || item : item));
			paragraphs.push(
				lang === "es"
					? `${row.org}, ${formatDate(row.date, "es")}: HIBP lista ${count} cuentas. Clases: ${classes.join(", ") || "no listadas"}. Fuente: <a href="${row.detail.url || "https://haveibeenpwned.com"}" rel="noopener noreferrer">Have I Been Pwned</a>.`
					: `${row.org}, ${formatDate(row.date, "en")}: HIBP lists ${count} accounts. Classes: ${classes.join(", ") || "not listed"}. Source: <a href="${row.detail.url || "https://haveibeenpwned.com"}" rel="noopener noreferrer">Have I Been Pwned</a>.`,
			);
		}
		sections.push({
			id: "hibp-2026",
			heading: lang === "es" ? "Conjuntos de HIBP de 2026 en el mapa" : "2026 HIBP datasets on the map",
			paragraphs,
		});
	}

	if (older.length || hibpOlder.length) {
		const paragraphs = [
			lang === "es"
				? `Estas filas no son incidentes nuevos de 2026. Se listan para que no se mezclen con el año en curso.`
				: `These rows are not new 2026 incidents. They are listed so they are not mixed into the current year.`,
		];
		for (const row of older) {
			const slug = companySlugFor(row);
			const href = dossierHref(lang, slug);
			const link = href ? ` <a href="${href}">${lang === "es" ? "Dossier" : "Dossier"}</a>.` : "";
			paragraphs.push(
				`${formatDate(row.date, lang)} — ${row.organization} (${yearOf(row.date)}). ${lang === "es" ? row.summary_es : row.summary_en}${link}`,
			);
		}
		const olderHibpShown = hibpOlder.slice(0, 8);
		for (const row of olderHibpShown) {
			const count = formatCount(row.detail.pwnCount, lang);
			paragraphs.push(
				lang === "es"
					? `${formatDate(row.date, "es")} — ${row.org} (${yearOf(row.date)}), conjunto HIBP de ${count} cuentas. No es un incidente de 2026.`
					: `${formatDate(row.date, "en")} — ${row.org} (${yearOf(row.date)}), HIBP dataset of ${count} accounts. This is not a 2026 incident.`,
			);
		}
		if (hibpOlder.length > olderHibpShown.length) {
			paragraphs.push(
				lang === "es"
					? `Have I Been Pwned tiene ${hibpOlder.length} conjuntos anteriores a 2026 para ${name}. Aquí se citan los ${olderHibpShown.length} más recientes.`
					: `Have I Been Pwned has ${hibpOlder.length} datasets from before 2026 for ${name}. The ${olderHibpShown.length} most recent are listed here.`,
			);
		}
		sections.push({
			id: lang === "es" ? "anteriores" : "earlier",
			heading: lang === "es" ? "Incidentes de años anteriores en el registro o el mapa" : "Earlier-year incidents in the register or on the map",
			paragraphs,
		});
	}

	if (context) {
		const stats = (context.statistics || [])
			.filter((item) => item.value !== null && item.value !== undefined)
			.map((item) => {
				const label = lang === "es" ? item.label_es : item.label_en;
				const note = item.note ? ` ${item.note}` : "";
				return `${label}: ${formatCount(item.value, lang)} (${item.period}).${note} <a href="${item.source_url}" rel="noopener noreferrer">${lang === "es" ? "Fuente" : "Source"}</a>.`;
			});
		sections.push({
			id: lang === "es" ? "regulador" : "regulator",
			heading: lang === "es" ? `Aviso y regulador en ${name}` : `Notice rules and regulator in ${name}`,
			paragraphs: [
				lang === "es" ? context.notification_rule.es : context.notification_rule.en,
				lang === "es" ? context.official_incident_list.es : context.official_incident_list.en,
				...stats,
			].filter(Boolean),
			cta: registerHref
				? {
						href: registerHref,
						label: lang === "es" ? `Abrir el registro de ${name}` : `Open the ${name} register`,
					}
				: undefined,
		});
	}

	const related = clusterLinks(lang, country.slug)
		.map((item) => `<a href="${item.href}">${item.label}</a>`)
		.join(lang === "es" ? "; " : "; ");
	sections.push({
		id: lang === "es" ? "cluster" : "cluster",
		heading: lang === "es" ? "Otras páginas de este grupo" : "Other pages in this cluster",
		paragraphs: [
			lang === "es"
				? `Vuelve a la <a href="${mainHref}">comparación de 2026</a> o abre el <a href="${breachesIndex(lang)}">mapa de brechas</a>. El resto del grupo: ${related}.`
				: `Return to the <a href="${mainHref}">2026 comparison</a> or open the <a href="${breachesIndex(lang)}">breach map</a>. The rest of the cluster: ${related}.`,
		],
	});

	const faq = [
		{
			id: "faq-count",
			question: lang === "es" ? `¿Cuántos incidentes de 2026 hay en el registro de ${name}?` : `How many 2026 incidents are in the ${name} register?`,
			answer:
				lang === "es"
					? `El registro de ${name} lista ${y2026.length} incidentes fechados en 2026 y ${older.length} de años anteriores. Esa cifra no es un total nacional de brechas.`
					: `The ${name} register lists ${y2026.length} incidents dated 2026 and ${older.length} from earlier years. That figure is not a national breach total.`,
		},
		{
			id: "faq-labels",
			question: lang === "es" ? "¿Puedo sumar las cifras de esta página?" : "Can I add the figures on this page together?",
			answer:
				lang === "es"
					? "No. Un recuento reportado, un conjunto de HIBP, una afirmación no verificada y un recuento ausente miden cosas distintas. La comparación global de 2026 usa la misma regla."
					: "No. A reported count, a HIBP dataset, an unverified claim, and a missing headcount measure different things. The global 2026 comparison uses the same rule.",
		},
		{
			id: "faq-year",
			question: lang === "es" ? "¿Una fecha de 2026 significa que la brecha ocurrió en 2026?" : "Does a 2026 register date mean the breach happened in 2026?",
			answer:
				lang === "es"
					? "No siempre. Algunas filas de 2026 son multas, recuentos actualizados o avisos de incidentes anteriores. Cada una de esas filas indica el año del incidente subyacente."
					: "Not always. Some 2026 rows are fines, updated tallies, or notices about earlier incidents. Each of those rows states the year of the underlying incident.",
		},
		{
			id: "faq-main",
			question: lang === "es" ? "¿Dónde está la comparación de las diez empresas de 2026?" : "Where is the comparison of the ten 2026 companies?",
			answer:
				lang === "es"
					? `En las mayores brechas de datos de 2026. Esta página cubre ${name} con las filas del registro y, si aplica, los conjuntos de HIBP del mapa.`
					: `In Biggest Data Breaches of 2026. This page covers ${name} with the register rows and, where they exist, the HIBP datasets on the map.`,
		},
	];

	const sources = uniqueSources([
		...(registerHref ? [{ href: registerHref, label: lang === "es" ? `Registro de brechas en ${name}` : `${name} breach register` }] : []),
		{ href: mainHref, label: lang === "es" ? "Las mayores brechas de datos de 2026" : "Biggest Data Breaches of 2026" },
		...rows.flatMap((row) => (row.sources || []).map((source) => ({ href: source.url, label: `${source.publisher}: ${source.title}` }))),
		...hibp2026.map((row) => ({ href: row.detail.url, label: `Have I Been Pwned: ${row.org}` })),
		...(context?.notification_rule?.source_url
			? [{ href: context.notification_rule.source_url, label: lang === "es" ? context.regulator.name : context.regulator.name }]
			: []),
		...(context?.statistics || []).filter((item) => item.source_url).map((item) => ({ href: item.source_url, label: lang === "es" ? item.label_es : item.label_en })),
	]);

	const article = {
		intro,
		takeaways,
		sections,
		faq,
		sources,
		rows: tableRows,
		tableCaption:
			lang === "es"
				? `Incidentes de 2026 del registro de HumanAuthn en ${name}, con cada cifra de alcance etiquetada.`
				: `2026 incidents from the HumanAuthn register in ${name}, with each scope figure labeled.`,
	};
	article.minutes = minutesFor(article);
	return article;
}

function hibpSpanishLead(row) {
	if (row.id === "hibp-golfcanada-2026-05-14") {
		return "A mediados de 2026 empezaron a circular por Telegram registros atribuidos a Golf Canada. HIBP indexó 568.972 correos únicos, además de nombres, usuarios, fechas de nacimiento, género y ubicaciones aproximadas. Sigue sin estar claro si los datos salieron de funciones expuestas del sitio o de una vulnerabilidad.";
	}
	if (row.id === "hibp-canadalife-2026-04-20") {
		return "En abril de 2026 Canada Life fue víctima de una campaña de extorsión de ShinyHunters. El grupo publicó datos con más de 200.000 correos únicos, nombres, teléfonos, direcciones y, en algunos casos, tickets de soporte. Canada Life dijo que podía haberse visto afectada una proporción pequeña de clientes. El recuento de 237.810 es el del conjunto de HIBP.";
	}
	const count = formatCount(row.detail.pwnCount, "es");
	const year = yearOf(row.date);
	return `Conjunto de Have I Been Pwned de ${year}: ${count} cuentas. El recuento es del conjunto HIBP, no un censo confirmado por la empresa en este registro.`;
}

function buildHibpOnlyArticle(country, lang) {
	const hibp = hibpRows(country.code);
	const hibp2026 = hibp.filter((row) => yearOf(row.date) === "2026");
	const hibpOlder = hibp.filter((row) => yearOf(row.date) !== "2026");
	const context = countryContext(country.code);
	const name = countryInName(country, lang);
	const mainHref = mainPostPath(lang);
	const mapHref = breachesIndex(lang);

	const intro =
		lang === "es"
			? [
					`En ${name}, los incidentes de 2026 que se pueden citar aquí vienen de los conjuntos que Have I Been Pwned indexó para organizaciones de ese país. Cada recuento es el del conjunto, no un censo de la empresa.`,
					hibp2026.length
						? `Hay ${hibp2026.length} conjunto${hibp2026.length === 1 ? "" : "s"} de 2026. Los demás conjuntos, de años anteriores, se listan con su año.`
						: `No hay un conjunto de 2026 para ${name}. Los conjuntos disponibles son de años anteriores. La comparación de 2026 está en <a href="${mainHref}">las mayores brechas de datos de 2026</a>.`,
				]
			: [
					`In ${name}, the 2026 incidents that can be cited here come from datasets Have I Been Pwned indexed for organisations in that country. Each count is the dataset count, not a company census.`,
					hibp2026.length
						? `There ${hibp2026.length === 1 ? "is" : "are"} ${hibp2026.length} dataset${hibp2026.length === 1 ? "" : "s"} dated 2026. Earlier datasets are listed with their year.`
						: `There is no 2026 dataset for ${name}. The available datasets are from earlier years. The 2026 comparison is <a href="${mainHref}">Biggest Data Breaches of 2026</a>.`,
				];

	const takeaways =
		lang === "es"
			? [
					hibp2026.length
						? `Have I Been Pwned lista ${hibp2026.length} conjunto${hibp2026.length === 1 ? "" : "s"} de 2026 para ${name}. Esas cifras son recuentos de conjunto, no censos confirmados por la empresa.`
						: `Have I Been Pwned no lista un conjunto de 2026 para ${name}.`,
					`Hay ${hibpOlder.length} conjuntos de años anteriores. Se citan con su año.`,
					"Las cifras de HIBP no se suman entre sí ni con las de la comparación global de 2026.",
				]
			: [
					hibp2026.length
						? `Have I Been Pwned lists ${hibp2026.length} 2026 dataset${hibp2026.length === 1 ? "" : "s"} for ${name}. Those figures are dataset counts, not company-confirmed censuses.`
						: `Have I Been Pwned lists no 2026 dataset for ${name}.`,
					`There are ${hibpOlder.length} datasets from earlier years. They are cited with their year.`,
					"HIBP figures are not added to each other or to the global 2026 comparison.",
				];

	const tableSource = hibp2026.length ? hibp2026 : hibpOlder.slice(0, 8);
	const tableRows = tableSource.map((row) => ({
		company: row.org,
		date: `${formatDate(row.date, lang)} (${yearOf(row.date)})`,
		scope: lang === "es" ? `${formatCount(row.detail.pwnCount, lang)} cuentas en HIBP` : `${formatCount(row.detail.pwnCount, lang)} accounts in HIBP`,
		badge: "hibp",
		what:
			lang === "es"
				? hibpSpanishLead(row)
				: row.detail.summary || "",
		href: row.detail.url || "https://haveibeenpwned.com",
	}));

	const sections = [
		{
			id: lang === "es" ? "comparacion" : "comparison",
			heading:
				lang === "es"
					? hibp2026.length
						? `Conjuntos de HIBP de 2026 mapeados a ${name}`
						: `Conjuntos de HIBP más recientes mapeados a ${name}`
					: hibp2026.length
						? `2026 HIBP datasets mapped to ${name}`
						: `Most recent HIBP datasets mapped to ${name}`,
			html: "TABLE",
		},
	];

	for (const row of hibp2026) {
		const classes = (row.detail.dataClasses || []).map((item) => (lang === "es" ? DATA_CLASS_ES[item] || item : item));
		sections.push({
			id: slugify(row.id),
			heading: `${row.org} (${yearOf(row.date)})`,
			paragraphs: [
				lang === "es" ? hibpSpanishLead(row) : row.detail.summary,
				lang === "es"
					? `Have I Been Pwned lista ${formatCount(row.detail.pwnCount, "es")} cuentas. Clases: ${classes.join(", ")}. Es un recuento de conjunto HIBP.`
					: `Have I Been Pwned lists ${formatCount(row.detail.pwnCount, "en")} accounts. Classes: ${classes.join(", ")}. This is a HIBP dataset count.`,
				lang === "es"
					? `Fuente: <a href="${row.detail.url}" rel="noopener noreferrer">Have I Been Pwned: ${row.org}</a>.`
					: `Source: <a href="${row.detail.url}" rel="noopener noreferrer">Have I Been Pwned: ${row.org}</a>.`,
			],
		});
	}

	if (!hibp2026.length) {
		sections.push({
			id: "no-2026",
			heading: lang === "es" ? `Sin incidentes de 2026 registrados para ${name}` : `No recorded 2026 incidents for ${name}`,
			paragraphs: [
				lang === "es"
						? `No hay un incidente de 2026 publicado para ${name} en las fuentes de esta página. Para las diez empresas de la comparación de 2026, usa <a href="${mainHref}">las mayores brechas de datos de 2026</a>.`
						: `No 2026 incident for ${name} is published in the sources on this page. For the ten companies in the 2026 comparison, use <a href="${mainHref}">Biggest Data Breaches of 2026</a>.`,
			],
		});
	}

	if (hibpOlder.length) {
		sections.push({
			id: lang === "es" ? "anteriores" : "earlier",
			heading: lang === "es" ? "Conjuntos de HIBP de años anteriores" : "HIBP datasets from earlier years",
			paragraphs: [
				lang === "es"
					? "Estos conjuntos no son incidentes de 2026. El año va en cada línea."
					: "These datasets are not 2026 incidents. The year is on each line.",
				...hibpOlder.map((row) => {
					const count = formatCount(row.detail.pwnCount, lang);
					return lang === "es"
						? `${formatDate(row.date, "es")} — ${row.org} (${yearOf(row.date)}), ${count} cuentas en HIBP. <a href="${row.detail.url}" rel="noopener noreferrer">Have I Been Pwned</a>.`
						: `${formatDate(row.date, "en")} — ${row.org} (${yearOf(row.date)}), ${count} accounts in HIBP. <a href="${row.detail.url}" rel="noopener noreferrer">Have I Been Pwned</a>.`;
				}),
			],
		});
	}

	if (context) {
		sections.push({
			id: lang === "es" ? "regulador" : "regulator",
			heading: lang === "es" ? `Aviso y regulador en ${name}` : `Notice rules and regulator in ${name}`,
			paragraphs: [
				lang === "es" ? context.notification_rule.es : context.notification_rule.en,
				lang === "es" ? context.official_incident_list.es : context.official_incident_list.en,
				lang === "es"
					? `El mapa global sigue en <a href="${mapHref}">el registro de brechas</a>.`
					: `The globe map remains on the <a href="${mapHref}">breach register</a>.`,
			],
			cta: {
				href: mapHref,
				label: lang === "es" ? "Abrir el mapa de brechas" : "Open the breach map",
			},
		});
	}

	const related = clusterLinks(lang, country.slug)
		.map((item) => `<a href="${item.href}">${item.label}</a>`)
		.join("; ");
	sections.push({
		id: lang === "es" ? "cluster" : "cluster",
		heading: lang === "es" ? "Otras páginas de este grupo" : "Other pages in this cluster",
		paragraphs: [
			lang === "es"
				? `Vuelve a la <a href="${mainHref}">comparación de 2026</a>. El resto del grupo: ${related}.`
				: `Return to the <a href="${mainHref}">2026 comparison</a>. The rest of the cluster: ${related}.`,
		],
	});

	const faq = [
		{
			id: "faq-register",
			question: lang === "es" ? `¿Hay un registro de brechas de ${name} en HumanAuthn?` : `Does HumanAuthn have a ${name} breach register page?`,
			answer:
				lang === "es"
					? `Las páginas de registro por país cubren España, Brasil, Colombia, Perú, México, Estados Unidos y el Reino Unido. Los incidentes de ${name} se pueden consultar en el mapa de brechas.`
					: `Country register pages cover Spain, Brazil, Colombia, Peru, Mexico, the USA, and the UK. Incidents for ${name} can be checked on the breach map.`,
		},
		{
			id: "faq-2026",
			question: lang === "es" ? `¿Qué incidentes de 2026 hay para ${name}?` : `Which 2026 incidents are recorded for ${name}?`,
			answer: hibp2026.length
				? lang === "es"
					? `Have I Been Pwned lista ${hibp2026.map((row) => row.org).join(" y ")} como conjuntos de 2026.`
					: `Have I Been Pwned lists ${hibp2026.map((row) => row.org).join(" and ")} as 2026 datasets.`
				: lang === "es"
					? "Ninguno en los conjuntos de Have I Been Pwned de 2026. Los conjuntos disponibles son de años anteriores."
					: "None among the 2026 Have I Been Pwned datasets. The available datasets are from earlier years.",
		},
		{
			id: "faq-hibp",
			question: lang === "es" ? "¿Un recuento de HIBP es un censo de la empresa?" : "Is a HIBP count a company census?",
			answer:
				lang === "es"
					? "No. Es el número de cuentas del conjunto que indexó Have I Been Pwned. Esta página lo etiqueta como conjunto HIBP."
					: "No. It is the account count in the dataset Have I Been Pwned indexed. This page labels it as a HIBP dataset.",
		},
		{
			id: "faq-main",
			question: lang === "es" ? "¿Dónde está la comparación de 2026?" : "Where is the 2026 comparison?",
			answer:
				lang === "es"
					? "En las mayores brechas de datos de 2026, con Nestlé, IKEA, W3C, USPS, Nubank, DoorDash, Ticketmaster Brasil, Carnival, Booking.com e Instructure."
					: "In Biggest Data Breaches of 2026, covering Nestlé, IKEA, W3C, USPS, Nubank, DoorDash, Ticketmaster Brasil, Carnival, Booking.com, and Instructure.",
		},
	];

	const sources = uniqueSources([
		{ href: mainHref, label: lang === "es" ? "Las mayores brechas de datos de 2026" : "Biggest Data Breaches of 2026" },
		{ href: "https://haveibeenpwned.com", label: "Have I Been Pwned" },
		...hibp.map((row) => ({ href: row.detail.url, label: `Have I Been Pwned: ${row.org}` })),
		...(context?.notification_rule?.source_url ? [{ href: context.notification_rule.source_url, label: context.regulator.name }] : []),
	]);

	const article = {
		intro,
		takeaways,
		sections,
		faq,
		sources,
		rows: tableRows,
		tableCaption:
			lang === "es"
				? `Conjuntos de Have I Been Pwned mapeados a ${name}. Cada recuento es un recuento de conjunto HIBP.`
				: `Have I Been Pwned datasets mapped to ${name}. Each count is a HIBP dataset count.`,
	};
	article.minutes = minutesFor(article);
	return article;
}

export function countryArticle(country, lang) {
	if (country.code === "AU") {
		const article = australiaArticle(lang);
		article.minutes = minutesFor(article);
		return article;
	}
	if (!country.register) return buildHibpOnlyArticle(country, lang);
	return buildRegisterArticle(country, lang);
}

export function countryPostMeta(country, lang, article) {
	const name = countryInName(country, lang);
	const title = lang === "es" ? `Las mayores brechas de datos de 2026 en ${name}` : `Biggest Data Breaches of 2026 in ${name}`;
	const description =
		lang === "es"
			? `Brechas de datos de 2026 en ${name}. Cifras confirmadas, conjuntos de Have I Been Pwned y afirmaciones no verificadas quedan etiquetadas.`
			: `2026 data breaches in ${name}. Confirmed counts, Have I Been Pwned datasets, and unverified claims stay labeled.`;
	const summary =
		country.code === "AU"
			? lang === "es"
				? "Woolworths, Australia Post, Quest, Origin y otros incidentes de 2026, con la fuente de cada cifra."
				: "Woolworths, Australia Post, Quest, Origin, and other 2026 incidents, with the source of each figure."
			: lang === "es"
				? `Incidentes de 2026 en ${name}, con cada cifra etiquetada y enlace a la comparación global.`
				: `2026 incidents in ${name}, with each figure labeled and a link to the global comparison.`;
	return {
		slug: `biggest-data-breaches-of-2026-in-${country.slug}`,
		category: lang === "es" ? "Resumen por país" : "Country roundup",
		title,
		metaTitle: `${title} | HumanAuthn`,
		description,
		summary,
		minutes: article.minutes,
		dateLabel: lang === "es" ? "22 de diciembre de 2026" : "December 22, 2026",
	};
}
