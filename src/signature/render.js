import { COPY_A } from "../copyA.js";
import { LINKS } from "../i18n.js";
import { footer, nav } from "../pageA.js";
import { SIGN_FONTS, signCopy } from "./content.js";

const FONT_HREF =
	"https://fonts.googleapis.com/css2?family=Allura&family=Caveat:wght@500;700&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Homemade+Apple&family=Inter:wght@400;500;600;700&family=Mr+Dafoe&family=Sacramento&family=Satisfy&family=Sora:wght@500;600;700&display=swap";

function jsonLd(copy) {
	const data = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebApplication",
				name: copy.lang === "es" ? "Generador de firmas HumanAuthn" : "HumanAuthn Signature Generator",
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
				<div class="sg-tabs" role="tablist" aria-label="${copy.tabsLabel}">
					<button type="button" class="sg-tab is-active" id="sg-tab-draw" role="tab" aria-selected="true" aria-controls="sg-panel-draw" tabindex="0">${copy.draw}</button>
					<button type="button" class="sg-tab" id="sg-tab-type" role="tab" aria-selected="false" aria-controls="sg-panel-type" tabindex="-1">${copy.type}</button>
				</div>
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
						</button>
						<ul class="sg-font__list" id="sg-font-list" role="listbox" aria-labelledby="sg-font-label" hidden>${fontOptions}</ul>
					</div>
				</div>
				<div class="sg-controls">
					<div class="sg-sliders" data-draw-only>
						<label>${copy.weight}
							<span class="sg-slider"><input id="sg-weight" type="range" min="1" max="12" step="1" value="3" /><input id="sg-weight-num" type="number" min="1" max="12" step="1" value="3" inputmode="numeric" aria-label="${copy.weight}" /></span>
						</label>
						<label>${copy.radius}
							<span class="sg-slider"><input id="sg-radius" type="range" min="0" max="10" step="1" value="4" /><input id="sg-radius-num" type="number" min="0" max="10" step="1" value="4" inputmode="numeric" aria-label="${copy.radius}" /></span>
						</label>
					</div>
					<label class="sg-size">${copy.size}
						<span class="sg-slider"><input id="sg-size" type="range" min="60" max="160" step="1" value="100" /><input id="sg-size-num" type="number" min="60" max="160" step="1" value="100" inputmode="numeric" aria-label="${copy.size}" /></span>
					</label>
					<div class="sg-tools" role="group" aria-label="${copy.toolsLabel}" data-draw-only>
						<button type="button" class="sg-tool is-active" data-tool="pen" aria-pressed="true">${copy.pen}<span>${copy.penHelp}</span></button>
						<button type="button" class="sg-tool" data-tool="pencil" aria-pressed="false">${copy.pencil}<span>${copy.pencilHelp}</span></button>
					</div>
					<div class="sg-colors" role="group" aria-label="${copy.colorsLabel}">
						${colors}
						<label class="sg-custom">${copy.customColor}<input id="sg-custom" type="color" value="#0d0b4a" /></label>
					</div>
					<div class="sg-actions">
						<button type="button" class="sg-textbtn" id="sg-undo">${copy.undo}</button>
						<button type="button" class="sg-textbtn" id="sg-clear">${copy.clear}</button>
						<button type="button" class="va-btn va-btn--violet" id="sg-png">${copy.png}</button>
						<button type="button" class="va-btn va-btn--outline-dark" id="sg-svg">${copy.svg}</button>
					</div>
					<p class="sg-private">${copy.private}</p>
					<div class="sg-after" id="sg-after" hidden>
						<h2>${copy.afterTitle}</h2>
						<p>${copy.afterBody}</p>
						<a class="va-btn va-btn--violet" href="${copy.signHref}">${copy.cta}</a>
					</div>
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
						<canvas id="sg-preview-draw" class="sg-doc__mark" width="280" height="90" hidden></canvas>
						<p id="sg-preview-type" class="sg-doc__typed" hidden></p>
						<span>${copy.signLine}</span>
					</div>
				</div>
			</aside>
		</div>
	</section>`;
}

function article(copy) {
	const steps = copy.steps
		.map(([title, body], index) => `<li><span>0${index + 1}</span><h3>${title}</h3><p>${body}</p></li>`)
		.join("");
	const faq = copy.faq
		.map(
			(item, index) => `
			<details class="va-faq__item"${index === 0 ? " open" : ""}>
				<summary><span class="va-faq__q">${item.q}</span></summary>
				<p>${item.a}</p>
			</details>`,
		)
		.join("");
	return `
	<section class="sg-upsell">
		<div class="va-container sg-upsell__inner">
			<p class="sg-kicker">${copy.upsellKicker}</p>
			<h2>${copy.upsellTitle}</h2>
			<p>${copy.upsellBody}</p>
			<a class="va-btn va-btn--violet va-btn--lg" href="${copy.signHref}">${copy.cta}</a>
		</div>
	</section>
	<section class="sg-how">
		<div class="va-container">
			<p class="sg-kicker">${copy.howKicker}</p>
			<h2>${copy.howTitle}</h2>
			<ol class="sg-steps">${steps}</ol>
		</div>
	</section>
	<section class="sg-faq" id="faq">
		<div class="va-container">
			<h2>${copy.faqTitle}</h2>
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
		nav(t, lang, links, { label: lang === "es" ? "Prueba gratis" : "Free trial", href: links.trial, track: "free_trial_nav" }, options),
		`<main>
			<section class="sg-hero">
				<div class="va-container sg-hero__inner">
					<h1>${copy.heroTitle}</h1>
					<p>${copy.heroLead}</p>
				</div>
			</section>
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
