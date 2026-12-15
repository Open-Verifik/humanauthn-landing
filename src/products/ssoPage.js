import { IA } from "../pageA.js";
import {
	DEMO,
	DOCS,
	FACE,
	PASSWORDLESS,
	checkList,
	compare,
	esc,
	faq,
	finalBand,
	hero,
	link,
	pointList,
	productDocument,
	proof,
	stepMocks,
	steps,
} from "./shell.js";

const FAQ = [
	{
		q: "What is passwordless SSO?",
		a: "One sign-in to many apps without a password. HumanAuthn adds a live 1:1 face check to that sign-in, so every session starts with the enrolled person, not just a valid credential.",
	},
	{
		q: "Which protocols does HumanAuthn support?",
		a: "SAML 2.0 and OpenID Connect, plus a REST API and a Node.js SDK.",
	},
	{
		q: "Does HumanAuthn put biometric data in my identity provider?",
		a: "No. Each login rebuilds a cryptographic key from a live face, then the face sample is discarded. No face images or templates ever reach your IdP.",
	},
	{
		q: "Can HumanAuthn work with Okta or Auth0?",
		a: "Yes. It runs alongside them as the step that checks the person, without adding a face database to your identity stack.",
	},
	{
		q: "Is HumanAuthn a workforce IAM replacement?",
		a: "No. It is built for customer identity and digital ID.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const docs = { href: DOCS, label: "View Developer Docs", external: true };

export function ssoDocument() {
	const main = [
		hero({
			title: "Passwordless SSO Solution With Built-In Face Verification",
			lead: "Give your customers one sign-in across all your apps, with a live face check that confirms who is behind it. Works over SAML and OpenID Connect, with built-in quantum-safe encryption.",
			primary: demo,
			secondary: docs,
		}),
		pointList({
			title: "One Login Opens Every App. It Has to Be the Right Person.",
			lead: "SSO makes sign-in easy, but one stolen credential opens everything.",
			items: [
				[IA.passkey, esc("One Key, Many Doors"), esc("A single account takeover reaches every connected app.")],
				[IA.user, esc("Shared Credentials"), esc("Passwords, codes and unlocked devices move from person to person.")],
				[IA.phone, esc("Weak Recovery"), esc("Reset flows after a lost phone are easy for attackers to abuse.")],
			],
		}),
		steps({
			title: "Face-Verified SSO in Three Steps",
			lead: "Built on the standards your apps already use.",
			items: [
				[
					"Authenticate",
					`The customer signs in with a ${link(PASSWORDLESS, "passkey")} and a ${link(FACE, "1:1 face match")} with liveness.`,
				],
				["Federate", esc("HumanAuthn sends the verified result over SAML or OpenID Connect.")],
				["Authorize", esc("Each app applies its own permissions and business rules.")],
			],
			mocks: stepMocks(
				{ head: "Authenticate", status: "1:1 face match" },
				{ head: "Federate", fields: ["SAML", "OpenID Connect"], status: "Verified result" },
				{ title: "Authorize", lines: ["Permissions", "Business rules"], status: "Each app" },
			),
			cta: docs,
		}),
		checkList({
			title: "What Makes HumanAuthn Different",
			lead: "HumanAuthn turns a live face into a cryptographic key. You prove the real person and never keep their face.",
			lines: [
				"A new implementation of fuzzy extractors, so no face template is ever stored",
				"No face images and no biometric database to breach",
				"1:1 checks against one enrolled identity, never a face search",
				"Revocable, unlinkable tokens that can be reissued anytime",
			],
		}),
		compare({
			title: "Standard SSO vs Face-Verified SSO",
			lead: "Same protocols. A stronger answer to who is signing in.",
			left: "Standard SSO",
			right: "HumanAuthn",
			rows: [
				["What a Login Proves", "The right password, code or passkey.", "The enrolled person is present."],
				["Biometrics", "Unlocked locally on the user's device.", "Checked against the person enrolled in your service, with no database."],
				["Lost Phone", "A reset flow and a support ticket.", "Sign in on the new device with the same face."],
			],
		}),
		pointList({
			id: "platform",
			title: "Single Sign-On That Checks the Person, Not Just the Credential",
			lead: "Add HumanAuthn to your SSO without rebuilding your stack.",
			items: [
				[IA.openid, esc("Standard Protocols"), esc("Keep the SAML or OpenID Connect flows you already run.")],
				[IA.checkCircle, esc("Start Small"), esc("Add face-verified SSO to one flow first, then roll it out.")],
				[IA.faceScan, esc("Step-Up Checks"), esc("Ask for a fresh face check before payments or admin actions.")],
				[IA.doc, esc("Developer Ready"), esc("REST API and Node.js SDK for custom flows.")],
			],
		}),
		finalBand({
			title: "Ready to Add Face Checks to Your SSO?",
			lead: "See how HumanAuthn fits next to your current apps and identity setup.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		pointList({
			title: "SSO Protected by Quantum-Safe Encryption",
			lead: "Your identity provider is a top target for attackers who steal data now and decrypt it later with quantum computers. HumanAuthn protects it with quantum-safe encryption.",
			items: [
				[IA.hashLock, esc("No Biometric Store in Your IdP"), esc("No passwords or face templates for attackers to collect.")],
				[IA.credential, esc("Revocable Face Tokens"), esc("Reissue tokens if an algorithm weakens. No new face needed.")],
				[IA.checkCircle, esc("Quantum-Safe by Default"), esc("Quantum-safe encryption built to withstand attacks from quantum computers.")],
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		proof({
			title: "Works With the SSO You Already Have",
			lead: "Run HumanAuthn as your identity provider, or next to Okta or Auth0 as the step that checks the person.",
			cta: { href: DEMO, label: "Talk to Us About Your Setup" },
		}),
		faq(FAQ),
		finalBand({
			title: "One Sign-In. The Right Person. Every App.",
			lead: "See HumanAuthn face-verified SSO on your own apps.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/products/passwordless-sso/",
		url: "https://humanauthn.com/products/passwordless-sso/",
		title: "Passwordless SSO Solution With Face Checks | HumanAuthn",
		description:
			"A passwordless SSO solution over SAML and OpenID Connect that confirms the enrolled person with a live face check. No face data stored. Request a demo.",
		faq: FAQ,
		main,
	});
}
