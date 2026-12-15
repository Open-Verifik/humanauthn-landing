import { bindLangHover } from "../langMenu.js";
import { bindMegaMenu } from "../megaMenu.js";

bindMegaMenu();
bindLangHover();

function closeDropdowns(except) {
	document.querySelectorAll("[data-dropdown][aria-expanded='true']").forEach((button) => {
		if (button !== except) button.setAttribute("aria-expanded", "false");
	});
}

function setMobile(open) {
	const menu = document.querySelector("[data-mobile-menu]");
	const burger = document.querySelector("[data-menu]");
	if (!menu || !burger) return;
	menu.hidden = !open;
	burger.setAttribute("aria-expanded", String(open));
}

document.addEventListener("click", (event) => {
	if (event.target.closest("[data-mega-trigger], [data-mega-acc], .mega-panel")) return;

	const lang = event.target.closest("[data-lang]");
	if (lang) {
		const path = window.location.pathname.replace(/\/index\.html$/, "");
		const normalized = path.endsWith("/") ? path : `${path}/`;
		const target = lang.dataset.lang === "es" ? "es" : "en";
		if (normalized.startsWith("/products/") || normalized.startsWith("/es/products/")) {
			const slug = normalized.replace(/^\/es/, "");
			window.location.assign(target === "es" ? `/es${slug}` : slug);
			return;
		}
		window.location.assign(target === "es" ? "/es/" : "/en/");
		return;
	}

	const dropdown = event.target.closest("[data-dropdown]");
	if (dropdown) {
		const open = dropdown.getAttribute("aria-expanded") === "true";
		closeDropdowns(dropdown);
		dropdown.setAttribute("aria-expanded", String(!open));
		return;
	}
	if (!event.target.closest(".va-nav__menu")) closeDropdowns();

	const burger = event.target.closest("[data-menu]");
	if (burger) {
		const menu = document.querySelector("[data-mobile-menu]");
		setMobile(Boolean(menu?.hidden));
		return;
	}
	if (event.target.closest("[data-mobile-menu] a")) setMobile(false);
});

document.addEventListener("keydown", (event) => {
	if (event.key !== "Escape") return;
	closeDropdowns();
	setMobile(false);
});

document.querySelectorAll(".va-faq__item").forEach((item) => {
	const summary = item.querySelector("summary");
	if (!summary) return;
	const write = () => summary.setAttribute("aria-expanded", String(item.open));
	item.addEventListener("toggle", write);
});
