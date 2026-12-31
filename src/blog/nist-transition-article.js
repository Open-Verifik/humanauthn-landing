/** NIST cryptographic-algorithm transition article. Facts come from the NIST pages and the other cited sources. */

export const NIST_SLUG = "nist-accelerates-cryptographic-algorithm-transition";
export const NIST_PUBLISHED = "2026-12-31";

export const nistPostEn = {
	slug: NIST_SLUG,
	category: "Cryptography",
	title: "NIST Moves the Cryptographic Transition Dates Forward",
	metaTitle: "NIST Accelerates the Cryptographic Algorithm Transition | HumanAuthn",
	description:
		"On 30 December 2026 NIST deprecated elliptic-curve cryptography on curves smaller than 384 bits, including P-256 and Ed25519. The new dates, where those curves sit in ordinary systems, and what engineering teams can do first.",
	summary:
		"NIST published a revised transition schedule on 30 December 2026. Curves smaller than 384 bits, including P-256 and Ed25519, are deprecated now and disallowed after 31 December 2027, except for legacy verification. RSA and larger curves are deprecated after 31 December 2028. Quantum-vulnerable public-key algorithms are planned to be generally disallowed after 31 December 2032.",
	minutes: 16,
	dateLabel: "December 31, 2026",
};

export const nistPostEs = {
	slug: NIST_SLUG,
	category: "Criptografía",
	title: "El NIST adelanta las fechas de la transición criptográfica",
	metaTitle: "El NIST acelera la transición de algoritmos criptográficos | HumanAuthn",
	description:
		"El 30 de diciembre de 2026 el NIST dejó en desuso la criptografía de curva elíptica en curvas de menos de 384 bits, incluidas P-256 y Ed25519. Las fechas nuevas, dónde están esas curvas en sistemas habituales y qué pueden hacer primero los equipos de ingeniería.",
	summary:
		"El NIST publicó un calendario de transición revisado el 30 de diciembre de 2026. Las curvas de menos de 384 bits, incluidas P-256 y Ed25519, quedan en desuso desde ahora y prohibidas después del 31 de diciembre de 2027, salvo la verificación heredada. RSA y las curvas mayores quedan en desuso después del 31 de diciembre de 2028. Los algoritmos de clave pública vulnerables a la computación cuántica tienen previsto quedar prohibidos de forma general después del 31 de diciembre de 2032.",
	minutes: 16,
	dateLabel: "31 de diciembre de 2026",
};

export const nistArticleEn = {
	intro: [
		`On 30 December 2026, NIST published <a href="https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition">Accelerating Cryptographic Algorithm Transition Timelines</a> and a new <a href="https://csrc.nist.gov/projects/crypto-transitions">Cryptographic Algorithm Transitions</a> page. The page lists the status of each NIST-approved algorithm and the dates when that status changes. NIST says those statuses and dates supersede the transition guidelines in SP 800-131A and NIST IR 8547.`,
		`The change that reaches ordinary systems first is this: elliptic-curve cryptography on curves smaller than 384 bits, including P-256 and Ed25519, is deprecated now. NIST recommends migrating off these curves now. Deprecated, in NIST's own definition, means the algorithm may still be used and may present some security risk. NIST did not say that P-256 or Ed25519 has been publicly broken.`,
	],
	takeaways: [
		"As of 30 December 2026, elliptic-curve cryptography on curves smaller than 384 bits, including P-256 and Ed25519, is deprecated. NIST recommends migrating off these curves now.",
		"Finite-field Diffie-Hellman and MQV with FIPS 186-type parameters are disallowed now.",
		"After 31 December 2027, those smaller curves are disallowed, except for legacy use: verifying signatures and recomputing keys for information that is already protected.",
		"After 31 December 2028, RSA and elliptic-curve cryptography on P-384 and larger curves are deprecated. After 31 December 2032, quantum-vulnerable public-key algorithms are planned to be generally disallowed.",
		"NIST cites progress toward a cryptanalytically relevant quantum computer and cryptanalytic advances disclosed by U.S. frontier SI labs. NIST says it remains confident in ML-KEM, ML-DSA, and SLH-DSA.",
		"The final IR 8547, published 27 October 2026, had said NIST would deprecate quantum-vulnerable public-key cryptography after 2030 and disallow it after 2035. The December page replaces those dates.",
		"HumanAuthn's product pages describe passkey login plus a live face check, and they describe encryption as quantum-safe. Those pages do not say that HumanAuthn passkeys already use ML-DSA.",
	],
	sections: [
		{
			id: "summary",
			heading: "Short summary",
			paragraphs: [
				`NIST's 30 December notice says ODNI, ONCD, NSA, CISA, and NIST issued a follow-up joint statement on post-quantum cryptography. That <a href="https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography">joint statement</a>, dated the same day, follows a 2 December 2026 joint statement. It names algorithms the agencies say should move to post-quantum cryptography on an accelerated timeline when they protect sensitive information: DSA, deprecated Diffie-Hellman groups such as IKE groups 22, 23, and 24, elliptic-curve pairing-based cryptography, and cryptography based on prime-field elliptic curves other than P-384 or P-521, with ECDH P-256, ECDSA P-256, and Ed25519 given as examples.`,
				`NIST gives two reasons for the faster schedule: continued progress toward a cryptanalytically relevant quantum computer, and cryptanalytic advances recently disclosed by U.S. frontier SI labs that affect traditional public-key algorithms. The transitions page also cites Executive Order 14412, Securing the Nation Against Advanced Cryptographic Attacks. NIST says it has assessed the recent research and remains confident in its post-quantum standards. The destination algorithms it names are <a href="https://csrc.nist.gov/pubs/fips/203/final">ML-KEM (FIPS 203)</a>, <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA (FIPS 204)</a>, and <a href="https://csrc.nist.gov/pubs/fips/205/final">SLH-DSA (FIPS 205)</a>.`,
				`The transitions page defines four statuses. Acceptable means approved for the stated use. Deprecated means the algorithm may still be used, but it may present some security risk, and relying parties must assess that risk. Disallowed means it is no longer allowed for the stated purpose. Legacy use means the algorithm is disallowed for applying new protection, and still allowed for processing information that is already protected, such as verifying a signature or recomputing a key, if that protection was applied while the algorithm was acceptable or deprecated.`,
			],
		},
		{
			id: "dates",
			heading: "The dates NIST published on 30 December",
			paragraphs: [
				`The schedule in the news note and on the transitions page is the same. NIST says it will update the page as it assesses new research and risks.`,
			],
			list: [
				"Now: elliptic-curve cryptography on curves smaller than 384 bits, including P-256 and Ed25519, is deprecated. NIST recommends migrating off these curves now. Finite-field Diffie-Hellman and MQV with FIPS 186-type parameters are disallowed.",
				"After 31 December 2027: those elliptic curves are disallowed. The only exception is legacy use: verifying signatures and recomputing keys for information that is already protected.",
				"After 31 December 2028: other quantum-vulnerable public-key algorithms, such as RSA and elliptic-curve cryptography on P-384 and larger curves, are deprecated.",
				"After 31 December 2032: quantum-vulnerable public-key algorithms are planned to be generally disallowed.",
			],
			paragraphsAfter: [
				`The <a href="https://csrc.nist.gov/projects/crypto-transitions/timelines">transition timelines</a> page is more specific than the four bullets. For signing, it lists ECDSA on P-224 and P-256, and EdDSA on Ed25519, as deprecated through 2027 and disallowed from 2028. Verifying those signatures stays deprecated through 2027 and becomes legacy use from 2028. ECDSA on P-384 and P-521, and EdDSA on Ed448, stay acceptable through 2028 and are deprecated from 2029. RSA with a modulus of 2048 bits or more follows that same later schedule for signing: acceptable through 2028, deprecated from 2029, disallowed from 2033.`,
				`The same page lists AES for all uses, and SHA-256, SHA-384, SHA-512, and SHA-512/256 for all uses, as acceptable across the periods shown. HMAC with SHA-256 and a key of at least 128 bits is acceptable for generation and verification across those periods. The December notice is about quantum-vulnerable public-key algorithms. It is not a notice that AES or SHA-256 must be replaced.`,
			],
		},
		{
			id: "earlier-dates",
			heading: "How far the dates moved from IR 8547",
			paragraphs: [
				`On 27 October 2026, NIST published the final <a href="https://csrc.nist.gov/pubs/ir/8547/final">IR 8547, Transition to Post-Quantum Cryptography Standards</a>. That report said NIST would deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035. Its tables applied that pair of dates to ECDSA, EdDSA, and RSA at the security strengths the report lists, and to finite-field and elliptic-curve Diffie-Hellman and MQV.`,
				`The 30 December page says its statuses and dates supersede IR 8547. For P-256 and Ed25519, deprecation is no longer a 2030 event. It is already in effect, and disallowance for new signatures and new key establishment is set for after 31 December 2027. For RSA and for P-384 and larger curves, deprecation moves from after 2030 to after 31 December 2028, and the planned general disallowance moves from after 2035 to after 31 December 2032. IR 8547 itself has not been rewritten. The newer page is the one NIST says now governs the dates.`,
			],
		},
		{
			id: "not-broken",
			heading: "Deprecated does not mean publicly broken",
			paragraphs: [
				`NIST's status definition is narrower than a break. A deprecated algorithm may still be used. The data owner, in the older SP 800-131A wording that IR 8547 quotes, has to examine the risk and decide whether to continue. NIST recommends migrating off the smaller curves now. It did not publish a demonstration that P-256 or Ed25519 can be broken today.`,
				`The joint statement is also more specific than a single label. It says DSA, the deprecated Diffie-Hellman groups, and pairing-based cryptography are the most vulnerable of the algorithms it lists, and should be mitigated immediately. It says elliptic-curve cryptography should be quickly transitioned under NSA, NIST, and CISA guidance. Those are migration instructions. They are not a claim that every P-256 signature issued this week is forgeable.`,
				`A related point for key establishment: the timelines page says that after initiation is disallowed, a scheme such as elliptic-curve Diffie-Hellman can still be one input to an approved composite, or hybrid, key-establishment technique, such as one that combines it with ML-KEM, as long as another input comes from an approved key-establishment scheme. Hybrid key exchange is how several deployed protocols are already adding ML-KEM without dropping the classical half on day one.`,
			],
		},
		{
			id: "where",
			heading: "Where P-256 and Ed25519 sit in ordinary systems",
			paragraphs: [
				`The curves NIST named are not confined to one product. They show up as signature algorithms, as certificate keys, and as key-exchange groups. The names below are the identifiers those protocols actually use.`,
			],
			list: [
				`<a href="/learning/glossary/jwt/">JWT</a> signatures. <a href="https://www.rfc-editor.org/info/rfc7518/">RFC 7518</a> defines ES256 as ECDSA using P-256 and SHA-256. <a href="https://www.rfc-editor.org/info/rfc8037/">RFC 8037</a> defines the JOSE algorithm EdDSA, with Ed25519 as one curve. A token signed with ES256 or with Ed25519 is using a curve NIST now lists as deprecated.`,
				`TLS certificates. A certificate whose public key is ECDSA on P-256, often written secp256r1 or prime256v1, is an ECDSA P-256 key. The joint statement names ECDSA P-256 as an example of the prime-field curves it wants migrated.`,
				`TLS key exchange. TLS 1.3 commonly offers X25519 or secp256r1, which is P-256. NIST's December bullets name P-256 and Ed25519. X25519 is the Diffie-Hellman function on Curve25519, the same 255-bit curve family as Ed25519. Teams should inventory X25519 with the other curves smaller than 384 bits, and check the timelines page for the exact row that applies to their use.`,
				`SSH keys. User and host keys of type ssh-ed25519 or ecdsa-sha2-nistp256 are signature keys on Ed25519 or P-256. That is a different job from SSH key exchange. <a href="https://www.openssh.org/pq.html">OpenSSH's post-quantum page</a> says key agreement protects the session, and that signature algorithms are a separate migration.`,
				`Webhook and API signing. A service that signs callbacks or requests with an Ed25519 key is using a curve that is deprecated now.`,
				`Passkeys and <a href="/learning/glossary/webauthn/">WebAuthn</a>. The <a href="https://www.w3.org/TR/webauthn-3/">WebAuthn Level 3</a> specification says relying parties that want a wide range of authenticators should include COSE algorithm -7, ES256. It also says user agents must be able to return a public key when the credential algorithm is ES256 on P-256. ES256 is the widely required WebAuthn algorithm. It is not the only one: the same specification also lists EdDSA and RS256 in that recommended set.`,
			],
		},
		{
			id: "steps",
			heading: "First steps for engineering teams",
			paragraphs: [
				`An inventory comes before a cutover. Search certificates, JWKS documents, SSH authorized-keys files, and authenticator records for the names those systems store: ES256, EdDSA, Ed25519, P-256, prime256v1, secp256r1, nistp256, ssh-ed25519, ecdsa-sha2-nistp256, X25519, and curve25519. Record whether each hit is a signature key, a certificate key, or a key-exchange group. Signature keys and key-exchange groups do not move on the same schedule in every protocol.`,
				`For TLS key exchange, hybrid groups are already specified in shipping software. <a href="https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/">OpenSSL 3.5 documentation</a> says that starting with OpenSSL 3.5, the hybrid group X25519MLKEM768 is first in the default TLS group list. The site's <a href="/learning/glossary/x25519mlkem768/">X25519MLKEM768</a> glossary entry describes that combination of X25519 and ML-KEM-768. A server still offers a classical group to clients that cannot negotiate the hybrid. Enabling the hybrid protects new handshakes against harvest-now, decrypt-later collection. It does not change the certificate's signature algorithm.`,
				`P-384 is an interim step for signatures, not the destination. On NIST's timelines page, ECDSA on P-384 stays acceptable through 2028 and is deprecated from 2029. The joint statement says that, where an interim step is needed, industry should migrate to algorithms that remain approved in NIST's revised guidelines. Moving a JWT from ES256 to ES384, which <a href="https://www.rfc-editor.org/info/rfc7518/">RFC 7518</a> defines as ECDSA using P-384 and SHA-384, buys time on that interim schedule. It does not complete the move to ML-DSA.`,
				`If the destination for tokens is ML-DSA, update verifiers before issuers. <a href="https://www.rfc-editor.org/rfc/rfc9964.html">RFC 9964</a>, published in May 2026, registers ML-DSA-44, ML-DSA-65, and ML-DSA-87 for JOSE and COSE. NIST's transitions page recommends ML-DSA-65 as the default parameter set. A verifier that rejects an unknown algorithm will refuse a token the issuer has already started signing. Keep accepting the old algorithm for verification during the overlap, which is the legacy use NIST describes, and stop issuing new signatures with the deprecated curve on the issuer's own schedule.`,
				`For SSH, separate key exchange from keys. OpenSSH says <code>mlkem768x25519-sha256</code> was added in OpenSSH 9.9 and became the default key-agreement scheme in OpenSSH 10.0 in April 2025. That default covers key exchange. OpenSSH's page says it will add post-quantum signature algorithms in the future. Until then, ssh-ed25519 and ecdsa-sha2-nistp256 keys remain classical signature keys, and they are on the curves NIST deprecated on 30 December.`,
			],
		},
		{
			id: "unchanged",
			heading: "What this notice does not require you to replace",
			paragraphs: [
				`The December schedule is about quantum-vulnerable public-key algorithms. Several primitives that sit next to those algorithms are listed separately on the same NIST page, and their status did not flip on 30 December.`,
			],
			list: [
				"AES, including AES-256, is listed as acceptable for all uses across the periods on the timelines page.",
				"SHA-256 is listed as acceptable for all uses across those periods.",
				"HMAC with SHA-256 and a key of at least 128 bits is listed as acceptable for MAC generation and verification. A JWT signed with HS256 is an HMAC, not an elliptic-curve signature. The HMAC key still has to be kept secret. The December curve dates do not apply to HS256.",
				"Password hashes such as bcrypt and Argon2 are not the public-key algorithms named in the NIST notice or on the joint statement's priority list. This article does not treat them as part of the 2027 curve disallowance.",
			],
			closing: [
				`Replacing AES-256 or SHA-256 because P-256 was deprecated would spend migration effort on algorithms NIST still lists as acceptable. The work that matches the notice is the public-key inventory.`,
			],
		},
		{
			id: "priority",
			heading: "What to move first",
			paragraphs: [
				`The joint statement gives a priority order that engineering teams can use without waiting for a full cryptographic inventory to finish. High-value assets and related systems come before other assets, when the algorithms and the exposure are the same. Prioritization should also account for confidentiality risks to long-term sensitive data, keys that underpin trust infrastructure and authentication, exposure to attack, including internet-facing systems versus internal ones, and the time a transition will take.`,
				`That order matches the two different risks. Key establishment on an internet-facing service is exposed to <a href="/learning/glossary/harvest-now-decrypt-later/">harvest now, decrypt later</a>: traffic recorded today can be stored until a later attack can recover the session key. OpenSSH describes the same risk for SSH sessions. Signatures do not have that recorded-traffic problem in the same way. A signature forged later can still matter for authentication, software updates, and long-lived credentials, which is why the joint statement names keys that underpin trust and authentication.`,
				`A practical sequence is: internet-facing TLS and SSH key exchange first, then authentication and signing keys on those same systems, then stored data whose confidentiality must last for years. Internal systems with the same algorithms follow, ordered by the sensitivity of the data and the time the change will take.`,
			],
		},
		{
			id: "passkeys",
			heading: "Passkeys, WebAuthn, and post-quantum signatures",
			paragraphs: [
				`Passkeys are on this list because WebAuthn credentials are public-key credentials, and the algorithm relying parties are told to support for broad compatibility is ES256, which is ECDSA on P-256. A passkey that signs with ES256 is using a curve NIST deprecated on 30 December 2026. That statement is about the signature algorithm. It is not a statement that passkeys have stopped resisting phishing, and it is not a statement that ES256 signatures can be forged today.`,
				`Post-quantum support for those credentials is emerging, and it is not yet the WebAuthn default. RFC 9964 registered ML-DSA algorithm identifiers for COSE, including -49 for ML-DSA-65. The WebAuthn Level 3 text still recommends EdDSA, ES256, and RS256 for relying parties that want wide authenticator support. It does not list ML-DSA in that recommended set. A relying party can offer additional algorithms. An authenticator that does not support them will fall back to an algorithm both sides listed, which today is commonly ES256.`,
				`Until authenticators, browsers, and verifiers all support a post-quantum WebAuthn algorithm, a service that requires ML-DSA alone will fail registration for users whose authenticators cannot create that credential. The accurate near-term description is that COSE identifiers for ML-DSA exist, and that deployed passkey support for those identifiers is still uneven. This article does not claim that a particular browser or password manager has finished that rollout.`,
			],
		},
		{
			id: "humanauthn",
			heading: "Where HumanAuthn fits, and where it does not",
			paragraphs: [
				`HumanAuthn sells passkey-based login, so this notice applies to the same class of credential the product uses. The <a href="/products/passwordless-login/">passwordless login</a> page says customers sign in with a passkey and a live face check, and that the product works with existing passkeys: the passkey proves the device, and the face check proves the person. The <a href="/solutions/customer-iam/">customer IAM</a> page lists SAML 2.0, OpenID Connect, and passkeys (FIDO2 / WebAuthn). The <a href="/products/passwordless-sso/">passwordless SSO</a> page describes sign-in with a passkey and a 1:1 face match over SAML and OpenID Connect.`,
				`Those pages do not say that HumanAuthn has moved passkey signatures to ML-DSA, and they do not name a COSE algorithm. This article does not add that claim. What the pages do say, in their own words, is that the products include built-in quantum-safe encryption. The passwordless login page says HumanAuthn protects every login with quantum-safe encryption. The <a href="/products/data-encryption/">data encryption</a> page says records open only after a live face check, with built-in quantum-safe encryption, and it describes attackers stealing encrypted data today to open it once quantum computers are ready. The <a href="/products/face-authentication/">face authentication</a> page says HumanAuthn stores no face images or templates and protects every token with quantum-safe encryption. The <a href="/products/public-key-infrastructure/">public-key infrastructure</a> page says keys are rebuilt from a live face check, and that quantum computers threaten the public-key algorithms most PKI runs on today.`,
				`That encryption claim is the product's own framing. It is not a statement that a WebAuthn ES256 signature has become an ML-DSA signature. A live face check answers a different question from the curve used to sign a credential: whether the enrolled person is present. After a passkey or another authenticator is accepted, that check can still bind the session to the person. It does not, by itself, change the signature algorithm on the credential.`,
			],
			cta: { href: "/en/book-meeting/", label: "Book a meeting" },
		},
	],
	faq: [
		{
			id: "faq-broken",
			question: "Did NIST say that P-256 or Ed25519 is broken?",
			answer:
				"No. On 30 December 2026 NIST deprecated elliptic-curve cryptography on curves smaller than 384 bits, including P-256 and Ed25519, and recommended migrating off those curves now. Deprecated means the algorithm may still be used and may present some security risk. NIST did not say the curves have been publicly broken.",
		},
		{
			id: "faq-2027",
			question: "What happens after 31 December 2027?",
			answer:
				"NIST says those smaller elliptic curves are disallowed, except for legacy use: verifying signatures and recomputing keys for information that is already protected. New signatures and new key establishment on those curves are outside that exception.",
		},
		{
			id: "faq-aes",
			question: "Do AES-256, SHA-256, and HMAC need to change because of this notice?",
			answer:
				"The notice is about quantum-vulnerable public-key algorithms. NIST's timelines page lists AES for all uses, SHA-256 for all uses, and HMAC with SHA-256 and a key of at least 128 bits, as acceptable across the periods shown. Password hashes such as bcrypt and Argon2 are not the public-key algorithms named in the notice.",
		},
		{
			id: "faq-passkeys",
			question: "Do passkeys already use ML-DSA?",
			answer:
				"Not as the WebAuthn default. RFC 9964 registered ML-DSA identifiers for COSE in May 2026. WebAuthn Level 3 still recommends EdDSA, ES256, and RS256 for broad authenticator support. Post-quantum WebAuthn support is emerging. HumanAuthn's product pages do not say that its passkeys already use ML-DSA.",
		},
		{
			id: "faq-humanauthn",
			question: "Does HumanAuthn's quantum-safe encryption mean its passkeys are already post-quantum?",
			answer:
				"The product pages say HumanAuthn includes built-in quantum-safe encryption, and that login uses a passkey plus a live face check. They do not say the passkey signature algorithm is ML-DSA. Those are separate claims, and this article keeps them separate.",
		},
	],
	sources: [
		{
			href: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition",
			label: "NIST CSRC: Accelerating Cryptographic Algorithm Transition Timelines, 30 December 2026",
		},
		{
			href: "https://csrc.nist.gov/projects/crypto-transitions",
			label: "NIST CSRC: Cryptographic Algorithm Transitions, updated 30 December 2026",
		},
		{
			href: "https://csrc.nist.gov/projects/crypto-transitions/timelines",
			label: "NIST CSRC: Cryptographic Algorithm Transitions, transition timelines",
		},
		{
			href: "https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography",
			label: "NIST: USG Follow-Up Joint Statement on Post-Quantum Cryptography, 30 December 2026",
		},
		{
			href: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/",
			label: "NSA: USG Follow-Up Joint Statement on Post-Quantum Cryptography, 30 December 2026",
		},
		{
			href: "https://csrc.nist.gov/pubs/ir/8547/final",
			label: "NIST IR 8547 (final): Transition to Post-Quantum Cryptography Standards, 27 October 2026",
		},
		{
			href: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf",
			label: "NIST IR 8547 PDF: deprecation after 2030 and disallowance after 2035",
		},
		{
			href: "https://csrc.nist.gov/pubs/fips/203/final",
			label: "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard",
		},
		{
			href: "https://csrc.nist.gov/pubs/fips/204/final",
			label: "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard",
		},
		{
			href: "https://csrc.nist.gov/pubs/fips/205/final",
			label: "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard",
		},
		{
			href: "https://www.rfc-editor.org/info/rfc7518/",
			label: "RFC 7518: JSON Web Algorithms, including ES256 and ES384",
		},
		{
			href: "https://www.rfc-editor.org/info/rfc8037/",
			label: "RFC 8037: EdDSA in JOSE",
		},
		{
			href: "https://www.rfc-editor.org/rfc/rfc9964.html",
			label: "RFC 9964: ML-DSA for JOSE and COSE, May 2026",
		},
		{
			href: "https://www.w3.org/TR/webauthn-3/",
			label: "W3C WebAuthn Level 3: recommended public-key algorithms, including ES256",
		},
		{
			href: "https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/",
			label: "OpenSSL 3.5 documentation: default TLS groups and X25519MLKEM768",
		},
		{
			href: "https://www.openssh.org/pq.html",
			label: "OpenSSH: post-quantum key agreement, including mlkem768x25519-sha256",
		},
	],
};

export const nistArticleEs = {
	intro: [
		`El 30 de diciembre de 2026, el NIST publicó <a href="https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition">Accelerating Cryptographic Algorithm Transition Timelines</a> y una página nueva, <a href="https://csrc.nist.gov/projects/crypto-transitions">Cryptographic Algorithm Transitions</a>. Esa página indica el estado de cada algoritmo aprobado por el NIST y las fechas en que ese estado cambia. El NIST dice que esos estados y fechas sustituyen las directrices de transición de SP 800-131A y de NIST IR 8547.`,
		`El cambio que primero alcanza a los sistemas habituales es este: la criptografía de curva elíptica en curvas de menos de 384 bits, incluidas P-256 y Ed25519, queda en desuso desde ahora. El NIST recomienda migrar fuera de esas curvas ahora. En desuso, según la definición del propio NIST, significa que el algoritmo todavía puede usarse y puede presentar algún riesgo de seguridad. El NIST no dijo que P-256 o Ed25519 se hayan roto de forma pública.`,
	],
	takeaways: [
		"Desde el 30 de diciembre de 2026, la criptografía de curva elíptica en curvas de menos de 384 bits, incluidas P-256 y Ed25519, queda en desuso. El NIST recomienda migrar fuera de esas curvas ahora.",
		"Diffie-Hellman de cuerpo finito y MQV con parámetros de tipo FIPS 186 quedan prohibidos desde ahora.",
		"Después del 31 de diciembre de 2027, esas curvas menores quedan prohibidas, salvo el uso heredado: verificar firmas y recalcular claves de información que ya está protegida.",
		"Después del 31 de diciembre de 2028, RSA y la criptografía de curva elíptica en P-384 y curvas mayores quedan en desuso. Después del 31 de diciembre de 2032, los algoritmos de clave pública vulnerables a la computación cuántica tienen previsto quedar prohibidos de forma general.",
		"El NIST cita el avance hacia un computador cuántico con relevancia criptoanalítica y avances criptoanalíticos divulgados por laboratorios frontier SI de Estados Unidos. El NIST dice que sigue confiando en ML-KEM, ML-DSA y SLH-DSA.",
		"El IR 8547 final, publicado el 27 de octubre de 2026, decía que el NIST dejaría en desuso la criptografía de clave pública vulnerable a la computación cuántica después de 2030 y la prohibiría después de 2035. La página de diciembre sustituye esas fechas.",
		"Las páginas de producto de HumanAuthn describen el inicio de sesión con passkey más una verificación facial en vivo, y describen el cifrado como resistente a la computación cuántica. Esas páginas no dicen que las passkeys de HumanAuthn ya usen ML-DSA.",
	],
	sections: [
		{
			id: "resumen",
			heading: "Resumen breve",
			paragraphs: [
				`La nota del NIST del 30 de diciembre dice que ODNI, ONCD, NSA, CISA y el NIST emitieron una declaración conjunta de seguimiento sobre criptografía post-cuántica. Esa <a href="https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography">declaración conjunta</a>, de la misma fecha, sigue a una declaración conjunta del 2 de diciembre de 2026. Nombra algoritmos que, según las agencias, deben pasar a criptografía post-cuántica en un calendario acelerado cuando protegen información sensible: DSA, grupos Diffie-Hellman en desuso como los grupos IKE 22, 23 y 24, criptografía de emparejamiento en curvas elípticas, y criptografía basada en curvas elípticas de cuerpo primo distintas de P-384 o P-521, con ECDH P-256, ECDSA P-256 y Ed25519 como ejemplos.`,
				`El NIST da dos motivos para el calendario más rápido: el avance continuo hacia un computador cuántico con relevancia criptoanalítica, y avances criptoanalíticos divulgados recientemente por laboratorios frontier SI de Estados Unidos que afectan a los algoritmos tradicionales de clave pública. La página de transiciones también cita la Orden Ejecutiva 14412, Securing the Nation Against Advanced Cryptographic Attacks. El NIST dice que ha evaluado la investigación reciente y que sigue confiando en sus estándares post-cuánticos. Los algoritmos de destino que nombra son <a href="https://csrc.nist.gov/pubs/fips/203/final">ML-KEM (FIPS 203)</a>, <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA (FIPS 204)</a> y <a href="https://csrc.nist.gov/pubs/fips/205/final">SLH-DSA (FIPS 205)</a>.`,
				`La página de transiciones define cuatro estados. Aceptable significa aprobado para el uso indicado. En desuso significa que el algoritmo todavía puede usarse, pero puede presentar algún riesgo de seguridad, y quien confía en él debe evaluar ese riesgo. Prohibido significa que ya no se permite para el fin indicado. El uso heredado significa que el algoritmo está prohibido para aplicar protección nueva, y sigue permitido para procesar información ya protegida, como verificar una firma o recalcular una clave, si esa protección se aplicó cuando el algoritmo era aceptable o estaba en desuso.`,
			],
		},
		{
			id: "fechas",
			heading: "Las fechas que el NIST publicó el 30 de diciembre",
			paragraphs: [
				`El calendario de la nota y el de la página de transiciones coinciden. El NIST dice que actualizará la página a medida que evalúe nueva investigación y nuevos riesgos.`,
			],
			list: [
				"Ahora: la criptografía de curva elíptica en curvas de menos de 384 bits, incluidas P-256 y Ed25519, queda en desuso. El NIST recomienda migrar fuera de esas curvas ahora. Diffie-Hellman de cuerpo finito y MQV con parámetros de tipo FIPS 186 quedan prohibidos.",
				"Después del 31 de diciembre de 2027: esas curvas elípticas quedan prohibidas. La única excepción es el uso heredado: verificar firmas y recalcular claves de información que ya está protegida.",
				"Después del 31 de diciembre de 2028: otros algoritmos de clave pública vulnerables a la computación cuántica, como RSA y la criptografía de curva elíptica en P-384 y curvas mayores, quedan en desuso.",
				"Después del 31 de diciembre de 2032: los algoritmos de clave pública vulnerables a la computación cuántica tienen previsto quedar prohibidos de forma general.",
			],
			paragraphsAfter: [
				`La página de <a href="https://csrc.nist.gov/projects/crypto-transitions/timelines">calendarios de transición</a> es más concreta que los cuatro puntos. Para firmar, lista ECDSA en P-224 y P-256, y EdDSA en Ed25519, como en desuso hasta 2027 y prohibidos desde 2028. Verificar esas firmas sigue en desuso hasta 2027 y pasa a uso heredado desde 2028. ECDSA en P-384 y P-521, y EdDSA en Ed448, siguen aceptables hasta 2028 y quedan en desuso desde 2029. RSA con un módulo de 2048 bits o más sigue ese calendario posterior para firmar: aceptable hasta 2028, en desuso desde 2029, prohibido desde 2033.`,
				`La misma página lista AES para todos los usos, y SHA-256, SHA-384, SHA-512 y SHA-512/256 para todos los usos, como aceptables en los periodos mostrados. HMAC con SHA-256 y una clave de al menos 128 bits es aceptable para generar y verificar en esos periodos. La nota de diciembre trata de algoritmos de clave pública vulnerables a la computación cuántica. No es una nota que obligue a sustituir AES o SHA-256.`,
			],
		},
		{
			id: "fechas-anteriores",
			heading: "Cuánto se adelantaron las fechas respecto de IR 8547",
			paragraphs: [
				`El 27 de octubre de 2026, el NIST publicó el <a href="https://csrc.nist.gov/pubs/ir/8547/final">IR 8547 final, Transition to Post-Quantum Cryptography Standards</a>. Ese informe decía que el NIST dejaría en desuso la criptografía de clave pública vulnerable a la computación cuántica después de 2030 y prohibiría su uso bajo los estándares y directrices del NIST después de 2035. Sus tablas aplicaban ese par de fechas a ECDSA, EdDSA y RSA en las fortalezas de seguridad que el informe lista, y a Diffie-Hellman y MQV de cuerpo finito y de curva elíptica.`,
				`La página del 30 de diciembre dice que sus estados y fechas sustituyen a IR 8547. Para P-256 y Ed25519, el desuso ya no es un hecho de 2030. Ya está en vigor, y la prohibición de firmas nuevas y de establecimiento de claves nuevas queda fijada para después del 31 de diciembre de 2027. Para RSA y para P-384 y curvas mayores, el desuso pasa de después de 2030 a después del 31 de diciembre de 2028, y la prohibición general prevista pasa de después de 2035 a después del 31 de diciembre de 2032. IR 8547 no se ha reescrito. La página más nueva es la que el NIST dice que ahora rige las fechas.`,
			],
		},
		{
			id: "no-roto",
			heading: "En desuso no significa roto de forma pública",
			paragraphs: [
				`La definición de estado del NIST es más estrecha que una ruptura. Un algoritmo en desuso todavía puede usarse. El responsable de los datos, en la redacción anterior de SP 800-131A que cita IR 8547, tiene que examinar el riesgo y decidir si continúa. El NIST recomienda migrar fuera de las curvas menores ahora. No publicó una demostración de que P-256 o Ed25519 puedan romperse hoy.`,
				`La declaración conjunta también es más concreta que una sola etiqueta. Dice que DSA, los grupos Diffie-Hellman en desuso y la criptografía de emparejamiento son los más vulnerables de los algoritmos que lista, y que deben mitigarse de inmediato. Dice que la criptografía de curva elíptica debe transicionar con rapidez según la guía de NSA, NIST y CISA. Son instrucciones de migración. No afirman que toda firma P-256 emitida esta semana sea falsificable.`,
				`Un punto relacionado para el establecimiento de claves: la página de calendarios dice que, después de que iniciar quede prohibido, un esquema como Diffie-Hellman de curva elíptica todavía puede ser una entrada de una técnica compuesta, o híbrida, aprobada, como una que lo combine con ML-KEM, siempre que otra entrada proceda de un esquema de establecimiento de claves aprobado. El intercambio híbrido es la forma en que varios protocolos ya desplegados están añadiendo ML-KEM sin retirar la mitad clásica el primer día.`,
			],
		},
		{
			id: "donde",
			heading: "Dónde están P-256 y Ed25519 en sistemas habituales",
			paragraphs: [
				`Las curvas que nombró el NIST no están limitadas a un producto. Aparecen como algoritmos de firma, como claves de certificado y como grupos de intercambio de claves. Los nombres siguientes son los identificadores que esos protocolos usan.`,
			],
			list: [
				`Firmas <a href="/es/aprendizaje/glosario/jwt/">JWT</a>. El <a href="https://www.rfc-editor.org/info/rfc7518/">RFC 7518</a> define ES256 como ECDSA con P-256 y SHA-256. El <a href="https://www.rfc-editor.org/info/rfc8037/">RFC 8037</a> define el algoritmo JOSE EdDSA, con Ed25519 como una de las curvas. Un token firmado con ES256 o con Ed25519 usa una curva que el NIST lista ahora como en desuso.`,
				`Certificados TLS. Un certificado cuya clave pública es ECDSA en P-256, a menudo escrita secp256r1 o prime256v1, es una clave ECDSA P-256. La declaración conjunta nombra ECDSA P-256 como ejemplo de las curvas de cuerpo primo que pide migrar.`,
				`Intercambio de claves TLS. TLS 1.3 suele ofrecer X25519 o secp256r1, que es P-256. Los puntos de diciembre del NIST nombran P-256 y Ed25519. X25519 es la función Diffie-Hellman sobre Curve25519, la misma familia de curva de 255 bits que Ed25519. Conviene inventariar X25519 junto con las demás curvas de menos de 384 bits, y consultar en la página de calendarios la fila exacta que aplica a cada uso.`,
				`Claves SSH. Las claves de usuario y de host de tipo ssh-ed25519 o ecdsa-sha2-nistp256 son claves de firma en Ed25519 o P-256. Ese trabajo es distinto del intercambio de claves SSH. La <a href="https://www.openssh.org/pq.html">página post-cuántica de OpenSSH</a> dice que el acuerdo de claves protege la sesión, y que los algoritmos de firma son una migración aparte.`,
				`Firma de webhooks y de API. Un servicio que firma avisos o peticiones con una clave Ed25519 usa una curva que queda en desuso desde ahora.`,
				`Passkeys y <a href="/es/aprendizaje/glosario/webauthn/">WebAuthn</a>. La especificación <a href="https://www.w3.org/TR/webauthn-3/">WebAuthn Level 3</a> dice que los relying parties que quieran un amplio rango de autenticadores deberían incluir el algoritmo COSE -7, ES256. También dice que los agentes de usuario deben poder devolver una clave pública cuando el algoritmo de la credencial es ES256 en P-256. ES256 es el algoritmo WebAuthn exigido de forma amplia. No es el único: la misma especificación también lista EdDSA y RS256 en ese conjunto recomendado.`,
			],
		},
		{
			id: "pasos",
			heading: "Primeros pasos para equipos de ingeniería",
			paragraphs: [
				`El inventario va antes del corte. Hay que buscar en certificados, documentos JWKS, archivos authorized_keys de SSH y registros de autenticadores los nombres que esos sistemas guardan: ES256, EdDSA, Ed25519, P-256, prime256v1, secp256r1, nistp256, ssh-ed25519, ecdsa-sha2-nistp256, X25519 y curve25519. Conviene anotar si cada hallazgo es una clave de firma, una clave de certificado o un grupo de intercambio de claves. Las claves de firma y los grupos de intercambio no se mueven en el mismo calendario en todos los protocolos.`,
				`Para el intercambio de claves TLS, los grupos híbridos ya están especificados en software publicado. La <a href="https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/">documentación de OpenSSL 3.5</a> dice que, a partir de OpenSSL 3.5, el grupo híbrido X25519MLKEM768 es el primero de la lista predeterminada de grupos TLS. La entrada de glosario <a href="/es/aprendizaje/glosario/x25519mlkem768/">X25519MLKEM768</a> describe esa combinación de X25519 y ML-KEM-768. Un servidor sigue ofreciendo un grupo clásico a los clientes que no pueden negociar el híbrido. Activar el híbrido protege los apretones de manos nuevos frente a la recolección de cosechar ahora y descifrar después. No cambia el algoritmo de firma del certificado.`,
				`P-384 es un paso intermedio para firmas, no el destino. En la página de calendarios del NIST, ECDSA en P-384 sigue aceptable hasta 2028 y queda en desuso desde 2029. La declaración conjunta dice que, cuando haga falta un paso intermedio, la industria debería migrar a algoritmos que sigan aprobados en las directrices revisadas del NIST. Pasar un JWT de ES256 a ES384, que el <a href="https://www.rfc-editor.org/info/rfc7518/">RFC 7518</a> define como ECDSA con P-384 y SHA-384, gana tiempo en ese calendario intermedio. No completa el paso a ML-DSA.`,
				`Si el destino de los tokens es ML-DSA, hay que actualizar los verificadores antes que los emisores. El <a href="https://www.rfc-editor.org/rfc/rfc9964.html">RFC 9964</a>, publicado en mayo de 2026, registra ML-DSA-44, ML-DSA-65 y ML-DSA-87 para JOSE y COSE. La página de transiciones del NIST recomienda ML-DSA-65 como conjunto de parámetros por defecto. Un verificador que rechaza un algoritmo desconocido rechazará un token que el emisor ya empezó a firmar. Conviene seguir aceptando el algoritmo anterior para verificar durante el solape, que es el uso heredado que describe el NIST, y dejar de emitir firmas nuevas con la curva en desuso según el calendario del propio emisor.`,
				`En SSH, hay que separar el intercambio de claves de las claves. OpenSSH dice que <code>mlkem768x25519-sha256</code> se añadió en OpenSSH 9.9 y pasó a ser el esquema predeterminado de acuerdo de claves en OpenSSH 10.0, en abril de 2025. Ese valor por defecto cubre el intercambio de claves. La página de OpenSSH dice que añadirá algoritmos de firma post-cuánticos más adelante. Hasta entonces, las claves ssh-ed25519 y ecdsa-sha2-nistp256 siguen siendo claves de firma clásicas, y están en las curvas que el NIST dejó en desuso el 30 de diciembre.`,
			],
		},
		{
			id: "sin-cambio",
			heading: "Qué no obliga a sustituir esta nota",
			paragraphs: [
				`El calendario de diciembre trata de algoritmos de clave pública vulnerables a la computación cuántica. Varias primitivas que conviven con esos algoritmos aparecen por separado en la misma página del NIST, y su estado no cambió el 30 de diciembre.`,
			],
			list: [
				"AES, incluido AES-256, figura como aceptable para todos los usos en los periodos de la página de calendarios.",
				"SHA-256 figura como aceptable para todos los usos en esos periodos.",
				"HMAC con SHA-256 y una clave de al menos 128 bits figura como aceptable para generar y verificar MAC. Un JWT firmado con HS256 es un HMAC, no una firma de curva elíptica. La clave HMAC sigue teniendo que mantenerse en secreto. Las fechas de curva de diciembre no aplican a HS256.",
				"Los hashes de contraseña como bcrypt y Argon2 no son los algoritmos de clave pública nombrados en la nota del NIST ni en la lista de prioridad de la declaración conjunta. Este artículo no los trata como parte de la prohibición de curvas de 2027.",
			],
			closing: [
				`Sustituir AES-256 o SHA-256 porque P-256 quedó en desuso gastaría el esfuerzo de migración en algoritmos que el NIST sigue listando como aceptables. El trabajo que corresponde a la nota es el inventario de clave pública.`,
			],
		},
		{
			id: "prioridad",
			heading: "Qué mover primero",
			paragraphs: [
				`La declaración conjunta da un orden de prioridad que los equipos de ingeniería pueden usar sin esperar a terminar un inventario criptográfico completo. Los activos de alto valor y los sistemas relacionados van antes que otros activos, cuando los algoritmos y la exposición son los mismos. La prioridad también debe tener en cuenta los riesgos de confidencialidad de datos sensibles a largo plazo, las claves que sostienen la infraestructura de confianza y la autenticación, la exposición a ataques, incluidos los sistemas expuestos a internet frente a los internos, y el tiempo que llevará la transición.`,
				`Ese orden coincide con los dos riesgos distintos. El establecimiento de claves en un servicio expuesto a internet está expuesto a <a href="/es/aprendizaje/glosario/harvest-now-decrypt-later/">cosechar ahora, descifrar después</a>: el tráfico grabado hoy puede guardarse hasta que un ataque posterior recupere la clave de sesión. OpenSSH describe el mismo riesgo para las sesiones SSH. Las firmas no tienen ese problema de tráfico grabado de la misma forma. Una firma falsificada más adelante puede seguir importando para la autenticación, las actualizaciones de software y las credenciales de larga vida, y por eso la declaración conjunta nombra las claves que sostienen la confianza y la autenticación.`,
				`Una secuencia práctica es: primero el intercambio de claves TLS y SSH expuesto a internet, después las claves de autenticación y de firma de esos mismos sistemas, y después los datos guardados cuya confidencialidad debe durar años. Los sistemas internos con los mismos algoritmos siguen después, ordenados por la sensibilidad de los datos y por el tiempo que llevará el cambio.`,
			],
		},
		{
			id: "passkeys",
			heading: "Passkeys, WebAuthn y firmas post-cuánticas",
			paragraphs: [
				`Las passkeys están en esta lista porque las credenciales WebAuthn son credenciales de clave pública, y el algoritmo que se pide a los relying parties para una compatibilidad amplia es ES256, que es ECDSA en P-256. Una passkey que firma con ES256 usa una curva que el NIST dejó en desuso el 30 de diciembre de 2026. Esa frase trata del algoritmo de firma. No dice que las passkeys hayan dejado de resistir el phishing, ni que las firmas ES256 puedan falsificarse hoy.`,
				`El soporte post-cuántico de esas credenciales está emergiendo, y todavía no es el valor por defecto de WebAuthn. El RFC 9964 registró identificadores de algoritmo ML-DSA para COSE, incluido -49 para ML-DSA-65. El texto de WebAuthn Level 3 sigue recomendando EdDSA, ES256 y RS256 para los relying parties que quieren un soporte amplio de autenticadores. No lista ML-DSA en ese conjunto recomendado. Un relying party puede ofrecer algoritmos adicionales. Un autenticador que no los soporte recurrirá a un algoritmo que ambos lados hayan listado, que hoy suele ser ES256.`,
				`Hasta que autenticadores, navegadores y verificadores soporten todos un algoritmo WebAuthn post-cuántico, un servicio que exija solo ML-DSA fallará el registro de usuarios cuyos autenticadores no puedan crear esa credencial. La descripción precisa a corto plazo es que existen identificadores COSE para ML-DSA, y que el soporte desplegado de passkeys para esos identificadores sigue siendo desigual. Este artículo no afirma que un navegador o un gestor de contraseñas concreto haya terminado ese despliegue.`,
			],
		},
		{
			id: "humanauthn",
			heading: "Dónde encaja HumanAuthn, y dónde no",
			paragraphs: [
				`HumanAuthn vende inicio de sesión basado en passkeys, así que esta nota aplica a la misma clase de credencial que usa el producto. La página de <a href="/es/products/passwordless-login/">inicio de sesión sin contraseña</a> dice que los clientes entran con una passkey y una verificación facial en vivo, y que el producto funciona con las passkeys existentes: la passkey demuestra el dispositivo y la verificación facial demuestra a la persona. La página de <a href="/es/solutions/customer-iam/">IAM de clientes</a> lista SAML 2.0, OpenID Connect y passkeys (FIDO2 / WebAuthn). La página de <a href="/es/products/passwordless-sso/">SSO sin contraseña</a> describe el inicio de sesión con una passkey y una coincidencia facial 1:1 sobre SAML y OpenID Connect.`,
				`Esas páginas no dicen que HumanAuthn haya pasado las firmas de passkey a ML-DSA, y no nombran un algoritmo COSE. Este artículo no añade esa afirmación. Lo que sí dicen las páginas, con sus propias palabras, es que los productos incluyen cifrado resistente a la computación cuántica integrado. La página de inicio de sesión sin contraseña dice que HumanAuthn protege cada ingreso con un cifrado resistente a la computación cuántica. La página de <a href="/es/products/data-encryption/">cifrado de datos</a> dice que los registros se abren solo después de una verificación facial en vivo, con cifrado resistente a la computación cuántica integrado, y describe a atacantes que roban datos cifrados hoy para abrirlos cuando las computadoras cuánticas estén listas. La página de <a href="/es/products/face-authentication/">autenticación facial</a> dice que HumanAuthn no guarda imágenes ni plantillas faciales y protege cada token con cifrado resistente a la computación cuántica. La página de <a href="/es/products/public-key-infrastructure/">infraestructura de clave pública</a> dice que las claves se reconstruyen a partir de una verificación facial en vivo, y que las computadoras cuánticas amenazan los algoritmos de clave pública sobre los que hoy corre la mayoría de las PKI.`,
				`Esa afirmación de cifrado es el planteamiento del propio producto. No es una afirmación de que una firma WebAuthn ES256 se haya convertido en una firma ML-DSA. Una verificación facial en vivo responde a una pregunta distinta de la curva usada para firmar una credencial: si la persona registrada está presente. Después de aceptar una passkey u otro autenticador, esa comprobación todavía puede vincular la sesión a la persona. Por sí sola, no cambia el algoritmo de firma de la credencial.`,
			],
			cta: { href: "/es/book-meeting/", label: "Agenda una reunión" },
		},
	],
	faq: [
		{
			id: "faq-roto",
			question: "¿Dijo el NIST que P-256 o Ed25519 están rotos?",
			answer:
				"No. El 30 de diciembre de 2026 el NIST dejó en desuso la criptografía de curva elíptica en curvas de menos de 384 bits, incluidas P-256 y Ed25519, y recomendó migrar fuera de esas curvas ahora. En desuso significa que el algoritmo todavía puede usarse y puede presentar algún riesgo de seguridad. El NIST no dijo que las curvas se hayan roto de forma pública.",
		},
		{
			id: "faq-2027",
			question: "¿Qué ocurre después del 31 de diciembre de 2027?",
			answer:
				"El NIST dice que esas curvas elípticas menores quedan prohibidas, salvo el uso heredado: verificar firmas y recalcular claves de información que ya está protegida. Las firmas nuevas y el establecimiento de claves nuevas en esas curvas quedan fuera de esa excepción.",
		},
		{
			id: "faq-aes",
			question: "¿Hay que cambiar AES-256, SHA-256 y HMAC por esta nota?",
			answer:
				"La nota trata de algoritmos de clave pública vulnerables a la computación cuántica. La página de calendarios del NIST lista AES para todos los usos, SHA-256 para todos los usos, y HMAC con SHA-256 y una clave de al menos 128 bits, como aceptables en los periodos mostrados. Los hashes de contraseña como bcrypt y Argon2 no son los algoritmos de clave pública nombrados en la nota.",
		},
		{
			id: "faq-passkeys",
			question: "¿Las passkeys ya usan ML-DSA?",
			answer:
				"No como valor por defecto de WebAuthn. El RFC 9964 registró identificadores ML-DSA para COSE en mayo de 2026. WebAuthn Level 3 sigue recomendando EdDSA, ES256 y RS256 para un soporte amplio de autenticadores. El soporte WebAuthn post-cuántico está emergiendo. Las páginas de producto de HumanAuthn no dicen que sus passkeys ya usen ML-DSA.",
		},
		{
			id: "faq-humanauthn",
			question: "¿El cifrado resistente a la computación cuántica de HumanAuthn significa que sus passkeys ya son post-cuánticas?",
			answer:
				"Las páginas de producto dicen que HumanAuthn incluye cifrado resistente a la computación cuántica integrado, y que el inicio de sesión usa una passkey más una verificación facial en vivo. No dicen que el algoritmo de firma de la passkey sea ML-DSA. Son afirmaciones distintas, y este artículo las mantiene separadas.",
		},
	],
	sources: [
		{
			href: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition",
			label: "NIST CSRC: Accelerating Cryptographic Algorithm Transition Timelines, 30 de diciembre de 2026",
		},
		{
			href: "https://csrc.nist.gov/projects/crypto-transitions",
			label: "NIST CSRC: Cryptographic Algorithm Transitions, actualizado el 30 de diciembre de 2026",
		},
		{
			href: "https://csrc.nist.gov/projects/crypto-transitions/timelines",
			label: "NIST CSRC: Cryptographic Algorithm Transitions, calendarios de transición",
		},
		{
			href: "https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography",
			label: "NIST: USG Follow-Up Joint Statement on Post-Quantum Cryptography, 30 de diciembre de 2026",
		},
		{
			href: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/",
			label: "NSA: USG Follow-Up Joint Statement on Post-Quantum Cryptography, 30 de diciembre de 2026",
		},
		{
			href: "https://csrc.nist.gov/pubs/ir/8547/final",
			label: "NIST IR 8547 (final): Transition to Post-Quantum Cryptography Standards, 27 de octubre de 2026",
		},
		{
			href: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf",
			label: "PDF de NIST IR 8547: desuso después de 2030 y prohibición después de 2035",
		},
		{
			href: "https://csrc.nist.gov/pubs/fips/203/final",
			label: "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard",
		},
		{
			href: "https://csrc.nist.gov/pubs/fips/204/final",
			label: "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard",
		},
		{
			href: "https://csrc.nist.gov/pubs/fips/205/final",
			label: "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard",
		},
		{
			href: "https://www.rfc-editor.org/info/rfc7518/",
			label: "RFC 7518: JSON Web Algorithms, incluidos ES256 y ES384",
		},
		{
			href: "https://www.rfc-editor.org/info/rfc8037/",
			label: "RFC 8037: EdDSA en JOSE",
		},
		{
			href: "https://www.rfc-editor.org/rfc/rfc9964.html",
			label: "RFC 9964: ML-DSA para JOSE y COSE, mayo de 2026",
		},
		{
			href: "https://www.w3.org/TR/webauthn-3/",
			label: "W3C WebAuthn Level 3: algoritmos de clave pública recomendados, incluido ES256",
		},
		{
			href: "https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/",
			label: "Documentación de OpenSSL 3.5: grupos TLS predeterminados y X25519MLKEM768",
		},
		{
			href: "https://www.openssh.org/pq.html",
			label: "OpenSSH: acuerdo de claves post-cuántico, incluido mlkem768x25519-sha256",
		},
	],
};
