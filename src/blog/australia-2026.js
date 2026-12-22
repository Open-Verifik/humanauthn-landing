/** Australia 2026 roundup. Figures come from organisation notices, ASX statements, OAIC, and named reports. */

const SOURCES = {
	woolworthsAsx: {
		href: "https://www.woolworthsgroup.com.au/content/dam/wwg/investors/asx-announcements/2026/3163316.pdf",
		en: "Woolworths Group ASX announcement, 4 December 2026",
		es: "Anuncio de Woolworths Group a la ASX, 4 de diciembre de 2026",
	},
	woolworthsUpdate: {
		href: "https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-Woolworths-Group-provides-further-update-on-criminal-cyber-incidents.html",
		en: "Woolworths Group update, 16 December 2026",
		es: "Actualización de Woolworths Group, 16 de diciembre de 2026",
	},
	abcWoolworths: {
		href: "https://www.abc.net.au/news/2026-12-16/woolworths-delays-online-shopping-restart-until-2027/107501788",
		en: "ABC News: Woolworths delays online shopping restart until 2027",
		es: "ABC News: Woolworths retrasa la vuelta de la compra en línea hasta 2027",
	},
	auspost: {
		href: "https://auspost.com.au/disruptions-and-updates/domestic-service-updates/cyber-security-incident",
		en: "Australia Post: cyber security incident",
		es: "Australia Post: incidente de ciberseguridad",
	},
	abcAuspost: {
		href: "https://www.abc.net.au/news/2026-12-08/australia-post-hack-exposes-data-of-5-million-australians/107477284",
		en: "ABC News: Australia Post hack exposes data of 5 million Australians",
		es: "ABC News: el ataque a Australia Post expone datos de 5 millones de australianos",
	},
	quest: {
		href: "https://www.questapartments.com.au/docs/default-source/updates/official-statement---16-september-2026.pdf",
		en: "Quest Apartment Hotels statement, 16 September 2026",
		es: "Declaración de Quest Apartment Hotels, 16 de septiembre de 2026",
	},
	abcOrigin: {
		href: "https://www.abc.net.au/news/2026-08-21/origin-energy-hack-update-60-customers-bank-account-access/107062636",
		en: "ABC News: Origin Energy July breach update",
		es: "ABC News: actualización de la brecha de Origin Energy de julio",
	},
	originPortal: {
		href: "https://announcements.asx.com.au/asxpdf/20261216/pdf/077x5sg0mn48qj.pdf",
		en: "Origin Energy ASX release, 16 December 2026",
		es: "Comunicado de Origin Energy a la ASX, 16 de diciembre de 2026",
	},
	bunnings: {
		href: "https://www.bunnings.com.au/help-centre/bunnings-cyber-security-incident",
		en: "Bunnings: cyber security incident",
		es: "Bunnings: incidente de ciberseguridad",
	},
	monash: {
		href: "https://monashivf.com/statement-from-monash-ivf/",
		en: "Monash IVF: statement on the cyber incident",
		es: "Monash IVF: declaración sobre el incidente cibernético",
	},
	abcDan: {
		href: "https://www.abc.net.au/news/2026-12-03/dan-murphys-my-dans-customer-information-data-breach/107459406",
		en: "ABC News: Dan Murphy's customer information accessed",
		es: "ABC News: acceso a datos de clientes de Dan Murphy's",
	},
	flight: {
		href: "https://www.fctgl.com/news/unusual-activity-in-a-third-party-booking-system",
		en: "Flight Centre Travel Group: unusual activity in a third-party booking system",
		es: "Flight Centre Travel Group: actividad inusual en un sistema de reservas de un tercero",
	},
	corrective: {
		href: "https://www.nsw.gov.au/ministerial-releases/corrective-services-nsw-cyber-security-update",
		en: "NSW Government: Corrective Services NSW cyber security update",
		es: "Gobierno de NSW: actualización de ciberseguridad de Corrective Services NSW",
	},
	abcYotpo: {
		href: "https://www.abc.net.au/news/2026-12-17/yotpo-data-breach-hits-major-retailers-kathmandu-ripcurl/107511614",
		en: "ABC News: Yotpo data breach hits Australian major retailers",
		es: "ABC News: la brecha de Yotpo afecta a grandes minoristas australianos",
	},
	abcKmart: {
		href: "https://www.abc.net.au/news/2026-12-19/kmart-yotpo-data-breach/107519640",
		en: "ABC News: Kmart caught up in Yotpo customer data breach",
		es: "ABC News: Kmart afectado por la brecha de datos de clientes en Yotpo",
	},
	oaic: {
		href: "https://www.oaic.gov.au/news/media-centre/large-scale-data-breaches-on-the-rise,-latest-oaic-statistics-reveal",
		en: "OAIC: large-scale data breaches on the rise, 26 October 2026",
		es: "OAIC: aumentan las brechas de datos a gran escala, 26 de octubre de 2026",
	},
	ikea: {
		href: "/data-breach/ikea/",
		en: "HumanAuthn: IKEA data breach dossier",
		es: "HumanAuthn: dossier de la brecha de IKEA",
	},
};

function sourceList(lang) {
	return Object.values(SOURCES).map((source) => ({
		href: source.href,
		label: lang === "es" ? source.es : source.en,
	}));
}

export function australiaArticle(lang) {
	const main = lang === "es" ? "/es/blog/biggest-data-breaches-of-2026/" : "/blog/biggest-data-breaches-of-2026/";
	const map = lang === "es" ? "/es/brechas/" : "/data-breaches/";
	const ikea = lang === "es" ? "/es/brechas/ikea/" : "/data-breach/ikea/";

	if (lang === "es") {
		return {
			intro: [
				`En 2026 varias organizaciones australianas publicaron brechas de datos con cifras distintas. Woolworths dijo el 4 de diciembre que su base de clientes contenía unos 14 millones de registros de miembros y clientes australianos, y que aún se estaba evaluando cuántas personas resultaron afectadas. Australia Post informó de datos de unos 5 millones de clientes y de 335.000 trabajadores actuales y antiguos. Quest Apartment Hotels confirmó información de unos 1.991.613 clientes.`,
				`Esta página recorre los incidentes notables de 2026 con la fuente de cada cifra. Un recuento de la empresa, un conjunto de Have I Been Pwned y una afirmación no verificada no se mezclan. La comparación global está en <a href="${main}">las mayores brechas de datos de 2026</a>.`,
			],
			takeaways: [
				"Woolworths dijo que la base accedida contenía unos 14 millones de registros de miembros y clientes australianos. Esa cifra cuenta registros, no un censo confirmado de personas.",
				"Australia Post dijo que el incidente afectó a unos 5 millones de clientes y a 335.000 trabajadores actuales y antiguos. Los datos de clientes se limitaron a nombre, dirección y correo.",
				"Quest confirmó unos 1.991.613 clientes. Origin Energy confirmó unos 900.000 clientes actuales y antiguos en la brecha de julio.",
				"Corrective Services NSW dijo que unos 550.000 registros únicos de infractores pudieron verse comprometidos, y que eso no equivale necesariamente al número de personas.",
				"Dan Murphy's dio la escala solo como menos del 0,5% de los miembros de My Dan's. Flight Centre, Monash IVF y Yotpo no publicaron un recuento total de personas.",
				"No sumes 14 millones, 5 millones, 1,99 millones y 900.000. Cada cifra cuenta una cosa distinta, y muchas personas pueden aparecer en más de una brecha.",
			],
			rows: [
				{
					company: "Woolworths Group",
					date: "4 de diciembre de 2026",
					scope: "Unos 14 millones de registros en la base accedida",
					badge: "confirmed",
					what: "Woolworths dijo que delincuentes accedieron a su base de clientes. Los datos incluían nombre, fecha de nacimiento, dirección, correo, teléfono y número de Everyday Rewards. Tarjetas, datos bancarios y contraseñas no se vieron afectados.",
					href: SOURCES.woolworthsAsx.href,
				},
				{
					company: "Australia Post",
					date: "Detectado el 4 de diciembre; aviso el 8 de diciembre de 2026",
					scope: "Unos 5 millones de clientes y 335.000 trabajadores",
					badge: "confirmed",
					what: "Australia Post dijo que hubo acceso no autorizado a datos de clientes y de trabajadores. En clientes, nombre, dirección y correo. No hubo datos bancarios, de tarjeta, TFN ni documentos de identidad.",
					href: SOURCES.auspost.href,
				},
				{
					company: "Quest Apartment Hotels",
					date: "Identificado el 17 de agosto de 2026; recuento el 16 de septiembre",
					scope: "Unos 1.991.613 clientes",
					badge: "confirmed",
					what: "Quest dijo que un fallo en un proveedor tecnológico permitió el acceso a una base. Los registros afectados eran anteriores a junio de 2025. Algunos incluían matrículas, números de pasaporte o licencia, y datos de tarjeta.",
					href: SOURCES.quest.href,
				},
				{
					company: "Origin Energy",
					date: "Julio de 2026; actualización en agosto",
					scope: "Unos 900.000 clientes actuales y antiguos",
					badge: "confirmed",
					what: "Origin confirmó el acceso a datos de unos 900.000 clientes. En unos 60 casos se accedió al número completo de cuenta bancaria. Un incidente distinto del portal, anunciado el 16 de diciembre, no tenía recuento.",
					href: SOURCES.abcOrigin.href,
				},
				{
					company: "Bunnings",
					date: "9 de diciembre de 2026; segundo aviso el 14 de diciembre",
					scope: "Unos 70.000 clientes y proveedores en el primer aviso",
					badge: "confirmed",
					what: "Bunnings dijo que el 9 de diciembre hubo acceso a registros de unos 70.000 clientes y proveedores. Un segundo acceso a plataformas de pedidos en línea no tenía aún un recuento.",
					href: SOURCES.bunnings.href,
				},
				{
					company: "Monash IVF",
					date: "Declaración del 8 de diciembre de 2026",
					scope: "53 pacientes con datos financieros confirmados; total no publicado",
					badge: "none",
					what: "Monash IVF dijo que se copió información personal, de salud y de tratamiento. Confirmó 53 pacientes con datos financieros afectados. No publicó el número total de pacientes.",
					href: SOURCES.monash.href,
				},
				{
					company: "Dan Murphy's",
					date: "2 de diciembre de 2026",
					scope: "Menos del 0,5% de los miembros de My Dan's",
					badge: "confirmed",
					what: "Dan Murphy's dijo que hubo acceso no autorizado a datos de algunos miembros. Un portavoz cifró el alcance en menos del 0,5% de los miembros. No se comprometieron pagos ni contraseñas.",
					href: SOURCES.abcDan.href,
				},
				{
					company: "Flight Centre Travel Group",
					date: "26 de noviembre de 2026",
					scope: "Cifra de afectados no publicada",
					badge: "none",
					what: "Flight Centre dijo que un número significativo de registros de clientes de un sistema de reservas de alojamiento de un tercero pudo haber sido accedido. No publicó cuántos.",
					href: SOURCES.flight.href,
				},
				{
					company: "Corrective Services NSW",
					date: "16 de diciembre de 2026",
					scope: "Unos 550.000 registros únicos; no necesariamente personas",
					badge: "confirmed",
					what: "El ministro de Correcciones dijo que unos 550.000 registros únicos de infractores actuales y antiguos pudieron verse comprometidos en Just Connect. No se comprometió información de visitantes, víctimas ni personal.",
					href: SOURCES.corrective.href,
				},
				{
					company: "Yotpo y minoristas australianos",
					date: "Yotpo tuvo conocimiento el 10 de diciembre de 2026",
					scope: "Cifra total de afectados no publicada",
					badge: "none",
					what: "Yotpo dijo que, según el comercio, podían estar implicados nombres, correos, teléfonos y datos de pedido. ABC enumeró marcas como Kathmandu, Rip Curl, Bonds, David Jones y, después, Kmart. No hay un recuento australiano total.",
					href: SOURCES.abcYotpo.href,
				},
			],
			tableCaption: "Incidentes notables de 2026 en Australia, con cada cifra etiquetada según su fuente.",
			sections: [
				{ id: "comparacion", heading: "Incidentes notables de 2026 en Australia", html: "TABLE" },
				{
					id: "woolworths",
					heading: "Woolworths: unos 14 millones de registros en la base accedida",
					paragraphs: [
						`El 4 de diciembre de 2026 Woolworths Group dijo a la ASX que había identificado un acceso no autorizado de delincuentes a su base de clientes. Esa base contiene aproximadamente 14 millones de registros de miembros y clientes australianos. La empresa dijo que el número de miembros y clientes afectados se estaba evaluando. Por eso 14 millones es el tamaño de la base, no un recuento confirmado de personas.`,
						`Los datos accedidos incluían nombre y apellido, fecha de nacimiento, dirección, correo, teléfono y número de tarjeta Everyday Rewards. Woolworths dijo que no se vieron afectados datos de tarjeta de crédito, datos bancarios ni contraseñas, y que en ese momento los clientes de Nueva Zelanda no estaban afectados. Notificó a la ACSC y a la OAIC.`,
						`El 16 de diciembre la CEO Amanda Bardwell dijo que un ataque a principios de diciembre dejó fuera de línea webs y apps y alteró la preparación, el transporte y el stock. Las tiendas siguieron abiertas. Los servicios en línea no volverían hasta el año nuevo. ABC informó de ataques el 4 y el 8 de diciembre. Woolworths dijo que no se accedió a información de tarjetas de crédito. Fuentes: <a href="${SOURCES.woolworthsAsx.href}">anuncio a la ASX</a>, <a href="${SOURCES.woolworthsUpdate.href}">actualización del 16 de diciembre</a> y <a href="${SOURCES.abcWoolworths.href}">ABC News</a>.`,
					],
				},
				{
					id: "australia-post",
					heading: "Australia Post: unos 5 millones de clientes y 335.000 trabajadores",
					paragraphs: [
						`Australia Post dijo que el 4 de diciembre de 2026 identificó un acceso no autorizado a datos de clientes y de trabajadores, y que el incidente estaba contenido. En su página del incidente dijo que los datos de clientes se limitaron a nombre, dirección y correo. En el caso de los trabajadores, podían estar implicados datos de contacto, fecha de nacimiento e información laboral, incluido en algunos casos el salario y el nombre del fondo de pensiones. No se accedió a datos bancarios, de tarjeta, números fiscales ni documentos de identidad.`,
						`ABC News informó el 8 de diciembre que Australia Post dijo que el incidente expuso datos de remitente y destinatario de 5 millones de clientes y datos laborales de 335.000 trabajadores actuales y antiguos. El 14 de diciembre Australia Post dijo que esos datos se estaban ofreciendo a la venta. El 17 de diciembre obtuvo medidas cautelares en el Tribunal Supremo de NSW. Fuentes: <a href="${SOURCES.auspost.href}">Australia Post</a> y <a href="${SOURCES.abcAuspost.href}">ABC News</a>.`,
					],
				},
				{
					id: "quest",
					heading: "Quest Apartment Hotels: unos 1.991.613 clientes",
					paragraphs: [
						`Quest identificó el 17 de agosto de 2026 un acceso no autorizado a una base, originado en una vulnerabilidad de un proveedor tecnológico. El 16 de septiembre dijo que el análisis forense confirmó información de aproximadamente 1.991.613 clientes, toda ella de registros anteriores a junio de 2025.`,
						`La información de contacto incluía alguna combinación de nombre, dirección, teléfono y correo. Quest publicó recuentos por categoría, no por persona: 225.300 matrículas, 104.268 números de pasaporte o licencia, 297.739 números de tarjeta sin CVV, 46.727 números de tarjeta con CVV, 3.328 fechas de nacimiento, 271 números NDIS y 46 números de Medicare. No todas las categorías aplican a cada persona. Fuente: <a href="${SOURCES.quest.href}">declaración de Quest</a>.`,
					],
				},
				{
					id: "origin",
					heading: "Origin Energy: unos 900.000 clientes en julio, y un incidente distinto en diciembre",
					paragraphs: [
						`ABC News informó el 21 de agosto de 2026 que Origin Energy había confirmado una brecha de julio que afectaba a aproximadamente 900.000 clientes actuales y antiguos. Para esas personas, la información accedida incluía alguna combinación de nombre, dirección, fecha de nacimiento, teléfono, datos de cuenta y, en algunos casos, los últimos cuatro dígitos de una tarjeta o los últimos tres de una cuenta bancaria. Origin confirmó después que se accedió al número completo de cuenta bancaria de unos 60 clientes, al número de un documento de identidad de unos 100 clientes y a números de programas de concesión de unos 15.000 clientes.`,
						`El 16 de diciembre Origin dijo a la ASX que investigaba un acceso no autorizado a su portal de clientes, distinto del incidente de 1Bill anunciado el 14 de diciembre. Creía que se habían accedido nombres, direcciones y teléfonos, y seguía determinando cuántos clientes. Ese aviso de diciembre no publica un recuento. Fuentes: <a href="${SOURCES.abcOrigin.href}">ABC News</a> y <a href="${SOURCES.originPortal.href}">comunicado de Origin a la ASX</a>.`,
					],
				},
				{
					id: "bunnings",
					heading: "Bunnings: unos 70.000 clientes y proveedores, y un segundo acceso sin recuento",
					paragraphs: [
						`Bunnings dijo que el 9 de diciembre de 2026 identificó un acceso no autorizado a los registros de aproximadamente 70.000 clientes y proveedores, a través de una vulnerabilidad ligada a cuentas de sus sitios y apps en Australia y Nueva Zelanda y a sistemas limitados de proveedores. La investigación encontró después otro acceso a información de clientes en las plataformas que procesan pedidos en línea. Bunnings dijo que los dos incidentes afectan a sistemas distintos y están ligados a la misma causa.`,
						`La información accedida incluía nombres, direcciones, correos, teléfonos y datos de pedido. No se accedieron contraseñas, fechas de nacimiento ni datos de tarjeta. El segundo acceso no tenía un recuento publicado en la página de Bunnings actualizada el 18 de diciembre. Fuente: <a href="${SOURCES.bunnings.href}">Bunnings</a>.`,
					],
				},
				{
					id: "monash",
					heading: "Monash IVF: datos de salud copiados; 53 pacientes con datos financieros",
					paragraphs: [
						`El 8 de diciembre de 2026 Monash IVF dijo que se accedió y se copió sin autorización información personal y sensible de algunas personas, incluida información de salud y de tratamiento. Confirmó 53 pacientes cuya información financiera se vio afectada, sobre todo datos bancarios y un número pequeño de datos de tarjeta. Las investigaciones sobre otra información personal, de identidad, de salud y de consultas web seguían abiertas.`,
						`Monash IVF describió dos vías: un intento de ingeniería social que alcanzó archivos de auditoría clínica, separados de los sistemas principales de pacientes, laboratorio y tratamiento, y una vía del sitio web con información de consultas. El 18 de diciembre dijo que seguía contactando a los pacientes a medida que confirmaba quién estaba afectado, y que óvulos, esperma, embriones y tejido ovárico almacenados no se vieron afectados. No publicó un recuento total de pacientes. Fuente: <a href="${SOURCES.monash.href}">Monash IVF</a>.`,
					],
				},
				{
					id: "dan-murphys",
					heading: "Dan Murphy's: menos del 0,5% de los miembros de My Dan's",
					paragraphs: [
						`ABC News informó el 3 de diciembre de 2026 que Dan Murphy's confirmó un acceso no autorizado a datos de algunos clientes. Un portavoz dijo que la investigación interna mostraba que menos del 0,5% de los miembros de My Dan's podían haber tenido su información personal accedida, y que no se comprometieron datos de pago ni contraseñas. ABC entendió que el correo a los miembros afectados citaba nombre completo, correo, teléfono y fecha de nacimiento.`,
						`La empresa no publicó un recuento de personas. Las cifras de medios que convierten el 0,5% en un número de clientes no son una cifra de Dan Murphy's. Fuente: <a href="${SOURCES.abcDan.href}">ABC News</a>.`,
					],
				},
				{
					id: "flight-centre",
					heading: "Flight Centre: un número significativo de registros, sin recuento",
					paragraphs: [
						`El 26 de noviembre de 2026 Flight Centre Travel Group dijo que investigaba actividad inusual en un sistema de reservas de alojamiento de un tercero usado por Flight Centre, Travel Associates, Cruiseabout y algunos agentes independientes. Las reservas de vuelos y las de viajes corporativos no estaban afectadas.`,
						`La empresa dijo que un número significativo de registros de clientes de ese sistema pudo haber sido accedido, y que no estaba claro cuántos se habían extraído. La revisión inicial indicaba que la mayoría de los registros accedidos eran solo nombres, algunos con información básica del viaje. Un porcentaje muy pequeño podía incluir datos limitados de pasaporte, correo, teléfono, fecha de nacimiento o, en casos raros, información de salud o movilidad. No se identificó acceso a tarjetas, pagos ni cuentas bancarias. El 11 de diciembre Flight Centre dijo que estaba contactando a los clientes cuyos datos se habían extraído, sin publicar un total. Fuente: <a href="${SOURCES.flight.href}">Flight Centre Travel Group</a>.`,
					],
				},
				{
					id: "corrective-services",
					heading: "Corrective Services NSW: unos 550.000 registros, no necesariamente personas",
					paragraphs: [
						`El 16 de diciembre de 2026 el ministro de Correcciones de NSW dijo que un incidente en Just Connect, el sistema para reservar visitas y citas en centros correccionales, implicó acceso no autorizado a información de infractores actuales y antiguos. Las investigaciones iniciales indicaban que unos 550.000 registros únicos podían haberse visto comprometidos, y que eso no representa necesariamente el número de personas afectadas. Los registros pueden incluir varios números de identificación de la misma persona, y personas ya liberadas.`,
						`El ministro dijo que no se comprometió información de visitantes, víctimas ni personal, y que en ese momento no había indicios de acceso a domicilios ni de riesgo para las víctimas. Cyber Security NSW declaró un incidente cibernético mayor. Fuente: <a href="${SOURCES.corrective.href}">Gobierno de NSW</a>.`,
					],
				},
				{
					id: "yotpo",
					heading: "Yotpo: reseñas y fidelización de minoristas australianos, sin recuento total",
					paragraphs: [
						`Yotpo gestiona valoraciones, reseñas y programas de fidelización. ABC News informó el 17 de diciembre de 2026 que Yotpo dijo haber tenido conocimiento el 10 de diciembre de afirmaciones de un tercero sobre un acceso no autorizado. El CEO Tomer Tagrin dijo que los datos se referían a pedidos de comercios que usan Yotpo y que, según el comercio, podían incluir nombres, correos, teléfonos y datos de pedido y de producto. Yotpo dijo que no se robaron datos de tarjeta, datos bancarios ni contraseñas, y el 14 de diciembre dijo que la brecha estaba contenida.`,
						`ABC enumeró marcas afectadas que incluyen David Jones, Bonds, Kathmandu, Rip Curl, LSKD y otras. El 19 de diciembre ABC informó que Kmart dijo a sus clientes que se habían accedido nombres, correos, números de pedido y productos comprados, y que Yotpo confirmó que no se accedieron teléfonos, direcciones, contraseñas, datos de pago ni información de cuenta de Kmart. Ni Yotpo ni esas marcas publicaron un recuento total de clientes australianos. El mismo proveedor aparece en el <a href="${ikea}">dossier de IKEA</a> de la comparación de 2026. Fuentes: <a href="${SOURCES.abcYotpo.href}">ABC, 17 de diciembre</a> y <a href="${SOURCES.abcKmart.href}">ABC, 19 de diciembre</a>.`,
					],
				},
				{
					id: "oaic",
					heading: "OAIC: 667 avisos en el primer semestre de 2026",
					paragraphs: [
						`El 26 de octubre de 2026 la OAIC dijo que recibió 667 notificaciones de brechas entre enero y junio de 2026, frente a 662 en el periodo anterior. Las brechas que afectaban a entre 100.000 y 250.000 personas pasaron de 3 a 6, y las de entre 500.000 y 1.000.000 pasaron de 0 a 3. Los ataques maliciosos o criminales siguieron siendo la causa principal. Esos totales cuentan avisos al regulador, no una lista de organizaciones ni un recuento de personas afectadas. Fuente: <a href="${SOURCES.oaic.href}">OAIC</a>.`,
						`El mapa de brechas de HumanAuthn sigue en <a href="${map}">el registro</a>. Have I Been Pwned no tenía, en el mapa actual, un conjunto de 2026 asignado a Australia.`,
					],
				},
				{
					id: "cluster",
					heading: "Otras páginas de este grupo",
					paragraphs: [
						`Vuelve a la <a href="${main}">comparación de 2026</a> para Nestlé, IKEA, W3C, USPS, Nubank, DoorDash, Ticketmaster Brasil, Carnival, Booking.com e Instructure.`,
					],
				},
			],
			faq: [
				{
					id: "faq-woolworths",
					question: "¿Woolworths confirmó que 14 millones de personas se vieron afectadas?",
					answer:
						"No. El 4 de diciembre de 2026 Woolworths dijo que la base accedida contiene aproximadamente 14 millones de registros de miembros y clientes australianos, y que el número de personas afectadas se estaba evaluando. 14 millones cuenta registros de esa base.",
				},
				{
					id: "faq-auspost",
					question: "¿Qué datos de clientes expuso Australia Post?",
					answer:
						"Australia Post dijo que los datos de clientes se limitaron a nombre, dirección y correo. ABC informó que la empresa cifró el alcance en unos 5 millones de clientes y 335.000 trabajadores actuales y antiguos. No se accedió a datos bancarios, de tarjeta, números fiscales ni documentos de identidad.",
				},
				{
					id: "faq-suma",
					question: "¿Puedo sumar las cifras de esta página?",
					answer:
						"No. Unos 14 millones de registros de Woolworths, unos 5 millones de clientes de Australia Post, 1.991.613 clientes de Quest y unos 900.000 clientes de Origin cuentan cosas distintas. Una misma persona puede estar en más de una brecha.",
				},
				{
					id: "faq-yotpo",
					question: "¿Cuántos clientes australianos afectó la brecha de Yotpo?",
					answer:
						"Yotpo y los minoristas citados por ABC no publicaron un recuento total. Yotpo dijo que, según el comercio, podían estar implicados nombres, correos, teléfonos y datos de pedido, y que no se robaron tarjetas, datos bancarios ni contraseñas.",
				},
			],
			sources: sourceList("es"),
		};
	}

	return {
		intro: [
			`In 2026 several Australian organisations published data breaches, and the figures do not measure the same thing. Woolworths said on 4 December that its customer database contained about 14 million Australian member and customer records, and that the number of impacted people was still being assessed. Australia Post reported data on about 5 million customers and 335,000 current and former staff. Quest Apartment Hotels confirmed information relating to about 1,991,613 customers.`,
			`This page walks the notable 2026 incidents with the source of each figure. A company count, a Have I Been Pwned dataset, and an unverified claim stay separate. The global comparison is <a href="${main}">Biggest Data Breaches of 2026</a>.`,
		],
		takeaways: [
			"Woolworths said the accessed database contained about 14 million Australian member and customer records. That figure counts records, not a confirmed census of people.",
			"Australia Post said the incident involved about 5 million customers and 335,000 current and former staff. Customer data was limited to name, address, and email.",
			"Quest confirmed about 1,991,613 customers. Origin Energy confirmed about 900,000 current and former customers in the July breach.",
			"Corrective Services NSW said about 550,000 unique offender records may have been compromised, and that this does not necessarily equal the number of people.",
			"Dan Murphy's gave the scale only as less than 0.5% of My Dan's members. Flight Centre, Monash IVF, and Yotpo did not publish a total people count.",
			"Do not add 14 million, 5 million, 1.99 million, and 900,000. Each figure counts a different thing, and one person can appear in more than one breach.",
		],
		rows: [
			{
				company: "Woolworths Group",
				date: "4 December 2026",
				scope: "About 14 million records in the accessed database",
				badge: "confirmed",
				what: "Woolworths said criminals accessed its customer database. Accessed data included name, date of birth, address, email, phone, and Everyday Rewards card number. Credit cards, bank details, and passwords were not affected.",
				href: SOURCES.woolworthsAsx.href,
			},
			{
				company: "Australia Post",
				date: "Identified 4 December; notice 8 December 2026",
				scope: "About 5 million customers and 335,000 staff",
				badge: "confirmed",
				what: "Australia Post said customer and staff data was accessed without authorisation. Customer data was limited to name, address, and email. Banking, card, tax file number, and identity documents were not accessed.",
				href: SOURCES.auspost.href,
			},
			{
				company: "Quest Apartment Hotels",
				date: "Identified 17 August 2026; count published 16 September",
				scope: "About 1,991,613 customers",
				badge: "confirmed",
				what: "Quest said a flaw at a technology provider allowed access to a database. Affected records dated from before June 2025. Some included vehicle registrations, passport or licence numbers, and card data.",
				href: SOURCES.quest.href,
			},
			{
				company: "Origin Energy",
				date: "July 2026; update in August",
				scope: "About 900,000 current and former customers",
				badge: "confirmed",
				what: "Origin confirmed access to data on about 900,000 customers. Full bank account numbers were accessed for about 60 customers. A separate portal incident announced on 16 December had no count.",
				href: SOURCES.abcOrigin.href,
			},
			{
				company: "Bunnings",
				date: "9 December 2026; further notice 14 December",
				scope: "About 70,000 customers and suppliers in the first notice",
				badge: "confirmed",
				what: "Bunnings said records of about 70,000 customers and suppliers were accessed on 9 December. A further access to online-order platforms did not yet have a published count.",
				href: SOURCES.bunnings.href,
			},
			{
				company: "Monash IVF",
				date: "Statement of 8 December 2026",
				scope: "53 patients with confirmed financial data; total not published",
				badge: "none",
				what: "Monash IVF said personal, health, and treatment information was copied. It confirmed 53 patients whose financial information was affected. It did not publish a total patient count.",
				href: SOURCES.monash.href,
			},
			{
				company: "Dan Murphy's",
				date: "2 December 2026",
				scope: "Less than 0.5% of My Dan's members",
				badge: "confirmed",
				what: "Dan Murphy's said some member data was accessed without authorisation. A spokesperson put the scale at less than 0.5% of members. Payment details and passwords were not compromised.",
				href: SOURCES.abcDan.href,
			},
			{
				company: "Flight Centre Travel Group",
				date: "26 November 2026",
				scope: "Headcount not published",
				badge: "none",
				what: "Flight Centre said a significant number of customer records in a third-party accommodation booking system may have been accessed. It did not publish how many.",
				href: SOURCES.flight.href,
			},
			{
				company: "Corrective Services NSW",
				date: "16 December 2026",
				scope: "About 550,000 unique records; not necessarily people",
				badge: "confirmed",
				what: "The Corrections Minister said about 550,000 unique records on current and former offenders may have been compromised in Just Connect. Visitor, victim, and staff information was not compromised.",
				href: SOURCES.corrective.href,
			},
			{
				company: "Yotpo and Australian retailers",
				date: "Yotpo became aware on 10 December 2026",
				scope: "Total headcount not published",
				badge: "none",
				what: "Yotpo said that, depending on the merchant, shopper names, emails, phone numbers, and order details may be involved. ABC listed brands including Kathmandu, Rip Curl, Bonds, David Jones, and later Kmart. No total Australian count was published.",
				href: SOURCES.abcYotpo.href,
			},
		],
		tableCaption: "Notable 2026 incidents in Australia, with each figure labeled by its source.",
		sections: [
			{ id: "comparison", heading: "Notable 2026 incidents in Australia", html: "TABLE" },
			{
				id: "woolworths",
				heading: "Woolworths: about 14 million records in the accessed database",
				paragraphs: [
					`On 4 December 2026 Woolworths Group told the ASX it had identified unauthorised access by cyber criminals to its customer database. That database contains approximately 14 million Australian member and customer records. The company said the number of impacted members and customers was being assessed. So 14 million is the size of the database, not a confirmed count of people.`,
					`The accessed data included first name and surname, date of birth, address, email, phone number, and Everyday Rewards card number. Woolworths said credit card information, bank details, and passwords were not affected, and that New Zealand customers were not affected at that time. It notified the ACSC and the OAIC.`,
					`On 16 December CEO Amanda Bardwell said a criminal cyber attack in early December forced websites and apps offline and disrupted picking, transport, and stocking. Stores stayed open. Online services would not return until the new year. ABC reported attacks on 4 and 8 December. Woolworths said credit card information was not accessed. Sources: <a href="${SOURCES.woolworthsAsx.href}">ASX announcement</a>, <a href="${SOURCES.woolworthsUpdate.href}">16 December update</a>, and <a href="${SOURCES.abcWoolworths.href}">ABC News</a>.`,
				],
			},
			{
				id: "australia-post",
				heading: "Australia Post: about 5 million customers and 335,000 staff",
				paragraphs: [
					`Australia Post said that on 4 December 2026 it identified unauthorised access to customer and staff data, and that the incident was contained. On its incident page it said customer data was limited to name, address, and email. For staff, personal and contact details, date of birth, and employment information, including in some cases salary and superannuation fund name, may have been involved. Banking, card details, tax file numbers, and identity documents were not accessed.`,
					`ABC News reported on 8 December that Australia Post said the incident exposed sender and receiver data belonging to 5 million customers, and employment details for 335,000 current and former staff. On 14 December Australia Post said that data was being offered for sale. On 17 December it obtained interim injunctions in the NSW Supreme Court. Sources: <a href="${SOURCES.auspost.href}">Australia Post</a> and <a href="${SOURCES.abcAuspost.href}">ABC News</a>.`,
				],
			},
			{
				id: "quest",
				heading: "Quest Apartment Hotels: about 1,991,613 customers",
				paragraphs: [
					`Quest identified unauthorised access to a database on 17 August 2026, arising from a vulnerability through a third-party technology provider. On 16 September it said forensic analysis confirmed information relating to approximately 1,991,613 customers, all from records before June 2025.`,
					`Contact information included some combination of name, address, phone, and email. Quest published counts by data category, not by person: 225,300 vehicle registrations, 104,268 passport or driver licence numbers, 297,739 card numbers without CVV, 46,727 card numbers with CVV, 3,328 dates of birth, 271 NDIS numbers, and 46 Medicare numbers. Not every category applies to every person. Source: <a href="${SOURCES.quest.href}">Quest statement</a>.`,
				],
			},
			{
				id: "origin",
				heading: "Origin Energy: about 900,000 customers in July, and a separate December incident",
				paragraphs: [
					`ABC News reported on 21 August 2026 that Origin Energy had confirmed a July breach affecting approximately 900,000 current and former customers. For those customers, accessed information included some combination of name, address, date of birth, phone number, account details and, in some cases, the last four digits of a credit card or the last three digits of a bank account. Origin later confirmed that full bank account numbers were accessed for about 60 customers, an ID document number for about 100 customers, and government concession numbers for about 15,000 customers.`,
					`On 16 December Origin told the ASX it was investigating unauthorised access to its online customer portal, separate from the 1Bill incident announced on 14 December. It believed names, addresses, and telephone numbers were accessed, and it was still determining how many customers. That December notice publishes no count. Sources: <a href="${SOURCES.abcOrigin.href}">ABC News</a> and <a href="${SOURCES.originPortal.href}">Origin ASX release</a>.`,
				],
			},
			{
				id: "bunnings",
				heading: "Bunnings: about 70,000 customers and suppliers, then a second access with no count",
				paragraphs: [
					`Bunnings said that on 9 December 2026 it identified unauthorised access to the records of approximately 70,000 customers and suppliers, through a vulnerability affecting accounts on its Australian and New Zealand sites and apps and limited supplier systems. The investigation then found further unauthorised access to customer information on the platforms that process online orders. Bunnings said the two incidents involve different systems and are linked by the same root cause.`,
					`Accessed information included names, addresses, emails, phone numbers, and order information. Passwords, dates of birth, and credit card details were not accessed. The second access had no published count on Bunnings' page, last updated 18 December. Source: <a href="${SOURCES.bunnings.href}">Bunnings</a>.`,
				],
			},
			{
				id: "monash",
				heading: "Monash IVF: health data copied; 53 patients with financial data",
				paragraphs: [
					`On 8 December 2026 Monash IVF said some individuals' personal and sensitive information, including health and treatment information, was accessed and copied without authorisation. It confirmed 53 patients whose financial information was affected, primarily bank account details and a small number of credit card details. Investigations into other personal, identity, health, and website-enquiry information were continuing.`,
					`Monash IVF described two pathways: a social-engineering attempt that reached clinical auditing files, separate from its main patient, laboratory, and treatment systems, and a website pathway involving enquiry information. On 18 December it said it was still contacting patients as it confirmed who was affected, and that stored eggs, sperm, embryos, and ovarian tissue were unaffected. It did not publish a total patient count. Source: <a href="${SOURCES.monash.href}">Monash IVF</a>.`,
				],
			},
			{
				id: "dan-murphys",
				heading: "Dan Murphy's: less than 0.5% of My Dan's members",
				paragraphs: [
					`ABC News reported on 3 December 2026 that Dan Murphy's confirmed unauthorised access to some customer data. A spokesperson said the internal investigation showed less than 0.5% of My Dan's members may have had personal information accessed, and that no payment details or passwords were compromised. ABC understood the email to affected members listed full name, email address, phone number, and date of birth.`,
					`The company did not publish a people count. Media figures that convert the 0.5% into a customer number are not a Dan Murphy's figure. Source: <a href="${SOURCES.abcDan.href}">ABC News</a>.`,
				],
			},
			{
				id: "flight-centre",
				heading: "Flight Centre: a significant number of records, no published count",
				paragraphs: [
					`On 26 November 2026 Flight Centre Travel Group said it was investigating unusual activity in a third-party accommodation booking system used by the Flight Centre brand, Travel Associates, Cruiseabout, and some independent agents. Flight bookings and corporate travel bookings were not affected.`,
					`The company said a significant number of customer records in that system may have been accessed, and that it was not clear how many had been extracted. The initial review indicated most accessed records comprised only customer names, some with basic travel information. A very small percentage was believed to include limited passport details, email addresses, phone numbers, birth dates, or in rare cases health or mobility information. No access to credit card, payment, or bank account details had been identified. On 11 December Flight Centre said it was contacting customers whose details were exfiltrated, without publishing a total. Source: <a href="${SOURCES.flight.href}">Flight Centre Travel Group</a>.`,
				],
			},
			{
				id: "corrective-services",
				heading: "Corrective Services NSW: about 550,000 records, not necessarily people",
				paragraphs: [
					`On 16 December 2026 the NSW Corrections Minister said an incident in Just Connect, the system used to arrange visits and appointments at correctional centres, involved unauthorised access to information on current and former offenders. Initial investigations indicated approximately 550,000 unique records may have been compromised, and that this does not necessarily represent the number of individuals affected. Records may include multiple identification numbers for the same person, and people who have since been released.`,
					`The minister said no visitor, victim, or staff information had been compromised, and that at that stage there was no indication residential addresses had been accessed or that the incident posed a risk to victims of crime. Cyber Security NSW declared a major cyber incident. Source: <a href="${SOURCES.corrective.href}">NSW Government</a>.`,
				],
			},
			{
				id: "yotpo",
				heading: "Yotpo: reviews and loyalty data at Australian retailers, no total count",
				paragraphs: [
					`Yotpo manages ratings, reviews, and loyalty programs. ABC News reported on 17 December 2026 that Yotpo said it first became aware on 10 December of claims from a third party that they had gained unauthorised access. CEO Tomer Tagrin said the data related to orders placed with merchants that use Yotpo and, depending on the merchant, may include shopper names, email addresses, phone numbers, and order and product details. Yotpo said no credit card details, bank details, or passwords were stolen, and on 14 December it said the breach had been contained.`,
					`ABC listed affected brands including David Jones, Bonds, Kathmandu, Rip Curl, LSKD, and others. On 19 December ABC reported that Kmart told customers that names, email addresses, order numbers, and products purchased had been accessed, and that Yotpo confirmed no Kmart customer phone numbers, addresses, passwords, payment details, or Kmart account information were accessed. Neither Yotpo nor those retailers published a total count of Australian customers. The same provider appears in the <a href="${ikea}">IKEA dossier</a> in the 2026 comparison. Sources: <a href="${SOURCES.abcYotpo.href}">ABC, 17 December</a> and <a href="${SOURCES.abcKmart.href}">ABC, 19 December</a>.`,
				],
			},
			{
				id: "oaic",
				heading: "OAIC: 667 notifications in the first half of 2026",
				paragraphs: [
					`On 26 October 2026 the OAIC said it received 667 breach notifications from January through June 2026, compared with 662 in the previous reporting period. Breaches affecting between 100,000 and 250,000 individuals rose from 3 to 6, and breaches affecting between 500,000 and 1,000,000 rose from zero to 3. Malicious or criminal attacks remained the leading cause. Those totals count regulator notifications, not a list of named organisations or a count of affected people. Source: <a href="${SOURCES.oaic.href}">OAIC</a>.`,
					`The HumanAuthn breach map remains at <a href="${map}">the register</a>. Have I Been Pwned had no 2026 dataset assigned to Australia on the current map.`,
				],
			},
			{
				id: "cluster",
				heading: "Other pages in this cluster",
				paragraphs: [
					`Return to the <a href="${main}">2026 comparison</a> for Nestlé, IKEA, W3C, USPS, Nubank, DoorDash, Ticketmaster Brasil, Carnival, Booking.com, and Instructure.`,
				],
			},
		],
		faq: [
			{
				id: "faq-woolworths",
				question: "Did Woolworths confirm that 14 million people were affected?",
				answer:
					"No. On 4 December 2026 Woolworths said the accessed database contains approximately 14 million Australian member and customer records, and that the number of impacted people was being assessed. 14 million counts records in that database.",
			},
			{
				id: "faq-auspost",
				question: "What customer data did Australia Post say was exposed?",
				answer:
					"Australia Post said customer data was limited to name, address, and email. ABC reported that the company put the scope at about 5 million customers and 335,000 current and former staff. Banking, card details, tax file numbers, and identity documents were not accessed.",
			},
			{
				id: "faq-add",
				question: "Can I add the figures on this page together?",
				answer:
					"No. About 14 million Woolworths records, about 5 million Australia Post customers, 1,991,613 Quest customers, and about 900,000 Origin customers count different things. One person can be in more than one breach.",
			},
			{
				id: "faq-yotpo",
				question: "How many Australian customers were affected by the Yotpo breach?",
				answer:
					"Yotpo and the retailers named by ABC did not publish a total count. Yotpo said that, depending on the merchant, names, emails, phone numbers, and order details may be involved, and that card details, bank details, and passwords were not stolen.",
			},
		],
		sources: sourceList("en"),
	};
}
