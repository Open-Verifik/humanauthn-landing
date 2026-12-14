import { IA } from "../pageA.js";
import {
	DEMO,
	FACE,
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
		q: "What is a digital ID platform?",
		a: "A platform to issue, manage and verify IDs in digital form. HumanAuthn IDs are signed, carried as a QR code and unlocked only by the holder's live face, with no face stored.",
	},
	{
		q: "What are verifiable credentials?",
		a: "A W3C standard for digital claims that other systems can check. HumanAuthn issues IDs in this format and adds proof that the right person is presenting them.",
	},
	{
		q: "What if a holder loses their phone?",
		a: "IDs are backed up by default. The holder recovers them on a new device with their face, with no seed phrase or support ticket.",
	},
	{
		q: "Does HumanAuthn store the holder's face?",
		a: "No. The face is turned into a protected token and discarded. Only the holder's live face can unlock it, and the token can be reissued anytime.",
	},
	{
		q: "What is reusable eKYC?",
		a: "Verifying a person once and reusing that data instead of repeating KYC for every service. HumanAuthn keeps that data encrypted until the right person's face is verified.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const how = { href: "#steps", label: "See How It Works" };
const faceCheck = link(FACE, "1:1 face check");

export function digitalIdDocument() {
	const main = [
		hero({
			title: "Digital ID Platform That Proves the Holder",
			lead: "Issue signed digital IDs to your citizens, students, patients or members. They carry them as a QR code, backed up by default and proven with a live 1:1 face check. No face stored, with built-in quantum-safe encryption.",
			primary: demo,
			secondary: how,
		}),
		gaps({
			title: "A Digital ID Only Works If You Know Who Holds It",
			lead: "Physical IDs get lost and faked. Many digital IDs live on one phone and only prove that a credential exists.",
			items: [
				["IDs Get Lost", esc("A new phone means starting over."), "Backed Up by Default", esc("Holders recover their ID with their face, no seed phrase.")],
				["IDs Get Shared", esc("A QR code can be shown by anyone who has it."), "Proven by the Holder", `A ${faceCheck} confirms the person the ID was issued to.`],
				[
					"KYC Gets Repeated",
					esc("People verify the same details for every new service."),
					"Reusable eKYC",
					esc("Verify once and reuse the verified data across services."),
				],
			],
		}),
		steps({
			title: "Digital ID Issuance in Three Steps",
			lead: "Issue once. Carry anywhere. Prove every time.",
			items: [
				["Issue", esc("You issue a digitally signed ID with public claims and encrypted attributes.")],
				["Carry", esc("The holder carries it as a QR code, backed up by default.")],
				["Prove", `A ${faceCheck} with liveness confirms the rightful holder.`],
			],
			mocks: stepMocks(
				{ head: "Issue", status: "Digitally signed ID" },
				{ head: "Carry", fields: ["QR code", "Backed up by default"], status: "The holder carries it" },
				{ title: "Prove", lines: ["1:1 face check", "Liveness"], status: "Rightful holder" },
			),
			cta: { href: "#steps", label: "See the Full Flow" },
		}),
		pointList({
			id: "different",
			title: "Why Issuers Choose HumanAuthn",
			lead: "HumanAuthn turns a live face into a cryptographic key. You prove the real person and never keep their face.",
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
			title: "Portable Digital IDs Built on Verifiable Credentials",
			lead: "Standards-based IDs that stay with the holder.",
			items: [
				[IA.idCard, esc("W3C Verifiable Credentials"), esc("IDs that other systems can verify.")],
				[IA.hashLock, esc("Encrypted Attributes"), esc("Sensitive details open only after the right face is verified.")],
				[IA.user, esc("Self-Custody Options"), esc("You decide how keys, storage and recovery work for each deployment.")],
				[IA.phone, esc("Any Device With a Camera"), esc("No special reader needed.")],
			],
		}),
		finalBand({
			title: "Ready to Issue Your First Digital IDs?",
			lead: "See how HumanAuthn fits your issuance and verification workflow.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		checkList({
			title: "Digital IDs With Built-In Quantum-Safe Encryption",
			lead: "Digital IDs last for years, so they must stay safe as quantum computing grows. HumanAuthn protects them with quantum-safe encryption.",
			lines: [
				"No face images or templates behind any ID",
				"Revocable face tokens that can be reissued as algorithms change",
				"Quantum-safe encryption built to withstand attacks from quantum computers",
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		industries({
			title: "A Digital ID Solution for Public and Private Issuers",
			lead: "HumanAuthn is one platform for any organization that issues IDs.",
			items: [
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Governments"),
					esc("eIDs citizens carry and prove on their own device."),
				],
				[
					lineIcon('<path d="M4 6.5h6.2A1.8 1.8 0 0 1 12 8.3V19a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 6.5h-6.2A1.8 1.8 0 0 0 12 8.3V19a1.8 1.8 0 0 1 1.8-1.8H20z"/>'),
					esc("Universities"),
					esc("Student IDs for campus services, exams and alumni access."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Hospitals"),
					esc("Patient IDs for care and data access."),
				],
				[
					lineIcon('<rect x="3" y="6.5" width="18" height="12" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>'),
					esc("Banks and Enterprises"),
					esc("Turn one verified onboarding into a reusable ID."),
				],
			],
			cta: { href: DEMO, label: "Talk to Us About Your Use Case" },
		}),
		faq(FAQ),
		finalBand({
			title: "Issue IDs People Carry. Know Who Holds Them.",
			lead: "See HumanAuthn issue and verify a digital ID.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/products/digital-id-platform/",
		url: "https://humanauthn.com/products/digital-id-platform/",
		title: "Digital ID Platform Without a Face Database | HumanAuthn",
		description:
			"Issue signed digital IDs people carry as a QR code, backed up by default and proven with a 1:1 face check. Reusable eKYC, no face stored. Request a demo.",
		faq: FAQ,
		main,
	});
}
