/**
 * OAuth tokens and transport-security glossary terms.
 * English copy follows the source document. Topic maps to Identity Standards and Protocols.
 */

export const glossaryOAuthTerms = [
	{
		id: "pkce",
		term: "PKCE",
		aliases: ["Proof Key for Code Exchange"],
		title: "What Is PKCE? OAuth 2.0 Code Protection — HumanAuthn",
		description: "Learn how PKCE protects the OAuth 2.0 authorization code flow with a code verifier and challenge, and how it differs from token binding.",
		topic: "Identity Standards and Protocols",
		definition: "PKCE, short for Proof Key for Code Exchange, is an OAuth 2.0 extension that links an authorization code to a transaction-specific secret, helping prevent someone who intercepts the code from exchanging it for tokens.",
		sections: [
			{
				heading: "What is PKCE?",
				paragraphs: [
					"PKCE adds a verification step to the OAuth authorization code flow. The application creates a temporary secret before sending the user to the authorization server. Later, the application must present that secret when it exchanges the returned code for tokens.",
					"RFC 7636 calls the secret a code verifier and the value sent in the authorization request a code challenge. With the S256 method, the challenge is derived by hashing the verifier. Observing the challenge therefore does not reveal the original secret.",
					"PKCE protects a particular exchange. It is different from a client secret, which authenticates a confidential application, and from a passkey, which can authenticate a user account. A confidential client can use both client authentication and PKCE because they address different parts of the flow.",
					"The protection is also distinct from sender-constrained access tokens. PKCE operates before token issuance; it does not automatically require a key-bound proof on later API requests. An application that needs protection against replay of a stolen access token must address that separately.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Create a fresh verifier. The client generates an unpredictable value for this authorization attempt and keeps it associated with the user's initiating session. Reusing one value across customers undermines the transaction relationship.",
					"Derive and send the challenge. Using S256, the client hashes the verifier with SHA-256 and base64url-encodes the digest without padding. It sends code_challenge and code_challenge_method=S256 in the authorization request.",
					"Receive the authorization code. After the authorization server completes the relevant user interaction, it returns a code through the registered redirect URI. The server has recorded which challenge belongs to that code.",
					"Exchange the code with the verifier. The client sends the code and code_verifier to the token endpoint over TLS, together with any required client authentication and other protocol parameters.",
					"Validate before issuing tokens. The server derives a challenge from the supplied verifier and compares it with the recorded value. A missing or incorrect verifier must not produce a successful exchange for a code protected by PKCE.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"An authorization code passes through a browser redirect and can encounter interception or misrouting risks. PKCE makes the code alone insufficient for redemption. This is particularly useful for applications that cannot safely maintain a shared client secret.",
					"OAuth security best practice requires PKCE for public clients and recommends it for confidential clients. Its guidance also favors challenge methods that keep the verifier out of the authorization request, such as S256.",
					"PKCE belongs within a complete flow: trusted authorization-server configuration, exact redirect handling, transaction binding, and protected application sessions still matter. Applications using several authorization servers also need to prevent issuer confusion; RFC 9207 defines an issuer response parameter for that purpose.",
					"PKCE can protect the code exchange in a sign-in journey that also includes person verification. The application must still connect the verified person, the intended account, and the correct transaction; PKCE itself makes no biometric or identity-proofing claim.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Mobile sign-in: a customer opens an application, authenticates in the browser, and returns to the app. The native-app OAuth guidance describes using an external user agent and PKCE in this setting.",
					"Browser applications: a public client uses authorization code with PKCE while separately protecting browser state and token handling. The code verifier is a temporary exchange secret, not a permanent user credential.",
					"Server-based applications: a web application's backend authenticates itself at the token endpoint and also supplies the verifier associated with the customer's authorization attempt.",
					"Interrupted authorization: if the application loses the verifier before completing the exchange, it restarts authorization rather than treating an otherwise valid code as sufficient.",
				],
			},
		],
		related: ["OAuth 2.0", "Access Token", "Refresh Token", "Authentication", "Authorization", "Sender-Constrained Token", "DPoP", "Mutual TLS", "Passkey", "WebAuthn"],
		relatedParagraphs: [
			"OAuth 2.0, Access Token, Refresh Token, Authentication, and Authorization explain the wider flow. Sender-Constrained Token, DPoP, and Mutual TLS explain protections that can apply after token issuance.",
			"Passkey and WebAuthn describe account-authentication mechanisms that can participate in the user interaction without replacing PKCE.",
		],
		references: [
			{ label: "RFC 7636", href: "https://www.rfc-editor.org/rfc/rfc7636.html" },
			{ label: "OAuth security best practice", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "RFC 9207", href: "https://www.rfc-editor.org/rfc/rfc9207.html" },
		],
	},
	{
		id: "jwt",
		term: "JSON Web Token (JWT)",
		aliases: ["JWT", "JSON Web Token"],
		title: "What Is a JWT? JSON Web Tokens Explained — HumanAuthn",
		description: "Understand JSON Web Tokens, their claims and cryptographic protection, and the difference between decoding a JWT and validating it.",
		topic: "Identity Standards and Protocols",
		definition: "A JSON Web Token, or JWT, is a compact format for carrying JSON claims between parties, commonly protected with a digital signature, a message authentication code, or encryption under a defined application profile.",
		sections: [
			{
				heading: "What is a JSON Web Token (JWT)?",
				paragraphs: [
					"A JWT carries statements called claims. A claim might identify an issuer, describe a subject, name an intended recipient, or establish an expiration time. RFC 7519 defines the format and registered claim names; an application profile determines which claims are required and what they mean.",
					"JWT is a format rather than one type of permission. An OAuth access token can be a JWT, and an OpenID Connect ID token is a JWT, but they serve different recipients and purposes. A system must know which kind of token it expects before interpreting the claims.",
					"A commonly encountered signed JWT has three dot-separated parts: an encoded header, encoded claims, and cryptographic protection. JSON Web Signature supplies signature or MAC protection. JSON Web Encryption provides an encrypted representation with different processing rules.",
					"Encoding does not provide confidentiality. Someone who obtains an ordinary signed JWT can generally decode its header and payload. Signing helps establish integrity under an accepted key; it does not hide personal information or make every claim appropriate for every service.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Define the token's purpose. The issuer and recipient follow an agreed profile. For example, a token intended for an orders API should have a different acceptance context from an ID token intended for a sign-in client.",
					"Populate the claims. The issuer includes the information required for that purpose. Common names include iss for issuer, sub for subject, aud for audience, and exp for expiration. The presence of these names alone does not establish validity.",
					"Apply cryptographic protection. The issuer uses the profile's allowed construction and key. The header identifies relevant processing information, but the recipient must enforce its own accepted algorithms and token types.",
					"Verify the complete token. The recipient checks cryptographic protection using trusted key material, then evaluates required issuer, audience, time, and other profile conditions. Decoding the JSON is only a parsing step.",
					"Apply the application's decision. After validation, the application checks the requested action and resource against its access rules. A valid token for one customer must not expose another customer's records.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"JWTs let systems exchange protected claims in a widely supported representation. An API can validate an appropriately issued JWT locally, which can reduce the need for a lookup on every request. Local validation also creates lifecycle questions: a valid signature does not reveal every later account suspension.",
					"JWT security guidance emphasizes algorithm verification, trusted issuer relationships, audience checks, and separation between token types. These controls prevent a plausible token from being accepted in the wrong security context.",
					"The OAuth JWT access-token profile defines more specific requirements for JWT access tokens. OpenID Connect separately defines ID tokens. Sharing a format does not make those tokens interchangeable.",
					"A JWT can carry a result originating from a person-verification workflow if an integration defines that claim. The application must still establish who issued the result, which person and event it concerns, and how fresh it must be. The JWT label alone makes no claim about liveness.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"API access: an orders service accepts a JWT issued for that API, checks the permitted operations, and confirms that the requested order belongs to the relevant customer.",
					"Federated sign-in: a client validates an ID token using OpenID Connect rules. It does not forward that ID token as a substitute for an API access token.",
					"Verification results: an application receives a protected claim about a completed check and binds it to the pending operation. An old result for profile access should not automatically approve a new payment.",
					"Incident handling: a team distinguishes token expiration from revocation and account-session termination. Changing a password does not, by itself, explain whether every previously issued JWT will stop being accepted.",
				],
			},
		],
		related: ["JSON Web Key", "Digital Signature", "Hash Function", "Public-Key Cryptography", "Access Token", "Bearer Token", "Sender-Constrained Token", "Authentication", "Authorization", "Digital Identity"],
		relatedParagraphs: [
			"JSON Web Key, Digital Signature, Hash Function, and Public-Key Cryptography explain underlying representations and protection. Access Token, Bearer Token, and Sender-Constrained Token describe roles or usage properties a JWT may have.",
			"Authentication, Authorization, and Digital Identity explain how validated claims support a larger decision.",
		],
		references: [
			{ label: "RFC 7519", href: "https://www.rfc-editor.org/rfc/rfc7519.html" },
			{ label: "JSON Web Signature", href: "https://www.rfc-editor.org/rfc/rfc7515.html" },
			{ label: "JSON Web Encryption", href: "https://www.rfc-editor.org/rfc/rfc7516.html" },
		],
	},
	{
		id: "jwk",
		term: "JSON Web Key (JWK)",
		aliases: ["JWK", "JSON Web Key"],
		title: "What Is a JWK? JSON Web Keys Explained — HumanAuthn",
		description: "Learn how JSON Web Keys represent cryptographic keys, how JWK Sets support token verification, and why key publication requires trusted configuration.",
		topic: "Identity Standards and Protocols",
		definition: "A JSON Web Key, or JWK, is a JSON representation of a cryptographic key and its associated parameters. A JWK Set groups multiple such representations in one JSON document.",
		sections: [
			{
				heading: "What is a JSON Web Key (JWK)?",
				paragraphs: [
					"JWK provides a common way for software to describe and exchange key material. RFC 7517 defines the structure, including the key type and optional information about intended use. A public verification key can be represented as a JWK, but the format can also contain private or symmetric secret material.",
					"A public JWK Set is often called a JWKS. An issuer can publish its public verification keys so recipients can check signed tokens. This does not mean every JWK is safe to publish: secret fields belong within the relevant protection boundary.",
					"The fields depend on the key type. JSON Web Algorithms defines, for example, RSA parameters such as n and e and elliptic-curve parameters such as crv, x, and y. Optional metadata can describe an algorithm, intended use, or supported key operations.",
					"A key identifier, kid, helps select a key from an accepted set. It is a label, not a certificate of trust. Receiving a key with a familiar identifier does not establish that the key belongs to the expected issuer or is authorized for the intended operation.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish the trusted issuer. The application begins with accepted configuration or a validated discovery process. It must know whose keys it intends to accept before using a token-supplied key identifier.",
					"Obtain the appropriate key set. Authorization-server metadata can publish a jwks_uri identifying the issuer's JWK Set endpoint. The recipient checks that metadata and transport belong to its configured trust relationship.",
					"Select a compatible key. The recipient considers the token's key identifier where applicable, along with the accepted algorithm, key type, and permitted purpose. A matching name alone is insufficient.",
					"Perform cryptographic verification. The selected public key is used under the token's required validation profile. Signature validation is followed by issuer, audience, time, and other claim checks.",
					"Handle key changes. The issuer publishes replacement public material and the recipient refreshes its accepted set under controlled caching rules. Retaining or removing older keys depends on token lifetimes, compromise response, and the deployment's policy.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"JWK Sets make key distribution and rotation easier to coordinate across services. A verifier can obtain the issuer's currently published public material without receiving its private signing key. This separation supports independent verification.",
					"The distribution channel is part of security. Automatically following arbitrary key URLs from untrusted tokens can substitute the attacker's trust source for the application's configured issuer. JWT best practices require the cryptographic keys to belong to the claimed issuer.",
					"JWK thumbprints provide a defined way to identify key material by hashing a canonical representation. A thumbprint is different from an arbitrary kid and does not independently prove ownership, approval, or legal identity.",
					"Publishing a key set is also an operational commitment. Teams need a plan for cache refresh, temporary endpoint failures, unknown identifiers, and emergency replacement. Otherwise a routine signing-key change can either interrupt valid traffic or leave outdated authority accepted longer than intended.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Token verification: a customer API retrieves the accepted issuer's public JWK Set and uses the appropriate key to validate incoming JWT access tokens.",
					"Planned rotation: the issuer makes new verification material available before using the corresponding private key for new tokens. Recipients retain only the older material still needed under the agreed acceptance policy.",
					"DPoP: a proof includes a public JWK so the server can verify the request's key proof. The server must also check that this key matches the token's binding.",
					"HumanAuthn-related integration: a service that receives signed verification results manages the result issuer's keys separately from customer authentication keys. Accepting one key for results does not grant it authority to sign every other token type.",
				],
			},
		],
		related: ["Public Key", "Private Key", "Digital Signature", "Public-Key Cryptography", "JSON Web Token", "Public Key Infrastructure", "DPoP", "Sender-Constrained Token", "Crypto Agility"],
		relatedParagraphs: [
			"Public Key, Private Key, Digital Signature, and Public-Key Cryptography explain key roles. JSON Web Token describes one common consumer of JWK-based verification.",
			"Public Key Infrastructure, DPoP, Sender-Constrained Token, and Crypto Agility explain trust distribution, key binding, and replacement across a system.",
		],
		references: [
			{ label: "RFC 7517", href: "https://www.rfc-editor.org/rfc/rfc7517.html" },
			{ label: "JSON Web Algorithms", href: "https://www.rfc-editor.org/rfc/rfc7518.html" },
			{ label: "Authorization-server metadata", href: "https://www.rfc-editor.org/rfc/rfc8414.html" },
		],
	},
	{
		id: "access-token",
		term: "Access Token",
		aliases: [],
		title: "What Is an Access Token? OAuth API Access — HumanAuthn",
		description: "Understand how access tokens authorize API requests, how scope and audience limit their use, and how they differ from ID tokens and refresh tokens.",
		topic: "Identity Standards and Protocols",
		definition: "An access token is a credential issued to a client for requesting access to protected resources within an authorization context, such as an allowed scope, intended API, and period of validity.",
		sections: [
			{
				heading: "What is an Access Token?",
				paragraphs: [
					"An access token lets an application present authority to a protected service. In OAuth terminology, the authorization server issues the token and the resource server evaluates it when the application calls an API.",
					"OAuth 2.0 defines the access-token role without requiring one universal token format. A token may be an opaque reference interpreted through server-side information, or it may contain protected claims in a format such as JWT.",
					"The role is different from an ID token. An ID token communicates an authentication result to an OpenID Connect client. An access token is intended for the protected resource. A refresh token has another role: obtaining replacement access tokens from the authorization server.",
					"Access tokens also have different usage properties. A bearer token can be used by a party that obtains it, subject to the service's acceptance checks. A sender-constrained token additionally requires proof associated with a bound key. Neither property is determined solely by whether the token looks like a JWT.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Obtain an authorization context. The client completes a supported grant, such as authorization code with PKCE or a machine-to-machine flow. Depending on the grant, the context may concern a person, an application, or both.",
					"Issue a limited credential. The authorization server determines permitted resources, scope, lifetime, and any key binding. Resource indicators let clients explicitly identify the protected resources for which they request access.",
					"Present the token correctly. The client sends the credential using the API's required scheme over a protected connection. It does not place a refresh token or ID token in the request as a substitute.",
					"Validate at the resource server. The API follows its token profile. It may validate a JWT locally or use token introspection to obtain the active state and authorization information from the authorization server.",
					"Enforce the requested action. The service evaluates scope, intended recipient, time conditions, key proof where required, and its own resource rules. Reading one customer's records does not imply permission to read every record in the same API.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Access tokens separate the client's API authority from the user's primary sign-in credential. An application can receive limited access without learning the user's password. The practical value depends on how narrowly that authority is defined and consistently enforced.",
					"Scope and audience answer different questions. Scope describes permitted categories of action; audience identifies the intended recipient. An accounting token with read permission should not automatically be accepted by an unrelated identity-management service.",
					"The JWT access-token profile gives one interoperable representation and validation model. A different token format can be appropriate when its issuer and recipient share a supported validation method.",
					"A service may also require stronger or more recent authentication for a sensitive operation. OAuth step-up authentication defines a way to communicate such requirements. This is relevant when a design adds person verification before a high-impact change; a token's existence alone does not establish fresh participation.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Open banking: a client receives authority to read specified account information. Payment initiation requires its own accepted authorization and permissions.",
					"E-commerce: a storefront requests an orders API using an access token. The API checks both the allowed operation and the relationship between the customer and the requested order.",
					"Backend services: a billing service receives a token representing its application authority. The service account does not become a human customer merely because both use access tokens.",
					"Sensitive profile changes: a customer can read a profile under an existing token while a recovery-address change requires a fresh verification step and a separately authorized request.",
				],
			},
		],
		related: ["OAuth 2.0", "Authorization", "PKCE", "Refresh Token", "Bearer Token", "Sender-Constrained Token", "JSON Web Token", "Authentication", "Digital Identity", "DPoP", "Mutual TLS"],
		relatedParagraphs: [
			"OAuth 2.0, Authorization, PKCE, Refresh Token, Bearer Token, and Sender-Constrained Token explain issuance and use.",
			"JSON Web Token describes a possible format. Authentication, Digital Identity, DPoP, and Mutual TLS explain related identity evidence and key-bound request protections.",
		],
		references: [
			{ label: "OAuth 2.0", href: "https://www.rfc-editor.org/rfc/rfc6749.html" },
			{ label: "Resource indicators", href: "https://www.rfc-editor.org/rfc/rfc8707.html" },
			{ label: "token introspection", href: "https://www.rfc-editor.org/rfc/rfc7662.html" },
		],
	},
	{
		id: "refresh-token",
		term: "Refresh Token",
		aliases: [],
		title: "What Is a Refresh Token? OAuth Sessions — HumanAuthn",
		description: "Learn how refresh tokens obtain new access tokens, why rotation and sender constraints matter, and how refresh differs from reauthentication.",
		topic: "Identity Standards and Protocols",
		definition: "A refresh token is a credential a client presents to an authorization server to obtain new access tokens under an existing authorization grant, when the server's policy permits continued access.",
		sections: [
			{
				heading: "What is a Refresh Token?",
				paragraphs: [
					"A refresh token supports continuity after an access token expires. The application returns to the token endpoint rather than asking the user to repeat the full authorization experience every time an API credential needs replacement.",
					"In the OAuth framework, a refresh token is intended for the authorization server. It is not the credential the client should send to an ordinary resource API. Issuance is optional, and the server decides which clients and grants can receive one.",
					"Refresh tokens are often longer-lived than access tokens, but the name does not guarantee a particular lifetime or format. An authorization server can expire, revoke, rotate, or otherwise restrict their use according to its supported design.",
					"Successful refresh also differs from fresh user authentication. It demonstrates that the request meets the refresh protocol's acceptance conditions. It does not necessarily mean that the customer is currently present, has completed a new biometric check, or has approved a particular business transaction.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Issue the refresh credential selectively. Following an eligible grant, the server returns a refresh token alongside an access token. It associates the credential with the client and the authorized resources and scope.",
					"Keep it within the intended client boundary. The application protects the credential in storage and transit. A backend-held refresh token and one held by a public application have different exposure paths.",
					"Request replacement access. The client sends a refresh request to the authorization server over TLS and supplies required client authentication or key proof. It requests only access permitted by the existing grant.",
					"Check continuing validity. The server evaluates the credential, client relationship, relevant expiration or revocation state, and replay protections. An expired access token does not oblige the server to accept its associated refresh token.",
					"Replace or constrain the credential. Under rotation, the server issues a new refresh token and invalidates the old one while retaining information needed to detect reuse. With sender constraints, accepted use additionally depends on the associated key proof.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"A stolen refresh token can sustain access beyond the lifetime of one access token. Protecting only the short-lived API credential therefore leaves a valuable renewal path exposed.",
					"Current OAuth security guidance requires public-client refresh tokens to use sender constraints or rotation to address replay. The choice affects incident detection, recovery, and the application's handling of concurrent requests.",
					"Rotation needs deliberate client behavior. Two legitimate refresh attempts made at the same time can complicate reuse detection and replacement handling. Applications should coordinate renewal and follow the server's documented behavior rather than repeatedly retrying a superseded credential.",
					"Token revocation provides a standardized endpoint for withdrawing supported tokens. The effect on related access tokens and the time at which APIs learn of a change depend on the deployment's lifecycle and validation arrangements.",
					"For operations requiring current person participation, a service can demand a separate step-up event. RFC 9470 addresses authentication strength and recentness. A refreshed token should not silently be interpreted as newly verified human presence.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Mobile continuity: an application obtains a replacement access token when the customer returns. If the refresh grant is no longer valid, it guides the customer through the required sign-in flow.",
					"Suspected theft: reuse of a rotated credential triggers the server's response policy. The application handles loss of the grant as an access event that may require reauthentication.",
					"HumanAuthn-related step-up: a service permits ordinary session renewal while separately requiring fresh person verification before replacing an account's recovery method.",
					"Logout design: a product defines whether logout clears local credentials, revokes a refresh grant, terminates a server session, or performs several of these actions. The user-facing result should match the actual scope.",
				],
			},
		],
		related: ["Access Token", "OAuth 2.0", "Authorization", "Account Recovery", "Sender-Constrained Token", "DPoP", "Mutual TLS", "Bearer Token", "Authentication", "Proof of Presence"],
		relatedParagraphs: [
			"Access Token, OAuth 2.0, Authorization, and Account Recovery explain the surrounding lifecycle.",
			"Sender-Constrained Token, DPoP, Mutual TLS, and Bearer Token explain possession and replay properties. Authentication and Proof of Presence explain evidence that a refresh operation does not independently supply.",
		],
		references: [
			{ label: "OAuth framework", href: "https://www.rfc-editor.org/rfc/rfc6749.html" },
			{ label: "Current OAuth security guidance", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "Token revocation", href: "https://www.rfc-editor.org/rfc/rfc7009.html" },
		],
	},
	{
		id: "bearer-token",
		term: "Bearer Token",
		aliases: [],
		title: "What Is a Bearer Token? API Token Security — HumanAuthn",
		description: "Understand bearer-token access, why stolen tokens can be replayed, and how bearer usage differs from JWT formatting and sender-constrained tokens.",
		topic: "Identity Standards and Protocols",
		definition: "A bearer token is a token whose use does not require the presenter to prove possession of a separate cryptographic key. A party that obtains a valid token may be able to exercise its associated authority.",
		sections: [
			{
				heading: "What is a Bearer Token?",
				paragraphs: [
					"Bearer describes a usage property. RFC 6750 defines bearer-token use with OAuth access tokens: the token is presented as the credential, without a separate proof-of-possession requirement.",
					"The resource server still validates the token and applies access policy. Possession does not bypass expiration, audience restrictions, scope, or account and resource checks. The defining issue is that the token itself does not distinguish the intended presenter from another party holding the same value.",
					"Bearer and JWT answer different questions. JWT describes a representation; bearer describes how a token can be used. A signed JWT access token may have bearer semantics, and an opaque reference token can have them too.",
					"The signature on an issuer-created JWT is also different from proof supplied by the client. It can show that protected claims correspond to an accepted issuer key. It does not, by itself, prove that the person presenting those claims controls a separate customer key or is currently participating.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Receive an access token. The authorization server issues the client a credential under an accepted grant and indicates the applicable token type. The client follows that type's presentation rules.",
					"Send it over TLS. In a typical OAuth API call, the client uses the Authorization header with the Bearer scheme. The real token value must be treated as a credential even when its contents are readable.",
					"Validate the credential. The API verifies the token through its supported local or server-assisted method. It evaluates relevant issuer, recipient, lifetime, and permission conditions.",
					"Apply resource authorization. The API checks whether this request is permitted for the relevant account, organization, and object. A valid token is one input to that decision.",
					"Limit exposure and duration. The application avoids disclosing the value through logs, analytics, debugging tools, or unnecessary intermediaries. Expiration and lifecycle controls limit accepted use according to the deployment's policy.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Bearer tokens are straightforward to use across HTTP APIs, but copying the credential can copy its practical authority. Encrypting transport protects the connection; it does not recover a token already leaked through an application or endpoint.",
					"An important consequence is that strong sign-in and subsequent API access are separate boundaries. A customer may authenticate with a passkey while the resulting application session still relies on bearer access tokens. The later token's handling deserves its own assessment.",
					"The OAuth security best practice recommends sender-constraining access tokens to reduce misuse of stolen credentials. The accepted method and deployment still determine the protection.",
					"DPoP adds application-level key proofs; OAuth mutual TLS can bind tokens to client certificates. Using TLS or a signed JWT alone does not automatically enable either mechanism.",
					"Teams should distinguish the token from the operation it permits. A readable profile token is a different exposure from one accepted for recovery changes. Clear audience and permission boundaries make a leaked credential less broadly useful and make incident analysis more precise.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"A leaked application log: if an accepted bearer token appears in a diagnostic record, another party may reuse it until the relevant acceptance conditions stop being met.",
					"A JWT API request: an API validates the issuer's signature and claims, but requires no client key proof. The token still has bearer semantics.",
					"Passkey sign-in: a customer uses WebAuthn to sign in, then the application receives a bearer token. The passkey has protected the authentication exchange; it has not automatically bound later API requests to that credential.",
					"Sensitive operations: a service requires an additional, request-bound verification event before account recovery changes. Possession of an ordinary access token is insufficient for that operation under the application's policy.",
				],
			},
		],
		related: ["Access Token", "JSON Web Token", "Refresh Token", "Sender-Constrained Token", "DPoP", "Mutual TLS", "Authentication", "Authorization", "Proof of Presence"],
		relatedParagraphs: [
			"Access Token identifies a credential's API role. JSON Web Token describes one possible format. Refresh Token supports renewal through a different endpoint.",
			"Sender-Constrained Token, DPoP, Mutual TLS, Authentication, Authorization, and Proof of Presence explain key proofs and the person-related evidence that bearer possession alone does not establish.",
		],
		references: [
			{ label: "RFC 6750", href: "https://www.rfc-editor.org/rfc/rfc6750.html" },
			{ label: "OAuth security best practice", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "DPoP", href: "https://www.rfc-editor.org/rfc/rfc9449.html" },
		],
	},
	{
		id: "sender-constrained-token",
		term: "Sender-Constrained Token",
		aliases: [],
		title: "What Is a Sender-Constrained Token? — HumanAuthn",
		description: "Learn how sender-constrained tokens bind OAuth credentials to a key, how DPoP and mutual TLS differ, and what token binding does and does not establish.",
		topic: "Identity Standards and Protocols",
		definition: "A sender-constrained token is a token whose accepted use requires proof associated with a particular cryptographic key, so obtaining the token value alone is insufficient for a valid request under the chosen mechanism.",
		sections: [
			{
				heading: "What is a Sender-Constrained Token?",
				paragraphs: [
					"Sender constraints add a key relationship to token use. The issuing and receiving systems agree which key is associated with the credential and which proof a presenter must supply.",
					"The term describes a property rather than one token format. A token can contain protected binding information, or the authorization server can convey that information to the resource server through another supported channel.",
					"RFC 7800 defines confirmation-key semantics for JWTs. In OAuth deployments, two standardized approaches are DPoP, which supplies application-level proofs, and mutual-TLS certificate binding, which uses the client's TLS certificate relationship.",
					"This differs from encrypting a token or authenticating a client once at the token endpoint. The resource server must actually enforce the required binding when accepting use. Otherwise the issued credential may still be replayable as an ordinary bearer token.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Establish the key relationship. The client uses suitable key material and demonstrates the relevant proof when requesting a token. The authorization server determines which public-key or certificate relationship to bind.",
					"Record the binding. The server associates the issued credential with that relationship. The representation depends on the mechanism and on whether the resource server reads protected claims or obtains token metadata.",
					"Present the token with its proof. For DPoP, the client produces a signed proof associated with the HTTP request and, at the protected resource, the access token. For mutual TLS, it proves the relevant private-key relationship through the TLS connection.",
					"Validate both elements together. The resource server checks the token, validates the mechanism's proof conditions, and confirms that the proof corresponds to the token's binding. A good signature under an unrelated key is insufficient.",
					"Apply lifecycle and access policy. The application still checks recipient, permissions, validity, and resource ownership. Key loss, replacement, credential revocation, and session recovery need defined procedures.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"The main benefit is narrower replay opportunity after token theft. An attacker who obtains only the token should be unable to produce the additional proof required by the deployment.",
					"The OAuth security best practice recommends sender constraints for access tokens and addresses their use with refresh tokens. Protection depends on consistent enforcement by the authorization server, client, and resource server.",
					"Key binding does not prove humanity. A program, device, or backend service can control a cryptographic key. A service requiring evidence about the enrolled person must establish that additional relationship and bind the result to the intended operation.",
					"The approach also changes recovery. Copying the token to a replacement device may be insufficient if the associated key is unavailable. A design should explain how legitimate replacement works and prevent a weak re-enrollment path from undoing the protection.",
					"It also matters where the attacker operates. A constrained token is most useful when the attacker has the credential but lacks the means to create an accepted proof. Compromise that allows requests through the legitimate key's signing interface requires additional endpoint and application protections.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"A stolen token value: an attacker copies a token from an exposed record but lacks its associated key. The API rejects requests that cannot satisfy the required binding.",
					"Browser DPoP: an application signs request proofs with its designated key. Compromised application code may still be able to invoke available operations, so the surrounding execution environment remains relevant.",
					"Certificate-bound APIs: a server application uses mutual TLS when requesting and presenting its token. The resource server checks the binding to the accepted client certificate.",
					"HumanAuthn-related design: person verification contributes evidence before a sensitive request, while a sender-constrained token protects the client's credential use. The application binds both to the same account and operation rather than treating either as sufficient for every security claim.",
				],
			},
		],
		related: ["Bearer Token", "Access Token", "Refresh Token", "OAuth 2.0", "DPoP", "Mutual TLS", "Public Key", "Private Key", "JSON Web Token", "JSON Web Key", "Proof of Humanity", "Proof of Presence"],
		relatedParagraphs: [
			"Bearer Token provides the comparison in token usage. Access Token, Refresh Token, and OAuth 2.0 describe credential roles and issuance.",
			"DPoP, Mutual TLS, Public Key, Private Key, JSON Web Token, and JSON Web Key explain mechanisms and representations. Proof of Humanity and Proof of Presence describe separate person-related questions.",
		],
		references: [
			{ label: "RFC 7800", href: "https://www.rfc-editor.org/rfc/rfc7800.html" },
			{ label: "DPoP", href: "https://www.rfc-editor.org/rfc/rfc9449.html" },
			{ label: "mutual-TLS certificate binding", href: "https://www.rfc-editor.org/rfc/rfc8705.html" },
		],
	},
	{
		id: "mutual-tls",
		term: "Mutual TLS",
		aliases: ["mTLS"],
		title: "What Is Mutual TLS (mTLS)? — HumanAuthn",
		description: "Learn how mutual TLS authenticates both sides of a connection with certificates and how OAuth uses mTLS for client authentication and token binding.",
		topic: "Identity Standards and Protocols",
		definition: "Mutual TLS, or mTLS, is a TLS configuration in which both the server and client authenticate through certificate-based mechanisms, rather than only the server presenting its identity to the client.",
		sections: [
			{
				heading: "What is Mutual TLS?",
				paragraphs: [
					"In a typical HTTPS connection, the client checks the server's certificate. Mutual TLS adds client certificate authentication: the server also requests and validates an accepted client certificate and the associated proof of private-key possession.",
					"The TLS 1.3 specification defines the handshake mechanisms used for certificate authentication. Mutual TLS is a way of configuring TLS authentication, not a separate replacement for TLS's encrypted transport.",
					"A certificate connects a public key to information accepted under a trust arrangement. The X.509 certificate profile defines certificate and path-validation structures. In a deployment, the relying system must also decide which certificate identities are allowed to call which services.",
					"In OAuth, RFC 8705 defines two related but separate capabilities: mutual-TLS client authentication at the authorization server and certificate-bound access tokens. Authenticating the client during issuance does not automatically ensure that later API requests enforce token binding.",
				],
			},
			{
				heading: "How does it work?",
				steps: [
					"Provision certificates and keys. The client and server receive appropriate key material and certificates under their accepted trust arrangement. Private keys remain protected within the components authorized to use them.",
					"Start the TLS handshake. The client connects to the server and validates the server's identity and relevant certificate conditions. The server requests client certificate authentication according to its policy.",
					"Authenticate the client. The client supplies its certificate and the required handshake proof. The server checks the certificate against its accepted arrangement and confirms the private-key proof rather than trusting a copied certificate alone.",
					"Map identity to application authority. The service associates the authenticated client with the permitted application, organization, or workload. Certificate authentication establishes an input to authorization; it does not grant every API operation.",
					"Enforce token binding where configured. For OAuth certificate-bound access, the resource server checks that the presented token is bound to the certificate used for the connection. Token validity and business permissions remain additional requirements.",
				],
			},
			{
				heading: "Why does it matter?",
				paragraphs: [
					"Mutual TLS can strengthen communication between known applications and services. A server receives cryptographic evidence associated with an accepted client certificate instead of relying only on network location or a presented application identifier.",
					"For OAuth, certificate binding limits use of a copied token without the corresponding private-key capability. The binding can be conveyed in a JWT or in token introspection metadata, depending on how the resource server validates tokens.",
					"The operational work is significant: certificate issuance, renewal, private-key protection, trust-store updates, and loss handling all affect continuity. An expired client certificate can interrupt a valid integration even when the business account and authorization grant remain active.",
					"TLS termination also matters. If a proxy handles client authentication, the backend needs a trustworthy way to receive the verified connection identity. Accepting an ordinary client-supplied header as proof would move the trust decision to an untrusted input.",
					"The certificate usually identifies an application, device, or workload relationship. A customer's presence, identity proofing, and approval of a payment are separate questions. A HumanAuthn-related flow can contribute person evidence while mTLS protects the participating service connection; integration must preserve the relationship between those events.",
				],
			},
			{
				heading: "Common usage and examples",
				paragraphs: [
					"Partner APIs: a financial institution accepts connections from an approved application certificate and separately checks the application's authorized operations.",
					"Internal services: workloads authenticate to one another through managed certificates. Each receiving service still enforces which callers may access its resources.",
					"OAuth client authentication: a backend authenticates at the token endpoint with mTLS. Its access token is certificate-bound only if the server issues and the resource server enforces that binding.",
					"Certificate renewal: an operator replaces a certificate under a controlled procedure and coordinates any affected token bindings. A successful new handshake does not automatically make tokens bound to the previous certificate usable with the new one.",
				],
			},
		],
		related: ["TLS", "Public Key Infrastructure", "Public Key", "Private Key", "Digital Signature", "OAuth 2.0", "Access Token", "Sender-Constrained Token", "DPoP", "Authentication", "Authorization", "Digital Identity"],
		relatedParagraphs: [
			"TLS, Public Key Infrastructure, Public Key, Private Key, and Digital Signature explain the connection and certificate foundations.",
			"OAuth 2.0, Access Token, Sender-Constrained Token, and DPoP describe related API protections. Authentication, Authorization, and Digital Identity distinguish technical client identity from permissions and person-related evidence.",
		],
		references: [
			{ label: "TLS 1.3 specification", href: "https://www.rfc-editor.org/rfc/rfc8446.html" },
			{ label: "X.509 certificate profile", href: "https://www.rfc-editor.org/rfc/rfc5280.html" },
			{ label: "RFC 8705", href: "https://www.rfc-editor.org/rfc/rfc8705.html" },
		],
	},
];
