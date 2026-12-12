/** Guide: If RSA-2048 were broken. Body links use [[g:id|label]] and [[c:1,2]] citations. */

export const rsa2048Article = {
	slug: "if-rsa-2048-were-broken",
	category: "cybersecurity",
	featured: true,
	related: ["god-mode-at-the-border"],
	date: "2026-11-30",
	title: "If RSA-2048 Were Broken, What Would Happen to Internet Security?",
	metaTitle: "If RSA-2048 Were Broken: Internet Security | HumanAuthn",
	description:
		"How an RSA-2048 break could affect banking, ecommerce, software trust, databases, password managers, and what would remain separate.",
	summary:
		"A practical RSA-2048 break could undermine accepted signatures and expose secrets protected through affected RSA keys. The consequences would depend on each key's role, the surrounding protocol, and the systems that still trust it.",
	takeaways: [
		"A usable break of properly generated RSA-2048 keys would threaten signatures and secrets that still depend on those keys. This article treats that as a hypothetical. It does not say the break has happened.",
		"RSA-2048 names a 2,048-bit modulus, which NIST compares with about 112 bits of security strength. That is not the same as breaking larger RSA keys, elliptic-curve cryptography, AES, or SHA-256.",
		"The effect follows the key's job. A decryption key can reveal captured secrets. A signing key can create signatures that verifiers still accept. Data protected with AES stays protected unless an RSA layer around it gives up the data key.",
		"TLS 1.3 does not encrypt the session with RSA. Later compromise of an RSA authentication key does not, by itself, open old sessions that used a separate ephemeral exchange. Sessions that transported a secret with RSA are the ones that can become readable.",
		"Proving a person is present and choosing which algorithms a verifier accepts are different layers. Not storing a private key does not help if an attacker can derive the signing capability from public information.",
	],
	intro: [
		"A practical method for breaking properly generated [[g:rsa-2048|RSA-2048]] keys would create a serious internet security incident. Websites could lose a trusted way to authenticate themselves. Signed software, identity assertions, and protected [[g:encryption|encryption]] keys could become vulnerable where they depend on affected RSA keys.",
		"The disruption would not come from every encrypted system suddenly using the same broken cipher. Internet services combine several kinds of cryptography. A signing key, a connection's key-establishment mechanism, and the cipher protecting its data can belong to different mathematical families.",
		"This article examines a hypothetical, repeatable attack against normally generated RSA-2048 keys at a cost useful to an attacker. It does not assume that such an attack has occurred. The analysis follows the affected key to the business process, industry, or service that depends on it.",
	],
	glossaryTerms: [
		"rsa-2048",
		"encryption",
		"rsa-encryption",
		"integer-factorization",
		"elliptic-curve-cryptography",
		"post-quantum-cryptography",
		"symmetric-encryption",
		"aes",
		"chacha20-poly1305",
		"public-key-infrastructure",
		"identity-provider",
		"tls",
		"diffie-hellman-key-exchange",
		"x25519mlkem768",
		"ml-kem",
		"forward-secrecy",
		"ecdh",
		"cryptanalysis",
		"sha-256",
		"ecdsa",
		"eddsa",
		"fapi",
		"harvest-now-decrypt-later",
		"two-factor-authentication",
		"single-sign-on",
		"ml-dsa",
		"slh-dsa",
		"key-encapsulation-mechanism",
		"hybrid-key-establishment",
		"crypto-agility",
	],
	referencesNote:
		"Numbered references support the technical mechanisms and standards discussed in the article. The industry matrix expresses conditional editorial priorities; it is not an empirical survey or incident forecast.",
	references: [
		{ label: "RFC 8017 RSA cryptography", href: "https://www.rfc-editor.org/rfc/rfc8017" },
		{ label: "NIST SP 800-57 Part 1 Revision 5 security strength and key management", href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
		{ label: "RFC 8446 TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc8446" },
		{ label: "RFC 7748 elliptic-curve key agreement", href: "https://www.rfc-editor.org/rfc/rfc7748" },
		{ label: "Peter Shor algorithms for prime factorization and discrete logarithms" },
		{ label: "NIST FIPS 197 Advanced Encryption Standard", href: "https://csrc.nist.gov/pubs/fips/197/final" },
		{ label: "RFC 6238 TOTP", href: "https://www.rfc-editor.org/rfc/rfc6238" },
		{ label: "W3C WebAuthn Level 3 Recommendation (25 August 2026)", href: "https://www.w3.org/TR/webauthn-3/" },
		{ label: "OpenID FAPI 2.0 Security Profile" },
		{ label: "RFC 7518 JSON Web Algorithms", href: "https://www.rfc-editor.org/rfc/rfc7518" },
		{ label: "Bitwarden Security Whitepaper, an example of layered vault architecture" },
		{ label: "NIST SP 800-193 platform firmware resiliency", href: "https://csrc.nist.gov/pubs/sp/800/193/final" },
		{ label: "NIST IR 8547 October 2026 transition guidance", href: "https://csrc.nist.gov/pubs/ir/8547/final" },
		{ label: "NIST FIPS 203 ML-KEM", href: "https://csrc.nist.gov/pubs/fips/203/final" },
		{ label: "NIST FIPS 204 ML-DSA", href: "https://csrc.nist.gov/pubs/fips/204/final" },
		{ label: "NIST FIPS 205 SLH-DSA", href: "https://csrc.nist.gov/pubs/fips/205/final" },
		{ label: "NIST CSWP 39upd1 crypto agility" },
		{ label: "RFC 10024 post-quantum traditional hybrid groups for TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc10024" },
		{ label: "RFC 9954 hybrid key exchange in TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc9954" },
		{ label: "NIST SP 800-63B-4 authentication and authenticator management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
		{ label: "RFC 4253 SSH transport security", href: "https://www.rfc-editor.org/rfc/rfc4253" },
		{ label: "NIST SP 800-227 key-encapsulation mechanisms", href: "https://csrc.nist.gov/pubs/sp/800/227/final" },
		{ label: "SEC 2 elliptic-curve parameters" },
		{ label: "RFC 8032 EdDSA", href: "https://www.rfc-editor.org/rfc/rfc8032" },
		{ label: "RFC 8439 ChaCha20-Poly1305", href: "https://www.rfc-editor.org/rfc/rfc8439" },
		{ label: "NIST FIPS 180-4 Secure Hash Standard", href: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final" },
		{ label: "RFC 5280 X.509 public key infrastructure", href: "https://www.rfc-editor.org/rfc/rfc5280" },
	],
	sections: [
		{
			heading: "1. What would breaking RSA-2048 actually mean?",
			blocks: [
				{
					p: "[[g:rsa-encryption|RSA]] is a family of public-key techniques with separate encryption and signature schemes. RSA-2048 identifies a key-size choice: the public modulus is 2,048 bits long. That number is not the length of every key component, the size of the protected message, or a claim of 2,048-bit security. NIST's classical comparison associates RSA-2048 with approximately 112 bits of security strength. [[c:1,2]]",
				},
				{
					p: "[[g:integer-factorization|Integer factorization]] is central to one route for recovering RSA private-key capability. In a typical two-prime RSA key, the public modulus is the product of two secret primes. Recovering those factors, together with public information, enables the corresponding private operations. An attack need not steal a private-key file from the legitimate owner. [[c:1]]",
				},
				{
					p: "A stolen key, a weak random-number generator, an implementation flaw, and a general mathematical attack are different events. Recovering one badly generated key does not demonstrate that all normally generated RSA-2048 keys can be recovered. A credible claim must specify the target, prerequisites, computation, success rate, and independent verification.",
				},
				{
					p: "The scope also matters. A practical attack on RSA-2048 would not automatically establish the same cost against RSA-3072 or RSA-4096. Nor would an RSA-specific factoring method automatically solve [[g:elliptic-curve-cryptography|elliptic-curve]] discrete logarithms or defeat a symmetric cipher.",
				},
				{
					p: "A sufficiently capable quantum attack is a broader scenario. Shor's work addresses both factorization and discrete logarithms, putting RSA and relevant classical elliptic-curve mechanisms at risk. That is a reason to distinguish an RSA-only incident from a general [[g:post-quantum-cryptography|post-quantum]] migration. [[c:5]]",
				},
			],
		},
		{
			heading: "2. Why one RSA dependency can affect several security layers",
			blocks: [
				{
					p: "A service's cryptographic dependencies usually fall into three roles. Authentication establishes which key or endpoint a system is communicating with. Key establishment creates or transports the secrets needed for a protected session. [[g:symmetric-encryption|Symmetric encryption]] protects the larger stream of data once suitable keys are available.",
				},
				{
					p: "RSA signatures can appear in [[g:public-key-infrastructure|certificate chains]], identity assertions, application messages, and software verification. RSA encryption can protect small secrets or data-encryption keys. The standardized RSA schemes for those purposes are distinct; a signature should not be described simply as encrypting a message with a private key. [[c:1,10,27]]",
				},
				{
					p: "Bulk data is normally protected with a symmetric construction, such as [[g:aes|AES]]-based encryption or [[g:chacha20-poly1305|ChaCha20-Poly1305]]. If an attacker recovers a data key through an RSA-dependent protection layer, the attacker can decrypt the relevant content normally. The symmetric cipher need not have suffered a mathematical break. [[c:6,25]]",
				},
				{
					p: "This creates a dependency problem. A database can use AES for its records while an export key, backup key, or recipient key is protected through affected RSA encryption. Conversely, another database using AES with independently protected keys may have no equivalent decryption route from an RSA-only break.",
				},
				{
					p: "A certificate also contains more than one useful clue. A server's own public-key algorithm may differ from the algorithm used by a certificate authority to sign its certificate. Reviewing only the website's leaf key can miss a vulnerable authority in an accepted trust chain. [[c:27]]",
				},
			],
		},
		{
			heading: "3. What could an attacker do with an affected private key?",
			blocks: [
				{
					p: "For an affected decryption key, the concern is confidentiality. Captured RSA ciphertexts may reveal the small secrets or wrapped data keys they protect. The attacker still needs the relevant ciphertext and the surrounding format or protocol information needed to use the recovered secret. [[c:1]]",
				},
				{
					p: "For an affected signing key, the concern is accepted forgery. An attacker may produce signatures that a verifier treats as coming from the legitimate key holder. The consequence depends on the key's authority: a server key, an [[g:identity-provider|identity-provider]] signing key, and a certificate-authority key do not have the same reach.",
				},
				{
					p: "A forged signature is useful only where the attacker can present it through an accepted path. Impersonating a website may require control of traffic routing or another way to reach the victim. A malicious update must still reach a verifier that accepts the affected signing authority. Other controls can limit exploitation, even when the signature barrier has failed.",
				},
				{
					p: "Recovering an identity-provider signing key may allow forged authentication assertions or tokens where the affected algorithm and key remain accepted. Possession of an ordinary employee's credential is a narrower compromise. The issuer, audience, trusted-key configuration, expiration rules, and application permissions all influence the result. [[c:10]]",
				},
				{
					p: "Disabling affected trust paths can itself cause disruption. Partners may stop accepting assertions, devices may reject updates, and services may need to suspend an integration while replacement keys and algorithms are deployed. The operational impact is part of the incident, even where successful theft has not been demonstrated.",
				},
			],
		},
		{
			heading: "4. Would HTTPS fail and would old traffic become readable?",
			blocks: [
				{
					p: "HTTPS uses [[g:tls|TLS]], which combines authentication, key establishment, encryption, and integrity protection. The presence of an RSA certificate does not mean RSA encrypts every byte sent through the connection. [[c:3]]",
				},
				{
					p: "TLS 1.3 removed static RSA key exchange. RSA can still be used in certificates and handshake authentication signatures, while a separate mechanism establishes the session secrets. A typical public-key handshake uses ephemeral [[g:diffie-hellman-key-exchange|Diffie–Hellman]], often through an elliptic-curve construction. [[c:3,4]]",
				},
				{
					note: "[[g:x25519mlkem768|X25519MLKEM768]] hybrid key exchange is now the default in major browsers and CDNs. The group adds [[g:ml-kem|ML-KEM]] to X25519. [[c:18]]",
				},
				{
					p: "This separation matters for historical traffic. A later compromise of an RSA authentication key does not, by itself, reconstruct erased session secrets established through a separate, still-secure ephemeral exchange. That is the protection relevant to [[g:forward-secrecy|forward secrecy]] against later authentication-key compromise.",
				},
				{
					p: "Older sessions that transported a secret using RSA have a different exposure. If an adversary recorded the required handshake material and later recovers the relevant RSA decryption capability, the adversary may derive the session keys. The actual negotiated mechanism determines which history is exposed.",
				},
				{
					p: "Forward secrecy is not a guarantee against every future [[g:cryptanalysis|cryptanalytic]] capability. If a future attacker can solve the ephemeral exchange itself from the recorded public values, old traffic may become readable without any long-term authentication key. A sufficiently capable quantum threat to classical [[g:ecdh|ECDH]] therefore differs from an RSA-only break. [[c:4,5]]",
				},
				{
					p: "TLS also has modes with different properties. Pre-shared-key-only operation and early data do not provide the same forward-secrecy behavior as an appropriate ephemeral exchange. Session-key logs, compromised endpoints, and retained plaintext can create exposure outside the cryptographic handshake. [[c:3]]",
				},
			],
		},
		{
			heading: "5. What would not automatically break?",
			blocks: [
				{
					p: "AES and ChaCha20-Poly1305 do not rely on RSA factorization. Their algorithms are not directly defeated by an RSA-specific breakthrough. Their protected content can nevertheless become exposed if a vulnerable surrounding layer reveals the usable key. [[c:6,25]]",
				},
				{
					p: "[[g:sha-256|SHA-256]] is a hash function, not an RSA encryption scheme. A break of RSA would not automatically create SHA-256 collisions or reverse password hashes. An RSA signature that uses SHA-256 can still become forgeable because the signature mechanism has failed, even while the hash remains sound. [[c:1,26]]",
				},
				{
					p: "TOTP authenticator codes use a shared-secret, hash-based construction. They are not generated by RSA public-key signatures. An RSA-specific break does not directly calculate every user's rotating code. Enrollment, secret backups, login sessions, and recovery may still depend on other vulnerable services. [[c:7]]",
				},
				{
					p: "[[g:ecdsa|ECDSA]] and [[g:eddsa|EdDSA]] credentials have different mathematical assumptions from RSA. An RSA-only factoring attack does not directly recover those signing keys. WebAuthn supports multiple algorithms, however, so the actual credential and its surrounding infrastructure must be checked rather than treating every passkey as identical. [[c:4,8,24]]",
				},
				{
					p: "The same principle applies to digital-asset wallets. A wallet whose transactions use an elliptic-curve signature is not directly broken merely because RSA-2048 becomes vulnerable. Exchanges, custody systems, web logins, recovery tools, and update channels around it can have different dependencies.",
				},
				{
					p: "The useful conclusion is specific: an RSA-only break does not defeat unrelated primitives by association. It can still undermine a product through the particular trust or key-protection path that product uses.",
				},
			],
		},
		{
			heading: "6. What would an RSA-2048 break mean for industries and digital services?",
			blocks: [
				{
					p: "The greatest consequences would arise where affected RSA keys control high-value transactions, sensitive records, widely delegated trust, or hard-to-replace systems. Industry labels alone do not establish exposure. An open banking platform and an ecommerce merchant may both use TLS while relying on very different application-signing, payment, and recovery arrangements.",
				},
				{
					p: "The following comparisons are conditional assessments of business impact, not measurements of RSA use or predictions of incident probability. They assume an affected RSA-2048 key occupies a relevant security role.",
				},
			],
		},
		{
			heading: "6.1 What would this mean for banking, open banking, ecommerce, and other industries?",
			blocks: [
				{ figure: "priority-matrix" },
				{ h3: "Banking, open banking, and payments" },
				{
					p: "Accepted forgeries could affect API client authentication, signed messages, identity assertions, or certificate trust where those layers use affected RSA keys. Potential consequences include unauthorized access, fraudulent instructions, exposed financial information, and suspended partner integrations. [[g:fapi|FAPI]] defines security profiles and related protections; it does not mean every implementation uses the same RSA dependency. [[c:9,10]]",
				},
				{ h3: "Ecommerce and payment services" },
				{
					p: "The relevant paths include checkout connections, merchant and processor APIs, payment-related messages, workforce access, and software distribution. Compromised trust can enable impersonation or malicious integration traffic where the attacker satisfies the remaining conditions. Merchant databases do not automatically decrypt because a checkout certificate uses RSA.",
				},
				{ h3: "Cloud platforms, SaaS, and enterprise identity" },
				{
					p: "A signing authority or identity provider can serve many downstream applications. Affected keys can therefore create broad authentication and operational dependencies. The review must distinguish provider signing keys, customer data keys, tenant boundaries, and recovery authority; one does not automatically imply control of all the others.",
				},
				{ h3: "Software vendors, device manufacturers, and managed service providers" },
				{
					p: "An accepted publisher or firmware signature can influence a large installed population. A forgery capability is especially consequential where devices have limited ways to replace trusted keys or verification algorithms. Attackers still need a delivery route and acceptance by the update policy. [[c:12]]",
				},
				{ h3: "Healthcare and life sciences" },
				{
					p: "Patient records, genetic information, research, and clinical systems create both long-term confidentiality needs and operational consequences. The immediate exposure depends on storage-key protection, authentication, exports, backups, and supplier access. Long data lifetimes also make [[g:harvest-now-decrypt-later|harvest-now-decrypt-later]] planning relevant. [[c:13]]",
				},
				{ h3: "Government, defense, and public services" },
				{
					p: "Classified or sensitive records, trusted identity systems, official communications, and citizen-facing services can create high-consequence trust relationships. Some information retains value long after transmission. Agencies must assess the actual algorithms and applicable requirements rather than treat every public-sector system as one architecture.",
				},
				{ h3: "Critical infrastructure, telecommunications, and industrial operations" },
				{
					p: "Risks can arise in remote administration, vendor access, signed updates, and network authentication. Long equipment lifetimes and limited maintenance windows can make replacement difficult. A broken signature does not automatically give an attacker physical control of equipment; the accepted management path and additional controls determine that route.",
				},
				{ h3: "Legal, professional services, and research organizations" },
				{
					p: "Confidential archives, intellectual property, signed agreements, and privileged communications can retain value for years. Affected encryption-key protection can expose records, while signature forgery creates a separate evidence and trust problem. The legal meaning of a signed record depends on more than the algorithm alone.",
				},
				{
					p: "The priority is therefore to identify concentration of authority, confidentiality lifetime, transaction value, and replacement difficulty. Those factors explain why a single certificate-authority or software-publisher dependency can matter more than a long list of ordinary endpoints.",
				},
			],
		},
		{
			heading: "6.2 What would this mean for databases, password managers, 2FA, and other services?",
			blocks: [
				{ figure: "key-roles" },
				{ h3: "Databases, backups, and cloud storage" },
				{
					p: "Identify the data cipher and the complete key hierarchy. Affected RSA encryption can expose a wrapped data key or export package. An RSA signing or access key can create an authentication problem without directly decrypting stored records. Plaintext available through a compromised application is another distinct path.",
				},
				{ h3: "Password managers" },
				{
					p: "Evaluate vault encryption separately from sharing, organization keys, account authentication, device enrollment, and recovery. A strong symmetric vault cipher can coexist with an affected public-key path that exposes a usable vault key. Architectures and account versions differ; published vendor designs illustrate why a blanket safe or broken label is inadequate. [[c:11]]",
				},
				{ h3: "[[g:two-factor-authentication|2FA]] and authenticator applications" },
				{
					p: "TOTP's shared-secret primitive remains separate from RSA, but the service holding or restoring the seed may introduce other dependencies. A forged identity assertion, compromised login endpoint, or exposed backup can affect account access without mathematically defeating the code generator. The name of a security vendor is not evidence that a token uses the RSA cryptosystem. [[c:7,20]]",
				},
				{ h3: "Passkeys and security keys" },
				{
					p: "Inspect the actual credential algorithm and its relying party. An ECDSA or EdDSA credential has a different direct exposure from RSA. Server authentication, attestation where used, credential synchronization, recovery, and signed software can still introduce additional trust paths. A device-bound key is not a guarantee that every surrounding service is independent of RSA. [[c:8]]",
				},
				{ h3: "[[g:single-sign-on|SSO]], identity providers, and API tokens" },
				{
					p: "Determine which signing keys and algorithms verifiers accept. A recovered issuer signing key can enable accepted forgeries without obtaining each user's password or authenticator. The remedy must address the trusted issuer and verifier policy, not only the user's local credential. [[c:10]]",
				},
				{ h3: "Software updates, firmware, and boot verification" },
				{
					p: "Affected publisher signatures can undermine accepted code origin where the verification policy trusts them. Replacement requires coordinated support for new keys and algorithms. Delivery controls, version rules, hardware limits, and rollback protection shape the practical impact. [[c:12]]",
				},
				{ h3: "VPNs, SSH, and remote administration" },
				{
					p: "Inspect authentication and session key establishment separately. An affected RSA host or user signature can create impersonation or access risk, while historical confidentiality depends on the negotiated exchange and secret retention. The product label alone does not resolve either question. [[c:21]]",
				},
				{ h3: "Email and signed documents" },
				{
					p: "Message signatures and content encryption are different layers. An affected signing key may allow a new forgery; an affected recipient decryption key may expose an encrypted message or content key. Transport TLS, local storage, trusted timestamps, and archive protection introduce further dependencies.",
				},
				{
					p: "These services are better understood as paths from a compromised key to a specific accepted operation. The diagram above separates signature abuse from recovery of encrypted secrets and identifies mechanisms requiring a different analysis.",
				},
			],
		},
		{
			heading: "7. Would larger RSA keys or elliptic curves solve the problem?",
			blocks: [
				{
					p: "The answer depends on the attack. Larger RSA moduli can increase the cost of relevant classical attacks, but the cost must be evaluated against the demonstrated method. An RSA-2048 result does not establish a universal verdict for every larger parameter, and a larger key is not a guaranteed remedy without analysis.",
				},
				{
					p: "Moving to a supported elliptic-curve mechanism changes the mathematical dependency. ECDH supplies key agreement, while ECDSA and EdDSA supply signatures. Those are separate replacements for separate roles. They can avoid a specific RSA-only factorization route, but they are not post-quantum solutions to a sufficiently capable attack on discrete logarithms. [[c:4,5,24]]",
				},
				{
					p: "Post-quantum cryptography addresses that broader threat with different constructions. ML-KEM, standardized in FIPS 203, establishes shared secret material. [[g:ml-dsa|ML-DSA]] and [[g:slh-dsa|SLH-DSA]], standardized in FIPS 204 and FIPS 205, provide distinct signature options. A [[g:key-encapsulation-mechanism|KEM]] is not a signature, and a signature does not encrypt the session. [[c:14-16,22]]",
				},
				{
					p: "[[g:hybrid-key-establishment|Hybrid key establishment]] can combine a traditional contribution with a post-quantum contribution under a specified construction. X25519MLKEM768 is a concrete TLS example. The intended confidentiality property depends on the combiner, protocol binding, implementation, and negotiated outcome. Authentication may still use a different classical mechanism. [[c:18,19]]",
				},
				{
					p: "Migration timelines must be stated in context. NIST IR 8547 is informative guidance. Its October 2026 final report describes deprecating quantum-vulnerable cryptography after 2030 and disallowing it under NIST standards and guidelines after 2035, with some application-specific transitions earlier. The report cites earlier federal dates in OMB M-26-15: high-impact and high-value asset systems need post-quantum key establishment by 31 December 2030 and post-quantum signatures by 31 December 2031. That guidance has a defined scope. It is not a prediction of when every RSA key worldwide becomes breakable. [[c:13]]",
				},
			],
		},
		{
			heading: "8. What should organizations do before and during such an incident?",
			blocks: [
				{
					p: "Start with a current cryptographic inventory. For each dependency, record its purpose, algorithm, parameters, key owner, trusted verifiers, data lifetime, and replacement procedure. Include third-party providers, recovery paths, backups, exports, and devices that are difficult to update. [[c:17]]",
				},
				{
					p: "Classify exposure by role. Identify which affected keys can decrypt secrets, which can sign accepted objects, and which authorities have unusually broad reach. Separate historical decryption risk from active impersonation and operational disruption.",
				},
				{
					p: "Validate the incident's scope before selecting a remedy. A faulty library may require a different response from a practical general attack on properly generated RSA-2048 keys. Regenerating the same vulnerable type of key is not sufficient for a general break of that type.",
				},
				{
					p: "Coordinate replacement across trust paths. New signing algorithms require compatible verifiers and trusted-key distribution. New key establishment requires compatible endpoints. Certificate authorities, identity providers, software vendors, hardware suppliers, and partners can become critical dependencies.",
				},
				{
					p: "Control legacy acceptance and fallback. Supporting a new mechanism does not close an older route if an attacker can still use it. Operational rollback plans need to reflect whether the previous cryptographic mechanism remains acceptable under the incident's threat model.",
				},
				{
					p: "Address stored and previously transmitted information honestly. Re-protecting a current archive can help future access control, but cannot change a copy already obtained by an adversary. Session-key logs and plaintext retention require their own review.",
				},
				{
					p: "Test and monitor the transition. Verification should cover security behavior, interoperability, real message sizes, failure handling, and the retirement of old trust paths. This ability to carry out and verify replacements is [[g:crypto-agility|crypto agility]] in practice. [[c:17]]",
				},
			],
		},
		{
			heading: "9. What does this mean for HumanAuthn and human-centered authentication?",
			blocks: [
				{
					p: "Human-centered authentication needs two explicit discussions: how the system verifies and authorizes a person, and which cryptographic operations its verifiers accept. Strengthening one layer does not settle the other.",
				},
				{
					p: "For example, an architecture that reconstructs a signing key after human verification can change exposure associated with storing that private key. It does not change the mathematical assumption of the signature algorithm. If an attacker can derive accepted signing capability from public information, avoiding a stored private-key file does not remove that attack route.",
				},
				{
					p: "The same applies to choosing elliptic curves. A credential using an appropriate elliptic-curve signature has a different direct exposure from an RSA-only break. A sufficiently capable quantum threat still requires assessment of that classical signature and the surrounding certificate, recovery, and software dependencies.",
				},
				{
					p: "For HumanAuthn, the useful standard is a precise claim about each deployed layer: person verification, credential signing, connection key establishment, stored-data protection, authorization, and recovery. Post-quantum readiness should identify the actual mechanisms and verified migration coverage, rather than be inferred from biometric privacy or a proof-of-humanity feature.",
				},
			],
		},
	],
};
