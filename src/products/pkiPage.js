import { IA } from "../pageA.js";
import {
	DEMO,
	DIGITAL,
	ENCRYPT,
	FACE,
	VC,
	checkList,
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

const FAQ = [
	{
		q: "What is public key infrastructure (PKI)?",
		a: "PKI is the system of keys and digital certificates used to sign, encrypt and prove identity online. HumanAuthn ties those keys to a live person, so a key works only for its owner.",
	},
	{
		q: "How is HumanAuthn different from traditional PKI?",
		a: "Traditional PKI keeps keys on a device, smart card or server. HumanAuthn rebuilds the key from the owner's live face and stored random data, so the key isn't locked to one device.",
	},
	{
		q: "Does HumanAuthn store faces?",
		a: "No. The face is combined with random data into a protected token and then discarded. The token can't be turned back into a face.",
	},
	{
		q: "What if someone loses their device?",
		a: "They rebuild their key on a new device with their face. No seed phrase and no support ticket.",
	},
	{
		q: "Can a photo or a deepfake rebuild the key?",
		a: "No. Every check includes liveness detection, and only the enrolled person's live face can rebuild the key.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const how = { href: "#steps", label: "See How It Works" };

export function pkiDocument() {
	const main = [
		hero({
			title: "Public Key Infrastructure Where the Person Is the Root of Trust",
			leadHtml: `Add HumanAuthn to your PKI and tie cryptographic keys to a real person, not a device or a stored file. Keys are rebuilt from a ${link(FACE, "live face check")}, with no face stored and built-in quantum-safe encryption.`,
			primary: demo,
			secondary: how,
		}),
		gaps({
			title: "PKI Proves a Key. It Doesn't Prove the Person.",
			lead: "Traditional PKI trusts whoever holds the key. Keys can be copied, lost or used by the wrong person.",
			items: [
				[
					"Keys Tied to a Device",
					esc("Lose the phone, card or file and the key is gone."),
					"Keys Rebuilt From a Face",
					esc("The owner rebuilds their key on any device with their live face."),
				],
				[
					"Anyone Holding the Key",
					esc("A stolen key signs and decrypts like the real owner."),
					"Only the Owner Can Use It",
					`A ${link(FACE, "1:1 face match")} with liveness is needed to rebuild the key.`,
				],
				[
					"Hard Key Recovery",
					esc("Recovery depends on backups, seed phrases or support teams."),
					"Recovery by Face",
					esc("No seed phrase and no support ticket."),
				],
			],
		}),
		steps({
			title: "How HumanAuthn PKI Works",
			lead: "Passwords made a secret the root of trust. Passkeys made it the device. HumanAuthn makes it the person.",
			items: [
				["Enroll", esc("A live face is combined with high-entropy random data into a protected token. The face is discarded.")],
				["Rebuild", esc("A live face with liveness rebuilds the key from the token. A photo or a different face can't.")],
				["Use", esc("The key signs, decrypts or proves identity, and your app gets the result.")],
			],
			mocks: stepMocks(
				{ head: "Enroll", status: "Protected token" },
				{ head: "Rebuild", fields: ["Live face", "Liveness"], status: "Rebuilds the key" },
				{ title: "Use", lines: ["Signs", "Decrypts"], status: "Your app gets the result" },
			),
			cta: how,
		}),
		pointList({
			id: "different",
			title: "Why HumanAuthn Is Different",
			lead: "HumanAuthn turns a live face into a cryptographic key. The key belongs to a person, and no face is kept.",
			items: [
				[IA.faceScan, esc("Your Face Becomes the Key"), esc("A new implementation of fuzzy extractors rebuilds a key from a live face, so no template is ever stored.")],
				[IA.checkCircle, esc("Nothing to Breach"), esc("No face images, no templates and no biometric database.")],
				[IA.user, esc("1:1, Never a Face Search"), esc("Each check compares one live face with one enrolled identity.")],
				[IA.hashLock, esc("Revocable, Unlinkable Tokens"), esc("Tokens can't be turned back into a face or linked across services, and can be reissued anytime.")],
			],
		}),
		pointList({
			id: "platform",
			tight: true,
			title: "What You Can Do With Face-Bound Keys",
			lead: "One key, tied to one person, for many jobs.",
			items: [
				[IA.idCard, esc("Signed Credentials"), `Issue digitally signed ${link(DIGITAL, "IDs")} and ${link(VC, "credentials")} other systems can verify.`],
				[IA.hashLock, link(ENCRYPT, "Personal Data Encryption"), esc("Encrypt records to their owner, so only they can open them.")],
				[IA.user, esc("Identity Proof"), esc("Confirm the key holder is the enrolled person at login or presentation.")],
				[IA.credential, esc("Revoke and Reissue"), esc("Replace an exposed token without changing the face behind it.")],
				[IA.phone, esc("Any Device With a Camera"), esc("No smart card or hardware token needed.")],
			],
		}),
		finalBand({
			title: "Ready to Tie Your Keys to Real People?",
			lead: "See how HumanAuthn fits your PKI and security setup.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		checkList({
			title: "PKI With Built-In Quantum-Safe Encryption",
			lead: "Quantum computers threaten the public key algorithms most PKI runs on today. HumanAuthn protects keys and data with quantum-safe encryption built to withstand them.",
			lines: [
				"No face templates and no keys locked to one device",
				"Revocable tokens that can be reissued as algorithms change",
				"Quantum-safe encryption built to withstand attacks from quantum computers",
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		industries({
			title: "PKI for Organizations That Need to Trust the Person",
			lead: "Use HumanAuthn wherever a key or a signature must belong to a real, verified person.",
			items: [
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Government"),
					esc("Citizen eIDs and signed records tied to the citizen."),
				],
				[
					lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
					esc("Banking and Fintech"),
					esc("Keys that only the account owner can use."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Healthcare"),
					esc("Patient records encrypted to the patient."),
				],
				[
					lineIcon('<path d="M4 6.5h6.2A1.8 1.8 0 0 1 12 8.3V19a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 6.5h-6.2A1.8 1.8 0 0 0 12 8.3V19a1.8 1.8 0 0 1 1.8-1.8H20z"/>'),
					esc("Universities"),
					esc("Signed degrees and student credentials."),
				],
			],
			cta: { href: DEMO, label: "Talk to Us About Your Use Case" },
		}),
		faq(FAQ),
		finalBand({
			title: "Trust the Person Behind Every Key.",
			lead: "See HumanAuthn PKI on your own security flow.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/products/public-key-infrastructure/",
		url: "https://humanauthn.com/products/public-key-infrastructure/",
		title: "PKI Solution Tied to the Person | HumanAuthn",
		description:
			"Public key infrastructure where keys are rebuilt from a live 1:1 face check, not tied to one device. Sign, encrypt and recover by face. Request a demo.",
		faq: FAQ,
		main,
	});
}
