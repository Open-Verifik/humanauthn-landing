import "./styles.css";
import "./mega-menu.css";
import { bindLangHover } from "./langMenu.js";
import { bindLogoCollapse, bindMegaMenu } from "./megaMenu.js";
import { COPY, LINKS, META, VIDEOS } from "./i18n.js";
import { ICONS } from "./icons.js";
import { esc, renderA } from "./pageA.js";
import { buildBrief, renderB } from "./pageB.js";
import "./a.css";
import "./b.css";
import "./whyChoose.css";

const VARIANT_COOKIE = "ha_variant";
const LANG_KEY = "ha_lang";
const VARIANTS = ["a", "b"];

/* ---------- storage helpers (never let storage errors break the page) ---------- */

function readCookie(name) {
	try {
		const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
		return match ? decodeURIComponent(match[1]) : null;
	} catch {
		return null;
	}
}

function writeCookie(name, value, days) {
	try {
		const expires = new Date(Date.now() + days * 864e5).toUTCString();
		document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
	} catch {
		/* ignore */
	}
}

function readStorage(key) {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function writeStorage(key, value) {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		/* ignore */
	}
}

/* ---------- A/B variant ---------- */

/**
 * URL structure for the experiment (Johan, #1157):
 *   A: https://humanauthn.com/            (primary canonical URL)
 *   B: https://humanauthn.com/?variant=b  (canonical points to /)
 *
 * Visitors to / get a sticky 50/50 split (ha_variant cookie, 90 days); returning visitors keep their variant.
 * ?variant=a|b (and old links ?v=a|b, /a, /b) force a variant without saving it, so QA links don't skew the split.
 * The address bar is then rewritten to the structure above.
 *
 * /en and /es (optional trailing slash) are outside that split: always variant A, in that language.
 * They never read or write ha_variant. ?variant=, ?v= and ?lang= on those paths are removed.
 */
function localeHomeLang(pathname = window.location.pathname) {
	const path = pathname.replace(/\/+$/, "") || "/";
	if (path === "/en" || path === "/es") return path.slice(1);
	return null;
}

function resolveVariant() {
	if (localeHomeLang()) {
		const url = new URL(window.location.href);
		let changed = false;
		for (const key of ["variant", "v", "lang", "hero", "texture"]) {
			if (url.searchParams.has(key)) {
				url.searchParams.delete(key);
				changed = true;
			}
		}
		if (changed) window.history.replaceState(null, "", url);
		return { variant: "a", forced: true };
	}

	const url = new URL(window.location.href);
	const fromQuery = (url.searchParams.get("variant") || url.searchParams.get("v") || "").toLowerCase();
	const fromPath = url.pathname.replace(/\/+$/, "").split("/").pop()?.toLowerCase();

	let variant;
	let forced = true;
	if (VARIANTS.includes(fromQuery)) variant = fromQuery;
	else if (VARIANTS.includes(fromPath)) variant = fromPath;
	else {
		forced = false;
		variant = readCookie(VARIANT_COOKIE);
		if (!VARIANTS.includes(variant)) {
			variant = Math.random() < 0.5 ? "a" : "b";
			writeCookie(VARIANT_COOKIE, variant, 90);
		}
	}

	url.searchParams.delete("v");
	url.searchParams.delete("variant");
	url.searchParams.delete("hero");
	url.searchParams.delete("texture");
	if (VARIANTS.includes(fromPath)) url.pathname = url.pathname.replace(/\/(a|b)\/*$/i, "/");
	if (variant === "b") url.searchParams.set("variant", "b");
	if (url.href !== window.location.href) window.history.replaceState(null, "", url);

	// A returning visitor reloading their own variant's URL (e.g. B on /?variant=b) is not a forced view.
	if (forced && readCookie(VARIANT_COOKIE) === variant) forced = false;

	return { variant, forced };
}

/* ---------- language ---------- */

function resolveLang() {
	const locale = localeHomeLang();
	if (locale) return locale;

	const params = new URLSearchParams(window.location.search);
	const fromQuery = (params.get("lang") || "").toLowerCase();
	if (fromQuery === "es" || fromQuery === "en") return fromQuery;

	const firstSegment = window.location.pathname.split("/").filter(Boolean)[0];
	if (firstSegment === "es" || firstSegment === "en") return firstSegment;

	const stored = readStorage(LANG_KEY);
	if (stored === "es" || stored === "en") return stored;

	const browser = (navigator.languages?.[0] || navigator.language || "en").toLowerCase();
	return browser.startsWith("es") ? "es" : "en";
}

/* ---------- analytics hook (GTM / GA4 if present) ---------- */

function track(event, data = {}) {
	const payload = { event, ...data, ha_variant: state.variant, ha_lang: state.lang };
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push(payload);
	if (typeof window.gtag === "function") window.gtag("event", event, payload);
}

/* ---------- rendering ---------- */

let state;

function modal(t) {
	return `
	<div class="modal" data-modal hidden role="dialog" aria-modal="true" aria-label="${esc(t.how.videoTitle)}">
		<span class="modal__sentinel" tabindex="0" data-focus-sentinel="start" aria-hidden="true"></span>
		<div class="modal__backdrop" data-close-video></div>
		<div class="modal__body">
			<button type="button" class="modal__close" data-close-video aria-label="${esc(t.modal.close)}">${ICONS.close}</button>
			<div class="modal__frame" data-frame></div>
		</div>
		<span class="modal__sentinel" tabindex="0" data-focus-sentinel="end" aria-hidden="true"></span>
	</div>`;
}

function videoId() {
	return VIDEOS[state.lang] || VIDEOS.es;
}

function render() {
	const t = COPY[state.lang];
	const links = LINKS[state.lang];
	const meta = META[state.lang];

	document.documentElement.lang = state.lang;
	document.documentElement.dataset.variant = state.variant;
	document.title = meta.title;
	document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
	document.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title);
	document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description);
	syncLandingSeo();

	// Both variants follow the Figma file: A = "humanauthn.com V1.0 (A)", B = "humanauthn.com V1.0 (B)".
	document.body.classList.add("va");
	const page = state.variant === "a" ? renderA(state.lang, links).html : renderB(state.lang, links);
	document.getElementById("app").innerHTML = page + modal(t);
	if (state.variant === "a" || state.variant === "b") {
		document.querySelector(".va-nav .mega-nav")?.classList.add("mega-nav--light");
	}
	bindFaq();
	bindFaceScan();
	bindLogoCollapse();
	bindStickyNav();
}

let navScrollBound = false;

function bindStickyNav() {
	const mark = () => {
		const nav = document.querySelector(".va-nav");
		if (!nav || document.body.classList.contains("page-product")) return;
		// The bar is clear only at the top of the hero. Any scroll puts content under it,
		// including the proof card, so the frost starts immediately rather than after the hero.
		nav.classList.toggle("is-stuck", window.scrollY > 8);
	};
	mark();
	if (navScrollBound) return;
	navScrollBound = true;
	window.addEventListener("scroll", mark, { passive: true });
	window.addEventListener("resize", mark);
}

let faceScanTimer = 0;

/** One hero portrait scans at a time, 2.5s each, then the next. */
function bindFaceScan() {
	window.clearInterval(faceScanTimer);
	faceScanTimer = 0;
	const faces = [...document.querySelectorAll(".vb-scan:not(.vb-scan--loop)")];
	if (!faces.length) return;
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	faces.forEach((face) => face.classList.remove("is-scanning"));
	if (reduced) return;
	let index = 0;
	const show = () => {
		faces.forEach((face, i) => face.classList.toggle("is-scanning", i === index));
		index = (index + 1) % faces.length;
	};
	show();
	faceScanTimer = window.setInterval(show, 2500);
}

function bindFaq(root = document) {
	root.querySelectorAll(".va-faq__item").forEach((item) => {
		const summary = item.querySelector("summary");
		if (!summary) return;
		const write = () => summary.setAttribute("aria-expanded", String(item.open));
		write();
		// `open` flips with the click's default action. The toggle event is dispatched
		// later, so correct the attribute on the next frame — before paint — as well.
		item.addEventListener("toggle", write);
		summary.addEventListener("click", () => requestAnimationFrame(write));
	});
}

/* ---------- interactions ---------- */

let videoOpener = null;
let videoOpenedWithPointer = false;
let focusReclaim = 0;

function youtubeEmbedId(value) {
	const id = String(value || "").trim();
	return /^[A-Za-z0-9_-]{6,}$/.test(id) ? id : "";
}

function setPageInert(inert) {
	const modalEl = document.querySelector("[data-modal]");
	if (!modalEl?.parentElement) return;
	for (const child of modalEl.parentElement.children) {
		if (child !== modalEl) child.inert = inert;
	}
}

function openVideo(opener, viaPointer = false) {
	const modalEl = document.querySelector("[data-modal]");
	if (!modalEl) return;
	const frame = modalEl.querySelector("[data-frame]");
	const requested = youtubeEmbedId(opener?.getAttribute?.("data-video-id"));
	const id = requested || videoId();
	const title = opener?.getAttribute?.("data-video-title") || COPY[state.lang].how.videoTitle;
	const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1&hl=${encodeURIComponent(state.lang)}`;
	frame.replaceChildren();
	const iframe = document.createElement("iframe");
	iframe.src = src;
	iframe.title = title;
	iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
	iframe.allowFullscreen = true;
	// Trio-card films stay out of the tab order. A focused cross-origin player swallows Escape,
	// so those dialogs keep focus on the close button and pull it back if the player takes it.
	// Other buttons may set data-video-id without that treatment.
	const cardFilm = Boolean(opener?.classList?.contains("vb-trio__trigger"));
	iframe.tabIndex = cardFilm ? -1 : 0;
	frame.appendChild(iframe);
	modalEl.setAttribute("aria-label", title);
	videoOpener = opener && typeof opener.focus === "function" ? opener : null;
	videoOpenedWithPointer = Boolean(viaPointer);
	modalEl.hidden = false;
	setPageInert(true);
	document.body.classList.add("no-scroll");
	modalEl.querySelector(".modal__close").focus();
	window.clearInterval(focusReclaim);
	focusReclaim = 0;
	if (cardFilm) {
		focusReclaim = window.setInterval(() => {
			if (modalEl.hidden) return;
			if (document.activeElement?.tagName === "IFRAME") modalEl.querySelector(".modal__close")?.focus();
		}, 200);
	}
}

function closeVideo() {
	const modalEl = document.querySelector("[data-modal]");
	if (!modalEl || modalEl.hidden) return;
	window.clearInterval(focusReclaim);
	focusReclaim = 0;
	modalEl.querySelector("[data-frame]").replaceChildren();
	modalEl.hidden = true;
	setPageInert(false);
	document.body.classList.remove("no-scroll");
	const opener = videoOpener;
	const viaPointer = videoOpenedWithPointer;
	videoOpener = null;
	videoOpenedWithPointer = false;
	if (!opener || !document.contains(opener)) return;
	// A pointer open must not leave the card in its lifted state. Keyboard opens return
	// focus with a visible ring (:focus-visible), including after Escape.
	if (viaPointer) opener.blur();
	else opener.focus({ focusVisible: true });
}

function trapModalFocus(event) {
	if (event.key !== "Tab") return;
	const modalEl = document.querySelector("[data-modal]");
	if (!modalEl || modalEl.hidden) return;
	const close = modalEl.querySelector(".modal__close");
	const iframe = modalEl.querySelector("iframe");
	const active = document.activeElement;
	if (!close) return;
	if (!iframe || iframe.tabIndex < 0) {
		if (active === close) event.preventDefault();
		return;
	}
	if (event.shiftKey && active === close) {
		event.preventDefault();
		iframe.focus();
	} else if (!event.shiftKey && active === iframe) {
		event.preventDefault();
		close.focus();
	}
}

function setLang(lang) {
	if (lang === state.lang) return;
	state.lang = lang;
	writeStorage(LANG_KEY, lang);
	if (localeHomeLang()) {
		track("ha_language_change");
		const url = new URL(window.location.href);
		url.pathname = `/${lang}`;
		url.searchParams.delete("lang");
		url.searchParams.delete("variant");
		url.searchParams.delete("v");
		window.location.assign(`${url.pathname}${url.search}${url.hash}`);
		return;
	}
	const url = new URL(window.location.href);
	url.searchParams.set("lang", lang);
	window.history.replaceState(null, "", url);
	track("ha_language_change");
	render();
}

function closeDropdowns(except) {
	document.querySelectorAll("[data-dropdown][aria-expanded='true']").forEach((btn) => {
		if (btn !== except) btn.setAttribute("aria-expanded", "false");
	});
}

function selectBilling(button) {
	const section = button.closest(".ha-price");
	const group = button.closest("[data-billing-toggle]");
	if (!section || !group) return;
	section.dataset.billing = button.dataset.bill;
	group.querySelectorAll("[data-bill]").forEach((item) => {
		const on = item === button;
		item.classList.toggle("is-active", on);
		item.setAttribute("aria-pressed", String(on));
	});
}

function selectPriceTab(tab) {
	const list = tab.closest("[data-price-tabs]");
	const card = list?.closest(".ha-price__tier");
	if (!list || !card) return;
	const tabs = [...list.querySelectorAll("[role='tab']")];
	tabs.forEach((item) => {
		const on = item === tab;
		item.classList.toggle("is-active", on);
		item.setAttribute("aria-selected", String(on));
		item.tabIndex = on ? 0 : -1;
	});
	const panelId = tab.getAttribute("aria-controls");
	card.querySelectorAll("[role='tabpanel']").forEach((panel) => {
		const on = panel.id === panelId;
		panel.classList.toggle("is-active", on);
		panel.setAttribute("aria-hidden", String(!on));
		if (on) panel.removeAttribute("inert");
		else panel.setAttribute("inert", "");
	});
	const cta = card.querySelector(".ha-price__cta");
	if (cta && tab.dataset.cta) {
		cta.textContent = tab.dataset.cta;
		if (tab.dataset.trackCta) cta.dataset.track = tab.dataset.trackCta;
	}
}

function applyFilter(button) {
	const filter = button.dataset.filter;
	document.querySelectorAll("[data-filter]").forEach((b) => {
		b.classList.toggle("is-active", b === button);
		b.setAttribute("aria-pressed", String(b === button));
	});
	document.querySelectorAll(".va-post").forEach((post) => {
		post.hidden = filter !== "all" && post.dataset.cat !== filter;
	});
}

function downloadBrief(form) {
	const { file, text } = buildBrief(state.lang, form.focus.value, form.challenge.value, LINKS[state.lang].demo);
	const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
	const a = document.createElement("a");
	a.href = url;
	a.download = file;
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
	track("ha_demo_brief", { focus: form.focus.value });
}

function moveCarousel(direction) {
	const track_ = document.querySelector("[data-carousel-track]");
	const card = track_?.querySelector(".vb-sec__card");
	if (!card) return;
	track_.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
}

document.addEventListener("submit", (event) => {
	const brief = event.target.closest("[data-brief-form]");
	if (brief) {
		event.preventDefault();
		downloadBrief(brief);
		return;
	}
	const form = event.target.closest("[data-demo-form]");
	if (!form) return;
	event.preventDefault();
	if (!form.reportValidity()) return;
	// No backend yet: record the intent (no personal data) and send people to the booking calendar.
	track("ha_demo_request", { interest: form.interest.value });
	form.querySelector("[data-form-sent]").hidden = false;
	window.setTimeout(() => window.open(LINKS[state.lang].demo, "_blank", "noopener"), 600);
});

document.addEventListener("click", (event) => {
	const bill = event.target.closest("[data-bill]");
	if (bill) selectBilling(bill);
	const priceTab = event.target.closest("[data-price-tab]");
	if (priceTab) selectPriceTab(priceTab);

	const dropdown = event.target.closest("[data-dropdown]");
	closeDropdowns(dropdown);
	if (dropdown) {
		dropdown.setAttribute("aria-expanded", String(dropdown.getAttribute("aria-expanded") !== "true"));
		return;
	}
	const filterBtn = event.target.closest("[data-filter]");
	if (filterBtn) applyFilter(filterBtn);
	const arrow = event.target.closest("[data-carousel]");
	if (arrow) moveCarousel(Number(arrow.dataset.carousel));

	const target = event.target.closest("[data-lang],[data-open-video],[data-close-video],[data-menu],[data-track],.nav__mobile a,.va-nav__mobile a");
	if (!target) return;

	if (target.dataset.track) track("ha_cta_click", { cta: target.dataset.track });
	if (target.dataset.lang) setLang(target.dataset.lang);
	if (target.hasAttribute("data-open-video")) openVideo(target, event.detail > 0);
	if (target.hasAttribute("data-close-video")) closeVideo();

	const menu = document.querySelector("[data-mobile-menu]");
	if (target.hasAttribute("data-menu")) {
		menu.hidden = !menu.hidden;
		target.setAttribute("aria-expanded", String(!menu.hidden));
	} else if (target.closest(".nav__mobile, .va-nav__mobile")) {
		menu.hidden = true;
	}
});

document.addEventListener("keydown", (event) => {
	const bill = event.target.closest?.("[data-bill]");
	if (bill) {
		const group = bill.closest("[data-billing-toggle]");
		if (!group) return;
		const buttons = [...group.querySelectorAll("[data-bill]")];
		const index = buttons.indexOf(bill);
		let next = null;
		if (event.key === "ArrowRight" || event.key === "ArrowDown") next = buttons[(index + 1) % buttons.length];
		else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = buttons[(index - 1 + buttons.length) % buttons.length];
		else if (event.key === "Home") next = buttons[0];
		else if (event.key === "End") next = buttons[buttons.length - 1];
		if (next && next !== bill) {
			event.preventDefault();
			selectBilling(next);
			next.focus();
		}
	}
	const priceTab = event.target.closest?.("[data-price-tab]");
	if (priceTab) {
		const list = priceTab.closest("[data-price-tabs]");
		if (!list) return;
		const tabs = [...list.querySelectorAll("[role='tab']")];
		const index = tabs.indexOf(priceTab);
		let next = null;
		if (event.key === "ArrowRight" || event.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
		else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
		else if (event.key === "Home") next = tabs[0];
		else if (event.key === "End") next = tabs[tabs.length - 1];
		if (next && next !== priceTab) {
			event.preventDefault();
			selectPriceTab(next);
			next.focus();
		}
	}
	if (event.key === "Tab") trapModalFocus(event);
	if (event.key === "Escape") {
		closeVideo();
		closeDropdowns();
	}
});

document.addEventListener("focusin", (event) => {
	const modalEl = document.querySelector("[data-modal]");
	if (!modalEl || modalEl.hidden) return;
	const which = event.target?.getAttribute?.("data-focus-sentinel");
	if (which === "end" || which === "start") {
		const iframe = modalEl.querySelector("iframe");
		const close = modalEl.querySelector(".modal__close");
		if (which === "start" && iframe && iframe.tabIndex >= 0) iframe.focus();
		else close?.focus();
		return;
	}
	if (!modalEl.contains(event.target)) modalEl.querySelector(".modal__close")?.focus();
});

function bootLanding() {
	state = { ...resolveVariant(), lang: resolveLang() };
	render();
	track("ha_variant_view", { forced: state.forced });
}

function routePath() {
	return window.location.pathname.replace(/\/+$/, "") || "/";
}

/** Path language wins over ?lang=, saved choice, and the browser language. */
function bookMeetingLang(pathname = routePath()) {
	if (pathname === "/en/book-meeting") return "en";
	if (pathname === "/es/book-meeting") return "es";
	return null;
}

function meetingConfirmedLang(pathname = routePath()) {
	if (pathname === "/en/meeting-confirmed") return "en";
	if (pathname === "/es/meeting-confirmed") return "es";
	return null;
}

let landingBooted = false;

const SITE = "https://humanauthn.com";

function upsertHeadLink(rel, href, hreflang) {
	const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
	let link = document.head.querySelector(selector);
	if (!link) {
		link = document.createElement("link");
		link.rel = rel;
		if (hreflang) link.hreflang = hreflang;
		document.head.appendChild(link);
	}
	link.href = href;
}

/** Locale homepages use their own canonical URL. / stays the primary canonical and the x-default. */
function syncLandingSeo() {
	const locale = localeHomeLang();
	document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
	const canonicalHref = locale ? `${SITE}/${locale}/` : `${SITE}/`;
	upsertHeadLink("canonical", canonicalHref);
	let ogUrl = document.querySelector('meta[property="og:url"]');
	if (!ogUrl) {
		ogUrl = document.createElement("meta");
		ogUrl.setAttribute("property", "og:url");
		document.head.appendChild(ogUrl);
	}
	ogUrl.setAttribute("content", canonicalHref);
	upsertHeadLink("alternate", `${SITE}/en/`, "en");
	upsertHeadLink("alternate", `${SITE}/es/`, "es");
	upsertHeadLink("alternate", `${SITE}/`, "x-default");
}

function restoreLandingHead() {
	document.body.classList.remove("page-book", "page-confirm");
	document.documentElement.lang = state?.lang || "en";
	const robots = document.querySelector('meta[name="robots"]');
	if (robots && /noindex/i.test(robots.getAttribute("content") || "")) robots.remove();
	syncLandingSeo();
}

function showLanding() {
	document.body.classList.remove("page-book", "page-confirm");
	if (!landingBooted) {
		landingBooted = true;
		bootLanding();
		return;
	}
	const locale = localeHomeLang();
	if (locale) state = { ...state, variant: "a", forced: true, lang: locale };
	restoreLandingHead();
	render();
}

function showRoute() {
	const path = routePath();
	const confirmedLang = meetingConfirmedLang(path);
	const bookLang = bookMeetingLang(path);
	const app = document.getElementById("app");
	if (confirmedLang) {
		if (app) app.innerHTML = "";
		return import("./meeting-confirmed.js").then(({ mountMeetingConfirmed }) => mountMeetingConfirmed(confirmedLang));
	}
	if (bookLang) {
		if (app) app.innerHTML = "";
		return import("./book-meeting.js").then(({ mountBookMeeting }) => mountBookMeeting(bookLang));
	}
	return showLanding();
}

document.addEventListener("click", (event) => {
	if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const link = event.target.closest("a[href]");
	if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
	const url = new URL(link.href, window.location.href);
	if (url.origin !== window.location.origin) return;
	const path = url.pathname.replace(/\/+$/, "") || "/";
	if (!meetingConfirmedLang(path) && !bookMeetingLang(path)) return;
	event.preventDefault();
	if (path === routePath()) return;
	history.pushState(null, "", url.pathname + url.search + url.hash);
	showRoute();
});

window.addEventListener("popstate", () => showRoute());

// These routes skip the A/B rewrite and the saved/browser language so /en/ and /es/ stay as written.
bindMegaMenu();
bindLangHover();
showRoute();
