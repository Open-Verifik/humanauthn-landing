/** English body for Biggest Data Breaches of 2026. */

export const articleEn = {
	intro: [
		`Ten companies in the HumanAuthn <a href="/data-breaches/">Data Breaches</a> register had 2026 incidents or claims: Nestlé, IKEA, W3C, USPS, Nubank, DoorDash, Ticketmaster Brasil, Carnival Corporation, Booking.com, and Instructure, the company behind Canvas. The published numbers do not measure the same thing. Carnival started notifying 5,995,277 customers. Have I Been Pwned indexed 273.9 million unique DoorDash email addresses and, separately, over 1 million unique Nestlé email addresses. ShinyHunters claimed 275 million Instructure records. A Dark Web Informer post claimed 120 million Nubank records; Nubank said that claim is false. Nestlé, IKEA, W3C, USPS, Booking.com, and Ticketmaster Brasil published no company headcount.`,
		`A ranking that treats those figures as interchangeable is wrong. A company or regulator notification count, a HIBP dataset count, an attacker claim, and a missing headcount answer different questions. This comparison keeps the labels on every figure, then walks each incident with the dates and data classes the sources actually support.`,
	],
	takeaways: [
		"Carnival is the only one of these ten with a reported customer-notification count: 5,995,277, as reported when letters went out from May 27, 2026.",
		"DoorDash has not confirmed a 2026 headcount. The 273.9 million figure is the unique-email count in the Have I Been Pwned dataset added on December 7, 2026.",
		"ShinyHunters claimed 275 million Instructure records. That is an unverified claim. Instructure confirmed names, email addresses, student ID numbers, and messages among users.",
		"Nestlé confirmed unauthorized access to employee, consumer, and partner data and published no headcount. Have I Been Pwned indexed over 1 million unique Nestlé emails. That is a dataset count.",
		"IKEA’s largest franchisee confirmed a breach at review provider Yotpo. Market notices differ, and no customer total was published.",
		"W3C confirmed an intrusion and treated hashed passwords, mailboxes, and member records as exposed. It published no headcount.",
		"USPS confirmed a cybersecurity incident and did not confirm data theft. The Cabal’s database claims, including at least 5,700 plaintext passwords, are unverified.",
		"The 120 million Nubank figure is an unverified record claim. Nubank said the leak claims are false and that the disclosed data does not belong to Nubank.",
		"Booking.com and Ticketmaster Brasil confirmed incidents and did not publish how many people were affected.",
		"Third-party tools, employee social engineering, a public validator flaw, and stolen reservation or contact data show up across the set. Unique credentials, passkeys, and a live person check limit what a leaked email or phone number can do next.",
	],
	sections: [
		{
			id: "comparison",
			heading: "Side-by-side 2026 comparison",
			html: "TABLE",
		},
		{
			id: "nestle",
			heading: "Nestlé: confirmed access, HIBP over 1 million emails, no company headcount",
			paragraphs: [
				`Nestlé said on 7 December 2026 that it was investigating indications of a cybersecurity incident. On 10 December it said it had identified unauthorized third-party access to some company data, including information on employees and certain consumer and partner data. It said the incident was contained and that business operations were unaffected. Nestlé has not published how many people were affected, has not named an attacker, and has not said how access began.`,
				`Have I Been Pwned added a Nestlé dataset on 20 December 2026. It said the data included over 1 million unique email addresses, plus names, job titles, phone numbers, employers, and geographic locations, and that The Cabal had published a copy of Nestlé’s Microsoft Entra ID directory. That is a HIBP dataset count. Nestlé has not confirmed it. A 21 December social post saying 1 million-plus accounts were exposed matches that dataset wording and is not a company census.`,
				`BleepingComputer reported that The Cabal claimed 987,400 Entra ID records and that Emperador claimed 51 GB and an $80 million ransom. Those figures are attacker claims. BleepingComputer said samples from both groups contained matching employee and guest records. Nestlé has not attributed the attack.`,
			],
			cta: { href: "/data-breach/nestle/", label: "Read the Nestlé dossier" },
		},
		{
			id: "ikea",
			heading: "IKEA: confirmed review-provider breach, no headcount",
			paragraphs: [
				`Ingka Group said Yotpo, a provider that supports customer ratings and product reviews on IKEA.com, notified its customers of a data security incident on 10 December 2026. Ingka issued a first statement on 16 December and confirmed a breach in the provider’s systems on 17 December. Cyber Security News reported that, as of 21 December, the company had not said how many customers were affected or published a complete country list.`,
				`IKEA Finland told Family members on 19 December that people who reviewed a product in 2024 or earlier may be affected. It listed the name or nickname used on the review, the email address, and information about the reviewed product, and said the provider confirmed that customer data was accessed and copied. IKEA Denmark’s site said information about IKEA Family members who reviewed a product in 2024 or earlier was accessed and downloaded.`,
				`Channel NewsAsia reported that IKEA Singapore listed first names and surname initials, email addresses, country, reviews, ratings, order numbers, and order dates, and said there was no indication that passwords or payment details were affected. That Singapore statement does not settle what was exposed in other markets. Spain is not confirmed in the sources used here. No source on this page publishes a total customer count.`,
			],
			cta: { href: "/data-breach/ikea/", label: "Read the IKEA dossier" },
		},
		{
			id: "w3c",
			heading: "W3C: confirmed intrusion, hashed passwords, no headcount",
			paragraphs: [
				`W3C said an attacker gained unauthorized access to part of its internal infrastructure on 19 and 20 December 2026. The organization detected the intrusion on 20 December and cut off access the same day. It said the attacker entered through a vulnerability in the Nu HTML Checker that powers the public HTML validator, then used SSH keys and system passwords found on those servers to reach other internal systems. The maintainers rated the flaw critical, CVSS 9.8, as GHSA-h42g-x9f9-rgvr. No CVE identifier was assigned.`,
				`W3C treats everything the attacker could read as exposed: hashed account passwords, member and participant records, some staff and board mailboxes, internal documents and support tickets, source code and configuration, and credentials used between its servers. It said passwords were not stored in plain text, but hashes can be attacked offline. It reset every W3C account password. It has not said how many accounts, mailboxes, or records were affected, and it has not named the attacker.`,
				`W3C said it found no evidence so far that payment details in mail had been misused, no evidence the attacker sent email from W3C systems, and that specifications and published documents were unchanged. The HTML validator and the other validators were taken offline. A fuller report is promised after the investigation.`,
			],
			cta: { href: "/data-breach/w3c/", label: "Read the W3C dossier" },
		},
		{
			id: "usps",
			heading: "USPS: confirmed incident, unverified database-theft claim",
			paragraphs: [
				`USPS said it is aware of a cybersecurity incident, investigated and contained the activity, and found no indication of a widespread attack on the Postal Service enterprise. Systems remained available for the holiday season. A USPS spokesperson did not answer whether data was stolen. Cyber Security News said officials had not confirmed that any data left the agency.`,
				`A group calling itself The Cabal listed USPS on 19 December 2026 and claimed stolen databases tied to PostalOne, customer business location ID numbers, an employee directory, corporate locations, postage transactions, check payments, and user credentials, including at least 5,700 plaintext passwords. Reuters reported that the group did not post samples and that Reuters had not verified the claim. Later reports conflict on whether a sample was posted or held for payment.`,
				`USPS has not published a headcount. The 5,700 password figure is an unverified claim, not a USPS confirmation. Until USPS or an independent review confirms a data class, those classes stay labeled as claims.`,
			],
			cta: { href: "/data-breach/usps/", label: "Read the USPS dossier" },
		},
		{
			id: "nubank",
			heading: "Nubank: unverified 120 million record claim, then a company denial",
			paragraphs: [
				`On 18 December 2026 Dark Web Informer posted that Nubank had allegedly suffered a breach involving 120 million records, with an actor asking $3,430. The post listed alleged classes including full names, CPF numbers, dates of birth, residential addresses, account balances, billing information, and transaction histories, and said samples appeared to contain PIX transactions. It also said the advertised figure counts database records, not necessarily 120 million customers, that authenticity and origin remain unknown, and that the claim was unverified.`,
				`On 19 December 2026 Nubank said the claims of a customer data leak are false and that the disclosed data does not belong to Nubank. Seu Dinheiro reported the same denial. No independent verification of the dataset has been published. This comparison does not treat 120 million as a confirmed customer count or as a confirmed Nubank breach.`,
			],
			cta: { href: "/data-breach/nubank/", label: "Read the Nubank dossier" },
		},
		{
			id: "doordash",
			heading: "DoorDash: 273.9 million emails in HIBP, no company headcount",
			paragraphs: [
				`DoorDash disclosed a data breach from an AI-powered cyberattack. The company said it discovered unauthorized activity in November 2026. Attackers probed its systems between October 22 and November 25, 2026. DoorDash has not said when access began, how long it lasted, or how many users were hit. It notified affected users and said it had no evidence the stolen information had been used to harm them. It also warned people to watch for targeted phishing.`,
				`Have I Been Pwned added the DoorDash (2026) dataset on December 7, 2026, with 273.9 million unique email addresses. HIBP lists email addresses, names, phone numbers, and physical addresses. A group calling itself The Cabal later claimed responsibility and published a sample of 6.9 million consumer rows, which it said formed part of a "300M+ row corpus." That corpus figure is an attacker claim. The 273.9 million figure is a HIBP dataset count. Neither number is a DoorDash-confirmed headcount.`,
				`DoorDash said the breach did not expose passwords, full bank account information, or payment card information. For Dashers, government-issued identification numbers and driver's license information were also not accessed. For a small subset of Dashers, exposed information may also include delivery counts, the date of the first delivery, and certain referral bonus amounts. DoorDash confirmed Dashers were affected and did not specify whether customers and merchants were also in the set.`,
			],
			cta: { href: "/data-breach/doordash/", label: "Read the DoorDash dossier" },
		},
		{
			id: "ticketmaster",
			heading: "Ticketmaster Brasil: 2025 buyers, third-party analytics tool, no headcount",
			paragraphs: [
				`Ticketmaster Brasil emailed customers who bought tickets in 2025 about a security incident tied to a third-party data-analysis tool. The register dates the notice to October 15, 2026. The Ticketing Business reported on October 20, 2026 that Ticketmaster Brasil had confirmed the breach and said it finished an investigation in September with outside cybersecurity experts.`,
				`Exposed data reported from the customer notice includes names, email addresses, CPF, phone numbers, purchase data, and the last four card digits. Ticketmaster Brasil said the ticket-sales platform and fan account systems were not affected, and that the incident did not involve full credit card numbers, bank account numbers, account credentials, or passwords. The company notified Brazil's data-protection authority, the ANPD.`,
				`Ticketmaster Brasil did not publish how many customers were affected. There is no confirmed count, no HIBP dataset count on this page, and no attacker figure to substitute. The 2024 Live Nation / Ticketmaster incident is a separate event. Hackers claimed 560 million customers in 2024. Live Nation did not confirm that number, and it is not a 2026 Brasil headcount.`,
			],
			cta: { href: "/data-breach/ticketmaster/", label: "Read the Ticketmaster dossier" },
		},
		{
			id: "carnival",
			heading: "Carnival Corporation: 5,995,277 customers notified",
			paragraphs: [
				`Carnival Corporation said that on April 14, 2026 its IT security team identified unauthorized activity involving an employee's account. An unauthorized actor used social engineering to deceive an employee and gain access to a limited portion of the IT system. On April 22, 2026 the company first determined that the actor had copied personal information. Notification letters went out starting May 27, 2026. The HumanAuthn register dates the public notice to May 28, 2026.`,
				`BleepingComputer reported that Carnival started notifying 5,995,277 customers. The register lists the same figure, with BleepingComputer's "nearly 6 million" wording and BreachTally as the source of the exact count. That 5,995,277 figure is a reported notification count. It is the only confirmed-style headcount among these ten 2026 incidents.`,
				`Carnival's notice listed name, address, email address, phone number, date of birth, and government-issued identification numbers such as a driver's license or passport. Have I Been Pwned analyzed data leaked by the extortion gang and listed names, dates of birth, email addresses, genders, geographic locations, and loyalty-program details, including Holland America's Mariner Society. ShinyHunters claimed the April breach and said it stole documents with over 8.7 million records. Carnival had not attributed the attack when BleepingComputer published. The 8.7 million figure is an unverified claim. U.S. individuals were offered two years of TransUnion credit monitoring.`,
			],
			cta: { href: "/data-breach/carnival/", label: "Read the Carnival dossier" },
		},
		{
			id: "booking",
			heading: "Booking.com: reservation data stolen, headcount not published",
			paragraphs: [
				`Booking.com emailed users in April 2026 about unauthorized access to data linked to their reservations. The register dates the notice to April 13, 2026, including Spanish users. elDiario.es reported that the company confirmed names, email addresses, phone numbers, and any detail the customer had shared directly with the accommodation.`,
				`A first notice told some recipients that physical addresses had also leaked. Booking.com later told elDiario.es that this was a wording error and that addresses were not affected. After detecting suspicious activity, Booking.com updated PIN numbers on affected reservations and told customers to watch for suspicious email, calls, or WhatsApp messages. The company said it never asks for card data or bank transfers outside its official payment channels.`,
				`Booking.com has not said how many people were affected. elDiario.es asked for the headcount and the access path. The company did not answer those questions. The reported risk after this incident is follow-on fraud: messages that cite a real stay and push the guest to pay or hand over card data. Treat any unexpected payment request as hostile until you confirm it inside the Booking.com app or site.`,
			],
			cta: { href: "/data-breach/booking-com/", label: "Read the Booking.com dossier" },
		},
		{
			id: "instructure",
			heading: "Instructure (Canvas): confirmed theft, 275 million is a ShinyHunters claim",
			paragraphs: [
				`Instructure disclosed a cybersecurity incident on May 1, 2026, then said on May 2 that user personal information was exposed. The register dates the incident to May 3, 2026. Instructure said the information involved so far consisted of identifying information of users at affected institutions, such as names, email addresses, and student ID numbers, as well as messages among users. It said it had found no evidence that passwords, dates of birth, government identifiers, or financial information were involved.`,
				`ShinyHunters listed Instructure on its leak site and claimed nearly 9,000 schools and 275 million individuals, including students, teachers, and staff, plus billions of private messages. The same reporting also cited a threat-actor figure of over 240 million records. TechCrunch reported that a ShinyHunters member said the stolen data held 231 million unique emails. BleepingComputer and TechCrunch could not independently confirm the school list or the headcount. Those numbers are unverified claims, not an Instructure-confirmed figure.`,
				`Inside Higher Ed reported on May 11, 2026 that Instructure paid a ransom. The magazine wrote that Instructure's update described compromised data of some 275 million users across more than 8,800 institutions, and that the company said it received shred logs. Instructure did not disclose the payment amount. A ransom payment and shred logs do not turn an attacker-originated headcount into a verified census, and they do not prove the data was destroyed. Canvas was disrupted twice in that stretch, including during final exams.`,
			],
			cta: { href: "/data-breach/instructure/", label: "Read the Instructure dossier" },
		},
		{
			id: "countries",
			heading: "Country roundups in this cluster",
			paragraphs: [
				`The ten-company comparison above is the hub. Each country page below uses the HumanAuthn register, already-cited sources, and Have I Been Pwned datasets already mapped on the globe. Figures stay labeled. A 2026 register date is not treated as proof that the underlying incident happened in 2026.`,
				`Open the country page, then the country register when one exists: <a href="/blog/biggest-data-breaches-of-2026-in-colombia/">Colombia</a> (<a href="/data-breaches/colombia/">register</a>), <a href="/blog/biggest-data-breaches-of-2026-in-peru/">Peru</a> (<a href="/data-breaches/peru/">register</a>), <a href="/blog/biggest-data-breaches-of-2026-in-spain/">Spain</a> (<a href="/data-breaches/spain/">register</a>), <a href="/blog/biggest-data-breaches-of-2026-in-mexico/">Mexico</a> (<a href="/data-breaches/mexico/">register</a>), <a href="/blog/biggest-data-breaches-of-2026-in-brazil/">Brazil</a> (<a href="/data-breaches/brazil/">register</a>), <a href="/blog/biggest-data-breaches-of-2026-in-usa/">the USA</a> (<a href="/data-breaches/usa/">register</a>), and <a href="/blog/biggest-data-breaches-of-2026-in-uk/">the UK</a> (<a href="/data-breaches/uk/">register</a>). <a href="/blog/biggest-data-breaches-of-2026-in-canada/">Canada</a> covers the 2026 Have I Been Pwned datasets for that country. <a href="/blog/biggest-data-breaches-of-2026-in-australia/">Australia</a> covers Woolworths, Australia Post, Quest, Origin, and the other notable 2026 incidents.`,
			],
		},
		{
			id: "patterns",
			heading: "Key 2026 patterns and practical takeaways",
			paragraphs: [
				`Several of these ten incidents run through a party or a public service other than the customer-facing login. Ticketmaster Brasil tied its notice to a third-party data-analysis tool and said the ticket-sales platform was not the affected system. IKEA’s confirmed breach sat in Yotpo, the provider that held review data. Carnival described social engineering of an employee. W3C said a public HTML validator flaw opened a path into internal systems. DoorDash's 2022 incident was vendor phishing; the 2026 case is an AI-assisted attack on DoorDash systems, with HIBP later indexing a huge email set. A vendor, employee, or public-service path still dumps contact data into the same phishing economy.`,
				`Hospitality and travel notices create a second incident after the first. Booking.com warned that criminals impersonate the property or the platform and push guests to pay outside official channels. Carnival's exposed government IDs and dates of birth raise identity-theft risk beyond a password reset. Ticketmaster Brasil's CPF exposure does the same in Brazil. After a leak like this, a message that knows your stay, your cruise, or your ticket purchase is not proof that the sender is the company.`,
				`Mass email collections feed credential stuffing wherever people reused a password. DoorDash said passwords were not in the 2026 set. That does not protect a reused password on another site that already leaked. Check the address on Have I Been Pwned, replace reused passwords with unique ones, and turn on phishing-resistant MFA. A password manager such as <a href="https://zelf.world/password-manager" target="_blank" rel="noopener sponsored">Zelf Secur</a> is one way to keep those unique credentials. Passkeys remove the reusable secret. A live 1:1 face check on login, recovery, and high-risk actions stops a stolen name, email, or phone number from standing in for the account holder.`,
				`Use the <a href="/data-breaches/">Data Breaches register</a> for the cited rows, country lists, and sources. Use each company dossier for the incident timeline. Do not add 273.9 million HIBP emails to over 1 million HIBP Nestlé emails to 5,995,277 Carnival notices to 275 million claimed Instructure records to 120 million claimed Nubank records. Those figures count different things, and the Nubank figure is an unverified claim that Nubank denied.`,
			],
		},
	],
	faq: [
		{
			id: "faq-biggest",
			question: "Which 2026 breach on this list is the largest?",
			answer:
				"It depends on the label. Carnival has the only reported notification count here: 5,995,277 customers. DoorDash has the largest HIBP dataset count: 273.9 million unique emails, with no company headcount. ShinyHunters claimed 275 million Instructure records. That claim is unverified. A post claimed 120 million Nubank records; Nubank said the claim is false. Nestlé, IKEA, W3C, USPS, Booking.com, and Ticketmaster Brasil published no company count. Have I Been Pwned indexed over 1 million unique Nestlé emails. That is a dataset count, not a Nestlé confirmation.",
		},
		{
			id: "faq-hibp",
			question: "Does a Have I Been Pwned match mean the company confirmed my account?",
			answer:
				"No. A match means the address appears in the dataset HIBP indexed. For DoorDash (2026), HIBP lists 273.9 million unique emails added on December 7, 2026. DoorDash said it notified affected users and did not publish a headcount. Search the email you used, and read the company notice for the data classes.",
		},
		{
			id: "faq-instructure",
			question: "Did Instructure confirm that 275 million people were affected?",
			answer:
				"ShinyHunters claimed 275 million individuals. Instructure confirmed that names, email addresses, student ID numbers, and messages among users were involved, and said it had found no evidence that passwords, dates of birth, government identifiers, or financial information were involved. Treat 275 million as an unverified claim unless Instructure publishes its own census.",
		},
		{
			id: "faq-check",
			question: "How can I check whether I was exposed in these 2026 incidents?",
			answer:
				"Search your email on Have I Been Pwned, including the DoorDash (2026) entry. Watch for the company's own notice. Booking.com and Ticketmaster Brasil emailed affected users. Carnival sent notification letters from May 27, 2026. If a notice cites a reservation, ticket purchase, or cruise, confirm any follow-up request inside the official app or site.",
		},
		{
			id: "faq-next",
			question: "What should I do after one of these contact-data leaks?",
			answer:
				"Assume phishing will use the leaked details. Do not pay or share card data from an unexpected email, SMS, or WhatsApp message. Replace reused passwords, prefer a passkey where the service offers one, and keep unique credentials in a password manager. For Carnival notices, consider the credit-monitoring offer and watch identity documents.",
		},
	],
	sources: [
		{ href: "https://haveibeenpwned.com/Breach/DoorDash2026", label: "Have I Been Pwned: DoorDash (2026)" },
		{
			href: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/",
			label: "BleepingComputer: DoorDash discloses data breach caused by AI-powered cyberattack",
		},
		{
			href: "https://olhardigital.com.br/2026/10/15/seguranca/vazamento-expoe-dados-de-clientes-da-ticketmaster-no-brasil/",
			label: "Olhar Digital: Ticketmaster Brasil customer data leak",
		},
		{
			href: "https://www.theticketingbusiness.com/2026/10/ticketmaster-brazil-confirms-customer-data-breach/",
			label: "The Ticketing Business: Ticketmaster Brazil confirms customer data breach",
		},
		{
			href: "https://www.prnewswire.com/news-releases/carnival-corporation-notice-of-data-breach-302783524.html",
			label: "Carnival Corporation Notice of Data Breach (PR Newswire, May 27, 2026)",
		},
		{
			href: "https://www.bleepingcomputer.com/news/security/carnival-cruise-confirms-data-breach-affecting-nearly-6-million-people/",
			label: "BleepingComputer: Carnival Cruise confirms data breach affecting nearly 6 million people",
		},
		{
			href: "https://www.eldiario.es/tecnologia/booking-alerta-robo-datos-reservas-alerta-posibles-estafas_1_13137776.html",
			label: "elDiario.es: Booking notifies reservation data theft",
		},
		{
			href: "https://www.bleepingcomputer.com/news/security/instructure-confirms-data-breach-shinyhunters-claims-attack/",
			label: "BleepingComputer: Instructure confirms data breach, ShinyHunters claims attack",
		},
		{
			href: "https://techcrunch.com/2026/05/05/hackers-steal-students-data-during-breach-at-education-tech-giant-instructure/",
			label: "TechCrunch: Hackers steal students' data during breach at Instructure",
		},
		{
			href: "https://www.insidehighered.com/news/tech-innovation/administrative-tech/2026/05/11/instructure-pays-ransom-canvas-hackers",
			label: "Inside Higher Ed: Instructure pays ransom to Canvas hackers",
		},
		{
			href: "https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/",
			label: "W3C: Security incident of 19–20 December 2026",
		},
		{
			href: "https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html",
			label: "The Hacker News: Hacker breaches W3C via critical HTML validator flaw",
		},
		{
			href: "https://cybersecuritynews.com/usps-cyberattack-data-breach/",
			label: "Cyber Security News: USPS investigating cyberattack after hackers claimed stolen databases",
		},
		{
			href: "https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/",
			label: "BleepingComputer: USPS confirms cyberattack after The Cabal claims data theft",
		},
		{
			href: "https://x.com/DarkWebInformer/status/2133977867386065114",
			label: "Dark Web Informer: alleged Nubank dataset claim",
		},
		{
			href: "https://nu.com/en/newsroom/company/nubank-says-claims-of-a-customer-data-leak-are-false",
			label: "Nubank: claims of a customer data leak are false",
		},
		{
			href: "https://cybersecuritynews.com/ikea-customer-data-breach/",
			label: "Cyber Security News: IKEA customer data breach at review partner Yotpo",
		},
		{
			href: "https://www.ingka.com/newsroom/corporate-statements/third-party-data-security-incident-yotpo/",
			label: "Ingka Group: third-party data security incident at Yotpo",
		},
		{
			href: "https://www.ikea.com/fi/en/customer-service/personal-data-breach-involving-a-service-provider-managing-ikea-product-reviews-pubac5a45e0/",
			label: "IKEA Finland: personal data breach involving a review provider",
		},
		{
			href: "https://www.channelnewsasia.com/singapore/ikea-singapore-customer-data-exposed-data-breach-yotpo-6727826",
			label: "CNA: Ikea Singapore customer data exposed in Yotpo breach",
		},
		{
			href: "https://haveibeenpwned.com/Breach/Nestle",
			label: "Have I Been Pwned: Nestlé",
		},
		{
			href: "https://www.bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data/",
			label: "BleepingComputer: Nestlé confirms cyberattack impacting customer and partner data",
		},
		{
			href: "https://www.securityweek.com/1-million-email-addresses-exposed-in-nestle-data-breach/",
			label: "SecurityWeek: 1 million email addresses exposed in Nestlé data breach",
		},
	],
	rows: [
		{
			company: "Nestlé",
			date: "Confirmed 10 December 2026; HIBP added 20 December 2026",
			scope: "Over 1 million unique emails in HIBP",
			badge: "hibp",
			what: "Nestlé confirmed unauthorized access to employee, consumer, and partner data and published no headcount. HIBP listed names, job titles, phone numbers, employers, and locations.",
			href: "/data-breach/nestle/",
		},
		{
			company: "IKEA",
			date: "Yotpo notice 10 December 2026; Ingka confirmation 17 December 2026",
			scope: "Headcount not published",
			badge: "none",
			what: "Confirmed breach at review provider Yotpo. Finland listed name or nickname, email, and reviewed-product details for reviews from 2024 or earlier. Singapore reported order numbers and dates. No total count.",
			href: "/data-breach/ikea/",
		},
		{
			company: "W3C",
			date: "Intrusion 19–20 December 2026; W3C report 21 December 2026",
			scope: "Headcount not published",
			badge: "none",
			what: "Confirmed intrusion through the public HTML validator. Hashed account passwords, member records, some staff and board mailboxes, internal documents, source code, and server credentials treated as exposed.",
			href: "/data-breach/w3c/",
		},
		{
			company: "USPS",
			date: "Claim 19 December 2026; USPS statements 21–22 December 2026",
			scope: "At least 5,700 plaintext passwords claimed",
			badge: "claim",
			what: "USPS confirmed a contained cybersecurity incident and did not confirm data theft. The Cabal claimed PostalOne-related records, directories, postage and check payments, and plaintext passwords.",
			href: "/data-breach/usps/",
		},
		{
			company: "Nubank",
			date: "Claim 18 December 2026; Nubank denial 19 December 2026",
			scope: "120 million records claimed",
			badge: "claim",
			what: "Unverified sale claim listing names, CPF, dates of birth, addresses, balances, billing, and transaction histories. Nubank said the claims are false and that the data does not belong to Nubank.",
			href: "/data-breach/nubank/",
		},
		{
			company: "DoorDash",
			date: "Oct 22 to Nov 25, 2026 probe; disclosed November 2026; HIBP added Dec 7, 2026",
			scope: "273.9 million unique emails",
			badge: "hibp",
			what: "AI-powered cyberattack. Names, emails, phones, delivery addresses, drop-off locations. DoorDash said passwords, full bank data, and payment cards were not exposed.",
			href: "/data-breach/doordash/",
		},
		{
			company: "Ticketmaster / Ticketmaster Brasil",
			date: "October 2026 notice; register date October 15, 2026",
			scope: "Headcount not published",
			badge: "none",
			what: "Third-party data-analysis tool. Names, emails, CPF, purchase data, last 4 card digits. Passwords and full card numbers not involved, per Ticketmaster Brasil.",
			href: "/data-breach/ticketmaster/",
		},
		{
			company: "Carnival Corporation",
			date: "April 2026 incident; notifications from May 27, 2026",
			scope: "5,995,277 customers notified",
			badge: "confirmed",
			what: "Social engineering of an employee. Name, address, email, phone, date of birth, government ID. HIBP also listed gender and loyalty-program details.",
			href: "/data-breach/carnival/",
		},
		{
			company: "Booking.com",
			date: "April 2026 notice; register date April 13, 2026",
			scope: "Headcount not published",
			badge: "none",
			what: "Unauthorized access to reservation-linked data. Names, emails, phones, details shared with the accommodation. Booking.com later said physical addresses were not affected.",
			href: "/data-breach/booking-com/",
		},
		{
			company: "Instructure (Canvas)",
			date: "Disclosed May 1 to 3, 2026; ransom reported May 11, 2026",
			scope: "275 million records claimed by ShinyHunters",
			badge: "claim",
			what: "Confirmed theft of names, emails, student ID numbers, and messages among users. No evidence passwords, dates of birth, government IDs, or financial data were involved.",
			href: "/data-breach/instructure/",
		},
	],
};
