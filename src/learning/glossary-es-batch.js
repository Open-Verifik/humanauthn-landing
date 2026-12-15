/**
 * Spanish pages for biometrics-and-trust, cryptographic-foundations, and digital-identity.
 * Slugs stay English. Related labels use the Spanish glossary term when a page exists.
 */

export const glossaryBatchEs = [
	{
		id: "biometrics-and-trust",
		term: "Biometría y confianza",
		aliases: [],
		title: "Biometría y confianza explicadas | HumanAuthn",
		description:
			"Aprenda cómo la biometría respalda la confianza digital mediante el enrolamiento, la verificación en vivo, el procesamiento seguro y los límites claros de lo que demuestra una coincidencia exitosa.",
		topic: "Gestión de identidad y acceso",
		definition:
			"Biometría y confianza describe cómo el reconocimiento de las características biológicas o conductuales de una persona aporta evidencia para decisiones de identidad y de acceso dentro de un marco definido de seguridad y privacidad.",
		sections: [
			{
				heading: "¿Qué significan la biometría y la confianza?",
				paragraphs: [
					"La biometría usa características como los rasgos faciales, las huellas dactilares o los patrones de voz para ayudar a reconocer a una persona. La confianza se refiere a si un servicio tiene evidencia suficiente para basarse en una afirmación determinada. Unir ambas cosas significa preguntar qué establece un resultado biométrico, cómo se obtuvo y qué decisión puede respaldar de forma razonable.",
					"La expresión es un concepto general, no el nombre de un estándar de autenticación. Una comparación facial puede ayudar a conectar a un cliente que regresa con un enrolamiento. Una comprobación de huella dactilar puede activar una credencial del dispositivo. Estas interacciones usan biometría, pero establecen relaciones distintas y exponen información a partes distintas.",
					"En la guía de autenticación de NIST, la comparación biométrica es probabilística y las características biométricas no se tratan como secretos. Un resultado de coincidencia es, por lo tanto, evidencia dentro de un proceso, y no una afirmación infalible sobre la identidad. El servicio también debe considerar la calidad del enrolamiento, la integridad de la captura, la resistencia a ataques y la forma en que el resultado llega a la aplicación.",
					"Para HumanAuthn, el foco práctico es la relación entre una interacción digital y una persona inscrita. Esa relación puede complementar el inicio de sesión basado en credenciales, mientras la aplicación conserva la responsabilidad de los permisos, la seguridad de la sesión y la recuperación.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Establecer la relación de enrolamiento. El servicio determina primero qué persona o cuenta representa la referencia biométrica. La verificación de identidad, cuando se exige, conecta a un solicitante con evidencia de identidad aceptada. Una coincidencia posterior no puede corregir un enrolamiento que asoció a la persona equivocada con una cuenta. La verificación de identidad y el enrolamiento establecen, por lo tanto, una parte importante de la confianza circundante.",
					"Seleccionar la tarea de reconocimiento. La verificación uno a uno compara una muestra con la referencia asociada a una identidad afirmada. La identificación uno a muchos busca candidatos posibles en una colección. Responden preguntas distintas; un resultado de verificación no establece que la persona no tenga otras cuentas en ningún lugar.",
					"Evaluar la captura actual. El sistema necesita una entrada adecuada y controles apropiados para la amenaza. La detección de ataques de presentación aborda los ataques presentados a un sensor, mientras los controles del canal de captura abordan riesgos como los medios inyectados. La evidencia de vida y la comparación con una persona inscrita aportan partes distintas de la decisión.",
					"Validar el resultado en su contexto. La aplicación asocia un resultado aceptado con la cuenta prevista y la solicitud actual. Una coincidencia exitosa anterior no debe convertirse en la aprobación de una acción no relacionada. Para un pago o un cambio de recuperación, el servicio puede exigir evidencia reciente vinculada a esa operación.",
					"Entender el límite del procesamiento. Un autenticador local, un servicio remoto de verificación y una arquitectura diseñada para evitar una base central de datos biométricos tienen flujos de datos distintos. El modelo biométrico local de WebAuthn, por ejemplo, no revela esos datos biométricos al sitio web. La aplicación recibe una respuesta de credencial, no la imagen facial ni la huella dactilar subyacentes.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"La biometría puede ayudar a que las interacciones con la cuenta sean usables y estén más estrechamente conectadas con la persona inscrita. Su valor es más claro cuando un servicio identifica una brecha específica: verificar al cliente que regresa antes de un cambio importante, por ejemplo, en lugar de suponer que el acceso a una sesión del navegador es suficiente.",
					"La confianza también depende de cómo el sistema maneja los errores. Una falsa coincidencia puede admitir a un impostor; una falsa no coincidencia puede rechazar a una persona legítima. La evaluación debe considerar la población prevista, los dispositivos, las condiciones de captura y los métodos de ataque. Un solo porcentaje de exactitud no describe todos los aspectos del desempeño operativo.",
					"La privacidad forma parte de esta relación. Las organizaciones deben entender qué capturas en bruto, plantillas, datos derivados y registros existen, quién puede acceder a ellos y durante cuánto tiempo permanecen disponibles. Cifrar una base de datos biométricos protege la información almacenada conforme a un diseño de gestión de claves; es distinto de una arquitectura que evita conservar esa base de datos.",
					"Una coincidencia exitosa no establece la identidad legal, la unicidad global, el consentimiento informado ni la autoridad para realizar todas las acciones. Esas afirmaciones requieren su propia evidencia y sus propias políticas. Las explicaciones claras ayudan a los clientes a entender el control y ayudan a los equipos de seguridad a evaluar la garantía que realmente aporta.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Cambios en la cuenta del cliente: un portal conserva su inicio de sesión habitual con passkey y solicita una verificación reciente de la persona antes de cambiar un destino de recuperación. La aplicación vincula el resultado con ese cambio y envía la notificación de cuenta correspondiente.",
					"Acceso de la fuerza laboral: un empleador inscribe a un empleado mediante un proceso controlado y usa un método de verificación apropiado para el acceso sensible. El estado laboral y los permisos del puesto siguen siendo condiciones separadas, que pueden cambiar con independencia de una coincidencia biométrica.",
					"Portales de salud: un proveedor puede usar la verificación de la persona para reforzar la conexión entre un paciente que regresa y un registro existente. También necesita una vía controlada para las personas que no pueden completar el control estándar y un proceso para corregir errores de enrolamiento.",
				],
			},
		],
		related: [
			"Autenticación biométrica",
			"Detección de vida",
			"Verificación de identidad",
			"Prueba de humanidad",
			"Prueba de presencia",
			"WebAuthn",
			"Passkey",
			"Autenticación",
			"Autorización",
			"Recuperación de cuenta",
			"Raíz de confianza biométrica",
		],
		relatedParagraphs: [
			"Autenticación biométrica y Detección de vida explican el reconocimiento y los controles de captura. Verificación de identidad se ocupa de la relación de identidad establecida en el enrolamiento. Prueba de humanidad y Prueba de presencia se ocupan de la participación humana y de su momento.",
			"WebAuthn y Passkey explican la autenticación basada en credenciales. Autenticación, Autorización, Recuperación de cuenta y Raíz de confianza biométrica describen otras partes del diseño de identidad y de acceso.",
		],
		references: [
			{
				label: "NIST SP 800-63B-4, sección 3.2.3: Uso de la biometría",
				href: "https://pages.nist.gov/800-63-4/sp800-63b/authenticators/#biometric_use",
			},
			{
				label: "NIST SP 800-63A-4: Verificación de identidad y enrolamiento",
				href: "https://pages.nist.gov/800-63-4/sp800-63a.html",
			},
			{
				label: "W3C Web Authentication Level 2, sección 14.3: Reconocimiento biométrico local del autenticador",
				href: "https://www.w3.org/TR/webauthn-2/#sctn-biometric-privacy",
			},
		],
	},
	{
		id: "cryptographic-foundations",
		term: "Fundamentos criptográficos",
		aliases: [],
		title: "¿Qué son los fundamentos criptográficos? | HumanAuthn",
		description:
			"Comprenda los fundamentos de la criptografía: el cifrado, los hashes, las firmas, el establecimiento de claves, la aleatoriedad y la gestión de claves que los conecta.",
		topic: "Criptografía y seguridad",
		definition:
			"Los fundamentos criptográficos son las técnicas matemáticas, los algoritmos y los principios de gestión de claves que se usan para proteger la información y verificar las interacciones digitales.",
		sections: [
			{
				heading: "¿Qué son los fundamentos criptográficos?",
				paragraphs: [
					"Los fundamentos criptográficos son los componentes que sostienen las comunicaciones seguras, los datos protegidos y la evidencia digital verificable. Explican cómo un sistema puede mantener la confidencialidad de la información, detectar cambios no autorizados, establecer secretos compartidos y verificar firmas sin tratar todas las tareas de seguridad como la misma operación.",
					"La expresión describe un campo de conceptos de apoyo, no un algoritmo o un producto. Una aplicación segura combina primitivas adecuadas mediante un protocolo definido. También necesita una implementación correcta, entradas de confianza y políticas para gestionar las claves de las que dependen esas operaciones.",
					"El cifrado, el hash y la firma tienen propósitos distintos. El cifrado protege información legible para que pueda recuperarse con la clave apropiada. El hash produce un resumen, no un texto cifrado reversible. La firma crea evidencia que puede comprobarse con una clave de verificación correspondiente. Confundir estas funciones conduce a afirmaciones engañosas sobre lo que un sistema protege.",
					"Para las integraciones de HumanAuthn, estas distinciones ayudan a separar la evidencia sobre una persona de la protección de los mensajes y las credenciales que transportan esa evidencia. Un resultado criptográfico sólido sigue necesitando una conexión confiable con la cuenta, la solicitud y la política de la aplicación previstas.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"El cifrado simétrico protege los datos con material de clave secreta compartida. AES es un ejemplo de uso amplio. Las aplicaciones reales deben seleccionar un modo o una construcción apropiados y cumplir sus requisitos; nombrar AES por sí solo no describe cómo un sistema completo maneja la integridad, los nonces o la protección de la clave.",
					"Las técnicas de clave pública usan claves públicas y privadas relacionadas para tareas determinadas. En un esquema de firma digital, la clave privada firma y la clave pública verifica. La verificación de la firma respalda la integridad y una relación con la clave de firma. No cifra el contenido firmado ni establece, por sí sola, que las afirmaciones del contenido sean verdaderas.",
					"Las funciones hash producen resúmenes compactos. SHA-256 es un ejemplo concreto que se usa dentro de construcciones más amplias. Un hash simple no establece quién creó un mensaje, porque alguien que cambia tanto el mensaje como su hash no protegido puede reemplazarlos juntos. Un código de autenticación de mensajes como HMAC añade una clave secreta a un mecanismo de integridad y autenticación.",
					"El establecimiento de claves permite a los participantes obtener material secreto compartido mediante un protocolo apropiado. La derivación de claves produce después claves para propósitos determinados a partir de material de entrada adecuado. HKDF ilustra cómo una función de derivación puede respaldar un protocolo; no convierte una entrada fácil de adivinar en un secreto impredecible solo por procesarla.",
					"La aleatoriedad y la gestión de claves sostienen todo el diseño. Las claves secretas requieren una generación y una protección adecuadas. Los desafíos y los nonces tienen requisitos de frescura o de unicidad específicos del protocolo. La organización también debe manejar el acceso a las claves, sus usos permitidos, su reemplazo, su retiro y su compromiso. La gestión del ciclo de vida de las claves forma parte del fundamento, y no es una tarea opcional posterior a la elección de un algoritmo.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Entender los fundamentos hace más fácil evaluar las afirmaciones de seguridad. Una afirmación de que los datos están cifrados deja preguntas prácticas sin respuesta: qué datos, dónde se descifran, quién controla la clave y qué ocurre después de que una cuenta o una clave queda comprometida. Esos detalles determinan si la protección corresponde a la amenaza real.",
					"El mismo razonamiento se aplica a la identidad. Una firma puede establecer que una clave produjo una respuesta, mientras el enrolamiento establece por qué la aplicación asocia esa clave con una cuenta. Un resultado de verificación de la persona aporta otro tipo de evidencia. La aplicación debe combinar estos hechos de forma deliberada, en lugar de interpretar cualquier éxito criptográfico como una prueba completa de identidad o de autorización.",
					"Los protocolos coordinan los componentes. TLS 1.3, por ejemplo, combina el establecimiento de claves, los mecanismos de autenticación, la derivación de claves y el cifrado autenticado para proteger una conexión. Su confidencialidad no reemplaza los permisos de la aplicación ni protege la información después de que un extremo autorizado la ha expuesto.",
					"Los fundamentos también respaldan el cambio. Una organización que entiende dónde se usan los algoritmos y las claves puede evaluar los requisitos de migración sin suponer que todos los componentes deben cambiar de la misma manera. ML-KEM es un ejemplo de mecanismo poscuántico para establecer secretos compartidos; tiene un papel distinto del de un algoritmo de firma digital.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Portales seguros de clientes: un servicio usa un protocolo de transporte seguro para la conexión, un mecanismo de credencial para el inicio de sesión y una política del lado del servidor para el acceso. Estos controles cooperan, y cada uno aborda una parte distinta de la interacción.",
					"Resultados de verificación firmados: una aplicación valida el emisor esperado y el contenido protegido, y después comprueba que el resultado pertenece a su solicitud actual. Debe rechazar un resultado firmado correctamente que esté destinado a otro receptor o a una operación anterior cuando el protocolo exige esa distinción.",
					"Registros de negocio cifrados: una organización protege los registros almacenados conforme a un diseño documentado de gestión de claves. Las disposiciones de respaldo, recuperación y reemplazo de claves determinan si los usuarios legítimos pueden recuperar los datos después de una falla y qué acceso podría obtener un atacante a partir de un respaldo robado.",
				],
			},
		],
		related: [
			"Cifrado simétrico",
			"AES",
			"Criptografía de clave pública",
			"Clave pública",
			"Firma digital",
			"Función hash",
			"SHA-256",
			"TLS",
			"Infraestructura de clave pública",
			"Secreto hacia adelante",
			"Criptografía poscuántica",
			"Mecanismo de encapsulación de claves",
			"ML-KEM",
			"Criptoagilidad",
		],
		relatedParagraphs: [
			"Cifrado simétrico, AES, Criptografía de clave pública, Clave pública y Firma digital explican los mecanismos principales. Función hash y SHA-256 cubren los resúmenes; TLS e Infraestructura de clave pública muestran cómo los mecanismos sostienen sistemas más amplios.",
			"Secreto hacia adelante, Criptografía poscuántica, Mecanismo de encapsulación de claves, ML-KEM y Criptoagilidad abordan la protección a lo largo del tiempo y los cambios en los sistemas criptográficos.",
		],
		references: [
			{ label: "NIST FIPS 197: Estándar de cifrado avanzado", href: "https://csrc.nist.gov/pubs/fips/197/final" },
			{ label: "NIST FIPS 186-5: Estándar de firma digital", href: "https://csrc.nist.gov/pubs/fips/186-5/final" },
			{ label: "NIST FIPS 180-4: Estándar de hash seguro", href: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final" },
			{ label: "RFC 2104: HMAC", href: "https://www.rfc-editor.org/rfc/rfc2104.html" },
			{ label: "RFC 5869: HKDF", href: "https://www.rfc-editor.org/rfc/rfc5869.html" },
			{
				label: "NIST SP 800-57 Parte 1, Revisión 5: Recomendación para la gestión de claves",
				href: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final",
			},
			{ label: "RFC 8446: TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc8446.html" },
			{ label: "NIST FIPS 203: ML-KEM", href: "https://csrc.nist.gov/pubs/fips/203/final" },
		],
	},
	{
		id: "digital-identity",
		term: "Identidad digital",
		aliases: [],
		title: "¿Qué es la identidad digital? Explicada | HumanAuthn",
		description:
			"Aprenda qué significa la identidad digital, cómo trabajan juntos los identificadores, los atributos, las credenciales y la autenticación, y por qué la identidad depende del contexto.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La identidad digital es la representación digital, específica de un contexto, de una persona u otra entidad, expresada mediante identificadores, atributos y afirmaciones que usa un servicio o un sistema.",
		sections: [
			{
				heading: "¿Qué es la identidad digital?",
				paragraphs: [
					"La identidad digital permite a un servicio en línea distinguir a los sujetos con los que interactúa y asociarles la información pertinente. Una cuenta de cliente, un registro de empleado y una credencial profesional pueden representar, cada uno, aspectos de la identidad de una persona en un entorno determinado.",
					"Una identidad digital no es necesariamente una copia completa de una identidad legal. Un foro de discusión puede aceptar una cuenta seudónima, mientras un proceso de alta regulado puede necesitar atributos de identidad verificados. Las Directrices de identidad digital de NIST enfatizan el contexto: una persona puede tener varias identidades digitales, y la persona del mundo real detrás de una cuenta puede no ser conocida.",
					"Un identificador distingue a un sujeto dentro de un sistema; los ejemplos incluyen un número de cuenta o un identificador de sujeto emitido por un proveedor. Un atributo describe una propiedad, como el estado laboral. Una afirmación es una declaración sobre un sujeto. Una credencial empaqueta o vincula información en una forma que un verificador puede evaluar conforme a un modelo de confianza aplicable.",
					"Estos elementos son distintos del autenticador usado para el inicio de sesión. Una passkey puede ayudar a autenticar una cuenta sin contener todo el registro de identidad de la persona. HumanAuthn puede aportar verificación contra una persona inscrita dentro de un diseño de identidad más amplio, mientras la aplicación determina qué atributos y permisos son pertinentes.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Establecer el registro de identidad. El servicio decide qué sujeto necesita reconocer y qué información es necesaria. Donde importa la garantía de identidad, la verificación de identidad evalúa la evidencia y conecta al solicitante con la identidad afirmada. Un servicio seudónimo puede usar una política de enrolamiento distinta sin pretender que se ha verificado la identidad legal.",
					"Asociar formas aprobadas de autenticar. La cuenta se conecta con autenticadores adecuados mediante un proceso controlado de enrolamiento. El inicio de sesión posterior comprueba la evidencia aceptada para esa cuenta. Un inicio de sesión exitoso no confirma de forma automática que todos los atributos del perfil sean exactos o sigan vigentes.",
					"Comunicar las afirmaciones cuando haga falta. En un acuerdo federado, una aplicación se apoya en un proveedor de identidad conforme a un protocolo y una política acordados. Las aserciones de federación transportan información de autenticación o del suscriptor a través de ese límite. La aplicación receptora debe validar la aserción y asignar su sujeto a la cuenta local correcta.",
					"Evaluar las credenciales en su contexto. Una credencial verificable puede expresar afirmaciones emitidas por una organización, como una calificación universitaria. El verificador necesita un motivo para confiar en el emisor respecto de esas afirmaciones y debe aplicar los controles pertinentes de validez, estado y presentación. La protección criptográfica no hace que todos los emisores sean autoridad para todos los propósitos.",
					"Mantener la relación a lo largo del tiempo. Las personas cambian de trabajo, reemplazan dispositivos, corrigen nombres y pierden el acceso a los autenticadores. Los registros de identidad, las credenciales y los permisos necesitan procesos apropiados de actualización y de recuperación. Cerrar una cuenta o terminar una relación también debe afectar el acceso allí donde se había confiado en esa relación.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"La identidad digital conecta las decisiones en línea con los sujetos correctos. Cuando esa conexión falla, un servicio puede revelar la información de un cliente a otro, aceptar a un suplantador o asociar a un solicitante genuino con el registro equivocado. Las relaciones de identidad confiables ayudan a prevenir estos errores y hacen que las decisiones sean más fáciles de explicar.",
					"La información necesaria varía según la tarea. Demostrar la elegibilidad para un servicio puede exigir un atributo determinado sin exigir un perfil completo de identidad. Una aplicación de negocio puede necesitar saber que alguien es un empleado activo, mientras otra aplicación necesita una calificación profesional verificada. Recoger todos los atributos disponibles aumenta la exposición sin mejorar necesariamente la decisión.",
					"Las distintas arquitecturas distribuyen la responsabilidad de forma distinta. Un servicio puede mantener sus propias cuentas, apoyarse en la federación o aceptar credenciales presentadas por un titular. Ninguna de estas opciones garantiza de forma automática la privacidad, el anonimato, la descentralización o la seguridad. Los identificadores reales, los flujos de datos, las relaciones de confianza y la implementación determinan esas propiedades.",
					"La autenticación y la autorización siguen siendo cosas separadas. OpenID Connect ofrece una forma estándar de comunicar la autenticación y las afirmaciones del usuario, pero una aplicación sigue controlando sus permisos. Del mismo modo, un resultado reciente de verificación de la persona puede reforzar la confianza en el participante sin demostrar que tiene derecho a aprobar un pago o a leer un registro determinado.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Banca de clientes: un cliente completa el proceso de enrolamiento exigido y después se autentica en la cuenta. El banco mantiene la relación de identidad, mientras la titularidad de la cuenta, los límites de transacción y las reglas de aprobación determinan qué acciones financieras están disponibles.",
					"Aplicaciones de empleados: una organización puede suministrar aserciones de inicio de sesión a varios sistemas de negocio. Cada sistema vincula el sujeto afirmado con sus propios registros y permisos. Un cambio de función del empleado debe llegar a las aplicaciones que dependen de esa relación laboral.",
					"Calificaciones profesionales: una persona presenta una credencial emitida por una institución aceptada. El destinatario comprueba la credencial y cualquier conexión exigida con quien la presenta. Tener una credencial sobre una calificación no establece de forma automática el empleo actual ni la autoridad para actuar en nombre de una organización.",
					"Cambios de cuenta con HumanAuthn: un servicio puede exigir verificación contra la persona inscrita antes de una actualización sensible del perfil. El resultado se usa para esa solicitud, mientras el servicio comprueba por separado los derechos de la cuenta y registra el cambio autorizado.",
				],
			},
		],
		related: [
			"Verificación de identidad",
			"Autenticación",
			"Autorización",
			"Recuperación de cuenta",
			"Clave pública",
			"Firma digital",
			"Infraestructura de clave pública",
			"Credencial verificable",
			"Prueba de humanidad",
			"Prueba de presencia",
			"Prueba de autenticidad",
			"WebAuthn",
			"Passkey",
			"HumanAuthn",
		],
		relatedParagraphs: [
			"Verificación de identidad, Autenticación, Autorización y Recuperación de cuenta explican el ciclo de vida de la identidad. Clave pública, Firma digital, Infraestructura de clave pública y Credencial verificable explican los mecanismos usados para proteger e intercambiar evidencia de identidad.",
			"Prueba de humanidad, Prueba de presencia y Prueba de autenticidad distinguen afirmaciones específicas sobre la participación y la evidencia. WebAuthn y Passkey explican las credenciales de cuenta; HumanAuthn aporta un enfoque centrado en la verificación contra una persona inscrita.",
		],
		references: [
			{ label: "NIST SP 800-63-4: Directrices de identidad digital", href: "https://pages.nist.gov/800-63-4/sp800-63.html" },
			{
				label: "NIST SP 800-63A-4: Verificación de identidad y enrolamiento",
				href: "https://pages.nist.gov/800-63-4/sp800-63a.html",
			},
			{ label: "NIST SP 800-63C-4: Federación y aserciones", href: "https://pages.nist.gov/800-63-4/sp800-63c.html" },
			{ label: "W3C Verifiable Credentials Data Model 2.0", href: "https://www.w3.org/TR/vc-data-model-2.0/" },
			{
				label: "OpenID Connect Core 1.0, con el conjunto de erratas 2",
				href: "https://openid.net/specs/openid-connect-core-1_0.html",
			},
		],
	},
];
