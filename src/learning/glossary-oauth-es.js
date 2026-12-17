/**
 * Spanish glossary entries for OAuth tokens and transport security.
 * English ids, slugs, and reference links stay unchanged.
 */

export const glossaryEsOAuthTerms = [
	{
		id: "pkce",
		term: "PKCE",
		aliases: ["Proof Key for Code Exchange"],
		title: "¿Qué es PKCE? Protección del código de OAuth 2.0 | HumanAuthn",
		description:
			"Aprenda cómo PKCE protege el flujo de código de autorización de OAuth 2.0 con un verificador y un desafío de código, y en qué se diferencia de la vinculación de tokens.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"PKCE, sigla de Proof Key for Code Exchange, es una extensión de OAuth 2.0 que vincula un código de autorización a un secreto propio de la transacción y ayuda a impedir que quien intercepte el código lo canjee por tokens.",
		sections: [
			{
				heading: "¿Qué es PKCE?",
				paragraphs: [
					"PKCE agrega un paso de verificación al flujo de código de autorización de OAuth. La aplicación crea un secreto temporal antes de enviar al usuario al servidor de autorización. Después debe presentar ese secreto cuando canjea el código recibido por tokens.",
					"El RFC 7636 llama a ese secreto code verifier y al valor enviado en la solicitud de autorización, code challenge. Con el método S256, el desafío se obtiene al resumir el verificador. Observar el desafío no revela, por lo tanto, el secreto original.",
					"PKCE protege un canje concreto. Es distinto de un client secret, que autentica una aplicación confidencial, y de una passkey, que puede autenticar una cuenta de usuario. Un cliente confidencial puede usar autenticación de cliente y PKCE a la vez, porque cubren partes distintas del flujo.",
					"La protección también es distinta de los tokens de acceso restringidos al emisor. PKCE actúa antes de la emisión del token; no exige de forma automática una prueba vinculada a una clave en las solicitudes posteriores a la API. Una aplicación que necesite protección contra la repetición de un token de acceso robado debe resolver eso por separado.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Crear un verificador nuevo. El cliente genera un valor impredecible para este intento de autorización y lo mantiene asociado a la sesión que inició el usuario. Reutilizar un mismo valor entre clientes debilita la relación con la transacción.",
					"Derivar y enviar el desafío. Con S256, el cliente resume el verificador con SHA-256 y codifica el resumen en base64url sin relleno. Envía code_challenge y code_challenge_method=S256 en la solicitud de autorización.",
					"Recibir el código de autorización. Cuando el servidor de autorización completa la interacción de usuario que corresponda, devuelve un código por el URI de redirección registrado. El servidor ha registrado qué desafío pertenece a ese código.",
					"Canjear el código con el verificador. El cliente envía el código y code_verifier al endpoint de tokens por TLS, junto con la autenticación de cliente exigida y los demás parámetros del protocolo.",
					"Validar antes de emitir tokens. El servidor deriva un desafío a partir del verificador recibido y lo compara con el valor registrado. Un verificador ausente o incorrecto no debe producir un canje exitoso de un código protegido con PKCE.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Un código de autorización pasa por una redirección del navegador y puede enfrentar riesgos de interceptación o de desvío. PKCE hace que el código por sí solo no baste para canjearlo. Esto es especialmente útil en aplicaciones que no pueden conservar con seguridad un client secret compartido.",
					"La práctica recomendada de seguridad de OAuth exige PKCE en los clientes públicos y lo recomienda en los clientes confidenciales. Esa guía también favorece métodos de desafío que mantienen el verificador fuera de la solicitud de autorización, como S256.",
					"PKCE forma parte de un flujo completo: siguen importando la configuración de confianza del servidor de autorización, el manejo exacto de la redirección, la vinculación de la transacción y las sesiones protegidas de la aplicación. Las aplicaciones que usan varios servidores de autorización también deben impedir la confusión de emisor; el RFC 9207 define un parámetro de respuesta issuer para ese fin.",
					"PKCE puede proteger el canje del código en un recorrido de inicio de sesión que también incluye verificación de la persona. La aplicación debe seguir conectando a la persona verificada, la cuenta prevista y la transacción correcta; PKCE por sí mismo no afirma nada sobre biometría ni sobre prueba de identidad.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Inicio de sesión móvil: un cliente abre una aplicación, se autentica en el navegador y vuelve a la aplicación. La guía de OAuth para aplicaciones nativas describe el uso de un agente de usuario externo y de PKCE en este escenario.",
					"Aplicaciones de navegador: un cliente público usa el código de autorización con PKCE y, por separado, protege el estado del navegador y el manejo de tokens. El verificador de código es un secreto temporal del canje, no una credencial permanente del usuario.",
					"Aplicaciones en servidor: el backend de una aplicación web se autentica en el endpoint de tokens y también presenta el verificador asociado al intento de autorización del cliente.",
					"Autorización interrumpida: si la aplicación pierde el verificador antes de completar el canje, reinicia la autorización en lugar de tratar un código por lo demás válido como suficiente.",
				],
			},
		],
		related: [
			"OAuth 2.0",
			"Token de acceso",
			"Token de actualización",
			"Autenticación",
			"Autorización",
			"Token restringido al emisor",
			"DPoP",
			"TLS mutuo",
			"Passkey",
			"WebAuthn",
		],
		relatedParagraphs: [
			"OAuth 2.0, Token de acceso, Token de actualización, Autenticación y Autorización explican el flujo más amplio. Token restringido al emisor, DPoP y TLS mutuo explican protecciones que pueden aplicarse después de emitir el token.",
			"Passkey y WebAuthn describen mecanismos de autenticación de cuenta que pueden participar en la interacción del usuario sin reemplazar a PKCE.",
		],
		references: [
			{ label: "RFC 7636", href: "https://www.rfc-editor.org/rfc/rfc7636.html" },
			{ label: "OAuth security best practice", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "RFC 9207", href: "https://www.rfc-editor.org/rfc/rfc9207.html" },
		],
	},
	{
		id: "jwt",
		term: "Token web JSON (JWT)",
		aliases: ["JWT", "JSON Web Token", "JSON Web Token (JWT)"],
		title: "¿Qué es un JWT? Tokens web JSON | HumanAuthn",
		description:
			"Comprenda los tokens web JSON, sus afirmaciones y su protección criptográfica, y la diferencia entre decodificar un JWT y validarlo.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"Un token web JSON, o JWT, es un formato compacto para transportar afirmaciones JSON entre partes, protegido de forma habitual con una firma digital, un código de autenticación de mensaje o cifrado, según el perfil de aplicación definido.",
		sections: [
			{
				heading: "¿Qué es un token web JSON (JWT)?",
				paragraphs: [
					"Un JWT transporta declaraciones llamadas afirmaciones. Una afirmación puede identificar un emisor, describir un sujeto, nombrar un destinatario previsto o fijar un momento de vencimiento. El RFC 7519 define el formato y los nombres de afirmación registrados; un perfil de aplicación determina qué afirmaciones se exigen y qué significan.",
					"JWT es un formato, no un tipo único de permiso. Un token de acceso de OAuth puede ser un JWT, y un token de ID de OpenID Connect es un JWT, pero sirven a destinatarios y propósitos distintos. Un sistema debe saber qué clase de token espera antes de interpretar las afirmaciones.",
					"Un JWT firmado habitual tiene tres partes separadas por puntos: un encabezado codificado, afirmaciones codificadas y protección criptográfica. JSON Web Signature aporta la protección por firma o MAC. JSON Web Encryption ofrece una representación cifrada con reglas de procesamiento distintas.",
					"La codificación no aporta confidencialidad. Quien obtiene un JWT firmado ordinario puede, en general, decodificar su encabezado y su carga. La firma ayuda a establecer la integridad bajo una clave aceptada; no oculta información personal ni hace que toda afirmación sea apropiada para todo servicio.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Definir el propósito del token. El emisor y el destinatario siguen un perfil acordado. Por ejemplo, un token destinado a una API de pedidos debe tener un contexto de aceptación distinto del de un token de ID destinado a un cliente de inicio de sesión.",
					"Completar las afirmaciones. El emisor incluye la información exigida para ese propósito. Los nombres habituales son iss para el emisor, sub para el sujeto, aud para la audiencia y exp para el vencimiento. La sola presencia de esos nombres no establece validez.",
					"Aplicar la protección criptográfica. El emisor usa la construcción y la clave permitidas por el perfil. El encabezado identifica la información de procesamiento pertinente, pero el destinatario debe hacer cumplir sus propios algoritmos y tipos de token aceptados.",
					"Verificar el token completo. El destinatario comprueba la protección criptográfica con material de clave de confianza y luego evalúa el emisor, la audiencia, el tiempo y las demás condiciones exigidas por el perfil. Decodificar el JSON es solo un paso de análisis.",
					"Aplicar la decisión de la aplicación. Tras la validación, la aplicación confronta la acción y el recurso solicitados con sus reglas de acceso. Un token válido de un cliente no debe exponer los registros de otro.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Los JWT permiten intercambiar afirmaciones protegidas en una representación de amplio soporte. Una API puede validar localmente un JWT emitido de forma adecuada, lo que puede reducir la necesidad de una consulta en cada solicitud. La validación local también plantea preguntas de ciclo de vida: una firma válida no revela toda suspensión posterior de la cuenta.",
					"La guía de seguridad de JWT enfatiza la verificación de algoritmos, las relaciones de confianza con el emisor, las comprobaciones de audiencia y la separación entre tipos de token. Esos controles impiden que un token verosímil se acepte en el contexto de seguridad equivocado.",
					"El perfil de token de acceso JWT de OAuth define requisitos más específicos para los tokens de acceso JWT. OpenID Connect define por separado los tokens de ID. Compartir un formato no hace intercambiables esos tokens.",
					"Un JWT puede transportar un resultado originado en un flujo de verificación de persona si una integración define esa afirmación. La aplicación debe seguir estableciendo quién emitió el resultado, a qué persona y evento se refiere y qué vigencia debe tener. La etiqueta JWT por sí sola no afirma nada sobre prueba de vida.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Acceso a una API: un servicio de pedidos acepta un JWT emitido para esa API, comprueba las operaciones permitidas y confirma que el pedido solicitado pertenece al cliente correspondiente.",
					"Inicio de sesión federado: un cliente valida un token de ID según las reglas de OpenID Connect. No reenvía ese token de ID como sustituto de un token de acceso de API.",
					"Resultados de verificación: una aplicación recibe una afirmación protegida sobre una comprobación completada y la vincula a la operación pendiente. Un resultado antiguo de acceso al perfil no debe aprobar de forma automática un pago nuevo.",
					"Atención de incidentes: un equipo distingue el vencimiento del token de la revocación y del cierre de la sesión de la cuenta. Cambiar una contraseña no explica, por sí solo, si todo JWT emitido antes dejará de aceptarse.",
				],
			},
		],
		related: [
			"Clave web JSON (JWK)",
			"Firma digital",
			"Función hash",
			"Criptografía de clave pública",
			"Token de acceso",
			"Token de portador",
			"Token restringido al emisor",
			"Autenticación",
			"Autorización",
			"Identidad digital",
		],
		relatedParagraphs: [
			"Clave web JSON (JWK), Firma digital, Función hash y Criptografía de clave pública explican las representaciones y la protección subyacentes. Token de acceso, Token de portador y Token restringido al emisor describen roles o propiedades de uso que un JWT puede tener.",
			"Autenticación, Autorización e Identidad digital explican cómo las afirmaciones validadas sostienen una decisión más amplia.",
		],
		references: [
			{ label: "RFC 7519", href: "https://www.rfc-editor.org/rfc/rfc7519.html" },
			{ label: "JSON Web Signature", href: "https://www.rfc-editor.org/rfc/rfc7515.html" },
			{ label: "JSON Web Encryption", href: "https://www.rfc-editor.org/rfc/rfc7516.html" },
		],
	},
	{
		id: "jwk",
		term: "Clave web JSON (JWK)",
		aliases: ["JWK", "JSON Web Key", "JSON Web Key (JWK)"],
		title: "¿Qué es una JWK? Claves web JSON | HumanAuthn",
		description:
			"Aprenda cómo las claves web JSON representan claves criptográficas, cómo los conjuntos JWK respaldan la verificación de tokens y por qué publicar claves exige una configuración de confianza.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"Una clave web JSON, o JWK, es una representación JSON de una clave criptográfica y de sus parámetros asociados. Un conjunto JWK agrupa varias de esas representaciones en un mismo documento JSON.",
		sections: [
			{
				heading: "¿Qué es una clave web JSON (JWK)?",
				paragraphs: [
					"JWK ofrece una forma común para que el software describa e intercambie material de clave. El RFC 7517 define la estructura, incluido el tipo de clave y la información opcional sobre el uso previsto. Una clave pública de verificación puede representarse como JWK, pero el formato también puede contener material secreto privado o simétrico.",
					"A un conjunto público de JWK se le llama a menudo JWKS. Un emisor puede publicar sus claves públicas de verificación para que los destinatarios comprueben tokens firmados. Eso no significa que toda JWK sea segura de publicar: los campos secretos pertenecen al límite de protección correspondiente.",
					"Los campos dependen del tipo de clave. JSON Web Algorithms define, por ejemplo, parámetros RSA como n y e, y parámetros de curva elíptica como crv, x y y. Los metadatos opcionales pueden describir un algoritmo, un uso previsto o las operaciones de clave admitidas.",
					"Un identificador de clave, kid, ayuda a elegir una clave de un conjunto aceptado. Es una etiqueta, no un certificado de confianza. Recibir una clave con un identificador conocido no establece que la clave pertenezca al emisor esperado ni que esté autorizada para la operación prevista.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Establecer el emisor de confianza. La aplicación parte de una configuración aceptada o de un proceso de descubrimiento validado. Debe saber de quién pretende aceptar claves antes de usar un identificador de clave suministrado por el token.",
					"Obtener el conjunto de claves adecuado. Los metadatos del servidor de autorización pueden publicar un jwks_uri que identifica el endpoint del conjunto JWK del emisor. El destinatario comprueba que esos metadatos y el transporte pertenecen a su relación de confianza configurada.",
					"Seleccionar una clave compatible. El destinatario considera el identificador de clave del token cuando aplica, junto con el algoritmo aceptado, el tipo de clave y el propósito permitido. Un nombre coincidente no basta por sí solo.",
					"Realizar la verificación criptográfica. La clave pública seleccionada se usa según el perfil de validación exigido por el token. A la validación de la firma siguen las comprobaciones de emisor, audiencia, tiempo y demás afirmaciones.",
					"Gestionar los cambios de clave. El emisor publica material público de reemplazo y el destinatario actualiza su conjunto aceptado bajo reglas de caché controladas. Conservar o retirar claves anteriores depende de la vida de los tokens, de la respuesta ante un compromiso y de la política del despliegue.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Los conjuntos JWK facilitan coordinar la distribución y la rotación de claves entre servicios. Un verificador puede obtener el material público publicado por el emisor sin recibir su clave privada de firma. Esa separación permite una verificación independiente.",
					"El canal de distribución forma parte de la seguridad. Seguir de forma automática URL de claves arbitrarias tomadas de tokens no confiables puede sustituir la fuente de confianza del atacante por el emisor configurado de la aplicación. Las buenas prácticas de JWT exigen que las claves criptográficas pertenezcan al emisor declarado.",
					"Las huellas de JWK ofrecen una forma definida de identificar material de clave al resumir una representación canónica. Una huella es distinta de un kid arbitrario y no prueba por sí sola la titularidad, la aprobación ni la identidad legal.",
					"Publicar un conjunto de claves es también un compromiso operativo. Los equipos necesitan un plan para refrescar la caché, para fallos temporales del endpoint, para identificadores desconocidos y para el reemplazo de emergencia. De lo contrario, un cambio rutinario de la clave de firma puede interrumpir tráfico válido o dejar aceptada una autoridad desactualizada más tiempo del previsto.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Verificación de tokens: una API de clientes obtiene el conjunto público de JWK del emisor aceptado y usa la clave adecuada para validar los tokens de acceso JWT entrantes.",
					"Rotación planificada: el emisor pone a disposición material nuevo de verificación antes de usar la clave privada correspondiente para tokens nuevos. Los destinatarios conservan solo el material anterior que todavía exige la política de aceptación acordada.",
					"DPoP: una prueba incluye una JWK pública para que el servidor pueda verificar la prueba de clave de la solicitud. El servidor también debe comprobar que esa clave coincide con la vinculación del token.",
					"Integración relacionada con HumanAuthn: un servicio que recibe resultados de verificación firmados gestiona las claves del emisor de esos resultados por separado de las claves de autenticación de clientes. Aceptar una clave para resultados no le otorga autoridad para firmar cualquier otro tipo de token.",
				],
			},
		],
		related: [
			"Clave pública",
			"Clave privada",
			"Firma digital",
			"Criptografía de clave pública",
			"Token web JSON (JWT)",
			"Infraestructura de clave pública",
			"DPoP",
			"Token restringido al emisor",
			"Criptoagilidad",
		],
		relatedParagraphs: [
			"Clave pública, Clave privada, Firma digital y Criptografía de clave pública explican los roles de las claves. Token web JSON (JWT) describe un consumidor habitual de la verificación basada en JWK.",
			"Infraestructura de clave pública, DPoP, Token restringido al emisor y Criptoagilidad explican la distribución de confianza, la vinculación de claves y el reemplazo en un sistema.",
		],
		references: [
			{ label: "RFC 7517", href: "https://www.rfc-editor.org/rfc/rfc7517.html" },
			{ label: "JSON Web Algorithms", href: "https://www.rfc-editor.org/rfc/rfc7518.html" },
			{ label: "Authorization-server metadata", href: "https://www.rfc-editor.org/rfc/rfc8414.html" },
		],
	},
	{
		id: "access-token",
		term: "Token de acceso",
		aliases: ["Access Token"],
		title: "¿Qué es un token de acceso? Acceso a API con OAuth | HumanAuthn",
		description:
			"Comprenda cómo los tokens de acceso autorizan solicitudes a una API, cómo el alcance y la audiencia limitan su uso y en qué se diferencian de los tokens de ID y de actualización.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"Un token de acceso es una credencial emitida a un cliente para solicitar acceso a recursos protegidos dentro de un contexto de autorización, como un alcance permitido, una API prevista y un periodo de validez.",
		sections: [
			{
				heading: "¿Qué es un token de acceso?",
				paragraphs: [
					"Un token de acceso permite a una aplicación presentar autoridad ante un servicio protegido. En la terminología de OAuth, el servidor de autorización emite el token y el servidor de recursos lo evalúa cuando la aplicación llama a una API.",
					"OAuth 2.0 define el rol del token de acceso sin exigir un formato universal. Un token puede ser una referencia opaca interpretada mediante información del lado del servidor, o puede contener afirmaciones protegidas en un formato como JWT.",
					"El rol es distinto del de un token de ID. Un token de ID comunica un resultado de autenticación a un cliente de OpenID Connect. Un token de acceso está destinado al recurso protegido. Un token de actualización tiene otro rol: obtener tokens de acceso de reemplazo en el servidor de autorización.",
					"Los tokens de acceso también tienen propiedades de uso distintas. Un token de portador puede usarlo quien lo obtenga, sujeto a las comprobaciones de aceptación del servicio. Un token restringido al emisor exige además una prueba asociada a una clave vinculada. Ninguna de esas propiedades se determina solo por el hecho de que el token parezca un JWT.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Obtener un contexto de autorización. El cliente completa una concesión admitida, como el código de autorización con PKCE o un flujo de máquina a máquina. Según la concesión, el contexto puede referirse a una persona, a una aplicación o a ambas.",
					"Emitir una credencial limitada. El servidor de autorización determina los recursos permitidos, el alcance, la vigencia y cualquier vinculación de clave. Los indicadores de recurso permiten a los clientes identificar de forma explícita los recursos protegidos para los que solicitan acceso.",
					"Presentar el token correctamente. El cliente envía la credencial con el esquema exigido por la API, sobre una conexión protegida. No coloca un token de actualización ni un token de ID en la solicitud como sustituto.",
					"Validar en el servidor de recursos. La API sigue su perfil de token. Puede validar un JWT de forma local o usar la introspección de tokens para obtener el estado activo y la información de autorización del servidor de autorización.",
					"Hacer cumplir la acción solicitada. El servicio evalúa el alcance, el destinatario previsto, las condiciones de tiempo, la prueba de clave cuando se exige y sus propias reglas del recurso. Leer los registros de un cliente no implica permiso para leer todos los registros de la misma API.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Los tokens de acceso separan la autoridad de la API del cliente de la credencial principal de inicio de sesión del usuario. Una aplicación puede recibir un acceso limitado sin conocer la contraseña del usuario. El valor práctico depende de lo estrecha que sea esa autoridad y de que se haga cumplir de forma consistente.",
					"El alcance y la audiencia responden preguntas distintas. El alcance describe categorías de acción permitidas; la audiencia identifica al destinatario previsto. Un token de contabilidad con permiso de lectura no debe aceptarse de forma automática en un servicio de gestión de identidad no relacionado.",
					"El perfil de token de acceso JWT ofrece una representación y un modelo de validación interoperables. Otro formato de token puede ser adecuado cuando su emisor y su destinatario comparten un método de validación admitido.",
					"Un servicio también puede exigir una autenticación más fuerte o más reciente para una operación sensible. La autenticación escalonada de OAuth define una forma de comunicar esos requisitos. Esto importa cuando un diseño agrega verificación de persona antes de un cambio de alto impacto; la sola existencia de un token no establece una participación reciente.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Banca abierta: un cliente recibe autoridad para leer información de cuenta especificada. Iniciar un pago exige su propia autorización y sus propios permisos aceptados.",
					"Comercio electrónico: una tienda solicita una API de pedidos con un token de acceso. La API comprueba tanto la operación permitida como la relación entre el cliente y el pedido solicitado.",
					"Servicios de backend: un servicio de facturación recibe un token que representa la autoridad de su aplicación. La cuenta de servicio no se convierte en un cliente humano solo porque ambos usen tokens de acceso.",
					"Cambios sensibles de perfil: un cliente puede leer un perfil con un token existente, mientras que cambiar una dirección de recuperación exige un paso de verificación reciente y una solicitud autorizada por separado.",
				],
			},
		],
		related: [
			"OAuth 2.0",
			"Autorización",
			"PKCE",
			"Token de actualización",
			"Token de portador",
			"Token restringido al emisor",
			"Token web JSON (JWT)",
			"Autenticación",
			"Identidad digital",
			"DPoP",
			"TLS mutuo",
		],
		relatedParagraphs: [
			"OAuth 2.0, Autorización, PKCE, Token de actualización, Token de portador y Token restringido al emisor explican la emisión y el uso.",
			"Token web JSON (JWT) describe un formato posible. Autenticación, Identidad digital, DPoP y TLS mutuo explican la evidencia de identidad relacionada y las protecciones de solicitud vinculadas a una clave.",
		],
		references: [
			{ label: "OAuth 2.0", href: "https://www.rfc-editor.org/rfc/rfc6749.html" },
			{ label: "Resource indicators", href: "https://www.rfc-editor.org/rfc/rfc8707.html" },
			{ label: "token introspection", href: "https://www.rfc-editor.org/rfc/rfc7662.html" },
		],
	},
	{
		id: "refresh-token",
		term: "Token de actualización",
		aliases: ["Refresh Token"],
		title: "¿Qué es un token de actualización? Sesiones de OAuth | HumanAuthn",
		description:
			"Aprenda cómo los tokens de actualización obtienen nuevos tokens de acceso, por qué importan la rotación y la restricción al emisor, y en qué se diferencia la actualización de una nueva autenticación.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"Un token de actualización es una credencial que un cliente presenta a un servidor de autorización para obtener nuevos tokens de acceso bajo una concesión de autorización existente, cuando la política del servidor permite continuar el acceso.",
		sections: [
			{
				heading: "¿Qué es un token de actualización?",
				paragraphs: [
					"Un token de actualización sostiene la continuidad después de que vence un token de acceso. La aplicación vuelve al endpoint de tokens en lugar de pedir al usuario que repita toda la experiencia de autorización cada vez que hay que reemplazar una credencial de API.",
					"En el marco de OAuth, un token de actualización está destinado al servidor de autorización. No es la credencial que el cliente debe enviar a una API de recursos ordinaria. La emisión es opcional, y el servidor decide qué clientes y concesiones pueden recibirlo.",
					"Los tokens de actualización suelen durar más que los tokens de acceso, pero el nombre no garantiza una vigencia ni un formato concretos. Un servidor de autorización puede hacerlos vencer, revocarlos, rotarlos o restringir su uso de otro modo según el diseño que admita.",
					"Una actualización exitosa también es distinta de una autenticación nueva del usuario. Demuestra que la solicitud cumple las condiciones de aceptación del protocolo de actualización. No significa necesariamente que el cliente esté presente, que haya completado una comprobación biométrica nueva o que haya aprobado una transacción de negocio concreta.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Emitir la credencial de actualización de forma selectiva. Tras una concesión elegible, el servidor devuelve un token de actualización junto con un token de acceso. Asocia la credencial al cliente y a los recursos y el alcance autorizados.",
					"Mantenerla dentro del límite previsto del cliente. La aplicación protege la credencial en almacenamiento y en tránsito. Un token de actualización guardado en un backend y uno guardado por una aplicación pública tienen vías de exposición distintas.",
					"Solicitar el acceso de reemplazo. El cliente envía una solicitud de actualización al servidor de autorización por TLS y aporta la autenticación de cliente o la prueba de clave exigidas. Solicita solo el acceso permitido por la concesión existente.",
					"Comprobar la validez continua. El servidor evalúa la credencial, la relación con el cliente, el estado pertinente de vencimiento o revocación y las protecciones contra la repetición. Un token de acceso vencido no obliga al servidor a aceptar el token de actualización asociado.",
					"Reemplazar o restringir la credencial. Con rotación, el servidor emite un token de actualización nuevo e invalida el anterior, y conserva la información necesaria para detectar la reutilización. Con restricción al emisor, el uso aceptado depende además de la prueba de la clave asociada.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Un token de actualización robado puede sostener el acceso más allá de la vida de un token de acceso. Proteger solo la credencial de API de vida corta deja expuesta, por lo tanto, una vía valiosa de renovación.",
					"La guía actual de seguridad de OAuth exige que los tokens de actualización de clientes públicos usen restricción al emisor o rotación para atender la repetición. La elección afecta la detección de incidentes, la recuperación y el manejo de solicitudes concurrentes por parte de la aplicación.",
					"La rotación exige un comportamiento deliberado del cliente. Dos intentos legítimos de actualización hechos al mismo tiempo pueden complicar la detección de reutilización y el manejo del reemplazo. Las aplicaciones deben coordinar la renovación y seguir el comportamiento documentado del servidor, en lugar de reintentar una y otra vez una credencial superada.",
					"La revocación de tokens ofrece un endpoint estandarizado para retirar tokens admitidos. El efecto sobre los tokens de acceso relacionados y el momento en que las API se enteran de un cambio dependen del ciclo de vida y de los arreglos de validación del despliegue.",
					"Para operaciones que exigen la participación actual de la persona, un servicio puede demandar un evento de escalamiento aparte. El RFC 9470 trata la fortaleza y la actualidad de la autenticación. Un token actualizado no debe interpretarse en silencio como presencia humana recién verificada.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Continuidad móvil: una aplicación obtiene un token de acceso de reemplazo cuando el cliente regresa. Si la concesión de actualización ya no es válida, guía al cliente por el flujo de inicio de sesión exigido.",
					"Sospecha de robo: la reutilización de una credencial rotada dispara la política de respuesta del servidor. La aplicación trata la pérdida de la concesión como un evento de acceso que puede exigir una nueva autenticación.",
					"Escalamiento relacionado con HumanAuthn: un servicio permite la renovación ordinaria de la sesión y, por separado, exige una verificación reciente de la persona antes de reemplazar el método de recuperación de una cuenta.",
					"Diseño del cierre de sesión: un producto define si el cierre de sesión borra credenciales locales, revoca una concesión de actualización, termina una sesión de servidor o realiza varias de esas acciones. El resultado que ve el usuario debe coincidir con el alcance real.",
				],
			},
		],
		related: [
			"Token de acceso",
			"OAuth 2.0",
			"Autorización",
			"Recuperación de cuenta",
			"Token restringido al emisor",
			"DPoP",
			"TLS mutuo",
			"Token de portador",
			"Autenticación",
			"Prueba de presencia",
		],
		relatedParagraphs: [
			"Token de acceso, OAuth 2.0, Autorización y Recuperación de cuenta explican el ciclo de vida circundante.",
			"Token restringido al emisor, DPoP, TLS mutuo y Token de portador explican la posesión y las propiedades de repetición. Autenticación y Prueba de presencia explican evidencia que una operación de actualización no aporta por sí sola.",
		],
		references: [
			{ label: "OAuth framework", href: "https://www.rfc-editor.org/rfc/rfc6749.html" },
			{ label: "Current OAuth security guidance", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "Token revocation", href: "https://www.rfc-editor.org/rfc/rfc7009.html" },
		],
	},
	{
		id: "bearer-token",
		term: "Token de portador",
		aliases: ["Bearer Token"],
		title: "¿Qué es un token de portador? Seguridad de tokens de API | HumanAuthn",
		description:
			"Comprenda el acceso con token de portador, por qué un token robado puede repetirse y en qué se diferencia el uso al portador del formato JWT y de los tokens restringidos al emisor.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"Un token de portador es un token cuyo uso no exige que quien lo presenta demuestre la posesión de una clave criptográfica aparte. Quien obtenga un token válido puede estar en condiciones de ejercer la autoridad asociada.",
		sections: [
			{
				heading: "¿Qué es un token de portador?",
				paragraphs: [
					"Portador describe una propiedad de uso. El RFC 6750 define el uso de tokens de portador con tokens de acceso de OAuth: el token se presenta como la credencial, sin una exigencia aparte de prueba de posesión.",
					"El servidor de recursos sigue validando el token y aplicando la política de acceso. La posesión no evita el vencimiento, las restricciones de audiencia, el alcance ni las comprobaciones de cuenta y de recurso. La cuestión definitoria es que el token por sí mismo no distingue al presentador previsto de otra parte que tenga el mismo valor.",
					"Portador y JWT responden preguntas distintas. JWT describe una representación; portador describe cómo puede usarse un token. Un token de acceso JWT firmado puede tener semántica de portador, y un token de referencia opaco también puede tenerla.",
					"La firma de un JWT creado por el emisor también es distinta de una prueba aportada por el cliente. Puede mostrar que las afirmaciones protegidas corresponden a una clave de emisor aceptada. No prueba, por sí sola, que la persona que presenta esas afirmaciones controle una clave de cliente aparte o esté participando en ese momento.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Recibir un token de acceso. El servidor de autorización emite al cliente una credencial bajo una concesión aceptada e indica el tipo de token aplicable. El cliente sigue las reglas de presentación de ese tipo.",
					"Enviarlo por TLS. En una llamada típica de API de OAuth, el cliente usa el encabezado Authorization con el esquema Bearer. El valor real del token debe tratarse como una credencial incluso cuando su contenido es legible.",
					"Validar la credencial. La API verifica el token mediante su método local o asistido por el servidor. Evalúa las condiciones pertinentes de emisor, destinatario, vigencia y permiso.",
					"Aplicar la autorización del recurso. La API comprueba si esta solicitud está permitida para la cuenta, la organización y el objeto correspondientes. Un token válido es una entrada de esa decisión.",
					"Limitar la exposición y la duración. La aplicación evita revelar el valor en registros, analítica, herramientas de depuración o intermediarios innecesarios. El vencimiento y los controles de ciclo de vida limitan el uso aceptado según la política del despliegue.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Los tokens de portador son directos de usar en API HTTP, pero copiar la credencial puede copiar su autoridad práctica. Cifrar el transporte protege la conexión; no recupera un token que ya se filtró por una aplicación o un endpoint.",
					"Una consecuencia importante es que un inicio de sesión fuerte y el acceso posterior a la API son límites separados. Un cliente puede autenticarse con una passkey mientras la sesión resultante de la aplicación sigue apoyándose en tokens de acceso de portador. El manejo posterior del token merece su propia evaluación.",
					"La práctica recomendada de seguridad de OAuth recomienda restringir al emisor los tokens de acceso para reducir el uso indebido de credenciales robadas. El método aceptado y el despliegue siguen determinando la protección.",
					"DPoP agrega pruebas de clave en la capa de aplicación; el TLS mutuo de OAuth puede vincular tokens a certificados de cliente. Usar TLS o un JWT firmado por sí solos no activa de forma automática ninguno de esos mecanismos.",
					"Los equipos deben distinguir el token de la operación que permite. Un token legible de perfil es una exposición distinta de uno aceptado para cambios de recuperación. Límites claros de audiencia y de permiso hacen que una credencial filtrada sea menos útil en general y que el análisis del incidente sea más preciso.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Un registro de aplicación filtrado: si un token de portador aceptado aparece en un registro de diagnóstico, otra parte puede reutilizarlo hasta que dejen de cumplirse las condiciones de aceptación correspondientes.",
					"Una solicitud de API con JWT: una API valida la firma y las afirmaciones del emisor, pero no exige prueba de clave del cliente. El token sigue teniendo semántica de portador.",
					"Inicio de sesión con passkey: un cliente usa WebAuthn para iniciar sesión y luego la aplicación recibe un token de portador. La passkey ha protegido el intercambio de autenticación; no ha vinculado de forma automática las solicitudes posteriores a la API a esa credencial.",
					"Operaciones sensibles: un servicio exige un evento de verificación adicional, vinculado a la solicitud, antes de cambios de recuperación de cuenta. Poseer un token de acceso ordinario es insuficiente para esa operación según la política de la aplicación.",
				],
			},
		],
		related: [
			"Token de acceso",
			"Token web JSON (JWT)",
			"Token de actualización",
			"Token restringido al emisor",
			"DPoP",
			"TLS mutuo",
			"Autenticación",
			"Autorización",
			"Prueba de presencia",
		],
		relatedParagraphs: [
			"Token de acceso identifica el rol de API de una credencial. Token web JSON (JWT) describe un formato posible. Token de actualización sostiene la renovación por un endpoint distinto.",
			"Token restringido al emisor, DPoP, TLS mutuo, Autenticación, Autorización y Prueba de presencia explican las pruebas de clave y la evidencia relativa a la persona que la sola posesión de un portador no establece.",
		],
		references: [
			{ label: "RFC 6750", href: "https://www.rfc-editor.org/rfc/rfc6750.html" },
			{ label: "OAuth security best practice", href: "https://www.rfc-editor.org/rfc/rfc9700.html" },
			{ label: "DPoP", href: "https://www.rfc-editor.org/rfc/rfc9449.html" },
		],
	},
	{
		id: "sender-constrained-token",
		term: "Token restringido al emisor",
		aliases: ["Sender-Constrained Token"],
		title: "¿Qué es un token restringido al emisor? | HumanAuthn",
		description:
			"Aprenda cómo los tokens restringidos al emisor vinculan credenciales de OAuth a una clave, en qué se diferencian DPoP y el TLS mutuo, y qué establece y qué no establece la vinculación de tokens.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"Un token restringido al emisor es un token cuyo uso aceptado exige una prueba asociada a una clave criptográfica concreta, de modo que obtener solo el valor del token no basta para una solicitud válida bajo el mecanismo elegido.",
		sections: [
			{
				heading: "¿Qué es un token restringido al emisor?",
				paragraphs: [
					"La restricción al emisor agrega una relación de clave al uso del token. Los sistemas que emiten y reciben acuerdan qué clave se asocia a la credencial y qué prueba debe aportar quien la presenta.",
					"El término describe una propiedad, no un formato único de token. Un token puede contener información de vinculación protegida, o el servidor de autorización puede transmitir esa información al servidor de recursos por otro canal admitido.",
					"El RFC 7800 define la semántica de clave de confirmación para JWT. En despliegues de OAuth, dos enfoques estandarizados son DPoP, que aporta pruebas en la capa de aplicación, y la vinculación por certificado de TLS mutuo, que usa la relación del certificado TLS del cliente.",
					"Esto es distinto de cifrar un token o de autenticar al cliente una sola vez en el endpoint de tokens. El servidor de recursos debe hacer cumplir de verdad la vinculación exigida al aceptar el uso. De lo contrario, la credencial emitida puede seguir repitiéndose como un token de portador ordinario.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Establecer la relación de clave. El cliente usa material de clave adecuado y demuestra la prueba pertinente al solicitar un token. El servidor de autorización determina qué relación de clave pública o de certificado vincular.",
					"Registrar la vinculación. El servidor asocia la credencial emitida a esa relación. La representación depende del mecanismo y de si el servidor de recursos lee afirmaciones protegidas u obtiene metadatos del token.",
					"Presentar el token con su prueba. Con DPoP, el cliente produce una prueba firmada asociada a la solicitud HTTP y, en el recurso protegido, al token de acceso. Con TLS mutuo, demuestra la relación de clave privada pertinente a través de la conexión TLS.",
					"Validar ambos elementos juntos. El servidor de recursos comprueba el token, valida las condiciones de prueba del mecanismo y confirma que la prueba corresponde a la vinculación del token. Una buena firma bajo una clave no relacionada es insuficiente.",
					"Aplicar el ciclo de vida y la política de acceso. La aplicación sigue comprobando destinatario, permisos, validez y titularidad del recurso. La pérdida de la clave, el reemplazo, la revocación de la credencial y la recuperación de la sesión necesitan procedimientos definidos.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"El beneficio principal es una oportunidad más estrecha de repetición después del robo del token. Un atacante que obtenga solo el token no debería poder producir la prueba adicional exigida por el despliegue.",
					"La práctica recomendada de seguridad de OAuth recomienda la restricción al emisor para los tokens de acceso y trata su uso con tokens de actualización. La protección depende de que el servidor de autorización, el cliente y el servidor de recursos la hagan cumplir de forma consistente.",
					"La vinculación de clave no prueba humanidad. Un programa, un dispositivo o un servicio de backend pueden controlar una clave criptográfica. Un servicio que exija evidencia sobre la persona enrolada debe establecer esa relación adicional y vincular el resultado a la operación prevista.",
					"El enfoque también cambia la recuperación. Copiar el token a un dispositivo de reemplazo puede ser insuficiente si la clave asociada no está disponible. Un diseño debe explicar cómo funciona el reemplazo legítimo e impedir que una vía débil de reenrolamiento deshaga la protección.",
					"También importa dónde opera el atacante. Un token restringido es más útil cuando el atacante tiene la credencial pero carece de los medios para crear una prueba aceptada. Un compromiso que permita solicitudes a través de la interfaz de firma de la clave legítima exige protecciones adicionales del endpoint y de la aplicación.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Un valor de token robado: un atacante copia un token de un registro expuesto, pero carece de su clave asociada. La API rechaza las solicitudes que no pueden satisfacer la vinculación exigida.",
					"DPoP en el navegador: una aplicación firma pruebas de solicitud con su clave designada. Un código de aplicación comprometido puede seguir invocando operaciones disponibles, de modo que el entorno de ejecución circundante sigue siendo relevante.",
					"API vinculadas a certificado: una aplicación de servidor usa TLS mutuo al solicitar y presentar su token. El servidor de recursos comprueba la vinculación con el certificado de cliente aceptado.",
					"Diseño relacionado con HumanAuthn: la verificación de persona aporta evidencia antes de una solicitud sensible, mientras un token restringido al emisor protege el uso de la credencial del cliente. La aplicación vincula ambos a la misma cuenta y operación, en lugar de tratar a cualquiera de los dos como suficiente para toda afirmación de seguridad.",
				],
			},
		],
		related: [
			"Token de portador",
			"Token de acceso",
			"Token de actualización",
			"OAuth 2.0",
			"DPoP",
			"TLS mutuo",
			"Clave pública",
			"Clave privada",
			"Token web JSON (JWT)",
			"Clave web JSON (JWK)",
			"Prueba de humanidad",
			"Prueba de presencia",
		],
		relatedParagraphs: [
			"Token de portador ofrece la comparación en el uso del token. Token de acceso, Token de actualización y OAuth 2.0 describen roles de credencial y emisión.",
			"DPoP, TLS mutuo, Clave pública, Clave privada, Token web JSON (JWT) y Clave web JSON (JWK) explican mecanismos y representaciones. Prueba de humanidad y Prueba de presencia describen preguntas distintas relativas a la persona.",
		],
		references: [
			{ label: "RFC 7800", href: "https://www.rfc-editor.org/rfc/rfc7800.html" },
			{ label: "DPoP", href: "https://www.rfc-editor.org/rfc/rfc9449.html" },
			{ label: "mutual-TLS certificate binding", href: "https://www.rfc-editor.org/rfc/rfc8705.html" },
		],
	},
	{
		id: "mutual-tls",
		term: "TLS mutuo",
		aliases: ["mTLS", "Mutual TLS"],
		title: "¿Qué es el TLS mutuo (mTLS)? | HumanAuthn",
		description:
			"Aprenda cómo el TLS mutuo autentica ambos lados de una conexión con certificados y cómo OAuth usa mTLS para la autenticación del cliente y la vinculación de tokens.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"El TLS mutuo, o mTLS, es una configuración de TLS en la que tanto el servidor como el cliente se autentican mediante mecanismos basados en certificados, en lugar de que solo el servidor presente su identidad al cliente.",
		sections: [
			{
				heading: "¿Qué es el TLS mutuo?",
				paragraphs: [
					"En una conexión HTTPS típica, el cliente comprueba el certificado del servidor. El TLS mutuo agrega la autenticación por certificado del cliente: el servidor también solicita y valida un certificado de cliente aceptado y la prueba asociada de posesión de la clave privada.",
					"La especificación de TLS 1.3 define los mecanismos de protocolo de enlace usados para la autenticación por certificado. El TLS mutuo es una forma de configurar la autenticación de TLS, no un reemplazo aparte del transporte cifrado de TLS.",
					"Un certificado conecta una clave pública con información aceptada bajo un arreglo de confianza. El perfil de certificados X.509 define las estructuras del certificado y de la validación de la ruta. En un despliegue, el sistema que confía también debe decidir qué identidades de certificado pueden llamar a qué servicios.",
					"En OAuth, el RFC 8705 define dos capacidades relacionadas pero separadas: la autenticación de cliente por TLS mutuo en el servidor de autorización y los tokens de acceso vinculados a un certificado. Autenticar al cliente durante la emisión no asegura de forma automática que las solicitudes posteriores a la API hagan cumplir la vinculación del token.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Aprovisionar certificados y claves. El cliente y el servidor reciben el material de clave y los certificados adecuados bajo su arreglo de confianza aceptado. Las claves privadas permanecen protegidas dentro de los componentes autorizados a usarlas.",
					"Iniciar el protocolo de enlace TLS. El cliente se conecta al servidor y valida la identidad del servidor y las condiciones pertinentes del certificado. El servidor solicita autenticación por certificado de cliente según su política.",
					"Autenticar al cliente. El cliente aporta su certificado y la prueba de protocolo de enlace exigida. El servidor comprueba el certificado contra su arreglo aceptado y confirma la prueba de clave privada, en lugar de confiar solo en un certificado copiado.",
					"Asociar la identidad a la autoridad de la aplicación. El servicio asocia al cliente autenticado con la aplicación, la organización o la carga de trabajo permitidas. La autenticación por certificado establece una entrada para la autorización; no concede toda operación de la API.",
					"Hacer cumplir la vinculación del token cuando está configurada. Para el acceso de OAuth vinculado a certificado, el servidor de recursos comprueba que el token presentado esté vinculado al certificado usado en la conexión. La validez del token y los permisos de negocio siguen siendo requisitos adicionales.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"El TLS mutuo puede fortalecer la comunicación entre aplicaciones y servicios conocidos. Un servidor recibe evidencia criptográfica asociada a un certificado de cliente aceptado, en lugar de apoyarse solo en la ubicación de red o en un identificador de aplicación presentado.",
					"En OAuth, la vinculación por certificado limita el uso de un token copiado sin la capacidad de la clave privada correspondiente. La vinculación puede transmitirse en un JWT o en los metadatos de introspección del token, según cómo valide los tokens el servidor de recursos.",
					"El trabajo operativo es considerable: la emisión de certificados, la renovación, la protección de la clave privada, las actualizaciones del almacén de confianza y el manejo de pérdidas afectan la continuidad. Un certificado de cliente vencido puede interrumpir una integración válida aunque la cuenta de negocio y la concesión de autorización sigan activas.",
					"La terminación de TLS también importa. Si un proxy maneja la autenticación del cliente, el backend necesita una forma confiable de recibir la identidad verificada de la conexión. Aceptar un encabezado ordinario suministrado por el cliente como prueba trasladaría la decisión de confianza a una entrada no confiable.",
					"El certificado suele identificar una relación de aplicación, dispositivo o carga de trabajo. La presencia del cliente, la prueba de identidad y la aprobación de un pago son preguntas aparte. Un flujo relacionado con HumanAuthn puede aportar evidencia de la persona mientras mTLS protege la conexión del servicio participante; la integración debe conservar la relación entre esos eventos.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"API de socios: una institución financiera acepta conexiones de un certificado de aplicación aprobado y, por separado, comprueba las operaciones autorizadas de la aplicación.",
					"Servicios internos: las cargas de trabajo se autentican entre sí mediante certificados gestionados. Cada servicio receptor sigue haciendo cumplir qué llamadores pueden acceder a sus recursos.",
					"Autenticación de cliente OAuth: un backend se autentica en el endpoint de tokens con mTLS. Su token de acceso está vinculado a un certificado solo si el servidor lo emite así y el servidor de recursos hace cumplir esa vinculación.",
					"Renovación de certificado: un operador reemplaza un certificado bajo un procedimiento controlado y coordina las vinculaciones de token afectadas. Un protocolo de enlace nuevo exitoso no hace automáticamente utilizables, con el certificado nuevo, los tokens vinculados al certificado anterior.",
				],
			},
		],
		related: [
			"TLS",
			"Infraestructura de clave pública",
			"Clave pública",
			"Clave privada",
			"Firma digital",
			"OAuth 2.0",
			"Token de acceso",
			"Token restringido al emisor",
			"DPoP",
			"Autenticación",
			"Autorización",
			"Identidad digital",
		],
		relatedParagraphs: [
			"TLS, Infraestructura de clave pública, Clave pública, Clave privada y Firma digital explican los fundamentos de la conexión y del certificado.",
			"OAuth 2.0, Token de acceso, Token restringido al emisor y DPoP describen protecciones de API relacionadas. Autenticación, Autorización e Identidad digital distinguen la identidad técnica del cliente de los permisos y de la evidencia relativa a la persona.",
		],
		references: [
			{ label: "TLS 1.3 specification", href: "https://www.rfc-editor.org/rfc/rfc8446.html" },
			{ label: "X.509 certificate profile", href: "https://www.rfc-editor.org/rfc/rfc5280.html" },
			{ label: "RFC 8705", href: "https://www.rfc-editor.org/rfc/rfc8705.html" },
		],
	},
];
