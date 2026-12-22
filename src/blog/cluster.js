/** Country cluster around Biggest Data Breaches of 2026. English slugs on both locales, matching the main post slug. */

export const CLUSTER_PUBLISHED = "2026-12-22";

export const CLUSTER_COUNTRIES = [
	{
		code: "CO",
		slug: "colombia",
		en: "Colombia",
		es: "Colombia",
		register: { en: "/data-breaches/colombia/", es: "/es/brechas/colombia/" },
	},
	{
		code: "PE",
		slug: "peru",
		en: "Peru",
		es: "Perú",
		register: { en: "/data-breaches/peru/", es: "/es/brechas/peru/" },
	},
	{
		code: "ES",
		slug: "spain",
		en: "Spain",
		es: "España",
		register: { en: "/data-breaches/spain/", es: "/es/brechas/espana/" },
	},
	{
		code: "MX",
		slug: "mexico",
		en: "Mexico",
		es: "México",
		register: { en: "/data-breaches/mexico/", es: "/es/brechas/mexico/" },
	},
	{
		code: "BR",
		slug: "brazil",
		en: "Brazil",
		es: "Brasil",
		register: { en: "/data-breaches/brazil/", es: "/es/brechas/brasil/" },
	},
	{
		code: "US",
		slug: "usa",
		en: "USA",
		enIn: "the USA",
		es: "Estados Unidos",
		esIn: "Estados Unidos",
		register: { en: "/data-breaches/usa/", es: "/es/brechas/estados-unidos/" },
	},
	{
		code: "GB",
		slug: "uk",
		en: "UK",
		enIn: "the UK",
		es: "Reino Unido",
		esIn: "el Reino Unido",
		register: { en: "/data-breaches/uk/", es: "/es/brechas/reino-unido/" },
	},
	{
		code: "CA",
		slug: "canada",
		en: "Canada",
		es: "Canadá",
		register: null,
	},
	{
		code: "AU",
		slug: "australia",
		en: "Australia",
		es: "Australia",
		register: null,
	},
];

export function countryPostSlug(country) {
	return `biggest-data-breaches-of-2026-in-${country.slug}`;
}

export function countryPostPath(lang, country) {
	const slug = countryPostSlug(country);
	return lang === "es" ? `/es/blog/${slug}/` : `/blog/${slug}/`;
}

export function countryBySlug(slug) {
	return CLUSTER_COUNTRIES.find((country) => country.slug === slug) || null;
}

export function countryInName(country, lang) {
	if (lang === "es") return country.esIn || country.es;
	return country.enIn || country.en;
}
