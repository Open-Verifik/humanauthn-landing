/**
 * Three glossary terms added together. Imported by glossary.js.
 * Copy follows the source documents. Related labels resolve to existing
 * pages by term or alias; names without a page stay plain text.
 */

export const glossaryBatch = [
	{
		id: "biometrics-and-trust",
		term: "Biometrics and Trust",
		aliases: [],
		title: "Biometrics and Trust Explained — HumanAuthn",
		description:
			"Learn how biometrics supports digital trust through enrollment, live verification, secure processing, and clear limits on what a successful match proves.",
		topic: "Identity and Access Management",
		definition:
			"Biometrics and trust describes how recognition of a person's biological or behavioral characteristics contributes evidence for identity and access decisions within a defined security and privacy framework.",
		sections: [
			{
				heading: "What does biometrics and trust mean?",
				paragraphs: [
					"Biometrics uses characteristics such as facial features, fingerprints, or voice patterns to help recognize a person. Trust concerns whether a service has sufficient evidence to rely on a particular claim. Bringing the two together means asking what a biometric result establishes, how it was obtained, and which decision it can reasonably support.",
					"The phrase is an umbrella concept rather than the name of one authentication standard. A face comparison might help connect a returning customer to an enrollment. A fingerprint check might activate a device credential. These interactions use biometrics, but they establish different relationships and expose information to different parties.",
					"In NIST's authentication guidance, biometric comparison is probabilistic, and biometric characteristics are not treated as secrets. A matching result is therefore evidence within a process, rather than an infallible statement about identity. The service must also consider enrollment quality, capture integrity, attack resistance, and how the result reaches the application.",
					"For HumanAuthn, the practical focus is the relationship between a digital interaction and an enrolled person. That relationship can complement credential-based sign-in while the application retains responsibility for permissions, session security, and recovery.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish the enrollment relationship. The service first determines which person or account the biometric reference represents. Identity proofing, where required, connects an applicant to accepted identity evidence. A later match cannot repair an enrollment that attached the wrong person to an account. Identity proofing and enrollment therefore establish an important part of the surrounding trust.",
					"Select the recognition task. One-to-one verification compares a sample with the reference associated with a claimed identity. One-to-many identification searches a collection for possible candidates. They answer different questions; a verification result does not establish that the person has no other accounts anywhere.",
					"Evaluate the current capture. The system needs suitable input and controls appropriate to the threat. Presentation attack detection addresses attacks presented to a sensor, while capture-channel controls address risks such as injected media. Liveness evidence and a comparison with an enrolled person contribute different parts of the decision.",
					"Validate the result in context. The application associates an accepted outcome with the intended account and current request. A previous successful match should not become approval for an unrelated action. For a payment or recovery change, the service can require fresh evidence tied to that operation.",
					"Understand the processing boundary. A local authenticator, a remote verification service, and an architecture designed to avoid a central biometric database have different data flows. WebAuthn's local biometric model, for example, does not reveal that biometric data to the website. The application receives a credential response, not the underlying facial image or fingerprint.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Biometrics can help make account interactions both usable and more closely connected to the enrolled person. Its value is clearest when a service identifies a specific gap: verifying the returning customer before an important change, for example, rather than assuming that access to a browser session is sufficient.",
					"Trust also depends on how the system handles mistakes. A false match can admit an impostor; a false non-match can reject a legitimate person. Evaluation should consider the intended population, devices, capture conditions, and attack methods. A single accuracy percentage does not describe every aspect of operational performance.",
					"Privacy is part of this relationship. Organizations should understand which raw captures, templates, derived data, and logs exist, who can access them, and how long they remain available. Encrypting a biometric database protects stored information under a key-management design; it is different from an architecture that avoids retaining such a database.",
					"A successful match does not establish legal identity, global uniqueness, informed consent, or authority to perform every action. Those claims require their own evidence and policies. Clear explanations help customers understand the check and help security teams assess the assurance it actually provides.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Customer account changes: a portal keeps its normal passkey sign-in and requests fresh person verification before changing a recovery destination. The application links the outcome to that change and sends the appropriate account notification.",
					"Workforce access: an employer enrolls an employee through a controlled process and uses an appropriate verification method for sensitive access. Employment status and job permissions remain separate conditions that can change independently of a biometric match.",
					"Healthcare portals: a provider can use person verification to strengthen the connection between a returning patient and an existing record. It also needs a controlled route for people who cannot complete the standard check and a process for correcting enrollment errors.",
				],
			},
		],
		related: [
			"Biometric Authentication",
			"Liveness Detection",
			"Identity Proofing",
			"Proof of Humanity",
			"Proof of Presence",
			"WebAuthn",
			"Passkey",
			"Authentication",
			"Authorization",
			"Account Recovery",
			"Biometric Root of Trust",
			"Presentation Attack Detection",
			"Biometric Template",
			"Biometric Tokenization",
			"Hardware Root of Trust",
		],
		relatedParagraphs: [
			"Biometric Authentication and Liveness Detection explain recognition and capture checks. Identity Proofing concerns the identity relationship established at enrollment. Proof of Humanity and Proof of Presence concern human participation and its timing.",
			"WebAuthn and Passkey explain credential-based authentication. Authentication, Authorization, Account Recovery, and Biometric Root of Trust describe other parts of the identity and access design.",
			"Presentation Attack Detection, Biometric Template, Biometric Tokenization, and Hardware Root of Trust explain capture checks, reference data, protected representations, and device anchors.",
		],
		references: [
			{
				label: "NIST SP 800-63B-4, section 3.2.3: Use of Biometrics",
				href: "https://pages.nist.gov/800-63-4/sp800-63b/authenticators/#biometric_use",
			},
			{
				label: "NIST SP 800-63A-4: Identity Proofing and Enrollment",
				href: "https://pages.nist.gov/800-63-4/sp800-63a.html",
			},
			{
				label: "W3C Web Authentication Level 2, section 14.3: Authenticator-local Biometric Recognition",
				href: "https://www.w3.org/TR/webauthn-2/#sctn-biometric-privacy",
			},
		],
	},
	{
		id: "cryptographic-foundations",
		term: "Cryptographic Foundations",
		aliases: [],
		title: "What Are Cryptographic Foundations? — HumanAuthn",
		description:
			"Understand the foundations of cryptography: encryption, hashes, signatures, key establishment, randomness, and the key management that connects them.",
		topic: "Cryptography and Security",
		definition:
			"Cryptographic foundations are the mathematical techniques, algorithms, and key-management principles used to protect information and verify digital interactions.",
		sections: [
			{
				heading: "What are cryptographic foundations?",
				paragraphs: [
					"Cryptographic foundations are the building blocks behind secure communications, protected data, and verifiable digital evidence. They explain how a system can keep information confidential, detect unauthorized changes, establish shared secrets, and verify signatures without treating every security task as the same operation.",
					"The phrase describes a field of supporting concepts, rather than one algorithm or product. A secure application combines suitable primitives through a defined protocol. It also needs correct implementation, trusted inputs, and policies for managing the keys on which those operations depend.",
					"Encryption, hashing, and signing have different purposes. Encryption protects readable information so that it can be recovered with the appropriate key. Hashing produces a digest rather than reversible ciphertext. Signing creates evidence that can be checked with a corresponding verification key. Confusing these functions leads to misleading claims about what a system protects.",
					"For HumanAuthn integrations, these distinctions help separate evidence about a person from protection of the messages and credentials carrying that evidence. A strong cryptographic result still needs a trustworthy connection to the intended account, request, and application policy.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Symmetric encryption protects data using shared secret key material. AES is a widely used example. Real applications must select an appropriate mode or construction and meet its requirements; naming AES alone does not describe how a complete system handles integrity, nonces, or key protection.",
					"Public-key techniques use related public and private keys for particular tasks. In a digital signature scheme, the private key signs and the public key verifies. Signature verification supports integrity and a relationship to the signing key. It does not encrypt the signed content or establish, by itself, that the claims in the content are true.",
					"Hash functions produce compact digests. SHA-256 is a concrete example used within larger constructions. A bare hash does not establish who created a message, because someone who changes both the message and its unprotected hash can replace them together. A message authentication code such as HMAC adds a secret key to an integrity and authentication mechanism.",
					"Key establishment lets participants obtain shared secret material using an appropriate protocol. Key derivation then produces keys for particular purposes from suitable input material. HKDF illustrates how a derivation function can support a protocol; it does not turn an easily guessed input into an unpredictable secret simply by processing it.",
					"Randomness and key management support the whole design. Secret keys require suitable generation and protection. Challenges and nonces have protocol-specific freshness or uniqueness requirements. The organization must also handle access to keys, their permitted uses, replacement, retirement, and compromise. Key lifecycle management is part of the foundation, rather than an optional task after an algorithm is chosen.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Understanding the foundations makes security claims easier to assess. A claim that data is encrypted leaves practical questions unanswered: which data, where it is decrypted, who controls the key, and what happens after an account or key is compromised. These details determine whether the protection matches the actual threat.",
					"The same reasoning applies to identity. A signature may establish that a key produced a response, while enrollment establishes why the application associates that key with an account. A person-verification result contributes another kind of evidence. The application must combine these facts deliberately rather than interpreting any cryptographic success as complete proof of identity or authorization.",
					"Protocols coordinate the components. TLS 1.3, for example, combines key establishment, authentication mechanisms, key derivation, and authenticated encryption to protect a connection. Its confidentiality does not replace application permissions or protect information after an authorized endpoint has exposed it.",
					"Foundations also support change. An organization that understands where algorithms and keys are used can assess migration requirements without assuming that every component must change in the same way. ML-KEM is an example of a post-quantum mechanism for establishing shared secrets; it has a different role from a digital signature algorithm.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Secure customer portals: a service uses a secure transport protocol for the connection, a credential mechanism for sign-in, and server-side policy for access. These controls cooperate, while each addresses a different part of the interaction.",
					"Signed verification results: an application validates the expected issuer and protected content, then checks that the result belongs to its current request. It should reject a correctly signed result intended for another recipient or an earlier operation when the protocol requires that distinction.",
					"Encrypted business records: an organization protects stored records under a documented key-management design. Backup, recovery, and key replacement arrangements determine whether legitimate users can regain the data after a failure and what access an attacker could obtain from a stolen backup.",
				],
			},
		],
		related: [
			"Symmetric Encryption",
			"AES",
			"Public-Key Cryptography",
			"Public Key",
			"Digital Signature",
			"Hash Function",
			"SHA-256",
			"TLS",
			"Public Key Infrastructure",
			"Forward Secrecy",
			"Post-Quantum Cryptography",
			"Key Encapsulation Mechanism",
			"ML-KEM",
			"Crypto Agility",
			"Private Key",
			"Key Derivation Function",
		],
		relatedParagraphs: [
			"Symmetric Encryption, AES, Public-Key Cryptography, Public Key, and Digital Signature explain the major mechanisms. Hash Function and SHA-256 cover digests; TLS and Public Key Infrastructure show how mechanisms support larger systems.",
			"Forward Secrecy, Post-Quantum Cryptography, Key Encapsulation Mechanism, ML-KEM, and Crypto Agility address protection over time and changes to cryptographic systems.",
			"Private Key and Key Derivation Function explain protected key material and the derivation of working keys.",
		],
		references: [
			{ label: "NIST FIPS 197: Advanced Encryption Standard", href: "https://csrc.nist.gov/pubs/fips/197/final" },
			{ label: "NIST FIPS 186-5: Digital Signature Standard", href: "https://csrc.nist.gov/pubs/fips/186-5/final" },
			{ label: "NIST FIPS 180-4: Secure Hash Standard", href: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final" },
			{ label: "RFC 2104: HMAC", href: "https://www.rfc-editor.org/rfc/rfc2104.html" },
			{ label: "RFC 5869: HKDF", href: "https://www.rfc-editor.org/rfc/rfc5869.html" },
			{
				label: "NIST SP 800-57 Part 1, Revision 5: Recommendation for Key Management",
				href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final",
			},
			{ label: "RFC 8446: TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc8446.html" },
			{ label: "NIST FIPS 203: ML-KEM", href: "https://csrc.nist.gov/pubs/fips/203/final" },
		],
	},
];
