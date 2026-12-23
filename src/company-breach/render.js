import { COPY_A } from "../copyA.js";
import { LINKS } from "../i18n.js";
import { IA, footer, logo } from "../pageA.js";
import { breadcrumbList, orgRef, pageGraph, websiteRef } from "../seo/schema.js";
import { companyBreachCopy } from "./copy.js";

const SITE = "https://humanauthn.com";
const FONT_HREF =
	"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap";
const OG_IMAGE_BREACH_EN = "https://humanauthn.com/og/og-data-breach.png";
const OG_IMAGE_BREACH_ES = "https://humanauthn.com/og/og-data-breach-es.png";

function ogImageFor(lang) {
	return lang === "en" ? OG_IMAGE_BREACH_EN : OG_IMAGE_BREACH_ES;
}

const esc = (value) =>
	String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function chips(items, kind) {
	return `<ul class="cb-chips cb-chips--${esc(kind)}">${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

function jsonLd(company, locale, copy, url, alternateUrl, ogImage) {
	return pageGraph([
		breadcrumbList([
			{ name: copy.crumbHome, url: `${SITE}${copy.home === "/" ? "/" : copy.home}` },
			{ name: copy.crumbBreaches, url: `${SITE}${copy.crumbBreachesHref}` },
			{ name: company.company, url },
		]),
		{
			"@type": "Article",
			headline: locale.h1,
			description: locale.description,
			image: ogImage,
			datePublished: company.datePublished,
			dateModified: company.dateModified,
			inLanguage: copy.lang,
			author: orgRef(),
			publisher: orgRef(),
			mainEntityOfPage: url,
			isPartOf: websiteRef(),
		},
		{
			"@type": "WebPage",
			name: locale.title,
			description: locale.description,
			url,
			inLanguage: copy.lang,
			isPartOf: websiteRef(),
			about: { "@type": "Organization", name: company.company },
			primaryImageOfPage: ogImage,
			relatedLink: alternateUrl,
		},
	]);
}

export function companyBreachDocument(company, lang) {
	const copy = companyBreachCopy[lang];
	const locale = company[lang];
	const t = COPY_A[lang];
	const links = LINKS[lang];
	const self = company.paths[lang];
	const url = `${SITE}${self}`;
	const enUrl = `${SITE}${company.paths.en}`;
	const esUrl = `${SITE}${company.paths.es}`;
	const home = copy.home;
	const foot = { logoHref: home, hashBase: home, playLogo: true, lang };
	const ogImage = ogImageFor(lang);

	const facts = locale.facts
		.map(
			(fact) => `<li class="cb-fact">
				<span class="cb-fact__label">${esc(fact.label)}</span>
				<strong>${esc(fact.value)}</strong>
				<span class="cb-fact__note">${esc(fact.note)}</span>
			</li>`,
		)
		.join("");

	const timeline = locale.timeline
		.map((item, index) => {
			const latest = Boolean(item.latest) || index === 0;
			const exposed = item.exposed?.length
				? `<div class="cb-incident__exposed"><p class="cb-incident__exposed-label">${esc(copy.exposedLabel)}</p>${chips(item.exposed, "confirmed")}</div>`
				: "";
			return `<article class="cb-incident${latest ? " is-latest" : ""}" id="${esc(item.id)}">
				<span class="cb-incident__rail" aria-hidden="true"><span class="cb-incident__node"></span></span>
				<div class="cb-incident__card">
					<div class="cb-incident__meta">
						<div class="cb-incident__pills">
							<span class="cb-incident__date">${esc(item.datePill || item.date)}</span>
							<span class="cb-incident__kicker">${esc(item.metaPill || item.kicker)}</span>
						</div>
						${item.impact ? `<span class="cb-incident__impact">${esc(item.impact)}</span>` : ""}
					</div>
					<h3>${esc(item.title)}</h3>
					<p>${esc(item.summary || item.body)}</p>
					${exposed}
				</div>
			</article>`;
		})
		.join("");

	const compromised = locale.compromised
		.map((block) => {
			const hibp =
				block.hibp?.length
					? `<h4>${esc(block.hibpLabel)}</h4>${chips(block.hibp, "hibp")}${block.hibpNote ? `<p class="cb-note">${esc(block.hibpNote)}</p>` : ""}`
					: "";
			return `<article class="cb-data" id="${esc(block.id)}">
				<h3>${esc(block.heading)}</h3>
				<h4>${esc(block.confirmedLabel)}</h4>
				${chips(block.confirmed, "confirmed")}
				${hibp}
				<h4>${esc(block.notConfirmedLabel)}</h4>
				${chips(block.notConfirmed, "safe")}
				${block.extra ? `<p class="cb-note">${esc(block.extra)}</p>` : ""}
			</article>`;
		})
		.join("");

	const sources = locale.sources
		.map(
			(source) =>
				`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a> <span class="cb-publisher">${esc(source.publisher)}</span></li>`,
		)
		.join("");

	const related = locale.related
		.map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`)
		.join("");

	const tabs = [
		{ id: "quick-facts", label: copy.factsTitle },
		{ id: "timeline", label: copy.timelineTab },
		{ id: "compromised-data", label: copy.compromisedTitle },
		{ id: "sources", label: copy.sourcesTab },
	];

	const tabButtons = tabs
		.map(
			(tab, index) =>
				`<button type="button" class="cb-tab${index === 0 ? " is-active" : ""}" role="tab" id="tab-${esc(tab.id)}" aria-controls="${esc(tab.id)}" aria-selected="${index === 0 ? "true" : "false"}" tabindex="${index === 0 ? "0" : "-1"}">${esc(tab.label)}</button>`,
		)
		.join("");

	const body = `
	<div class="cb-wash" aria-hidden="true"></div>
	<main>
		<header class="cb-bar">
			<div class="va-container cb-bar__inner">
				<a class="va-logo va-logo--play" href="${esc(home)}" aria-label="HumanAuthn">${logo}</a>
				<div class="cb-bar__actions">
					<a class="va-attack" href="${esc(copy.underAttackHref)}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1" fill="currentColor"/></svg><span>${esc(copy.underAttack)}</span></a>
					<div class="va-lang">
						<button type="button" class="va-lang__btn" aria-label="${esc(copy.langLabel)}" aria-expanded="false" aria-haspopup="true" data-dropdown>${IA.globe}<span class="va-lang__code">${lang.toUpperCase()}</span></button>
						<div class="va-nav__menu va-nav__menu--right">
							<button type="button" data-lang="es" data-href="${esc(company.paths.es)}" class="${lang === "es" ? "is-active" : ""}">Español</button>
							<button type="button" data-lang="en" data-href="${esc(company.paths.en)}" class="${lang === "en" ? "is-active" : ""}">English</button>
						</div>
					</div>
				</div>
			</div>
		</header>
		<div class="cb-top">
			<section class="cb-hero">
				<div class="va-container cb-hero__inner">
					<nav class="cb-crumbs" aria-label="${lang === "es" ? "Migas de pan" : "Breadcrumb"}">
						<a href="${esc(home)}">${esc(copy.crumbHome)}</a>
						<span aria-hidden="true">/</span>
						<a href="${esc(copy.crumbBreachesHref)}">${esc(copy.crumbBreaches)}</a>
						<span aria-hidden="true">/</span>
						<span>${esc(company.company)}</span>
					</nav>
					<p class="cb-pill">${esc(copy.eyebrow)}</p>
					<h1>${esc(locale.h1)}</h1>
					<p class="cb-summary">${esc(locale.summary)}</p>
				</div>
			</section>
		</div>

		<section class="cb-menu" id="breach-details">
			<div class="cb-tabs" data-tabs>
				<div class="va-container">
					<div class="cb-tabs__list" role="tablist" aria-label="${esc(copy.tabsLabel)}">${tabButtons}</div>
				</div>
			</div>
			<div class="cb-panels">
				<section class="cb-section cb-panel" id="quick-facts" role="tabpanel" tabindex="0" aria-labelledby="tab-quick-facts" data-panel="quick-facts">
					<div class="va-container">
						<h2 id="cb-facts-title">${esc(copy.factsTitle)}</h2>
						<ul class="cb-facts">${facts}</ul>
					</div>
				</section>
				<section class="cb-section cb-panel" id="timeline" role="tabpanel" tabindex="0" aria-labelledby="tab-timeline" data-panel="timeline" hidden>
					<div class="va-container">
						<h2 id="cb-timeline-title">${esc(copy.timelineTitle)}</h2>
						<div class="cb-timeline">${timeline}</div>
					</div>
				</section>
				<section class="cb-section cb-panel" id="compromised-data" role="tabpanel" tabindex="0" aria-labelledby="tab-compromised-data" data-panel="compromised-data" hidden>
					<div class="va-container">
						<h2 id="cb-data-title">${esc(copy.compromisedTitle)}</h2>
						<div class="cb-data-grid">${compromised}</div>
					</div>
				</section>
				<section class="cb-section cb-panel cb-sources" id="sources" role="tabpanel" tabindex="0" aria-labelledby="tab-sources" data-panel="sources" hidden>
					<div class="va-container">
						<h2 id="cb-sources-title">${esc(copy.sourcesTitle)}</h2>
						<div class="cb-sources__grid">
							<div class="cb-sources__card">
								<h3>${esc(copy.sourcesHeading)}</h3>
								<ul>${sources}</ul>
							</div>
							<div class="cb-sources__card">
								<h3>${esc(copy.relatedHeading)}</h3>
								<ul>${related}</ul>
							</div>
						</div>
						<p class="cb-disclaimer">${esc(copy.disclaimer)}</p>
					</div>
				</section>
			</div>
		</section>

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
		</section>
	</main>
	${footer(t, links, foot)}`;

	return `<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(locale.title)}</title>
	<meta name="description" content="${esc(locale.description)}" />
	<link rel="canonical" href="${esc(url)}" />
	<link rel="alternate" hreflang="en" href="${esc(enUrl)}" />
	<link rel="alternate" hreflang="es" href="${esc(esUrl)}" />
	<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#f9f6f3" />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:url" content="${esc(url)}" />
	<meta property="og:title" content="${esc(locale.title)}" />
	<meta property="og:description" content="${esc(locale.description)}" />
	<meta property="og:image" content="${ogImage}" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="${esc(locale.title)}" />
	<meta name="twitter:description" content="${esc(locale.description)}" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="${FONT_HREF}" rel="stylesheet" />
	<noscript>
		<style>
			.cb-panel[hidden] { display: block !important; }
			.cb-tabs { display: none; }
		</style>
	</noscript>
	<script type="application/ld+json">${jsonLd(company, locale, copy, url, lang === "en" ? esUrl : enUrl, ogImage)}</script>
</head>
<body class="va page-company-breach">
	${body}
	<script type="module" src="/src/company-breach/ui.js"></script>
</body>
</html>
`;
}
