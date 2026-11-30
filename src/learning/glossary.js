/**
 * Owner glossary for /learning/glossary. Text is from the HumanAuthn glossary
 * documents. Paths are /learning/glossary/<slug>/ rather than /insights/glossary/.
 * Related labels that are not entries stay as plain text in the renderer.
 * Aliases: OIDC = OpenID Connect, SAML 2.0 = SAML, PQC = Post Quantum Cryptography.
 * Post-Quantum Cryptography (PQC) resolves to PQC. Key Encapsulation Mechanism (KEM)
 * resolves to ML-KEM. Hybrid Key Establishment resolves to X25519MLKEM768.
 * TLS and Public Key Infrastructure resolve to those glossary entries.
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
		aliases: ["Hybrid Key Establishment"],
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
		aliases: ["PQC", "Post-Quantum Cryptography", "Post-Quantum Cryptography (PQC)"],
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
		aliases: ["Key Encapsulation Mechanism (KEM)"],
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
	{
		id: "rsa-encryption",
		term: "RSA Encryption",
		aliases: [],
		title: "What Is RSA Encryption? Keys and Signatures | HumanAuthn",
		description: "Learn how RSA encryption works, how it differs from RSA signatures, and why padding, key size, and key management determine its practical security.",
		topic: "Cryptography and Security",
		definition: "RSA is a family of public-key cryptographic techniques that uses related public and private keys for separate encryption and digital-signature schemes.",
		sections: [
			{
				heading: "What is RSA encryption",
				paragraphs: [
					"RSA is named after its inventors, Rivest, Shamir, and Adleman. It belongs to public-key cryptography, in which a public key can be distributed while the corresponding private key must remain protected. Its mathematics is built around a large integer called the modulus, normally formed from two secret prime numbers.",
					"In an RSA encryption scheme, a sender uses the recipient's public key to protect a message or a small secret. The recipient uses the private key to recover it. This is useful when the sender and recipient do not already share an encryption key.",
					"RSA also supports digital signatures through separate schemes. A signer uses a private key, and a verifier checks the signature with the public key. A signature establishes integrity and origin under the relevant trust assumptions; it does not conceal the signed information.",
					"The phrase RSA encryption is sometimes used loosely for the entire family. Clear explanations should distinguish encryption, signatures, and the protocols that use them. Encrypting a secret and signing an authentication message solve different problems, even when both use RSA keys.",
				],
			},
			{
				heading: "How does RSA work",
				steps: [
					"Generate a key pair. A secure implementation chooses secret prime numbers and creates the public modulus, public exponent, and private key information. Key generation needs reliable randomness and appropriate mathematical checks.",
					"Select a scheme for the intended operation. RSA-OAEP is an encryption scheme. RSA-PSS is a signature scheme. Both add processing around the underlying mathematical operation to meet specific security goals.",
					"Perform the operation with the correct key. Encryption uses the recipient's public key, while signing uses the signer's private key.",
					"Recover or verify the result. The recipient decrypts using its private key. A verifier checks a signature using a public key it has a reason to trust.",
					"Protect the surrounding system. Correct encoding, error handling, protocol validation, and private-key protection remain necessary throughout the exchange.",
				],
				after: [
					"Practical systems generally avoid encrypting a large file directly with RSA. Instead, they encrypt the file using a symmetric key and protect that much smaller key through a suitable key-establishment or key-transport mechanism. RSA can therefore be one component in a larger encryption design.",
					"Padding is a security requirement, not cosmetic formatting. Applying the raw RSA operation directly to ordinary data is not an appropriate replacement for a specified encryption or signature scheme. Encryption and signing keys should also be separated when the design and policy require different uses.",
					"Key length refers to the modulus rather than the total size of an exported key file. RSA-2048, RSA-3072, and RSA-4096 are parameter choices within the family. Their security and performance characteristics differ, but the roles of encryption and signatures remain separate.",
				],
			},
			{
				heading: "Why does RSA matter",
				paragraphs: [
					"RSA helps systems establish trust and protect secrets across organizational boundaries. It appears in certificate ecosystems, signed documents, application authentication, and some methods of distributing encryption keys. A single service may depend on several RSA keys used for different purposes.",
					"The consequence of key compromise depends on that purpose. Recovering an RSA decryption key can expose secrets protected under it. Recovering a signing key can allow forged signatures that a verifier may accept as coming from the legitimate signer.",
					"A failure involving RSA does not automatically mean that every encryption algorithm in the same product has failed. For example, AES can remain cryptographically sound while data becomes readable because an attacker recovered an AES key protected through vulnerable RSA encryption.",
					"Similarly, RSA signatures in a TLS connection serve a different role from the mechanism that establishes its session keys. Modern TLS can use an RSA signing key for authentication together with ephemeral key agreement. Understanding that distinction is essential when evaluating which past or future communications could be affected.",
					"RSA is also part of post-quantum migration planning. Increasing its modulus size changes the classical security margin, but does not remove the underlying vulnerability to a sufficiently capable quantum computer running an appropriate algorithm.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Website authentication: a server may prove possession of an RSA private key during a supported TLS handshake. The browser also checks the certificate and trust chain. In TLS 1.3, RSA can participate in authentication, but static RSA key transport is not supported.",
					"Digital signatures: an organization signs a document or an application message, and the receiving system verifies the signature. That system must also establish which signer the public key represents and whether it is authorized for the intended operation.",
					"Encryption-key distribution: an application encrypts a file with a symmetric key and protects that key for an RSA recipient. The recipient must recover the symmetric key before reading the file. This arrangement explains why a compromised RSA layer can expose otherwise strong bulk encryption.",
					"Software and remote access: some update systems, certificates, and authentication configurations use RSA signatures. The exact exposure depends on the accepted algorithm, key size, verification policy, and the attacker's ability to present a forged result.",
					"For example, a supplier sends an encrypted design file to a manufacturer. Encrypting the content protects confidentiality; signing an agreed representation supports origin and integrity. The parties still need a trusted way to identify the recipient's encryption key and the supplier's signing key.",
				],
			},
		],
		related: ["RSA-2048", "Integer Factorization", "Public-Key Cryptography", "Public Key", "Digital Signature", "Symmetric Encryption", "Public Key Infrastructure (PKI)"],
		references: ["RFC 8017 RSA cryptography", "NIST SP 800-57 key management", "RFC 8446 TLS 1.3"],
	},
	{
		id: "rsa-2048",
		term: "RSA-2048",
		aliases: [],
		title: "What Is RSA-2048? Key Size and Security | HumanAuthn",
		description: "Understand what RSA-2048 means, its estimated security strength, how it compares with larger RSA keys, and where it appears in internet security.",
		topic: "Cryptography and Security",
		definition: "RSA-2048 is RSA cryptography configured with a 2,048-bit modulus. It is a key-size choice used in RSA encryption and signature schemes, not a separate algorithm.",
		sections: [
			{
				heading: "What is RSA-2048",
				paragraphs: [
					"The number 2048 describes the bit length of the RSA modulus: the large integer that is part of the public key. It does not mean that every component of the key pair is exactly 2,048 bits long, and it does not describe the size of the message being protected.",
					"In a typical RSA key, the modulus is formed by multiplying two large secret primes. The public key includes that modulus and a public exponent. The private key contains information that enables the corresponding private operations.",
					"Key size and security strength are different measures. NIST's classical security-strength comparison associates a 2,048-bit RSA modulus with approximately 112 bits of security. It associates RSA-3072 with approximately 128 bits. These are estimates of attack effort under the relevant assumptions, not guarantees about an entire product.",
					"RSA-2048 can be used with different schemes, including RSA-OAEP encryption and RSA-PSS signatures. The modulus length alone does not identify the padding scheme, the protocol, or whether the key protects a website, document, or encryption key.",
				],
			},
			{
				heading: "How does RSA-2048 work",
				steps: [
					"A cryptographic implementation generates suitable secret primes and constructs an RSA modulus whose length is 2,048 bits.",
					"The owner distributes the public key through a trusted mechanism, such as a certificate, managed directory, or application configuration.",
					"A sender or verifier uses that public key for the agreed RSA encryption or signature scheme.",
					"The key owner performs the corresponding private-key operation while restricting access to the private material.",
					"The system validates results and manages the key's lifecycle, including replacement, revocation where applicable, and the handling of previously protected information.",
				],
				after: [
					"RSA-3072 and RSA-4096 follow the same broad model with larger moduli. Larger keys generally increase the cost of relevant classical attacks, while also increasing key and signature sizes and the cost of some operations. The appropriate choice depends on the application and applicable cryptographic policy.",
					"RSA-4096 should not be described as offering 256-bit security simply because its modulus is twice the length of RSA-2048. Attack difficulty does not increase in direct proportion to the number in the name, and comparisons across different algorithm families require a security-strength model.",
					"The complete certificate chain may contain different algorithms and key sizes. A server's own key can differ from the certificate authority's signing key. Reviewing only the leaf certificate's public-key size can therefore miss another relevant dependency.",
				],
			},
			{
				heading: "Why does RSA-2048 matter",
				paragraphs: [
					"RSA-2048 is a useful example of why security inventory needs more detail than the name of a product or protocol. An organization needs to know where an RSA key is used, its size, its purpose, and the systems that trust or depend on it.",
					"If an affected decryption key becomes recoverable, captured material encrypted under that key may be exposed. If an affected signing key becomes recoverable, an attacker may be able to forge authentication messages or other signed objects that accepting systems treat as legitimate.",
					"Those outcomes do not mean every website session or stored record becomes readable. A connection that used ephemeral key agreement has a different historical-confidentiality story from one that transported a session secret using RSA. The surrounding protocol determines the consequence.",
					"A failure caused by weak key generation, stolen private material, or an implementation defect should also be distinguished from a general method of attacking properly generated RSA-2048 moduli. The scope of evidence matters when evaluating a claim that RSA has been broken.",
					"Larger RSA keys can provide a different classical margin, but are not a complete answer to the quantum-computing threat. RSA migration planning must consider the underlying mathematical family, data confidentiality lifetime, and the effort required to replace deployed dependencies.",
					"Transition requirements vary with the operation, policy, and system. A universal expiry date for every RSA-2048 use would conceal those distinctions. Organizations should consult the current guidance that applies to their own signing, encryption, and key-establishment requirements.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"TLS certificates: RSA-2048 may identify the server's authentication key or appear elsewhere in a certificate chain. Its presence does not tell a reader that RSA encrypted the connection's bulk traffic.",
					"Document and software signatures: a signing system can use a 2,048-bit RSA key to protect an accepted signature format. The verifier's rules, trusted keys, and validation context determine whether a signature is accepted.",
					"Key protection: an application may use RSA to protect a symmetric encryption key. If that RSA key is exposed, the relevant data may become readable without any separate attack on the symmetric cipher.",
					"Enterprise integrations: certificates and signed application tokens can create RSA dependencies between an organization and external providers. Replacing those keys can require coordinated changes to trust settings, libraries, hardware, or integration agreements.",
					"For example, a bank reviewing a partner API should identify the TLS authentication keys, client-authentication keys, and message-signing keys separately. A statement that the API uses RSA-2048 may refer to one of those layers rather than all of them.",
					"A practical inventory therefore records the key's owner, purpose, size, lifetime, trusted recipients, and replacement path. That information makes both routine upgrades and emergency responses more precise.",
				],
			},
		],
		related: ["RSA Encryption", "Integer Factorization", "Cryptanalysis", "Transport Layer Security (TLS)", "Forward Secrecy", "Crypto Agility", "Post-Quantum Cryptography (PQC)"],
		references: ["NIST SP 800-57 security-strength comparisons", "RFC 8017 RSA schemes", "NIST IR 8547 cryptographic transition"],
	},
	{
		id: "integer-factorization",
		term: "Integer Factorization",
		aliases: [],
		title: "What Is Integer Factorization? RSA Explained | HumanAuthn",
		description: "Learn what integer factorization means, how it relates to RSA private-key recovery, and why factoring a modulus differs from breaking every cipher.",
		topic: "Cryptography and Security",
		definition: "Integer factorization is the process of expressing a positive integer as a product of prime numbers. Factoring an RSA modulus can enable recovery of the corresponding private key.",
		sections: [
			{
				heading: "What is integer factorization",
				paragraphs: [
					"A prime number has exactly two positive divisors: one and itself. A composite number can be expressed as a product of smaller integers, and its prime factorization identifies the prime numbers that multiply to produce it.",
					"For a small example, 77 factors into 7 and 11. Multiplying those two primes is straightforward. Finding the factors of a suitably constructed number becomes much harder as the numbers grow, although difficulty depends on the number's structure and the available algorithms.",
					"Typical RSA key generation chooses two large secret primes and multiplies them to create a public modulus. An observer knows the modulus but is not supposed to know its factors. That asymmetry between creating the modulus and recovering its factors is central to RSA's security rationale.",
					"Integer factorization is a mathematical problem, not an encryption algorithm. Other cryptographic families rely on different problems. A method that improves factorization cannot automatically be treated as a method for recovering elliptic-curve keys or guessing arbitrary symmetric secrets.",
				],
			},
			{
				heading: "How does integer factorization work",
				steps: [
					"Specify the integer being analyzed. In an RSA setting, the target is the public modulus, rather than the encrypted message or a password.",
					"Choose an algorithm appropriate to its size and structure. Simple trial division can illustrate the task for small numbers but is unsuitable for large, properly generated RSA moduli.",
					"Perform the required computations to find a nontrivial factor. Specialized methods can be effective against certain structures, while general-purpose methods address broader cases.",
					"Confirm that the proposed factors are correct. Multiplication provides a straightforward check of a claimed factorization.",
					"In a typical RSA case, use the recovered prime information with the public exponent to derive the corresponding private-key capability.",
				],
				after: [
					"Classical algorithms include methods with different practical strengths. The general number field sieve is important in discussions of large, general-purpose integer factorization. Its resource requirements depend on the size and properties of the target, so a result on a small example does not establish feasibility for RSA-2048.",
					"Key-generation failures can create easier targets. For example, separate RSA moduli that accidentally share a secret prime can be vulnerable to a greatest-common-divisor calculation. That outcome is serious, but it demonstrates a failure in the generated keys rather than general factorization of arbitrary well-generated RSA moduli.",
					"Shor's algorithm describes how a sufficiently capable quantum computer could factor integers efficiently in the algorithmic sense. Applying it to cryptographic sizes requires an appropriate quantum machine and substantial implementation resources. A mathematical algorithm and a practical cryptographic attack are different stages of the argument.",
				],
			},
			{
				heading: "Why does integer factorization matter",
				paragraphs: [
					"RSA makes its modulus public. If an attacker factors that modulus and recovers the private-key capability, the legitimate owner cannot restore security merely by hiding the public key or changing an account password.",
					"The resulting damage depends on what the RSA key was trusted to do. A decryption key can expose the secrets encrypted for it. A signing key can allow forged documents or authentication results. The attacker still needs the relevant ciphertext or an opportunity to present an accepted forgery.",
					"This explains why breaking an RSA-protected key layer may expose data encrypted with another algorithm. If the recovered RSA capability reveals an AES data-encryption key, the attacker can use that key normally. AES need not have suffered an independent cryptanalytic failure.",
					"However, factoring an RSA modulus does not itself recover ephemeral session secrets established through a different, still-secure key-agreement mechanism. Nor does it automatically reveal all private information held by the organization. The cryptographic dependency determines the reach of the compromise.",
					"Evaluating a factorization claim therefore requires precise evidence: the size and structure of the target, whether its factors were previously secret, the resources used, and whether independent researchers can verify the result. A general statement about a system being cracked leaves those questions unanswered.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"RSA analysis: researchers use factorization to assess the difficulty of recovering private information from a public modulus. The target is a mathematical component of the key, rather than a particular login screen.",
					"Key-generation audits: organizations can examine collections of public RSA keys for certain structural failures, including unintended common factors. Such checks can reveal weak generation without showing that all RSA keys of the same size are vulnerable.",
					"Educational demonstrations: a teacher can show that multiplying 7 by 11 produces 77 and then ask students to reverse that operation. The example demonstrates the relationship between multiplication and factoring, but provides no realistic security margin.",
					"Cryptographic migration: security teams track changes in algorithms, hardware, and research to decide whether existing parameter choices remain appropriate for their requirements. A credible improvement in factorization can affect the planning assumptions behind RSA.",
					"For example, two organizations could both advertise RSA-2048 while having very different security outcomes. One might use properly generated independent keys; the other might have a faulty generator that repeats a prime. The modulus length is identical, but the second system exposes a separate weakness.",
					"When discussing a hypothetical RSA-2048 breakthrough, the useful question is whether the attack generalizes to well-generated moduli at practical cost. That is a stronger and more consequential claim than recovering one poorly generated key.",
				],
			},
		],
		related: ["RSA Encryption", "RSA-2048", "Cryptanalysis", "Public Key", "Private Key", "Elliptic-Curve Cryptography (ECC)", "Harvest Now, Decrypt Later"],
		references: ["RFC 8017 RSA key components", "Shor prime factorization and discrete logarithms", "NIST IR 8547 quantum-vulnerable cryptography", "Heninger and colleagues on weak RSA key generation"],
	},
	{
		id: "cryptanalysis",
		term: "Cryptanalysis",
		aliases: [],
		title: "What Is Cryptanalysis? Methods and Evidence | HumanAuthn",
		description: "Learn how cryptanalysis evaluates cryptographic protection, what different attack results mean, and how to assess claims that an algorithm has been broken.",
		topic: "Cryptography and Security",
		definition: "Cryptanalysis is the study of methods for defeating cryptographic protection or testing its security, including attempts to recover protected information, derive keys, or produce accepted forgeries.",
		sections: [
			{
				heading: "What is cryptanalysis",
				paragraphs: [
					"Cryptanalysis examines whether cryptographic protection meets a stated goal under stated assumptions. The goal might be keeping a message confidential, preventing forged signatures, or establishing a shared secret securely.",
					"A cryptanalyst asks what the attacker knows, what they can choose, what systems they can query, and what resources they can use. These assumptions define the attack model. A result under one model does not automatically establish the same result under a more restrictive or more realistic model.",
					"The object of analysis also matters. A researcher may study an algorithm's mathematical structure, a particular scheme, a protocol that combines schemes, or a concrete software or hardware implementation. An implementation flaw can compromise users without showing that the underlying mathematical problem has become easy.",
					"Cryptanalysis supports both research and defensive engineering. Public scrutiny helps identify weaknesses, improve designs, compare security margins, and decide when a deployed mechanism should be replaced. A successful evaluation may establish limits rather than recover a complete key.",
				],
			},
			{
				heading: "How does cryptanalysis work",
				steps: [
					"Define the security goal. State whether the analysis concerns confidentiality, signature forgery, key recovery, or another property.",
					"Define the target. Identify the algorithm, parameters, protocol version, implementation, and any relevant configuration.",
					"Define the attacker's capabilities. Specify whether the attacker observes traffic, knows some plaintext, chooses messages, or obtains responses from a system.",
					"Develop and evaluate a method. The analysis should account for computation, memory, collected data, queries, and other required resources.",
					"Validate the outcome. Check that recovered information or a forgery actually meets the claimed result.",
					"Describe the scope. Explain which deployments satisfy the assumptions, which remain outside the result, and whether the work can be reproduced.",
				],
				after: [
					"Methods can exploit mathematical structure or observable implementation behavior. Timing, power consumption, and error responses can reveal information that a purely mathematical model does not include. These are reasons to assess the implemented system as well as its chosen algorithm.",
					"Brute force is another form of attack analysis: systematically considering possible secrets rather than exploiting a structural shortcut. Security-strength estimates help compare the effort required by relevant attacks, but are meaningful only with their assumptions.",
					"Some results concern reduced-round or simplified versions of a cipher. Such work can illuminate design margins without showing a practical attack on the complete standardized algorithm. The number of rounds, parameters, and resource requirements should remain attached to the result.",
				],
			},
			{
				heading: "Why does cryptanalysis matter",
				paragraphs: [
					"Security claims need a clear boundary between what has been demonstrated and what is being inferred. A proof-of-concept attack on weak keys, a theoretical improvement, and a repeatable practical attack against normal production keys can have very different implications.",
					"For an RSA-related claim, useful questions include whether the target modulus was properly generated, whether private information was supplied, what modulus sizes were tested, and how much work the method required. Factoring a small classroom example says little about the cost of factoring RSA-2048.",
					"A decryption result should also specify what was recovered. Learning one message, recovering one session key, deriving a long-term private key, and compromising an entire certificate authority are distinct outcomes. Their impact depends on the systems that trust the affected component.",
					"Reports about AI-assisted discovery need the same scrutiny. AI can help researchers write code, search for patterns, or identify implementation defects. Its involvement does not change the need to demonstrate the claimed cryptographic capability.",
					"Cryptanalysis also guides migration. Security teams need enough evidence to decide whether to patch a particular implementation, regenerate affected keys, change a parameter, or replace an algorithm family. Those actions address different causes and should not be treated as interchangeable.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Algorithm evaluation: researchers test whether a proposed cipher or signature scheme meets its security goals. Public analysis can influence whether the design is standardized, revised, or rejected.",
					"Implementation assessment: a laboratory examines whether an observable behavior leaks secret information. A device can implement a strong algorithm yet expose a weakness through its surrounding code or hardware behavior.",
					"Protocol review: an analyst checks how authentication, key establishment, encryption, and message validation fit together. Individual mechanisms can be sound while the composition leaves an exploitable gap.",
					"Incident investigation: a team determines whether an attacker stole private material, exploited a validation error, or defeated a mathematical assumption. Identifying the cause prevents an overly broad or overly narrow response.",
					"For example, suppose a researcher recovers a private RSA key from a device with a faulty random-number generator. The appropriate conclusion is that the generation process produced a vulnerable key. A claim that every independently generated RSA key of the same length can now be recovered would need additional evidence.",
					"In another case, an attack may forge an application token because the verifier accepts an untrusted key. The signature algorithm may still be secure. Correcting the trust and validation logic addresses a different problem from increasing the key length.",
					"Readers evaluating a headline should therefore look for the exact target, attack model, demonstrated result, practical cost, and independent verification. These details turn an alarming claim into a security question that can be assessed.",
				],
			},
		],
		related: ["Integer Factorization", "RSA-2048", "Symmetric Encryption", "Digital Signature", "Hash Function", "Security Strength", "Post-Quantum Cryptography (PQC)"],
		references: ["NIST cryptanalysis glossary", "NIST SP 800-57 security strength", "RFC 8017 RSA security considerations"],
	},
	{
		id: "symmetric-encryption",
		term: "Symmetric Encryption",
		aliases: [],
		title: "What Is Symmetric Encryption? Shared Keys | HumanAuthn",
		description: "Understand how symmetric encryption protects data with a shared secret, how it differs from public-key cryptography, and why key management matters.",
		topic: "Cryptography and Security",
		definition: "Symmetric encryption protects data using a secret key that the authorized parties share or otherwise hold in common for encryption and decryption.",
		sections: [
			{
				heading: "What is symmetric encryption",
				paragraphs: [
					"Symmetric encryption turns readable plaintext into ciphertext using a secret key. A party with the appropriate key and required parameters can recover the plaintext. Anyone who obtains that same decryption capability may also be able to read the protected information.",
					"The word symmetric distinguishes this arrangement from public-key encryption, where encryption and decryption use different but related keys. A symmetric key must remain secret from parties that should not have access. It cannot be published as a public encryption key.",
					"Symmetric techniques are efficient for protecting substantial amounts of information. They are used for network traffic, files, database contents, backups, and many other data formats. AES is a prominent block-cipher example; other constructions use stream ciphers.",
					"The encryption scheme includes more than an algorithm name. A block cipher needs an appropriate mode of operation, and many constructions require a nonce or initialization value. The correct treatment of those parameters forms part of the security design.",
				],
			},
			{
				heading: "How does symmetric encryption work",
				steps: [
					"Establish a secret key. Generate it using a suitable cryptographic random source, derive it under an appropriate construction, or obtain it through a secure key-establishment process.",
					"Select a scheme for the data and threat model. Decide how confidentiality, integrity, and any associated metadata will be protected.",
					"Encrypt the plaintext. Supply the secret key and the parameters required by the scheme, following its nonce or initialization-value rules.",
					"Store or send the ciphertext. Nonsecret parameters can accompany it, while the key remains protected under a separate access policy.",
					"Validate and decrypt. The receiving system checks the applicable integrity protection and recovers plaintext only when the required conditions hold.",
					"Manage access and lifecycle. Control who can use the key, how it is backed up if necessary, and how it is replaced or retired.",
				],
				after: [
					"Authenticated encryption protects confidentiality and helps detect unauthorized modification. It can also authenticate associated data that remains readable, such as an agreed record identifier. Applications need to define how that context is connected to the ciphertext.",
					"Hybrid encryption combines symmetric data protection with a separate mechanism for establishing or protecting the symmetric key. For example, a file can be encrypted under a random data key, with an RSA-based scheme protecting that key for a recipient.",
					"The secret may also be derived from a password, but a human password is not equivalent to a uniformly random high-strength encryption key. Password-based protection needs an appropriate key-derivation process and still depends on the password's resistance to guessing.",
				],
			},
			{
				heading: "Why does symmetric encryption matter",
				paragraphs: [
					"Symmetric encryption handles much of the actual data protection inside internet services. Public-key cryptography often helps authenticate endpoints or establish secrets, while symmetric algorithms protect the larger stream of application data.",
					"This separation explains an important consequence of an RSA compromise. If RSA protected the key needed to decrypt a file, recovering that key can expose the file even though the symmetric algorithm remains sound. A strong cipher does not compensate for an exposed usable key.",
					"Access to ciphertext alone is different from access to a key or a running endpoint. An attacker who copies encrypted storage may face a cryptographic barrier. An attacker controlling an authorized application after decryption may obtain plaintext through the application's normal capabilities.",
					"Integrity also needs deliberate treatment. Encryption without suitable authentication can leave some schemes vulnerable to undetected changes or problematic error behavior. Using an authenticated construction correctly helps address those risks.",
					"Key management determines operational outcomes as well as attack resistance. Losing the only usable key can make legitimate data unrecoverable. Keeping too many uncontrolled key copies increases the number of places an attacker can target.",
					"Quantum-risk discussions should distinguish symmetric protection from RSA and elliptic-curve cryptography. The known algorithmic threats are different. A larger symmetric security margin does not, by itself, make the public-key establishment and recovery paths around it quantum-resistant.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Secure connections: after a suitable handshake establishes traffic secrets, a protocol such as TLS uses symmetric authenticated encryption to protect application records. Each endpoint has the relevant traffic-key capability for the direction of communication.",
					"Files and backups: an application encrypts stored information under a data key. That key may be controlled by a user, a managed service, or a separate key-management system. The security boundary depends on who can obtain or use it.",
					"Password-manager vaults: a vault can use symmetric encryption for its contents while using other mechanisms for authentication, sharing, or recovery. Evaluating the product requires examining those layers separately.",
					"Databases and object storage: a service may encrypt many records using a hierarchy of data and key-encryption keys. This can help separate storage access from authority to decrypt, depending on the implementation and permissions.",
					"For example, a company encrypts a medical archive with a random symmetric key and stores the ciphertext in cloud storage. If a separate system protects that key, copying the storage does not automatically reveal the archive. If the key-protection system is compromised, the outcome changes without an attack on the cipher.",
					"The useful questions are therefore who controls the key, how it is established, where plaintext appears, and what happens during sharing or recovery. The label encrypted is only the beginning of that assessment.",
				],
			},
		],
		related: ["Advanced Encryption Standard (AES)", "RSA Encryption", "Public-Key Cryptography", "Transport Layer Security (TLS)", "Key Encapsulation Mechanism (KEM)", "ChaCha20-Poly1305", "Encryption"],
		references: ["NIST symmetric-key algorithm glossary", "NIST FIPS 197 AES", "NIST SP 800-57 key management", "RFC 8446 traffic protection"],
	},
	{
		id: "aes",
		term: "Advanced Encryption Standard (AES)",
		aliases: ["AES"],
		title: "What Is AES? AES-128 and AES-256 Explained | HumanAuthn",
		description: "Learn how the Advanced Encryption Standard protects data, what AES-128 and AES-256 mean, and why encryption modes and key protection are essential.",
		topic: "Cryptography and Security",
		definition: "The Advanced Encryption Standard (AES) is a standardized symmetric block cipher with a 128-bit block size and supported key lengths of 128, 192, or 256 bits.",
		sections: [
			{
				heading: "What is AES",
				paragraphs: [
					"AES is specified in FIPS 197 and is based on selected members of the Rijndael cipher family. It transforms fixed-size blocks of data under a secret key. The same secret-key capability allows an authorized system to recover the plaintext through the corresponding decryption operation.",
					"The numbers in AES-128, AES-192, and AES-256 describe the key length. They do not describe different block sizes: all three AES variants use 128-bit blocks. A 256-bit AES key therefore does not mean that AES processes data in 256-bit blocks.",
					"AES is a building block rather than a complete application protocol. To protect a file, database, or stream, an implementation uses it within a mode or construction that defines how multiple blocks and other parameters are handled.",
					"AES-GCM is an example of an authenticated-encryption construction using AES. It protects confidentiality and produces an authentication tag to help detect unauthorized modification. Other AES modes have different properties and may require separate integrity protection.",
				],
			},
			{
				heading: "How does AES work",
				steps: [
					"Obtain a suitable secret key. A system generates or derives key material under the requirements of its overall design.",
					"Select a mode appropriate to the use case. Network messages, stored files, and storage sectors do not all have identical requirements.",
					"Apply the AES transformations. Internally, AES uses repeated substitution, rearrangement, mixing, and round-key operations to transform a block under the selected key.",
					"Apply the mode's rules across the data. The mode determines how blocks, counters, nonces, and any authentication tag are used.",
					"Validate and decrypt. The recipient follows the construction's integrity and decryption rules before accepting the recovered information.",
					"Protect the key and relevant limits. Permissions, nonce handling, data-volume limits, and lifecycle controls remain part of correct operation.",
				],
				after: [
					"AES-128 and AES-256 provide different idealized classical key-search margins. Their names should not be compared directly with RSA-2048: RSA modulus length and AES secret-key length describe different mathematical constructions with different attack models.",
					"Choosing AES-256 does not repair an insecure password-derivation process, a leaked encryption key, or a badly implemented mode. The effective protection comes from the complete construction and the way it is operated.",
					"Nonce requirements deserve particular attention. For a mode such as GCM, repeating a nonce under the same key can undermine security. An implementation must follow the specified rules rather than treating the nonce as arbitrary decorative information.",
				],
			},
			{
				heading: "Why does AES matter",
				paragraphs: [
					"AES is a common mechanism for bulk data encryption because symmetric operations are efficient and have broad software and hardware support. It can protect large volumes of data without requiring a public-key operation for every block.",
					"Its role helps explain why an RSA-specific breakthrough would not directly break every encrypted database or vault. AES and RSA rely on different structures. However, a system can still expose AES-protected data if an affected RSA mechanism reveals the necessary AES key.",
					"The distinction is equally important for transport security. A TLS connection can use one mechanism for authenticating the server, another for establishing secrets, and AES-based authenticated encryption for the application traffic. The presence of RSA at one layer does not mean it performs all three tasks.",
					"AES-256 is often considered when a larger symmetric security margin is required. That choice must be assessed alongside interoperability, performance, key establishment, and the information's confidentiality lifetime.",
					"Quantum computing changes the analysis of symmetric and public-key mechanisms in different ways. Post-quantum planning should preserve an adequate symmetric margin while also replacing vulnerable public-key dependencies. An AES label alone is insufficient evidence that a complete service is post-quantum secure.",
					"The location of decryption also matters. Encryption at rest can protect copied media while leaving a running application able to read the data. End-to-end encryption requires a broader architecture that determines which endpoints hold the decryption capability.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"HTTPS traffic: supported TLS cipher suites use AES-GCM to protect application records after the handshake establishes the relevant keys. The browser and server still need the appropriate authentication and protocol checks.",
					"Encrypted files and cloud objects: an application uses AES within a defined construction to protect content under a data key. A different mechanism may control who can obtain that key.",
					"Databases and backups: a service can encrypt stored records or entire storage volumes. Whether an administrator, compromised application, or storage provider can access plaintext depends on the placement and control of the keys.",
					"Password managers: vault data can be protected using AES while sharing, account access, or recovery use other cryptographic mechanisms. A security assessment should identify each mechanism's purpose rather than reduce the product to one algorithm name.",
					"For example, a legal firm stores an archive using AES-256 and protects the archive key for several recipients. If one recipient's key-recovery mechanism is compromised, the attacker may obtain the AES key. The archive can then be decrypted normally; the result does not establish a cryptanalytic failure of AES-256.",
					"Conversely, a copied encrypted archive remains protected under its assumptions when the attacker has neither the required key nor a practical attack on the complete construction. Correct key protection and mode usage make that distinction meaningful.",
				],
			},
		],
		related: ["Symmetric Encryption", "RSA Encryption", "Transport Layer Security (TLS)", "Cryptanalysis", "Forward Secrecy", "Post-Quantum Cryptography (PQC)", "ChaCha20-Poly1305"],
		references: ["NIST FIPS 197 AES specification", "NIST SP 800-38D GCM", "NIST SP 800-57 security strength", "RFC 8446 TLS 1.3"],
	},
	{
		id: "tls",
		term: "Transport Layer Security (TLS)",
		aliases: ["TLS"],
		title: "What Is TLS? Secure Connections Explained | HumanAuthn",
		description: "Learn how TLS combines authentication, key establishment, and encryption, and why its version and handshake choices affect connection security.",
		topic: "Cryptography and Security",
		definition: "Transport Layer Security (TLS) is a protocol that protects communication between applications by combining authentication, key establishment, encryption, and integrity protection.",
		sections: [
			{
				heading: "What is TLS",
				paragraphs: [
					"TLS provides a protected channel between communicating endpoints. On the web, HTTPS combines HTTP with TLS so a browser and a server can exchange application data over an authenticated, encrypted connection.",
					"TLS coordinates several cryptographic functions rather than relying on one algorithm for everything. A certificate and signature can authenticate a server, a key-establishment mechanism creates shared secret material, and symmetric authenticated encryption protects the transmitted records.",
					"The endpoint boundary matters. TLS protects the connection between the components that terminate it. A service that terminates TLS at a proxy can read or process the decrypted traffic there. Transport protection alone does not mean that information remains hidden from every intermediary or application operator.",
					"TLS also differs from an application's user authentication. Establishing a protected connection to a bank does not, by itself, log a customer into their account. The application must still verify the customer and apply permissions.",
					"Protocol versions support different mechanisms and rules. TLS 1.2 includes configurations with security properties different from TLS 1.3, so an assessment should identify the negotiated version and cipher suite rather than treat every encrypted connection as equivalent.",
				],
			},
			{
				heading: "How does TLS work",
				steps: [
					"The endpoints negotiate supported protocol parameters. These include the version and cryptographic choices needed for the connection.",
					"They establish secret material under the selected handshake mode. A typical TLS 1.3 public-key handshake uses ephemeral Diffie-Hellman key agreement.",
					"The server supplies its certificate information and proves possession of the corresponding authentication key where the handshake requires certificate authentication.",
					"The client validates the server's identity and the required trust information. It must check the intended service identity rather than accept any certificate with a valid signature.",
					"Both sides confirm the handshake and derive the traffic secrets used to protect application records.",
					"They exchange encrypted, integrity-protected data and maintain the connection under the protocol's rules.",
				],
				after: [
					"In ordinary certificate-authenticated TLS, the client authenticates the server. Mutual TLS adds certificate-based client authentication. This can support machine or organizational identities, but does not automatically identify the human operating an application.",
					"TLS 1.3 removed static RSA key exchange. RSA can still appear in certificates and handshake authentication signatures, while a separate key-agreement mechanism establishes the session secrets. Calling all such traffic RSA-encrypted obscures this separation.",
					"Handshake modes also differ. Resumption and pre-shared-key arrangements have specific security properties. TLS 1.3 early data, often called 0-RTT, has weaker protections than ordinary application data, including replay concerns and a lack of the same forward-secrecy property.",
				],
			},
			{
				heading: "Why does TLS matter",
				paragraphs: [
					"Without appropriate channel protection, an attacker on a network path may be able to read or alter information. TLS is designed to address those threats between correctly authenticated endpoints using suitable protocol configurations.",
					"Certificate validation is essential because encryption to the wrong endpoint does not establish the intended trust. A phishing site can offer its own valid HTTPS connection. The protected channel does not make the site's business claims or account requests legitimate.",
					"TLS is especially relevant to an RSA-2048 scenario because different uses of RSA lead to different consequences. A compromised RSA authentication key may support active impersonation. Historical traffic protected through ephemeral key agreement is not automatically decrypted merely because that authentication key is later recovered.",
					"Legacy sessions that transported a secret through RSA have a different exposure. The protocol version and negotiated mechanism therefore matter more than the presence of an HTTPS padlock or an RSA certificate alone.",
					"TLS does not protect data after an authorized endpoint decrypts it. Applications still need secure account access, session handling, storage protection, and restrictions on logging sensitive information.",
					"Post-quantum migration likewise needs to examine both authentication and key establishment. Replacing one mechanism without assessing the other leaves an incomplete picture of the connection's security.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Web browsing: a browser authenticates the intended website under its certificate-validation rules and establishes protected communication. The website separately manages customer sign-in and application authorization.",
					"Service APIs: organizations protect requests between applications using TLS. Some deployments add mutual TLS to authenticate the participating client as well as the server.",
					"Email transport and other application protocols: TLS can protect particular communication links even when the complete message journey involves several separately operated systems. That is different from encrypting a message for only its final recipient.",
					"Database connections: a client can use TLS to protect communication with a database server. This does not determine whether stored records are encrypted or which database users can read them.",
					"For example, an open banking integration may use TLS for transport, a client credential to authenticate the calling application, and signed messages or tokens at another layer. A review should identify the algorithms and trust rules at each layer.",
					"A meaningful inventory records supported versions, negotiated key-establishment modes, authentication algorithms, certificates, and termination points. That makes it possible to assess an RSA-specific incident without assuming that every component or every recorded session has the same exposure.",
					"During an investigation, a recorded handshake and the deployment's configuration can help distinguish authentication exposure from historical data exposure. The specific negotiated mechanisms determine which conclusions are justified.",
				],
			},
		],
		related: ["RSA Encryption", "Advanced Encryption Standard (AES)", "Public Key Infrastructure (PKI)", "Forward Secrecy", "Diffie–Hellman Key Exchange", "Authentication and Authorization", "Hybrid Key Establishment"],
		references: ["RFC 8446 TLS 1.3", "RFC 9325 TLS deployment recommendations", "RFC 5280 certificate validation"],
	},
	{
		id: "public-key-infrastructure",
		term: "Public Key Infrastructure (PKI)",
		aliases: ["PKI", "Public Key Infrastructure"],
		title: "What Is PKI? Certificates and Trust Explained | HumanAuthn",
		description: "Learn how public key infrastructure connects keys to identities through certificates, certificate authorities, validation rules, and lifecycle management.",
		topic: "Cryptography and Security",
		definition: "Public key infrastructure (PKI) is the system of roles, policies, processes, and technology used to issue, validate, manage, and revoke public-key certificates.",
		sections: [
			{
				heading: "What is PKI",
				paragraphs: [
					"Public-key cryptography lets a verifier check a signature or a sender encrypt information for a public key. It leaves a separate question: why should that key be associated with the intended server, person, device, or organization?",
					"PKI provides a structured answer through certificates and trust rules. A certificate binds a public key to identifying information and relevant constraints. An issuer signs the certificate, and relying systems decide whether they trust that issuer for the intended purpose.",
					"A certificate authority, or CA, issues certificates under its policy. A registration process checks the information needed for issuance. Repositories and status services distribute certificates and information relevant to their continued validity.",
					"A trust anchor is the starting point that a relying system accepts through an external trust decision, such as a configured root certificate. A root's self-signature does not create trust by itself. The relying system must first decide to accept that anchor.",
				],
			},
			{
				heading: "How does PKI work",
				steps: [
					"A subject or its administrator obtains a key pair and requests a certificate for an intended identity and use.",
					"The issuing system performs the checks required by its certificate policy. The checks depend on the type of certificate and the identity being asserted.",
					"The CA signs a certificate containing the public key, identifying information, validity period, and relevant extensions or constraints.",
					"The certificate holder presents the certificate when a protocol or application needs it, normally together with proof that it controls the corresponding private key.",
					"The relying system builds and validates an acceptable path to a trusted anchor. It also applies the identity and usage checks required by the application.",
					"The organization manages renewal, replacement, revocation where applicable, and retirement throughout the certificate lifecycle.",
				],
				after: [
					"A common chain includes a root, an intermediate authority, and a certificate for the end entity. Each level has a distinct role. Certificate signatures can use algorithms different from the end entity's public-key algorithm.",
					"Validation is more than checking a signature. It can include validity times, permitted key usage, constraints on subordinate issuers, and application-specific identity matching. Revocation information, such as certificate revocation lists or status responses, has its own operational requirements.",
					"The private key remains separate from the public certificate. Copying a certificate should not reveal that private key. An attacker who obtains the private key, however, may be able to produce the proofs that a legitimate certificate holder normally provides.",
				],
			},
			{
				heading: "Why does PKI matter",
				paragraphs: [
					"PKI allows trust to scale beyond manually exchanging a public key with every possible counterpart. Browsers, enterprise services, devices, and signing systems can rely on certificate policies and configured authorities to support interoperable validation.",
					"That scale also creates concentrated dependencies. An issuing authority's key can affect many certificates, while a compromised end-entity key generally has a narrower scope. Assessments should identify which key and which trust relationship are involved.",
					"An RSA-2048 incident could therefore affect several layers. It may involve a server authentication key, an intermediate authority's signing key, or another RSA dependency. Replacing a website's certificate does not necessarily address a vulnerable authority elsewhere in its accepted chain.",
					"Certificates do not establish every form of trust. A certificate for a domain can support authentication of that domain under the relevant policy without showing that its content is honest. A device certificate does not automatically prove fresh human presence or informed transaction approval.",
					"Operational management matters as well as cryptography. Expired certificates, lost ownership information, and failed renewals can interrupt service even without a cryptographic attack. Inventory and replacement capability support both reliability and emergency response.",
					"Post-quantum migration must consider issuance, verification software, trust stores, signing algorithms, and the devices that process certificates. A stronger algorithm is useful only when the participating systems can deploy and validate it correctly.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"HTTPS: a browser validates a website's certificate and service identity before relying on its authenticated connection. The trust anchor is normally selected from the browser or operating system's accepted store.",
					"Enterprise machine identity: services use certificates to authenticate one another, including in mutual TLS. Organizations can operate private authorities with policies appropriate to their internal systems.",
					"Document and code signing: certificates can associate a signing key with a publisher or signer under a stated policy. The receiving application still needs rules for the accepted purpose, validation context, and trust chain.",
					"Device and network access: certificates can help identify managed equipment or participating clients. Enrollment and deprovisioning processes determine how those credentials remain associated with authorized devices.",
					"For example, a company replaces an internal CA while upgrading its service infrastructure. It must distribute the new trust configuration, issue replacement certificates, coordinate acceptance, and retire the previous authority appropriately. Changing only the visible certificate on one server would leave the migration incomplete.",
					"A useful PKI review therefore records authorities, certificate owners, key algorithms and sizes, intended uses, expiry dates, validation requirements, and renewal paths. The goal is to understand the chain of trust that the organization actually operates.",
				],
			},
		],
		related: ["Public Key", "Digital Signature", "RSA Encryption", "RSA-2048", "Transport Layer Security (TLS)", "Authentication and Authorization", "Crypto Agility"],
		references: ["RFC 5280 X.509 PKI", "NIST SP 1800-16 certificate management", "NIST SP 800-57 key lifecycle"],
	},
	{
		id: "forward-secrecy",
		term: "Forward Secrecy",
		aliases: [],
		title: "What Is Forward Secrecy? Past Sessions | HumanAuthn",
		description: "Understand how forward secrecy protects earlier session keys against later long-term key compromise, and where its protection begins and ends.",
		topic: "Cryptography and Security",
		definition: "Forward secrecy is a property of a cryptographic protocol that protects previously established session keys against later compromise of specified long-term keys, under the protocol's assumptions.",
		sections: [
			{
				heading: "What is forward secrecy",
				paragraphs: [
					"Many communication systems use long-term keys to authenticate participants and short-lived keys to protect individual sessions. Forward secrecy limits the connection between those roles: later exposure of a long-term authentication key should not, by itself, reveal earlier session keys.",
					"The property is often discussed in relation to an attacker who records encrypted traffic and later obtains a server's private authentication key. A suitable protocol can keep the recorded sessions confidential because their secrets were established using separate ephemeral material.",
					"The relevant key and compromise model must be stated. Protecting past sessions against later disclosure of an authentication key is different from protecting them against disclosure of their own session keys or plaintext.",
					"The term perfect forward secrecy is also used in technical literature. Perfect does not mean unconditional security against every possible attack. The practical guarantee depends on the protocol, implementation, key deletion, and continued security of the underlying mechanisms.",
				],
			},
			{
				heading: "How does forward secrecy work",
				steps: [
					"Participants create fresh ephemeral private material for a session using an appropriate key-agreement mechanism.",
					"They exchange the corresponding public information and authenticate the exchange under the protocol's rules.",
					"Each side derives the shared secret material needed to generate session keys.",
					"They use those keys to protect the session and limit the lifetime of the sensitive material.",
					"After the relevant operations end, the implementation erases ephemeral secrets and retired keys that it no longer needs.",
					"If a specified long-term key is later compromised, that key alone should be insufficient to reconstruct the erased session secrets.",
				],
				after: [
					"Ephemeral Diffie-Hellman mechanisms are a common way to support this property. They establish shared secrets without transporting those secrets directly under a static authentication key.",
					"Contrast this with legacy RSA key transport. If the recorded handshake contains a session secret encrypted under a long-term RSA key, later recovery of that private key can expose the session's key material. The historical-confidentiality outcome is therefore different.",
					"Protocol options still matter. TLS 1.3 supports ephemeral key agreement, but a pre-shared-key-only mode does not provide the same forward-secrecy property. Early data also has different protections. A version number alone is not a complete description of every negotiated session.",
				],
			},
			{
				heading: "Why does forward secrecy matter",
				paragraphs: [
					"Without forward secrecy, one long-term key compromise can become an archive-decryption event. An attacker who collected suitable encrypted sessions may gain access to communications that took place long before the compromise.",
					"With an appropriate forward-secret exchange, the damage from that particular key exposure is more limited. Historical sessions do not become readable merely because an old authentication key was recovered.",
					"This distinction is central to an RSA-2048 scenario. Recovering an RSA signing key can enable active impersonation where that key remains accepted. It does not automatically reveal earlier session secrets established through a different, still-secure ephemeral mechanism.",
					"Forward secrecy does not protect plaintext that was separately stored in logs, screenshots, backups, or an application database. It also cannot preserve confidentiality when an attacker obtains the actual session keys or controls an endpoint while the relevant data is being processed.",
					"It should not be equated with post-quantum security. If a future capability breaks the ephemeral key-agreement mechanism itself using the recorded public exchange, historical traffic may become exposed despite protection against long-term-key compromise.",
					"Key deletion is equally important. Keeping debug exports or indefinite copies of old session material can defeat the operational assumptions behind a forward-secrecy claim. The application and its diagnostic processes must fit the protocol's intended lifecycle.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"HTTPS sessions: suitable TLS handshakes use ephemeral key agreement so that a later compromise of the server's authentication key does not by itself decrypt the recorded application traffic.",
					"VPN and other protected channels: forward secrecy depends on the negotiated key establishment and rekeying behavior. It should be assessed from the actual configuration rather than assumed from the product category.",
					"Messaging protocols: some designs evolve keys over time and delete old material to limit the historical effect of compromise. Their precise guarantees can differ from a single transport handshake and need to be evaluated under their own specifications.",
					"Security investigations: responders distinguish a leaked signing key, a copied traffic-key log, and an actively compromised endpoint. Each can expose a different set of past or future communications.",
					"For example, an organization discovers that an old RSA authentication key is recoverable. It replaces the key and investigates potential impersonation. To assess historical exposure, it checks whether affected connections used static RSA transport or an ephemeral exchange, and whether session secrets were retained.",
					"A different organization might have forward-secret network sessions but retain full plaintext records in an accessible archive. The transport property does not protect that archive. Storage access and retention require separate controls.",
					"The practical question is therefore specific: which past keys remain protected after which later compromise? Answering it avoids treating forward secrecy as a blanket label for the confidentiality of an entire service.",
				],
			},
		],
		related: ["Transport Layer Security (TLS)", "RSA Encryption", "Diffie–Hellman Key Exchange", "Elliptic-Curve Diffie–Hellman (ECDH)", "Harvest Now, Decrypt Later", "Post-Quantum Cryptography (PQC)", "Symmetric Encryption"],
		references: ["RFC 8446 handshake security properties", "RFC 9325 forward-secret configurations", "NIST IR 8547 confidentiality and migration", "RFC 9420 messaging security properties"],
	},
	{
		id: "harvest-now-decrypt-later",
		term: "Harvest Now, Decrypt Later",
		aliases: [],
		title: "What Is Harvest Now, Decrypt Later? | HumanAuthn",
		description: "Learn why attackers may collect encrypted information for future decryption, how long-lived data is exposed, and why migration must start before a break.",
		topic: "Cryptography and Security",
		definition: "Harvest now, decrypt later is a threat in which an adversary collects encrypted information today in the expectation that future capabilities may make it possible to decrypt that information.",
		sections: [
			{
				heading: "What is harvest now decrypt later",
				paragraphs: [
					"The strategy relies on a difference between the time information is collected and the time its protection can be defeated. An attacker may be unable to read the data immediately but consider it valuable enough to retain for years.",
					"Quantum computing is a major reason this threat appears in migration planning. A sufficiently capable quantum computer could undermine widely used public-key mechanisms, including RSA and elliptic-curve techniques. Other future discoveries or later acquisition of a relevant key can also change the value of a captured archive.",
					"Not every encrypted object has the same exposure. The attacker needs material that can actually be decrypted if the anticipated capability arrives. The encryption scheme, key establishment, recorded protocol information, and availability of the relevant ciphertext all influence that outcome.",
					"The threat is about future confidentiality. It is different from forging a new signature or impersonating a service after a signing key becomes recoverable. Those outcomes can be serious without revealing historical encrypted content.",
				],
			},
			{
				heading: "How does harvest now decrypt later work",
				steps: [
					"Identify information whose sensitivity lasts beyond the present. Examples can include medical histories, government records, research, or commercially valuable communications.",
					"Collect accessible encrypted material and the public protocol information needed to interpret it. The adversary does not need immediate decryption capability for collection to be worthwhile.",
					"Retain the material while techniques, hardware, or opportunities to obtain keys change.",
					"Apply a future capability to a vulnerable part of the protection, such as an affected public-key establishment mechanism.",
					"Recover the necessary secrets and decrypt the corresponding information where the captured material and cryptographic conditions permit it.",
				],
				after: [
					"Consider a file encrypted under a random symmetric key that is protected for a recipient using RSA. An attacker can preserve both the encrypted file and the protected key. If the relevant RSA private-key capability becomes recoverable later, the attacker may obtain the symmetric key without breaking the bulk cipher.",
					"A recorded network session may have a different outcome. Forward secrecy can protect against later exposure of a long-term authentication key. It does not guarantee protection against a future attack on the ephemeral key-agreement mechanism used in that recorded session.",
					"The same distinction applies to an RSA-specific breakthrough versus a broader quantum threat. An attack confined to RSA does not automatically solve elliptic-curve key agreement. A sufficiently capable quantum attack against that separate mechanism creates a different historical-exposure scenario.",
				],
			},
			{
				heading: "Why does harvest now decrypt later matter",
				paragraphs: [
					"Some information must remain confidential longer than a deployment's normal upgrade cycle. Replacing a vulnerable mechanism next year cannot retroactively protect a copy of sensitive information that an adversary collected this year.",
					"This creates a planning problem involving confidentiality lifetime and migration time. A company may need several years to inventory dependencies, update vendors, test interoperability, and deploy replacements. Waiting for a practical break before starting that work can leave long-lived information exposed.",
					"The important date is not only when a future attacker becomes capable. It is also when newly created or transmitted information begins receiving protection suitable for its required lifetime.",
					"Migration should therefore distinguish authentication from confidentiality. Replacing a certificate signature may address one future impersonation risk while leaving the key-establishment mechanism for captured traffic unchanged.",
					"Retention and data minimization can reduce the amount of sensitive information available for collection, although they cannot erase copies already obtained by an adversary. Limiting unnecessary collection is complementary to stronger cryptographic protection.",
					"Post-quantum and appropriately designed hybrid key-establishment mechanisms can form part of the response. Their deployment still needs protocol integration, implementation quality, operational testing, and a complete review of the relevant paths. Adding a new algorithm name does not establish that every archive or recovery route is protected.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Healthcare: patient histories and genetic information can remain sensitive for decades. Protecting only against immediate unauthorized access can leave a mismatch between data lifetime and cryptographic planning.",
					"Government and defense: encrypted communications or records may retain intelligence value long after transmission. Future confidentiality needs can justify prioritizing migration before an anticipated capability exists.",
					"Research and commercial archives: designs, formulas, negotiations, and proprietary datasets may remain valuable for years. A stored encrypted copy can become a target even when the attacker cannot currently read it.",
					"Financial and identity information: some records have long retention periods or lasting privacy implications. Organizations need to assess the actual information and protection mechanism rather than assume that every financial message has the same lifetime.",
					"For example, a laboratory sends a long-lived research archive through a mechanism that uses vulnerable public-key protection for its data key. An adversary retains the encrypted package. A later upgrade protects future packages, but it does not change the cryptography of the previously captured copy.",
					"The laboratory should identify which information needs long-term confidentiality, which public-key mechanisms protect it, and which vendors or endpoints must change together. It should also review shared copies, backups, and recovery arrangements.",
					"The central lesson is practical: future decryption risk can affect today's choice of protection. The response is a documented migration and data-lifecycle plan based on the information that actually needs to remain secret.",
				],
			},
		],
		related: ["Forward Secrecy", "RSA-2048", "Integer Factorization", "Symmetric Encryption", "Post-Quantum Cryptography (PQC)", "Key Encapsulation Mechanism (KEM)", "Hybrid Key Establishment", "Crypto Agility"],
		references: ["NIST post-quantum cryptography introduction", "NIST IR 8547 migration and long-term confidentiality", "NIST SP 800-57 protection lifetimes", "RFC 8446 forward secrecy and early data"],
	},
];
