import "../styles.css";
import "../a.css";
import "./breaches.css";
import { bindLangHover } from "../langMenu.js";
import { bindLogoCollapse } from "../megaMenu.js";

bindLogoCollapse();
bindLangHover();

const bar = document.querySelector(".db-bar");
const topBand = document.querySelector(".db-top");
const syncBand = () => {
	if (!topBand) return;
	document.documentElement.style.setProperty("--db-top-h", `${topBand.offsetHeight}px`);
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

const rows = [...document.querySelectorAll(".db-row")];
const search = document.querySelector("#db-search");
const risk = document.querySelector("#db-risk");
const status = document.querySelector("#db-status");
const count = document.querySelector("#db-count");
const empty = document.querySelector("#db-empty");
const chips = [...document.querySelectorAll("[data-country-chip]")];
const panels = [...document.querySelectorAll(".db-context")];
let country = "ALL";

function labelCount(n) {
	const sample = count?.textContent || "";
	if (sample.includes("incident")) return n === 1 ? "1 incident" : `${n} incidents`;
	return n === 1 ? "1 incidente" : `${n} incidentes`;
}

function applyFilters() {
	const query = (search?.value || "").trim().toLowerCase();
	const riskValue = risk?.value || "all";
	const statusValue = status?.value || "all";
	let shown = 0;
	for (const row of rows) {
		const matches =
			(country === "ALL" || row.dataset.country === country) &&
			(riskValue === "all" || row.dataset.risk === riskValue) &&
			(statusValue === "all" || row.dataset.status === statusValue) &&
			(!query || (row.dataset.search || "").includes(query));
		row.hidden = !matches;
		if (matches) shown += 1;
	}
	if (count) count.textContent = labelCount(shown);
	if (empty) empty.hidden = shown !== 0;
	for (const panel of panels) {
		panel.classList.toggle("is-current", country !== "ALL" && panel.dataset.country === country);
	}
}

for (const chip of chips) {
	chip.addEventListener("click", () => {
		country = chip.dataset.countryChip || "ALL";
		for (const item of chips) {
			const on = item === chip;
			item.classList.toggle("is-active", on);
			item.setAttribute("aria-pressed", on ? "true" : "false");
		}
		applyFilters();
		if (country !== "ALL") document.getElementById(`country-${country}`)?.scrollIntoView({ block: "nearest" });
	});
}

search?.addEventListener("input", applyFilters);
risk?.addEventListener("change", applyFilters);
status?.addEventListener("change", applyFilters);
