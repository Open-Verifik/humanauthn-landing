import { COPY_B } from "../copyB.js";
import { LINKS } from "../i18n.js";
import { IA, esc, footer, nav } from "../pageA.js";
import { breadcrumbList, pageGraph, websiteRef } from "../seo/schema.js";

export const DEMO = "/en/book-meeting/";
export const DOCS = LINKS.en.docs;
export const PASSWORDLESS = "/products/passwordless-login/";
export const SSO = "/products/passwordless-sso/";
export const FACE = "/products/face-authentication/";
export const DIGITAL = "/products/digital-id-platform/";
export const VC = "/products/verifiable-credentials/";
export const CIAM = "/solutions/customer-iam/";
export const ENCRYPT = "/products/data-encryption/";
export const PKI = "/products/public-key-infrastructure/";

export { esc };

export function link(href, text) {
	return `<a href="${esc(href)}">${esc(text)}</a>`;
}

const arrow = `<svg class="pp-gap__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 9.5L12 15l5.5-5.5"/></svg>`;
const sparkle = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></svg>`;

export const lineIcon = (body) =>
	`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const mark = (kind) => {
	const path = kind === "yes" ? '<path d="M8 12.3l2.7 2.7L16.2 9.4"/>' : '<path d="M9 9l6 6M15 9l-6 6"/>';
	return `<span class="pp-cmp__mark pp-cmp__mark--${kind}" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
};

export function button(className, href, label, { external = false } = {}) {
	const attrs = external ? ' target="_blank" rel="noopener"' : "";
	return `<a class="va-btn ${className}" href="${esc(href)}"${attrs}>${esc(label)} ${IA.circleChevron}</a>`;
}

function mockHead(title) {
	return `<div class="vb-mock__head"><span class="vb-mock__brand">${sparkle}${esc(title)}</span><span class="vb-mock__dot"></span></div>`;
}

function mockStatus(label) {
	return `<p class="vb-mock__status">${IA.checkCircle}${esc(label)}</p>`;
}

function mockFields(labels) {
	return `<ul class="vb-mock__fields">${labels.map((label) => `<li><span class="vb-mock__ok">${IA.check}</span>${esc(label)}</li>`).join("")}</ul>`;
}

/** Same three mock cards as Passwordless Login: enroll, checklist, result. */
export function stepMocks(enroll, check, prove) {
	return [
		`<div class="vb-mock">${mockHead(enroll.head)}<div class="vb-mock__person"><img src="/img/avatar-man.webp" alt="" width="44" height="44" /><div><i></i><i></i><i></i></div></div>${mockStatus(enroll.status)}</div>`,
		`<div class="vb-mock">${mockHead(check.head)}${mockFields(check.fields)}${mockStatus(check.status)}</div>`,
		`<div class="vb-mock vb-mock--welcome"><img src="/img/avatar-welcome.webp" alt="" width="52" height="52" /><strong>${esc(prove.title)}</strong>${prove.lines.map((line) => `<span>${esc(line)}</span>`).join("")}${mockStatus(prove.status)}</div>`,
	];
}

function rows(items) {
	return items
		.map(
			([icon, title, body]) => `
			<div class="vb-row" tabindex="0">
				<span class="vb-row__icon">${icon}</span>
				<div><strong>${title}</strong><span>${body}</span></div>
			</div>`,
		)
		.join("");
}

export function hero({ title, lead, leadHtml, primary, secondary }) {
	return `<section class="vb-hero">
		<div class="va-container vb-hero__inner">
			<h1 class="vb-hero__title">${esc(title)}</h1>
			<p class="va-hero__sub">${leadHtml || esc(lead)}</p>
			<div class="va-ctas">
				${button("va-btn--violet va-btn--lg", primary.href, primary.label, primary)}
				${button(secondary.className || "va-btn--glass va-btn--lg", secondary.href, secondary.label, secondary)}
			</div>
		</div>
	</section>`;
}

export function gaps({ title, lead, items, two = false, cta, gap = "✕ THE GAP", withHa = "✓ WITH H/" }) {
	return `<section class="va-section pp-gaps">
		<div class="va-container">
			<div class="va-center">
				<h2 class="va-h2 va-h2--center">${esc(title)}</h2>
				<p class="va-lead va-lead--center">${esc(lead)}</p>
			</div>
			<div class="va-grid3 pp-gaps__grid${two ? " pp-gaps__grid--2" : ""}">
				${items
					.map(
						([bad, badBody, good, goodBody]) => `
						<article class="pp-gap">
							<div class="pp-gap__top">
								<span class="pp-gap__chip">${esc(gap)}</span>
								<h3 class="pp-gap__struck">${esc(bad)}</h3>
								<p>${badBody}</p>
							</div>
							<span class="pp-gap__arrow" aria-hidden="true">${arrow}</span>
							<div class="pp-gap__bottom">
								<span class="pp-gap__chip pp-gap__chip--ha">${esc(withHa)}</span>
								<h3>${esc(good)}</h3>
								<p>${goodBody}</p>
							</div>
						</article>`,
					)
					.join("")}
			</div>
			${cta ? `<div class="va-center vb-mt">${button("va-btn--violet", cta.href, cta.label, cta)}</div>` : ""}
		</div>
	</section>`;
}

export function steps({ title, lead, items, mocks, cta }) {
	return `<section class="va-section" id="steps">
		<div class="va-container">
			<h2 class="va-h2">${esc(title)}</h2>
			<p class="vb-body">${esc(lead)}</p>
			<div class="va-grid3 vb-trio">
				${items
					.map(
						([name, body], i) => `
						<article class="vb-trio__card">
							<div class="vb-trio__stage">${mocks[i]}</div>
							<span class="vb-tag">${esc(String(i + 1).padStart(2, "0"))}</span>
							<h3>${esc(name)}</h3>
							<p>${body}</p>
						</article>`,
					)
					.join("")}
			</div>
			<div class="vb-mt">${button(cta.className || "va-btn--outline-dark", cta.href, cta.label, cta)}</div>
		</div>
	</section>`;
}

export function pointList({ id, title, lead, items, cta, tight = false }) {
	return `<section class="va-section${tight ? " va-section--tight" : ""}"${id ? ` id="${id}"` : ""}>
		<div class="va-container vb-two pp-split">
			<div>
				<h2 class="va-h2">${esc(title)}</h2>
				<p class="vb-body">${esc(lead)}</p>
				${cta ? `<div class="vb-mt">${button("va-btn--violet", cta.href, cta.label, cta)}</div>` : ""}
			</div>
			<div class="vb-panel pp-points">${rows(items)}</div>
		</div>
	</section>`;
}

export function checkList({ title, lead, lines, cta }) {
	return `<section class="va-section">
		<div class="va-container vb-two">
			<div>
				<h2 class="va-h2">${esc(title)}</h2>
				<p class="vb-body">${esc(lead)}</p>
				${cta ? `<div class="vb-mt">${button("va-btn--violet", cta.href, cta.label, cta)}</div>` : ""}
			</div>
			<div class="vb-panel pp-checks">
				${lines
					.map(
						(line) => `
						<div class="vb-row" tabindex="0">
							<span class="vb-row__icon">${IA.checkCircle}</span>
							<div><span>${esc(line)}</span></div>
						</div>`,
					)
					.join("")}
			</div>
		</div>
	</section>`;
}

export function compare({ title, lead, left, right, rows: tableRows, note, cta }) {
	const after =
		note || cta
			? `<div class="va-center pp-cmp__after">${note ? `<p class="va-lead">${esc(note)}</p>` : ""}${cta ? button("va-btn--violet va-btn--lg", cta.href, cta.label, cta) : ""}</div>`
			: "";
	return `<section class="va-section" id="compare">
		<div class="va-container">
			<div class="va-center">
				<h2 class="va-h2 va-h2--center">${esc(title)}</h2>
				<p class="va-lead va-lead--center">${esc(lead)}</p>
			</div>
			<div class="pp-cmp">
				<table class="pp-cmp__table">
					<thead>
						<tr>
							<th></th>
							<th scope="col">${esc(left)}</th>
							<th class="is-ha" scope="col">${esc(right)}</th>
						</tr>
					</thead>
					<tbody>
						${tableRows
							.map(
								([label, other, ours]) => `
								<tr tabindex="0">
									<th scope="row">${esc(label)}</th>
									<td data-col="${esc(left)}">${mark("no")}<span>${esc(other)}</span></td>
									<td class="is-ha" data-col="${esc(right)}">${mark("yes")}<span>${esc(ours)}</span></td>
								</tr>`,
							)
							.join("")}
					</tbody>
				</table>
			</div>
			${after}
		</div>
	</section>`;
}

export function industries({ title, lead, items, cta }) {
	return `<section class="vb-products" id="industries">
		<div class="va-container">
			<div class="va-center">
				<h2 class="va-h2 va-h2--light vb-products__title">${esc(title)}</h2>
				<p class="va-lead va-lead--light va-lead--center">${esc(lead)}</p>
			</div>
			<div class="va-grid2 vb-products__grid">
				${items
					.map(
						([icon, name, body]) => `
						<article class="vb-product">
							<span class="pp-industry-icon">${icon}</span>
							<h3>${name}</h3>
							<p>${body}</p>
						</article>`,
					)
					.join("")}
			</div>
			${cta ? `<div class="va-center vb-mt">${button("va-btn--violet va-btn--lg", cta.href, cta.label, cta)}</div>` : ""}
		</div>
	</section>`;
}

export function proof({ title, lead, leadHtml, cta }) {
	return `<section class="va-section">
		<div class="va-container">
			<div class="vb-panel pp-proof">
				<h2 class="va-h2">${esc(title)}</h2>
				<p class="vb-body">${leadHtml || esc(lead)}</p>
				${cta ? `<div class="vb-mt">${button("va-btn--violet", cta.href, cta.label, cta)}</div>` : ""}
			</div>
		</div>
	</section>`;
}

export function faq(items, heading = "FAQ") {
	return `<section class="va-section va-section--tight" id="faq">
		<div class="va-container">
			<h2 class="va-h2">${esc(heading)}</h2>
			<div class="va-faq">
				${items
					.map((item, i) => {
						const open = i === 0;
						return `
						<details class="va-faq__item"${open ? " open" : ""}>
							<summary aria-expanded="${open ? "true" : "false"}"><span class="va-faq__n">${String(i + 1).padStart(2, "0")}.</span><span class="va-faq__q">${esc(item.q)}</span><span class="va-faq__i va-faq__i--open">${IA.minus}</span><span class="va-faq__i va-faq__i--closed">${IA.plus}</span></summary>
							<p>${item.aHtml || esc(item.a)}</p>
						</details>`;
					})
					.join("")}
			</div>
		</div>
	</section>`;
}

export function finalBand({ title, lead, cta }) {
	return `<section class="vb-final">
		<div class="va-container va-center">
			<h2 class="vb-final__title">${esc(title)}</h2>
			<p>${esc(lead)}</p>
			${button("va-btn--violet va-btn--lg", cta.href, cta.label, cta)}
		</div>
	</section>`;
}

function productLocales(page) {
	const origin = "https://humanauthn.com";
	const enPath = page.path.startsWith("/es/") ? page.path.slice(3) : page.path;
	return {
		en: `${origin}${enPath}`,
		es: `${origin}/es${enPath}`,
	};
}

function jsonLd(page, locale) {
	const homeUrl = locale === "es" ? "https://humanauthn.com/es/" : "https://humanauthn.com/";
	const homeName = locale === "es" ? "Inicio" : "Home";
	const crumbName = page.crumb || page.title.replace(/\s*[|—].*$/, "").trim();
	return pageGraph([
		breadcrumbList([
			{ name: homeName, url: homeUrl },
			{ name: crumbName, url: page.url },
		]),
		{
			"@type": "WebPage",
			name: page.title,
			description: page.description,
			url: page.url,
			inLanguage: locale,
			isPartOf: websiteRef(),
		},
		{
			"@type": "FAQPage",
			mainEntity: page.faq.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: { "@type": "Answer", text: item.a },
			})),
		},
	]);
}

export function productDocument(page) {
	const locale = page.locale === "es" ? "es" : "en";
	const t = COPY_B[locale];
	const links = LINKS[locale];
	const home = locale === "es" ? "/es/" : "/";
	const pair = productLocales(page);
	const options = { logoHref: home, hashBase: home, current: page.path, playLogo: true, lang: locale };
	const body = [
		nav(t, locale, links, { label: t.nav.cta, href: links.trial, track: "free_trial_nav" }, options),
		`<main class="vb">${page.main}</main>`,
		footer(t, links, options),
	].join("");
	return `<!doctype html>
<html lang="${locale}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(page.title)}</title>
	<meta name="description" content="${esc(page.description)}" />
	<link rel="canonical" href="${page.url}" />
	<link rel="alternate" hreflang="en" href="${pair.en}" />
	<link rel="alternate" hreflang="es" href="${pair.es}" />
	<link rel="alternate" hreflang="x-default" href="${pair.en}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#0b0a24" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:url" content="${page.url}" />
	<meta property="og:title" content="${esc(page.title)}" />
	<meta property="og:description" content="${esc(page.description)}" />
	<meta property="og:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:type" content="image/png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@humanauthn" />
	<meta name="twitter:title" content="${esc(page.title)}" />
	<meta name="twitter:description" content="${esc(page.description)}" />
	<meta name="twitter:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap" rel="stylesheet" />
	<link rel="stylesheet" href="/src/products/passwordless.css" />
	<script type="application/ld+json">${jsonLd(page, locale)}</script>
</head>
<body class="va page-product">
	${body}
	<script type="module" src="/src/products/passwordless.js"></script>
</body>
</html>
`;
}
