/**
 * Spanish glossary, part A. Slugs stay English.
 * Protocol entries use "Estándares y protocolos de identidad".
 * The hybrid TLS entry uses "Criptografía".
 */

export const glossaryPartA = [
	{
		id: "openid-connect",
		term: "OpenID Connect",
		aliases: ["OIDC"],
		title: "¿Qué es OpenID Connect (OIDC)? | HumanAuthn",
		description:
			"Aprenda qué es OpenID Connect, cómo funcionan el inicio de sesión con OIDC y los tokens de ID, y cómo los resultados de autenticación conectan a los proveedores de identidad con las aplicaciones.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"OpenID Connect (OIDC) es un protocolo de autenticación construido sobre OAuth 2.0. Permite que una aplicación verifique el inicio de sesión de un usuario y reciba afirmaciones de identidad de un proveedor de identidad de confianza.",
		sections: [
			{
				heading: "¿Qué es OpenID Connect?",
				paragraphs: [
					"OIDC da a las aplicaciones una forma estandarizada de apoyarse en la autenticación que realiza un proveedor de OpenID. La aplicación se llama parte de confianza o cliente.",
					"Su artefacto central de identidad es el token de ID. Contiene afirmaciones como el identificador de sujeto del usuario, el proveedor emisor, la audiencia prevista y el momento de vencimiento. OIDC no fija una sola manera de autenticar al usuario: ese paso puede usar contraseñas, passkeys u otros métodos admitidos.",
				],
			},
			{
				heading: "¿Cómo funciona OIDC?",
				steps: [
					"La aplicación envía una solicitud de autenticación al proveedor e incluye el alcance openid.",
					"El proveedor autentica al usuario y aplica sus políticas de consentimiento y de acceso.",
					"En un flujo de código de autorización, la aplicación recibe un código y lo intercambia por tokens. PKCE ayuda a vincular ese intercambio con la solicitud original.",
					"La aplicación valida el token de ID y los datos pertinentes de la respuesta, y después establece su propia sesión.",
				],
				after: [
					"La validación incluye comprobar el emisor esperado, la audiencia, la firma cuando corresponde, el vencimiento y las protecciones propias de la solicitud, como un nonce si se usa.",
				],
			},
			{
				heading: "¿Por qué importa OIDC?",
				paragraphs: [
					"OIDC permite integrar las aplicaciones con un servicio de identidad compartido y, a la vez, conservar los permisos de cada aplicación. Puede admitir el inicio de sesión único entre los servicios conectados.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un empleado abre una aplicación de compras. La aplicación lo dirige al proveedor de identidad de la empresa. Tras una autenticación exitosa, valida la respuesta del proveedor y crea una sesión. Que ese empleado pueda aprobar compras sigue siendo una decisión de la política de la aplicación.",
				],
			},
			{
				heading: "OIDC y OAuth 2.0",
				paragraphs: [
					"Un token de ID comunica un resultado de autenticación a su cliente previsto. Un token de acceso autoriza el acceso a un recurso. Cumplen funciones distintas y no deben tratarse como intercambiables.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"En una integración que combina la verificación de la persona de HumanAuthn con OIDC, la verificación ocurre durante la autenticación y OIDC transmite el resultado destinado a la aplicación. La aplicación debe validar ese resultado y hacer cumplir sus permisos.",
				],
			},
		],
		related: ["OAuth 2.0", "SAML 2.0", "CIBA", "Certificación OpenID"],
		references: ["OIDC Core", "Guía de OIDC", "RFC 9700"],
	},
	{
		id: "oauth-2",
		term: "OAuth 2.0",
		aliases: [],
		title: "¿Qué es OAuth 2.0? La autorización explicada | HumanAuthn",
		description:
			"Comprenda OAuth 2.0, los tokens de acceso, los alcances y los flujos de autorización. Aprenda en qué se diferencia de OpenID Connect y cómo encaja en los sistemas de identidad.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"OAuth 2.0 es un marco de autorización que permite a una aplicación obtener acceso limitado a recursos protegidos, en nombre de un usuario o en nombre propio.",
		sections: [
			{
				heading: "¿Qué es OAuth 2.0?",
				paragraphs: [
					"OAuth separa la aplicación que pide acceso del servicio que resguarda la información protegida. En lugar de entregar a esa aplicación la contraseña del usuario, un servidor de autorización emite un token de acceso.",
					"El marco describe varios roles: el cliente que solicita el acceso, el servidor de autorización que emite los tokens, el servidor de recursos que los acepta y el propietario del recurso, que puede autorizar el acceso.",
				],
			},
			{
				heading: "¿Cómo funciona OAuth 2.0?",
				paragraphs: ["Un flujo de código de autorización orientado al usuario suele seguir estos pasos:"],
				steps: [
					"El cliente solicita acceso con el alcance pertinente y las protecciones de la solicitud.",
					"El servidor de autorización autentica al usuario cuando hace falta y aplica las políticas de autorización o de consentimiento que correspondan.",
					"El cliente recibe un código de autorización y lo intercambia por un token de acceso.",
					"El cliente presenta el token de acceso al servidor de recursos, que lo valida y hace cumplir el acceso permitido.",
				],
				after: [
					"Las recomendaciones vigentes de seguridad favorecen los flujos de código de autorización con PKCE y desaconsejan los patrones más antiguos y menos seguros. El acceso de máquina a máquina puede usar, en cambio, un flujo como el de credenciales de cliente.",
				],
			},
			{
				heading: "¿Por qué importa OAuth?",
				paragraphs: [
					"OAuth permite conexiones controladas entre aplicaciones sin exigirles que compartan la contraseña del usuario. Los alcances y otras restricciones ayudan a limitar lo que una aplicación puede solicitar o hacer.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Una empresa conecta una herramienta de gastos con un servicio de documentos para que pueda leer recibos. El acceso concedido debe cubrir los archivos y las operaciones necesarios. No debería permitir, de forma automática, que la herramienta elimine documentos o administre toda la cuenta.",
				],
			},
			{
				heading: "OAuth y la autenticación",
				paragraphs: [
					"OAuth por sí solo no define un resultado estandarizado de inicio de sesión para el cliente. OpenID Connect agrega esa capa de identidad. Los tokens de acceso pueden ser valores opacos o tokens estructurados; OAuth no exige que todo token de acceso sea un JWT.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"La verificación de la persona y los permisos de una API son asuntos complementarios. Un paso de verificación basado en HumanAuthn puede contribuir a una decisión de autenticación, mientras OAuth rige el acceso resultante de la aplicación según la política del servidor de autorización.",
				],
			},
		],
		related: ["OIDC", "FAPI", "CIBA", "DPoP", "Token de seguridad"],
		references: ["RFC 6749", "RFC 9700"],
	},
	{
		id: "dpop",
		term: "DPoP",
		aliases: ["DPoP", "Demonstrating Proof of Possession", "Demonstrating Proof of Possession (DPoP)"],
		title: "¿Qué es DPoP? Protección de tokens en OAuth 2.0 | HumanAuthn",
		description:
			"Aprenda cómo DPoP funciona con OAuth 2.0 para vincular los tokens a una clave del cliente, reducir la repetición de tokens y complementar PKCE sin reemplazar la autenticación.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"DPoP (Demonstrating Proof of Possession) es una extensión de OAuth 2.0 que vincula los tokens de acceso a la clave pública de un cliente. El cliente envía una prueba firmada con cada solicitud protegida, lo que ayuda a impedir el uso indebido de un token robado cuando no se dispone de la clave privada correspondiente.",
		sections: [
			{
				heading: "¿Qué es DPoP?",
				paragraphs: [
					"DPoP, estandarizado en el RFC 9449, agrega una prueba de posesión de clave al uso de tokens de OAuth en la capa de aplicación. El servidor que recibe la solicitud comprueba que quien la envía pueda usar la clave privada correspondiente a la clave pública asociada con el token. Esto se llama restricción al emisor. DPoP, por sí mismo, no es un método de autenticación del cliente.",
					"OAuth 2.0 es el marco de autorización en el que opera esa protección. Una aplicación, llamada cliente, obtiene un token de acceso de un servidor de autorización y lo presenta a una API, llamada servidor de recursos. El token representa una concesión de acceso, como el permiso para leer datos seleccionados de una cuenta. DPoP cambia la forma en que el cliente demuestra que puede presentar ese token; no reemplaza los roles, las concesiones, los alcances ni las decisiones de acceso de OAuth.",
					"Con un token de portador, poseer el token puede bastar para usarlo. Los tokens restringidos al emisor agregan otra exigencia: quien llama debe demostrar que controla el material de clave asociado. La protección depende, por lo tanto, de que el servidor receptor la haga cumplir, y no solo de adjuntar otro encabezado.",
				],
			},
			{
				heading: "¿Cómo funciona DPoP?",
				steps: [
					"Crear una clave y una prueba. El cliente genera un par de claves asimétricas y firma una prueba DPoP, un JSON Web Token (JWT). El encabezado identifica la prueba como dpop+jwt e incluye la clave pública como JSON Web Key (JWK). La clave privada permanece en el cliente.",
					"Obtener un token vinculado. El cliente incluye la prueba en el encabezado DPoP de una solicitud de token. Tras validarla, el servidor de autorización vincula el token emitido a esa clave pública. En los tokens de acceso JWT, cnf.jkt lleva la huella SHA-256 de la JWK; un token opaco puede exponer la vinculación mediante introspección.",
					"Presentar el token y una prueba nueva. En una solicitud a la API, el cliente envía Authorization: DPoP <access_token> y un encabezado aparte, DPoP: <proof_jwt>. Las afirmaciones de la prueba identifican el método (htm), el URI de destino sin cadena de consulta ni fragmento (htu), la hora de creación (iat), un identificador único (jti) y el hash del token de acceso (ath). Se incluye un nonce entregado por el servidor cuando se exige.",
					"Validar las dos partes. La API comprueba la firma de la prueba y la vinculación de la clave, los datos de la solicitud, la vigencia, el hash del token y los controles de nonce y de repetición que correspondan. Por separado valida el token de acceso y los permisos. Una firma válida no autoriza el acceso por sí sola. Reutilizar una prueba capturada debe atenderse con controles contra la repetición, no solo con la verificación de la firma.",
				],
				after: [
					"El RFC 9449 también vincula a la clave DPoP los tokens de actualización emitidos a clientes públicos. Renovarlos exige entonces una prueba con esa misma clave. Perder la clave puede dejar inutilizables los tokens asociados, de modo que las aplicaciones necesitan un plan explícito de reautorización y de ciclo de vida de la clave.",
				],
			},
			{
				heading: "¿Por qué importa DPoP?",
				paragraphs: [
					"DPoP reduce el valor del robo de un token. La práctica recomendada de seguridad de OAuth aconseja tokens de acceso restringidos al emisor y limitados a una audiencia, cuando es viable. También exige que los tokens de actualización de los clientes públicos usen restricción al emisor o rotación del token de actualización. Estos controles cubren aspectos distintos del uso indebido de tokens; DPoP no vuelve innecesarios el vencimiento, las restricciones de audiencia ni el cuidado al manejar los tokens.",
					"DPoP complementa PKCE (Proof Key for Code Exchange). PKCE usa un verificador y un desafío por solicitud para proteger el canje del código de autorización. DPoP protege el uso posterior de los tokens vinculados a una clave. Un flujo de código de autorización puede usar ambos: el código debe canjearse de forma correcta y las solicitudes a la API deben demostrar la posesión de la clave vinculada.",
					"HTTPS sigue siendo obligatorio. DPoP no cifra las solicitudes ni firma el mensaje HTTP completo. En particular, la prueba DPoP no firma el cuerpo. Una transacción de alto valor puede necesitar controles adicionales de firma del mensaje o de autorización de la transacción, además de prevención de repeticiones.",
					"El software del cliente comprometido sigue siendo una amenaza. Un código malicioso puede invocar la clave de firma aunque esa clave no pueda exportarse. Proteger la clave cierra una vía de uso indebido, pero no impide necesariamente que un atacante use la aplicación legítima como herramienta de firma.",
					"En HumanAuthn, la distinción está entre la prueba de una clave y la prueba de una persona. DPoP no establece que haya un ser humano presente, que esté identificado de forma única ni que apruebe una transacción concreta. Esas conclusiones exigen evidencia y una política aparte. La vinculación a una clave tampoco garantiza, por sí sola, la vinculación con un único dispositivo físico.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Aplicaciones de navegador y móviles. Un despliegue de OAuth que lo admita puede usar DPoP para reducir la reutilización, fuera del cliente legítimo, de un token extraído. Las aplicaciones siguen necesitando protección contra código malicioso y un plan para guardar y reemplazar las claves.",
					"Banca abierta y API sensibles. El perfil de seguridad de FAPI 2.0 exige tokens de acceso restringidos al emisor y acepta DPoP o TLS mutuo para esa vinculación. Exige la autenticación del cliente como control aparte, solo admite clientes confidenciales y también exige PKCE en su flujo de código de autorización. Admitir DPoP no demuestra, por sí solo, conformidad con el perfil completo.",
					"Elección entre formas de vincular el token. Los tokens vinculados a un certificado de TLS mutuo atan el uso del token al certificado presentado por TLS. DPoP, en cambio, lleva la prueba en HTTP, en la capa de aplicación. La elección depende de lo que pueda hacer el cliente, de la infraestructura y del perfil de seguridad aplicable.",
					"Escenario ilustrativo de filtración de un token. Un atacante copia, de un archivo de registro, un token válido de lectura de la cuenta, pero no puede acceder a su clave DPoP. Una API que aplica el control de forma correcta rechaza una solicitud sin una prueba válida y coincidente. Si el atacante también puede usar la clave, esa protección concreta deja de sostenerse.",
				],
			},
		],
		related: [
			"OAuth 2.0",
			"FAPI",
			"SHA-256",
			"ECDSA",
			"TLS",
			"Token de acceso",
			"Token de portador",
			"Token restringido al emisor",
			"PKCE",
			"Token web JSON (JWT)",
			"Clave web JSON (JWK)",
			"Clave pública",
			"Firma digital",
			"TLS mutuo",
			"Autenticación y autorización",
			"Prueba de presencia",
		],
		references: [
			"RFC 9449: DPoP de OAuth 2.0",
			"RFC 6749: OAuth 2.0",
			"Auth0: demostración de prueba de posesión",
			"Okta: configurar DPoP en OAuth 2.0",
			"RFC 9700: seguridad de OAuth 2.0",
			"RFC 7636: PKCE",
			"Perfil de seguridad de FAPI 2.0",
			"RFC 8705: TLS mutuo en OAuth",
		],
	},
	{
		id: "saml",
		term: "SAML",
		aliases: ["SAML 2.0"],
		title: "¿Qué es SAML? SAML 2.0 y el inicio de sesión único | HumanAuthn",
		description:
			"Aprenda qué es SAML, cómo las aserciones de SAML 2.0 permiten el inicio de sesión único y cómo los proveedores de identidad comparten los resultados de autenticación con las aplicaciones de la empresa.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"SAML (Security Assertion Markup Language) es un estándar para intercambiar aserciones de seguridad entre sistemas. SAML 2.0 se usa de forma habitual para el inicio de sesión único federado.",
		sections: [
			{
				heading: "¿Qué es SAML?",
				paragraphs: [
					"Security Assertion Markup Language es un estándar para intercambiar información de seguridad entre sistemas. SAML 2.0 se asocia sobre todo con el inicio de sesión único empresarial, en el que una aplicación se apoya en la autenticación que realiza un proveedor de identidad.",
					"Los participantes principales son el sujeto, por lo general un usuario, el proveedor de identidad y el proveedor de servicios que opera la aplicación. Acuerdan cómo se envían las solicitudes, qué identificadores y claves son de confianza y qué información aporta el proveedor.",
					"Una aserción SAML es un documento XML con declaraciones sobre un sujeto. Las declaraciones de autenticación describen un evento de autenticación. Las declaraciones de atributos comunican información sobre el sujeto. El estándar también define declaraciones de decisión de autorización, aunque una integración habitual de SSO en el navegador se apoya sobre todo en la autenticación y en los atributos.",
					"Los protocolos, los bindings y los perfiles de SAML especifican los intercambios de mensajes y los casos de uso. Una integración correcta exige estas reglas, además de un formato XML válido.",
				],
			},
			{
				heading: "¿Cómo funciona el inicio de sesión con SAML?",
				steps: [
					"El usuario abre un proveedor de servicios que exige autenticación. El servicio crea una solicitud de autenticación asociada con esa interacción del navegador.",
					"El navegador lleva esa solicitud al proveedor de identidad mediante un binding admitido. El proveedor reconoce el servicio y evalúa sus requisitos de autenticación.",
					"El proveedor autentica al usuario o acepta una sesión existente cuando la política lo permite. Construye una respuesta SAML con la aserción pertinente.",
					"El navegador entrega la respuesta al endpoint del servicio de consumo de aserciones del proveedor de servicios.",
					"El servicio valida el mensaje y la aserción conforme al perfil acordado. Comprueba la protección criptográfica y, cuando corresponde, el emisor, la audiencia, el destinatario, los tiempos y la relación con la solicitud que se esperan.",
					"El servicio asigna el sujeto aceptado a una cuenta local y establece su propia sesión de aplicación. La política de la aplicación determina qué puede hacer el usuario.",
				],
				after: [
					"Este es un flujo habitual iniciado por el proveedor de servicios. Los arreglos iniciados por el proveedor de identidad empiezan de otra manera y necesitan su propia evaluación de seguridad. No conviene suponer que las reglas de validación ligadas a una solicitud pendiente se aplican de forma automática a todos los flujos admitidos.",
					"Los metadatos de federación intercambian identificadores de entidad, endpoints y certificados de firma. Hay que obtenerlos y actualizarlos mediante un proceso de confianza.",
				],
			},
			{
				heading: "¿Por qué importa SAML?",
				paragraphs: [
					"SAML permite que aplicaciones creadas y operadas por organizaciones distintas intercambien un resultado de autenticación aceptado. Una empresa puede conectar servicios de negocio con un proveedor compartido, mientras cada aplicación conserva el control de sus propias cuentas y permisos.",
					"La política del proveedor puede reducir los inicios de sesión repetidos, pero un cambio de certificado o un endpoint mal configurado puede interrumpir el acceso en los servicios conectados.",
					"La validación debe establecer que la aplicación usa la información protegida por la firma esperada. Que el XML esté bien formado no establece confianza por sí solo.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Una empresa conecta su portal de aprendizaje con su proveedor de identidad corporativo. Un empleado abre el portal y este envía una solicitud de autenticación SAML. El proveedor autentica al empleado y devuelve una respuesta destinada a ese portal.",
					"El portal valida la respuesta y asigna el sujeto a la cuenta correcta del empleado. Puede usar los atributos acordados para identificar el departamento, pero sus propias reglas deciden si ese departamento da acceso a un curso determinado.",
					"Más adelante, la empresa cambia el certificado de firma del proveedor. El portal debe obtener, por su proceso de configuración de confianza, el material de verificación autorizado que reemplaza al anterior. Aceptar un certificado solo porque aparece dentro de un mensaje entrante debilitaría esa relación de confianza.",
				],
			},
			{
				heading: "SAML y el inicio de sesión único",
				paragraphs: [
					"El inicio de sesión único (SSO) es la capacidad de acceder a servicios conectados sin repetir un inicio de sesión completo. SAML es un estándar que puede admitirlo. OpenID Connect es otro, y usa un modelo de protocolo y un formato de token distintos.",
					"OAuth 2.0 trata el acceso delegado a recursos protegidos. No debe usarse como nombre intercambiable de SAML ni como un protocolo completo de inicio de sesión por sí mismo. La elección adecuada depende de lo que la aplicación necesite en federación y en autorización.",
					"El proveedor de servicios administra su propia sesión, que puede durar más que el plazo en el que se acepta la aserción. El vencimiento de la aserción y el de la sesión son independientes.",
					"El cierre de sesión único exige soporte y configuración explícitos. Cerrar la sesión de un participante puede dejar activas las sesiones de otras aplicaciones.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"Conviene usar bibliotecas SAML mantenidas y validar el contenido firmado que se espera. El procesamiento de XML es delicado para la seguridad, y un error al manejar la firma puede hacer que una aplicación confíe en información que no quedó protegida como se pretendía. La configuración del esquema y del analizador también exige atención.",
					"Los emisores, las audiencias y los destinos de respuesta aceptados deben limitarse a los configurados para la integración. Hay que hacer cumplir los límites de tiempo pertinentes y la correlación con la solicitud, y aplicar una protección adecuada contra la repetición. Cualquier tolerancia a diferencias de reloj debe ser deliberada y acotada.",
					"La autenticidad y la confidencialidad cumplen funciones distintas. Firmar ayuda a comprobar quién emitió la información y si cambió. Cifrar oculta la información frente a quien no tiene la clave de descifrado. Un mensaje cifrado sigue necesitando la validación que exige su perfil.",
					"Los identificadores y la correspondencia de atributos deben elegirse con cuidado. Un identificador de sujeto debe corresponder a la cuenta prevista en la organización correcta. Un cambio en el correo electrónico o en los grupos de una persona no debería vincularla en silencio con otra cuenta.",
					"Las aserciones pueden incluir atributos personales y material de seguridad utilizable. Conviene no exponer mensajes completos en archivos de registro ni en herramientas de diagnóstico de terceros.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"En una integración SAML, la verificación de la persona con HumanAuthn puede ocurrir dentro del proceso de autenticación del proveedor de identidad. El proveedor comunica entonces, mediante SAML, un resultado de autenticación aceptado, y el proveedor de servicios valida ese resultado antes de aplicar los permisos.",
					"La integración debe definir cómo se vincula la verificación con la cuenta y con la solicitud. Una respuesta SAML no establece por sí sola qué método biométrico se usó ni que una aplicación acepte su nivel de garantía. El contexto de autenticación exigido y las reglas adicionales de verificación deben acordarse entre los participantes.",
				],
			},
		],
		related: ["OpenID Connect", "Autenticación", "Autorización", "Inicio de sesión único"],
		references: [
			"OASIS SAML 2.0 Core",
			"Descripción técnica de SAML de OASIS",
			"OWASP: seguridad de SAML",
			"Guía de federación del NIST",
		],
	},
	{
		id: "scim",
		term: "SCIM",
		aliases: [],
		title: "¿Qué es SCIM? Aprovisionamiento de usuarios | HumanAuthn",
		description:
			"Aprenda cómo SCIM 2.0 estandariza el aprovisionamiento de usuarios y grupos, apoya la gestión del ciclo de vida de las cuentas y complementa el inicio de sesión único y la autenticación.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"SCIM (System for Cross-domain Identity Management) es un estándar para intercambiar y administrar información de identidad entre sistemas. Incluye crear, actualizar y desaprovisionar cuentas de usuario.",
		sections: [
			{
				heading: "¿Qué es SCIM?",
				paragraphs: [
					"SCIM ayuda a las organizaciones a mantener coherentes los registros de identidad en las aplicaciones conectadas. SCIM 2.0 define esquemas comunes y un protocolo basado en HTTP para administrar recursos.",
					"Los esquemas principales representan usuarios y grupos en JSON. Un registro de usuario puede incluir un nombre de usuario, el nombre, direcciones de correo electrónico y un estado activo. Las extensiones pueden representar información adicional, incluidos atributos de empresa.",
				],
			},
			{
				heading: "¿Cómo funciona SCIM?",
				paragraphs: [
					"Un cliente de aprovisionamiento envía solicitudes autenticadas a los endpoints SCIM de un proveedor de servicios.",
				],
				steps: [
					"Cuando un usuario se incorpora, el cliente crea una cuenta en el servicio conectado.",
					"Cuando cambian los datos del usuario, actualiza los atributos admitidos o la pertenencia a grupos.",
					"Cuando el acceso debe terminar, puede marcar al usuario como inactivo o eliminar la cuenta, según la integración y la política.",
					"El servicio conectado procesa la solicitud y devuelve un resultado que el sistema de aprovisionamiento puede supervisar.",
				],
				after: [
					"SCIM define el intercambio. La organización también debe configurar las fuentes autoritativas, las correspondencias, el comportamiento de cada aplicación y el manejo de errores.",
				],
			},
			{
				heading: "¿Por qué importa SCIM?",
				paragraphs: [
					"El aprovisionamiento automatizado puede reducir la administración repetitiva y ayudar a las organizaciones a responder de forma coherente cuando las personas se incorporan, cambian de rol o se van.",
					"Los fallos siguen necesitando atención. No hay que dar por hecho que una actualización correcta en un sistema llegó a todas las aplicaciones conectadas.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Una empresa agrega a un analista nuevo en su directorio. El aprovisionamiento crea cuentas en las herramientas compatibles y asigna los grupos correspondientes. Cuando el analista se va, la organización envía actualizaciones de desactivación y comprueba que cada aplicación las haya procesado.",
				],
			},
			{
				heading: "SCIM y el inicio de sesión",
				paragraphs: [
					"SCIM administra registros de identidad y cambios del ciclo de vida. SAML y OIDC comunican resultados de autenticación. Una aplicación puede admitir SSO sin admitir SCIM, o admitir el aprovisionamiento con independencia del inicio de sesión.",
					"Desactivar una cuenta no garantiza, por sí solo, que hayan terminado todas las sesiones existentes ni todos los tokens ya emitidos. Ese comportamiento depende del sistema en conjunto.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"Para las organizaciones que evalúan HumanAuthn, el ciclo de vida de las cuentas y la verificación de la persona son requisitos distintos. Un despliegue completo debe definir quién puede autenticarse, cómo se aprovisionan las cuentas y cómo se retira el acceso.",
				],
			},
		],
		related: ["SAML 2.0", "OIDC", "Gestión de identidad y acceso", "Autorización"],
		references: ["RFC 7643", "RFC 7644"],
	},
	{
		id: "fapi",
		term: "FAPI",
		aliases: [],
		title: "¿Qué es FAPI? FAPI 2.0 explicado | HumanAuthn",
		description:
			"Aprenda qué es FAPI, cómo sus perfiles de seguridad de OAuth protegen el acceso a API sensibles y qué relación tiene FAPI 2.0 con la banca abierta y la autenticación.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"FAPI es una familia de perfiles de seguridad para API, de la OpenID Foundation, que precisa cómo los sistemas basados en OAuth deben proteger el acceso a recursos de alto valor y sensibles.",
		sections: [
			{
				heading: "¿Qué es FAPI?",
				paragraphs: [
					"FAPI se conoció al principio como Financial-grade API. Su alcance va más allá de las finanzas y cubre otros entornos con datos sensibles.",
					"Un perfil de seguridad acota las opciones de los estándares de base y fija los controles que las implementaciones deben aplicar. FAPI agrega, así, requisitos concretos a un despliegue de OAuth.",
				],
			},
			{
				heading: "¿Cómo funciona FAPI 2.0?",
				paragraphs: [
					"El perfil de seguridad de FAPI 2.0 fija requisitos para los servidores de autorización, los clientes confidenciales y los servidores de recursos. Entre sus controles están:",
				],
				bullets: [
					"Solicitudes de autorización enviadas (pushed authorization requests), que transmiten los detalles de la solicitud directamente al servidor de autorización.",
					"PKCE, que ayuda a vincular el intercambio del código de autorización con la solicitud que lo inició.",
					"Autenticación del cliente y tokens de acceso restringidos a la clave criptográfica del emisor.",
					"TLS y reglas de validación para los endpoints que participan.",
				],
				after: [
					"Los tokens restringidos al emisor reducen la utilidad de un token robado cuando el atacante no tiene la clave correspondiente. La seguridad sigue dependiendo de una implementación correcta y de los supuestos que declara el perfil.",
				],
			},
			{
				heading: "FAPI 1.0 y FAPI 2.0",
				paragraphs: [
					"FAPI 1.0 Advanced y el perfil de seguridad de FAPI 2.0 son perfiles distintos, con requisitos diferentes. Un proyecto debe identificar el perfil exacto y las reglas del ecosistema que necesita.",
					"Admitir OAuth, o un perfil de FAPI, no demuestra conformidad con los demás perfiles de FAPI.",
				],
			},
			{
				heading: "¿Por qué importa FAPI?",
				paragraphs: [
					"Las integraciones de API sensibles necesitan acordar más que el formato de los tokens. Un perfil de seguridad definido ayuda a las organizaciones participantes a aplicar controles coherentes y a evaluar la interoperabilidad.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un banco se conecta con una aplicación financiera autorizada que pide datos de las cuentas de sus clientes. El banco y la aplicación tienen que acordar cómo se protegen las solicitudes, cómo se emiten los tokens y cómo se valida el acceso a la API. Un perfil de FAPI puede fijar esos requisitos.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"FAPI se ocupa de la seguridad de la autorización de las API y del uso de los tokens. El papel de HumanAuthn en la verificación de la persona se ocupa del evento de autenticación. Estas protecciones pueden formar parte de la misma arquitectura, pero una no establece la otra de forma automática.",
				],
			},
		],
		related: ["OAuth 2.0", "OIDC", "CIBA", "DPoP", "Certificación OpenID"],
		references: ["Carta de FAPI", "Perfil de seguridad de FAPI 2.0", "FAPI 1.0 Advanced"],
	},
	{
		id: "ciba",
		term: "CIBA",
		aliases: [],
		title: "¿Qué es CIBA? Autenticación por canal de retorno | HumanAuthn",
		description:
			"Aprenda cómo la autenticación por canal de retorno iniciada por el cliente permite que una aplicación solicite una autenticación que el usuario completa en otro dispositivo.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"CIBA (Client-Initiated Backchannel Authentication) es un flujo de OpenID Connect que permite a una aplicación solicitar la autenticación del usuario mediante comunicación directa con un proveedor de identidad, sin redirigir el navegador de origen.",
		sections: [
			{
				heading: "¿Qué es CIBA?",
				paragraphs: [
					"CIBA separa el dispositivo en el que se usa un servicio del dispositivo en el que el usuario se autentica.",
					"El dispositivo de consumo puede ser un kiosco o la estación de trabajo de un empleado. El dispositivo de autenticación puede ser el teléfono del cliente. Los dos dispositivos no tienen que estar en el mismo lugar.",
				],
			},
			{
				heading: "¿Cómo funciona CIBA?",
				steps: [
					"Un cliente registrado envía una solicitud de autenticación por canal de retorno, con información que permite al proveedor identificar al usuario previsto.",
					"El proveedor acusa recibo de la solicitud y coordina la autenticación por un canal admitido.",
					"El usuario completa la autenticación y la aprobación exigida en el dispositivo de autenticación.",
					"El cliente obtiene el resultado mediante el modo de entrega configurado.",
				],
				after: [
					"CIBA define los modos poll, ping y push. Difieren en cómo el cliente se entera de que el resultado ya está disponible y en cómo se entregan los tokens.",
				],
			},
			{
				heading: "¿Por qué importa CIBA?",
				paragraphs: [
					"Algunos servicios operan en interfaces donde redirigir el navegador resulta incómodo o no es posible. CIBA admite una interacción de autenticación aparte y permite que la aplicación reciba un resultado estandarizado.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un cliente pide un servicio en el mostrador de una sucursal. El sistema del personal inicia una solicitud de verificación y el cliente la completa en su teléfono. El sistema del personal recibe entonces el resultado, sin pedir al cliente que escriba las credenciales de la cuenta en la estación de trabajo del personal.",
				],
			},
			{
				heading: "CIBA y la aprobación de transacciones",
				paragraphs: [
					"La solicitud debe ser reconocible para el usuario. Las implementaciones pueden usar un mensaje de vinculación (binding message) u otro contexto para relacionar la aprobación con la interacción que la originó.",
					"CIBA no aporta por sí solo verificación biométrica ni una aprobación criptográfica de cada detalle de la transacción. Esos requisitos tienen que diseñarse dentro del flujo de autenticación y autorización que lo rodea.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"CIBA ofrece un modelo de arquitectura para completar la verificación de la persona fuera de la interfaz de origen. En una integración con HumanAuthn, el método de verificación del usuario y su vínculo con la solicitud de origen deben implementarse de forma explícita.",
				],
			},
		],
		related: ["OIDC", "OAuth 2.0", "FAPI", "Autenticación"],
		references: ["CIBA Core 1.0", "Guía de CIBA de Authlete"],
	},
	{
		id: "x25519mlkem768",
		term: "X25519MLKEM768",
		aliases: [],
		title: "¿Qué es X25519MLKEM768? TLS híbrido | HumanAuthn",
		description:
			"Comprenda X25519MLKEM768, un mecanismo híbrido de acuerdo de claves de TLS 1.3 que combina X25519 y ML-KEM-768, y qué cubre su protección.",
		topic: "Criptografía y seguridad",
		definition:
			"X25519MLKEM768 es un mecanismo híbrido de acuerdo de claves para TLS 1.3 que combina el intercambio de claves tradicional X25519 con el mecanismo poscuántico ML-KEM-768.",
		sections: [
			{
				heading: "¿Qué es X25519MLKEM768?",
				paragraphs: [
					"El nombre identifica dos componentes. X25519 sirve para el acuerdo de claves Diffie–Hellman de curva elíptica. ML-KEM-768 es un conjunto de parámetros de un mecanismo de encapsulación de claves poscuántico.",
					"Combinarlos permite que una conexión use un aporte tradicional y otro poscuántico al establecer sus secretos criptográficos. Los dos extremos tienen que ser compatibles.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"El cliente y el servidor negocian el grupo híbrido durante el protocolo de enlace de TLS.",
					"Intercambian el material público necesario para las operaciones de X25519 y de ML-KEM-768.",
					"Cada extremo obtiene los secretos compartidos correspondientes.",
					"El material secreto combinado entra en la programación de claves de TLS, de la que se derivan las claves que protegen el tráfico de la conexión.",
				],
				after: [
					"El mecanismo establece material de claves. TLS usa mecanismos distintos para autenticar al servidor y, si está configurado, al cliente.",
				],
			},
			{
				heading: "¿Por qué importa el acuerdo híbrido de claves?",
				paragraphs: [
					"Una construcción híbrida reúne supuestos criptográficos distintos. Está pensada para conservar la protección prevista si uno de los componentes sigue siendo seguro, siempre que se cumplan los requisitos de la construcción y de la implementación.",
					"El componente poscuántico atiende el riesgo de que una conexión cifrada que quedó registrada se descifre más adelante con una computadora cuántica lo bastante capaz.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un navegador se conecta a un servicio de identidad. Si los dos extremos negocian X25519MLKEM768, la conexión usa establecimiento híbrido de claves. La aplicación sigue necesitando las comprobaciones habituales de la solicitud de inicio de sesión, de la sesión y del usuario.",
				],
			},
			{
				heading: "Qué no establece el mecanismo",
				paragraphs: [
					"Negociar este grupo no vuelve poscuántico cada certificado, cada firma digital, cada registro almacenado ni cada componente de la aplicación.",
					"Tampoco verifica el rostro de una persona ni decide qué acciones de la cuenta están permitidas. Esas funciones corresponden a otras partes del sistema.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"X25519MLKEM768 importa al evaluar la seguridad de la conexión de un despliegue de HumanAuthn. Su uso debe describirse en la conexión TLS concreta en la que se negocia, junto con las protecciones de identidad y de datos que el despliegue maneja por separado.",
				],
			},
		],
		related: ["PQC", "ML-KEM", "FAPI"],
		references: ["RFC 10024", "RFC 7748", "FIPS 203"],
	},
	{
		id: "openid-certification",
		term: "Certificación OpenID",
		aliases: ["OpenID Certification"],
		title: "¿Qué es la certificación OpenID? | HumanAuthn",
		description:
			"Aprenda qué significa la certificación OpenID, cómo funcionan las pruebas de conformidad y cómo evaluar la implementación y los perfiles que respaldan una marca OpenID Certified.",
		topic: "Estándares y protocolos de identidad",
		definition:
			"La certificación OpenID es un programa de la OpenID Foundation mediante el cual una entidad declara que una implementación o un despliegue identificados se ajustan a perfiles especificados, con el respaldo de pruebas de conformidad.",
		sections: [
			{
				heading: "¿Qué es la certificación OpenID?",
				paragraphs: [
					"La certificación aporta evidencia sobre una implementación definida y sobre su comportamiento frente a un perfil de conformidad concreto.",
					"La marca OpenID Certified responde a los requisitos del programa y al uso permitido. Afirmar de forma genérica que un software admite un protocolo es distinto de un registro de certificación que identifica la implementación y los perfiles certificados.",
				],
			},
			{
				heading: "¿Cómo funciona la certificación?",
				paragraphs: ["El proceso aplicable suele incluir lo siguiente:"],
				steps: [
					"Elegir el perfil de conformidad y el rol de la implementación que se van a probar.",
					"Ejecutar las pruebas de conformidad previstas sobre la implementación o el despliegue.",
					"Resolver los problemas y reunir la evidencia de prueba exigida.",
					"Presentar la declaración y los materiales exigidos, conforme a las reglas del programa.",
				],
				after: [
					"El programa usa la autocertificación, respaldada por su proceso de conformidad. No debe describirse como una auditoría universal de seguridad hecha por un tercero.",
				],
			},
			{
				heading: "¿Por qué importa la certificación?",
				paragraphs: [
					"Las integraciones de identidad dependen de que los sistemas interpreten el mismo protocolo de forma correcta. Un registro de certificación ayuda a comprobar si una implementación nombrada completó el proceso de conformidad que corresponde.",
					"Puede apoyar la evaluación de proveedores, mientras siguen importando la configuración del despliegue y las pruebas de integración.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Una empresa compara dos servicios de identidad que anuncian compatibilidad con OIDC. El equipo técnico revisa los registros de certificación, los nombres de las implementaciones y los perfiles. Eso ofrece una base más concreta para evaluar la compatibilidad que un logotipo o una afirmación de soporte que no precisa el alcance.",
				],
			},
			{
				heading: "Qué cubre la certificación",
				paragraphs: [
					"El alcance sigue a la implementación, el rol y los perfiles registrados. La certificación de un perfil no debe presentarse como certificación de todas las especificaciones de la OpenID Foundation.",
					"Tampoco establece que toda aplicación conectada al servicio certificado sea segura, que todo despliegue esté configurado de forma correcta ni que todas las afirmaciones biométricas y criptográficas se hayan evaluado de forma independiente.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"Al evaluar una integración de HumanAuthn, cualquier afirmación de certificación debe corresponder a su registro y a su alcance reales. La certificación, los protocolos admitidos, el comportamiento de la verificación de la persona y los controles de acceso propios de la aplicación deben describirse por separado.",
				],
			},
		],
		related: ["OIDC", "FAPI", "CIBA"],
		references: ["Certificación OpenID", "Preguntas frecuentes de la certificación", "Implementaciones certificadas"],
	},
];
