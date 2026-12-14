import { borderArticleEs } from "./border-article.es.js";
import { glossaryEntries } from "./glossary.js";
import { glossaryEntriesEs } from "./glossary-es.js";

/**
 * Spanish learning bundle. Article slugs and glossary ids stay in English.
 * Identity terms, passkey, and WebAuthn are published at /es/aprendizaje/glosario/<slug>/.
 * Other glossary links still point at /learning/glossary/.
 */
const glossaryEsById = new Map(glossaryEntriesEs.map((term) => [term.id, term]));

function spanishGlossary() {
	return glossaryEntries.map((term) => {
		const translated = glossaryEsById.get(term.id);
		if (translated) return translated;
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
		kicker: "Aprendizaje HumanAuthn",
		heroTitle: "Un lenguaje más claro para la identidad.",
		heroLead:
			"Los términos de identidad y acceso, passkey y WebAuthn están en español. El resto del glosario y la guía sobre RSA-2048 siguen en inglés. Esta guía explica la divulgación de diciembre de 2026 sobre sistemas fronterizos, y por qué cifrar los registros no bastó.",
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
			"Definiciones en español de autenticación, autorización, verificación de identidad, recuperación de cuenta, pruebas de humanidad, presencia y autenticidad, passkey y WebAuthn. Los demás términos siguen en inglés.",
		glossaryTeaser:
			"Los términos de identidad y acceso, passkey y WebAuthn están en español. El resto del glosario, sobre protocolos, certificación y criptografía, sigue en inglés.",
		glossarySubtitle: "Estándares de identidad y criptografía",
		relatedTerms: "Términos relacionados",
		referencesTitle: "Referencias principales",
		glossaryBrowse: "Ver el glosario",
		glossaryFeatureKicker: "Glosario",
		glossaryFeatureTitle: "Estándares de identidad y criptografía",
		glossaryFeatureBody:
			"Definiciones de los protocolos, certificaciones y términos criptográficos que los equipos usan al evaluar HumanAuthn. Los términos de identidad y acceso, passkey y WebAuthn están en español; el resto del glosario, en inglés.",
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
		footerLegal:
			"Face ID es una marca de Apple Inc. Okta y Auth0 son marcas de Okta, Inc. HumanAuthn no está afiliado con ninguna de las dos.",
		metaHubTitle: "Aprendizaje | HumanAuthn",
		metaHubDescription:
			"Guía en español sobre la divulgación fronteriza de 2026 y por qué el cifrado no bastó. Parte del glosario de identidad, passkey y WebAuthn está en español.",
		metaGlossaryTitle: "Glosario | HumanAuthn",
		metaGlossaryDescription:
			"Definiciones en español de autenticación, autorización, verificación de identidad, passkey y WebAuthn. El resto del glosario sigue en inglés.",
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
	articles: [borderArticleEs],
	glossary: spanishGlossary(),
};
