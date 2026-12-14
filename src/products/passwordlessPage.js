import { COPY_B } from "../copyB.js";
import { LINKS } from "../i18n.js";
import { IA, esc, footer, nav } from "../pageA.js";

const PAGE = "https://humanauthn.com/products/passwordless-login/";
const DEMO = "/en/book-meeting/";
const TITLE = "Passwordless Authentication Solution | HumanAuthn";
const DESCRIPTION =
	"A passwordless authentication solution that proves the customer, not the device. Passkey plus a live face check, no face stored, any device. Request a demo.";

const FAQ = [
	{
		q: "What is passwordless authentication?",
		a: "It lets people sign in without a password. With HumanAuthn, a passkey plus a live face check rebuilds a cryptographic key that only the enrolled person can unlock, and no face is ever stored.",
	},
	{
		q: "Is passwordless login more secure than passwords?",
		a: "Yes. There is no password to phish or leak, and HumanAuthn's 1:1 face match with liveness means a stolen device or passkey is not enough to get in.",
	},
	{
		q: "Do customers need special hardware?",
		a: "No. Any phone, tablet or laptop with a camera works.",
	},
	{
		q: "Does HumanAuthn replace passkeys?",
		a: "No. It works with them. The passkey proves the device and the face check proves the person.",
	},
	{
		q: "How does HumanAuthn check faces without storing them?",
		a: "At enrollment, a live face is combined with random data into a protected token, then the face is discarded. At login, only the same live face can rebuild the key.",
	},
	{
		q: "What if a customer loses their phone?",
		a: "They sign in on a new device with their face and keep their account. Identity is tied to the person, not the phone.",
	},
];

const GAPS = [
	["Stolen Passwords", "Phishing and data leaks turn one password into many breached accounts.", "Nothing to Steal", "No passwords to phish, reuse or leak."],
	["Intercepted Codes", "SMS and email codes can be forwarded or read by someone else.", "Nothing to Intercept", "A passkey and a live face replace one-time codes."],
	["Shared Devices", "Passkeys and phone biometrics let in anyone who can unlock the device.", "The Person Is Checked", "Only the enrolled customer's live face completes the login."],
];

const STEPS = [
	["Enroll", "Customers take one live selfie. It becomes a protected token and the face is discarded."],
	["Sign In", "A passkey plus a 1:1 face match with liveness confirms the enrolled customer."],
	["Get the Result", "Your app receives a yes or no over SAML or OpenID Connect."],
];

const DIFFERENT = [
	[IA.faceScan, "Your Face Becomes the Key", "A new implementation of fuzzy extractors rebuilds a key from a live face, so no template is ever stored."],
	[IA.checkCircle, "Nothing to Breach", "No face images, no templates and no biometric database."],
	[IA.user, "1:1, Never a Face Search", "Each check compares one live face with one enrolled identity."],
	[IA.hashLock, "Revocable, Unlinkable Tokens", "Tokens can't be turned back into a face or linked across services, and can be reissued anytime."],
];

const BENEFITS = [
	[IA.faceScan, "Verifies the Person", "A stolen passkey or a borrowed phone can't complete the login."],
	[IA.phone, "No Lockouts on New Phones", "Customers sign in on a new device with their face."],
	[IA.doc, "Fewer Support Tickets", "No password resets and no account recovery calls."],
	[IA.passkey, "Works With Passkeys", "Keep your existing passkeys and add a check of the person."],
	[IA.browser, "Any Device With a Camera", "Phone, tablet or laptop, in your app or on the web."],
];

const CHECKS = [
	"No passwords or face templates stored anywhere",
	"Revocable face tokens that can be reissued if an algorithm weakens",
	"Quantum-safe encryption built to withstand attacks from quantum computers",
];

const lineIcon = (body) =>
	`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const INDUSTRIES = [
	[
		lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
		"Banking and Fintech",
		"Stop account takeover and confirm the account owner before transfers and payments.",
	],
	[
		lineIcon('<rect x="3" y="6.5" width="18" height="12" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>'),
		"Crypto and Web3",
		"Let users sign in and recover wallets with a face scan instead of a seed phrase.",
	],
	[
		lineIcon('<path d="M6.5 8h11l-.8 11.5H7.3L6.5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
		"E-commerce and Marketplaces",
		"Keep buyer and seller accounts in the right hands, with no password resets.",
	],
	[
		lineIcon('<path d="M7.5 17.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .1 5.8z"/>'),
		"SaaS and Online Services",
		"Stop account sharing and make sure the account owner is the one signing in.",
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

const chipIcon = (body) =>
	`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const DIFFERENT_MOCKS = [
	`<div class="vb-mock">${mockHead("Face key")}<div class="vb-mock__person"><img src="/img/avatar-man.webp" alt="" width="44" height="44" /><div><i></i><i></i><i></i></div></div>${mockStatus("Token rebuilt")}</div>`,
	`<div class="vb-mock">${mockHead("Vault")}${mockStatus("0 face templates stored")}</div>`,
	`<div class="vb-mock">${mockHead("1:1 match")}<div class="vb-mock__person"><img src="/img/avatar-man.webp" alt="" width="44" height="44" /><img src="/img/avatar-welcome.webp" alt="" width="44" height="44" /></div>${mockStatus("One enrolled ID")}</div>`,
	`<div class="vb-mock">${mockHead("Token")}${mockFields(["Reissue"])}${mockStatus("Unlinkable across services")}</div>`,
];

const PLATFORM_MOCK = `<div class="vb-trio__stage pp-illust">
	<div class="vb-mock">${mockHead("Sign in")}${mockFields(["Passkey", "Face match"])}${mockStatus("Signed in, no reset needed")}</div>
	<div class="vb-chips">
		<span class="vb-chip">${chipIcon('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>')}Phone</span>
		<span class="vb-chip">${chipIcon('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M10 18h4"/>')}Tablet</span>
		<span class="vb-chip">${chipIcon('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20h8M12 17v3"/>')}Laptop</span>
	</div>
</div>`;

const STEP_MOCKS = [
	`<div class="vb-mock">${mockHead("Humanauthn")}<div class="vb-mock__person"><img src="/img/avatar-man.webp" alt="" width="44" height="44" /><div><i></i><i></i><i></i></div></div>${mockStatus("Face token created")}</div>`,
	`<div class="vb-mock">${mockHead("Sign in")}${mockFields(["Passkey verified", "Liveness confirmed"])}${mockStatus("1:1 face match")}</div>`,
	`<div class="vb-mock vb-mock--welcome"><img src="/img/avatar-welcome.webp" alt="" width="52" height="52" /><strong>${esc("Welcome")}</strong><span>${esc("Verified: yes")}</span><span>${esc("SAML / OpenID Connect")}</span>${mockStatus("Access granted")}</div>`,
];

function button(className, href, label, { external = false } = {}) {
	const attrs = external ? ' target="_blank" rel="noopener"' : "";
	return `<a class="va-btn ${className}" href="${esc(href)}"${attrs}>${esc(label)} ${IA.circleChevron}</a>`;
}

function rows(items) {
	return items
		.map(
			([icon, title, body]) => `
			<div class="vb-row">
				<span class="vb-row__icon">${icon}</span>
				<div><strong>${esc(title)}</strong><span>${esc(body)}</span></div>
			</div>`,
		)
		.join("");
}

function jsonLd() {
	const data = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				name: TITLE,
				description: DESCRIPTION,
				url: PAGE,
				inLanguage: "en",
				isPartOf: { "@type": "WebSite", name: "HumanAuthn", url: "https://humanauthn.com/" },
			},
			{
				"@type": "FAQPage",
				mainEntity: FAQ.map((item) => ({
					"@type": "Question",
					name: item.q,
					acceptedAnswer: { "@type": "Answer", text: item.a },
				})),
			},
		],
	};
	return JSON.stringify(data).replace(/</g, "\\u003c");
}

function pageBody() {
	const t = COPY_B.en;
	const links = LINKS.en;
	const options = { logoHref: "/", hashBase: "/", current: "/products/passwordless-login/" };
	return [
		nav(t, "en", links, { label: t.nav.cta, href: links.trial, track: "free_trial_nav" }, options),
		`<main class="vb">
			<section class="vb-hero">
				<div class="va-container vb-hero__inner">
					<h1 class="vb-hero__title">${esc("Passwordless Authentication Solution That Verifies the Person, Not the Phone")}</h1>
					<p class="va-hero__sub">${esc("Add HumanAuthn to your app or website and let your customers sign in with a passkey and a live face check. No passwords, no codes, no face data stored, with built-in quantum-safe encryption.")}</p>
					<div class="va-ctas">
						${button("va-btn--violet va-btn--lg", DEMO, "Request a Demo")}
						${button("va-btn--glass va-btn--lg", "#steps", "See How It Works")}
					</div>
				</div>
			</section>
			<section class="va-section pp-gaps">
				<div class="va-container">
					<div class="va-center">
						<h2 class="va-h2 va-h2--center">${esc("Why Most Passwordless Login Still Falls Short")}</h2>
						<p class="va-lead va-lead--center">${esc("Passkeys stop phishing, but they only prove someone can unlock a device. Here is how HumanAuthn closes each gap.")}</p>
					</div>
					<div class="va-grid3 pp-gaps__grid">
						${GAPS.map(
							([bad, badBody, good, goodBody]) => `
							<article class="pp-gap">
								<div class="pp-gap__top">
									<span class="pp-gap__chip">✕ THE GAP</span>
									<h3 class="pp-gap__struck">${esc(bad)}</h3>
									<p>${esc(badBody)}</p>
								</div>
								<span class="pp-gap__arrow" aria-hidden="true">${arrow}</span>
								<div class="pp-gap__bottom">
									<span class="pp-gap__chip pp-gap__chip--ha">✓ WITH HUMANAUTHN</span>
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
					<h2 class="va-h2">${esc("Passwordless Login in Three Steps")}</h2>
					<p class="vb-body">${esc("A simple flow your customers learn once.")}</p>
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
					<div class="vb-mt">${button("va-btn--outline-dark", "#steps", "See How It Works")}</div>
				</div>
			</section>
			<section class="va-section" id="different">
				<div class="va-container vb-two">
					<div>
						<h2 class="va-h2">${esc("Why HumanAuthn Is Different")}</h2>
						<p class="vb-body">${esc("HumanAuthn turns a live face into a cryptographic key. You prove the real person and never keep their face.")}</p>
						<div class="vb-trio__stage pp-illust pp-illust--grid">${DIFFERENT_MOCKS.join("")}</div>
					</div>
					<div class="vb-panel">${rows(DIFFERENT)}</div>
				</div>
			</section>
			<section class="va-section va-section--tight" id="platform">
				<div class="va-container vb-two">
					<div>
						<h2 class="va-h2">${esc("A Passwordless Authentication Platform Built for Customers")}</h2>
						<p class="vb-body">${esc("Stronger security for you. An easier sign-in for them.")}</p>
						${PLATFORM_MOCK}
					</div>
					<div class="vb-panel">${rows(BENEFITS)}</div>
				</div>
			</section>
			<section class="vb-final">
				<div class="va-container va-center">
					<h2 class="vb-final__title">${esc("Ready to See Passwordless Login on Your Own App?")}</h2>
					<p>${esc("Book a personalized demo and see how HumanAuthn fits your sign-in flow.")}</p>
					${button("va-btn--violet va-btn--lg", DEMO, "Book a Live Demo")}
				</div>
			</section>
			<section class="va-section">
				<div class="va-container vb-two">
					<div>
						<h2 class="va-h2">${esc("Passwordless Login With Built-In Quantum-Safe Encryption")}</h2>
						<p class="vb-body">${esc("Quantum computers are expected to break much of today's encryption, and attackers are already storing stolen data to decrypt later. HumanAuthn protects every login with quantum-safe encryption built to withstand them.")}</p>
						<div class="vb-mt">${button("va-btn--violet", DEMO, "Talk to Us About Quantum-Safe Security")}</div>
					</div>
					<div class="vb-panel">
						${CHECKS.map(
							(line) => `
							<div class="vb-row">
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
						<h2 class="va-h2 va-h2--light vb-products__title">${esc("Passwordless Login for Businesses Where Every Login Matters")}</h2>
						<p class="va-lead va-lead--light va-lead--center">${esc("Add HumanAuthn to give your customers a faster and safer sign-in in any app or website.")}</p>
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
						<h2 class="va-h2">${esc("Already Verifying Real People in Production")}</h2>
						<p class="vb-body">${esc("Zelf uses HumanAuthn so users sign in and recover access with a face scan instead of a seed phrase.")}</p>
						<div class="vb-mt">${button("va-btn--outline-dark", "https://zelf.world", "Read the Zelf Story", { external: true })}</div>
					</div>
				</div>
			</section>
			<section class="va-section va-section--tight" id="faq">
				<div class="va-container">
					<h2 class="va-h2">${esc("FAQ")}</h2>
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
					<h2 class="vb-final__title">${esc("Stop Verifying Devices. Start Verifying People.")}</h2>
					<p>${esc("See HumanAuthn passwordless login on your own sign-in flow.")}</p>
					${button("va-btn--violet va-btn--lg", DEMO, "Request a Demo")}
				</div>
			</section>
		</main>`,
		footer(t, links, options),
	].join("");
}

export function passwordlessDocument() {
	return `<!doctype html>
<html lang="en">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>${esc(TITLE)}</title>
	<meta name="description" content="${esc(DESCRIPTION)}" />
	<link rel="canonical" href="${PAGE}" />
	<link rel="alternate" hreflang="en" href="${PAGE}" />
	<link rel="alternate" hreflang="x-default" href="${PAGE}" />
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
