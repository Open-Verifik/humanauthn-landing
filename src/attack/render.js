import { COPY_A } from "../copyA.js";
import { LINKS } from "../i18n.js";
import { attackPill, footer, logo } from "../pageA.js";
import { attackCopy } from "./copy.js";

const FONT_HREF =
	"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap";

const esc = (value) =>
	String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const icons = [
	`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.2-2.8 7.8-7 9-4.2-1.2-7-4.8-7-9V6z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
	`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.2 4.6L19 8.2l-3.4 3.3.8 4.8L12 14.8 7.6 16.3l.8-4.8L5 8.2l4.8-.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
	`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
	`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.2 19c.8-2.8 3-4.3 5.8-4.3s5 1.5 5.8 4.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
];

function jsonLd(copy) {
	const data = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name: copy.title,
		description: copy.description,
		url: copy.url,
		inLanguage: copy.lang,
		isPartOf: { "@type": "WebSite", name: "HumanAuthn", url: "https://humanauthn.com/" },
	};
	return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function attackDocument(lang) {
	const copy = attackCopy[lang];
	const t = COPY_A[lang];
	const links = LINKS[lang];
	const benefits = copy.benefits
		.map(
			(item, index) => `
			<li class="ua-benefit">
				<span class="ua-benefit__icon">${icons[index]}</span>
				<div>
					<h2>${esc(item.title)}</h2>
					<p>${esc(item.body)}</p>
				</div>
			</li>`,
		)
		.join("");
	const body = `
	<main class="ua">
		<header class="ua-bar">
			<div class="va-container ua-bar__inner">
				<a class="va-logo" href="${esc(copy.home)}" aria-label="HumanAuthn">${logo}</a>
				<div class="ua-bar__actions">
					${attackPill(lang)}
					<a class="ua-lang" href="${esc(copy.otherPath)}" hreflang="${lang === "es" ? "en" : "es"}">${lang === "es" ? "English" : "Español"}</a>
				</div>
			</div>
		</header>
		<div class="va-container ua-grid">
			<section class="ua-copy" aria-labelledby="ua-title">
				<p class="ua-eyebrow">${esc(copy.eyebrow)}</p>
				<h1 id="ua-title">${esc(copy.heading)}</h1>
				<ul class="ua-benefits">${benefits}</ul>
			</section>
			<section class="ua-card" aria-labelledby="ua-form-title">
				<h2 id="ua-form-title">${esc(copy.formTitle)}</h2>
				<form class="ua-form" data-lang="${lang}" action="${esc(lang === "es" ? "/es/book-meeting/" : "/en/book-meeting/")}" method="get">
					<label>${esc(copy.name)}
						<input name="name" type="text" autocomplete="name" required />
					</label>
					<label>${esc(copy.email)}
						<input name="email" type="email" autocomplete="email" required />
					</label>
					<label>${esc(copy.company)}
						<input name="company" type="text" autocomplete="organization" required />
					</label>
					<label>${esc(copy.country)}
						<input name="country" type="text" autocomplete="country-name" required />
					</label>
					<label>${esc(copy.happening)}
						<textarea name="happening" rows="4" required></textarea>
					</label>
					<button type="submit" class="va-btn va-btn--violet va-btn--block">${esc(copy.submit)}</button>
					<p class="ua-note">${esc(copy.note)}</p>
				</form>
			</section>
		</div>
	</main>
	${footer(t, links, { logoHref: copy.home, hashBase: copy.home, lang })}`;

	return `<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(copy.title)}</title>
	<meta name="description" content="${esc(copy.description)}" />
	<link rel="canonical" href="${esc(copy.url)}" />
	<link rel="alternate" hreflang="en" href="${esc(attackCopy.en.url)}" />
	<link rel="alternate" hreflang="es" href="${esc(attackCopy.es.url)}" />
	<link rel="alternate" hreflang="x-default" href="${esc(attackCopy.en.url)}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#f9f6f3" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:url" content="${esc(copy.url)}" />
	<meta property="og:title" content="${esc(copy.title)}" />
	<meta property="og:description" content="${esc(copy.description)}" />
	<meta property="og:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="${esc(copy.title)}" />
	<meta name="twitter:description" content="${esc(copy.description)}" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="${FONT_HREF}" rel="stylesheet" />
	<script type="application/ld+json">${jsonLd(copy)}</script>
</head>
<body class="va page-attack">
	${body}
	<script type="module" src="/src/attack/form.js"></script>
</body>
</html>
`;
}
