/** Final loops for the Variant A solution cards, also shown on the proposals page. */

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

export const SOLUTION_FINALS = [
	{
		id: "digitalId",
		title: { en: "Digital ID", es: "Identidad digital" },
		body: {
			en: "A QR is scanned, the card flips to a face scan, then flips again to a masked ID.",
			es: "Se escanea un QR, la tarjeta gira a un escaneo facial y luego a una identidad enmascarada.",
		},
	},
	{
		id: "ciam",
		title: { en: "Customer IAM", es: "IAM de clientes" },
		body: {
			en: "The face is scanned, then a badge reads Access granted.",
			es: "Se escanea el rostro y después aparece Acceso concedido.",
		},
	},
	{
		id: "data",
		title: { en: "Data protection", es: "Protección de datos" },
		body: {
			en: "The face scan runs first. The lock opens only after the green oval closes.",
			es: "El escaneo facial va primero. El candado se abre solo cuando el óvalo verde se cierra.",
		},
	},
];
