/** Guide: What is multi-factor authentication. Body links use [[g:id|label]], [[a:slug|label]], [[u:path|label]], and [[x:url|label]]. */

export const mfaArticle = {
	slug: "multi-factor-authentication",
	category: "identity",
	date: "2026-12-17",
	title: "What Is Multi-Factor Authentication (MFA) and How Does It Work?",
	metaTitle: "What Is MFA? Methods, Passkeys and Recovery — HumanAuthn",
	description:
		"Learn how multi-factor authentication works, compare MFA methods and passkeys, and understand phishing resistance, biometrics, sessions and account recovery.",
	summary:
		"Multi-factor authentication combines different kinds of authentication evidence to protect an account. Its effectiveness depends on the factors, the protocol, and the way enrollment, sessions, and recovery are handled.",
	related: ["security-token"],
	glossaryTerms: [
		"authentication",
		"identity-proofing",
		"identity-provider",
		"digital-identity",
		"two-factor-authentication",
		"single-sign-on",
		"openid-connect",
		"saml",
		"passkey",
		"webauthn",
		"public-key",
		"private-key",
		"public-key-cryptography",
		"digital-signature",
		"hardware-root-of-trust",
		"liveness-detection",
		"presentation-attack-detection",
		"proof-of-humanity",
		"proof-of-presence",
		"proof-of-authenticity",
		"biometric-template",
		"biometric-tokenization",
		"biometric-root-of-trust",
		"phishing",
		"account-recovery",
		"zero-trust",
		"authorization",
		"oauth-2",
		"access-token",
		"dpop",
		"tls",
		"scim",
		"customer-identity-and-access-management",
	],
	intro: [
		"A password followed by an authenticator code is one familiar example. A passkey activated with a required PIN or biometric check can provide another pattern, without asking the customer to type a separate password.",
		"Understanding those differences helps organizations choose authentication that fits both the user and the operation being protected.",
	],
	sections: [
		{
			heading: "What is multi-factor authentication (MFA)?",
			blocks: [
				{
					p: "Multi-factor authentication is an [[g:authentication|authentication]] process that requires evidence from at least two different factor categories: something you know, something you have, or something you are.",
				},
				{
					p: "The purpose is to make a stolen password or another compromised factor insufficient on its own. The system must actually validate the required combination; merely displaying another prompt does not establish MFA.",
				},
				{
					p: "MFA also has a defined scope. It authenticates an account under the selected method. It does not automatically establish a legal identity, determine every permission, or demonstrate approval of a particular payment.",
				},
				{
					p: "For example, an employee may complete MFA successfully and still lack permission to approve an invoice. The sign-in result and the business decision answer different questions.",
				},
			],
		},
		{
			heading: "Why is MFA important?",
			blocks: [
				{
					p: "Passwords can be reused, disclosed through phishing, or exposed in another service's breach. A second, separately protected factor can make that password insufficient for a successful sign-in.",
				},
				{
					p: "For customers, this can protect access to personal records and account settings. For employees, it can protect shared business systems and administrative tools. The benefit depends on which attacks the chosen combination resists.",
				},
				{
					p: "[[x:https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3355d59|CISA recommends phishing-resistant MFA]] and distinguishes it from interim improvements such as number matching. Organizations should therefore evaluate the method, not simply whether an MFA checkbox is enabled.",
				},
			],
		},
		{
			heading: "What are the three authentication factors?",
			blocks: [
				{
					p: "A factor describes the kind of evidence being checked. A method describes how that evidence is produced and verified.",
				},
				{
					table: {
						headers: ["Factor category", "What it establishes", "Examples"],
						rows: [
							["Knowledge: something you know", "Knowledge of an accepted secret", "An account password or an authenticator activation PIN"],
							["Possession: something you have", "Control of an accepted authenticator", "A security key, registered phone authenticator, or passkey credential"],
							["Inherence: something you are", "A biometric comparison under a defined method", "Fingerprint or facial verification within an accepted authentication design"],
						],
					},
				},
				{
					p: "The [[x:https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html|OWASP MFA guidance]] explains the distinction between factor types and the methods used to combine them. Two passwords remain two knowledge secrets. They do not become MFA simply because they are entered on different screens.",
				},
				{
					p: "A generated one-time password is another important distinction. Entering an authenticator code demonstrates access to the relevant generator; typing the code does not make it a memorized-secret factor.",
				},
				{
					p: "Factor separation matters because a single compromise may expose several apparent checks. If an attacker controls the same application environment that stores and releases every required credential, counting those credentials alone says little about the resulting protection.",
				},
			],
		},
		{
			heading: "How does MFA work?",
			blocks: [
				{
					p: "A complete MFA flow begins before the first sign-in and continues after the user gains access.",
				},
				{
					p: "Establish the account relationship. The service creates an account and applies its enrollment policy. Where assurance about a claimed identity is needed, [[g:identity-proofing|identity proofing]] supplies relevant evidence. [[x:https://pages.nist.gov/800-63-4/sp800-63a.html|NIST's proofing guidance]] treats this as a distinct process from later authentication.",
				},
				{
					p: "Bind the accepted authenticators. The service registers the credentials or mechanisms the account may use. Adding a new authenticator is a security-sensitive account operation, rather than an unrestricted profile preference.",
				},
				{
					p: "Request the required evidence. At sign-in, the service challenges the user through supported methods. A public-key authenticator may require local PIN or biometric activation before it can respond.",
				},
				{
					p: "Validate the combination. The verifier checks the relevant secrets or cryptographic responses, their relationship to the account, and the protocol's freshness and request conditions.",
				},
				{
					p: "Establish controlled access. The application creates an appropriate session and applies permissions. Later operations may require stronger or more recent authentication under its policy.",
				},
				{
					p: "An [[g:identity-provider|identity provider]] can perform the authentication for connected applications. [[x:https://pages.nist.gov/800-63-4/sp800-63c.html|NIST's federation guidance]] describes how relying parties receive and evaluate assertions from such providers.",
				},
				{
					p: "That arrangement does not remove application responsibility. The application must validate the result, map it to the correct [[g:digital-identity|digital identity]], and decide which resources the account may access.",
				},
			],
		},
		{
			heading: "How do MFA, 2FA, two-step verification, and SSO differ?",
			blocks: [
				{
					p: "These terms describe different aspects of an access experience.",
				},
				{
					table: {
						headers: ["Term", "What it describes", "Important distinction"],
						rows: [
							["Multi-factor authentication", "Authentication using at least two factor categories", "Factor categories matter more than the number of screens"],
							["Two-factor authentication", "MFA using exactly two factor categories", "2FA is a subset of MFA"],
							["Two-step verification", "An interaction completed in two steps", "The label alone does not specify independent factor categories"],
							["Passwordless authentication", "Authentication without a service password", "It can be single-factor or multi-factor"],
							["Single sign-on", "Reuse of an accepted sign-in across connected applications", "It does not specify the strength of the original authentication"],
						],
					},
				},
				{
					p: "[[g:two-factor-authentication|Two-factor authentication]] can use a password and a possession-based code. A multi-factor authenticator can instead combine possession with required local activation in one coordinated interaction.",
				},
				{
					p: "[[g:single-sign-on|Single sign-on]] can rely on MFA at the identity provider. Protocols such as [[g:openid-connect|OpenID Connect]] and [[g:saml|SAML]] carry authentication results in different formats. They do not, by themselves, select the factors the provider must use.",
				},
				{
					p: "A familiar SSO screen therefore should not be mistaken for evidence that a particular MFA policy was enforced.",
				},
			],
		},
		{
			heading: "Which MFA methods are available?",
			blocks: [
				{
					p: "Methods differ in phishing exposure, user interaction, credential management, and recovery. The table assumes that the service correctly implements and validates the selected method.",
				},
				{
					table: {
						headers: ["Method", "Typical factor combination", "Phishing protection", "Main consideration"],
						rows: [
							["Password and SMS code", "Knowledge and possession evidence", "Codes can be relayed; not phishing-resistant", "Phone-number takeover and telecommunications dependence"],
							["Password and authenticator-app OTP", "Knowledge and possession", "Codes can be relayed; not phishing-resistant", "Protect the OTP secret and its recovery path"],
							["Password and basic push approval", "Knowledge and possession", "Approval can be manipulated; not inherently phishing-resistant", "Prevent blind approvals and repeated-prompt abuse"],
							["FIDO security key", "Possession; adds knowledge or inherence when required", "FIDO/WebAuthn provides phishing-resistant mechanisms", "A touch alone is not a second factor"],
							["Passkey with required user verification", "Possession plus an accepted local PIN or biometric factor", "Uses FIDO's service-bound authentication", "Enforce user verification and assess the full deployment"],
						],
					},
				},
				{ h3: "OTP codes and push approvals" },
				{
					p: "An authenticator application can generate time-based codes using [[x:https://www.rfc-editor.org/rfc/rfc6238.html|TOTP]]. The service checks the code according to its validation rules. Because a user can enter it into a deceptive page, a short-lived code can still be relayed to the real service.",
				},
				{
					p: "Push approval asks the user to respond to a sign-in request through a registered application. Repeated unsolicited prompts can pressure someone into approving an attack. [[x:https://www.cisa.gov/sites/default/files/publications/fact-sheet-implement-number-matching-in-mfa-applications-508c.pdf|CISA's number-matching guidance]] describes an improvement to that interaction, while distinguishing it from phishing-resistant MFA.",
				},
				{
					p: "[[x:https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf|CISA's phishing-resistant MFA guidance]] explains the role of FIDO/WebAuthn and certificate-based approaches. The relevant protection binds authentication to an accepted service or channel, rather than depending only on a user's ability to recognize a convincing prompt.",
				},
			],
		},
		{
			heading: "Can passkeys provide multi-factor authentication?",
			blocks: [
				{
					p: "A [[g:passkey|passkey]] is a FIDO public-key credential. [[x:https://fidoalliance.org/passkeys/|FIDO's passkey guidance]] describes authentication using cryptographic credentials instead of a shared service password.",
				},
				{
					p: "The possession component is control of the credential's authentication key. A required local PIN can supply knowledge; an accepted biometric activation can supply inherence. [[x:https://pages.nist.gov/800-63-4/sp800-63b.html|NIST's authentication framework]] recognizes multi-factor cryptographic authenticators that require a second factor to activate key use.",
				},
				{
					p: "This does not mean every deployment qualifies merely because it uses the word passkey. The authenticator's capabilities, required user verification, verification of the returned result, and the applicable assurance profile all matter.",
				},
				{
					p: "On the web, [[g:webauthn|WebAuthn]] coordinates registration and authentication. The service records a [[g:public-key|public key]] and checks responses created with the corresponding [[g:private-key|private key]].",
				},
				{
					p: "This use of [[g:public-key-cryptography|public-key cryptography]] produces a [[g:digital-signature|digital signature]] over protocol-defined information. The relying party must validate the challenge, origin, relying-party relationship, and required authentication flags.",
				},
				{
					p: "The [[x:https://www.w3.org/TR/webauthn-3/|WebAuthn specification]] also distinguishes user presence from user verification. Touching a key can demonstrate an interaction with the authenticator; it does not itself perform a biometric comparison or establish the person's legal identity.",
				},
				{ h3: "Synced and device-bound credentials" },
				{
					p: "Some passkeys are synchronized through a credential provider; others remain bound to a particular authenticator. [[x:https://fidoalliance.org/passkeys-2/|FIDO's passkey FAQ]] discusses these arrangements and supported cross-device use.",
				},
				{
					p: "The choice changes portability, backup, and recovery. A [[g:hardware-root-of-trust|hardware root of trust]] can protect defined device operations, while a synced arrangement creates different dependencies. Neither label alone describes the security of the complete account.",
				},
			],
		},
		{
			heading: "What role do biometrics and liveness detection play?",
			blocks: [
				{
					p: "Biometric checks can serve different purposes within an authentication design. One is local activation of a credential. Another is a remotely configured comparison against the person enrolled for an account.",
				},
				{
					p: "In WebAuthn, biometric recognition used for local user verification remains within the authenticator's logical security boundary. The relying website receives a cryptographic response and relevant flags, rather than the biometric sample from that local check.",
				},
				{
					p: "A remote enrolled-person check has a different evidence path. Its design must address capture, comparison, result integrity, account binding, and acceptance policy.",
				},
				{
					p: "[[g:liveness-detection|Liveness detection]] evaluates evidence that a capture comes from a living person. [[g:presentation-attack-detection|Presentation attack detection]] addresses attempts made through the biometric capture interface. [[x:https://www.iso.org/standard/79520.html|ISO/IEC 30107-3]] defines testing and reporting for PAD within its stated scope.",
				},
				{
					p: "Controls for a photograph or mask at a sensor do not automatically address substituted media injected elsewhere in a capture pipeline. The protected boundary must be clear.",
				},
				{ h3: "How this relates to HumanAuthn" },
				{
					p: "HumanAuthn's [[g:passkey#how-passkeys-work-with-humanauthn|published passkey explanation]] describes a complementary pattern: passkeys authenticate the credential, while a configured HumanAuthn check contributes verification against the enrolled person.",
				},
				{
					p: "A service can keep passkeys for routine access and request fresh person verification before replacing a recovery method. Both outcomes must be connected to the same account and intended action. Adding another named check does not automatically establish another independent authentication factor.",
				},
				{
					p: "[[g:proof-of-humanity|Proof of humanity]] and [[g:proof-of-presence|proof of presence]] concern human participation under defined assumptions. [[g:proof-of-authenticity|Proof of authenticity]] concerns the source and integrity of evidence. A successful result for one question should not silently answer all three.",
				},
				{
					p: "Biometric representations also need protection. A [[g:biometric-template|biometric template]] and a construction using [[g:biometric-tokenization|biometric tokenization]] have different storage and processing questions. [[x:https://www.iso.org/standard/75302.html|ISO/IEC 24745]] addresses biometric-information protection.",
				},
				{
					p: "A [[g:biometric-root-of-trust|biometric root of trust]] is an architectural concept. Evaluating it requires the actual enrollment, cryptographic, capture, and recovery design.",
				},
			],
		},
		{
			heading: "Can MFA be bypassed?",
			blocks: [
				{
					p: "MFA reduces particular routes to account compromise. Attackers can still target parts of the account journey that do not require them to defeat the original factor combination.",
				},
				{
					p: "Phishing and relay. A deceptive site can collect a password and a manually entered code, then relay them to the genuine service. [[g:phishing|Phishing]] resistance depends on protocol protections, not simply on adding another input field.",
				},
				{
					p: "Approval fatigue. An attacker can trigger repeated prompts and hope that a user accepts one. Clear context and appropriate controls around attempts matter.",
				},
				{
					p: "Stolen sessions. After successful authentication, an attacker may steal or misuse the application's session credential. [[x:https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html|OWASP's session guidance]] treats that credential and its lifecycle as a separate security responsibility.",
				},
				{
					p: "Compromised endpoints. Malicious software may operate within a legitimate application environment. Preventing key export does not necessarily prevent every unauthorized use of an available key interface.",
				},
				{
					p: "Weak replacement or recovery. An attacker can impersonate the customer to a support process or register a replacement authenticator through a poorly protected flow.",
				},
				{
					p: "[[g:account-recovery|Account recovery]] therefore belongs in the authentication design. [[x:https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html|OWASP's recovery guidance]] addresses protected recovery mechanisms and handling of existing sessions.",
				},
			],
		},
		{
			heading: "Is adaptive authentication another factor?",
			blocks: [
				{
					p: "Adaptive authentication changes the response to a request according to assessed risk. An unfamiliar location, unusual time, or unexpected device can trigger an additional check or a denial.",
				},
				{
					p: "Those observations should be distinguished from the factor categories. Under NIST's framework, fraud indicators do not substitute for an authentication factor or independently raise the transaction's assurance level.",
				},
				{
					p: "For example, a service might request fresh authentication after a customer changes devices. Recognizing a familiar device on the next visit does not establish that every possible action should remain authorized indefinitely.",
				},
				{
					p: "A [[g:zero-trust|zero trust]] approach evaluates access under explicit policy instead of assuming that one successful event or network location supplies permanent trust.",
				},
			],
		},
		{
			heading: "What happens after MFA succeeds?",
			blocks: [
				{
					p: "The application establishes a session and enforces [[g:authorization|authorization]]. MFA does not remove checks on resource ownership, organization boundaries, or permitted actions.",
				},
				{
					p: "In a federated application, [[x:https://openid.net/specs/openid-connect-core-1_0.html|OpenID Connect Core]] defines claims such as authentication context, methods, and authentication time. The application must validate the issuer and response before relying on them.",
				},
				{
					p: "[[x:https://www.rfc-editor.org/rfc/rfc8176.html|Authentication method references]], carried through amr, describe reported methods. Authentication context through acr requires an agreed meaning. The auth_time claim concerns the authentication event; it should not be confused with the time a new token was issued.",
				},
				{
					p: "[[g:oauth-2|OAuth 2.0]] governs application access under an authorization grant. Receiving a replacement [[g:access-token|access token]] does not necessarily mean the user completed a new authentication event.",
				},
				{
					p: "A sensitive action can require stronger or more recent authentication. [[x:https://www.rfc-editor.org/rfc/rfc9470.html|RFC 9470]] defines an OAuth step-up challenge protocol for communicating such requirements.",
				},
				{
					p: "[[a:security-token|Token presentation]] has its own protections. [[g:dpop|DPoP]] can constrain accepted token use to a cryptographic key under [[x:https://www.rfc-editor.org/rfc/rfc9449.html|RFC 9449]]. Key possession and current human participation remain distinct questions.",
				},
			],
		},
		{
			heading: "How should organizations implement MFA?",
			blocks: [
				{
					p: "Begin with the operations the service needs to protect and the people who must use it. A design should support routine access, higher-risk actions, device replacement, and recovery.",
				},
				{ figure: "mfa-lifecycle" },
				{
					p: "Figure 1. Authentication across an account lifecycle. Recovery is an exceptional branch; sensitive actions can require fresh checks. The diagram does not prescribe a universal number of factors or a mandatory sequence for every visit.",
				},
				{
					p: "Define the required evidence. Identify which factor combinations and protocols the application accepts. Make the conditions explicit instead of relying on a product setting named MFA.",
				},
				{
					p: "Protect enrollment and changes. Verify that new credentials are attached to the correct account through an authorized process. Notify the customer appropriately when sensitive access arrangements change.",
				},
				{
					p: "Offer usable strong methods. Support phishing-resistant options where suitable and explain available alternatives. Account for assistive technology, shared devices, connectivity, and people unable to use a particular biometric modality.",
				},
				{
					p: "Control fallback. Document when an alternative method can be used and what it permits. A strong primary method loses value if an attacker can freely switch to an inadequately protected replacement path.",
				},
				{
					p: "Protect communication. [[g:tls|Transport Layer Security]] protects endpoint communication. It complements factor validation and does not make a deceptive application or incorrect permission trustworthy.",
				},
				{
					p: "Manage the full account lifecycle. In workforce systems, [[g:scim|SCIM]] can support provisioning and deprovisioning. The organization must still determine how role changes or departure affect active sessions and authenticators.",
				},
				{
					p: "Evaluate the complete customer experience. A [[g:customer-identity-and-access-management|CIAM]] system coordinates registration, sign-in, recovery, and customer access. Review both successful flows and exceptions, including failed verification, lost devices, and disputed account changes.",
				},
			],
		},
		{
			heading: "What does MFA look like in practice?",
			blocks: [
				{ h3: "Banking and fintech" },
				{
					p: "A customer uses an accepted multi-factor method to sign in and view an account. Registering a new recovery method requires fresh evidence and a controlled credential change. A payment additionally requires the application's checks on amount, recipient, authority, and any required approval.",
				},
				{ h3: "Workforce applications" },
				{
					p: "An employee authenticates through an identity provider using a FIDO credential with required verification. Connected applications validate the sign-in result and apply local roles. Offboarding must address those application sessions as well as the identity-provider account.",
				},
				{ h3: "Customer accounts and e-commerce" },
				{
					p: "A customer can browse order history under an established session while a refund-destination change triggers additional verification. The outcome must apply to the actual destination being changed, rather than a generic success flag from another interaction.",
				},
				{
					p: "These examples share one principle: the required evidence follows the operation. One authentication event should not silently become approval for every later request.",
				},
			],
		},
		{
			heading: "Frequently asked questions",
			faq: true,
			blocks: [
				{ h3: "Do I need two devices for MFA?" },
				{
					p: "No. A multi-factor authenticator can combine control of a key with required local PIN or biometric activation on one device. The factor categories and protected implementation matter more than counting physical devices.",
				},
				{ h3: "Does touching a security key provide two factors?" },
				{
					p: "Not by itself. A touch can demonstrate user presence. A required and validated PIN or biometric activation can contribute another factor under the selected design.",
				},
				{ h3: "Is MFA the same as passwordless authentication?" },
				{
					p: "No. Passwordless describes the absence of a service password. MFA describes the required combination of factor categories. A supported passkey flow can provide both properties.",
				},
				{ h3: "Does facial verification automatically provide MFA?" },
				{
					p: "No. It may contribute a biometric check, but the complete flow must establish the required combination of accepted factors. Capture quality, liveness, credential binding, and application policy are separate parts of that assessment.",
				},
				{ h3: "Does MFA prove that the user approved a transaction?" },
				{
					p: "Not automatically. A successful sign-in establishes evidence under its authentication protocol. Approval of a particular amount, recipient, or account change needs an appropriate relationship between the displayed operation and accepted evidence.",
				},
				{ h3: "What happens if the user loses every authenticator?" },
				{
					p: "The service follows its defined recovery process. That process should restore the legitimate account relationship through sufficient evidence and controlled replacement, with appropriate treatment of previous credentials and sessions.",
				},
			],
		},
		{
			heading: "Build MFA around the complete account journey",
			blocks: [
				{
					p: "Effective MFA combines the right factor evidence with reliable enrollment, protocol validation, session handling, recovery, and access decisions.",
				},
				{
					p: "HumanAuthn can complement established credentials with verification against the enrolled person at selected steps. [[u:/en/book-meeting/|Explore a HumanAuthn verification flow]] to assess how those checks connect to your sign-in, recovery, and sensitive-action policies.",
				},
			],
		},
	],
};
