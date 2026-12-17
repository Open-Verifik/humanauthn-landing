/** Guide: What is a security token. Body links use [[g:id|label]], [[a:slug|label]], [[u:path|label]], and [[x:url|label]]. */

export const securityTokenArticle = {
	slug: "security-token",
	category: "identity",
	date: "2026-12-17",
	title: "What Is a Security Token and How Does It Work?",
	metaTitle: "What Is a Security Token? Types and Uses — HumanAuthn",
	description:
		"Learn how security tokens work, compare security keys, passkeys and OAuth tokens, and understand token theft, API access, recovery and person verification.",
	summary:
		"A security token helps a system evaluate a sign-in or access request. Understanding what kind of token is involved—and what the system actually verifies—is essential to protecting the account behind it.",
	related: ["if-rsa-2048-were-broken", "multi-factor-authentication"],
	glossaryTerms: [
		"access-token",
		"authentication",
		"authorization",
		"two-factor-authentication",
		"private-key",
		"public-key",
		"webauthn",
		"hardware-root-of-trust",
		"passkey",
		"openid-connect",
		"oauth-2",
		"refresh-token",
		"jwt",
		"bearer-token",
		"jwk",
		"identity-provider",
		"pkce",
		"single-sign-on",
		"saml",
		"dpop",
		"sender-constrained-token",
		"mutual-tls",
		"phishing",
		"public-key-cryptography",
		"digital-signature",
		"public-key-infrastructure",
		"hash-function",
		"tls",
		"identity-proofing",
		"digital-identity",
		"proof-of-humanity",
		"proof-of-presence",
		"proof-of-authenticity",
		"liveness-detection",
		"presentation-attack-detection",
		"biometric-template",
		"biometric-tokenization",
		"biometric-root-of-trust",
		"account-recovery",
		"scim",
		"crypto-agility",
		"post-quantum-cryptography",
		"fapi",
		"customer-identity-and-access-management",
		"zero-trust",
	],
	intro: [
		"You approve a sign-in with a security key. A banking application sends an [[g:access-token|access token]] to an API. A workplace identity provider returns a signed sign-in result. All three involve credentials or protected evidence, but they do different jobs.",
		"This guide follows those jobs from authentication to application access, including where passkeys, OAuth, cryptographic keys, and person verification fit.",
	],
	sections: [
		{
			heading: "What is a security token?",
			blocks: [
				{
					p: "A security token is a physical or digital mechanism that supplies evidence used in an authentication or access decision. The term can refer to an authenticator, such as a security key or OTP generator, or to a digital artifact that a service issues and another system validates.",
				},
				{
					p: "The context determines the meaning. A physical authentication token helps you prove control of a registered credential. An issued token can communicate an authentication result or represent limited authority to call an API.",
				},
				{
					p: "Modern [[x:https://pages.nist.gov/800-63-4/sp800-63b.html|NIST authentication guidance]] uses the term authenticator for mechanisms previously called tokens. This distinction helps separate the tool used to sign in from credentials issued afterward.",
				},
				{
					p: "[[g:authentication|Authentication]] establishes control of an accepted authenticator. [[g:authorization|Authorization]] decides whether the requested action is permitted. A successful sign-in does not authorize every subsequent operation.",
				},
				{
					p: "In this article, security token concerns digital access. It does not mean an investment token representing an interest in an asset.",
				},
			],
		},
		{
			heading: "How does an authentication token work?",
			blocks: [
				{
					p: "An authenticator is first associated with an account. During sign-in, the service checks evidence produced using that authenticator. The mechanism determines what evidence is exchanged.",
				},
				{ h3: "One-time password tokens" },
				{
					p: "An OTP application or hardware device generates a short code from a protected shared secret and a changing input. [[x:https://www.rfc-editor.org/rfc/rfc4226.html|HOTP]] uses a counter; [[x:https://www.rfc-editor.org/rfc/rfc6238.html|TOTP]] uses time. The verifier checks the expected result and applies acceptance and replay rules.",
				},
				{
					p: "You enter the displayed code, but typing it does not turn the mechanism into a memorized-password factor. It demonstrates access to the relevant generator. If a password is also required, the [[a:multi-factor-authentication|combination]] can provide [[g:two-factor-authentication|two-factor authentication]].",
				},
				{
					p: "Short validity helps limit reuse, but an attacker can still relay a captured code during its acceptance window. OTPs therefore should not be treated as interchangeable with phishing-resistant public-key authentication.",
				},
				{ h3: "Public-key authenticators" },
				{
					p: "A public-key authenticator follows a different model. It holds or manages a [[g:private-key|private key]], while the service registers the corresponding [[g:public-key|public key]].",
				},
				{
					p: "For sign-in, the service supplies a fresh challenge. The authenticator produces a cryptographic response, and the service verifies that response under the registered key and the protocol's conditions.",
				},
				{
					p: "[[g:webauthn|WebAuthn]] provides the web-facing standard for registering and using such credentials. Its [[x:https://www.w3.org/TR/webauthn-3/|specification]] includes checks connecting authentication to the relying party and origin. The private key is not sent to the website as a reusable password.",
				},
				{
					p: "Both models depend on correct enrollment. Binding an attacker's authenticator to the wrong account creates a problem that stronger cryptography cannot repair.",
				},
			],
		},
		{
			heading: "What types of security tokens are available?",
			blocks: [
				{
					p: "Authentication mechanisms can be grouped by where credentials are managed and how users interact with them. Connection type—USB, NFC, or another interface—is useful operational information, but does not by itself explain the authentication protocol's security.",
				},
				{
					table: {
						headers: ["Mechanism", "What it contributes", "What to evaluate"],
						rows: [
							[
								"Hardware security key",
								"A separate authenticator that can hold public-key credentials",
								"Supported protocols, local verification, backup credentials, and replacement",
							],
							[
								"Smart card or certificate-based token",
								"A protected key used within an accepted certificate arrangement",
								"Certificate trust, readers, key protection, renewal, and revocation",
							],
							[
								"OTP device or application",
								"Codes derived from a shared secret and counter or time",
								"Secret protection, phishing exposure, replay checks, and recovery",
							],
							[
								"Platform authenticator",
								"Credential operations integrated into a supported phone or computer",
								"Device protection, user verification, credential portability, and account binding",
							],
						],
					},
				},
				{
					p: "A [[g:hardware-root-of-trust|hardware root of trust]] can protect specified key operations. It does not independently determine whether the application registered the right user or requested an authorized action.",
				},
				{ h3: "Where do passkeys fit?" },
				{
					p: "A [[g:passkey|passkey]] is a FIDO credential for passwordless public-key authentication. It may be managed through a credential provider or held on a separate security key. It is not the fingerprint, face, or PIN used to approve its operation.",
				},
				{
					p: "[[x:https://fidoalliance.org/passkeys/|FIDO's passkey guidance]] explains this credential-based approach. Synced and device-bound arrangements have different portability and recovery properties; it would be inaccurate to say every passkey permanently remains on one device.",
				},
				{
					p: "Local biometric verification authorizes use of the credential. In WebAuthn, the relying website receives the authentication response rather than the biometric sample used for that local check.",
				},
			],
		},
		{
			heading: "How do ID tokens, access tokens, and [[g:refresh-token|refresh tokens]] differ?",
			blocks: [
				{
					p: "Once authentication or authorization succeeds, applications may receive issued tokens. These artifacts are distinct from the authenticator used during sign-in.",
				},
				{
					table: {
						headers: ["Token", "Purpose", "Intended recipient", "Example"],
						rows: [
							[
								"ID token",
								"Communicate an authentication result and associated claims",
								"The OpenID Connect client",
								"A web application validates a sign-in result",
							],
							[
								"Access token",
								"Present authority to request protected resources",
								"The intended API or resource server",
								"An application reads permitted account information",
							],
							[
								"Refresh token",
								"Request replacement access tokens under an existing grant",
								"The authorization server",
								"An application renews API access when permitted",
							],
						],
					},
				},
				{
					p: "[[g:openid-connect|OpenID Connect]] adds an identity layer to OAuth. Its [[x:https://openid.net/specs/openid-connect-core-1_0.html#IDToken|Core specification]] defines the ID token and its validation context. An API access token serves a different recipient and should not be replaced with an ID token.",
				},
				{
					p: "[[g:oauth-2|OAuth 2.0]] defines the authorization framework around access and refresh tokens. The [[x:https://www.rfc-editor.org/rfc/rfc6749.html#section-1.4|OAuth specification]] permits access-token representations other than JWTs.",
				},
				{
					p: "For example, a travel application might receive permission to read a customer's itinerary. Its access token should not automatically grant permission to change the customer's recovery details or administer unrelated accounts.",
				},
				{ h3: "Is a [[g:jwt|JWT]] the same as a [[g:bearer-token|bearer token]]?" },
				{ p: "These terms describe different dimensions." },
				{
					table: {
						headers: ["Dimension", "Question it answers", "Examples"],
						rows: [
							["Token role", "What is this credential for?", "ID token, access token, refresh token"],
							["Representation", "How is information packaged?", "JWT or an opaque reference"],
							["Usage property", "What must the presenter demonstrate?", "Bearer possession or a required key-bound proof"],
						],
					},
				},
				{
					p: "A [[x:https://www.rfc-editor.org/rfc/rfc7519.html|JSON Web Token]] carries claims in a defined representation. A [[g:jwk|JSON Web Key]], or [[x:https://www.rfc-editor.org/rfc/rfc7517.html|JWK]], represents cryptographic key material. A JWK is not another API permission token.",
				},
				{
					p: "A signed JWT can still be a bearer token. Its issuer's signature protects the claims, but does not automatically require the caller to prove possession of a separate client key.",
				},
				{
					p: "Decoding a JWT also differs from validating it. [[x:https://www.rfc-editor.org/rfc/rfc8725.html|JWT security guidance]] requires appropriate algorithm and cryptographic checks, trusted issuer relationships, and the relevant audience and token-type rules.",
				},
			],
		},
		{
			heading: "What happens between sign-in and an API request?",
			blocks: [
				{
					p: "Consider a customer signing in to a financial application. In an OpenID Connect authorization-code flow, the application directs the customer to an [[g:identity-provider|identity provider]]. The provider completes the required authentication and authorization interaction.",
				},
				{
					p: "The application receives a code and exchanges it at the token endpoint. [[x:https://www.rfc-editor.org/rfc/rfc7636.html|Proof Key for Code Exchange]], or [[g:pkce|PKCE]], connects that exchange to a transaction-specific verifier. Intercepting the code alone should not allow redemption of a PKCE-protected exchange.",
				},
				{ figure: "oidc-code-flow" },
				{
					p: "Figure 1. A conceptual OpenID Connect authorization-code flow. Required client authentication, redirect validation, token checks, and request protections apply throughout.",
				},
				{
					p: "The client validates the ID token before using it to establish the appropriate sign-in context. It presents the access token to its intended API, which checks the credential and the requested access.",
				},
				{
					p: "Some resource servers validate JWT access tokens locally under a profile such as [[x:https://www.rfc-editor.org/rfc/rfc9068.html|RFC 9068]]. Others use [[x:https://www.rfc-editor.org/rfc/rfc7662.html|token introspection]] to obtain active state and authorization information from the authorization server.",
				},
				{
					p: "This can support [[g:single-sign-on|single sign-on]], but each application retains its own access responsibilities. [[g:saml|SAML]] is another federation standard commonly used for enterprise SSO; its assertions should not be treated as interchangeable with OAuth access tokens.",
				},
				{
					p: "The practical distinction is simple: authenticating at the identity provider, accepting an application session, and authorizing an API request are connected decisions with different checks.",
				},
			],
		},
		{
			heading: "Can a stolen security token be used by someone else?",
			blocks: [
				{ p: "The answer depends on what was stolen and what the receiving system requires." },
				{ h3: "Bearer-token replay" },
				{
					p: "With a [[x:https://www.rfc-editor.org/rfc/rfc6750.html|bearer access token]], an attacker who obtains the value may be able to reuse it while it remains accepted. The attacker does not necessarily need to repeat the customer's original authentication.",
				},
				{
					p: "A leaked application log illustrates the risk. The customer signed in correctly, but a diagnostic record captured the resulting credential. Protecting sign-in has not protected that later copy.",
				},
				{
					p: "[[x:https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html|OWASP's session-management guidance]] addresses the importance of protecting session identifiers and their lifecycle. Token handling deserves the same attention as the authentication screen.",
				},
				{ h3: "[[g:sender-constrained-token|Sender-constrained tokens]]" },
				{
					p: "A sender-constrained token requires additional proof associated with a bound cryptographic key. Obtaining only the token value should then be insufficient for a valid request under the selected mechanism.",
				},
				{
					p: "[[g:dpop|Demonstrating Proof of Possession, or DPoP]], adds application-level signed proofs. [[x:https://www.rfc-editor.org/rfc/rfc9449.html|RFC 9449]] defines how the server checks the proof and its relationship to the token and request.",
				},
				{
					p: "[[g:mutual-tls|Mutual TLS]] can instead bind accepted token use to the client's certificate relationship. [[x:https://www.rfc-editor.org/rfc/rfc8705.html|RFC 8705]] separates OAuth mTLS client authentication from certificate-bound token use. Authenticating the client at issuance does not automatically enable binding checks at the API.",
				},
				{
					p: "These mechanisms reduce particular replay opportunities. They do not prevent every attack against software that can invoke the legitimate key.",
				},
				{ h3: "Phishing, endpoint compromise, and incorrect permissions" },
				{
					p: "[[g:phishing|Phishing]] can target codes, sign-in sessions, or misleading approval requests. Compromised application code may misuse an available signing interface. Incorrect authorization can expose records even when every token is cryptographically valid.",
				},
				{
					p: "[[x:https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html|OWASP's authorization guidance]] recommends checking permissions on every request. An accepted customer credential must not become authority to read another customer's records simply because their identifier can be substituted.",
				},
			],
		},
		{
			heading: "What cryptography protects security tokens?",
			blocks: [
				{
					p: "[[g:public-key-cryptography|Public-key cryptography]] allows a verifier to check evidence without holding the corresponding private signing key. A [[g:digital-signature|digital signature]] supports integrity and a relationship to an accepted signing key.",
				},
				{
					p: "That relationship still needs a trust path. A registered credential, trusted issuer configuration, or [[g:public-key-infrastructure|public key infrastructure]] can establish why a key is accepted. A key included in an incoming message is not automatically authoritative.",
				},
				{
					p: "[[x:https://www.rfc-editor.org/rfc/rfc7515.html|JSON Web Signature]] provides signature or MAC protection for structured messages. [[x:https://www.rfc-editor.org/rfc/rfc7516.html|JSON Web Encryption]] addresses encrypted content. A readable signed token should not be described as confidential merely because it is protected against undetected changes.",
				},
				{
					p: "A [[g:hash-function|hash function]] can support integrity-related constructions, but a plain digest alone does not prove who supplied the content.",
				},
				{
					p: "[[g:tls|Transport Layer Security]] protects communications between endpoints. It works alongside token validation; an HTTPS connection does not make an untrusted issuer trustworthy or repair an overbroad permission grant.",
				},
			],
		},
		{
			heading: "Does a valid token prove that the right person is present?",
			blocks: [
				{
					p: "A token can establish a narrow technical fact while leaving a person-related question unanswered. An accepted signature may demonstrate use of a key; an accepted access token may demonstrate authority within a grant.",
				},
				{
					p: "[[g:identity-proofing|Identity proofing]] concerns evidence connecting an applicant with a claimed identity. [[g:digital-identity|Digital identity]] is the representation a service uses. Neither should be silently inferred from the mere existence of a valid token.",
				},
				{
					p: "[[g:proof-of-humanity|Proof of humanity]] and [[g:proof-of-presence|proof of presence]] concern human participation under a defined method. [[g:proof-of-authenticity|Proof of authenticity]] concerns the source and integrity of evidence. These conclusions require their own supporting checks.",
				},
				{ h3: "How HumanAuthn can complement passkeys and tokens" },
				{
					p: "HumanAuthn's [[g:passkey#how-passkeys-work-with-humanauthn|passkey overview]] describes a complementary pattern: a passkey supplies credential authentication, while a configured HumanAuthn check contributes verification against the person enrolled for the account.",
				},
				{
					p: "A service could use passkeys for routine access and require fresh person verification before changing a recovery method. It must bind the result to the intended account, session, and action. An earlier successful face check should not become unlimited approval for future changes.",
				},
				{
					p: "For such workflows, [[g:liveness-detection|liveness detection]] and [[g:presentation-attack-detection|presentation attack detection]] address aspects of biometric capture. They do not independently establish the user's authority or understanding of the transaction.",
				},
				{
					p: "A [[g:biometric-template|biometric template]] is a recognition representation. [[g:biometric-tokenization|Biometric tokenization]] concerns a protected representation within a defined construction; it is a separate concept from an OAuth access token.",
				},
				{
					p: "A [[g:biometric-root-of-trust|biometric root of trust]] describes an architectural relationship to enrolled biometric characteristics. Its actual guarantees depend on enrollment, capture, cryptographic protection, recovery, and application policy.",
				},
			],
		},
		{
			heading: "How should organizations manage security tokens?",
			blocks: [
				{
					p: "Token security continues after issuance. Organizations need to know which credentials exist, what they authorize, how long they remain accepted, and how they are replaced or withdrawn.",
				},
				{
					p: "Limit authority. Issue access appropriate to the intended API and task. Validate recipient and permissions at the receiving service, including customer or organization boundaries.",
				},
				{
					p: "Protect renewal. A refresh token can sustain access beyond one access token's lifetime. [[x:https://www.rfc-editor.org/rfc/rfc9700.html#section-4.14|OAuth security best practice]] requires public-client refresh tokens to use sender constraints or rotation to address replay.",
				},
				{
					p: "Define revocation. [[x:https://www.rfc-editor.org/rfc/rfc7009.html|RFC 7009]] specifies an OAuth token-revocation endpoint. Teams must also understand how APIs learn of revocation. Deleting a local token copy does not necessarily invalidate copies elsewhere.",
				},
				{
					p: "Design recovery. [[g:account-recovery|Account recovery]] controls how a legitimate customer replaces lost access. Enrollment of a replacement authenticator should require sufficient authority and appropriate notifications.",
				},
				{
					p: "Plan offboarding. In workforce environments, [[g:scim|SCIM]] can support account provisioning and deprovisioning. Teams still need to establish what happens to application sessions, authenticators, and outstanding tokens when a relationship ends.",
				},
				{
					p: "Maintain cryptographic flexibility. [[g:crypto-agility|Crypto agility]] includes updating accepted algorithms, keys, libraries, and dependent verifiers. A migration is incomplete if an old, vulnerable acceptance route remains available.",
				},
				{
					p: "[[g:post-quantum-cryptography|Post-quantum cryptography]] belongs in that longer-term planning. [[x:https://csrc.nist.gov/projects/post-quantum-cryptography|NIST's program]] provides standardized alternatives for specified cryptographic functions. Replacing a signature algorithm does not prevent stolen sessions or incorrect access decisions.",
				},
			],
		},
		{
			heading: "How are security tokens used in practice?",
			blocks: [
				{ h3: "Banking and sensitive APIs" },
				{
					p: "A financial application obtains permission to read selected account information. The API validates the token and the permitted resources. Initiating a payment requires its own accepted authority and any required approval.",
				},
				{
					p: "[[g:fapi|FAPI]] provides security profiles for sensitive OAuth-based integrations. The [[x:https://openid.net/specs/fapi-security-profile-2_0-final.html|FAPI 2.0 Security Profile]] specifies a coordinated set of controls; implementing one token-binding feature does not establish conformance with the entire profile.",
				},
				{ h3: "Customer accounts and e-commerce" },
				{
					p: "A retailer's [[g:customer-identity-and-access-management|customer identity and access management]] system handles sign-in and credential changes. Its order API checks both token permissions and ownership of the requested order.",
				},
				{
					p: "A refund-destination change may require additional verification. The application must connect that verification to the exact change rather than accept an unrelated recent success.",
				},
				{ h3: "Workforce access" },
				{
					p: "An employee uses a security key to authenticate through the company's identity provider. Connected applications create their own sessions and enforce their own roles.",
				},
				{
					p: "A [[g:zero-trust|zero trust]] approach avoids treating a valid initial sign-in or corporate network location as permanent authority. Role changes, account suspension, and sensitive requests still need appropriate policy enforcement.",
				},
			],
		},
		{
			heading: "How do you choose the right security-token approach?",
			blocks: [
				{
					p: "Start with the operation and the consequences of misuse. A routine customer sign-in, a service reading account data, and approval of a recovery change need different evidence.",
				},
				{ p: "Use these questions when evaluating a design:" },
				{
					p: "What is being established? Identify whether the mechanism supports credential control, a sign-in result, API authority, or fresh person verification.",
				},
				{
					p: "Who validates it? Name the relying application or API and the issuer or registered key it trusts.",
				},
				{
					p: "What does a copied value enable? Assess whether possession alone is sufficient and where additional key proofs are enforced.",
				},
				{
					p: "What limits its authority? Define the intended recipient, permitted actions, lifetime, and resource ownership checks.",
				},
				{
					p: "How does legitimate replacement work? Explain recovery, backup credentials, renewal, and removal of superseded access.",
				},
				{
					p: "How is a sensitive action approved? Connect any additional verification to the actual account, recipient, and requested change.",
				},
				{
					p: "The answers should describe a complete customer or application journey. A strong authenticator can coexist with a weak session, an overbroad access token, or an unsafe replacement process.",
				},
			],
		},
		{
			heading: "Frequently asked questions",
			faq: true,
			blocks: [
				{ h3: "Is a security token the same as a password?" },
				{
					p: "No. An authenticator may generate codes or prove use of a private key. An issued token can represent a protected result or access grant. A password is a memorized secret. Their storage, verification, and compromise consequences differ.",
				},
				{ h3: "Is a passkey a security token?" },
				{
					p: "A passkey is a public-key authentication credential. It can be used through a security key or another supported authenticator or credential provider. It should be distinguished from the access token an application may receive after sign-in.",
				},
				{ h3: "Can a security token provide MFA?" },
				{
					p: "Yes, depending on the mechanism and deployment. A possession-based authenticator can be combined with another factor, and some authenticators require a PIN or biometric activation. Two screens or two credentials from the same factor category do not automatically establish [[a:multi-factor-authentication|MFA]].",
				},
				{ h3: "Does DPoP prove that a person approved a payment?" },
				{
					p: "No. DPoP establishes specified key-bound request evidence. It does not sign the complete HTTP request body or independently prove informed approval of a payment amount and recipient. Those requirements need additional transaction controls.",
				},
				{ h3: "What happens when a token or security key is lost?" },
				{
					p: "The service should follow its replacement, revocation, and recovery process. The consequences depend on whether the lost item is an authenticator, an issued token, or the key required to use a bound token.",
				},
				{ h3: "Are all security tokens quantum-safe?" },
				{
					p: "No universal answer applies. Security depends on the algorithms and protocols actually used. HumanAuthn's guide to [[a:if-rsa-2048-were-broken|what an RSA-2048 break would change]] explains why the role of each cryptographic key matters.",
				},
			],
		},
		{
			heading: "Evaluate the complete access journey",
			blocks: [
				{
					p: "Choose token mechanisms by the evidence and protection the application needs: credential control, a trusted sign-in result, limited API authority, key-bound presentation, or fresh participation by the enrolled person.",
				},
				{
					p: "For sensitive workflows, HumanAuthn can complement established credentials and identity protocols with person verification. [[u:/en/book-meeting/|Explore a verification flow with HumanAuthn]] to discuss how those checks connect to your account, recovery, and transaction policies.",
				},
			],
		},
	],
};
