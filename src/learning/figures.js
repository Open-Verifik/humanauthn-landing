/** Article figures. D1 is a responsive table. D2 is a 1200px SVG diagram. */

const LEVELS = ["primary", "material"];

const PRIORITY_COLUMNS = ["Financial fraud", "Confidential information", "Identity and software trust", "Operational continuity"];

/** Rows match the §6.1 subheadings. P = primary review priority, M = material. */
const PRIORITY_ROWS = [
	["Banking, open banking, and payments", "P", "P", "P", "P"],
	["Ecommerce and payment services", "P", "M", "P", "M"],
	["Cloud platforms, SaaS, and enterprise identity", "M", "P", "P", "P"],
	["Software vendors, device manufacturers, and managed service providers", "M", "M", "P", "P"],
	["Healthcare and life sciences", "M", "P", "P", "P"],
	["Government, defense, and public services", "M", "P", "P", "P"],
	["Critical infrastructure, telecommunications, and industrial operations", "M", "M", "P", "P"],
	["Legal, professional services, and research organizations", "M", "P", "P", "M"],
];

const COPY = {
	en: {
		columns: PRIORITY_COLUMNS,
		rows: PRIORITY_ROWS,
		primary: "Primary",
		material: "Material",
		industry: "Industry",
		kicker: "Review priorities",
		title: "Where would an RSA-2048 break matter most?",
		sub: "Potential consequences when affected keys sit on a relevant security path",
		legendPrimary: "Primary: central review priority",
		legendMaterial: "Material: significant but secondary",
		matrixNote:
			"Illustrative review priorities if affected RSA-2048 keys sit on relevant security paths. Primary and material concerns describe editorial emphasis, not measured prevalence, likelihood, or a universal ranking of industries.",
		rolesAlt:
			"An RSA-specific break follows the affected key's role. Exposure still requires the relevant ciphertext or a usable forgery path. Independent primitives and earlier ephemeral sessions are not defeated solely by recovering an RSA authentication key.",
		rolesKicker: "Key roles",
		rolesTitle: "Follow the affected RSA key to its role",
		rolesSub: "Different roles create different routes to compromise",
		recovered: "Affected RSA-2048 private key recovered",
		roleLabel: "ROLE",
		impactLabel: "IMPACT",
		preLabel: "PRECONDITION",
		decrypt: {
			role: "RSA decryption role",
			impact: ["Recover the protected secret or wrapped data key", "Then read stored data or legacy RSA-transport sessions"],
			pre: ["Requires captured ciphertext and its protocol context"],
		},
		sign: {
			role: "RSA signing role",
			impact: [
				"Forge a signature accepted under that signing key",
				"Impersonate an accepted signer: a website, SSO issuer,",
				"API client, or software publisher.",
			],
			reach: "Reach: server key, identity provider, then CA or publisher.",
			pre: ["Requires a delivery path and", "continued verifier acceptance"],
		},
		separate: "Separate mechanisms require their own analysis",
		totpTitle: "TOTP and hash functions",
		totp: ["No direct break of the", "underlying primitive"],
		eccTitle: "ECC credentials",
		ecc: ["No direct key recovery from", "an RSA-only break", "(still exposed to a future quantum attack)"],
		ephemeralTitle: "Earlier ephemeral sessions",
		ephemeral: ["RSA authentication-key recovery", "alone is insufficient"],
		footer1: "An RSA break does not break AES or ChaCha20-Poly1305, but data they protect",
		footer2: "is readable if a surrounding layer exposes the key.",
	},
	es: {
		columns: ["Fraude financiero", "Información confidencial", "Identidad y confianza del software", "Continuidad operativa"],
		rows: [
			["Banca, banca abierta y pagos", "P", "P", "P", "P"],
			["Comercio y servicios de pago", "P", "M", "P", "M"],
			["Nube, SaaS e identidad empresarial", "M", "P", "P", "P"],
			["Software, fabricantes y servicios gestionados", "M", "M", "P", "P"],
			["Salud y ciencias de la vida", "M", "P", "P", "P"],
			["Gobierno, defensa y servicios públicos", "M", "P", "P", "P"],
			["Infraestructura crítica, telecom e industria", "M", "M", "P", "P"],
			["Servicios legales, profesionales e investigación", "M", "P", "P", "M"],
		],
		primary: "Principal",
		material: "Material",
		industry: "Sector",
		kicker: "Prioridades de revisión",
		title: "¿Dónde importaría más una ruptura de RSA-2048?",
		sub: "Consecuencias posibles si las claves afectadas están en una ruta de seguridad relevante",
		legendPrimary: "Principal: prioridad central de revisión",
		legendMaterial: "Material: importante, pero secundaria",
		matrixNote:
			"Prioridades ilustrativas si las claves RSA-2048 afectadas están en rutas de seguridad relevantes. Principal y material describen el énfasis editorial, no una prevalencia medida, una probabilidad ni un ranking universal de industrias.",
		rolesAlt:
			"Una ruptura específica de RSA sigue el rol de la clave afectada. La exposición sigue exigiendo el texto cifrado relevante o una vía usable de falsificación. Los primitivos independientes y las sesiones efímeras anteriores no caen solo por recuperar una clave RSA de autenticación.",
		rolesKicker: "Roles de la clave",
		rolesTitle: "Siga la clave RSA afectada hasta su rol",
		rolesSub: "Cada rol abre una ruta distinta de compromiso",
		recovered: "Clave privada RSA-2048 afectada, recuperada",
		roleLabel: "ROL",
		impactLabel: "IMPACTO",
		preLabel: "REQUISITO",
		decrypt: {
			role: "Rol de descifrado RSA",
			impact: ["Recuperar el secreto o la clave de datos", "y leer datos o sesiones RSA antiguas"],
			pre: ["Exige el texto cifrado y su contexto"],
		},
		sign: {
			role: "Rol de firma RSA",
			impact: ["Falsificar una firma aceptada con esa clave", "Suplantar un sitio, un emisor de SSO,", "un cliente de API o un publicador."],
			reach: "Alcance: servidor, IdP, luego CA o editor.",
			pre: ["Exige una vía de entrega y", "que el verificador la siga aceptando"],
		},
		separate: "Otros mecanismos exigen su propio análisis",
		totpTitle: "TOTP y funciones hash",
		totp: ["Sin ruptura directa del", "primitivo subyacente"],
		eccTitle: "Credenciales ECC",
		ecc: ["Sin recuperar la clave con", "una ruptura solo de RSA", "(sigue el riesgo cuántico futuro)"],
		ephemeralTitle: "Sesiones efímeras previas",
		ephemeral: ["Recuperar la clave RSA de", "autenticación no basta"],
		footer1: "Una ruptura de RSA no rompe AES ni ChaCha20-Poly1305,",
		footer2: "pero los datos se leen si otra capa expone la clave.",
	},
};

function cell(level, column, copy) {
	const name = level === "P" ? copy.primary : copy.material;
	const key = level === "P" ? "primary" : "material";
	if (!LEVELS.includes(key)) throw new Error(`Bad matrix level ${level}`);
	return `<td data-level="${key}" data-col="${column}"><span class="ln-dotmark" aria-hidden="true"></span>${name}</td>`;
}

function priorityMatrix(lang = "en") {
	const copy = COPY[lang] || COPY.en;
	const head = [copy.industry, ...copy.columns].map((label) => `<th scope="col">${label}</th>`).join("");
	const rows = copy.rows.map(([label, ...levels]) => {
		const cells = levels.map((level, index) => cell(level, copy.columns[index], copy)).join("");
		return `<tr><th scope="row">${label}</th>${cells}</tr>`;
	}).join("");
	return `
<figure class="ln-fig" id="where-rsa-break-matters">
	<figcaption class="ln-fig__cap">
		<span class="ln-fig__kicker">${copy.kicker}</span>
		<span class="ln-fig__title">${copy.title}</span>
		<span class="ln-fig__sub">${copy.sub}</span>
	</figcaption>
	<div class="ln-matrixwrap">
		<table class="ln-matrix">
			<thead><tr>${head}</tr></thead>
			<tbody>${rows}</tbody>
		</table>
	</div>
	<ul class="ln-legend">
		<li><span class="ln-dotmark ln-dotmark--primary" aria-hidden="true"></span> ${copy.legendPrimary}</li>
		<li><span class="ln-dotmark ln-dotmark--material" aria-hidden="true"></span> ${copy.legendMaterial}</li>
	</ul>
	<p class="ln-fig__note">${copy.matrixNote}</p>
</figure>`;
}

function rolesDiagram(lang = "en") {
	const copy = COPY[lang] || COPY.en;
	return `
<figure class="ln-fig" id="follow-the-rsa-key">
	<figcaption class="ln-fig__cap">
		<span class="ln-fig__kicker">${copy.rolesKicker}</span>
		<span class="ln-fig__title">${copy.rolesTitle}</span>
		<span class="ln-fig__sub">${copy.rolesSub}</span>
	</figcaption>
	<div class="ln-diagram">
		<svg viewBox="0 0 1200 1020" role="img" aria-labelledby="d2-title d2-desc">
			<title id="d2-title">${copy.rolesTitle}</title>
			<desc id="d2-desc">${copy.rolesAlt}</desc>
			<defs>
				<filter id="ln-card-shadow" x="-20%" y="-20%" width="140%" height="150%">
					<feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#24105a" flood-opacity="0.06"/>
				</filter>
			</defs>
			<rect x="220" y="16" width="760" height="64" rx="14" fill="#0d0b4a"/>
			<text x="600" y="55" text-anchor="middle" fill="#ffffff" font-family="Sora, Inter, sans-serif" font-size="22" font-weight="600">${copy.recovered}</text>
			<path d="M600 80 V114 H304 V140 M600 114 H900 V140" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
			<path d="M298 134 L304 146 L310 134 M894 134 L900 146 L906 134" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

			<g filter="url(#ln-card-shadow)">
				<rect x="24" y="148" width="556" height="500" rx="16" fill="#ffffff" stroke="#6a2cf5" stroke-opacity="0.28" stroke-width="1"/>
			</g>
			<rect x="40" y="172" width="4" height="452" rx="2" fill="#6a2cf5"/>
			${columnNodes(52, "#6a2cf5", copy.decrypt, copy)}

			<g filter="url(#ln-card-shadow)">
				<rect x="620" y="148" width="556" height="500" rx="16" fill="#ffffff" stroke="#b98cf0" stroke-opacity="0.9" stroke-width="1"/>
			</g>
			<rect x="636" y="172" width="4" height="452" rx="2" fill="#b98cf0"/>
			${columnNodes(648, "#7a45b8", copy.sign, copy)}

			<text x="28" y="694" fill="#0d0b4a" font-family="Sora, Inter, sans-serif" font-size="20" font-weight="600">${copy.separate}</text>
			${tile(28, 724, clockIcon(48, 746), copy.totpTitle, copy.totp)}
			${tile(416, 724, curveIcon(436, 746), copy.eccTitle, copy.ecc)}
			${tile(804, 724, keyIcon(824, 746), copy.ephemeralTitle, copy.ephemeral)}

			<rect x="28" y="900" width="1144" height="88" rx="18" fill="#efeaff"/>
			<text x="52" y="936" fill="#0d0b4a" font-family="Inter, sans-serif" font-size="16" font-weight="500">${copy.footer1}</text>
			<text x="52" y="962" fill="#0d0b4a" font-family="Inter, sans-serif" font-size="16" font-weight="500">${copy.footer2}</text>
		</svg>
	</div>
	<p class="ln-fig__note">${copy.rolesAlt}</p>
</figure>`;
}

function columnNodes(x, accent, role, labels) {
	const impactLines = role.impact
		.map((line, index) => `<text x="${x + 20}" y="${352 + index * 26}" fill="#2c2952" font-family="Inter, sans-serif" font-size="16" font-weight="500">${line}</text>`)
		.join("");
	const reach = role.reach
		? `<text x="${x + 20}" y="438" fill="#45426a" font-family="Inter, sans-serif" font-size="14" font-weight="500">${role.reach}</text>`
		: "";
	const preLines = role.pre
		.map((line, index) => `<text x="${x + 20}" y="${568 + index * 26}" fill="#2c2952" font-family="Inter, sans-serif" font-size="16" font-weight="500">${line}</text>`)
		.join("");
	const mid = x + 252;
	return `
			<rect x="${x}" y="168" width="504" height="92" rx="12" fill="#f6f4fc"/>
			<text x="${x + 20}" y="198" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="12" font-weight="600" letter-spacing="1.4">${labels.roleLabel}</text>
			<text x="${x + 20}" y="230" fill="#0d0b4a" font-family="Sora, Inter, sans-serif" font-size="20" font-weight="600">${role.role}</text>
			<path d="M${mid} 268 V288" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>
			<path d="M${mid - 6} 282 L${mid} 292 L${mid + 6} 282" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
			<rect x="${x}" y="292" width="504" height="176" rx="12" fill="#f6f4fc"/>
			<text x="${x + 20}" y="322" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="12" font-weight="600" letter-spacing="1.4">${labels.impactLabel}</text>
			${impactLines}
			${reach}
			<path d="M${mid} 476 V496" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>
			<path d="M${mid - 6} 490 L${mid} 500 L${mid + 6} 490" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
			<rect x="${x}" y="500" width="504" height="124" rx="12" fill="#f6f4fc"/>
			<text x="${x + 20}" y="530" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="12" font-weight="600" letter-spacing="1.4">${labels.preLabel}</text>
			${preLines}`;
}

function tile(x, y, icon, title, lines) {
	const body = lines
		.map((line, index) => `<text x="${x + 20}" y="${y + 78 + index * 22}" fill="#2c2952" font-family="Inter, sans-serif" font-size="14" font-weight="500">${line}</text>`)
		.join("");
	return `
			<rect x="${x}" y="${y}" width="368" height="148" rx="12" fill="#f6f4fc"/>
			${icon}
			<text x="${x + 56}" y="${y + 40}" fill="#0d0b4a" font-family="Sora, Inter, sans-serif" font-size="15" font-weight="600">${title}</text>
			${body}`;
}

function iconOpen(x, y) {
	return `<g transform="translate(${x} ${y})" fill="none" stroke="#6a2cf5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">`;
}

function clockIcon(x, y) {
	return `${iconOpen(x, y)}<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 2"/></g>`;
}

function curveIcon(x, y) {
	return `${iconOpen(x, y)}<path d="M3 17c2.2-9 6-12 9-12s6.8 3 9 12"/><path d="M3 17c2.4 3.2 5 4.6 9 4.6"/></g>`;
}

function keyIcon(x, y) {
	return `${iconOpen(x, y)}<circle cx="8" cy="14" r="3.2"/><path d="M10.8 12.4L18 6"/><path d="M15.2 6H19v2.8"/><path d="M13 19h2.4M17.6 19H20"/></g>`;
}

const FLOW = {
	en: [
		["1. Client", "Starts authorization with PKCE challenge"],
		["2. Identity provider", "Authenticates the user; applies policy"],
		["3. Client backend", "Receives the code; sends the verifier"],
		["4. Authorization server", "Validates the exchange; issues tokens"],
		["5. Client", "Presents the access token; adds proof if bound"],
		["6. API", "Validates the token; enforces access rules"],
	],
	es: [
		["1. Cliente", "Inicia la autorización con el desafío de PKCE"],
		["2. Proveedor de identidad", "Autentica al usuario; aplica la política"],
		["3. Backend del cliente", "Recibe el código; envía el verificador"],
		["4. Servidor de autorización", "Valida el intercambio; emite los tokens"],
		["5. Cliente", "Presenta el token de acceso; añade la prueba si está vinculado"],
		["6. API", "Valida el token; aplica las reglas de acceso"],
	],
};

function flowText(value) {
	return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function flowArrow(direction) {
	const rotate =
		direction === "left" ? ' transform="rotate(180 12 12)"' : direction === "down" ? ' transform="rotate(90 12 12)"' : direction === "up" ? ' transform="rotate(-90 12 12)"' : "";
	return `<svg class="ln-flow__svg" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path${rotate} d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="#0d0b4a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

const LIFECYCLE = {
	en: {
		enroll: ["Enrollment", "Establish the account; bind credentials"],
		auth: ["Authentication", "Validate required factor evidence"],
		session: ["Application session", "Enforce permissions and session policy"],
		replace: ["Authorized replacement", "Register replacement; remove old access"],
		recovery: ["Recovery", "Evaluate sufficient recovery evidence"],
		sensitive: ["Sensitive action", "Require fresh checks when policy calls for them"],
		lost: "Access lost",
		stepup: "Step-up required",
	},
	es: {
		enroll: ["Enrolamiento", "Establece la cuenta; vincula las credenciales"],
		auth: ["Autenticación", "Valida la evidencia de factores exigida"],
		session: ["Sesión de la aplicación", "Aplica los permisos y la política de sesión"],
		replace: ["Reemplazo autorizado", "Registra el reemplazo; retira el acceso anterior"],
		recovery: ["Recuperación", "Evalúa evidencia de recuperación suficiente"],
		sensitive: ["Acción sensible", "Exige controles recientes cuando la política lo pide"],
		lost: "Acceso perdido",
		stepup: "Se exige un refuerzo",
	},
};

function lifeStep(key, copy) {
	const [name, detail] = copy[key];
	return `<div class="ln-flow__step ln-life__step ln-life__step--${key}" role="listitem">
		<p class="ln-flow__name">${flowText(name)}</p>
		<p class="ln-flow__text">${flowText(detail)}</p>
	</div>`;
}

function lifeGo(id, direction, label = "") {
	const text = label ? `<span class="ln-life__label">${flowText(label)}</span>` : "";
	return `<span class="ln-life__go ln-life__go--${id} ln-life__go--${direction}">${text}${flowArrow(direction)}</span>`;
}

/** Account-lifecycle diagram for the MFA guide. */
function mfaLifecycle(lang = "en") {
	const copy = LIFECYCLE[lang] || LIFECYCLE.en;
	return `
<figure class="ln-fig ln-lifefig" id="figure-1">
	<div class="ln-life" role="list">
		${lifeStep("enroll", copy)}
		${lifeGo("to-auth", "right")}
		${lifeStep("auth", copy)}
		${lifeGo("to-session", "right")}
		${lifeStep("session", copy)}
		${lifeGo("stepup", "down", copy.stepup)}
		${lifeStep("sensitive", copy)}
		${lifeGo("lost", "down", copy.lost)}
		${lifeStep("recovery", copy)}
		${lifeGo("back", "left")}
		${lifeStep("replace", copy)}
		${lifeGo("up", "up")}
	</div>
</figure>`;
}

/** Six-step OpenID Connect authorization-code flow. Row 2 reads right to left. */
function oidcCodeFlow(lang = "en") {
	const steps = FLOW[lang] || FLOW.en;
	const arrows = [
		["12", "right"],
		["23", "right"],
		["34", "down"],
		["45", "left"],
		["56", "left"],
	];
	const parts = [];
	steps.forEach(([name, detail], index) => {
		parts.push(`<div class="ln-flow__step ln-flow__step--${index + 1}" role="listitem">
			<p class="ln-flow__name">${flowText(name)}</p>
			<p class="ln-flow__text">${flowText(detail)}</p>
		</div>`);
		if (arrows[index]) {
			const [id, direction] = arrows[index];
			parts.push(`<span class="ln-flow__go ln-flow__go--${id} ln-flow__go--${direction}">${flowArrow(direction)}</span>`);
		}
	});
	return `
<figure class="ln-fig ln-flowfig" id="figure-1">
	<div class="ln-flow" role="list">
		${parts.join("")}
	</div>
</figure>`;
}

const FIGURES = {
	"priority-matrix": priorityMatrix,
	"key-roles": rolesDiagram,
	"oidc-code-flow": oidcCodeFlow,
	"mfa-lifecycle": mfaLifecycle,
};

export function articleFigure(id, lang = "en") {
	const render = FIGURES[id];
	if (!render) throw new Error(`Unknown article figure: ${id}`);
	return render(lang === "es" ? "es" : "en");
}
