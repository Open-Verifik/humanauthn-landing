const esc = (value) =>
	String(value)
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

const MARK = `<span class="va-logo__text">Human<span class="va-logo__lambda">Λ</span>uthn</span>`;

const COPY = {
	en: {
		lead: "Why choose",
		sub: "Stop malicious internet traffic before it breaks in your system",
		clean: "Only humans get through",
		blocked: "Blocked",
		sr: "HumanAuthn stops deepfakes, presentation attacks, phishing, account takeover, synthetic sign-ups, SIM swap, and breaches of stored face templates or passwords. A live person can pass, and no face is stored.",
		attacks: [
			{ tag: "High", tone: "high", title: "Deepfake", body: "Virtual camera and face-swap video pointed at the check." },
			{ tag: "High", tone: "high", title: "Presentation attack", body: "A mask, printed photo, or screen replay held to the camera." },
			{ tag: "High", tone: "high", title: "Phishing", body: "A stolen one-time code forwarded from a fake login page." },
			{ tag: "High", tone: "high", title: "Account takeover", body: "Credential stuffing with reused passwords at sign-in." },
			{ tag: "Medium", tone: "med", title: "Synthetic identity", body: "A bot sign-up using a generated identity and a spoofed camera." },
			{ tag: "High", tone: "high", title: "SIM swap", body: "MFA fatigue after a SIM swap, pushing approve prompts." },
			{ tag: "Critical", tone: "crit", title: "Stored biometrics", body: "Stolen face templates or password hashes from a stored database." },
		],
		humans: [
			"HumanID verified · live person · no face stored",
			"HumanID verified · liveness passed · 1:1 match",
			"HumanID verified · person present · nothing retained",
		],
	},
	es: {
		lead: "Por qué elegir",
		sub: "Detén el tráfico malicioso de internet antes de que irrumpa en tu sistema",
		clean: "Solo pasan humanos",
		blocked: "Bloqueado",
		sr: "HumanAuthn frena deepfakes, ataques de presentación, phishing, toma de cuentas, altas sintéticas, SIM swap y brechas de plantillas faciales o contraseñas guardadas. Pasa una persona en vivo y no se guarda ningún rostro.",
		attacks: [
			{ tag: "Alta", tone: "high", title: "Deepfake", body: "Cámara virtual e intercambio de rostro contra la verificación." },
			{ tag: "Alta", tone: "high", title: "Ataque de presentación", body: "Máscara, foto impresa o repetición de pantalla frente a la cámara." },
			{ tag: "Alta", tone: "high", title: "Phishing", body: "Código de un solo uso robado y reenviado desde un login falso." },
			{ tag: "Alta", tone: "high", title: "Toma de cuenta", body: "Relleno de credenciales con contraseñas reutilizadas." },
			{ tag: "Media", tone: "med", title: "Identidad sintética", body: "Alta de un bot con una identidad generada y una cámara falsa." },
			{ tag: "Alta", tone: "high", title: "SIM swap", body: "Fatiga de MFA tras un SIM swap, con avisos de aprobación." },
			{ tag: "Crítica", tone: "crit", title: "Biometría almacenada", body: "Plantillas faciales o hashes de contraseñas robados de una base guardada." },
		],
		humans: [
			"HumanID verificado · persona en vivo · sin rostro guardado",
			"HumanID verificado · prueba de vida · coincidencia 1:1",
			"HumanID verificado · persona presente · nada se conserva",
		],
	},
};

export function whyChoose(lang) {
	const t = COPY[lang] || COPY.en;
	const cards = t.attacks
		.map(
			(item, i) => `
			<article class="wc-card" style="--i:${i};--lane:${i % 4}">
				<span class="wc-tag wc-tag--${item.tone}">${esc(item.tag)}</span>
				<strong>${esc(item.title)}</strong>
				<p>${esc(item.body)}</p>
			</article>`,
		)
		.join("");
	const chips = t.attacks
		.map((_, i) => `<span class="wc-blocked" style="--i:${i};--lane:${i % 4}">${esc(t.blocked)}</span>`)
		.join("");
	const humans = t.humans
		.map((line, i) => `<p class="wc-human" style="--i:${i}"><span aria-hidden="true">✓</span> ${esc(line)}</p>`)
		.join("");
	return `
	<section class="wc" id="why-choose" aria-labelledby="wc-title">
		<div class="va-container">
			<h2 class="wc-title" id="wc-title">
				<span class="wc-title__lead">${esc(t.lead)}</span>
				<span class="va-logo va-logo--play wc-mark">${MARK}</span>
			</h2>
			<p class="wc-sub">${esc(t.sub)}</p>
			<p class="wc-sr">${esc(t.sr)}</p>
			<div class="wc-board">
				<div class="wc-chaos" aria-hidden="true">
					<div class="wc-cards">${cards}</div>
					<div class="wc-blocks">${chips}</div>
				</div>
				<div class="wc-gate" aria-hidden="true"></div>
				<div class="wc-clean">
					<h3>${esc(t.clean)}</h3>
					<div class="wc-humans">${humans}</div>
				</div>
			</div>
		</div>
	</section>`;
}
