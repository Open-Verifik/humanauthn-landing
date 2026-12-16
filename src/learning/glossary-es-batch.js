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
			"Detección de ataques de presentación",
			"Plantilla biométrica",
			"Tokenización biométrica",
			"Raíz de confianza de hardware",
		],
		relatedParagraphs: [
			"Autenticación biométrica y Detección de vida explican el reconocimiento y los controles de captura. Verificación de identidad se ocupa de la relación de identidad establecida en el enrolamiento. Prueba de humanidad y Prueba de presencia se ocupan de la participación humana y de su momento.",
			"WebAuthn y Passkey explican la autenticación basada en credenciales. Autenticación, Autorización, Recuperación de cuenta y Raíz de confianza biométrica describen otras partes del diseño de identidad y de acceso.",
			"Detección de ataques de presentación, Plantilla biométrica, Tokenización biométrica y Raíz de confianza de hardware explican los controles de captura, los datos de referencia, las representaciones protegidas y los anclajes del dispositivo.",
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
			"Clave privada",
			"Función de derivación de claves",
		],
		relatedParagraphs: [
			"Cifrado simétrico, AES, Criptografía de clave pública, Clave pública y Firma digital explican los mecanismos principales. Función hash y SHA-256 cubren los resúmenes; TLS e Infraestructura de clave pública muestran cómo los mecanismos sostienen sistemas más amplios.",
			"Secreto hacia adelante, Criptografía poscuántica, Mecanismo de encapsulación de claves, ML-KEM y Criptoagilidad abordan la protección a lo largo del tiempo y los cambios en los sistemas criptográficos.",
			"Clave privada y Función de derivación de claves explican el material de clave protegido y la derivación de claves de trabajo.",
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
];
