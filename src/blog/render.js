import { megaMobile, megaPanels, megaTriggers } from "../megaMenu.js";
import { esc, logo, IA } from "../pageA.js";
import { breadcrumbList, graph, jsonLdScript, orgRef, websiteRef } from "../seo/schema.js";
import { articleEn } from "./article-en.js";
import { articleEs } from "./article-es.js";
import { CLUSTER_COUNTRIES, CLUSTER_PUBLISHED, countryPostPath } from "./cluster.js";
import { countryArticle, countryPostMeta } from "./country-articles.js";
import { blogEn, blogEs, PUBLISHED } from "./content.js";
import {
	PASSPORT_PUBLISHED,
	PASSPORT_SLUG,
	passportArticleEn,
	passportArticleEs,
	passportPostEn,
	passportPostEs,
} from "./passport-article.js";
import {
	NIST_PUBLISHED,
	NIST_SLUG,
	nistArticleEn,
	nistArticleEs,
	nistPostEn,
	nistPostEs,
} from "./nist-transition-article.js";

const SITE = "https://humanauthn.com";
const OG_IMAGE = "https://humanauthn.com/og/og-humanauthn.png";
const OG_IMAGE_ALT = "HumanAuthn: Know it's your customer, on any device, without storing their face.";
const FONT_HREF =
	"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap";

const SOCIAL = [
	["linkedin", "https://www.linkedin.com/company/humanauthn/", { en: "HumanAuthn on LinkedIn", es: "HumanAuthn en LinkedIn" }],
	["youtube", "https://www.youtube.com/channel/UCVe8WbruOzlGur3UJNiwxPg", { en: "HumanAuthn on YouTube", es: "HumanAuthn en YouTube" }],
	["x", "https://x.com/humanauthn", { en: "HumanAuthn on X", es: "HumanAuthn en X" }],
];

function clusterPosts(lang) {
	return CLUSTER_COUNTRIES.map((country) => {
		const article = countryArticle(country, lang);
		const post = countryPostMeta(country, lang, article);
		return {
			country,
			article,
			post,
			path: countryPostPath(lang, country),
			altPath: countryPostPath(lang === "es" ? "en" : "es", country),
		};
	});
}

function bundleFor(lang) {
	const base = lang === "es" ? { ...blogEs, article: articleEs } : { ...blogEn, article: articleEn };
	return {
		...base,
		cluster: clusterPosts(lang),
		published: PUBLISHED,
		altPostPath: base.altPostPath,
		featured: nistIndexItem(lang),
		news: [nistIndexItem(lang), passportIndexItem(lang)],
	};
}

function nistPath(lang) {
	return lang === "es" ? `/es/blog/${NIST_SLUG}/` : `/blog/${NIST_SLUG}/`;
}

function nistIndexItem(lang) {
	const post = lang === "es" ? nistPostEs : nistPostEn;
	return {
		post,
		path: nistPath(lang),
		altPath: nistPath(lang === "es" ? "en" : "es"),
	};
}

function nistBundle(lang) {
	const base = lang === "es" ? blogEs : blogEn;
	const item = nistIndexItem(lang);
	return {
		...base,
		article: lang === "es" ? nistArticleEs : nistArticleEn,
		post: item.post,
		postPath: item.path,
		altPostPath: item.altPath,
		cluster: clusterPosts(lang),
		published: NIST_PUBLISHED,
		ui: {
			...base.ui,
			ctaTitle:
				lang === "es"
					? "Revisa el inicio de sesión con passkey y la verificación de la persona."
					: "Review passkey login and the check of the person.",
			ctaBody:
				lang === "es"
					? "Agenda una reunión para recorrer un inicio de sesión con passkey y una verificación facial en vivo."
					: "Book a meeting to walk a passkey login and a live face check.",
			ctaHref: lang === "es" ? "/es/products/passwordless-login/" : "/products/passwordless-login/",
			ctaLinkLabel: lang === "es" ? "Inicio de sesión sin contraseña" : "Passwordless login",
		},
	};
}

function passportPath(lang) {
	return lang === "es" ? `/es/blog/${PASSPORT_SLUG}/` : `/blog/${PASSPORT_SLUG}/`;
}

function passportIndexItem(lang) {
	const post = lang === "es" ? passportPostEs : passportPostEn;
	return {
		post,
		path: passportPath(lang),
		altPath: passportPath(lang === "es" ? "en" : "es"),
	};
}

function passportBundle(lang) {
	const base = lang === "es" ? blogEs : blogEn;
	const item = passportIndexItem(lang);
	return {
		...base,
		article: lang === "es" ? passportArticleEs : passportArticleEn,
		post: item.post,
		postPath: item.path,
		altPostPath: item.altPath,
		cluster: clusterPosts(lang),
		published: PASSPORT_PUBLISHED,
		ui: {
			...base.ui,
			ctaTitle:
				lang === "es"
					? "Vincula la cuenta a la persona, no solo al documento."
					: "Bind the account to the person, not only the document.",
			ctaBody:
				lang === "es"
					? "Agenda una reunión para recorrer una verificación facial en vivo después de comprobar la identidad."
					: "Book a meeting to walk a live face check after identity verification.",
			ctaHref: lang === "es" ? "/es/products/face-authentication/" : "/products/face-authentication/",
			ctaLinkLabel: lang === "es" ? "Autenticación facial" : "Face authentication",
		},
	};
}

function countryBundle(lang, item) {
	const base = lang === "es" ? blogEs : blogEn;
	return {
		...base,
		article: item.article,
		post: item.post,
		postPath: item.path,
		altPostPath: item.altPath,
		cluster: clusterPosts(lang),
		published: CLUSTER_PUBLISHED,
		ui: {
			...base.ui,
			tableCaption: item.article.tableCaption,
			colCompany: lang === "es" ? "Organización" : "Organization",
			colDate: lang === "es" ? "Fecha del registro" : "Register date",
			colDossier: lang === "es" ? "Ficha" : "Record",
			dossierShort: lang === "es" ? "Abrir" : "Open",
			read: lang === "es" ? "Leer el resumen" : "Read the roundup",
		},
	};
}

function abs(path) {
	return `${SITE}${path}`;
}

function langSwitch(bundle, enHref, esHref) {
	const lang = bundle.lang;
	const option = (code, label, href) => {
		const current = code === lang;
		const extra = current ? ` class="is-active"` : ` data-lang-href="${esc(href)}"`;
		return `<button type="button" data-lang="${code}"${extra} hreflang="${code}" lang="${code}">${label}</button>`;
	};
	const name = lang === "es" ? "Idioma" : "Language";
	return `<div class="va-lang">
		<button type="button" class="va-lang__btn" aria-label="${esc(name)}" aria-expanded="false" aria-haspopup="true" data-dropdown>${IA.globe}<span class="va-lang__code">${lang.toUpperCase()}</span></button>
		<div class="va-nav__menu va-nav__menu--right">
			${option("es", "Español", esHref)}
			${option("en", "English", enHref)}
		</div>
	</div>`;
}

function header(bundle, enHref, esHref) {
	const lang = langSwitch(bundle, enHref, esHref);
	const menuLang = bundle.lang;
	const menuLabel = menuLang === "es" ? "Principal" : "Main";
	return `
	<header class="ln-header mega-host">
		<div class="va-container ln-header__inner">
			<a class="va-logo va-logo--play" href="${esc(bundle.homeHref)}" aria-label="${esc(bundle.ui.homeLabel)}">${logo}</a>
			<nav class="mega-nav mega-nav--light" aria-label="${menuLabel}">${megaTriggers(menuLang)}</nav>
			<div class="ln-header__actions">${lang}
				<a class="va-btn va-btn--violet va-btn--sm ln-book" href="${esc(bundle.bookHref)}">${esc(bundle.ui.navBook)}</a>
				<button type="button" class="ln-burger" aria-expanded="false" aria-controls="ln-mobile" data-menu data-label-open="${esc(bundle.ui.menu)}" data-label-close="${esc(bundle.ui.closeMenu)}">
					<span class="ln-sr">${esc(bundle.ui.menu)}</span>
					${IA.menu}
				</button>
			</div>
		</div>
		<div class="mega-slot"><div class="va-container mega-slot__inner">${megaPanels(menuLang)}</div></div>
		<div class="ln-mobile" id="ln-mobile" data-mobile-menu hidden>
			${megaMobile(menuLang)}
			${lang}
			<a class="va-btn va-btn--violet" href="${esc(bundle.bookHref)}">${esc(bundle.ui.navBook)}</a>
		</div>
	</header>`;
}

function footer(bundle) {
	const { ui } = bundle;
	const year = new Date().getFullYear();
	const learning = bundle.lang === "es" ? "/es/aprendizaje/" : "/learning/";
	const glossary = bundle.lang === "es" ? "/es/aprendizaje/glosario/" : "/learning/glossary/";
	const signature = bundle.lang === "es" ? "/es/generador-de-firmas/" : "/signature-generator/";
	const docs = "https://docs.verifik.co/";
	const about = bundle.lang === "es" ? "https://verifik.co/en/" : "https://verifik.co/en/";
	return `
	<footer class="va-foot" id="footer">
		<div class="va-container va-foot__inner">
			<div class="va-foot__brand">
				<a class="va-logo va-logo--lg" href="${esc(bundle.homeHref)}" aria-label="${esc(ui.homeLabel)}">${logo}</a>
				<p>${esc(ui.footerBrand)}</p>
				<div class="va-foot__social">${SOCIAL.map(([key, url, name]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name[bundle.lang] || name.en)}">${IA[key]}</a>`).join("")}</div>
			</div>
			<div class="va-foot__cols">
				<div class="va-foot__col">
					<h4>${esc(ui.footerLearning)}</h4>
					<a href="${esc(learning)}">${esc(ui.footerLearning)}</a>
					<a href="${esc(glossary)}">${bundle.lang === "es" ? "Glosario" : "Glossary"}</a>
					<a href="${esc(bundle.blogPath)}">${esc(ui.footerBlog)}</a>
				</div>
				<div class="va-foot__col">
					<h4>${esc(ui.footerProduct)}</h4>
					<a href="${esc(bundle.homeHref)}">${esc(ui.footerHome)}</a>
					<a href="${esc(bundle.bookHref)}">${esc(ui.navBook)}</a>
					<a href="${esc(docs)}" target="_blank" rel="noopener">${esc(ui.footerDocs)}</a>
					<a href="${esc(about)}" target="_blank" rel="noopener">${esc(ui.footerAbout)}</a>
					<a href="https://ai.verifik.co/human-authn">${esc(ui.footerLogin)}</a>
					<h4 class="va-foot__follow">${esc(ui.footerTools)}</h4>
					<a href="https://sign.humanauthn.com/" target="_blank" rel="noopener">${esc(ui.footerSign)}</a>
					<a href="${signature}">${esc(ui.footerSignature)}</a>
					<a href="${esc(bundle.breachesHref)}">${esc(ui.footerBreaches)}</a>
				</div>
			</div>
		</div>
		<div class="va-foot__bar">
			<div class="va-container va-foot__bar-inner">
				<span>© ${year} HumanAuthn. ${esc(ui.footerRights)}</span>
				<span>${esc(ui.footerLegal)}</span>
			</div>
		</div>
	</footer>`;
}

function badge(bundle, kind) {
	const labels = {
		confirmed: bundle.ui.badgeConfirmed,
		hibp: bundle.ui.badgeHibp,
		claim: bundle.ui.badgeClaim,
		none: bundle.ui.badgeNone,
	};
	return `<span class="bl-badge bl-badge--${esc(kind)}">${esc(labels[kind] || kind)}</span>`;
}

function comparisonTable(bundle) {
	const { ui, article } = bundle;
	const rows = article.rows
		.map(
			(row) => `<tr>
				<th scope="row">${esc(row.company)}</th>
				<td data-col="${esc(ui.colDate)}">${esc(row.date)}</td>
				<td data-col="${esc(ui.colScope)}">${badge(bundle, row.badge)} <span class="bl-scope">${esc(row.scope)}</span></td>
				<td data-col="${esc(ui.colWhat)}">${esc(row.what)}</td>
				<td data-col="${esc(ui.colDossier)}"><a href="${esc(row.href)}">${esc(ui.dossierShort)}</a></td>
			</tr>`,
		)
		.join("");
	return `<div class="ln-tablewrap bl-tablewrap">
		<table class="ln-table bl-table">
			<caption class="ln-sr">${esc(ui.tableCaption)}</caption>
			<thead>
				<tr>
					<th scope="col">${esc(ui.colCompany)}</th>
					<th scope="col">${esc(ui.colDate)}</th>
					<th scope="col">${esc(ui.colScope)}</th>
					<th scope="col">${esc(ui.colWhat)}</th>
					<th scope="col">${esc(ui.colDossier)}</th>
				</tr>
			</thead>
			<tbody>${rows}</tbody>
		</table>
	</div>`;
}

function faqHtml(bundle) {
	return `<section class="ln-faq" id="faq" aria-labelledby="faq-title">
		<h2 id="faq-title">${esc(bundle.ui.faqTitle)}</h2>
		${bundle.article.faq
			.map(
				(item, index) => `<details class="ln-faq__item" id="${esc(item.id)}"${index === 0 ? " open" : ""}>
			<summary>
				<h3>${esc(item.question)}</h3>
				<span class="ln-faq__icon" aria-hidden="true"><span class="ln-faq__plus">+</span><span class="ln-faq__times">×</span></span>
			</summary>
			<div class="ln-faq__answer"><p>${esc(item.answer)}</p></div>
		</details>`,
			)
			.join("")}
	</section>`;
}

function documentShell({ bundle, title, description, canonical, enUrl, esUrl, ogType, jsonLd, main, progress, page = "blog" }) {
	return `<!doctype html>
<html lang="${bundle.htmlLang}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(title)}</title>
	<meta name="description" content="${esc(description)}" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="${esc(canonical)}" />
	<link rel="alternate" hreflang="en" href="${esc(enUrl)}" />
	<link rel="alternate" hreflang="es" href="${esc(esUrl)}" />
	<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#ffffff" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:type" content="${esc(ogType)}" />
	<meta property="og:url" content="${esc(canonical)}" />
	<meta property="og:title" content="${esc(title)}" />
	<meta property="og:description" content="${esc(description)}" />
	<meta property="og:image" content="${OG_IMAGE}" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@humanauthn" />
	<meta name="twitter:title" content="${esc(title)}" />
	<meta name="twitter:description" content="${esc(description)}" />
	<meta name="twitter:image" content="${OG_IMAGE}" />
	<meta name="twitter:image:alt" content="${esc(OG_IMAGE_ALT)}" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="${FONT_HREF}" rel="stylesheet" />
	${jsonLdScript(jsonLd)}
</head>
<body class="va page-learning page-blog" data-page="${esc(page)}">
	<a class="ln-skip" href="#main">${esc(bundle.ui.skip)}</a>
	${header(bundle, bundle.lang === "en" ? canonical.replace(SITE, "") : enUrl.replace(SITE, ""), bundle.lang === "es" ? canonical.replace(SITE, "") : esUrl.replace(SITE, ""))}
	${progress ? '<div class="ln-progress" aria-hidden="true"><span data-progress></span></div>' : ""}
	<main id="main">
		${main}
	</main>
	${footer(bundle)}
	<script type="module" src="/src/blog/ui.js"></script>
</body>
</html>
`;
}

function indexCards(bundle) {
	const news = bundle.news || [];
	return [
		...news.map((item) => ({ post: item.post, path: item.path })),
		{ post: bundle.post, path: bundle.postPath },
		...(bundle.cluster || []).map((item) => ({ post: item.post, path: item.path })),
	];
}

function indexMain(bundle) {
	const { ui } = bundle;
	const featured = bundle.featured || { post: bundle.post, path: bundle.postPath };
	const featuredPost = featured.post;
	const cards = indexCards(bundle);
	const alt = bundle.lang === "es" ? blogEn.blogPath : blogEs.blogPath;
	return `
	<section class="ln-hero">
		<div class="va-container ln-hero__grid">
			<div class="ln-hero__copy">
				<p class="ln-kicker">${esc(ui.kicker)}</p>
				<h1 class="ln-display">${esc(ui.heroTitle)}</h1>
				<p class="ln-lead">${esc(ui.heroLead)}</p>
				<p class="bl-lang"><a href="${esc(alt)}" hreflang="${bundle.lang === "es" ? "en" : "es"}">${esc(ui.langToggle)}</a></p>
			</div>
			<div class="ln-hero__feature">
				<a class="ln-feature" href="${esc(featured.path)}">
					<span class="ln-feature__copy">
						<span class="ln-kicker">${esc(ui.featured)} · ${esc(featuredPost.category)}</span>
						<h2>${esc(featuredPost.title)}</h2>
						<p>${esc(featuredPost.summary)}</p>
						<span class="ln-card__meta"><span>${esc(`${featuredPost.minutes} ${ui.readSuffix}`)}</span><span>${esc(featuredPost.dateLabel)}</span><span class="ln-arrow" aria-hidden="true">${IA.arrow}</span></span>
					</span>
					<span class="ln-signal" aria-hidden="true">
						<span class="ln-signal__ring"></span>
						<span class="ln-signal__ring ln-signal__ring--2"></span>
						<span class="ln-signal__ring ln-signal__ring--3"></span>
						<span class="ln-signal__core"></span>
						<span class="ln-signal__index">01</span>
						<span class="ln-signal__cat">${esc(featuredPost.category)}</span>
					</span>
				</a>
			</div>
		</div>
	</section>
	<section class="ln-block" aria-labelledby="posts-title">
		<div class="va-container">
			<div class="ln-section__head">
				<div>
					<p class="ln-kicker">${esc(ui.latest)}</p>
					<h2 id="posts-title">${esc(featuredPost.title)}</h2>
				</div>
			</div>
			<div class="ln-grid">
				${cards
					.map(
						(item, index) => `<a class="ln-card" href="${esc(item.path)}">
					<span class="ln-card__index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
					<span class="ln-kicker">${esc(item.post.category)}</span>
					<h3>${esc(item.post.title)}</h3>
					<p>${esc(item.post.summary)}</p>
					<span class="ln-card__meta"><span>${esc(item.post.dateLabel)}</span><span>${esc(`${item.post.minutes} ${ui.readSuffix}`)}</span><span class="ln-arrow" aria-hidden="true">${IA.arrow}</span></span>
				</a>`,
					)
					.join("")}
			</div>
		</div>
	</section>`;
}

function postMain(bundle) {
	const { ui, post, article } = bundle;
	const toc = [
		...article.sections.map((section) => `<li><a href="#${esc(section.id)}">${esc(section.heading)}</a></li>`),
		`<li><a href="#faq">${esc(ui.faqTitle)}</a></li>`,
		`<li><a href="#sources">${esc(ui.sourcesTitle)}</a></li>`,
	].join("");
	const intro = `<div class="ln-prose__intro">${article.intro.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>`;
	const takeaways = `<aside class="ln-takeaways" aria-labelledby="key-takeaways"><h2 id="key-takeaways">${bundle.lang === "es" ? "Conclusiones clave" : "Key takeaways"}</h2><ul>${article.takeaways
		.map((item) => `<li>${esc(item)}</li>`)
		.join("")}</ul></aside>`;
	const listHtml = (items, ordered) => {
		if (!items || !items.length) return "";
		const tag = ordered ? "ol" : "ul";
		return `<${tag}>${items.map((item) => `<li>${item}</li>`).join("")}</${tag}>`;
	};
	const body = article.sections
		.map((section) => {
			const inner =
				section.html === "TABLE"
					? comparisonTable(bundle)
					: `${(section.paragraphs || []).map((paragraph) => `<p>${paragraph}</p>`).join("")}${listHtml(section.list, section.ordered)}${(section.paragraphsAfter || [])
							.map((paragraph) => `<p>${paragraph}</p>`)
							.join("")}${listHtml(section.listAfter, false)}${(section.closing || [])
							.map((paragraph) => `<p>${paragraph}</p>`)
							.join("")}${
							section.cta
								? `<p class="bl-cta"><a class="va-btn va-btn--violet" href="${esc(section.cta.href)}">${esc(section.cta.label)}</a></p>`
								: ""
						}`;
			return `<section><h2 id="${esc(section.id)}">${esc(section.heading)}</h2>${inner}</section>`;
		})
		.join("");
	const sources = `<section><h2 id="sources">${esc(ui.sourcesTitle)}</h2><ol class="ln-refs">${article.sources
		.map((source) => `<li><a href="${esc(source.href)}" rel="noopener noreferrer">${esc(source.label)}</a></li>`)
		.join("")}</ol></section>`;
	const alt = bundle.altPostPath;
	return `
	<article class="ln-entry">
		<header class="ln-entry__head">
			<div class="va-container ln-entry__intro">
				<nav class="ln-crumbs" aria-label="${bundle.lang === "es" ? "Miga de pan" : "Breadcrumb"}">
					<ol>
						<li><a href="${esc(bundle.homeHref)}">${esc(ui.crumbHome)}</a></li>
						<li><a href="${esc(bundle.blogPath)}">${esc(ui.crumbBlog)}</a></li>
						<li aria-current="page">${esc(post.title)}</li>
					</ol>
				</nav>
				<p class="ln-kicker"><a href="${esc(bundle.blogPath)}">${esc(post.category)}</a></p>
				<h1>${esc(post.title)}</h1>
				<p class="ln-byline">
					<time datetime="${esc(bundle.published || PUBLISHED)}">${esc(post.dateLabel)}</time>
					<span>${esc(`${post.minutes} ${ui.readSuffix}`)}</span>
					<a rel="author" href="${esc(bundle.homeHref)}">${esc(ui.author)}</a>
					<a class="bl-lang" href="${esc(alt)}" hreflang="${bundle.lang === "es" ? "en" : "es"}">${esc(ui.langToggle)}</a>
				</p>
				<p class="ln-definition">${esc(post.summary)}</p>
			</div>
		</header>
		<div class="va-container ln-entry__grid">
			<nav class="ln-toc" aria-label="${esc(ui.onThisPage)}">
				<p class="ln-toc__label">${esc(ui.onThisPage)}</p>
				<button type="button" class="ln-toc__toggle" aria-expanded="true" aria-controls="ln-toc-list">${esc(ui.onThisPage)}</button>
				<ol id="ln-toc-list">${toc}</ol>
			</nav>
			<div class="ln-prose">${intro}${takeaways}${body}${faqHtml(bundle)}${sources}</div>
		</div>
	</article>
	<section class="ln-cta" aria-labelledby="ln-cta-title">
		<div class="va-container">
			<div class="ln-cta__panel">
				<div>
					<p class="ln-kicker">${esc(ui.ctaKicker)}</p>
					<h2 id="ln-cta-title">${esc(ui.ctaTitle)}</h2>
					<p>${esc(ui.ctaBody)}${ui.ctaHref ? ` <a href="${esc(ui.ctaHref)}">${esc(ui.ctaLinkLabel)}</a>.` : ` <a href="${esc(bundle.breachesHref)}">${esc(ui.footerBreaches)}</a>.`}</p>
				</div>
				<a class="va-btn va-btn--violet va-btn--lg" href="${esc(bundle.bookHref)}">${esc(ui.ctaButton)} ${IA.circleChevron}</a>
			</div>
		</div>
	</section>`;
}

function indexJsonLd(bundle) {
	const canonical = abs(bundle.blogPath);
	return graph([
		breadcrumbList([
			{ name: bundle.ui.crumbHome, url: abs(bundle.homeHref === "/" ? "/" : bundle.homeHref) },
			{ name: bundle.ui.crumbBlog, url: canonical },
		]),
		{
			"@type": "CollectionPage",
			name: bundle.ui.indexTitle,
			description: bundle.ui.indexDescription,
			url: canonical,
			inLanguage: bundle.lang,
			isPartOf: websiteRef(),
			publisher: orgRef(),
			mainEntity: {
				"@type": "ItemList",
				itemListElement: indexCards(bundle).map((item, index) => ({
					"@type": "ListItem",
					position: index + 1,
					url: abs(item.path),
					name: item.post.title,
				})),
			},
		},
	]);
}

function postJsonLd(bundle) {
	const canonical = abs(bundle.postPath);
	return graph([
		breadcrumbList([
			{ name: bundle.ui.crumbHome, url: abs("/") },
			{ name: bundle.ui.crumbBlog, url: abs(bundle.blogPath) },
			{ name: bundle.post.title, url: canonical },
		]),
		{
			"@type": "BlogPosting",
			headline: bundle.post.title,
			description: bundle.post.description,
			image: OG_IMAGE,
			datePublished: bundle.published || PUBLISHED,
			dateModified: bundle.published || PUBLISHED,
			inLanguage: bundle.lang,
			author: orgRef(),
			publisher: orgRef(),
			mainEntityOfPage: canonical,
			isPartOf: websiteRef(),
		},
		{
			"@type": "FAQPage",
			mainEntity: bundle.article.faq.map((item) => ({
				"@type": "Question",
				name: item.question,
				acceptedAnswer: { "@type": "Answer", text: item.answer },
			})),
		},
	]);
}

export function blogPages() {
	const pages = {};
	for (const lang of ["en", "es"]) {
		const bundle = bundleFor(lang);
		const indexCanonical = abs(bundle.blogPath);
		const postCanonical = abs(bundle.postPath);
		pages[`${bundle.blogPath.replace(/^\//, "")}index.html`] = documentShell({
			bundle,
			title: bundle.ui.indexTitle,
			description: bundle.ui.indexDescription,
			canonical: indexCanonical,
			enUrl: abs(blogEn.blogPath),
			esUrl: abs(blogEs.blogPath),
			ogType: "website",
			jsonLd: indexJsonLd(bundle),
			main: indexMain(bundle),
			progress: false,
		});
		pages[`${bundle.postPath.replace(/^\//, "")}index.html`] = documentShell({
			bundle,
			title: bundle.post.metaTitle,
			description: bundle.post.description,
			canonical: postCanonical,
			enUrl: abs(blogEn.postPath),
			esUrl: abs(blogEs.postPath),
			ogType: "article",
			jsonLd: postJsonLd(bundle),
			main: postMain(bundle),
			progress: true,
			page: "article",
		});
		const nist = nistBundle(lang);
		const nistCanonical = abs(nist.postPath);
		pages[`${nist.postPath.replace(/^\//, "")}index.html`] = documentShell({
			bundle: nist,
			title: nist.post.metaTitle,
			description: nist.post.description,
			canonical: nistCanonical,
			enUrl: abs(nistPath("en")),
			esUrl: abs(nistPath("es")),
			ogType: "article",
			jsonLd: postJsonLd(nist),
			main: postMain(nist),
			progress: true,
			page: "article",
		});
		const passport = passportBundle(lang);
		const passportCanonical = abs(passport.postPath);
		pages[`${passport.postPath.replace(/^\//, "")}index.html`] = documentShell({
			bundle: passport,
			title: passport.post.metaTitle,
			description: passport.post.description,
			canonical: passportCanonical,
			enUrl: abs(passportPath("en")),
			esUrl: abs(passportPath("es")),
			ogType: "article",
			jsonLd: postJsonLd(passport),
			main: postMain(passport),
			progress: true,
			page: "article",
		});
		for (const item of bundle.cluster) {
			const country = countryBundle(lang, item);
			const canonical = abs(country.postPath);
			pages[`${country.postPath.replace(/^\//, "")}index.html`] = documentShell({
				bundle: country,
				title: country.post.metaTitle,
				description: country.post.description,
				canonical,
				enUrl: abs(countryPostPath("en", item.country)),
				esUrl: abs(countryPostPath("es", item.country)),
				ogType: "article",
				jsonLd: postJsonLd(country),
				main: postMain(country),
				progress: true,
				page: "article",
			});
		}
	}
	return pages;
}
