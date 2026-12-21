import { borderArticleEs } from "./border-article.es.js";
import { glossaryEntries } from "./glossary.js";
import { glossaryEntriesEs } from "./glossary-es.js";
import { glossaryPartA } from "./glossary-es-a.js";
import { glossaryPartB } from "./glossary-es-b.js";
import { glossaryPartC } from "./glossary-es-c.js";
import { glossaryPartD } from "./glossary-es-d.js";
import { glossaryEsOAuthTerms } from "./glossary-oauth-es.js";
import { glossaryEsTerms18 } from "./glossary-es-terms-18.js";
import { rsa2048ArticleEs } from "./rsa-article.es.js";
import { mfaArticleEs } from "./mfa-article.es.js";
import { securityTokenArticleEs } from "./security-token-article.es.js";

/**
 * Spanish learning bundle. Article slugs and glossary ids stay in English.
 * Every glossary term is published at /es/aprendizaje/glosario/<slug>/.
 */
const glossaryEsById = new Map(
	[...glossaryEntriesEs, ...glossaryPartA, ...glossaryPartB, ...glossaryPartC, ...glossaryPartD, ...glossaryEsTerms18, ...glossaryEsOAuthTerms].map((term) => [term.id, term]),
);

function spanishGlossary() {
	return glossaryEntries.map((term) => {
		const translated = glossaryEsById.get(term.id);
		if (translated) {
			const aliases = [...(translated.aliases || [])];
			const english = term.term.trim();
			if (english.toLowerCase() !== translated.term.trim().toLowerCase() && !aliases.some((alias) => alias.trim().toLowerCase() === english.toLowerCase())) {
				aliases.push(english);
			}
			return { ...translated, aliases };
		}
		const aliases = [...(term.aliases || [])];
		if (term.id === "public-key-infrastructure") aliases.push("Infraestructura de clave pública");
		return { ...term, aliases, href: `/learning/glossary/${term.id}/`, publish: false };
	});
}

export const learningEs = {
	draft: false,
	locale: "es",
	htmlLang: "es",
	origin: "https://humanauthn.com",
	basePath: "/es/aprendizaje",
	glossaryBasePath: "/learning",
	glossaryIndexPath: "/es/aprendizaje/glosario/",
	publishGlossary: true,
	draftDate: "2026-11-29",
	homeHref: "/es/",
	bookHref: "/es/book-meeting/",
	docsHref: "https://docs.verifik.co/",
	aboutHref: "https://verifik.co/en/",
	loginHref: "https://ai.verifik.co/human-authn",
	ui: {
		draftNote: "Borrador de muestra. Texto provisional para revisar el diseño. Estas páginas no están publicadas para buscadores.",
		skip: "Saltar al contenido",
		navLabel: "Aprendizaje",
		navLearning: "Aprendizaje",
		navGlossary: "Glosario",
		navBook: "Agenda una reunión",
		readInSpanish: "Leer en español",
		readInEnglish: "Leer en inglés",
		menu: "Abrir menú",
		closeMenu: "Cerrar menú",
		homeLabel: "Inicio de HumanAuthn",
		breadcrumbLabel: "Ruta de navegación",
		crumbHome: "Inicio",
		crumbLearning: "Aprendizaje",
		kicker: "Centro de aprendizaje",
		heroTitle: "La identidad digital, explicada sin tecnicismos.",
		heroLead:
			"Un glosario y guías a fondo sobre autenticación, criptografía y los protocolos que deciden quién entra. Entiende qué significa cada uno y por qué importa para tu seguridad.",
		searchLabel: "Buscar guías",
		searchPlaceholder: "Buscar guías",
		filterLabel: "Filtrar por categoría",
		filterAll: "Todas",
		filtersNeedJs: "Los filtros necesitan JavaScript. Todas las guías están listadas abajo.",
		featured: "Destacada",
		libraryKicker: "Biblioteca",
		libraryTitle: "Guías",
		showingOne: "Se muestra 1 guía",
		showingMany: "Se muestran {n} guías",
		empty: "Ninguna guía coincide con esa búsqueda.",
		glossaryKicker: "Glosario",
		glossaryTitle: "Glosario",
		glossaryLead:
			"Definiciones en español de identidad, acceso, passkeys, protocolos y criptografía, incluidos WebAuthn, SSO, PKI y cifrado poscuántico.",
		glossaryTeaser:
			"El glosario completo está en español: identidad y acceso, passkeys, protocolos, certificación y criptografía.",
		relatedTerms: "Términos relacionados",
		referencesTitle: "Referencias principales",
		glossaryBrowse: "Ver el glosario",
		glossaryFeatureKicker: "Glosario",
		glossaryFeatureTitle: "Estándares de identidad y criptografía",
		glossaryFeatureBody:
			"Definiciones en español de los protocolos, certificaciones y términos criptográficos que los equipos usan al evaluar HumanAuthn.",
		glossaryCount: "{n} términos",
		comingSoon: "Artículos en preparación",
		comingSoonStatus: "Pronto",
		comingSoonLead: "Las guías de estos temas se están escribiendo. El glosario es la referencia que van a usar.",
		glossarySearchLabel: "Buscar en el glosario",
		glossarySearchPlaceholder: "Buscar términos",
		glossaryNeedJs: "La búsqueda necesita JavaScript. La lista completa de la A a la Z está abajo.",
		glossaryEmpty: "Ningún término coincide con esa búsqueda.",
		glossaryLetterEmpty: "{letter}, sin términos",
		lettersLabel: "Letras del glosario",
		readSuffix: "min de lectura",
		author: "HumanAuthn",
		onThisPage: "En esta página",
		takeawaysTitle: "Puntos clave",
		relatedTitle: "Guías relacionadas",
		termsTitle: "Términos de esta guía",
		back: "Todas las guías",
		ctaKicker: "Siguiente paso",
		ctaTitle: "Recorre un flujo de verificación real.",
		ctaBody: "Agenda una reunión y revisamos el producto contigo. Esta biblioteca es un borrador y no sustituye esa conversación.",
		ctaBodyLive: "Agenda una reunión y revisamos el producto contigo.",
		ctaButton: "Agenda una reunión",
		footerBrand: "Autenticación que comprueba a la persona, no al dispositivo. Hecho por Verifik.",
		footerRights: "Todos los derechos reservados.",
		footerLearning: "Aprendizaje",
		footerProduct: "Producto",
		footerHome: "Inicio",
		footerDocs: "Documentación",
		footerAbout: "Sobre Verifik",
		footerLogin: "Entrar",
		footerTools: "Herramientas gratuitas",
		footerSign: "Firma de documentos",
		footerSignature: "Generador de firmas",
		footerBreaches: "Brechas",
		footerBlog: "Blog",
		footerLegal:
			"Face ID es una marca de Apple Inc. Okta y Auth0 son marcas de Okta, Inc. HumanAuthn no está afiliado con ninguna de las dos.",
		metaHubTitle: "Aprendizaje | HumanAuthn",
		metaHubDescription:
			"Un glosario y guías a fondo sobre autenticación, criptografía y los protocolos que deciden quién entra. Entiende qué significa cada uno y por qué importa.",
		metaGlossaryTitle: "Glosario | HumanAuthn",
		metaGlossaryDescription:
			"Glosario en español de autenticación, autorización, passkeys, WebAuthn, SSO, PKI y criptografía poscuántica.",
		metaTitleSuffix: "Aprendizaje HumanAuthn",
	},
	categories: [
		{
			id: "identity",
			label: "Identidad",
			blurb: "Cómo un servicio reconoce a una persona, y los controles que sostienen esa afirmación.",
		},
		{
			id: "cybersecurity",
			label: "Ciberseguridad",
			blurb: "Credenciales, factores y cifrado: las piezas que protegen el acceso.",
		},
		{
			id: "technology",
			label: "Tecnología",
			blurb: "Protocolos y roles que conectan una aplicación con un proveedor de identidad.",
		},
	],
	articles: [rsa2048ArticleEs, borderArticleEs, securityTokenArticleEs, mfaArticleEs],
	glossary: spanishGlossary(),
};
