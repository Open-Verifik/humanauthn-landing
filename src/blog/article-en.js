/** English body for Biggest Data Breaches of 2026. */

export const articleEn = {
	intro: [
		`Five companies in the HumanAuthn <a href="/data-breaches/">Data Breaches</a> register had 2026 incidents: DoorDash, Ticketmaster Brasil, Carnival Corporation, Booking.com, and Instructure, the company behind Canvas. The published numbers do not measure the same thing. Carnival started notifying 5,995,277 customers. Have I Been Pwned indexed 273.9 million unique DoorDash email addresses. ShinyHunters claimed 275 million Instructure records. Booking.com and Ticketmaster Brasil published no headcount.`,
		`A ranking that treats those figures as interchangeable is wrong. A company or regulator notification count, a HIBP dataset count, an attacker claim, and a missing headcount answer different questions. This comparison keeps the labels on every figure, then walks each incident with the dates and data classes the sources actually support.`,
	],
	takeaways: [
		"Carnival is the only one of these five with a reported customer-notification count: 5,995,277, as reported when letters went out from May 27, 2026.",
		"DoorDash has not confirmed a 2026 headcount. The 273.9 million figure is the unique-email count in the Have I Been Pwned dataset added on December 7, 2026.",
		"ShinyHunters claimed 275 million Instructure records. That is an unverified claim. Instructure confirmed names, email addresses, student ID numbers, and messages among users.",
		"Booking.com and Ticketmaster Brasil confirmed incidents and did not publish how many people were affected.",
		"Third-party tools, employee social engineering, and stolen reservation or contact data show up across the set. Unique credentials, passkeys, and a live person check limit what a leaked email or phone number can do next.",
	],
	sections: [
		{
			id: "comparison",
			heading: "Side-by-side 2026 comparison",
			html: "TABLE",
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
				`BleepingComputer reported that Carnival started notifying 5,995,277 customers. The register lists the same figure, with BleepingComputer's "nearly 6 million" wording and BreachTally as the source of the exact count. That 5,995,277 figure is a reported notification count. It is the only confirmed-style headcount among these five 2026 incidents.`,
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
			id: "patterns",
			heading: "Key 2026 patterns and practical takeaways",
			paragraphs: [
				`Three of these five incidents run through a party other than the customer-facing login. Ticketmaster Brasil tied its notice to a third-party data-analysis tool and said the ticket-sales platform was not the affected system. Carnival described social engineering of an employee. DoorDash's 2022 incident was vendor phishing; the 2026 case is an AI-assisted attack on DoorDash systems, with HIBP later indexing a huge email set. A vendor or employee path still dumps customer contact data into the same phishing economy.`,
				`Hospitality and travel notices create a second incident after the first. Booking.com warned that criminals impersonate the property or the platform and push guests to pay outside official channels. Carnival's exposed government IDs and dates of birth raise identity-theft risk beyond a password reset. Ticketmaster Brasil's CPF exposure does the same in Brazil. After a leak like this, a message that knows your stay, your cruise, or your ticket purchase is not proof that the sender is the company.`,
				`Mass email collections feed credential stuffing wherever people reused a password. DoorDash said passwords were not in the 2026 set. That does not protect a reused password on another site that already leaked. Check the address on Have I Been Pwned, replace reused passwords with unique ones, and turn on phishing-resistant MFA. A password manager such as <a href="https://zelf.world/password-manager" target="_blank" rel="noopener sponsored">Zelf Secur</a> is one way to keep those unique credentials. Passkeys remove the reusable secret. A live 1:1 face check on login, recovery, and high-risk actions stops a stolen name, email, or phone number from standing in for the account holder.`,
				`Use the <a href="/data-breaches/">Data Breaches register</a> for the cited rows, country lists, and sources. Use each company dossier for the incident timeline. Do not add 273.9 million HIBP emails to 5,995,277 Carnival notices to 275 million claimed Instructure records. Those figures count different things.`,
			],
		},
	],
	faq: [
		{
			id: "faq-biggest",
			question: "Which 2026 breach on this list is the largest?",
			answer:
				"It depends on the label. Carnival has the only reported notification count here: 5,995,277 customers. DoorDash has the largest HIBP dataset count: 273.9 million unique emails, with no company headcount. ShinyHunters claimed 275 million Instructure records. That claim is unverified. Booking.com and Ticketmaster Brasil published no count.",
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
	],
	rows: [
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
