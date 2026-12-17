import { IA } from "../pageA.js";
import {
	DEMO,
	DIGITAL,
	DOCS,
	FACE,
	PASSWORDLESS,
	SSO,
	checkList,
	compare,
	esc,
	faq,
	finalBand,
	hero,
	industries,
	lineIcon,
	link,
	pointList,
	productDocument,
	stepMocks,
	steps,
} from "./shell.js";

const FAQ = [
	{
		q: "What is customer IAM (CIAM)?",
		a: "Customer identity and access management controls how customers sign up, sign in and reach your apps. HumanAuthn adds a live 1:1 face check, so every session starts with the enrolled customer, not just a valid credential.",
	},
	{
		q: "What is the difference between CIAM and workforce IAM?",
		a: "CIAM is for your customers. Workforce IAM is for your employees. HumanAuthn is built for customer identity and digital ID, not workforce IAM.",
		aHtml: `CIAM is for your customers. Workforce IAM is for your employees. HumanAuthn is built for customer identity and ${link(DIGITAL, "digital ID")}, not workforce IAM.`,
	},
	{
		q: "Can HumanAuthn work with Okta or Auth0?",
		a: "Yes. It runs next to them as the step that checks the person, without adding a face database to your identity stack.",
	},
	{
		q: "Which protocols does HumanAuthn support?",
		a: "SAML 2.0, OpenID Connect and passkeys (FIDO2 / WebAuthn), plus a REST API and a Node.js SDK.",
	},
	{
		q: "Does HumanAuthn store customer faces?",
		a: "No. Each login rebuilds a cryptographic key from a live face, then the face sample is discarded. No face images or templates are kept.",
	},
	{
		q: "What if a customer loses their phone?",
		a: "They sign in on a new device with their face and keep their account. Identity is tied to the person, not the phone.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const docs = { href: DOCS, label: "View Developer Docs", external: true };

export function ciamDocument() {
	const main = [
		hero({
			title: "Customer IAM Solution That Knows Your Customer, Not Just Their Device",
			leadHtml: `Add HumanAuthn to your apps and give your customers ${link(PASSWORDLESS, "passwordless login")} and ${link(SSO, "single sign-on")} with a ${link(FACE, "live face check")}. No passwords, no face data stored, with built-in quantum-safe encryption.`,
			primary: demo,
			secondary: docs,
		}),
		pointList({
			title: "Most CIAM Checks Credentials, Not People",
			lead: "Passwords, codes and passkeys prove what someone has. They don't prove who is signing in.",
			items: [
				[IA.hashLock, esc("Account Takeover"), esc("Stolen passwords and phished codes open real customer accounts.")],
				[IA.user, esc("Shared Accounts"), esc("One login moves between friends, family and resellers.")],
				[IA.phone, esc("Lost Phone Lockouts"), esc("Device-bound logins turn a new phone into a support ticket.")],
			],
		}),
		steps({
			title: "Customer Identity and Access Management in Three Steps",
			lead: "HumanAuthn runs as your identity provider on the standards your apps already use.",
			items: [
				[
					"Authenticate",
					`The customer signs in with a ${link(PASSWORDLESS, "passkey")} and a ${link(FACE, "1:1 face match")} with liveness.`,
				],
				["Federate", `HumanAuthn sends the verified result over ${link(SSO, "SAML or OpenID Connect")}.`],
				["Authorize", esc("Your app applies its own permissions, transaction checks and business rules.")],
			],
			mocks: stepMocks(
				{ head: "Authenticate", status: "1:1 face match" },
				{ head: "Federate", fields: ["SAML", "OpenID Connect"], status: "Verified result" },
				{ title: "Authorize", lines: ["Permissions", "Business rules"], status: "Your app" },
			),
			cta: docs,
		}),
		checkList({
			title: "What Makes HumanAuthn Different",
			lead: "HumanAuthn turns a live face into a cryptographic key. You prove the real customer and never keep their face.",
			lines: [
				"A new implementation of fuzzy extractors, so no face template is ever stored",
				"No face images and no biometric database to breach",
				"1:1 checks against one enrolled customer, never a face search",
				"Revocable, unlinkable tokens that can be reissued anytime",
			],
		}),
		pointList({
			id: "platform",
			title: "A CIAM Platform Built for Your Customers",
			lead: "One identity layer for sign-in, SSO and sensitive actions.",
			items: [
				[IA.passkey, link(PASSWORDLESS, "Passwordless Login"), esc("A passkey plus a face check. No passwords to reset.")],
				[IA.openid, link(SSO, "Single Sign-On"), esc("One sign-in across all your apps over SAML or OpenID Connect.")],
				[IA.faceScan, esc("Step-Up Checks"), esc("Ask for a fresh face check before payments or sensitive actions.")],
				[IA.phone, esc("No Lockouts"), esc("Customers sign in on a new device with their face.")],
				[IA.browser, esc("Any Device With a Camera"), esc("Phone, tablet or laptop, in your app or on the web.")],
			],
		}),
		compare({
			title: "HumanAuthn vs Okta and Auth0 for Customer Identity",
			lead: "Okta and Auth0 check credentials and devices. HumanAuthn checks that the right customer is there.",
			left: "Okta / Auth0",
			right: "HumanAuthn",
			rows: [
				["What a Login Proves", "The user holds the right password, MFA factor or passkey.", "Your enrolled customer is present, with a 1:1 face match and liveness."],
				["Biometrics", "Used on the device to unlock a factor.", "Checked against the customer enrolled in your service, with no biometric database."],
				["New or Lost Phone", "A recovery flow or a support ticket.", "Same face, same account on the new device."],
			],
			note: "Already on Okta or Auth0? Run HumanAuthn next to them as the step that checks the person.",
			cta: { href: DEMO, label: "Talk to Us About Your Setup" },
		}),
		finalBand({
			title: "Ready to Add Face Checks to Your Customer Login?",
			lead: "See how HumanAuthn fits your apps and identity setup.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		pointList({
			title: "Customer IAM With Built-In Quantum-Safe Encryption",
			lead: "Your customer identity system holds the keys to every account. HumanAuthn protects it with quantum-safe encryption, so data stolen today can't be decrypted tomorrow.",
			items: [
				[IA.hashLock, esc("No Passwords or Face Templates"), esc("Nothing stored for attackers to collect.")],
				[IA.credential, esc("Revocable Face Tokens"), esc("Reissue tokens if an algorithm weakens. No new face needed.")],
				[IA.checkCircle, esc("Quantum-Safe by Default"), esc("Encryption built to withstand attacks from quantum computers.")],
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		industries({
			title: "Customer IAM for Businesses With High-Value Accounts",
			lead: "Use HumanAuthn wherever an account takeover costs you money or trust.",
			items: [
				[
					lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
					esc("Banking and Fintech"),
					esc("Confirm the account owner before transfers and payments."),
				],
				[
					lineIcon('<path d="M6.5 8h11l-.8 11.5H7.3L6.5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
					esc("E-commerce and Marketplaces"),
					esc("Keep buyer and seller accounts in the right hands."),
				],
				[
					lineIcon('<path d="M7.5 17.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .1 5.8z"/>'),
					esc("Crypto and Web3"),
					esc("Let users sign in and recover wallets with a face instead of a seed phrase."),
				],
				[
					lineIcon('<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 13h2M9 12v2M16 12.2h.01M18 14.2h.01"/>'),
					esc("Gaming and Ticketing"),
					esc("Stop account sharing and keep each account with its real owner."),
				],
			],
		}),
		faq(FAQ),
		finalBand({
			title: "Know Every Login Is Your Customer.",
			lead: "See HumanAuthn customer IAM on your own login flow.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/solutions/customer-iam/",
		url: "https://humanauthn.com/solutions/customer-iam/",
		title: "Customer IAM (CIAM) Solution With Face Checks | HumanAuthn",
		description:
			"A customer IAM solution with passwordless login, SSO over SAML and OpenID Connect, and a live 1:1 face check. No face stored. Request a demo.",
		faq: FAQ,
		main,
	});
}
