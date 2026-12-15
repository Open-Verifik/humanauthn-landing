/** Illustrations for the three Variant A "why" cards. Face tiles reuse the Variant B hero scan. */

import { faceScanTile } from "./faceScan.js";

const phone = (stroke) =>
	`<svg class="va-whyart__phone" viewBox="0 0 48 88" fill="none" aria-hidden="true"><rect x="4" y="4" width="40" height="80" rx="12" stroke="${stroke}" stroke-width="2.2"/><circle cx="24" cy="72" r="3" stroke="${stroke}" stroke-width="1.8"/></svg>`;

/** 01 — a device beside the person who is actually checked. */
function personNotDevice() {
	return `<div class="va-whyart va-whyart--row">${phone("#7c3aed")}${faceScanTile("/img/hero-face-r.webp")}</div>`;
}

/** 02 — a face leaves an empty store. Nothing is kept. */
function noDatabase() {
	return `<svg class="va-whyart" viewBox="0 0 168 128" fill="none" aria-hidden="true">
		<ellipse cx="52" cy="38" rx="28" ry="9" stroke="#8b74e8" stroke-width="2"/>
		<path d="M24 38v40c0 5 12.5 9 28 9s28-4 28-9V38" stroke="#8b74e8" stroke-width="2"/>
		<ellipse cx="52" cy="58" rx="28" ry="9" stroke="#c4b5fd" stroke-width="1.6"/>
		<ellipse cx="118" cy="52" rx="24" ry="34" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="3 4"/>
		<circle cx="150" cy="24" r="2.4" fill="#c084fc"/>
		<circle cx="140" cy="14" r="1.6" fill="#a78bfa"/>
		<circle cx="158" cy="40" r="1.8" fill="#e9a3ff"/>
		<circle cx="132" cy="28" r="1.4" fill="#8b5cf6"/>
		<path d="M104 78c8 10 20 10 28 0" stroke="#7c3aed" stroke-width="1.7" stroke-linecap="round" opacity="0.7"/>
	</svg>`;
}

/** 03 — the same person continues on a new device, confirmed by the scan. */
function noLockouts() {
	return `<div class="va-whyart va-whyart--row">
		${phone("#a78bfa")}
		<svg class="va-whyart__arc" viewBox="0 0 36 28" fill="none" aria-hidden="true"><path d="M2 24C10 4 26 4 34 24" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/></svg>
		${faceScanTile("/img/hero-face-l.webp")}
	</div>`;
}

const ARTS = [personNotDevice, noDatabase, noLockouts];

export function whyArt(index) {
	const draw = ARTS[index] || ARTS[0];
	return draw();
}
