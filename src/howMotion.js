/** How-it-works motion for Variant A. Option A is the homepage default. */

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

function flowA(step) {
	const items = itemsOf(step);
	const n = items.length;
	const html = items
		.map((item, i) => {
			const link =
				i < n - 1
					? `<span class="ha-link" style="--i:${i}" aria-hidden="true"><span class="ha-link__track"></span><span class="ha-link__dot"></span></span>`
					: "";
			return `<span class="${chipClass(item)}" style="--i:${i}">${esc(item.label)}</span>${link}`;
		})
		.join("");
	return `<div class="ha-motion ha-motion--a">
		<div class="ha-motion__play ha-flow ha-flow--a" style="--n:${n};--cycle:${(n * 1.7).toFixed(1)}s">${html}</div>
		${stillRow(step)}
	</div>`;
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

function flowC(step) {
	const items = itemsOf(step);
	const n = items.length;
	const cards = items
		.map(
			(item, i) => `<div class="ha-deck__card${item.result ? ` ha-deck__card--result ha-deck__card--${item.accent ? "violet" : "navy"}` : ""}" style="--i:${i}">
			<span>0${i + 1}</span><strong>${esc(item.label)}</strong>
		</div>`,
		)
		.join("");
	return `<div class="ha-motion ha-motion--c">
		<div class="ha-motion__play ha-deck" style="--n:${n};--cycle:${(n * 2.1).toFixed(1)}s">${cards}</div>
		${stillRow(step)}
	</div>`;
}

function staticArt(index) {
	if (index === 0) {
		return `<svg class="ha-static" viewBox="0 0 320 132" aria-hidden="true">
			<ellipse cx="52" cy="52" rx="24" ry="34" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="2.2"/>
			<line x1="30" y1="52" x2="74" y2="52" stroke="#c4b5fd" stroke-width="2.4" stroke-linecap="round"/>
			<circle cx="150" cy="40" r="7" fill="none" stroke="#7c3aed" stroke-width="2"/>
			<circle cx="172" cy="62" r="4" fill="#c4b5fd"/>
			<circle cx="132" cy="66" r="3" fill="#e9a3ff"/>
			<path d="M92 52h28M196 52h18" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round"/>
			<rect x="214" y="28" width="86" height="48" rx="12" fill="#0a0a3c"/>
			<path d="M232 44h20M232 56h12" stroke="#ddd6fe" stroke-width="2" stroke-linecap="round"/>
		</svg>`;
	}
	if (index === 1) {
		return `<svg class="ha-static" viewBox="0 0 320 132" aria-hidden="true">
			<ellipse cx="78" cy="52" rx="26" ry="36" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="2.2"/>
			<line x1="54" y1="52" x2="102" y2="52" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
			<path d="M58 74c8 12 32 12 40 0" stroke="#22a560" stroke-width="2.2" stroke-linecap="round" fill="none"/>
			<path d="M120 52h36" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round"/>
			<circle cx="196" cy="52" r="14" fill="none" stroke="#0a0a3c" stroke-width="2.2"/>
			<circle cx="196" cy="52" r="5" fill="#5b2ee0"/>
			<path d="M210 52h48M244 52v10M258 52v7" stroke="#0a0a3c" stroke-width="2.2" stroke-linecap="round"/>
		</svg>`;
	}
	return `<svg class="ha-static" viewBox="0 0 320 132" aria-hidden="true">
		<circle cx="58" cy="52" r="14" fill="none" stroke="#0a0a3c" stroke-width="2.2"/>
		<circle cx="58" cy="52" r="5" fill="#5b2ee0"/>
		<path d="M72 52h36M96 52v9" stroke="#0a0a3c" stroke-width="2.2" stroke-linecap="round"/>
		<path d="M120 52h28" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round"/>
		<rect x="168" y="28" width="52" height="22" rx="8" fill="#fff" stroke="#ececf2"/>
		<rect x="168" y="56" width="52" height="22" rx="8" fill="#0a0a3c"/>
		<rect x="228" y="42" width="64" height="22" rx="8" fill="#6a2cf5"/>
	</svg>`;
}

const RENDERERS = { a: flowA, b: flowB, c: flowC };

export function flowMarkup(step, variant, index = 0) {
	const render = RENDERERS[variant] || flowA;
	return render(step, index);
}

export function staticMarkup(step, index) {
	const items = itemsOf(step);
	const caption = items
		.map((item, i) => {
			const link = i < items.length - 1 ? `<span class="ha-link ha-link--quiet" aria-hidden="true"><span class="ha-link__track"></span></span>` : "";
			return `<span class="${chipClass(item)}">${esc(item.label)}</span>${link}`;
		})
		.join("");
	return `<div class="ha-static-wrap">${staticArt(index)}<div class="ha-flow ha-flow--caption">${caption}</div></div>`;
}

export const FLOW_OPTIONS = [
	{
		id: "static",
		title: { en: "Static image", es: "Imagen estática" },
		body: {
			en: "A still scene in the Variant B hero style: purple scan lines, soft glow, and the same chip words underneath.",
			es: "Una escena fija con el estilo del héroe de la variante B: líneas de escaneo en violeta, un brillo suave y las mismas palabras debajo.",
		},
	},
	{
		id: "a",
		title: { en: "A · Sequence", es: "A · Secuencia" },
		body: {
			en: "The chips light up in order. A glowing particle travels along each arrow into the next chip, and the result chip holds the strongest glow.",
			es: "Las fichas se encienden en orden. Una partícula luminosa recorre cada flecha hasta la ficha siguiente, y el resultado queda con el brillo más fuerte.",
		},
	},
	{
		id: "b",
		title: { en: "B · Morph", es: "B · Transformación" },
		body: {
			en: "A face scan, or a key on the last step, crossfades into the next chip until only the result remains.",
			es: "Un escaneo facial, o una llave en el último paso, se funde con la ficha siguiente hasta que solo queda el resultado.",
		},
	},
	{
		id: "c",
		title: { en: "C · Stack", es: "C · Mazo" },
		body: {
			en: "Each chip is a card in a small deck. The front card lifts away and the next one takes its place, ending on the result.",
			es: "Cada ficha es una carta de un mazo pequeño. La carta de arriba se levanta y entra la siguiente, hasta el resultado.",
		},
	},
];
