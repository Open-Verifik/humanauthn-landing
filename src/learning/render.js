/**
 * Renders the learning library from a content bundle.
 * The generator writes real index.html files so cleanUrls can serve them
 * without rewrites. Published pages are indexable. While bundle.draft is
 * true, article pages and the hub stay noindex; the glossary does not.
 * An empty articles list renders the hub with the glossary and a
 * coming-soon state for each category.
 */
import { megaMobile, megaPanels, megaTriggers } from "../megaMenu.js";
import { esc, logo, IA } from "../pageA.js";
import { OG_IMAGE as SCHEMA_OG_IMAGE, graph as seoGraph, orgRef } from "../seo/schema.js";
import { learningEn } from "./content.js";
import { articleFigure } from "./figures.js";

const SOCIAL = [
	["linkedin", "https://www.linkedin.com/company/humanauthn/", { en: "HumanAuthn on LinkedIn", es: "HumanAuthn en LinkedIn" }],
	["youtube", "https://www.youtube.com/channel/UCVe8WbruOzlGur3UJNiwxPg", { en: "HumanAuthn on YouTube", es: "HumanAuthn en YouTube" }],
	["x", "https://x.com/humanauthn", { en: "HumanAuthn on X", es: "HumanAuthn en X" }],
];

const OG_IMAGE = "https://humanauthn.com/og/og-humanauthn.png";
const OG_IMAGE_ALT = "HumanAuthn: Know it's your customer, on any device, without storing their face.";

const MONTHS = {
	en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
	es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
};

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function slugify(value) {
	const slug = String(value)
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/&/g, " and ")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
	return slug || "section";
}

function uniqueSectionId(base, used) {
	let id = /^\d/.test(base) ? `section-${base}` : base;
	let n = 2;
	while (used.has(id)) id = `${base}-${n++}`;
	used.add(id);
	return id;
}

function referenceLabel(ref) {
	return typeof ref === "string" ? ref : ref?.label || "";
}

/** Canonical RFC URLs are determined by the number in the label. Explicit hrefs win. */
function referenceHref(ref) {
	if (ref && typeof ref === "object" && ref.href) return ref.href;
	const match = referenceLabel(ref).match(/\bRFC\s+(\d{3,5})\b/i);
	return match ? `https://www.rfc-editor.org/rfc/rfc${match[1]}` : "";
}

function referenceList(references) {
	return `<ol class="ln-refs">${references
		.map((ref, index) => {
			const label = referenceLabel(ref);
			const href = referenceHref(ref);
			const body = href ? `<a href="${esc(href)}" rel="noopener noreferrer">${esc(label)}</a>` : esc(label);
			return `<li id="ref-${index + 1}">${body}</li>`;
		})
		.join("")}</ol>`;
}

function formatDate(iso, lang = "en") {
	const [year, month, day] = iso.split("-").map(Number);
	if (!year || !month || !day || month < 1 || month > 12) throw new Error(`Bad draft date: ${iso}`);
	if (lang === "es") return `${day} de ${MONTHS.es[month - 1]} de ${year}`;
	return `${MONTHS.en[month - 1]} ${day}, ${year}`;
}

function glossaryRoot(bundle) {
	return bundle.glossaryBasePath || bundle.basePath;
}

/** Index for this locale. English stays /learning/glossary/; Spanish uses /es/aprendizaje/glosario/. */
function glossaryIndexPath(bundle) {
	if (bundle.glossaryIndexPath) {
		return bundle.glossaryIndexPath.endsWith("/") ? bundle.glossaryIndexPath : `${bundle.glossaryIndexPath}/`;
	}
	const segment = bundle.glossarySegment || "glossary";
	return `${glossaryRoot(bundle)}/${segment}/`;
}

function plainText(value) {
	return String(value)
		.replace(/\[\[g:[a-z0-9-]+(?:#[a-z0-9-]+)?\|([^\]]+)\]\]/g, "$1")
		.replace(/\[\[a:[a-z0-9-]+\|([^\]]+)\]\]/g, "$1")
		.replace(/\[\[u:[^\]|]+\|([^\]]+)\]\]/g, "$1")
		.replace(/\[\[x:[^\]|]+\|([^\]]+)\]\]/g, "$1")
		.replace(/\[\[c:[^\]]+\]\]/g, "");
}

function blockParts(block) {
	const parts = [block.p || "", block.h3 || "", block.note || "", ...(block.ul || [])];
	if (block.table) parts.push(...block.table.headers, ...block.table.rows.flat());
	return parts;
}

function wordsOf(article) {
	const parts = [article.summary, article.description, ...(article.intro || []), ...(article.takeaways || []), article.referencesNote || ""];
	for (const section of article.sections) {
		parts.push(plainText(section.heading), ...(section.paragraphs || []), ...(section.bullets || []), section.note || "");
		for (const block of section.blocks || []) parts.push(...blockParts(block));
	}
	for (const ref of article.references || []) parts.push(ref.label);
	return plainText(parts.join(" ")).trim().split(/\s+/).filter(Boolean).length;
}

function pageFile(urlPath) {
	const clean = urlPath.replace(/^\//, "").replace(/\/$/, "");
	return `${clean}/index.html`;
}

function abs(bundle, path) {
	return `${bundle.origin}${path}`;
}

export function prepare(bundle = learningEn) {
	const categories = bundle.categories.map((category) => ({ ...category }));
	const byCategory = new Map(categories.map((category) => [category.id, category]));
	for (const category of categories) {
		if (!SLUG.test(category.id)) throw new Error(`Bad category id: ${category.id}`);
	}

	const seenSlugs = new Set();
	const articles = bundle.articles.map((article, index) => {
		if (!SLUG.test(article.slug)) throw new Error(`Bad article slug: ${article.slug}`);
		if (seenSlugs.has(article.slug)) throw new Error(`Duplicate article slug: ${article.slug}`);
		seenSlugs.add(article.slug);
		if (article.sample) throw new Error(`Refusing sample article ${article.slug}. Add real copy without sample: true.`);
		const category = byCategory.get(article.category);
		if (!category) throw new Error(`Article ${article.slug} uses unknown category ${article.category}`);
		const ids = new Set();
		const sections = article.sections.map((section) => {
			const base = section.faq ? "faq" : slugify(plainText(section.heading));
			let id = base;
			let n = 2;
			while (ids.has(id)) id = `${base}-${n++}`;
			ids.add(id);
			return { ...section, id, faqItems: faqItems(section) };
		});
		if (article.references?.length) {
			sections.push({
				heading: article.referencesHeading || bundle.ui.referencesTitle,
				id: "primary-references",
				references: true,
			});
		}
		const isoDate = article.date || bundle.draftDate;
		const href = `${bundle.basePath}/${article.category}/${article.slug}/`;
		return {
			...article,
			sections,
			href,
			index: String(index + 1).padStart(2, "0"),
			minutes: Math.max(1, Math.round(wordsOf(article) / 200)),
			categoryLabel: category.label,
			isoDate,
			dateLabel: formatDate(isoDate, bundle.htmlLang),
		};
	});

	const featuredList = articles.filter((article) => article.featured);
	if (articles.length && featuredList.length !== 1) throw new Error("Mark exactly one article as featured.");
	const featured = featuredList[0] || null;

	for (const article of articles) {
		for (const slug of article.related || []) {
			if (slug === article.slug || !seenSlugs.has(slug)) throw new Error(`Article ${article.slug} related slug is missing: ${slug}`);
		}
	}

	const seenTerms = new Set();
	const glossary = bundle.glossary.map((term) => {
		if (term.sample) throw new Error(`Glossary term ${term.id} is still marked sample`);
		if (!SLUG.test(term.id)) throw new Error(`Bad glossary id: ${term.id}`);
		if (seenTerms.has(term.id)) throw new Error(`Duplicate glossary id: ${term.id}`);
		seenTerms.add(term.id);
		if (!term.title || !term.description || !term.definition) throw new Error(`Glossary term ${term.id} is missing publication fields`);
		const letter = term.term.trim().charAt(0).toUpperCase();
		if (!/^[A-Z0-9]$/.test(letter)) throw new Error(`Glossary term ${term.id} needs an A–Z label`);
		const ids = new Set();
		const sections = (term.sections || []).map((section) => {
			let id = slugify(section.heading);
			let n = 2;
			while (ids.has(id)) id = `${slugify(section.heading)}-${n++}`;
			ids.add(id);
			const next = { ...section, id };
			if (section.blocks?.length) {
				const used = new Set([id]);
				next.blocks = section.blocks.map((block) => {
					if (!block.h3) return block;
					const base = slugify(block.h3);
					let hid = /^\d/.test(base) ? `section-${base}` : base;
					let i = 2;
					while (used.has(hid)) hid = `${base}-${i++}`;
					used.add(hid);
					return { ...block, id: hid };
				});
			}
			return next;
		});
		const href = term.href || `${glossaryIndexPath(bundle)}${term.id}/`;
		return { ...term, sections, letter, href };
	});
	const glossaryTeaser = [...glossary];
	const byLabel = new Map();
	const claimLabel = (key, term) => {
		const prev = byLabel.get(key);
		if (prev && prev !== term) throw new Error(`Glossary label "${key}" is claimed by ${prev.id} and ${term.id}`);
		byLabel.set(key, term);
	};
	for (const term of glossary) {
		claimLabel(term.term.trim().toLowerCase(), term);
		claimLabel(term.id, term);
		for (const alias of term.aliases || []) claimLabel(alias.trim().toLowerCase(), term);
	}
	const resolveLabel = (label) => byLabel.get(String(label).trim().toLowerCase()) || null;
	for (const term of glossary) {
		term.relatedItems = (term.related || []).map((label) => {
			const match = resolveLabel(label);
			return { label, href: match ? match.href : null };
		});
	}
	glossary.sort((a, b) => a.term.localeCompare(b.term, bundle.htmlLang));

	for (const article of articles) {
		article.terms = (article.glossaryTerms || []).map((id) => {
			const term = glossary.find((item) => item.id === id);
			if (!term) throw new Error(`Article ${article.slug} glossary term missing: ${id}`);
			return term;
		});
		const linked = new Set();
		const texts = [...(article.intro || []), ...(article.takeaways || []), article.referencesNote || ""];
		for (const section of article.sections) {
			texts.push(section.heading || "");
			for (const block of section.blocks || []) {
				texts.push(...blockParts(block));
				if (block.figure) articleFigure(block.figure, bundle.htmlLang);
			}
		}
		for (const text of texts) {
			for (const match of String(text).matchAll(/\[\[g:([a-z0-9-]+)(?:#[a-z0-9-]+)?\|/g)) linked.add(match[1]);
			for (const match of String(text).matchAll(/\[\[a:([a-z0-9-]+)\|/g)) {
				if (!seenSlugs.has(match[1])) throw new Error(`Article ${article.slug} links a missing article: ${match[1]}`);
			}
			for (const match of String(text).matchAll(/\[\[u:([^\]|]+)\|/g)) {
				if (!/^\/[a-z0-9/-]+\/(?:#[a-z0-9-]+)?$/.test(match[1])) throw new Error(`Article ${article.slug} has a bad page link: ${match[1]}`);
			}
			for (const match of String(text).matchAll(/\[\[x:([^\]|]+)\|/g)) {
				if (!/^https:\/\/\S+$/.test(match[1])) throw new Error(`Article ${article.slug} has a bad external link: ${match[1]}`);
			}
			for (const match of String(text).matchAll(/\[\[c:([0-9,\-]+)\]\]/g)) {
				const nums = match[1].split(",").flatMap((part) => {
					const range = part.match(/^(\d+)-(\d+)$/);
					if (range) return [Number(range[1]), Number(range[2])];
					if (!/^\d+$/.test(part)) throw new Error(`Article ${article.slug} has a bad citation: ${match[0]}`);
					return [Number(part)];
				});
				for (const n of nums) {
					if (!article.references || n < 1 || n > article.references.length) {
						throw new Error(`Article ${article.slug} cites missing reference ${n}`);
					}
				}
			}
		}
		for (const id of linked) {
			if (!seenTerms.has(id)) throw new Error(`Article ${article.slug} links a missing glossary term: ${id}`);
			if (!(article.glossaryTerms || []).includes(id)) throw new Error(`Article ${article.slug} links ${id} without listing it in glossaryTerms`);
		}
	}

	const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => ({
		letter,
		terms: glossary.filter((term) => term.letter === letter),
	}));

	return { ...bundle, categories, articles, featured, glossary, glossaryTeaser, letters, dateLabel: formatDate(bundle.draftDate, bundle.htmlLang) };
}

function jsonScript(data) {
	const json = JSON.stringify(data).replace(/</g, "\\u003c");
	return `<script type="application/ld+json">${json}</script>`;
}

function crumbs(items) {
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

function graph(nodes) {
	return seoGraph(nodes);
}

function searchBlob(parts) {
	return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim().toLowerCase();
}

function arrow() {
	return `<span class="ln-arrow" aria-hidden="true">${IA.arrowR}</span>`;
}

function langPath(alternates, code, fallback) {
	const match = (alternates || []).find((item) => item.lang === code);
	if (!match?.href) return fallback;
	try {
		return new URL(match.href).pathname;
	} catch {
		return fallback;
	}
}

function langSwitch(bundle, alternates) {
	const lang = bundle.htmlLang === "es" ? "es" : "en";
	const targets = {
		en: langPath(alternates, "en", "/learning/"),
		es: langPath(alternates, "es", "/es/aprendizaje/"),
	};
	const option = (code, label) => {
		const current = code === lang;
		const href = current ? "" : ` data-lang-href="${esc(targets[code])}"`;
		const currentClass = current ? ` class="is-active"` : "";
		return `<button type="button" data-lang="${code}"${href}${currentClass} hreflang="${code}" lang="${code}">${label}</button>`;
	};
	const name = lang === "es" ? "Idioma" : "Language";
	return `<div class="va-lang">
		<button type="button" class="va-lang__btn" aria-label="${esc(name)}" aria-expanded="false" aria-haspopup="true" data-dropdown>${IA.globe}<span class="va-lang__code">${lang.toUpperCase()}</span></button>
		<div class="va-nav__menu va-nav__menu--right">
			${option("es", "Español")}
			${option("en", "English")}
		</div>
	</div>`;
}

function header(bundle, _path, alternates) {
	const { ui } = bundle;
	const lang = langSwitch(bundle, alternates);
	const menuLang = bundle.htmlLang === "es" ? "es" : "en";
	const menuLabel = menuLang === "es" ? "Principal" : "Main";
	return `
	<header class="ln-header mega-host">
		<div class="va-container ln-header__inner">
			<a class="va-logo va-logo--play" href="${esc(bundle.homeHref)}" aria-label="${esc(ui.homeLabel)}">${logo}</a>
			<nav class="mega-nav mega-nav--light" aria-label="${menuLabel}">${megaTriggers(menuLang)}</nav>
			<div class="ln-header__actions">${lang}
				<a class="va-btn va-btn--violet va-btn--sm ln-book" href="${esc(bundle.bookHref)}">${esc(ui.navBook)}</a>
				<button type="button" class="ln-burger" aria-expanded="false" aria-controls="ln-mobile" data-menu data-label-open="${esc(ui.menu)}" data-label-close="${esc(ui.closeMenu)}">
					<span class="ln-sr">${esc(ui.menu)}</span>
					${IA.menu}
				</button>
			</div>
		</div>
		<div class="mega-slot"><div class="va-container mega-slot__inner">${megaPanels(menuLang)}</div></div>
		<div class="ln-mobile" id="ln-mobile" data-mobile-menu hidden>
			${megaMobile(menuLang)}${lang ? `\n\t\t\t${lang}` : ""}
			<a class="va-btn va-btn--violet" href="${esc(bundle.bookHref)}">${esc(ui.navBook)}</a>
		</div>
	</header>`;
}

function footer(bundle) {
	const { ui } = bundle;
	const year = new Date().getFullYear();
	const categoryHref = (category) =>
		bundle.articles.length ? `${bundle.basePath}/?category=${category.id}` : `${bundle.basePath}/#guides`;
	const learningLinks = bundle.categories
		.map((category) => `<a href="${esc(categoryHref(category))}">${esc(category.label)}</a>`)
		.join("");
	return `
	<footer class="va-foot" id="footer">
		<div class="va-container va-foot__inner">
			<div class="va-foot__brand">
				<a class="va-logo va-logo--lg" href="${esc(bundle.homeHref)}" aria-label="${esc(ui.homeLabel)}">${logo}</a>
				<p>${esc(ui.footerBrand)}</p>
				<div class="va-foot__social">${SOCIAL.map(([key, url, name]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name[bundle.htmlLang] || name.en)}">${IA[key]}</a>`).join("")}</div>
			</div>
			<div class="va-foot__cols">
				<div class="va-foot__col">
					<h4>${esc(ui.footerLearning)}</h4>
					${learningLinks}
					<a href="${esc(glossaryIndexPath(bundle))}">${esc(ui.navGlossary)}</a>
				</div>
				<div class="va-foot__col">
					<h4>${esc(ui.footerProduct)}</h4>
					<a href="${esc(bundle.homeHref)}">${esc(ui.footerHome)}</a>
					<a href="${esc(bundle.bookHref)}">${esc(ui.navBook)}</a>
					<a href="${esc(bundle.docsHref)}" target="_blank" rel="noopener">${esc(ui.footerDocs)}</a>
					<a href="${esc(bundle.aboutHref)}" target="_blank" rel="noopener">${esc(ui.footerAbout)}</a>
					<a href="${esc(bundle.loginHref)}">${esc(ui.footerLogin)}</a>
					<h4 class="va-foot__follow">${esc(ui.footerTools)}</h4>
					<a href="https://sign.humanauthn.com/" target="_blank" rel="noopener">${esc(ui.footerSign)}</a>
					<a href="${bundle.htmlLang === "es" ? "/es/generador-de-firmas/" : "/signature-generator/"}">${esc(ui.footerSignature)}</a>
					<a href="${bundle.htmlLang === "es" ? "/es/brechas/" : "/data-breaches/"}">${esc(ui.footerBreaches)}</a>
					<a href="${bundle.htmlLang === "es" ? "/es/blog/" : "/blog/"}">${esc(ui.footerBlog || "Blog")}</a>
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

function cta(bundle, live = false) {
	const { ui } = bundle;
	return `
	<section class="ln-cta" aria-labelledby="ln-cta-title">
		<div class="va-container">
			<div class="ln-cta__panel">
				<div>
					<p class="ln-kicker">${esc(ui.ctaKicker)}</p>
					<h2 id="ln-cta-title">${esc(ui.ctaTitle)}</h2>
					<p>${esc(live ? ui.ctaBodyLive : ui.ctaBody)}</p>
				</div>
				<a class="va-btn va-btn--violet va-btn--lg" href="${esc(bundle.bookHref)}">${esc(ui.ctaButton)} ${IA.circleChevron}</a>
			</div>
		</div>
	</section>`;
}

function breadcrumb(bundle, items) {
	return `
	<nav class="ln-crumbs" aria-label="${esc(bundle.ui.breadcrumbLabel)}">
		<ol>
			${items
				.map((item, index) => {
					const last = index === items.length - 1;
					const inner = last || !item.href ? esc(item.name) : `<a href="${esc(item.href)}">${esc(item.name)}</a>`;
					return `<li${last ? ' aria-current="page"' : ""}>${inner}</li>`;
				})
				.join("")}
		</ol>
	</nav>`;
}

function card(bundle, article) {
	const blob = searchBlob([article.title, article.summary, article.categoryLabel, article.category]);
	return `
	<a class="ln-card" href="${esc(article.href)}" data-article-card data-category="${esc(article.category)}" data-search="${esc(blob)}">
		<span class="ln-card__index" aria-hidden="true">${esc(article.index)}</span>
		<span class="ln-kicker">${esc(article.categoryLabel)}</span>
		<h3>${esc(article.title)}</h3>
		<p>${esc(article.summary)}</p>
		<span class="ln-card__meta"><span>${esc(`${article.minutes} ${bundle.ui.readSuffix}`)}</span>${arrow()}</span>
	</a>`;
}

function featuredCard(bundle) {
	const article = bundle.featured;
	const blob = searchBlob([article.title, article.summary, article.categoryLabel, article.category]);
	return `
	<div class="ln-hero__feature" data-featured data-category="${esc(article.category)}" data-search="${esc(blob)}">
	<a class="ln-feature" href="${esc(article.href)}">
		<span class="ln-feature__copy">
			<span class="ln-kicker">${esc(bundle.ui.featured)} · ${esc(article.categoryLabel)}</span>
			<h2>${esc(article.title)}</h2>
			<p>${esc(article.summary)}</p>
			<span class="ln-card__meta"><span>${esc(`${article.minutes} ${bundle.ui.readSuffix}`)}</span><span>${esc(article.dateLabel)}</span>${arrow()}</span>
		</span>
		<span class="ln-signal" aria-hidden="true">
			<span class="ln-signal__ring"></span>
			<span class="ln-signal__ring ln-signal__ring--2"></span>
			<span class="ln-signal__ring ln-signal__ring--3"></span>
			<span class="ln-signal__core"></span>
			<span class="ln-signal__index">${esc(article.index)}</span>
			<span class="ln-signal__cat">${esc(article.categoryLabel)}</span>
		</span>
	</a>
	</div>`;
}

/** Terms listed on the glossary index. Unpublished entries are omitted. */
function glossaryTermCount(bundle) {
	return bundle.glossary.filter((term) => term.publish !== false).length;
}

function glossaryCountLabel(bundle) {
	return bundle.ui.glossaryCount.replace("{n}", String(glossaryTermCount(bundle)));
}

function emptyHub(bundle) {
	const { ui } = bundle;
	const countLabel = glossaryCountLabel(bundle);
	const terms = bundle.glossary
		.map((term) => `<li><a href="${esc(term.href)}"><span>${esc(term.term)}</span>${arrow()}</a></li>`)
		.join("");
	const soon = bundle.categories
		.map(
			(category) => `
		<article class="ln-card ln-card--soon" id="guides-${esc(category.id)}">
			<h3>${esc(category.label)}</h3>
			<p>${esc(category.blurb)}</p>
			<p class="ln-soon">${esc(ui.comingSoonStatus)}</p>
		</article>`,
		)
		.join("");
	return `
	<section class="ln-hero">
		<div class="va-container ln-hero__grid">
			<div class="ln-hero__copy">
				<p class="ln-kicker">${esc(ui.kicker)}</p>
				<h1 class="ln-display">${esc(ui.heroTitle)}</h1>
				<p class="ln-lead">${esc(ui.heroLead)}</p>
				<div class="ln-hero__actions">
					<a class="va-btn va-btn--violet va-btn--lg" href="${esc(glossaryIndexPath(bundle))}">${esc(ui.glossaryBrowse)} ${IA.circleChevron}</a>
				</div>
			</div>
			<div class="ln-hero__feature">
				<a class="ln-feature" href="${esc(glossaryIndexPath(bundle))}">
					<span class="ln-feature__copy">
						<span class="ln-kicker">${esc(ui.glossaryFeatureKicker)} · ${esc(countLabel)}</span>
						<h2>${esc(ui.glossaryFeatureTitle)}</h2>
						<p>${esc(ui.glossaryFeatureBody)}</p>
						<span class="ln-card__meta"><span>${esc(ui.glossaryBrowse)}</span>${arrow()}</span>
					</span>
					<span class="ln-signal" aria-hidden="true">
						<span class="ln-signal__ring"></span>
						<span class="ln-signal__ring ln-signal__ring--2"></span>
						<span class="ln-signal__ring ln-signal__ring--3"></span>
						<span class="ln-signal__core"></span>
						<span class="ln-signal__index">${esc(String(bundle.glossary.length).padStart(2, "0"))}</span>
						<span class="ln-signal__cat">${esc(ui.navGlossary)}</span>
					</span>
				</a>
			</div>
		</div>
	</section>
	<section class="ln-block" aria-labelledby="glossary-teaser-title">
		<div class="va-container">
			<div class="ln-glossary-teaser">
				<div>
					<p class="ln-kicker">${esc(ui.glossaryKicker)}</p>
					<h2 id="glossary-teaser-title">${esc(glossaryCountLabel(bundle))}</h2>
					<p>${esc(ui.glossaryTeaser)}</p>
					<a class="ln-textlink" href="${esc(glossaryIndexPath(bundle))}">${esc(ui.glossaryBrowse)} ${arrow()}</a>
				</div>
				<ul class="ln-termlist">${terms}</ul>
			</div>
		</div>
	</section>
	<section class="ln-block ln-block--tight" id="guides" aria-labelledby="guides-title">
		<div class="va-container">
			<div class="ln-section__head">
				<div>
					<p class="ln-kicker">${esc(ui.libraryKicker)}</p>
					<h2 id="guides-title">${esc(ui.comingSoon)}</h2>
				</div>
			</div>
			<p class="ln-lead ln-lead--left ln-coming__lead">${esc(ui.comingSoonLead)}</p>
			<div class="ln-grid">${soon}</div>
		</div>
	</section>
	${cta(bundle, !bundle.draft)}`;
}

function hub(bundle) {
	if (!bundle.articles.length) return emptyHub(bundle);
	const { ui } = bundle;
	const total = bundle.articles.length;
	const counts = new Map(bundle.categories.map((category) => [category.id, bundle.articles.filter((article) => article.category === category.id).length]));
	const chips = [
		`<button type="button" class="ln-chip" data-category-filter="all" aria-pressed="true">${esc(ui.filterAll)} <span class="ln-chip__n">${total}</span></button>`,
		...bundle.categories.map(
			(category) =>
				`<button type="button" class="ln-chip" data-category-filter="${esc(category.id)}" aria-pressed="false">${esc(category.label)} <span class="ln-chip__n">${counts.get(category.id)}</span></button>`,
		),
	].join("");
	const rest = bundle.articles.filter((article) => article !== bundle.featured);
	const teaser = bundle.glossaryTeaser;
	return `
	<section class="ln-hero">
		<div class="va-container ln-hero__grid">
			<div class="ln-hero__copy">
				<p class="ln-kicker">${esc(ui.kicker)}</p>
				<h1 class="ln-display">${esc(ui.heroTitle)}</h1>
				<p class="ln-lead">${esc(ui.heroLead)}</p>
				<form class="ln-search" role="search" data-learning-form>
					<label class="ln-sr" for="ln-q">${esc(ui.searchLabel)}</label>
					<svg class="ln-search__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M16 16.5L20 20.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
					<input id="ln-q" type="search" name="q" placeholder="${esc(ui.searchPlaceholder)}" autocomplete="off" enterkeyhint="search" data-learning-search />
				</form>
				<div class="ln-filters" role="group" aria-label="${esc(ui.filterLabel)}">${chips}</div>
				<noscript><p class="ln-note-inline">${esc(ui.filtersNeedJs)}</p></noscript>
				${rest.length ? "" : `<p class="ln-empty" data-empty hidden>${esc(ui.empty)}</p>`}
			</div>
			${featuredCard(bundle)}
		</div>
	</section>
	${
		rest.length
			? `<section class="ln-block" aria-labelledby="guides-title">
		<div class="va-container">
			<div class="ln-section__head">
				<div>
					<p class="ln-kicker">${esc(ui.libraryKicker)}</p>
					<h2 id="guides-title">${esc(ui.libraryTitle)}</h2>
				</div>
				<p class="ln-live" data-result-count data-one="${esc(ui.showingOne)}" data-many="${esc(ui.showingMany)}">${esc(ui.showingMany.replace("{n}", String(total)))}</p>
			</div>
			<div class="ln-grid" id="ln-library">${rest.map((article) => card(bundle, article)).join("")}</div>
			<p class="ln-empty" data-empty hidden>${esc(ui.empty)}</p>
		</div>
	</section>`
			: ""
	}
	<section class="ln-block ln-block--tight" aria-labelledby="glossary-teaser-title">
		<div class="va-container">
			<div class="ln-glossary-teaser">
				<div>
					<p class="ln-kicker">${esc(ui.glossaryKicker)}</p>
					<h2 id="glossary-teaser-title">${esc(glossaryCountLabel(bundle))}</h2>
					<p>${esc(ui.glossaryTeaser)}</p>
					<a class="ln-textlink" href="${esc(glossaryIndexPath(bundle))}">${esc(ui.glossaryBrowse)} ${arrow()}</a>
				</div>
				<ul class="ln-termlist">
					${teaser
						.map(
							(term) =>
								`<li><a href="${esc(term.href)}"><span>${esc(term.term)}</span>${arrow()}</a></li>`,
						)
						.join("")}
				</ul>
			</div>
		</div>
	</section>
	${cta(bundle, !bundle.draft)}`;
}

function glossaryPage(bundle) {
	const { ui } = bundle;
	const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
	const az = letters
		.map((letter) => {
			const group = bundle.letters.find((entry) => entry.letter === letter);
			const emptyLabel = ui.glossaryLetterEmpty ? ui.glossaryLetterEmpty.replaceAll("{letter}", letter) : `${letter}, no entries`;
			if (!group.terms.length) return `<span class="ln-az__empty"><span aria-hidden="true">${letter}</span><span class="ln-sr">${esc(emptyLabel)}</span></span>`;
			return `<a href="#letter-${letter.toLowerCase()}" data-az="${letter}">${letter}</a>`;
		})
		.join("");
	const groups = bundle.letters
		.filter((entry) => entry.terms.length)
		.map((entry) => {
			const terms = entry.terms
				.map((term) => {
					const blob = searchBlob([term.term, term.definition, term.topic, ...(term.aliases || [])]);
					return `
					<article class="ln-term" id="${esc(term.id)}" data-term data-search="${esc(blob)}">
						<h3><a href="${esc(term.href)}">${esc(term.term)}</a></h3>
						<p>${esc(term.definition)}</p>
					</article>`;
				})
				.join("");
			return `
			<section class="ln-letter" id="letter-${entry.letter.toLowerCase()}" data-letter="${esc(entry.letter)}" aria-labelledby="letter-label-${entry.letter.toLowerCase()}">
				<h2 class="ln-letter__mark" id="letter-label-${entry.letter.toLowerCase()}">${esc(entry.letter)}</h2>
				<div class="ln-letter__terms">${terms}</div>
			</section>`;
		})
		.join("");
	return `
	<section class="ln-pagehead">
		<div class="va-container ln-pagehead__inner">
			<p class="ln-watermark" aria-hidden="true">A–Z</p>
			${breadcrumb(bundle, [
				{ name: ui.crumbHome, href: bundle.homeHref },
				{ name: ui.crumbLearning, href: `${bundle.basePath}/` },
				{ name: ui.glossaryTitle },
			])}
			<h1 class="ln-display ln-display--page">${esc(ui.glossaryTitle)}</h1>
			<p class="ln-lead ln-lead--left">${esc(ui.glossaryLead)}</p>
			<form class="ln-search ln-search--left" role="search" data-glossary-form>
				<label class="ln-sr" for="ln-glossary-q">${esc(ui.glossarySearchLabel)}</label>
				<svg class="ln-search__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M16 16.5L20 20.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
				<input id="ln-glossary-q" type="search" name="q" placeholder="${esc(ui.glossarySearchPlaceholder)}" autocomplete="off" enterkeyhint="search" data-glossary-search />
			</form>
			<noscript><p class="ln-note-inline">${esc(ui.glossaryNeedJs)}</p></noscript>
		</div>
	</section>
	<div class="va-container">
		<nav class="ln-az" aria-label="${esc(ui.lettersLabel)}">${az}</nav>
		<p class="ln-empty" data-glossary-empty hidden>${esc(ui.glossaryEmpty)}</p>
		<div class="ln-letters">${groups}</div>
	</div>
	${cta(bundle, true)}`;
}

function citeHtml(token) {
	const parts = token.split(",").map((part) => {
		const range = part.match(/^(\d+)-(\d+)$/);
		if (range) return `<a href="#ref-${range[1]}">${range[1]}</a>–<a href="#ref-${range[2]}">${range[2]}</a>`;
		return `<a href="#ref-${part}">${part}</a>`;
	});
	return `<sup class="ln-cite">[${parts.join(", ")}]</sup>`;
}

function richText(bundle, value) {
	const text = String(value ?? "");
	const re = /\[\[(?:g:([a-z0-9-]+)(?:#([a-z0-9-]+))?\|([^\]]+)|a:([a-z0-9-]+)\|([^\]]+)|u:(\/[a-z0-9/-]+\/(?:#[a-z0-9-]+)?)\|([^\]]+)|x:(https:\/\/[^\]|]+)\|([^\]]+)|c:([0-9,\-]+))\]\]/g;
	let out = "";
	let last = 0;
	for (const match of text.matchAll(re)) {
		out += esc(text.slice(last, match.index));
		if (match[1]) {
			const term = bundle.glossary.find((item) => item.id === match[1]);
			const href = `${term?.href || `${glossaryIndexPath(bundle)}${match[1]}/`}${match[2] ? `#${match[2]}` : ""}`;
			out += `<a class="ln-termref" href="${esc(href)}">${esc(match[3])}</a>`;
		} else if (match[4]) {
			const target = bundle.articles.find((item) => item.slug === match[4]);
			if (!target) throw new Error(`Missing article link: ${match[4]}`);
			out += `<a class="ln-termref" href="${esc(target.href)}">${esc(match[5])}</a>`;
		} else if (match[6]) out += `<a class="ln-termref" href="${esc(match[6])}">${esc(match[7])}</a>`;
		else if (match[8]) out += `<a class="ln-termref" href="${esc(match[8])}" rel="noopener noreferrer">${esc(match[9])}</a>`;
		else if (match[10]) out += citeHtml(match[10]);
		last = match.index + match[0].length;
	}
	return out + esc(text.slice(last));
}

function renderTable(bundle, table) {
	if (!table.headers?.length || !table.rows?.length) throw new Error("Article table is missing headers or rows");
	const head = table.headers.map((header) => `<th scope="col">${richText(bundle, header)}</th>`).join("");
	const body = table.rows
		.map((row) => {
			if (row.length !== table.headers.length) throw new Error("Article table row does not match the header count");
			const cells = row
				.map((cell, index) => {
					const label = esc(plainText(table.headers[index]));
					if (index === 0) return `<th scope="row">${richText(bundle, cell)}</th>`;
					return `<td data-col="${label}">${richText(bundle, cell)}</td>`;
				})
				.join("");
			return `<tr>${cells}</tr>`;
		})
		.join("");
	return `<div class="ln-tablewrap"><table class="ln-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderBlock(bundle, block, ids) {
	if (block.p) return `<p>${richText(bundle, block.p)}</p>`;
	if (block.note) return `<aside class="ln-callout"><p>${richText(bundle, block.note)}</p></aside>`;
	if (block.h3) {
		const base = slugify(plainText(block.h3));
		let id = base;
		let n = 2;
		while (ids.has(id)) id = `${base}-${n++}`;
		ids.add(id);
		return `<h3 id="${esc(id)}">${richText(bundle, block.h3)}</h3>`;
	}
	if (block.ul) return `<ul>${block.ul.map((item) => `<li>${richText(bundle, item)}</li>`).join("")}</ul>`;
	if (block.figure) return articleFigure(block.figure, bundle.htmlLang);
	if (block.table) return renderTable(bundle, block.table);
	throw new Error("Unknown article block");
}

function answerText(block) {
	if (block.p) return plainText(block.p);
	if (block.note) return plainText(block.note);
	if (block.ul) return block.ul.map((item) => plainText(item)).join(" ");
	return "";
}

/** Question and answer blocks for a guide section marked `faq: true`. */
function faqItems(section) {
	if (!section?.faq) return [];
	const items = [];
	const used = new Set();
	const blocks = section.blocks || [];
	for (let index = 0; index < blocks.length; index += 1) {
		if (!blocks[index].h3) continue;
		const answers = [];
		let next = index + 1;
		while (next < blocks.length && !blocks[next].h3) {
			if (answerText(blocks[next])) answers.push(blocks[next]);
			next += 1;
		}
		if (!answers.length) continue;
		const base = `faq-${slugify(plainText(blocks[index].h3))}`;
		let id = base;
		let n = 2;
		while (used.has(id)) id = `${base}-${n++}`;
		used.add(id);
		items.push({ id, question: blocks[index].h3, blocks: answers });
	}
	return items;
}

function faqEntities(article) {
	const entities = [];
	for (const section of article.sections) {
		for (const item of section.faqItems || []) {
			const text = item.blocks.map(answerText).filter(Boolean).join(" ");
			if (!text) continue;
			entities.push({
				"@type": "Question",
				name: plainText(item.question),
				acceptedAnswer: { "@type": "Answer", text },
			});
		}
	}
	return entities;
}

function renderFaqSection(bundle, section) {
	const ids = new Set(section.faqItems.map((item) => item.id));
	const cards = section.faqItems
		.map((item, index) => {
			const answer = item.blocks.map((block) => renderBlock(bundle, block, ids)).join("");
			return `<details class="ln-faq__item" id="${esc(item.id)}"${index < 2 ? " open" : ""}>
				<summary>
					<h3>${richText(bundle, item.question)}</h3>
					<span class="ln-faq__icon" aria-hidden="true"><span class="ln-faq__plus">+</span><span class="ln-faq__times">×</span></span>
				</summary>
				<div class="ln-faq__answer">${answer}</div>
			</details>`;
		})
		.join("");
	return `<section id="${esc(section.id)}"><h2>${richText(bundle, section.heading)}</h2><div class="ln-faq">${cards}</div></section>`;
}

function renderArticleSection(bundle, article, section) {
	if (section.faq && section.faqItems?.length) return renderFaqSection(bundle, section);
	if (section.references) {
		const note = article.referencesNote ? `<p>${richText(bundle, article.referencesNote)}</p>` : "";
		return `<section><h2 id="${esc(section.id)}">${esc(section.heading)}</h2>${note}${referenceList(article.references)}</section>`;
	}
	const ids = new Set(article.sections.map((item) => item.id));
	const blocks = section.blocks || [
		...(section.paragraphs || []).map((paragraph) => ({ p: paragraph })),
		...(section.bullets?.length ? [{ ul: section.bullets }] : []),
		...(section.note ? [{ note: section.note }] : []),
	];
	return `<section><h2 id="${esc(section.id)}">${richText(bundle, section.heading)}</h2>${blocks.map((block) => renderBlock(bundle, block, ids)).join("")}</section>`;
}

function tocEntry(section) {
	const label = esc(plainText(section.heading));
	if (!section.faqItems?.length) return `<li><a href="#${esc(section.id)}">${label}</a></li>`;
	const nested = section.faqItems
		.map((item) => `<li><a href="#${esc(item.id)}">${esc(plainText(item.question))}</a></li>`)
		.join("");
	const listId = `ln-toc-${section.id}`;
	return `<li class="ln-toc__branch">
		<div class="ln-toc__branch-row">
			<a href="#${esc(section.id)}">${label}</a>
			<button type="button" class="ln-toc__branch-toggle" aria-expanded="true" aria-controls="${esc(listId)}" aria-label="${label}"></button>
		</div>
		<ol id="${esc(listId)}">${nested}</ol>
	</li>`;
}

function articlePage(bundle, article) {
	const { ui } = bundle;
	const toc = article.sections.map((section) => tocEntry(section)).join("");
	const intro = (article.intro || []).length
		? `<div class="ln-prose__intro">${article.intro.map((paragraph) => `<p>${richText(bundle, paragraph)}</p>`).join("")}</div>`
		: "";
	const takeaways = (article.takeaways || []).length
		? `<aside class="ln-takeaways" aria-labelledby="key-takeaways"><h2 id="key-takeaways">${esc(ui.takeawaysTitle)}</h2><ul>${article.takeaways
				.map((item) => `<li>${richText(bundle, item)}</li>`)
				.join("")}</ul></aside>`
		: "";
	const body = article.sections.map((section) => renderArticleSection(bundle, article, section)).join("");
	const terms = article.terms.length
		? `<section class="ln-rel" aria-labelledby="terms-title"><h2 id="terms-title">${esc(ui.termsTitle)}</h2><ul class="ln-pills">${article.terms
				.map((term) => `<li><a href="${esc(term.href)}">${esc(article.glossaryLabels?.[term.id] || term.term)}</a></li>`)
				.join("")}</ul></section>`
		: "";
	const relatedArticles = (article.related || []).map((slug) => bundle.articles.find((item) => item.slug === slug)).filter(Boolean);
	const related = relatedArticles.length
		? `
	<section class="ln-rel" aria-labelledby="related-title">
		<h2 id="related-title">${esc(ui.relatedTitle)}</h2>
		<div class="ln-grid ln-grid--related">${relatedArticles.map((item) => card(bundle, item)).join("")}</div>
	</section>`
		: "";
	return `
	<article class="ln-entry">
		<header class="ln-entry__head">
			<div class="va-container ln-entry__intro">
				${breadcrumb(bundle, [
					{ name: ui.crumbHome, href: bundle.homeHref },
					{ name: ui.crumbLearning, href: `${bundle.basePath}/` },
					{ name: article.categoryLabel, href: `${bundle.basePath}/?category=${article.category}` },
					{ name: article.title },
				])}
				<p class="ln-kicker"><a href="${esc(`${bundle.basePath}/?category=${article.category}`)}">${esc(article.categoryLabel)}</a></p>
				<h1>${esc(article.title)}</h1>
				<p class="ln-byline">
					${bundle.draft ? `<span class="ln-badge">${esc(ui.draftNote.split(".")[0])}</span>` : ""}
					<time datetime="${esc(article.isoDate || bundle.draftDate)}">${esc(article.dateLabel)}</time>
					<span>${esc(`${article.minutes} ${ui.readSuffix}`)}</span>
					<a rel="author" href="${esc(bundle.homeHref)}">${esc(ui.author)}</a>
				</p>
				<p class="ln-definition">${esc(article.summary)}</p>
			</div>
		</header>
		<div class="va-container ln-entry__grid">
			<nav class="ln-toc" aria-label="${esc(ui.onThisPage)}">
				<p class="ln-toc__label">${esc(ui.onThisPage)}</p>
				<button type="button" class="ln-toc__toggle" aria-expanded="true" aria-controls="ln-toc-list">${esc(ui.onThisPage)}</button>
				<ol id="ln-toc-list">${toc}</ol>
			</nav>
			<div class="ln-prose">${intro}${takeaways}${body}</div>
		</div>
		<div class="va-container ln-entry__after">
			${terms}
			${related}
		</div>
	</article>
	${cta(bundle, !bundle.draft)}`;
}

function sectionBody(section, linkItems = []) {
	const text = (value) => (linkItems.length ? linkRelatedParagraph(value, linkItems) : esc(value));
	if (section.blocks?.length) {
		return section.blocks
			.map((block) => {
				if (block.h3) return `<h3 id="${esc(block.id)}">${text(block.h3)}</h3>`;
				if (block.p) return `<p>${text(block.p)}</p>`;
				throw new Error(`Glossary section ${section.heading} has an unknown block`);
			})
			.join("");
	}
	const paras = (list) => (list || []).map((paragraph) => `<p>${text(paragraph)}</p>`).join("");
	const steps = section.steps?.length ? `<ol>${section.steps.map((step) => `<li>${text(step)}</li>`).join("")}</ol>` : "";
	const bullets = section.bullets?.length ? `<ul>${section.bullets.map((item) => `<li>${text(item)}</li>`).join("")}</ul>` : "";
	return `${paras(section.paragraphs)}${steps}${bullets}${paras(section.after)}`;
}

function peerTermLinks(bundle, term) {
	return ["digital-identity"]
		.filter((id) => id !== term.id)
		.map((id) => bundle.glossary.find((item) => item.id === id))
		.filter(Boolean)
		.map((item) => ({ label: item.term, href: item.href }));
}

function relatedItems(items) {
	return items
		.map((item, index) => {
			const body = item.href ? `<a href="${esc(item.href)}">${esc(item.label)}</a>` : `<span>${esc(item.label)}</span>`;
			const dot = index ? '<span class="ln-dot" aria-hidden="true">·</span>' : "";
			return `${dot}${body}`;
		})
		.join("");
}

/** Word characters that should not sit inside a related-term match. */
function relatedBoundary(text, start, length) {
	const word = /[0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/;
	const before = start > 0 ? text[start - 1] : "";
	const after = text[start + length] || "";
	return !(before && word.test(before)) && !(after && word.test(after));
}

/**
 * Renders a related-terms sentence with glossary links.
 * Longer labels win, so "Public Key Infrastructure" is not split into "Public Key".
 * Labels without a page stay as the original words.
 */
function linkRelatedParagraph(paragraph, items) {
	const sorted = [...items].sort((a, b) => b.label.length - a.label.length);
	let out = "";
	let index = 0;
	const source = String(paragraph);
	while (index < source.length) {
		const hit = sorted.find((item) => {
			if (!item.label || source.length < index + item.label.length) return false;
			const slice = source.slice(index, index + item.label.length);
			if (slice !== item.label || !relatedBoundary(source, index, item.label.length)) return false;
			// Keep the NIST publication title intact on the digital-identity page.
			return source.slice(index + item.label.length, index + item.label.length + " Guidelines".length) !== " Guidelines";
		});
		if (!hit) {
			out += esc(source[index]);
			index += 1;
			continue;
		}
		const slice = source.slice(index, index + hit.label.length);
		out += hit.href ? `<a href="${esc(hit.href)}">${esc(slice)}</a>` : esc(slice);
		index += hit.label.length;
	}
	return out;
}

function relatedSectionBody(bundle, term) {
	if (term.relatedParagraphs?.length) {
		const items = [...term.relatedItems, ...peerTermLinks(bundle, term)];
		return term.relatedParagraphs.map((paragraph) => `<p class="ln-term__related">${linkRelatedParagraph(paragraph, items)}</p>`).join("");
	}
	return `<p class="ln-term__related">${relatedItems(term.relatedItems)}</p>`;
}

function termPage(bundle, term) {
	const { ui } = bundle;
	const used = new Set(term.sections.map((section) => section.id));
	const referencesId = term.references?.length ? uniqueSectionId("primary-references", used) : "";
	const relatedId = term.relatedItems?.length ? uniqueSectionId("related-terms", used) : "";
	const tocItems = term.sections.map((section) => ({ id: section.id, heading: section.heading }));
	if (referencesId) tocItems.push({ id: referencesId, heading: ui.referencesTitle });
	if (relatedId) tocItems.push({ id: relatedId, heading: ui.relatedTerms });
	const toc = tocItems.map((item) => `<li><a href="#${esc(item.id)}">${esc(item.heading)}</a></li>`).join("");
	const peerLinks = peerTermLinks(bundle, term);
	const body = term.sections
		.map((section) => `<section><h2 id="${esc(section.id)}">${esc(section.heading)}</h2>${sectionBody(section, peerLinks)}</section>`)
		.join("");
	const references = referencesId
		? `<section><h2 id="${esc(referencesId)}">${esc(ui.referencesTitle)}</h2>${referenceList(term.references)}</section>`
		: "";
	const related = relatedId
		? `<section><h2 id="${esc(relatedId)}">${esc(ui.relatedTerms)}</h2>${relatedSectionBody(bundle, term)}</section>`
		: "";
	return `
	<article class="ln-entry">
		<header class="ln-entry__head">
			<div class="va-container ln-entry__intro">
				${breadcrumb(bundle, [
					{ name: ui.crumbHome, href: bundle.homeHref },
					{ name: ui.crumbLearning, href: `${bundle.basePath}/` },
					{ name: ui.glossaryTitle, href: glossaryIndexPath(bundle) },
					{ name: term.term },
				])}
				<p class="ln-kicker">${esc(term.topic)}</p>
				<h1>${esc(term.term)}</h1>
				<p class="ln-definition">${esc(term.definition)}</p>
			</div>
		</header>
		<div class="va-container ln-entry__grid">
			<nav class="ln-toc" aria-label="${esc(ui.onThisPage)}">
				<p class="ln-toc__label">${esc(ui.onThisPage)}</p>
				<button type="button" class="ln-toc__toggle" aria-expanded="true" aria-controls="ln-toc-list">${esc(ui.onThisPage)}</button>
				<ol id="ln-toc-list">${toc}</ol>
			</nav>
			<div class="ln-prose">${body}${references}${related}</div>
		</div>
	</article>
	${cta(bundle, true)}`;
}

function hreflangTags(canonical, lang, alternates) {
	const list = alternates && alternates.length > 1 ? alternates : [{ lang, href: canonical }];
	const ordered = [...list].sort((a, b) => (a.lang === "en" ? -1 : b.lang === "en" ? 1 : a.lang.localeCompare(b.lang)));
	const xDefault = ordered.find((item) => item.lang === "en") || ordered[0];
	const links = ordered.map((item) => `\t<link rel="alternate" hreflang="${esc(item.lang)}" href="${esc(item.href)}" />`).join("\n");
	return `${links}\n\t<link rel="alternate" hreflang="x-default" href="${esc(xDefault.href)}" />`;
}

function documentPage(bundle, { title, description, canonical, path, page, jsonLd, main, progress, indexable = false, showDraft = false, alternates = [] }) {
	const robots = indexable ? "index, follow" : "noindex, nofollow";
	return `<!doctype html>
<html lang="${esc(bundle.htmlLang)}">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(title)}</title>
	<meta name="description" content="${esc(description)}" />
	<meta name="robots" content="${robots}" />
	<link rel="canonical" href="${esc(canonical)}" />
${hreflangTags(canonical, bundle.htmlLang, alternates)}
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#ffffff" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:type" content="${page === "article" ? "article" : "website"}" />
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
	<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap" rel="stylesheet" />
	${jsonScript(jsonLd)}
</head>
<body class="va page-learning" data-page="${esc(page)}" data-draft="${showDraft ? "true" : "false"}">
	${showDraft ? "<!-- DRAFT. Generated from src/learning/content.js. Edit the data, then rebuild. -->" : "<!-- Generated from src/learning/content.js. -->"}
	<a class="ln-skip" href="#main">${esc(bundle.ui.skip)}</a>
	${header(bundle, path, alternates)}
	${progress ? '<div class="ln-progress" aria-hidden="true"><span data-progress></span></div>' : ""}
	<main id="main">
		${showDraft ? `<p class="ln-draft" role="note">${esc(bundle.ui.draftNote)}</p>` : ""}
		${main}
	</main>
	${footer(bundle)}
	<script type="module" src="/src/learning/ui.js"></script>
</body>
</html>
`;
}

function hubDocument(bundle, alternates) {
	const path = `${bundle.basePath}/`;
	const canonical = abs(bundle, path);
	const { ui } = bundle;
	return documentPage(bundle, {
		title: ui.metaHubTitle,
		description: ui.metaHubDescription,
		canonical,
		path,
		page: "hub",
		indexable: !bundle.draft,
		showDraft: Boolean(bundle.draft),
		alternates,
		main: hub(bundle),
		jsonLd: graph([
			crumbs([
				{ name: ui.crumbHome, url: abs(bundle, bundle.homeHref) },
				{ name: ui.crumbLearning, url: canonical },
			]),
		]),
	});
}

function glossaryDocument(bundle, alternates) {
	const path = glossaryIndexPath(bundle);
	const canonical = abs(bundle, path);
	const { ui } = bundle;
	return documentPage(bundle, {
		title: ui.metaGlossaryTitle,
		description: ui.metaGlossaryDescription,
		canonical,
		path,
		page: "glossary",
		indexable: true,
		alternates,
		main: glossaryPage(bundle),
		jsonLd: graph([
			crumbs([
				{ name: ui.crumbHome, url: abs(bundle, bundle.homeHref) },
				{ name: ui.crumbLearning, url: abs(bundle, `${bundle.basePath}/`) },
				{ name: ui.glossaryTitle, url: canonical },
			]),
			{
				"@type": "DefinedTermSet",
				name: ui.metaGlossaryTitle,
				description: ui.metaGlossaryDescription,
				inLanguage: bundle.htmlLang,
				url: canonical,
				hasDefinedTerm: bundle.glossary.map((term) => ({
					"@type": "DefinedTerm",
					name: term.term,
					description: term.definition,
					url: abs(bundle, term.href),
					inDefinedTermSet: canonical,
					about: { "@type": "Thing", name: term.topic },
					...(term.aliases?.length ? { alternateName: term.aliases } : {}),
				})),
			},
		]),
	});
}

function articleDocument(bundle, article, alternates) {
	const canonical = abs(bundle, article.href);
	const { ui } = bundle;
	const draft = Boolean(bundle.draft);
	const description = draft ? `Draft. ${article.description}` : article.description;
	const title = article.metaTitle || `${article.title} | ${ui.metaTitleSuffix}`;
	const faq = faqEntities(article);
	return documentPage(bundle, {
		title,
		description,
		canonical,
		path: article.href,
		page: "article",
		indexable: !draft,
		progress: true,
		showDraft: draft,
		alternates,
		main: articlePage(bundle, article),
		jsonLd: graph([
			crumbs([
				{ name: ui.crumbHome, url: abs(bundle, bundle.homeHref) },
				{ name: ui.crumbLearning, url: abs(bundle, `${bundle.basePath}/`) },
				{ name: article.categoryLabel, url: abs(bundle, `${bundle.basePath}/?category=${article.category}`) },
				{ name: article.title, url: canonical },
			]),
			{
				"@type": "Article",
				headline: article.title,
				description,
				image: SCHEMA_OG_IMAGE,
				datePublished: article.isoDate,
				dateModified: article.isoDate,
				inLanguage: bundle.htmlLang,
				creativeWorkStatus: bundle.draft ? "Draft" : "Published",
				author: orgRef(),
				publisher: orgRef(),
				mainEntityOfPage: canonical,
			},
			...(faq.length ? [{ "@type": "FAQPage", mainEntity: faq }] : []),
		]),
	});
}

/** @returns {Record<string, string>} project-relative HTML path to document */
export function buildLearningPages(bundle = prepare(), altLookup = () => []) {
	const pages = {
		[pageFile(`${bundle.basePath}/`)]: hubDocument(bundle, altLookup("hub")),
	};
	if (bundle.publishGlossary !== false) {
		pages[pageFile(glossaryIndexPath(bundle))] = glossaryDocument(bundle, altLookup("glossary"));
		for (const term of bundle.glossary) {
			if (term.publish === false) continue;
			pages[pageFile(term.href)] = termDocument(bundle, term, altLookup(`term:${term.id}`));
		}
	}
	for (const article of bundle.articles) {
		pages[pageFile(article.href)] = articleDocument(bundle, article, altLookup(`article:${article.category}/${article.slug}`));
	}
	return pages;
}

/** Renders every locale bundle and wires hreflang between pages that share a logical key. */
export function buildAllLearningPages(bundles) {
	const prepared = bundles.map((bundle) => prepare(bundle));
	const groups = new Map();
	const add = (key, lang, href) => {
		const list = groups.get(key) || [];
		list.push({ lang, href });
		groups.set(key, list);
	};
	for (const bundle of prepared) {
		add("hub", bundle.htmlLang, abs(bundle, `${bundle.basePath}/`));
		if (bundle.publishGlossary !== false) {
			add("glossary", bundle.htmlLang, abs(bundle, glossaryIndexPath(bundle)));
			for (const term of bundle.glossary) {
				if (term.publish === false) continue;
				add(`term:${term.id}`, bundle.htmlLang, abs(bundle, term.href));
			}
		}
		for (const article of bundle.articles) {
			add(`article:${article.category}/${article.slug}`, bundle.htmlLang, abs(bundle, article.href));
		}
	}
	const pages = {};
	for (const bundle of prepared) Object.assign(pages, buildLearningPages(bundle, (key) => groups.get(key) || []));
	return pages;
}

function termDocument(bundle, term, alternates) {
	const canonical = abs(bundle, term.href);
	const { ui } = bundle;
	return documentPage(bundle, {
		title: term.title,
		description: term.description,
		canonical,
		path: term.href,
		page: "glossary-term",
		indexable: true,
		progress: true,
		alternates,
		main: termPage(bundle, term),
		jsonLd: graph([
			crumbs([
				{ name: ui.crumbHome, url: abs(bundle, bundle.homeHref) },
				{ name: ui.crumbLearning, url: abs(bundle, `${bundle.basePath}/`) },
				{ name: ui.glossaryTitle, url: abs(bundle, glossaryIndexPath(bundle)) },
				{ name: term.term, url: canonical },
			]),
			{
				"@type": "DefinedTerm",
				name: term.term,
				description: term.definition,
				url: canonical,
				...(bundle.htmlLang === "es" ? { inLanguage: "es" } : {}),
				inDefinedTermSet: abs(bundle, glossaryIndexPath(bundle)),
				about: { "@type": "Thing", name: term.topic },
				...(term.aliases?.length ? { alternateName: term.aliases } : {}),
			},
		]),
	});
}
