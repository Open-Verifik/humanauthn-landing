/** Spanish guide: If RSA-2048 were broken. Same slug and glossary ids as the English article. */

export const rsa2048ArticleEs = {
	slug: "if-rsa-2048-were-broken",
	category: "cybersecurity",
	featured: true,
	related: ["god-mode-at-the-border"],
	date: "2026-11-30",
	title: "Si se rompiera RSA-2048, ¿qué pasaría con la seguridad de internet?",
	metaTitle: "Si se rompiera RSA-2048: seguridad de internet | HumanAuthn",
	description:
		"Cómo una ruptura de RSA-2048 podría afectar la banca, el comercio electrónico, la confianza en el software, las bases de datos y los gestores de contraseñas, y qué permanecería aparte.",
	summary:
		"Una ruptura práctica de RSA-2048 podría socavar firmas aceptadas y exponer secretos protegidos mediante claves RSA afectadas. Las consecuencias dependerían de la función de cada clave, del protocolo que la rodea y de los sistemas que todavía confían en ella.",
	takeaways: [
		"Una ruptura utilizable de claves RSA-2048 generadas correctamente amenazaría firmas y secretos que todavía dependen de esas claves. Este artículo lo trata como un caso hipotético. No afirma que la ruptura haya ocurrido.",
		"RSA-2048 designa un módulo de 2.048 bits, que el NIST compara con unos 112 bits de fortaleza de seguridad. Eso no equivale a romper claves RSA más grandes, la criptografía de curva elíptica, AES o SHA-256.",
		"El efecto sigue la función de la clave. Una clave de descifrado puede revelar secretos capturados. Una clave de firma puede crear firmas que los verificadores todavía aceptan. Los datos protegidos con AES siguen protegidos, salvo que una capa RSA a su alrededor ceda la clave de datos.",
		"TLS 1.3 no cifra la sesión con RSA. El compromiso posterior de una clave de autenticación RSA no abre, por sí solo, sesiones antiguas que usaron un intercambio efímero aparte. Las sesiones que transportaron un secreto con RSA son las que pueden volverse legibles.",
		"Demostrar que una persona está presente y elegir qué algoritmos acepta un verificador son capas distintas. No almacenar una clave privada no ayuda si un atacante puede derivar la capacidad de firma a partir de información pública.",
	],
	intro: [
		"Un método práctico para romper claves [[g:rsa-2048|RSA-2048]] generadas correctamente provocaría un incidente grave de seguridad en internet. Los sitios web podrían perder una forma confiable de autenticarse. El software firmado, las aserciones de identidad y las claves de [[g:encryption|cifrado]] protegidas podrían volverse vulnerables allí donde dependen de claves RSA afectadas.",
		"La interrupción no vendría de que todos los sistemas cifrados pasaran de pronto a usar el mismo cifrado roto. Los servicios de internet combinan varias clases de criptografía. Una clave de firma, el mecanismo de establecimiento de claves de una conexión y el cifrado que protege sus datos pueden pertenecer a familias matemáticas distintas.",
		"Este artículo examina un ataque hipotético y repetible contra claves RSA-2048 generadas de manera normal, a un costo útil para un atacante. No supone que ese ataque haya ocurrido. El análisis sigue la clave afectada hasta el proceso de negocio, la industria o el servicio que depende de ella.",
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
	glossaryLabels: {
		"rsa-2048": "RSA-2048",
		encryption: "Cifrado",
		"rsa-encryption": "Cifrado RSA",
		"integer-factorization": "Factorización de enteros",
		"elliptic-curve-cryptography": "Criptografía de curva elíptica",
		"post-quantum-cryptography": "Criptografía poscuántica",
		"symmetric-encryption": "Cifrado simétrico",
		aes: "AES",
		"chacha20-poly1305": "ChaCha20-Poly1305",
		"public-key-infrastructure": "Infraestructura de clave pública",
		"identity-provider": "Proveedor de identidad",
		tls: "TLS",
		"diffie-hellman-key-exchange": "Intercambio de claves Diffie–Hellman",
		x25519mlkem768: "X25519MLKEM768",
		"ml-kem": "ML-KEM",
		"forward-secrecy": "Secreto hacia adelante",
		ecdh: "ECDH",
		cryptanalysis: "Criptoanálisis",
		"sha-256": "SHA-256",
		ecdsa: "ECDSA",
		eddsa: "EdDSA",
		fapi: "FAPI",
		"harvest-now-decrypt-later": "Recolectar ahora, descifrar después",
		"two-factor-authentication": "Autenticación de dos factores",
		"single-sign-on": "SSO",
		"ml-dsa": "ML-DSA",
		"slh-dsa": "SLH-DSA",
		"key-encapsulation-mechanism": "Mecanismo de encapsulación de claves",
		"hybrid-key-establishment": "Establecimiento híbrido de claves",
		"crypto-agility": "Agilidad criptográfica",
	},
	referencesNote:
		"Las referencias numeradas respaldan los mecanismos técnicos y los estándares que el artículo trata. La matriz por industria expresa prioridades editoriales condicionales; no es una encuesta empírica ni un pronóstico de incidentes.",
	references: [
		{ label: "RFC 8017, criptografía RSA", href: "https://www.rfc-editor.org/rfc/rfc8017" },
		{ label: "NIST SP 800-57, Parte 1, Revisión 5, fortaleza de seguridad y gestión de claves", href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
		{ label: "RFC 8446, TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc8446" },
		{ label: "RFC 7748, acuerdo de claves con curva elíptica", href: "https://www.rfc-editor.org/rfc/rfc7748" },
		{ label: "Peter Shor, algoritmos para la factorización en primos y los logaritmos discretos" },
		{ label: "NIST FIPS 197, Estándar de Cifrado Avanzado", href: "https://csrc.nist.gov/pubs/fips/197/final" },
		{ label: "RFC 6238, TOTP", href: "https://www.rfc-editor.org/rfc/rfc6238" },
		{ label: "Recomendación W3C WebAuthn Level 3 (25 de agosto de 2026)", href: "https://www.w3.org/TR/webauthn-3/" },
		{ label: "Perfil de seguridad OpenID FAPI 2.0" },
		{ label: "RFC 7518, algoritmos JSON Web", href: "https://www.rfc-editor.org/rfc/rfc7518" },
		{ label: "Libro blanco de seguridad de Bitwarden, un ejemplo de arquitectura de bóveda por capas" },
		{ label: "NIST SP 800-193, resiliencia del firmware de la plataforma", href: "https://csrc.nist.gov/pubs/sp/800/193/final" },
		{ label: "NIST IR 8547, guía de transición de octubre de 2026", href: "https://csrc.nist.gov/pubs/ir/8547/final" },
		{ label: "NIST FIPS 203, ML-KEM", href: "https://csrc.nist.gov/pubs/fips/203/final" },
		{ label: "NIST FIPS 204, ML-DSA", href: "https://csrc.nist.gov/pubs/fips/204/final" },
		{ label: "NIST FIPS 205, SLH-DSA", href: "https://csrc.nist.gov/pubs/fips/205/final" },
		{ label: "NIST CSWP 39upd1, agilidad criptográfica" },
		{ label: "RFC 10024, grupos híbridos poscuánticos y tradicionales para TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc10024" },
		{ label: "RFC 9954, intercambio híbrido de claves en TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc9954" },
		{ label: "NIST SP 800-63B-4, autenticación y gestión de autenticadores", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
		{ label: "RFC 4253, seguridad del transporte SSH", href: "https://www.rfc-editor.org/rfc/rfc4253" },
		{ label: "NIST SP 800-227, mecanismos de encapsulación de claves", href: "https://csrc.nist.gov/pubs/sp/800/227/final" },
		{ label: "SEC 2, parámetros de curva elíptica" },
		{ label: "RFC 8032, EdDSA", href: "https://www.rfc-editor.org/rfc/rfc8032" },
		{ label: "RFC 8439, ChaCha20-Poly1305", href: "https://www.rfc-editor.org/rfc/rfc8439" },
		{ label: "NIST FIPS 180-4, Estándar de hash seguro", href: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final" },
		{ label: "RFC 5280, infraestructura de clave pública X.509", href: "https://www.rfc-editor.org/rfc/rfc5280" },
	],
	sections: [
		{
			heading: "1. ¿Qué significaría en realidad romper RSA-2048?",
			blocks: [
				{
					p: "RSA es una familia de técnicas de clave pública, con esquemas separados de [[g:rsa-encryption|cifrado RSA]] y de firma. RSA-2048 identifica una elección de tamaño de clave: el módulo público mide 2.048 bits. Ese número no es la longitud de cada componente de la clave, ni el tamaño del mensaje protegido, ni una afirmación de seguridad de 2.048 bits. La comparación clásica del NIST asocia RSA-2048 con aproximadamente 112 bits de fortaleza de seguridad. [[c:1,2]]",
				},
				{
					p: "La [[g:integer-factorization|factorización de enteros]] es central en una vía para recuperar la capacidad de la clave privada de RSA. En una clave RSA típica de dos primos, el módulo público es el producto de dos primos secretos. Recuperar esos factores, junto con la información pública, habilita las operaciones privadas correspondientes. Un ataque no necesita robar el archivo de la clave privada a su titular legítimo. [[c:1]]",
				},
				{
					p: "Una clave robada, un generador de números aleatorios débil, una falla de implementación y un ataque matemático general son sucesos distintos. Recuperar una clave mal generada no demuestra que puedan recuperarse todas las claves RSA-2048 generadas de manera normal. Una afirmación creíble debe precisar el objetivo, los requisitos previos, el cómputo, la tasa de éxito y la verificación independiente.",
				},
				{
					p: "El alcance también importa. Un ataque práctico contra RSA-2048 no establecería de forma automática el mismo costo contra RSA-3072 o RSA-4096. Tampoco un método de factorización específico de RSA resolvería de forma automática el logaritmo discreto de la [[g:elliptic-curve-cryptography|criptografía de curva elíptica]], ni vencería un cifrado simétrico.",
				},
				{
					p: "Un ataque cuántico con capacidad suficiente es un escenario más amplio. El trabajo de Shor aborda tanto la factorización como los logaritmos discretos, y pone en riesgo a RSA y a los mecanismos clásicos pertinentes de curva elíptica. Esa es una razón para distinguir un incidente limitado a RSA de una migración general a la [[g:post-quantum-cryptography|criptografía poscuántica]]. [[c:5]]",
				},
			],
		},
		{
			heading: "2. Por qué una dependencia de RSA puede afectar varias capas de seguridad",
			blocks: [
				{
					p: "Las dependencias criptográficas de un servicio suelen corresponder a tres funciones. La autenticación establece con qué clave o extremo se comunica un sistema. El establecimiento de claves crea o transporta los secretos necesarios para una sesión protegida. El [[g:symmetric-encryption|cifrado simétrico]] protege el flujo mayor de datos una vez que hay claves adecuadas.",
				},
				{
					p: "Las firmas RSA pueden aparecer en cadenas de certificados de una [[g:public-key-infrastructure|infraestructura de clave pública]], en aserciones de identidad, en mensajes de aplicación y en la verificación de software. El cifrado RSA puede proteger secretos pequeños o claves de cifrado de datos. Los esquemas RSA estandarizados para esos fines son distintos; una firma no debería describirse, sin más, como el cifrado de un mensaje con una clave privada. [[c:1,10,27]]",
				},
				{
					p: "El volumen de datos se protege normalmente con una construcción simétrica, como el cifrado basado en [[g:aes|AES]] o [[g:chacha20-poly1305|ChaCha20-Poly1305]]. Si un atacante recupera una clave de datos a través de una capa de protección que depende de RSA, puede descifrar el contenido correspondiente por el procedimiento normal del cifrado. El cifrado simétrico no tiene por qué haber sufrido una ruptura matemática. [[c:6,25]]",
				},
				{
					p: "Esto crea un problema de dependencia. Una base de datos puede usar AES para sus registros mientras una clave de exportación, de respaldo o de destinatario queda protegida mediante un cifrado RSA afectado. A la inversa, otra base de datos que use AES con claves protegidas de forma independiente puede no tener una vía equivalente de descifrado a partir de una ruptura limitada a RSA.",
				},
				{
					p: "Un certificado también contiene más de una pista útil. El algoritmo de clave pública del propio servidor puede diferir del algoritmo que una autoridad de certificación usa para firmar ese certificado. Revisar solo la clave hoja del sitio web puede dejar pasar una autoridad vulnerable en una cadena de confianza aceptada. [[c:27]]",
				},
			],
		},
		{
			heading: "3. ¿Qué podría hacer un atacante con una clave privada afectada?",
			blocks: [
				{
					p: "Para una clave de descifrado afectada, la preocupación es la confidencialidad. Los textos cifrados RSA capturados pueden revelar los secretos pequeños o las claves de datos envueltas que protegen. El atacante todavía necesita el texto cifrado pertinente, y el formato o la información de protocolo circundante, para usar el secreto recuperado. [[c:1]]",
				},
				{
					p: "Para una clave de firma afectada, la preocupación es la falsificación aceptada. Un atacante podría producir firmas que un verificador trate como provenientes del titular legítimo de la clave. La consecuencia depende de la autoridad de la clave: una clave de servidor, una clave de firma de un [[g:identity-provider|proveedor de identidad]] y una clave de autoridad de certificación no tienen el mismo alcance.",
				},
				{
					p: "Una firma falsificada solo es útil donde el atacante puede presentarla por una vía aceptada. Suplantar un sitio web puede exigir control del enrutamiento del tráfico u otra forma de llegar a la víctima. Una actualización maliciosa todavía tiene que llegar a un verificador que acepte la autoridad de firma afectada. Otros controles pueden limitar la explotación, incluso cuando la barrera de la firma haya fallado.",
				},
				{
					p: "Recuperar la clave de firma de un proveedor de identidad podría permitir aserciones o tokens de autenticación falsificados allí donde el algoritmo y la clave afectados sigan aceptados. La posesión de la credencial de un empleado ordinario es un compromiso de menor alcance. El emisor, la audiencia, la configuración de claves de confianza, las reglas de expiración y los permisos de la aplicación influyen en el resultado. [[c:10]]",
				},
				{
					p: "Desactivar las vías de confianza afectadas puede, por sí mismo, causar interrupciones. Los socios pueden dejar de aceptar aserciones, los dispositivos pueden rechazar actualizaciones y los servicios pueden tener que suspender una integración mientras se despliegan claves y algoritmos de reemplazo. El impacto operativo forma parte del incidente, incluso allí donde no se haya demostrado un robo exitoso.",
				},
			],
		},
		{
			heading: "4. ¿Fallaría HTTPS y el tráfico antiguo se volvería legible?",
			blocks: [
				{
					p: "HTTPS usa [[g:tls|TLS]], que combina autenticación, establecimiento de claves, cifrado y protección de la integridad. Que haya un certificado RSA no significa que RSA cifre cada byte enviado por la conexión. [[c:3]]",
				},
				{
					p: "TLS 1.3 eliminó el intercambio de claves RSA estático. RSA todavía puede usarse en certificados y en firmas de autenticación del handshake, mientras un mecanismo aparte establece los secretos de la sesión. Un handshake típico de clave pública usa [[g:diffie-hellman-key-exchange|Diffie–Hellman]] efímero, a menudo mediante una construcción de curva elíptica. [[c:3,4]]",
				},
				{
					note: "El intercambio híbrido de claves [[g:x25519mlkem768|X25519MLKEM768]] es ahora el predeterminado en los principales navegadores y CDN. El grupo añade [[g:ml-kem|ML-KEM]] a X25519. [[c:18]]",
				},
				{
					p: "Esta separación importa para el tráfico histórico. El compromiso posterior de una clave de autenticación RSA no reconstruye, por sí solo, secretos de sesión borrados que se establecieron mediante un intercambio efímero aparte y que sigue siendo seguro. Esa es la protección pertinente para el [[g:forward-secrecy|secreto hacia adelante]] frente al compromiso posterior de la clave de autenticación.",
				},
				{
					p: "Las sesiones más antiguas que transportaron un secreto mediante RSA tienen una exposición distinta. Si un adversario registró el material de handshake necesario y más tarde recupera la capacidad de descifrado RSA pertinente, puede derivar las claves de sesión. El mecanismo realmente negociado determina qué historial queda expuesto.",
				},
				{
					p: "El secreto hacia adelante no es una garantía contra toda capacidad futura de [[g:cryptanalysis|criptoanálisis]]. Si un atacante futuro puede resolver el propio intercambio efímero a partir de los valores públicos registrados, el tráfico antiguo puede volverse legible sin ninguna clave de autenticación de largo plazo. Una amenaza cuántica con capacidad suficiente contra el [[g:ecdh|ECDH]] clásico difiere, por lo tanto, de una ruptura limitada a RSA. [[c:4,5]]",
				},
				{
					p: "TLS también tiene modos con propiedades distintas. El funcionamiento solo con clave precompartida y los datos tempranos no ofrecen el mismo comportamiento de secreto hacia adelante que un intercambio efímero adecuado. Los logs de claves de sesión, los extremos comprometidos y el texto en claro que se conserva pueden crear exposición fuera del handshake criptográfico. [[c:3]]",
				},
			],
		},
		{
			heading: "5. ¿Qué no se rompería de forma automática?",
			blocks: [
				{
					p: "AES y ChaCha20-Poly1305 no dependen de la factorización de RSA. Un avance específico de RSA no derrota sus algoritmos de forma directa. El contenido que protegen puede, aun así, quedar expuesto si una capa circundante vulnerable revela la clave utilizable. [[c:6,25]]",
				},
				{
					p: "[[g:sha-256|SHA-256]] es una función hash, no un esquema de cifrado RSA. Una ruptura de RSA no crearía de forma automática colisiones de SHA-256 ni invertiría hashes de contraseñas. Una firma RSA que usa SHA-256 puede, aun así, volverse falsificable porque falla el mecanismo de firma, aunque el hash conserve su solidez. [[c:1,26]]",
				},
				{
					p: "Los códigos TOTP de un autenticador usan una construcción basada en un secreto compartido y en un hash. No los generan firmas RSA de clave pública. Una ruptura específica de RSA no calcula de forma directa el código rotativo de cada usuario. El enrolamiento, los respaldos del secreto, las sesiones de inicio de sesión y la recuperación pueden seguir dependiendo de otros servicios vulnerables. [[c:7]]",
				},
				{
					p: "Las credenciales [[g:ecdsa|ECDSA]] y [[g:eddsa|EdDSA]] parten de supuestos matemáticos distintos de los de RSA. Un ataque de factorización limitado a RSA no recupera de forma directa esas claves de firma. WebAuthn admite varios algoritmos, así que hay que revisar la credencial real y la infraestructura que la rodea, en lugar de tratar cada passkey como si fuera igual. [[c:4,8,24]]",
				},
				{
					p: "El mismo principio se aplica a las billeteras de activos digitales. Una billetera cuyas transacciones usan una firma de curva elíptica no queda rota de forma directa solo porque RSA-2048 se vuelva vulnerable. Las plataformas de intercambio, los sistemas de custodia, los inicios de sesión web, las herramientas de recuperación y los canales de actualización que la rodean pueden tener dependencias distintas.",
				},
				{
					p: "La conclusión útil es concreta: una ruptura limitada a RSA no derrota, por asociación, primitivas que no están relacionadas. Sí puede debilitar un producto por la vía particular de confianza, o de protección de claves, que ese producto usa.",
				},
			],
		},
		{
			heading: "6. ¿Qué significaría una ruptura de RSA-2048 para las industrias y los servicios digitales?",
			blocks: [
				{
					p: "Las mayores consecuencias surgirían donde las claves RSA afectadas controlan transacciones de alto valor, registros sensibles, confianza delegada de forma amplia o sistemas difíciles de reemplazar. Las etiquetas de industria, por sí solas, no establecen la exposición. Tanto una plataforma de banca abierta como un vendedor de comercio electrónico pueden usar TLS y, a la vez, depender de arreglos muy distintos de firma de aplicaciones, de pagos y de recuperación.",
				},
				{
					p: "Las comparaciones siguientes son evaluaciones condicionales del impacto en el negocio, no mediciones del uso de RSA ni predicciones de la probabilidad de un incidente. Suponen que una clave RSA-2048 afectada ocupa una función de seguridad pertinente.",
				},
			],
		},
		{
			heading: "6.1 ¿Qué significaría esto para la banca, la banca abierta, el comercio electrónico y otras industrias?",
			blocks: [
				{ figure: "priority-matrix" },
				{ h3: "Banca, banca abierta y pagos" },
				{
					p: "Las falsificaciones aceptadas podrían afectar la autenticación de clientes de API, los mensajes firmados, las aserciones de identidad o la confianza en certificados, allí donde esas capas usen claves RSA afectadas. Las consecuencias posibles incluyen acceso no autorizado, instrucciones fraudulentas, información financiera expuesta e integraciones con socios suspendidas. [[g:fapi|FAPI]] define perfiles de seguridad y protecciones relacionadas; no significa que cada implementación use la misma dependencia de RSA. [[c:9,10]]",
				},
				{ h3: "Comercio electrónico y servicios de pago" },
				{
					p: "Las vías pertinentes incluyen las conexiones del proceso de pago, las API del comercio y del procesador, los mensajes relacionados con el pago, el acceso del personal y la distribución de software. Una confianza comprometida puede permitir suplantación o tráfico de integración malicioso allí donde el atacante cumpla las condiciones restantes. Las bases de datos del comercio no se descifran de forma automática solo porque un certificado del proceso de pago use RSA.",
				},
				{ h3: "Plataformas en la nube, SaaS e identidad empresarial" },
				{
					p: "Una autoridad de firma o un proveedor de identidad puede atender muchas aplicaciones que dependen de esa autoridad o de ese proveedor. Las claves afectadas pueden, por lo tanto, crear dependencias amplias de autenticación y de operación. La revisión debe distinguir las claves de firma del proveedor, las claves de datos del cliente, los límites entre inquilinos y la autoridad de recuperación; una no implica de forma automática el control de todas las demás.",
				},
				{ h3: "Proveedores de software, fabricantes de dispositivos y proveedores de servicios administrados" },
				{
					p: "Una firma aceptada de publicador o de firmware puede influir en una población instalada grande. Una capacidad de falsificación es especialmente grave donde los dispositivos tienen medios limitados para reemplazar claves de confianza o algoritmos de verificación. Los atacantes siguen necesitando una vía de entrega y que la política de actualización acepte esa firma. [[c:12]]",
				},
				{ h3: "Salud y ciencias de la vida" },
				{
					p: "Los registros de pacientes, la información genética, la investigación y los sistemas clínicos crean tanto necesidades de confidencialidad a largo plazo como consecuencias operativas. La exposición inmediata depende de la protección de las claves de almacenamiento, de la autenticación, de las exportaciones, de los respaldos y del acceso de proveedores. La larga vida de los datos también hace pertinente planificar ante el escenario de [[g:harvest-now-decrypt-later|recolectar ahora, descifrar después]]. [[c:13]]",
				},
				{ h3: "Gobierno, defensa y servicios públicos" },
				{
					p: "Los registros clasificados o sensibles, los sistemas de identidad de confianza, las comunicaciones oficiales y los servicios a la ciudadanía pueden crear relaciones de confianza de alta consecuencia. Parte de la información conserva valor mucho después de la transmisión. Los organismos deben evaluar los algoritmos reales y los requisitos aplicables, en lugar de tratar cada sistema del sector público como una sola arquitectura.",
				},
				{ h3: "Infraestructura crítica, telecomunicaciones y operaciones industriales" },
				{
					p: "Los riesgos pueden surgir en la administración remota, el acceso de proveedores, las actualizaciones firmadas y la autenticación de red. La larga vida de los equipos y las ventanas de mantenimiento limitadas pueden dificultar el reemplazo. Una firma rota no daría de forma automática a un atacante el control físico del equipo; la vía de administración aceptada y los controles adicionales determinan esa ruta.",
				},
				{ h3: "Servicios jurídicos, servicios profesionales y organizaciones de investigación" },
				{
					p: "Los archivos confidenciales, la propiedad intelectual, los acuerdos firmados y las comunicaciones privilegiadas pueden conservar valor durante años. Una protección afectada de la clave de cifrado puede exponer registros, mientras que la falsificación de firmas crea un problema distinto de evidencia y de confianza. El significado jurídico de un registro firmado depende de algo más que el algoritmo por sí solo.",
				},
				{
					p: "La prioridad es, por lo tanto, identificar la concentración de autoridad, la vida de la confidencialidad, el valor de la transacción y la dificultad de reemplazo. Esos factores explican por qué una sola dependencia de una autoridad de certificación, o de un publicador de software, puede importar más que una lista larga de extremos ordinarios.",
				},
			],
		},
		{
			heading: "6.2 ¿Qué significaría esto para las bases de datos, los gestores de contraseñas, la autenticación de dos factores y otros servicios?",
			blocks: [
				{ figure: "key-roles" },
				{ h3: "Bases de datos, respaldos y almacenamiento en la nube" },
				{
					p: "Identificar el cifrado de los datos y la jerarquía completa de claves. Un cifrado RSA afectado puede exponer una clave de datos envuelta o un paquete de exportación. Una clave RSA de firma o de acceso puede crear un problema de autenticación sin descifrar de forma directa los registros almacenados. El texto en claro disponible a través de una aplicación comprometida es otra vía distinta.",
				},
				{ h3: "Gestores de contraseñas" },
				{
					p: "Evaluar el cifrado de la bóveda por separado del uso compartido, de las claves de la organización, de la autenticación de la cuenta, del enrolamiento del dispositivo y de la recuperación. Un cifrado simétrico sólido de la bóveda puede coexistir con una vía de clave pública afectada que exponga una clave de bóveda utilizable. Las arquitecturas y las versiones de cuenta difieren; los diseños publicados por los proveedores muestran por qué no basta una etiqueta general de seguro o de roto. [[c:11]]",
				},
				{ h3: "La [[g:two-factor-authentication|autenticación de dos factores]] y las aplicaciones autenticadoras" },
				{
					p: "La primitiva de secreto compartido de TOTP permanece aparte de RSA, pero el servicio que guarda o restaura la semilla puede introducir otras dependencias. Una aserción de identidad falsificada, un extremo de inicio de sesión comprometido o un respaldo expuesto pueden afectar el acceso a la cuenta sin derrotar matemáticamente el generador de códigos. El nombre de un proveedor de seguridad no es evidencia de que un token use el criptosistema RSA. [[c:7,20]]",
				},
				{ h3: "Passkeys y llaves de seguridad" },
				{
					p: "Revisar el algoritmo real de la credencial y su parte de confianza. Una credencial ECDSA o EdDSA tiene una exposición directa distinta de la de RSA. La autenticación del servidor, la atestación cuando se usa, la sincronización de credenciales, la recuperación y el software firmado pueden seguir introduciendo vías de confianza adicionales. Una clave ligada al dispositivo no garantiza que cada servicio circundante sea independiente de RSA. [[c:8]]",
				},
				{ h3: "[[g:single-sign-on|SSO]], proveedores de identidad y tokens de API" },
				{
					p: "Determinar qué claves de firma y qué algoritmos aceptan los verificadores. Una clave de firma del emisor, una vez recuperada, puede permitir falsificaciones aceptadas sin obtener la contraseña ni el autenticador de cada usuario. El remedio debe atender al emisor de confianza y a la política del verificador, no solo a la credencial local del usuario. [[c:10]]",
				},
				{ h3: "Actualizaciones de software, firmware y verificación de arranque" },
				{
					p: "Las firmas de publicador afectadas pueden debilitar el origen aceptado del código allí donde la política de verificación confía en ellas. El reemplazo exige soporte coordinado para claves y algoritmos nuevos. Los controles de entrega, las reglas de versión, los límites del hardware y la protección contra la reversión definen el impacto práctico. [[c:12]]",
				},
				{ h3: "VPN, SSH y administración remota" },
				{
					p: "Revisar por separado la autenticación y el establecimiento de claves de sesión. Una firma RSA afectada de host o de usuario puede crear riesgo de suplantación o de acceso, mientras que la confidencialidad histórica depende del intercambio negociado y de la retención de secretos. La etiqueta del producto, por sí sola, no resuelve ninguna de las dos preguntas. [[c:21]]",
				},
				{ h3: "Correo electrónico y documentos firmados" },
				{
					p: "Las firmas de los mensajes y el cifrado del contenido son capas distintas. Una clave de firma afectada puede permitir una falsificación nueva; una clave de descifrado del destinatario afectada puede exponer un mensaje cifrado o una clave de contenido. El TLS de transporte, el almacenamiento local, los sellos de tiempo de confianza y la protección de archivos introducen dependencias adicionales.",
				},
				{
					p: "Estos servicios se entienden mejor como vías que van de una clave comprometida a una operación aceptada concreta. El diagrama de arriba separa el abuso de firmas de la recuperación de secretos cifrados, e identifica mecanismos que exigen un análisis distinto.",
				},
			],
		},
		{
			heading: "7. ¿Las claves RSA más grandes o las curvas elípticas resolverían el problema?",
			blocks: [
				{
					p: "La respuesta depende del ataque. Los módulos RSA más grandes pueden aumentar el costo de los ataques clásicos pertinentes, pero ese costo debe evaluarse frente al método demostrado. Un resultado sobre RSA-2048 no establece un veredicto universal para cada parámetro más grande, y una clave más grande no es un remedio garantizado sin un análisis.",
				},
				{
					p: "Pasar a un mecanismo de curva elíptica admitido cambia la dependencia matemática. ECDH aporta el acuerdo de claves, mientras que ECDSA y EdDSA aportan las firmas. Son reemplazos distintos para funciones distintas. Pueden evitar una vía específica de factorización limitada a RSA, pero no son soluciones poscuánticas ante un ataque con capacidad suficiente contra los logaritmos discretos. [[c:4,5,24]]",
				},
				{
					p: "La criptografía poscuántica aborda esa amenaza más amplia con construcciones distintas. ML-KEM, estandarizado en FIPS 203, establece material de secreto compartido. [[g:ml-dsa|ML-DSA]] y [[g:slh-dsa|SLH-DSA]], estandarizados en FIPS 204 y FIPS 205, ofrecen opciones de firma distintas. Un [[g:key-encapsulation-mechanism|mecanismo de encapsulación de claves]] no es una firma, y una firma no cifra la sesión. [[c:14-16,22]]",
				},
				{
					p: "El [[g:hybrid-key-establishment|establecimiento híbrido de claves]] puede combinar una contribución tradicional con una contribución poscuántica bajo una construcción especificada. X25519MLKEM768 es un ejemplo concreto en TLS. La propiedad de confidencialidad prevista depende de la función combinadora, de la vinculación con el protocolo, de la implementación y del resultado negociado. La autenticación puede seguir usando un mecanismo clásico distinto. [[c:18,19]]",
				},
				{
					p: "Los plazos de migración deben enunciarse en su contexto. El NIST IR 8547 es una guía informativa. Su informe final de octubre de 2026 describe desaconsejar, después de 2030, el uso de la criptografía vulnerable a la computación cuántica, y no permitirlo, conforme a las normas y guías del NIST, después de 2035, con algunas transiciones específicas de ciertas aplicaciones en fechas anteriores. El informe cita fechas federales más tempranas, las del OMB M-26-15: los sistemas de alto impacto y los sistemas de activos de alto valor necesitan establecimiento de claves poscuántico a más tardar el 31 de diciembre de 2030, y firmas poscuánticas a más tardar el 31 de diciembre de 2031. Esa guía tiene un alcance definido. No predice cuándo se volverá rompible cada clave RSA en el mundo. [[c:13]]",
				},
			],
		},
		{
			heading: "8. ¿Qué deberían hacer las organizaciones antes de un incidente así, y durante él?",
			blocks: [
				{
					p: "Empezar por un inventario criptográfico actual. Para cada dependencia, registrar su propósito, su algoritmo, sus parámetros, el titular de la clave, los verificadores de confianza, la vida de los datos y el procedimiento de reemplazo. Incluir proveedores externos, vías de recuperación, respaldos, exportaciones y dispositivos difíciles de actualizar. [[c:17]]",
				},
				{
					p: "Clasificar la exposición según la función. Identificar qué claves afectadas pueden descifrar secretos, cuáles pueden firmar objetos aceptados y qué autoridades tienen un alcance inusualmente amplio. Separar el riesgo de descifrado histórico de la suplantación activa y de la interrupción operativa.",
				},
				{
					p: "Validar el alcance del incidente antes de elegir un remedio. Una biblioteca de software defectuosa puede exigir una respuesta distinta de la de un ataque general y práctico contra claves RSA-2048 generadas correctamente. Regenerar el mismo tipo vulnerable de clave no basta cuando la ruptura de ese tipo es general.",
				},
				{
					p: "Coordinar el reemplazo a lo largo de las vías de confianza. Los algoritmos de firma nuevos exigen verificadores compatibles y una distribución de claves de confianza. Un establecimiento de claves nuevo exige extremos compatibles. Las autoridades de certificación, los proveedores de identidad, los proveedores de software, los proveedores de hardware y los socios pueden volverse dependencias críticas.",
				},
				{
					p: "Controlar la aceptación de mecanismos heredados y las vías de reserva. Admitir un mecanismo nuevo no cierra una vía anterior si un atacante todavía puede usarla. Los planes operativos de reversión tienen que reflejar si el mecanismo criptográfico anterior sigue siendo aceptable según el modelo de amenaza del incidente.",
				},
				{
					p: "Tratar con honestidad la información almacenada y la que ya se transmitió. Volver a proteger un archivo actual puede ayudar al control de acceso futuro, pero no puede cambiar una copia que un adversario ya obtuvo. Los logs de claves de sesión y la retención de texto en claro exigen su propia revisión.",
				},
				{
					p: "Probar y monitorear la transición. La verificación debe cubrir el comportamiento de seguridad, la interoperabilidad, los tamaños reales de los mensajes, el manejo de fallas y el retiro de las vías de confianza antiguas. Esa capacidad de llevar a cabo los reemplazos y de verificarlos es, en la práctica, la [[g:crypto-agility|agilidad criptográfica]]. [[c:17]]",
				},
			],
		},
		{
			heading: "9. ¿Qué significa esto para HumanAuthn y la autenticación centrada en la persona?",
			blocks: [
				{
					p: "La autenticación centrada en la persona necesita dos conversaciones explícitas: cómo el sistema verifica y autoriza a una persona, y qué operaciones criptográficas aceptan sus verificadores. Reforzar una capa no resuelve la otra.",
				},
				{
					p: "Por ejemplo, una arquitectura que reconstruye una clave de firma después de la verificación humana puede cambiar la exposición asociada a almacenar esa clave privada. No cambia el supuesto matemático del algoritmo de firma. Si un atacante puede derivar, a partir de información pública, una capacidad de firma que los verificadores aceptan, evitar un archivo almacenado de clave privada no elimina esa vía de ataque.",
				},
				{
					p: "Lo mismo vale al elegir curvas elípticas. Una credencial que usa una firma de curva elíptica adecuada tiene una exposición directa distinta de la de una ruptura limitada a RSA. Una amenaza cuántica con capacidad suficiente sigue exigiendo evaluar esa firma clásica y las dependencias de certificados, de recuperación y de software que la rodean.",
				},
				{
					p: "Para HumanAuthn, el criterio útil es una afirmación precisa sobre cada capa desplegada: la verificación de la persona, la firma de la credencial, el establecimiento de claves de la conexión, la protección de los datos almacenados, la autorización y la recuperación. La preparación poscuántica debe identificar los mecanismos reales y la cobertura de migración verificada, en lugar de inferirse de la privacidad biométrica o de una función de prueba de humanidad.",
				},
			],
		},
	],
};
