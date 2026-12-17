/** Guía en español: qué es la autenticación multifactor. Mismos slug, categoría e ids de glosario que el artículo en inglés. */

export const mfaArticleEs = {
	slug: "multi-factor-authentication",
	category: "identity",
	date: "2026-12-17",
	title: "¿Qué es la autenticación multifactor (MFA) y cómo funciona?",
	metaTitle: "¿Qué es la MFA? Métodos, passkeys y recuperación — HumanAuthn",
	description:
		"Aprenda cómo funciona la autenticación multifactor, compare los métodos de MFA y las passkeys, y entienda la resistencia al phishing, la biometría, las sesiones y la recuperación de cuenta.",
	summary:
		"La autenticación multifactor combina distintos tipos de evidencia de autenticación para proteger una cuenta. Su eficacia depende de los factores, del protocolo y de cómo se manejan el enrolamiento, las sesiones y la recuperación.",
	related: ["security-token"],
	glossaryTerms: [
		"authentication",
		"identity-proofing",
		"identity-provider",
		"digital-identity",
		"two-factor-authentication",
		"single-sign-on",
		"openid-connect",
		"saml",
		"passkey",
		"webauthn",
		"public-key",
		"private-key",
		"public-key-cryptography",
		"digital-signature",
		"hardware-root-of-trust",
		"liveness-detection",
		"presentation-attack-detection",
		"proof-of-humanity",
		"proof-of-presence",
		"proof-of-authenticity",
		"biometric-template",
		"biometric-tokenization",
		"biometric-root-of-trust",
		"phishing",
		"account-recovery",
		"zero-trust",
		"authorization",
		"oauth-2",
		"access-token",
		"dpop",
		"tls",
		"scim",
		"customer-identity-and-access-management",
	],
	intro: [
		"Una contraseña seguida de un código de autenticador es un ejemplo conocido. Una passkey activada con un PIN o una comprobación biométrica exigidos puede ofrecer otro patrón, sin pedir al cliente que escriba una contraseña aparte.",
		"Entender esas diferencias ayuda a las organizaciones a elegir una autenticación que encaje tanto con la persona como con la operación que se protege.",
	],
	sections: [
		{
			heading: "¿Qué es la autenticación multifactor (MFA)?",
			blocks: [
				{
					p: "La autenticación multifactor es un proceso de [[g:authentication|autenticación]] que exige evidencia de al menos dos categorías de factores distintas: algo que sabes, algo que tienes o algo que eres.",
				},
				{
					p: "El propósito es que una contraseña robada, u otro factor comprometido, no baste por sí solo. El sistema debe validar de verdad la combinación exigida; mostrar otro aviso no establece la MFA.",
				},
				{
					p: "La MFA también tiene un alcance definido. Autentica una cuenta con el método elegido. No establece de forma automática una identidad legal, no determina todos los permisos ni demuestra la aprobación de un pago concreto.",
				},
				{
					p: "Por ejemplo, un empleado puede completar la MFA con éxito y aun así no tener permiso para aprobar una factura. El resultado del inicio de sesión y la decisión de negocio responden preguntas distintas.",
				},
			],
		},
		{
			heading: "¿Por qué importa la MFA?",
			blocks: [
				{
					p: "Las contraseñas se reutilizan, se revelan mediante phishing o quedan expuestas en la brecha de otro servicio. Un segundo factor, protegido por separado, puede hacer que esa contraseña no baste para un inicio de sesión correcto.",
				},
				{
					p: "Para los clientes, esto puede proteger el acceso a registros personales y a la configuración de la cuenta. Para los empleados, puede proteger sistemas de negocio compartidos y herramientas de administración. El beneficio depende de qué ataques resiste la combinación elegida.",
				},
				{
					p: "[[x:https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3355d59|CISA recomienda la MFA resistente al phishing]] y la distingue de mejoras interinas como la coincidencia de números. Las organizaciones deben, por lo tanto, evaluar el método, y no solo si está marcada una casilla de MFA.",
				},
			],
		},
		{
			heading: "¿Cuáles son los tres factores de autenticación?",
			blocks: [
				{
					p: "Un factor describe el tipo de evidencia que se comprueba. Un método describe cómo se produce y se verifica esa evidencia.",
				},
				{
					table: {
						headers: ["Categoría de factor", "Qué establece", "Ejemplos"],
						rows: [
							["Conocimiento: algo que sabes", "Conocimiento de un secreto aceptado", "Una contraseña de la cuenta o un PIN de activación del autenticador"],
							["Posesión: algo que tienes", "Control de un autenticador aceptado", "Una llave de seguridad, un autenticador de teléfono registrado o una credencial de passkey"],
							["Inherencia: algo que eres", "Una comparación biométrica bajo un método definido", "Verificación de huella o facial dentro de un diseño de autenticación aceptado"],
						],
					},
				},
				{
					p: "La [[x:https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html|guía de MFA de OWASP]] explica la distinción entre los tipos de factor y los métodos usados para combinarlos. Dos contraseñas siguen siendo dos secretos de conocimiento. No se convierten en MFA solo porque se escriban en pantallas distintas.",
				},
				{
					p: "Una contraseña de un solo uso generada es otra distinción importante. Escribir un código de autenticador demuestra el acceso al generador correspondiente; teclear el código no lo convierte en un factor de secreto memorizado.",
				},
				{
					p: "La separación de factores importa porque un solo compromiso puede exponer varias comprobaciones aparentes. Si un atacante controla el mismo entorno de aplicación que guarda y libera cada credencial exigida, contar esas credenciales dice poco sobre la protección resultante.",
				},
			],
		},
		{
			heading: "¿Cómo funciona la MFA?",
			blocks: [
				{
					p: "Un flujo completo de MFA empieza antes del primer inicio de sesión y continúa después de que la persona obtiene acceso.",
				},
				{
					p: "Establece la relación con la cuenta. El servicio crea una cuenta y aplica su política de enrolamiento. Cuando hace falta una garantía sobre una identidad declarada, la [[g:identity-proofing|verificación de identidad]] aporta la evidencia pertinente. La [[x:https://pages.nist.gov/800-63-4/sp800-63a.html|guía de verificación del NIST]] trata esto como un proceso distinto de la autenticación posterior.",
				},
				{
					p: "Vincula los autenticadores aceptados. El servicio registra las credenciales o los mecanismos que la cuenta puede usar. Agregar un autenticador nuevo es una operación sensible de la cuenta, no una preferencia de perfil sin restricciones.",
				},
				{
					p: "Solicita la evidencia exigida. En el inicio de sesión, el servicio desafía a la persona mediante los métodos compatibles. Un autenticador de clave pública puede exigir un PIN o una activación biométrica locales antes de poder responder.",
				},
				{
					p: "Valida la combinación. El verificador comprueba los secretos o las respuestas criptográficas pertinentes, su relación con la cuenta y las condiciones de frescura y de solicitud del protocolo.",
				},
				{
					p: "Establece un acceso controlado. La aplicación crea una sesión adecuada y aplica los permisos. Las operaciones posteriores pueden exigir una autenticación más fuerte o más reciente, según su política.",
				},
				{
					p: "Un [[g:identity-provider|proveedor de identidad]] puede hacer la autenticación para las aplicaciones conectadas. La [[x:https://pages.nist.gov/800-63-4/sp800-63c.html|guía de federación del NIST]] describe cómo las partes de confianza reciben y evalúan las aserciones de esos proveedores.",
				},
				{
					p: "Ese arreglo no quita la responsabilidad de la aplicación. La aplicación debe validar el resultado, asignarlo a la [[g:digital-identity|identidad digital]] correcta y decidir a qué recursos puede acceder la cuenta.",
				},
			],
		},
		{
			heading: "¿En qué se diferencian la MFA, la 2FA, la verificación en dos pasos y el SSO?",
			blocks: [
				{
					p: "Estos términos describen aspectos distintos de una experiencia de acceso.",
				},
				{
					table: {
						headers: ["Término", "Qué describe", "Distinción importante"],
						rows: [
							["Autenticación multifactor", "Autenticación con al menos dos categorías de factores", "Las categorías de factores importan más que el número de pantallas"],
							["Autenticación de dos factores", "MFA que usa exactamente dos categorías de factores", "La 2FA es un subconjunto de la MFA"],
							["Verificación en dos pasos", "Una interacción que se completa en dos pasos", "La etiqueta por sí sola no especifica categorías de factores independientes"],
							["Autenticación sin contraseña", "Autenticación sin una contraseña del servicio", "Puede ser de un solo factor o multifactor"],
							["Inicio de sesión único", "Reutilización de un inicio de sesión aceptado en aplicaciones conectadas", "No especifica la fortaleza de la autenticación original"],
						],
					},
				},
				{
					p: "La [[g:two-factor-authentication|autenticación de dos factores]] puede usar una contraseña y un código basado en la posesión. Un autenticador multifactor puede, en cambio, combinar la posesión con una activación local exigida en una sola interacción coordinada.",
				},
				{
					p: "El [[g:single-sign-on|inicio de sesión único]] puede apoyarse en la MFA del proveedor de identidad. Protocolos como [[g:openid-connect|OpenID Connect]] y [[g:saml|SAML]] transportan los resultados de autenticación en formatos distintos. No eligen, por sí solos, los factores que el proveedor debe usar.",
				},
				{
					p: "Una pantalla conocida de SSO no debe confundirse, por lo tanto, con evidencia de que se aplicó una política concreta de MFA.",
				},
			],
		},
		{
			heading: "¿Qué métodos de MFA hay?",
			blocks: [
				{
					p: "Los métodos difieren en la exposición al phishing, la interacción de la persona, la gestión de credenciales y la recuperación. La tabla supone que el servicio implementa y valida de forma correcta el método elegido.",
				},
				{
					table: {
						headers: ["Método", "Combinación típica de factores", "Protección frente al phishing", "Consideración principal"],
						rows: [
							["Contraseña y código SMS", "Evidencia de conocimiento y de posesión", "Los códigos se pueden retransmitir; no es resistente al phishing", "Toma del número de teléfono y dependencia de las telecomunicaciones"],
							["Contraseña y OTP de una app autenticadora", "Conocimiento y posesión", "Los códigos se pueden retransmitir; no es resistente al phishing", "Proteger el secreto de la OTP y su ruta de recuperación"],
							["Contraseña y aprobación push básica", "Conocimiento y posesión", "La aprobación se puede manipular; no es inherentemente resistente al phishing", "Evitar aprobaciones a ciegas y el abuso de avisos repetidos"],
							["Llave de seguridad FIDO", "Posesión; agrega conocimiento o inherencia cuando se exige", "FIDO/WebAuthn aporta mecanismos resistentes al phishing", "Un toque por sí solo no es un segundo factor"],
							["Passkey con verificación de usuario exigida", "Posesión más un PIN local o un factor biométrico aceptados", "Usa la autenticación de FIDO vinculada al servicio", "Exigir la verificación del usuario y evaluar todo el despliegue"],
						],
					},
				},
				{ h3: "Códigos OTP y aprobaciones push" },
				{
					p: "Una aplicación autenticadora puede generar códigos basados en el tiempo con [[x:https://www.rfc-editor.org/rfc/rfc6238.html|TOTP]]. El servicio comprueba el código según sus reglas de validación. Como la persona puede escribirlo en una página engañosa, un código de vida corta todavía se puede retransmitir al servicio real.",
				},
				{
					p: "La aprobación push pide a la persona que responda a una solicitud de inicio de sesión desde una aplicación registrada. Los avisos no solicitados y repetidos pueden presionar a alguien para que apruebe un ataque. La [[x:https://www.cisa.gov/sites/default/files/publications/fact-sheet-implement-number-matching-in-mfa-applications-508c.pdf|guía de coincidencia de números de CISA]] describe una mejora de esa interacción y la distingue de la MFA resistente al phishing.",
				},
				{
					p: "La [[x:https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf|guía de MFA resistente al phishing de CISA]] explica el papel de FIDO/WebAuthn y de los enfoques basados en certificados. La protección pertinente vincula la autenticación a un servicio o canal aceptados, en lugar de depender solo de que la persona reconozca un aviso convincente.",
				},
			],
		},
		{
			heading: "¿Las passkeys pueden aportar autenticación multifactor?",
			blocks: [
				{
					p: "Una [[g:passkey|passkey]] es una credencial de clave pública de FIDO. La [[x:https://fidoalliance.org/passkeys/|guía de passkeys de FIDO]] describe la autenticación con credenciales criptográficas en lugar de una contraseña compartida del servicio.",
				},
				{
					p: "El componente de posesión es el control de la clave de autenticación de la credencial. Un PIN local exigido puede aportar conocimiento; una activación biométrica aceptada puede aportar inherencia. El [[x:https://pages.nist.gov/800-63-4/sp800-63b.html|marco de autenticación del NIST]] reconoce autenticadores criptográficos multifactor que exigen un segundo factor para activar el uso de la clave.",
				},
				{
					p: "Esto no significa que todo despliegue califique solo porque use la palabra passkey. Importan las capacidades del autenticador, la verificación de usuario exigida, la verificación del resultado devuelto y el perfil de garantía aplicable.",
				},
				{
					p: "En la web, [[g:webauthn|WebAuthn]] coordina el registro y la autenticación. El servicio guarda una [[g:public-key|clave pública]] y comprueba las respuestas creadas con la [[g:private-key|clave privada]] correspondiente.",
				},
				{
					p: "Este uso de la [[g:public-key-cryptography|criptografía de clave pública]] produce una [[g:digital-signature|firma digital]] sobre información definida por el protocolo. La parte de confianza debe validar el desafío, el origen, la relación con la parte de confianza y los indicadores de autenticación exigidos.",
				},
				{
					p: "La [[x:https://www.w3.org/TR/webauthn-3/|especificación de WebAuthn]] también distingue la presencia del usuario de la verificación del usuario. Tocar una llave puede demostrar una interacción con el autenticador; no hace por sí misma una comparación biométrica ni establece la identidad legal de la persona.",
				},
				{ h3: "Credenciales sincronizadas y vinculadas al dispositivo" },
				{
					p: "Algunas passkeys se sincronizan mediante un proveedor de credenciales; otras permanecen vinculadas a un autenticador concreto. Las [[x:https://fidoalliance.org/passkeys-2/|preguntas frecuentes de passkeys de FIDO]] tratan estos arreglos y el uso entre dispositivos compatible.",
				},
				{
					p: "La elección cambia la portabilidad, la copia de respaldo y la recuperación. Una [[g:hardware-root-of-trust|raíz de confianza de hardware]] puede proteger operaciones definidas del dispositivo, mientras un arreglo sincronizado crea dependencias distintas. Ninguna etiqueta por sí sola describe la seguridad de la cuenta completa.",
				},
			],
		},
		{
			heading: "¿Qué papel tienen la biometría y la detección de vida?",
			blocks: [
				{
					p: "Los controles biométricos pueden servir a propósitos distintos dentro de un diseño de autenticación. Uno es la activación local de una credencial. Otro es una comparación configurada a distancia contra la persona inscrita para una cuenta.",
				},
				{
					p: "En WebAuthn, el reconocimiento biométrico usado para la verificación local del usuario permanece dentro del límite lógico de seguridad del autenticador. El sitio de confianza recibe una respuesta criptográfica y los indicadores pertinentes, no la muestra biométrica de esa comprobación local.",
				},
				{
					p: "Un control remoto de la persona inscrita tiene otra ruta de evidencia. Su diseño debe atender la captura, la comparación, la integridad del resultado, el vínculo con la cuenta y la política de aceptación.",
				},
				{
					p: "La [[g:liveness-detection|detección de vida]] evalúa la evidencia de que una captura proviene de una persona viva. La [[g:presentation-attack-detection|detección de ataques de presentación]] atiende intentos hechos a través de la interfaz de captura biométrica. [[x:https://www.iso.org/standard/79520.html|ISO/IEC 30107-3]] define las pruebas y el informe de PAD dentro de su alcance declarado.",
				},
				{
					p: "Los controles para una fotografía o una máscara en un sensor no atienden de forma automática un medio sustituido que se inyecta en otro punto del proceso de captura. El límite protegido debe estar claro.",
				},
				{ h3: "Cómo se relaciona esto con HumanAuthn" },
				{
					p: "La [[g:passkey#como-funcionan-las-passkeys-con-humanauthn|explicación publicada de las passkeys]] de HumanAuthn describe un patrón complementario: las passkeys autentican la credencial, mientras un control configurado de HumanAuthn aporta la verificación de la persona inscrita.",
				},
				{
					p: "Un servicio puede conservar las passkeys para el acceso habitual y pedir una verificación reciente de la persona antes de reemplazar un método de recuperación. Los dos resultados deben conectarse con la misma cuenta y con la acción prevista. Agregar otro control con nombre no establece de forma automática otro factor de autenticación independiente.",
				},
				{
					p: "La [[g:proof-of-humanity|prueba de humanidad]] y la [[g:proof-of-presence|prueba de presencia]] se ocupan de la participación humana bajo supuestos definidos. La [[g:proof-of-authenticity|prueba de autenticidad]] se ocupa del origen y de la integridad de la evidencia. Un resultado correcto para una pregunta no debe responder en silencio las tres.",
				},
				{
					p: "Las representaciones biométricas también necesitan protección. Una [[g:biometric-template|plantilla biométrica]] y una construcción que usa [[g:biometric-tokenization|tokenización biométrica]] plantean preguntas distintas de almacenamiento y de procesamiento. [[x:https://www.iso.org/standard/75302.html|ISO/IEC 24745]] trata la protección de la información biométrica.",
				},
				{
					p: "Una [[g:biometric-root-of-trust|raíz de confianza biométrica]] es un concepto de arquitectura. Evaluarla exige el diseño real de alta, criptografía, captura y recuperación.",
				},
			],
		},
		{
			heading: "¿Se puede eludir la MFA?",
			blocks: [
				{
					p: "La MFA reduce rutas concretas de compromiso de la cuenta. Los atacantes todavía pueden dirigirse a partes del recorrido de la cuenta que no les exigen vencer la combinación original de factores.",
				},
				{
					p: "Phishing y retransmisión. Un sitio engañoso puede recoger una contraseña y un código escrito a mano, y luego retransmitirlos al servicio genuino. La resistencia al [[g:phishing|phishing]] depende de las protecciones del protocolo, no solo de agregar otro campo.",
				},
				{
					p: "Fatiga de aprobación. Un atacante puede disparar avisos repetidos y esperar que alguien acepte uno. Importan un contexto claro y los controles adecuados sobre los intentos.",
				},
				{
					p: "Sesiones robadas. Después de una autenticación correcta, un atacante puede robar o usar de forma indebida la credencial de sesión de la aplicación. La [[x:https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html|guía de sesiones de OWASP]] trata esa credencial y su ciclo de vida como una responsabilidad de seguridad aparte.",
				},
				{
					p: "Extremos comprometidos. Un programa malicioso puede operar dentro de un entorno de aplicación legítimo. Impedir la exportación de la clave no impide necesariamente todo uso no autorizado de una interfaz de clave disponible.",
				},
				{
					p: "Reemplazo o recuperación débiles. Un atacante puede hacerse pasar por el cliente ante un proceso de soporte, o registrar un autenticador de reemplazo mediante un flujo mal protegido.",
				},
				{
					p: "La [[g:account-recovery|recuperación de cuenta]] pertenece, por lo tanto, al diseño de la autenticación. La [[x:https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html|guía de recuperación de OWASP]] trata los mecanismos de recuperación protegidos y el manejo de las sesiones existentes.",
				},
			],
		},
		{
			heading: "¿La autenticación adaptativa es otro factor?",
			blocks: [
				{
					p: "La autenticación adaptativa cambia la respuesta a una solicitud según el riesgo evaluado. Una ubicación desconocida, una hora inusual o un dispositivo inesperado pueden disparar una comprobación adicional o un rechazo.",
				},
				{
					p: "Esas observaciones deben distinguirse de las categorías de factores. Bajo el marco del NIST, los indicadores de fraude no sustituyen un factor de autenticación ni elevan por sí solos el nivel de garantía de la transacción.",
				},
				{
					p: "Por ejemplo, un servicio podría pedir una autenticación reciente después de que un cliente cambia de dispositivo. Reconocer un dispositivo familiar en la visita siguiente no establece que toda acción posible deba seguir autorizada de forma indefinida.",
				},
				{
					p: "Un enfoque de [[g:zero-trust|confianza cero]] evalúa el acceso bajo una política explícita, en lugar de suponer que un evento correcto o una ubicación de red aportan una confianza permanente.",
				},
			],
		},
		{
			heading: "¿Qué ocurre después de que la MFA tiene éxito?",
			blocks: [
				{
					p: "La aplicación establece una sesión y hace cumplir la [[g:authorization|autorización]]. La MFA no quita los controles de titularidad del recurso, de límites de la organización ni de acciones permitidas.",
				},
				{
					p: "En una aplicación federada, [[x:https://openid.net/specs/openid-connect-core-1_0.html|OpenID Connect Core]] define afirmaciones como el contexto de autenticación, los métodos y el momento de la autenticación. La aplicación debe validar el emisor y la respuesta antes de apoyarse en ellos.",
				},
				{
					p: "Las [[x:https://www.rfc-editor.org/rfc/rfc8176.html|referencias de método de autenticación]], transportadas en amr, describen los métodos informados. El contexto de autenticación mediante acr exige un significado acordado. La afirmación auth_time se refiere al evento de autenticación; no debe confundirse con el momento en que se emitió un token nuevo.",
				},
				{
					p: "[[g:oauth-2|OAuth 2.0]] rige el acceso de la aplicación bajo una concesión de autorización. Recibir un [[g:access-token|token de acceso]] de reemplazo no significa necesariamente que la persona haya completado un evento de autenticación nuevo.",
				},
				{
					p: "Una acción sensible puede exigir una autenticación más fuerte o más reciente. El [[x:https://www.rfc-editor.org/rfc/rfc9470.html|RFC 9470]] define un protocolo de desafío de refuerzo de OAuth para comunicar esos requisitos.",
				},
				{
					p: "La [[a:security-token|presentación del token]] tiene sus propias protecciones. [[g:dpop|DPoP]] puede restringir el uso aceptado del token a una clave criptográfica según el [[x:https://www.rfc-editor.org/rfc/rfc9449.html|RFC 9449]]. La posesión de la clave y la participación humana actual siguen siendo preguntas distintas.",
				},
			],
		},
		{
			heading: "¿Cómo deben las organizaciones implementar la MFA?",
			blocks: [
				{
					p: "Empieza por las operaciones que el servicio necesita proteger y por las personas que deben usarlo. Un diseño debe sostener el acceso habitual, las acciones de mayor riesgo, el reemplazo del dispositivo y la recuperación.",
				},
				{ figure: "mfa-lifecycle" },
				{
					p: "Figura 1. La autenticación a lo largo del ciclo de vida de una cuenta. La recuperación es una rama excepcional; las acciones sensibles pueden exigir controles recientes. El diagrama no prescribe un número universal de factores ni una secuencia obligatoria para cada visita.",
				},
				{
					p: "Define la evidencia exigida. Identifica qué combinaciones de factores y qué protocolos acepta la aplicación. Haz explícitas las condiciones, en lugar de apoyarte en un ajuste de producto llamado MFA.",
				},
				{
					p: "Protege el enrolamiento y los cambios. Verifica que las credenciales nuevas queden unidas a la cuenta correcta mediante un proceso autorizado. Avisa al cliente de forma adecuada cuando cambian arreglos de acceso sensibles.",
				},
				{
					p: "Ofrece métodos fuertes y usables. Admite opciones resistentes al phishing cuando convenga y explica las alternativas disponibles. Ten en cuenta la tecnología de asistencia, los dispositivos compartidos, la conectividad y a las personas que no pueden usar una modalidad biométrica concreta.",
				},
				{
					p: "Controla el respaldo. Documenta cuándo se puede usar un método alternativo y qué permite. Un método principal fuerte pierde valor si un atacante puede cambiar con libertad a una ruta de reemplazo mal protegida.",
				},
				{
					p: "Protege la comunicación. [[g:tls|TLS]], la seguridad de la capa de transporte, protege la comunicación entre extremos. Complementa la validación de factores y no hace confiable una aplicación engañosa ni un permiso incorrecto.",
				},
				{
					p: "Administra todo el ciclo de vida de la cuenta. En los sistemas de personal, [[g:scim|SCIM]] puede sostener el aprovisionamiento y el desaprovisionamiento. La organización sigue teniendo que determinar cómo un cambio de rol o una salida afectan las sesiones activas y los autenticadores.",
				},
				{
					p: "Evalúa la experiencia completa del cliente. Un sistema de [[g:customer-identity-and-access-management|CIAM]] coordina el registro, el inicio de sesión, la recuperación y el acceso del cliente. Revisa tanto los flujos correctos como las excepciones, incluida una verificación fallida, los dispositivos perdidos y los cambios de cuenta en disputa.",
				},
			],
		},
		{
			heading: "¿Cómo se ve la MFA en la práctica?",
			blocks: [
				{ h3: "Banca y fintech" },
				{
					p: "Un cliente usa un método multifactor aceptado para iniciar sesión y ver una cuenta. Registrar un método de recuperación nuevo exige evidencia reciente y un cambio controlado de la credencial. Un pago exige, además, los controles de la aplicación sobre el monto, el destinatario, la autoridad y cualquier aprobación requerida.",
				},
				{ h3: "Aplicaciones de la fuerza de trabajo" },
				{
					p: "Un empleado se autentica mediante un proveedor de identidad con una credencial FIDO y la verificación exigida. Las aplicaciones conectadas validan el resultado del inicio de sesión y aplican roles locales. La baja debe atender esas sesiones de aplicación y también la cuenta del proveedor de identidad.",
				},
				{ h3: "Cuentas de clientes y comercio electrónico" },
				{
					p: "Un cliente puede revisar el historial de pedidos bajo una sesión establecida, mientras un cambio del destino de un reembolso dispara una verificación adicional. El resultado debe aplicarse al destino que realmente se cambia, y no a una bandera genérica de éxito de otra interacción.",
				},
				{
					p: "Estos ejemplos comparten un principio: la evidencia exigida sigue a la operación. Un evento de autenticación no debe convertirse en silencio en la aprobación de toda solicitud posterior.",
				},
			],
		},
		{
			heading: "Preguntas frecuentes",
			faq: true,
			blocks: [
				{ h3: "¿Necesito dos dispositivos para la MFA?" },
				{
					p: "No. Un autenticador multifactor puede combinar el control de una clave con un PIN o una activación biométrica locales exigidos en un solo dispositivo. Las categorías de factores y la implementación protegida importan más que contar dispositivos físicos.",
				},
				{ h3: "¿Tocar una llave de seguridad aporta dos factores?" },
				{
					p: "No por sí solo. Un toque puede demostrar la presencia del usuario. Un PIN o una activación biométrica exigidos y validados pueden aportar otro factor bajo el diseño elegido.",
				},
				{ h3: "¿La MFA es lo mismo que la autenticación sin contraseña?" },
				{
					p: "No. Sin contraseña describe la ausencia de una contraseña del servicio. La MFA describe la combinación exigida de categorías de factores. Un flujo de passkey compatible puede aportar las dos propiedades.",
				},
				{ h3: "¿La verificación facial aporta MFA de forma automática?" },
				{
					p: "No. Puede aportar un control biométrico, pero el flujo completo debe establecer la combinación exigida de factores aceptados. La calidad de la captura, la vida, el vínculo de la credencial y la política de la aplicación son partes separadas de esa evaluación.",
				},
				{ h3: "¿La MFA demuestra que la persona aprobó una transacción?" },
				{
					p: "No de forma automática. Un inicio de sesión correcto establece evidencia bajo su protocolo de autenticación. La aprobación de un monto, un destinatario o un cambio de cuenta concretos necesita una relación adecuada entre la operación mostrada y la evidencia aceptada.",
				},
				{ h3: "¿Qué ocurre si la persona pierde todos los autenticadores?" },
				{
					p: "El servicio sigue su proceso de recuperación definido. Ese proceso debe restaurar la relación legítima con la cuenta mediante evidencia suficiente y un reemplazo controlado, con el tratamiento adecuado de las credenciales y las sesiones anteriores.",
				},
			],
		},
		{
			heading: "Construye la MFA alrededor del recorrido completo de la cuenta",
			blocks: [
				{
					p: "Una MFA eficaz combina la evidencia de factores adecuada con un enrolamiento confiable, la validación del protocolo, el manejo de la sesión, la recuperación y las decisiones de acceso.",
				},
				{
					p: "HumanAuthn puede complementar credenciales ya establecidas con verificación de la persona inscrita en pasos seleccionados. [[u:/es/book-meeting/|Explora un flujo de verificación de HumanAuthn]] para evaluar cómo esos controles se conectan con tus políticas de inicio de sesión, de recuperación y de acciones sensibles.",
				},
			],
		},
	],
};
