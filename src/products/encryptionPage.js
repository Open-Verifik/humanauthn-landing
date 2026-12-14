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
	proof,
	stepMocks,
	steps,
} from "./shell.js";

const FAQ = [
	{
		q: "What is personal data encryption?",
		a: "It locks names, ID numbers and contact details so only the right people can read them. With HumanAuthn, data is encrypted to its owner and opens only after that person's live face is verified.",
	},
	{
		q: "Where is the encryption key kept?",
		a: "It is not kept as a ready-to-use key. HumanAuthn rebuilds it from the customer's live face and stored random data, then discards the face sample.",
	},
	{
		q: "What happens if our database is breached?",
		a: "Encrypted fields stay unreadable, because opening them needs the owner's live face.",
	},
	{
		q: "Does HumanAuthn store customer faces?",
		a: "No. No face images or templates are kept. The token can't be turned back into a face, and it can be reissued anytime.",
	},
	{
		q: "Does HumanAuthn make us GDPR compliant?",
		a: "HumanAuthn supports privacy by design and data portability requests. Full GDPR compliance also depends on how your organization collects and processes personal data.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const how = { href: "#steps", label: "See How It Works" };

export function encryptionDocument() {
	const main = [
		hero({
			title: "Personal Data Encryption Solution That Unlocks Only for the Owner",
			leadHtml: `Add HumanAuthn to your app and encrypt your customers' names, ID numbers and contact details to the person they belong to. Records open only after a ${link(FACE, "live face check")}, with built-in quantum-safe encryption.`,
			primary: demo,
			secondary: how,
		}),
		pointList({
			title: "Encrypted Data Is Only as Safe as the Key",
			lead: "Most systems encrypt personal data, then keep the keys close to it. One breach can expose both.",
			items: [
				[IA.hashLock, esc("Keys Sit Near the Data"), esc("Attackers who get into your servers can often reach the keys too.")],
				[IA.user, esc("Too Many People Can Read It"), esc("Admins, vendors and support tools can open records they don't need.")],
				[IA.doc, esc("KYC Gets Repeated"), esc("Customers send the same documents to every new service.")],
			],
		}),
		steps({
			title: "How Personal Data Encryption Works With No Face Stored",
			lead: "The customer's live face rebuilds the key. Without that face, the record stays locked.",
			items: [
				["Enroll", esc("A live face is combined with random data into a protected token. The face is discarded.")],
				["Encrypt", esc("Personal data is encrypted to that customer and stored in your database.")],
				["Unlock", `A ${link(FACE, "1:1 face match")} with liveness rebuilds the key and opens the record for the right customer.`],
			],
			mocks: stepMocks(
				{ head: "Enroll", status: "Protected token" },
				{ head: "Encrypt", fields: ["Names", "ID numbers"], status: "Stored in your database" },
				{ title: "Unlock", lines: ["1:1 face match", "Liveness"], status: "Opens the record" },
			),
			cta: how,
		}),
		checkList({
			title: "Why HumanAuthn Is Different",
			lead: "HumanAuthn turns a live face into a cryptographic key. You protect the data and never keep a face.",
			lines: [
				"A new implementation of fuzzy extractors, so no face template is ever stored",
				"No face images and no biometric database to breach",
				"1:1 checks against one enrolled person, never a face search",
				"Revocable, unlinkable tokens that can be reissued anytime",
			],
		}),
		pointList({
			id: "platform",
			tight: true,
			title: "Data Encryption Software Built for Customer Records",
			lead: "Protect the personal data you already hold.",
			items: [
				[IA.hashLock, esc("Stolen Records Stay Unreadable"), esc("Without the owner's live face, encrypted fields are useless to an attacker.")],
				[IA.doc, esc("Reusable eKYC"), esc("Verify a customer once and reuse that data instead of repeating KYC.")],
				[IA.user, esc("Data Portability"), esc("Authenticate customers who ask to export or transfer their data, supporting GDPR Article 20 requests.")],
				[IA.phone, esc("Any Device With a Camera"), esc("Customers unlock their data on a phone, tablet or laptop.")],
				[IA.browser, esc("API and SDK"), esc("A REST API and a Node.js SDK to add it to your stack.")],
			],
		}),
		finalBand({
			title: "Ready to Encrypt Customer Data to Its Owner?",
			lead: "See how HumanAuthn fits your database and customer flows.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		gaps({
			variant: "enc",
			title: "Data Encryption With Built-In Quantum-Safe Encryption",
			lead: "Attackers steal encrypted data today to open it once quantum computers are ready. Personal data stays valuable for years, so its protection has to last.",
			two: true,
			items: [
				[
					"Harvest Now, Decrypt Later",
					esc("Records stolen today can be opened by future quantum computers."),
					"Quantum-Safe Encryption",
					esc("HumanAuthn protects every record with encryption built to withstand quantum attacks."),
				],
				[
					"Keys Stored Near the Data",
					esc("One breach can expose the records and the keys together."),
					"Keys Rebuilt From a Live Face",
					esc("No face template to steal, and tokens can be reissued anytime."),
				],
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		industries({
			title: "Personal Data Encryption for Industries That Hold Sensitive Records",
			lead: "Use HumanAuthn wherever your customers trust you with their personal data.",
			items: [
				[
					lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
					esc("Banking and Fintech"),
					esc("Keep ID numbers and KYC data locked until the account owner is verified."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Healthcare"),
					esc("Protect patient records so only the right patient can open them."),
				],
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Government"),
					esc("Keep citizen data behind the citizen's own face."),
				],
				[
					lineIcon('<path d="M7.5 17.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .1 5.8z"/>'),
					esc("SaaS and Online Services"),
					esc("Protect customer profiles and contact details from breaches."),
				],
			],
			cta: { href: DEMO, label: "Talk to Us About Your Use Case" },
		}),
		proof({
			title: "Already Protecting Personal Data in Production",
			leadHtml: `<a href="https://privateoffice.so/" target="_blank" rel="noopener">PrivateOffice.so</a> protects its users' personal data with HumanAuthn encryption.`,
		}),
		faq(FAQ),
		finalBand({
			title: "Encrypt Data to Its Owner. Keep No Faces.",
			lead: "See HumanAuthn data encryption on your own customer records.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/products/data-encryption/",
		url: "https://humanauthn.com/products/data-encryption/",
		title: "Personal Data Encryption Solution | HumanAuthn",
		description:
			"Encrypt personal data to its owner. Records open only after a live 1:1 face check, so stolen data stays unreadable. No face stored. Request a demo.",
		faq: FAQ,
		main,
	});
}
