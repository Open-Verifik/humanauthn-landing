import "../styles.css";
import "../a.css";
import "./breaches.css";
import "./globe.css";
import { bindLangHover } from "../langMenu.js";
import { bindLogoCollapse } from "../megaMenu.js";
import { bindHubTabs, showHubTab } from "./tabs.js";

bindLogoCollapse();
bindLangHover();
bindHubTabs();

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
const moreCountries = document.querySelector("#db-more-countries");
const REGISTER_COUNTRIES = new Set(["ES", "BR", "CO", "PE", "MX", "US", "GB"]);
const search = document.querySelector("#db-search");
const risk = document.querySelector("#db-risk");
const status = document.querySelector("#db-status");
const count = document.querySelector("#db-count");
const empty = document.querySelector("#db-empty");
const chips = [...document.querySelectorAll("[data-country-chip]")];
const reportChips = [...document.querySelectorAll("[data-report-chip]")];
const panels = [...document.querySelectorAll(".db-context")];
const analysisFilter = document.querySelector("#db-analysis");
let country = "ALL";
let analysisOnly = false;

function labelCount(n) {
	const spanish = document.documentElement.lang === "es";
	if (spanish) return n === 1 ? "1 incidente" : `${n} incidentes`;
	return n === 1 ? "1 incident" : `${n} incidents`;
}

function applyFilters() {
	const query = (search?.value || "").trim().toLowerCase();
	const riskValue = risk?.value || "all";
	const statusValue = status?.value || "all";
	let shown = 0;
	const globeCountry = country !== "ALL" && !REGISTER_COUNTRIES.has(country);
	for (const row of rows) {
		const isGlobe = row.dataset.globeRow === "1";
		const countryMatch = globeCountry ? isGlobe && row.dataset.country === country : !isGlobe && (country === "ALL" || row.dataset.country === country);
		const matches =
			countryMatch &&
			(riskValue === "all" || row.dataset.risk === riskValue) &&
			(statusValue === "all" || row.dataset.status === statusValue) &&
			(!analysisOnly || Boolean(row.dataset.companySlug)) &&
			(!query || (row.dataset.search || "").includes(query));
		row.hidden = !matches;
		if (matches) shown += 1;
	}
	if (count) count.textContent = labelCount(shown);
	if (empty) empty.hidden = shown !== 0;
}

function setCountryChip(code) {
	country = code || "ALL";
	for (const item of chips) {
		const on = (item.dataset.countryChip || "ALL") === country;
		item.classList.toggle("is-active", on);
		item.setAttribute("aria-pressed", on ? "true" : "false");
	}
	if (moreCountries) {
		moreCountries.value = "";
		moreCountries.classList.remove("is-active");
	}
	applyFilters();
}

function setMoreCountry(code) {
	if (!code) {
		setCountryChip("ALL");
		return;
	}
	country = code;
	for (const item of chips) {
		item.classList.remove("is-active");
		item.setAttribute("aria-pressed", "false");
	}
	if (moreCountries) {
		moreCountries.value = code;
		moreCountries.classList.add("is-active");
	}
	applyFilters();
}

for (const chip of chips) {
	chip.addEventListener("click", () => {
		setCountryChip(chip.dataset.countryChip || "ALL");
	});
}

function setReportChip(code) {
	const reportCountry = code || "ALL";
	for (const item of reportChips) {
		const on = (item.dataset.reportChip || "ALL") === reportCountry;
		item.classList.toggle("is-active", on);
		item.setAttribute("aria-pressed", on ? "true" : "false");
	}
	for (const panel of panels) {
		const show = reportCountry === "ALL" || panel.dataset.country === reportCountry;
		panel.hidden = !show;
		panel.classList.toggle("is-current", reportCountry !== "ALL" && panel.dataset.country === reportCountry);
	}
}

for (const chip of reportChips) {
	chip.addEventListener("click", () => setReportChip(chip.dataset.reportChip || "ALL"));
}

moreCountries?.addEventListener("change", () => setMoreCountry(moreCountries.value));

search?.addEventListener("input", applyFilters);
risk?.addEventListener("change", applyFilters);
status?.addEventListener("change", applyFilters);
analysisFilter?.addEventListener("click", () => {
	analysisOnly = !analysisOnly;
	analysisFilter.classList.toggle("is-active", analysisOnly);
	analysisFilter.setAttribute("aria-pressed", analysisOnly ? "true" : "false");
	applyFilters();
});

for (const link of document.querySelectorAll("[data-analysis-link]")) {
	link.addEventListener("click", (event) => {
		event.stopPropagation();
	});
}

function pulse(row) {
	for (const item of rows) {
		item.classList.remove("is-pulse", "is-target");
	}
	row.classList.add("is-pulse", "is-target");
	window.setTimeout(() => row.classList.remove("is-pulse"), 4200);
}

async function focusIncident(incident) {
	const register = document.getElementById("incidents") || document.getElementById("register");
	const detail = document.getElementById("globe-incident-detail");
	if (search) search.value = "";
	if (risk) risk.value = "all";
	if (status) status.value = "all";
	if (analysisOnly) {
		analysisOnly = false;
		analysisFilter?.classList.remove("is-active");
		analysisFilter?.setAttribute("aria-pressed", "false");
	}

	if (incident.source === "humanauthn" && incident.registerId && document.getElementById(incident.registerId)) {
		if (detail) {
			detail.hidden = true;
			detail.innerHTML = "";
		}
		if (document.body.hasAttribute("data-hub-tabs")) showHubTab("incident-table", { scroll: false, updateHash: true });
		if (chips.length && incident.country) {
			if (REGISTER_COUNTRIES.has(incident.country) || incident.country === "CA" || incident.country === "AU") setCountryChip(incident.country);
			else setMoreCountry(incident.country);
		} else applyFilters();
		const row = document.getElementById(incident.registerId);
		row.hidden = false;
		row.open = true;
		row.scrollIntoView({ behavior: "smooth", block: "center" });
		const mark = () => pulse(row);
		if ("onscrollend" in window) window.addEventListener("scrollend", mark, { once: true });
		window.setTimeout(mark, 700);
		return;
	}

	if (detail) {
		const { renderHibpDetail } = await import("./globe.js");
		await renderHibpDetail(incident, document.documentElement.lang === "es" ? "es" : "en");
		if (document.body.hasAttribute("data-hub-tabs")) showHubTab("incident-table", { scroll: false, updateHash: true });
		if (chips.length && incident.country) {
			if (REGISTER_COUNTRIES.has(incident.country) || incident.country === "CA" || incident.country === "AU") setCountryChip(incident.country);
			else setMoreCountry(incident.country);
		} else if (chips.length) setCountryChip("ALL");
		else applyFilters();
		const globeRow = document.getElementById(incident.id);
		if (globeRow) {
			globeRow.hidden = false;
			globeRow.open = true;
			globeRow.scrollIntoView({ behavior: "smooth", block: "center" });
		} else {
			detail.scrollIntoView({ behavior: "smooth", block: "center" });
		}
	}
}

document.addEventListener("ha:focus-incident", (event) => {
	focusIncident(event.detail);
});

const riskPop = document.querySelector("#db-risk-pop");
let riskAnchor = null;

function hideRiskPop() {
	if (!riskPop) return;
	riskPop.hidden = true;
	riskAnchor = null;
}

function placeRiskPop(anchor) {
	if (!riskPop || !anchor) return;
	riskPop.hidden = false;
	const rect = anchor.getBoundingClientRect();
	const pop = riskPop.getBoundingClientRect();
	const margin = 12;
	let left = rect.left;
	let top = rect.bottom + 8;
	if (left + pop.width > window.innerWidth - margin) left = window.innerWidth - pop.width - margin;
	if (left < margin) left = margin;
	if (top + pop.height > window.innerHeight - margin) top = rect.top - pop.height - 8;
	if (top < margin) top = margin;
	riskPop.style.left = `${Math.round(left)}px`;
	riskPop.style.top = `${Math.round(top)}px`;
}

function showRiskPop(anchor) {
	riskAnchor = anchor;
	placeRiskPop(anchor);
}

for (const trigger of document.querySelectorAll("[data-risk-pop]")) {
	trigger.addEventListener("mouseenter", () => showRiskPop(trigger));
	trigger.addEventListener("focus", () => showRiskPop(trigger));
	trigger.addEventListener("click", (event) => {
		event.preventDefault();
		event.stopPropagation();
		showRiskPop(trigger);
	});
}

riskPop?.addEventListener("mouseleave", hideRiskPop);
document.addEventListener("mouseover", (event) => {
	if (!riskPop || riskPop.hidden) return;
	if (event.target.closest("[data-risk-pop]") || event.target.closest("#db-risk-pop")) return;
	hideRiskPop();
});
document.addEventListener("click", (event) => {
	if (!riskPop || riskPop.hidden) return;
	if (event.target.closest("[data-risk-pop]") || event.target.closest("#db-risk-pop")) return;
	hideRiskPop();
});
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape") hideRiskPop();
});
window.addEventListener("scroll", () => {
	if (riskAnchor && riskPop && !riskPop.hidden) placeRiskPop(riskAnchor);
}, { passive: true });
window.addEventListener("resize", () => {
	if (riskAnchor && riskPop && !riskPop.hidden) placeRiskPop(riskAnchor);
});

if (document.querySelector("[data-globe-hero]")) {
	import("./globe.js")
		.then(({ mountGlobe }) => mountGlobe())
		.catch(() => {
			const statusEl = document.querySelector("[data-globe-status]");
			if (statusEl) {
				statusEl.hidden = false;
				statusEl.textContent =
					document.documentElement.lang === "es"
						? "El globo interactivo necesita JavaScript y WebGL. El registro citado de abajo sigue disponible."
						: "The interactive globe needs JavaScript and WebGL. The cited register below remains fully available.";
			}
		});
}
