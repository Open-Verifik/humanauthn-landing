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
		"In December 2026 a researcher showed that passport and visa systems in six countries would return other people's records, sometimes with no login. Much of the data was encrypted. The browser could still decrypt it.",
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
		"In December 2026, Eaton Zveare reported that passport and visa systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia, and Ghana returned other people's records, sometimes with no login. He says those vulnerabilities are fixed.",
		"Nigeria's traveler records were AES-encrypted. The page's own JavaScript decrypted them, so encryption did not stop someone who could fool the application.",
		"The failures were missing authentication, swapping an ID to read another record, a normal account calling administrator actions, and login or role checks decided in the browser.",
		"HumanAuthn's design keeps decryption keys outside the application and releases one record at a time, only after a server-side live face check of an enrolled officer. A token in the browser is not enough. Bulk export and admin changes can require the face check of one or two administrators.",
		"That design does not replace server-side authorization, keeping these systems off the open internet, or an independent security test. A face check is not a certification, and it would not have made a broken API correct.",
	],
	intro: [
		"On 10 December 2026, at Black Hat Europe in London, Eaton Zveare presented a year of work on passport, visa, and immigration systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia, and Ghana. The figures below are from his report, God Mode at the Border. He says every vulnerability in it is fixed, and that there is no active threat. [[c:1]]",
		"Nigeria's border system encrypted traveler data with [[g:aes|AES]]. He did not break AES. The application treated him as staff, or skipped the check. This guide follows the report, then describes a design that keeps decryption keys outside the application and releases them one record at a time, only after a server-side face check of an enrolled officer.",
		"That is a design approach, not a certification, and not a claim that a face check would have closed every hole. [[a:if-rsa-2048-were-broken|If RSA-2048 were broken]] is a different failure: the cryptography itself. Here the cipher held. The rules around the key did not.",
	],
	sections: [
		{
			heading: "1. What happened",
			blocks: [
				{
					p: "Nigeria was the largest case. The summary counts about 830,000 international passport applications across 54 embassies, 2.47 million domestic applications back to 13 November 2023, 404,000 visa applications, 304,000 e-visas, 262,000 visa-on-arrival records, and 5 million advance passenger records. These are records in named systems, not unique people. A dashboard checked on 30 January 2026 showed 370,000 international applications that day, including 121,000 in London. That is a snapshot, not a second 830,000. [[c:1]]",
				},
				{
					p: "Ethiopia's e-visa portal exposed about 1.3 million applications back to 1 October 2022, and one search returned 334,000 records for 2025. Fiji's summary says 24,000 visa and permit files. The detailed account says setting a user id to 0 returned 26,000. Sri Lanka's readmission system held about 40,000 cases filed by foreign authorities. In Zambia, searching the name John returned 87,000 passport records. A blank search timed out, so there is no full count. He reads a vendor page as probably more than 1 million, which is not a completed dump. Ghana's visa ids ran to 1,510,023, about 1.51 million, after a sample found no gaps. [[c:1]]",
				},
				{
					p: "Named files include Bill Gates (Nigeria, Ethiopia, and Zambia), Sam Altman (Nigeria, 2023), and Prince Harry, Meghan Markle, and Prince Edward. Some included children, and one Sri Lanka file included fingerprints. Approve, deny, and fee screens were reachable. He did not suspend embassies. All of it is fixed, on different clocks: Ethiopia from 22 February to 11 June 2026, Fiji from 4 February to 12 October, Sri Lanka and Zambia within days of the contractor being reached, Nigeria across 2026. He says most of these systems should not have been on the open internet. [[c:1]]",
				},
			],
		},
		{
			heading: "2. How it happened, in plain language",
			blocks: [
				{
					p: "The report shows four kinds of failure.",
				},
				{
					h3: "No login at all",
				},
				{
					p: "Nigeria's border system answered a get-traveler request with no login. The body was ciphertext, not an error. Sri Lanka handed user lists, including police and intelligence accounts, to anyone who opened the API, and a later call returned plaintext passwords. Ghana served a visa by id with no session. Fiji returned email codes, CAPTCHA answers, and one-time passwords in the API response. [[c:1]]",
				},
				{
					h3: "Changing an ID returned someone else's record",
				},
				{
					p: "He names this broken object-level authorization. Where a session existed, the server still trusted the id in the request. In Fiji, setting the user id on an application filter to 0 returned every file, and the same swap worked on other reads. Zambia searched by name. Ghana's visa ids counted up until they ran out. [[c:1]]",
				},
				{
					h3: "A normal account could call administrator functions",
				},
				{
					p: "Ethiopia's public site and the officer portal shared APIs. Changing a clientClaim header to a value already in his token made administrator calls succeed, including approve and deny. Fiji accepted an ordinary token on administrator APIs. Ghana's account API returned a template that became a super administrator, and he later found the APIs did not check authentication at all. [[c:1]]",
				},
				{
					h3: "The browser decided who was logged in",
				},
				{
					p: "Nigeria's passport back office used Keycloak, an [[g:identity-provider|identity provider]], but the page decided whether login had failed and which roles applied. Editing that script and inserting the expected roles opened the office. On the border system, any password worked once every response counted as success. Ethiopia read roles from browser storage. Sri Lanka accepted a session object from the browser. Multi-factor checks, IP limits, and geofencing were set, and he writes that the API did not enforce them. [[c:1]]",
				},
			],
		},
		{
			heading: "3. Why encryption alone is not protection",
			blocks: [
				{
					p: "The get-traveler record was AES encrypted. Nothing in the report says he attacked the cipher. He stopped the page inside its own login code, handed that code the ciphertext, and the page decrypted a real traveler. The [[g:encryption|encryption]] held. The routine that undoes it already lived in the browser, so anyone who could run the page could read the row. [[c:1]]",
				},
				{
					p: "[[g:symmetric-encryption|Symmetric encryption]] helps only after a rule decides that this person may use the key for this record. If that handling sits in the application, fooling the application opens the lock. [[g:tls|TLS]] protects the connection. [[g:public-key-infrastructure|Public-key infrastructure]] checks a server's name. Neither notices a role rewritten in the browser. The algorithm did its job.",
				},
			],
		},
		{
			heading: "4. The HumanAuthn model: one record, one release",
			blocks: [
				{
					p: "HumanAuthn's approach is per-record key release, decided on the server. It is not a login that unlocks the whole database.",
				},
				{
					p: "Database encryption keys stay outside the application. The passport system stores ciphertext. It does not hold a key that opens an arbitrary row. When an officer opens one traveler, HumanAuthn releases decryption for that record only after a live face check matched to an enrolled officer who is allowed to take that action. The match is checked on the server. A token or a role flag in the browser is not enough, which is the control Nigeria and Ethiopia let the page edit.",
				},
				{
					p: "One check does not unlock the table. Bulk decryption, key export, and admin changes such as fees or visa approval require the database administrator's live face check. A deployment can require two administrators, so one stolen account or one insider cannot open everything. Each release is logged against the person who passed the check, not against a username the browser invented. This assumes a real enrollment and a server that asks HumanAuthn for the key. It does not certify a deployment, and it does not replace an authorization policy.",
				},
			],
		},
		{
			heading: "5. Replaying the attack against this design",
			blocks: [
				{
					p: "A faked browser login, as on Nigeria's border system, might still draw ciphertext out of a loose API. The key is not in the page. HumanAuthn does not release it, because no live face check of an enrolled officer has succeeded on the server. The caller keeps a locked record.",
				},
				{
					p: "Changing an id, as in Fiji, should be rejected on the server. If that check is missing too, the response is still ciphertext without the key, not a decrypted file per id. Leaving the id check broken is still a defect.",
				},
				{
					p: "A stolen password or token fails the next step. Release requires a live face matched to the enrolled officer. A copied session, an edited Keycloak token, or Ethiopia's clientClaim header can be presented by the page. The server does not treat them as a person. Bulk export and changes to fees, roles, or visa rules ask for the database administrator's face check, and can require a second administrator. Looping the API does not decrypt the domestic archive or the passenger set.",
				},
				{
					p: "This does not make every other bug impossible. An enrolled officer at the camera can still misuse a record they are allowed to open, and an API that returns someone else's ciphertext is still wrong. The change that matches this incident is that fooling the page no longer fools the key.",
				},
			],
		},
		{
			heading: "6. Travelers carrying their own data",
			blocks: [
				{
					p: "Much of what leaked was a copy of a passport or travel file, uploaded to an internet-facing back office and left there. He found the first Nigerian office with a Bing search. Fewer complete copies means a smaller breach when a back office fails. [[c:1]]",
				},
				{
					p: "HumanAuthn can issue a HumanID as a verifiable credential: signed data, sensitive attributes encrypted, carried as a QR code. The traveler presents it at the border, the reader checks the signature, and a field is decrypted only under the same per-record rule. The traveler proves it is theirs with a live face check against the enrolled identity. The office then does not need another full passport image in a public portal. Records the law requires, including passenger data and watchlists, still stay. What shrinks is the set of full copies on the open internet.",
				},
			],
		},
		{
			heading: "7. What HumanAuthn does not replace",
			blocks: [
				{
					p: "A face-gated key would not have made a broken API correct. If changing an id returns another person's record, that API is still wrong when the body is ciphertext. Authorization has to run on the server for read, search, approve, and export. Roles belong in that decision, not in JavaScript the user can edit.",
				},
				{
					p: "He also writes that most of these systems should not have been online. A private network would have removed the path he used, which started with a search engine. Encryption is not a reason to publish a traveler API. Ghana stored passwords as unsalted MD5, and several other bugs were visible by calling an API in a browser. An independent test before go-live, and another after a major change, is how an agency finds that. HumanAuthn does not run that test. [[g:zero-trust|Zero trust]] here means checking the person and the action on the server each time, rather than trusting the page. [[c:1]]",
				},
			],
		},
		{
			heading: "8. A checklist for border and immigration agencies",
			blocks: [
				{
					ul: [
						"Keep passport, visa, watchlist, and passenger systems off the open internet, behind a gate that is not the application.",
						"Authorize every API on the server: read, search, approve, export, and user lists.",
						"Do not trust a role, a claim, or a logged-in flag the browser can rewrite.",
						"Encrypt records, and keep the keys out of frontend JavaScript.",
						"Release one record's key at a time, after a server-side face check of an enrolled officer.",
						"Require an administrator's live face check, and consider a second administrator, before bulk decryption, key export, or admin changes.",
						"Log each release against the person who passed the check.",
						"Let travelers present a signed credential with encrypted fields, instead of another full passport copy online.",
						"Test before go-live and after major changes. A face check does not replace that test.",
					],
				},
				{
					p: "To walk through this design on a system you already operate, book a meeting. The button below is the same booking flow used on the rest of the site.",
				},
			],
		},
	],
};
