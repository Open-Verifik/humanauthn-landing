/**
 * Desktop mega menus and the mobile accordion.
 * Panel controls stay non-navigating except the product pages.
 */

const esc = (value) =>
	String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const ICON = {
	identity: "/menu/menu-icon-products-identity-access.svg",
	lock: "/menu/menu-icon-lock-security-usecase.svg",
	capabilities: "/menu/menu-icon-products-capabilities.svg",
	identityType: "/menu/menu-icon-solutions-identity-type.svg",
	industry: "/menu/menu-icon-solutions-industry.svg",
	arrow: "/menu/menu-featured-button-arrow-16.svg",
	buttonGlow: "/menu/menu-featured-button-glow.svg",
	itemGlow: "/menu/menu-item-hover-glow.svg",
	chevron: "/menu/nav-trigger-chevron-16.svg",
	chevronDown: "/menu/nav-trigger-chevron-active-16.svg",
};

const PASSWORDLESS = "/products/passwordless-login/";
const SSO = "/products/passwordless-sso/";
const FACE = "/products/face-authentication/";
const DIGITAL = "/products/digital-id-platform/";
const VC = "/products/verifiable-credentials/";
const CIAM = "/solutions/customer-iam/";
const ENCRYPT = "/products/data-encryption/";
const PKI = "/products/public-key-infrastructure/";
const ES = "/es";

const COPY = {
	en: {
		triggers: ["Products", "Solutions", "Resources", "Company"],
		featured: "FEATURED",
		eyebrow: "Discover Human Authn",
		title: ["Secure every", "digital interaction."],
		caption: "Explore identity, security and authentication in one place.",
		explore: "Explore solution",
		digitalId: "Digital ID",
		foot: "Identity · Authentication · Data security",
		docs: "Developer documentation",
		products: {
			id: "products",
			wide: true,
			columns: [
				{
					icon: ICON.identity,
					heading: ["IDENTITY & ACCESS", "MANAGEMENT"],
					items: [
						["Passwordless Login", PASSWORDLESS],
						["Single Sign On (SSO)", SSO],
						["Face Authentication", FACE],
						["Digital ID", DIGITAL],
					],
				},
				{ icon: ICON.lock, heading: "SECURITY", items: [["Data Encryption", ENCRYPT], ["Public Key Infrastructure (PKI)", PKI]] },
				{ icon: ICON.capabilities, heading: "CAPABILITIES", items: [["Verifiable Credentials", VC], ["Proof of Humanity"]] },
			],
			button: "explore",
		},
		solutions: {
			id: "solutions",
			wide: true,
			columns: [
				{ icon: ICON.identityType, heading: "BY IDENTITY TYPE", items: [["Customer IAM", CIAM], ["Workforce IAM"]] },
				{ icon: ICON.lock, heading: "BY USE CASE", items: [["Reusable eKYC"], ["Account Recovery"], ["Fraud Prevention"]] },
				{
					icon: ICON.industry,
					heading: "BY INDUSTRY",
					items: [["Banking"], ["Fintech"], ["Ticketing"], ["E-commerce"], ["eGaming & Casinos"], ["Crypto & Web3"]],
				},
			],
			button: "digitalId",
			buttonHref: DIGITAL,
		},
		resources: {
			id: "resources",
			wide: false,
			items: [["Blog", "/blog/"], ["Learning Center", "/learning/"], ["Signature Generator", "/signature-generator/"], ["Data Breaches", "/data-breaches/"], ["Documentation"], ["Comparison"], ["Case Studies"], ["Security"]],
			button: "explore",
		},
		company: {
			id: "company",
			wide: false,
			items: [["About Us"], ["Contact"], ["Request Demo"]],
			button: "explore",
		},
	},
	es: {
		triggers: ["Productos", "Soluciones", "Recursos", "Compañía"],
		featured: "DESTACADO",
		eyebrow: "Descubre Human Authn",
		title: ["Protege cada", "interacción digital."],
		caption: "Explora identidad, seguridad y autenticación en un solo lugar.",
		explore: "Explorar solución",
		digitalId: "Identidad digital",
		foot: "Identidad · Autenticación · Seguridad de datos",
		docs: "Documentación para desarrolladores",
		products: {
			id: "products",
			wide: true,
			columns: [
				{
					icon: ICON.identity,
					heading: ["IDENTIDAD Y ACCESO", "GESTIÓN"],
					items: [
						["Inicio de sesión sin contraseña", `${ES}${PASSWORDLESS}`],
						["Inicio de sesión único (SSO)", `${ES}${SSO}`],
						["Autenticación facial", `${ES}${FACE}`],
						["Identidad digital", `${ES}${DIGITAL}`],
					],
				},
				{ icon: ICON.lock, heading: "SEGURIDAD", items: [["Cifrado de datos", `${ES}${ENCRYPT}`], ["Infraestructura de clave pública (PKI)", `${ES}${PKI}`]] },
				{ icon: ICON.capabilities, heading: "CAPACIDADES", items: [["Credenciales verificables", `${ES}${VC}`], ["Prueba de humanidad"]] },
			],
			button: "explore",
		},
		solutions: {
			id: "solutions",
			wide: true,
			columns: [
				{ icon: ICON.identityType, heading: "POR TIPO DE IDENTIDAD", items: [["IAM de clientes", `${ES}${CIAM}`], ["IAM de empleados"]] },
				{ icon: ICON.lock, heading: "POR CASO DE USO", items: [["eKYC reutilizable"], ["Recuperación de cuenta"], ["Prevención de fraude"]] },
				{
					icon: ICON.industry,
					heading: "POR INDUSTRIA",
					items: [["Banca"], ["Fintech"], ["Boletería"], ["Comercio electrónico"], ["eGaming y casinos"], ["Cripto y Web3"]],
				},
			],
			button: "digitalId",
			buttonHref: `${ES}${DIGITAL}`,
		},
		resources: {
			id: "resources",
			wide: false,
			items: [["Blog", "/es/blog/"], ["Centro de aprendizaje", "/es/aprendizaje/"], ["Generador de firmas", "/es/generador-de-firmas/"], ["Brechas", "/es/brechas/"], ["Documentación"], ["Comparación"], ["Casos de estudio"], ["Seguridad"]],
			button: "explore",
		},
		company: {
			id: "company",
			wide: false,
			items: [["Sobre nosotros"], ["Contacto"], ["Solicitar demo"]],
			button: "explore",
		},
	},
};

const ORDER = ["products", "solutions", "resources", "company"];

function menuCopy(lang) {
	return COPY[lang] || COPY.en;
}

function chevrons() {
	return `<span class="mega-chevron" aria-hidden="true">
		<img class="mega-chevron__right mega-chevron__right--dark" src="${ICON.chevron}" alt="" width="16" height="16.6667" />
		<img class="mega-chevron__down mega-chevron__down--dark" src="${ICON.chevronDown}" alt="" width="16" height="16.6667" />
		<img class="mega-chevron__right mega-chevron__right--light" src="${ICON.chevronDown}" alt="" width="16" height="16.6667" />
		<img class="mega-chevron__down mega-chevron__down--light" src="${ICON.chevron}" alt="" width="16" height="16.6667" />
	</span>`;
}

function control(label, href, current) {
	if (href) {
		const here = current && current.replace(/\/+$/, "") === href.replace(/\/+$/, "");
		return `<a class="mega-link" href="${esc(href)}"${here ? ' aria-current="page"' : ""}>${esc(label)}</a>`;
	}
	return `<span class="mega-link" aria-disabled="true">${esc(label)}</span>`;
}

function itemGlow() {
	return `<img class="mega-link__glow" src="${ICON.itemGlow}" alt="" width="384" height="82" />`;
}

function featured(copy, buttonKey, href) {
	const label = copy[buttonKey];
	const inner = `<img class="mega-card__glow" src="${ICON.buttonGlow}" alt="" width="163" height="45" /><span>${esc(label)}</span><img class="mega-card__arrow" src="${ICON.arrow}" alt="" width="16" height="16" />`;
	const button = href
		? `<a class="mega-card__btn" href="${esc(href)}">${inner}</a>`
		: `<span class="mega-card__btn" aria-disabled="true">${inner}</span>`;
	return `<div class="mega-feature">
		<div class="mega-feature__head">
			<span class="mega-feature__label">${esc(copy.featured)}</span>
			<span class="mega-feature__slot" aria-hidden="true"></span>
		</div>
		<div class="mega-feature__body">
			<div class="mega-card">
				<div class="mega-card__copy">
					<p class="mega-card__eyebrow">${esc(copy.eyebrow)}</p>
					<p class="mega-card__title"><span>${esc(copy.title[0])}</span><span>${esc(copy.title[1])}</span></p>
				</div>
				${button}
			</div>
			<p class="mega-card__caption">${esc(copy.caption)}</p>
		</div>
	</div>`;
}

function footerRow(copy) {
	return `<div class="mega-foot">
		<p class="mega-foot__note">${esc(copy.foot)}</p>
		<span class="mega-foot__docs" aria-disabled="true"><span class="mega-foot__docs-label">${esc(copy.docs)} </span><span class="mega-foot__arrow" aria-hidden="true">↗</span></span>
	</div>`;
}

function wideColumns(copy, menu, current) {
	const cols = menu.columns
		.map((col) => {
			const heading = Array.isArray(col.heading)
				? `<span class="mega-col__label mega-col__label--stack">${col.heading.map((line) => esc(line)).join("<br />")}</span>`
				: `<span class="mega-col__label">${esc(col.heading)}</span>`;
			const items = col.items.map(([label, href]) => `<div class="mega-linkwrap">${itemGlow()}${control(label, href, current)}</div>`).join("");
			return `<div class="mega-col">
				<div class="mega-col__head"><img src="${col.icon}" alt="" width="16" height="16" />${heading}</div>
				<div class="mega-col__items">${items}</div>
			</div>`;
		})
		.join("");
	return `<div class="mega-cols">${cols}${featured(copy, menu.button, menu.buttonHref)}</div>`;
}

function narrowColumns(copy, menu, current) {
	const items = menu.items.map(([label, href]) => `<div class="mega-linkwrap mega-linkwrap--narrow">${itemGlow()}${control(label, href, current)}</div>`).join("");
	return `<div class="mega-cols mega-cols--narrow">
		<div class="mega-col mega-col--links">
			<div class="mega-col__spacer" aria-hidden="true"></div>
			<div class="mega-col__items mega-col__items--narrow">${items}</div>
		</div>
		${featured(copy, menu.button, menu.buttonHref)}
	</div>`;
}

function panel(copy, menu, current) {
	const id = `mega-panel-${menu.id}`;
	const body = menu.wide ? wideColumns(copy, menu, current) : narrowColumns(copy, menu, current);
	return `<div class="mega-panel ${menu.wide ? "mega-panel--wide" : "mega-panel--narrow"}" id="${id}" role="region" aria-labelledby="mega-trigger-${menu.id}" inert>
		<div class="mega-panel__card">${body}${footerRow(copy)}</div>
	</div>`;
}

export function megaTriggers(lang, { current = "" } = {}) {
	const copy = menuCopy(lang);
	return ORDER.map((key, index) => {
		const menu = copy[key];
		return `<button type="button" class="mega-trigger" id="mega-trigger-${menu.id}" aria-expanded="false" aria-controls="mega-panel-${menu.id}" aria-haspopup="true" data-mega-trigger>${esc(copy.triggers[index])}${chevrons()}</button>`;
	}).join("");
}

export function megaPanels(lang, { current = "" } = {}) {
	const copy = menuCopy(lang);
	return ORDER.map((key) => panel(copy, copy[key], current)).join("");
}

function accItems(menu, current) {
	if (menu.columns) {
		return menu.columns
			.map((col) => {
				const heading = Array.isArray(col.heading) ? col.heading.join(" ") : col.heading;
				const items = col.items.map(([label, href]) => control(label, href, current)).join("");
				return `<p class="mega-acc__label">${esc(heading)}</p>${items}`;
			})
			.join("");
	}
	return menu.items.map(([label, href]) => control(label, href, current)).join("");
}

export function megaMobile(lang, { current = "" } = {}) {
	const copy = menuCopy(lang);
	return ORDER.map((key, index) => {
		const menu = copy[key];
		const panelId = `mega-acc-${menu.id}`;
		return `<div class="mega-acc">
			<button type="button" class="mega-acc__trigger" aria-expanded="false" aria-controls="${panelId}" data-mega-acc>${esc(copy.triggers[index])}<img class="mega-acc__chev" src="${ICON.chevronDown}" alt="" width="16" height="16.6667" /></button>
			<div class="mega-acc__panel" id="${panelId}" hidden>
				${accItems(menu, current)}
				<p class="mega-acc__label">${esc(copy.featured)}</p>
				${control(copy[menu.button], menu.buttonHref, current)}
				${control(copy.docs)}
			</div>
		</div>`;
	}).join("");
}

const OPEN_DELAY = 90;
const CLOSE_DELAY = 220;

let openTimer = 0;
let closeTimer = 0;
let openId = "";
let bound = false;

function triggers() {
	return [...document.querySelectorAll(".mega-nav [data-mega-trigger]")];
}

export function closeMegaMenus() {
	hideMenus();
}

function hideMenus() {
	openId = "";
	for (const trigger of triggers()) trigger.setAttribute("aria-expanded", "false");
	for (const panelEl of document.querySelectorAll(".mega-panel")) {
		panelEl.classList.remove("is-open");
		panelEl.setAttribute("aria-hidden", "true");
		panelEl.inert = true;
	}
}

function showMenu(id) {
	window.clearTimeout(closeTimer);
	window.clearTimeout(openTimer);
	for (const button of document.querySelectorAll("[data-dropdown][aria-expanded='true']")) {
		button.setAttribute("aria-expanded", "false");
	}
	openId = id;
	for (const trigger of triggers()) {
		const on = trigger.getAttribute("aria-controls") === id;
		trigger.setAttribute("aria-expanded", String(on));
	}
	for (const panelEl of document.querySelectorAll(".mega-panel")) {
		const on = panelEl.id === id;
		panelEl.classList.toggle("is-open", on);
		panelEl.setAttribute("aria-hidden", String(!on));
		panelEl.inert = !on;
	}
}

function scheduleOpen(id) {
	window.clearTimeout(closeTimer);
	window.clearTimeout(openTimer);
	if (openId === id) return;
	openTimer = window.setTimeout(() => showMenu(id), OPEN_DELAY);
}

function scheduleClose() {
	window.clearTimeout(openTimer);
	window.clearTimeout(closeTimer);
	closeTimer = window.setTimeout(hideMenus, CLOSE_DELAY);
}

function focusableIn(panelEl) {
	return panelEl?.querySelector("a[href]");
}

function measureGlyphs(base) {
	const wordmark = base.querySelector(".va-logo__text") || base;
	const root = base.getBoundingClientRect();
	const glyphs = [];
	const pushRange = (node, start, end, role) => {
		const range = document.createRange();
		range.setStart(node, start);
		range.setEnd(node, end);
		const box = range.getBoundingClientRect();
		if (box.width <= 0) return;
		glyphs.push({ role, box });
	};
	for (const node of wordmark.childNodes) {
		if (node.nodeType === Node.TEXT_NODE) {
			const word = node.textContent || "";
			const role = node.previousSibling ? "tail" : "head";
			for (let i = 0; i < word.length; i++) pushRange(node, i, i + 1, role);
		} else if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains("va-logo__lambda")) {
			const box = node.getBoundingClientRect();
			const mid = box.left + box.width / 2;
			glyphs.push({ role: "slash", box: new DOMRect(box.left, box.top, box.width / 2, box.height) });
			glyphs.push({ role: "drift", box: new DOMRect(mid, box.top, box.width / 2, box.height) });
		}
	}
	/* "Human" is one text node: H stays, uman fades right to left. "uthn" drifts with the right lambda stroke. */
	const head = glyphs.filter((glyph) => glyph.role === "head");
	if (head.length >= 5) {
		head[0].role = "keep";
		head[1].role = "uman";
		head[1].d = 3;
		head[2].role = "uman";
		head[2].d = 2;
		head[3].role = "uman";
		head[3].d = 1;
		head[4].role = "uman";
		head[4].d = 0;
	}
	for (const glyph of glyphs) {
		if (glyph.role === "tail") glyph.role = "drift";
	}
	return { root, glyphs };
}

function enhanceLogo(logo) {
	if (logo.dataset.enhanced === "true" || logo.classList.contains("is-still")) return;
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reduced) {
		logo.classList.add("is-still");
		return;
	}
	const base = document.createElement("span");
	base.className = "va-logo__base";
	base.innerHTML = logo.innerHTML;
	logo.replaceChildren(base);
	const { root, glyphs } = measureGlyphs(base);
	const keep = glyphs.find((glyph) => glyph.role === "keep");
	const slash = glyphs.find((glyph) => glyph.role === "slash");
	if (!keep || !slash || glyphs.length < 8) return;
	/* Travel is the real gap from H to the lambda, so "/" lands against H. */
	const uman = slash.box.left - keep.box.right;
	const mark = keep.box.right - root.left + slash.box.width;
	logo.style.setProperty("--full-w", `${root.width}px`);
	logo.style.setProperty("--mark-w", `${mark}px`);
	logo.style.setProperty("--uman-w", `${uman}px`);
	const anim = document.createElement("span");
	anim.className = "va-logo__anim";
	anim.setAttribute("aria-hidden", "true");
	const html = base.innerHTML;
	const overlap = 0.75;
	glyphs.forEach((glyph, index) => {
		const slice = document.createElement("span");
		slice.className = `va-logo__slice va-logo__slice--${glyph.role}`;
		if (glyph.d != null) slice.style.setProperty("--d", String(glyph.d));
		slice.innerHTML = html;
		const prev = glyphs[index - 1];
		const next = glyphs[index + 1];
		const left = glyph.box.left - root.left - (prev ? overlap : 0);
		const right = root.right - glyph.box.right - (next ? overlap : 0);
		const top = glyph.box.top - root.top - 2;
		const bottom = root.bottom - glyph.box.bottom - 2;
		slice.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px)`;
		anim.appendChild(slice);
	});
	logo.appendChild(anim);
	logo.dataset.enhanced = "true";
	logo.classList.add("is-ready");
}

export function bindLogoCollapse() {
	const run = () => document.querySelectorAll(".va-logo--play").forEach(enhanceLogo);
	if (document.fonts?.ready) document.fonts.ready.then(run);
	else run();
}

export function bindMegaMenu() {
	if (bound || typeof document === "undefined") return;
	bound = true;
	bindLogoCollapse();

	document.addEventListener("mouseover", (event) => {
		const trigger = event.target.closest?.(".mega-nav [data-mega-trigger]");
		if (trigger) {
			scheduleOpen(trigger.getAttribute("aria-controls"));
			return;
		}
		const panelEl = event.target.closest?.(".mega-panel");
		if (panelEl?.classList.contains("is-open")) {
			window.clearTimeout(closeTimer);
			window.clearTimeout(openTimer);
		}
	});

	document.addEventListener("mouseout", (event) => {
		const from = event.target.closest?.(".mega-nav [data-mega-trigger], .mega-panel");
		if (!from) return;
		const next = event.relatedTarget;
		if (next?.closest?.(".mega-nav [data-mega-trigger], .mega-panel.is-open")) return;
		scheduleClose();
	});

	document.addEventListener("click", (event) => {
		const acc = event.target.closest?.("[data-mega-acc]");
		if (acc) {
			const panelEl = document.getElementById(acc.getAttribute("aria-controls"));
			const willOpen = acc.getAttribute("aria-expanded") !== "true";
			for (const other of acc.closest("[data-mobile-menu]")?.querySelectorAll("[data-mega-acc]") || []) {
				if (other === acc) continue;
				other.setAttribute("aria-expanded", "false");
				const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
				if (otherPanel) otherPanel.hidden = true;
			}
			acc.setAttribute("aria-expanded", String(willOpen));
			if (panelEl) panelEl.hidden = !willOpen;
			return;
		}

		const trigger = event.target.closest?.(".mega-nav [data-mega-trigger]");
		if (trigger) {
			const id = trigger.getAttribute("aria-controls");
			window.clearTimeout(openTimer);
			window.clearTimeout(closeTimer);
			if (openId === id) hideMenus();
			else showMenu(id);
			return;
		}

		if (event.target.closest?.(".mega-panel")) return;
		if (openId) hideMenus();
	});

	document.addEventListener("keydown", (event) => {
		const trigger = event.target.closest?.(".mega-nav [data-mega-trigger]");
		if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && trigger) {
			event.preventDefault();
			const list = triggers();
			const index = list.indexOf(trigger);
			const next = list[(index + (event.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
			next.focus();
			showMenu(next.getAttribute("aria-controls"));
			return;
		}
		if (event.key === "ArrowDown" && trigger && openId) {
			const link = focusableIn(document.getElementById(openId));
			if (link) {
				event.preventDefault();
				link.focus();
			}
			return;
		}
		if (event.key === "Escape" && openId) {
			const current = document.getElementById(`mega-trigger-${openId.replace("mega-panel-", "")}`);
			hideMenus();
			current?.focus();
		}
	});

	document.addEventListener("focusin", (event) => {
		const nextTrigger = event.target.closest?.(".mega-nav [data-mega-trigger]");
		if (nextTrigger) {
			showMenu(nextTrigger.getAttribute("aria-controls"));
			return;
		}
		if (!openId) return;
		const panelEl = document.getElementById(openId);
		if (panelEl?.contains(event.target)) return;
		hideMenus();
	});
}
