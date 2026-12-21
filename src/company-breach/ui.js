import "../styles.css";
import "../a.css";
import "./company-breach.css";
import { bindLangHover } from "../langMenu.js";
import { bindLogoCollapse } from "../megaMenu.js";

bindLogoCollapse();
bindLangHover();

const bar = document.querySelector(".cb-bar");
const topBand = document.querySelector(".cb-top");
const tabsRoot = document.querySelector("[data-tabs]");
const tabList = document.querySelector(".cb-tabs__list");
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

const headerHeight = () => bar?.offsetHeight || 72;

const syncBand = () => {
	if (topBand) document.documentElement.style.setProperty("--cb-top-h", `${topBand.offsetHeight}px`);
	document.documentElement.style.setProperty("--cb-header-h", `${headerHeight()}px`);
};

const markBar = () => {
	syncBand();
	bar?.classList.toggle("is-stuck", window.scrollY > 8);
	if (!tabsRoot) return;
	const pinned = tabsRoot.getBoundingClientRect().top <= headerHeight() + 1;
	tabsRoot.classList.toggle("is-stuck", pinned);
};

const scrollTabIntoView = (tab) => {
	if (!tabList || !tab) return;
	const left = tab.offsetLeft - 16;
	const right = tab.offsetLeft + tab.offsetWidth + 16;
	if (left < tabList.scrollLeft) tabList.scrollTo({ left, behavior: "smooth" });
	else if (right > tabList.scrollLeft + tabList.clientWidth) {
		tabList.scrollTo({ left: right - tabList.clientWidth, behavior: "smooth" });
	}
};

const stickyOffset = () => headerHeight() + (tabsRoot?.offsetHeight || 0);

const scrollToTabBar = (panelId) => {
	if (!tabsRoot) return;
	const panel = panelId ? document.getElementById(panelId) : null;
	if (!panel) return;
	const pinned = tabsRoot.getBoundingClientRect().top <= headerHeight() + 2;
	const headingTop = panel.getBoundingClientRect().top;
	if (!pinned && headingTop >= stickyOffset()) return;
	const menu = document.querySelector(".cb-menu");
	const top = (menu || tabsRoot).getBoundingClientRect().top + window.scrollY - headerHeight();
	window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
};

const activateTab = (next, { focus = false, scroll = true } = {}) => {
	if (!next) return;
	for (const tab of tabs) {
		const selected = tab === next;
		tab.classList.toggle("is-active", selected);
		tab.setAttribute("aria-selected", String(selected));
		tab.tabIndex = selected ? 0 : -1;
	}
	const panelId = next.getAttribute("aria-controls");
	for (const panel of panels) {
		panel.hidden = panel.id !== panelId;
	}
	scrollTabIntoView(next);
	if (focus) next.focus();
	if (scroll) scrollToTabBar(panelId);
};

for (const panel of panels) {
	panel.id = panel.id || panel.dataset.panel;
}

document.body.classList.add("cb-tabs-ready");
markBar();
window.addEventListener("scroll", markBar, { passive: true });
window.addEventListener("resize", () => {
	syncBand();
	markBar();
});

tabList?.addEventListener("click", (event) => {
	const tab = event.target.closest('[role="tab"]');
	if (!tab) return;
	activateTab(tab);
});

tabList?.addEventListener("keydown", (event) => {
	const current = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
	if (current < 0) return;
	let next = current;
	if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
	else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
	else if (event.key === "Home") next = 0;
	else if (event.key === "End") next = tabs.length - 1;
	else return;
	event.preventDefault();
	activateTab(tabs[next], { focus: true });
});

document.addEventListener("click", (event) => {
	const choice = event.target.closest("[data-lang][data-href]");
	if (!choice) return;
	const href = choice.dataset.href;
	if (href && href !== window.location.pathname) window.location.assign(href);
});
