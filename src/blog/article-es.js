/** Spanish body for Las mayores brechas de datos de 2026. */

export const articleEs = {
	intro: [
		`Cinco empresas del registro de <a href="/es/brechas/">brechas de datos</a> de HumanAuthn tuvieron incidentes en 2026: DoorDash, Ticketmaster Brasil, Carnival Corporation, Booking.com e Instructure, la empresa detrás de Canvas. Las cifras publicadas no miden lo mismo. Carnival empezó a notificar a 5.995.277 clientes. Have I Been Pwned indexó 273,9 millones de correos únicos de DoorDash. ShinyHunters afirmó 275 millones de registros de Instructure. Booking.com y Ticketmaster Brasil no publicaron el número de afectados.`,
		`Un ranking que trate esas cifras como intercambiables es incorrecto. Un recuento de notificación de la empresa o del regulador, un recuento de un conjunto de HIBP, una afirmación de un atacante y un recuento ausente responden preguntas distintas. Esta comparación deja la etiqueta en cada cifra y recorre cada incidente con las fechas y clases de datos que las fuentes sí sostienen.`,
	],
	takeaways: [
		"Carnival es la única de estas cinco con un recuento de notificación a clientes: 5.995.277, según se informó cuando salieron las cartas desde el 27 de mayo de 2026.",
		"DoorDash no ha confirmado el número de afectados en 2026. La cifra de 273,9 millones es el recuento de correos únicos del conjunto de Have I Been Pwned añadido el 7 de diciembre de 2026.",
		"ShinyHunters afirmó 275 millones de registros de Instructure. Es una afirmación no verificada. Instructure confirmó nombres, correos, números de identificación estudiantil y mensajes entre usuarios.",
		"Booking.com y Ticketmaster Brasil confirmaron incidentes y no publicaron cuántas personas resultaron afectadas.",
		"Herramientas de terceros, ingeniería social contra empleados y datos de reserva o contacto robados aparecen en el conjunto. Credenciales únicas, passkeys y una comprobación en vivo de la persona limitan lo que puede hacer después un correo o un teléfono filtrado.",
	],
	sections: [
		{
			id: "comparacion",
			heading: "Comparación lado a lado de 2026",
			html: "TABLE",
		},
		{
			id: "doordash",
			heading: "DoorDash: 273,9 millones de correos en HIBP, sin recuento de la empresa",
			paragraphs: [
				`DoorDash reveló una filtración de datos por un ciberataque impulsado por IA. La empresa dijo que detectó actividad no autorizada en noviembre de 2026. Los atacantes sondearon sus sistemas entre el 22 de octubre y el 25 de noviembre de 2026. DoorDash no ha dicho cuándo empezó el acceso, cuánto duró ni cuántos usuarios resultaron afectados. Notificó a los usuarios afectados y dijo que no tenía pruebas de que la información robada se hubiera usado para dañarlos. También pidió vigilar el phishing dirigido.`,
				`Have I Been Pwned añadió el conjunto DoorDash (2026) el 7 de diciembre de 2026, con 273,9 millones de correos únicos. HIBP lista correos, nombres, teléfonos y direcciones físicas. Un grupo que se hace llamar The Cabal reivindicó después el ataque y publicó una muestra de 6,9 millones de filas de consumidores, que dijo formaban parte de un corpus de más de 300 millones de filas. Esa cifra del corpus es una afirmación del atacante. Los 273,9 millones son el recuento del conjunto de HIBP. Ninguna de las dos cifras es un recuento confirmado por DoorDash.`,
				`DoorDash dijo que la brecha no expuso contraseñas, información bancaria completa ni datos de tarjetas de pago. En el caso de los Dashers, tampoco se accedió a números de identificación oficial ni a datos de licencia de conducir. Para un subconjunto pequeño de Dashers, la información expuesta también puede incluir recuentos de entregas, la fecha de la primera entrega y ciertos montos de bonos por referidos. DoorDash confirmó que los Dashers se vieron afectados y no precisó si clientes y comercios también estaban en el conjunto.`,
			],
			cta: { href: "/es/brechas/doordash/", label: "Leer el dossier de DoorDash" },
		},
		{
			id: "ticketmaster",
			heading: "Ticketmaster Brasil: compradores de 2025, herramienta de análisis de un tercero, sin recuento",
			paragraphs: [
				`Ticketmaster Brasil envió un correo a clientes que compraron entradas en 2025 por un incidente ligado a una herramienta de análisis de datos de terceros. El registro fecha el aviso el 15 de octubre de 2026. The Ticketing Business informó el 20 de octubre de 2026 que Ticketmaster Brasil había confirmado la brecha y que cerró una investigación en septiembre con expertos externos.`,
				`Los datos expuestos según el aviso a clientes incluyen nombres, correos, CPF, teléfonos, datos de compra y los últimos cuatro dígitos de la tarjeta. Ticketmaster Brasil dijo que la plataforma de venta de entradas y los sistemas de cuentas de los fans no se vieron afectados, y que el incidente no implicó números completos de tarjeta, números de cuenta bancaria, credenciales de cuenta ni contraseñas. La empresa notificó a la autoridad brasileña de protección de datos, la ANPD.`,
				`Ticketmaster Brasil no publicó cuántos clientes resultaron afectados. No hay un recuento confirmado, ni un recuento de conjunto de HIBP en esta página, ni una cifra de atacante que se pueda usar en su lugar. El incidente de Live Nation / Ticketmaster de 2024 es un hecho distinto. Unos atacantes afirmaron 560 millones de clientes en 2024. Live Nation no confirmó esa cifra, y no es un recuento de Brasil en 2026.`,
			],
			cta: { href: "/es/brechas/ticketmaster/", label: "Leer el dossier de Ticketmaster" },
		},
		{
			id: "carnival",
			heading: "Carnival Corporation: 5.995.277 clientes notificados",
			paragraphs: [
				`Carnival Corporation dijo que el 14 de abril de 2026 su equipo de seguridad identificó actividad no autorizada en la cuenta de un empleado. Un actor no autorizado usó ingeniería social para engañar a un empleado y acceder a una parte limitada del sistema de TI. El 22 de abril de 2026 la empresa determinó por primera vez que el actor había copiado información personal. Las cartas de notificación salieron a partir del 27 de mayo de 2026. El registro de HumanAuthn fecha el aviso público el 28 de mayo de 2026.`,
				`BleepingComputer informó que Carnival empezó a notificar a 5.995.277 clientes. El registro lista la misma cifra, con la formulación de BleepingComputer de casi 6 millones y BreachTally como fuente del recuento exacto. Esa cifra de 5.995.277 es un recuento de notificación reportado. Es el único recuento de este tipo entre estos cinco incidentes de 2026.`,
				`El aviso de Carnival listó nombre, dirección, correo, teléfono, fecha de nacimiento y números de identificación oficial, como licencia de conducir o pasaporte. Have I Been Pwned analizó datos filtrados por el grupo de extorsión y listó nombres, fechas de nacimiento, correos, género, ubicaciones geográficas y datos del programa de fidelidad, incluido Mariner Society de Holland America. ShinyHunters reivindicó la brecha de abril y dijo haber robado documentos con más de 8,7 millones de registros. Carnival no había atribuido el ataque cuando publicó BleepingComputer. La cifra de 8,7 millones es una afirmación no verificada. A las personas en EE. UU. se les ofrecieron dos años de monitoreo de crédito con TransUnion.`,
			],
			cta: { href: "/es/brechas/carnival/", label: "Leer el dossier de Carnival" },
		},
		{
			id: "booking",
			heading: "Booking.com: datos de reservas robados, recuento no publicado",
			paragraphs: [
				`Booking.com avisó por correo en abril de 2026 de un acceso no autorizado a datos vinculados a reservas. El registro fecha el aviso el 13 de abril de 2026, también para usuarios en España. elDiario.es informó que la empresa confirmó nombres, correos, teléfonos y cualquier detalle que el cliente hubiera compartido directamente con el alojamiento.`,
				`Un primer aviso dijo a algunos destinatarios que también se habían filtrado direcciones físicas. Booking.com explicó después a elDiario.es que se trataba de un error de redacción y que las direcciones no se vieron afectadas. Tras detectar actividad sospechosa, Booking.com actualizó los PIN de las reservas afectadas y pidió vigilar correos, llamadas o mensajes de WhatsApp sospechosos. La empresa dijo que nunca pide datos de tarjeta ni transferencias fuera de sus canales oficiales de pago.`,
				`Booking.com no ha dicho cuántas personas resultaron afectadas. elDiario.es preguntó por el recuento y por la vía de acceso. La empresa no contestó esas preguntas. El riesgo posterior es el fraude: mensajes que citan una estancia real y empujan al huésped a pagar o entregar datos de tarjeta. Trata cualquier petición de pago inesperada como hostil hasta confirmarla dentro de la app o el sitio de Booking.com.`,
			],
			cta: { href: "/es/brechas/booking-com/", label: "Leer el dossier de Booking.com" },
		},
		{
			id: "instructure",
			heading: "Instructure (Canvas): robo confirmado; 275 millones es una afirmación de ShinyHunters",
			paragraphs: [
				`Instructure reveló un incidente de ciberseguridad el 1 de mayo de 2026 y el 2 de mayo dijo que se había expuesto información personal de usuarios. El registro fecha el incidente el 3 de mayo de 2026. Instructure dijo que la información implicada hasta entonces consistía en datos identificativos de usuarios de instituciones afectadas, como nombres, correos y números de identificación estudiantil, además de mensajes entre usuarios. Dijo que no había encontrado pruebas de que se hubieran visto implicados contraseñas, fechas de nacimiento, identificadores oficiales o información financiera.`,
				`ShinyHunters listó a Instructure en su sitio de filtraciones y afirmó casi 9.000 escuelas y 275 millones de personas, entre estudiantes, docentes y personal, además de miles de millones de mensajes privados. La misma cobertura también citó una cifra del atacante de más de 240 millones de registros. TechCrunch informó que un miembro de ShinyHunters dijo que los datos robados tenían 231 millones de correos únicos. BleepingComputer y TechCrunch no pudieron confirmar de forma independiente la lista de escuelas ni el recuento. Esas cifras son afirmaciones no verificadas, no un recuento confirmado por Instructure.`,
				`Inside Higher Ed informó el 11 de mayo de 2026 que Instructure pagó un rescate. La revista escribió que la actualización de Instructure describía datos comprometidos de unos 275 millones de usuarios en más de 8.800 instituciones, y que la empresa dijo haber recibido registros de destrucción. Instructure no reveló el importe. Un pago de rescate y unos registros de destrucción no convierten un recuento originado en el atacante en un censo verificado, y no prueban que los datos se destruyeran. Canvas se interrumpió dos veces en ese periodo, también durante exámenes finales.`,
			],
			cta: { href: "/es/brechas/instructure/", label: "Leer el dossier de Instructure" },
		},
		{
			id: "patrones",
			heading: "Patrones clave de 2026 y conclusiones prácticas",
			paragraphs: [
				`Tres de estos cinco incidentes pasan por un tercero distinto del inicio de sesión que ve el cliente. Ticketmaster Brasil ligó su aviso a una herramienta de análisis de datos de terceros y dijo que la plataforma de venta no era el sistema afectado. Carnival describió ingeniería social contra un empleado. El incidente de DoorDash de 2022 fue phishing a un proveedor; el caso de 2026 es un ataque asistido por IA a sistemas de DoorDash, y HIBP indexó después un conjunto enorme de correos. Un camino de proveedor o de empleado sigue volcando datos de contacto de clientes en la misma economía del phishing.`,
				`Los avisos de hostelería y viajes crean un segundo incidente después del primero. Booking.com advirtió que los delincuentes se hacen pasar por el alojamiento o por la plataforma y empujan a los huéspedes a pagar fuera de los canales oficiales. Los documentos oficiales y las fechas de nacimiento expuestos en Carnival elevan el riesgo de robo de identidad más allá de un cambio de contraseña. La exposición del CPF en Ticketmaster Brasil hace lo mismo en Brasil. Tras una filtración así, un mensaje que conoce tu estancia, tu crucero o tu compra de entradas no prueba que el remitente sea la empresa.`,
				`Las colecciones masivas de correos alimentan el relleno de credenciales allí donde alguien reutilizó una contraseña. DoorDash dijo que las contraseñas no estaban en el conjunto de 2026. Eso no protege una contraseña reutilizada en otro sitio que ya se filtró. Busca la dirección en Have I Been Pwned, sustituye las contraseñas reutilizadas por otras únicas y activa MFA resistente al phishing. Un gestor como <a href="https://zelf.world/password-manager" target="_blank" rel="noopener sponsored">Zelf Secur</a> es una forma de guardar esas credenciales únicas. Las passkeys eliminan el secreto reutilizable. Una verificación facial 1:1 en vivo en el acceso, la recuperación y las acciones de alto riesgo impide que un nombre, correo o teléfono robado sustituya al titular de la cuenta.`,
				`Usa el <a href="/es/brechas/">registro de brechas</a> para las filas citadas, las listas por país y las fuentes. Usa cada dossier de empresa para la cronología. No sumes 273,9 millones de correos de HIBP con 5.995.277 avisos de Carnival y 275 millones de registros afirmados de Instructure. Esas cifras cuentan cosas distintas.`,
			],
		},
	],
	faq: [
		{
			id: "faq-mayor",
			question: "¿Cuál es la mayor brecha de 2026 de esta lista?",
			answer:
				"Depende de la etiqueta. Carnival tiene el único recuento de notificación reportado aquí: 5.995.277 clientes. DoorDash tiene el mayor recuento de conjunto de HIBP: 273,9 millones de correos únicos, sin recuento de la empresa. ShinyHunters afirmó 275 millones de registros de Instructure. Esa afirmación no está verificada. Booking.com y Ticketmaster Brasil no publicaron un recuento.",
		},
		{
			id: "faq-hibp",
			question: "¿Una coincidencia en Have I Been Pwned significa que la empresa confirmó mi cuenta?",
			answer:
				"No. Una coincidencia significa que la dirección aparece en el conjunto que indexó HIBP. En DoorDash (2026), HIBP lista 273,9 millones de correos únicos añadidos el 7 de diciembre de 2026. DoorDash dijo que notificó a los usuarios afectados y no publicó un recuento. Busca el correo que usaste y lee el aviso de la empresa para las clases de datos.",
		},
		{
			id: "faq-instructure",
			question: "¿Instructure confirmó que 275 millones de personas se vieron afectadas?",
			answer:
				"ShinyHunters afirmó 275 millones de personas. Instructure confirmó que se vieron implicados nombres, correos, números de identificación estudiantil y mensajes entre usuarios, y dijo que no había encontrado pruebas de contraseñas, fechas de nacimiento, identificadores oficiales o información financiera. Trata 275 millones como una afirmación no verificada salvo que Instructure publique su propio censo.",
		},
		{
			id: "faq-comprobar",
			question: "¿Cómo puedo comprobar si me expusieron en estos incidentes de 2026?",
			answer:
				"Busca tu correo en Have I Been Pwned, incluida la entrada DoorDash (2026). Vigila el aviso de la propia empresa. Booking.com y Ticketmaster Brasil escribieron a los usuarios afectados. Carnival envió cartas de notificación desde el 27 de mayo de 2026. Si un aviso cita una reserva, una compra de entradas o un crucero, confirma cualquier petición posterior dentro de la app o el sitio oficial.",
		},
		{
			id: "faq-siguiente",
			question: "¿Qué debo hacer después de una de estas filtraciones de datos de contacto?",
			answer:
				"Asume que el phishing usará los datos filtrados. No pagues ni compartas datos de tarjeta por un correo, SMS o WhatsApp inesperado. Sustituye las contraseñas reutilizadas, prefiere una passkey cuando el servicio la ofrezca y guarda credenciales únicas en un gestor. En los avisos de Carnival, valora la oferta de monitoreo de crédito y vigila los documentos de identidad.",
		},
	],
	sources: [
		{ href: "https://haveibeenpwned.com/Breach/DoorDash2026", label: "Have I Been Pwned: DoorDash (2026)" },
		{
			href: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/",
			label: "BleepingComputer: DoorDash revela una brecha por un ciberataque impulsado por IA",
		},
		{
			href: "https://olhardigital.com.br/2026/10/15/seguranca/vazamento-expoe-dados-de-clientes-da-ticketmaster-no-brasil/",
			label: "Olhar Digital: filtración de datos de clientes de Ticketmaster Brasil",
		},
		{
			href: "https://www.theticketingbusiness.com/2026/10/ticketmaster-brazil-confirms-customer-data-breach/",
			label: "The Ticketing Business: Ticketmaster Brasil confirma una brecha de datos de clientes",
		},
		{
			href: "https://www.prnewswire.com/news-releases/carnival-corporation-notice-of-data-breach-302783524.html",
			label: "Aviso de brecha de datos de Carnival Corporation (PR Newswire, 27 de mayo de 2026)",
		},
		{
			href: "https://www.bleepingcomputer.com/news/security/carnival-cruise-confirms-data-breach-affecting-nearly-6-million-people/",
			label: "BleepingComputer: Carnival confirma una brecha que afecta a casi 6 millones de personas",
		},
		{
			href: "https://www.eldiario.es/tecnologia/booking-alerta-robo-datos-reservas-alerta-posibles-estafas_1_13137776.html",
			label: "elDiario.es: Booking notifica el robo de datos de reservas",
		},
		{
			href: "https://www.bleepingcomputer.com/news/security/instructure-confirms-data-breach-shinyhunters-claims-attack/",
			label: "BleepingComputer: Instructure confirma una brecha; ShinyHunters reivindica el ataque",
		},
		{
			href: "https://techcrunch.com/2026/05/05/hackers-steal-students-data-during-breach-at-education-tech-giant-instructure/",
			label: "TechCrunch: atacantes roban datos de estudiantes en Instructure",
		},
		{
			href: "https://www.insidehighered.com/news/tech-innovation/administrative-tech/2026/05/11/instructure-pays-ransom-canvas-hackers",
			label: "Inside Higher Ed: Instructure paga un rescate a los atacantes de Canvas",
		},
	],
	rows: [
		{
			company: "DoorDash",
			date: "Sondeo del 22 oct al 25 nov 2026; revelado en noviembre de 2026; HIBP lo añadió el 7 dic 2026",
			scope: "273,9 millones de correos únicos",
			badge: "hibp",
			what: "Ciberataque impulsado por IA. Nombres, correos, teléfonos, direcciones de entrega y puntos de entrega. DoorDash dijo que no se expusieron contraseñas, datos bancarios completos ni tarjetas.",
			href: "/es/brechas/doordash/",
		},
		{
			company: "Ticketmaster / Ticketmaster Brasil",
			date: "Aviso de octubre de 2026; fecha del registro: 15 de octubre de 2026",
			scope: "Cifra de afectados no publicada",
			badge: "none",
			what: "Herramienta de análisis de datos de un tercero. Nombres, correos, CPF, datos de compra y últimos 4 dígitos. Contraseñas y números completos de tarjeta no implicados, según Ticketmaster Brasil.",
			href: "/es/brechas/ticketmaster/",
		},
		{
			company: "Carnival Corporation",
			date: "Incidente de abril de 2026; notificaciones desde el 27 de mayo de 2026",
			scope: "5.995.277 clientes notificados",
			badge: "confirmed",
			what: "Ingeniería social contra un empleado. Nombre, dirección, correo, teléfono, fecha de nacimiento e identificación oficial. HIBP también listó género y datos del programa de fidelidad.",
			href: "/es/brechas/carnival/",
		},
		{
			company: "Booking.com",
			date: "Aviso de abril de 2026; fecha del registro: 13 de abril de 2026",
			scope: "Cifra de afectados no publicada",
			badge: "none",
			what: "Acceso no autorizado a datos vinculados a reservas. Nombres, correos, teléfonos y detalles compartidos con el alojamiento. Booking.com dijo después que las direcciones físicas no se vieron afectadas.",
			href: "/es/brechas/booking-com/",
		},
		{
			company: "Instructure (Canvas)",
			date: "Revelado del 1 al 3 de mayo de 2026; rescate informado el 11 de mayo de 2026",
			scope: "275 millones de registros afirmados por ShinyHunters",
			badge: "claim",
			what: "Robo confirmado de nombres, correos, números de identificación estudiantil y mensajes entre usuarios. Sin pruebas de contraseñas, fechas de nacimiento, identificadores oficiales o datos financieros.",
			href: "/es/brechas/instructure/",
		},
	],
};
