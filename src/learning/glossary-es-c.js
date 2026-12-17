/**
 * Spanish glossary, part C. Slugs stay English.
 * Professional Latin American Spanish. Related labels that name a glossary
 * entry use the Spanish term; other labels stay plain text.
 */

export const glossaryPartC = [
	{
		id: "zero-trust",
		term: "Confianza cero",
		aliases: ["Zero Trust"],
		title: "¿Qué es la confianza cero? Identidad y acceso | HumanAuthn",
		description:
			"Aprenda qué significa la confianza cero, cómo las decisiones de acceso usan la identidad y el contexto, y dónde encaja la verificación humana en una arquitectura de seguridad más amplia.",
		topic: "Autenticación y protección contra amenazas",
		definition:
			"La confianza cero es un enfoque de seguridad que no concede confianza implícita solo porque un usuario o un dispositivo esté en una red determinada o pertenezca a una organización. El acceso depende de decisiones explícitas de política.",
		sections: [
			{
				heading: "¿Qué es la confianza cero?",
				paragraphs: [
					"La confianza cero es un enfoque de seguridad que elimina la confianza implícita basada únicamente en la ubicación de la red, la ubicación física o la propiedad de un activo. Un usuario en la red de la empresa no recibe de forma automática acceso a todos los recursos, y un dispositivo de la empresa no tiene derecho automático a todas las operaciones.",
					"El foco es el recurso que se protege: una aplicación, un conjunto de datos, un servicio, un flujo de trabajo u otro activo. Las decisiones de acceso consideran al sujeto que solicita, la acción solicitada, la política y la información pertinente sobre el dispositivo o la sesión.",
					"La confianza cero es un enfoque de arquitectura, no un producto único ni un método de autenticación. Los controles de identidad, la aplicación de políticas, el monitoreo y las protecciones de red pueden contribuir. Sus responsabilidades deben encajar en torno a los recursos reales de la organización.",
					"Las cargas de trabajo y los servicios también necesitan identidad y permisos restringidos. La presencia humana es adecuada para algunas acciones, mientras que las operaciones autorizadas de un servicio requieren evidencia distinta.",
				],
			},
			{
				heading: "¿Cómo funciona la confianza cero?",
				steps: [
					"Un sujeto solicita una acción específica sobre un recurso. La solicitud debe ser lo bastante precisa para tomar una decisión de acceso significativa.",
					"El sistema obtiene la evidencia pertinente para su política. Puede incluir la autenticación de la cuenta, el estado del dispositivo, el rol, la información de la sesión y la sensibilidad de la operación solicitada.",
					"Se toma una decisión de política con la evidencia disponible y las reglas de la organización. La autenticación y la autorización aportan partes distintas de esa decisión.",
					"Un punto de aplicación permite, restringe o deniega el acceso. Una política que se calcula pero no se hace cumplir no protege el recurso.",
					"El monitoreo observa la actividad pertinente y los cambios de contexto. El sistema puede reevaluar el acceso, exigir una verificación adicional o terminar una sesión cuando corresponda.",
					"Los administradores revisan los resultados y ajustan la política a medida que cambian los recursos, los usuarios y las amenazas.",
				],
				after: [
					"El NIST describe un motor de políticas, un administrador de políticas y puntos de aplicación. Pueden abarcar varios sistemas, siempre que las decisiones se apliquen de forma consistente en el recurso.",
					"La evaluación continua no significa que una persona deba completar de forma repetida un control facial o ingresar credenciales en cada solicitud. Un sistema puede evaluar la política con la evidencia de sesión existente y otras señales, y exigir una autenticación reciente cuando la operación o el contexto lo justifiquen.",
				],
			},
			{
				heading: "¿Por qué importa la confianza cero?",
				paragraphs: [
					"Las organizaciones usan aplicaciones y dispositivos fuera de un único perímetro físico. Los empleados trabajan de forma remota, los socios necesitan acceso limitado y los servicios importantes se ejecutan en entornos de nube. La ubicación en la red, por sí sola, es una base incompleta para decidir quién puede acceder a esos recursos.",
					"Restringir los permisos puede limitar el alcance de una cuenta comprometida y aclarar de qué evidencia de identidad depende cada aplicación.",
					"El enfoque no elimina la necesidad de software seguro, cifrado, aplicación de parches ni respuesta a incidentes. Esos controles siguen siendo importantes porque las sesiones autorizadas y los componentes de confianza también pueden verse comprometidos. La confianza cero ofrece una forma de organizar las decisiones de acceso dentro de ese programa de seguridad más amplio.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un empleado solicita acceso a una aplicación de nómina desde su casa. La organización comprueba la autenticación del empleado, el rol asignado y las condiciones del dispositivo exigidas para esa aplicación. Concede acceso solo a las funciones que el rol permite.",
					"El empleado solicita después un cambio en los datos de pago. Como esa acción es sensible, la aplicación exige una verificación adicional y registra la aprobación según su política. Un inicio de sesión ordinario exitoso no se trata como un permiso permanente para todas las acciones.",
					"Si la cuenta se deshabilita o cambia una condición de seguridad pertinente, el sistema debe hacer cumplir la decisión de acceso resultante cuando su arquitectura lo permite. La organización necesita saber qué controles afectan los inicios de sesión nuevos y cuáles pueden terminar o restringir las sesiones existentes.",
				],
			},
			{
				heading: "La confianza cero y la autenticación",
				paragraphs: [
					"La autenticación aporta evidencia sobre el sujeto que solicita. La autorización decide si ese sujeto puede realizar la acción solicitada. Un resultado de autenticación fuerte puede respaldar una decisión de acceso sin determinar la respuesta a todas las preguntas de autorización.",
					"El mínimo privilegio consiste en limitar los permisos al acceso necesario para una tarea legítima. Se aplica a los usuarios ordinarios, a los administradores y a las identidades de máquina. Una aplicación no debe conceder un acceso amplio solo porque un sujeto superó un control de autenticación.",
					"La información del dispositivo y otras señales de contexto también necesitan interpretación. Una señal puede faltar, estar desactualizada o provenir de un componente comprometido. La política debe reflejar la confiabilidad de sus entradas y las consecuencias de tomar una decisión incorrecta.",
					"La segmentación de red puede ayudar a restringir las rutas de comunicación y a contener un compromiso. Complementa las decisiones de acceso que tienen en cuenta la identidad, en lugar de hacer irrelevante la identidad de quien solicita.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"El trabajo comienza con un inventario de los recursos valiosos, de las acciones protegidas y de las personas o los servicios que necesitan acceso. Conviene partir de un caso de uso definido y de requisitos de acceso que se puedan medir.",
					"Hay que documentar dónde se toman las decisiones de política y dónde se hacen cumplir, y comprobar las rutas alternativas, las interfaces heredadas y los caminos privilegiados que podrían eludir los controles previstos. Una interfaz protegida no ayuda si la misma acción sigue disponible mediante una API sin restricciones.",
					"Los requisitos de autenticación y de verificación se establecen según el riesgo de la acción. La duración de la sesión, la recuperación, el acceso de administrador y las cuentas de servicio forman parte de esa decisión. Los procedimientos de acceso de emergencia deben ser explícitos, y su uso debe monitorearse.",
					"Los registros y las mediciones operativas ayudan a comprender las solicitudes denegadas, los patrones de acceso inesperados y los fallos de política. La información recopilada debe protegerse, sin conservar datos personales innecesarios.",
					"El comportamiento durante interrupciones, o cuando faltan señales, se define según el riesgo de la acción. Las integraciones fallidas no deben producir decisiones de acceso accidentales.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"HumanAuthn puede aportar verificación de la persona a una decisión de acceso o a un paso sensible de verificación adicional. El resultado debe asociarse con la cuenta y con la acción que evalúa la política.",
					"Los permisos, la aplicación, los controles de sesión y las señales operativas siguen siendo responsabilidades del despliegue más amplio. La verificación humana aporta evidencia a esa arquitectura.",
				],
			},
		],
		related: ["Autenticación", "Autorización", "Mínimo privilegio", "Proveedor de identidad"],
		references: [
			"NIST SP 800-207",
			"Proyecto de implementación de confianza cero del NIST",
			"Publicación completa del NIST SP 800-207",
		],
	},
	{
		id: "two-factor-authentication",
		term: "Autenticación de dos factores",
		aliases: ["2FA", "Two-Factor Authentication", "Two Factor Authentication"],
		title: "¿Qué es la autenticación de dos factores (2FA)? | HumanAuthn",
		description:
			"Aprenda qué es la autenticación de dos factores, cómo los factores independientes protegen las cuentas y en qué se diferencia la 2FA de la verificación en dos pasos y de la autenticación multifactor.",
		topic: "Autenticación y protección contra amenazas",
		definition:
			"La autenticación de dos factores (2FA) es un proceso de autenticación que exige evidencia de dos categorías distintas de factores para verificar el acceso a una cuenta.",
		sections: [
			{
				heading: "¿Qué es la autenticación de dos factores?",
				paragraphs: [
					"La autenticación de dos factores exige dos categorías distintas de factores: algo que se sabe, algo que se tiene o algo que se es. Las contraseñas aportan evidencia de conocimiento, las llaves de seguridad registradas pueden demostrar posesión y la biometría puede aportar inherencia cuando el diseño es adecuado.",
					"Las categorías importan más que el número de pantallas. Una contraseña seguida de un PIN memorizado sigue dependiendo del conocimiento. Repetir un control facial no establece dos factores distintos solo porque el usuario haya completado dos pasos.",
					"A la inversa, una sola interacción del usuario puede involucrar más de un factor. Un autenticador criptográfico físico puede exigir un PIN local o una activación biométrica antes de firmar un desafío. Que un despliegue demuestre los factores exigidos depende de cómo el autenticador y quien verifica hagan cumplir el proceso.",
					"La 2FA es una forma de autenticación multifactor. La autenticación multifactor es el término más amplio para la autenticación que usa más de un factor. La garantía adecuada también depende del enrolamiento, de la recuperación, del manejo de la sesión y de la seguridad de los autenticadores seleccionados.",
				],
			},
			{
				heading: "¿Cómo funciona la 2FA?",
				steps: [
					"El usuario comienza un inicio de sesión o una acción que exige autenticación. El servicio identifica la cuenta y la evidencia que exige su política.",
					"El usuario aporta o activa el primer factor. Puede tratarse de una contraseña o del uso de un autenticador criptográfico registrado.",
					"El sistema obtiene evidencia de una categoría de factor distinta. Según el método, esa evidencia puede aportarse por separado o combinarse dentro de un solo autenticador.",
					"Quien verifica comprueba que la evidencia sea válida para la cuenta y para la solicitud de autenticación. Importan el manejo del desafío, la vigencia y las protecciones del método contra la repetición.",
					"El servicio crea una sesión o autoriza el paso protegido solo después de que los controles exigidos tienen éxito.",
					"El servicio monitorea la actividad posterior de la cuenta y de la sesión, y aplica controles adicionales cuando su política lo exige.",
				],
				after: [
					"No todos los métodos usan primero una contraseña. Los diseños sin contraseña pueden combinar la posesión de un autenticador criptográfico con la verificación local del usuario. Un despliegue debe describir la evidencia que realmente verifica, en lugar de suponer que sin contraseña y de un solo factor significan lo mismo.",
					"El enrolamiento es el momento en que el servicio asocia un autenticador con la cuenta. Proteger esa asociación es esencial: un atacante que puede registrar su propio autenticador podría satisfacer después los controles de forma legítima desde la perspectiva de quien verifica.",
				],
			},
			{
				heading: "¿Por qué importa la 2FA?",
				paragraphs: [
					"Un segundo factor puede hacer que una contraseña robada no baste para el acceso. Eso ayuda a atender la reutilización de contraseñas, la exposición de credenciales y algunos ataques automatizados de inicio de sesión. Eleva los requisitos que un atacante debe satisfacer.",
					"Los distintos métodos resisten ataques distintos. Los códigos por SMS pueden quedar expuestos por el compromiso de la cuenta o de las telecomunicaciones. Los códigos de una aplicación de autenticación pueden capturarse en una página de inicio de sesión fraudulenta. Las notificaciones push repetidas pueden presionar a alguien para que apruebe una solicitud que no inició.",
					"Los métodos criptográficos resistentes al phishing están diseñados para impedir que un servicio impostor obtenga un resultado de autenticación utilizable. Su protección depende del protocolo, de la implementación y de las vías de recuperación de la cuenta. Agregar otro aviso no aporta la misma propiedad.",
					"Los métodos se eligen según los permisos de la cuenta y la sensibilidad de las acciones protegidas.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un servicio exige una contraseña y un código basado en tiempo generado por una aplicación de autenticación registrada. La contraseña aporta evidencia de conocimiento. El código demuestra el acceso al secreto del autenticador registrado, que se usa como evidencia de posesión.",
					"Si alguien obtiene la contraseña mediante una filtración de datos no relacionada, esa contraseña por sí sola no debería completar el inicio de sesión normal. Sin embargo, un sitio de phishing puede pedir al usuario tanto la contraseña como el código vigente, de modo que la combinación no es resistente al phishing de forma automática.",
					"Una llave de seguridad puede responder a un desafío después de la verificación local del usuario. El servicio evalúa la respuesta criptográfica y las condiciones de verificación exigidas, y puede obtener dos factores mediante una sola interacción.",
				],
			},
			{
				heading: "2FA y autenticación multifactor",
				paragraphs: [
					"La autenticación multifactor abarca la autenticación que usa varios factores, mientras que la 2FA especifica dos. La verificación en dos pasos describe una secuencia y no establece que sus pasos pertenezcan a categorías distintas.",
					"También deben distinguirse los factores adicionales y las señales de riesgo adicionales. La ubicación de red de un dispositivo, un navegador conocido o una puntuación estimada de riesgo pueden influir en la política, pero esas observaciones no deben contarse de forma automática como factores de autenticación independientes.",
					"Un mensaje de correo de recuperación no equivale necesariamente al autenticador que reemplaza. La organización debe evaluar cómo se establece el control de la cuenta de correo y si esa vía permitiría a un atacante eludir una protección más fuerte.",
					"Un inicio de sesión fuerte y una recuperación débil dejan la cuenta expuesta por su vía de recuperación.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"Registrar, reemplazar o eliminar un autenticador exige una verificación adecuada. El titular de la cuenta debe recibir aviso de los cambios significativos por un canal adecuado. Los procedimientos de administración y de soporte que pueden anular el proceso normal necesitan protección.",
					"Los dispositivos perdidos y los autenticadores inaccesibles forman parte de la planificación. Los códigos de recuperación, los autenticadores registrados adicionales o un proceso de recuperación definido pueden ayudar a los usuarios legítimos a recuperar el acceso. Cada opción necesita una protección acorde con el riesgo de la cuenta.",
					"Los avisos de aprobación deben mostrar el servicio y la acción que originan la solicitud. Un contexto claro puede reducir los errores, pero no reemplaza la resistencia criptográfica al phishing.",
					"Los métodos biométricos o basados en el dispositivo necesitan alternativas accesibles, incluida una vía de recuperación protegida.",
					"Las sesiones autenticadas son objetos de seguridad valiosos. Las cookies y los tokens de sesión necesitan protección, con reglas de inactividad y de reautenticación, y los cambios de la cuenta deben revisarse por su efecto sobre las sesiones activas. Superar la 2FA una vez no debe crear una autorización ilimitada.",
				],
			},
			{
				heading: "Cómo se relaciona con HumanAuthn",
				paragraphs: [
					"Un control facial por sí solo no establece dos factores. Cuando HumanAuthn participa en la autenticación, el diseño completo determina qué factores se demuestran, cómo interviene cualquier autenticador criptográfico y cómo se vincula el resultado con la cuenta y con la solicitud.",
					"La guía del NIST permite la biometría en roles definidos junto con un autenticador físico, incluida la activación. Una integración debe explicar su modelo real de verificación y de uso de claves, en lugar de afirmar que agregar una cámara crea de forma automática la 2FA. El enrolamiento, la recuperación y la protección de la sesión siguen formando parte del sistema completo.",
				],
			},
		],
		related: ["Autenticación multifactor", "Biometría", "WebAuthn", "Resistencia al phishing"],
		references: [
			"NIST SP 800-63B — autenticación",
			"CISA — MFA resistente al phishing",
			"Guía de MFA de OWASP",
			"Guía de autenticación de OWASP",
		],
	},
	{
		id: "rsa-encryption",
		term: "Cifrado RSA",
		aliases: ["RSA Encryption"],
		title: "¿Qué es el cifrado RSA? Claves y firmas | HumanAuthn",
		description:
			"Aprenda cómo funciona el cifrado RSA, en qué se diferencia de las firmas RSA y por qué el relleno, el tamaño de la clave y la gestión de claves determinan su seguridad práctica.",
		topic: "Criptografía y seguridad",
		definition:
			"RSA es una familia de técnicas criptográficas de clave pública que usa claves públicas y privadas relacionadas para esquemas separados de cifrado y de firma digital.",
		sections: [
			{
				heading: "¿Qué es el cifrado RSA?",
				paragraphs: [
					"RSA debe su nombre a sus inventores, Rivest, Shamir y Adleman. Pertenece a la criptografía de clave pública, en la que una clave pública puede distribuirse mientras la clave privada correspondiente debe permanecer protegida. Su matemática se construye en torno a un entero grande llamado módulo, que normalmente se forma a partir de dos números primos secretos.",
					"En un esquema de cifrado RSA, quien envía usa la clave pública del destinatario para proteger un mensaje o un secreto pequeño. El destinatario usa la clave privada para recuperarlo. Esto es útil cuando quien envía y quien recibe todavía no comparten una clave de cifrado.",
					"RSA también admite firmas digitales mediante esquemas separados. Quien firma usa una clave privada, y quien verifica comprueba la firma con la clave pública. Una firma establece la integridad y el origen bajo los supuestos de confianza pertinentes; no oculta la información firmada.",
					"La expresión cifrado RSA a veces se usa de forma amplia para toda la familia. Las explicaciones claras deben distinguir el cifrado, las firmas y los protocolos que los usan. Cifrar un secreto y firmar un mensaje de autenticación resuelven problemas distintos, aunque ambos usen claves RSA.",
				],
			},
			{
				heading: "¿Cómo funciona RSA?",
				steps: [
					"Generar un par de claves. Una implementación segura elige números primos secretos y crea el módulo público, el exponente público y la información de la clave privada. La generación de claves necesita aleatoriedad confiable y las comprobaciones matemáticas adecuadas.",
					"Seleccionar un esquema para la operación prevista. RSA-OAEP es un esquema de cifrado. RSA-PSS es un esquema de firma. Ambos agregan un procesamiento en torno a la operación matemática subyacente para cumplir objetivos de seguridad específicos.",
					"Realizar la operación con la clave correcta. El cifrado usa la clave pública del destinatario, mientras que la firma usa la clave privada de quien firma.",
					"Recuperar o verificar el resultado. El destinatario descifra con su clave privada. Quien verifica comprueba una firma con una clave pública en la que tiene una razón para confiar.",
					"Proteger el sistema que rodea la operación. La codificación correcta, el manejo de errores, la validación del protocolo y la protección de la clave privada siguen siendo necesarios durante todo el intercambio.",
				],
				after: [
					"En la práctica, los sistemas suelen evitar cifrar un archivo grande directamente con RSA. En su lugar, cifran el archivo con una clave simétrica y protegen esa clave, mucho más pequeña, mediante un mecanismo adecuado de establecimiento o de transporte de claves. RSA puede ser, por lo tanto, un componente de un diseño de cifrado más amplio.",
					"El relleno es un requisito de seguridad, no un formato decorativo. Aplicar la operación RSA en bruto directamente a datos ordinarios no sustituye de forma adecuada un esquema especificado de cifrado o de firma. Las claves de cifrado y de firma también deben separarse cuando el diseño y la política exigen usos distintos.",
					"La longitud de la clave se refiere al módulo, no al tamaño total de un archivo de clave exportado. RSA-2048, RSA-3072 y RSA-4096 son elecciones de parámetros dentro de la familia. Sus características de seguridad y de rendimiento difieren, pero los roles del cifrado y de las firmas permanecen separados.",
				],
			},
			{
				heading: "¿Por qué importa RSA?",
				paragraphs: [
					"RSA ayuda a los sistemas a establecer confianza y a proteger secretos entre organizaciones. Aparece en ecosistemas de certificados, documentos firmados, autenticación de aplicaciones y algunos métodos de distribución de claves de cifrado. Un mismo servicio puede depender de varias claves RSA usadas con propósitos distintos.",
					"La consecuencia del compromiso de una clave depende de ese propósito. Recuperar una clave de descifrado RSA puede exponer los secretos protegidos con ella. Recuperar una clave de firma puede permitir firmas falsificadas que quien verifica acepte como provenientes del firmante legítimo.",
					"Un fallo que involucra a RSA no significa de forma automática que todos los algoritmos de cifrado del mismo producto hayan fallado. Por ejemplo, AES puede seguir siendo criptográficamente sólido mientras los datos se vuelven legibles porque un atacante recuperó una clave AES protegida mediante un cifrado RSA vulnerable.",
					"Del mismo modo, las firmas RSA en una conexión TLS cumplen un rol distinto del mecanismo que establece sus claves de sesión. El TLS moderno puede usar una clave de firma RSA para la autenticación junto con un acuerdo de claves efímero. Comprender esa distinción es esencial al evaluar qué comunicaciones pasadas o futuras podrían verse afectadas.",
					"RSA también forma parte de la planificación de la migración a la criptografía poscuántica. Aumentar el tamaño de su módulo cambia el margen de seguridad clásico, pero no elimina la vulnerabilidad subyacente frente a una computadora cuántica con capacidad suficiente que ejecute un algoritmo adecuado.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Autenticación de sitios web: un servidor puede demostrar la posesión de una clave privada RSA durante una negociación de TLS compatible. El navegador también comprueba el certificado y la cadena de confianza. En TLS 1.3, RSA puede participar en la autenticación, pero no se admite el transporte de claves RSA estático.",
					"Firmas digitales: una organización firma un documento o un mensaje de aplicación, y el sistema receptor verifica la firma. Ese sistema también debe establecer a qué firmante representa la clave pública y si está autorizada para la operación prevista.",
					"Distribución de claves de cifrado: una aplicación cifra un archivo con una clave simétrica y protege esa clave para un destinatario RSA. El destinatario debe recuperar la clave simétrica antes de leer el archivo. Este arreglo explica por qué una capa RSA comprometida puede exponer un cifrado de volumen que, por lo demás, es fuerte.",
					"Software y acceso remoto: algunos sistemas de actualización, certificados y configuraciones de autenticación usan firmas RSA. La exposición exacta depende del algoritmo aceptado, del tamaño de la clave, de la política de verificación y de la capacidad del atacante para presentar un resultado falsificado.",
					"Por ejemplo, un proveedor envía un archivo de diseño cifrado a un fabricante. Cifrar el contenido protege la confidencialidad; firmar una representación acordada respalda el origen y la integridad. Las partes siguen necesitando una forma confiable de identificar la clave de cifrado del destinatario y la clave de firma del proveedor.",
				],
			},
		],
		related: [
			"RSA-2048",
			"Factorización de enteros",
			"Criptografía de clave pública",
			"Clave pública",
			"Firma digital",
			"Cifrado simétrico",
			"Infraestructura de clave pública",
		],
		references: [
			"RFC 8017 — criptografía RSA",
			"NIST SP 800-57 — gestión de claves",
			"RFC 8446 — TLS 1.3",
		],
	},
	{
		id: "rsa-2048",
		term: "RSA-2048",
		aliases: [],
		title: "¿Qué es RSA-2048? Tamaño de clave y seguridad | HumanAuthn",
		description:
			"Comprenda qué significa RSA-2048, su fortaleza de seguridad estimada, cómo se compara con claves RSA más grandes y dónde aparece en la seguridad de internet.",
		topic: "Criptografía y seguridad",
		definition:
			"RSA-2048 es la criptografía RSA configurada con un módulo de 2.048 bits. Es una elección de tamaño de clave usada en esquemas de cifrado y de firma RSA, no un algoritmo separado.",
		sections: [
			{
				heading: "¿Qué es RSA-2048?",
				paragraphs: [
					"El número 2048 describe la longitud en bits del módulo RSA: el entero grande que forma parte de la clave pública. No significa que cada componente del par de claves mida exactamente 2.048 bits, ni describe el tamaño del mensaje que se protege.",
					"En una clave RSA típica, el módulo se forma al multiplicar dos primos secretos grandes. La clave pública incluye ese módulo y un exponente público. La clave privada contiene la información que permite las operaciones privadas correspondientes.",
					"El tamaño de la clave y la fortaleza de seguridad son medidas distintas. La comparación clásica de fortaleza de seguridad del NIST asocia un módulo RSA de 2.048 bits con aproximadamente 112 bits de seguridad. Asocia RSA-3072 con aproximadamente 128 bits. Son estimaciones del esfuerzo de ataque bajo los supuestos pertinentes, no garantías sobre un producto completo.",
					"RSA-2048 puede usarse con esquemas distintos, incluidos el cifrado RSA-OAEP y las firmas RSA-PSS. La longitud del módulo por sí sola no identifica el esquema de relleno, el protocolo ni si la clave protege un sitio web, un documento o una clave de cifrado.",
				],
			},
			{
				heading: "¿Cómo funciona RSA-2048?",
				steps: [
					"Una implementación criptográfica genera primos secretos adecuados y construye un módulo RSA cuya longitud es de 2.048 bits.",
					"El titular distribuye la clave pública mediante un mecanismo de confianza, como un certificado, un directorio administrado o la configuración de una aplicación.",
					"Quien envía o quien verifica usa esa clave pública para el esquema acordado de cifrado o de firma RSA.",
					"El titular de la clave realiza la operación correspondiente de clave privada y, al mismo tiempo, restringe el acceso al material privado.",
					"El sistema valida los resultados y gestiona el ciclo de vida de la clave, incluido el reemplazo, la revocación cuando corresponde y el manejo de la información protegida con anterioridad.",
				],
				after: [
					"RSA-3072 y RSA-4096 siguen el mismo modelo general con módulos más grandes. Las claves más grandes suelen aumentar el costo de los ataques clásicos pertinentes y, al mismo tiempo, aumentan el tamaño de las claves y de las firmas y el costo de algunas operaciones. La elección adecuada depende de la aplicación y de la política criptográfica aplicable.",
					"No debe decirse que RSA-4096 ofrece una seguridad de 256 bits solo porque su módulo tiene el doble de longitud que RSA-2048. La dificultad del ataque no aumenta en proporción directa al número del nombre, y las comparaciones entre familias de algoritmos distintas exigen un modelo de fortaleza de seguridad.",
					"La cadena completa de certificados puede contener algoritmos y tamaños de clave distintos. La clave propia de un servidor puede diferir de la clave de firma de la autoridad de certificación. Revisar solo el tamaño de la clave pública del certificado de entidad final puede, por lo tanto, pasar por alto otra dependencia pertinente.",
				],
			},
			{
				heading: "¿Por qué importa RSA-2048?",
				paragraphs: [
					"RSA-2048 es un ejemplo útil de por qué un inventario de seguridad necesita más detalle que el nombre de un producto o de un protocolo. Una organización necesita saber dónde se usa una clave RSA, su tamaño, su propósito y los sistemas que confían en ella o dependen de ella.",
					"Si una clave de descifrado afectada se vuelve recuperable, el material capturado que se cifró con esa clave puede quedar expuesto. Si una clave de firma afectada se vuelve recuperable, un atacante puede falsificar mensajes de autenticación u otros objetos firmados que los sistemas que los aceptan traten como legítimos.",
					"Esos resultados no significan que todas las sesiones de sitios web o todos los registros almacenados se vuelvan legibles. Una conexión que usó un acuerdo de claves efímero plantea una cuestión distinta sobre la confidencialidad del tráfico anterior respecto de una conexión que transportó un secreto de sesión mediante RSA. El protocolo que rodea la clave determina la consecuencia.",
					"También debe distinguirse un fallo causado por una generación débil de claves, por material privado robado o por un defecto de implementación, de un método general para atacar módulos RSA-2048 generados de forma correcta. El alcance de la evidencia importa al evaluar una afirmación de que RSA ha sido vulnerado.",
					"Las claves RSA más grandes pueden aportar un margen clásico distinto, pero no son una respuesta completa a la amenaza de la computación cuántica. La planificación de la migración de RSA debe considerar la familia matemática subyacente, el periodo de confidencialidad de los datos y el esfuerzo necesario para reemplazar las dependencias desplegadas.",
					"Los requisitos de transición varían según la operación, la política y el sistema. Una fecha de vencimiento universal para todos los usos de RSA-2048 ocultaría esas distinciones. Las organizaciones deben consultar la guía vigente que se aplica a sus propios requisitos de firma, de cifrado y de establecimiento de claves.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Certificados TLS: RSA-2048 puede identificar la clave de autenticación del servidor o aparecer en otro punto de una cadena de certificados. Su presencia no indica que RSA haya cifrado el tráfico de volumen de la conexión.",
					"Firmas de documentos y de software: un sistema de firma puede usar una clave RSA de 2.048 bits para proteger un formato de firma aceptado. Las reglas de quien verifica, las claves de confianza y el contexto de validación determinan si una firma se acepta.",
					"Protección de claves: una aplicación puede usar RSA para proteger una clave de cifrado simétrico. Si esa clave RSA queda expuesta, los datos pertinentes pueden volverse legibles sin un ataque separado contra el cifrado simétrico.",
					"Integraciones empresariales: los certificados y los tokens de aplicación firmados pueden crear dependencias RSA entre una organización y proveedores externos. Reemplazar esas claves puede exigir cambios coordinados en la configuración de confianza, las bibliotecas, el hardware o los acuerdos de integración.",
					"Por ejemplo, un banco que revisa la API de un socio debe identificar por separado las claves de autenticación TLS, las claves de autenticación del cliente y las claves de firma de mensajes. Una afirmación de que la API usa RSA-2048 puede referirse a una de esas capas y no a todas.",
					"Un inventario práctico registra, por lo tanto, el titular de la clave, su propósito, su tamaño, su vigencia, los destinatarios de confianza y la vía de reemplazo. Esa información hace más precisas tanto las actualizaciones rutinarias como las respuestas de emergencia.",
				],
			},
		],
		related: [
			"Cifrado RSA",
			"Factorización de enteros",
			"Criptoanálisis",
			"TLS",
			"Secreto hacia adelante",
			"Criptoagilidad",
			"Criptografía poscuántica",
		],
		references: [
			"NIST SP 800-57 — comparaciones de fortaleza de seguridad",
			"RFC 8017 — esquemas RSA",
			"NIST IR 8547 — transición criptográfica",
		],
	},
	{
		id: "integer-factorization",
		term: "Factorización de enteros",
		aliases: ["Integer Factorization"],
		title: "¿Qué es la factorización de enteros? RSA explicado | HumanAuthn",
		description:
			"Aprenda qué significa la factorización de enteros, cómo se relaciona con la recuperación de la clave privada RSA y por qué factorizar un módulo es distinto de vulnerar todos los cifrados.",
		topic: "Criptografía y seguridad",
		definition:
			"La factorización de enteros es el proceso de expresar un entero positivo como un producto de números primos. Factorizar un módulo RSA puede permitir la recuperación de la clave privada correspondiente.",
		sections: [
			{
				heading: "¿Qué es la factorización de enteros?",
				paragraphs: [
					"Un número primo tiene exactamente dos divisores positivos: el uno y él mismo. Un número compuesto puede expresarse como un producto de enteros más pequeños, y su factorización prima identifica los números primos que, al multiplicarse, lo producen.",
					"En un ejemplo pequeño, 77 se factoriza en 7 y 11. Multiplicar esos dos primos es sencillo. Encontrar los factores de un número construido de forma adecuada se vuelve mucho más difícil a medida que los números crecen, aunque la dificultad depende de la estructura del número y de los algoritmos disponibles.",
					"La generación típica de una clave RSA elige dos primos secretos grandes y los multiplica para crear un módulo público. Un observador conoce el módulo, pero no debe conocer sus factores. Esa asimetría entre crear el módulo y recuperar sus factores es central en el fundamento de seguridad de RSA.",
					"La factorización de enteros es un problema matemático, no un algoritmo de cifrado. Otras familias criptográficas se apoyan en problemas distintos. Un método que mejore la factorización no puede tratarse de forma automática como un método para recuperar claves de curva elíptica ni para adivinar secretos simétricos arbitrarios.",
				],
			},
			{
				heading: "¿Cómo funciona la factorización de enteros?",
				steps: [
					"Especificar el entero que se analiza. En un contexto RSA, el objetivo es el módulo público, no el mensaje cifrado ni una contraseña.",
					"Elegir un algoritmo adecuado a su tamaño y a su estructura. La división por tentativa puede ilustrar la tarea con números pequeños, pero no es adecuada para módulos RSA grandes y generados de forma correcta.",
					"Realizar los cálculos necesarios para encontrar un factor no trivial. Los métodos especializados pueden ser eficaces contra ciertas estructuras, mientras que los métodos de propósito general atienden casos más amplios.",
					"Confirmar que los factores propuestos son correctos. La multiplicación ofrece una comprobación directa de una factorización afirmada.",
					"En un caso RSA típico, usar la información de los primos recuperados junto con el exponente público para derivar la capacidad correspondiente de la clave privada.",
				],
				after: [
					"Los algoritmos clásicos incluyen métodos con fortalezas prácticas distintas. La criba general del cuerpo de números es importante en las discusiones sobre la factorización de enteros grandes y de propósito general. Sus requisitos de recursos dependen del tamaño y de las propiedades del objetivo, de modo que un resultado sobre un ejemplo pequeño no establece la viabilidad para RSA-2048.",
					"Los fallos de generación de claves pueden crear objetivos más fáciles. Por ejemplo, módulos RSA distintos que comparten por accidente un primo secreto pueden ser vulnerables a un cálculo del máximo común divisor. Ese resultado es grave, pero demuestra un fallo en las claves generadas y no la factorización general de módulos RSA arbitrarios bien generados.",
					"El algoritmo de Shor describe cómo una computadora cuántica con capacidad suficiente podría factorizar enteros de forma eficiente en el sentido algorítmico. Aplicarlo a tamaños criptográficos exige una máquina cuántica adecuada y recursos de implementación considerables. Un algoritmo matemático y un ataque criptográfico práctico son etapas distintas del argumento.",
				],
			},
			{
				heading: "¿Por qué importa la factorización de enteros?",
				paragraphs: [
					"RSA hace público su módulo. Si un atacante factoriza ese módulo y recupera la capacidad de la clave privada, el titular legítimo no puede restablecer la seguridad solo con ocultar la clave pública o cambiar la contraseña de una cuenta.",
					"El daño resultante depende de para qué se confiaba en la clave RSA. Una clave de descifrado puede exponer los secretos cifrados para ella. Una clave de firma puede permitir documentos o resultados de autenticación falsificados. El atacante sigue necesitando el texto cifrado pertinente o una oportunidad de presentar una falsificación que sea aceptada.",
					"Esto explica por qué vulnerar una capa de clave protegida con RSA puede exponer datos cifrados con otro algoritmo. Si la capacidad RSA recuperada revela una clave AES de cifrado de datos, el atacante puede usar esa clave con normalidad. AES no tiene por qué haber sufrido un fallo criptoanalítico independiente.",
					"Sin embargo, factorizar un módulo RSA no recupera por sí mismo los secretos de sesión efímeros establecidos mediante un mecanismo de acuerdo de claves distinto que siga siendo seguro. Tampoco revela de forma automática toda la información privada que posee la organización. La dependencia criptográfica determina el alcance del compromiso.",
					"Evaluar una afirmación de factorización exige, por lo tanto, evidencia precisa: el tamaño y la estructura del objetivo, si sus factores eran secretos hasta entonces, los recursos utilizados y si investigadores independientes pueden verificar el resultado. Una afirmación general de que un sistema fue vulnerado deja esas preguntas sin respuesta.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Análisis de RSA: quienes investigan usan la factorización para evaluar la dificultad de recuperar información privada a partir de un módulo público. El objetivo es un componente matemático de la clave, no una pantalla de inicio de sesión en particular.",
					"Auditorías de generación de claves: las organizaciones pueden examinar colecciones de claves RSA públicas en busca de ciertos fallos estructurales, incluidos factores comunes no previstos. Esas comprobaciones pueden revelar una generación débil sin demostrar que todas las claves RSA del mismo tamaño sean vulnerables.",
					"Demostraciones educativas: un docente puede mostrar que multiplicar 7 por 11 produce 77 y luego pedir a los estudiantes que inviertan esa operación. El ejemplo muestra la relación entre la multiplicación y la factorización, pero no aporta un margen de seguridad realista.",
					"Migración criptográfica: los equipos de seguridad siguen los cambios en los algoritmos, el hardware y la investigación para decidir si las elecciones de parámetros existentes siguen siendo adecuadas para sus requisitos. Una mejora creíble en la factorización puede afectar los supuestos de planificación que sustentan RSA.",
					"Por ejemplo, dos organizaciones podrían anunciar RSA-2048 y tener resultados de seguridad muy distintos. Una puede usar claves independientes generadas de forma correcta; la otra puede tener un generador defectuoso que repite un primo. La longitud del módulo es idéntica, pero el segundo sistema expone una debilidad distinta.",
					"Al hablar de un avance hipotético sobre RSA-2048, la pregunta útil es si el ataque se generaliza a módulos bien generados con un costo práctico. Esa es una afirmación más fuerte y de mayores consecuencias que recuperar una clave mal generada.",
				],
			},
		],
		related: [
			"Cifrado RSA",
			"RSA-2048",
			"Criptoanálisis",
			"Clave pública",
			"Clave privada",
			"Criptografía de curva elíptica",
			"Cosechar ahora, descifrar después",
		],
		references: [
			"RFC 8017 — componentes de las claves RSA",
			"Shor — factorización de primos y logaritmos discretos",
			"NIST IR 8547 — criptografía vulnerable a la computación cuántica",
			"Heninger y colegas — generación débil de claves RSA",
		],
	},
	{
		id: "cryptanalysis",
		term: "Criptoanálisis",
		aliases: ["Cryptanalysis"],
		title: "¿Qué es el criptoanálisis? Métodos y evidencia | HumanAuthn",
		description:
			"Aprenda cómo el criptoanálisis evalúa la protección criptográfica, qué significan los distintos resultados de un ataque y cómo valorar las afirmaciones de que un algoritmo ha sido vulnerado.",
		topic: "Criptografía y seguridad",
		definition:
			"El criptoanálisis es el estudio de métodos para vencer una protección criptográfica o para poner a prueba su seguridad, incluidos los intentos de recuperar información protegida, derivar claves o producir falsificaciones aceptadas.",
		sections: [
			{
				heading: "¿Qué es el criptoanálisis?",
				paragraphs: [
					"El criptoanálisis examina si una protección criptográfica cumple un objetivo declarado bajo supuestos declarados. El objetivo puede ser mantener la confidencialidad de un mensaje, impedir firmas falsificadas o establecer un secreto compartido de forma segura.",
					"El criptoanalista se pregunta qué sabe el atacante, qué puede elegir, qué sistemas puede consultar y qué recursos puede usar. Esos supuestos definen el modelo de ataque. Un resultado bajo un modelo no establece de forma automática el mismo resultado bajo un modelo más restrictivo o más realista.",
					"También importa el objeto del análisis. Quien investiga puede estudiar la estructura matemática de un algoritmo, un esquema determinado, un protocolo que combina esquemas o una implementación concreta de software o de hardware. Un fallo de implementación puede comprometer a los usuarios sin demostrar que el problema matemático subyacente se haya vuelto fácil.",
					"El criptoanálisis respalda tanto la investigación como la ingeniería defensiva. El escrutinio público ayuda a identificar debilidades, mejorar los diseños, comparar márgenes de seguridad y decidir cuándo debe reemplazarse un mecanismo desplegado. Una evaluación exitosa puede establecer límites en lugar de recuperar una clave completa.",
				],
			},
			{
				heading: "¿Cómo funciona el criptoanálisis?",
				steps: [
					"Definir el objetivo de seguridad. Indicar si el análisis se refiere a la confidencialidad, a la falsificación de firmas, a la recuperación de claves o a otra propiedad.",
					"Definir el objetivo. Identificar el algoritmo, los parámetros, la versión del protocolo, la implementación y cualquier configuración pertinente.",
					"Definir las capacidades del atacante. Especificar si el atacante observa el tráfico, conoce parte del texto en claro, elige mensajes u obtiene respuestas de un sistema.",
					"Desarrollar y evaluar un método. El análisis debe tener en cuenta el cómputo, la memoria, los datos recopilados, las consultas y los demás recursos necesarios.",
					"Validar el resultado. Comprobar que la información recuperada o una falsificación cumpla realmente el resultado afirmado.",
					"Describir el alcance. Explicar qué despliegues satisfacen los supuestos, cuáles quedan fuera del resultado y si el trabajo puede reproducirse.",
				],
				after: [
					"Los métodos pueden aprovechar la estructura matemática o el comportamiento observable de la implementación. La temporización, el consumo de energía y las respuestas de error pueden revelar información que un modelo puramente matemático no incluye. Son razones para evaluar el sistema implementado y también el algoritmo elegido.",
					"La fuerza bruta es otra forma de análisis de ataques: considerar de forma sistemática los secretos posibles, en lugar de aprovechar un atajo estructural. Las estimaciones de fortaleza de seguridad ayudan a comparar el esfuerzo que exigen los ataques pertinentes, pero solo tienen sentido junto con sus supuestos.",
					"Algunos resultados se refieren a versiones de un cifrado con rondas reducidas o simplificadas. Ese trabajo puede aclarar los márgenes de diseño sin demostrar un ataque práctico contra el algoritmo estandarizado completo. El número de rondas, los parámetros y los requisitos de recursos deben permanecer asociados al resultado.",
				],
			},
			{
				heading: "¿Por qué importa el criptoanálisis?",
				paragraphs: [
					"Las afirmaciones de seguridad necesitan un límite claro entre lo que se ha demostrado y lo que se infiere. Un ataque de prueba de concepto contra claves débiles, una mejora teórica y un ataque práctico repetible contra claves normales de producción pueden tener implicaciones muy distintas.",
					"Para una afirmación relacionada con RSA, las preguntas útiles incluyen si el módulo objetivo se generó de forma correcta, si se aportó información privada, qué tamaños de módulo se probaron y cuánto trabajo exigió el método. Factorizar un ejemplo pequeño de aula dice poco sobre el costo de factorizar RSA-2048.",
					"Un resultado de descifrado también debe especificar qué se recuperó. Conocer un mensaje, recuperar una clave de sesión, derivar una clave privada de largo plazo y comprometer una autoridad de certificación completa son resultados distintos. Su impacto depende de los sistemas que confían en el componente afectado.",
					"Los informes sobre descubrimientos asistidos por IA necesitan el mismo escrutinio. La IA puede ayudar a quienes investigan a escribir código, buscar patrones o identificar defectos de implementación. Su participación no cambia la necesidad de demostrar la capacidad criptográfica que se afirma.",
					"El criptoanálisis también orienta la migración. Los equipos de seguridad necesitan evidencia suficiente para decidir si corrigen una implementación determinada, regeneran las claves afectadas, cambian un parámetro o reemplazan una familia de algoritmos. Esas acciones atienden causas distintas y no deben tratarse como intercambiables.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Evaluación de algoritmos: quienes investigan comprueban si un cifrado o un esquema de firma propuesto cumple sus objetivos de seguridad. El análisis público puede influir en que el diseño se estandarice, se revise o se rechace.",
					"Evaluación de implementaciones: un laboratorio examina si un comportamiento observable filtra información secreta. Un dispositivo puede implementar un algoritmo fuerte y, aun así, exponer una debilidad por el código o el comportamiento del hardware que lo rodean.",
					"Revisión de protocolos: quien analiza comprueba cómo encajan la autenticación, el establecimiento de claves, el cifrado y la validación de mensajes. Los mecanismos individuales pueden ser sólidos mientras la composición deja un espacio que se puede aprovechar.",
					"Investigación de incidentes: un equipo determina si un atacante robó material privado, aprovechó un error de validación o venció un supuesto matemático. Identificar la causa evita una respuesta demasiado amplia o demasiado estrecha.",
					"Por ejemplo, suponga que quien investiga recupera una clave privada RSA de un dispositivo con un generador de números aleatorios defectuoso. La conclusión adecuada es que el proceso de generación produjo una clave vulnerable. Una afirmación de que ahora puede recuperarse toda clave RSA generada de forma independiente y de la misma longitud necesitaría evidencia adicional.",
					"En otro caso, un ataque puede falsificar un token de aplicación porque quien verifica acepta una clave que no es de confianza. El algoritmo de firma puede seguir siendo seguro. Corregir la lógica de confianza y de validación atiende un problema distinto del de aumentar la longitud de la clave.",
					"Quien evalúa un titular de prensa debe buscar, por lo tanto, el objetivo exacto, el modelo de ataque, el resultado demostrado, el costo práctico y la verificación independiente. Esos detalles convierten una afirmación alarmante en una pregunta de seguridad que se puede evaluar.",
				],
			},
		],
		related: [
			"Factorización de enteros",
			"RSA-2048",
			"Cifrado simétrico",
			"Firma digital",
			"Función hash",
			"Fortaleza de seguridad",
			"Criptografía poscuántica",
		],
		references: [
			"Glosario de criptoanálisis del NIST",
			"NIST SP 800-57 — fortaleza de seguridad",
			"RFC 8017 — consideraciones de seguridad de RSA",
		],
	},
	{
		id: "symmetric-encryption",
		term: "Cifrado simétrico",
		aliases: ["Symmetric Encryption"],
		title: "¿Qué es el cifrado simétrico? Claves compartidas | HumanAuthn",
		description:
			"Comprenda cómo el cifrado simétrico protege los datos con un secreto compartido, en qué se diferencia de la criptografía de clave pública y por qué importa la gestión de claves.",
		topic: "Criptografía y seguridad",
		definition:
			"El cifrado simétrico protege los datos mediante una clave secreta que las partes autorizadas comparten o poseen en común para el cifrado y el descifrado.",
		sections: [
			{
				heading: "¿Qué es el cifrado simétrico?",
				paragraphs: [
					"El cifrado simétrico convierte el texto en claro en texto cifrado mediante una clave secreta. Quien dispone de la clave adecuada y de los parámetros exigidos puede recuperar el texto en claro. Quien obtenga esa misma capacidad de descifrado también puede leer la información protegida.",
					"La palabra simétrico distingue este arreglo del cifrado de clave pública, en el que el cifrado y el descifrado usan claves distintas pero relacionadas. Una clave simétrica debe permanecer en secreto para quienes no deben tener acceso. No puede publicarse como una clave pública de cifrado.",
					"Las técnicas simétricas son eficientes para proteger cantidades sustanciales de información. Se usan para el tráfico de red, los archivos, el contenido de bases de datos, las copias de respaldo y muchos otros formatos de datos. AES es un ejemplo destacado de cifrado por bloques; otras construcciones usan cifrados de flujo.",
					"El esquema de cifrado incluye más que el nombre de un algoritmo. Un cifrado por bloques necesita un modo de operación adecuado, y muchas construcciones exigen un nonce o un valor de inicialización. El tratamiento correcto de esos parámetros forma parte del diseño de seguridad.",
				],
			},
			{
				heading: "¿Cómo funciona el cifrado simétrico?",
				steps: [
					"Establecer una clave secreta. Generarla con una fuente aleatoria criptográfica adecuada, derivarla mediante una construcción apropiada u obtenerla por un proceso seguro de establecimiento de claves.",
					"Seleccionar un esquema para los datos y para el modelo de amenaza. Decidir cómo se protegerán la confidencialidad, la integridad y los metadatos asociados.",
					"Cifrar el texto en claro. Aportar la clave secreta y los parámetros que exige el esquema, siguiendo sus reglas de nonce o de valor de inicialización.",
					"Almacenar o enviar el texto cifrado. Los parámetros que no son secretos pueden acompañarlo, mientras la clave permanece protegida bajo una política de acceso separada.",
					"Validar y descifrar. El sistema receptor comprueba la protección de integridad aplicable y recupera el texto en claro solo cuando se cumplen las condiciones exigidas.",
					"Gestionar el acceso y el ciclo de vida. Controlar quién puede usar la clave, cómo se respalda si es necesario y cómo se reemplaza o se retira.",
				],
				after: [
					"El cifrado autenticado protege la confidencialidad y ayuda a detectar una modificación no autorizada. También puede autenticar datos asociados que permanecen legibles, como un identificador de registro acordado. Las aplicaciones necesitan definir cómo se conecta ese contexto con el texto cifrado.",
					"El cifrado híbrido combina la protección simétrica de los datos con un mecanismo separado para establecer o proteger la clave simétrica. Por ejemplo, un archivo puede cifrarse con una clave de datos aleatoria, y un esquema basado en RSA puede proteger esa clave para un destinatario.",
					"El secreto también puede derivarse de una contraseña, pero una contraseña humana no equivale a una clave de cifrado de alta fortaleza y aleatoriedad uniforme. La protección basada en contraseña necesita un proceso adecuado de derivación de claves y sigue dependiendo de la resistencia de la contraseña a ser adivinada.",
				],
			},
			{
				heading: "¿Por qué importa el cifrado simétrico?",
				paragraphs: [
					"El cifrado simétrico realiza gran parte de la protección real de los datos dentro de los servicios de internet. La criptografía de clave pública suele ayudar a autenticar los extremos o a establecer secretos, mientras los algoritmos simétricos protegen el flujo mayor de datos de la aplicación.",
					"Esta separación explica una consecuencia importante de un compromiso de RSA. Si RSA protegió la clave necesaria para descifrar un archivo, recuperar esa clave puede exponer el archivo aunque el algoritmo simétrico siga siendo sólido. Un cifrado fuerte no compensa una clave utilizable que quedó expuesta.",
					"El acceso solo al texto cifrado es distinto del acceso a una clave o a un extremo en ejecución. Un atacante que copia almacenamiento cifrado puede enfrentar una barrera criptográfica. Un atacante que controla una aplicación autorizada después del descifrado puede obtener el texto en claro mediante las capacidades normales de la aplicación.",
					"La integridad también necesita un tratamiento deliberado. El cifrado sin una autenticación adecuada puede dejar algunos esquemas vulnerables a cambios no detectados o a un comportamiento problemático ante errores. Usar de forma correcta una construcción autenticada ayuda a atender esos riesgos.",
					"La gestión de claves determina los resultados operativos y también la resistencia a los ataques. Perder la única clave utilizable puede hacer irrecuperables los datos legítimos. Conservar demasiadas copias de la clave sin control aumenta los lugares que un atacante puede atacar.",
					"Las discusiones sobre el riesgo cuántico deben distinguir la protección simétrica de RSA y de la criptografía de curva elíptica. Las amenazas algorítmicas conocidas son distintas. Un margen de seguridad simétrico mayor no hace, por sí solo, que las vías de establecimiento y de recuperación de clave pública que lo rodean sean resistentes a la computación cuántica.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Conexiones seguras: después de que una negociación adecuada establece los secretos de tráfico, un protocolo como TLS usa cifrado autenticado simétrico para proteger los registros de la aplicación. Cada extremo dispone de la capacidad de clave de tráfico pertinente para la dirección de la comunicación.",
					"Archivos y copias de respaldo: una aplicación cifra la información almacenada con una clave de datos. Esa clave puede estar bajo el control de un usuario, de un servicio administrado o de un sistema separado de gestión de claves. El límite de seguridad depende de quién puede obtenerla o usarla.",
					"Bóvedas de administradores de contraseñas: una bóveda puede usar cifrado simétrico para su contenido y, al mismo tiempo, otros mecanismos para la autenticación, el uso compartido o la recuperación. Evaluar el producto exige examinar esas capas por separado.",
					"Bases de datos y almacenamiento de objetos: un servicio puede cifrar muchos registros mediante una jerarquía de claves de datos y de claves de cifrado de claves. Esto puede ayudar a separar el acceso al almacenamiento de la autoridad para descifrar, según la implementación y los permisos.",
					"Por ejemplo, una empresa cifra un archivo médico con una clave simétrica aleatoria y almacena el texto cifrado en un almacenamiento en la nube. Si un sistema separado protege esa clave, copiar el almacenamiento no revela de forma automática el archivo. Si el sistema de protección de la clave se ve comprometido, el resultado cambia sin un ataque contra el cifrado.",
					"Las preguntas útiles son, por lo tanto, quién controla la clave, cómo se establece, dónde aparece el texto en claro y qué ocurre durante el uso compartido o la recuperación. La etiqueta de cifrado es solo el comienzo de esa evaluación.",
				],
			},
		],
		related: [
			"AES",
			"Cifrado RSA",
			"Criptografía de clave pública",
			"TLS",
			"Mecanismo de encapsulación de claves",
			"ChaCha20-Poly1305",
			"Cifrado",
		],
		references: [
			"Glosario de algoritmos de clave simétrica del NIST",
			"NIST FIPS 197 — AES",
			"NIST SP 800-57 — gestión de claves",
			"RFC 8446 — protección del tráfico",
		],
	},
	{
		id: "aes",
		term: "AES",
		aliases: ["AES", "Advanced Encryption Standard (AES)"],
		title: "¿Qué es AES? AES-128 y AES-256 | HumanAuthn",
		description:
			"Aprenda cómo AES protege los datos, qué significan AES-128 y AES-256, y por qué los modos de cifrado y la protección de la clave son esenciales.",
		topic: "Criptografía y seguridad",
		definition:
			"AES (Advanced Encryption Standard) es un cifrado simétrico por bloques estandarizado, con un tamaño de bloque de 128 bits y longitudes de clave admitidas de 128, 192 o 256 bits.",
		sections: [
			{
				heading: "¿Qué es AES?",
				paragraphs: [
					"AES está especificado en el FIPS 197 y se basa en miembros seleccionados de la familia de cifrados Rijndael. Transforma bloques de datos de tamaño fijo bajo una clave secreta. Esa misma capacidad de clave secreta permite que un sistema autorizado recupere el texto en claro mediante la operación de descifrado correspondiente.",
					"Los números de AES-128, AES-192 y AES-256 describen la longitud de la clave. No describen tamaños de bloque distintos: las tres variantes de AES usan bloques de 128 bits. Una clave AES de 256 bits no significa, por lo tanto, que AES procese los datos en bloques de 256 bits.",
					"AES es un componente básico, no un protocolo de aplicación completo. Para proteger un archivo, una base de datos o un flujo, una implementación lo usa dentro de un modo o de una construcción que define cómo se manejan varios bloques y otros parámetros.",
					"AES-GCM es un ejemplo de construcción de cifrado autenticado que usa AES. Protege la confidencialidad y produce una etiqueta de autenticación que ayuda a detectar una modificación no autorizada. Otros modos de AES tienen propiedades distintas y pueden exigir una protección de integridad separada.",
				],
			},
			{
				heading: "¿Cómo funciona AES?",
				steps: [
					"Obtener una clave secreta adecuada. Un sistema genera o deriva material de clave según los requisitos de su diseño general.",
					"Seleccionar un modo adecuado al caso de uso. Los mensajes de red, los archivos almacenados y los sectores de almacenamiento no tienen requisitos idénticos.",
					"Aplicar las transformaciones de AES. Internamente, AES usa operaciones repetidas de sustitución, reordenamiento, mezcla y clave de ronda para transformar un bloque bajo la clave seleccionada.",
					"Aplicar las reglas del modo a los datos. El modo determina cómo se usan los bloques, los contadores, los nonces y cualquier etiqueta de autenticación.",
					"Validar y descifrar. El destinatario sigue las reglas de integridad y de descifrado de la construcción antes de aceptar la información recuperada.",
					"Proteger la clave y los límites pertinentes. Los permisos, el manejo del nonce, los límites de volumen de datos y los controles del ciclo de vida siguen formando parte del funcionamiento correcto.",
				],
				after: [
					"AES-128 y AES-256 aportan márgenes clásicos idealizados distintos de búsqueda de la clave. Sus nombres no deben compararse de forma directa con RSA-2048: la longitud del módulo RSA y la longitud de la clave secreta de AES describen construcciones matemáticas distintas, con modelos de ataque distintos.",
					"Elegir AES-256 no corrige un proceso inseguro de derivación a partir de una contraseña, una clave de cifrado filtrada ni un modo mal implementado. La protección efectiva proviene de la construcción completa y de la forma en que se opera.",
					"Los requisitos del nonce merecen atención particular. En un modo como GCM, repetir un nonce bajo la misma clave puede debilitar la seguridad. Una implementación debe seguir las reglas especificadas, en lugar de tratar el nonce como información decorativa arbitraria.",
				],
			},
			{
				heading: "¿Por qué importa AES?",
				paragraphs: [
					"AES es un mecanismo habitual para el cifrado de grandes volúmenes de datos porque las operaciones simétricas son eficientes y cuentan con un amplio soporte de software y de hardware. Puede proteger grandes volúmenes de datos sin exigir una operación de clave pública en cada bloque.",
					"Su función ayuda a explicar por qué un avance específico de RSA no vulneraría de forma directa todas las bases de datos o bóvedas cifradas. AES y RSA se apoyan en estructuras distintas. Sin embargo, un sistema puede exponer datos protegidos con AES si un mecanismo RSA afectado revela la clave AES necesaria.",
					"La distinción es igual de importante para la seguridad del transporte. Una conexión TLS puede usar un mecanismo para autenticar el servidor, otro para establecer secretos y un cifrado autenticado basado en AES para el tráfico de la aplicación. La presencia de RSA en una capa no significa que realice las tres tareas.",
					"AES-256 suele considerarse cuando se requiere un margen de seguridad simétrico mayor. Esa elección debe evaluarse junto con la interoperabilidad, el rendimiento, el establecimiento de claves y el periodo de confidencialidad de la información.",
					"La computación cuántica cambia el análisis de los mecanismos simétricos y de clave pública de formas distintas. La planificación poscuántica debe conservar un margen simétrico adecuado y, al mismo tiempo, reemplazar las dependencias de clave pública vulnerables. Una etiqueta AES, por sí sola, no es evidencia suficiente de que un servicio completo sea seguro frente a la criptografía poscuántica.",
					"También importa el lugar del descifrado. El cifrado en reposo puede proteger un medio copiado y, al mismo tiempo, dejar que una aplicación en ejecución lea los datos. El cifrado de extremo a extremo exige una arquitectura más amplia que determine qué extremos poseen la capacidad de descifrado.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Tráfico HTTPS: los conjuntos de cifrado TLS compatibles usan AES-GCM para proteger los registros de la aplicación después de que la negociación establece las claves pertinentes. El navegador y el servidor siguen necesitando las comprobaciones adecuadas de autenticación y de protocolo.",
					"Archivos cifrados y objetos en la nube: una aplicación usa AES dentro de una construcción definida para proteger el contenido con una clave de datos. Un mecanismo distinto puede controlar quién puede obtener esa clave.",
					"Bases de datos y copias de respaldo: un servicio puede cifrar registros almacenados o volúmenes completos de almacenamiento. Que un administrador, una aplicación comprometida o un proveedor de almacenamiento pueda acceder al texto en claro depende de la ubicación y del control de las claves.",
					"Administradores de contraseñas: los datos de una bóveda pueden protegerse con AES, mientras el uso compartido, el acceso a la cuenta o la recuperación usan otros mecanismos criptográficos. Una evaluación de seguridad debe identificar el propósito de cada mecanismo, en lugar de reducir el producto al nombre de un algoritmo.",
					"Por ejemplo, un bufete almacena un archivo con AES-256 y protege la clave del archivo para varios destinatarios. Si el mecanismo de recuperación de claves de un destinatario se ve comprometido, el atacante puede obtener la clave AES. El archivo puede descifrarse entonces con normalidad; el resultado no establece un fallo criptoanalítico de AES-256.",
					"En el caso contrario, un archivo cifrado copiado permanece protegido bajo sus supuestos cuando el atacante no tiene la clave exigida ni un ataque práctico contra la construcción completa. Una protección correcta de la clave y un uso correcto del modo hacen que esa distinción sea significativa.",
				],
			},
		],
		related: [
			"Cifrado simétrico",
			"Cifrado RSA",
			"TLS",
			"Criptoanálisis",
			"Secreto hacia adelante",
			"Criptografía poscuántica",
			"ChaCha20-Poly1305",
		],
		references: [
			"NIST FIPS 197 — especificación de AES",
			"NIST SP 800-38D — GCM",
			"NIST SP 800-57 — fortaleza de seguridad",
			"RFC 8446 — TLS 1.3",
		],
	},
	{
		id: "tls",
		term: "TLS",
		aliases: ["TLS", "Transport Layer Security (TLS)"],
		title: "¿Qué es TLS? Conexiones seguras | HumanAuthn",
		description:
			"Aprenda cómo TLS combina la autenticación, el establecimiento de claves y el cifrado, y por qué su versión y las opciones de negociación afectan la seguridad de la conexión.",
		topic: "Criptografía y seguridad",
		definition:
			"TLS (Transport Layer Security) es un protocolo que protege la comunicación entre aplicaciones al combinar la autenticación, el establecimiento de claves, el cifrado y la protección de la integridad.",
		sections: [
			{
				heading: "¿Qué es TLS?",
				paragraphs: [
					"TLS ofrece un canal protegido entre los extremos que se comunican. En la web, HTTPS combina HTTP con TLS para que un navegador y un servidor puedan intercambiar datos de la aplicación por una conexión autenticada y cifrada.",
					"TLS coordina varias funciones criptográficas, en lugar de depender de un solo algoritmo para todo. Un certificado y una firma pueden autenticar un servidor, un mecanismo de establecimiento de claves crea material secreto compartido y el cifrado autenticado simétrico protege los registros transmitidos.",
					"El límite del extremo importa. TLS protege la conexión entre los componentes que la terminan. Un servicio que termina TLS en un proxy puede leer o procesar allí el tráfico descifrado. La protección del transporte, por sí sola, no significa que la información permanezca oculta para todos los intermediarios o para quien opera la aplicación.",
					"TLS también se distingue de la autenticación del usuario en una aplicación. Establecer una conexión protegida con un banco no inicia, por sí solo, la sesión del cliente en su cuenta. La aplicación debe verificar al cliente y aplicar los permisos.",
					"Las versiones del protocolo admiten mecanismos y reglas distintos. TLS 1.2 incluye configuraciones con propiedades de seguridad distintas de las de TLS 1.3, de modo que una evaluación debe identificar la versión negociada y el conjunto de cifrado, en lugar de tratar todas las conexiones cifradas como equivalentes.",
				],
			},
			{
				heading: "¿Cómo funciona TLS?",
				steps: [
					"Los extremos negocian los parámetros de protocolo compatibles. Incluyen la versión y las opciones criptográficas necesarias para la conexión.",
					"Establecen material secreto según el modo de negociación seleccionado. Una negociación de clave pública típica de TLS 1.3 usa el acuerdo de claves Diffie–Hellman efímero.",
					"El servidor aporta la información de su certificado y demuestra la posesión de la clave de autenticación correspondiente cuando la negociación exige autenticación por certificado.",
					"El cliente valida la identidad del servidor y la información de confianza exigida. Debe comprobar la identidad del servicio previsto, en lugar de aceptar cualquier certificado con una firma válida.",
					"Ambos lados confirman la negociación y derivan los secretos de tráfico que se usan para proteger los registros de la aplicación.",
					"Intercambian datos cifrados y protegidos en su integridad, y mantienen la conexión según las reglas del protocolo.",
				],
				after: [
					"En el TLS ordinario autenticado por certificado, el cliente autentica al servidor. El TLS mutuo agrega la autenticación del cliente basada en certificados. Puede respaldar identidades de máquina o de organización, pero no identifica de forma automática a la persona que opera una aplicación.",
					"TLS 1.3 eliminó el intercambio de claves RSA estático. RSA puede seguir apareciendo en los certificados y en las firmas de autenticación de la negociación, mientras un mecanismo separado de acuerdo de claves establece los secretos de sesión. Llamar a todo ese tráfico cifrado con RSA oculta esta separación.",
					"Los modos de negociación también difieren. La reanudación y los arreglos de clave precompartida tienen propiedades de seguridad específicas. Los datos anticipados de TLS 1.3, a menudo llamados 0-RTT, tienen protecciones más débiles que los datos ordinarios de la aplicación, incluidos los riesgos de repetición y la ausencia de la misma propiedad de secreto hacia adelante.",
				],
			},
			{
				heading: "¿Por qué importa TLS?",
				paragraphs: [
					"Sin una protección adecuada del canal, un atacante en la ruta de red puede leer o alterar la información. TLS está diseñado para atender esas amenazas entre extremos autenticados de forma correcta que usan configuraciones de protocolo adecuadas.",
					"La validación del certificado es esencial porque cifrar hacia el extremo equivocado no establece la confianza prevista. Un sitio de phishing puede ofrecer su propia conexión HTTPS válida. El canal protegido no hace legítimas las afirmaciones comerciales del sitio ni sus solicitudes sobre la cuenta.",
					"TLS es especialmente pertinente para un escenario de RSA-2048 porque los distintos usos de RSA conducen a consecuencias distintas. Una clave de autenticación RSA comprometida puede permitir una suplantación activa. El tráfico histórico protegido mediante un acuerdo de claves efímero no se descifra de forma automática solo porque esa clave de autenticación se recupere después.",
					"Las sesiones heredadas que transportaron un secreto mediante RSA tienen una exposición distinta. La versión del protocolo y el mecanismo negociado importan, por lo tanto, más que la sola presencia de un candado de HTTPS o de un certificado RSA.",
					"TLS no protege los datos después de que un extremo autorizado los descifra. Las aplicaciones siguen necesitando un acceso seguro a la cuenta, manejo de la sesión, protección del almacenamiento y restricciones sobre el registro de información sensible.",
					"La migración a la criptografía poscuántica también debe examinar tanto la autenticación como el establecimiento de claves. Reemplazar un mecanismo sin evaluar el otro deja un panorama incompleto de la seguridad de la conexión.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Navegación web: un navegador autentica el sitio web previsto según sus reglas de validación de certificados y establece una comunicación protegida. El sitio web gestiona por separado el inicio de sesión del cliente y la autorización de la aplicación.",
					"API de servicios: las organizaciones protegen las solicitudes entre aplicaciones mediante TLS. Algunos despliegues agregan TLS mutuo para autenticar tanto al cliente participante como al servidor.",
					"Transporte de correo y otros protocolos de aplicación: TLS puede proteger enlaces de comunicación determinados aunque el recorrido completo del mensaje involucre varios sistemas operados por separado. Eso es distinto de cifrar un mensaje solo para su destinatario final.",
					"Conexiones a bases de datos: un cliente puede usar TLS para proteger la comunicación con un servidor de base de datos. Esto no determina si los registros almacenados están cifrados ni qué usuarios de la base de datos pueden leerlos.",
					"Por ejemplo, una integración de banca abierta puede usar TLS para el transporte, una credencial de cliente para autenticar la aplicación que llama y mensajes o tokens firmados en otra capa. Una revisión debe identificar los algoritmos y las reglas de confianza de cada capa.",
					"Un inventario significativo registra las versiones admitidas, los modos negociados de establecimiento de claves, los algoritmos de autenticación, los certificados y los puntos de terminación. Eso permite evaluar un incidente específico de RSA sin suponer que todos los componentes o todas las sesiones registradas tienen la misma exposición.",
					"Durante una investigación, una negociación registrada y la configuración del despliegue pueden ayudar a distinguir la exposición de la autenticación de la exposición de datos históricos. Los mecanismos negociados específicos determinan qué conclusiones están justificadas.",
				],
			},
		],
		related: [
			"Cifrado RSA",
			"AES",
			"Infraestructura de clave pública",
			"Secreto hacia adelante",
			"Intercambio de claves Diffie–Hellman",
			"Autenticación y autorización",
			"Establecimiento híbrido de claves",
		],
		references: [
			"RFC 8446 — TLS 1.3",
			"RFC 9325 — recomendaciones de despliegue de TLS",
			"RFC 5280 — validación de certificados",
		],
	},
	{
		id: "public-key-infrastructure",
		term: "Infraestructura de clave pública",
		aliases: ["PKI", "Public Key Infrastructure", "Public Key Infrastructure (PKI)"],
		title: "¿Qué es la PKI? Certificados y confianza | HumanAuthn",
		description:
			"Aprenda cómo la infraestructura de clave pública conecta las claves con las identidades mediante certificados, autoridades de certificación, reglas de validación y gestión del ciclo de vida.",
		topic: "Criptografía y seguridad",
		definition:
			"La infraestructura de clave pública (PKI) es el sistema de roles, políticas, procesos y tecnología que se usa para emitir, validar, gestionar y revocar certificados de clave pública.",
		sections: [
			{
				heading: "¿Qué es la infraestructura de clave pública?",
				paragraphs: [
					"La criptografía de clave pública permite que quien verifica compruebe una firma, o que quien envía cifre información para una clave pública. Deja una pregunta separada: ¿por qué debe asociarse esa clave con el servidor, la persona, el dispositivo o la organización previstos?",
					"La infraestructura de clave pública ofrece una respuesta estructurada mediante certificados y reglas de confianza. Un certificado vincula una clave pública con información de identificación y con las restricciones pertinentes. Un emisor firma el certificado, y los sistemas que confían deciden si confían en ese emisor para el propósito previsto.",
					"Una autoridad de certificación, o CA, emite certificados según su política. Un proceso de registro comprueba la información necesaria para la emisión. Los repositorios y los servicios de estado distribuyen los certificados y la información pertinente para su validez continua.",
					"Un ancla de confianza es el punto de partida que un sistema que confía acepta mediante una decisión externa de confianza, como un certificado raíz configurado. La autofirma de una raíz no crea confianza por sí misma. El sistema que confía debe decidir primero aceptar esa ancla.",
				],
			},
			{
				heading: "¿Cómo funciona la infraestructura de clave pública?",
				steps: [
					"Un sujeto o su administrador obtiene un par de claves y solicita un certificado para una identidad y un uso previstos.",
					"El sistema emisor realiza las comprobaciones que exige su política de certificados. Las comprobaciones dependen del tipo de certificado y de la identidad que se afirma.",
					"La CA firma un certificado que contiene la clave pública, la información de identificación, el periodo de validez y las extensiones o restricciones pertinentes.",
					"El titular del certificado lo presenta cuando un protocolo o una aplicación lo necesita, normalmente junto con una prueba de que controla la clave privada correspondiente.",
					"El sistema que confía construye y valida una ruta aceptable hasta un ancla de confianza. También aplica las comprobaciones de identidad y de uso que exige la aplicación.",
					"La organización gestiona la renovación, el reemplazo, la revocación cuando corresponde y el retiro a lo largo del ciclo de vida del certificado.",
				],
				after: [
					"Una cadena habitual incluye una raíz, una autoridad intermedia y un certificado de la entidad final. Cada nivel tiene un rol distinto. Las firmas de los certificados pueden usar algoritmos distintos del algoritmo de clave pública de la entidad final.",
					"La validación es más que comprobar una firma. Puede incluir los periodos de validez, el uso permitido de la clave, las restricciones sobre los emisores subordinados y la coincidencia de identidad específica de la aplicación. La información de revocación, como las listas de revocación de certificados o las respuestas de estado, tiene sus propios requisitos operativos.",
					"La clave privada permanece separada del certificado público. Copiar un certificado no debe revelar esa clave privada. Un atacante que obtiene la clave privada, sin embargo, puede producir las pruebas que normalmente aporta el titular legítimo del certificado.",
				],
			},
			{
				heading: "¿Por qué importa la infraestructura de clave pública?",
				paragraphs: [
					"La infraestructura de clave pública permite que la confianza escale más allá del intercambio manual de una clave pública con cada contraparte posible. Los navegadores, los servicios empresariales, los dispositivos y los sistemas de firma pueden apoyarse en políticas de certificados y en autoridades configuradas para respaldar una validación interoperable.",
					"Esa escala también crea dependencias concentradas. La clave de una autoridad emisora puede afectar muchos certificados, mientras que una clave de entidad final comprometida suele tener un alcance más estrecho. Las evaluaciones deben identificar qué clave y qué relación de confianza están involucradas.",
					"Un incidente de RSA-2048 podría afectar, por lo tanto, varias capas. Puede involucrar una clave de autenticación de servidor, la clave de firma de una autoridad intermedia u otra dependencia RSA. Reemplazar el certificado de un sitio web no atiende necesariamente a una autoridad vulnerable en otro punto de su cadena aceptada.",
					"Los certificados no establecen todas las formas de confianza. Un certificado de un dominio puede respaldar la autenticación de ese dominio según la política pertinente sin demostrar que su contenido es honesto. Un certificado de dispositivo no prueba de forma automática una presencia humana reciente ni una aprobación informada de una transacción.",
					"La gestión operativa importa tanto como la criptografía. Los certificados vencidos, la información de titularidad perdida y las renovaciones fallidas pueden interrumpir el servicio incluso sin un ataque criptográfico. El inventario y la capacidad de reemplazo respaldan tanto la confiabilidad como la respuesta de emergencia.",
					"La migración a la criptografía poscuántica debe considerar la emisión, el software de verificación, los almacenes de confianza, los algoritmos de firma y los dispositivos que procesan certificados. Un algoritmo más fuerte solo es útil cuando los sistemas participantes pueden desplegarlo y validarlo de forma correcta.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"HTTPS: un navegador valida el certificado de un sitio web y la identidad del servicio antes de confiar en su conexión autenticada. El ancla de confianza suele seleccionarse del almacén aceptado por el navegador o por el sistema operativo.",
					"Identidad de máquina empresarial: los servicios usan certificados para autenticarse entre sí, incluso en TLS mutuo. Las organizaciones pueden operar autoridades privadas con políticas adecuadas a sus sistemas internos.",
					"Firma de documentos y de código: los certificados pueden asociar una clave de firma con un editor o con quien firma, según una política declarada. La aplicación receptora sigue necesitando reglas para el propósito aceptado, el contexto de validación y la cadena de confianza.",
					"Acceso de dispositivos y de red: los certificados pueden ayudar a identificar equipos administrados o clientes participantes. Los procesos de enrolamiento y de baja determinan cómo esas credenciales siguen asociadas a dispositivos autorizados.",
					"Por ejemplo, una empresa reemplaza una CA interna mientras actualiza la infraestructura de sus servicios. Debe distribuir la nueva configuración de confianza, emitir certificados de reemplazo, coordinar la aceptación y retirar la autoridad anterior de forma adecuada. Cambiar solo el certificado visible de un servidor dejaría la migración incompleta.",
					"Una revisión útil de la infraestructura de clave pública registra, por lo tanto, las autoridades, los titulares de los certificados, los algoritmos y tamaños de clave, los usos previstos, las fechas de vencimiento, los requisitos de validación y las vías de renovación. El objetivo es comprender la cadena de confianza que la organización opera realmente.",
				],
			},
		],
		related: [
			"Clave pública",
			"Firma digital",
			"Cifrado RSA",
			"RSA-2048",
			"TLS",
			"Autenticación y autorización",
			"Criptoagilidad",
		],
		references: [
			"RFC 5280 — PKI X.509",
			"NIST SP 1800-16 — gestión de certificados",
			"NIST SP 800-57 — ciclo de vida de las claves",
		],
	},
];
