/**
 * Owner glossary for /learning/glossary. Text is from the HumanAuthn glossary
 * document. Paths are /learning/glossary/<slug>/ rather than /insights/glossary/.
 * Related labels that are not entries stay as plain text in the renderer.
 * Aliases: OIDC = OpenID Connect, SAML 2.0 = SAML, PQC = Post Quantum Cryptography.
 */

export const glossaryEntries = [
	{
		id: "openid-connect",
		term: "OpenID Connect",
		aliases: ["OIDC"],
		title: "What Is OpenID Connect (OIDC)? | HumanAuthn",
		description:
			"Learn what OpenID Connect is, how OIDC sign-in and ID tokens work, and how authentication results connect identity providers with applications.",
		topic: "Identity Standards and Protocols",
		definition:
			"OpenID Connect (OIDC) is an authentication protocol built on OAuth 2.0 that allows an application to verify a user's sign-in and receive identity claims from a trusted identity provider.",
		sections: [
			{
				heading: "What is OpenID Connect",
				paragraphs: [
					"OIDC gives applications a standardized way to rely on authentication performed by an OpenID Provider. The application is called a relying party or client.",
					"Its central identity artifact is the ID token, which contains claims such as the user's subject identifier, the issuing provider, the intended audience, and an expiration time. OIDC does not prescribe a single way to authenticate the user: that step may involve passwords, passkeys, or other supported methods.",
				],
			},
			{
				heading: "How OIDC works",
				steps: [
					"The application sends an authentication request to the provider, including the openid scope.",
					"The provider authenticates the user and applies its consent and access policies.",
					"In an authorization code flow, the application receives a code and exchanges it for tokens. PKCE helps bind that exchange to the original request.",
					"The application validates the ID token and relevant response details, then establishes its own session.",
				],
				after: [
					"Validation includes checking the expected issuer, audience, signature where applicable, expiration, and request-specific protections such as a nonce when used.",
				],
			},
			{
				heading: "Why OIDC matters",
				paragraphs: [
					"OIDC lets applications integrate with a shared identity service while keeping their own application permissions. It can support single sign-on across connected services.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"Imagine an employee opening a procurement application. The application directs the employee to the company's identity provider. After successful authentication, it validates the provider's response and creates a session. Whether the employee can approve purchases remains an application policy decision.",
				],
			},
			{
				heading: "OIDC and OAuth 2.0",
				paragraphs: [
					"An ID token communicates an authentication result to its intended client. An access token authorizes access to a resource. They serve different purposes and should not be treated as interchangeable.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"In an integration combining HumanAuthn person verification with OIDC, verification takes place during authentication and OIDC carries the application-facing result. The application must still validate that result and enforce its permissions.",
				],
			},
		],
		related: ["OAuth 2.0", "SAML 2.0", "CIBA", "OpenID Certification"],
		references: ["OIDC Core", "OIDC guide", "RFC 9700"],
	},
	{
		id: "oauth-2",
		term: "OAuth 2.0",
		aliases: [],
		title: "What Is OAuth 2.0? Authorization Explained | HumanAuthn",
		description:
			"Understand OAuth 2.0, access tokens, scopes, and authorization flows. Learn how OAuth differs from OpenID Connect and fits into identity systems.",
		topic: "Identity Standards and Protocols",
		definition:
			"OAuth 2.0 is an authorization framework that allows an application to obtain limited access to protected resources, on behalf of a user or on its own behalf.",
		sections: [
			{
				heading: "What is OAuth 2.0",
				paragraphs: [
					"OAuth separates the application requesting access from the service holding protected information. Instead of giving that application a user's password, an authorization server issues an access token.",
					"The framework describes several roles: the client requesting access, the authorization server issuing tokens, the resource server accepting them, and the resource owner who can authorize access.",
				],
			},
			{
				heading: "How OAuth 2.0 works",
				paragraphs: ["A user-facing authorization code flow typically follows these steps:"],
				steps: [
					"The client requests access with the relevant scope and request protections.",
					"The authorization server authenticates the user when needed and applies the relevant authorization or consent policies.",
					"The client receives an authorization code and exchanges it for an access token.",
					"The client presents the access token to the resource server, which validates it and enforces the permitted access.",
				],
				after: [
					"Current security guidance favors authorization code flows with PKCE and discourages older, less secure patterns. Machine-to-machine access can instead use a flow such as client credentials.",
				],
			},
			{
				heading: "Why OAuth matters",
				paragraphs: [
					"OAuth supports controlled connections between applications without requiring them to share the user's password. Scopes and other restrictions help limit what an application can request or perform.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A business connects an expense tool to a document service so it can read receipts. The granted access should cover the required files and operations. It should not automatically allow the tool to delete documents or administer the entire account.",
				],
			},
			{
				heading: "OAuth and authentication",
				paragraphs: [
					"OAuth alone does not define a standardized user sign-in result for the client. OpenID Connect adds that identity layer. Access tokens may be opaque values or structured tokens; OAuth does not require every access token to be a JWT.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"Person verification and API permissions are complementary concerns. A HumanAuthn-based verification step can contribute to an authentication decision, while OAuth governs the resulting application access under the authorization server's policy.",
				],
			},
		],
		related: ["OIDC", "FAPI", "CIBA", "Security Token"],
		references: ["RFC 6749", "RFC 9700"],
	},
	{
		id: "saml",
		term: "SAML",
		aliases: ["SAML 2.0"],
		title: "What Is SAML? SAML 2.0 and SSO Explained | HumanAuthn",
		description:
			"Learn what SAML is, how SAML 2.0 assertions enable single sign-on, and how identity providers share authentication results with enterprise applications.",
		topic: "Identity Standards and Protocols",
		definition:
			"Security Assertion Markup Language (SAML) is a standard for exchanging security assertions between systems. SAML 2.0 is commonly used for federated single sign-on.",
		sections: [
			{
				heading: "What is SAML",
				paragraphs: [
					"SAML allows one system to rely on security information supplied by another. In a typical enterprise sign-in, an identity provider authenticates the user and a service provider operates the application.",
					"An assertion is an XML document containing statements about a subject. Depending on the use case, it can communicate authentication information, attributes, or authorization decision statements.",
				],
			},
			{
				heading: "How SAML sign in works",
				paragraphs: ["In a common service-provider-initiated browser flow:"],
				steps: [
					"The user opens an application that relies on an identity provider.",
					"The application sends an authentication request to the provider through the browser.",
					"The provider authenticates the user, or uses an acceptable existing session, and returns a SAML response.",
					"The application validates the response and assertion, including the signature, issuer, audience, time limits, recipient, and request correlation as applicable.",
					"If validation succeeds, the application creates its own session.",
				],
				after: [
					"The signature protects authenticity and integrity. Encryption is a separate protection and is not implied merely because an assertion is signed.",
				],
			},
			{
				heading: "Why SAML matters",
				paragraphs: [
					"SAML supports federation between organizations and applications. Employees can use a shared identity provider across connected services, while each application retains responsibility for its own access rules.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A company introduces a new learning portal. Rather than issuing separate portal passwords, it connects the portal to its corporate identity provider. Employees authenticate through the provider, and the portal uses agreed attributes to associate them with the correct accounts.",
				],
			},
			{
				heading: "SAML and SSO",
				paragraphs: [
					"SSO describes the experience of accessing connected applications without repeatedly completing a full sign-in. SAML is one standard that can enable that experience. SSO can also be implemented through other protocols, including OIDC.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"In a HumanAuthn integration using SAML, person verification belongs to the identity provider's authentication process. A SAML assertion communicates the accepted result to the application; the application then applies its permissions.",
				],
			},
		],
		related: ["OIDC", "Authentication", "Authorization", "Single Sign-On"],
		references: ["SAML 2.0 Core", "SAML technical overview"],
	},
	{
		id: "scim",
		term: "SCIM",
		aliases: [],
		title: "What Is SCIM? User Provisioning Explained | HumanAuthn",
		description:
			"Learn how SCIM 2.0 standardizes user and group provisioning, supports account lifecycle management, and complements SSO and authentication.",
		topic: "Identity Standards and Protocols",
		definition:
			"System for Cross-domain Identity Management (SCIM) is a standard for exchanging and managing identity information across systems, including creating, updating, and deprovisioning user accounts.",
		sections: [
			{
				heading: "What is SCIM",
				paragraphs: [
					"SCIM helps organizations keep identity records consistent across connected applications. SCIM 2.0 defines common schemas and an HTTP-based protocol for managing resources.",
					"The core schemas represent users and groups using JSON. A user record can include a username, name, email addresses, and an active status. Extensions can represent additional information, including enterprise attributes.",
				],
			},
			{
				heading: "How SCIM works",
				paragraphs: ["A provisioning client sends authenticated requests to a service provider's SCIM endpoints."],
				steps: [
					"When a user joins, the client creates an account in the connected service.",
					"When the user's details change, it updates supported attributes or group membership.",
					"When access should end, it can set the user inactive or delete the account, depending on the integration and policy.",
					"The connected service processes the request and returns a result that the provisioning system can monitor.",
				],
				after: [
					"SCIM defines the exchange. The organization must still configure authoritative sources, mappings, application behavior, and error handling.",
				],
			},
			{
				heading: "Why SCIM matters",
				paragraphs: [
					"Automated provisioning can reduce repetitive administration and help organizations respond consistently when people join, change roles, or leave.",
					"Failures still need attention. A successful update in one system should not be assumed to have reached every connected application.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A company adds a new analyst to its directory. Provisioning creates accounts in supported tools and assigns the relevant groups. When the analyst leaves, the organization sends deactivation updates and checks that each application processed them.",
				],
			},
			{
				heading: "SCIM and sign in",
				paragraphs: [
					"SCIM manages identity records and lifecycle changes. SAML and OIDC communicate authentication results. An application may support SSO without supporting SCIM, or support provisioning separately from sign-in.",
					"Deactivating an account does not by itself guarantee that every existing session or previously issued token has been terminated. That behavior depends on the complete system.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"For organizations evaluating HumanAuthn, account lifecycle and person verification are separate requirements. A complete deployment should address who can authenticate, how accounts are provisioned, and how access is removed.",
				],
			},
		],
		related: ["SAML 2.0", "OIDC", "Identity and Access Management", "Authorization"],
		references: ["RFC 7643", "RFC 7644"],
	},
	{
		id: "fapi",
		term: "FAPI",
		aliases: [],
		title: "What Is FAPI? FAPI 2.0 Explained | HumanAuthn",
		description:
			"Learn what FAPI is, how its OAuth security profiles protect sensitive API access, and how FAPI 2.0 relates to open banking and authentication.",
		topic: "Identity Standards and Protocols",
		definition:
			"FAPI is a family of API security profiles from the OpenID Foundation that specifies how OAuth-based systems should protect access to high-value and sensitive resources.",
		sections: [
			{
				heading: "What is FAPI",
				paragraphs: [
					"FAPI was originally known as Financial-grade API. Its scope extends beyond finance to other sensitive-data environments.",
					"A security profile narrows the choices available within underlying standards and specifies controls that implementations must apply. FAPI therefore adds concrete requirements to an OAuth deployment.",
				],
			},
			{
				heading: "How FAPI 2.0 works",
				paragraphs: [
					"The FAPI 2.0 Security Profile specifies requirements for authorization servers, confidential clients, and resource servers. Its controls include:",
				],
				bullets: [
					"Pushed authorization requests, which send request details directly to the authorization server.",
					"PKCE, which helps bind an authorization code exchange to the initiating request.",
					"Client authentication and access tokens constrained to a sender's cryptographic key.",
					"TLS and validation rules for the participating endpoints.",
				],
				after: [
					"Sender-constrained tokens help reduce the usefulness of a stolen token when an attacker lacks the corresponding key. Security still depends on correct implementation and the profile's stated assumptions.",
				],
			},
			{
				heading: "FAPI 1.0 and FAPI 2.0",
				paragraphs: [
					"FAPI 1.0 Advanced and the FAPI 2.0 Security Profile are distinct profiles with different requirements. A project should identify the exact profile and ecosystem rules it needs.",
					"Support for OAuth or one FAPI profile does not establish conformance with every other FAPI profile.",
				],
			},
			{
				heading: "Why FAPI matters",
				paragraphs: [
					"Sensitive API integrations need agreement on more than token formats. A defined security profile helps participating organizations apply consistent controls and evaluate interoperability.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A bank connects to an authorized financial application that requests customer account data. The bank and application need to agree how requests are protected, how tokens are issued, and how API access is validated. A FAPI profile can specify those requirements.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"FAPI concerns the security of API authorization and token use. HumanAuthn's person-verification role concerns the authentication event. These protections can contribute to the same architecture, but one does not automatically establish the other.",
				],
			},
		],
		related: ["OAuth 2.0", "OIDC", "CIBA", "OpenID Certification"],
		references: ["FAPI charter", "FAPI 2.0 Security Profile", "FAPI 1.0 Advanced"],
	},
	{
		id: "ciba",
		term: "CIBA",
		aliases: [],
		title: "What Is CIBA? Backchannel Authentication | HumanAuthn",
		description:
			"Learn how Client-Initiated Backchannel Authentication allows an application to request authentication that a user completes on a separate device.",
		topic: "Identity Standards and Protocols",
		definition:
			"Client-Initiated Backchannel Authentication (CIBA) is an OpenID Connect flow that lets an application request user authentication through direct communication with an identity provider, without redirecting the original browser.",
		sections: [
			{
				heading: "What is CIBA",
				paragraphs: [
					"CIBA separates the device where a service is being used from the device where the user authenticates.",
					"The consumption device might be a kiosk or an employee's workstation. The authentication device might be the customer's phone. The two devices do not need to be in the same location.",
				],
			},
			{
				heading: "How CIBA works",
				steps: [
					"A registered client sends a backchannel authentication request containing information that lets the provider identify the intended user.",
					"The provider acknowledges the request and coordinates authentication through a supported channel.",
					"The user completes authentication and the required approval on the authentication device.",
					"The client obtains the result through the configured delivery mode.",
				],
				after: [
					"CIBA defines poll, ping, and push modes. They differ in how the client learns that the result is available and how tokens are delivered.",
				],
			},
			{
				heading: "Why CIBA matters",
				paragraphs: [
					"Some services operate through interfaces where a normal browser redirect is inconvenient or unavailable. CIBA supports a separate authentication interaction while allowing the application to receive a standardized result.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"Imagine a customer requesting a service at a branch counter. The staff system initiates a verification request, and the customer completes it on their phone. The staff system then receives the outcome without asking the customer to enter account credentials into the staff workstation.",
				],
			},
			{
				heading: "CIBA and transaction approval",
				paragraphs: [
					"A request should be recognizable to the user. Implementations can use a binding message or other context to help connect the approval to the initiating interaction.",
					"CIBA does not automatically provide biometric verification or cryptographic approval of every transaction detail. Those requirements need to be designed into the surrounding authentication and authorization flow.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"CIBA provides an architectural model for completing person verification away from the original interface. In a HumanAuthn integration, the user-verification method and its connection to the initiating request must be explicitly implemented.",
				],
			},
		],
		related: ["OIDC", "OAuth 2.0", "FAPI", "Authentication"],
		references: ["CIBA Core 1.0", "Authlete CIBA guide"],
	},
	{
		id: "x25519mlkem768",
		term: "X25519MLKEM768",
		aliases: [],
		title: "What Is X25519MLKEM768? Hybrid TLS Explained | HumanAuthn",
		description:
			"Understand X25519MLKEM768, a hybrid TLS 1.3 key-agreement mechanism combining X25519 and ML-KEM-768, and what its protection covers.",
		topic: "Cryptography and Security",
		definition:
			"X25519MLKEM768 is a hybrid key-agreement mechanism for TLS 1.3 that combines traditional X25519 key exchange with the post-quantum mechanism ML-KEM-768.",
		sections: [
			{
				heading: "What is X25519MLKEM768",
				paragraphs: [
					"The name identifies two components. X25519 is used for elliptic-curve Diffie-Hellman key agreement. ML-KEM-768 is a parameter set of a post-quantum key-encapsulation mechanism.",
					"Combining them lets a connection use traditional and post-quantum contributions when establishing its cryptographic secrets. Both endpoints need compatible support.",
				],
			},
			{
				heading: "How it works",
				steps: [
					"The client and server negotiate the hybrid group during the TLS handshake.",
					"They exchange the public material needed for the X25519 and ML-KEM-768 operations.",
					"Each endpoint obtains the corresponding shared secrets.",
					"The combined secret material enters the TLS key schedule, which derives keys for protecting connection traffic.",
				],
				after: [
					"The mechanism establishes key material. TLS uses separate mechanisms to authenticate the server and, where configured, the client.",
				],
			},
			{
				heading: "Why hybrid key agreement matters",
				paragraphs: [
					"A hybrid construction combines different cryptographic assumptions. It is designed to preserve the intended protection if one component remains secure, subject to the construction and implementation requirements.",
					"The post-quantum component helps address the risk of recorded encrypted connections being decrypted later using a sufficiently capable quantum computer.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"Consider a browser connecting to an identity service. If both endpoints negotiate X25519MLKEM768, the connection uses hybrid key establishment. The application still needs its usual checks for the sign-in request, session, and user.",
				],
			},
			{
				heading: "What the mechanism does not establish",
				paragraphs: [
					"Negotiating this group does not make every certificate, digital signature, stored record, or application component post-quantum secure.",
					"It also does not verify a person's face or decide which account actions are permitted. Those functions belong to other parts of the system.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"X25519MLKEM768 is relevant when assessing the connection security of a HumanAuthn deployment. Its use should be described at the specific TLS connection where it is negotiated, alongside the deployment's separate identity and data protections.",
				],
			},
		],
		related: ["PQC", "ML-KEM", "FAPI"],
		references: ["RFC 10024", "RFC 7748", "FIPS 203"],
	},
	{
		id: "openid-certification",
		term: "OpenID Certification",
		aliases: [],
		title: "What Is OpenID Certification? | HumanAuthn",
		description:
			"Learn what OpenID Certification means, how conformance testing works, and how to evaluate the implementation and profiles behind an OpenID Certified mark.",
		topic: "Identity Standards and Protocols",
		definition:
			"OpenID Certification is a program operated by the OpenID Foundation through which an entity declares that an identified implementation or deployment conforms to specified profiles, supported by conformance testing.",
		sections: [
			{
				heading: "What is OpenID Certification",
				paragraphs: [
					"Certification provides evidence about a defined implementation and its behavior against a particular conformance profile.",
					"The OpenID Certified mark relates to the program's requirements and permitted use. A generic statement that software supports a protocol is different from a certification record identifying the implementation and certified profiles.",
				],
			},
			{
				heading: "How certification works",
				paragraphs: ["The applicable process generally involves:"],
				steps: [
					"Selecting the conformance profile and implementation role to be tested.",
					"Running the prescribed conformance tests against the implementation or deployment.",
					"Resolving issues and assembling the required testing evidence.",
					"Submitting the required declaration and materials under the program's rules.",
				],
				after: [
					"The program uses self-certification backed by its conformance process. It should not be described as a universal third-party security audit.",
				],
			},
			{
				heading: "Why certification matters",
				paragraphs: [
					"Identity integrations depend on systems interpreting the same protocol correctly. A certification record helps customers check whether a named implementation has completed the applicable conformance process.",
					"It can support vendor evaluation, while deployment configuration and integration testing remain important.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A company compares two identity services that both advertise OIDC support. Its technical team checks the certification records, implementation names, and profiles. That gives a more specific basis for evaluating compatibility than a logo or an unspecified support claim alone.",
				],
			},
			{
				heading: "What certification covers",
				paragraphs: [
					"The scope follows the recorded implementation, role, and profiles. Certification for one profile should not be presented as certification for every OpenID Foundation specification.",
					"It also does not establish that every application connected to the certified service is secure, that every deployment is configured correctly, or that all biometric and cryptographic claims have been independently assessed.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"When evaluating a HumanAuthn integration, match any certification claim to its actual record and scope. Certification, supported protocols, person-verification behavior, and the application's own access controls should be described separately.",
				],
			},
		],
		related: ["OIDC", "FAPI", "CIBA"],
		references: ["OpenID certification", "Certification FAQ", "Certified implementations"],
	},
	{
		id: "post-quantum-cryptography",
		term: "Post Quantum Cryptography",
		aliases: ["PQC"],
		title: "What Is Post-Quantum Cryptography (PQC)? | HumanAuthn",
		description:
			"Learn what post-quantum cryptography is, why quantum computing affects public-key security, and how PQC relates to identity and encrypted connections.",
		topic: "Cryptography and Security",
		definition:
			"Post-quantum cryptography (PQC) refers to cryptographic algorithms designed to resist attacks by both conventional computers and sufficiently capable quantum computers.",
		sections: [
			{
				heading: "What is post quantum cryptography",
				paragraphs: [
					"PQC addresses mathematical risks to widely used public-key cryptography. A sufficiently capable quantum computer could compromise mechanisms underlying systems such as RSA and elliptic-curve cryptography.",
					"Post-quantum algorithms run on conventional computers. They include mechanisms for establishing shared keys and separate algorithms for digital signatures.",
				],
			},
			{
				heading: "How PQC works",
				paragraphs: [
					"Different algorithms rely on different mathematical problems believed to remain difficult for classical and quantum attackers.",
					"For key establishment, a mechanism such as ML-KEM helps parties obtain a shared secret. Symmetric cryptography can then use derived keys to protect data. Post-quantum signature algorithms serve a different purpose: supporting verification of signed messages.",
					"Some protocols combine a traditional mechanism with a post-quantum mechanism in a hybrid construction.",
				],
			},
			{
				heading: "Why PQC matters",
				paragraphs: [
					"Some information must remain confidential for many years. An attacker could record encrypted traffic now and attempt to decrypt it in the future if the underlying key-establishment mechanism becomes vulnerable.",
					"This concern is often called harvest now, decrypt later. It makes the required lifetime of confidentiality relevant to migration planning.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A healthcare organization needs long-term protection for sensitive communications. Its review identifies the public-key mechanisms used in network connections and signatures, checks supplier support, and plans upgrades without treating a change to one connection as completion of the entire migration.",
				],
			},
			{
				heading: "PQC and quantum cryptography",
				paragraphs: [
					"PQC uses algorithms intended to operate on ordinary computing systems. Quantum key distribution uses different physical techniques and infrastructure.",
					"The terms quantum-safe and quantum-resistant describe a security goal under stated assumptions. They do not mean that an implementation is immune to software flaws, stolen sessions, or incorrect configuration.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"For HumanAuthn, PQC terminology should identify the particular layer being protected: for example, connection key establishment or digital signatures. Person verification, biometric privacy, and post-quantum protection address different security questions.",
				],
			},
		],
		related: ["ML-KEM", "X25519MLKEM768", "Public Key Infrastructure"],
		references: ["NIST PQC guide", "NIST SP 800-227", "RFC 10024"],
	},
	{
		id: "ml-kem",
		term: "ML-KEM",
		aliases: [],
		title: "What Is ML-KEM? Post-Quantum Key Establishment | HumanAuthn",
		description:
			"Learn how ML-KEM establishes shared secrets, what ML-KEM-512, 768, and 1024 mean, and how it relates to hybrid TLS and post-quantum security.",
		topic: "Cryptography and Security",
		definition:
			"Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM) is a post-quantum algorithm standardized in NIST FIPS 203 for establishing a shared secret over a public channel.",
		sections: [
			{
				heading: "What is ML KEM",
				paragraphs: [
					"ML-KEM is a key-encapsulation mechanism, or KEM. Its security is based on a lattice-related mathematical problem believed to be difficult even for quantum attackers.",
					"It helps two parties obtain matching secret material without sending that secret directly. Other cryptographic operations can then use keys derived from it.",
				],
			},
			{
				heading: "How ML KEM works",
				paragraphs: ["A KEM uses three main operations:"],
				steps: [
					"Key generation produces a public encapsulation key and a private decapsulation key.",
					"Encapsulation uses the public key to create a shared secret and an encapsulation ciphertext.",
					"Decapsulation uses the private key and ciphertext to recover the corresponding shared secret.",
				],
				after: [
					"The ciphertext can cross a public channel. The protocol using the KEM must still provide the authentication, key derivation, and other controls needed for its intended security.",
				],
			},
			{
				heading: "The ML KEM parameter sets",
				paragraphs: [
					"FIPS 203 defines ML-KEM-512, ML-KEM-768, and ML-KEM-1024. These parameter sets provide different security and performance tradeoffs.",
					"The numbers identify parameter sets. They should not be interpreted as the bit length of a symmetric encryption key.",
				],
			},
			{
				heading: "Why ML KEM matters",
				paragraphs: [
					"ML-KEM provides a standardized building block for post-quantum key establishment. Protocol designers can use it within a complete security construction, including hybrid arrangements with traditional cryptography.",
				],
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A client and server support a protocol using ML-KEM. One party encapsulates a shared secret using the other's public key. After decapsulation, the protocol derives the traffic keys it needs. Application data is protected using the resulting encryption system.",
				],
			},
			{
				heading: "ML KEM and encryption",
				paragraphs: [
					"ML-KEM is not a digital signature algorithm and does not directly encrypt an entire database or document.",
					"It also does not authenticate a human. Secure use requires a protocol that connects the established keys to the correct participants and context.",
				],
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"ML-KEM helps explain the cryptographic component within a construction such as X25519MLKEM768. Any HumanAuthn product description should identify where that construction is used and distinguish it from enrollment and person verification.",
				],
			},
		],
		related: ["PQC", "X25519MLKEM768", "Public Key Infrastructure"],
		references: ["FIPS 203", "NIST SP 800-227"],
	},
];
