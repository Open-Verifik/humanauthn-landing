/** Guide: God Mode at the Border. Body links use [[g:id|label]], [[a:slug|label]], and [[c:n]] citations. */

export const borderArticle = {
	slug: "god-mode-at-the-border",
	category: "cybersecurity",
	date: "2026-12-12",
	title: "God Mode at the Border: Why Encryption Failed, and How Human-Bound Keys Change It",
	metaTitle: "God Mode at the Border: Why Encryption Failed | HumanAuthn",
	description:
		"How missing access checks in six countries' passport systems made AES irrelevant, and how per-record key release after a live face check changes the design.",
	summary:
		"In December 2026, Eaton Zveare showed that passport and visa systems in six countries returned other people's records, sometimes with no login. Nigeria's Border Management Information System encrypted traveler records with AES, and the page's JavaScript could still decrypt them.",
	related: ["if-rsa-2048-were-broken"],
	glossaryTerms: ["encryption", "aes", "symmetric-encryption", "identity-provider", "tls", "public-key-infrastructure", "zero-trust"],
	referencesHeading: "Sources",
	referencesNote:
		"Figures and the description of the flaws come from Eaton Zveare's report. Dark Reading and ZeroHedge are secondary coverage. Where a news article adds a claim the report does not support, this guide leaves it out.",
	references: [
		{
			label: "Eaton Zveare, God Mode at the Border (10 December 2026), primary report",
			href: "https://eaton-works.com/2026/12/10/god-mode-at-the-border/",
		},
		{
			label: "Dark Reading, God Mode flaws could wreak border-control havoc (24 November 2026), coverage published before the briefing",
			href: "https://www.darkreading.com/vulnerabilities-threats/god-mode-flaws-wreak-border-control-havoc",
		},
		{
			label: "ZeroHedge, coverage of the God Mode at the Border report (December 2026)",
			href: "https://www.zerohedge.com/technology/god-mode-border-researcher-finds-security-flaws-exposed-passports-world-leaders-bill",
		},
	],
	takeaways: [
		"In December 2026, Eaton Zveare reported that passport and visa systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia, and Ghana returned other people's records, sometimes with no login. Zveare says those vulnerabilities are fixed.",
		"Nigeria's Border Management Information System returned AES-encrypted traveler records, and that site's JavaScript decrypted them. Encryption did not stop someone who could fool the BMIS page.",
		"Zveare's report shows four failures: missing authentication, swapping an ID to read another person's record, a normal account calling administrator actions, and login or role checks decided in the browser.",
		"HumanAuthn's design keeps decryption keys outside the passport application and releases one record at a time, only after a server-side live face check of an enrolled officer. A browser token is not enough. Bulk export and admin changes can require a live face check from the database administrator, or from two administrators.",
		"HumanAuthn's key release does not replace server-side authorization, keeping passport and visa systems off the open internet, or an independent security test. A face check is not a certification, and it would not have made an ID-swapping API correct.",
	],
	intro: [
		"On 10 December 2026, at Black Hat Europe in London, Eaton Zveare presented a year of work on passport, visa, and immigration systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia, and Ghana. The figures below are from his report, God Mode at the Border. Zveare says every vulnerability in that report is fixed, and that there is no active threat. [[c:1]]",
		"Nigeria's Border Management Information System (BMIS) encrypted traveler records with [[g:aes|AES]]. Zveare did not break AES. The BMIS page decrypted the records after he bypassed its login check in the browser. This guide follows the report, then describes a design that keeps decryption keys outside the passport application and releases them one record at a time, only after a server-side face check of an enrolled officer.",
		"The HumanAuthn design is an approach, not a certification, and not a claim that a face check would have closed every hole in those six countries' systems. [[a:if-rsa-2048-were-broken|If RSA-2048 were broken]] is a different failure: the cryptography itself. In the BMIS case the AES cipher held. The rules around the decryption key did not.",
	],
	sections: [
		{
			heading: "1. What happened",
			blocks: [
				{
					p: "Nigeria was the largest case in Eaton Zveare's report. The report's summary counts about 830,000 international passport applications across 54 embassies, 2.47 million domestic passport applications back to 13 November 2023, 404,000 visa applications, 304,000 e-visas, and 262,000 visa-on-arrival records, plus 5 million advance passenger records in the Border Management Information System (BMIS). Those figures count records in those systems, not unique people. The international passport back-office dashboard, checked on 30 January 2026, showed 370,000 international applications, including 121,000 in London. The 370,000 figure is a snapshot, not a second 830,000. [[c:1]]",
				},
				{
					p: "Ethiopia's e-visa admin portal exposed about 1.3 million applications back to 1 October 2022, and one search returned 334,000 applications for 2025. Zveare's summary of Fiji's ImmiHub says 24,000 visa and permit files. In Zveare's detailed account, setting an ImmiHub user id to 0 returned 26,000. Sri Lanka's Readmission Case Management System (RCMS) held about 40,000 cases filed by foreign authorities. In Zambia's Immigration Management System (ZIMS), searching the name John returned 87,000 passport records. A ZIMS search with no parameters timed out, so Zveare published no full count. Zveare reads a dotGov Solutions project page as probably more than 1 million people, which is not a dump he completed. Ghana's eCIMS visa ids ran to 1,510,023, about 1.51 million, after a sample found no gaps. [[c:1]]",
				},
				{
					p: "Files Zveare names include Bill Gates (Nigeria, Ethiopia, and Zambia), Sam Altman (Nigeria, 2023), and Prince Harry, Meghan Markle, and Prince Edward. Some Fiji ImmiHub family applications included children's passport details, and one RCMS application from Germany's Central Foreigner Authority included fingerprints. In Nigeria and Ethiopia, screens to approve or deny an application and to change a fee were reachable. Zveare did not try the control that would suspend Nigerian embassies from accepting applications. Zveare says every issue in the report is fixed, on different dates: Ethiopia's e-visa flaw from 22 February to 11 June 2026, Fiji's ImmiHub flaws from 4 February to 12 October, Sri Lanka's RCMS and Zambia's ZIMS within days of the note reaching the contractor, and Nigeria's remaining issues across 2026. Zveare's conclusion is that most of these border systems should not have been on the open internet. [[c:1]]",
				},
			],
		},
		{
			heading: "2. How it happened, in plain language",
			blocks: [
				{
					p: "Eaton Zveare's report shows four kinds of failure.",
				},
				{
					h3: "No login at all",
				},
				{
					p: "Nigeria's Border Management Information System answered a get-traveler request with no login. The response was AES ciphertext, not an error. Sri Lanka's Readmission Case Management System returned user accounts, including police and intelligence accounts, to anyone who opened the user-list API, and a follow-up call for one account returned that password in plaintext. Ghana's eCIMS visa system served a visa by id with no session. Fiji's ImmiHub returned email verification codes, CAPTCHA answers, and one-time passwords inside API responses. [[c:1]]",
				},
				{
					h3: "Changing an ID returned someone else's record",
				},
				{
					p: "Zveare names this pattern broken object-level authorization. Where a login session existed, the server still trusted the id in the request. In Fiji's ImmiHub, setting the user id on an application filter to 0 returned every application, and the same id swap worked on other ImmiHub read APIs. Zambia's Immigration Management System (ZIMS) returned passport records for a name search. Ghana's eCIMS visa ids could be counted upward until the records ran out. [[c:1]]",
				},
				{
					h3: "A normal account could call administrator functions",
				},
				{
					p: "Ethiopia's public e-visa site and the officer admin portal shared APIs. Zveare changed a clientClaim header to a claim already inside his own token, and administrator calls then succeeded, including approve and deny. Fiji's ImmiHub accepted an ordinary applicant token on administrator APIs. Ghana's eCIMS account API returned a template that became a super-administrator account, and Zveare then found those eCIMS APIs did not check authentication at all. [[c:1]]",
				},
				{
					h3: "The browser decided who was logged in",
				},
				{
					p: "Nigeria's international passport back office used Keycloak, an [[g:identity-provider|identity provider]], but the page's JavaScript decided whether login had failed and which roles applied. Zveare edited that script, inserted the roles the back office expected, and the office opened. On Nigeria's BMIS, any password worked once Zveare changed the login handler so every response counted as success. Ethiopia's admin portal read roles from browser storage. Sri Lanka's RCMS accepted a session object supplied by the browser. BMIS had multi-factor checks, IP limits, and geofencing, and Zveare writes that the BMIS API did not enforce them. [[c:1]]",
				},
			],
		},
		{
			heading: "3. Why encryption alone is not protection",
			blocks: [
				{
					p: "Nigeria's Border Management Information System (BMIS) get-traveler record was [[g:aes|AES]] encrypted. Eaton Zveare's report does not say he attacked the cipher. Zveare stopped the BMIS page inside its login code, handed that code the ciphertext, and the page decrypted a real traveler record. The [[g:encryption|encryption]] held. The decrypt routine already lived in the browser, so anyone who could run the BMIS page could read the row. [[c:1]]",
				},
				{
					p: "[[g:symmetric-encryption|Symmetric encryption]] helps only after a rule decides that this officer may use the key for this record. If the key handling sits in the passport application, fooling that application opens the lock. [[g:tls|TLS]] protects the connection. [[g:public-key-infrastructure|Public-key infrastructure]] checks a server's name. Neither TLS nor the certificate notices a role rewritten in the browser. In the BMIS case, AES did its job.",
				},
			],
		},
		{
			heading: "4. The HumanAuthn model: one record, one release",
			blocks: [
				{
					p: "HumanAuthn's approach for a passport or visa system is per-record key release, decided on the server. That approach is not a login that unlocks the whole database.",
				},
				{
					p: "Database encryption keys stay outside the passport application. The application stores ciphertext and does not hold a key that opens an arbitrary row. When an officer opens one traveler, HumanAuthn releases decryption for that record only after a live face check matched to an enrolled officer who is allowed to take that action. The match is checked on the server. A token or a role flag in the browser is not enough. That browser-side check is what Nigeria's BMIS login and Ethiopia's e-visa admin portal allowed Eaton Zveare to edit.",
				},
				{
					p: "One face check does not unlock the whole table of records. Bulk decryption, key export, and admin changes such as fees or visa approval require the database administrator's live face check. A deployment can require two administrators, so one stolen account or one insider cannot open every record. Each release is logged against the officer who passed the face check, not against a username the browser invented. The design assumes a real enrollment and a server that asks HumanAuthn for the key. HumanAuthn does not certify a border deployment, and a face check does not replace an authorization policy.",
				},
			],
		},
		{
			heading: "5. Replaying the attack against this design",
			blocks: [
				{
					p: "A faked browser login, as Eaton Zveare used on Nigeria's BMIS, might still draw ciphertext out of a loose API. The decryption key is not in the BMIS page. HumanAuthn does not release that key, because no live face check of an enrolled officer has succeeded on the server. The caller keeps a locked record.",
				},
				{
					p: "Changing an id, as Zveare did in Fiji's ImmiHub, should be rejected on the server. If the server-side id check is also missing, the response is still ciphertext without the decryption key, not a decrypted file per id. Leaving the id check broken is still a defect.",
				},
				{
					p: "A stolen password or session token fails HumanAuthn's key-release step. Key release requires a live face matched to the enrolled officer. A copied session, an edited Keycloak token from Nigeria's passport back office, or Ethiopia's clientClaim header can be presented by the browser. The server does not treat those browser values as a person. Bulk export and changes to fees, roles, or visa rules ask for the database administrator's face check, and can require a second administrator. Calling Nigeria's domestic passport API, or the BMIS passenger API, in a loop does not decrypt the 2.47 million domestic applications or the 5 million passenger records.",
				},
				{
					p: "Replaying Zveare's paths against this key design does not make every other bug impossible. An enrolled officer at the camera can still misuse a record that officer is allowed to open, and an API that returns someone else's ciphertext is still wrong. The change that matches this incident is that fooling the browser no longer releases the decryption key.",
				},
			],
		},
		{
			heading: "6. Travelers carrying their own data",
			blocks: [
				{
					p: "Much of what Eaton Zveare found was a copy of a passport or travel file, uploaded to an internet-facing back office and left there. Zveare found Nigeria's international passport back office with a Bing search for a back-office login. Fewer complete passport copies means a smaller breach when that kind of back office fails. [[c:1]]",
				},
				{
					p: "HumanAuthn can issue a HumanID as a verifiable credential: signed data, sensitive attributes encrypted, carried as a QR code. The traveler presents the code at the border. The border check verifies the signature, and a sensitive field is decrypted only under the same per-record rule. The traveler proves the credential is theirs with a live face check against the enrolled identity. The back office then does not need another full passport image in a public portal. Advance passenger records and watchlists a government already holds are a separate store. What shrinks is the set of full passport copies in internet-facing offices like the Nigerian back office Zveare found.",
				},
			],
		},
		{
			heading: "7. What HumanAuthn does not replace",
			blocks: [
				{
					p: "A face-gated decryption key would not have made Fiji's ImmiHub id check correct. If changing an id returns another person's record, that API is still wrong when the body is ciphertext. Authorization has to run on the server for read, search, approve, and export. Roles belong in that server decision, not in JavaScript the user can edit.",
				},
				{
					p: "Eaton Zveare also writes that most of the six countries' systems should not have been online. A private network would have removed the path Zveare used, which started with a Bing search for Nigeria's passport back office. Encryption is not a reason to publish Nigeria's BMIS get-traveler API on the open internet. Ghana's eCIMS stored passwords as unsalted MD5, and flaws such as Sri Lanka's user list were visible by opening an API in a browser. An independent test before go-live, and another after a major change, is how an immigration agency finds those flaws. HumanAuthn does not run that test. [[g:zero-trust|Zero trust]] here means checking the person and the action on the server each time, rather than trusting the browser page. [[c:1]]",
				},
			],
		},
		{
			heading: "8. A checklist for border and immigration agencies",
			blocks: [
				{
					ul: [
						"Keep passport, visa, watchlist, and passenger systems off the open internet, behind a gate that is not the passport or visa application itself.",
						"Authorize every API on the server: read, search, approve, export, and user lists.",
						"Do not trust a role, a claim, or a logged-in flag the browser can rewrite.",
						"Encrypt passport and visa records, and keep the decryption keys out of frontend JavaScript.",
						"Release one record's decryption key at a time, after a server-side face check of an enrolled officer.",
						"Require a database administrator's live face check, and consider a second administrator, before bulk decryption, key export, or admin changes.",
						"Log each key release against the officer who passed the face check.",
						"Let travelers present a signed credential with encrypted fields, instead of another full passport copy in an internet-facing office.",
						"Commission an independent security test before go-live and after major changes. A face check does not replace that test.",
					],
				},
				{
					p: "To walk through HumanAuthn's per-record key release on a border system you already operate, book a meeting. The button below uses the same booking flow as the rest of the site.",
				},
			],
		},
	],
};
