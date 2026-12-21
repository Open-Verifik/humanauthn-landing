import "../styles.css";
import "../a.css";
import "./company-breach.css";
import { bindLangHover } from "../langMenu.js";
import { bindLogoCollapse } from "../megaMenu.js";

bindLogoCollapse();
bindLangHover();

const bar = document.querySelector(".cb-bar");
const topBand = document.querySelector(".cb-top");
const syncBand = () => {
	if (!topBand) return;
	document.documentElement.style.setProperty("--cb-top-h", `${topBand.offsetHeight}px`);
};
const markBar = () => {
	syncBand();
	bar?.classList.toggle("is-stuck", window.scrollY > 8);
};
markBar();
window.addEventListener("scroll", markBar, { passive: true });
window.addEventListener("resize", syncBand);

document.addEventListener("click", (event) => {
	const choice = event.target.closest("[data-lang][data-href]");
	if (!choice) return;
	const href = choice.dataset.href;
	if (href && href !== window.location.pathname) window.location.assign(href);
});
