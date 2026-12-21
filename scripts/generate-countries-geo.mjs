import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_110M = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson";
const SOURCE_50M = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson";
const USER_AGENT = "HumanAuthn-landing-build/1.0 (https://humanauthn.com; data-breaches globe)";

function isoOf(properties) {
	const iso = String(properties.ISO_A2_EH || properties.ISO_A2 || properties.iso || "").trim();
	return iso && iso !== "-99" && iso !== "-1" ? iso : "";
}

function roundPoint(point, digits) {
	return [Number(point[0].toFixed(digits)), Number(point[1].toFixed(digits))];
}

function simplifyRing(ring, digits) {
	const rounded = [];
	for (const point of ring) {
		const next = roundPoint(point, digits);
		const prev = rounded[rounded.length - 1];
		if (!prev || prev[0] !== next[0] || prev[1] !== next[1]) rounded.push(next);
	}
	if (rounded.length && (rounded[0][0] !== rounded[rounded.length - 1][0] || rounded[0][1] !== rounded[rounded.length - 1][1])) {
		rounded.push([...rounded[0]]);
	}
	return rounded.length >= 4 ? rounded : null;
}

function simplifyGeometry(geometry, digits) {
	if (!geometry) return null;
	if (geometry.type === "Polygon") {
		const rings = geometry.coordinates.map((ring) => simplifyRing(ring, digits)).filter(Boolean);
		return rings.length ? { type: "Polygon", coordinates: rings } : null;
	}
	if (geometry.type === "MultiPolygon") {
		const polygons = geometry.coordinates
			.map((polygon) => polygon.map((ring) => simplifyRing(ring, digits)).filter(Boolean))
			.filter((polygon) => polygon.length);
		return polygons.length ? { type: "MultiPolygon", coordinates: polygons } : null;
	}
	return null;
}

function featureFrom(raw, digits) {
	const properties = raw.properties || {};
	const iso = isoOf(properties);
	if (!iso) return null;
	let geometry = simplifyGeometry(raw.geometry, digits);
	if (!geometry && digits < 4) geometry = simplifyGeometry(raw.geometry, digits + 1);
	if (!geometry) return null;
	return {
		type: "Feature",
		properties: {
			iso,
			name_en: properties.NAME_EN || properties.NAME || properties.name_en || iso,
			name_es: properties.NAME_ES || properties.NAME_EN || properties.NAME || properties.name_es || iso,
		},
		geometry,
	};
}

async function fetchGeojson(url) {
	const response = await fetch(url, { headers: { "User-Agent": USER_AGENT, Accept: "application/json" } });
	if (!response.ok) throw new Error(`Country geometry request failed: ${response.status} ${url}`);
	return response.json();
}

function mappedCountries(targetRoot) {
	const file = join(targetRoot, "public/data/globe-incidents.json");
	if (!existsSync(file)) return [];
	const payload = JSON.parse(readFileSync(file, "utf8"));
	return [...new Set((payload.incidents || []).map((row) => row.country).filter(Boolean))];
}

export async function generateCountriesGeo(targetRoot = root) {
	const publicData = join(targetRoot, "public/data");
	mkdirSync(publicData, { recursive: true });
	const outFile = join(publicData, "countries-110m.geojson");

	let source;
	try {
		source = await fetchGeojson(SOURCE_110M);
	} catch (error) {
		if (!existsSync(outFile)) throw error;
		console.warn(`110m country download failed (${error.message}); keeping existing countries-110m.geojson`);
		return JSON.parse(readFileSync(outFile, "utf8"));
	}

	const features = [];
	const seen = new Set();
	for (const raw of source.features || []) {
		const feature = featureFrom(raw, 2);
		if (!feature || seen.has(feature.properties.iso)) continue;
		seen.add(feature.properties.iso);
		features.push(feature);
	}

	const needed = mappedCountries(targetRoot);
	const missing = needed.filter((iso) => !seen.has(iso));
	if (missing.length) {
		const detailed = await fetchGeojson(SOURCE_50M);
		for (const raw of detailed.features || []) {
			const iso = isoOf(raw.properties || {});
			if (!missing.includes(iso) || seen.has(iso)) continue;
			const feature = featureFrom(raw, 2);
			if (!feature) continue;
			seen.add(iso);
			features.push(feature);
		}
	}

	const stillMissing = needed.filter((iso) => !seen.has(iso));
	if (stillMissing.length) {
		throw new Error(`Mapped countries missing polygons: ${stillMissing.join(", ")}`);
	}

	const collection = { type: "FeatureCollection", features };
	writeFileSync(outFile, `${JSON.stringify(collection)}\n`);
	return collection;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	const collection = await generateCountriesGeo();
	console.log(`countries-110m features ${collection.features.length}`);
}
