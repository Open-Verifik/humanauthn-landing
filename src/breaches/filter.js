import "../styles.css";
import "../a.css";
import "./breaches.css";
import "./globe.css";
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
const analysisOnly = document.querySelector("#db-analysis-only");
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
	const analysisValue = analysisOnly?.getAttribute("aria-pressed") === "true";
	let shown = 0;
	for (const row of rows) {
		const matches =
			(country === "ALL" || row.dataset.country === country) &&
			(riskValue === "all" || row.dataset.risk === riskValue) &&
			(statusValue === "all" || row.dataset.status === statusValue) &&
			(!analysisValue || Boolean(row.dataset.companySlug)) &&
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

function setCountryChip(code) {
	country = code || "ALL";
	for (const item of chips) {
		const on = (item.dataset.countryChip || "ALL") === country;
		item.classList.toggle("is-active", on);
		item.setAttribute("aria-pressed", on ? "true" : "false");
	}
	applyFilters();
}

for (const chip of chips) {
	chip.addEventListener("click", () => {
		setCountryChip(chip.dataset.countryChip || "ALL");
		if (country !== "ALL") document.getElementById(`country-${country}`)?.scrollIntoView({ block: "nearest" });
	});
}

search?.addEventListener("input", applyFilters);
risk?.addEventListener("change", applyFilters);
status?.addEventListener("change", applyFilters);
analysisOnly?.addEventListener("click", () => {
	const on = analysisOnly.getAttribute("aria-pressed") !== "true";
	analysisOnly.setAttribute("aria-pressed", on ? "true" : "false");
	analysisOnly.classList.toggle("is-active", on);
	applyFilters();
});

document.addEventListener(
	"click",
	(event) => {
		const link = event.target.closest("a.db-analysis");
		if (link) event.stopPropagation();
	},
	true,
);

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
		analysisOnly.setAttribute("aria-pressed", "false");
		analysisOnly.classList.remove("is-active");
	}

	if (incident.source === "humanauthn" && incident.registerId && document.getElementById(incident.registerId)) {
		if (detail) {
			detail.hidden = true;
			detail.innerHTML = "";
		}
		if (chips.length && incident.country) setCountryChip(incident.country);
		else applyFilters();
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
		if (chips.length && ["ES", "BR", "CO", "PE", "MX", "US", "GB"].includes(incident.country)) setCountryChip(incident.country);
		else if (chips.length) setCountryChip("ALL");
		else applyFilters();
		detail.scrollIntoView({ behavior: "smooth", block: "center" });
	}
}

document.addEventListener("ha:focus-incident", (event) => {
	focusIncident(event.detail);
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
