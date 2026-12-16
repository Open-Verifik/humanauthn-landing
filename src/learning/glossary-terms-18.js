/**
 * Eighteen glossary terms from the Biometrics and Trust, Cryptographic Foundations,
 * and Digital Identity documents. English copy follows those documents.
 * digital-identity replaces the earlier overview entry with the same slug.
 */

export const glossaryTerms18 = [
	{
		id: "liveness-detection",
		term: "Liveness Detection",
		aliases: [],
		title: "What Is Liveness Detection? — HumanAuthn",
		description: "Learn what liveness detection checks, how active and passive methods differ, and how it supports biometric verification and account access.",
		topic: "Identity and Access Management",
		definition: "Liveness detection is the assessment of biological or behavioral evidence to help determine whether a biometric capture comes from a living person present during the capture.",
		sections: [
			{
				heading: "What is Liveness Detection?",
				paragraphs: [
					"Liveness detection adds a participation check to a biometric interaction. A facial comparison asks whether a capture resembles the enrolled person. A liveness check asks whether the capture contains the evidence of a live person that the chosen method expects. A photograph can resemble a customer closely while failing a suitable liveness assessment.",
					"Active methods ask the person to perform an action, such as following an instruction. Passive methods evaluate available signals without requiring that additional action. These labels describe the interaction, rather than a universal ranking of security. Capture method, evaluated attacks, and implementation determine the protection.",
					"In NIST's identity proofing terminology, liveness detection is a subset of presentation attack detection. Detecting an attack presented to a camera is also different from detecting fabricated media inserted into an application after capture.",
					"For an application using HumanAuthn, liveness can contribute evidence that a person is participating in the current verification. The service still needs to associate that person with the intended enrollment and request.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Define the intended capture. The service selects supported devices, biometric modality, and user interaction. A browser camera, specialized sensor, and supervised kiosk provide different signals and require different controls.",
					"Collect a fresh sample. The system obtains the images, video, or other measurements required by its method. It establishes which request the capture belongs to and considers whether an attacker can replace the input through a modified client or compromised channel.",
					"Evaluate the expected evidence. The method may examine appearance, motion, depth, challenge responses, or other supported signals. The combination is implementation-specific. Requiring a blink or head movement does not independently establish resistance to every replay or synthetic-media attack.",
					"Apply the decision policy. The service interprets the outcome together with capture quality, biometric comparison, and other required evidence. Scores from different products may use different scales; a high score should not be described as a probability of genuine participation without supporting calibration.",
					"Handle failures appropriately. The application allows a controlled retry or accessible alternative where appropriate. It distinguishes unusable capture from evidence of an attack where supported, and avoids turning repeated failures into an uncontrolled bypass.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Liveness detection helps address a gap that matching alone leaves open: an attacker may possess a convincing representation of another person's face. A service can require additional live-participation evidence before accepting that representation as part of a sensitive interaction.",
					"Evaluation must reflect deployment conditions. Results depend on attack materials, cameras, environments, and genuine users. A successful laboratory test does not establish protection against every production attack. Appropriate testing and monitoring help determine whether the method remains useful.",
					"A live person can still be an impostor, act under coercion, or approve a misleading request. Establishing live participation does not establish legal identity, global uniqueness, or permission to change an account. Those conclusions require additional evidence and policy.",
					"A useful deployment specifies when fresh evidence is necessary and how long the result remains acceptable. This keeps a successful check connected to a meaningful decision instead of turning it into a permanent label for the account.",
					"Freshness and consent need separate treatment. An application can obtain a live capture while showing the user an unclear explanation of the action. For important account changes, the interface should identify the requested operation and the server should connect acceptance to those details, rather than treating the presence of a live face as blanket approval.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Remote enrollment: a service combines a live capture with a comparison to accepted identity evidence. Document validation and the applicant's association with that evidence remain separate parts of the enrollment decision.",
					"Recovery changes: a customer portal requests a fresh live-person check before replacing a recovery destination. The result is bound to the current account and change request rather than accepted as a reusable approval.",
					"Employee verification: a business uses an appropriate capture process for a sensitive workflow. It provides a controlled alternative for employees whose devices or circumstances prevent a successful standard capture.",
				],
			},
		],
		related: ["Presentation Attack Detection", "Biometric Template", "Biometric Authentication", "Proof of Humanity", "Proof of Presence", "Identity Proofing", "Account Recovery", "HumanAuthn"],
		relatedParagraphs: [
			"Presentation Attack Detection covers attacks presented to a biometric sensor. Biometric Template and Biometric Authentication explain recognition and reference data.",
			"Proof of Humanity, Proof of Presence, Identity Proofing, Account Recovery, and HumanAuthn explain decisions that may use live-participation evidence.",
		],
		references: [
			{ label: "NIST SP 800-63A-4: Identity Proofing and Enrollment", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
			{ label: "NIST SP 800-63B-4: Authentication and Authenticator Management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
		],
	},
	{
		id: "presentation-attack-detection",
		term: "Presentation Attack Detection",
		aliases: ["PAD"],
		title: "What Is Presentation Attack Detection? — HumanAuthn",
		description: "Understand presentation attack detection, the spoofing attempts it addresses, and how it differs from liveness, matching, and capture-channel protection.",
		topic: "Identity and Access Management",
		definition: "Presentation attack detection, or PAD, is the automated assessment of a biometric presentation to identify attempts to interfere with the biometric system through its capture interface.",
		sections: [
			{
				heading: "What is Presentation Attack Detection?",
				paragraphs: [
					"A presentation attack occurs when someone presents an artifact or manipulated characteristic to a biometric capture system to affect its behavior. Examples include a printed facial image, replayed video, artificial fingerprint, or mask, depending on the modality and attack.",
					"PAD evaluates the presentation rather than simply asking whose biometric characteristics it resembles. A face matcher can find strong similarity between a photograph and an enrolled customer. PAD adds an assessment intended to distinguish acceptable presentations from the attacks it is designed and tested to recognize.",
					"NIST's identity proofing guidance distinguishes liveness detection as part of the broader PAD vocabulary. Neither label is a promise of complete spoofing resistance. The supported signals and evaluated attack classes determine what a result means.",
					"Injection targets another boundary: media can be substituted through software or a compromised capture pipeline. Protection against an object held in front of a sensor does not automatically establish protection against fabricated input delivered behind that sensor.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Specify the presentation interface. The system identifies the sensor, capture process, and expected user behavior. This defines where a presentation attack can enter and which assessment signals are available.",
					"Inspect the sample. The method examines supported characteristics such as texture, material properties, depth, temporal behavior, or a response to an instruction. Different methods require different inputs and operating conditions.",
					"Produce an assessment. The component returns its documented output. The application should understand whether this means accepted presentation, suspected attack, insufficient quality, or another state. A generic success flag can hide distinctions important to retries and support.",
					"Combine independent checks. The application also evaluates biometric correspondence, enrollment status, request freshness, and required device or channel evidence. An acceptable presentation is not the same as a match to the correct account holder.",
					"Test relevant conditions. Evaluation considers attack types, devices, environments, and genuine users. Teams need to know which attacks were included and whether the production configuration matches the evaluated operating point.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"PAD helps prevent a biometric system from accepting a representation of a person as sufficient evidence of participation. This matters in remote services where facial images or other representations may already be available to an attacker.",
					"ISO/IEC 30107-3 addresses testing and reporting for presentation attacks at the biometric capture device. Its scope does not establish the security of every surrounding system component. A tested PAD mechanism still needs a properly protected integration.",
					"The distinction between presentation and injection changes engineering priorities. Improving camera-side checks while accepting arbitrary uploaded results from an untrusted client can leave the workflow vulnerable. Trust must extend from capture through validation and the server-side decision.",
					"Lighting, device capability, accessibility needs, and capture quality can influence legitimate users' experiences. Clear retry rules and controlled alternatives help preserve security without forcing support staff to improvise an easier, undocumented path into an account.",
					"Test reports are most useful when their limits are visible. A buyer should be able to identify the evaluated attack instruments, sensor arrangement, operating settings, and genuine-user conditions. Detection against one set of presentations does not justify a claim about all possible media or future attack techniques. The complete integration also needs a reliable way to receive and validate the assessment without trusting an attacker-controlled success flag.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Banking enrollment: a service assesses a facial presentation and separately checks correspondence with accepted identity evidence. Enrollment succeeds only when all required checks satisfy the application's policy.",
					"Access kiosks: a deployment evaluates presentations to its supported camera or fingerprint sensor. The result is specific to that arrangement and should not be assumed to cover every remote browser or mobile implementation.",
					"Sensitive account operations: an application using HumanAuthn can require an appropriately protected live-person interaction before registering a new authenticator. The server validates the complete outcome and binds it to that registration.",
				],
			},
		],
		related: ["Liveness Detection", "Biometric Authentication", "Biometric Template", "Proof of Presence", "Identity Proofing", "Hardware Root of Trust", "Biometric Root of Trust"],
		relatedParagraphs: [
			"Liveness Detection concerns evidence of a living participant. Biometric Authentication and Biometric Template concern recognition and reference data.",
			"Proof of Presence, Identity Proofing, Hardware Root of Trust, and Biometric Root of Trust explain the larger architecture. Capture integrity and injection resistance address additional boundaries.",
		],
		references: [
			{ label: "NIST SP 800-63A-4: Identity Proofing and Enrollment", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
			{ label: "ISO/IEC 30107-3:2023: PAD Testing and Reporting, public scope", href: "https://www.iso.org/standard/79520.html" },
			{ label: "NIST SP 800-63B-4: Authentication and Authenticator Management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
		],
	},
	{
		id: "biometric-template",
		term: "Biometric Template",
		aliases: [],
		title: "What Is Biometric Template? — HumanAuthn",
		description: "Learn what biometric templates contain, how recognition systems compare them, and why storage, matching, and protection affect privacy and security.",
		topic: "Identity and Access Management",
		definition: "A biometric template is a representation of features extracted from a biometric sample and used by a recognition system for comparison with other biometric data.",
		sections: [
			{
				heading: "What is Biometric Template?",
				paragraphs: [
					"A template helps software compare measurements of a person. A facial recognition model might convert a capture into a numerical representation; a fingerprint system might record selected distinguishing features. The representation is designed for the recognition method rather than ordinary visual inspection.",
					"A template differs from the original capture, but that difference does not make it harmless or anonymous. It supports a recognition relationship. Its potential for comparison, linkage, or reconstruction depends on format, model, protection scheme, and information available to an attacker.",
					"A biometric reference is information against which a new sample is compared. A template can serve as that reference, although references need not all use the same representation. Embedding and feature vector describe particular representations whose precise relationship to a template depends on the system.",
					"ISO/IEC 24745 addresses biometric information protection, including the binding between biometric and identity references. This is both an architectural and storage concern: a system must protect the reference and its connection to the correct person or account.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Capture enrollment input. The system obtains suitable biometric samples. Capture quality, attack checks, and the correctness of the enrollment relationship affect what future comparisons can establish.",
					"Extract a representation. The method computes the features it needs and associates the resulting data with the reference. Small size or absence of a human-readable image does not establish that the representation contains no biometric information.",
					"Compare a later sample. A one-to-one comparison evaluates a claimed account; a one-to-many search evaluates candidates in a collection. These uses have different operational and privacy implications.",
					"Interpret correspondence. The application applies its configured threshold and other required checks. Measurements vary, so a genuine person need not produce identical values each time. A match is a comparison outcome under a policy rather than mathematical identity of the inputs.",
					"Protect and maintain the reference. Storage location, encryption, access control, retention, and replacement arrangements determine exposure. NIST's biometric guidance distinguishes local and central comparison, which create different data flows and trust boundaries.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Templates often sit at the center of recognition. If a reference is attached to the wrong account, future matches can reproduce that initial mistake. If an attacker replaces it, the system may begin recognizing the attacker's biometric as the legitimate account holder.",
					"Encryption at rest protects particular access scenarios under a key-management design. It does not mean that the template ceases to be biometric data or that an authorized matching service can never access a usable representation.",
					"Rotating an encryption key changes protection around stored information; it does not change the underlying face or fingerprint. Some protected-template constructions support renewability or unlinkability under defined assumptions. Those properties require evidence for the actual construction.",
					"Model changes also need a lifecycle plan. New representations may not be compatible with old references. A migration should explain whether re-enrollment, conversion, or another supported process is necessary and how the correct account binding is preserved.",
					"Access to the enrollment relationship deserves protection alongside access to the feature data. Changing an account identifier, copying a reference to another account, or restoring an outdated backup can affect whom the system recognizes even without revealing the original biometric. Administrators therefore need controlled update and restoration processes, and records sufficient to investigate unexpected enrollment changes without unnecessarily retaining raw captures.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Device authentication: an authenticator performs a local biometric comparison before a credential operation. Under WebAuthn's local biometric model, the website receives a credential response rather than the biometric data used for that comparison.",
					"Remote verification: a service compares fresh capture with a stored customer reference. Its documentation explains which representations are retained, which components can use them, and how records are deleted or updated.",
					"Architecture evaluation: a HumanAuthn project distinguishes protected reference storage from a design intended to avoid retaining a biometric template database. The assessment examines stored artifacts and operational access rather than interchangeable product labels.",
				],
			},
		],
		related: ["Biometric Tokenization", "Liveness Detection", "Presentation Attack Detection", "Identity Proofing", "Biometric Root of Trust", "Hardware Root of Trust", "Authentication"],
		relatedParagraphs: [
			"Biometric Tokenization describes substitute artifacts and protected representations. Liveness Detection and Presentation Attack Detection assess different aspects of a current capture.",
			"Identity Proofing, Biometric Root of Trust, Hardware Root of Trust, and Authentication explain the surrounding identity relationship and security boundaries.",
		],
		references: [
			{ label: "ISO/IEC 24745:2022: Biometric Information Protection, public scope", href: "https://www.iso.org/standard/75302.html" },
			{ label: "NIST SP 800-63B-4: Authentication and Authenticator Management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
			{ label: "W3C Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
		],
	},
	{
		id: "biometric-tokenization",
		term: "Biometric Tokenization",
		aliases: [],
		title: "What Is Biometric Tokenization? — HumanAuthn",
		description: "Understand the different meanings of biometric tokenization and the questions that determine what information a token-based design actually protects.",
		topic: "Identity and Access Management",
		definition: "Biometric tokenization is the use of a token or protected representation in place of biometric-related information within a defined system, with security properties determined by the underlying construction.",
		sections: [
			{
				heading: "What is Biometric Tokenization?",
				paragraphs: [
					"Biometric tokenization describes a family of approaches rather than one universal standard or algorithm. It lets an application work with a substitute artifact while reducing some exposure of biometric information or the identity relationship behind it.",
					"A token can mean different things. One design issues an opaque identifier pointing to a template elsewhere. Another uses a protected transformation of features. A biometric cryptosystem may involve biometric input in recovering or binding cryptographic material. These arrangements retain different information.",
					"A token alone is not evidence that biometric data has been eliminated. A reference token can move access to a repository without changing its contents. An encrypted representation may still contain biometric-derived data. Irreversibility and unlinkability require analysis of the actual construction and available auxiliary information.",
					"HumanAuthn's public overview describes a specific approach involving biometric input, stored randomness, and temporary cryptographic operations. That architecture should be evaluated on its documented properties rather than treated as the definition of every biometric tokenization product.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Specify the original information. Identify its role in recognition or verification and the components that need access. This makes clear which exposure the substitute artifact is intended to reduce.",
					"Define the construction. Document whether the token is an index, protected biometric representation, credential, or another artifact. Identify mappings, secret material, and biometric input needed to use it.",
					"Establish the binding. Connect the token to the correct enrollment, account, and purpose. If an attacker substitutes that relationship, protection of the contents alone may not preserve the identity decision.",
					"Evaluate exposure. Consider stolen tokens, repository access, compromised keys, and related records. Biometric information protection addresses confidentiality, integrity, and renewability or revocability. The token label does not independently establish those properties.",
					"Plan replacement. Define creation of replacement tokens, invalidation of old artifacts, handling of supporting data, and continuity of legitimate access. Revoking a token and deleting biometric information from every relevant system are separate operations.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Tokenization can reduce unnecessary distribution. An application may need a verified result or service-specific handle instead of a reusable biometric representation. Giving components only what their tasks require can reduce exposure and clarify trust boundaries.",
					"Risk can also move elsewhere. A central repository behind reference tokens still needs protection. A construction dependent on a key still needs appropriate key management. Evaluators should follow data and authority through the complete process.",
					"Clear terminology prevents overclaiming. Tokenization does not automatically establish anonymity, regulatory compliance, immunity to reconstruction, or resistance to every impersonation attack. The useful question is what an attacker obtains and what further evidence is required for acceptance.",
					"Operational behavior matters too. Logs, exports, caches, recovery records, and legacy backups can retain information outside the primary token store. The assessment should account for these artifacts instead of examining only the application's newest database column.",
					"A practical review can begin with a breach scenario: assume the primary token store is copied, then identify any additional mappings, keys, or services the attacker needs. Repeat the exercise for compromise of the verification service and for misuse by an authorized operator. Different outcomes show why a small or opaque artifact is not a complete security description. Documentation should also distinguish renewal of a service-specific token from changing the person's underlying biometric characteristics, which is usually much harder or impossible to do in the same way.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Verification APIs: an application stores a service-specific handle and requests an authenticated result when needed. Its privacy assessment still examines what the verification service retains and the authority represented by that handle.",
					"Portable artifacts: a credential or code carries protected information associated with enrollment. The verifier determines whether possession is sufficient or whether the operation requires a fresh person check.",
					"Migration reviews: an organization inventories tokens, legacy backups, logs, mappings, and recovery paths when replacing a template repository. A token-based interface does not establish that all earlier biometric copies have disappeared.",
				],
			},
		],
		related: ["Biometric Template", "Key Derivation Function", "Public-Key Cryptography", "Biometric Root of Trust", "Proof of Authenticity", "Verifiable Credential", "Account Recovery"],
		relatedParagraphs: [
			"Biometric Template identifies recognition reference data. Key Derivation Function and Public-Key Cryptography explain mechanisms that some protected constructions use.",
			"Biometric Root of Trust, Proof of Authenticity, Verifiable Credential, and Account Recovery explain binding, verification, and lifecycle questions around tokens.",
		],
		references: [
			{ label: "HumanAuthn Technical Overview", href: "https://docs.verifik.co/biometrics/humanauthn/" },
			{ label: "ISO/IEC 24745:2022: Biometric Information Protection, public scope", href: "https://www.iso.org/standard/75302.html" },
			{ label: "NIST SP 800-63A-4: Identity Proofing and Enrollment", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
		],
	},
	{
		id: "hardware-root-of-trust",
		term: "Hardware Root of Trust",
		aliases: [],
		title: "What Is Hardware Root of Trust? — HumanAuthn",
		description: "Learn how hardware roots of trust anchor device security, protect selected operations, and support keys, software verification, and attestation.",
		topic: "Identity and Access Management",
		definition: "A hardware root of trust is a hardware-based component or set of functions that a system relies on as a starting point for specified security guarantees.",
		sections: [
			{
				heading: "What is Hardware Root of Trust?",
				paragraphs: [
					"A root of trust anchors a security chain. Other components depend on its behavior when checking software, protecting key operations, or evaluating a device. Hardware provides a boundary intended to make selected operations harder to alter or expose through ordinary application software.",
					"Examples include functions implemented through a Trusted Platform Module, secure element, or processor security subsystem. These technologies have different threat models, interfaces, and assurance properties. Their capabilities should not be assumed interchangeable.",
					"The Trusted Computing Group's TPM specifications provide one concrete framework for protected key operations and platform measurements. A TPM's presence does not itself establish secure application enrollment, correct verification, or appropriate permissions.",
					"Device evidence and person verification address different questions. A device may provide trustworthy evidence about a protected key without establishing that its current user is the customer enrolled by a service. An application can combine device evidence with a separate person-verification requirement.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Identify trusted functions. Specify what is relied upon, such as an initial boot check, measurement operation, protected storage, or signing. Naming those functions is more informative than simply calling a chip secure.",
					"Establish the boundary. Restrict access to selected state and operations. A design may limit key export, require authorization for key use, or isolate processing. Its protection depends on hardware, configuration, and surrounding software.",
					"Extend trust. A boot process may verify signed software before execution or record measurements for later assessment. Verification and measurement are distinct: recording a value does not independently decide whether it is acceptable.",
					"Validate evidence. Attestation can communicate evidence about components or measured state. The relying service needs accepted verification material, freshness, and a policy for interpretation. A valid signature on a measurement is not equivalent to an approved state.",
					"Maintain the lifecycle. Provisioning, firmware changes, key replacement, decommissioning, and incident response affect trust. The organization must know how legitimate updates remain authorized and how retired or compromised devices stop being accepted.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Hardware protection can reduce exposure when ordinary software is compromised. Keeping private material behind a suitable protected interface changes what an attacker obtains from copying disks or stealing files. It does not prevent every misuse of an already authorized operation.",
					"A protected device can still receive malicious requests, run vulnerable surrounding software, or be used by someone with unintended access. Hardware assurance must connect to an application policy deciding which operations are allowed and under what conditions.",
					"WebAuthn also illustrates the distinction between a protocol and its implementations. Its interface works with different authenticators and credential arrangements. Applications should evaluate the available evidence rather than assume that every public-key response has identical hardware properties.",
					"Recovery and replacement are part of the architecture. Device loss may require controlled registration of another authenticator, while device compromise may require withdrawing trust and reviewing sessions or activity. These are application decisions beyond the existence of a hardware component.",
					"Attestation evidence is also time- and purpose-dependent. A service may care about the state reported for a particular request rather than a successful check from an earlier session. Its policy should identify the trusted components, accepted measurements, and consequence of missing evidence. A device can be suitable for one workflow and unsuitable for another. Making those decisions explicit lets hardware evidence inform access without implying that every action from an accepted device is legitimate or that a particular human approved it.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Enterprise laptops: an organization validates attestation evidence and evaluates measured state under its device policy. Merely detecting that a module exists is insufficient approval for access.",
					"Credential protection: a component permits signing while restricting access to private material. The service also protects registration of the corresponding public key to the correct account.",
					"HumanAuthn integrations: a service evaluates device-held credential evidence alongside a fresh enrolled-person check. It binds the outcomes to the account and action while retaining authorization and recovery rules.",
				],
			},
		],
		related: ["Public Key", "Private Key", "Digital Signature", "Public-Key Cryptography", "WebAuthn", "Passkey", "Biometric Root of Trust", "Proof of Presence", "Authentication", "Account Recovery"],
		relatedParagraphs: [
			"Public Key, Private Key, Digital Signature, and Public-Key Cryptography explain supported key operations. WebAuthn and Passkey describe account credentials.",
			"Biometric Root of Trust, Proof of Presence, Authentication, and Account Recovery address person relationships and account lifecycle questions.",
		],
		references: [
			{ label: "Trusted Computing Group: TPM 2.0 Library Specifications", href: "https://trustedcomputinggroup.org/resource/tpm-library-specification/" },
			{ label: "W3C Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "NIST SP 800-63B-4: Authentication and Authenticator Management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
		],
	},
	{
		id: "biometric-root-of-trust",
		term: "Biometric Root of Trust",
		aliases: [],
		title: "What Is Biometric Root of Trust? — HumanAuthn",
		description: "Understand how biometric evidence can anchor an identity relationship and why a biometric root of trust requires a precise architecture and threat model.",
		topic: "Identity and Access Management",
		definition: "A biometric root of trust is an architectural approach in which a protected relationship to an enrolled person's biometric characteristics helps anchor specified identity or credential operations.",
		sections: [
			{
				heading: "What is Biometric Root of Trust?",
				paragraphs: [
					"The concept describes where an architecture places part of its confidence in the person behind an interaction. Biometric verification contributes to whether a sensitive credential or identity operation is accepted in connection with the enrolled person.",
					"The phrase does not identify one universal protocol, algorithm, or certification. A system might use biometrics to activate a device key, help recover material through a protected construction, or verify a person before accepting an application result. These mechanisms require different security arguments.",
					"HumanAuthn's public documentation uses a biometric trust model in explaining person verification and cryptographic operations. The terminology should be read with the enrollment process, stored artifacts, capture controls, and verification design rather than as independent proof of every claimed property.",
					"A biometric characteristic is not equivalent to a uniformly random secret. Faces and fingerprints can be observed, and measurements vary. A protected construction must explain variability, impersonation attempts, and exposure of related information.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish the person relationship. Enrollment determines whom the system is meant to recognize and which identity or account is connected to that person. A wrong initial binding can undermine every subsequent verification.",
					"Define the operation. State whether success activates a credential, contributes to recovering key material under a specified construction, or returns a verification outcome. Scope must be explicit rather than described as unlimited trust in the user.",
					"Protect the interaction. Evaluate capture quality, required participation evidence, and relevant attacks. Presentation attacks and substituted media in a capture channel require controls at different boundaries.",
					"Bind the result. Connect acceptance to the account, request, recipient, and validity conditions. A biometric event from another interaction should not become approval for an unrelated transaction.",
					"Support controlled changes. Define replacement, recovery, revocation, and exceptions. Explain which random material, credentials, or records can be renewed and what happens if ordinary biometric verification is unavailable or suspected of compromise.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"The concept highlights a useful question: does a request remain connected to the person originally enrolled, beyond the availability of a device or credential? That may matter before registering a replacement authenticator or accepting a sensitive account change.",
					"Hardware and biometric trust can complement each other. Hardware can protect keys or capture components while biometric evidence contributes the person relationship. Software, devices, protocols, and server policy remain part of the complete security system.",
					"NIST's authentication requirements place conditions on biometric use within that framework. Calling an architecture a biometric root of trust does not establish an assurance level or prove informed approval of a specific action.",
					"A meaningful assessment follows the evidence. It asks what enrollment establishes, what an attacker can obtain from storage, what happens during verification, and how the application handles failures. This makes the trust claim concrete enough to examine rather than relying on a broad product description.",
					"The term becomes more useful when the protected relationship is stated concretely. For example, the intended guarantee may be that a specific account operation requires current evidence corresponding to the original enrollment. That differs from a claim that biometrics alone prove legal identity or supply all cryptographic secrecy. Evaluators should ask how the design behaves after capture substitution, a mistaken enrollment, stolen stored artifacts, or loss of an ordinary access device. Each scenario tests a different assumption rather than one universal property called human trust.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Sensitive maintenance: a service requires verification against the enrolled person before changing a recovery destination. The result applies to the displayed destination and the server separately checks the account's authority.",
					"Protected credential operations: evaluators examine a documented biometric-dependent construction, its stored artifacts, possible guessing or replay attacks, and supporting controls instead of assuming that biometric input alone supplies secret key strength.",
					"Recovery planning: an organization decides whether person verification contributes evidence after device loss. Its process defines account binding, approvals, notifications, and handling of existing authenticators and sessions.",
				],
			},
		],
		related: ["Hardware Root of Trust", "Biometric Template", "Biometric Tokenization", "Liveness Detection", "Presentation Attack Detection", "Key Derivation Function", "Authentication", "Account Recovery"],
		relatedParagraphs: [
			"Hardware Root of Trust anchors device functions. Biometric Template and Biometric Tokenization explain artifacts used by different biometric architectures.",
			"Liveness Detection, Presentation Attack Detection, Key Derivation Function, Authentication, and Account Recovery support assessment of the complete design.",
		],
		references: [
			{ label: "HumanAuthn Technical Overview", href: "https://docs.verifik.co/biometrics/humanauthn/" },
			{ label: "NIST SP 800-63B-4: Authentication and Authenticator Management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
			{ label: "ISO/IEC 24745:2022: Biometric Information Protection, public scope", href: "https://www.iso.org/standard/75302.html" },
		],
	},
	{
		id: "public-key-cryptography",
		term: "Public-Key Cryptography",
		aliases: [],
		title: "What Is Public-Key Cryptography? — HumanAuthn",
		description: "Learn how public-key cryptography uses public and private keys for signatures and key establishment, and how these mechanisms support digital identity.",
		topic: "Cryptography and Security",
		definition: "Public-key cryptography is a family of cryptographic techniques that uses related public and private keys for operations such as digital signatures, encryption, and establishing shared secrets.",
		sections: [
			{
				heading: "What is Public-Key Cryptography?",
				paragraphs: [
					"Public-key cryptography enables certain security operations without participants sharing the same secret in advance. A public key can be distributed for an intended purpose while corresponding private material is protected. Their relationship enables a specified scheme to work.",
					"The family includes different tasks. In signatures, a private key signs and a public key verifies. Public-key encryption follows a scheme's encryption and decryption rules. Key agreement and key encapsulation establish shared material for other mechanisms.",
					"These tasks should not be collapsed into the claim that signing is encryption with a private key. RSA specifications, for example, define separate encryption and signature schemes. Other families also have distinct constructions and usage requirements.",
					"Asymmetric cryptography is another name for this family. Security depends on mathematical assumptions, parameters, protocols, and implementation. Keeping the algorithm secret is not the central protection; relevant private material and trusted bindings need protection.",
					"A key pair is also not a permission system. A cryptographic protocol can establish a response under an accepted key while the application still needs to decide whether that key is registered, active, and entitled to perform the requested operation. These checks connect mathematical evidence with the business meaning of an account or issuer relationship.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Choose the operation. Determine whether the task needs a signature, encrypted key delivery, key agreement, or another function. An algorithm or key intended for one role should not automatically be used for every other role.",
					"Generate keys appropriately. Follow the scheme's requirements for randomness and parameters. Protect private material and identify permitted uses of the components.",
					"Establish public-key trust. Receiving a public key does not establish who controls its counterpart. A certificate chain, registered account binding, trusted configuration, or another defined mechanism supplies that relationship.",
					"Validate the complete protocol. Check required inputs, outputs, context, and errors. Fresh challenges can distinguish authentication attempts; reusing a valid signature may not establish current participation.",
					"Manage the lifecycle. Key management covers access, permitted use, replacement, retirement, and compromise. These controls remain necessary after a mathematical operation succeeds.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Public-key techniques make large-scale trust arrangements practical. A service can verify a credential without storing the customer's private signing key. A publisher can distribute a signature that recipients check without acquiring the signing secret.",
					"Identity relationships still need evidence. A correct signature connects protected content to a key, while enrollment and trust policy explain why the application associates that key with an account, organization, or issuer.",
					"These mechanisms commonly cooperate with symmetric cryptography. A protocol can establish secrets and then protect data with efficient symmetric operations. The distinct roles explain why changing one algorithm does not automatically describe the security of a whole service.",
					"Security assumptions can also evolve. Organizations need an inventory of where keys and algorithms are used, including credential enrollment, software updates, and third-party integrations. This makes later migration a manageable engineering process rather than a search for undocumented dependencies.",
					"A useful review distinguishes scheme security from deployment security. An algorithm can be well studied while its enrollment channel accepts substituted keys, its verifier skips important checks, or its recovery process grants an attacker replacement authority. Reviewing the complete path from key creation to acceptance helps identify those failures. This approach also supports clear documentation of which claims depend on cryptography and which depend on institutions, people, or application policy.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Passkey sign-in: an application verifies a credential response using the registered public key and checks protocol conditions. It also protects enrollment, sessions, and recovery around the credential.",
					"Secure connections: a transport protocol combines accepted authentication with key establishment and data protection. The application's customer permissions remain a separate decision.",
					"HumanAuthn integrations: a service combines accepted credential evidence with fresh verification against the enrolled person. It connects the outcomes to the same account and operation instead of interpreting one cryptographic success as proof of every identity claim.",
					"Credential changes: a customer adds a new public-key authenticator through an appropriately authenticated account flow. The service confirms the operation under its policy and binds the new credential to the intended account, rather than accepting any valid new key as evidence of account ownership.",
				],
			},
		],
		related: ["Public Key", "Private Key", "Digital Signature", "Key Derivation Function", "Symmetric Encryption", "AES", "RSA Encryption", "Elliptic-Curve Cryptography", "Public Key Infrastructure", "TLS", "WebAuthn", "Post-Quantum Cryptography"],
		relatedParagraphs: [
			"Public Key, Private Key, Digital Signature, and Key Derivation Function explain the building blocks. Symmetric Encryption and AES explain shared-secret protection.",
			"RSA Encryption, Elliptic-Curve Cryptography, Public Key Infrastructure, TLS, WebAuthn, and Post-Quantum Cryptography describe families, trust systems, and protocols.",
		],
		references: [
			{ label: "RFC 8017: RSA Cryptography Specifications", href: "https://www.rfc-editor.org/rfc/rfc8017.html" },
			{ label: "NIST SP 800-57 Part 1, Revision 5: Key Management", href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
			{ label: "NIST FIPS 186-5: Digital Signature Standard", href: "https://csrc.nist.gov/pubs/fips/186-5/final" },
		],
	},
	{
		id: "public-key",
		term: "Public Key",
		aliases: [],
		title: "What Is Public Key? — HumanAuthn",
		description: "Understand public keys, their relationship to private material, and why trustworthy distribution matters for identity, signatures, and secure communications.",
		topic: "Cryptography and Security",
		definition: "A public key is the shareable component of a public-key cryptographic scheme, used for a specified operation such as signature verification, encryption, or key establishment.",
		sections: [
			{
				heading: "What is Public Key?",
				paragraphs: [
					"A public key lets another participant perform an operation defined by a cryptographic scheme. A verifier can check signatures without possessing private signing material. Other schemes use public keys to encrypt data or establish shared secrets.",
					"The public component is mathematically related to private material but is designed to be shared without making recovery of that material practical under the scheme's assumptions. This property depends on algorithm, parameters, and implementation.",
					"A public key is not a complete identity record. It does not inherently establish a legal name, organization, account owner, or permission. A trusted binding connects the key with the subject and purpose a service intends to recognize.",
					"A digital certificate expresses one kind of binding within a certificate-authority framework. Credential registration supplies another: an application records an accepted public key for a customer account through its enrollment process.",
					"Key representations may include algorithm identifiers and parameters needed for interpretation. A verifier must process the expected representation and reject unsupported or inappropriate values. A familiar encoding or plausible-looking key string does not establish provenance, purpose, or compatibility with the cryptographic operation the application intends to perform.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Generate the components. The scheme defines how public and private material is created. Parameter validation and private-material protection remain necessary even when the public component is intentionally distributed.",
					"Distribute it through a defined mechanism. Certificates, credential records, trust stores, and protocol messages can carry public keys. The channel and associated evidence help determine whether a recipient should accept them.",
					"Check binding and purpose. Establish why the key is trusted and what authority it has. A key registered for one account or intended for one operation should not silently become trusted for unrelated purposes.",
					"Perform the selected operation. Verification, encryption, and key establishment have different rules. Required challenge, audience, validity, and algorithm checks belong to the surrounding protocol.",
					"Update acceptance. Rotation, credential removal, certificate status, and account closure can change which keys remain accepted. Historical verification may still need old public material after it stops being appropriate for new operations.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Public-key integrity can be as important as private-key secrecy. Substituting an attacker's key during a trusted registration process can cause future valid responses to be attributed to the wrong customer.",
					"Public does not mean free of privacy implications. Reuse of a stable key across contexts can link activity. Systems should assess correlation through keys, certificates, identifiers, and metadata even when private material is never exposed.",
					"A successful signature check supports control of the relevant private material under the scheme and protocol. It does not independently establish current human presence, truth of claims, or authority for a requested business action.",
					"Key changes should be understandable to both users and administrators. An unexpected replacement can indicate a legitimate device change or an account attack. Controlled registration, notifications where appropriate, and reliable removal of superseded credentials help preserve the intended relationship.",
					"Public-key distribution also has a lifecycle. An organization can publish a replacement while older credentials or documents still need verification under previous material. The system should distinguish acceptance for new actions from historical verification and define how verifiers learn about legitimate changes. Otherwise, routine rotation can either break valid workflows or leave obsolete authority accepted for longer than intended.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Customer authentication: a service verifies fresh assertions using the account's registered credential key. It protects replacement registration because substituting a key can undermine strong later cryptography.",
					"Issuer verification: an application checks a credential using accepted issuer material, relevant algorithms, and status rules. Any key included with a credential is not automatically authoritative.",
					"Administrative access: an organization manages accepted server-login keys for personnel. Role changes or departures require updating access policy and credential bindings, rather than only changing a directory display name.",
					"Application integrations: a service configures trusted issuer keys through a controlled mechanism and handles authorized updates. It does not let an incoming identity message choose arbitrary trusted verification material simply because the message contains a matching signature.",
				],
			},
		],
		related: ["Private Key", "Public-Key Cryptography", "Digital Signature", "Public Key Infrastructure", "Verifiable Credential", "WebAuthn", "Passkey", "Authentication", "Authorization"],
		relatedParagraphs: [
			"Private Key is the protected counterpart. Public-Key Cryptography and Digital Signature explain the operations involving key pairs.",
			"Public Key Infrastructure, Verifiable Credential, WebAuthn, Passkey, Authentication, and Authorization explain how accepted keys support specific decisions.",
		],
		references: [
			{ label: "RFC 5280: Internet X.509 Public Key Infrastructure", href: "https://www.rfc-editor.org/rfc/rfc5280.html" },
			{ label: "NIST SP 800-57 Part 1, Revision 5: Key Management", href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
			{ label: "W3C Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
		],
	},
	{
		id: "private-key",
		term: "Private Key",
		aliases: [],
		title: "What Is Private Key? — HumanAuthn",
		description: "Learn what private keys control, how applications protect and use them, and why key replacement, data recovery, and account recovery are different processes.",
		topic: "Cryptography and Security",
		definition: "A private key is protected cryptographic key material used for a private operation in a public-key scheme, such as signing, decryption, or shared-secret establishment.",
		sections: [
			{
				heading: "What is Private Key?",
				paragraphs: [
					"Private material lets its holder or an authorized component perform an operation defined by a cryptographic scheme. A signing key produces signatures that the corresponding public key verifies. Other schemes specify different private operations.",
					"The key differs from a password, device PIN, or biometric characteristic. Those mechanisms may authorize its use or contribute to a protected construction. The distinction identifies what an attacker needs to obtain or control to misuse a credential.",
					"Private material can be stored, reconstructed under a documented scheme, or used through an interface limiting export. These arrangements create different attack and recovery paths. Hardware protection should identify which guarantees and operations the component provides.",
					"NIST's key-management guidance treats protection and lifecycle as operational responsibilities. Cryptography cannot compensate for exposed material, unauthorized operation requests, or registration of an attacker's replacement key to another customer's account.",
					"The word private describes a security requirement, not proof that protection is effective. A key embedded in source code, copied into logs, or available through an unrestricted signing endpoint may be exposed or misused even though its format calls it private. Assessments should identify both the secret material and the authority to invoke its operations.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Create suitable material. Follow generation requirements for the scheme, including randomness and parameters. Observable biometric characteristics and memorable values should not simply be assumed equivalent to unpredictable cryptographic secrets.",
					"Define protection and access. Software storage, secure hardware, and managed credential providers create different boundaries. Specify access to material, permission to request operations, backups, and movement between devices.",
					"Perform the private operation. The key can sign, decrypt, or participate in establishment under its scheme. Request validation matters because an attacker may misuse an authorized interface without extracting the key.",
					"Establish the public binding. A service needs trusted registration or distribution of the counterpart. Protecting a private key does not establish that its public component was attached to the correct subject.",
					"Handle loss and compromise. Lost and exposed material can require different responses. Replacement, revocation, backups, and historical access depend on the architecture. Account recovery does not automatically recover a lost decryption key.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Compromise can allow operations that recipients regard as valid. Impact depends on purpose and accepted authority: a customer authentication key has a different scope from a widely trusted issuer key.",
					"Export restrictions change the threat model without guaranteeing unlimited safety. A protected key may still be usable through compromised software, an unlocked device, or an overly permissive service interface. Controls should address copying and misuse.",
					"A new key pair cannot generally decrypt information encrypted for another private key without an appropriate recovery or re-encryption arrangement. Users should understand these consequences before a failure occurs.",
					"Operational records should distinguish the keys in a system. Long-term credential keys, temporary protocol material, data-encryption keys, and session secrets serve different purposes. Clear naming and ownership help teams respond to incidents without replacing unrelated components or overlooking the compromised authority.",
					"Backup choices create tradeoffs. Additional protected copies can improve resilience while increasing the places whose compromise matters. Restricting export can reduce copying opportunities while making replacement and recovery more important. The right arrangement depends on the operation and threat model. A design should explain these choices before users or administrators assume that either a cloud copy or a hardware device resolves every recovery scenario.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Passkeys: private authentication material is protected while the service registers a public counterpart. Synced and device-bound arrangements differ in portability and recovery; every passkey is not permanently confined to one device.",
					"Issuer operations: an organization restricts use of its credential-signing key. Replacing it also requires a reliable process for verifiers to accept the appropriate public material.",
					"HumanAuthn reviews: teams distinguish temporary cryptographic material, device keys, and application session secrets, documenting which material exists at each stage and how person verification contributes to or authorizes operations.",
					"Incident response: after suspected key exposure, an organization identifies the key's accepted authority, stops unauthorized future use, and follows its replacement or revocation policy. It also assesses affected data and signed activity instead of assuming that generating a new pair reverses earlier compromise.",
				],
			},
		],
		related: ["Public Key", "Public-Key Cryptography", "Digital Signature", "Key Derivation Function", "Hardware Root of Trust", "Passkey", "Account Recovery", "Crypto Agility", "Biometric Root of Trust"],
		relatedParagraphs: [
			"Public Key, Public-Key Cryptography, Digital Signature, and Key Derivation Function describe related mechanisms. Hardware Root of Trust describes one protection boundary.",
			"Passkey, Account Recovery, Crypto Agility, and Biometric Root of Trust explain portability, replacement, and person-related operations.",
		],
		references: [
			{ label: "NIST SP 800-57 Part 1, Revision 5: Key Management", href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
			{ label: "NIST FIPS 186-5: Digital Signature Standard", href: "https://csrc.nist.gov/pubs/fips/186-5/final" },
			{ label: "Passkey Central: Synced and Device-Bound Passkeys", href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types" },
		],
	},
	{
		id: "digital-signature",
		term: "Digital Signature",
		aliases: [],
		title: "What Is Digital Signature? — HumanAuthn",
		description: "Understand how digital signatures support integrity and authenticity, what public and private keys do, and which trust checks remain after verification.",
		topic: "Cryptography and Security",
		definition: "A digital signature is cryptographic evidence generated with a private signing key and checked with a corresponding public key to support integrity and a connection to the signing key.",
		sections: [
			{
				heading: "What is Digital Signature?",
				paragraphs: [
					"A signature lets recipients check whether protected content corresponds to a signature under accepted verification material. Authentication responses, software packages, documents, and credentials can use signatures without giving recipients the private key.",
					"It differs from a scanned handwritten mark or typed name. An electronic-signature process may use cryptographic signatures, while approval, identity evidence, and legal requirements involve additional context.",
					"NIST's Digital Signature Standard describes private-key generation of signatures and public-key verification. The scheme defines processing rules. Signing should not generically be explained as encrypting with a private key, since signing and encryption serve different purposes.",
					"A valid signature does not make every statement true. A recipient must know why the key is trusted, what the signer can assert, and whether the protection applies to the exact content and context under evaluation.",
					"Signatures can be checked by parties that do not hold the signing secret. This differs from a message authentication code, where participants share secret material and the verification relationship is different. Applications should distinguish these mechanisms when deciding who can create evidence and what another recipient can independently verify.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Define protected content. Specify the exact bytes or representation. Encoding and canonicalization rules matter because visible similarity does not necessarily mean identical signed input.",
					"Generate the signature. Use the appropriate private key and algorithm, including required hashing, randomness, nonce, or deterministic processing rules. Use a suitable implementation rather than an improvised construction.",
					"Obtain accepted verification material. Certificates, issuer configurations, and registered credentials can establish key relationships. A key supplied with a signature is not automatically trusted merely because verification succeeds.",
					"Check signature and context. Validate cryptographic protection and required issuer, recipient, challenge, validity, or status conditions. JSON Web Signature is one standardized representation for content protected by digital signatures or authentication codes.",
					"Apply relying policy. Decide what the established evidence permits. A correctly signed result intended for another service or earlier request may still need to be rejected under the protocol.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Signatures help detect unauthorized changes and connect content to accepted authority. They support distribution to many verifiers without giving those verifiers the same ability to generate private-key signatures.",
					"A publisher's update key, customer authentication key, and credential issuer key represent different authority. Treating every valid signature as equivalent can turn a narrow technical success into an incorrect identity or access decision.",
					"Interpretation also depends on lifecycle. Compromised keys, issuer changes, status, and historical policies can matter. A signature does not automatically prove reliable signing time, a bearer's current identity, or informed consent to every associated business action.",
					"The application must protect the content interpretation too. A verifier should know which fields are covered and which meaning the receiving system assigns to them. Displaying one transaction while signing another can undermine the intended approval even when the signature algorithm works correctly.",
					"Signature records should preserve enough context to explain the original decision. The relevant message, accepted signer relationship, protocol conditions, and validation policy can matter when an incident is investigated later. Storing only a success flag may make it difficult to determine what was protected or why the application accepted it. The required record should be proportionate to the use rather than an excuse to retain unnecessary identity data.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Authentication: a service verifies a fresh assertion and protocol conditions before establishing a session. Enrollment supplies the relationship between the credential and the customer.",
					"Software updates: a device accepts packages from configured authority under its update policy. Version rules and update authorization support correct signature verification.",
					"Credentials: a recipient checks protected issuer claims and relevant trust, status, and presentation conditions. A genuine credential may still require evidence connecting its presenter with the subject or appropriate holder.",
					"Transaction approval: a system binds the protected request to the details shown to the user and validates the resulting evidence under its protocol. A signature over an unrelated challenge is not automatically evidence that the user approved a specific amount or recipient.",
				],
			},
		],
		related: ["Public Key", "Private Key", "Hash Function", "Public-Key Cryptography", "Public Key Infrastructure", "Verifiable Credential", "Proof of Authenticity", "Authentication", "Authorization"],
		relatedParagraphs: [
			"Public Key, Private Key, Hash Function, and Public-Key Cryptography explain building blocks. Public Key Infrastructure supports certificate trust.",
			"Verifiable Credential, Proof of Authenticity, Authentication, and Authorization explain use of signed evidence in larger decisions.",
		],
		references: [
			{ label: "NIST FIPS 186-5: Digital Signature Standard", href: "https://csrc.nist.gov/pubs/fips/186-5/final" },
			{ label: "RFC 7515: JSON Web Signature", href: "https://www.rfc-editor.org/rfc/rfc7515.html" },
			{ label: "RFC 5280: Internet X.509 Public Key Infrastructure", href: "https://www.rfc-editor.org/rfc/rfc5280.html" },
		],
	},
	{
		id: "hash-function",
		term: "Hash Function",
		aliases: [],
		title: "What Is Hash Function? — HumanAuthn",
		description: "Learn what hash functions produce, how cryptographic hashes support integrity, and why hashing differs from encryption, signing, and password protection.",
		topic: "Cryptography and Security",
		definition: "A hash function deterministically maps input data to an output called a hash or digest; a cryptographic hash function is designed to meet additional security properties.",
		sections: [
			{
				heading: "What is Hash Function?",
				paragraphs: [
					"A hash function computes a representation of input data. The same algorithm and exact input produce the same output. General-purpose hashes can support data lookup, while cryptographic hashes are designed for security tasks. The categories are not interchangeable.",
					"SHA-256 produces a fixed-length digest. A digest is not encrypted content with a decryption key. It is the output of a one-way design with specified computational properties.",
					"Important properties include resistance to finding suitable inputs from digests and to finding different inputs with the same digest. Collisions exist mathematically because a fixed output space represents many more possible inputs. Collision resistance concerns the difficulty of finding them.",
					"Hashing does not inherently identify who supplied information. An attacker able to replace a file and its unprotected digest can supply a consistent pair. A recipient needs a trustworthy expected reference or a larger authentication construction.",
					"Hash output is often shown as hexadecimal text, but changing the display encoding does not change the underlying security construction. Applications must distinguish the digest bytes from the format used to store or transmit them. Output length is also a property of the chosen algorithm or mode, not a general guarantee of equivalent security across unrelated functions.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Identify exact input. Determine the bytes and encoding rules. Differences in spacing or representation can change the digest even when two displays look similar to a person.",
					"Apply the intended algorithm. Use a suitable cryptographic library and construction. A checksum or lookup hash should not be substituted for a cryptographic mechanism in a security-sensitive role.",
					"Compare or combine outputs. Compare with a trusted expected value, or use the digest within a signature, authentication code, or derivation construction. Each use has its own requirements.",
					"Preserve the trust relationship. HMAC combines a hash with a shared secret for message authentication. A digital signature uses another trust arrangement. Publishing a plain digest does not supply equivalent origin evidence.",
					"Match the input type. Password protection needs an appropriate design, including salts and computational costs. A fast general-purpose digest of a predictable password does not provide the same protection as a suitable password-hashing scheme.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Hashes appear inside many security protocols. Their narrow role helps explain which component supports integrity, which supplies confidentiality, and which establishes accepted authority. A digest alone does not provide all of those properties.",
					"Predictable inputs can be guessed and their outputs compared without mathematically reversing the function. Hashes of names, identity numbers, or other guessable fields should not automatically be described as anonymous or impossible to associate with people.",
					"Biometric measurements vary. Two valid captures need not have identical bytes, so plain exact hash comparison is different from recognition or a protected biometric cryptosystem. The existence of a hash does not establish reliable person matching.",
					"Algorithms and constructions should also be identified clearly. The output length, security properties, and permitted protocol use determine whether a hash is appropriate. Describing a field merely as hashed leaves important questions about inputs, salts where applicable, and the expected attacker unanswered.",
					"Integrity checks need an answer to the question of who can replace the expected value. A digest kept beside a record under the same unrestricted write permissions can be changed with the record. A separately authenticated reference or a suitable keyed construction can provide a different boundary. Understanding that boundary is more useful than merely noting that a hash field exists in a database.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Release integrity: a publisher authenticates release information or supplies a digest through a trusted mechanism. A reference obtained from the same compromised source as a modified file may not provide the intended assurance.",
					"Credentials: a signature construction processes a digest as specified by its scheme. The verifier still needs an accepted issuer key, correct representation, and relevant status and context checks.",
					"Security reviews: a team distinguishes password hashes, file digests, authentication codes, and hashes inside key derivation. The same underlying algorithm can participate in constructions solving different problems.",
					"Data pipelines: a team uses a cryptographic digest to detect accidental changes against a trusted reference. If the task also requires evidence of an authorized sender, it selects an appropriate authentication mechanism rather than treating the unkeyed digest as proof of origin.",
				],
			},
		],
		related: ["SHA-256", "Digital Signature", "Key Derivation Function", "Public-Key Cryptography", "Proof of Authenticity", "Verifiable Credential", "Biometric Template", "Biometric Tokenization"],
		relatedParagraphs: [
			"SHA-256 is a concrete cryptographic hash. Digital Signature, Key Derivation Function, and Public-Key Cryptography describe larger mechanisms.",
			"Proof of Authenticity, Verifiable Credential, Biometric Template, and Biometric Tokenization distinguish integrity, identity evidence, and representations.",
		],
		references: [
			{ label: "NIST FIPS 180-4: Secure Hash Standard", href: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final" },
			{ label: "RFC 2104: HMAC", href: "https://www.rfc-editor.org/rfc/rfc2104.html" },
			{ label: "RFC 9106: Argon2 Memory-Hard Function", href: "https://www.rfc-editor.org/rfc/rfc9106.html" },
		],
	},
	{
		id: "key-derivation-function",
		term: "Key Derivation Function",
		aliases: [],
		title: "What Is Key Derivation Function? — HumanAuthn",
		description: "Understand KDFs, input secrets, salts, and context, and how password-based derivation differs from derivation within cryptographic protocols.",
		topic: "Cryptography and Security",
		definition: "A key derivation function, or KDF, computes cryptographic key material from specified inputs and parameters according to a defined construction and security model.",
		sections: [
			{
				heading: "What is Key Derivation Function?",
				paragraphs: [
					"KDFs help applications obtain material in the form and for the purpose required by a protocol. They can derive separate working keys from a shared secret, incorporate context, or support password-based generation when designed for that task.",
					"Input and purpose matter. A secret established by key agreement has different properties from a user-chosen password. A construction intended for one input should not be assumed to provide equivalent protection for every other input.",
					"HKDF is an example of a general-purpose protocol KDF. Password-oriented constructions address the cost of repeated guesses; Argon2 illustrates a family with configurable computational and memory requirements.",
					"A long output does not create more unpredictable input information than the construction has. An attacker who can guess all relevant inputs may test corresponding derived material without breaking the mathematics.",
					"Key derivation differs from key agreement. Agreement or encapsulation establishes a shared secret through a protocol, while derivation computes working material from suitable inputs. Both can appear in one system. Their composition must follow a supported construction so that the derived outputs preserve the properties the protocol expects.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Specify the input. Identify source, secrecy, and unpredictability. Protocol secrets, stored random values, passwords, and biometric measurements have different exposure and variability concerns.",
					"Choose an appropriate construction. A password-based design needs guessing resistance; a protocol KDF may focus on producing suitable independent keys from an established secret. These roles are related but distinct.",
					"Set the parameters. Depending on construction, these include salt, context, output length, and computational costs. A salt is commonly non-secret and has a different role from the input secret. Context labels help separate purposes.",
					"Derive and use the material. Follow the prescribed algorithm and use outputs only for their intended operations. Deriving two keys does not establish independence if input handling, construction, or context separation fails.",
					"Manage the lifecycle. Retain necessary supporting information while protecting secrets and temporary outputs. Parameter updates, replacement, recovery, and deletion belong to the surrounding credential or data-protection design.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"KDFs support disciplined key separation. A protocol can derive purpose-specific outputs instead of directly reusing one secret everywhere. Their roles are clearer within a properly designed construction.",
					"Assumptions remain important. Salts and costs influence password-guessing attacks without turning weak passwords into unguessable secrets. A protocol KDF likewise depends on suitable established input and correct context.",
					"Biometric constructions need a method for capture variation, entropy, stored or helper data, and guessing attacks. Observable characteristics should not be assumed equivalent to randomly generated keys. Naming one component a KDF does not settle the full design.",
					"Parameters also need an operational record. A legitimate system may need to reproduce a derivation after migration or restore. Teams must distinguish which values can be stored openly, which are sensitive, and which changes require re-encryption or credential replacement rather than simply recomputing an output.",
					"A salt and a secret are not interchangeable. Publishing a value that a construction expects to be secret can undermine protection; unnecessarily hiding a public parameter can complicate recovery without adding the expected security. Documentation should state the role of each input, whether it must remain confidential, and what happens when it changes. That distinction helps teams implement and maintain the construction correctly.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Communications: a protocol derives keys for particular directions or stages using its defined labels and schedule. Implementers follow those rules rather than inventing interchangeable outputs.",
					"Password-protected data: a service uses a suitable construction and documented parameters before protecting material. Recovery planning addresses loss of the password and any required supporting information.",
					"HumanAuthn reviews: a team distinguishes random material, biometric input, temporary keys, and application credentials. It assesses the full construction instead of interpreting a derived key as proof of legal identity or global uniqueness.",
					"Purpose separation: a protocol uses defined context labels when deriving distinct working keys. The application follows the construction's requirements for inputs and labels rather than assuming that requesting multiple outputs automatically prevents unwanted reuse or relationships between operations.",
				],
			},
		],
		related: ["Hash Function", "SHA-256", "Private Key", "Symmetric Encryption", "Public-Key Cryptography", "Biometric Tokenization", "Biometric Root of Trust", "Account Recovery", "Crypto Agility"],
		relatedParagraphs: [
			"Hash Function and SHA-256 explain mechanisms used by some KDFs. Private Key, Symmetric Encryption, and Public-Key Cryptography explain supported operations.",
			"Biometric Tokenization, Biometric Root of Trust, Account Recovery, and Crypto Agility explain input and lifecycle requirements.",
		],
		references: [
			{ label: "RFC 5869: HKDF", href: "https://www.rfc-editor.org/rfc/rfc5869.html" },
			{ label: "RFC 9106: Argon2 Memory-Hard Function", href: "https://www.rfc-editor.org/rfc/rfc9106.html" },
			{ label: "NIST SP 800-57 Part 1, Revision 5: Key Management", href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
		],
	},
	{
		id: "digital-identity",
		term: "Digital Identity",
		aliases: [],
		title: "What Is Digital Identity? — HumanAuthn",
		description: "Learn how identifiers, attributes, credentials, and authentication represent a subject online, and why digital identity depends on the service and trust context.",
		topic: "Identity and Access Management",
		definition: "Digital identity is the context-specific digital representation of a person or other entity, expressed through identifiers, attributes, and claims used by a service or system.",
		sections: [
			{
				heading: "What is Digital Identity?",
				paragraphs: [
					"Digital identity lets a service distinguish subjects and associate relevant information with them. A customer account, employee record, and professional credential can each represent aspects of a person's identity in a particular setting.",
					"It is not necessarily a complete copy of legal identity. A forum can accept a pseudonym while a different service needs verified attributes. NIST's Digital Identity Guidelines emphasize that a person can have multiple digital identities and the real-world person behind an account may not be known.",
					"An identifier distinguishes a subject within a system. An attribute describes a property, such as employment status. A claim is a statement about a subject. A credential packages or binds information for evaluation under an applicable trust model.",
					"These elements differ from an authenticator. A passkey can authenticate an account without containing its entire identity record. HumanAuthn can contribute verification against the enrolled person while the application determines relevant attributes and permissions.",
					"Identity relationships can also be specific to a role or organization. One person may act as a private customer in one service and as an employee in another. Combining those records without an appropriate reason can create privacy exposure or incorrect permissions. A service should identify the relationship it actually needs to recognize.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish the record. Decide whom the service needs to recognize and which information is necessary. Where assurance matters, proofing connects the applicant to a claimed identity. Pseudonymous services can use different enrollment policies.",
					"Bind accepted authenticators. A controlled process connects sign-in methods to the account. Later authentication does not automatically confirm that every profile attribute remains accurate.",
					"Exchange and validate claims. In federation, a provider communicates through an agreed protocol. The recipient validates evidence and maps the subject to its local account. Credential presentations have their own verification requirements.",
					"Evaluate authority. A verifier needs a reason to accept an issuer's claims and relevant validity, status, or presenter evidence. Cryptographic protection does not make every issuer authoritative for every purpose.",
					"Maintain the lifecycle. Device replacement, employment changes, corrections, and loss of access require controlled updates. Ending an account or relationship should affect access that depended on it.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Digital identity connects online decisions to the right subjects. Failures can disclose information to the wrong customer, accept impersonators, or attach genuine applicants to incorrect records. Reliable relationships help prevent these errors and make decisions explainable.",
					"Information needs vary. A service may require evidence of employment or a qualification without needing a full identity profile. Collecting every available attribute increases exposure without necessarily improving the decision.",
					"Local accounts, federation, and holder-presented credentials distribute responsibility differently. None independently guarantees privacy or security. Identifiers, data flows, trust relationships, and implementation determine actual properties.",
					"OpenID Connect communicates authentication and user claims, while applications retain permission decisions. Fresh person verification can strengthen participant evidence without automatically authorizing payments or disclosure of a specific record.",
					"Corrections need a controlled path. A person may dispute a mistaken attribute or an incorrect link between an account and a real-world record. The service should be able to review the evidence, update the appropriate relationship, and propagate relevant changes. Otherwise, a technically secure sign-in can repeatedly grant access to an identity record that was wrong from the beginning.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Banking: a customer enrolls and later authenticates. The institution maintains the identity relationship, while ownership, limits, and approval rules determine available actions.",
					"Employee applications: business systems connect asserted subjects to their records and roles. Changes in employment must reach every application relying on that relationship.",
					"Qualifications: a recipient validates an institution-issued credential and the applicant's required connection to it. Qualification does not itself establish current employment or organizational authority.",
					"HumanAuthn-enabled changes: a service requests an enrolled-person check for a sensitive update, binds the result to that request, and separately verifies the account's right to make the change.",
					"Account linking: a service connects an external identity-provider result with an existing customer record only through an authorized linking process. Similar display names or matching unverified contact fields should not automatically collapse two different people's accounts.",
				],
			},
		],
		related: ["Identity Proofing", "Authentication", "Authorization", "Account Recovery", "Public Key", "Digital Signature", "Public Key Infrastructure", "Electronic Identity", "Verifiable Credential", "Decentralized Identifier", "Self-Sovereign Identity", "Customer Identity and Access Management"],
		relatedParagraphs: [
			"Identity Proofing, Authentication, Authorization, and Account Recovery explain the lifecycle. Public Key, Digital Signature, and Public Key Infrastructure support protected evidence.",
			"Electronic Identity, Verifiable Credential, Decentralized Identifier, Self-Sovereign Identity, and Customer Identity and Access Management describe related systems and approaches.",
		],
		references: [
			{ label: "NIST SP 800-63-4: Digital Identity Guidelines", href: "https://pages.nist.gov/800-63-4/sp800-63.html" },
			{ label: "OpenID Connect Core 1.0, incorporating errata set 2", href: "https://openid.net/specs/openid-connect-core-1_0.html" },
			{ label: "W3C Verifiable Credentials Data Model 2.0", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
		],
	},
	{
		id: "electronic-identity",
		term: "Electronic Identity (eID)",
		aliases: ["eID", "Electronic Identity"],
		title: "What Is Electronic Identity (eID)? — HumanAuthn",
		description: "Understand electronic identity, how identity means are issued and used, and what services must verify before accepting an electronic identification result.",
		topic: "Identity and Access Management",
		definition: "Electronic identity, commonly called eID, is a digitally represented identity used through electronic identification and authentication mechanisms to access services or demonstrate specified identity attributes.",
		sections: [
			{
				heading: "What is Electronic Identity (eID)?",
				paragraphs: [
					"An eID supports recognition of a subject in an electronic interaction. The term can refer to an issued identity means, an identification service, or a wider scheme. Its meaning depends on institutional, legal, and technical context.",
					"The abbreviation also commonly expands to electronic identification: the process of using electronic person-identification data to represent a subject. Cards, mobile applications, and online identity services can take different forms while serving that broader purpose.",
					"The European Commission's eID explanation provides a public-sector example supporting service access and transactions under an identity framework. Acceptance, assurance, and legal effect depend on the applicable scheme and relying-service requirements.",
					"Identification, authentication, electronic signing, and authorization are distinct tasks. A service needs to know which operation the eID interaction completed instead of treating the same identity result as proof of every kind of approval.",
					"The identity means and the represented attributes should also be distinguished. A card, application, or token is a means of participating in a process; an identifier, name, or eligibility claim is information the process may convey. Losing the device can affect control of the means without necessarily changing the person's underlying identity or every account that relies on it.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish the identity relationship. An issuer follows its approved enrollment process to connect the applicant with the represented identity and attributes. Scope and evidence quality affect subsequent assurance.",
					"Issue or activate the means. The person obtains a credential, application, card, or authentication arrangement. The design specifies control, protection, and recovery when supporting devices become unavailable.",
					"Request an interaction. A relying service asks for evidence through a supported protocol and trust arrangement. Users should understand recipient and purpose rather than approve an unexplained prompt.",
					"Validate evidence. Check accepted provider authority, protocol integrity, required attributes, and relevant freshness, validity, or status. A plausible response from an untrusted source is insufficient.",
					"Apply service policy. Map the result to the correct account or transaction and enforce permitted access. A verified identity attribute does not automatically establish ownership, eligibility, or payment approval.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"An eID can let people use established identity relationships across services. A suitable scheme can reduce repeated enrollment and help recipients assess the evidence behind an identity result, where interoperability and trust arrangements support the use.",
					"Interoperability extends beyond message formats. Organizations need compatible attributes, assurance expectations, accepted issuers, governance, and change or dispute handling. Technical acceptance alone does not establish an appropriate business relationship.",
					"Privacy depends on disclosure and retention. Services should request necessary attributes, protect responses, and consider persistent identifiers that link activities. Electronic presentation should not automatically require copying every underlying identity record.",
					"Loss and replacement also need a usable process. Changing a device or identity means should preserve the legitimate identity relationship without making it easy for another person to take control. Relying services need clear behavior when credentials are replaced, withdrawn, or no longer valid.",
					"Services need an explicit acceptance policy. An eID result suitable for one low-risk task may not provide the evidence required for another. The recipient should know which scheme, attributes, and assurance it accepts and how errors or unavailable services are handled. This prevents a recognizable eID label from becoming a substitute for evaluating the actual operation and the consequences of relying on it.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Government services: a person uses accepted identity means online. Eligibility, account association, and the requested action remain subject to the service's requirements.",
					"Financial onboarding: an institution evaluates evidence from a supported eID scheme against its process. Customer-risk and account-opening decisions remain additional responsibilities.",
					"Customer access: a business maps a validated eID result to an account through controlled linking. HumanAuthn can contribute a separate person-verification condition where the application requires it.",
					"Attribute-based access: a service requests the particular verified information needed for eligibility and applies its own policy to that result. It avoids collecting an entire identity profile merely because the selected electronic identity system can provide one.",
				],
			},
		],
		related: ["Digital Identity", "Identity Proofing", "Authentication", "Authorization", "Account Recovery", "Verifiable Credential", "Digital Signature", "Public Key Infrastructure", "Self-Sovereign Identity", "CIAM"],
		relatedParagraphs: [
			"Digital Identity is the broader representation. Identity Proofing, Authentication, Authorization, and Account Recovery explain relationships and lifecycle.",
			"Verifiable Credential, Digital Signature, Public Key Infrastructure, Self-Sovereign Identity, and CIAM describe supporting formats, mechanisms, and systems.",
		],
		references: [
			{ label: "European Commission: Electronic Identification", href: "https://digital-strategy.ec.europa.eu/en/policies/electronic-identification" },
			{ label: "NIST SP 800-63A-4: Identity Proofing and Enrollment", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
			{ label: "NIST SP 800-63C-4: Federation and Assertions", href: "https://pages.nist.gov/800-63-4/sp800-63c.html" },
		],
	},
	{
		id: "verifiable-credential",
		term: "Verifiable Credential",
		aliases: [],
		title: "What Is Verifiable Credential? — HumanAuthn",
		description: "Learn how verifiable credentials express issuer claims, how holders present them, and what verifiers must check beyond a cryptographic proof.",
		topic: "Identity and Access Management",
		definition: "A verifiable credential is a structured set of claims made by an issuer that can be protected and checked using a specified verification mechanism and trust model.",
		sections: [
			{
				heading: "What is Verifiable Credential?",
				paragraphs: [
					"A credential can represent qualifications, membership, or identity attributes in a software-processable form. It combines claims with information needed to evaluate their protection instead of depending only on a document's visible appearance.",
					"The W3C Verifiable Credentials Data Model describes issuers, holders, and verifiers. Issuers make claims, holders possess or manage credentials and may present them, and verifiers evaluate evidence. The subject and holder need not be the same entity.",
					"Verifiable does not mean universally true or accepted. Valid cryptographic protection can cover claims from an issuer that a recipient does not trust for the purpose. Status and the presenter's relationship to the subject may also matter.",
					"Credentials do not inherently require blockchains or one identifier method. Holder binding, selective disclosure, privacy, and status mechanisms depend on selected formats, protocols, and implementation rather than the label alone.",
					"A credential and a presentation are related artifacts with different roles. A credential records issuer claims; a presentation can package evidence for a particular interaction. Depending on the protocol, the presentation can include a challenge or other binding information. Simply possessing a copy of an issuer-protected artifact does not establish every required relationship between its subject, holder, and current presenter.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Issue defined claims. The organization determines what it can assert and the required supporting evidence. It creates the credential using a supported model and securing mechanism.",
					"Protect and deliver it. Apply the cryptographic process and supply the artifact to its intended holder or system. Specify storage, permitted presentation, and any further binding evidence.",
					"Present appropriate information. A holder responds through a supported exchange. Some constructions support limited disclosure; others reveal more. Applications must use actual format capabilities rather than assume all presentations minimize data.",
					"Check protection and conditions. Validate accepted issuer authority, cryptographic protection, context, and relevant validity or status. Verifiable Credential Data Integrity is one securing framework, while other approaches exist.",
					"Interpret the evidence. Decide whether claims meet policy. Additional proof may be needed connecting the presenter to a subject or account. Permission for a requested action remains a separate decision.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Credentials can make claims easier to exchange and evaluate across organizations. Recipients assess protected data through a defined process instead of relying entirely on manual inspection or images of uncertain origin.",
					"Trust remains essential. A university may be authoritative for qualifications and an employer for employment status. The same organization need not be trusted for every claim. Recipients must define what they accept and why.",
					"Lifecycle requirements follow the claim. Qualifications may remain relevant for years, while membership can end quickly. Validity, status, key changes, and replacement processes should match the evidence being relied upon.",
					"Privacy depends on implementation. Identifiers, disclosure patterns, requests, and status checks can link activity. Systems should evaluate these flows and collect only information necessary for their decisions.",
					"Verification should be distinguishable from the final business decision. The system can record that protection validated, that an issuer was accepted for a particular claim, and that application eligibility was separately evaluated. These distinctions help investigate why a credential was rejected or accepted and avoid attributing every outcome to a single cryptographic check.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Qualifications: a practitioner presents an institution-issued credential. The employer validates the claim and separately establishes the applicant's relationship to it.",
					"Eligibility: a service requests evidence of a required attribute. Format and protocol determine disclosure, and the service evaluates whether the authority and currency of the claim are sufficient.",
					"HumanAuthn-enabled presentations: an application may require fresh enrolled-person verification for a sensitive use. It must connect that result to presenter, credential context, and current request without assuming those connections are supplied automatically.",
					"Membership changes: an organization issues a credential for an ongoing relationship and defines how recipients determine current acceptance. A previously genuine artifact should not be treated as permanent evidence of an active membership when the governing policy requires a current status assessment.",
				],
			},
		],
		related: ["Digital Signature", "Public Key", "Public Key Infrastructure", "Digital Identity", "Electronic Identity", "Decentralized Identifier", "Self-Sovereign Identity", "Proof of Authenticity", "Identity Proofing"],
		relatedParagraphs: [
			"Digital Signature, Public Key, and Public Key Infrastructure explain common protection and trust mechanisms. Digital Identity and Electronic Identity explain represented subjects.",
			"Decentralized Identifier, Self-Sovereign Identity, Proof of Authenticity, and Identity Proofing cover related identifiers, governance, and evidence.",
		],
		references: [
			{ label: "W3C Verifiable Credentials Data Model 2.0", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
			{ label: "W3C Verifiable Credential Data Integrity 1.0", href: "https://www.w3.org/TR/vc-data-integrity/" },
			{ label: "W3C Decentralized Identifiers v1.0", href: "https://www.w3.org/TR/did-core/" },
		],
	},
	{
		id: "decentralized-identifier",
		term: "Decentralized Identifier (DID)",
		aliases: ["DID", "Decentralized Identifier"],
		title: "What Is Decentralized Identifier (DID)? — HumanAuthn",
		description: "Understand DIDs, DID documents, methods, and controllers, and why control of an identifier differs from proof of a person's real-world identity.",
		topic: "Identity and Access Management",
		definition: "A decentralized identifier, or DID, is an identifier defined by the W3C DID architecture that associates a subject with method-specific information supporting verifiable interactions.",
		sections: [
			{
				heading: "What is Decentralized Identifier (DID)?",
				paragraphs: [
					"A DID identifies a subject within a decentralized identifier system. Subjects can be people, organizations, devices, or other entities. The identifier does not inherently establish a legal name or prove that a human controls it.",
					"W3C DID Core distinguishes subject, controller, and DID document. Controllers have authority for specified changes under a method. Documents can describe verification methods and other information supporting interactions associated with the subject.",
					"A DID includes a method name and method-specific identifier. The method defines creation, resolution, updates, and deactivation where supported. Methods make different choices about registries, dependencies, governance, and security.",
					"Decentralized does not mean every method uses a blockchain or has identical autonomy. Some use web infrastructure or other services. Assessment needs the selected method and deployment rather than assumptions based on the identifier prefix.",
					"Verification relationships inside a DID document can identify different purposes, such as authentication or assertion-related use. An application must interpret the relevant relationship under its protocol instead of accepting any listed key for every operation. Resolving a document supplies information to evaluate; it does not independently authorize access to an application or prove all claims made by the controller.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Select control and method. Define creation, update authority, infrastructure, and trust assumptions. These choices affect availability, portability, privacy, and recovery.",
					"Establish the identifier. The method creates the DID and associated resolution information. Cryptographic controller keys need appropriate generation, protection, and permitted use.",
					"Resolve it. A compatible resolver obtains relevant documents and metadata under method rules. Applications handle unavailable resolution and untrusted or unexpected results appropriately.",
					"Verify the interaction. A protocol uses an authorized verification method to evaluate evidence. Key control can support a controller relationship without establishing the subject's legal name, humanity, or eligibility.",
					"Maintain control. Method and deployment specify rotation, updates, deactivation, and recovery. A service should not promise harmless controller-key loss unless its actual recovery arrangement supports that outcome.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"DIDs can express verification relationships without treating one ordinary account directory as a universal identifier authority. This can support ecosystems needing defined controller operations and interoperable structures.",
					"Control is distinct from claim authority. Controlling an identifier does not make a self-issued qualification authoritative to an employer. Credential evaluation still requires accepted issuers and interpretation of claims.",
					"Stable identifiers or personal information in accessible documents can enable correlation. Designers should evaluate what belongs in documents, what is disclosed during use, and whether different relationships need separate identifiers.",
					"Resolver behavior, registry availability, update rules, and recovery affect continued verification. These operational dependencies should be understood before adopting a method for sensitive customer workflows. The identifier architecture alone cannot guarantee uninterrupted access.",
					"Changes also need to be interpreted in time. A key that appears in a current document may not answer every question about an older interaction, and an earlier resolution result may no longer reflect present control. The method and relying protocol determine the available evidence. Applications should document the state and validity assumptions they use rather than assume that one successful resolution permanently settles identifier control.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Issuers: an organization identifies verification material through a DID arrangement. Recipients still need a policy explaining why it is trusted for the relevant credential.",
					"Device ecosystems: a DID can refer to a device whose controller manages updates. Its presence therefore cannot universally establish that the subject is a living person.",
					"Customer designs: an application combines DID-associated evidence with a configured person check. HumanAuthn can contribute that check while method and protocol continue to govern identifier control and verification.",
					"Controller replacement: a deployment follows its method's supported update or recovery process after a legitimate key change. Relying applications handle the change under their trust policy and do not accept an unsupported request merely because it claims to be the new controller of a familiar identifier.",
				],
			},
		],
		related: ["Verifiable Credential", "Public Key", "Private Key", "Digital Signature", "Digital Identity", "Self-Sovereign Identity", "Identity Proofing", "Proof of Humanity", "Account Recovery"],
		relatedParagraphs: [
			"Verifiable Credential expresses issuer claims. Public Key, Private Key, and Digital Signature explain common verification mechanisms.",
			"Digital Identity, Self-Sovereign Identity, Identity Proofing, Proof of Humanity, and Account Recovery distinguish control, real-world evidence, and lifecycle.",
		],
		references: [
			{ label: "W3C Decentralized Identifiers v1.0", href: "https://www.w3.org/TR/did-core/" },
			{ label: "W3C Verifiable Credentials Data Model 2.0", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
			{ label: "W3C Verifiable Credential Data Integrity 1.0", href: "https://www.w3.org/TR/vc-data-integrity/" },
		],
	},
	{
		id: "self-sovereign-identity",
		term: "Self-Sovereign Identity",
		aliases: ["SSI"],
		title: "What Is Self-Sovereign Identity? — HumanAuthn",
		description: "Learn what SSI aims to give users, how issuer, holder, and verifier roles interact, and which governance, privacy, and recovery questions remain.",
		topic: "Identity and Access Management",
		definition: "Self-sovereign identity, or SSI, is an approach emphasizing a subject's control and agency over digital identity relationships and the use and disclosure of identity information.",
		sections: [
			{
				heading: "What is Self-Sovereign Identity?",
				paragraphs: [
					"SSI aims to give people and other subjects greater ability to manage representation and sharing. It is a set of architectural and governance goals rather than a single protocol, product, or universal assurance level.",
					"The Trust Over IP Principles of SSI include control, agency, interoperability, portability, security, and minimal disclosure. These goals need implementation and evaluation; the principles are not themselves a technical compliance certification.",
					"Control does not make every self-asserted claim authoritative. An institution issues a qualification or membership claim, and a verifier decides whether the issuer and claim are acceptable. Subject agency coexists with issuer authority and recipient policy.",
					"Wallets, verifiable credentials, and DIDs are common components, but none independently establishes every SSI property. Wallet restrictions, extensive credential disclosure, and identifier-method dependencies still require evaluation.",
					"A subject can also delegate some identity-management responsibilities. An agent, guardian, or managed wallet can help operate credentials while the ecosystem defines the subject's rights and the agent's permitted authority. SSI should therefore be assessed through practical control and accountability, rather than assuming that every person must directly manage every cryptographic key without assistance.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish ecosystem rules. Specify issuance, holding, verification, disputes, and changes. Governance determines authority and accountability alongside technical protocols.",
					"Obtain credentials or relationships. An issuer evaluates evidence and supplies appropriate claims. The holder's system manages information and supporting keys or permissions.",
					"Disclose relevant evidence. A verifier requests information for a task. The holder responds through a supported flow. Limited disclosure depends on format and protocol rather than the SSI label.",
					"Verify authority and protection. Evaluate accepted issuers, evidence, status, and context. Verifiable credentials structure claims without making every claim equally trustworthy.",
					"Preserve usable control. Portability, delegated help, replacement, recovery, and accessibility need workable designs. Transferring responsibility without a practical response to loss or abuse can undermine agency.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"SSI provides a way to evaluate meaningful user choice. People may need to move between services, use established evidence without repeatedly enrolling, or limit disclosures for narrow eligibility decisions.",
					"Governance remains visible: who can block a credential, correct an error, or help when a wallet provider closes? Cryptography does not remove every trusted organization or operational dependency.",
					"Decentralization does not alone establish privacy. Persistent identifiers, repeated disclosures, issuer contact, and metadata can link activity. The actual shared information and parties capable of combining it determine exposure.",
					"Agency coexists with service requirements. A person can control a presentation while a bank or employer applies appropriate eligibility and authorization rules. A verifier does not have to accept unsupported claims simply because the subject chooses to present them.",
					"Portability has technical and institutional dimensions. Exporting an artifact is less useful if no other compatible system can protect, present, or interpret it, or if the ecosystem's rules prevent a legitimate move. Designers need to explain both the exchange format and the conditions under which another agent or wallet can take over the supported responsibilities.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Portable qualifications: a graduate keeps an institution-issued credential for presentation to different employers through compatible systems. Recipients evaluate the issuer, claim, and applicant relationship independently.",
					"Limited disclosure: a service requests a required attribute rather than a complete identity record. Format and protocol determine whether the response can reveal only the necessary information.",
					"Assisted management: an authorized agent or recovery arrangement supports someone unable to operate a standard wallet. Governance defines the agent's authority, limits, and accountability.",
					"HumanAuthn-enabled use: a workflow requests fresh person verification before a sensitive presentation, while the ecosystem continues to govern issuer trust, disclosure, and permissions.",
					"Provider changes: a user moves supported identity information to another compatible agent under the ecosystem's rules. The process preserves the issuer's protected claims and necessary control relationships while making clear which credentials, keys, or service arrangements require reissuance or additional steps.",
				],
			},
		],
		related: ["Digital Identity", "Verifiable Credential", "Decentralized Identifier", "Electronic Identity", "Identity Proofing", "Public Key", "Private Key", "Account Recovery", "Proof of Presence", "Authorization"],
		relatedParagraphs: [
			"Digital Identity, Verifiable Credential, and Decentralized Identifier describe representations and common components. Electronic Identity covers electronic identification arrangements.",
			"Identity Proofing, Public Key, Private Key, Account Recovery, Proof of Presence, and Authorization explain evidence, control, and lifecycle decisions.",
		],
		references: [
			{ label: "Trust Over IP Foundation: The Principles of SSI", href: "https://trustoverip.org/wp-content/uploads/2021/10/ToIP-Principles-of-SSI.pdf" },
			{ label: "W3C Verifiable Credentials Data Model 2.0", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
			{ label: "W3C Decentralized Identifiers v1.0", href: "https://www.w3.org/TR/did-core/" },
		],
	},
	{
		id: "customer-identity-and-access-management",
		term: "Customer Identity and Access Management (CIAM)",
		aliases: ["CIAM", "Customer Identity and Access Management"],
		title: "What Is CIAM? Customer Identity Explained — HumanAuthn",
		description: "Understand CIAM and how customer registration, authentication, profile management, recovery, sessions, and access policies work together.",
		topic: "Identity and Access Management",
		definition: "Customer identity and access management, or CIAM, is the set of services and processes used to register customers, authenticate accounts, manage identity information, and control access to customer-facing applications.",
		sections: [
			{
				heading: "What is Customer Identity and Access Management (CIAM)?",
				paragraphs: [
					"CIAM manages identity relationships with people or organizations using external business services. It coordinates account creation, sign-in, profile maintenance, credential changes, recovery, and access across a customer lifecycle.",
					"It is a system category rather than one protocol. A design can support different credentials, federation providers, applications, and policies according to customer needs and the consequences of incorrect identity or access decisions.",
					"Microsoft's external-identity documentation illustrates capabilities such as registration, personalized sign-in, and customer account management. Products vary, so the category does not promise identical features or behavior across implementations.",
					"HumanAuthn can contribute person verification inside a CIAM flow. A service can retain its accepted sign-in method and request fresh verification for selected changes. The wider system governs account records, sessions, and permissions.",
					"CIAM also coordinates relationships between identity records and application data. A customer identifier, profile, subscription, and organization membership may exist in different systems. Integration must preserve the intended subject and resource relationships instead of assuming that successful sign-in automatically identifies the correct billing account, tenant, or customer record everywhere.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Register the customer. Create the account, validate required attributes, and perform identity proofing where appropriate. Do not label every account a verified legal identity unless enrollment supports that claim.",
					"Authenticate through accepted methods. Use passwords, passkeys, additional factors, or federation under policy. Control how credentials are added, changed, removed, and bound to the account.",
					"Integrate applications. OpenID Connect and other supported protocols communicate results. Recipients validate evidence and map asserted subjects to the correct customer records.",
					"Enforce access and sessions. Applications check records, services, and operations permitted to the customer. Sign-in does not grant all records or administrative endpoints. Session controls remain important afterward.",
					"Maintain and recover access. Handle profile changes, recovery, notifications, and closure through controlled processes. Convenient exceptions should not become an easier route for attackers to replace authenticators.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Customers experience identity as a continuous service. Strong sign-in loses value if registration links the wrong person, recovery is weak, or contact changes redirect security messages to an attacker.",
					"Usability and reliable boundaries matter together. Repeated prompts, confusing account linking, and inaccessible recovery can encourage manual exceptions. Clear flows reduce friction and unsafe improvisation.",
					"Shared identity services do not remove application responsibility. Resource-level checks, customer or tenant separation, and trustworthy subject mapping remain necessary. Central sign-in cannot repair an endpoint that returns someone else's records.",
					"Identity data creates exposure and handling responsibilities. Organizations should know necessary attributes, verification of changes, recipients, and retention or deletion behavior. A platform contributes to the design without automatically guaranteeing compliance.",
					"Account linking and unlinking deserve the same attention as ordinary sign-in. Adding a federation provider or alternate authenticator can create another route into the account. A service should establish sufficient authority for that change, communicate important updates appropriately, and ensure removal actually affects future access. These lifecycle operations determine whether the account remains under the intended customer's control.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Retail accounts: customers manage profiles and view their orders. The application protects sensitive changes and checks ownership of each requested order or address.",
					"Financial portals: services combine enrollment and sign-in controls with additional verification for high-impact operations. Payment limits, account ownership, and approval rules remain separate business decisions.",
					"Business customers: applications maintain users' relationships to organizations and enforce the correct customer boundary rather than treating all authenticated people as one tenant.",
					"Recovery support: staff follow documented verification and replacement processes. Fresh person evidence can contribute where securely connected to the existing enrollment and recovery request.",
					"Multi-application services: one identity system supplies accepted authentication results to several customer applications. Each validates its result and enforces its own resource relationships, while the organization defines how relevant suspension, closure, and security changes propagate across the complete customer experience.",
				],
			},
		],
		related: ["Authentication", "Authorization", "Identity Proofing", "Account Recovery", "WebAuthn", "Passkey", "Digital Identity", "Electronic Identity", "Verifiable Credential", "Proof of Presence", "HumanAuthn"],
		relatedParagraphs: [
			"Authentication, Authorization, Identity Proofing, Account Recovery, WebAuthn, and Passkey explain customer account mechanisms and processes.",
			"Digital Identity, Electronic Identity, Verifiable Credential, Proof of Presence, and HumanAuthn explain evidence and person relationships within CIAM.",
		],
		references: [
			{ label: "Microsoft Learn: Customer Identity and Access Management Overview", href: "https://learn.microsoft.com/en-us/entra/external-id/customers/overview-customers-ciam" },
			{ label: "OpenID Connect Core 1.0, incorporating errata set 2", href: "https://openid.net/specs/openid-connect-core-1_0.html" },
			{ label: "NIST SP 800-63C-4: Federation and Assertions", href: "https://pages.nist.gov/800-63-4/sp800-63c.html" },
		],
	},
];
