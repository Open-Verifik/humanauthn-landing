/** Loops for the Variant A solution cards. */

import { faceScanTile } from "./faceScan.js";

const FACE = {
	digitalId: "/img/hero-face-r.webp",
	ciam: "/img/hero-face-l.webp",
	data: "/img/hero-avatar-br.webp",
};

function face(card, timing = "") {
	return faceScanTile(FACE[card], ["va-facescan--sol", timing].filter(Boolean).join(" "));
}

function record(mode) {
	return `<div class="va-record va-record--${mode}" aria-hidden="true">
		<span></span><span></span><span></span>
		<b class="va-record__lock"></b>
	</div>`;
}

const ID_FIELDS = {
	en: [
		["Name", "Ana M*****"],
		["ID", "***-***-482"],
		["DOB", "**/**/1990"],
	],
	es: [
		["Nombre", "Ana M*****"],
		["ID", "***-***-482"],
		["Nac.", "**/**/1990"],
	],
};

const GRANT = { en: "Access granted", es: "Acceso concedido" };

function digitalFlip(lang) {
	const rows = (ID_FIELDS[lang] || ID_FIELDS.en)
		.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
		.join("");
	return `<div class="va-flip" aria-hidden="true">
		<div class="va-flip__card">
			<div class="va-flip__face va-flip__face--qr">
				<div class="va-qr"><span class="va-qr__line"></span></div>
			</div>
			<div class="va-flip__face va-flip__face--person">${face("digitalId", "va-facescan--id")}</div>
			<div class="va-flip__face va-flip__face--id"><dl class="va-idfields">${rows}</dl></div>
		</div>
	</div>`;
}

function accessGrant(lang) {
	const label = GRANT[lang] || GRANT.en;
	return `<div class="va-grantrow" aria-hidden="true">
		${face("ciam", "va-facescan--iam")}
		<p class="va-grant"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#22a560" stroke-width="2"/><path d="M7.5 12.2l3 3 6-6.2" fill="none" stroke="#22a560" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${label}</span></p>
	</div>`;
}

function faceLock() {
	return `<div class="va-lockrow" aria-hidden="true">${face("data", "va-facescan--first")}${record("locked")}</div>`;
}

/** The three chosen loops. Digital ID is QR, then face, then the ID. The others start with the face scan. */
export function homeSolution(key, lang = "en") {
	if (key === "digitalId") return digitalFlip(lang);
	if (key === "ciam") return accessGrant(lang);
	return faceLock();
}
