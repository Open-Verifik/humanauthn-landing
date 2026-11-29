/**
 * Owner glossary for /learning/glossary. Text is from the HumanAuthn glossary
 * documents. Paths are /learning/glossary/<slug>/ rather than /insights/glossary/.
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
		description: "Learn what SAML is, how SAML 2.0 assertions enable single sign-on, and how identity providers share authentication results with enterprise applications.",
		topic: "Identity Standards and Protocols",
		definition: "Security Assertion Markup Language (SAML) is a standard for exchanging security assertions between systems. SAML 2.0 is commonly used for federated single sign-on.",
		sections: [
			{
				heading: "What is SAML",
				paragraphs: [
					"Security Assertion Markup Language is a standard for exchanging security information between systems. SAML 2.0 is widely associated with enterprise single sign-on, where an application relies on authentication performed by an identity provider.",
					"The main participants are the subject, usually a user, the identity provider, and the service provider that operates the application. They agree how requests are sent, which identifiers and keys are trusted, and which information the provider supplies.",
					"A SAML assertion is an XML document containing statements about a subject. Authentication statements describe an authentication event. Attribute statements communicate information about the subject. The standard also defines authorization decision statements, although a common browser SSO integration relies primarily on authentication and attributes.",
					"SAML protocols, bindings, and profiles specify message exchanges and use cases. Correct integration requires these rules as well as a valid XML format."
				]
			},
			{
				heading: "How SAML sign in works",
				steps: [
					"The user opens a service provider that requires authentication. The service creates an authentication request associated with the browser interaction.",
					"The browser carries that request to the identity provider using a supported binding. The provider recognizes the service and evaluates its authentication requirements.",
					"The provider authenticates the user or accepts an existing session where policy permits. It constructs a SAML response containing the relevant assertion.",
					"The browser delivers the response to the service provider's assertion consumer service endpoint.",
					"The service validates the message and assertion under the agreed profile. It checks cryptographic protection and the expected issuer, audience, recipient, timing, and request relationship as applicable.",
					"The service maps the accepted subject to a local account and establishes its own application session. Application policy determines what the user can do."
				],
				after: [
					"This is a common service-provider-initiated flow. Identity-provider-initiated arrangements start differently and need their own security evaluation. Implementers should not assume that validation rules tied to an outstanding request automatically apply to every supported flow.",
					"Federation metadata exchanges entity identifiers, endpoints, and signing certificates. Obtain and update it through a trustworthy process."
				]
			},
			{
				heading: "Why SAML matters",
				paragraphs: [
					"SAML lets applications built and operated by different organizations exchange an accepted authentication result. An enterprise can connect business services to a shared provider while each application retains control over its own accounts and permissions.",
					"Provider policy can reduce repeated sign-ins, but certificate changes and incorrect endpoint configuration can interrupt access across connected services.",
					"Validation must establish that the application uses the information protected by the expected signature. Well-formed XML alone establishes no trust."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A company connects its learning portal to its corporate identity provider. An employee opens the portal, which sends a SAML authentication request. The provider authenticates the employee and returns a response intended for that portal.",
					"The portal validates the response and maps the subject to the correct employee account. It can use agreed attributes to find the employee's department, but its own rules decide whether that department grants access to a particular course.",
					"Later, the company changes the provider's signing certificate. The portal must obtain the authorized replacement verification material through its trusted configuration process. Accepting a certificate simply because it appears inside an incoming message would undermine that trust relationship."
				]
			},
			{
				heading: "SAML and SSO",
				paragraphs: [
					"SSO is the capability to access connected services without repeatedly completing a full sign-in. SAML is one standard that can support it. OpenID Connect is another, using a different protocol model and token format.",
					"OAuth 2.0 addresses delegated access to protected resources. It should not be treated as an interchangeable name for SAML or as a complete sign-in protocol by itself. The right choice depends on the application's federation and authorization requirements.",
					"The service provider manages its own session, which can outlive the assertion's acceptance window. Assertion expiry and session expiry are separate.",
					"Single logout requires explicit support and configuration. Ending one participant's session may leave other application sessions active."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Use maintained SAML libraries and validate the expected signed content. XML processing is security-sensitive, and errors in signature handling can cause an application to trust information that was not protected as intended. Schema and parser configuration also require attention.",
					"Restrict accepted issuers, audiences, and response destinations to those configured for the integration. Enforce relevant time limits and request correlation, and apply appropriate replay protection. Any allowance for clock differences should be deliberate and limited.",
					"Separate authenticity from confidentiality. Signing helps verify who issued information and whether it changed. Encryption conceals information from parties without the decryption key. An encrypted message still needs the validation required by its profile.",
					"Choose identifiers and attribute mappings carefully. A subject identifier should map to the intended account in the correct organization. Changes to a person's email address or group membership should not silently connect them to another account.",
					"Assertions can contain personal attributes and usable security material. Avoid exposing entire messages through logs or third-party diagnostic tools."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"In a SAML integration, HumanAuthn person verification can take place within the identity provider's authentication process. The provider then communicates an accepted authentication result through SAML, and the service provider validates that result before applying permissions.",
					"The integration must define how the verification is tied to the account and request. A SAML response does not automatically establish which biometric method was used or that an application accepts its assurance. Any required authentication context and additional verification rules must be agreed between participants."
				]
			}
		],
		related: ["OpenID Connect", "Authentication", "Authorization", "Single Sign On"],
		references: ["OASIS SAML 2.0 Core", "OASIS SAML technical overview", "OWASP SAML security", "NIST federation guidance"]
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
	{
		id: "phishing",
		term: "Phishing",
		aliases: [
		],
		title: "What Is Phishing? Attacks and Prevention | HumanAuthn",
		description: "Learn what phishing is, how attackers steal credentials, and how authentication controls help protect accounts from deceptive login requests.",
		topic: "Authentication Security",
		definition: "Phishing is a social engineering attack that uses deceptive messages or websites to persuade someone to disclose sensitive information, approve a fraudulent request, or open malicious content.",
		sections: [
			{
				heading: "What is phishing",
				paragraphs: [
					"Phishing is an attempt to manipulate a person into trusting an attacker-controlled interaction. The attacker may impersonate a bank, employer, delivery service, colleague, or support agent. The objective can be to steal credentials, obtain confidential information, install malicious software, or persuade the victim to authorize an action that benefits the attacker.",
					"The delivery channel does not define the entire attack. Email phishing is common, but similar deception can arrive through text messages, voice calls, collaboration tools, social media, or QR codes. A message may lead to a fraudulent page, request a direct reply, or ask the recipient to contact an attacker-controlled support number.",
					"Some campaigns reach many people with a generic message. Others target a specific person or organization using details that make the request appear credible. A familiar sender name, recognizable logo, or correct job title can support the impersonation. Those details are evidence of presentation rather than proof that the request is legitimate."
				]
			},
			{
				heading: "How phishing works",
				steps: [
					"The attacker establishes a believable context. This may be an account warning, a payment request, a shared document, or a message that appears to continue an existing conversation.",
					"The message encourages a particular response. Urgency, fear of losing access, curiosity, or an apparent instruction from a trusted person can reduce the time the recipient spends checking the request.",
					"The victim interacts with the attack. They may enter a password into an imitation website, disclose a one-time code, open an attachment, or approve an unexpected authentication prompt.",
					"The attacker uses the result. Stolen information may enable account access, while an approved payment or changed recovery setting may produce a different form of compromise.",
					"The organization detects and contains the incident. Its response may involve revoking sessions, resetting affected authenticators, checking account changes, and investigating what the attacker accessed."
				],
				after: [
					"Modern phishing can involve a relay between the victim and the legitimate service. In that situation, the victim may see a convincing login sequence while the attacker captures an authentication result or session. Understanding the full flow is therefore more useful than assuming every attack stops at collecting a password."
				]
			},
			{
				heading: "Why phishing matters",
				paragraphs: [
					"Phishing targets the decisions people make while using a system. Strong encryption cannot prevent someone from voluntarily entering information into a fraudulent form. A properly protected connection to an attacker-controlled website can still deliver a deceptive experience.",
					"The consequences extend beyond the initial login. Access to an email account can expose password-reset messages and business conversations. Access to an administrator account can affect many other users. A convincing request to change payment instructions can cause loss even when no account password is stolen.",
					"Organizations need both technical protections and a clear reporting process. People should be able to report suspicious interactions quickly, including after they have clicked a link or entered information. Early reporting gives responders a better chance to contain the consequences."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"An employee receives a message claiming that their payroll account requires immediate verification. The message uses the company's logo and links to a page that resembles its normal sign-in screen. The employee enters a password and then a code from an authenticator app.",
					"If the attacker can capture or relay both pieces of information, the additional code may not prevent access. The employee should open the payroll service through a known address or company portal and verify the request there. If credentials were already disclosed, the incident should be reported and active sessions reviewed.",
					"A different version of the same deception could ask a payroll administrator to replace an employee's bank details. That example shows why sensitive business actions also need independent approval and verification procedures."
				]
			},
			{
				heading: "Phishing and authentication",
				paragraphs: [
					"Multi-factor authentication can make a stolen password less useful, but authentication methods provide different protection against impersonation. Manually entered passwords and codes can be collected by a fraudulent service. An unexpected approval prompt can also persuade a user to authorize an attacker's attempt.",
					"Phishing-resistant authentication uses cryptographic mechanisms that prevent an impostor verifier from obtaining a usable authentication result. For example, WebAuthn credentials are scoped to a relying party, and the surrounding protocol checks the relevant origin and request. This protection depends on correct implementation.",
					"Authenticating the user and protecting the resulting session are related requirements. An organization still needs secure session handling, protection against malicious scripts and malware, and recovery procedures that do not bypass the stronger method. A login mechanism should be evaluated together with these surrounding paths."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Reduce exposure by using trustworthy application entry points, filtering suspicious messages, and protecting domains against impersonation where possible. Train users to check unexpected requests through an independent channel. Training should support technical controls rather than carry the entire burden of prevention.",
					"Require appropriate authentication for valuable accounts and additional verification for sensitive changes. Treat password resets, authenticator replacement, and help-desk recovery as security-critical operations. A weaker recovery process can become the attacker's preferred route into an otherwise well-protected account.",
					"Incident handling should consider more than a password change. Review active sessions, recovery details, newly registered authenticators, forwarding rules, and other account changes relevant to the affected service. The correct response depends on what information or authority the attacker obtained."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"HumanAuthn can contribute person verification to an authentication or approval flow. Its value depends on connecting the verification result to the intended account, legitimate application, and specific request. A generic success result that can be reused in another context provides weaker protection.",
					"A facial verification step does not automatically make the entire flow phishing-resistant. The integration must establish how requests are authenticated, how results are protected from replay or substitution, and how the user understands what they are approving. These design questions connect human verification to the wider authentication architecture."
				]
			}
		],
		related: ["Authentication", "Account Takeover", "Two Factor Authentication", "WebAuthn"],
		references: ["CISA phishing guidance", "CISA phishing resistant MFA", "NIST authentication guidance", "OWASP authentication guidance"]
	},
	{
		id: "single-sign-on",
		term: "Single Sign On",
		aliases: ["SSO", "Single Sign-On"],
		title: "What Is Single Sign-On (SSO)? | HumanAuthn",
		description: "Learn what single sign-on is, how SSO connects applications to an identity provider, and how it relates to authentication and access permissions.",
		topic: "Identity and Access Management",
		definition: "Single sign-on (SSO) is an authentication capability that lets a user access multiple connected applications using an existing sign-in session, subject to each application's security requirements.",
		sections: [
			{
				heading: "What is single sign on",
				paragraphs: [
					"Single sign-on allows several applications to rely on an authentication process managed through a shared identity system. The user signs in under an agreed policy, and connected applications can accept an appropriate result without asking the user to repeat every authentication step.",
					"The participating systems have different roles. The identity provider authenticates the user and communicates identity information. The application, often called a relying party or service provider, validates that information and establishes its own session. A browser usually carries part of the interaction between them.",
					"SSO is a capability rather than a single protocol. OpenID Connect and SAML are common ways to implement federation that supports it. OAuth 2.0 addresses delegated authorization and does not, by itself, define a standardized user sign-in result. OpenID Connect adds an identity layer to OAuth.",
					"The same user experience can therefore be built through different technical arrangements. What matters is the trust relationship between the application and provider, the authentication requirements, and the rules for accepting a response."
				]
			},
			{
				heading: "How SSO works",
				steps: [
					"A user opens an application that requires authentication. The application determines that it can rely on a particular identity provider.",
					"The application creates an authentication request and sends the user to the provider through the relevant protocol flow.",
					"The provider evaluates its existing session and the application's requirements. It may accept a recent authentication or require the user to authenticate again.",
					"The provider returns a protocol-specific result for the intended application. This may involve a SAML response or an OpenID Connect authorization-code exchange and ID token.",
					"The application validates the response. Checks include the expected issuer, intended audience, relevant time limits, cryptographic protection, and request-specific conditions.",
					"The application associates the authenticated subject with an account and creates a local session. It then applies its own permissions to the user's requests."
				],
				after: [
					"When the user opens a second connected application, the provider may be able to reuse its existing session. The second application still performs its own validation. Reusing the provider session does not remove the need for a secure protocol exchange."
				]
			},
			{
				heading: "Why SSO matters",
				paragraphs: [
					"SSO reduces repeated authentication across a group of services. It also gives organizations a central point for applying authentication policies and integrating stronger verification methods. Users have fewer separate sign-in experiences to navigate, and administrators can manage provider-side controls consistently.",
					"Centralization also creates dependencies. If the identity provider is unavailable, some new sign-ins may fail. If an attacker gains control of a powerful provider account or signing capability, the consequences can extend to multiple applications. Availability, administrative protection, and key management deserve explicit attention.",
					"An SSO deployment should have a defined scope. Workforce applications, customer services, and partner access may need different account policies and trust arrangements. Connecting everything to one provider does not make every application equally sensitive or every authentication equally appropriate."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"An employee signs into a company portal using an approved authentication method. They then open an expense application and a support platform. Each service requests an authentication result from the shared provider and creates its own session after validation.",
					"The expense application allows the employee to submit a claim but not approve it. The support platform gives access only to the queues assigned to that employee. Those permissions come from application policy, even though both services accepted the same provider.",
					"Later, the employee requests a sensitive administrative change. The application can require a fresh authentication or stronger evidence rather than relying on a session established hours earlier. SSO can support convenience while preserving additional checks for higher-risk operations."
				]
			},
			{
				heading: "SSO and authorization",
				paragraphs: [
					"Authentication establishes who or what an application is dealing with. Authorization determines which actions that subject may perform. SSO primarily coordinates authentication across services. The resulting identity must still be mapped to application permissions.",
					"Account provisioning is another separate concern. A service can support SSO without automatically creating every required account, assigning the correct groups, or removing access when a person leaves. Standards such as SCIM can help synchronize account lifecycle changes where supported.",
					"Session termination also requires coordination. Signing out of an application may end only its local session. Signing out of the provider may leave sessions active elsewhere, depending on the protocols and implementations. Organizations should define the expected behavior rather than assume that one logout ends all access."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Use stable subject identifiers and a clear account-linking policy. Display names and email addresses can change, and relying on them without considering the provider's guarantees can create account-mapping problems. The application should know which issuer supplied the identifier.",
					"Validate tokens and assertions with maintained libraries and current protocol guidance. Protect redirect destinations, signing keys, and session cookies. Restrict the identity information shared with each application to what it needs.",
					"Plan for provider outages, administrator recovery, compromised accounts, and emergency access. Those procedures should preserve the assurance expected by the applications. Monitoring should help trace a provider authentication to the sessions and actions that followed it."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"In a deployment that integrates HumanAuthn with an identity provider, person verification can become part of the provider's authentication decision. SAML or OpenID Connect then communicates an accepted result to participating applications.",
					"The integration should define when verification is required, how it is associated with the account, and how its result influences the application's requirements. Human verification, federation, account provisioning, and application permissions remain distinct responsibilities within the complete SSO system."
				]
			}
		],
		related: ["Identity Provider", "OpenID Connect", "SAML", "Authorization"],
		references: ["NIST SP 800 63C federation", "OpenID Connect Core", "OWASP session management", "RFC 9700 OAuth security"]
	},
	{
		id: "bot",
		term: "Bot",
		aliases: [
		],
		title: "What Is a Bot? Automated Activity Explained | HumanAuthn",
		description: "Learn what bots are, how automated activity affects online services, and how human verification differs from account authentication and bot detection.",
		topic: "Human Verification and Automated Abuse",
		definition: "A bot is a software application that performs tasks automatically, often by interacting with websites, APIs, or other online services.",
		sections: [
			{
				heading: "What is a bot",
				paragraphs: [
					"A bot is software that performs tasks automatically. Some bots send requests directly to application programming interfaces. Others operate browsers, follow links, fill forms, or process information returned by a service. They may run on a schedule, respond to events, or act on instructions from a person.",
					"Automation can provide useful services. Search-engine crawlers discover pages, monitoring tools check availability, and business integrations move information between systems. A customer-support bot may answer routine questions. The fact that an action is automated does not determine whether it is permitted.",
					"Malicious bots use automation to pursue an unwanted outcome. Examples include testing stolen credentials, creating abusive accounts, sending spam, or repeatedly claiming limited offers. A single automated program can perform many attempts more quickly than a person working manually.",
					"AI agents can choose tools and act on a user's behalf. Receiving services still need to determine whether their actions are authorized."
				]
			},
			{
				heading: "How bots work",
				steps: [
					"A program receives a goal, schedule, or event. Its instructions determine which service it contacts and what it attempts to do.",
					"It interacts with an interface. That might be a documented API, a public web page, or a browser controlled by automation software.",
					"It processes the response. The program can extract information, update its state, or decide whether to continue.",
					"It repeats or changes its behavior. Some bots follow a fixed sequence, while others adapt their next action to the results.",
					"The receiving service evaluates the activity under its access and abuse policies. It may allow the request, limit it, challenge it, or block it."
				],
				after: [
					"A botnet coordinates activity from many devices, often without their owners' consent. Distributed requests can make controls based on one IP address less effective.",
					"Traffic patterns provide clues, but no single signal explains every request. Useful integrations can generate large volumes, and harmful activity can be deliberately slow. Applications need to evaluate behavior in the context of their own workflows."
				]
			},
			{
				heading: "Why bots matter",
				paragraphs: [
					"Bots can affect account security, service availability, operating costs, and the fairness of online processes. Automated signups may consume incentives, overwhelm moderation teams, or create accounts later used for abuse. Automated login attempts can exploit password reuse.",
					"At the same time, indiscriminately blocking automation can break search indexing, accessibility tools, monitoring, and authorized integrations. A useful policy distinguishes the purpose and permissions of the activity rather than treating every bot as an attacker.",
					"Organizations should identify the business outcome they need to protect. A login page, a rewards claim, and a public product catalog face different forms of abuse. The controls that protect one may be unnecessarily disruptive or insufficient for another."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A rewards platform offers a benefit after registration. An attacker automates large numbers of registrations and attempts to claim the benefit repeatedly. The platform sees completed forms, but a completed form alone does not establish that each account represents a different eligible person.",
					"The platform can apply several controls. It may limit attempts, verify required account information, examine claim patterns, and request human verification at the point where the benefit is issued. It should also define how eligibility is established and how suspected abuse is reviewed.",
					"Compare that activity with an authorized partner integration that creates legitimate customer accounts in a controlled batch. Both processes are automated. Their authorization, purpose, and treatment under the platform's policy differ."
				]
			},
			{
				heading: "Bot detection and human verification",
				paragraphs: [
					"Bot detection evaluates whether activity appears automated or abusive. A human-verification check tests a particular interaction. Account authentication evaluates evidence tied to an account. Identity proofing addresses claimed identity attributes. These checks can support one another, but they answer different questions.",
					"Liveness detection can help evaluate whether a biometric presentation comes from a live person under the method's threat model. A successful check does not by itself prove legal identity or that the same person has no other accounts.",
					"Establishing one-person-one-account eligibility requires an additional uniqueness policy and a mechanism capable of enforcing it. A system designed to avoid maintaining a face database should not be described as automatically performing population-wide biometric deduplication.",
					"A person can also authorize software to act after completing a verification. The fact that a human was present at one point does not mean every subsequent request is manual or permitted."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Apply controls at the actions where abuse creates value, such as account creation, login, recovery, purchase, or benefit redemption. Requiring the same challenge on every public page may add friction without protecting the relevant outcome.",
					"Combine appropriate rate limits, account controls, behavioral monitoring, and request validation. Rate limits may need to consider the account, action, and other available context rather than one network address alone. Protect APIs as well as browser interfaces.",
					"Provide a way for legitimate users to recover from false rejections. Review how challenges affect accessibility, devices, network conditions, and users who cannot complete the normal path. Measure completed legitimate actions alongside blocked attempts.",
					"Limit retained observations to a justified purpose, with defined access and retention rules."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"HumanAuthn can contribute person verification at selected steps in a workflow. For example, an application could require verification before a sensitive account change or a benefit claim, then bind the outcome to that account and action.",
					"The surrounding application still needs to determine eligibility, prevent result replay, monitor abuse, and decide whether delegated automation is allowed. HumanAuthn's role should be described according to the checks the integration actually performs, including any liveness or matching requirements."
				]
			}
		],
		related: ["CAPTCHA", "Liveness Detection", "Credential Stuffing", "Proof of Humanity"],
		references: ["Cloudflare bot documentation", "OWASP credential stuffing", "OWASP credential stuffing prevention", "OWASP automated threats"]
	},
	{
		id: "encryption",
		term: "Encryption",
		aliases: [
		],
		title: "What Is Encryption? Data Protection Explained | HumanAuthn",
		description: "Learn what encryption is, how keys protect data, and how encryption differs from hashing, digital signatures, and identity verification.",
		topic: "Cryptography and Data Protection",
		definition: "Encryption is a cryptographic process that transforms readable data, called plaintext, into ciphertext that can be recovered using the appropriate decryption key.",
		sections: [
			{
				heading: "What is encryption",
				paragraphs: [
					"Encryption transforms readable information into ciphertext so that its meaning is concealed from parties without the appropriate decryption capability. The readable input is called plaintext. A cryptographic algorithm uses a key and, where required, additional parameters to produce the protected output.",
					"The same concept applies in several settings. A device can encrypt files on storage, an application can encrypt selected database fields, and a network protocol can encrypt messages in transit. Each arrangement protects a different boundary and has its own key-management requirements.",
					"Encryption primarily addresses confidentiality. Depending on the construction, additional cryptographic mechanisms are needed to detect unauthorized modification and authenticate the communicating parties. Modern authenticated-encryption schemes combine confidentiality with an integrity check for protected messages.",
					"Define the threat being addressed. Disk encryption against offline copying provides different protection from controls against an administrator or an attacker controlling an unlocked device."
				]
			},
			{
				heading: "How encryption works",
				steps: [
					"Identify the information and authorized recipients. Decide where encryption and decryption take place.",
					"Select a maintained cryptographic implementation and obtain secure key material. Avoid invented algorithms and predictable keys.",
					"Encrypt the plaintext with the required nonce, initialization value, or associated data.",
					"Store or transmit the ciphertext and necessary nonsecret parameters. Protect the key separately.",
					"Verify integrity protection and recover the plaintext only on an authorized request.",
					"Manage key distribution, access, rotation, retirement, and any required backup."
				],
				after: [
					"Symmetric encryption uses a shared secret key. Algorithms such as AES are widely used within appropriate constructions for protecting data. Asymmetric cryptography uses a public and private key pair and can support encryption, signatures, or key establishment, depending on the scheme.",
					"Many systems combine the two approaches. A protocol can use asymmetric cryptography to authenticate an endpoint or establish shared secrets, then use efficient symmetric encryption for the application data. TLS 1.3 is an example of a protocol that coordinates these distinct operations."
				]
			},
			{
				heading: "Why encryption matters",
				paragraphs: [
					"Encryption can reduce what an attacker learns from intercepted traffic or copied storage. It is especially useful where information crosses systems that do not all need access to its contents. It also supports designs in which storage and permission to decrypt are managed separately.",
					"However, ciphertext and keys are part of the same security problem. If an attacker obtains a usable decryption key, they may gain access to the protected information. If they control an endpoint after decryption, they may be able to read the plaintext there.",
					"An organization should therefore decide which compromise scenarios its encryption design addresses. Labels such as encrypted storage or encrypted transport describe particular protections. They do not establish that every component handling the information is unable to read it."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A browser sends a document to a web service over HTTPS. TLS protects the connection against relevant network interception and modification. The web service terminates that connection and processes the document as plaintext within its application.",
					"The service then encrypts the document for storage. That second protection can help if the underlying storage is copied, but the service may still have access to the decryption key. Transport encryption and storage encryption solve different parts of the problem.",
					"In an end-to-end encryption design, the intended endpoints control the decryption capability and intermediaries are not intended to receive the plaintext. Whether a service meets that description depends on its complete architecture, including key distribution and recovery."
				]
			},
			{
				heading: "Encryption and other cryptographic operations",
				paragraphs: [
					"Hashing produces a digest of an input. It is useful for purposes such as checking data consistency, but it does not create ciphertext that is later decrypted. Password storage requires purpose-built password hashing or key-derivation mechanisms rather than a reversible encryption scheme alone.",
					"A digital signature allows a verifier to check the integrity and origin of signed information under the relevant key and trust assumptions. The signed information can remain readable. Signing should not be described as encrypting a document with a private key.",
					"Encoding changes representation, such as converting bytes into Base64 text. It does not provide secrecy. An encoded value can be readable to anyone who knows the representation.",
					"Key derivation creates key material from other inputs under a defined construction. Reconstructing a key and encrypting data with it are separate operations."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Use maintained cryptographic libraries and follow the chosen scheme's requirements. Nonce handling, integrity verification, and key separation are part of correct use. Selecting a well-known algorithm does not compensate for an incorrect implementation.",
					"Minimize plaintext exposure and restrict access to keys. A key-management service or hardware-backed facility can help enforce boundaries, but its effectiveness depends on permissions and the threat model. Avoid placing keys in source code or logs.",
					"Plan for lost keys and compromised keys separately. A lost key can make legitimate data unrecoverable. A compromised key can require replacing credentials and protecting existing ciphertext again, depending on the design. Recovery mechanisms should be evaluated as part of the security architecture.",
					"Retention and deletion still matter. Encryption does not justify unnecessary collection, and deleting one key copy does not prove all data copies are unrecoverable."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"HumanAuthn describes an approach that avoids storing face images or biometric templates. That differs from storing a biometric template in encrypted form. An application integrating the technology must still protect the other information it collects or retains.",
					"Where a deployment uses human verification to enable key regeneration or a cryptographic operation, the verification method, key lifecycle, and encryption scheme should be explained separately. The ability to verify a person does not by itself establish who can decrypt every record in the wider system."
				]
			}
		],
		related: ["Cryptographic Key", "Public Key Cryptography", "Digital Signature", "TLS"],
		references: ["NIST encryption glossary", "NIST FIPS 197 AES", "RFC 8446 TLS 1.3", "OWASP cryptographic storage", "HumanAuthn overview"]
	},
	{
		id: "identity-provider",
		term: "Identity Provider",
		aliases: ["IdP"],
		title: "What Is an Identity Provider (IdP)? | HumanAuthn",
		description: "Learn what an identity provider does, how IdPs authenticate users, and how applications use identity assertions and tokens to establish sessions.",
		topic: "Identity and Access Management",
		definition: "An identity provider (IdP) is a system that authenticates users and provides identity assertions or tokens that connected applications can validate and use to establish their own sessions.",
		sections: [
			{
				heading: "What is an identity provider",
				paragraphs: [
					"An identity provider is a system that authenticates a subject and supplies a result that another system can rely on. In a typical user-facing deployment, the subject is a person with an account, and the relying application uses the provider's response to establish a local session.",
					"The provider usually maintains or accesses account records, registered authenticators, and authentication policy. It may also release attributes such as a name, email address, or organization. The relying application should understand what each attribute means and the assurance with which it was established.",
					"Terminology varies by protocol. OpenID Connect uses the term OpenID Provider. SAML uses identity provider and service provider. These roles describe a trust relationship between systems rather than a requirement that every function run in one product.",
					"An IdP may serve workforce, customer, or partner accounts. Its policies should reflect which applications accept its results."
				]
			},
			{
				heading: "How an identity provider works",
				steps: [
					"An application determines which identity provider it trusts for the requested sign-in. In a multi-organization service, that decision may also depend on the account's organization or tenant.",
					"The application creates a protocol-specific authentication request. It supplies the information needed to identify the client and protect the resulting exchange.",
					"The provider locates the account and evaluates its session and authentication requirements. It may request a password, a cryptographic authenticator, or another supported verification step.",
					"The provider issues an assertion or token response for the intended recipient. The response communicates an authentication result and any permitted identity information.",
					"The application validates the response and maps the subject to the correct local account. It then creates a session under its own rules.",
					"Provider and application records support monitoring, investigation, and account lifecycle operations according to their respective responsibilities."
				],
				after: [
					"Trust depends on more than recognizing a provider's name. Applications need the correct issuer identifiers, endpoint configuration, and cryptographic verification material. They must also validate the response's intended audience, relevant timing, and relationship to the request."
				]
			},
			{
				heading: "Why identity providers matter",
				paragraphs: [
					"An IdP can give connected applications a consistent authentication service. Organizations can introduce stronger verification, apply provider-side policy, and reduce the number of independent credential systems users must manage.",
					"The provider also becomes an important security dependency. Its administrators, signing keys, software configuration, and recovery procedures affect the applications that trust it. A stolen signing key and a compromised ordinary user account create different risks and need different containment measures.",
					"Provider outages can affect new sign-ins differently from existing sessions. Define emergency procedures and understand each application's dependency."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A business connects its customer-support platform to a corporate IdP. When an employee opens the platform, the browser is directed to the provider. After the employee completes authentication, the provider returns a result intended for the support platform.",
					"The platform validates that result and maps the provider's subject identifier to an employee account. It then checks the employee's support role before displaying customer tickets. The IdP supplies identity evidence, while the application controls access to its own data.",
					"When the employee changes roles, the business must update the relevant permissions. When the employee leaves, it must disable the account and address existing application sessions where required. Authentication federation alone does not guarantee that every lifecycle change has reached every service."
				]
			},
			{
				heading: "Identity providers and identity proofing",
				paragraphs: [
					"Authentication establishes confidence that a claimant controls authenticators associated with an account. Identity proofing establishes confidence in claimed identity attributes. A person can authenticate successfully to an account whose legal identity has never been verified.",
					"A claim such as an email address also needs interpretation. The provider may have verified control of that address, obtained it from an administrator, or accepted it as user-entered information. The application should rely on the documented meaning of the claim.",
					"Similarly, a facial comparison with an enrolled reference can support continuity with that enrollment. It does not automatically show that the enrollment was tied to an authoritative identity document. The assurance of the complete process depends on both enrollment and later authentication.",
					"Authorization remains a separate decision. Receiving an authenticated subject identifier does not tell an application that the subject may approve invoices, view every customer record, or administer another tenant."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Use stable identifiers and the correct issuer context when linking accounts. A display name is unsuitable as a durable security identifier. Email-based linking needs to consider whether addresses can change, be reassigned, or appear through different providers.",
					"Release only the attributes an application needs. Some federation designs support identifiers that differ across relying parties, reducing unnecessary correlation. Privacy decisions should cover both the contents of a response and the records retained about the sign-in.",
					"Manage signing-key rotation and provider configuration changes carefully. Applications need current verification material without accepting an arbitrary key supplied by an untrusted response. Use maintained protocol libraries and protect administrative changes.",
					"Define account provisioning, deprovisioning, recovery, and session revocation explicitly. Where SCIM is available, it can help exchange lifecycle changes. The organization still needs to verify that connected applications processed the intended updates.",
					"Support investigation without logging passwords, usable tokens, or unnecessary personal data. Distinguish authentication failures from federation-validation and account-mapping failures."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"HumanAuthn can contribute person verification within an IdP authentication flow when the systems are integrated for that purpose. The integration needs a clear association between the verification request, enrolled account, and result accepted by the provider.",
					"The IdP issues the application-facing response. The application validates it and enforces access. HumanAuthn's verification role remains separate from directories, federation, and authorization."
				]
			}
		],
		related: ["Single Sign On", "SAML", "OpenID Connect", "Identity Proofing"],
		references: ["NIST SP 800 63C federation", "OpenID Connect Core", "NIST identity proofing", "RFC 7644 SCIM"]
	},
	{
		id: "zero-trust",
		term: "Zero Trust",
		aliases: [
		],
		title: "What Is Zero Trust? Identity and Access | HumanAuthn",
		description: "Learn what Zero Trust means, how access decisions use identity and context, and where human verification fits into a wider security architecture.",
		topic: "Security Architecture and Access Control",
		definition: "Zero Trust is a security approach that grants no implicit trust solely because a user or device is on a particular network or belongs to an organization. Access depends on explicit policy decisions.",
		sections: [
			{
				heading: "What is Zero Trust",
				paragraphs: [
					"Zero Trust is a security approach that removes implicit trust based solely on network location, physical location, or asset ownership. A user on a company network does not automatically receive access to every resource, and a company-owned device is not automatically entitled to every operation.",
					"The focus is the resource being protected: an application, dataset, service, workflow, or other asset. Access decisions consider the requesting subject, the requested action, policy, and relevant information about the device or session.",
					"Zero Trust is an architectural approach rather than a single product or authentication method. Identity controls, policy enforcement, monitoring, and network protections can all contribute. Their responsibilities must fit together around the organization's actual resources.",
					"Workloads and services also need identity and restricted permissions. Human presence is appropriate for some actions, while authorized service operations require different evidence."
				]
			},
			{
				heading: "How Zero Trust works",
				steps: [
					"A subject requests a specific action on a resource. The request should be precise enough for a meaningful access decision.",
					"The system obtains the evidence relevant to its policy. This can include account authentication, device condition, role, session information, and the sensitivity of the requested operation.",
					"A policy decision is made using the available evidence and the organization's rules. Authentication and authorization contribute different parts of that decision.",
					"An enforcement component allows, restricts, or denies access. A policy that is calculated but not enforced does not protect the resource.",
					"Monitoring observes relevant activity and changes in context. The system can reassess access, require additional verification, or terminate a session where appropriate.",
					"Administrators review outcomes and adjust policy as resources, users, and threats change."
				],
				after: [
					"NIST describes a policy engine, policy administrator, and enforcement points. These can span systems, provided decisions are consistently enforced at the resource.",
					"Continuous evaluation does not mean that a person must repeatedly complete a facial scan or enter credentials for every request. A system can evaluate policy using existing session evidence and other signals, then require fresh authentication when the operation or context warrants it."
				]
			},
			{
				heading: "Why Zero Trust matters",
				paragraphs: [
					"Organizations use applications and devices outside a single physical perimeter. Employees work remotely, partners need limited access, and important services run in cloud environments. Network location alone is an incomplete basis for deciding who may access those resources.",
					"Restricting permissions can limit a compromised account's reach and clarify which identity evidence each application relies on.",
					"The approach does not eliminate the need for secure software, encryption, patching, or incident response. Those controls remain important because authorized sessions and trusted components can still be compromised. Zero Trust provides a way to organize access decisions within that wider security program."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"An employee requests access to a payroll application from home. The organization checks the employee's authentication, assigned role, and the device conditions required for that application. It grants access only to the functions permitted by the role.",
					"The employee then requests a change to payment details. Because that action is sensitive, the application requires additional verification and records the approval under its policy. A successful ordinary sign-in is not treated as permanent permission for every action.",
					"If the account is disabled or a relevant security condition changes, the system should enforce the resulting access decision where its architecture supports it. The organization needs to understand which controls affect new sign-ins and which can terminate or restrict existing sessions."
				]
			},
			{
				heading: "Zero Trust and authentication",
				paragraphs: [
					"Authentication provides evidence about the requesting subject. Authorization decides whether that subject may perform the requested action. A strong authentication result can support an access decision without determining the answer to every authorization question.",
					"Least privilege means limiting permissions to the access needed for a legitimate task. It applies to ordinary users, administrators, and machine identities. An application should not grant broad access simply because a subject passed an authentication check.",
					"Device information and other contextual signals also need interpretation. A signal can be missing, outdated, or supplied by a compromised component. Policy should reflect the reliability of its inputs and the consequences of making the wrong decision.",
					"Network segmentation can help restrict communication paths and contain compromise. It complements identity-aware access decisions rather than making the identity of the requester irrelevant."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Inventory valuable resources, protected actions, and the people or services requiring access. Begin with a defined use case and measurable access requirements.",
					"Document where policy decisions are made and where they are enforced. Check for alternate routes, legacy interfaces, and privileged paths that might bypass the intended controls. A protected front-end does not help if the same action remains available through an unrestricted API.",
					"Set authentication and verification requirements according to the risk of the action. Consider session duration, recovery, administrator access, and service accounts. Make emergency access procedures explicit and monitor their use.",
					"Use logs and operational measurements to understand denied requests, unexpected access patterns, and policy failures. Protect the collected information and avoid retaining unnecessary personal data.",
					"Define behavior during outages or unavailable signals according to the action's risk. Avoid accidental access decisions caused by failed integrations."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"HumanAuthn can contribute person verification to an access decision or a sensitive additional-verification step. The result should be associated with the account and action that the policy evaluates.",
					"Permissions, enforcement, session controls, and operational signals remain responsibilities of the wider deployment. Human verification contributes evidence to that architecture."
				]
			}
		],
		related: ["Authentication", "Authorization", "Least Privilege", "Identity Provider"],
		references: ["NIST SP 800 207", "NIST Zero Trust implementation project", "NIST SP 800 207 full publication"]
	},
	{
		id: "two-factor-authentication",
		term: "Two Factor Authentication",
		aliases: ["2FA", "Two-Factor Authentication"],
		title: "What Is Two-Factor Authentication (2FA)? | HumanAuthn",
		description: "Learn what two-factor authentication is, how independent factors protect accounts, and how 2FA differs from two-step verification and broader MFA.",
		topic: "Authentication Methods and Assurance",
		definition: "Two-factor authentication (2FA) is an authentication process that requires evidence from two different factor categories to verify access to an account.",
		sections: [
			{
				heading: "What is two factor authentication",
				paragraphs: [
					"Two-factor authentication requires two different factor categories: something you know, have, or are. Passwords provide knowledge evidence, registered security keys can demonstrate possession, and biometrics can contribute inherence under an appropriate design.",
					"The categories matter more than the number of screens. A password followed by a memorized PIN still relies on knowledge. Repeating a facial check does not establish two distinct factors merely because the user completed two steps.",
					"Conversely, a single user interaction can involve more than one factor. A physical cryptographic authenticator may require a local PIN or biometric activation before it signs a challenge. Whether a deployment demonstrates the required factors depends on how the authenticator and verifier enforce the process.",
					"2FA is one form of multi-factor authentication. MFA is the broader term for authentication using more than one factor. The appropriate assurance also depends on enrollment, recovery, session handling, and the security of the selected authenticators."
				]
			},
			{
				heading: "How 2FA works",
				steps: [
					"The user begins a sign-in or an action that requires authentication. The service identifies the account and the evidence required by its policy.",
					"The user supplies or activates the first factor. This might involve a password or the use of a registered cryptographic authenticator.",
					"The system obtains evidence from a different factor category. Depending on the method, that evidence can be supplied separately or combined within one authenticator.",
					"The verifier checks that the evidence is valid for the account and authentication request. Challenge handling, freshness, and the method's replay protections matter.",
					"The service creates a session or authorizes the protected step only after the required checks succeed.",
					"The service monitors later account and session activity and applies additional checks where its policy requires them."
				],
				after: [
					"Not every method uses a password first. Passwordless designs can combine possession of a cryptographic authenticator with local user verification. A deployment should describe the evidence it actually verifies rather than assume that passwordless and single-factor mean the same thing.",
					"Enrollment is the point where the service associates an authenticator with the account. Protecting that association is essential: an attacker who can register their own authenticator may be able to satisfy later checks legitimately from the verifier's perspective."
				]
			},
			{
				heading: "Why 2FA matters",
				paragraphs: [
					"A second factor can make a stolen password insufficient for access. That helps address password reuse, credential exposure, and some automated login attacks. It raises the requirements an attacker must satisfy.",
					"Different methods resist different attacks. SMS codes can be exposed through account or telecommunications compromise. Authenticator-app codes can be captured by a fraudulent login page. Repeated push notifications can pressure someone into approving a request they did not initiate.",
					"Phishing-resistant cryptographic methods are designed to prevent an impostor service from obtaining a usable authentication result. Their protection depends on the protocol, implementation, and account-recovery paths. Merely adding another prompt does not provide the same property.",
					"Choose methods according to account permissions and the sensitivity of protected actions."
				]
			},
			{
				heading: "A practical example",
				paragraphs: [
					"A service requires a password and a time-based code generated by a registered authenticator app. The password supplies knowledge evidence. The code demonstrates access to the registered authenticator secret, which is used as possession evidence.",
					"If someone obtains the password through an unrelated data breach, that password alone should not complete the normal sign-in. However, a phishing site may ask the user for both the password and the current code, so the combination is not automatically phishing-resistant.",
					"A security key can respond to a challenge after local user verification. The service evaluates the cryptographic response and required verification conditions, potentially obtaining two factors through one interaction."
				]
			},
			{
				heading: "2FA and MFA",
				paragraphs: [
					"MFA covers authentication using multiple factors, while 2FA specifies two. Two-step verification describes a sequence and does not establish that its steps belong to different categories.",
					"Additional factors and additional risk signals should also be distinguished. A device's network location, a familiar browser, or an estimated risk score may influence policy, but those observations should not automatically be counted as independent authentication factors.",
					"A recovery email message is not necessarily equivalent to the authenticator it replaces. The organization must assess how control of the email account is established and whether that route would allow an attacker to bypass stronger protection.",
					"Strong sign-in and weak recovery leave an account exposed through its recovery path."
				]
			},
			{
				heading: "Implementation considerations",
				paragraphs: [
					"Require appropriate verification before registering, replacing, or removing an authenticator. Notify the account owner about significant changes through a suitable channel. Protect administrator and support procedures that can override the normal process.",
					"Plan for lost devices and inaccessible authenticators. Recovery codes, additional registered authenticators, or a defined recovery process can help legitimate users regain access. Each option needs protection appropriate to the account's risk.",
					"Show the initiating service and action in approval prompts. Clear context can reduce mistakes but does not replace cryptographic phishing resistance.",
					"Provide accessible alternatives to biometric or device-based methods, including a protected recovery path.",
					"Treat authenticated sessions as valuable security objects. Protect session cookies and tokens, define inactivity and reauthentication rules, and review how account changes affect active sessions. Passing 2FA once should not create unlimited authorization."
				]
			},
			{
				heading: "How this relates to HumanAuthn",
				paragraphs: [
					"A facial check alone does not establish two factors. Where HumanAuthn participates in authentication, the full design determines which factors are demonstrated, how any cryptographic authenticator is involved, and how the result is tied to the account and request.",
					"NIST guidance permits biometrics in defined roles with a physical authenticator, including activation. An integration should explain its actual verification and key-use model rather than claim that adding a camera automatically creates 2FA. Enrollment, recovery, and session protection remain part of the complete system."
				]
			}
		],
		related: ["Multi Factor Authentication", "Biometrics", "WebAuthn", "Phishing Resistance"],
		references: ["NIST SP 800 63B authentication", "CISA phishing resistant MFA", "OWASP MFA guidance", "OWASP authentication guidance"]
	},
];
