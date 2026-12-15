import { closeMegaMenus } from "./megaMenu.js";

/** Same hover timing as the product mega menu. */
const OPEN_DELAY = 90;
const CLOSE_DELAY = 220;

let openTimer = 0;
let closeTimer = 0;
let bound = false;
let fromPointer = false;

function canHover() {
	return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function buttonFor(node) {
	const root = node?.closest?.(".va-lang");
	return root?.querySelector("[data-dropdown]") || null;
}

function showLang(button) {
	if (!button) return;
	window.clearTimeout(closeTimer);
	window.clearTimeout(openTimer);
	closeMegaMenus();
	document.querySelectorAll(".va-lang [data-dropdown]").forEach((other) => {
		if (other !== button) other.setAttribute("aria-expanded", "false");
	});
	button.setAttribute("aria-expanded", "true");
}

function hideLang(button) {
	window.clearTimeout(openTimer);
	window.clearTimeout(closeTimer);
	if (button) button.setAttribute("aria-expanded", "false");
}

function scheduleOpen(button) {
	window.clearTimeout(closeTimer);
	window.clearTimeout(openTimer);
	if (button.getAttribute("aria-expanded") === "true") return;
	openTimer = window.setTimeout(() => showLang(button), OPEN_DELAY);
}

function scheduleClose(button) {
	window.clearTimeout(openTimer);
	window.clearTimeout(closeTimer);
	closeTimer = window.setTimeout(() => hideLang(button), CLOSE_DELAY);
}

/** Opens the globe menu on hover, and keeps click, tap, and keyboard working. */
export function bindLangHover() {
	if (bound) return;
	bound = true;

	document.addEventListener("mouseover", (event) => {
		if (!canHover()) return;
		const button = buttonFor(event.target);
		if (button) scheduleOpen(button);
	});

	document.addEventListener("mouseout", (event) => {
		if (!canHover()) return;
		const root = event.target.closest?.(".va-lang");
		if (!root) return;
		const next = event.relatedTarget;
		if (next?.closest?.(".va-lang") === root) return;
		const button = root.querySelector("[data-dropdown]");
		if (button) scheduleClose(button);
	});

	document.addEventListener("pointerdown", () => {
		fromPointer = true;
	});

	document.addEventListener("keydown", () => {
		fromPointer = false;
	});

	document.addEventListener("focusin", (event) => {
		if (fromPointer) return;
		const button = buttonFor(event.target);
		if (button) showLang(button);
	});

	document.addEventListener("focusout", (event) => {
		const root = event.target.closest?.(".va-lang");
		if (!root) return;
		const next = event.relatedTarget;
		if (next && root.contains(next)) return;
		const button = root.querySelector("[data-dropdown]");
		if (button) scheduleClose(button);
	});

	document.addEventListener("keydown", (event) => {
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		const button = event.target.closest?.(".va-lang [data-dropdown]");
		if (!button) return;
		const options = [...button.parentElement.querySelectorAll(".va-nav__menu button")];
		if (!options.length) return;
		event.preventDefault();
		showLang(button);
		const target = event.key === "ArrowUp" ? options[options.length - 1] : options[0];
		target.focus();
	});
}
