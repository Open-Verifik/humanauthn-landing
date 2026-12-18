/** Guía en español: qué es un token de seguridad. Mismos slug, categoría e ids de glosario que el artículo en inglés. */

export const securityTokenArticleEs = {
	slug: "security-token",
	category: "identity",
	date: "2026-12-17",
	title: "¿Qué es un token de seguridad y cómo funciona?",
	metaTitle: "¿Qué es un token de seguridad? Tipos y usos — HumanAuthn",
	description:
		"Aprenda cómo funcionan los tokens de seguridad, compare llaves de seguridad, passkeys y tokens de OAuth, y entienda el robo de tokens, el acceso a API, la recuperación y la verificación de la persona.",
	summary:
		"Un token de seguridad ayuda a un sistema a evaluar un inicio de sesión o una solicitud de acceso. Entender qué tipo de token interviene —y qué verifica realmente el sistema— es esencial para proteger la cuenta que está detrás.",
	related: ["if-rsa-2048-were-broken", "multi-factor-authentication"],
	glossaryTerms: [
		"access-token",
		"authentication",
		"authorization",
		"two-factor-authentication",
		"private-key",
		"public-key",
		"webauthn",
		"hardware-root-of-trust",
		"passkey",
		"openid-connect",
		"oauth-2",
		"refresh-token",
		"jwt",
		"bearer-token",
		"jwk",
		"identity-provider",
		"pkce",
		"single-sign-on",
		"saml",
		"dpop",
		"sender-constrained-token",
		"mutual-tls",
		"phishing",
		"public-key-cryptography",
		"digital-signature",
		"public-key-infrastructure",
		"hash-function",
		"tls",
		"identity-proofing",
		"digital-identity",
		"proof-of-humanity",
		"proof-of-presence",
		"proof-of-authenticity",
		"liveness-detection",
		"presentation-attack-detection",
		"biometric-template",
		"biometric-tokenization",
		"biometric-root-of-trust",
		"account-recovery",
		"scim",
		"crypto-agility",
		"post-quantum-cryptography",
		"fapi",
		"customer-identity-and-access-management",
		"zero-trust",
	],
	intro: [
		"Apruebas un inicio de sesión con una llave de seguridad. Una aplicación bancaria envía un [[g:access-token|token de acceso]] a una API. Un proveedor de identidad laboral devuelve un resultado de inicio de sesión firmado. Los tres implican credenciales o evidencia protegida, pero hacen trabajos distintos.",
		"Esta guía sigue esos trabajos desde la autenticación hasta el acceso a la aplicación, incluido el lugar que ocupan las passkeys, OAuth, las claves criptográficas y la verificación de la persona.",
	],
	sections: [
		{
			heading: "¿Qué es un token de seguridad?",
			blocks: [
				{
					p: "Un token de seguridad es un mecanismo físico o digital que aporta evidencia usada en una decisión de autenticación o de acceso. El término puede referirse a un autenticador, como una llave de seguridad o un generador de OTP, o a un artefacto digital que un servicio emite y otro sistema valida.",
				},
				{
					p: "El contexto determina el significado. Un token físico de autenticación te ayuda a demostrar el control de una credencial registrada. Un token emitido puede comunicar un resultado de autenticación o representar una autoridad limitada para llamar a una API.",
				},
				{
					p: "La [[x:https://pages.nist.gov/800-63-4/sp800-63b.html|guía de autenticación del NIST]] usa el término autenticador para los mecanismos que antes se llamaban tokens. Esa distinción ayuda a separar la herramienta usada para iniciar sesión de las credenciales que se emiten después.",
				},
				{
					p: "La [[g:authentication|autenticación]] establece el control de un autenticador aceptado. La [[g:authorization|autorización]] decide si la acción solicitada está permitida. Un inicio de sesión correcto no autoriza todas las operaciones posteriores.",
				},
				{
					p: "En este artículo, el token de seguridad se refiere al acceso digital. No significa un token de inversión que represente un interés en un activo.",
				},
			],
		},
		{
			heading: "¿Cómo funciona un token de autenticación?",
			blocks: [
				{
					p: "Primero se asocia un autenticador con una cuenta. Durante el inicio de sesión, el servicio comprueba la evidencia producida con ese autenticador. El mecanismo determina qué evidencia se intercambia.",
				},
				{ h3: "Tokens de contraseña de un solo uso" },
				{
					p: "Una aplicación de OTP o un dispositivo de hardware genera un código corto a partir de un secreto compartido protegido y de una entrada que cambia. [[x:https://www.rfc-editor.org/rfc/rfc4226.html|HOTP]] usa un contador; [[x:https://www.rfc-editor.org/rfc/rfc6238.html|TOTP]] usa el tiempo. El verificador comprueba el resultado esperado y aplica reglas de aceptación y de repetición.",
				},
				{
					p: "Escribes el código que aparece, pero teclearlo no convierte el mecanismo en un factor de contraseña memorizada. Demuestra el acceso al generador correspondiente. Si además se exige una contraseña, la [[a:multi-factor-authentication|combinación]] puede aportar [[g:two-factor-authentication|autenticación de dos factores]].",
				},
				{
					p: "Una validez corta ayuda a limitar la reutilización, pero un atacante todavía puede retransmitir un código capturado durante su ventana de aceptación. Por eso, las OTP no deben tratarse como intercambiables con la autenticación de clave pública resistente al phishing.",
				},
				{ h3: "Autenticadores de clave pública" },
				{
					p: "Un autenticador de clave pública sigue otro modelo. Guarda o administra una [[g:private-key|clave privada]], mientras el servicio registra la [[g:public-key|clave pública]] correspondiente.",
				},
				{
					p: "Para el inicio de sesión, el servicio entrega un desafío nuevo. El autenticador produce una respuesta criptográfica, y el servicio verifica esa respuesta con la clave registrada y las condiciones del protocolo.",
				},
				{
					p: "[[g:webauthn|WebAuthn]] aporta el estándar de cara a la web para registrar y usar esas credenciales. Su [[x:https://www.w3.org/TR/webauthn-3/|especificación]] incluye controles que conectan la autenticación con la parte de confianza y el origen. La clave privada no se envía al sitio web como una contraseña reutilizable.",
				},
				{
					p: "Los dos modelos dependen de un alta correcta. Vincular el autenticador de un atacante a la cuenta equivocada crea un problema que una criptografía más fuerte no puede reparar.",
				},
			],
		},
		{
			heading: "¿Qué tipos de tokens de seguridad hay?",
			blocks: [
				{
					p: "Los mecanismos de autenticación pueden agruparse según dónde se administran las credenciales y cómo interactúan las personas con ellos. El tipo de conexión —USB, NFC u otra interfaz— es información operativa útil, pero no explica por sí solo la seguridad del protocolo de autenticación.",
				},
				{
					table: {
						headers: ["Mecanismo", "Qué aporta", "Qué evaluar"],
						rows: [
							[
								"Llave de seguridad de hardware",
								"Un autenticador separado que puede guardar credenciales de clave pública",
								"Protocolos compatibles, verificación local, credenciales de respaldo y reemplazo",
							],
							[
								"Tarjeta inteligente o token basado en certificados",
								"Una clave protegida dentro de un esquema de certificados aceptado",
								"Confianza del certificado, lectores, protección de la clave, renovación y revocación",
							],
							[
								"Dispositivo o aplicación de OTP",
								"Códigos derivados de un secreto compartido y de un contador o del tiempo",
								"Protección del secreto, exposición al phishing, controles de repetición y recuperación",
							],
							[
								"Autenticador de plataforma",
								"Operaciones de credenciales integradas en un teléfono o una computadora compatible",
								"Protección del dispositivo, verificación del usuario, portabilidad de la credencial y vínculo con la cuenta",
							],
						],
					},
				},
				{
					p: "Una [[g:hardware-root-of-trust|raíz de confianza de hardware]] puede proteger operaciones de clave determinadas. No decide por sí sola si la aplicación registró a la persona correcta o si pidió una acción autorizada.",
				},
				{ h3: "¿Dónde encajan las passkeys?" },
				{
					p: "Una [[g:passkey|passkey]] es una credencial FIDO para la autenticación sin contraseña con clave pública. Puede administrarse mediante un proveedor de credenciales o guardarse en una llave de seguridad aparte. No es la huella, el rostro ni el PIN que se usan para aprobar su operación.",
				},
				{
					p: "La [[x:https://fidoalliance.org/passkeys/|guía de passkeys de FIDO]] explica este enfoque basado en credenciales. Los arreglos sincronizados y los vinculados a un dispositivo tienen propiedades distintas de portabilidad y de recuperación; sería inexacto decir que toda passkey permanece para siempre en un solo dispositivo.",
				},
				{
					p: "La verificación biométrica local autoriza el uso de la credencial. En WebAuthn, el sitio de confianza recibe la respuesta de autenticación, no la muestra biométrica usada en esa comprobación local.",
				},
			],
		},
		{
			heading: "¿En qué se diferencian los tokens de ID, los tokens de acceso y los [[g:refresh-token|tokens de actualización]]?",
			blocks: [
				{
					p: "Cuando la autenticación o la autorización tiene éxito, las aplicaciones pueden recibir tokens emitidos. Esos artefactos son distintos del autenticador usado durante el inicio de sesión.",
				},
				{
					table: {
						headers: ["Token", "Propósito", "Destinatario previsto", "Ejemplo"],
						rows: [
							[
								"Token de ID",
								"Comunicar un resultado de autenticación y las afirmaciones asociadas",
								"El cliente de OpenID Connect",
								"Una aplicación web valida un resultado de inicio de sesión",
							],
							[
								"Token de acceso",
								"Presentar autoridad para solicitar recursos protegidos",
								"La API o el servidor de recursos previsto",
								"Una aplicación lee la información de cuenta permitida",
							],
							[
								"Token de actualización",
								"Solicitar tokens de acceso de reemplazo bajo una concesión existente",
								"El servidor de autorización",
								"Una aplicación renueva el acceso a la API cuando está permitido",
							],
						],
					},
				},
				{
					p: "[[g:openid-connect|OpenID Connect]] agrega una capa de identidad a OAuth. Su [[x:https://openid.net/specs/openid-connect-core-1_0.html#IDToken|especificación Core]] define el token de ID y su contexto de validación. Un token de acceso de API tiene otro destinatario y no debe reemplazarse por un token de ID.",
				},
				{
					p: "[[g:oauth-2|OAuth 2.0]] define el marco de autorización alrededor de los tokens de acceso y de actualización. La [[x:https://www.rfc-editor.org/rfc/rfc6749.html#section-1.4|especificación de OAuth]] permite representaciones del token de acceso distintas de los JWT.",
				},
				{
					p: "Por ejemplo, una aplicación de viajes podría recibir permiso para leer el itinerario de un cliente. Su token de acceso no debería conceder de forma automática permiso para cambiar los datos de recuperación de ese cliente ni para administrar cuentas que no tienen relación.",
				},
				{ h3: "¿Un [[g:jwt|JWT]] es lo mismo que un [[g:bearer-token|token de portador]]?" },
				{ p: "Estos términos describen dimensiones distintas." },
				{
					table: {
						headers: ["Dimensión", "Pregunta que responde", "Ejemplos"],
						rows: [
							["Rol del token", "¿Para qué sirve esta credencial?", "Token de ID, token de acceso, token de actualización"],
							["Representación", "¿Cómo se empaqueta la información?", "JWT o una referencia opaca"],
							["Propiedad de uso", "¿Qué debe demostrar quien lo presenta?", "Posesión de un portador o una prueba vinculada a una clave"],
						],
					},
				},
				{
					p: "Un [[x:https://www.rfc-editor.org/rfc/rfc7519.html|token web JSON]] transporta afirmaciones en una representación definida. Una [[g:jwk|clave web JSON]], o [[x:https://www.rfc-editor.org/rfc/rfc7517.html|JWK]], representa material de clave criptográfica. Una JWK no es otro token de permiso de API.",
				},
				{
					p: "Un JWT firmado puede seguir siendo un token de portador. La firma de su emisor protege las afirmaciones, pero no exige de forma automática que quien llama demuestre la posesión de una clave de cliente aparte.",
				},
				{
					p: "Decodificar un JWT también es distinto de validarlo. La [[x:https://www.rfc-editor.org/rfc/rfc8725.html|guía de seguridad de JWT]] exige los controles de algoritmo y criptográficos que correspondan, relaciones con un emisor de confianza y las reglas pertinentes de audiencia y de tipo de token.",
				},
			],
		},
		{
			heading: "¿Qué ocurre entre el inicio de sesión y una solicitud a la API?",
			blocks: [
				{
					p: "Piensa en un cliente que inicia sesión en una aplicación financiera. En un flujo de código de autorización de OpenID Connect, la aplicación dirige al cliente hacia un [[g:identity-provider|proveedor de identidad]]. El proveedor completa la interacción de autenticación y de autorización exigida.",
				},
				{
					p: "La aplicación recibe un código y lo canjea en el extremo de tokens. [[x:https://www.rfc-editor.org/rfc/rfc7636.html|Proof Key for Code Exchange]], o [[g:pkce|PKCE]], conecta ese canje con un verificador propio de la transacción. Interceptar solo el código no debería permitir redimir un canje protegido con PKCE.",
				},
				{ figure: "oidc-code-flow" },
				{
					p: "Figura 1. Un flujo conceptual de código de autorización de OpenID Connect. La autenticación exigida del cliente, la validación de la redirección, los controles de los tokens y las protecciones de la solicitud se aplican en todo el recorrido.",
				},
				{
					p: "El cliente valida el token de ID antes de usarlo para establecer el contexto de inicio de sesión que corresponde. Presenta el token de acceso a su API prevista, que comprueba la credencial y el acceso solicitado.",
				},
				{
					p: "Algunos servidores de recursos validan localmente los tokens de acceso JWT bajo un perfil como el [[x:https://www.rfc-editor.org/rfc/rfc9068.html|RFC 9068]]. Otros usan la [[x:https://www.rfc-editor.org/rfc/rfc7662.html|introspección de tokens]] para obtener del servidor de autorización el estado activo y la información de autorización.",
				},
				{
					p: "Esto puede sostener el [[g:single-sign-on|inicio de sesión único]], pero cada aplicación conserva sus propias responsabilidades de acceso. [[g:saml|SAML]] es otro estándar de federación habitual en el SSO empresarial; sus aserciones no deben tratarse como intercambiables con los tokens de acceso de OAuth.",
				},
				{
					p: "La distinción práctica es simple: autenticarse en el proveedor de identidad, aceptar una sesión de la aplicación y autorizar una solicitud a la API son decisiones conectadas, con controles distintos.",
				},
			],
		},
		{
			heading: "¿Otra persona puede usar un token de seguridad robado?",
			blocks: [
				{ p: "La respuesta depende de qué se robó y de qué exige el sistema que lo recibe." },
				{ h3: "Repetición de un token de portador" },
				{
					p: "Con un [[x:https://www.rfc-editor.org/rfc/rfc6750.html|token de acceso de portador]], un atacante que obtiene el valor puede reutilizarlo mientras siga aceptado. El atacante no necesita, necesariamente, repetir la autenticación original del cliente.",
				},
				{
					p: "Un registro de aplicación filtrado ilustra el riesgo. El cliente inició sesión de forma correcta, pero un registro de diagnóstico capturó la credencial resultante. Proteger el inicio de sesión no ha protegido esa copia posterior.",
				},
				{
					p: "La [[x:https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html|guía de gestión de sesiones de OWASP]] trata la importancia de proteger los identificadores de sesión y su ciclo de vida. El manejo de los tokens merece la misma atención que la pantalla de autenticación.",
				},
				{ h3: "[[g:sender-constrained-token|Tokens restringidos al emisor]]" },
				{
					p: "Un token restringido al emisor exige una prueba adicional asociada a una clave criptográfica vinculada. Obtener solo el valor del token debería ser entonces insuficiente para una solicitud válida bajo el mecanismo elegido.",
				},
				{
					p: "La [[g:dpop|demostración de posesión, o DPoP]], agrega pruebas firmadas en la capa de la aplicación. El [[x:https://www.rfc-editor.org/rfc/rfc9449.html|RFC 9449]] define cómo el servidor comprueba la prueba y su relación con el token y la solicitud.",
				},
				{
					p: "El [[g:mutual-tls|TLS mutuo]] puede, en cambio, vincular el uso aceptado del token a la relación de certificado del cliente. El [[x:https://www.rfc-editor.org/rfc/rfc8705.html|RFC 8705]] separa la autenticación de cliente de OAuth con mTLS del uso de tokens vinculados a un certificado. Autenticar al cliente en la emisión no activa de forma automática los controles de vinculación en la API.",
				},
				{
					p: "Estos mecanismos reducen oportunidades concretas de repetición. No impiden todos los ataques contra el software que puede invocar la clave legítima.",
				},
				{ h3: "Phishing, compromiso del extremo y permisos incorrectos" },
				{
					p: "El [[g:phishing|phishing]] puede dirigirse a códigos, sesiones de inicio de sesión o solicitudes de aprobación engañosas. Un código de aplicación comprometido puede usar de forma indebida una interfaz de firma disponible. Una autorización incorrecta puede exponer registros aunque cada token sea criptográficamente válido.",
				},
				{
					p: "La [[x:https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html|guía de autorización de OWASP]] recomienda comprobar los permisos en cada solicitud. Una credencial de cliente aceptada no debe convertirse en autoridad para leer los registros de otro cliente solo porque su identificador pueda sustituirse.",
				},
			],
		},
		{
			heading: "¿Qué criptografía protege los tokens de seguridad?",
			blocks: [
				{
					p: "La [[g:public-key-cryptography|criptografía de clave pública]] permite que un verificador compruebe evidencia sin tener la clave privada de firma correspondiente. Una [[g:digital-signature|firma digital]] sostiene la integridad y una relación con una clave de firma aceptada.",
				},
				{
					p: "Esa relación sigue necesitando una ruta de confianza. Una credencial registrada, la configuración de un emisor de confianza o una [[g:public-key-infrastructure|infraestructura de clave pública]] pueden establecer por qué se acepta una clave. Una clave incluida en un mensaje entrante no es automáticamente autorizada.",
				},
				{
					p: "[[x:https://www.rfc-editor.org/rfc/rfc7515.html|JSON Web Signature]] aporta protección de firma o de MAC para mensajes estructurados. [[x:https://www.rfc-editor.org/rfc/rfc7516.html|JSON Web Encryption]] trata el contenido cifrado. Un token firmado y legible no debe describirse como confidencial solo porque esté protegido contra cambios no detectados.",
				},
				{
					p: "Una [[g:hash-function|función hash]] puede sostener construcciones relacionadas con la integridad, pero un resumen simple por sí solo no prueba quién aportó el contenido.",
				},
				{
					p: "[[g:tls|TLS]], la seguridad de la capa de transporte, protege las comunicaciones entre extremos. Trabaja junto a la validación del token; una conexión HTTPS no vuelve confiable a un emisor que no lo es ni repara una concesión de permisos demasiado amplia.",
				},
			],
		},
		{
			heading: "¿Un token válido demuestra que está presente la persona correcta?",
			blocks: [
				{
					p: "Un token puede establecer un hecho técnico acotado y dejar sin respuesta una pregunta sobre la persona. Una firma aceptada puede demostrar el uso de una clave; un token de acceso aceptado puede demostrar autoridad dentro de una concesión.",
				},
				{
					p: "La [[g:identity-proofing|verificación de identidad]] se ocupa de la evidencia que conecta a un solicitante con una identidad declarada. La [[g:digital-identity|identidad digital]] es la representación que usa un servicio. Ninguna de las dos debe inferirse en silencio de la mera existencia de un token válido.",
				},
				{
					p: "La [[g:proof-of-humanity|prueba de humanidad]] y la [[g:proof-of-presence|prueba de presencia]] se ocupan de la participación humana bajo un método definido. La [[g:proof-of-authenticity|prueba de autenticidad]] se ocupa del origen y de la integridad de la evidencia. Esas conclusiones exigen sus propios controles de respaldo.",
				},
				{ h3: "Cómo HumanAuthn puede complementar las passkeys y los tokens" },
				{
					p: "La [[g:passkey#como-funcionan-las-passkeys-con-humanauthn|visión general de las passkeys]] de HumanAuthn describe un patrón complementario: una passkey aporta la autenticación de la credencial, mientras un control configurado de HumanAuthn aporta la verificación de la persona inscrita para la cuenta.",
				},
				{
					p: "Un servicio podría usar passkeys para el acceso habitual y exigir una verificación reciente de la persona antes de cambiar un método de recuperación. Debe vincular el resultado a la cuenta, la sesión y la acción previstas. Un control facial anterior que tuvo éxito no debe convertirse en una aprobación ilimitada para cambios futuros.",
				},
				{
					p: "En esos flujos, la [[g:liveness-detection|detección de vida]] y la [[g:presentation-attack-detection|detección de ataques de presentación]] atienden aspectos de la captura biométrica. No establecen por sí solas la autoridad del usuario ni su comprensión de la transacción.",
				},
				{
					p: "Una [[g:biometric-template|plantilla biométrica]] es una representación de reconocimiento. La [[g:biometric-tokenization|tokenización biométrica]] se ocupa de una representación protegida dentro de una construcción definida; es un concepto distinto de un token de acceso de OAuth.",
				},
				{
					p: "Una [[g:biometric-root-of-trust|raíz de confianza biométrica]] describe una relación de arquitectura con las características biométricas inscritas. Sus garantías reales dependen del alta, la captura, la protección criptográfica, la recuperación y la política de la aplicación.",
				},
			],
		},
		{
			heading: "¿Cómo deben las organizaciones administrar los tokens de seguridad?",
			blocks: [
				{
					p: "La seguridad del token continúa después de la emisión. Las organizaciones necesitan saber qué credenciales existen, qué autorizan, cuánto tiempo siguen aceptadas y cómo se reemplazan o se retiran.",
				},
				{
					p: "Limita la autoridad. Emite el acceso adecuado a la API y a la tarea previstas. Valida el destinatario y los permisos en el servicio que recibe, incluidos los límites de cliente o de organización.",
				},
				{
					p: "Protege la renovación. Un token de actualización puede sostener el acceso más allá de la vida de un token de acceso. La [[x:https://www.rfc-editor.org/rfc/rfc9700.html#section-4.14|práctica recomendada de seguridad de OAuth]] exige que los tokens de actualización de los clientes públicos usen restricción al emisor o rotación para atender la repetición.",
				},
				{
					p: "Define la revocación. El [[x:https://www.rfc-editor.org/rfc/rfc7009.html|RFC 7009]] especifica un extremo de revocación de tokens de OAuth. Los equipos también deben entender cómo se enteran las API de la revocación. Borrar una copia local del token no invalida necesariamente las copias que estén en otro lugar.",
				},
				{
					p: "Diseña la recuperación. La [[g:account-recovery|recuperación de cuenta]] controla cómo un cliente legítimo reemplaza un acceso perdido. El alta de un autenticador de reemplazo debe exigir autoridad suficiente y las notificaciones que correspondan.",
				},
				{
					p: "Planifica la baja. En entornos de personal, [[g:scim|SCIM]] puede sostener el aprovisionamiento y el desaprovisionamiento de cuentas. Los equipos siguen necesitando establecer qué ocurre con las sesiones de las aplicaciones, los autenticadores y los tokens pendientes cuando termina una relación.",
				},
				{
					p: "Mantén la flexibilidad criptográfica. La [[g:crypto-agility|criptoagilidad]] incluye actualizar los algoritmos, las claves, las bibliotecas y los verificadores que se aceptan. Una migración está incompleta si sigue disponible una ruta de aceptación antigua y vulnerable.",
				},
				{
					p: "La [[g:post-quantum-cryptography|criptografía poscuántica]] pertenece a esa planificación de más largo plazo. El [[x:https://csrc.nist.gov/projects/post-quantum-cryptography|programa del NIST]] aporta alternativas estandarizadas para funciones criptográficas determinadas. Reemplazar un algoritmo de firma no impide las sesiones robadas ni las decisiones de acceso incorrectas.",
				},
			],
		},
		{
			heading: "¿Cómo se usan los tokens de seguridad en la práctica?",
			blocks: [
				{ h3: "Banca y API sensibles" },
				{
					p: "Una aplicación financiera obtiene permiso para leer información seleccionada de una cuenta. La API valida el token y los recursos permitidos. Iniciar un pago exige su propia autoridad aceptada y cualquier aprobación que se requiera.",
				},
				{
					p: "[[g:fapi|FAPI]] aporta perfiles de seguridad para integraciones sensibles basadas en OAuth. El [[x:https://openid.net/specs/fapi-security-profile-2_0-final.html|perfil de seguridad FAPI 2.0]] especifica un conjunto coordinado de controles; implementar una función de vinculación de tokens no establece la conformidad con todo el perfil.",
				},
				{ h3: "Cuentas de clientes y comercio electrónico" },
				{
					p: "El sistema de [[g:customer-identity-and-access-management|gestión de identidad y acceso de clientes]] de un comercio atiende el inicio de sesión y los cambios de credenciales. Su API de pedidos comprueba tanto los permisos del token como la titularidad del pedido solicitado.",
				},
				{
					p: "Un cambio del destino de un reembolso puede exigir una verificación adicional. La aplicación debe conectar esa verificación con el cambio exacto, en lugar de aceptar un éxito reciente que no tiene relación.",
				},
				{ h3: "Acceso de la fuerza de trabajo" },
				{
					p: "Un empleado usa una llave de seguridad para autenticarse mediante el proveedor de identidad de la empresa. Las aplicaciones conectadas crean sus propias sesiones y hacen cumplir sus propios roles.",
				},
				{
					p: "Un enfoque de [[g:zero-trust|confianza cero]] evita tratar un inicio de sesión inicial válido, o la ubicación en la red corporativa, como autoridad permanente. Los cambios de rol, la suspensión de la cuenta y las solicitudes sensibles siguen necesitando la aplicación de la política que corresponda.",
				},
			],
		},
		{
			heading: "¿Cómo se elige el enfoque de token de seguridad adecuado?",
			blocks: [
				{
					p: "Empieza por la operación y por las consecuencias de un uso indebido. Un inicio de sesión habitual de un cliente, un servicio que lee datos de una cuenta y la aprobación de un cambio de recuperación necesitan evidencia distinta.",
				},
				{ p: "Usa estas preguntas al evaluar un diseño:" },
				{
					p: "¿Qué se está estableciendo? Identifica si el mecanismo sostiene el control de una credencial, un resultado de inicio de sesión, autoridad de API o una verificación reciente de la persona.",
				},
				{
					p: "¿Quién lo valida? Nombra la aplicación o la API de confianza y el emisor o la clave registrada en los que confía.",
				},
				{
					p: "¿Qué permite un valor copiado? Evalúa si la sola posesión basta y dónde se exigen pruebas adicionales de clave.",
				},
				{
					p: "¿Qué limita su autoridad? Define el destinatario previsto, las acciones permitidas, la vigencia y los controles de titularidad del recurso.",
				},
				{
					p: "¿Cómo funciona el reemplazo legítimo? Explica la recuperación, las credenciales de respaldo, la renovación y la eliminación del acceso que quedó superado.",
				},
				{
					p: "¿Cómo se aprueba una acción sensible? Conecta cualquier verificación adicional con la cuenta real, el destinatario y el cambio solicitado.",
				},
				{
					p: "Las respuestas deben describir un recorrido completo del cliente o de la aplicación. Un autenticador fuerte puede coexistir con una sesión débil, un token de acceso demasiado amplio o un proceso de reemplazo inseguro.",
				},
			],
		},
		{
			heading: "Preguntas frecuentes",
			faq: true,
			blocks: [
				{ h3: "¿Un token de seguridad es lo mismo que una contraseña?" },
				{
					p: "No. Un autenticador puede generar códigos o demostrar el uso de una clave privada. Un token emitido puede representar un resultado protegido o una concesión de acceso. Una contraseña es un secreto memorizado. Su almacenamiento, su verificación y las consecuencias de un compromiso son distintos.",
				},
				{ h3: "¿Una passkey es un token de seguridad?" },
				{
					p: "Una passkey es una credencial de autenticación de clave pública. Puede usarse mediante una llave de seguridad u otro autenticador o proveedor de credenciales compatible. Debe distinguirse del token de acceso que una aplicación puede recibir después del inicio de sesión.",
				},
				{ h3: "¿Un token de seguridad puede aportar MFA?" },
				{
					p: "Sí, según el mecanismo y el despliegue. Un autenticador basado en la posesión puede combinarse con otro factor, y algunos autenticadores exigen un PIN o una activación biométrica. Dos pantallas, o dos credenciales de la misma categoría de factor, no establecen [[a:multi-factor-authentication|MFA]] de forma automática.",
				},
				{ h3: "¿DPoP demuestra que una persona aprobó un pago?" },
				{
					p: "No. DPoP establece evidencia determinada de una solicitud vinculada a una clave. No firma el cuerpo completo de la solicitud HTTP ni demuestra por sí solo la aprobación informada de un monto y de un destinatario de pago. Esos requisitos necesitan controles adicionales de la transacción.",
				},
				{ h3: "¿Qué ocurre cuando se pierde un token o una llave de seguridad?" },
				{
					p: "El servicio debe seguir su proceso de reemplazo, revocación y recuperación. Las consecuencias dependen de si lo perdido es un autenticador, un token emitido o la clave necesaria para usar un token vinculado.",
				},
				{ h3: "¿Todos los tokens de seguridad son seguros ante la computación cuántica?" },
				{
					p: "No hay una respuesta universal. La seguridad depende de los algoritmos y de los protocolos que se usan de verdad. La guía de HumanAuthn sobre [[a:if-rsa-2048-were-broken|qué cambiaría una ruptura de RSA-2048]] explica por qué importa la función de cada clave criptográfica.",
				},
			],
		},
		{
			heading: "Evalúa el recorrido completo del acceso",
			blocks: [
				{
					p: "Elige los mecanismos de token según la evidencia y la protección que la aplicación necesita: control de la credencial, un resultado de inicio de sesión de confianza, autoridad limitada de API, presentación vinculada a una clave o participación reciente de la persona inscrita.",
				},
				{
					p: "En los flujos sensibles, HumanAuthn puede complementar credenciales y protocolos de identidad ya establecidos con verificación de la persona. [[u:/es/book-meeting/|Explora un flujo de verificación con HumanAuthn]] para conversar sobre cómo esos controles se conectan con las políticas de tu cuenta, de la recuperación y de las transacciones.",
				},
			],
		},
	],
};
