/** Illustrations for the three Variant A "why" cards. Hero palette from Variant B section 1. */

const glow = (id) =>
	`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

const scanGrad = (id) =>
	`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ddd6fe" stop-opacity="0"/><stop offset="0.45" stop-color="#fff"/><stop offset="1" stop-color="#c4b5fd" stop-opacity="0"/></linearGradient>`;

function frame(id, body) {
	return `<svg class="va-whyart" viewBox="0 0 168 128" fill="none" aria-hidden="true">
		<defs>${glow(`${id}-g`)}${scanGrad(`${id}-s`)}</defs>
		${body}
	</svg>`;
}

/** 01 — the person is checked; the device is not the proof. */
function personNotDevice() {
	return frame(
		"why1",
		`<rect x="10" y="24" width="44" height="80" rx="12" stroke="rgba(221,214,254,0.38)" stroke-width="2"/>
		<circle cx="32" cy="90" r="3" stroke="rgba(221,214,254,0.38)" stroke-width="1.6"/>
		<ellipse cx="112" cy="66" rx="30" ry="42" stroke="rgba(221,214,254,0.55)" stroke-width="2.2"/>
		<ellipse cx="112" cy="66" rx="22" ry="32" fill="rgba(124,58,237,0.22)" stroke="#ddd6fe" stroke-width="2.2"/>
		<path d="M98 58c4 6 24 6 28 0" stroke="#c4b5fd" stroke-width="1.8" stroke-linecap="round"/>
		<line x1="84" y1="64" x2="140" y2="64" stroke="url(#why1-s)" stroke-width="2.6" stroke-linecap="round" filter="url(#why1-g)"/>
		<circle cx="142" cy="26" r="12" fill="#5b2ee0" filter="url(#why1-g)"/>
		<path d="M136 26.4l3.6 3.6 7.2-7.4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
	);
}

/** 02 — a face leaves an empty store. Nothing is kept. */
function noDatabase() {
	return frame(
		"why2",
		`<ellipse cx="52" cy="38" rx="28" ry="9" stroke="rgba(221,214,254,0.5)" stroke-width="2"/>
		<path d="M24 38v40c0 5 12.5 9 28 9s28-4 28-9V38" stroke="rgba(221,214,254,0.5)" stroke-width="2"/>
		<ellipse cx="52" cy="58" rx="28" ry="9" stroke="rgba(221,214,254,0.28)" stroke-width="1.6"/>
		<ellipse cx="118" cy="52" rx="24" ry="34" stroke="#ddd6fe" stroke-width="2.2" stroke-dasharray="3 4" filter="url(#why2-g)"/>
		<circle cx="150" cy="24" r="2.4" fill="#f4b8ff"/>
		<circle cx="140" cy="14" r="1.6" fill="#ddd6fe"/>
		<circle cx="158" cy="40" r="1.8" fill="#e9a3ff"/>
		<circle cx="132" cy="28" r="1.4" fill="#c4b5fd"/>
		<path d="M104 78c8 10 20 10 28 0" stroke="#c4b5fd" stroke-width="1.7" stroke-linecap="round" opacity="0.7"/>`,
	);
}

/** 03 — the same person continues on a new device. */
function noLockouts() {
	return frame(
		"why3",
		`<rect x="8" y="40" width="40" height="70" rx="11" stroke="rgba(221,214,254,0.4)" stroke-width="2"/>
		<rect x="120" y="34" width="40" height="72" rx="11" fill="rgba(124,58,237,0.22)" stroke="#ddd6fe" stroke-width="2.2"/>
		<path d="M50 52c18-28 52-28 70 2" stroke="url(#why3-s)" stroke-width="2.4" stroke-linecap="round" filter="url(#why3-g)"/>
		<circle cx="86" cy="28" r="5.5" fill="#fff" filter="url(#why3-g)"/>
		<ellipse cx="140" cy="64" rx="9" ry="13" stroke="#c4b5fd" stroke-width="1.8"/>
		<path d="M134 62c2 3 10 3 12 0" stroke="#ddd6fe" stroke-width="1.4" stroke-linecap="round"/>
		<circle cx="28" cy="96" r="2.4" stroke="rgba(221,214,254,0.45)" stroke-width="1.4"/>`,
	);
}

const ARTS = [personNotDevice, noDatabase, noLockouts];

export function whyArt(index) {
	const draw = ARTS[index] || ARTS[0];
	return draw();
}
