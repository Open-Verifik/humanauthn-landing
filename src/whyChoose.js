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
		clean: "Only verified users get through",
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
		humans: ["liveness passed", "access granted", "real human", "same human", "human present"],
	},
	es: {
		lead: "Por qué elegir",
		sub: "Detén el tráfico malicioso de internet antes de que irrumpa en tu sistema",
		clean: "Solo pasan usuarios verificados",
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
		humans: ["prueba de vida superada", "acceso concedido", "humano real", "mismo humano", "humano presente"],
	},
};

function highway() {
	const count = 104;
	let bars = "";
	for (let i = 0; i < count; i++) {
		const n = Math.sin(i * 127.1 + 3.1) * 43758.5453;
		const noise = n - Math.floor(n);
		const level = Math.max(
			0.34,
			Math.min(1, 0.28 + noise * 0.7 + 0.2 * Math.sin(i * 0.62) + 0.14 * Math.sin(i * 0.21 + 0.7)),
		);
		bars += `<span style="--h:${level.toFixed(3)}"></span>`;
	}
	return `<div class="wc-highway" aria-hidden="true"><div class="wc-hwy">${bars}${bars}</div></div>`;
}

export function whyChoose(lang) {
	const t = COPY[lang] || COPY.en;
	const lanes = t.attacks
		.map((item, i) => {
			const lane = i % 4;
			const slot = Math.floor(i / 4);
			const shift = lane >= 2 ? "132px" : "0px";
			// Own cruise speed and a phase offset so the lanes never form a column.
			// The second card in a lane is half a cycle behind, after the first has cleared.
			const solo = slot === 0 && i + 4 >= t.attacks.length;
			const dur = solo ? 14 : [16, 22, 18, 25][lane];
			const phase = ([0.05, 0.22, 0.34, 0.46][lane] + slot * 0.5) % 1;
			const rest = [0.06, 0.55, 0.22, 0.82][lane];
			const mobileDur = i % 2 === 0 ? 18 : 21;
			const mobilePhase = i % 2 === 0 ? (i / 2) * 0.25 : 0.12 + ((i - 1) / 2) * (1 / 3);
			return `
			<div class="wc-lane${solo ? " wc-lane--solo" : ""}" style="--i:${i};--lane:${lane};--slot:${slot};--shift:${shift};--dur:${dur}s;--delay:${-(phase * dur).toFixed(3)}s;--rest:${rest};--m-dur:${mobileDur}s;--m-delay:${-(mobilePhase * mobileDur).toFixed(3)}s">
				<article class="wc-card">
					<div class="wc-card__top">
						<strong>${esc(item.title)}</strong>
						<span class="wc-tag wc-tag--${item.tone}">${esc(item.tag)}</span>
					</div>
					<p>${esc(item.body)}</p>
				</article>
				<span class="wc-blocked">${esc(t.blocked)}</span>
			</div>`;
		})
		.join("");
	const humans = t.humans
		.map((line, i) => `<p class="wc-human" style="--i:${i}"><span aria-hidden="true">✓</span> HumanID · ${esc(line)}</p>`)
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
				<div class="wc-chaos" aria-hidden="true">${highway()}${lanes}</div>
				<div class="wc-gate" aria-hidden="true"></div>
				<div class="wc-clean">
					<h3>${esc(t.clean)}</h3>
					<div class="wc-rule" aria-hidden="true"></div>
					<div class="wc-humans">${humans}</div>
				</div>
			</div>
		</div>
	</section>`;
}
