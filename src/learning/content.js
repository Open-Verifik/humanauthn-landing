/**
 * SAMPLE DRAFT content for the HumanAuthn learning library.
 * Every article and glossary entry is placeholder copy for design review.
 * Do not add statistics, customer quotes, or citations that were not supplied.
 * Pages are generated with noindex until `draft` is set to false on purpose.
 *
 * Spanish (not shipped):
 * Add a second bundle with the same shape, `htmlLang: "es"`, and
 * `basePath: "/es/aprendizaje"`. Keep `categories[].id`, article `slug`, and
 * glossary `id` in English so related links match across locales. Translate
 * `ui`, category labels, titles, summaries, sections, and definitions.
 * Recommendation: publish Spanish at /es/aprendizaje (Spanish copy, stable
 * English slugs). Leave /learning as the English URL, because the site root
 * is the English canonical rather than /en. Add hreflang only when the
 * Spanish pages exist. Generate that bundle with the same renderer.
 *
 * Adding a category: append to `categories`. Articles point at it with
 * `category`. Filters, paths, and cards pick it up without a layout change.
 */

export const learningEn = {
	sample: true,
	draft: true,
	locale: "en",
	htmlLang: "en",
	origin: "https://humanauthn.com",
	basePath: "/learning",
	draftDate: "2026-11-29",
	homeHref: "/",
	bookHref: "/en/book-meeting/",
	docsHref: "https://docs.verifik.co/",
	aboutHref: "https://verifik.co/en/",
	loginHref: "https://ai.verifik.co/human-authn",
	ui: {
		draftNote: "Sample draft. Placeholder copy for design review. These pages are not published for search.",
		skip: "Skip to content",
		navLabel: "Learning",
		navLearning: "Learning",
		navGlossary: "Glossary",
		navBook: "Book a meeting",
		menu: "Open menu",
		closeMenu: "Close menu",
		homeLabel: "HumanAuthn home",
		breadcrumbLabel: "Breadcrumb",
		crumbHome: "Home",
		crumbLearning: "Learning",
		kicker: "HumanAuthn Learning",
		heroTitle: "A clearer language for identity.",
		heroLead:
			"Guides to identity, cybersecurity, and the technology used to recognize a person. Written for teams evaluating HumanAuthn.",
		searchLabel: "Search guides",
		searchPlaceholder: "Search guides",
		filterLabel: "Filter by category",
		filterAll: "All",
		filtersNeedJs: "Filters need JavaScript. Every guide is listed below.",
		featured: "Featured",
		libraryKicker: "Library",
		libraryTitle: "Guides",
		showingOne: "Showing 1 guide",
		showingMany: "Showing {n} guides",
		empty: "No guides match that search.",
		glossaryKicker: "Glossary",
		glossaryTitle: "Glossary",
		glossaryLead:
			"Short definitions for the words used in these guides, from A to Z. Each term links to a related article.",
		glossaryTeaser:
			"Plain definitions for the words in these guides. Open a term for the short meaning and a link to the article.",
		glossaryBrowse: "Browse the glossary",
		glossarySearchLabel: "Search the glossary",
		glossarySearchPlaceholder: "Search terms",
		glossaryNeedJs: "Search needs JavaScript. The full A to Z list is below.",
		glossaryEmpty: "No terms match that search.",
		lettersLabel: "Glossary letters",
		readSuffix: "min read",
		author: "HumanAuthn",
		onThisPage: "On this page",
		relatedTitle: "Related guides",
		termsTitle: "Terms in this guide",
		back: "All guides",
		ctaKicker: "Next step",
		ctaTitle: "Walk a real verification flow.",
		ctaBody: "Book a meeting and we will go through the product with you. This library is a draft, and it is not a substitute for that conversation.",
		ctaButton: "Book a meeting",
		footerBrand: "Authentication that checks the person, not the device. Built by Verifik.",
		footerRights: "All rights reserved.",
		footerLearning: "Learning",
		footerProduct: "Product",
		footerHome: "Home",
		footerDocs: "Developer docs",
		footerAbout: "About Verifik",
		footerLogin: "Log in",
		footerLegal:
			"Face ID is a trademark of Apple Inc. Okta and Auth0 are trademarks of Okta, Inc. HumanAuthn is not affiliated with either company.",
		metaHubTitle: "Learning | HumanAuthn",
		metaHubDescription:
			"Sample draft: guides to identity, cybersecurity, and the technology used to recognize a person.",
		metaGlossaryTitle: "Glossary | HumanAuthn Learning",
		metaGlossaryDescription:
			"Sample draft: short A to Z definitions for identity, cybersecurity, and authentication terms used in the HumanAuthn guides.",
		metaTitleSuffix: "HumanAuthn Learning",
	},
	categories: [
		{
			id: "identity",
			label: "Identity",
			blurb: "How a service recognizes a person, and the checks that support that claim.",
		},
		{
			id: "cybersecurity",
			label: "Cybersecurity",
			blurb: "Credentials, factors, and encryption: the pieces that protect access.",
		},
		{
			id: "technology",
			label: "Technology",
			blurb: "Protocols and roles that connect an application to an identity provider.",
		},
	],
	articles: [
		{
			sample: true,
			featured: true,
			slug: "what-proof-of-humanity-is",
			category: "identity",
			title: "What proof of humanity is",
			description: "A plain-language definition of proof of humanity: evidence that a living person is present.",
			summary: "Evidence that a living person is present in a digital interaction. The phrase describes an idea, and products implement it in different ways.",
			related: ["what-a-liveness-check-is", "what-a-digital-id-is"],
			sections: [
				{
					heading: "What the phrase refers to",
					paragraphs: [
						"Proof of humanity is a way of talking about evidence that a living person is taking part in a digital interaction. The check is about the moment it runs. A username, a password, or a device identifier can be shared or copied. This check is aimed at a narrower question: is a person here now?",
						"Teams use the phrase in different products, and the procedure is not the same everywhere. This page describes the idea. It is sample copy, and it is not a product specification or a formal standard.",
					],
				},
				{
					heading: "Where it sits in a flow",
					paragraphs: [
						"A sign-in often starts with something a person knows or holds, such as a password or a passkey. A proof-of-humanity check can sit beside that step when a service needs to know a person is present. The credential and the presence check answer related questions, and each one has its own result.",
						"Authorization stays with the application. The application decides what that person is allowed to do after the check.",
					],
				},
				{
					heading: "How to read a vendor claim",
					paragraphs: [
						"Ask what the check samples, when the sample is discarded, and which question the result answers. A stored profile, a document number, and a live capture are different inputs. The label on the feature matters less than that description.",
						"HumanAuthn's published description of its own check is a 1:1 match with liveness, without storing face images or templates. Treat that as the product's description of its approach, and read the liveness guide next to this one.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-a-digital-id-is",
			category: "identity",
			title: "What a digital ID is",
			description: "A digital ID is a set of attributes and credentials a person can present electronically.",
			summary: "Attributes and credentials a person can present from a device, in a form an application can check.",
			related: ["what-proof-of-humanity-is", "what-openid-connect-is"],
			sections: [
				{
					heading: "Attributes and credentials",
					paragraphs: [
						"A digital ID is a set of attributes and credentials a person can present electronically so an application can recognize them. An attribute is a stated fact, such as a name or a date of birth. A credential is something an issuer has bound to the person, such as a signed document or a token from an identity provider.",
						"The same person can hold more than one digital ID. A government document, a workforce account, and a customer profile are different sets of attributes, issued for different purposes.",
					],
				},
				{
					heading: "What an application actually receives",
					paragraphs: [
						"An application rarely needs every attribute a person has. It asks for the set it will use, and the person presents that set. OpenID Connect and SAML are two common ways to deliver a statement about the person from an identity provider to the application.",
						"A digital ID can travel with a sign-in, or it can be presented in a separate step. The guide on identity providers describes the role that issues the statement.",
					],
				},
				{
					heading: "Storage is a design choice",
					paragraphs: [
						"Some systems keep a copy of the attributes. Others check a presentation and keep only the result the application needs. Those are different designs, with different duties for the operator.",
						"This page is sample copy for the learning library. It does not describe a specific HumanAuthn payload.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-a-liveness-check-is",
			category: "identity",
			title: "What a liveness check is",
			description: "Liveness is a check that a biometric sample comes from a person who is present.",
			summary: "A check that a biometric sample comes from a person who is present, rather than from a still image or a recording.",
			related: ["what-proof-of-humanity-is", "what-a-passkey-is"],
			sections: [
				{
					heading: "The question liveness answers",
					paragraphs: [
						"A liveness check looks for signs that a biometric sample comes from a person who is present. The sample might be a face. The check is there so a photograph, a screen, or a mask is a weak stand-in for that person.",
						"Liveness is one part of a verification flow. On its own it says something about the sample. Matching that sample to a particular enrolled person is a further step.",
					],
				},
				{
					heading: "Sample, match, and what is kept",
					paragraphs: [
						"A flow can capture a sample, compare it with a reference the person already holds, and then discard the capture. It can also keep a template for later. Those choices change what the operator has to protect.",
						"HumanAuthn describes its verification as a 1:1 match with liveness, and says it does not store face images or templates. That sentence is the product's published description. This guide does not add measurements or test results to it.",
					],
				},
				{
					heading: "How it differs from a device unlock",
					paragraphs: [
						"A phone can use a face or a fingerprint to unlock a key that never leaves the device. That local unlock is part of how some passkeys work. A remote liveness check is a different arrangement: a service is involved in the decision about the sample.",
						"Name the arrangement you mean. The word biometric covers both, and the security properties are not interchangeable.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-a-passkey-is",
			category: "cybersecurity",
			title: "What a passkey is",
			description: "A passkey is a cryptographic credential used to sign in without a shared password.",
			summary: "A cryptographic sign-in credential. The private key stays with the person, and the site checks a signature.",
			related: ["what-multi-factor-authentication-is", "what-openid-connect-is"],
			sections: [
				{
					heading: "A key instead of a shared secret",
					paragraphs: [
						"A passkey is a cryptographic credential used to sign in without a shared password. The private key stays on a device or in a password manager the person controls. The site stores a public key. At sign-in, the device proves it holds the private key by producing a signature for that challenge.",
						"The site checks the signature. It does not receive the private key. This page is sample copy, and it is not a setup guide.",
					],
				},
				{
					heading: "What unlocks the key locally",
					paragraphs: [
						"The device often asks for a PIN or a biometric before it will use the key. That local step is how the person authorizes the signature. It happens on the device. The website sees the signature result.",
						"A passkey can therefore combine something the person has, the device, with something they know or are, the PIN or biometric. Multi-factor authentication is the broader idea. A passkey is one way to put it into practice.",
					],
					note: "The private key stays with the person. The site checks a signature for that sign-in.",
				},
				{
					heading: "Recovery is part of the design",
					paragraphs: [
						"A key on one device is unavailable when that device is gone. Providers offer different ways to restore access: another device, a password manager sync, or an account recovery flow. The recovery path deserves the same care as the sign-in path.",
						"Passkeys are associated with the FIDO and WebAuthn family of standards. Naming the standard is enough here. The implementation details belong in the platform documentation.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-encryption-protects",
			category: "cybersecurity",
			title: "What encryption protects",
			description: "Encryption transforms information so only a party with the right key can read it.",
			summary: "A way to keep information confidential in transit and at rest. It answers a different question than identity.",
			related: ["what-a-passkey-is", "what-an-identity-provider-does"],
			sections: [
				{
					heading: "Confidentiality for the contents",
					paragraphs: [
						"Encryption transforms information so that a party with the right key can read it, and other parties see ciphertext. It is used for messages, tokens, files, and databases. The goal on this page is the idea, not an algorithm choice.",
						"This is sample copy for the learning library. It does not recommend parameters, modes, or products.",
					],
				},
				{
					heading: "In transit and at rest",
					paragraphs: [
						"In transit, encryption protects information moving between a device and a service, or between two services. TLS is the usual name for that protection on the web. At rest, encryption protects stored information if the storage is copied or stolen.",
						"Each case has its own keys, and someone has to hold them. A design that encrypts data and then leaves the key beside the data has not finished the job.",
					],
				},
				{
					heading: "Identity is a separate question",
					paragraphs: [
						"Encryption keeps contents confidential. Recognizing which person is allowed to use a key, or which person is present, is an identity question. A passkey, a liveness check, and an identity provider each address a piece of that question.",
						"Read the passkey guide for a credential built from public-key cryptography, and the identity-provider guide for who vouches for a sign-in.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-multi-factor-authentication-is",
			category: "cybersecurity",
			title: "What multi-factor authentication is",
			description: "Multi-factor authentication asks for more than one kind of evidence before access is granted.",
			summary: "More than one kind of evidence at sign-in: something a person knows, has, or is.",
			related: ["what-a-passkey-is", "what-saml-is"],
			sections: [
				{
					heading: "Kinds of evidence",
					paragraphs: [
						"Multi-factor authentication asks for evidence from more than one category before a service grants access. The categories are commonly described as something the person knows, something they have, and something they are.",
						"Two prompts can still be a single factor. A password followed by a security question draws on knowledge twice. A password followed by a code from a device the person holds draws on two categories.",
					],
					bullets: [
						"Something you know: a password or a PIN.",
						"Something you have: a device, a security key, or an authenticator.",
						"Something you are: a biometric characteristic checked on a device, or in a remote verification flow.",
					],
				},
				{
					heading: "Steps and factors",
					paragraphs: [
						"A factor is the category of evidence. A step is a prompt the person completes. The count of screens is not the count of factors. One passkey prompt can involve a device and a local biometric or PIN, which is two categories in a single action.",
						"This draft keeps the distinction at that level. It does not rank vendors or list attack procedures.",
					],
					note: "Count the categories of evidence. A second prompt of the same kind is still one category.",
				},
				{
					heading: "Where the check is enforced",
					paragraphs: [
						"Multi-factor authentication protects the sign-in where it is turned on. An extra factor on one application leaves a second application unchanged. Recovery flows, support desks, and session lifetime are part of the same picture, because they can open a path around the prompt.",
						"Identity providers often run this check once and then tell other applications that it succeeded. The technology guides on OpenID Connect and SAML describe that handoff.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-openid-connect-is",
			category: "technology",
			title: "What OpenID Connect is",
			description: "OpenID Connect is an identity layer on OAuth 2.0 that returns an ID token about a sign-in.",
			summary: "An identity layer on OAuth 2.0. An application receives an ID token about who authenticated.",
			related: ["what-saml-is", "what-an-identity-provider-does"],
			sections: [
				{
					heading: "A sign-in result for the application",
					paragraphs: [
						"OpenID Connect (OIDC) is an identity layer on OAuth 2.0. An application sends a person to an identity provider. The provider authenticates the person and returns an ID token about that authentication. The application is the relying party: it relies on the provider's statement.",
						"OAuth 2.0 by itself is a way to grant an application limited access to a resource. OpenID Connect adds a standard way to say who signed in. This page is sample copy, and it is not an integration tutorial.",
					],
				},
				{
					heading: "What the ID token is for",
					paragraphs: [
						"The ID token carries claims about the authentication event, such as a subject identifier and the issuer. The application checks the token and then starts a session. Access permissions are a further decision, made with the application's own rules.",
						"A digital ID can be assembled from claims in that token, from a directory, or from a separate credential. The token is one delivery mechanism.",
					],
					note: "An ID token says who authenticated. What they are allowed to do stays with the application.",
				},
				{
					heading: "Why teams compare it with SAML",
					paragraphs: [
						"SAML is another standard for the same job: an identity provider tells an application that a person has authenticated. SAML assertions are XML and are common in workplace single sign-on. OpenID Connect uses JSON tokens over HTTPS and is common in newer consumer and API applications.",
						"Choosing between them is an architecture decision about the systems you already run. This library states the difference and leaves the choice to that context.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-saml-is",
			category: "technology",
			title: "What SAML is",
			description: "SAML is a standard an identity provider uses to send a sign-in assertion to an application.",
			summary: "A single sign-on standard. The identity provider sends an assertion that the application accepts.",
			related: ["what-openid-connect-is", "what-an-identity-provider-does"],
			sections: [
				{
					heading: "An assertion about a sign-in",
					paragraphs: [
						"SAML, the Security Assertion Markup Language, is a standard many organizations use for single sign-on. The person starts at an application or at an identity provider. The provider authenticates the person and sends the application an assertion that the sign-in succeeded.",
						"The assertion is an XML document. It names the person with an identifier the two parties have agreed on, and it can carry attributes. This page is sample copy and stops at that description.",
					],
				},
				{
					heading: "The two roles",
					paragraphs: [
						"The identity provider runs authentication. The application, called the service provider in SAML, decides whether to accept the assertion and what session to create. Trust between them is established ahead of time, with metadata and certificates the operators exchange.",
						"Multi-factor authentication, when it is used, usually runs at the identity provider. The assertion then tells the application that the provider's policy was satisfied.",
					],
				},
				{
					heading: "Reading it next to OpenID Connect",
					paragraphs: [
						"Both standards move a sign-in result from a provider to an application. The message format, the names of the roles, and the systems that already speak each protocol are the practical differences. A workforce suite may speak SAML while a new customer application speaks OpenID Connect.",
						"The identity-provider guide describes the shared role in language that does not depend on either protocol.",
					],
				},
			],
		},
		{
			sample: true,
			slug: "what-an-identity-provider-does",
			category: "technology",
			title: "What an identity provider does",
			description: "An identity provider authenticates a person and gives applications a statement they can trust.",
			summary: "The service that authenticates a person and tells relying applications that the sign-in succeeded.",
			related: ["what-openid-connect-is", "what-a-digital-id-is"],
			sections: [
				{
					heading: "Authenticate, then speak for that event",
					paragraphs: [
						"An identity provider is a service that authenticates a person and gives other applications a statement they can trust. The application does not have to see the password, the passkey, or the biometric. It receives the provider's statement and decides whether to honor it.",
						"That split is the point of the role. Authentication policy can change at the provider, and many applications can rely on one place. This page is sample copy for the learning library.",
					],
				},
				{
					heading: "What the application still owns",
					paragraphs: [
						"The application owns authorization: which features, records, and actions that person may use. The provider can pass attributes, such as a group name, that the application uses in that decision. The decision remains in the application unless the operator has deliberately moved it.",
						"A digital ID, in this setting, is the set of attributes the application receives and any credential the person presents alongside the sign-in.",
					],
				},
				{
					heading: "Protocols are the transport",
					paragraphs: [
						"OpenID Connect and SAML are two ways to carry the provider's statement. The role is older than either one. When you read a vendor page, separate the role (who authenticates) from the protocol (how the statement is packaged).",
						"HumanAuthn sits in the verification part of this picture: a check of the person, which an application or a provider can call. The meeting CTA on this page is the place to walk through that integration. This draft does not invent an architecture diagram for it.",
					],
				},
			],
		},
	],
	glossary: [
		{
			sample: true,
			id: "authentication",
			term: "Authentication",
			definition:
				"Authentication is how a service checks that a person or system is the one it claims to be, before access is granted. The check uses evidence such as a passkey, a password, or a biometric confirmation.",
			related: ["what-multi-factor-authentication-is", "what-a-passkey-is"],
		},
		{
			sample: true,
			id: "authorization",
			term: "Authorization",
			definition:
				"Authorization is the decision about what an authenticated person is allowed to do. The application makes that decision with its own rules. A successful sign-in does not choose those permissions by itself.",
			related: ["what-an-identity-provider-does", "what-openid-connect-is"],
		},
		{
			sample: true,
			id: "biometric",
			term: "Biometric",
			definition:
				"A biometric is a physical or behavioral characteristic used as evidence in a check, such as a face or a fingerprint. The characteristic is sampled for the check. What a product stores afterward is a separate design choice.",
			related: ["what-a-liveness-check-is", "what-proof-of-humanity-is"],
		},
		{
			sample: true,
			id: "digital-id",
			term: "Digital ID",
			definition:
				"A digital ID is a set of attributes and credentials a person can present electronically so an application can recognize them. Which attributes are included depends on what the application asks for.",
			related: ["what-a-digital-id-is", "what-an-identity-provider-does"],
		},
		{
			sample: true,
			id: "encryption",
			term: "Encryption",
			definition:
				"Encryption transforms information so that only a party with the right key can read it. It protects confidentiality in transit and at rest. It does not, by itself, prove which person is at the device.",
			related: ["what-encryption-protects", "what-a-passkey-is"],
		},
		{
			sample: true,
			id: "identity-provider",
			term: "Identity provider",
			definition:
				"An identity provider authenticates a person and gives other applications a statement they can trust. The application that relies on the statement is the relying party. OpenID Connect and SAML are two ways to carry the statement.",
			related: ["what-an-identity-provider-does", "what-openid-connect-is"],
		},
		{
			sample: true,
			id: "liveness",
			term: "Liveness",
			definition:
				"A liveness check looks for signs that a biometric sample comes from a person who is present, rather than from a photograph, a screen, or a mask. HumanAuthn describes its own verification as a 1:1 match with liveness, without storing face images or templates.",
			related: ["what-a-liveness-check-is", "what-proof-of-humanity-is"],
		},
		{
			sample: true,
			id: "multi-factor-authentication",
			term: "Multi-factor authentication",
			definition:
				"Multi-factor authentication asks for more than one kind of evidence before granting access. The kinds are usually something a person knows, something they have, and something they are. Two prompts of the same kind are still one factor.",
			related: ["what-multi-factor-authentication-is", "what-a-passkey-is"],
		},
		{
			sample: true,
			id: "oidc",
			term: "OpenID Connect (OIDC)",
			definition:
				"OpenID Connect is an identity layer on OAuth 2.0. An application sends a person to an identity provider and receives an ID token about the authentication. The token covers the sign-in. Permissions stay with the application.",
			related: ["what-openid-connect-is", "what-saml-is"],
		},
		{
			sample: true,
			id: "passkey",
			term: "Passkey",
			definition:
				"A passkey is a cryptographic credential used to sign in without a shared password. The private key stays on the person's device or in their password manager. The site receives a signature. A PIN or biometric often unlocks the key locally.",
			related: ["what-a-passkey-is", "what-multi-factor-authentication-is"],
		},
		{
			sample: true,
			id: "proof-of-humanity",
			term: "Proof of humanity",
			definition:
				"Proof of humanity is a name for evidence that a living person is present in a digital interaction. It aims at a narrower question than a username or a device identifier. The phrase is not a single technical standard.",
			related: ["what-proof-of-humanity-is", "what-a-liveness-check-is"],
		},
		{
			sample: true,
			id: "saml",
			term: "SAML",
			definition:
				"SAML (Security Assertion Markup Language) is a single sign-on standard. An identity provider sends an XML assertion that a person has authenticated, and the application accepts that assertion. It is common in workplace sign-in.",
			related: ["what-saml-is", "what-an-identity-provider-does"],
		},
	],
};
