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

function cell(level, column) {
	const name = level === "P" ? "Primary" : "Material";
	const key = level === "P" ? "primary" : "material";
	if (!LEVELS.includes(key)) throw new Error(`Bad matrix level ${level}`);
	return `<td data-level="${key}" data-col="${column}"><span class="ln-dotmark" aria-hidden="true"></span>${name}</td>`;
}

function priorityMatrix() {
	const head = ["Industry", ...PRIORITY_COLUMNS].map((label) => `<th scope="col">${label}</th>`).join("");
	const rows = PRIORITY_ROWS.map(([label, ...levels]) => {
		const cells = levels.map((level, index) => cell(level, PRIORITY_COLUMNS[index])).join("");
		return `<tr><th scope="row">${label}</th>${cells}</tr>`;
	}).join("");
	return `
<figure class="ln-fig" id="where-rsa-break-matters">
	<figcaption class="ln-fig__cap">
		<span class="ln-fig__kicker">Review priorities</span>
		<span class="ln-fig__title">Where would an RSA-2048 break matter most?</span>
		<span class="ln-fig__sub">Potential consequences when affected keys sit on a relevant security path</span>
	</figcaption>
	<div class="ln-matrixwrap">
		<table class="ln-matrix">
			<thead><tr>${head}</tr></thead>
			<tbody>${rows}</tbody>
		</table>
	</div>
	<ul class="ln-legend">
		<li><span class="ln-dotmark ln-dotmark--primary" aria-hidden="true"></span> Primary: central review priority</li>
		<li><span class="ln-dotmark ln-dotmark--material" aria-hidden="true"></span> Material: significant but secondary</li>
	</ul>
	<p class="ln-fig__note">Illustrative review priorities if affected RSA-2048 keys sit on relevant security paths. Primary and material concerns describe editorial emphasis, not measured prevalence, likelihood, or a universal ranking of industries.</p>
</figure>`;
}

const ROLES_ALT =
	"An RSA-specific break follows the affected key's role. Exposure still requires the relevant ciphertext or a usable forgery path. Independent primitives and earlier ephemeral sessions are not defeated solely by recovering an RSA authentication key.";

function rolesDiagram() {
	return `
<figure class="ln-fig" id="follow-the-rsa-key">
	<figcaption class="ln-fig__cap">
		<span class="ln-fig__kicker">Key roles</span>
		<span class="ln-fig__title">Follow the affected RSA key to its role</span>
		<span class="ln-fig__sub">Different roles create different routes to compromise</span>
	</figcaption>
	<div class="ln-diagram">
		<svg viewBox="0 0 1200 1020" role="img" aria-labelledby="d2-title d2-desc">
			<title id="d2-title">Follow the affected RSA key to its role</title>
			<desc id="d2-desc">${ROLES_ALT}</desc>
			<defs>
				<filter id="ln-card-shadow" x="-20%" y="-20%" width="140%" height="150%">
					<feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#24105a" flood-opacity="0.06"/>
				</filter>
			</defs>
			<rect x="220" y="16" width="760" height="64" rx="14" fill="#0d0b4a"/>
			<text x="600" y="55" text-anchor="middle" fill="#ffffff" font-family="Sora, Inter, sans-serif" font-size="22" font-weight="600">Affected RSA-2048 private key recovered</text>
			<path d="M600 80 V114 H304 V140 M600 114 H900 V140" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
			<path d="M298 134 L304 146 L310 134 M894 134 L900 146 L906 134" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

			<g filter="url(#ln-card-shadow)">
				<rect x="24" y="148" width="556" height="500" rx="16" fill="#ffffff" stroke="#6a2cf5" stroke-opacity="0.28" stroke-width="1"/>
			</g>
			<rect x="40" y="172" width="4" height="452" rx="2" fill="#6a2cf5"/>
			${columnNodes(52, "#6a2cf5", {
				role: "RSA decryption role",
				impact: ["Recover the protected secret or wrapped data key", "Then read stored data or legacy RSA-transport sessions"],
				pre: ["Requires captured ciphertext and its protocol context"],
			})}

			<g filter="url(#ln-card-shadow)">
				<rect x="620" y="148" width="556" height="500" rx="16" fill="#ffffff" stroke="#b98cf0" stroke-opacity="0.9" stroke-width="1"/>
			</g>
			<rect x="636" y="172" width="4" height="452" rx="2" fill="#b98cf0"/>
			${columnNodes(648, "#7a45b8", {
				role: "RSA signing role",
				impact: [
					"Forge a signature accepted under that signing key",
					"Impersonate an accepted signer: a website, SSO issuer,",
					"API client, or software publisher.",
				],
				reach: "Reach: server key, identity provider, then CA or publisher.",
				pre: ["Requires a delivery path and", "continued verifier acceptance"],
			})}

			<text x="28" y="694" fill="#0d0b4a" font-family="Sora, Inter, sans-serif" font-size="20" font-weight="600">Separate mechanisms require their own analysis</text>
			${tile(28, 724, clockIcon(48, 746), "TOTP and hash functions", ["No direct break of the", "underlying primitive"])}
			${tile(416, 724, curveIcon(436, 746), "ECC credentials", ["No direct key recovery from", "an RSA-only break", "(still exposed to a future quantum attack)"])}
			${tile(804, 724, keyIcon(824, 746), "Earlier ephemeral sessions", ["RSA authentication-key recovery", "alone is insufficient"])}

			<rect x="28" y="900" width="1144" height="88" rx="18" fill="#efeaff"/>
			<text x="52" y="936" fill="#0d0b4a" font-family="Inter, sans-serif" font-size="16" font-weight="500">An RSA break does not break AES or ChaCha20-Poly1305, but data they protect</text>
			<text x="52" y="962" fill="#0d0b4a" font-family="Inter, sans-serif" font-size="16" font-weight="500">is readable if a surrounding layer exposes the key.</text>
		</svg>
	</div>
	<p class="ln-fig__note">${ROLES_ALT}</p>
</figure>`;
}

function columnNodes(x, accent, copy) {
	const impactLines = copy.impact
		.map((line, index) => `<text x="${x + 20}" y="${352 + index * 26}" fill="#2c2952" font-family="Inter, sans-serif" font-size="16" font-weight="500">${line}</text>`)
		.join("");
	const reach = copy.reach
		? `<text x="${x + 20}" y="438" fill="#45426a" font-family="Inter, sans-serif" font-size="14" font-weight="500">${copy.reach}</text>`
		: "";
	const preLines = copy.pre
		.map((line, index) => `<text x="${x + 20}" y="${568 + index * 26}" fill="#2c2952" font-family="Inter, sans-serif" font-size="16" font-weight="500">${line}</text>`)
		.join("");
	const mid = x + 252;
	return `
			<rect x="${x}" y="168" width="504" height="92" rx="12" fill="#f6f4fc"/>
			<text x="${x + 20}" y="198" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="12" font-weight="600" letter-spacing="1.4">ROLE</text>
			<text x="${x + 20}" y="230" fill="#0d0b4a" font-family="Sora, Inter, sans-serif" font-size="20" font-weight="600">${copy.role}</text>
			<path d="M${mid} 268 V288" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>
			<path d="M${mid - 6} 282 L${mid} 292 L${mid + 6} 282" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
			<rect x="${x}" y="292" width="504" height="176" rx="12" fill="#f6f4fc"/>
			<text x="${x + 20}" y="322" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="12" font-weight="600" letter-spacing="1.4">IMPACT</text>
			${impactLines}
			${reach}
			<path d="M${mid} 476 V496" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>
			<path d="M${mid - 6} 490 L${mid} 500 L${mid + 6} 490" fill="none" stroke="#0d0b4a" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
			<rect x="${x}" y="500" width="504" height="124" rx="12" fill="#f6f4fc"/>
			<text x="${x + 20}" y="530" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="12" font-weight="600" letter-spacing="1.4">PRECONDITION</text>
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

const FIGURES = {
	"priority-matrix": priorityMatrix,
	"key-roles": rolesDiagram,
};

export function articleFigure(id) {
	const render = FIGURES[id];
	if (!render) throw new Error(`Unknown article figure: ${id}`);
	return render();
}
