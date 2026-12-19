import { COPY_B } from "../../copyB.js";
import { LINKS } from "../../i18n.js";
import { IA, esc, footer, nav } from "../../pageA.js";
import { breadcrumbList, pageGraph, websiteRef } from "../../seo/schema.js";

const PAGE = "https://humanauthn.com/es/products/passwordless-login/";
const PAGE_EN = "https://humanauthn.com/products/passwordless-login/";
const DEMO = "/es/book-meeting/";
const TITLE = "Solución de autenticación sin contraseña | HumanAuthn";
const DESCRIPTION =
	"Autenticación sin contraseña que comprueba al cliente, no al dispositivo. Passkey más una verificación facial en vivo, sin rostro almacenado. Solicita una demo.";

const FAQ = [
	{
		q: "¿Qué es la autenticación sin contraseña?",
		a: "Permite que las personas ingresen sin una contraseña. Con HumanAuthn, una passkey más una verificación facial en vivo reconstruyen una clave criptográfica que solo la persona registrada puede abrir, y el rostro nunca se almacena.",
	},
	{
		q: "¿El inicio de sesión sin contraseña es más seguro que las contraseñas?",
		a: "Sí. No hay una contraseña que se pueda suplantar ni filtrar, y la coincidencia facial 1:1 de HumanAuthn con prueba de vida significa que un dispositivo o una passkey robados no bastan para entrar.",
	},
	{
		q: "¿Los clientes necesitan hardware especial?",
		a: "No. Funciona cualquier teléfono, tableta o laptop con cámara.",
	},
	{
		q: "¿HumanAuthn reemplaza las passkeys?",
		a: "No. Funciona con ellas. La passkey demuestra el dispositivo y la verificación facial demuestra a la persona.",
	},
	{
		q: "¿Cómo comprueba HumanAuthn los rostros sin almacenarlos?",
		a: "En el registro, un rostro en vivo se combina con datos aleatorios en un token protegido y luego el rostro se descarta. Al ingresar, solo ese mismo rostro en vivo puede reconstruir la clave.",
	},
	{
		q: "¿Qué pasa si un cliente pierde su teléfono?",
		a: "Ingresa en un dispositivo nuevo con su rostro y conserva su cuenta. La identidad está ligada a la persona, no al teléfono.",
	},
];

const GAPS = [
	["Contraseñas robadas", "El phishing y las filtraciones convierten una contraseña en muchas cuentas vulneradas.", "Nada que robar", "No hay contraseñas que se puedan suplantar, reutilizar ni filtrar."],
	["Códigos interceptados", "Otra persona puede reenviar o leer los códigos de SMS y de correo.", "Nada que interceptar", "Una passkey y un rostro en vivo reemplazan los códigos de un solo uso."],
	["Dispositivos compartidos", "Las passkeys y la biometría del teléfono dejan entrar a cualquiera que pueda desbloquear el dispositivo.", "Se comprueba a la persona", "Solo el rostro en vivo del cliente registrado completa el ingreso."],
];

const STEPS = [
	["Registrar", "Los clientes se toman una selfie en vivo. Se convierte en un token protegido y el rostro se descarta."],
	["Ingresar", "Una passkey más una coincidencia facial 1:1 con prueba de vida confirma al cliente registrado."],
	["Recibir el resultado", "Tu aplicación recibe un sí o un no por SAML u OpenID Connect."],
];

const DIFFERENT = [
	[IA.faceScan, "Tu rostro se convierte en la clave", "Una nueva implementación de fuzzy extractors reconstruye una clave a partir de un rostro en vivo, así que nunca se almacena una plantilla."],
	[IA.checkCircle, "Nada que filtrar", "Sin imágenes faciales, sin plantillas y sin base de datos biométrica."],
	[IA.user, "1:1, nunca una búsqueda de rostros", "Cada verificación compara un rostro en vivo con una identidad registrada."],
	[IA.hashLock, "Tokens revocables y no vinculables", "Los tokens no se pueden volver a convertir en un rostro ni vincular entre servicios, y se pueden reemitir en cualquier momento."],
];

const BENEFITS = [
	[IA.faceScan, "Verifica a la persona", "Una passkey robada o un teléfono prestado no pueden completar el ingreso."],
	[IA.phone, "Sin bloqueos en teléfonos nuevos", "Los clientes ingresan en un dispositivo nuevo con su rostro."],
	[IA.doc, "Menos tickets de soporte", "Sin restablecimientos de contraseña y sin llamadas para recuperar la cuenta."],
	[IA.passkey, "Funciona con passkeys", "Conserva tus passkeys actuales y agrega una comprobación de la persona."],
	[IA.browser, "Cualquier dispositivo con cámara", "Teléfono, tableta o laptop, en tu aplicación o en la web."],
];

const CHECKS = [
	"Sin contraseñas ni plantillas faciales almacenadas en ningún lugar",
	"Tokens faciales revocables que se pueden reemitir si un algoritmo se debilita",
	"Cifrado resistente a la computación cuántica, diseñado para resistir ataques de computadoras cuánticas",
];

const lineIcon = (body) =>
	`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const INDUSTRIES = [
	[
		lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
		"Banca y fintech",
		"Detén la toma de cuentas y confirma al titular antes de transferencias y pagos.",
	],
	[
		lineIcon('<rect x="3" y="6.5" width="18" height="12" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>'),
		"Cripto y Web3",
		"Permite que los usuarios ingresen y recuperen billeteras con un escaneo facial en lugar de una frase semilla.",
	],
	[
		lineIcon('<path d="M6.5 8h11l-.8 11.5H7.3L6.5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
		"Comercio electrónico y marketplaces",
		"Mantén las cuentas de compradores y vendedores en las manos correctas, sin restablecer contraseñas.",
	],
	[
		lineIcon('<path d="M7.5 17.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .1 5.8z"/>'),
		"SaaS y servicios en línea",
		"Evita que se compartan las cuentas y asegúrate de que quien ingresa es el titular.",
	],
];

const arrow = `<svg class="pp-gap__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 9.5L12 15l5.5-5.5"/></svg>`;
const sparkle = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></svg>`;

function mockHead(title) {
	return `<div class="vb-mock__head"><span class="vb-mock__brand">${sparkle}${esc(title)}</span><span class="vb-mock__dot"></span></div>`;
}

function mockStatus(label) {
	return `<p class="vb-mock__status">${IA.checkCircle}${esc(label)}</p>`;
}

function mockFields(labels) {
	return `<ul class="vb-mock__fields">${labels.map((label) => `<li><span class="vb-mock__ok">${IA.check}</span>${esc(label)}</li>`).join("")}</ul>`;
}

const STEP_MOCKS = [
	`<div class="vb-mock">${mockHead("Humanauthn")}<div class="vb-mock__person"><img src="/img/avatar-man.webp" alt="" width="44" height="44" /><div><i></i><i></i><i></i></div></div>${mockStatus("Token facial creado")}</div>`,
	`<div class="vb-mock">${mockHead("Ingresar")}${mockFields(["Passkey verificada", "Prueba de vida confirmada"])}${mockStatus("Coincidencia facial 1:1")}</div>`,
	`<div class="vb-mock vb-mock--welcome"><img src="/img/avatar-welcome.webp" alt="" width="52" height="52" /><strong>${esc("Bienvenido")}</strong><span>${esc("Verificado: sí")}</span><span>${esc("SAML / OpenID Connect")}</span>${mockStatus("Acceso concedido")}</div>`,
];

function button(className, href, label, { external = false } = {}) {
	const attrs = external ? ' target="_blank" rel="noopener"' : "";
	return `<a class="va-btn ${className}" href="${esc(href)}"${attrs}>${esc(label)} ${IA.circleChevron}</a>`;
}

function rows(items) {
	return items
		.map(
			([icon, title, body]) => `
			<div class="vb-row" tabindex="0">
				<span class="vb-row__icon">${icon}</span>
				<div><strong>${esc(title)}</strong><span>${esc(body)}</span></div>
			</div>`,
		)
		.join("");
}

function jsonLd() {
	return pageGraph([
		breadcrumbList([
			{ name: "Inicio", url: "https://humanauthn.com/es/" },
			{ name: "Solución de autenticación sin contraseña", url: PAGE },
		]),
		{
			"@type": "WebPage",
			name: TITLE,
			description: DESCRIPTION,
			url: PAGE,
			inLanguage: "es",
			isPartOf: websiteRef(),
		},
		{
			"@type": "FAQPage",
			mainEntity: FAQ.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: { "@type": "Answer", text: item.a },
			})),
		},
	]);
}

function pageBody() {
	const t = COPY_B.es;
	const links = LINKS.es;
	const options = { logoHref: "/es/", hashBase: "/es/", current: "/es/products/passwordless-login/", playLogo: true, lang: "es" };
	return [
		nav(t, "es", links, { label: t.nav.cta, href: links.trial, track: "free_trial_nav" }, options),
		`<main class="vb">
			<section class="vb-hero">
				<div class="va-container vb-hero__inner">
					<h1 class="vb-hero__title">${esc("Solución de autenticación sin contraseña que verifica a la persona, no al teléfono")}</h1>
					<p class="va-hero__sub">${esc("Agrega HumanAuthn a tu aplicación o sitio web y permite que tus clientes ingresen con una passkey y una verificación facial en vivo. Sin contraseñas, sin códigos, sin datos faciales almacenados y con cifrado resistente a la computación cuántica integrado.")}</p>
					<div class="va-ctas">
						${button("va-btn--violet va-btn--lg", DEMO, "Solicitar una demo")}
						${button("va-btn--glass va-btn--lg", "#steps", "Mira cómo funciona")}
					</div>
				</div>
			</section>
			<section class="va-section pp-gaps">
				<div class="va-container">
					<div class="va-center">
						<h2 class="va-h2 va-h2--center">${esc("Por qué la mayoría de los inicios de sesión sin contraseña todavía se quedan cortos")}</h2>
						<p class="va-lead va-lead--center">${esc("Las passkeys detienen el phishing, pero solo demuestran que alguien puede desbloquear un dispositivo. Así cierra HumanAuthn cada brecha.")}</p>
					</div>
					<div class="va-grid3 pp-gaps__grid">
						${GAPS.map(
							([bad, badBody, good, goodBody]) => `
							<article class="pp-gap">
								<div class="pp-gap__top">
									<span class="pp-gap__chip">✕ LA BRECHA</span>
									<h3 class="pp-gap__struck">${esc(bad)}</h3>
									<p>${esc(badBody)}</p>
								</div>
								<span class="pp-gap__arrow" aria-hidden="true">${arrow}</span>
								<div class="pp-gap__bottom">
									<span class="pp-gap__chip pp-gap__chip--ha">✓ CON H/</span>
									<h3>${esc(good)}</h3>
									<p>${esc(goodBody)}</p>
								</div>
							</article>`,
						).join("")}
					</div>
				</div>
			</section>
			<section class="va-section" id="steps">
				<div class="va-container">
					<h2 class="va-h2">${esc("Inicio de sesión sin contraseña en tres pasos")}</h2>
					<p class="vb-body">${esc("Un flujo simple que tus clientes aprenden una sola vez.")}</p>
					<div class="va-grid3 vb-trio">
						${STEPS.map(
							([title, body], i) => `
							<article class="vb-trio__card">
								<div class="vb-trio__stage">${STEP_MOCKS[i]}</div>
								<span class="vb-tag">${esc(String(i + 1).padStart(2, "0"))}</span>
								<h3>${esc(title)}</h3>
								<p>${esc(body)}</p>
							</article>`,
						).join("")}
					</div>
					<div class="vb-mt">${button("va-btn--outline-dark", "#steps", "Mira cómo funciona")}</div>
				</div>
			</section>
			<section class="va-section" id="different">
				<div class="va-container vb-two pp-split">
					<div>
						<h2 class="va-h2">${esc("Por qué HumanAuthn es distinto")}</h2>
						<p class="vb-body">${esc("HumanAuthn convierte un rostro en vivo en una clave criptográfica. Compruebas a la persona real y nunca conservas su rostro.")}</p>
					</div>
					<div class="vb-panel pp-points">${rows(DIFFERENT)}</div>
				</div>
			</section>
			<section class="va-section va-section--tight" id="platform">
				<div class="va-container vb-two pp-split">
					<div>
						<h2 class="va-h2">${esc("Una plataforma de autenticación sin contraseña hecha para clientes")}</h2>
						<p class="vb-body">${esc("Más seguridad para ti. Un ingreso más simple para ellos.")}</p>
					</div>
					<div class="vb-panel pp-points">${rows(BENEFITS)}</div>
				</div>
			</section>
			<section class="vb-final">
				<div class="va-container va-center">
					<h2 class="vb-final__title">${esc("¿Todo listo para ver el inicio de sesión sin contraseña en tu propia aplicación?")}</h2>
					<p>${esc("Agenda una demo personalizada y mira cómo HumanAuthn encaja en tu flujo de ingreso.")}</p>
					${button("va-btn--violet va-btn--lg", DEMO, "Agenda una demo en vivo")}
				</div>
			</section>
			<section class="va-section">
				<div class="va-container vb-two">
					<div>
						<h2 class="va-h2">${esc("Inicio de sesión sin contraseña con cifrado resistente a la computación cuántica integrado")}</h2>
						<p class="vb-body">${esc("Se espera que las computadoras cuánticas rompan gran parte del cifrado actual, y los atacantes ya están guardando datos robados para descifrarlos después. HumanAuthn protege cada ingreso con un cifrado resistente a la computación cuántica, diseñado para resistirlas.")}</p>
						<div class="vb-mt">${button("va-btn--violet", DEMO, "Hablemos de seguridad cuántica")}</div>
					</div>
					<div class="vb-panel pp-checks">
						${CHECKS.map(
							(line) => `
							<div class="vb-row" tabindex="0">
								<span class="vb-row__icon">${IA.checkCircle}</span>
								<div><span>${esc(line)}</span></div>
							</div>`,
						).join("")}
					</div>
				</div>
			</section>
			<section class="vb-products" id="industries">
				<div class="va-container">
					<div class="va-center">
						<h2 class="va-h2 va-h2--light vb-products__title">${esc("Inicio de sesión sin contraseña para negocios donde cada ingreso importa")}</h2>
						<p class="va-lead va-lead--light va-lead--center">${esc("Agrega HumanAuthn para darles a tus clientes un ingreso más rápido y más seguro en cualquier aplicación o sitio web.")}</p>
					</div>
					<div class="va-grid2 vb-products__grid">
						${INDUSTRIES.map(
							([icon, title, body]) => `
							<article class="vb-product">
								<span class="pp-industry-icon">${icon}</span>
								<h3>${esc(title)}</h3>
								<p>${esc(body)}</p>
							</article>`,
						).join("")}
					</div>
				</div>
			</section>
			<section class="va-section">
				<div class="va-container">
					<div class="vb-panel pp-proof">
						<h2 class="va-h2">${esc("Ya verifica a personas reales en producción")}</h2>
						<p class="vb-body">${esc("Zelf usa HumanAuthn para que los usuarios ingresen y recuperen el acceso con un escaneo facial en lugar de una frase semilla.")}</p>
						<div class="vb-mt">${button("va-btn--outline-dark", "https://zelf.world", "Lee la historia de Zelf", { external: true })}</div>
					</div>
				</div>
			</section>
			<section class="va-section va-section--tight" id="faq">
				<div class="va-container">
					<h2 class="va-h2">${esc("Preguntas frecuentes")}</h2>
					<div class="va-faq">
						${FAQ.map((item, i) => {
							const open = i === 0;
							return `
							<details class="va-faq__item"${open ? " open" : ""}>
								<summary aria-expanded="${open ? "true" : "false"}"><span class="va-faq__n">${String(i + 1).padStart(2, "0")}.</span><span class="va-faq__q">${esc(item.q)}</span><span class="va-faq__i va-faq__i--open">${IA.minus}</span><span class="va-faq__i va-faq__i--closed">${IA.plus}</span></summary>
								<p>${esc(item.a)}</p>
							</details>`;
						}).join("")}
					</div>
				</div>
			</section>
			<section class="vb-final">
				<div class="va-container va-center">
					<h2 class="vb-final__title">${esc("Deja de verificar dispositivos. Empieza a verificar personas.")}</h2>
					<p>${esc("Mira el inicio de sesión sin contraseña de HumanAuthn en tu propio flujo de ingreso.")}</p>
					${button("va-btn--violet va-btn--lg", DEMO, "Solicitar una demo")}
				</div>
			</section>
		</main>`,
		footer(t, links, options),
	].join("");
}

export function passwordlessDocumentEs() {
	return `<!doctype html>
<html lang="es">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(TITLE)}</title>
	<meta name="description" content="${esc(DESCRIPTION)}" />
	<link rel="canonical" href="${PAGE}" />
	<link rel="alternate" hreflang="en" href="${PAGE_EN}" />
	<link rel="alternate" hreflang="es" href="${PAGE}" />
	<link rel="alternate" hreflang="x-default" href="${PAGE_EN}" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#0b0a24" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="HumanAuthn" />
	<meta property="og:url" content="${PAGE}" />
	<meta property="og:title" content="${esc(TITLE)}" />
	<meta property="og:description" content="${esc(DESCRIPTION)}" />
	<meta property="og:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:type" content="image/png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@humanauthn" />
	<meta name="twitter:title" content="${esc(TITLE)}" />
	<meta name="twitter:description" content="${esc(DESCRIPTION)}" />
	<meta name="twitter:image" content="https://humanauthn.com/og/og-humanauthn.png" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap" rel="stylesheet" />
	<link rel="stylesheet" href="/src/products/passwordless.css" />
	<script type="application/ld+json">${jsonLd()}</script>
</head>
<body class="va page-product">
	${pageBody()}
	<script type="module" src="/src/products/passwordless.js"></script>
</body>
</html>
`;
}
