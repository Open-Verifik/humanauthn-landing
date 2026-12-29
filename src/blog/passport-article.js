/** Passport-certificate RSA article. Facts come from Hanno Böck's 28 December 2026 post and the cited sources. */

export const PASSPORT_SLUG = "china-passport-issuing-certificates-rsa-keys";
export const PASSPORT_PUBLISHED = "2026-12-28";

export const passportPostEn = {
	slug: PASSPORT_SLUG,
	category: "Passport security",
	title: "Weak RSA Keys in China's Passport-Issuing Certificates",
	metaTitle: "Weak RSA Keys in China's Passport Certificates | HumanAuthn",
	description:
		"Hanno Böck recovered private keys for 58 Chinese passport Document Signer certificates. What Passive Authentication still proves, why revocation checks matter, and why remote onboarding should not rest on one signed document.",
	summary:
		"On 28 December 2026, Hanno Böck published private keys for 58 Chinese passport-issuing certificates. Twenty RSA keys fall to Fermat factorization. Thirty-eight share a prime factor. A verifier that checks only the chip signature, and skips the revocation list, could accept chip data signed with those keys.",
	minutes: 14,
	dateLabel: "December 28, 2026",
};

export const passportPostEs = {
	slug: PASSPORT_SLUG,
	category: "Seguridad de pasaportes",
	title: "Claves RSA débiles en los certificados de emisión de pasaportes de China",
	metaTitle: "Claves RSA débiles en certificados de pasaporte de China | HumanAuthn",
	description:
		"Hanno Böck recuperó las claves privadas de 58 certificados Document Signer de pasaportes chinos. Qué sigue demostrando la autenticación pasiva, por qué importa la lista de revocación y por qué el alta remota no debe apoyarse en un solo documento firmado.",
	summary:
		"El 28 de diciembre de 2026, Hanno Böck publicó las claves privadas de 58 certificados de emisión de pasaportes de China. Veinte claves RSA ceden ante la factorización de Fermat. Treinta y ocho comparten un factor primo. Un verificador que solo comprueba la firma del chip, y omite la lista de revocación, podría aceptar datos firmados con esas claves.",
	minutes: 14,
	dateLabel: "28 de diciembre de 2026",
};

export const passportArticleEn = {
	intro: [
		`On 28 December 2026, security researcher Hanno Böck published <a href="https://blog.hboeck.de/archives/911-Insecure-RSA-Keys-in-Chinas-Passport-issuing-certificates.html">Insecure RSA Keys in China's Passport-issuing certificates</a>. He reported two separate flaws in RSA keys used by passport-issuing certificates for China. Both flaws let him recover the private key. He published the affected certificates and the recovered private keys.`,
		`The accurate reading is narrower than viral summaries that say anyone can forge a Chinese passport. With these private keys, an attacker could produce chip data that a verifier relying only on Passive Authentication signature checks would accept as signed by China's issuer, unless the verifier checks the revocation list. The weakness is in key generation for issuing certificates. It is not a flaw in faces or biometrics. No source cited here says forged passports have been used.`,
	],
	takeaways: [
		"Passport chips carry data signed by a Document Signer. ICAO publishes those issuance certificates and the revocation lists used to check them.",
		"Böck found 20 Chinese passport-issuing certificates whose RSA primes sit too close together, so Fermat factorization recovers the private key.",
		"He found 38 further certificates that share a prime factor with another key, so a greatest-common-divisor calculation recovers the private key.",
		"ICAO told him on 18 December 2026 that the affected certificates had been added to a Certificate Revocation List. A verifier that skips that list can still treat a signature from a revoked key as valid.",
		"The CRL addresses written into the affected certificates return 404. The working China CRL files end in CHN.crl. Böck does not know whether passport-checking systems follow the embedded URLs.",
		"A live face match against the photo on the chip does not catch this case if the forged chip carries the attacker's own photo. Remote onboarding should not rest on one signed document.",
		"HumanID does not detect weak issuer keys. After identity is verified, it binds later access and recovery to a live, enrolled person.",
	],
	sections: [
		{
			id: "summary",
			heading: "Short summary",
			paragraphs: [
				`Modern passport chips hold cryptographically signed data. The International Civil Aviation Organization publishes the certificates used to issue those signatures, and the Certificate Revocation Lists that say which certificates should no longer be trusted. Böck examined China's published passport-issuing certificates and found two key-generation failures.`,
				`Twenty certificates use RSA keys that Fermat factorization can break, because the two prime factors are too close together. Thirty-eight certificates share a prime factor with another key, so the private key can be recovered with a greatest-common-divisor calculation. He used Nadia Heninger's fastgcd tool for that search. In both cases the private key follows once the primes are known.`,
				`He reported both findings to ICAO and to China's CNCERT on 24 and 26 October 2026. ICAO replied on 18 December 2026 that the affected certificates had been added to a Certificate Revocation List, and asked him to consider not disclosing. He declined. His open-source tool <a href="https://badkeys.info/">badkeys</a> detects the flaws described in the post. Shared primes are detected only when badkeys already knows the prime factors. He added the China passport factors in the latest release.`,
			],
		},
		{
			id: "chip-checks",
			heading: "What a passport chip signature actually proves",
			paragraphs: [
				`ICAO Doc 9303 describes Passive Authentication as a signature check. The chip stores a Document Security Object. That object holds hashes of the chip's data groups and is signed by the issuing State. An inspection system verifies the Document Signer certificate, then uses that public key to verify the signature, then hashes the data groups and compares them with the signed hashes. Passive Authentication shows that the signed contents are authentic and unchanged. Doc 9303 also states that it does not prevent an exact copy of the chip contents or chip substitution.`,
				`ICAO's PKD FAQ describes the same chain of trust: check the chip signature with the Document Signer certificate, validate that certificate against the country's Country Signing CA, and prove that the certificates used do not appear on a current Certificate Revocation List. Doc 9303 Part 12 requires each Country Signing CA to issue a CRL at least every 90 days.`,
				`Active Authentication and Chip Authentication are separate checks. They ask the chip to prove it holds a private key of its own. Passive Authentication does not do that. A signature that verifies only shows that someone with the Document Signer private key signed those hashes.`,
			],
		},
		{
			id: "fermat",
			heading: "Fermat factorization, in plain language",
			paragraphs: [
				`An RSA public key includes a large number, the modulus, made by multiplying two secret primes. The private key can be rebuilt if those primes are recovered. For well-generated primes, that split is hard. Fermat's method is a shortcut that works only when the two primes sit unusually close together.`,
				`The idea is simple. The square root of the modulus is a good first guess for the midpoint between two close primes. The algorithm starts there and walks outward until it finds a split. Böck notes that the method is straightforward to implement, and that the square root of such a modulus is already a good guess for the factors. This is a failure of key generation. A correctly generated RSA key of the same size is not broken by this shortcut. The site's <a href="/learning/glossary/rsa-2048/">RSA-2048</a> glossary entry and the guide <a href="/learning/cybersecurity/if-rsa-2048-were-broken/">If RSA-2048 Were Broken</a> cover ordinary RSA key size separately from this generation bug.`,
				`In 2022 Böck found a similar flaw in keys generated by printers that used Rambus's SafeZone library. He does not know whether the Chinese passport certificates came from that library or from another implementation with a similar bug.`,
			],
		},
		{
			id: "gcd",
			heading: "Shared primes and the GCD calculation",
			paragraphs: [
				`The second flaw is different. If two distinct RSA keys share one prime, the greatest common divisor of the two moduli is that shared prime. Once one prime is known, the other prime of each key follows by division, and both private keys can be rebuilt. Böck used Nadia Heninger's fastgcd tool to find the shared factors among the China certificates.`,
				`He does not know which product generated these keys. He notes that shared primes are often linked to early-boot entropy weaknesses in old Linux kernels, and that similar flaws have appeared elsewhere. In 2013, researchers showed that some government chip cards in Taiwan shared primes. Böck adds that those Taiwanese primes contained repeating byte patterns he has not seen in the China passport factors.`,
			],
		},
		{
			id: "scope",
			heading: "What this finding does and does not mean",
			paragraphs: [
				`The recovered keys belong to passport-issuing certificates, the Document Signer certificates that sign chip data. They are not a break of RSA as a general algorithm, and they are not a break of China's Country Signing CA in Böck's report. The certificates he published list China Passport Country Signing Certificate as the issuer.`,
				`A verifier that checks the Document Signer signature, and that does not reject a revoked certificate, could accept chip data signed with one of these keys as signed by China's issuer. That is the Passive Authentication risk. It is not a demonstration that a complete passport booklet, a border interview, or every national inspection system would accept a forgery. No source cited here reports that forged passports have been used.`,
				`A reader comment on Böck's post, not a finding by Böck, noted that many banks and fintech apps open accounts remotely by reading an ePassport over NFC. That observation matters because a remote flow may rely on the chip signature and the photo stored on the chip. If a forged chip carries the attacker's own photo, a face match against that photo alone would not catch the forgery. The live person would match the photo the attacker placed on the chip.`,
			],
		},
		{
			id: "timeline",
			heading: "Disclosure timeline",
			paragraphs: [
				`The dates below are the dates Böck published, plus two checks made for this article on 29 December 2026.`,
			],
			list: [
				"24 and 26 October 2026: Böck reported both China key flaws to ICAO and to China's CNCERT.",
				"18 December 2026: ICAO replied that the affected certificates had been added to a Certificate Revocation List, and asked him to consider not disclosing. He declined.",
				"28 December 2026: Böck published the findings, the affected certificates, and the recovered private keys.",
				"29 December 2026: a GET request to the CRL addresses embedded in the affected certificates, ending in CHN_CHN.crl, returned 404. The addresses ending in CHN.crl returned a CRL. All 58 Document Signer serial numbers in Böck's published China set appear on that list, with revocation dates of 29 November 2026. The CRL last-update time is 29 November 2026.",
			],
			ordered: true,
		},
		{
			id: "crl",
			heading: "Revocation lists and the broken CRL addresses",
			paragraphs: [
				`X.509 certificates can embed CRL addresses. Böck found these addresses in the affected certificates:`,
			],
			list: [
				`<a href="https://pkddownload1.icao.int/CRLs/CHN_CHN.crl">https://pkddownload1.icao.int/CRLs/CHN_CHN.crl</a>`,
				`<a href="https://pkddownload2.icao.int/CRLs/CHN_CHN.crl">https://pkddownload2.icao.int/CRLs/CHN_CHN.crl</a>`,
			],
			paragraphsAfter: [
				`He reported that those addresses return 404, and that the working addresses are:`,
			],
			listAfter: [
				`<a href="https://pkddownload1.icao.int/CRLs/CHN.crl">https://pkddownload1.icao.int/CRLs/CHN.crl</a>`,
				`<a href="https://pkddownload2.icao.int/CRLs/CHN.crl">https://pkddownload2.icao.int/CRLs/CHN.crl</a>`,
			],
			closing: [
				`He does not know whether passport-checking systems use the embedded CRL addresses in practice. CRLs are also part of the eMRTD PKI Objects download on the ICAO PKD site. A verifier that never loads a current CRL, or that only follows the embedded address and treats a 404 as "no revocation information," can miss the revocation.`,
			],
		},
		{
			id: "roca",
			heading: "A separate ROCA finding for a North Korean CSCA",
			paragraphs: [
				`Böck also reported that a North Korean Country Signing CA uses a 4096-bit RSA key affected by ROCA, the 2017 Infineon key-generation flaw. He was apparently not the first to find it. Unlike the Fermat and GCD cases, large ROCA keys cannot be broken easily. This finding is separate from the China Document Signer keys. It does not mean the North Korean CA key has been recovered.`,
			],
		},
		{
			id: "verifiers",
			heading: "What organizations that verify passports should do",
			paragraphs: [
				`A document signature is only as strong as the issuer key that produced it, and as the checks that decide whether that key is still trusted. Organizations that read passport chips should treat the following as current operational work, not as a product claim.`,
			],
			list: [
				"Load current ICAO PKD material, including Document Signer certificates, Country Signing CA certificates, and CRLs. Do not rely only on a CRL address embedded in a certificate.",
				"Reject a Document Signer certificate that appears on the current CRL, even if the chip signature itself verifies.",
				"Scan issuer certificates with a weak-key tool such as badkeys. Fermat and ROCA keys can be detected from the public key. Shared primes can be detected when the tool already knows the factors.",
				"Where the chip supports it, run Active Authentication or Chip Authentication in addition to Passive Authentication. Those checks address chip substitution. They do not replace a CRL check of the Document Signer.",
				"Cross-check the document data with other sources required by the organization's own identity-proofing rules. A single signed chip is one input.",
			],
		},
		{
			id: "humanid",
			heading: "Where HumanID fits after the document check",
			paragraphs: [
				`Remote onboarding should not rest on one signed document. The China finding is a reminder that the issuer key can fail even when the signature math is implemented correctly. HumanID does not scan certificates, does not run Fermat or GCD tests, and would not have detected these weak keys.`,
				`A face match against the chip photo is also the wrong sole defense here. If forged chip data carries the attacker's photo, that match can succeed. The useful later step is to bind the account to a real, present person after the document has been checked.`,
				`<a href="/products/face-authentication/">HumanAuthn face authentication</a> checks a live face with liveness and a 1:1 match. Fuzzy extractors rebuild a key from that live face. No face template is stored. The resulting tokens can be revoked and reissued, and the product pages describe them as unlinkable across services. Encryption is described as quantum-safe. The <a href="/products/digital-id-platform/">digital ID platform</a> uses the same live check so a verified identity can be reused, which the site calls reusable eKYC. <a href="/products/verifiable-credentials/">Verifiable credentials</a> add a live 1:1 face check that proves the holder. <a href="/products/public-key-infrastructure/">HumanAuthn PKI</a> rebuilds keys from a live face rather than tying them to one device.`,
				`That is a different job from passport cryptography. After verification, later login and recovery can depend on the enrolled person being present, rather than on reading the same document again. A related border-system case, where encryption did not save records after an access-check failure, is covered in <a href="/learning/cybersecurity/god-mode-at-the-border/">God Mode at the Border</a>.`,
			],
			cta: { href: "/en/book-meeting/", label: "Book a meeting" },
		},
	],
	faq: [
		{
			id: "faq-forge",
			question: "Does this mean anyone can forge a Chinese passport?",
			answer:
				"No. The published keys can sign chip data that a Passive Authentication check would accept as coming from China's issuer, unless the verifier rejects the revoked certificate. That is not the same as producing a complete passport, and no source cited here says forged passports have been used.",
		},
		{
			id: "faq-biometric",
			question: "Was the weakness in the passport photo or the biometric check?",
			answer:
				"No. Böck found weak RSA key generation in passport-issuing certificates. Faces and biometrics are not the flaw. A face match against a photo stored on a forged chip would not catch an attacker who put their own photo on that chip.",
		},
		{
			id: "faq-revoked",
			question: "Have the affected certificates been revoked?",
			answer:
				"Böck reported that ICAO told him on 18 December 2026 that the affected certificates had been added to a Certificate Revocation List. On 29 December 2026, the China CRL at the CHN.crl addresses listed all 58 Document Signer serial numbers from his published China set. Verifiers still need to load that list.",
		},
		{
			id: "faq-humanid",
			question: "Would HumanID have detected these weak keys?",
			answer:
				"No. HumanID is a live face check with liveness and a 1:1 match. It does not inspect RSA key generation. Its role here is after document verification: bind later access and recovery to the enrolled person who is present.",
		},
	],
	sources: [
		{
			href: "https://blog.hboeck.de/archives/911-Insecure-RSA-Keys-in-Chinas-Passport-issuing-certificates.html",
			label: "Hanno Böck: Insecure RSA Keys in China's Passport-issuing certificates, 28 December 2026",
		},
		{
			href: "https://github.com/hannob/passportcerts",
			label: "Hanno Böck: passportcerts, affected certificates and recovered private keys",
		},
		{
			href: "https://badkeys.info/",
			label: "badkeys: checking cryptographic public keys for known vulnerabilities",
		},
		{
			href: "https://fermatattack.secvuln.info/",
			label: "Hanno Böck: Fermat Attack on RSA, 2022 printer and SafeZone findings",
		},
		{
			href: "https://factorable.net/resources.html",
			label: "Nadia Heninger: fastgcd and related factoring resources",
		},
		{
			href: "https://www.icao.int/icao-pkd/frequently-asked-questions",
			label: "ICAO PKD FAQ: certificates, CRLs, and the eMRTD chain of trust",
		},
		{
			href: "https://www.icao.int/sites/default/files/publications/DocSeries/9303_p11_cons_en.pdf",
			label: "ICAO Doc 9303 Part 11: Passive Authentication, Active Authentication, and Chip Authentication",
		},
		{
			href: "https://www.icao.int/sites/default/files/publications/DocSeries/9303_p12_cons_en.pdf",
			label: "ICAO Doc 9303 Part 12: CSCA, Document Signer certificates, and CRLs",
		},
		{
			href: "https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/TechGuidelines/TR03110/BSI_TR-03110_Part-1_V2-2.pdf?__blob=publicationFile&v=1",
			label: "BSI TR-03110: advanced security mechanisms for machine-readable travel documents",
		},
		{
			href: "https://pkddownload1.icao.int/CRLs/CHN.crl",
			label: "ICAO PKD download: China CRL, CHN.crl",
		},
		{
			href: "https://www.usenix.org/conference/usenixsecurity12/technical-sessions/presentation/heninger",
			label: "Heninger, Durumeric, Wustrow, and Halderman: Mining Your Ps and Qs, USENIX Security 2012",
		},
		{
			href: "https://eprint.iacr.org/2013/599",
			label: "Bernstein and others: Factoring RSA keys from certified smart cards, 2013",
		},
		{
			href: "https://crocs.fi.muni.cz/public/papers/rsa_ccs17",
			label: "CRoCS: ROCA, Return of Coppersmith's Attack, CVE-2017-15361",
		},
	],
};

export const passportArticleEs = {
	intro: [
		`El 28 de diciembre de 2026, el investigador Hanno Böck publicó <a href="https://blog.hboeck.de/archives/911-Insecure-RSA-Keys-in-Chinas-Passport-issuing-certificates.html">Insecure RSA Keys in China's Passport-issuing certificates</a>. Encontró dos fallos distintos en claves RSA de certificados de emisión de pasaportes de China. Ambos le permitieron recuperar la clave privada. Publicó los certificados afectados y esas claves.`,
		`La lectura precisa es más estrecha que los resúmenes virales que dicen que cualquiera puede falsificar un pasaporte chino. Con estas claves privadas, un atacante podría producir datos de chip que un verificador que solo comprueba la firma de la autenticación pasiva aceptaría como firmados por el emisor de China, salvo que consulte la lista de revocación. El fallo está en la generación de claves de los certificados de emisión. No es un fallo de rostros ni de biometría. Ninguna fuente citada aquí afirma que se hayan usado pasaportes falsificados.`,
	],
	takeaways: [
		"Los chips de pasaporte llevan datos firmados por un Document Signer. La OACI publica esos certificados de emisión y las listas de revocación para comprobarlos.",
		"Böck encontró 20 certificados chinos cuyos primos RSA están demasiado cerca, así que la factorización de Fermat recupera la clave privada.",
		"Encontró otros 38 certificados que comparten un factor primo con otra clave, así que un cálculo de máximo común divisor recupera la clave privada.",
		"La OACI le dijo el 18 de diciembre de 2026 que los certificados afectados se habían añadido a una lista de revocación. Un verificador que omita esa lista puede seguir dando por válida la firma de una clave revocada.",
		"Las direcciones de CRL escritas en los certificados afectados devuelven 404. Los archivos CRL de China que sí responden terminan en CHN.crl. Böck no sabe si los sistemas de control siguen las URL incrustadas.",
		"Una coincidencia facial en vivo contra la foto del chip no detecta este caso si el chip falsificado lleva la foto del atacante. El alta remota no debe apoyarse en un solo documento firmado.",
		"HumanID no detecta claves débiles del emisor. Después de verificar la identidad, vincula el acceso y la recuperación posteriores a una persona real, presente y registrada.",
	],
	sections: [
		{
			id: "resumen",
			heading: "Resumen breve",
			paragraphs: [
				`Los chips de los pasaportes actuales guardan datos firmados criptográficamente. La Organización de Aviación Civil Internacional publica los certificados con los que se emiten esas firmas y las listas de revocación que indican qué certificados ya no deben aceptarse. Böck revisó los certificados de emisión de pasaportes de China y encontró dos fallos de generación de claves.`,
				`Veinte certificados usan claves RSA que la factorización de Fermat puede romper, porque los dos factores primos están demasiado cerca. Otros 38 certificados comparten un factor primo con otra clave, así que la clave privada se recupera con un cálculo de máximo común divisor. Para esa búsqueda usó la herramienta fastgcd de Nadia Heninger. En ambos casos, conocida la pareja de primos, se reconstruye la clave privada.`,
				`Informó ambos hallazgos a la OACI y al CNCERT de China el 24 y el 26 de octubre de 2026. La OACI respondió el 18 de diciembre de 2026 que los certificados afectados se habían añadido a una lista de revocación, y le pidió que valorara no divulgarlos. Él se negó. Su herramienta de código abierto <a href="https://badkeys.info/">badkeys</a> detecta los fallos descritos en el texto. Los primos compartidos solo se detectan si badkeys ya conoce esos factores. Añadió los factores de los pasaportes de China en la última versión.`,
			],
		},
		{
			id: "comprobaciones",
			heading: "Qué demuestra realmente la firma del chip",
			paragraphs: [
				`El Doc 9303 de la OACI describe la autenticación pasiva como una comprobación de firma. El chip guarda un Document Security Object. Ese objeto contiene hashes de los grupos de datos y va firmado por el Estado emisor. El sistema de inspección verifica el certificado del Document Signer, usa esa clave pública para comprobar la firma, y compara los hashes de los datos con los hashes firmados. La autenticación pasiva muestra que el contenido firmado es auténtico y no se ha alterado. El mismo documento indica que no impide una copia exacta del contenido del chip ni la sustitución del chip.`,
				`Las preguntas frecuentes del PKD de la OACI describen la misma cadena de confianza: comprobar la firma del chip con el certificado del Document Signer, validar ese certificado contra la autoridad de firma del país y demostrar que los certificados usados no figuran en una lista de revocación vigente. El Doc 9303, parte 12, exige que cada autoridad de firma de país emita una CRL al menos cada 90 días.`,
				`La autenticación activa y la autenticación de chip son comprobaciones distintas. Piden al chip que demuestre que guarda una clave privada propia. La autenticación pasiva no hace eso. Una firma que verifica solo muestra que alguien con la clave privada del Document Signer firmó esos hashes.`,
			],
		},
		{
			id: "fermat",
			heading: "La factorización de Fermat, en lenguaje llano",
			paragraphs: [
				`Una clave pública RSA incluye un número grande, el módulo, formado al multiplicar dos primos secretos. Si se recuperan esos primos, se puede reconstruir la clave privada. Con primos bien generados, esa separación es difícil. El método de Fermat es un atajo que solo funciona cuando los dos primos quedan anormalmente cerca.`,
				`La idea es sencilla. La raíz cuadrada del módulo es una buena primera estimación del punto medio entre dos primos cercanos. El algoritmo parte de ahí y avanza hasta encontrar la pareja. Böck señala que el método es directo de implementar y que esa raíz ya es una buena pista de los factores. Es un fallo de generación de claves. Una clave RSA del mismo tamaño, generada correctamente, no cae por este atajo. La entrada de glosario <a href="/es/aprendizaje/glosario/rsa-2048/">RSA-2048</a> y la guía <a href="/es/aprendizaje/cybersecurity/if-rsa-2048-were-broken/">Si se rompiera RSA-2048</a> tratan el tamaño habitual de RSA por separado de este error de generación.`,
				`En 2022, Böck encontró un fallo parecido en claves generadas por impresoras que usaban la biblioteca SafeZone de Rambus. No sabe si los certificados de pasaporte chinos salieron de esa biblioteca o de otra implementación con un error similar.`,
			],
		},
		{
			id: "mcd",
			heading: "Primos compartidos y el cálculo del MCD",
			paragraphs: [
				`El segundo fallo es distinto. Si dos claves RSA distintas comparten un primo, el máximo común divisor de los dos módulos es ese primo. Conocido un primo, el otro sale por división, y se pueden reconstruir ambas claves privadas. Böck usó fastgcd, de Nadia Heninger, para localizar los factores compartidos entre los certificados de China.`,
				`No sabe qué producto generó esas claves. Señala que los primos compartidos suelen relacionarse con falta de entropía al arrancar en núcleos Linux antiguos, y que ha habido fallos parecidos en otros sistemas. En 2013 se demostró que algunas tarjetas chip gubernamentales de Taiwán compartían primos. Böck añade que aquellos primos tenían patrones de bytes repetidos que no ha visto en los factores de los pasaportes de China.`,
			],
		},
		{
			id: "alcance",
			heading: "Qué significa este hallazgo y qué no",
			paragraphs: [
				`Las claves recuperadas pertenecen a certificados de emisión de pasaportes, los certificados Document Signer que firman los datos del chip. No son una ruptura de RSA como algoritmo general, y en el informe de Böck tampoco son una ruptura de la autoridad de firma de país de China. Los certificados que publicó indican como emisor a China Passport Country Signing Certificate.`,
				`Un verificador que comprueba la firma del Document Signer, y que no rechaza un certificado revocado, podría aceptar datos de chip firmados con una de estas claves como firmados por el emisor de China. Ese es el riesgo de la autenticación pasiva. No demuestra que un cuadernillo completo, una entrevista en frontera o todos los sistemas nacionales de inspección aceptarían una falsificación. Ninguna fuente citada aquí informa de que se hayan usado pasaportes falsificados.`,
				`Un comentario de un lector en el texto de Böck, que no es un hallazgo de Böck, señaló que muchos bancos y aplicaciones financieras abren cuentas a distancia leyendo un pasaporte electrónico por NFC. Esa observación importa porque un flujo remoto puede apoyarse en la firma del chip y en la foto guardada en el chip. Si un chip falsificado lleva la foto del atacante, una coincidencia facial solo contra esa foto no detectaría el engaño. La persona en vivo coincidiría con la foto que el atacante puso en el chip.`,
			],
		},
		{
			id: "cronologia",
			heading: "Cronología de la divulgación",
			paragraphs: [
				`Las fechas siguientes son las que publicó Böck, más dos comprobaciones hechas para este artículo el 29 de diciembre de 2026.`,
			],
			list: [
				"24 y 26 de octubre de 2026: Böck informó ambos fallos de claves de China a la OACI y al CNCERT de China.",
				"18 de diciembre de 2026: la OACI respondió que los certificados afectados se habían añadido a una lista de revocación, y le pidió que valorara no divulgarlos. Él se negó.",
				"28 de diciembre de 2026: Böck publicó los hallazgos, los certificados afectados y las claves privadas recuperadas.",
				"29 de diciembre de 2026: una petición GET a las direcciones CRL incrustadas en los certificados afectados, terminadas en CHN_CHN.crl, devolvió 404. Las direcciones terminadas en CHN.crl devolvieron una CRL. Los 58 números de serie Document Signer del conjunto chino publicado por Böck figuran en esa lista, con fechas de revocación del 29 de noviembre de 2026. La CRL indica como última actualización el 29 de noviembre de 2026.",
			],
			ordered: true,
		},
		{
			id: "crl",
			heading: "Listas de revocación y las direcciones CRL rotas",
			paragraphs: [
				`Los certificados X.509 pueden llevar direcciones de CRL. Böck encontró estas direcciones en los certificados afectados:`,
			],
			list: [
				`<a href="https://pkddownload1.icao.int/CRLs/CHN_CHN.crl">https://pkddownload1.icao.int/CRLs/CHN_CHN.crl</a>`,
				`<a href="https://pkddownload2.icao.int/CRLs/CHN_CHN.crl">https://pkddownload2.icao.int/CRLs/CHN_CHN.crl</a>`,
			],
			paragraphsAfter: [
				`Informó que esas direcciones devuelven 404, y que las direcciones que funcionan son:`,
			],
			listAfter: [
				`<a href="https://pkddownload1.icao.int/CRLs/CHN.crl">https://pkddownload1.icao.int/CRLs/CHN.crl</a>`,
				`<a href="https://pkddownload2.icao.int/CRLs/CHN.crl">https://pkddownload2.icao.int/CRLs/CHN.crl</a>`,
			],
			closing: [
				`No sabe si la infraestructura de control de pasaportes usa en la práctica las direcciones CRL incrustadas. Las CRL también forman parte de la descarga de objetos PKI eMRTD en el sitio del PKD de la OACI. Un verificador que nunca carga una CRL vigente, o que solo sigue la dirección incrustada y trata un 404 como "no hay información de revocación", puede pasar por alto la revocación.`,
			],
		},
		{
			id: "roca",
			heading: "Un hallazgo ROCA aparte, en una CSCA de Corea del Norte",
			paragraphs: [
				`Böck también informó que una autoridad de firma de país de Corea del Norte usa una clave RSA de 4096 bits afectada por ROCA, el fallo de generación de claves de Infineon de 2017. Al parecer no fue el primero en encontrarlo. A diferencia de los casos Fermat y MCD, las claves ROCA grandes no se rompen con facilidad. Este hallazgo es independiente de las claves Document Signer de China. No significa que se haya recuperado la clave de esa autoridad norcoreana.`,
			],
		},
		{
			id: "verificadores",
			heading: "Qué deben hacer las organizaciones que verifican pasaportes",
			paragraphs: [
				`La firma de un documento solo es tan fuerte como la clave del emisor que la produjo, y como las comprobaciones que deciden si esa clave sigue siendo de confianza. Las organizaciones que leen chips de pasaporte deberían tratar lo siguiente como trabajo operativo actual, no como una afirmación de producto.`,
			],
			list: [
				"Cargar material vigente del PKD de la OACI, incluidos certificados Document Signer, certificados de la autoridad de firma del país y CRL. No depender solo de una dirección CRL incrustada en un certificado.",
				"Rechazar un certificado Document Signer que figure en la CRL vigente, aunque la firma del chip verifique.",
				"Revisar los certificados de emisor con una herramienta de claves débiles como badkeys. Las claves Fermat y ROCA se detectan a partir de la clave pública. Los primos compartidos se detectan cuando la herramienta ya conoce los factores.",
				"Cuando el chip lo permita, ejecutar autenticación activa o autenticación de chip además de la autenticación pasiva. Esas comprobaciones abordan la sustitución del chip. No sustituyen la consulta de la CRL del Document Signer.",
				"Contrastar los datos del documento con otras fuentes que exijan las propias reglas de prueba de identidad de la organización. Un solo chip firmado es un dato de entrada.",
			],
		},
		{
			id: "humanid",
			heading: "Dónde encaja HumanID después de comprobar el documento",
			paragraphs: [
				`El alta remota no debe apoyarse en un solo documento firmado. El hallazgo de China recuerda que la clave del emisor puede fallar aunque la matemática de la firma esté bien implementada. HumanID no revisa certificados, no ejecuta pruebas de Fermat ni de MCD, y no habría detectado estas claves débiles.`,
				`Una coincidencia facial contra la foto del chip tampoco es la única defensa adecuada aquí. Si los datos falsificados llevan la foto del atacante, esa coincidencia puede salir bien. El paso útil, después, es vincular la cuenta a una persona real y presente una vez comprobado el documento.`,
				`La <a href="/es/products/face-authentication/">autenticación facial de HumanAuthn</a> comprueba un rostro en vivo con prueba de vida y una coincidencia 1:1. Los fuzzy extractors reconstruyen una clave a partir de ese rostro en vivo. No se guarda una plantilla facial. Los tokens resultantes se pueden revocar y reemitir, y las páginas de producto los describen como no vinculables entre servicios. El cifrado se describe como resistente a la computación cuántica. La <a href="/es/products/digital-id-platform/">plataforma de identidad digital</a> usa la misma comprobación en vivo para reutilizar una identidad ya verificada, lo que el sitio llama eKYC reutilizable. Las <a href="/es/products/verifiable-credentials/">credenciales verificables</a> añaden una verificación facial 1:1 en vivo que demuestra al titular. La <a href="/es/products/public-key-infrastructure/">PKI de HumanAuthn</a> reconstruye claves a partir de un rostro en vivo, sin atarlas a un solo dispositivo.`,
				`Ese trabajo es distinto de la criptografía del pasaporte. Después de la verificación, el inicio de sesión y la recuperación posteriores pueden depender de que la persona registrada esté presente, en lugar de volver a leer el mismo documento. Un caso relacionado de sistemas fronterizos, en el que el cifrado no salvó los registros tras un fallo de control de acceso, está en <a href="/es/aprendizaje/cybersecurity/god-mode-at-the-border/">God Mode en la frontera</a>.`,
			],
			cta: { href: "/es/book-meeting/", label: "Agenda una reunión" },
		},
	],
	faq: [
		{
			id: "faq-falsificar",
			question: "¿Esto significa que cualquiera puede falsificar un pasaporte chino?",
			answer:
				"No. Las claves publicadas pueden firmar datos de chip que una comprobación de autenticación pasiva aceptaría como procedentes del emisor de China, salvo que el verificador rechace el certificado revocado. Eso no equivale a fabricar un pasaporte completo, y ninguna fuente citada aquí afirma que se hayan usado pasaportes falsificados.",
		},
		{
			id: "faq-biometria",
			question: "¿El fallo estaba en la foto del pasaporte o en la comprobación biométrica?",
			answer:
				"No. Böck encontró una generación débil de claves RSA en certificados de emisión de pasaportes. El fallo no está en los rostros ni en la biometría. Una coincidencia facial contra una foto guardada en un chip falsificado no detectaría a un atacante que hubiera puesto su propia foto en ese chip.",
		},
		{
			id: "faq-revocados",
			question: "¿Se han revocado los certificados afectados?",
			answer:
				"Böck informó que la OACI le dijo el 18 de diciembre de 2026 que los certificados afectados se habían añadido a una lista de revocación. El 29 de diciembre de 2026, la CRL de China en las direcciones CHN.crl incluía los 58 números de serie Document Signer de su conjunto chino publicado. Los verificadores siguen necesitando cargar esa lista.",
		},
		{
			id: "faq-humanid",
			question: "¿HumanID habría detectado estas claves débiles?",
			answer:
				"No. HumanID es una verificación facial en vivo con prueba de vida y coincidencia 1:1. No inspecciona la generación de claves RSA. Su papel aquí es posterior a la verificación del documento: vincular el acceso y la recuperación posteriores a la persona registrada que está presente.",
		},
	],
	sources: [
		{
			href: "https://blog.hboeck.de/archives/911-Insecure-RSA-Keys-in-Chinas-Passport-issuing-certificates.html",
			label: "Hanno Böck: Insecure RSA Keys in China's Passport-issuing certificates, 28 de diciembre de 2026",
		},
		{
			href: "https://github.com/hannob/passportcerts",
			label: "Hanno Böck: passportcerts, certificados afectados y claves privadas recuperadas",
		},
		{
			href: "https://badkeys.info/",
			label: "badkeys: comprobación de claves públicas criptográficas frente a vulnerabilidades conocidas",
		},
		{
			href: "https://fermatattack.secvuln.info/",
			label: "Hanno Böck: Fermat Attack on RSA, hallazgos de 2022 en impresoras y SafeZone",
		},
		{
			href: "https://factorable.net/resources.html",
			label: "Nadia Heninger: fastgcd y recursos de factorización",
		},
		{
			href: "https://www.icao.int/icao-pkd/frequently-asked-questions",
			label: "Preguntas frecuentes del PKD de la OACI: certificados, CRL y cadena de confianza eMRTD",
		},
		{
			href: "https://www.icao.int/sites/default/files/publications/DocSeries/9303_p11_cons_en.pdf",
			label: "OACI Doc 9303, parte 11: autenticación pasiva, autenticación activa y autenticación de chip",
		},
		{
			href: "https://www.icao.int/sites/default/files/publications/DocSeries/9303_p12_cons_en.pdf",
			label: "OACI Doc 9303, parte 12: CSCA, certificados Document Signer y CRL",
		},
		{
			href: "https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/TechGuidelines/TR03110/BSI_TR-03110_Part-1_V2-2.pdf?__blob=publicationFile&v=1",
			label: "BSI TR-03110: mecanismos avanzados de seguridad para documentos de viaje de lectura mecánica",
		},
		{
			href: "https://pkddownload1.icao.int/CRLs/CHN.crl",
			label: "Descarga del PKD de la OACI: CRL de China, CHN.crl",
		},
		{
			href: "https://www.usenix.org/conference/usenixsecurity12/technical-sessions/presentation/heninger",
			label: "Heninger, Durumeric, Wustrow y Halderman: Mining Your Ps and Qs, USENIX Security 2012",
		},
		{
			href: "https://eprint.iacr.org/2013/599",
			label: "Bernstein y otros: Factoring RSA keys from certified smart cards, 2013",
		},
		{
			href: "https://crocs.fi.muni.cz/public/papers/rsa_ccs17",
			label: "CRoCS: ROCA, Return of Coppersmith's Attack, CVE-2017-15361",
		},
	],
};
