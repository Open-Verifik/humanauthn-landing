import { COPY_A } from "../copyA.js";
import { LINKS } from "../i18n.js";
import { IA, footer, logo } from "../pageA.js";
import { SIGN_FONTS, signCopy } from "./content.js";

const FONT_HREF =
	"https://fonts.googleapis.com/css2?family=Allura&family=Caveat:wght@500;700&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Homemade+Apple&family=Inter:wght@400;500;600;700&family=Mr+Dafoe&family=Sacramento&family=Satisfy&family=Sora:wght@500;600;700&display=swap";

function jsonLd(copy) {
	const data = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebApplication",
				name: copy.title,
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "Web",
				offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
				description: copy.description,
				url: copy.url,
				inLanguage: copy.lang,
				browserRequirements: "Requires JavaScript. Runs entirely in the browser.",
				isPartOf: { "@type": "WebSite", name: "HumanAuthn", url: "https://humanauthn.com/" },
			},
			{
				"@type": "FAQPage",
				mainEntity: copy.faq.map((item) => ({
					"@type": "Question",
					name: item.q,
					acceptedAnswer: { "@type": "Answer", text: item.a },
				})),
			},
		],
	};
	return JSON.stringify(data).replace(/</g, "\\u003c");
}

function modeSwitch(copy) {
	return `
	<div class="sg-switch">
		<div class="sg-tabs">
			<div class="sg-tabs__modes" role="tablist" aria-label="${copy.tabsLabel}">
				<button type="button" class="sg-tab is-active" id="sg-tab-draw" role="tab" aria-selected="true" aria-controls="sg-panel-draw" tabindex="0">${copy.draw}</button>
				<button type="button" class="sg-tab" id="sg-tab-type" role="tab" aria-selected="false" aria-controls="sg-panel-type" tabindex="-1">${copy.type}</button>
			</div>
			<a class="sg-tab sg-tab--human" href="${copy.signHref}" aria-label="${copy.humanLabel}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 18.5c.7-2.6 2.8-4 5.5-4s4.8 1.4 5.5 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>${copy.human}</a>
		</div>
	</div>`;
}

function tool(copy) {
	const colors = copy.colors
		.map(
			(color, index) => `
			<button type="button" class="sg-swatch${index === 0 ? " is-active" : ""}" data-color="${color.value}" style="--swatch:${color.value}" aria-pressed="${index === 0 ? "true" : "false"}" aria-label="${copy[`color${color.id[0].toUpperCase()}${color.id.slice(1)}`]}"></button>`,
		)
		.join("");
	const fontOptions = SIGN_FONTS.map(
		(font, index) =>
			`<li role="option" tabindex="-1" id="sg-font-${font.id}" data-font="${font.id}" aria-selected="${index === 0 ? "true" : "false"}" style="font-family:${font.family}">${font.name}</li>`,
	).join("");
	const lines = Array.from({ length: copy.docLines }, () => `<span class="sg-doc__line"></span>`).join("");
	return `
	<section class="sg-workspace" id="tool">
		<div class="va-container sg-workspace__grid">
			<div class="sg-board">
				<div class="sg-panel" id="sg-panel-draw" role="tabpanel" aria-labelledby="sg-tab-draw">
					<canvas id="sg-canvas" class="sg-canvas" aria-label="${copy.canvasLabel}"></canvas>
					<p class="sg-hint" id="sg-draw-hint">${copy.drawHint}</p>
				</div>
				<div class="sg-panel" id="sg-panel-type" role="tabpanel" aria-labelledby="sg-tab-type" hidden>
					<label class="sg-name">${copy.nameLabel}
						<input id="sg-name" type="text" autocomplete="name" maxlength="80" placeholder="${copy.namePlaceholder}" />
					</label>
					<div class="sg-typeface" id="sg-typeface" aria-live="polite">
						<span class="sg-typeface__ghost">${copy.typeHint}</span>
					</div>
					<div class="sg-font">
						<label id="sg-font-label" for="sg-font-btn">${copy.fontLabel}</label>
						<button type="button" class="sg-font__btn" id="sg-font-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="sg-font-label sg-font-current">
							<span id="sg-font-current" style="font-family:${SIGN_FONTS[0].family}">${SIGN_FONTS[0].name}</span>
							<svg class="sg-font__chev" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5L12 15l5.5-5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
						</button>
						<ul class="sg-font__list" id="sg-font-list" role="listbox" aria-labelledby="sg-font-label" hidden>${fontOptions}</ul>
					</div>
				</div>
				<div class="sg-controls">
					<div class="sg-sliders">
						<label data-draw-only>${copy.weight}
							<span class="sg-slider"><input id="sg-weight" type="range" min="1" max="12" step="1" value="3" /><input id="sg-weight-num" type="number" min="1" max="12" step="1" value="3" inputmode="numeric" aria-label="${copy.weight}" /></span>
						</label>
						<label data-draw-only>${copy.radius}
							<span class="sg-slider"><input id="sg-radius" type="range" min="0" max="10" step="1" value="4" /><input id="sg-radius-num" type="number" min="0" max="10" step="1" value="4" inputmode="numeric" aria-label="${copy.radius}" /></span>
						</label>
						<label class="sg-size">${copy.size}
							<span class="sg-slider"><input id="sg-size" type="range" min="60" max="160" step="1" value="100" /><input id="sg-size-num" type="number" min="60" max="160" step="1" value="100" inputmode="numeric" aria-label="${copy.size}" /></span>
						</label>
					</div>
					<div class="sg-toolbar">
						<div class="sg-toolbar__left">
							<div class="sg-tools" role="group" aria-label="${copy.toolsLabel}" data-draw-only>
								<button type="button" class="sg-tool is-active" data-tool="pen" aria-pressed="true" aria-label="${copy.pen}. ${copy.penHelp}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/></svg></button>
								<button type="button" class="sg-tool" data-tool="pencil" aria-pressed="false" aria-label="${copy.pencil}. ${copy.pencilHelp}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l3.2-.8L19 7.4 16.6 5 4.8 16.8z"/><path d="M14.8 6.8l2.4 2.4"/></svg></button>
							</div>
							<div class="sg-colors" role="group" aria-label="${copy.colorsLabel}">
								${colors}
								<button type="button" class="sg-plus" id="sg-custom" aria-label="${copy.customColor}" aria-expanded="false" aria-controls="sg-picker"><span aria-hidden="true">+</span></button>
								<div class="sg-picker" id="sg-picker" role="dialog" aria-label="${copy.customColor}" hidden>
									<span class="sg-picker__swatch" id="sg-picker-swatch"></span>
									<label class="sg-picker__row">${copy.hue}
										<input id="sg-hue" type="range" min="0" max="360" step="1" value="262" />
									</label>
									<label class="sg-picker__row">${copy.brightness}
										<input id="sg-value" class="sg-picker__value" type="range" min="0" max="100" step="1" value="50" />
									</label>
								</div>
							</div>
						</div>
						<div class="sg-actions">
							<button type="button" class="sg-textbtn" id="sg-clear">${copy.clear}</button>
							<div class="sg-download">
								<button type="button" class="va-btn va-btn--violet sg-download__btn" id="sg-download" aria-haspopup="menu" aria-expanded="false" aria-controls="sg-download-menu" disabled>${copy.download}</button>
								<ul class="sg-download__menu" id="sg-download-menu" role="menu" hidden>
									<li role="menuitem" tabindex="-1" data-format="png">${copy.png}</li>
									<li role="menuitem" tabindex="-1" data-format="svg">${copy.svg}</li>
								</ul>
							</div>
						</div>
					</div>
					<p class="sg-private">${copy.private}</p>
				</div>
			</div>
			<aside class="sg-preview" aria-label="${copy.previewLabel}">
				<p class="sg-preview__label">${copy.previewLabel}</p>
				<div class="sg-doc">
					<div class="sg-doc__bar"></div>
					<p class="sg-doc__kicker">${copy.docKicker}</p>
					<p class="sg-doc__title">${copy.docTitle}</p>
					${lines}
					<div class="sg-doc__sign">
						<div class="sg-doc__slot">
							<div id="sg-preview-draw" class="sg-doc__mark" hidden></div>
							<p id="sg-preview-type" class="sg-doc__typed" hidden></p>
							<p id="sg-preview-placeholder" class="sg-doc__placeholder" style="font-family:${SIGN_FONTS[0].family}">${copy.signLine}</p>
						</div>
					</div>
				</div>
			</aside>
		</div>
	</section>`;
}

function article(copy) {
	const faq = copy.faq
		.map((item, index) => {
			const open = index === 0;
			return `
			<details class="va-faq__item"${open ? " open" : ""}>
				<summary aria-expanded="${open ? "true" : "false"}"><span class="va-faq__n">${String(index + 1).padStart(2, "0")}.</span><span class="va-faq__q">${item.q}</span><span class="va-faq__i va-faq__i--open">${IA.minus}</span><span class="va-faq__i va-faq__i--closed">${IA.plus}</span></summary>
				<p>${item.a}</p>
			</details>`;
		})
		.join("");
	return `
	<section class="sg-upsell">
		<div class="va-container">
			<div class="sg-upsell__card">
				<div class="sg-upsell__copy">
					<p class="sg-kicker">${copy.upsellKicker}</p>
					<h2>${copy.upsellTitle}</h2>
					<p>${copy.upsellBody}</p>
					<a class="va-btn va-btn--violet va-btn--lg" href="${copy.signHref}">${copy.cta}</a>
				</div>
				<div class="sg-upsell__visual">
					<div class="vb-face__photo sg-face">
						<img src="/img/face-signer.webp" alt="" width="779" height="717" />
						<svg class="vb-oval vb-face__oval sg-ring" viewBox="0 0 80 110" aria-hidden="true"><ellipse class="vb-oval__track" cx="40" cy="54" rx="28" ry="46"/><ellipse class="vb-oval__draw" cx="40" cy="54" rx="28" ry="46" pathLength="100"/></svg>
					</div>
				</div>
			</div>
		</div>
	</section>
	<section class="va-section va-section--tight sg-faq" id="faq">
		<div class="va-container">
			<h2 class="va-h2">${copy.faqTitle}</h2>
			<div class="va-faq">${faq}</div>
		</div>
	</section>`;
}

export function signatureDocument(lang) {
	const copy = signCopy[lang];
	const t = COPY_A[lang];
	const links = LINKS[lang];
	const home = lang === "es" ? "/es/" : "/";
	const options = { logoHref: home, hashBase: home, current: copy.path, playLogo: true, lang };
	const body = [
		`<div class="sg-wash" aria-hidden="true"></div>`,
		`<main>
			<div class="sg-top">
			<header class="sg-bar">
			<div class="va-container sg-bar__inner">
				<a class="va-logo va-logo--play" href="${home}" aria-label="HumanAuthn">${logo}</a>
				<div class="sg-bar__actions">
					<div class="va-lang">
						<button type="button" class="va-lang__btn" aria-label="${lang === "es" ? "Idioma" : "Language"}" aria-expanded="false" aria-haspopup="true" data-dropdown>${IA.globe}<span class="va-lang__code">${lang.toUpperCase()}</span></button>
						<div class="va-nav__menu va-nav__menu--right">
							<button type="button" data-lang="es" class="${lang === "es" ? "is-active" : ""}">Español</button>
							<button type="button" data-lang="en" class="${lang === "en" ? "is-active" : ""}">English</button>
						</div>
					</div>
					<a class="va-btn va-btn--violet va-btn--sm" href="${copy.signHref}">${copy.navCta}</a>
				</div>
			</div>
			</header>
			<section class="sg-hero">
				<div class="va-container sg-hero__inner">
					<p class="sg-pill"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 12.2l2.4 2.4L16.2 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>${copy.eyebrow}</p>
					<h1>${copy.heroTitle}</h1>
					<p>${copy.heroLead}</p>
				</div>
			</section>
			</div>
			${modeSwitch(copy)}
			${tool(copy)}
			${article(copy)}
		</main>`,
		footer(t, links, options),
	].join("");
	return `<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${copy.title}</title>
	<meta name="description" content="${copy.description}" />
	<link rel="canonical" href="${copy.url}" />
	<link rel="alternate" hreflang="en" href="${signCopy.en.url}" />
	<link rel="alternate" hreflang="es" href="${signCopy.es.url}" />
	<link rel="alternate" hreflang="x-default" href="${signCopy.en.url}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#0a0830" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:url" content="${copy.url}" />
	<meta property="og:title" content="${copy.title}" />
	<meta property="og:description" content="${copy.description}" />
	<meta property="og:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="${copy.title}" />
	<meta name="twitter:description" content="${copy.description}" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="${FONT_HREF}" rel="stylesheet" />
	<script type="application/ld+json">${jsonLd(copy)}</script>
</head>
<body class="va page-sign">
	${body}
	<script type="module" src="/src/signature/tool.js"></script>
</body>
</html>
`;
}
