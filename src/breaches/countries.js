/** Display order matches the brief. GB is labeled UK / Reino Unido, not the ISO name. */

export const COUNTRIES = [
	{ code: "ES", en: "Spain", es: "España", slug: { en: "spain", es: "espana" }, flag: "🇪🇸" },
	{ code: "BR", en: "Brazil", es: "Brasil", slug: { en: "brazil", es: "brasil" }, flag: "🇧🇷" },
	{ code: "CO", en: "Colombia", es: "Colombia", slug: { en: "colombia", es: "colombia" }, flag: "🇨🇴" },
	{ code: "PE", en: "Peru", es: "Perú", slug: { en: "peru", es: "peru" }, flag: "🇵🇪" },
	{ code: "MX", en: "Mexico", es: "México", slug: { en: "mexico", es: "mexico" }, flag: "🇲🇽" },
	{ code: "US", en: "USA", es: "Estados Unidos", slug: { en: "usa", es: "estados-unidos" }, flag: "🇺🇸" },
	{ code: "GB", en: "UK", es: "Reino Unido", slug: { en: "uk", es: "reino-unido" }, flag: "🇬🇧" },
];

const HUB_COUNTRY_ORDER = ["US", "GB", "CA", "AU", "ES", "BR", "CO", "PE", "MX"];

export const HUB_COUNTRIES = HUB_COUNTRY_ORDER.map((code) => {
	if (code === "CA") return { code: "CA", en: "Canada", es: "Canadá", flag: "🇨🇦" };
	if (code === "AU") return { code: "AU", en: "Australia", es: "Australia", flag: "🇦🇺" };
	return COUNTRIES.find((country) => country.code === code);
});

export const REGISTER_COUNTRY_CODES = new Set(COUNTRIES.map((country) => country.code));

export function countryByCode(code) {
	return COUNTRIES.find((country) => country.code === code);
}

export function hubCountryByCode(code) {
	return HUB_COUNTRIES.find((country) => country.code === code) || countryByCode(code);
}

export function indexPath(lang) {
	return lang === "es" ? "/es/brechas/" : "/data-breaches/";
}

export function countryPath(lang, code) {
	const country = countryByCode(code);
	const slug = country.slug[lang];
	return lang === "es" ? `/es/brechas/${slug}/` : `/data-breaches/${slug}/`;
}

export function pagePath(lang, code) {
	return code ? countryPath(lang, code) : indexPath(lang);
}
