/** Preview-only loops for the three Variant A solution cards. The homepage cards stay as they are. */

import { faceScanTile } from "./faceScan.js";

const FACE = {
	digitalId: "/img/hero-face-r.webp",
	ciam: "/img/hero-face-l.webp",
	data: "/img/hero-avatar-br.webp",
};

function face(card, timing = "") {
	return faceScanTile(FACE[card], ["va-facescan--sol", timing].filter(Boolean).join(" "));
}

const passkey = `<svg class="va-solprop__key" viewBox="0 0 48 32" aria-hidden="true"><circle cx="12" cy="16" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="16" r="2.6" fill="currentColor"/><path d="M20 16h22M33 16v5.5M39 16v3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

function idCard(extra = "") {
	return `<div class="va-idcard ${extra}" aria-hidden="true">
		<span class="va-idcard__qr"></span>
		<span class="va-idcard__line"></span>
		<span class="va-idcard__line va-idcard__line--short"></span>
		<span class="va-idcard__sign"></span>
	</div>`;
}

function phone() {
	return `<div class="va-solphone" aria-hidden="true"><span></span></div>`;
}

function apps(count = 3) {
	return `<div class="va-solapps" aria-hidden="true">${Array.from({ length: count }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>`;
}

function record(mode) {
	return `<div class="va-record va-record--${mode}" aria-hidden="true">
		<span></span><span></span><span></span>
		<b class="va-record__lock"></b>
	</div>`;
}

const SCENES = {
	digitalId: {
		a: () => `<div class="va-solprop va-solprop--issue">${idCard()}${face("digitalId")}</div>`,
		b: () => `<div class="va-solprop va-solprop--handoff">${idCard("va-idcard--travel")}${phone()}${face("digitalId")}</div>`,
		c: () => `<div class="va-solprop va-solprop--wallet"><div class="va-wallet" aria-hidden="true"><i></i><i></i><i></i></div>${face("digitalId")}</div>`,
	},
	ciam: {
		a: () => `<div class="va-solprop va-solprop--fan">${passkey}${face("ciam")}${apps()}</div>`,
		b: () => `<div class="va-solprop va-solprop--spokes">${face("ciam", "va-facescan--first")}<div class="va-spokes" aria-hidden="true"><i></i><i></i><i></i><b></b></div></div>`,
		c: () => `<div class="va-solprop va-solprop--hub">${face("ciam", "va-facescan--first")}<div class="va-hub" aria-hidden="true"><i></i><i></i><i></i></div></div>`,
	},
	data: {
		a: () => `<div class="va-solprop va-solprop--decrypt">${record("scramble")}${face("data", "va-facescan--first")}</div>`,
		b: () => `<div class="va-solprop va-solprop--lock">${record("locked")}${face("data", "va-facescan--first")}</div>`,
		c: () => `<div class="va-solprop va-solprop--bind">${face("data", "va-facescan--first")}<span class="va-solprop__bond" aria-hidden="true"></span>${passkey}</div>`,
	},
};

export const SOLUTION_GROUPS = [
	{
		id: "digitalId",
		title: { en: "Digital ID", es: "Identidad digital" },
		options: [
			{
				id: "a",
				title: { en: "A · Issue", es: "A · Emitir" },
				body: {
					en: "A credential is signed and a QR appears, then a face check proves the holder.",
					es: "Una credencial se firma y aparece un QR; después una verificación facial prueba al titular.",
				},
			},
			{
				id: "b",
				title: { en: "B · Hand-off", es: "B · Entrega" },
				body: {
					en: "The ID travels into a phone, then the holder confirms it with a face scan.",
					es: "La identidad viaja a un teléfono y el titular la confirma con un escaneo facial.",
				},
			},
			{
				id: "c",
				title: { en: "C · Wallet", es: "C · Billetera" },
				body: {
					en: "Several credentials stack into one wallet, then a face check opens the top one.",
					es: "Varias credenciales se apilan en una billetera y una verificación facial abre la de arriba.",
				},
			},
		],
	},
	{
		id: "ciam",
		title: { en: "Customer IAM", es: "IAM de clientes" },
		options: [
			{
				id: "a",
				title: { en: "A · Sign in, then fan out", es: "A · Ingreso y reparto" },
				body: {
					en: "The passkey lights, the face scan confirms, then three apps receive the session.",
					es: "La passkey se enciende, el escaneo confirma y tres apps reciben la sesión.",
				},
			},
			{
				id: "b",
				title: { en: "B · One check, many apps", es: "B · Una verificación, varias apps" },
				body: {
					en: "After the face check, a token travels out along a line to each app.",
					es: "Tras la verificación facial, un token recorre una línea hasta cada app.",
				},
			},
			{
				id: "c",
				title: { en: "C · Hub", es: "C · Centro" },
				body: {
					en: "The face is the hub. App nodes connect to it once the green oval closes.",
					es: "El rostro es el centro. Los nodos de las apps se conectan cuando el óvalo verde se cierra.",
				},
			},
		],
	},
	{
		id: "data",
		title: { en: "Data protection", es: "Protección de datos" },
		options: [
			{
				id: "a",
				title: { en: "A · Decrypt", es: "A · Descifrar" },
				body: {
					en: "Name, ID, and contact stay scrambled until the face check, then the fields clear.",
					es: "Nombre, documento y contacto siguen revueltos hasta la verificación facial; después los campos se leen.",
				},
			},
			{
				id: "b",
				title: { en: "B · Face-bound lock", es: "B · Candado del rostro" },
				body: {
					en: "A lock on the record opens only after the scan confirms.",
					es: "Un candado sobre el registro se abre solo cuando el escaneo confirma.",
				},
			},
			{
				id: "c",
				title: { en: "C · Key from the person", es: "C · Llave de la persona" },
				body: {
					en: "The key stays dim until the green oval closes, then it glows.",
					es: "La llave sigue apagada hasta que el óvalo verde se cierra; después brilla.",
				},
			},
		],
	},
];

export function solutionMarkup(groupId, optionId) {
	return SCENES[groupId][optionId]();
}
