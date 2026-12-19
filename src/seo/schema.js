/** Shared JSON-LD nodes for pre-rendered non-homepage pages. */

export const ORIGIN = "https://humanauthn.com";
export const ORG_ID = `${ORIGIN}/#organization`;
export const WEBSITE_ID = `${ORIGIN}/#website`;
export const LOGO_URL = `${ORIGIN}/og/og-humanauthn.png`;
export const OG_IMAGE = LOGO_URL;

export const organizationNode = {
	"@type": "Organization",
	"@id": ORG_ID,
	name: "HumanAuthn",
	url: `${ORIGIN}/`,
	logo: LOGO_URL,
	parentOrganization: {
		"@type": "Organization",
		name: "Verifik",
		url: "https://verifik.co",
	},
	sameAs: [
		"https://www.linkedin.com/company/humanauthn/",
		"https://www.youtube.com/channel/UCVe8WbruOzlGur3UJNiwxPg",
		"https://x.com/humanauthn",
	],
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "sales",
		url: `${ORIGIN}/en/book-meeting/`,
	},
};

export const websiteNode = {
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: "HumanAuthn",
	url: `${ORIGIN}/`,
	publisher: { "@id": ORG_ID },
};

export function orgRef() {
	return { "@id": ORG_ID };
}

export function websiteRef() {
	return { "@id": WEBSITE_ID };
}

export function breadcrumbList(items) {
	return {
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			...(item.url ? { item: item.url } : {}),
		})),
	};
}

export function graph(nodes) {
	return {
		"@context": "https://schema.org",
		"@graph": [organizationNode, websiteNode, ...nodes],
	};
}

export function jsonLdText(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function jsonLdScript(data) {
	return `<script type="application/ld+json">${jsonLdText(data)}</script>`;
}

export function pageGraph(nodes) {
	return jsonLdText(graph(nodes));
}
