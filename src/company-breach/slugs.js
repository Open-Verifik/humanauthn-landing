/** Company analysis matchers. Keep AT&T exact so names like Wattpad do not match. */

export const WAVE1_COMPANIES = [
	{
		slug: "23andme",
		company: "23andMe",
		names: ["23andme", "23 and me"],
		domains: ["23andme.com"],
		country: "US",
	},
	{
		slug: "att",
		company: "AT&T",
		names: ["att", "atandt", "allegedatt"],
		domains: ["att.com"],
		country: "US",
	},
	{
		slug: "change-healthcare",
		company: "Change Healthcare",
		names: ["changehealthcare", "changehealthcareunitedhealthgroup"],
		prefixes: ["changehealthcare"],
		domains: ["changehealthcare.com"],
		country: "US",
	},
	{
		slug: "coinbase",
		company: "Coinbase",
		names: ["coinbase"],
		domains: ["coinbase.com"],
		country: "US",
	},
	{
		slug: "discord",
		company: "Discord",
		names: ["discord"],
		domains: ["discord.com", "discordapp.com"],
		country: "US",
	},
	{
		slug: "doordash",
		company: "DoorDash",
		names: ["doordash"],
		prefixes: ["doordash"],
		domains: ["doordash.com"],
		country: "US",
	},
	{
		slug: "equifax",
		company: "Equifax",
		names: ["equifax"],
		domains: ["equifax.com"],
		country: "US",
	},
	{
		slug: "facebook",
		company: "Facebook",
		names: ["facebook"],
		domains: [],
		country: "US",
	},
	{
		slug: "santander",
		company: "Santander",
		names: ["santander"],
		prefixes: ["santander"],
		domains: ["santander.com", "santander.co.uk", "santander.com.br"],
		country: "ES",
	},
	{
		slug: "t-mobile",
		company: "T-Mobile",
		names: ["tmobile"],
		domains: ["t-mobile.com", "tmobile.com"],
		country: "US",
	},
	{
		slug: "ticketmaster",
		company: "Ticketmaster",
		names: ["ticketmaster", "ticketmasterbrasil", "ticketmasterbrazil"],
		prefixes: ["ticketmaster"],
		domains: ["ticketmaster.com", "ticketmaster.com.br"],
		country: "US",
	},
	{
		slug: "uber",
		company: "Uber",
		names: ["uber"],
		domains: ["uber.com"],
		country: "US",
	},
	{
		slug: "booking-com",
		company: "Booking.com",
		names: ["bookingcom"],
		domains: ["booking.com"],
		country: "NL",
	},
	{
		slug: "carnival",
		company: "Carnival Corporation",
		names: ["carnival", "carnivalcorporation"],
		domains: ["carnivalcorp.com", "carnival.com"],
		country: "US",
	},
	{
		slug: "instructure",
		company: "Instructure (Canvas)",
		names: ["instructure", "instructurecanvas"],
		domains: ["instructure.com", "canvas.instructure.com"],
		country: "US",
	},
	{
		slug: "w3c",
		company: "W3C",
		names: ["w3c", "worldwidewebconsortium", "worldwidewebconsortiumw3c"],
		domains: ["w3.org"],
		country: "US",
	},
	{
		slug: "nubank",
		company: "Nubank",
		names: ["nubank", "nu"],
		domains: ["nubank.com.br", "nubank.com", "nu.com.br", "nu.com"],
		country: "BR",
	},
	{
		slug: "usps",
		company: "USPS",
		names: ["usps", "unitedstatespostalservice", "uspostalservice"],
		domains: ["usps.com", "usps.gov"],
		country: "US",
	},
	{
		slug: "ikea",
		company: "IKEA",
		names: ["ikea", "ingka", "ingkagroup"],
		prefixes: ["ikea"],
		domains: ["ikea.com", "ingka.com"],
		country: "FI",
	},
	{
		slug: "nestle",
		company: "Nestlé",
		names: ["nestle", "nestlé"],
		domains: ["nestle.com"],
		country: "CH",
	},
	{
		slug: "clinica-uros",
		company: "Clínica UROS S.A.S.",
		names: ["clinicauros", "clinicaurossas", "clinicaurosas"],
		domains: ["clinicauros.com"],
		country: "CO",
	},
	{
		slug: "hargreaves-lansdown",
		company: "Hargreaves Lansdown",
		names: ["hargreaveslansdown"],
		domains: ["hl.co.uk"],
		country: "GB",
	},
	{
		slug: "avant",
		company: "Avant",
		names: ["avant", "avantllc"],
		domains: ["avant.com"],
		country: "US",
	},
	{
		slug: "redsys",
		company: "Redsys",
		names: ["redsys"],
		domains: ["redsys.es"],
		country: "ES",
	},
	{
		slug: "ryanair",
		company: "Ryanair",
		names: ["ryanair", "ryanairviapaymentproviderapexx"],
		prefixes: ["ryanair"],
		domains: ["ryanair.com"],
		country: "ES",
	},
	{
		slug: "gol",
		company: "Gol",
		names: ["gol", "gollinhasaereas", "gollinhasaereasinteligentes"],
		domains: ["voegol.com.br"],
		country: "BR",
	},
	{
		slug: "laliga",
		company: "LaLiga",
		names: ["laliga"],
		domains: ["laliga.com"],
		country: "ES",
	},
	{
		slug: "stanley-black-decker",
		company: "Stanley Black & Decker",
		names: ["stanleyblackdecker", "stanleyblackanddecker"],
		domains: ["stanleyblackanddecker.com"],
		country: "US",
	},
	{
		slug: "agencia-tributaria",
		company: "Agencia Tributaria",
		names: ["agenciatributaria", "aeat", "agenciaestataldeadministraciontributaria"],
		domains: ["agenciatributaria.gob.es", "agenciatributaria.es", "sede.agenciatributaria.gob.es"],
		country: "ES",
	},
	{
		slug: "aena",
		company: "Aena",
		names: ["aena"],
		domains: ["aena.es"],
		country: "ES",
	},
	{
		slug: "pelayo",
		company: "Pelayo Seguros",
		names: ["pelayo", "pelayoseguros"],
		domains: ["pelayo.com"],
		country: "ES",
	},
	{
		slug: "adecco-group",
		company: "Adecco Group",
		names: ["adeccogroup", "adeccogroupag"],
		domains: [],
		country: "CH",
	},
	{
		slug: "apollo-global-management",
		company: "Apollo Global Management",
		names: ["apolloglobalmanagement", "apollogroupmanagement"],
		domains: ["apollo.com"],
		country: "US",
	},
];

export function normalizeCompanyToken(value) {
	return String(value || "")
		.toLowerCase()
		.normalize("NFKD")
		.replace(/&/g, "")
		.replace(/[^a-z0-9]+/g, "");
}

export function normalizeCompanyDomain(value) {
	return String(value || "")
		.trim()
		.toLowerCase()
		.replace(/^https?:\/\//, "")
		.replace(/^www\./, "")
		.split("/")[0];
}

function nameMatches(company, token) {
	if (!token) return false;
	if ((company.names || []).includes(token)) return true;
	return (company.prefixes || []).some((prefix) => token === prefix || token.startsWith(prefix));
}

export function matchCompanySlug({ organization = "", domain = "", hibpName = "" } = {}) {
	const host = normalizeCompanyDomain(domain);
	const tokens = [organization, hibpName].map(normalizeCompanyToken).filter(Boolean);
	for (const company of WAVE1_COMPANIES) {
		if (host && (company.domains || []).includes(host)) return company.slug;
		if (tokens.some((token) => nameMatches(company, token))) return company.slug;
	}
	return null;
}

export function companyBySlugToken(slug) {
	return WAVE1_COMPANIES.find((company) => company.slug === slug) || null;
}

export function analysisPath(lang, slug) {
	if (!slug) return "";
	return lang === "es" ? `/es/brechas/${slug}/` : `/data-breach/${slug}/`;
}
