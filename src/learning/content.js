import { borderArticle } from "./border-article.js";
import { glossaryEntries } from "./glossary.js";
import { rsa2048Article } from "./rsa-article.js";
import { mfaArticle } from "./mfa-article.js";
import { securityTokenArticle } from "./security-token-article.js";

/**
 * Learning library content.
 * The glossary (src/learning/glossary.js) is published and indexable.
 * `articles` holds published guides. An empty list shows the glossary and an
 * "Articles coming soon" state for each category.
 *
 * Adding a real article: append an object to `articles` and rebuild.
 * Required: slug, category, title, description, summary, sections.
 * Mark exactly one article `featured: true`. Do not set `sample: true`
 * (the generator refuses placeholder articles). Optional: related (slugs),
 * glossaryTerms (glossary ids). Set `draft: true` on this bundle to keep
 * new article pages noindex while they are still being written. The glossary
 * stays indexable either way.
 *
 * Spanish:
 * `learningEs` in content-es.js is published at /es/aprendizaje with the same
 * article slugs and category ids. Identity terms, passkey, and WebAuthn also have Spanish pages at
 * /es/aprendizaje/glosario/<slug>/. Every other glossary term stays English at
 * /learning/glossary/. hreflang is emitted only for pages that exist in both locales.
 *
 * Adding a category: append to `categories`. Articles point at it with
 * `category`. Filters, paths, and cards pick it up without a layout change.
 */

export const learningEn = {
	draft: false,
	locale: "en",
	htmlLang: "en",
	origin: "https://humanauthn.com",
	basePath: "/learning",
	draftDate: "2026-11-29",
	homeHref: "/",
	bookHref: "/en/book-meeting/",
	docsHref: "https://docs.verifik.co/",
	aboutHref: "https://verifik.co/en/",
	loginHref: "https://ai.verifik.co/human-authn",
	ui: {
		draftNote: "Sample draft. Placeholder copy for design review. These pages are not published for search.",
		skip: "Skip to content",
		navLabel: "Learning",
		navLearning: "Learning",
		navGlossary: "Glossary",
		navBook: "Book a meeting",
		readInSpanish: "Read in Spanish",
		readInEnglish: "Read in English",
		menu: "Open menu",
		closeMenu: "Close menu",
		homeLabel: "HumanAuthn home",
		breadcrumbLabel: "Breadcrumb",
		crumbHome: "Home",
		crumbLearning: "Learning",
		kicker: "Learning Center",
		heroTitle: "Identity, explained without the jargon.",
		heroLead:
			"A glossary and in-depth guides on authentication, cryptography, and the protocols that decide who gets in. Learn what each one means and why it matters for your security.",
		searchLabel: "Search guides",
		searchPlaceholder: "Search guides",
		filterLabel: "Filter by category",
		filterAll: "All",
		filtersNeedJs: "Filters need JavaScript. Every guide is listed below.",
		featured: "Featured",
		libraryKicker: "Library",
		libraryTitle: "Guides",
		showingOne: "Showing 1 guide",
		showingMany: "Showing {n} guides",
		empty: "No guides match that search.",
		glossaryKicker: "Glossary",
		glossaryTitle: "Glossary",
		glossaryLead:
			"Glossary entries for HumanAuthn Insights covering identity protocols, certification, post-quantum cryptography, authentication, identity systems, automated activity, and cryptography.",
		glossaryTeaser:
			"Glossary entries for HumanAuthn Insights covering identity protocols, certification, post-quantum cryptography, authentication, identity systems, automated activity, and cryptography.",
		relatedTerms: "Related terms",
		referencesTitle: "Primary references",
		glossaryBrowse: "Browse the glossary",
		glossaryFeatureKicker: "Glossary",
		glossaryFeatureTitle: "Identity standards and cryptography",
		glossaryFeatureBody:
			"Definitions for the protocols, certifications, and cryptographic terms teams use when they evaluate HumanAuthn.",
		glossaryCount: "{n} Terms",
		comingSoon: "Articles coming soon",
		comingSoonStatus: "Coming soon",
		comingSoonLead: "Guides for these topics are being written. The glossary is the reference they will use.",
		glossarySearchLabel: "Search the glossary",
		glossarySearchPlaceholder: "Search terms",
		glossaryNeedJs: "Search needs JavaScript. The full A to Z list is below.",
		glossaryEmpty: "No terms match that search.",
		lettersLabel: "Glossary letters",
		readSuffix: "min read",
		author: "HumanAuthn",
		onThisPage: "On this page",
		takeawaysTitle: "Key takeaways",
		relatedTitle: "Related guides",
		termsTitle: "Terms in this guide",
		back: "All guides",
		ctaKicker: "Next step",
		ctaTitle: "Walk a real verification flow.",
		ctaBody: "Book a meeting and we will go through the product with you. This library is a draft, and it is not a substitute for that conversation.",
		ctaBodyLive: "Book a meeting and we will go through the product with you.",
		ctaButton: "Book a meeting",
		footerBrand: "Authentication that checks the person, not the device. Built by Verifik.",
		footerRights: "All rights reserved.",
		footerLearning: "Learning",
		footerProduct: "Product",
		footerHome: "Home",
		footerDocs: "Developer docs",
		footerAbout: "About Verifik",
		footerLogin: "Log in",
		footerTools: "Free Tools",
		footerSign: "Document Signing",
		footerSignature: "Signature Generator",
		footerBreaches: "Data Breaches",
		footerLegal:
			"Face ID is a trademark of Apple Inc. Okta and Auth0 are trademarks of Okta, Inc. HumanAuthn is not affiliated with either company.",
		metaHubTitle: "Learning | HumanAuthn",
		metaHubDescription:
			"A glossary and in-depth guides on authentication, cryptography, and the protocols that decide who gets in. Learn what each one means and why it matters for your security.",
		metaGlossaryTitle: "HumanAuthn Glossary",
		metaGlossaryDescription:
			"Glossary entries for HumanAuthn Insights covering identity protocols, certification, post-quantum cryptography, authentication, identity systems, automated activity, and cryptography.",
		metaTitleSuffix: "HumanAuthn Learning",
	},
	categories: [
		{
			id: "identity",
			label: "Identity",
			blurb: "How a service recognizes a person, and the checks that support that claim.",
		},
		{
			id: "cybersecurity",
			label: "Cybersecurity",
			blurb: "Credentials, factors, and encryption: the pieces that protect access.",
		},
		{
			id: "technology",
			label: "Technology",
			blurb: "Protocols and roles that connect an application to an identity provider.",
		},
	],
	articles: [rsa2048Article, borderArticle, securityTokenArticle, mfaArticle],
	glossary: glossaryEntries,
};

export { learningEs } from "./content-es.js";
