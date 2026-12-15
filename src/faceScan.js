/** Shared face-scan tile used by the Variant B hero and the Variant A why cards. */

export const faceOval = `<svg class="vb-oval" viewBox="0 0 80 110" aria-hidden="true"><ellipse class="vb-oval__track" cx="40" cy="54" rx="30" ry="46"/><ellipse class="vb-oval__draw" cx="40" cy="54" rx="30" ry="46" pathLength="100"/></svg>`;
const scanFrame = `<span class="vb-scan__ui" aria-hidden="true"><span class="vb-scan__line"></span>${faceOval}</span>`;

export function facePortrait(modifier, src) {
	return `<span class="vb-hero__avatar ${modifier} vb-scan"><img src="${src}" alt="" width="88" height="88" />${scanFrame}</span>`;
}

/** Same portrait, oval and scan line, looping on its own instead of taking a turn in the hero sequence. */
export function faceScanTile(src, extra = "") {
	const classes = ["va-facescan", "vb-scan", "vb-scan--loop", extra].filter(Boolean).join(" ");
	return `<span class="${classes}"><img src="${src}" alt="" width="72" height="72" />${scanFrame}</span>`;
}
