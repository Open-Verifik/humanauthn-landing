/** Product-card scenes for Variant B. Same language as the integration cards: light panels, lavender outlines, the shared face scan. */

import { faceScanTile } from "./faceScan.js";

const passkey = `<svg class="vb-art__key" viewBox="0 0 48 32" aria-hidden="true">
	<circle cx="12" cy="16" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/>
	<circle cx="12" cy="16" r="3.2" fill="currentColor"/>
	<path d="M21 16h22M34 16v6M40 16v4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

const check = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 12.2l3 3 6-6.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const qr = `<svg class="vb-art__qrcode" viewBox="0 0 72 72" aria-hidden="true">
	<rect x="3" y="3" width="24" height="24" rx="3.5" fill="none" stroke="#6d28d9" stroke-width="3"/>
	<rect x="9" y="9" width="12" height="12" rx="2" fill="#6d28d9"/>
	<rect x="45" y="3" width="24" height="24" rx="3.5" fill="none" stroke="#6d28d9" stroke-width="3"/>
	<rect x="51" y="9" width="12" height="12" rx="2" fill="#6d28d9"/>
	<rect x="3" y="45" width="24" height="24" rx="3.5" fill="none" stroke="#6d28d9" stroke-width="3"/>
	<rect x="9" y="51" width="12" height="12" rx="2" fill="#6d28d9"/>
	<rect x="34" y="6" width="7" height="7" rx="1.5" fill="#7c3aed"/>
	<rect x="34" y="18" width="7" height="7" rx="1.5" fill="#c4b5fd"/>
	<rect x="45" y="34" width="7" height="7" rx="1.5" fill="#6d28d9"/>
	<rect x="56" y="34" width="7" height="7" rx="1.5" fill="#7c3aed"/>
	<rect x="34" y="34" width="7" height="7" rx="1.5" fill="#7c3aed"/>
	<rect x="34" y="45" width="7" height="7" rx="1.5" fill="#c4b5fd"/>
	<rect x="45" y="45" width="7" height="7" rx="1.5" fill="#6d28d9"/>
	<rect x="56" y="45" width="7" height="7" rx="1.5" fill="#c4b5fd"/>
	<rect x="34" y="56" width="7" height="7" rx="1.5" fill="#6d28d9"/>
	<rect x="45" y="56" width="7" height="7" rx="1.5" fill="#7c3aed"/>
	<rect x="56" y="56" width="7" height="7" rx="1.5" fill="#6d28d9"/>
</svg>`;

function digitalIdArt() {
	return `<div class="vb-art vb-art--id" aria-hidden="true">
		<div class="vb-art__qr">${qr}<span class="vb-art__beam"></span></div>
		<div class="vb-art__cred">
			${faceScanTile("/img/hero-face-r.webp", "vb-art__face")}
			<span class="vb-art__rows"><i></i><i></i><i class="is-short"></i></span>
			<span class="vb-art__seal">${check}</span>
		</div>
	</div>`;
}

function ciamArt() {
	return `<div class="vb-art vb-art--iam" aria-hidden="true">
		<div class="vb-art__window">
			<span class="vb-art__chrome"><i></i><i></i><i></i></span>
			<div class="vb-art__login">
				${passkey}
				${faceScanTile("/img/hero-face-l.webp", "vb-art__face")}
				<span class="vb-art__check">${check}</span>
			</div>
		</div>
		<span class="vb-art__track"><span class="vb-art__dot"></span></span>
		<div class="vb-art__stack">
			<span class="vb-art__pill">SAML</span>
			<span class="vb-art__pill">OIDC</span>
		</div>
	</div>`;
}

/** Replaces the photoreal product renders. Unknown keys fall back to the credential scene. */
export function productIllustration(img) {
	return img === "product-ciam" ? ciamArt() : digitalIdArt();
}
