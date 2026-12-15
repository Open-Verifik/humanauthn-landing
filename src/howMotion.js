/** Morph loop for the Variant A how-it-works steps. */

const esc = (value) =>
	String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function itemsOf(step) {
	return [
		...step.chips.map((label) => ({ label, result: false })),
		{ label: step.result, result: true, accent: Boolean(step.accent) },
	];
}

function chipClass(item) {
	if (!item.result) return "ha-chip";
	return `ha-chip ha-chip--result ha-chip--${item.accent ? "violet" : "navy"}`;
}

function stillRow(step) {
	const items = itemsOf(step);
	const html = items
		.map((item, i) => {
			const link = i < items.length - 1 ? `<span class="ha-link ha-link--quiet" aria-hidden="true"><span class="ha-link__track"></span></span>` : "";
			return `<span class="${chipClass(item)}">${esc(item.label)}</span>${link}`;
		})
		.join("");
	return `<div class="ha-motion__still ha-flow">${html}</div>`;
}

function faceScan(liveness) {
	return `<svg class="ha-scan" viewBox="0 0 80 110" aria-hidden="true">
		<ellipse class="ha-scan__track" cx="40" cy="54" rx="26" ry="40"/>
		<ellipse class="ha-scan__draw" cx="40" cy="54" rx="26" ry="40" pathLength="100"/>
		<line class="ha-scan__line" x1="16" y1="54" x2="64" y2="54"/>
		${liveness ? `<path class="ha-scan__live" d="M16 78c8 16 40 16 48 0"/>` : ""}
	</svg>`;
}

function sparks() {
	return `<svg class="ha-sparks" viewBox="0 0 140 72" aria-hidden="true">
		<circle cx="18" cy="40" r="5" class="ha-sparks__a"/>
		<circle cx="48" cy="20" r="7" class="ha-sparks__b"/>
		<circle cx="78" cy="46" r="4" class="ha-sparks__a"/>
		<circle cx="112" cy="26" r="6" class="ha-sparks__b"/>
		<path d="M24 38h16M56 26l14 14M84 42h16" />
	</svg>`;
}

function keyIcon() {
	return `<svg class="ha-key" viewBox="0 0 96 44" aria-hidden="true">
		<circle cx="18" cy="22" r="13"/>
		<circle cx="18" cy="22" r="5"/>
		<path d="M31 22h58M74 22v9M89 22v6"/>
	</svg>`;
}

function beat(index, visual, label, caption = true) {
	const words = caption ? `<span class="ha-beat__label">${esc(label)}</span>` : "";
	return `<div class="ha-beat" style="--i:${index}">${visual}${words}</div>`;
}

function flowB(step, index) {
	const items = itemsOf(step);
	let beats;
	if (index === 0) {
		beats = [beat(0, faceScan(false), items[0].label), beat(1, sparks(), items[1].label), beat(2, `<span class="${chipClass(items[2])} ha-chip--hero">${esc(items[2].label)}</span>`, items[2].label, false)];
	} else if (index === 1) {
		beats = [beat(0, faceScan(true), items[0].label), beat(1, keyIcon(), items[1].label)];
	} else {
		beats = [beat(0, keyIcon(), items[0].label), beat(1, `<span class="${chipClass(items[1])} ha-chip--hero">${esc(items[1].label)}</span>`, items[1].label, false)];
	}
	const n = beats.length;
	return `<div class="ha-motion ha-motion--b">
		<div class="ha-motion__play ha-stage" style="--n:${n};--cycle:${(n * 2.2).toFixed(1)}s">${beats.join("")}</div>
		${stillRow(step)}
	</div>`;
}

export function flowMarkup(step, _variant, index = 0) {
	return flowB(step, index);
}
