/**
 * Owner glossary for /learning/glossary. Text is from the HumanAuthn glossary
 * documents. Paths are /learning/glossary/<slug>/ rather than /insights/glossary/.
 * Related labels that are not entries stay as plain text in the renderer.
 * Aliases: OIDC = OpenID Connect, SAML 2.0 = SAML, PQC = Post-Quantum Cryptography.
 * Post-Quantum Cryptography (PQC) resolves to the PQC entry. Key Encapsulation Mechanism (KEM)
 * resolves to its own entry. Hybrid Key Establishment resolves to its own entry;
 * X25519MLKEM768 is one hybrid construction, not a synonym for the whole idea.
 * TLS and Public Key Infrastructure resolve to those glossary entries.
 * Core identity entries: Authentication, Authorization, Identity Proofing,
 * Account Recovery, Proof of Humanity, Proof of Presence, and Proof of Authenticity.
 */

import { glossaryOAuthTerms } from "./glossary-oauth.js";
import { glossaryTerms18 } from "./glossary-terms-18.js";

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
		related: ["OIDC", "FAPI", "CIBA", "DPoP", "Security Token"],
		references: ["RFC 6749", "RFC 9700"],
	},
	{
		id: "dpop",
		term: "Demonstrating Proof of Possession (DPoP)",
		aliases: ["DPoP", "Demonstrating Proof of Possession"],
		title: "What Is DPoP? OAuth 2.0 Token Protection | HumanAuthn",
		description:
			"Learn how DPoP works with OAuth 2.0 to bind tokens to a client key, reduce token replay, and complement PKCE without replacing authentication.",
		topic: "Identity Standards and Protocols",
		definition:
			"Demonstrating Proof of Possession (DPoP) is an OAuth 2.0 extension that binds access tokens to a client's public key. The client sends a signed proof with each protected request, helping prevent misuse of a stolen token without access to the corresponding private key.",
		sections: [
			{
				heading: "What is DPoP?",
				paragraphs: [
					"DPoP, standardized in RFC 9449, adds proof of key possession to OAuth token use at the application layer. A receiving server checks that the caller can use the private key corresponding to the public key associated with the token. This is called sender constraining. DPoP itself is not a client authentication method.",
					"OAuth 2.0 is the authorization framework around that protection. An application, called the client, obtains an access token from an authorization server and presents it to an API, called the resource server. The token represents a grant of access, such as permission to read selected account information. DPoP changes how the client demonstrates entitlement to present that token; it does not replace OAuth's roles, grants, scopes, or access decisions.",
					"With a bearer token, possession of the token can be sufficient to use it. Sender-constrained tokens add a separate requirement: the caller must demonstrate control of associated key material. The protection therefore depends on enforcement at the receiving server, rather than merely attaching another header.",
				],
			},
			{
				heading: "How does DPoP work?",
				steps: [
					"Create a key and proof. The client generates an asymmetric key pair and signs a DPoP proof, a JSON Web Token (JWT). Its header identifies the proof as dpop+jwt and includes the public key as a JSON Web Key (JWK). The private key stays with the client.",
					"Obtain a bound token. The client includes the proof in the DPoP header of a token request. After validation, the authorization server binds the issued token to that public key. For JWT access tokens, cnf.jkt carries its SHA-256 JWK thumbprint; an opaque token can expose the binding through introspection.",
					"Present the token and a fresh proof. For an API request, the client sends Authorization: DPoP <access_token> and a separate DPoP: <proof_jwt> header. Proof claims identify the method (htm), target URI without query or fragment (htu), creation time (iat), unique identifier (jti), and access-token hash (ath). A server-provided nonce is included when required.",
					"Validate both parts. The API checks the proof's signature and key binding, request details, freshness, token hash, and applicable nonce and replay controls. It separately validates the access token and permissions. A valid signature alone does not authorize access. Reusing a captured proof must be addressed through replay checks, not just signature verification.",
				],
				after: [
					"RFC 9449 also binds refresh tokens issued to public clients to the DPoP key. Refreshing then requires proof with that same key. Losing the key can make the associated tokens unusable, so applications need an explicit reauthorization and key-lifecycle plan.",
				],
			},
			{
				heading: "Why does DPoP matter?",
				paragraphs: [
					"DPoP reduces the value of token theft. OAuth's security best practice recommends sender-constrained, audience-restricted access tokens where feasible. It also requires public-client refresh tokens to use sender constraining or refresh-token rotation. These controls address different parts of token misuse; DPoP does not make expiry, audience restrictions, or careful token handling unnecessary.",
					"DPoP complements Proof Key for Code Exchange (PKCE). PKCE uses a per-request verifier and challenge to protect authorization-code redemption. DPoP protects subsequent use of key-bound tokens. An authorization-code flow can use both: the code must be redeemed correctly, and API requests must demonstrate possession of the bound key.",
					"HTTPS remains mandatory. DPoP does not encrypt requests or provide a signature over the complete HTTP message. In particular, the body is not signed by the DPoP proof. A high-value transaction may need additional message-signing or transaction-authorization controls, as well as replay prevention.",
					"Compromised client software remains a threat. Malicious code may invoke the signing key even when the key cannot be exported. Protecting the key reduces one route to misuse, but does not necessarily prevent an attacker from using the legitimate application as a signing tool.",
					"For HumanAuthn readers, the distinction is between proof of a key and proof of a person. DPoP does not establish that a human is present, uniquely identified, or approving a specific transaction. Those conclusions require separate evidence and policy. Key binding also does not, by itself, guarantee binding to one physical device.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Browser and mobile applications. A supported OAuth deployment can use DPoP to reduce reuse of an exfiltrated token outside the legitimate client. Applications still need protection against malicious code and a plan for key storage and replacement.",
					"Open banking and sensitive APIs. The FAPI 2.0 Security Profile requires sender-constrained access tokens and accepts either DPoP or mutual TLS for that binding. It requires client authentication as a separate control, supports only confidential clients, and also requires PKCE in its authorization-code flow. DPoP support alone therefore does not establish compliance with the complete profile.",
					"Choosing between token-binding approaches. Mutual-TLS certificate-bound tokens tie token use to a certificate presented through TLS. DPoP instead carries the proof in HTTP at the application layer. The choice depends on client capabilities, infrastructure, and the applicable security profile.",
					"Illustrative token-leak scenario. An attacker copies a valid account-read token from a log but cannot access its DPoP key. A correctly enforcing API rejects a request lacking a valid matching proof. If the attacker can also use the key, that specific protection no longer holds.",
				],
			},
		],
		related: [
			"OAuth 2.0",
			"FAPI",
			"SHA-256",
			"ECDSA",
			"TLS",
			"Access Token",
			"Bearer Token",
			"Sender-Constrained Token",
			"PKCE",
			"JSON Web Token (JWT)",
			"JSON Web Key (JWK)",
			"Public Key",
			"Digital Signature",
			"Mutual TLS",
			"Authentication and Authorization",
			"Proof of Presence",
		],
		references: [
			"RFC 9449 OAuth 2.0 DPoP",
			"RFC 6749 OAuth 2.0",
			"Auth0 Demonstrating Proof-of-Possession",
			"Okta Configure OAuth 2.0 DPoP",
			"RFC 9700 OAuth 2.0 security",
			"RFC 7636 PKCE",
			"FAPI 2.0 Security Profile",
			"RFC 8705 OAuth Mutual TLS",
		],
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
		related: ["OAuth 2.0", "OIDC", "CIBA", "DPoP", "OpenID Certification"],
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
					"The name identifies two components. X25519 is used for elliptic-curve Diffie–Hellman key agreement. ML-KEM-768 is a parameter set of a post-quantum key-encapsulation mechanism.",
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
		term: "Post-Quantum Cryptography",
		aliases: ["PQC", "Post-Quantum Cryptography (PQC)", "Post Quantum Cryptography"],
		title: "What Is Post-Quantum Cryptography (PQC)? | HumanAuthn",
		description:
			"Learn how post-quantum cryptography addresses future quantum threats, how key establishment differs from signatures, and what a complete migration requires.",
		topic: "Cryptography and Security",
		definition:
			"Post-quantum cryptography (PQC) refers to cryptographic algorithms designed to resist known attacks by both classical computers and sufficiently capable quantum computers.",
		sections: [
			{
				heading: "What is post-quantum cryptography?",
				paragraphs: [
					"PQC addresses a change in the attacker's computational capabilities. A sufficiently capable quantum computer could threaten mathematical problems underlying widely used public-key mechanisms, including RSA and elliptic-curve cryptography. Post-quantum algorithms use alternative constructions intended to remain secure against known classical and quantum attacks.",
					"These algorithms run on ordinary computers. They do not require users to own quantum hardware. PQC is also different from quantum key distribution, which uses physical quantum communication techniques and different infrastructure assumptions.",
					"The term covers distinct functions. A key-encapsulation mechanism such as ML-KEM helps establish shared secret material. Signature algorithms such as ML-DSA and SLH-DSA support signing and verification. A mechanism for establishing a secret does not automatically replace a signature scheme.",
					"Quantum-resistant describes a security goal under stated assumptions. It does not mean that an algorithm, implementation, endpoint, or product is immune to every attack. Future cryptanalysis, faulty code, exposed keys, and incorrect trust decisions remain relevant.",
				],
			},
			{
				heading: "How does post-quantum cryptography work?",
				steps: [
					"Identify the cryptographic function. Determine whether the system needs key establishment, digital signatures, or another operation before choosing a replacement.",
					"Select an appropriate standardized construction. Match its security category, implementation requirements, and supported protocol profile to the system's needs.",
					"Integrate the algorithm into a complete protocol. Include authentication, key derivation, message formats, negotiation, and handling of invalid inputs as required.",
					"Update both sides of each dependency. Signers and verifiers, clients and servers, certificate systems, and management tools must support the intended construction.",
					"Test security and interoperability. Evaluate implementation behavior, resource use, compatibility, and the consequences of fallback to older mechanisms.",
					"Retire vulnerable dependencies deliberately. Replace keys and affected trust relationships, and address previously stored information where the threat model requires it.",
				],
				after: [
					"Different post-quantum families rely on different assumptions. ML-KEM and ML-DSA use module-lattice constructions; SLH-DSA uses a stateless hash-based construction. Their roles, representations, performance, and operating constraints differ.",
					"Some deployments use hybrid key establishment, combining a traditional contribution with a post-quantum contribution under a specified combiner. The intended guarantee depends on the construction preserving security when one contribution becomes vulnerable, together with correct authentication and negotiation.",
					"Symmetric encryption still protects bulk data after suitable keys are established. A connection can therefore combine post-quantum key establishment with AES-based or ChaCha20-Poly1305 record protection. The presence of a symmetric cipher does not describe the whole handshake.",
					"Similarly, moving a connection to a post-quantum key-establishment mechanism does not automatically replace a classical signature in its certificate or application messages. Each layer needs an explicit security claim.",
				],
			},
			{
				heading: "Why does post-quantum cryptography matter?",
				paragraphs: [
					"Some information needs confidentiality for many years. An adversary can collect encrypted material today and retain it for a future capability. This harvest-now-decrypt-later threat makes the information's confidentiality lifetime relevant before a practical quantum attack exists.",
					"Migration itself takes time. Organizations must discover dependencies, assess vendors, replace unsupported components, test partners, and update operational processes. Waiting until a vulnerable algorithm can be attacked may leave too little time to protect long-lived information.",
					"Signature risk has a different timeline from historical decryption. A future forgery capability can undermine accepted software, identity assertions, certificates, or signed transactions. Whether an older signature remains meaningful depends on its validation context and any trusted evidence protecting it.",
					"An RSA-specific breakthrough and a sufficiently capable quantum attack are different scenarios. The first need not defeat ECC, while the second threatens both families' relevant public-key assumptions. Planning should state which scenario each control addresses.",
					"Human verification and cryptographic migration also address separate questions. Biometric privacy, liveness, proof of humanity, and private-key handling do not by themselves make a classical signature algorithm quantum-resistant. Product claims should name the protected operation and deployed mechanism.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Network confidentiality: organizations deploy supported post-quantum or appropriate hybrid key establishment for sensitive communications, while separately assessing authentication and endpoint protection.",
					"Software trust: a signing ecosystem can migrate publishers and verifiers to supported post-quantum signatures. Key enrollment, release policy, and rollback protection must change with the signing path.",
					"Certificates and enterprise identity: a migration may affect certificate formats, trust stores, authentication tokens, hardware modules, and partner integrations. Updating one visible certificate does not complete that work.",
					"Long-lived archives: a system reviews how data keys are protected for recipients and recovery operators. Changing protection for new archives does not retroactively change copies already obtained by an adversary.",
					"For example, a healthcare provider sends records through a connection with hybrid key establishment but retains RSA-protected export packages. The network upgrade improves one confidentiality path, while the exports remain a separate migration task.",
					"A practical roadmap identifies assets, cryptographic purposes, data lifetimes, owners, suppliers, and replacement dependencies. It then tests and tracks each transition against a defined security goal rather than assigning a single quantum-safe label to the organization.",
					"Standards and guidance evolve. Publication plans should record the actual algorithm and protocol version deployed, apply relevant updates and errata, and distinguish standards compliance from claims about an entire service's security.",
				],
			},
		],
		related: ["Key Encapsulation Mechanism (KEM)", "ML-KEM", "ML-DSA", "SLH-DSA", "Hybrid Key Establishment", "Crypto Agility", "Harvest Now, Decrypt Later"],
		references: ["NIST FIPS 203 ML-KEM", "NIST FIPS 204 ML-DSA", "NIST FIPS 205 SLH-DSA", "NIST IR 8547 migration"],
	},
	{
		id: "ml-kem",
		term: "ML-KEM",
		aliases: [],
		title: "What Is ML-KEM? Post-Quantum Key Establishment | HumanAuthn",
		description:
			"Learn how ML-KEM establishes shared secrets, what its parameter sets mean, and how authentication, key derivation, and hybrid protocols complete the design.",
		topic: "Cryptography and Security",
		definition:
			"ML-KEM is the Module-Lattice-Based Key-Encapsulation Mechanism standardized in NIST FIPS 203 for establishing shared secret material using a construction designed to resist known classical and quantum attacks.",
		sections: [
			{
				heading: "What is ML-KEM?",
				paragraphs: [
					"ML-KEM is a specific key-encapsulation mechanism, or KEM. It supplies algorithms for generating a key pair, encapsulating a shared secret using the public key, and decapsulating the corresponding ciphertext using the private key.",
					"Its security is related to the computational difficulty of the Module Learning with Errors problem. The construction is derived from the CRYSTALS-Kyber submission, but implementations should follow the final ML-KEM standard and its applicable updates rather than assume every earlier Kyber version is interchangeable.",
					"FIPS 203 defines ML-KEM-512, ML-KEM-768, and ML-KEM-1024. The numbers identify parameter sets with different security and performance characteristics. They are not the length of an AES key and do not mean that a product has 512, 768, or 1024 bits of overall security.",
					"ML-KEM establishes secret material; it does not directly encrypt an entire document or database. It is also not a digital signature algorithm. Applications need a complete protocol that connects the mechanism to authentication, key derivation, and data protection.",
				],
			},
			{
				heading: "How does ML-KEM work?",
				steps: [
					"Select a supported parameter set. Both participants use a compatible mechanism and a protocol profile that specifies how the public key and ciphertext are represented.",
					"Generate the encapsulation and decapsulation keys. The recipient creates the public information used for encapsulation and protects the private material needed for decapsulation.",
					"Authenticate the intended public key as required. The encapsulating party must know that it is establishing a secret for the right recipient or handshake context.",
					"Encapsulate. The sender runs ML-KEM with the public key and the required randomness to produce a shared secret and encapsulation ciphertext.",
					"Decapsulate. The recipient processes that ciphertext with its private key according to ML-KEM's validation and decapsulation rules.",
					"Derive application keys. The surrounding protocol uses the shared material, relevant context, and any additional contributions to produce the keys required for protected communication.",
				],
				after: [
					"The ciphertext can cross a public channel. Its format and failure handling are security-relevant. Implementations must follow the specified checks and rejection behavior rather than expose extra details about internal validation through custom responses.",
					"A protocol may use ML-KEM alone as its public-key establishment component or combine its contribution with a traditional mechanism in a specified hybrid construction. X25519MLKEM768 is a concrete TLS example that combines X25519 with ML-KEM-768.",
					"The complete key schedule determines how component secrets become usable traffic keys. Authentication also remains a separate function: a connection can improve resistance to future decryption while still using a classical signature to authenticate a peer.",
					"The parameter set's security category does not summarize the entire system. Endpoint compromise, exposed secrets, unsuitable randomness, incorrect protocol negotiation, or a vulnerable recovery path can undermine data protection without defeating ML-KEM mathematically.",
				],
			},
			{
				heading: "Why does ML-KEM matter?",
				paragraphs: [
					"ML-KEM provides a standardized post-quantum building block for establishing secrets. It helps organizations replace public-key dependencies whose mathematical assumptions are threatened by a sufficiently capable quantum computer.",
					"Its confidentiality role is particularly relevant to harvest-now-decrypt-later attacks. An adversary may retain encrypted information and the public exchange material needed for a later attack. Protecting newly established secrets can reduce that exposure under the deployed construction's assumptions.",
					"The benefit depends on where it is used. Upgrading a web connection does not replace an RSA-protected archive key, an application signature, or a recovery system elsewhere. Those paths require their own inventory and migration.",
					"ML-KEM does not prove human presence, verify biometrics, or grant account permissions. It can support the confidentiality layer around an identity service while enrollment, authentication policy, authorization, and recovery remain separate functions.",
					"It also does not guarantee forward secrecy by name. Key lifetimes, session binding, additional mechanisms, and deletion rules determine which later compromises can expose earlier sessions. Security descriptions should state both the mechanism and the property the complete protocol provides.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Hybrid TLS: supported endpoints negotiate a construction such as X25519MLKEM768, combining a traditional elliptic-curve contribution with an ML-KEM contribution under the protocol's specified rules.",
					"Sensitive service connections: organizations can incorporate supported ML-KEM-based establishment into connection profiles while testing authentication, interoperability, packet sizes, and operational behavior.",
					"Encrypted application formats: a reviewed design can use ML-KEM as part of establishing the secret material needed to protect a content key or message. Recipient authentication and derivation remain explicit requirements.",
					"Cryptographic migration programs: inventories track ML-KEM parameter sets, implementation versions, hardware support, and dependencies so a replacement is deployed consistently across communicating systems.",
					"For example, a research service upgrades a client-to-server connection to hybrid establishment. The change protects the new exchange under that construction's assumptions, but an old encrypted export already copied by an adversary retains its original protection.",
					"Another example is a bank deploying ML-KEM-based establishment while continuing to accept classical signatures on application assertions. The two layers serve different purposes, and completing one does not settle the other.",
					"A useful implementation record therefore identifies the parameter set, protocol profile, key lifetime, authentication method, derivation rules, and handling of older stored material. That record makes a post-quantum claim specific and reviewable.",
				],
			},
		],
		related: ["Key Encapsulation Mechanism (KEM)", "Post-Quantum Cryptography (PQC)", "Hybrid Key Establishment", "X25519MLKEM768", "Elliptic-Curve Diffie–Hellman (ECDH)", "ML-DSA", "Harvest Now, Decrypt Later", "Crypto Agility"],
		references: ["NIST FIPS 203 ML-KEM", "NIST SP 800-227 KEM use", "RFC 10024 hybrid TLS groups", "NIST IR 8547 transition"],
	},
	{
		id: "phishing",
		term: "Phishing",
		aliases: [
		],
		title: "What Is Phishing? Attacks and Prevention | HumanAuthn",
		description: "Learn what phishing is, how attackers steal credentials, and how authentication controls help protect accounts from deceptive login requests.",
		topic: "Authentication and Threat Protection",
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
		topic: "Authentication and Threat Protection",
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
		topic: "Cryptography and Security",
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
		related: ["Cryptographic Key", "Public-Key Cryptography", "Digital Signature", "TLS"],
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
		topic: "Authentication and Threat Protection",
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
		topic: "Authentication and Threat Protection",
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
					"They establish secret material under the selected handshake mode. A typical TLS 1.3 public-key handshake uses ephemeral Diffie–Hellman key agreement.",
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
					"Ephemeral Diffie–Hellman mechanisms are a common way to support this property. They establish shared secrets without transporting those secrets directly under a static authentication key.",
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
	{
		id: "diffie-hellman-key-exchange",
		term: "Diffie–Hellman Key Exchange",
		aliases: ["Diffie-Hellman", "Diffie-Hellman Key Exchange", "Diffie–Hellman"],
		title: "What Is Diffie–Hellman Key Exchange? | HumanAuthn",
		description:
			"Learn how Diffie–Hellman establishes a shared secret, why authentication is essential, and how ephemeral keys support forward secrecy in secure connections.",
		topic: "Cryptography and Security",
		definition:
			"Diffie–Hellman key exchange is a method that lets two parties establish shared secret material over a public channel without transmitting that secret directly.",
		sections: [
			{
				heading: "What is Diffie–Hellman key exchange?",
				paragraphs: [
					"Two communicating systems need encryption keys before they can protect their conversation. Diffie–Hellman provides a way to establish secret material even when an observer can see the messages exchanged during setup. Each participant combines its own private information with public information received from the other.",
					"The original construction operates in a mathematical group associated with a finite field. Elliptic-curve Diffie–Hellman, or ECDH, applies a related approach using elliptic-curve groups. These are forms of key agreement, with different parameter choices and implementation requirements.",
					"Key agreement is different from encrypting a message for a recipient. Diffie–Hellman does not, by itself, encrypt the application's files or prove the identity of either participant. A complete protocol connects the agreed secret to authentication, key derivation, and a symmetric encryption scheme.",
					"The security problem differs from the integer factorization problem relevant to RSA. An RSA-specific factoring breakthrough therefore does not automatically defeat Diffie–Hellman. A sufficiently capable quantum computer would pose a broader threat because known quantum algorithms also address the relevant discrete-logarithm problems.",
				],
			},
			{
				heading: "How does Diffie–Hellman key exchange work?",
				steps: [
					"Agree on approved parameters. Both parties use the same supported mathematical group and the protocol rules associated with it.",
					"Generate private values. Each party creates suitable secret material and computes a corresponding public value. Fresh session-specific values are called ephemeral values.",
					"Exchange public values. The values can cross an observable network. The protocol must validate them according to the selected construction.",
					"Calculate shared secret material. Each party combines its private value with the other party's public value. Correct execution produces matching secret material.",
					"Derive usable keys. A key-derivation function incorporates the shared material and relevant protocol context to generate keys for the intended operations.",
					"Authenticate and confirm the exchange. The surrounding protocol checks identities, binds the exchange to the session, and establishes that the participants obtained the expected keys.",
				],
				after: [
					"An unauthenticated exchange is vulnerable to an active intermediary. The intermediary can establish one secret with each participant and relay traffic between them. Certificates, signatures, pre-shared secrets, or another appropriate authentication method are needed to prevent that substitution under the protocol's threat model.",
					"Ephemeral Diffie–Hellman can support forward secrecy when session secrets are independent of long-term authentication keys and are erased appropriately. Reusing a static private value changes the compromise analysis. The label Diffie–Hellman alone does not establish which property a deployment provides.",
					"The calculated secret should not simply be treated as a ready-made application key. Key derivation separates uses, binds context, and produces the required key lengths. Implementations must also protect private calculations against side-channel leakage and follow validation requirements for the chosen group.",
				],
			},
			{
				heading: "Why does Diffie–Hellman key exchange matter?",
				paragraphs: [
					"Diffie–Hellman helps explain how modern secure connections can use an RSA certificate without using RSA to transport their session secrets. A server can authenticate an ephemeral exchange with a signature while the exchange supplies the independent material used to derive traffic keys.",
					"If the server's RSA authentication key is recovered later, that compromise can enable impersonation where the key remains trusted. It does not, by itself, reconstruct the erased secrets from earlier authenticated ephemeral exchanges. This distinction is central to evaluating historical traffic exposure.",
					"Forward secrecy remains conditional on the key-agreement mechanism staying secure against the attacker in question. An adversary with a future capability to solve the recorded exchange's mathematical problem may recover its secret without ever stealing the authentication key.",
					"Deployment also matters. Weak parameters, repeated private values, missing peer authentication, or faulty validation can defeat the intended protection. Selecting an algorithm family is only one part of implementing a secure connection.",
					"Migration planning must identify both the authentication algorithm and the key-establishment mechanism. Replacing an RSA certificate does not automatically make classical Diffie–Hellman resistant to future quantum attacks. Those dependencies require separate assessment.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Secure web connections: TLS can use ephemeral Diffie–Hellman mechanisms to establish secret material before protecting application traffic with authenticated symmetric encryption. The exact behavior depends on the protocol version and negotiated handshake.",
					"Remote access: supported SSH and VPN configurations use key agreement as part of establishing protected channels. Administrators must inspect the negotiated group and authentication method rather than infer security from the product category.",
					"Messaging: a messaging protocol may use Diffie–Hellman operations during session setup or later key updates. Its handling of stored keys, offline participants, and compromise recovery determines the resulting guarantees.",
					"Hybrid migration: a protocol can combine a classical Diffie–Hellman contribution with a post-quantum contribution using a specified combiner. The combination must preserve the intended security even if one underlying contribution becomes vulnerable.",
					"For example, a bank's website authenticates an ephemeral key exchange using an RSA signing key. A later RSA-specific compromise creates a trust problem for future connections, while previously recorded sessions require a separate analysis of the exchange and retained secrets.",
					"A useful inventory therefore records the group, whether keys are ephemeral or static, how peers authenticate, which derivation function is used, and where secrets persist. These details explain considerably more than a statement that a service uses encryption.",
				],
			},
		],
		related: ["Elliptic-Curve Diffie–Hellman (ECDH)", "Transport Layer Security (TLS)", "Forward Secrecy", "RSA Encryption", "Hybrid Key Establishment", "Post-Quantum Cryptography (PQC)"],
		references: ["NIST SP 800-56A key agreement", "RFC 7748 elliptic-curve agreement", "RFC 8446 TLS 1.3", "RFC 5869 key derivation"],
	},
	{
		id: "elliptic-curve-cryptography",
		term: "Elliptic-Curve Cryptography",
		aliases: ["ECC", "Elliptic-Curve Cryptography (ECC)"],
		title: "What Is Elliptic-Curve Cryptography? | HumanAuthn",
		description:
			"Understand elliptic-curve cryptography, its key-agreement and signature applications, and why an RSA-specific break differs from a broader quantum threat.",
		topic: "Cryptography and Security",
		definition:
			"Elliptic-curve cryptography (ECC) is a family of public-key techniques that use mathematical operations on elliptic-curve groups for applications such as key agreement and digital signatures.",
		sections: [
			{
				heading: "What is elliptic-curve cryptography?",
				paragraphs: [
					"ECC describes a mathematical family, rather than a single encryption algorithm. Different constructions use elliptic-curve operations to solve different problems. ECDH establishes shared secret material; ECDSA and EdDSA create and verify digital signatures. Their roles should remain distinct in product descriptions.",
					"An elliptic-curve construction specifies a curve, a finite field, group parameters, and rules for representing and processing values. These choices define the environment in which the cryptographic operations take place. A curve name alone does not identify the complete protocol or application.",
					"The familiar geometric drawings of curves are explanatory illustrations. Deployed cryptography works with discrete mathematical values, not measurements of a continuous drawing. Its security depends on computational problems and carefully specified operations.",
					"Examples include P-256, also called secp256r1, and secp256k1. They are different curves despite both names containing 256. X25519 is a specific key-agreement function associated with Curve25519, while Ed25519 is a signature scheme using an Edwards-curve construction. Similar names do not make these mechanisms interchangeable.",
				],
			},
			{
				heading: "How does elliptic-curve cryptography work?",
				steps: [
					"Select a complete construction. The application chooses a supported scheme, suitable parameters, encoding rules, and a protocol profile for its purpose.",
					"Generate private material. A secure implementation creates the secret information required by that scheme and derives the corresponding public information.",
					"Perform group operations. A central operation, scalar multiplication, combines a scalar with a curve point. Computing the forward operation is efficient for legitimate participants.",
					"Use the result in the selected scheme. Key agreement combines private and peer public information; a signature scheme processes a message under its signing and verification rules.",
					"Validate and protect the implementation. Systems enforce the scheme's input checks, encoding requirements, randomness or nonce rules, and resistance to observable leakage.",
				],
				after: [
					"For suitable parameters, recovering a private scalar from the corresponding public point is believed to be computationally difficult for classical attackers. This is an elliptic-curve discrete-logarithm problem. Its relationship to security depends on the actual scheme and assumptions, not merely on using a curve.",
					"ECC often provides a given classical security level with shorter public-key representations than RSA. That comparison concerns security strength under specific attack models. A 256-bit elliptic-curve parameter is not equivalent to 256 bits of classical security, and exported key files contain additional structure.",
					"Implementation details remain decisive. Reusing a nonce in a vulnerable signing construction, accepting unsuitable inputs, or leaking information through timing can expose a key without solving the general mathematical problem. Reviewed libraries and protocol-specific validation are therefore essential.",
					"Keys should be used only for the operations and contexts intended by the protocol. Reusing one private value across unrelated signature, authentication, and key-agreement systems can introduce relationships that a design's original security analysis did not cover.",
				],
			},
			{
				heading: "Why does elliptic-curve cryptography matter?",
				paragraphs: [
					"ECC underpins many forms of authentication and secure communication. Its efficiency makes it useful in browsers, mobile devices, authentication hardware, and constrained equipment. The public-key scheme still needs trusted key distribution and appropriate application permissions.",
					"ECC also sets an important boundary around an RSA-specific incident. Factoring an RSA modulus does not automatically recover an elliptic-curve private key. An application using ECC for its credential signature can therefore have a different direct exposure from one using an affected RSA key.",
					"That boundary does not make every surrounding component independent of RSA. Certificate chains, software updates, server authentication, recovery systems, or partner integrations may introduce additional cryptographic dependencies around an ECC-based feature.",
					"ECC is not generally considered post-quantum cryptography. A sufficiently capable quantum computer running an appropriate algorithm could threaten its discrete-logarithm assumptions. Moving from RSA to an elliptic-curve scheme changes the classical design without completing a post-quantum migration.",
					"A claim about an identity system should therefore identify the operation and algorithm involved. Verifying possession of an elliptic-curve private key does not, on its own, prove a person's identity, physical presence, or informed approval of a transaction.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Connection setup: ECDH and ephemeral ECDH can establish shared material within secure-channel protocols. A separate authentication mechanism connects that exchange to the intended participants.",
					"Authentication credentials: supported WebAuthn credentials can use elliptic-curve signatures. The relying party must verify the actual credential algorithm and the protocol's challenge, origin, and relying-party checks.",
					"Digital signatures: organizations use supported ECC signature schemes for certificates, application messages, or signed software. Verification still requires the right public key, algorithm, and trust policy.",
					"Digital assets: some networks use curves such as secp256k1 for transaction signatures. The curve, signature scheme, address format, and network's verification rules are separate components of the overall system.",
					"For example, an application uses an ECDSA P-256 credential while its web server presents an RSA certificate. An RSA-specific break could affect the server's accepted authentication key without directly deriving the user's ECDSA private key. Reviewing only the credential would miss the server-side dependency.",
					"Another service might combine X25519 with ML-KEM for connection key establishment while retaining a classical signature for server authentication. That combination can improve one security property while leaving another migration task outstanding.",
					"The useful description is therefore specific: which curve, which scheme, which protocol, and which role? That vocabulary makes security comparisons and replacement plans much more accurate than treating ECC as one universal feature.",
				],
			},
		],
		related: ["Elliptic-Curve Diffie–Hellman (ECDH)", "Elliptic Curve Digital Signature Algorithm (ECDSA)", "Edwards-Curve Digital Signature Algorithm (EdDSA)", "Public-Key Cryptography", "RSA-2048", "Post-Quantum Cryptography (PQC)", "Passkey"],
		references: ["NIST SP 800-56A elliptic-curve schemes", "RFC 7748 elliptic curves", "RFC 8032 EdDSA", "SEC 2 domain parameters"],
	},
	{
		id: "ecdh",
		term: "Elliptic-Curve Diffie–Hellman",
		aliases: ["ECDH", "Elliptic-Curve Diffie–Hellman (ECDH)", "Elliptic-Curve Diffie-Hellman (ECDH)"],
		title: "What Is ECDH? Elliptic-Curve Key Agreement | HumanAuthn",
		description:
			"Learn how ECDH establishes shared secrets, how X25519 fits into the family, and why authentication, ephemeral keys, and key derivation remain essential.",
		topic: "Cryptography and Security",
		definition:
			"Elliptic-curve Diffie–Hellman (ECDH) is a public-key agreement method that uses elliptic-curve operations to let two parties derive matching shared secret material.",
		sections: [
			{
				heading: "What is ECDH?",
				paragraphs: [
					"ECDH applies the Diffie–Hellman approach within an elliptic-curve group. Each participant has private information and corresponding public information. Combining the private value with the other participant's public value produces material from which the protocol can derive shared keys.",
					"ECDH is a key-agreement mechanism. It does not directly encrypt a database, sign a document, or establish a human identity. Applications combine it with authentication and symmetric encryption to create the security behavior users experience.",
					"ECDHE usually denotes ephemeral elliptic-curve Diffie–Hellman. The additional letter highlights the use of temporary key material for the exchange. Static ECDH uses longer-lived key material and therefore has a different compromise analysis.",
					"X25519 is a concrete key-agreement function specified in RFC 7748. It is widely relevant when explaining modern elliptic-curve exchanges, but it should not be described as an ECDSA signature algorithm. Ed25519 is also different: it is a signature scheme rather than a name for X25519 key agreement.",
				],
			},
			{
				heading: "How does ECDH work?",
				steps: [
					"Choose compatible parameters. Both endpoints support the selected curve-based mechanism, representations, and the protocol rules surrounding the exchange.",
					"Generate private and public information. Each endpoint creates suitable private material and computes the corresponding public share. An ephemeral exchange generates new material for the intended session.",
					"Exchange the public shares. A public share is designed to be transmitted. The receiver processes it using the validation requirements of the selected construction.",
					"Compute shared material. Each endpoint combines its own private information with the peer's public share. Properly formed exchanges yield a common secret value.",
					"Apply key derivation. The protocol binds that value to the exchange context and derives separate keys for their intended directions and uses.",
					"Authenticate the session and retire secrets. The protocol verifies the intended peer, confirms relevant handshake information, and erases material that should not survive the session.",
				],
				after: [
					"The public shares alone should not allow a classical observer to calculate the shared secret under the construction's assumptions. Private values must still remain protected, and implementations must follow the selected mechanism's handling of unsuitable inputs and exceptional results.",
					"Authentication is essential against active substitution. Without it, an intermediary may negotiate separate secrets with the two endpoints. A signature over the exchange, a trusted pre-shared secret, or another appropriate protocol mechanism supplies the missing binding.",
					"An ephemeral exchange can support forward secrecy when earlier session keys cannot be reconstructed solely from a later-compromised long-term authentication key. That claim depends on appropriate independence, deletion, and continued security of the exchange. Merely generating a temporary value does not prove the complete property.",
					"A protocol may also combine ECDH with a post-quantum contribution. The combined secret must be produced by a specified construction that handles both contributions, transcript context, negotiation, and failure behavior. Adding two algorithm names to configuration is insufficient.",
				],
			},
			{
				heading: "Why does ECDH matter?",
				paragraphs: [
					"ECDH explains why a certificate's public-key algorithm and a connection's key-establishment algorithm can differ. An RSA signing key can authenticate a session that derives its secrets through an ephemeral elliptic-curve exchange.",
					"A later RSA-specific compromise can permit impersonation where that signing key is still accepted. It does not directly solve the separate elliptic-curve exchange recorded in an earlier session. This distinction prevents overstating which historical communications become readable.",
					"ECDH also defines a limit to that reassurance. A sufficiently capable quantum attacker could threaten the elliptic-curve mathematical problem itself. Recorded public shares may then become relevant to future decryption even when the protocol provided forward secrecy against authentication-key compromise.",
					"For migration, the key question is what establishes confidentiality. Replacing an RSA certificate with an elliptic-curve certificate does not turn classical ECDH into post-quantum key establishment. Likewise, protecting key establishment does not automatically replace every vulnerable authentication signature.",
					"For identity and recovery products, ECDH should be described as one cryptographic operation within a larger design. It cannot establish liveness, account ownership, authorization, or the security of a recovery process on its own.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"TLS handshakes: supported TLS configurations use ephemeral elliptic-curve exchanges to establish traffic secrets. The handshake's authentication and validation rules remain part of the security boundary.",
					"Protected messaging: a protocol may use elliptic-curve exchanges to create or update conversation keys. Its complete specification determines what happens when a device, stored key, or participant is compromised.",
					"Remote access: SSH and VPN deployments can negotiate elliptic-curve key agreement. The administrator should inspect the actual negotiated mechanisms and peer trust configuration.",
					"Hybrid TLS: X25519MLKEM768 combines an X25519 exchange with ML-KEM-768 within a specified TLS construction. It is a combined key-establishment mechanism, not the name of a post-quantum signature.",
					"For example, a cloud application retains encrypted network captures for troubleshooting. Its assessment should determine whether the sessions used ephemeral ECDH, whether session-key logs were retained, and what future attacker capability is assumed. Those questions distinguish authentication-key exposure from direct recovery of session secrets.",
					"A practical inventory records the mechanism, curve or group, ephemeral or static use, authentication method, derivation function, and retention of secrets. That information supports both incident response and a planned transition to suitable post-quantum protection.",
				],
			},
		],
		related: ["Diffie–Hellman Key Exchange", "Elliptic-Curve Cryptography (ECC)", "Forward Secrecy", "Transport Layer Security (TLS)", "Hybrid Key Establishment", "ML-KEM", "Harvest Now, Decrypt Later"],
		references: ["RFC 7748 X25519 and X448", "NIST SP 800-56A agreement schemes", "RFC 8446 TLS handshake", "RFC 10024 hybrid groups"],
	},
	{
		id: "ecdsa",
		term: "Elliptic Curve Digital Signature Algorithm",
		aliases: ["ECDSA", "Elliptic Curve Digital Signature Algorithm (ECDSA)"],
		title: "What Is ECDSA? Digital Signatures Explained | HumanAuthn",
		description:
			"Learn how ECDSA creates digital signatures, why nonce handling matters, and how P-256 and secp256k1 differ from RSA and post-quantum signature algorithms.",
		topic: "Cryptography and Security",
		definition:
			"The Elliptic Curve Digital Signature Algorithm (ECDSA) is a public-key signature scheme that uses elliptic-curve mathematics to support verification of a message's integrity and its association with a signing key.",
		sections: [
			{
				heading: "What is ECDSA?",
				paragraphs: [
					"ECDSA lets the holder of a private key create a signature that other systems can check using the corresponding public key. Verification determines whether the signature is valid for the specified message and key under the scheme's rules.",
					"A digital signature does not conceal the message. It can support authentication of a signer when the verifier has a trusted association between the public key and the intended identity. The signature alone does not establish whether a human understood or approved the signed action.",
					"ECDSA is used with particular elliptic-curve parameters. P-256 and secp256k1 are relevant examples, but they are different curves with different parameter definitions. An implementation must agree on the curve, hash processing, signature encoding, and application context.",
					"ECDSA should also be distinguished from ECDH. Both belong to elliptic-curve cryptography, but ECDH establishes shared secret material and ECDSA signs messages. A product can use both mechanisms for separate operations without making their keys or outputs interchangeable.",
				],
			},
			{
				heading: "How does ECDSA work?",
				steps: [
					"Generate a signing key pair. The private key remains protected; the corresponding public key is made available through a trusted distribution method.",
					"Prepare the message. The application defines exactly which bytes are signed, and the scheme processes a cryptographic hash under the selected parameters.",
					"Generate the per-message secret. Signing uses a value often called a nonce. It must satisfy the scheme's requirements and remain protected from disclosure.",
					"Calculate the signature. The signing operation combines the message representation, private key, and per-message secret to produce the signature values commonly represented as r and s.",
					"Verify the result. The recipient checks the signature's representation and required ranges, then applies the ECDSA verification calculation using the message and public key.",
					"Apply application policy. A valid mathematical signature is accepted only when the signer, algorithm, message context, freshness, and permissions satisfy the application's rules.",
				],
				after: [
					"Nonce handling is particularly sensitive. Reusing the same vulnerable per-message secret across different messages, exposing it, or producing biased values can reveal the private signing key. A key can fail through this path without anyone solving the general elliptic-curve discrete-logarithm problem.",
					"Deterministic ECDSA methods can derive the per-message value from protected signing inputs under a specified construction, reducing reliance on fresh randomness during signing. They still require correct implementation and protection against faults and side channels. Deterministic does not mean public or predictable to an attacker.",
					"Signature representation and message encoding also matter. Two applications may serialize the same apparent business object differently. Protocols therefore define the exact signed representation and validation rules rather than relying on how a message looks on screen.",
					"A verifier must use the intended algorithm and public key. Accepting a key supplied by an untrusted party or confusing one signature format with another can defeat application authentication while the ECDSA calculation itself remains sound.",
				],
			},
			{
				heading: "Why does ECDSA matter?",
				paragraphs: [
					"ECDSA supports compact public-key signatures in many authentication and transaction systems. Its role is to make unauthorized message changes or signatures detectable under the stated cryptographic and trust assumptions.",
					"For an RSA-specific incident, an ECDSA credential has a different mathematical dependency. Recovering RSA private keys through factorization does not directly recover an ECDSA signing key. That separation is useful, but the surrounding service may still rely on RSA elsewhere.",
					"For example, account recovery, certificate trust, identity-provider tokens, or signed software may introduce other algorithms. An application should map those dependencies before claiming that one ECDSA-based feature makes the complete system unaffected.",
					"ECDSA is also vulnerable in principle to a sufficiently capable quantum attack on its elliptic-curve assumptions. It is a classical public-key signature scheme, not a post-quantum alternative to RSA. A transition may require a different signature family rather than simply a larger curve.",
					"Cryptographic signing and person verification answer different questions. Protecting or regenerating a private key through a biometric process can change key handling, but does not change the mathematical security assumption of the ECDSA signature that the verifier accepts.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Web authentication: many WebAuthn credentials use ES256 (ECDSA P-256); others use EdDSA or RSA (RS256). The relying party should check the credential's algorithm, and must also enforce challenge, origin, relying-party identifier, and other applicable protocol checks.",
					"Application messages: a service signs a defined request, response, or token representation. The recipient validates the signature and then checks issuer, audience, expiration, and authorization as required by the application.",
					"Digital assets: some transaction systems use ECDSA with secp256k1. A signature authorizes an operation only through that network's transaction format and verification rules; the curve name does not define the entire asset system.",
					"Certificates and software: supported ecosystems can use ECDSA signatures for authentication or integrity. Every verifier and dependent device must support the selected profile before a migration is complete.",
					"For example, an employee authenticates with an ECDSA credential while a separate identity provider signs access assertions using RSA. A weakness in the provider's RSA layer can create a different route to impersonation even though the employee's credential remains mathematically intact.",
					"A useful review records the curve, hash, signature format, signer identity, nonce-generation method, key protection, and accepted application context. These details make the security claim testable and identify what must change during an algorithm migration.",
				],
			},
		],
		related: ["Elliptic-Curve Cryptography (ECC)", "Digital Signature", "Public Key", "Hash Function", "Edwards-Curve Digital Signature Algorithm (EdDSA)", "WebAuthn", "Post-Quantum Cryptography (PQC)"],
		references: ["NIST FIPS 186-5 signatures", "RFC 6979 deterministic signing", "SEC 2 curve parameters", "W3C WebAuthn"],
	},
	{
		id: "eddsa",
		term: "Edwards-Curve Digital Signature Algorithm",
		aliases: ["EdDSA", "Edwards-Curve Digital Signature Algorithm (EdDSA)"],
		title: "What Is EdDSA? Ed25519 Signatures Explained | HumanAuthn",
		description:
			"Understand EdDSA signatures, the role of Ed25519, deterministic signing, and why signature verification still depends on trusted keys and application rules.",
		topic: "Cryptography and Security",
		definition:
			"The Edwards-Curve Digital Signature Algorithm (EdDSA) is a family of elliptic-curve signature schemes, including Ed25519 and Ed448, for creating and verifying digital signatures.",
		sections: [
			{
				heading: "What is EdDSA?",
				paragraphs: [
					"EdDSA allows a private-key holder to sign a message and a recipient to verify the signature with the corresponding public key. The signature supports checking integrity and the message's association with that signing key under the scheme's assumptions.",
					"RFC 8032 describes EdDSA instances using Edwards-curve constructions. Ed25519 and Ed448 are specific schemes within the family. They should not be treated as interchangeable labels, because their parameters, encodings, and processing rules differ.",
					"Ed25519 is a signature scheme. X25519, despite its related name and mathematical background, is a key-agreement function. An application using one does not automatically use the other, and keys should not be converted or reused across roles without a design that explicitly supports that operation.",
					"EdDSA also differs from ECDSA. Both use elliptic-curve mathematics for signatures, but their constructions and signature formats are different. The verifier must know the actual scheme and variant rather than accept a generic claim that a message uses ECC.",
				],
			},
			{
				heading: "How does EdDSA work?",
				steps: [
					"Generate private key material. The implementation creates suitable secret input and derives the public key according to the chosen EdDSA instance.",
					"Select the signing variant. The protocol specifies the instance and any supported context or prehash variant, together with the exact bytes to be signed.",
					"Derive signing values. EdDSA uses protected secret material and message-dependent processing to produce the internal values required for signing.",
					"Produce the signature. The signing algorithm combines its inputs under the selected scheme and outputs an encoded signature for that message.",
					"Verify the signature. The recipient processes the public key, signature, and message under the instance's decoding and mathematical verification rules.",
					"Enforce protocol policy. The application determines whether the trusted signer is authorized for this message, audience, purpose, and time.",
				],
				after: [
					"EdDSA's usual deterministic signing approach reduces dependence on generating a new random nonce for every signature. The private inputs still require protection, and key generation still needs suitable randomness. A deterministic signature construction does not make all implementation failures harmless.",
					"Variants matter when processing messages. Pure Ed25519, context-bearing variants, and prehash variants have specified differences. Hashing a message externally and passing the digest into a different variant is not automatically equivalent to using the defined prehash scheme.",
					"Implementations must follow the chosen profile's treatment of encoded values and validation. Different permissive parsing behavior can create inconsistent acceptance across systems. Protocols should identify compatible implementations and test relevant edge cases.",
					"Signing the right content is as important as checking the signature. An application needs an unambiguous message representation and domain separation where its protocol requires it. Otherwise a valid signature intended for one context may be accepted in a context the signer did not intend.",
				],
			},
			{
				heading: "Why does EdDSA matter?",
				paragraphs: [
					"EdDSA provides an efficient signature option for authentication, software, and transaction systems that support the relevant instance. Public verification can support distributed trust decisions without sharing the private signing key with every verifier.",
					"It does not provide encryption. An EdDSA signature can accompany a confidential message, but another construction must protect that message's contents. Nor does signature validity establish a person's physical presence or account permissions on its own.",
					"An RSA-specific factoring breakthrough does not directly recover EdDSA private keys. This is a useful distinction when evaluating direct algorithm exposure. It is still necessary to examine certificate chains, account recovery, software distribution, and other dependencies surrounding the signing feature.",
					"EdDSA remains classical elliptic-curve cryptography. A sufficiently capable quantum computer could threaten its underlying mathematical assumptions. Replacing RSA signatures with Ed25519 therefore does not, by itself, complete a post-quantum signature migration.",
					"Operational compatibility matters during replacement. Every signer, verifier, storage format, hardware component, and integration must agree on the accepted algorithm and representation. A new key type is useful only when the complete verification path handles it correctly.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Remote access: supported SSH deployments use Ed25519 signatures for host or user authentication. Their trust decisions also depend on the accepted host key, authorized user keys, and server access policies.",
					"Signed application data: a service can use an EdDSA instance to sign a defined message or token format. The recipient must check both the signature and the application-specific claims.",
					"Software integrity: an update or release system can use supported EdDSA signatures to associate artifacts with a trusted publisher. Version policy and protection against rollback remain separate requirements.",
					"Transaction networks: some digital-asset systems use Ed25519-based signatures. Their key formats, address representations, and transaction semantics must be evaluated through the network's actual specification.",
					"For example, a developer signs a release manifest using Ed25519. A customer verifies the manifest against an already trusted public key and checks the downloaded file against the signed information. The signature supplies an integrity and origin check; the customer still needs policy for which releases to install.",
					"A migration review should record the exact instance and variant, key distribution method, message format, supported verifier versions, and recovery path. These details prevent a family name from concealing incompatible or incomplete deployments.",
					"Where an identity product uses EdDSA, its documentation should identify that signing role separately from enrollment, biometric checks, liveness, authorization, and key recovery. Those functions can complement a signature without being properties of EdDSA itself.",
				],
			},
		],
		related: ["Elliptic-Curve Cryptography (ECC)", "Digital Signature", "Elliptic Curve Digital Signature Algorithm (ECDSA)", "Public Key", "Hash Function", "ML-DSA", "Post-Quantum Cryptography (PQC)"],
		references: ["RFC 8032 EdDSA instances", "NIST FIPS 186-5 signature standard", "RFC 8709 Ed25519 in SSH"],
	},
	{
		id: "chacha20-poly1305",
		term: "ChaCha20-Poly1305",
		aliases: [],
		title: "What Is ChaCha20-Poly1305? AEAD Explained | HumanAuthn",
		description:
			"Learn how ChaCha20-Poly1305 combines encryption and authentication, where it is used, and why nonce handling and key establishment remain essential.",
		topic: "Cryptography and Security",
		definition:
			"ChaCha20-Poly1305 is an authenticated-encryption construction that combines the ChaCha20 stream cipher with the Poly1305 authenticator to protect confidentiality and detect unauthorized modification.",
		sections: [
			{
				heading: "What is ChaCha20-Poly1305?",
				paragraphs: [
					"The combined construction provides authenticated encryption with associated data, often shortened to AEAD. It encrypts a plaintext and produces an authentication tag. It can also authenticate selected information that remains unencrypted, such as protocol headers.",
					"ChaCha20 supplies the encryption component. Poly1305 supplies a message-authentication component. Their specified combination is the security construction; using either algorithm's name alone does not describe every rule needed to protect a message.",
					"The IETF construction in RFC 8439 uses a 256-bit secret key, a 96-bit nonce, and a 128-bit authentication tag. These quantities have different purposes. The nonce is not a second secret key, and the tag is not a public-key digital signature.",
					"ChaCha20-Poly1305 is symmetric cryptography. The authorized endpoints need the relevant shared secret-key capability. Another mechanism must establish or distribute that key and, where needed, authenticate the participants before application data is exchanged.",
				],
			},
			{
				heading: "How does ChaCha20-Poly1305 work?",
				steps: [
					"Establish a secret key. The surrounding protocol generates, derives, or securely distributes the key needed for the selected connection or data object.",
					"Assign a nonce. The implementation follows the construction's rules to prevent reuse under the same key. The nonce can accompany the ciphertext.",
					"Encrypt the plaintext. ChaCha20 generates a keystream from the key, nonce, and counters; the construction combines that keystream with the message to create ciphertext.",
					"Authenticate the protected information. The specified construction derives the one-time authentication material and computes a Poly1305 tag over its defined representation of associated data and ciphertext.",
					"Send or store the result. The recipient receives the ciphertext, nonce or information needed to reconstruct it, associated data, and authentication tag.",
					"Validate before accepting the message. The recipient checks the tag and releases the recovered information to the application only under the construction's authentication rules.",
				],
				after: [
					"Nonce reuse under a key can expose relationships between plaintexts and undermine authentication. Systems need a nonce strategy that works across restarts, parallel senders, and restored backups. Random-looking values do not excuse violating the required uniqueness conditions.",
					"Associated data is authenticated but remains readable. Including a record identifier or protocol context can help prevent ciphertext from being accepted in the wrong setting, provided the application defines and verifies that association consistently.",
					"The authentication tag shows consistency with possession of the shared secret under the construction's assumptions. It does not provide the same public verification or signer separation as a digital signature. Any participant holding the relevant shared key may be able to create accepted messages.",
					"Implementations must follow data-volume and counter limits, compare authentication results appropriately, and avoid exposing unauthenticated plaintext as trusted application input. A reviewed protocol or library should supply these details rather than leaving each application to invent its own combination.",
				],
			},
			{
				heading: "Why does ChaCha20-Poly1305 matter?",
				paragraphs: [
					"ChaCha20-Poly1305 gives secure-channel protocols an alternative to AES-based authenticated encryption. Its software implementation characteristics make it useful across diverse processors, including environments without specialized AES acceleration.",
					"The comparison should be made between complete constructions. AES-GCM and ChaCha20-Poly1305 both provide AEAD under their respective assumptions and operating rules. A bare comparison between AES and Poly1305 mixes different kinds of building blocks.",
					"An RSA-specific break does not directly defeat ChaCha20 or Poly1305. However, recovering a usable traffic or data key through an affected key-establishment or key-protection layer can expose the protected content without a separate attack on the symmetric construction.",
					"This distinction matters in TLS. A connection can authenticate with one public-key scheme, establish keys with another mechanism, and encrypt records with ChaCha20-Poly1305. Knowing the record cipher alone does not establish the connection's full exposure.",
					"Likewise, a 256-bit symmetric key does not make an entire service post-quantum secure. Migration must also consider the public-key operations, key derivation, storage, endpoints, and recovery routes that determine who can obtain the secret.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"TLS records: a supported TLS cipher suite can use ChaCha20-Poly1305 after the handshake establishes the required traffic secrets. Certificate validation and handshake security remain necessary.",
					"Protected network protocols: protocols can specify ChaCha20-Poly1305 for confidentiality and integrity while defining their own authentication, key establishment, and sequence-number handling.",
					"Encrypted application data: a reviewed application format can use the construction to protect a message and bind relevant metadata as associated data. It must define how recipients obtain keys and reconstruct nonces.",
					"Mobile and portable software: developers may select an implementation based on supported platforms, interoperability, performance measurements, and the protocol's approved algorithm options.",
					"For example, a client sends a protected request with a record number bound as associated data. An attacker who changes the authenticated record number or ciphertext should cause validation to fail under the construction's assumptions. The server still needs application checks to prevent replay of an otherwise valid request.",
					"A security review therefore asks who controls the key, how nonces remain unique, which metadata is authenticated, what happens on failure, and where plaintext becomes available. These operational details determine whether the chosen construction delivers its intended protection.",
				],
			},
		],
		related: ["Symmetric Encryption", "Advanced Encryption Standard (AES)", "Transport Layer Security (TLS)", "Forward Secrecy", "Digital Signature", "Hybrid Key Establishment"],
		references: ["RFC 8439 ChaCha20 and Poly1305", "RFC 8446 TLS cipher suites", "RFC 5116 authenticated encryption interface"],
	},
	{
		id: "sha-256",
		term: "SHA-256",
		aliases: [],
		title: "What Is SHA-256? Hashing and Integrity | HumanAuthn",
		description:
			"Learn what SHA-256 produces, how hashing supports integrity and signatures, and why a hash is different from encryption, a password hash, or proof of origin.",
		topic: "Cryptography and Security",
		definition:
			"SHA-256 is a cryptographic hash function in the SHA-2 family that maps an input to a fixed 256-bit digest for uses such as integrity checking and cryptographic constructions.",
		sections: [
			{
				heading: "What is SHA-256?",
				paragraphs: [
					"A hash function takes input bytes and produces a digest. SHA-256 always produces 256 bits of output regardless of the input's ordinary length. A hexadecimal representation of that digest contains 64 characters, because each hexadecimal character represents four bits.",
					"SHA-256 is specified in the Secure Hash Standard, FIPS 180-4. It belongs to SHA-2, alongside related functions with different output sizes and processing characteristics. It should not be confused with SHA-3, which uses a different construction.",
					"Hashing is not encryption. There is no SHA-256 decryption key that recovers the original input. The same input bytes produce the same digest, making hashing useful for comparisons but also allowing guesses when the input comes from a small or predictable set.",
					"The relevant security goals include resistance to finding an input for a specified digest, a different input matching a given input's digest, or any two distinct inputs with the same digest. These are different problems with different generic attack costs.",
				],
			},
			{
				heading: "How does SHA-256 work?",
				steps: [
					"Define the input bytes. An application decides exactly what representation will be hashed. Differences in encoding, whitespace, or serialization change the input.",
					"Apply specified padding. SHA-256 appends padding and information about the message length so the input can be processed in its defined block structure.",
					"Process message blocks. The algorithm updates an internal state through a fixed sequence of operations using the current block and values derived from it.",
					"Produce the digest. After all blocks are processed, the resulting state supplies the fixed-length 256-bit output.",
					"Use the digest within the application. A system may compare it with a trusted expected value or incorporate it into a specified signature, authentication, or key-derivation construction.",
				],
				after: [
					"A small change in input normally produces a very different-looking digest. That behavior helps make accidental modifications apparent, but appearance alone is not a security test. Implementations should be tested against authoritative vectors and used within the correct construction.",
					"An unkeyed digest does not prove who created a message. An attacker who can replace both a downloaded file and its advertised digest can make the two match. The expected digest therefore needs a trusted distribution path when authenticity matters.",
					"Applications should not invent a message-authentication scheme by casually attaching a secret to a hash input. A specified construction such as HMAC defines how a hash function is used with a secret key. Likewise, signature and derivation standards define their own processing requirements.",
					"For an ideal 256-bit hash, generic classical collision search has a different scale from preimage search: roughly 128-bit versus 256-bit work factors respectively. These are model-based comparisons, not guarantees that every system containing SHA-256 has that overall security strength.",
				],
			},
			{
				heading: "Why does SHA-256 matter?",
				paragraphs: [
					"Hashing lets systems work with compact representations of data when checking integrity, defining identifiers, or constructing signatures. Its usefulness depends on preserving the connection between the digest and the exact data or context the application intends to protect.",
					"A signature scheme may process a message through a hash function before signing its defined representation. If the signing algorithm is compromised, the continued security of the hash does not prevent an attacker from producing signatures accepted under the recovered signing capability.",
					"An RSA-specific break therefore does not directly break SHA-256. It can still defeat an RSA-based signature system that happens to use SHA-256. The hash and signature algorithm protect different parts of that construction.",
					"SHA-256 also should not be described as a suitable password-storage system by itself. Passwords are often guessable, and a fast hash makes repeated guesses efficient. Password storage needs a purpose-built, salted password-hashing or derivation construction with appropriate cost parameters.",
					"Quantum analysis differs between hashing and public-key factorization or discrete logarithms. A claim about RSA becoming vulnerable should not be extended automatically to every hash-based mechanism. Each construction and security goal requires its own assessment.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"File integrity: a recipient computes a file's digest and compares it with an expected value obtained through a trusted channel. A match supports the intended integrity check under the hash's assumptions.",
					"Digital signatures: a specified signature scheme can use SHA-256 as part of message processing. The verifier must validate the complete scheme and trust relationship, rather than check only that a digest matches.",
					"Message authentication: HMAC-SHA-256 combines SHA-256 with a shared secret under a defined construction. It is different from publishing an ordinary SHA-256 digest beside the message.",
					"Key derivation: constructions such as HKDF can use HMAC with SHA-256 to derive purpose-specific key material. They require the correct input assumptions and context binding.",
					"For example, a vendor signs a manifest containing the SHA-256 digest of a software package. The customer verifies the manifest's signature using a trusted publisher key, then hashes the downloaded package and compares the digest. Hashing checks the artifact against the signed information; the signature establishes the intended key-based origin check.",
					"If the publisher's signing key becomes recoverable, the attacker may sign a different manifest containing a perfectly valid digest of malicious software. SHA-256 has not failed in that scenario; the trust attached to the signature has.",
					"A useful review identifies the role of the digest, its trusted reference value, the message encoding, and the surrounding construction. That makes the claim of integrity specific enough to evaluate.",
				],
			},
		],
		related: ["Hash Function", "Digital Signature", "Public-Key Cryptography", "RSA Encryption", "Symmetric Encryption", "SLH-DSA", "Cryptanalysis"],
		references: ["NIST FIPS 180-4 secure hashes", "RFC 2104 HMAC", "RFC 5869 HKDF", "NIST SP 800-63B-4 password verifiers"],
	},
	{
		id: "key-encapsulation-mechanism",
		term: "Key Encapsulation Mechanism",
		aliases: ["KEM", "Key Encapsulation Mechanism (KEM)"],
		title: "What Is a Key Encapsulation Mechanism? | HumanAuthn",
		description:
			"Understand how a KEM establishes a shared secret using key generation, encapsulation, and decapsulation, and how it differs from encryption and signatures.",
		topic: "Cryptography and Security",
		definition:
			"A key-encapsulation mechanism (KEM) is a set of algorithms that lets parties establish shared secret material using a public encapsulation key, an encapsulation ciphertext, and a private decapsulation key.",
		sections: [
			{
				heading: "What is a key-encapsulation mechanism?",
				paragraphs: [
					"A KEM provides a building block for establishing secret material over a public channel. One party creates a key pair and distributes the public encapsulation key. Another party uses that public key to produce a shared secret and a ciphertext that lets the key owner obtain the corresponding secret.",
					"The ciphertext is not an application document encrypted for later reading. It is an output of the encapsulation process. A complete encryption system can use keys derived from the shared secret to protect the actual file, message, or network records.",
					"The generic KEM interface has three operations: key generation, encapsulation, and decapsulation. Particular mechanisms differ in their mathematical assumptions, formats, sizes, security properties, and requirements for handling invalid inputs.",
					"KEM does not mean post-quantum automatically. A KEM can be built from traditional public-key techniques or from post-quantum constructions. ML-KEM is a specific standardized post-quantum KEM; the broader interface does not determine quantum resistance by itself.",
				],
			},
			{
				heading: "How does a key-encapsulation mechanism work?",
				steps: [
					"Generate a key pair. The receiving party creates a public encapsulation key and a private decapsulation key according to the selected mechanism.",
					"Distribute the public key through the protocol. The encapsulating party must obtain the intended key and any relevant authentication information.",
					"Encapsulate. Using the public key and the mechanism's required inputs, the sender obtains shared secret material and an encapsulation ciphertext.",
					"Transmit the ciphertext. It can travel over a public channel, subject to the surrounding protocol's requirements for integrity, context, and authentication.",
					"Decapsulate. The recipient processes the ciphertext with its private decapsulation key to obtain the corresponding secret material under the mechanism's rules.",
					"Derive and use application keys. The protocol applies an appropriate derivation process and uses the resulting keys for encryption or other intended functions.",
				],
				after: [
					"Encapsulation generally creates fresh secret material rather than accepting an arbitrary application-selected message for encryption. This is an important difference from a generic public-key encryption interface, even though the mechanisms are closely related in many designs.",
					"Correct handling of malformed ciphertexts is part of the construction. Implementations must follow the specified checks and failure behavior, avoiding extra information leaks through timing or distinguishable responses. Applications should not replace these rules with informal error handling.",
					"A KEM alone does not authenticate the sender or establish that the recipient's public key belongs to the intended service. An attacker who substitutes a public key can redirect establishment toward itself unless the protocol supplies the required authentication binding.",
					"Key lifetimes also affect security. A long-lived decapsulation key and an ephemeral one have different compromise consequences. Forward secrecy must be established by the complete protocol and its deletion behavior rather than inferred solely from the presence of a KEM.",
				],
			},
			{
				heading: "Why does a key-encapsulation mechanism matter?",
				paragraphs: [
					"The KEM interface separates establishing a small secret from efficiently protecting large amounts of data. It gives protocol designers a structured way to combine public-key establishment with symmetric encryption and key derivation.",
					"That separation helps explain both migration and compromise. If an attacker can recover the relevant established secret through a vulnerable mechanism, the attacker may derive the data key without breaking the symmetric cipher used for the file or session.",
					"For post-quantum planning, identifying the actual KEM and parameter set matters more than identifying the interface alone. A conventional KEM can retain a quantum-vulnerable assumption, while an appropriately integrated post-quantum KEM addresses a different attacker capability.",
					"KEMs also help make hybrid key establishment precise. A protocol can combine secret contributions from different mechanisms using a construction designed for that purpose. Its security depends on the combiner and protocol context, not just the number of algorithms listed.",
					"Authentication, authorization, and recovery remain separate responsibilities. Establishing matching secret material does not prove a human identity, grant application permissions, or determine who can retrieve a backup key later. Those operations must be included in the system review.",
					"RFC 9180 specifies HPKE. In that specification, hybrid means a KEM combined with symmetric encryption. That is different from hybrid key establishment, which combines traditional and post-quantum key-establishment contributions.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Secure channels: a protocol uses a KEM contribution to establish secrets from which it derives traffic keys. The protocol separately defines how peers authenticate and how the handshake is confirmed.",
					"Encrypted objects: a system establishes secret material for a recipient, derives a content-protection key, and encrypts the application data under a specified symmetric construction.",
					"Hybrid migration: a deployment combines a traditional key-establishment contribution with a post-quantum KEM contribution. It must test both interoperability and the security of negotiation and fallback.",
					"Cryptographic APIs: a library exposes key generation, encapsulation, and decapsulation as distinct operations. Callers must still follow the mechanism's parameter and key-handling requirements.",
					"For example, a client obtains an authenticated server encapsulation key, encapsulates a secret, and sends the resulting ciphertext. The server decapsulates, and the protocol derives the appropriate application keys. The ciphertext crosses the network; the shared secret is not transmitted as a plaintext key.",
					"If the client accepts an attacker's substituted public key, a correct encapsulation calculation will establish a secret with the wrong recipient. This example shows why mathematical correctness and peer authentication must be evaluated together.",
					"An inventory should therefore record the mechanism, parameter set, public-key trust path, private-key lifetime, derivation rules, ciphertext handling, and supported protocol profile. These details determine what a future algorithm replacement actually requires.",
				],
			},
		],
		related: ["ML-KEM", "Hybrid Key Establishment", "Post-Quantum Cryptography (PQC)", "Symmetric Encryption", "Public-Key Cryptography", "Forward Secrecy", "Crypto Agility"],
		references: ["NIST SP 800-227 KEM recommendations", "NIST FIPS 203 KEM interface", "RFC 9180 HPKE"],
	},
	{
		id: "ml-dsa",
		term: "ML-DSA",
		aliases: ["Module-Lattice-Based Digital Signature Algorithm"],
		title: "What Is ML-DSA? Post-Quantum Signatures | HumanAuthn",
		description:
			"Learn how ML-DSA creates post-quantum digital signatures, how its parameter sets differ, and what signers and verifiers need for a complete migration.",
		topic: "Cryptography and Security",
		definition:
			"ML-DSA is the Module-Lattice-Based Digital Signature Algorithm standardized in NIST FIPS 204 for signatures designed to resist known classical and quantum attacks.",
		sections: [
			{
				heading: "What is ML-DSA?",
				paragraphs: [
					"ML-DSA is a public-key signature scheme. A signer uses a private key to sign a message, and a verifier uses the corresponding public key to check that signature. The result supports integrity and key-based origin checks under the scheme's assumptions.",
					"The construction is derived from the CRYSTALS-Dilithium submission to NIST's post-quantum standardization process. Implementations should follow the final ML-DSA specification and applicable updates rather than treat every earlier Dilithium implementation as identical.",
					"FIPS 204 specifies ML-DSA-44, ML-DSA-65, and ML-DSA-87. The names identify parameter sets with different security and performance tradeoffs. They do not describe the number of bits in a symmetric key or a universal security score for a product.",
					"ML-DSA signs information; it does not encrypt the information or establish a shared traffic secret. ML-KEM serves a different function. A system may need both a post-quantum signature mechanism and a separate post-quantum key-establishment mechanism.",
				],
			},
			{
				heading: "How does ML-DSA work?",
				steps: [
					"Choose a parameter set and protocol profile. The system specifies the supported algorithm, signature format, message representation, and any required context.",
					"Generate the signing key pair. The private key is protected, while the public key is distributed through a trusted enrollment, certificate, or application configuration process.",
					"Prepare the message under the selected variant. The implementation follows the standard's message-processing and context rules rather than substituting an informal preprocessing step.",
					"Generate a signature. The signer runs the lattice-based signing algorithm with the private material and the required signing inputs.",
					"Verify the signature. The recipient processes the public key, message, signature, and context under the defined validation rules.",
					"Apply trust and authorization policy. The application checks whether this signer is accepted for this operation, audience, time, and message type.",
				],
				after: [
					"The standard supports specified signing behavior, including hedged signing that incorporates additional randomness and a deterministic option. Either approach requires correct implementation and protection of secret material. A claim about randomness handling must identify the actual mode deployed.",
					"ML-DSA's security is connected to module-lattice problems rather than RSA factorization or elliptic-curve discrete logarithms. That different mathematical basis is the reason it belongs in a post-quantum signature migration, not merely its use of a new key format.",
					"The construction includes detailed validation and internal sampling requirements. Timing behavior, fault handling, and secret-key storage remain security concerns. Standardization does not make every library version or device implementation equally trustworthy.",
					"Signature and key representations can be larger than familiar classical alternatives. Systems need to test certificate processing, token limits, network messages, hardware interfaces, storage, and verifier performance. Interoperability is part of the deployment, not an afterthought.",
				],
			},
			{
				heading: "Why does ML-DSA matter?",
				paragraphs: [
					"A practical attack on accepted signing keys can undermine software updates, authentication assertions, certificates, or transactions. ML-DSA supplies a standardized alternative designed for a threat model that includes sufficiently capable quantum attackers.",
					"Replacing signatures requires more than upgrading the signer. Every relevant verifier must recognize the algorithm, understand the representation, obtain the correct public key, and apply an appropriate trust policy. An unsupported verifier can prevent a deployment from working at all.",
					"A transitional system may continue accepting older signatures alongside newer ones. That policy needs careful analysis: accepting either signature can preserve an attacker's route through the weaker option. Requiring multiple signatures is a different construction with its own requirements.",
					"Post-quantum signatures do not prevent all forms of impersonation. Stolen sessions, compromised endpoints, maliciously enrolled keys, or incorrect authorization can bypass the property that the signature algorithm supplies.",
					"For identity products, the distinction between a person and a signing key remains essential. A valid ML-DSA signature can support a key-based statement, while enrollment, liveness, recovery, and transaction intent require additional controls.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Software distribution: a publisher can migrate release signing to an ecosystem that supports ML-DSA. Customers must receive trusted verification keys and compatible update software before relying on the new signatures.",
					"Application assertions: a supported message or token format can use ML-DSA signatures. The recipient still validates issuer, audience, expiration, and authorization according to the application's rules.",
					"Certificate systems: a PKI can introduce supported post-quantum signature profiles. Certificate issuance, path validation, trust stores, and dependent devices must be coordinated.",
					"Long-lived signed records: organizations can assess how signatures will be validated over time, including trusted timestamps, evidence preservation, and future verification policy. A new signature algorithm alone does not define legal effect.",
					"For example, a service signs account assertions using ML-DSA, but a partner still accepts an older RSA-signed assertion from the same trust path. The migration review must examine both accepted routes rather than label the integration complete because one route changed.",
					"Another organization may update all application signers but discover that an embedded device cannot parse the larger signature format. That compatibility gap becomes a deployment dependency requiring an explicit resolution.",
					"An implementation record should identify the parameter set, signing variant, message context, trusted public-key path, accepted fallback rules, and verifier versions. These details make the migration's coverage and remaining risks clear.",
				],
			},
		],
		related: ["Digital Signature", "Post-Quantum Cryptography (PQC)", "SLH-DSA", "ML-KEM", "Public Key Infrastructure (PKI)", "Crypto Agility", "Authentication and Authorization"],
		references: ["NIST FIPS 204 ML-DSA", "NIST IR 8547 signature transition", "NIST crypto agility guidance"],
	},
	{
		id: "slh-dsa",
		term: "SLH-DSA",
		aliases: ["Stateless Hash-Based Digital Signature Algorithm"],
		title: "What Is SLH-DSA? Hash-Based Signatures | HumanAuthn",
		description:
			"Understand SLH-DSA, NIST's stateless hash-based signature standard, its different assumptions from lattice schemes, and the tradeoffs involved in deployment.",
		topic: "Cryptography and Security",
		definition:
			"SLH-DSA is the Stateless Hash-Based Digital Signature Algorithm standardized in NIST FIPS 205, using a hash-based construction designed to resist known classical and quantum attacks.",
		sections: [
			{
				heading: "What is SLH-DSA?",
				paragraphs: [
					"SLH-DSA is a public-key signature scheme derived from SPHINCS+. It lets a private-key holder sign information and a recipient check the signature using the corresponding public key. It supplies an integrity and key-based origin check rather than encryption.",
					"Its construction uses cryptographic hash functions as major building blocks. This gives it a different assumption base from module-lattice schemes such as ML-DSA. The distinction can matter when an organization evaluates algorithm diversity and long-term cryptographic dependencies.",
					"Stateless means the signer does not need to maintain the persistent signature-use counter required by certain stateful hash-based signature schemes. It does not mean the system has no private key, no operational state, or no responsibility to manage keys securely.",
					"FIPS 205 defines multiple parameter sets using SHA-2 or SHAKE-based constructions and different security and performance choices. The s and f variants reflect different tradeoffs in signature size and signing speed. A deployment must select a complete parameter set.",
				],
			},
			{
				heading: "How does SLH-DSA work?",
				steps: [
					"Select the supported parameter set. The application identifies the hash-based construction and the security, signature-size, and performance characteristics it needs.",
					"Generate private material and a public verification key. The implementation creates the secret values required by the construction and protects the resulting private key.",
					"Prepare the message and context. The signer follows the selected variant's rules for message processing, context binding, and required signing inputs.",
					"Build the signature through the specified hash-based structure. The construction combines component signatures and authentication information so a verifier can connect the signed message to the public verification key.",
					"Verify the structure and message binding. The recipient processes the signature under the exact parameter set and confirms consistency with the trusted public key.",
					"Apply application policy. The system checks whether the signer is authorized for the intended operation and whether the signed information is current and acceptable.",
				],
				after: [
					"SLH-DSA combines carefully designed hash-based components rather than simply signing with an ordinary file digest. Hashing a message with SHA-256 does not turn it into an SLH-DSA signature or provide public-key authentication by itself.",
					"The stateless design handles component use through its specified construction instead of requiring an application-maintained one-time-signature counter. Applications must still use the algorithm correctly and protect private material against copying, disclosure, implementation faults, and unauthorized signing.",
					"Randomness and message handling remain part of the standard. Implementers should use reviewed implementations and follow the applicable signing mode and variant. The word stateless should never be used as a shortcut for ignoring these requirements.",
					"Its signature sizes and performance characteristics differ from classical signatures and from ML-DSA. The relevant question is whether the complete verification ecosystem can handle the chosen profile at its expected message volume and latency.",
				],
			},
			{
				heading: "Why does SLH-DSA matter?",
				paragraphs: [
					"SLH-DSA gives post-quantum migration programs a standardized hash-based signature option. Its different mathematical basis can be useful when evaluating dependence on a single family of public-key assumptions.",
					"The tradeoffs need to be assessed honestly. Larger signatures or different signing costs may affect certificates, update packages, communication links, constrained devices, and storage. These are practical engineering considerations rather than proof that one family is universally superior.",
					"The signature mechanism does not establish encrypted-channel confidentiality. A service using SLH-DSA for authentication may still need an appropriate post-quantum key-establishment mechanism to address future decryption of captured traffic.",
					"It also does not establish every meaning of authenticity. A valid signature binds information to an accepted key under the scheme's assumptions. Linking that key to a publisher, institution, device, or person requires enrollment and trust policy.",
					"Algorithm diversity is useful only when implementations and operations are sound. A compromised signing service or incorrect verifier policy can defeat the intended trust boundary without a mathematical attack on SLH-DSA.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Software and firmware: a supported ecosystem may use SLH-DSA to verify a publisher's release signatures. Device capacity, update formats, key enrollment, and rollback policy need explicit testing.",
					"Long-lived signed information: an organization can evaluate hash-based signatures for records whose verification requirements extend over many years, alongside evidence preservation and validation policy.",
					"Cryptographic diversity: a migration program can compare SLH-DSA and ML-DSA as distinct standardized signature options. Their algorithms, key formats, performance, and supported profiles must be assessed separately.",
					"Offline verification: a verifier with the trusted public key can check a supported signature without contacting the signer for every operation. How it obtains current trust or revocation information is a separate question.",
					"For example, a manufacturer evaluates a hash-based signature for firmware updates installed on equipment with a long service life. It measures package size, verification time, memory requirements, and the process for replacing trusted publisher keys.",
					"If an older RSA verification path remains accepted without suitable restrictions, the new signature option does not necessarily close that older route. Migration must address the verifier's complete acceptance policy.",
					"A useful deployment record therefore states the exact SLH-DSA parameter set, signing mode, trusted key distribution, message format, verifier compatibility, and legacy acceptance rules. That record defines the actual scope of the post-quantum signature claim.",
					"For human-centered authentication, SLH-DSA can protect a signed statement within a larger system. The system still needs separate evidence for human presence, identity assurance, authorization, and recovery security.",
				],
			},
		],
		related: ["Post-Quantum Cryptography (PQC)", "Digital Signature", "Hash Function", "SHA-256", "ML-DSA", "Public Key Infrastructure (PKI)", "Crypto Agility"],
		references: ["NIST FIPS 205 SLH-DSA", "NIST IR 8547 migration", "NIST FIPS 204 alternative signature family"],
	},
	{
		id: "crypto-agility",
		term: "Crypto Agility",
		aliases: [],
		title: "What Is Crypto Agility? Migration Explained | HumanAuthn",
		description:
			"Learn how crypto agility helps organizations replace cryptographic algorithms, keys, and protocols while managing dependencies, compatibility, and fallback.",
		topic: "Cryptography and Security",
		definition:
			"Crypto agility is the capability to replace and adapt cryptographic algorithms and related components across systems while preserving the required security and operational behavior.",
		sections: [
			{
				heading: "What is crypto agility?",
				paragraphs: [
					"Cryptography changes because of new attacks, revised standards, implementation defects, and changing security requirements. Crypto agility describes the capability to respond to those changes through designed and tested replacement processes.",
					"The capability extends beyond selecting an algorithm from a menu. A replacement can affect keys, certificates, protocols, hardware modules, data formats, libraries, verification software, partners, and stored information. Every relevant dependency has to participate in the transition.",
					"Agility also includes governance: knowing who owns a cryptographic dependency, what it protects, how a replacement is approved, and how the organization confirms that an older vulnerable route is no longer accepted.",
					"It is a system and organizational property, not a new cipher. A product can support several algorithms and still be difficult to migrate if its formats, devices, contracts, or recovery processes depend on one specific choice.",
				],
			},
			{
				heading: "How does crypto agility work?",
				steps: [
					"Discover cryptographic dependencies. Inventory algorithms, parameters, keys, certificates, libraries, hardware, data formats, and external services, including less visible recovery and backup paths.",
					"Connect each dependency to its purpose. Record whether it protects confidentiality, authenticates a service, verifies software, signs assertions, or performs another operation.",
					"Establish replacement boundaries. Use appropriate interfaces and versioned formats so implementations can change without silently altering the security meaning of a message or credential.",
					"Test the complete migration. Check clients, servers, signers, verifiers, devices, management tools, and partners against realistic traffic and failure conditions.",
					"Control the transition. Deploy compatible changes in a deliberate order, monitor failures, and make any temporary legacy acceptance explicit and time-bounded where required.",
					"Retire the old dependency and verify coverage. Replace affected keys and trust settings, address stored material where feasible, and confirm that vulnerable paths are no longer relied upon.",
				],
				after: [
					"Negotiation requires care. Allowing peers to choose from many algorithms is not sufficient if an attacker can force selection of an obsolete option. Protocols need suitable downgrade protection and a clear policy for which mechanisms remain acceptable.",
					"Rollback also needs a security policy. Operational teams may need a way to recover from deployment failures, but restoring a cryptographically broken mechanism can reintroduce the original exposure. The fallback plan must reflect the incident's threat model.",
					"Testing should include realistic size and performance changes. A new signature can affect token limits or firmware formats; a new key exchange can affect handshake sizes or hardware interfaces. These consequences should be discovered before an emergency replacement.",
					"Inventories need maintenance. A static spreadsheet that misses new services, dependencies, and owners quickly loses value. Agility depends on the ability to turn current evidence into a reliable deployment decision.",
				],
			},
			{
				heading: "Why does crypto agility matter?",
				paragraphs: [
					"A serious cryptographic break becomes an operational problem as soon as systems need to change. Organizations with incomplete inventories may replace a visible certificate while missing signed tokens, encrypted exports, partner APIs, or embedded devices using the affected mechanism.",
					"For an RSA-2048 incident, replacing a key with another vulnerable RSA-2048 key does not solve a general break of that parameter choice. The organization must understand whether the remedy changes the relevant assumption, parameter, implementation, or trust path.",
					"Post-quantum migration makes these dependencies especially visible. Moving key establishment and moving signatures are separate tasks, and neither automatically re-protects encrypted material that an adversary already copied.",
					"Agility can reduce disruption by preparing replacement capabilities before a crisis. It cannot promise a zero-cost transition or make every stored object recoverable. Data lifetime, device lifetime, and supplier constraints still shape what is feasible.",
					"For authentication systems, cryptographic agility complements rather than replaces enrollment assurance, person verification, authorization, and recovery design. A system needs to preserve those security properties while changing the underlying cryptographic components.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Certificate replacement: an organization identifies affected authorities, leaf certificates, trust stores, clients, and renewal processes before changing a certificate algorithm or key policy.",
					"Signed assertions: an identity integration coordinates new signing keys, algorithm identifiers, trusted-key distribution, verifier support, and retirement of older accepted signatures.",
					"Encrypted storage: a service tracks content keys and their protection layers so it can update recipient or recovery wrapping without confusing that change with the bulk cipher itself.",
					"Software updates: a vendor designs a supported process for changing trusted publisher keys and signature algorithms across the installed device population.",
					"For example, a bank changes its API's TLS certificate while a payment partner still requires an older application-signing format. A complete migration plan treats those as separate dependencies, assigns owners, and tests the partner's new verification path.",
					"Another organization discovers that its recovery archive uses a retired public-key mechanism even though its active service has migrated. The recovery path remains part of the security boundary and must be tracked explicitly.",
					"A practical evidence record includes each component's owner, purpose, accepted algorithms, data lifetime, replacement procedure, compatibility results, and retirement status. That makes progress measurable without reducing it to a count of algorithms installed.",
					"Crypto agility is demonstrated when the organization can carry out and verify the transition under realistic conditions. Documentation, interfaces, and configuration options support that capability, but do not establish it on their own.",
				],
			},
		],
		related: ["Post-Quantum Cryptography (PQC)", "Public Key Infrastructure (PKI)", "Hybrid Key Establishment", "RSA-2048", "ML-KEM", "ML-DSA", "Account Recovery"],
		references: ["NIST CSWP 39upd1 crypto agility", "NIST IR 8547 transition", "NIST SP 800-57 key management"],
	},
	{
		id: "hybrid-key-establishment",
		term: "Hybrid Key Establishment",
		aliases: [],
		title: "What Is Hybrid Key Establishment? | HumanAuthn",
		description:
			"Learn how hybrid key establishment combines traditional and post-quantum contributions, what the combiner protects, and why authentication stays separate.",
		topic: "Cryptography and Security",
		definition:
			"Hybrid key establishment combines contributions from multiple key-establishment mechanisms under a specified construction to derive shared keys with defined security properties.",
		sections: [
			{
				heading: "What is hybrid key establishment?",
				paragraphs: [
					"In post-quantum migration, hybrid key establishment commonly combines a traditional mechanism with a post-quantum mechanism. A protocol derives its usable secret material from both contributions rather than relying on only one mathematical family.",
					"The intended security goal is usually to preserve confidentiality if an attacker defeats one component while the other remains secure, subject to the combiner and protocol's assumptions. That goal must be established by the actual construction rather than inferred from the word hybrid.",
					"X25519MLKEM768 is a concrete example for TLS 1.3. It combines X25519 with ML-KEM-768 within the specified protocol construction. The name identifies key establishment, not the server's signature algorithm or the application's method of verifying a person.",
					"This use of hybrid should be distinguished from hybrid encryption in the broader sense of combining public-key establishment with symmetric bulk encryption. Both terms describe combinations, but they refer to different relationships between cryptographic components.",
				],
			},
			{
				heading: "How does hybrid key establishment work?",
				steps: [
					"Select a specified combination. Both endpoints support the same component mechanisms, parameter sets, encodings, and protocol profile.",
					"Create the required private and public material. Each component follows its own key-generation, randomness, and key-lifetime rules.",
					"Exchange the component information. The protocol carries the public shares or encapsulation information required for the selected combination.",
					"Obtain the component secrets. Each endpoint performs the relevant agreement or encapsulation and decapsulation operations under the component rules.",
					"Combine and derive. The protocol's specified combiner and key schedule process the contributions and relevant context to obtain the intended shared keys.",
					"Authenticate, confirm, and retire. The handshake binds the exchange to the intended participants, checks the result, and manages secret deletion as required.",
				],
				after: [
					"The combiner is a security-critical part of the design. Simply concatenating arbitrary outputs, applying an informal exclusive-or operation, or independently encrypting twice is not automatically a sound substitute for the specified construction.",
					"The protocol must also define failure behavior, transcript binding, negotiation, and downgrade resistance. If an attacker can force an endpoint to accept a vulnerable non-hybrid fallback, the presence of hybrid support elsewhere does not protect that connection.",
					"Component validation remains necessary. Combining a mechanism with another one does not excuse malformed-input handling, leaked secrets, weak randomness, or implementation faults. The intended proof and threat model must cover the way components interact.",
					"Key establishment and authentication can migrate at different times. A hybrid exchange may protect against future decryption while the handshake still uses a classical certificate signature. That distinction should appear in security descriptions rather than labeling the entire connection post-quantum without qualification.",
				],
			},
			{
				heading: "Why does hybrid key establishment matter?",
				paragraphs: [
					"Hybrid constructions can support a transition in which systems retain a traditional contribution while introducing a post-quantum one. Under an appropriate design, the contributions can hedge against different mathematical failures.",
					"The approach is especially relevant to long-lived confidentiality. An adversary who records the exchange should not recover the final secret merely by defeating one component if the other contribution and the combiner remain secure under the stated assumptions.",
					"That does not eliminate every attack. A compromised endpoint, stolen final traffic key, exposed plaintext log, or active attack on an accepted authentication mechanism can create routes outside the property supplied by the hybrid combination.",
					"The distinction matters in an RSA scenario. Replacing classical key establishment with a suitable hybrid mechanism can change confidentiality exposure, while an affected RSA signing key may still permit active impersonation until that authentication dependency is addressed.",
					"Hybrid deployment also creates compatibility and operational work. Endpoints must support larger or different handshake messages, negotiate the right combination, and maintain a clear policy for unsupported peers. Migration planning should test those conditions explicitly.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"TLS 1.3 connections: supported groups combine an ephemeral elliptic-curve contribution with an ML-KEM contribution. RFC 10024 specifies concrete combinations, including X25519MLKEM768.",
					"Sensitive application traffic: organizations can deploy a supported hybrid connection profile for communications with long confidentiality requirements, while separately reviewing certificate and application signatures.",
					"Protocol migration testing: teams measure handshake behavior, interoperability, performance, and fallback acceptance across browsers, proxies, servers, devices, and partners.",
					"Supplier evaluation: buyers ask which exact combination is deployed, which endpoints use it, and whether operational policy allows connections to fall back to a traditional mechanism.",
					"For example, a research portal negotiates X25519MLKEM768 for a new session. Defeating only the X25519 component should not reveal the derived secret under the hybrid construction's assumptions if ML-KEM and the remaining design stay secure. A compromised server can still read plaintext at its own endpoint.",
					"A second service advertises hybrid support but accepts a legacy path when a proxy does not support the new group. The actual negotiated path determines protection for that session, not the service's feature list.",
					"A useful inventory records the component mechanisms, combiner or protocol profile, authentication algorithm, negotiated outcome, fallback policy, and secret lifetimes. Those details define what the hybrid deployment protects and what remains to migrate.",
				],
			},
		],
		related: ["ML-KEM", "Key Encapsulation Mechanism (KEM)", "Elliptic-Curve Diffie–Hellman (ECDH)", "Transport Layer Security (TLS)", "Post-Quantum Cryptography (PQC)", "Forward Secrecy", "Crypto Agility"],
		references: ["RFC 9954 hybrid TLS construction", "RFC 10024 hybrid TLS groups", "NIST SP 800-227 KEM recommendations", "NIST IR 8547 migration"],
	},
	{
		id: "proof-of-humanity",
		term: "Proof of Humanity",
		aliases: [],
		title: "What Is Proof of Humanity? Human Verification | HumanAuthn",
		description: "Learn how proof of humanity establishes human participation, how it differs from identity verification, and where it helps protect digital services.",
		topic: "Identity and Access Management",
		definition: "Proof of humanity is evidence that a human participated in a particular digital interaction, assessed using a defined verification method and set of security assumptions.",
		sections: [
			{
				heading: "What is Proof of Humanity?",
				paragraphs: [
					"Proof of humanity addresses a practical question: does this interaction include a real person, or can software complete it without one? A service might ask this when creating an account, requesting access to a limited benefit, or protecting an important account change from automated abuse.",
					"The term describes a goal rather than one universal protocol. Different systems use challenges, live biometric capture, supervised checks, or credentials issued after an earlier verification. Their results have different meanings. A credential recording a past check does not automatically demonstrate that a human is participating in the current request.",
					"Human participation, identity, and uniqueness are separate claims. A check may establish that someone is live without establishing their legal name. It may recognize an enrolled person without checking whether that person holds other accounts. A one-person-one-account rule therefore needs additional enrollment and duplicate-account controls.",
					"For an application using HumanAuthn, the useful question is more specific: what evidence connects this interaction to the person enrolled for this account? Live person verification can contribute to that answer when the deployment includes the required capture, matching, and request-binding controls.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Define the claim. The application decides whether it needs evidence of any human participant, the enrolled account holder, or a person with a separately verified identity. It also identifies the attack it is trying to reduce, such as automated registrations or use of a stolen session.",
					"Collect appropriate evidence. A basic challenge and a live face verification provide different evidence. A biometric approach may assess whether the capture comes from a live presentation and whether it corresponds to an enrolled person. Capture integrity also matters: an injected video can attack a different part of the system from a photograph held in front of a camera.",
					"Associate the result with the interaction. The service connects the result to its request, account, intended recipient, and validity window. Otherwise, evidence obtained for one operation could be reused for another. A successful check should not become a permanent label attached to every future session.",
					"Apply policy and handle exceptions. The server decides what the result permits, records enough information to explain the decision, and provides an accessible alternative when the normal method cannot be completed. The evidence supports a decision; it does not define the person's permissions.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Automation can create accounts and submit requests at a scale that ordinary customer-service processes cannot absorb. Human participation checks can introduce a useful constraint at selected points, especially when combined with rate limits, account history, and monitoring. Their value depends on how difficult they are to bypass or outsource.",
					"A live human can still act dishonestly, operate many accounts, or help an attacker. Passing a humanity check therefore does not establish good intentions or make a transaction safe. Likewise, a genuine person can approve an initial step while automated software performs later actions. The service must decide which actions need fresh evidence.",
					"Privacy and usability affect the design. Collect only what the decision needs, explain the purpose of the check, and define retention and fallback arrangements. A service should be able to explain what was established without implying that a person's whole identity or behavior has been certified.",
					"Evaluation should match the promised claim. A service can assess how often automated or impersonation attempts are accepted, how often legitimate people are rejected, and which attacks were included in testing. Those results are more informative than a generic statement that a check is impossible to bypass. Operational monitoring is also needed because attack methods and the population using the service can change after launch.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Customer enrollment: a subscription service adds a human participation check when an unusual burst of registrations occurs. It separately validates contact details and enforces its account policy. The human check reduces one route for automated abuse without becoming a substitute for enrollment controls.",
					"Sensitive account changes: a portal may require a fresh enrolled-person check before adding a new recovery method. The result is tied to that change request, while the application still checks whether the account is eligible to make the change.",
					"Limited-access programs: a service may require verified human participation before accepting an application. If the program also promises one application per person, it needs a separate way to detect duplicate applicants and an appeal process for incorrect decisions.",
				],
			},
		],
		related: [
			"Proof of Presence",
			"Identity Proofing",
			"Authentication",
			"Proof of Authenticity",
			"Authorization",
			"WebAuthn",
			"Passkey",
		],
		references: [
			{ label: "NIST SP 800-63A-4 — identity proofing and presentation attack detection", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
			{ label: "W3C Web Authentication Level 2 — user presence and user verification", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "HumanAuthn overview — enrolled-person authentication", href: "https://docs.verifik.co/biometrics/humanauthn/" },
		],
	},
	{
		id: "proof-of-presence",
		term: "Proof of Presence",
		aliases: [],
		title: "What Is Proof of Presence? Fresh Verification | HumanAuthn",
		description: "Understand proof of presence, its relationship to liveness and WebAuthn user presence, and why sensitive requests may need fresh verification.",
		topic: "Identity and Access Management",
		definition: "Proof of presence is evidence that a person participated in a specified interaction at a relevant time, with the meaning of presence determined by the verification method.",
		sections: [
			{
				heading: "What is Proof of Presence?",
				paragraphs: [
					"Proof of presence answers a time-sensitive question: is the required person participating in this interaction now? An account may have been enrolled correctly and authenticated earlier, yet the application may need new evidence before a sensitive change. Presence concerns that moment rather than the entire lifetime of the account.",
					"The term requires context. Physical presence at a location, interaction with an authenticator, and a fresh live-person check are different claims. A remote face check does not establish that someone is inside a particular building. A device's location does not establish who is using it.",
					"WebAuthn defines a specific user presence signal, usually involving an interaction such as touching a security key. It distinguishes this from user verification, which may involve a PIN or local biometric check. Neither signal should be silently reinterpreted as a new facial comparison against a service's enrolled customer.",
					"In a HumanAuthn integration, an application can request fresh verification against an enrolled person when its policy requires that evidence. It must still specify the operation and the time window to which the result applies.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Identify the event. The service starts with a concrete request, such as registering a new authenticator or changing a payment destination. It associates that request with the account, session, and details that matter to its decision.",
					"Request the appropriate participation. A WebAuthn ceremony can require its defined presence or verification conditions. A separate live-person ceremony can evaluate a fresh capture and, where required, compare it with an enrolled identity. These methods should be named accurately because their evidence is not interchangeable.",
					"Establish freshness and binding. The verifier checks that the response belongs to the current request and intended service. Depending on the protocol, this can involve a fresh challenge, a short validity period, and protection against accepting the same response again. A timestamp without trustworthy validation is insufficient.",
					"Make the decision on the server. The application validates the evidence and checks whether the proposed action is allowed. If important details change after the check, the application may need to request verification again. The decision must not rely solely on a screen saying that verification succeeded.",
					"Distinguish participation from consent. When a person must approve a particular transaction, the interface should present meaningful details and record an explicit approval. A live face or a touched key alone does not establish that the person understood a hidden change to an amount or recipient.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Sessions can outlast the interaction that originally established access. A browser may remain open, a device may change hands, or a session token may be stolen. Fresh presence evidence can help reduce reliance on an old sign-in when the consequences of a new action are substantial.",
					"The protection is strongest when its scope is narrow and clear. A check tied to one recovery-method change is more informative than a general claim that the account holder was present sometime that day. Conversely, requesting a live check for every harmless page view can add friction without a corresponding security benefit.",
					"Presence methods have practical limits. Devices can be compromised, biometric capture can be attacked, and people can be coerced or deceived. Risk assessment must consider these possibilities alongside false rejections, accessibility, and reliable alternatives. Presence is useful evidence within a wider control system, rather than a guarantee that an interaction is legitimate.",
					"A practical policy specifies how old the evidence may be and what invalidates it. For example, a check completed before changing the payment recipient may no longer support approval of the revised instruction. The application should preserve the association between the displayed request and the accepted result, rather than treating a recent timestamp as sufficient evidence for any action that follows.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Payroll changes: an employee signs in normally, then completes fresh verification before replacing the account used for salary deposits. The approval refers to the displayed replacement details and is accepted only for that change.",
					"Authenticator enrollment: a service requests an additional enrolled-person check before binding a new sign-in credential. This helps connect the enrollment request to the existing person while the server separately enforces the credential-registration policy.",
					"Remote service access: a support portal may check live participation before revealing a sensitive record. If the business also requires presence at a branch, it needs additional location or supervised-process evidence; a remote live check does not meet that requirement by itself.",
				],
			},
		],
		related: [
			"Proof of Humanity",
			"Authentication",
			"Identity Proofing",
			"Authorization",
			"Transaction Approval",
			"WebAuthn User Presence",
			"User Verification",
			"Biometric Liveness",
			"Session Management",
		],
		references: [
			{ label: "W3C Web Authentication Level 2 — presence and verification semantics", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "OpenID Connect Core 1.0 — authentication time and maximum age", href: "https://openid.net/specs/openid-connect-core-1_0.html" },
			{ label: "OWASP Session Management Cheat Sheet — reauthentication and sessions", href: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" },
		],
	},
	{
		id: "proof-of-authenticity",
		term: "Proof of Authenticity",
		aliases: [],
		title: "What Is Proof of Authenticity? Trust Evidence | HumanAuthn",
		description: "Learn how signatures, trusted issuers, and verification support proof of authenticity, and why authentic evidence does not establish every identity claim.",
		topic: "Identity and Access Management",
		definition: "Proof of authenticity is evidence supporting a claim that a message, credential, or other digital object comes from its stated source and has the integrity required by the verification process.",
		sections: [
			{
				heading: "What is Proof of Authenticity?",
				paragraphs: [
					"Proof of authenticity helps a recipient decide whether to rely on a digital object. A signed authentication result, an employee credential, and a software package can each require authenticity checks. The object, claimed source, and trust relationship determine what those checks must establish.",
					"The phrase does not identify a single universal standard. Digital signatures, message authentication codes, certificates, and issuer verification can contribute different forms of evidence. The verifier needs a defined method and a reason to trust the key or authority behind it.",
					"Authenticity is also narrower than truth. A trusted organization can sign an inaccurate statement, and a legitimate key can be misused after compromise. A signature can protect a document without proving that its presenter is the person named in it. A validly issued credential can later expire or be revoked.",
					"For HumanAuthn applications, the useful distinction is between the authenticity of a verification result and the identity claim that result supports. The application must evaluate both: did the expected service issue this result, and what did that service actually verify?",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Identify the object and claim. The verifier determines which data is protected and what source it is supposed to represent. This avoids treating a signed envelope as protection for information that was never included in the authenticated content.",
					"Validate the cryptographic evidence. With a digital signature, the verifier checks the signature using the appropriate public key and an accepted algorithm. A successful check supports integrity and a connection to the corresponding signing key. It does not, by itself, establish why that key should be trusted.",
					"Establish the trust relationship. The verifier may use a configured trusted issuer, a validated certificate chain, or another documented trust mechanism. It checks that the key is authorized for the claimed purpose. A certificate bearing a familiar organization's name is not sufficient without validation.",
					"Check the surrounding conditions. Depending on the format, relevant checks include intended audience, recipient, issuer, expiry, status, and a challenge or request identifier. These conditions can prevent an authentic result intended for one service or an earlier request from being accepted in another context.",
					"Interpret the supported claim. The application considers exactly what the issuer attests to and whether further evidence is needed. A credential about professional qualifications, for example, may require a separate holder-binding check before it is attributed to the person currently presenting it.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Applications increasingly consume decisions and credentials produced elsewhere. Without reliable authenticity checks, a forged success response or altered identity assertion can cross a trust boundary and influence access. Verification must therefore happen where the result is relied upon, rather than only in the user interface.",
					"Authenticity also helps explain responsibility. A service should know which issuer made a claim, which policy it followed, and what evidence was within scope. That record supports incident analysis when a result was correctly signed but incorrectly interpreted, or when a formerly trusted key must be withdrawn.",
					"The distinction matters for product language. Calling something authentic should not imply that its contents are universally true, that its holder has passed a live check, or that an action is authorized. Clear claims make integrations easier to assess and prevent a narrow cryptographic success from being treated as a complete identity decision.",
					"The chosen mechanism also affects who can verify or create the evidence. A message authentication code relies on a shared secret, while a digital signature supports verification with a public key. Calling both a proof of authenticity without explaining the trust arrangement can hide an important difference in responsibility. The application should document which party can produce an accepted result and how compromised trust material is replaced.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Federated sign-in: a business application validates an identity provider's assertion, including its issuer, recipient, and applicable time limits. It then maps the authenticated subject to a local account and makes its own permissions decision. A copied assertion should not bypass the protocol's replay controls.",
					"Professional credentials: a hospital verifies that a qualification credential was issued by an accepted authority and meets its status policy. It separately establishes that the applicant is entitled to present that credential. The two checks answer different questions.",
					"Verification results: a customer portal receives a person-verification result over its configured integration. It checks the result's source and association with the current request before using it. A screenshot of a successful check does not provide the same evidence as a validated response.",
				],
			},
		],
		related: [
			"Digital Signature",
			"Public Key",
			"Public Key Infrastructure",
			"Verifiable Credential",
			"Authentication",
			"Identity Proofing",
			"Proof of Presence",
			"Authorization",
		],
		references: [
			{ label: "RFC 7515 — JSON Web Signature", href: "https://www.rfc-editor.org/rfc/rfc7515.html" },
			{ label: "RFC 5280 — X.509 certificate and certification-path validation", href: "https://www.rfc-editor.org/rfc/rfc5280.html" },
			{ label: "W3C Verifiable Credentials Data Model 2.0 — claims and verification", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
			{ label: "NIST SP 800-63C-4 — federation and assertions", href: "https://pages.nist.gov/800-63-4/sp800-63c.html" },
		],
	},
	{
		id: "authentication",
		term: "Authentication",
		aliases: [],
		title: "What Is Authentication? Account Access Explained | HumanAuthn",
		description: "Understand authentication, authenticators, sessions, and step-up checks, plus how account access differs from identity proofing and authorization.",
		topic: "Identity and Access Management",
		definition: "Authentication is the process of establishing that a claimant controls one or more accepted authenticators associated with a particular account.",
		sections: [
			{
				heading: "What is Authentication?",
				paragraphs: [
					"Authentication lets a service recognize a returning account holder through evidence it has agreed to accept. That evidence might involve a password, a cryptographic security key, or a passkey. The important connection is between the presented authenticator and the account to which it was securely bound.",
					"The account may represent a named customer, an employee, or a pseudonymous user. Authentication does not necessarily establish a legal identity. That confidence depends on enrollment and any identity proofing performed before or after the account was created.",
					"Authentication factors are commonly described as something a person knows, has, or is. The actual mechanism matters: using a PIN to activate a cryptographic authenticator differs from sending a password to a website. Two prompts do not automatically provide independent factors or equivalent assurance.",
					"HumanAuthn can contribute verification against an enrolled person within an application's authentication design. A service can also retain passkey access and request additional person verification for selected operations. The integration must explain which evidence is required and how it is connected to the account.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Bind an authenticator. During enrollment or an authorized account change, the service associates an authenticator with the account. This step is security-sensitive: a strong credential registered by an attacker can reliably authenticate the wrong claimant later.",
					"Request evidence. At sign-in, the service asks for the evidence required by its policy. In a public-key challenge-response mechanism, the claimant's authenticator signs a fresh challenge and the service verifies it against the registered public key. A passkey can support this process without disclosing a reusable password to the service.",
					"Validate the attempt. The server checks the submitted evidence and relevant protocol conditions. These can include challenge freshness, intended service, credential status, and required verification flags. It also applies controls for abusive attempts and provides useful failure handling without exposing unnecessary account information.",
					"Establish a session or consume an assertion. The application may issue a session after successful authentication. In a federated arrangement, it can rely on a properly validated assertion from an identity provider. It must map the subject to the correct local account and respect the assurance and freshness requirements of the application.",
					"Reauthenticate when needed. A sensitive operation may need newer or stronger evidence than an existing session provides. The application can request step-up authentication and bind the outcome to the operation. It still makes a separate decision about whether the account is allowed to perform that action.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Authentication protects the boundary between an account and the people attempting to use it. Its strength depends on the entire lifecycle: initial enrollment, credential storage, sign-in validation, session handling, authenticator changes, and recovery. Improving one step can leave another as the easiest route to takeover.",
					"The method also affects the attacks it can resist. A reusable password can be disclosed to a fraudulent website. Properly implemented WebAuthn credentials are scoped to the intended relying party and provide phishing resistance. That property does not eliminate risks from compromised devices, stolen sessions, or poorly protected recovery processes.",
					"For HumanAuthn deployments, a useful design goal is to make the evidence explicit. Credential control, local device verification, and a fresh check against the enrolled person serve related purposes, but they do not all establish the same fact. A clear policy helps the service request the evidence appropriate to each operation.",
					"The session created after authentication deserves particular attention. Possession of an active session token can permit access without repeating the original sign-in ceremony. Applications therefore need appropriate token protection, expiry, and handling of suspicious or revoked sessions. The strength of the original authenticator should not become a reason to ignore the credentials that the application subsequently issues to maintain access.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Customer portal: a customer signs in with a passkey and receives an application session. The application protects the session token and limits its lifetime. It does not treat the original sign-in as unlimited approval for future profile changes or disclosure of every record.",
					"Workforce single sign-on: an employee authenticates through an identity provider, and a business application validates the resulting assertion. The application identifies the employee's local account and applies its own access policy instead of assuming that successful single sign-on grants an administrative role.",
					"Sensitive profile update: a service requests fresh verification before changing a recovery destination. An enrolled-person check may contribute to the step-up process, while the server ensures that the result belongs to the current account and the exact update being requested.",
				],
			},
		],
		related: [
			"Identity Proofing",
			"Authorization",
			"Account Recovery",
			"Passkey",
			"WebAuthn",
			"Multi-Factor Authentication",
			"OpenID Connect",
			"Session Management",
			"Proof of Presence",
		],
		references: [
			{ label: "NIST SP 800-63B-4 — authentication and authenticator management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
			{ label: "OWASP Authentication Cheat Sheet — application authentication controls", href: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html" },
			{ label: "FIDO Alliance — passkeys and phishing-resistant sign-in", href: "https://fidoalliance.org/passkeys/" },
			{ label: "NIST SP 800-63C-4 — federation and relying parties", href: "https://pages.nist.gov/800-63-4/sp800-63c.html" },
		],
	},
	{
		id: "authorization",
		term: "Authorization",
		aliases: [],
		title: "What Is Authorization? Access Permissions | HumanAuthn",
		description: "Learn how authorization controls access to resources, how it differs from authentication, and how roles, attributes, and policies shape permissions.",
		topic: "Identity and Access Management",
		definition: "Authorization is the process of deciding whether a subject is permitted to perform a particular action on a resource under the application's access policy.",
		sections: [
			{
				heading: "What is Authorization?",
				paragraphs: [
					"Authorization answers a concrete question: may this account do this thing to this resource now? The subject can be a person, application, or service account. The resource might be a customer record, payment instruction, administrative function, or document.",
					"A successful sign-in establishes authentication evidence. It does not determine all permissions. Two employees can authenticate with the same strong method while having different rights: one may view invoices, another may approve payments, and neither may change the other's role.",
					"Policies can use roles, attributes, relationships, and context. A role may grant a job-related capability. Attributes may include a resource's classification or an account's status. A relationship may connect a patient to their record or a manager to a team. The policy determines which combination is sufficient.",
					"HumanAuthn verification can supply evidence about the person participating in a request. An application may require that evidence for a sensitive operation, but it must still decide whether that person's account has permission. Person verification does not automatically grant a role or override an access restriction.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Describe the request. The application identifies the subject, action, and actual resource. Checking only that someone is signed in is insufficient when a request also needs to establish ownership, tenant membership, or authority over a particular record.",
					"Evaluate the applicable policy. The service checks the permissions and contextual conditions needed for the action. A payment-approval policy might require an active finance role, an amount within the approver's limit, and separation from the person who created the payment.",
					"Enforce the decision on the server. The system applies the result where access occurs, including APIs, background operations, file retrieval, and administrative routes. Hiding a button in the interface can improve usability, but it does not stop a direct unauthorized request.",
					"Use appropriate defaults and scope. Least privilege limits permissions to what the task needs. Denying access unless a policy permits it reduces accidental exposure. Object-level checks prevent a user from accessing another customer's record merely by replacing an identifier in a URL or request.",
					"Maintain permissions over time. Access can change when a person changes jobs, an organization relationship ends, or a resource becomes more sensitive. The service needs a way to apply these changes to active access and to explain important decisions through suitable logs and reviews.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Strong authentication cannot compensate for an application that grants excessive access. An attacker using a genuine low-privilege account may still cause a breach if the server fails to check which records that account may read or change. Authorization therefore protects boundaries within a service as well as its sign-in boundary.",
					"Consistent enforcement is especially important in multi-tenant applications. A valid employee from one customer organization should not obtain another organization's records through a search endpoint, export tool, or predictable file address. Every relevant route must apply the same intended boundary.",
					"Authorization also supports operational accountability. Clear policies help administrators explain why access was granted, remove permissions when responsibilities change, and avoid granting permanent administrative access to solve a temporary problem. Fresh HumanAuthn verification can be one condition for an approval without replacing the business rules that make the approval valid.",
					"Business changes need to reach enforcement points. Removing an employee from a group has little effect if an export service continues to accept an outdated permission snapshot indefinitely. The architecture should define when policy changes take effect, which operations require a current decision, and how exceptional grants expire. This makes the intended permission boundary understandable to both developers and the administrators who maintain it.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Healthcare records: a patient may view their own documents, while a clinician may access records covered by an authorized care relationship. Authentication identifies the account; authorization checks the specific record and allowed action. A correct identity match alone does not create a care relationship.",
					"Payment approvals: a finance employee can approve payments within a defined limit, but cannot approve a payment they initiated. The application can require fresh person verification in addition to these rules. Passing the verification does not remove the limit or the separation-of-duties requirement.",
					"Delegated API access: an application receives an OAuth access token with a permitted scope. The resource server validates the token and checks the applicable resource policy. The token's existence does not mean every endpoint, customer record, or administrative operation is available.",
				],
			},
		],
		related: [
			"Authentication",
			"Identity Proofing",
			"Proof of Presence",
			"OAuth 2.0",
			"Access Tokens",
			"Scopes",
			"Role-Based Access Control",
			"Attribute-Based Access Control",
			"Least Privilege",
			"Account Recovery",
		],
		references: [
			{ label: "OWASP Authorization Cheat Sheet — least privilege and access checks", href: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
			{ label: "RFC 9700 — OAuth 2.0 Security Best Current Practice", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "RFC 9449 — sender-constrained OAuth tokens with DPoP", href: "https://www.rfc-editor.org/rfc/rfc9449.html" },
		],
	},
	{
		id: "identity-proofing",
		term: "Identity Proofing",
		aliases: [],
		title: "What Is Identity Proofing? Enrollment Explained | HumanAuthn",
		description: "Learn how identity proofing resolves an identity, validates evidence, and verifies the applicant before that identity is connected to an account.",
		topic: "Identity and Access Management",
		definition: "Identity proofing is the process of collecting and evaluating evidence to establish a level of confidence that an applicant is the person associated with a claimed identity.",
		sections: [
			{
				heading: "What is Identity Proofing?",
				paragraphs: [
					"Identity proofing establishes the identity relationship on which later account use may depend. Before a service treats a new account as belonging to a particular customer or employee, it needs appropriate evidence connecting the applicant to that identity.",
					"The process can involve identity documents, authoritative records, digital credentials, supervised interactions, and biometric comparison. The appropriate combination depends on the service, the risk of an incorrect result, and the assurance required. Collecting a name and email address is different from verifying the person associated with an identity document.",
					"NIST describes identity proofing through identity resolution, evidence validation, and applicant verification. These are related but distinct tasks: identify the claimed person in the relevant population, assess the evidence, and establish that the applicant is associated with it.",
					"Identity proofing differs from authentication. Proofing establishes confidence in an identity claim; authentication later checks accepted account authenticators. A well-protected login can still provide access to an account that was created using a false identity. Conversely, careful initial proofing does not prevent later compromise of a weak recovery process.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Define the required identity and assurance. The service decides which attributes it needs, which evidence it accepts, and what level of confidence is appropriate. It should avoid collecting identity information simply because it is available. Applicants need clear instructions and a route for handling errors or unsupported evidence.",
					"Resolve the claimed identity. The process uses appropriate attributes to distinguish the applicant's claimed identity within the relevant context. This is not a promise of worldwide uniqueness. The population, available records, and rules for resolving ambiguous matches affect the result.",
					"Validate the evidence and attributes. The service assesses whether submitted evidence is genuine, accurate, and acceptable for its purpose. Reading a document with OCR extracts text; it does not, by itself, establish that the document is authentic or that its information is current.",
					"Verify the applicant's association. The process connects the person applying with the validated evidence. A remote workflow may compare a fresh facial capture with a suitable identity portrait and include presentation attack detection. It must also consider capture-channel attacks, failed matches, and an accessible alternative process.",
					"Enroll and preserve the relationship. After a successful outcome, the service creates or updates the account and securely binds the accepted authenticators. It records the necessary proofing outcome and handles retained evidence according to its purpose and retention policy. Any later recovery process must respect the identity relationship that enrollment established.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Identity proofing affects whom an organization believes it is serving. Errors can allow impersonation, misdirect sensitive information, or create accounts that are difficult for the real person to recover. False rejections can also exclude legitimate applicants, so accuracy must be assessed in both directions.",
					"The distinction between liveness and identity is especially important. Evidence of a live capture addresses a presentation or participation question. It does not establish that the person holds the identity claimed in a document. Matching, evidence validation, and enrollment controls supply other parts of that conclusion.",
					"HumanAuthn can be used in a wider design that connects an enrolled identity with later person verification. That design still needs a defensible initial enrollment process. A later successful comparison demonstrates continuity with the enrolled person under the method used; it cannot retroactively correct an identity claim that was never properly validated.",
					"Proofing outcomes should remain interpretable over time. An account record can distinguish the process completed, the attributes established, and the date of the decision without retaining every raw capture indefinitely. If an important attribute changes or a customer disputes the identity relationship, the service needs a controlled update or redress process. Treating enrollment as an irreversible assertion makes both mistakes and legitimate life changes harder to handle.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Financial onboarding: a service evaluates accepted identity evidence, checks relevant attributes, and verifies that the applicant is associated with the evidence. Sanctions screening, customer-risk assessment, and other compliance decisions remain additional processes; proofing alone does not complete every onboarding obligation.",
					"Employee enrollment: an employer establishes the incoming employee's identity before issuing account access. The identity record is then linked to the correct employment relationship and authenticators. Department, job role, and system permissions are assigned through separate authorization processes.",
					"Patient portal registration: a healthcare provider connects an applicant to the correct patient record using its approved proofing process. When records are ambiguous or evidence cannot be validated remotely, the provider uses a controlled exception process rather than attaching the account to the nearest apparent match.",
				],
			},
		],
		related: [
			"Authentication",
			"Proof of Humanity",
			"Proof of Presence",
			"Proof of Authenticity",
			"Account Recovery",
			"Authorization",
			"Liveness Detection",
			"Biometric Comparison",
			"Verifiable Credential",
		],
		references: [
			{ label: "NIST SP 800-63A-4 — identity resolution, validation, verification, and enrollment", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
			{ label: "NIST SP 800-63-4 — digital identity risk and assurance", href: "https://pages.nist.gov/800-63-4/sp800-63.html" },
			{ label: "W3C Verifiable Credentials Data Model 2.0 — issuer claims and verification", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
			{ label: "HumanAuthn overview — enrollment and later verification", href: "https://docs.verifik.co/biometrics/humanauthn/" },
		],
	},
	{
		id: "account-recovery",
		term: "Account Recovery",
		aliases: [],
		title: "What Is Account Recovery? Restoring Access | HumanAuthn",
		description: "Understand secure account recovery, replacement authenticators, recovery codes, identity checks, and why restoring access differs from recovering encrypted data.",
		topic: "Identity and Access Management",
		definition: "Account recovery is the controlled process of restoring access to an existing account when the account holder cannot use the authenticators normally required to sign in.",
		sections: [
			{
				heading: "What is Account Recovery?",
				paragraphs: [
					"Account recovery handles situations such as a lost security key, an unavailable credential-provider account, or the loss of every accepted sign-in method. Its purpose is to restore access while preventing an attacker from using the same exception process to take over the account.",
					"Recovery is broader than resetting a password. A passwordless service may need to register a replacement passkey, restore an approved authentication route, or re-establish an account binding. An ordinary credential change performed from a sufficiently authenticated session may follow a different process.",
					"The service needs a recovery policy before an incident occurs. That policy identifies acceptable evidence, permitted changes, restrictions, notifications, and exception handling. An informal helpdesk decision can undermine the protection provided by a strong sign-in method if it permits an attacker to replace that method.",
					"Restoring account access also differs from recovering encrypted information. If data is protected by a key that the service cannot reconstruct or replace, a successful account-recovery process may not restore that data. The application must explain the consequences of its key-management and recovery design.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Start with a controlled request. The service collects the information needed to locate the recovery process without unnecessarily disclosing whether an account exists. It limits abusive requests and avoids allowing recovery attempts to become an easy way to lock out another person.",
					"Evaluate accepted recovery evidence. Depending on the account and policy, this may include saved recovery codes, access to a previously established recovery channel, a recovery contact, remaining authenticators, or repeated identity proofing. A newly supplied email address is not equivalent to a previously verified recovery destination.",
					"Re-establish the correct account relationship. The process must connect the claimant to the existing account. A biometric comparison can contribute when it is securely linked to the person previously enrolled. A live face by itself does not prove ownership of an arbitrary account, and repeating identity proofing requires a suitable earlier identity relationship.",
					"Replace or bind authenticators under policy. Once the evidence is accepted, the service permits only the changes required for recovery. Recovery tokens should be appropriately protected, time-limited, and usable only as intended. A reset link should not become a reusable substitute for normal authentication.",
					"Contain and notify. The service informs the account holder through established channels, addresses lost or compromised authenticators, and handles active sessions according to the incident. It records important changes and provides a way to report a recovery that the legitimate account holder did not initiate.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Attackers can target exceptions instead of defeating normal sign-in. A convincing support request, a compromised mailbox, or a poorly protected reset token can give an attacker the power to register a new authenticator. Recovery therefore deserves the same design attention as authentication.",
					"Usable alternatives matter as well. People lose devices and change contact details, and legitimate applicants may be unable to complete a standard remote check. A documented escalation route should preserve the intended assurance while giving staff clear limits, suitable evidence requirements, and an auditable decision process.",
					"HumanAuthn can contribute person-verification evidence to a recovery design where it is linked to the existing enrollment. Its role should be stated precisely: it may help establish continuity with the enrolled person, while the application controls account restoration, replacement credentials, permissions, and access to any encrypted data.",
					"Recovery channels need their own lifecycle management. An old telephone number or abandoned mailbox can become an attacker's opportunity if it remains accepted indefinitely. Changes to recovery destinations should receive suitable protection and notifications. A service can also encourage customers to establish more than one approved access or recovery option while they still control the account, reducing dependence on an emergency support decision later.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Lost passkey device: a customer loses a phone. If the passkey is safely available through the customer's credential provider or another registered authenticator, ordinary sign-in may still work. If no accepted method remains available, the application follows its recovery policy before registering a replacement credential.",
					"Workforce helpdesk: an employee reports a lost security key. Support follows a documented verification process, revokes the lost authenticator where appropriate, and authorizes a replacement. The employee's manager cannot bypass every check simply by sending an informal approval message.",
					"Sensitive customer account: a service may combine previously established recovery evidence with fresh enrolled-person verification. It notifies the customer and reviews active sessions when compromise is suspected. Recovery restores the approved account relationship without automatically increasing the customer's existing permissions.",
				],
			},
		],
		related: [
			"Authentication",
			"Identity Proofing",
			"Passkey",
			"Proof of Presence",
			"Proof of Authenticity",
			"Authorization",
			"Authenticator Binding",
			"Session Management",
		],
		references: [
			{ label: "NIST SP 800-63B-4, section 4.2 — account recovery", href: "https://pages.nist.gov/800-63-4/sp800-63b.html#recovery" },
			{ label: "OWASP Forgot Password Cheat Sheet — recovery tokens and request handling", href: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html" },
			{ label: "OWASP Session Management Cheat Sheet — handling sessions and reauthentication", href: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" },
			{ label: "Passkey Central — synced and device-bound passkeys", href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types" },
		],
	},
	{
		id: "passkey",
		term: "Passkey",
		aliases: [],
		title: "What Is a Passkey? Passwordless Sign-In | HumanAuthn",
		description:
			"Learn how passkeys enable phishing-resistant sign-in, how synced and device-bound passkeys differ, and where biometric verification fits.",
		topic: "Authentication and Threat Protection",
		definition:
			"A passkey is a passwordless FIDO credential that uses public-key cryptography to authenticate a user to a specific service, typically with approval through a biometric check or PIN.",
		sections: [
			{
				heading: "What Is a Passkey?",
				paragraphs: [
					"A passkey lets you sign in without creating or entering a password for that service.",
					"You may approve sign-in using a fingerprint, facial verification, or a device PIN. Behind that familiar interaction, the system uses cryptographic keys to authenticate.",
					"The biometric characteristic or PIN is not the passkey itself. It authorizes use of the credential.",
					"Passkeys are designed to resist phishing and avoid the reuse of a shared password across websites. On the web, applications commonly use WebAuthn to register and request them.",
					"FIDO Alliance: Passkeys",
				],
			},
			{
				heading: "How Does a Passkey Work?",
				blocks: [
					{ h3: "1. Create the Passkey" },
					{ p: "When you register a passkey, your authenticator or credential provider creates a key pair for the service." },
					{ p: "The service retains the public key. The corresponding private key is protected by the authenticator or provider." },
					{ h3: "2. Approve Sign-In" },
					{ p: "When you return, the service requests authentication." },
					{ p: "You select or confirm the relevant account and complete the required local verification. This may involve a biometric check or PIN, depending on the device and configuration." },
					{ p: "In FIDO authentication, biometric information used for local verification is not sent to the website." },
					{ h3: "3. Verify a Cryptographic Response" },
					{ p: "The authenticator uses the private key to produce a response to a fresh challenge. The service verifies it using the registered public key." },
					{ p: "The credential is scoped to the intended service, helping prevent a lookalike website from using it to impersonate that service." },
				],
			},
			{
				heading: "Why Do Passkeys Matter?",
				blocks: [
					{ p: "Passkeys can reduce the burden of remembering passwords while addressing password reuse and credential phishing." },
					{ p: "They also change recovery planning. Users need to understand where their passkeys are managed and how they will regain access if a device or provider account becomes unavailable." },
					{ h3: "Synced and Device-Bound Passkeys" },
					{ p: "There are two main arrangements:" },
					{ p: "Synced passkeys: A credential provider makes them available across supported devices." },
					{ p: "Device-bound passkeys: They remain associated with a particular authenticator, such as a security key, and are not synchronized elsewhere." },
					{ p: "Synced passkeys can simplify access on replacement devices. Device-bound passkeys may require another registered authenticator or a separate account recovery route if the original is lost." },
					{ p: "The choice affects portability and recovery. It is therefore inaccurate to say that every passkey permanently stays on one device." },
					{ p: "FIDO Alliance: Passkey Types" },
					{ h3: "What Does a Passkey Establish?" },
					{ p: "A passkey provides evidence that the accepted credential was used under the required authentication conditions." },
					{ p: "It does not inherently establish a legal identity, prove global human uniqueness, or disclose which biometric characteristic authorized the operation." },
					{ p: "For example, local user verification may use a PIN rather than a face. The receiving service generally gets a verification result, not a new facial comparison against its own enrolled customer." },
					{ p: "Account security also depends on recovery methods, active sessions, device protection, and correct implementation." },
					{ h3: "How Passkeys Work with HumanAuthn" },
					{ p: "Passkeys are compatible with HumanAuthn. The credential supplies public-key authentication, while HumanAuthn can add verification against the person enrolled for the account. Local biometric or PIN verification remains part of the passkey's own operation; a separately configured HumanAuthn check serves the application's additional person-verification requirement." },
					{ p: "A deployment can use passkeys for routine sign-in and require fresh HumanAuthn verification at selected higher-risk steps. The application must link both outcomes to the intended account, session, and action. This is a complementary integration pattern, with the precise sequence determined by the application's policy." },
					{ p: "HumanAuthn: Passkeys and Enrolled-Person Verification" },
					{ p: "The user experience can coordinate credential authentication and live face verification within one sign-in flow. How these checks are presented depends on the integration and application policy; adding person verification does not inherently require a second passkey prompt." },
				],
			},
			{
				heading: "Common Usage and Examples",
				paragraphs: [
					"Everyday customer access: a customer signs in to an account with a passkey using a supported phone, computer, or security key.",
					"Step-up verification: a service keeps passkey sign-in and adds HumanAuthn verification before a sensitive profile change or a new-device enrollment. The result must apply to that specific request.",
					"Recovery planning: an organization documents how a person regains access after losing a device or credential provider account. A configured person-verification check may contribute evidence, while the recovery policy controls which credentials can be replaced.",
				],
			},
		],
		related: ["WebAuthn", "Authentication", "Biometric Authentication", "User Verification", "Account Recovery", "Proof of Humanity", "HumanAuthn"],
		references: [
			{ label: "W3C, Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "FIDO Alliance, Passkeys", href: "https://fidoalliance.org/passkeys/" },
			{ label: "Passkey Central, Passkey Types", href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types" },
			{ label: "HumanAuthn product overview", href: "https://humanauthn.com/" },
		],
	},
	{
		id: "webauthn",
		term: "WebAuthn",
		aliases: [],
		title: "What Is WebAuthn? Web Authentication Explained | HumanAuthn",
		description:
			"Learn what WebAuthn is, how it enables public-key authentication, and how it relates to passkeys, biometric verification, and HumanAuthn.",
		topic: "Authentication and Threat Protection",
		definition:
			"WebAuthn is a web standard that allows applications to register and authenticate users with public-key credentials through supported browsers and authenticators.",
		sections: [
			{
				heading: "What Is WebAuthn?",
				paragraphs: [
					"WebAuthn, short for Web Authentication, defines how a website requests the creation and use of public-key credentials.",
					"It connects the application with an authenticator, such as a device's built-in authentication system or a security key. The browser mediates the interaction.",
					"WebAuthn is part of the technology behind passkeys. It also supports other public-key authentication configurations, including security keys used as an additional sign-in factor.",
					"It is a standard and programming interface, rather than a password manager, identity provider, or biometric recognition service.",
					"W3C: Web Authentication",
				],
			},
			{
				heading: "How Does WebAuthn Work?",
				blocks: [
					{ p: "WebAuthn has two main stages: registration and authentication." },
					{ h3: "1. Register a Credential" },
					{ p: "The website requests a new credential through the browser." },
					{ p: "The authenticator creates a public-private key pair associated with the service. The website receives the public key and information needed to recognize the credential later." },
					{ p: "The private key is managed by the authenticator or credential provider. It is not sent to the website." },
					{ h3: "2. Request Authentication" },
					{ p: "When the user returns, the website sends a fresh challenge: an unpredictable value used to distinguish this authentication attempt from earlier ones." },
					{ p: "The browser requests a response from an appropriate authenticator." },
					{ h3: "3. Confirm the Interaction" },
					{ p: "Depending on the configuration, the user may touch a security key or complete verification with a fingerprint, facial check, or PIN." },
					{ p: "WebAuthn distinguishes user presence from user verification. A touch can establish interaction with an authenticator; a supported biometric or PIN check provides additional verification." },
					{ h3: "4. Verify the Response" },
					{ p: "The authenticator produces a signed response. The website checks the signature, challenge, expected origin, credential scope, and required verification indicators before accepting the authentication." },
					{ p: "Correct server-side validation is essential." },
					{ p: "MDN: Web Authentication API" },
				],
			},
			{
				heading: "Why Does WebAuthn Matter?",
				blocks: [
					{ p: "WebAuthn enables authentication without sending a reusable password to the website." },
					{ p: "Its binding to the intended service helps resist phishing: a fraudulent domain cannot simply request a credential registered for an unrelated legitimate service." },
					{ p: "For users, the experience can be straightforward. For example, someone returning to an online account may approve a familiar device prompt instead of remembering and typing a password." },
					{ p: "The surrounding application still needs secure enrollment, session management, recovery, and authorization. Successful WebAuthn authentication does not establish that every subsequent request is safe." },
					{ h3: "WebAuthn, Passkeys, and HumanAuthn" },
					{ p: "The three terms describe different components:" },
					{ p: "WebAuthn: The web interface for registering and using public-key credentials." },
					{ p: "Passkey: A passwordless FIDO credential that can be used through WebAuthn." },
					{ p: "HumanAuthn: A platform that combines identity capabilities with verification against a separately enrolled person." },
					{ p: "WebAuthn reports user presence and user verification for its credential ceremony. HumanAuthn can add enrolled-person verification when an application requires a fresh live-person check. The application must associate that result with the intended account and action." },
					{ h3: "How WebAuthn Works with HumanAuthn" },
					{ p: "WebAuthn and HumanAuthn are compatible components of an authentication design. A service can retain its WebAuthn or passkey sign-in and add HumanAuthn verification where it needs evidence about the enrolled person. Existing passkey investment can therefore remain useful during adoption." },
					{ p: "A combined deployment must connect the credential result and person-verification result to the correct account and session. An application can perform these checks directly or consume them through a suitably configured identity provider; application permissions remain a separate decision." },
					{ p: "HumanAuthn" },
					{ p: "An authentication flow can combine a hardware-backed device signature with live face verification. The integration should specify whether the signature is produced through WebAuthn and how the device and person-verification results are bound to the same request." },
				],
			},
			{
				heading: "Common Usage and Examples",
				paragraphs: [
					"Customer sign-in: a portal uses WebAuthn for passkey access, while retaining its account enrollment, session, and recovery policies.",
					"Sensitive account changes: a service can require a fresh HumanAuthn check before registering a replacement authenticator or changing a recovery destination. It binds that result to the particular request rather than treating an earlier sign-in as approval of every later action.",
				],
			},
		],
		related: ["Passkey", "Authentication", "Authorization", "Public Key", "Digital Signature", "Account Recovery", "Proof of Presence", "HumanAuthn"],
		references: [
			{ label: "W3C, Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "FIDO Alliance, Passkeys", href: "https://fidoalliance.org/passkeys/" },
			{ label: "Passkey Central, Passkey Types", href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types" },
			{ label: "MDN, Web Authentication API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API" },
			{ label: "HumanAuthn product overview", href: "https://humanauthn.com/" },
		],
	},
	...glossaryTerms18,
	...glossaryOAuthTerms,
];
