/** Integration-card scenes. The face tile is the shared hero scan. */

import { faceScanTile } from "./faceScan.js";

/* Single-color drawing of the FIDO passkey symbol (circular bow, shaft, two teeth).
   The official file is only distributed through FIDO's usage agreement, so this is not that SVG. */
const passkeyMark = `<svg class="va-int__passkey" viewBox="0 0 48 32" aria-hidden="true">
	<circle cx="12" cy="16" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/>
	<circle cx="12" cy="16" r="3.2" fill="currentColor"/>
	<path d="M21 16h22M34 16v6M40 16v4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

/* OASIS never adopted an official SAML logo. This is a wordmark, not their mark. */
const samlMark = `<svg class="va-int__mark" viewBox="0 0 78 32" aria-hidden="true">
	<rect x="1.2" y="1.2" width="75.6" height="29.6" rx="8" fill="none" stroke="#7c3aed" stroke-width="1.6"/>
	<text x="39" y="21" text-anchor="middle" fill="#5b2ee0" font-family="Inter, sans-serif" font-size="13" font-weight="700">SAML</text>
</svg>`;

/* OpenID's official mark is an orange wordmark that their guidelines say not to recolor.
   This pill is a same-style label, not that logo. */
const oidcMark = `<svg class="va-int__mark" viewBox="0 0 72 32" aria-hidden="true">
	<rect x="1.2" y="1.2" width="69.6" height="29.6" rx="8" fill="none" stroke="#7c3aed" stroke-width="1.6"/>
	<text x="36" y="21" text-anchor="middle" fill="#5b2ee0" font-family="Inter, sans-serif" font-size="13" font-weight="700">OIDC</text>
</svg>`;

function authStage() {
	return `<div class="va-int__stage va-int__stage--auth" aria-hidden="true">
		${passkeyMark}
		<span class="va-int__join"></span>
		${faceScanTile("/img/hero-face-r.webp", "va-facescan--chain")}
	</div>`;
}

function federateStage() {
	return `<div class="va-int__stage va-int__stage--fed" aria-hidden="true">
		<span class="va-int__track"><span class="va-int__dot"></span></span>
		${samlMark}
		${oidcMark}
	</div>`;
}

function authorizeStage() {
	return `<div class="va-int__stage va-int__stage--app" aria-hidden="true">
		<div class="va-int__window">
			<span class="va-int__chrome"><i></i><i></i><i></i></span>
			<span class="va-int__bar"></span>
			<span class="va-int__bar va-int__bar--short"></span>
			<span class="va-int__check"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#22a560" stroke-width="2"/><path d="M7.5 12.2l3 3 6-6.2" fill="none" stroke="#22a560" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
		</div>
	</div>`;
}

const STAGES = [authStage, federateStage, authorizeStage];

export function integrationStage(index) {
	const draw = STAGES[index] || authStage;
	return draw();
}
