import "./globe.css";

const DATA_URL = "/data/globe-incidents.json";
const DETAILS_URL = "/data/globe-hibp-details.json";
const GEO_URL = "/data/countries-110m.geojson";

let detailsPromise = null;

export function loadHibpDetails() {
	if (!detailsPromise) {
		detailsPromise = fetch(DETAILS_URL).then((response) => {
			if (!response.ok) throw new Error("HIBP details missing");
			return response.json();
		});
	}
	return detailsPromise;
}
const DEFAULT_ALT = 0.01;
const HOVER_ALT = 0.04;
const SELECT_ALT = 0.09;
const REGISTER_COUNTRIES = new Set(["ES", "BR", "CO", "PE", "MX", "US", "GB"]);

const COPY = {
	en: {
		all: "All",
		breach: "Data breaches",
		iam: "IAM hacks",
		summary: (incidents, countries) =>
			`${incidents} incident${incidents === 1 ? "" : "s"} plotted across ${countries} countr${countries === 1 ? "y" : "ies"}`,
		listTitle: "List of hacks",
		empty: "No incidents match this filter for the selected country.",
		close: "Close country list",
		fallback: "The interactive globe needs JavaScript and WebGL. The cited register below remains fully available.",
		loading: "Loading the incident globe…",
		hint: "Drag to rotate. Click a country to see its incidents, newest first.",
		breachPill: "Data breach",
		iamPill: "IAM hack",
		register: "HumanAuthn register",
		hibp: "Have I Been Pwned",
		attr: "Breach data includes Have I Been Pwned (CC BY 4.0)",
		attrShort: "Breach data: Have I Been Pwned",
		tooltip: (name, total, breaches, iam) => {
			if (breaches && iam) return `${name} — ${total} incidents (${breaches} data breaches, ${iam} IAM hacks)`;
			return `${name} — ${total} incident${total === 1 ? "" : "s"}`;
		},
		count: (n) => `${n} incident${n === 1 ? "" : "s"}`,
		hibpTitle: "Have I Been Pwned incident",
		pwn: "Accounts affected",
		classes: "Exposed data classes",
		openHibp: "View on Have I Been Pwned",
		fullAnalysis: "Full analysis →",
		analysisHref: (slug) => `/data-breach/${slug}/`,
	},
	es: {
		all: "Todos",
		breach: "Brechas de datos",
		iam: "Ataques IAM",
		summary: (incidents, countries) =>
			`${incidents} incidente${incidents === 1 ? "" : "s"} en ${countries} país${countries === 1 ? "" : "es"}`,
		listTitle: "Lista de incidentes",
		empty: "Ningún incidente coincide con este filtro en el país seleccionado.",
		close: "Cerrar lista del país",
		fallback: "El globo interactivo necesita JavaScript y WebGL. El registro citado de abajo sigue disponible.",
		loading: "Cargando el globo de incidentes…",
		hint: "Arrastra para rotar. Haz clic en un país para ver sus incidentes, del más reciente al más antiguo.",
		breachPill: "Brecha de datos",
		iamPill: "Ataque IAM",
		register: "Registro HumanAuthn",
		hibp: "Have I Been Pwned",
		attr: "Los datos de brechas incluyen Have I Been Pwned (CC BY 4.0)",
		attrShort: "Datos de brechas: Have I Been Pwned",
		tooltip: (name, total, breaches, iam) => {
			if (breaches && iam) return `${name} — ${total} incidentes (${breaches} brechas de datos, ${iam} ataques IAM)`;
			return `${name} — ${total} incidente${total === 1 ? "" : "s"}`;
		},
		count: (n) => `${n} incidente${n === 1 ? "" : "s"}`,
		hibpTitle: "Incidente de Have I Been Pwned",
		pwn: "Cuentas afectadas",
		classes: "Clases de datos expuestos",
		openHibp: "Ver en Have I Been Pwned",
		fullAnalysis: "Análisis completo →",
		analysisHref: (slug) => `/es/brechas/${slug}/`,
	},
};

function hasWebGL() {
	try {
		const canvas = document.createElement("canvas");
		return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
	} catch {
		return false;
	}
}

function flagEmoji(code) {
	if (!code || code.length !== 2) return "";
	return String.fromCodePoint(...[...code.toUpperCase()].map((char) => 127397 + char.charCodeAt(0)));
}

function heatColor(count, max) {
	if (!count) return "rgba(226, 232, 255, 0.16)";
	const t = Math.max(0.18, Math.min(1, Math.log(count + 1) / Math.log((max || 1) + 1)));
	const r = Math.round(76 + (196 - 76) * t);
	const g = Math.round(29 + (181 - 29) * t);
	const b = Math.round(149 + (253 - 149) * t);
	return `rgba(${r}, ${g}, ${b}, ${0.55 + t * 0.4})`;
}

function polygonCentroid(feature) {
	const geom = feature?.geometry;
	if (!geom) return { lat: 20, lng: 0 };
	const rings = [];
	if (geom.type === "Polygon") rings.push(geom.coordinates[0] || []);
	if (geom.type === "MultiPolygon") {
		for (const poly of geom.coordinates) rings.push(poly[0] || []);
	}
	let best = rings[0] || [];
	for (const ring of rings) {
		if (ring.length > best.length) best = ring;
	}
	if (!best.length) return { lat: 20, lng: 0 };
	let lng = 0;
	let lat = 0;
	for (const point of best) {
		lng += point[0];
		lat += point[1];
	}
	return { lat: lat / best.length, lng: lng / best.length };
}

function matchesFilter(incident, filter) {
	if (filter === "data_breach") return incident.type === "data_breach";
	if (filter === "iam_hack") return incident.type === "iam_hack";
	return true;
}

function indexByCountry(incidents, filter) {
	const map = new Map();
	for (const incident of incidents) {
		if (!matchesFilter(incident, filter)) continue;
		const list = map.get(incident.country) || [];
		list.push(incident);
		map.set(incident.country, list);
	}
	for (const list of map.values()) {
		list.sort((a, b) => (a.date === b.date ? a.org.localeCompare(b.org) : a.date < b.date ? 1 : -1));
	}
	return map;
}

function countryStats(list) {
	const breaches = list.filter((row) => row.type === "data_breach").length;
	const iam = list.filter((row) => row.type === "iam_hack").length;
	return { total: list.length, breaches, iam };
}

export async function mountGlobe() {
	const root = document.querySelector("[data-globe-hero]");
	if (!root) return;
	const lang = document.documentElement.lang === "es" ? "es" : "en";
	const copy = COPY[lang];
	const canvasHost = root.querySelector("[data-globe-canvas]");
	const status = root.querySelector("[data-globe-status]");
	const summaryEl = root.querySelector("[data-globe-summary]");
	const panel = root.querySelector("[data-globe-panel]");
	const panelTitle = root.querySelector("[data-globe-panel-title]");
	const panelMeta = root.querySelector("[data-globe-panel-meta]");
	const panelList = root.querySelector("[data-globe-panel-list]");
	const closeBtn = root.querySelector("[data-globe-close]");
	const filters = [...root.querySelectorAll("[data-globe-filter]")];

	if (!hasWebGL() || !canvasHost) {
		if (status) status.textContent = copy.fallback;
		return;
	}

	if (status) status.textContent = copy.loading;

	const [{ default: Globe }, payload, geo] = await Promise.all([
		import("globe.gl"),
		fetch(DATA_URL).then((response) => {
			if (!response.ok) throw new Error("globe data missing");
			return response.json();
		}),
		fetch(GEO_URL).then((response) => {
			if (!response.ok) throw new Error("country shapes missing");
			return response.json();
		}),
	]);

	const incidents = Array.isArray(payload.incidents) ? payload.incidents : [];
	const features = (geo.features || []).map((feature) => ({
		...feature,
		properties: {
			...feature.properties,
			centroid: polygonCentroid(feature),
		},
	}));

	let filter = "all";
	let hoverIso = null;
	let selectedIso = null;
	let byCountry = indexByCountry(incidents, filter);

	const globe = Globe({
		rendererConfig: { antialias: true, powerPreference: "high-performance" },
	})(canvasHost)
		.backgroundColor("rgba(0,0,0,0)")
		.showAtmosphere(true)
		.atmosphereColor("#7c3aed")
		.atmosphereAltitude(0.18)
		.globeImageUrl(null)
		.showGraticules(false)
		.polygonsData(features)
		.polygonCapColor((feature) => colorFor(feature))
		.polygonSideColor(() => "rgba(76, 29, 149, 0.35)")
		.polygonStrokeColor(() => "rgba(237, 233, 254, 0.35)")
		.polygonAltitude((feature) => altitudeFor(feature))
		.polygonLabel((feature) => labelFor(feature))
		.polygonCapCurvatureResolution(6)
		.polygonsTransitionDuration(280)
		.onPolygonHover((feature) => {
			hoverIso = feature?.properties?.iso || null;
			canvasHost.style.cursor = hoverIso && (byCountry.get(hoverIso) || []).length ? "pointer" : "grab";
			globe.polygonAltitude((item) => altitudeFor(item)).polygonCapColor((item) => colorFor(item));
		})
		.onPolygonClick((feature, _event, coords) => {
			const iso = feature?.properties?.iso;
			if (!iso) return;
			hoverIso = null;
			globe.polygonLabel(() => "");
			selectCountry(iso, coords || feature.properties.centroid);
		});

	globe.renderer().setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	globe.globeMaterial().color.set("#12082e");
	globe.controls().autoRotate = true;
	globe.controls().autoRotateSpeed = 0.35;
	globe.pointOfView({ lat: 18, lng: -20, altitude: 2.15 }, 0);

	function maxCount() {
		let max = 1;
		for (const list of byCountry.values()) max = Math.max(max, list.length);
		return max;
	}

	function colorFor(feature) {
		const iso = feature.properties.iso;
		const count = (byCountry.get(iso) || []).length;
		if (iso === selectedIso) return "#f0abfc";
		if (iso === hoverIso && count) return "#c4b5fd";
		return heatColor(count, maxCount());
	}

	function altitudeFor(feature) {
		const iso = feature.properties.iso;
		if (iso === selectedIso) return SELECT_ALT;
		if (iso === hoverIso && (byCountry.get(iso) || []).length) return HOVER_ALT;
		return DEFAULT_ALT;
	}

	function countryName(feature) {
		return lang === "es" ? feature.properties.name_es : feature.properties.name_en;
	}

	function labelFor(feature) {
		const iso = feature.properties.iso;
		const list = byCountry.get(iso) || [];
		if (!list.length) return countryName(feature);
		const stats = countryStats(list);
		return copy.tooltip(countryName(feature), stats.total, stats.breaches, stats.iam);
	}

	function refreshSummary() {
		const visible = incidents.filter((row) => matchesFilter(row, filter));
		const countries = new Set(visible.map((row) => row.country)).size;
		if (summaryEl) summaryEl.textContent = copy.summary(visible.length, countries);
	}

	function refreshGlobe() {
		byCountry = indexByCountry(incidents, filter);
		globe.polygonCapColor((item) => colorFor(item)).polygonAltitude((item) => altitudeFor(item)).polygonLabel((item) => (selectedIso ? "" : labelFor(item)));
		refreshSummary();
		if (selectedIso) renderPanel(selectedIso);
	}

	function renderPanel(iso) {
		const feature = features.find((item) => item.properties.iso === iso);
		const list = byCountry.get(iso) || [];
		const name = feature ? countryName(feature) : iso;
		panel.hidden = false;
		panelTitle.textContent = `${flagEmoji(iso)} ${name}`.trim();
		panelMeta.textContent = `${copy.listTitle} · ${copy.count(list.length)}`;
		if (!list.length) {
			panelList.innerHTML = `<p class="db-globe-empty">${copy.empty}</p>`;
			return;
		}
		panelList.innerHTML = list
			.map((incident) => {
				const typeLabel = incident.type === "iam_hack" ? copy.iamPill : copy.breachPill;
				const sourceLabel = incident.source === "hibp" ? copy.hibp : copy.register;
				const analysis = incident.cs
					? `<a class="db-globe-analysis" href="${escapeHtml(copy.analysisHref(incident.cs))}" data-analysis-link>${escapeHtml(copy.fullAnalysis)}</a>`
					: "";
				return `<div class="db-globe-item-wrap">
					<button type="button" class="db-globe-item" data-incident-id="${incident.id}">
					<span class="db-globe-item__date">${incident.date}</span>
					<span>
						<span class="db-globe-item__org">${escapeHtml(incident.org)}</span>
						<span class="db-globe-item__pills">
							<span class="db-globe-pill${incident.type === "iam_hack" ? " db-globe-pill--iam" : ""}">${typeLabel}</span>
							<span class="db-globe-pill">${sourceLabel}</span>
						</span>
					</span>
				</button>
				${analysis}
				</div>`;
			})
			.join("");
	}

	function selectCountry(iso, coords) {
		selectedIso = iso;
		globe.controls().autoRotate = false;
		const view = coords || features.find((item) => item.properties.iso === iso)?.properties.centroid || { lat: 20, lng: 0 };
		globe.pointOfView({ lat: view.lat, lng: view.lng, altitude: 1.55 }, 700);
		globe.polygonAltitude((item) => altitudeFor(item)).polygonCapColor((item) => colorFor(item)).polygonLabel(() => "");
		renderPanel(iso);
		loadHibpDetails().catch(() => {});
		if (window.matchMedia("(max-width: 800px)").matches) {
			panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
		}
	}

	function clearCountry() {
		selectedIso = null;
		panel.hidden = true;
		globe.controls().autoRotate = true;
		globe.pointOfView({ lat: 18, lng: -20, altitude: 2.15 }, 700);
		globe.polygonAltitude((item) => altitudeFor(item)).polygonCapColor((item) => colorFor(item)).polygonLabel((item) => labelFor(item));
	}

	function resize() {
		globe.width(canvasHost.clientWidth).height(canvasHost.clientHeight);
	}

	for (const button of filters) {
		button.addEventListener("click", () => {
			filter = button.dataset.globeFilter || "all";
			for (const item of filters) {
				const on = item === button;
				item.classList.toggle("is-active", on);
				item.setAttribute("aria-pressed", on ? "true" : "false");
			}
			refreshGlobe();
		});
	}

	closeBtn?.addEventListener("click", clearCountry);
	panelList?.addEventListener("click", (event) => {
		const analysis = event.target.closest("[data-analysis-link]");
		if (analysis) {
			event.stopPropagation();
			return;
		}
		const button = event.target.closest("[data-incident-id]");
		if (!button) return;
		const incident = incidents.find((row) => row.id === button.dataset.incidentId);
		if (!incident) return;
		document.dispatchEvent(new CustomEvent("ha:focus-incident", { detail: incident }));
	});

	window.addEventListener("resize", resize);
	resize();
	refreshSummary();
	if (status) status.hidden = true;
}

function escapeHtml(value) {
	return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

export async function renderHibpDetail(incident, lang = "en") {
	const copy = COPY[lang] || COPY.en;
	const host = document.querySelector("#globe-incident-detail");
	if (!host || !incident) return;
	const details = await loadHibpDetails().catch(() => ({}));
	const extra = details[incident.id] || {};
	const pwnCount = extra.pwnCount ?? incident.pwnCount;
	const records = pwnCount == null ? "" : new Intl.NumberFormat(lang === "es" ? "es" : "en").format(pwnCount);
	const classes = (extra.dataClasses || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
	const hibpUrl = extra.url || "https://haveibeenpwned.com";
	const analysis = incident.cs
		? `<p><a class="db-globe-analysis db-globe-analysis--cta" href="${escapeHtml(copy.analysisHref(incident.cs))}">${escapeHtml(copy.fullAnalysis)}</a></p>`
		: "";
	host.hidden = false;
	host.innerHTML = `
		<p class="db-pill">${escapeHtml(copy.hibpTitle)}</p>
		<h3>${escapeHtml(incident.org)}</h3>
		<p><strong>${escapeHtml(incident.date)}</strong> · ${escapeHtml(extra.domain || "")}</p>
		<p>${escapeHtml(extra.summary || "")}</p>
		${records ? `<p><strong>${escapeHtml(copy.pwn)}.</strong> ${escapeHtml(records)}</p>` : ""}
		${classes ? `<p><strong>${escapeHtml(copy.classes)}</strong></p><ul>${classes}</ul>` : ""}
		${analysis}
		<p><a href="${escapeHtml(hibpUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.openHibp)}</a></p>
		<p><a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.attrShort)}</a> · ${escapeHtml(copy.attr)}</p>
	`;
}

export { REGISTER_COUNTRIES };
