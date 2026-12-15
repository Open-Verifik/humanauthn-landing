import { IA } from "../pageA.js";
import {
	DEMO,
	DIGITAL,
	FACE,
	checkList,
	compare,
	esc,
	faq,
	finalBand,
	gaps,
	hero,
	industries,
	lineIcon,
	link,
	pointList,
	productDocument,
	stepMocks,
	steps,
} from "./shell.js";

const faceCheck = link(FACE, "1:1 face check");

const FAQ = [
	{
		q: "What are verifiable credentials?",
		a: "A W3C standard for digital claims, like a degree or an ID, that other systems can check. HumanAuthn issues credentials in this format and adds proof that the right person is presenting them.",
	},
	{
		q: "How does HumanAuthn prove the holder?",
		a: "At issuance, the holder's live face becomes a protected token and the face is discarded. At presentation, only the same live face can rebuild the key, with liveness on every check.",
	},
	{
		q: "What is the difference between a digital ID and a verifiable credential?",
		a: "A digital ID is one kind of verifiable credential. The same format also covers degrees, licenses, memberships and KYC results.",
		aHtml: `A ${link(DIGITAL, "digital ID")} is one kind of verifiable credential. The same format also covers degrees, licenses, memberships and KYC results.`,
	},
	{
		q: "What if a holder loses their phone?",
		a: "Credentials are backed up by default. The holder recovers them on a new device with their face, with no seed phrase.",
	},
	{
		q: "Does HumanAuthn store the holder's face?",
		a: "No. The face is turned into a protected token and discarded. Only the holder's live face can unlock it, and the token can be reissued anytime.",
	},
	{
		q: "Who controls the keys?",
		a: "It is set for each deployment. You decide how keys, storage, backup and recovery work, and that decides how far self-custody goes.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const how = { href: "#steps", label: "See How It Works" };

export function vcDocument() {
	const main = [
		hero({
			title: "Verifiable Credentials Platform That Proves Who Is Presenting",
			leadHtml: `Issue W3C verifiable credentials your users carry as a QR code. HumanAuthn adds a live ${faceCheck}, so you know the person showing the credential is the one it was issued to. No face stored, with built-in quantum-safe encryption.`,
			primary: demo,
			secondary: how,
		}),
		gaps({
			title: "A Valid Credential Doesn't Prove the Right Person",
			lead: "Verifiable credentials prove a claim is real. On their own, they don't prove who is holding it.",
			items: [
				[
					"Credentials Get Shared",
					esc("Anyone with the QR code or the wallet can present it."),
					"Proven by the Holder",
					`A ${faceCheck} with liveness confirms the person it was issued to.`,
				],
				[
					"Lost Phone, Lost Credential",
					esc("Wallet-bound credentials can disappear with the device."),
					"Backed Up by Default",
					esc("Holders recover their credentials on a new device with their face."),
				],
				[
					"Sensitive Details Exposed",
					esc("Some claims hold data that shouldn't be open to everyone."),
					"Encrypted Attributes",
					esc("Public claims stay visible. Sensitive details open only for the verified holder."),
				],
			],
		}),
		steps({
			title: "Verifiable Credentials in Three Steps",
			lead: "Issue, carry and verify on a standard other systems already accept.",
			items: [
				["Issue", esc("You issue a digitally signed credential with public claims and encrypted attributes.")],
				["Hold", esc("The holder carries it as a QR code, backed up by default.")],
				["Verify", `The verifier checks the signature, and a ${faceCheck} confirms the holder.`],
			],
			mocks: stepMocks(
				{ head: "Issue", status: "Digitally signed credential" },
				{ head: "Hold", fields: ["QR code", "Backed up by default"], status: "The holder carries it" },
				{ title: "Verify", lines: ["Signature", "1:1 face check"], status: "Confirms the holder" },
			),
			cta: { href: "#steps", label: "See the Full Flow" },
		}),
		pointList({
			id: "different",
			title: "Why Issuers Choose HumanAuthn",
			lead: "HumanAuthn turns a live face into a cryptographic key. Each credential is tied to a real person, not just a phone.",
			items: [
				[IA.faceScan, esc("Your Face Becomes the Key"), esc("A new implementation of fuzzy extractors rebuilds a key from a live face, so no template is ever stored.")],
				[IA.checkCircle, esc("Nothing to Breach"), esc("No face images, no templates and no biometric database.")],
				[IA.user, esc("1:1, Never a Face Search"), esc("Each check compares one live face with one enrolled identity.")],
				[IA.hashLock, esc("Revocable, Unlinkable Tokens"), esc("Tokens can't be turned back into a face or linked across services, and can be reissued anytime.")],
			],
		}),
		compare({
			title: "Standard Credentials vs Face-Bound Credentials",
			lead: "Same W3C standard. A stronger answer to who is presenting it.",
			left: "Standard credentials",
			right: "HumanAuthn",
			rows: [
				["What a Check Proves", "The claim is real and unchanged.", "The claim is real and the rightful holder is present."],
				["Lost Phone", "Reissue the credential and start over.", "Recover it on a new device with the same face."],
				["Sensitive Details", "Protected by the wallet or app that holds them.", "Encrypted until the holder's face is verified."],
			],
		}),
		finalBand({
			title: "Ready to Issue Credentials That Prove the Holder?",
			lead: "See how HumanAuthn fits your issuance and verification workflow.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		checkList({
			title: "Verifiable Credentials With Built-In Quantum-Safe Encryption",
			lead: "Degrees, licenses and IDs stay valid for years. HumanAuthn protects them with quantum-safe encryption, so they stay trustworthy as quantum computing grows.",
			lines: [
				"No face images or templates behind any credential",
				"Revocable face tokens that can be reissued as algorithms change",
				"Quantum-safe encryption built to withstand attacks from quantum computers",
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		industries({
			title: "Verifiable Credentials for Every Kind of Issuer",
			lead: "HumanAuthn works for any organization that issues credentials people need to prove.",
			items: [
				[
					lineIcon('<path d="M4 6.5h6.2A1.8 1.8 0 0 1 12 8.3V19a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 6.5h-6.2A1.8 1.8 0 0 0 12 8.3V19a1.8 1.8 0 0 1 1.8-1.8H20z"/>'),
					esc("Universities"),
					esc("Degrees and student IDs graduates can prove anywhere."),
				],
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Governments"),
					esc("eIDs and licenses citizens carry on their own device."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Healthcare"),
					esc("Patient credentials for care and data access."),
				],
				[
					lineIcon('<rect x="3" y="6.5" width="18" height="12" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>'),
					esc("Banks and Fintech"),
					esc("Turn one verified onboarding into a reusable KYC credential."),
				],
			],
			cta: { href: DEMO, label: "Talk to Us About Your Use Case" },
		}),
		faq(FAQ),
		finalBand({
			title: "Issue Credentials. Know Who Holds Them.",
			lead: "See HumanAuthn issue and verify a credential on your own flow.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/products/verifiable-credentials/",
		url: "https://humanauthn.com/products/verifiable-credentials/",
		title: "Verifiable Credentials Platform | HumanAuthn",
		description:
			"Issue W3C verifiable credentials people carry as a QR code, with a live 1:1 face check that proves the holder. No face stored. Request a demo.",
		faq: FAQ,
		main,
	});
}
