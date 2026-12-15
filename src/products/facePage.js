import { IA } from "../pageA.js";
import {
	DEMO,
	DIGITAL,
	PASSWORDLESS,
	SSO,
	compare,
	esc,
	faq,
	finalBand,
	gaps,
	hero,
	industries,
	link,
	pointList,
	productDocument,
	stepMocks,
	steps,
} from "./shell.js";

const FAQ = [
	{
		q: "What is face authentication?",
		a: "It confirms identity by matching a live face. With HumanAuthn, the live face rebuilds a cryptographic key, so it proves your enrolled customer without keeping any face data.",
	},
	{
		q: "What is the difference between face authentication and face recognition?",
		a: "Recognition searches many faces. Authentication checks one person against one identity. HumanAuthn only does 1:1 checks.",
	},
	{
		q: "Does HumanAuthn store face images or templates?",
		a: "No. At enrollment, the face is combined with random data into a protected token and then discarded. The token can't be turned back into a face, and it can be revoked anytime.",
	},
	{
		q: "Can a photo or a deepfake pass the check?",
		a: "No. Every check includes liveness detection, and only the enrolled person's live face can rebuild the key. Photos, screens, masks and replays fail.",
	},
	{
		q: "Is HumanAuthn the same as Face ID?",
		a: "No. Face ID proves the phone's owner. HumanAuthn proves your enrolled customer on any device with a camera.",
	},
];

const demo = { href: DEMO, label: "Request a Demo" };
const how = { href: "#steps", label: "See How It Works" };

export function faceDocument() {
	const main = [
		hero({
			title: "Face Authentication Solution That Stores No Faces",
			lead: "Add face authentication to your app with our API and SDK. HumanAuthn confirms each of your customers with a 1:1 face match and liveness on every check. No face images, no templates, with built-in quantum-safe encryption.",
			primary: demo,
			secondary: how,
		}),
		pointList({
			title: "A Stored Face Template Is a Password You Can't Reset",
			lead: "If a face database leaks, customers can't change their face. Phone face unlock has another gap: it proves the phone's owner, not your customer.",
			items: [
				[IA.hashLock, esc("Templates Can Leak"), esc("A breached face database exposes data that can't be revoked.")],
				[IA.phone, esc("Phone Unlock Proves the Phone"), esc("Device biometrics confirm the owner, not your enrolled customer.")],
				[IA.faceScan, esc("Deepfakes and Replays"), esc("Photos, screens and masks fool systems without liveness checks.")],
			],
		}),
		steps({
			title: "How Face Authentication Works With No Face Stored",
			lead: "Fuzzy extractors rebuild a cryptographic key from a live face, so no template is ever kept.",
			items: [
				["Enroll", esc("A live face sample becomes a protected token. The face image is discarded.")],
				["Check", esc("A live face with liveness rebuilds the key. A photo or a different face can't.")],
				["Prove", esc("Your app gets a simple yes or no.")],
			],
			mocks: stepMocks(
				{ head: "Enroll", status: "Protected token" },
				{ head: "Check", fields: ["Live face", "Liveness"], status: "Rebuilds the key" },
				{ title: "Prove", lines: ["Yes or no", "Your app"], status: "A simple yes or no" },
			),
			cta: how,
		}),
		pointList({
			id: "different",
			title: "Why HumanAuthn Face Authentication Software Is Different",
			lead: "HumanAuthn turns a live face into a cryptographic key. You prove the real person and never keep their face.",
			items: [
				[IA.user, esc("1:1 Face Verification"), esc("Each check compares one live face with one enrolled identity.")],
				[IA.faceScan, esc("Liveness on Every Check"), esc("Stops photos, screens, masks and replay attacks.")],
				[IA.hashLock, esc("Revocable Face Tokens"), esc("If a token is exposed, issue a new one. The face never has to change.")],
				[IA.phone, esc("Any Device With a Camera"), esc("Phone, tablet or laptop. No special hardware.")],
				[IA.doc, esc("API and SDK"), `REST API, Node.js SDK, ${link(SSO, "SAML and OpenID Connect")}.`],
			],
		}),
		compare({
			title: "Why HumanAuthn Beats Phone Face Unlock",
			lead: "Phone face unlock only proves who owns the phone. HumanAuthn proves it's the customer enrolled in your service, on any device.",
			left: "Phone face unlock",
			right: "HumanAuthn",
			rows: [
				["What Your App Learns", "A yes from the phone.", "That your specific customer is present."],
				["Where It Works", "Only on that phone.", "Any device with a camera."],
				["New or Lost Phone", "Start over.", "Same face, same identity."],
			],
		}),
		finalBand({
			title: "Ready to See Face Authentication Without a Face Database?",
			lead: "Book a personalized demo and test it on your own login flow.",
			cta: { href: DEMO, label: "Book a Live Demo" },
		}),
		gaps({
			title: "Face Authentication With Built-In Quantum-Safe Encryption",
			lead: "A stolen password can be reset. A stolen face template can't. That makes stored biometrics the worst data to lose to future quantum attacks. HumanAuthn stores none, and protects every token with quantum-safe encryption.",
			two: true,
			items: [
				[
					"Stored Face Templates",
					esc("A template stolen today can be decrypted tomorrow, and the face can never be reset."),
					"No Face Stored",
					esc("There is no template to steal, now or later."),
				],
				[
					"Fixed Credentials",
					esc("Most systems can't replace a biometric once it is exposed."),
					"Revocable Face Tokens",
					esc("Replace any token without changing the face behind it, all protected by quantum-safe encryption."),
				],
			],
			cta: { href: DEMO, label: "Talk to Us About Quantum-Safe Security" },
		}),
		industries({
			title: "Face Authentication for Login, Recovery and High-Risk Actions",
			lead: "Use HumanAuthn wherever your app needs to know it's really your customer, in banking, fintech, crypto, e-commerce and more.",
			items: [
				[IA.passkey, esc("Customer Login"), `Add a face check to ${link(PASSWORDLESS, "passkey sign-in")}.`],
				[IA.phone, esc("Account Recovery"), esc("Get customers back in on a new device, with no tickets.")],
				[IA.checkCircle, esc("Step-Up Checks"), esc("Confirm the right person before payments or profile changes.")],
				[IA.idCard, link(DIGITAL, "Digital ID Presentation"), esc("Prove the holder is the person the ID was issued to.")],
			],
			cta: { href: DEMO, label: "Talk to Us About Your Use Case" },
		}),
		faq(FAQ),
		finalBand({
			title: "Know It's Your Customer. Keep No Faces.",
			lead: "See HumanAuthn face authentication on your own login flow.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		path: "/products/face-authentication/",
		url: "https://humanauthn.com/products/face-authentication/",
		title: "Face Authentication Solution, No Faces Stored | HumanAuthn",
		description:
			"A face authentication solution with a 1:1 match and liveness on every check. No face images or templates stored, API and SDK ready. Request a demo.",
		faq: FAQ,
		main,
	});
}
