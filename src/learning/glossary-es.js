/**
 * Spanish glossary for the seven identity terms. Slugs stay English.
 * Related labels link to a Spanish page when that term is translated,
 * otherwise to the English glossary entry when one exists.
 */

export const glossaryEntriesEs = [
	{
		id: "proof-of-humanity",
		term: "Prueba de humanidad",
		aliases: [],
		title: "¿Qué es la prueba de humanidad? Verificación humana | HumanAuthn",
		description:
			"Aprenda cómo la prueba de humanidad establece la participación humana, en qué se diferencia de la verificación de identidad y dónde ayuda a proteger los servicios digitales.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La prueba de humanidad es evidencia de que un ser humano participó en una interacción digital determinada, evaluada con un método de verificación definido y un conjunto de supuestos de seguridad.",
		sections: [
			{
				heading: "¿Qué es la prueba de humanidad?",
				paragraphs: [
					"La prueba de humanidad responde una pregunta práctica: ¿esta interacción incluye a una persona real, o un programa puede completarla sin una? Un servicio puede hacerse esta pregunta al crear una cuenta, al solicitar acceso a un beneficio limitado o al proteger un cambio importante de la cuenta frente al abuso automatizado.",
					"El término describe un objetivo, no un protocolo universal. Distintos sistemas usan desafíos, captura biométrica en vivo, controles supervisados o credenciales emitidas después de una verificación anterior. Sus resultados tienen significados distintos. Una credencial que registra un control pasado no demuestra por sí sola que un ser humano esté participando en la solicitud actual.",
					"La participación humana, la identidad y la unicidad son afirmaciones separadas. Un control puede establecer que alguien está presente en vivo sin establecer su nombre legal. Puede reconocer a una persona inscrita sin comprobar si esa persona tiene otras cuentas. Por eso, una regla de una persona por cuenta necesita controles adicionales de enrolamiento y de cuentas duplicadas.",
					"Para una aplicación que usa HumanAuthn, la pregunta útil es más específica: ¿qué evidencia conecta esta interacción con la persona inscrita para esta cuenta? La verificación de una persona en vivo puede contribuir a esa respuesta cuando el despliegue incluye los controles necesarios de captura, comparación y vinculación con la solicitud.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Definir la afirmación. La aplicación decide si necesita evidencia de cualquier participante humano, del titular inscrito de la cuenta o de una persona con una identidad verificada por separado. También identifica el ataque que intenta reducir, como registros automatizados o el uso de una sesión robada.",
					"Recopilar evidencia adecuada. Un desafío básico y una verificación facial en vivo aportan evidencia distinta. Un enfoque biométrico puede evaluar si la captura proviene de una presentación en vivo y si corresponde a una persona inscrita. La integridad de la captura también importa: un video inyectado puede atacar una parte distinta del sistema que una fotografía sostenida frente a la cámara.",
					"Asociar el resultado con la interacción. El servicio conecta el resultado con su solicitud, la cuenta, el destinatario previsto y la ventana de validez. De lo contrario, evidencia obtenida para una operación podría reutilizarse para otra. Un control exitoso no debería convertirse en una etiqueta permanente adjunta a todas las sesiones futuras.",
					"Aplicar la política y atender las excepciones. El servidor decide qué permite el resultado, registra información suficiente para explicar la decisión y ofrece una alternativa accesible cuando el método habitual no puede completarse. La evidencia respalda una decisión; no define los permisos de la persona.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"La automatización puede crear cuentas y enviar solicitudes a una escala que los procesos ordinarios de atención al cliente no pueden absorber. Los controles de participación humana pueden introducir una restricción útil en puntos seleccionados, sobre todo cuando se combinan con límites de frecuencia, el historial de la cuenta y el monitoreo. Su valor depende de lo difícil que sea eludirlos o tercerizarlos.",
					"Una persona real puede actuar de mala fe, operar muchas cuentas o ayudar a un atacante. Superar un control de humanidad no establece buenas intenciones ni hace que una transacción sea segura. Del mismo modo, una persona genuina puede aprobar un paso inicial mientras un programa automatizado realiza las acciones posteriores. El servicio debe decidir qué acciones necesitan evidencia reciente.",
					"La privacidad y la usabilidad influyen en el diseño. Recoja solo lo que la decisión necesita, explique el propósito del control y defina la conservación y las alternativas. Un servicio debería poder explicar qué se estableció sin implicar que se certificó toda la identidad o el comportamiento de una persona.",
					"La evaluación debe corresponder a la afirmación prometida. Un servicio puede medir con qué frecuencia se aceptan intentos automatizados o de suplantación, con qué frecuencia se rechaza a personas legítimas y qué ataques se incluyeron en las pruebas. Esos resultados informan más que una declaración genérica de que un control es imposible de eludir. También hace falta monitoreo operativo, porque los métodos de ataque y la población que usa el servicio pueden cambiar después del lanzamiento.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Enrolamiento de clientes: un servicio de suscripción agrega un control de participación humana cuando ocurre una ráfaga inusual de registros. Valida por separado los datos de contacto y aplica su política de cuentas. El control humano reduce una vía de abuso automatizado sin convertirse en sustituto de los controles de enrolamiento.",
					"Cambios sensibles de la cuenta: un portal puede exigir un control reciente de la persona inscrita antes de agregar un método nuevo de recuperación. El resultado queda ligado a esa solicitud de cambio, mientras la aplicación sigue comprobando si la cuenta puede hacer el cambio.",
					"Programas de acceso limitado: un servicio puede exigir participación humana verificada antes de aceptar una solicitud. Si el programa también promete una solicitud por persona, necesita una forma separada de detectar solicitantes duplicados y un proceso de apelación para las decisiones incorrectas.",
				],
			},
		],
		related: [
			"Prueba de presencia",
			"Verificación de identidad",
			"Autenticación",
			"Prueba de autenticidad",
			"Autorización",
			"WebAuthn",
			"Passkey",
		],
		references: [
			{
				label: "NIST SP 800-63A-4 — verificación de identidad y detección de ataques de presentación",
				href: "https://pages.nist.gov/800-63-4/sp800-63a.html",
			},
			{
				label: "W3C Web Authentication Level 2 — presencia del usuario y verificación del usuario",
				href: "https://www.w3.org/TR/webauthn-2/",
			},
			{
				label: "Descripción general de HumanAuthn — autenticación de la persona inscrita",
				href: "https://docs.verifik.co/biometrics/humanauthn/",
			},
		],
	},
	{
		id: "proof-of-presence",
		term: "Prueba de presencia",
		aliases: [],
		title: "¿Qué es la prueba de presencia? Verificación reciente | HumanAuthn",
		description:
			"Comprenda la prueba de presencia, su relación con la prueba de vida y la presencia del usuario en WebAuthn, y por qué las solicitudes sensibles pueden necesitar una verificación reciente.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La prueba de presencia es evidencia de que una persona participó en una interacción especificada en un momento pertinente, con el significado de presencia determinado por el método de verificación.",
		sections: [
			{
				heading: "¿Qué es la prueba de presencia?",
				paragraphs: [
					"La prueba de presencia responde una pregunta sensible al tiempo: ¿la persona requerida está participando en esta interacción ahora? Una cuenta puede haberse enrolado correctamente y autenticado antes, y aun así la aplicación puede necesitar evidencia nueva antes de un cambio sensible. La presencia se refiere a ese momento, no a toda la vida de la cuenta.",
					"El término exige contexto. La presencia física en un lugar, la interacción con un autenticador y un control reciente de una persona en vivo son afirmaciones distintas. Un control facial remoto no establece que alguien esté dentro de un edificio determinado. La ubicación de un dispositivo no establece quién lo está usando.",
					"WebAuthn define una señal específica de presencia del usuario, que suele consistir en una interacción como tocar una llave de seguridad. La distingue de la verificación del usuario, que puede incluir un PIN o un control biométrico local. Ninguna de las dos señales debe reinterpretarse en silencio como una comparación facial nueva contra el cliente inscrito de un servicio.",
					"En una integración con HumanAuthn, una aplicación puede solicitar una verificación reciente contra una persona inscrita cuando su política exige esa evidencia. Aun así debe especificar la operación y la ventana de tiempo a las que se aplica el resultado.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Identificar el evento. El servicio parte de una solicitud concreta, como registrar un autenticador nuevo o cambiar un destino de pago. Asocia esa solicitud con la cuenta, la sesión y los detalles que importan para su decisión.",
					"Solicitar la participación adecuada. Una ceremonia de WebAuthn puede exigir sus condiciones definidas de presencia o de verificación. Una ceremonia separada de persona en vivo puede evaluar una captura reciente y, cuando se requiere, compararla con una identidad inscrita. Estos métodos deben nombrarse con precisión porque su evidencia no es intercambiable.",
					"Establecer la vigencia y la vinculación. Quien verifica comprueba que la respuesta pertenece a la solicitud actual y al servicio previsto. Según el protocolo, esto puede incluir un desafío reciente, un periodo corto de validez y protección contra aceptar la misma respuesta otra vez. Una marca de tiempo sin una validación confiable no basta.",
					"Tomar la decisión en el servidor. La aplicación valida la evidencia y comprueba si la acción propuesta está permitida. Si cambian detalles importantes después del control, la aplicación puede tener que solicitar la verificación de nuevo. La decisión no debe depender solo de una pantalla que diga que la verificación tuvo éxito.",
					"Distinguir la participación del consentimiento. Cuando una persona debe aprobar una transacción determinada, la interfaz debe presentar detalles significativos y registrar una aprobación explícita. Un rostro en vivo o una llave tocada no establecen por sí solos que la persona haya entendido un cambio oculto de un monto o de un destinatario.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Las sesiones pueden durar más que la interacción que estableció el acceso originalmente. Un navegador puede quedar abierto, un dispositivo puede cambiar de manos o un token de sesión puede ser robado. La evidencia reciente de presencia puede ayudar a reducir la dependencia de un inicio de sesión antiguo cuando las consecuencias de una acción nueva son importantes.",
					"La protección es más fuerte cuando su alcance es estrecho y claro. Un control ligado a un cambio de método de recuperación informa más que una afirmación general de que el titular de la cuenta estuvo presente en algún momento de ese día. A la inversa, pedir un control en vivo por cada vista inofensiva de una página puede agregar fricción sin un beneficio de seguridad correspondiente.",
					"Los métodos de presencia tienen límites prácticos. Los dispositivos pueden estar comprometidos, la captura biométrica puede ser atacada y las personas pueden ser coaccionadas o engañadas. La evaluación de riesgo debe considerar estas posibilidades junto con los rechazos falsos, la accesibilidad y alternativas confiables. La presencia es evidencia útil dentro de un sistema de control más amplio, no una garantía de que una interacción sea legítima.",
					"Una política práctica especifica qué tan antigua puede ser la evidencia y qué la invalida. Por ejemplo, un control completado antes de cambiar al destinatario del pago puede dejar de respaldar la aprobación de la instrucción revisada. La aplicación debe conservar la asociación entre la solicitud mostrada y el resultado aceptado, en lugar de tratar una marca de tiempo reciente como evidencia suficiente para cualquier acción que siga.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Cambios de nómina: un empleado inicia sesión con normalidad y luego completa una verificación reciente antes de reemplazar la cuenta usada para el depósito del salario. La aprobación se refiere a los detalles de reemplazo mostrados y se acepta solo para ese cambio.",
					"Enrolamiento de un autenticador: un servicio solicita un control adicional de la persona inscrita antes de vincular una credencial nueva de inicio de sesión. Esto ayuda a conectar la solicitud de enrolamiento con la persona existente, mientras el servidor aplica por separado la política de registro de credenciales.",
					"Acceso remoto a un servicio: un portal de soporte puede comprobar la participación en vivo antes de revelar un registro sensible. Si el negocio también exige presencia en una sucursal, necesita evidencia adicional de ubicación o de un proceso supervisado; un control remoto en vivo no cumple ese requisito por sí solo.",
				],
			},
		],
		related: [
			"Prueba de humanidad",
			"Autenticación",
			"Verificación de identidad",
			"Autorización",
			"Aprobación de transacciones",
			"Presencia del usuario en WebAuthn",
			"Verificación de usuario",
			"Prueba de vida biométrica",
			"Gestión de sesiones",
		],
		references: [
			{
				label: "W3C Web Authentication Level 2 — semántica de presencia y verificación",
				href: "https://www.w3.org/TR/webauthn-2/",
			},
			{
				label: "OpenID Connect Core 1.0 — momento de autenticación y edad máxima",
				href: "https://openid.net/specs/openid-connect-core-1_0.html",
			},
			{
				label: "OWASP Session Management Cheat Sheet — reautenticación y sesiones",
				href: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
			},
		],
	},
	{
		id: "proof-of-authenticity",
		term: "Prueba de autenticidad",
		aliases: [],
		title: "¿Qué es la prueba de autenticidad? Evidencia de confianza | HumanAuthn",
		description:
			"Aprenda cómo las firmas, los emisores de confianza y la verificación respaldan la prueba de autenticidad, y por qué la evidencia auténtica no establece todas las afirmaciones de identidad.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La prueba de autenticidad es evidencia que respalda la afirmación de que un mensaje, una credencial u otro objeto digital proviene de su fuente declarada y tiene la integridad que exige el proceso de verificación.",
		sections: [
			{
				heading: "¿Qué es la prueba de autenticidad?",
				paragraphs: [
					"La prueba de autenticidad ayuda a quien recibe un objeto digital a decidir si puede confiar en él. Un resultado de autenticación firmado, una credencial de empleado y un paquete de software pueden exigir controles de autenticidad. El objeto, la fuente declarada y la relación de confianza determinan qué deben establecer esos controles.",
					"La expresión no identifica un estándar universal único. Las firmas digitales, los códigos de autenticación de mensajes, los certificados y la verificación del emisor pueden aportar formas distintas de evidencia. Quien verifica necesita un método definido y una razón para confiar en la clave o en la autoridad que está detrás.",
					"La autenticidad también es más estrecha que la verdad. Una organización de confianza puede firmar una declaración inexacta, y una clave legítima puede usarse de forma indebida después de un compromiso. Una firma puede proteger un documento sin probar que quien lo presenta es la persona nombrada en él. Una credencial emitida de forma válida puede expirar o revocarse después.",
					"Para las aplicaciones de HumanAuthn, la distinción útil está entre la autenticidad de un resultado de verificación y la afirmación de identidad que ese resultado respalda. La aplicación debe evaluar ambas cosas: ¿el servicio esperado emitió este resultado, y qué verificó realmente ese servicio?",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Identificar el objeto y la afirmación. Quien verifica determina qué datos están protegidos y qué fuente se supone que representan. Así se evita tratar un sobre firmado como protección de información que nunca formó parte del contenido autenticado.",
					"Validar la evidencia criptográfica. Con una firma digital, quien verifica comprueba la firma con la clave pública adecuada y un algoritmo aceptado. Un control exitoso respalda la integridad y una conexión con la clave de firma correspondiente. No establece, por sí solo, por qué debería confiarse en esa clave.",
					"Establecer la relación de confianza. Quien verifica puede usar un emisor de confianza configurado, una cadena de certificados validada u otro mecanismo de confianza documentado. Comprueba que la clave esté autorizada para el propósito declarado. Un certificado que lleva el nombre de una organización conocida no basta sin validación.",
					"Comprobar las condiciones circundantes. Según el formato, los controles pertinentes incluyen la audiencia prevista, el destinatario, el emisor, el vencimiento, el estado y un identificador de desafío o de solicitud. Estas condiciones pueden impedir que un resultado auténtico, destinado a un servicio o a una solicitud anterior, se acepte en otro contexto.",
					"Interpretar la afirmación respaldada. La aplicación considera exactamente a qué atestigua el emisor y si hace falta evidencia adicional. Una credencial sobre calificaciones profesionales, por ejemplo, puede exigir un control separado de vinculación con el titular antes de atribuirla a la persona que la presenta en ese momento.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Las aplicaciones consumen cada vez más decisiones y credenciales producidas en otro lugar. Sin controles confiables de autenticidad, una respuesta de éxito falsificada o una aserción de identidad alterada puede cruzar un límite de confianza e influir en el acceso. La verificación debe ocurrir, por lo tanto, donde se confía en el resultado, y no solo en la interfaz de usuario.",
					"La autenticidad también ayuda a explicar la responsabilidad. Un servicio debería saber qué emisor hizo una afirmación, qué política siguió y qué evidencia estaba dentro del alcance. Ese registro respalda el análisis de un incidente cuando un resultado se firmó correctamente pero se interpretó mal, o cuando hay que retirar una clave que antes era de confianza.",
					"La distinción importa para el lenguaje del producto. Llamar auténtico a algo no debería implicar que su contenido es universalmente verdadero, que su titular superó un control en vivo o que una acción está autorizada. Las afirmaciones claras facilitan la evaluación de las integraciones e impiden que un éxito criptográfico estrecho se trate como una decisión completa de identidad.",
					"El mecanismo elegido también afecta quién puede verificar o crear la evidencia. Un código de autenticación de mensajes depende de un secreto compartido, mientras que una firma digital permite la verificación con una clave pública. Llamar a ambos prueba de autenticidad sin explicar el arreglo de confianza puede ocultar una diferencia importante de responsabilidad. La aplicación debería documentar qué parte puede producir un resultado aceptado y cómo se reemplaza el material de confianza comprometido.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Inicio de sesión federado: una aplicación de negocio valida la aserción de un proveedor de identidad, incluido su emisor, su destinatario y los límites de tiempo aplicables. Luego asigna al sujeto autenticado una cuenta local y toma su propia decisión de permisos. Una aserción copiada no debería eludir los controles del protocolo contra la reutilización.",
					"Credenciales profesionales: un hospital verifica que una credencial de calificación fue emitida por una autoridad aceptada y cumple su política de estado. Por separado establece que el solicitante tiene derecho a presentar esa credencial. Los dos controles responden preguntas distintas.",
					"Resultados de verificación: un portal de clientes recibe un resultado de verificación de persona por su integración configurada. Comprueba la fuente del resultado y su asociación con la solicitud actual antes de usarlo. Una captura de pantalla de un control exitoso no aporta la misma evidencia que una respuesta validada.",
				],
			},
		],
		related: [
			"Firma digital",
			"Clave pública",
			"Infraestructura de clave pública",
			"Credencial verificable",
			"Autenticación",
			"Verificación de identidad",
			"Prueba de presencia",
			"Autorización",
		],
		references: [
			{ label: "RFC 7515 — JSON Web Signature", href: "https://www.rfc-editor.org/rfc/rfc7515.html" },
			{
				label: "RFC 5280 — validación de certificados X.509 y de la ruta de certificación",
				href: "https://www.rfc-editor.org/rfc/rfc5280.html",
			},
			{
				label: "W3C Verifiable Credentials Data Model 2.0 — afirmaciones y verificación",
				href: "https://www.w3.org/TR/vc-data-model-2.0/",
			},
			{
				label: "NIST SP 800-63C-4 — federación y aserciones",
				href: "https://pages.nist.gov/800-63-4/sp800-63c.html",
			},
		],
	},
	{
		id: "authentication",
		term: "Autenticación",
		aliases: [],
		title: "¿Qué es la autenticación? Acceso a la cuenta | HumanAuthn",
		description:
			"Comprenda la autenticación, los autenticadores, las sesiones y los controles reforzados, y en qué se diferencia el acceso a la cuenta de la verificación de identidad y de la autorización.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La autenticación es el proceso de establecer que un reclamante controla uno o más autenticadores aceptados asociados con una cuenta determinada.",
		sections: [
			{
				heading: "¿Qué es la autenticación?",
				paragraphs: [
					"La autenticación permite que un servicio reconozca a quien regresa a una cuenta mediante evidencia que ha aceptado. Esa evidencia puede consistir en una contraseña, una llave de seguridad criptográfica o una passkey. La conexión importante es la que existe entre el autenticador presentado y la cuenta a la que se vinculó de forma segura.",
					"La cuenta puede representar a un cliente identificado, a un empleado o a un usuario seudónimo. La autenticación no establece necesariamente una identidad legal. Esa confianza depende del enrolamiento y de cualquier verificación de identidad realizada antes o después de crear la cuenta.",
					"Los factores de autenticación suelen describirse como algo que una persona sabe, tiene o es. El mecanismo real importa: usar un PIN para activar un autenticador criptográfico es distinto de enviar una contraseña a un sitio web. Dos solicitudes no aportan de forma automática factores independientes ni un nivel de seguridad equivalente.",
					"HumanAuthn puede aportar verificación contra una persona inscrita dentro del diseño de autenticación de una aplicación. Un servicio también puede conservar el acceso con passkey y solicitar una verificación adicional de la persona para operaciones seleccionadas. La integración debe explicar qué evidencia se exige y cómo se conecta con la cuenta.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Vincular un autenticador. Durante el enrolamiento o un cambio autorizado de la cuenta, el servicio asocia un autenticador con la cuenta. Este paso es sensible para la seguridad: una credencial fuerte registrada por un atacante puede autenticar de forma confiable al reclamante equivocado más adelante.",
					"Solicitar evidencia. En el inicio de sesión, el servicio pide la evidencia que exige su política. En un mecanismo de desafío y respuesta de clave pública, el autenticador del reclamante firma un desafío reciente y el servicio lo verifica contra la clave pública registrada. Una passkey puede respaldar este proceso sin revelar al servicio una contraseña reutilizable.",
					"Validar el intento. El servidor comprueba la evidencia enviada y las condiciones pertinentes del protocolo. Pueden incluir la vigencia del desafío, el servicio previsto, el estado de la credencial y las marcas de verificación exigidas. También aplica controles contra intentos abusivos y ofrece un manejo útil de los fallos sin exponer información innecesaria de la cuenta.",
					"Establecer una sesión o consumir una aserción. La aplicación puede emitir una sesión después de una autenticación exitosa. En un arreglo federado, puede confiar en una aserción validada correctamente de un proveedor de identidad. Debe asignar el sujeto a la cuenta local correcta y respetar los requisitos de nivel de seguridad y de vigencia de la aplicación.",
					"Volver a autenticar cuando haga falta. Una operación sensible puede necesitar evidencia más reciente o más fuerte que la que aporta una sesión existente. La aplicación puede solicitar una autenticación reforzada y vincular el resultado con la operación. Aun así toma una decisión separada sobre si la cuenta puede realizar esa acción.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"La autenticación protege el límite entre una cuenta y las personas que intentan usarla. Su fortaleza depende de todo el ciclo de vida: el enrolamiento inicial, el almacenamiento de credenciales, la validación del inicio de sesión, el manejo de la sesión, los cambios de autenticador y la recuperación. Mejorar un paso puede dejar otro como la vía más fácil de toma de control.",
					"El método también afecta los ataques que puede resistir. Una contraseña reutilizable puede revelarse a un sitio web fraudulento. Las credenciales de WebAuthn implementadas correctamente están acotadas a la parte de confianza prevista y aportan resistencia al phishing. Esa propiedad no elimina los riesgos de dispositivos comprometidos, sesiones robadas o procesos de recuperación mal protegidos.",
					"Para los despliegues de HumanAuthn, un objetivo útil de diseño es hacer explícita la evidencia. El control de una credencial, la verificación local del dispositivo y un control reciente contra la persona inscrita sirven propósitos relacionados, pero no establecen el mismo hecho. Una política clara ayuda al servicio a solicitar la evidencia adecuada para cada operación.",
					"La sesión creada después de la autenticación merece atención particular. Poseer un token de sesión activo puede permitir el acceso sin repetir la ceremonia original de inicio de sesión. Las aplicaciones necesitan, por lo tanto, una protección adecuada del token, un vencimiento y un manejo de las sesiones sospechosas o revocadas. La fortaleza del autenticador original no debería ser motivo para ignorar las credenciales que la aplicación emite después para mantener el acceso.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Portal de clientes: un cliente inicia sesión con una passkey y recibe una sesión de la aplicación. La aplicación protege el token de sesión y limita su duración. No trata el inicio de sesión original como una aprobación ilimitada para cambios futuros del perfil o para revelar todos los registros.",
					"Inicio de sesión único de la fuerza laboral: un empleado se autentica mediante un proveedor de identidad, y una aplicación de negocio valida la aserción resultante. La aplicación identifica la cuenta local del empleado y aplica su propia política de acceso, en lugar de suponer que un inicio de sesión único exitoso otorga un rol administrativo.",
					"Actualización sensible del perfil: un servicio solicita una verificación reciente antes de cambiar un destino de recuperación. Un control de la persona inscrita puede contribuir al proceso reforzado, mientras el servidor se asegura de que el resultado pertenezca a la cuenta actual y a la actualización exacta que se solicita.",
				],
			},
		],
		related: [
			"Verificación de identidad",
			"Autorización",
			"Recuperación de cuenta",
			"Passkey",
			"WebAuthn",
			"Autenticación multifactor",
			"OpenID Connect",
			"Gestión de sesiones",
			"Prueba de presencia",
		],
		references: [
			{
				label: "NIST SP 800-63B-4 — autenticación y gestión de autenticadores",
				href: "https://pages.nist.gov/800-63-4/sp800-63b.html",
			},
			{
				label: "OWASP Authentication Cheat Sheet — controles de autenticación en aplicaciones",
				href: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
			},
			{
				label: "FIDO Alliance — passkeys e inicio de sesión resistente al phishing",
				href: "https://fidoalliance.org/passkeys/",
			},
			{
				label: "NIST SP 800-63C-4 — federación y partes de confianza",
				href: "https://pages.nist.gov/800-63-4/sp800-63c.html",
			},
		],
	},
	{
		id: "authorization",
		term: "Autorización",
		aliases: [],
		title: "¿Qué es la autorización? Permisos de acceso | HumanAuthn",
		description:
			"Aprenda cómo la autorización controla el acceso a los recursos, en qué se diferencia de la autenticación y cómo los roles, los atributos y las políticas definen los permisos.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La autorización es el proceso de decidir si un sujeto puede realizar una acción determinada sobre un recurso según la política de acceso de la aplicación.",
		sections: [
			{
				heading: "¿Qué es la autorización?",
				paragraphs: [
					"La autorización responde una pregunta concreta: ¿esta cuenta puede hacer esto con este recurso ahora? El sujeto puede ser una persona, una aplicación o una cuenta de servicio. El recurso puede ser un registro de cliente, una instrucción de pago, una función administrativa o un documento.",
					"Un inicio de sesión exitoso establece evidencia de autenticación. No determina todos los permisos. Dos empleados pueden autenticarse con el mismo método fuerte y tener derechos distintos: uno puede ver facturas, otro puede aprobar pagos, y ninguno puede cambiar el rol del otro.",
					"Las políticas pueden usar roles, atributos, relaciones y contexto. Un rol puede otorgar una capacidad relacionada con el puesto. Los atributos pueden incluir la clasificación de un recurso o el estado de una cuenta. Una relación puede conectar a un paciente con su registro o a un gerente con un equipo. La política determina qué combinación es suficiente.",
					"La verificación de HumanAuthn puede aportar evidencia sobre la persona que participa en una solicitud. Una aplicación puede exigir esa evidencia para una operación sensible, pero aun así debe decidir si la cuenta de esa persona tiene permiso. La verificación de la persona no otorga un rol de forma automática ni anula una restricción de acceso.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Describir la solicitud. La aplicación identifica el sujeto, la acción y el recurso real. Comprobar solo que alguien inició sesión no basta cuando una solicitud también debe establecer la titularidad, la pertenencia al tenant o la autoridad sobre un registro determinado.",
					"Evaluar la política aplicable. El servicio comprueba los permisos y las condiciones de contexto necesarios para la acción. Una política de aprobación de pagos podría exigir un rol activo de finanzas, un monto dentro del límite de quien aprueba y separación respecto de la persona que creó el pago.",
					"Hacer cumplir la decisión en el servidor. El sistema aplica el resultado donde ocurre el acceso, incluidas las API, las operaciones en segundo plano, la recuperación de archivos y las rutas administrativas. Ocultar un botón en la interfaz puede mejorar la usabilidad, pero no detiene una solicitud directa no autorizada.",
					"Usar valores predeterminados y un alcance adecuados. El mínimo privilegio limita los permisos a lo que la tarea necesita. Denegar el acceso salvo que una política lo permita reduce la exposición accidental. Los controles a nivel de objeto impiden que un usuario acceda al registro de otro cliente solo por reemplazar un identificador en una URL o en una solicitud.",
					"Mantener los permisos a lo largo del tiempo. El acceso puede cambiar cuando una persona cambia de puesto, termina una relación con la organización o un recurso se vuelve más sensible. El servicio necesita una forma de aplicar estos cambios al acceso activo y de explicar las decisiones importantes mediante registros y revisiones adecuados.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Una autenticación fuerte no compensa una aplicación que concede acceso excesivo. Un atacante que usa una cuenta genuina de pocos privilegios puede causar una brecha si el servidor no comprueba qué registros puede leer o cambiar esa cuenta. La autorización protege, por lo tanto, los límites dentro de un servicio y también su límite de inicio de sesión.",
					"La aplicación consistente es especialmente importante en las aplicaciones multi-tenant. Un empleado válido de una organización cliente no debería obtener los registros de otra organización mediante un endpoint de búsqueda, una herramienta de exportación o una dirección de archivo predecible. Cada ruta pertinente debe aplicar el mismo límite previsto.",
					"La autorización también respalda la responsabilidad operativa. Las políticas claras ayudan a los administradores a explicar por qué se concedió un acceso, a retirar permisos cuando cambian las responsabilidades y a evitar conceder acceso administrativo permanente para resolver un problema temporal. Una verificación reciente de HumanAuthn puede ser una condición de una aprobación sin reemplazar las reglas de negocio que hacen válida esa aprobación.",
					"Los cambios del negocio tienen que llegar a los puntos de aplicación. Quitar a un empleado de un grupo tiene poco efecto si un servicio de exportación sigue aceptando de forma indefinida una copia desactualizada de los permisos. La arquitectura debería definir cuándo entran en vigor los cambios de política, qué operaciones exigen una decisión actual y cómo vencen las concesiones excepcionales. Esto hace comprensible el límite de permisos previsto tanto para quienes desarrollan como para los administradores que lo mantienen.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Registros de salud: un paciente puede ver sus propios documentos, mientras un clínico puede acceder a los registros cubiertos por una relación de atención autorizada. La autenticación identifica la cuenta; la autorización comprueba el registro específico y la acción permitida. Una coincidencia correcta de identidad no crea por sí sola una relación de atención.",
					"Aprobaciones de pago: un empleado de finanzas puede aprobar pagos dentro de un límite definido, pero no puede aprobar un pago que él mismo inició. La aplicación puede exigir una verificación reciente de la persona además de estas reglas. Superar la verificación no elimina el límite ni el requisito de separación de funciones.",
					"Acceso delegado a una API: una aplicación recibe un token de acceso de OAuth con un alcance permitido. El servidor de recursos valida el token y comprueba la política aplicable al recurso. La existencia del token no significa que estén disponibles todos los endpoints, todos los registros de clientes o todas las operaciones administrativas.",
				],
			},
		],
		related: [
			"Autenticación",
			"Verificación de identidad",
			"Prueba de presencia",
			"OAuth 2.0",
			"Tokens de acceso",
			"Alcances",
			"Control de acceso basado en roles",
			"Control de acceso basado en atributos",
			"Mínimo privilegio",
			"Recuperación de cuenta",
		],
		references: [
			{
				label: "OWASP Authorization Cheat Sheet — mínimo privilegio y controles de acceso",
				href: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
			},
			{
				label: "RFC 9700 — OAuth 2.0 Security Best Current Practice",
				href: "https://www.rfc-editor.org/rfc/rfc9700.html",
			},
			{
				label: "RFC 9449 — tokens de OAuth restringidos al emisor con DPoP",
				href: "https://www.rfc-editor.org/rfc/rfc9449.html",
			},
		],
	},
	{
		id: "identity-proofing",
		term: "Verificación de identidad",
		aliases: [],
		title: "¿Qué es la verificación de identidad? El enrolamiento | HumanAuthn",
		description:
			"Aprenda cómo la verificación de identidad resuelve una identidad, valida la evidencia y verifica al solicitante antes de conectar esa identidad con una cuenta.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La verificación de identidad es el proceso de recopilar y evaluar evidencia para establecer un nivel de confianza de que un solicitante es la persona asociada con una identidad declarada.",
		sections: [
			{
				heading: "¿Qué es la verificación de identidad?",
				paragraphs: [
					"La verificación de identidad establece la relación de identidad de la que puede depender el uso posterior de la cuenta. Antes de que un servicio trate una cuenta nueva como perteneciente a un cliente o empleado determinado, necesita evidencia adecuada que conecte al solicitante con esa identidad.",
					"El proceso puede incluir documentos de identidad, registros de autoridad, credenciales digitales, interacciones supervisadas y comparación biométrica. La combinación adecuada depende del servicio, del riesgo de un resultado incorrecto y del nivel de seguridad exigido. Recopilar un nombre y un correo electrónico es distinto de verificar a la persona asociada con un documento de identidad.",
					"NIST describe la verificación de identidad mediante la resolución de la identidad, la validación de la evidencia y la verificación del solicitante. Son tareas relacionadas pero distintas: identificar a la persona declarada dentro de la población pertinente, evaluar la evidencia y establecer que el solicitante está asociado con ella.",
					"La verificación de identidad se diferencia de la autenticación. La verificación establece confianza en una afirmación de identidad; la autenticación comprueba después los autenticadores aceptados de la cuenta. Un inicio de sesión bien protegido puede dar acceso a una cuenta creada con una identidad falsa. A la inversa, una verificación inicial cuidadosa no impide el compromiso posterior de un proceso de recuperación débil.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Definir la identidad y el nivel de seguridad exigidos. El servicio decide qué atributos necesita, qué evidencia acepta y qué nivel de confianza es adecuado. Debe evitar recopilar información de identidad solo porque está disponible. Los solicitantes necesitan instrucciones claras y una vía para atender errores o evidencia no admitida.",
					"Resolver la identidad declarada. El proceso usa atributos adecuados para distinguir la identidad declarada por el solicitante dentro del contexto pertinente. Esto no es una promesa de unicidad mundial. La población, los registros disponibles y las reglas para resolver coincidencias ambiguas afectan el resultado.",
					"Validar la evidencia y los atributos. El servicio evalúa si la evidencia enviada es genuina, exacta y aceptable para su propósito. Leer un documento con OCR extrae texto; no establece, por sí solo, que el documento sea auténtico o que su información esté vigente.",
					"Verificar la asociación del solicitante. El proceso conecta a la persona que solicita con la evidencia validada. Un flujo remoto puede comparar una captura facial reciente con un retrato de identidad adecuado e incluir detección de ataques de presentación. También debe considerar los ataques al canal de captura, las coincidencias fallidas y un proceso alternativo accesible.",
					"Enrolar y conservar la relación. Después de un resultado exitoso, el servicio crea o actualiza la cuenta y vincula de forma segura los autenticadores aceptados. Registra el resultado necesario de la verificación y trata la evidencia conservada según su propósito y su política de retención. Cualquier proceso posterior de recuperación debe respetar la relación de identidad que estableció el enrolamiento.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"La verificación de identidad afecta a quién cree una organización que está atendiendo. Los errores pueden permitir la suplantación, desviar información sensible o crear cuentas que a la persona real le resulta difícil recuperar. Los rechazos falsos también pueden excluir a solicitantes legítimos, así que la exactitud debe evaluarse en ambas direcciones.",
					"La distinción entre la prueba de vida y la identidad es especialmente importante. La evidencia de una captura en vivo responde una pregunta de presentación o de participación. No establece que la persona tenga la identidad declarada en un documento. La comparación, la validación de la evidencia y los controles de enrolamiento aportan otras partes de esa conclusión.",
					"HumanAuthn puede usarse en un diseño más amplio que conecta una identidad enrolada con una verificación posterior de la persona. Ese diseño sigue necesitando un proceso inicial de enrolamiento defendible. Una comparación posterior exitosa demuestra continuidad con la persona enrolada según el método usado; no puede corregir de forma retroactiva una afirmación de identidad que nunca se validó correctamente.",
					"Los resultados de la verificación deberían seguir siendo interpretables con el tiempo. Un registro de cuenta puede distinguir el proceso completado, los atributos establecidos y la fecha de la decisión sin conservar cada captura en bruto de forma indefinida. Si cambia un atributo importante o un cliente disputa la relación de identidad, el servicio necesita un proceso controlado de actualización o de rectificación. Tratar el enrolamiento como una afirmación irreversible dificulta tanto los errores como los cambios legítimos de la vida.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Alta financiera: un servicio evalúa la evidencia de identidad aceptada, comprueba los atributos pertinentes y verifica que el solicitante esté asociado con la evidencia. El cribado de sanciones, la evaluación de riesgo del cliente y otras decisiones de cumplimiento siguen siendo procesos adicionales; la verificación de identidad por sí sola no completa todas las obligaciones del alta.",
					"Enrolamiento de empleados: un empleador establece la identidad del empleado que ingresa antes de emitir el acceso a la cuenta. El registro de identidad se vincula entonces con la relación laboral correcta y con los autenticadores. El departamento, el puesto y los permisos de los sistemas se asignan mediante procesos separados de autorización.",
					"Registro en un portal de pacientes: un proveedor de salud conecta a un solicitante con el registro correcto del paciente mediante su proceso aprobado de verificación. Cuando los registros son ambiguos o la evidencia no puede validarse de forma remota, el proveedor usa un proceso controlado de excepción en lugar de asociar la cuenta con la coincidencia aparente más cercana.",
				],
			},
		],
		related: [
			"Autenticación",
			"Prueba de humanidad",
			"Prueba de presencia",
			"Prueba de autenticidad",
			"Recuperación de cuenta",
			"Autorización",
			"Detección de vida",
			"Comparación biométrica",
			"Credencial verificable",
		],
		references: [
			{
				label: "NIST SP 800-63A-4 — resolución, validación, verificación y enrolamiento de la identidad",
				href: "https://pages.nist.gov/800-63-4/sp800-63a.html",
			},
			{
				label: "NIST SP 800-63-4 — riesgo y nivel de seguridad de la identidad digital",
				href: "https://pages.nist.gov/800-63-4/sp800-63.html",
			},
			{
				label: "W3C Verifiable Credentials Data Model 2.0 — afirmaciones del emisor y verificación",
				href: "https://www.w3.org/TR/vc-data-model-2.0/",
			},
			{
				label: "Descripción general de HumanAuthn — enrolamiento y verificación posterior",
				href: "https://docs.verifik.co/biometrics/humanauthn/",
			},
		],
	},
	{
		id: "account-recovery",
		term: "Recuperación de cuenta",
		aliases: [],
		title: "¿Qué es la recuperación de cuenta? Restaurar el acceso | HumanAuthn",
		description:
			"Comprenda la recuperación segura de cuentas, los autenticadores de reemplazo, los códigos de recuperación y los controles de identidad, y por qué restaurar el acceso es distinto de recuperar datos cifrados.",
		topic: "Gestión de identidad y acceso",
		definition:
			"La recuperación de cuenta es el proceso controlado de restaurar el acceso a una cuenta existente cuando el titular no puede usar los autenticadores que normalmente se exigen para iniciar sesión.",
		sections: [
			{
				heading: "¿Qué es la recuperación de cuenta?",
				paragraphs: [
					"La recuperación de cuenta atiende situaciones como una llave de seguridad perdida, una cuenta del proveedor de credenciales no disponible o la pérdida de todos los métodos aceptados de inicio de sesión. Su propósito es restaurar el acceso e impedir que un atacante use el mismo proceso de excepción para tomar el control de la cuenta.",
					"La recuperación es más amplia que restablecer una contraseña. Un servicio sin contraseña puede necesitar registrar una passkey de reemplazo, restaurar una vía de autenticación aprobada o restablecer la vinculación de la cuenta. Un cambio ordinario de credencial realizado desde una sesión autenticada de forma suficiente puede seguir un proceso distinto.",
					"El servicio necesita una política de recuperación antes de que ocurra un incidente. Esa política identifica la evidencia aceptable, los cambios permitidos, las restricciones, las notificaciones y el manejo de excepciones. Una decisión informal de la mesa de ayuda puede debilitar la protección de un método fuerte de inicio de sesión si permite que un atacante reemplace ese método.",
					"Restaurar el acceso a la cuenta también es distinto de recuperar información cifrada. Si los datos están protegidos por una clave que el servicio no puede reconstruir ni reemplazar, un proceso exitoso de recuperación de cuenta puede no restaurar esos datos. La aplicación debe explicar las consecuencias de su diseño de gestión de claves y de recuperación.",
				],
			},
			{
				heading: "¿Cómo funciona?",
				steps: [
					"Empezar con una solicitud controlada. El servicio recopila la información necesaria para localizar el proceso de recuperación sin revelar de forma innecesaria si una cuenta existe. Limita las solicitudes abusivas y evita que los intentos de recuperación se conviertan en una forma fácil de bloquear a otra persona.",
					"Evaluar la evidencia de recuperación aceptada. Según la cuenta y la política, esto puede incluir códigos de recuperación guardados, acceso a un canal de recuperación establecido antes, un contacto de recuperación, autenticadores restantes o una repetición de la verificación de identidad. Una dirección de correo recién suministrada no equivale a un destino de recuperación verificado con anterioridad.",
					"Restablecer la relación correcta con la cuenta. El proceso debe conectar al reclamante con la cuenta existente. Una comparación biométrica puede contribuir cuando está vinculada de forma segura con la persona enrolada antes. Un rostro en vivo por sí solo no prueba la titularidad de una cuenta arbitraria, y repetir la verificación de identidad exige una relación de identidad anterior adecuada.",
					"Reemplazar o vincular autenticadores según la política. Una vez aceptada la evidencia, el servicio permite solo los cambios necesarios para la recuperación. Los tokens de recuperación deben protegerse de forma adecuada, tener un tiempo limitado y poder usarse solo para lo previsto. Un enlace de restablecimiento no debería convertirse en un sustituto reutilizable de la autenticación normal.",
					"Contener y notificar. El servicio informa al titular de la cuenta por los canales establecidos, atiende los autenticadores perdidos o comprometidos y maneja las sesiones activas según el incidente. Registra los cambios importantes y ofrece una forma de reportar una recuperación que el titular legítimo no inició.",
				],
			},
			{
				heading: "¿Por qué es importante?",
				paragraphs: [
					"Los atacantes pueden apuntar a las excepciones en lugar de vencer el inicio de sesión normal. Una solicitud convincente de soporte, un buzón comprometido o un token de restablecimiento mal protegido pueden dar a un atacante el poder de registrar un autenticador nuevo. La recuperación merece, por lo tanto, la misma atención de diseño que la autenticación.",
					"Las alternativas usables también importan. Las personas pierden dispositivos y cambian sus datos de contacto, y los solicitantes legítimos pueden no poder completar un control remoto estándar. Una vía documentada de escalamiento debe conservar el nivel de seguridad previsto y dar al personal límites claros, requisitos adecuados de evidencia y un proceso de decisión auditable.",
					"HumanAuthn puede aportar evidencia de verificación de la persona a un diseño de recuperación cuando está vinculada con el enrolamiento existente. Su papel debe enunciarse con precisión: puede ayudar a establecer continuidad con la persona enrolada, mientras la aplicación controla la restauración de la cuenta, las credenciales de reemplazo, los permisos y el acceso a cualquier dato cifrado.",
					"Los canales de recuperación necesitan su propia gestión de ciclo de vida. Un número de teléfono antiguo o un buzón abandonado puede convertirse en una oportunidad para un atacante si sigue aceptándose de forma indefinida. Los cambios de destinos de recuperación deben recibir protección y notificaciones adecuadas. Un servicio también puede animar a los clientes a establecer más de una opción aprobada de acceso o de recuperación mientras todavía controlan la cuenta, para reducir la dependencia de una decisión de emergencia del soporte más adelante.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Dispositivo con passkey perdido: un cliente pierde un teléfono. Si la passkey sigue disponible de forma segura mediante el proveedor de credenciales del cliente u otro autenticador registrado, el inicio de sesión ordinario puede seguir funcionando. Si no queda ningún método aceptado, la aplicación sigue su política de recuperación antes de registrar una credencial de reemplazo.",
					"Mesa de ayuda de la fuerza laboral: un empleado reporta una llave de seguridad perdida. Soporte sigue un proceso documentado de verificación, revoca el autenticador perdido cuando corresponde y autoriza un reemplazo. El gerente del empleado no puede omitir todos los controles solo por enviar un mensaje informal de aprobación.",
					"Cuenta sensible de un cliente: un servicio puede combinar evidencia de recuperación establecida antes con una verificación reciente de la persona inscrita. Notifica al cliente y revisa las sesiones activas cuando se sospecha un compromiso. La recuperación restaura la relación aprobada con la cuenta sin aumentar de forma automática los permisos existentes del cliente.",
				],
			},
		],
		related: [
			"Autenticación",
			"Verificación de identidad",
			"Passkey",
			"Prueba de presencia",
			"Prueba de autenticidad",
			"Autorización",
			"Vinculación del autenticador",
			"Gestión de sesiones",
		],
		references: [
			{
				label: "NIST SP 800-63B-4, sección 4.2 — recuperación de cuenta",
				href: "https://pages.nist.gov/800-63-4/sp800-63b.html#recovery",
			},
			{
				label: "OWASP Forgot Password Cheat Sheet — tokens de recuperación y manejo de solicitudes",
				href: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
			},
			{
				label: "OWASP Session Management Cheat Sheet — manejo de sesiones y reautenticación",
				href: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
			},
			{
				label: "Passkey Central — passkeys sincronizadas y vinculadas al dispositivo",
				href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types",
			},
		],
	},
	{
		id: "passkey",
		term: "Passkey (llave de acceso)",
		aliases: ["Passkey"],
		title: "¿Qué es una passkey? Inicio de sesión sin contraseña | HumanAuthn",
		description:
			"Aprenda cómo las passkeys permiten un inicio de sesión resistente al phishing, en qué se diferencian las passkeys sincronizadas y las vinculadas al dispositivo, y dónde encaja la verificación biométrica.",
		topic: "Autenticación y protección contra amenazas",
		definition:
			"Una passkey es una credencial FIDO sin contraseña que usa criptografía de clave pública para autenticar a un usuario ante un servicio específico, por lo general con una aprobación mediante un control biométrico o un PIN.",
		sections: [
			{
				heading: "¿Qué es una passkey?",
				paragraphs: [
					"Una passkey permite iniciar sesión sin crear ni escribir una contraseña para ese servicio.",
					"La aprobación del inicio de sesión puede hacerse con una huella, una verificación facial o el PIN del dispositivo. Detrás de esa interacción conocida, el sistema se autentica con claves criptográficas.",
					"La característica biométrica o el PIN no son la passkey. Autorizan el uso de la credencial.",
					"Las passkeys están diseñadas para resistir el phishing y evitar la reutilización de una contraseña compartida entre sitios web. En la web, las aplicaciones suelen usar WebAuthn para registrarlas y solicitarlas.",
					"FIDO Alliance: Passkeys",
				],
			},
			{
				heading: "¿Cómo funciona una passkey?",
				blocks: [
					{ h3: "1. Crear la passkey" },
					{ p: "Al registrar una passkey, el autenticador o el proveedor de credenciales crea un par de claves para el servicio." },
					{ p: "El servicio conserva la clave pública. La clave privada correspondiente queda protegida por el autenticador o por el proveedor." },
					{ h3: "2. Aprobar el inicio de sesión" },
					{ p: "Cuando la persona regresa, el servicio solicita la autenticación." },
					{ p: "Se selecciona o confirma la cuenta correspondiente y se completa la verificación local exigida. Puede ser un control biométrico o un PIN, según el dispositivo y la configuración." },
					{ p: "En la autenticación FIDO, la información biométrica usada para la verificación local no se envía al sitio web." },
					{ h3: "3. Verificar una respuesta criptográfica" },
					{ p: "El autenticador usa la clave privada para producir una respuesta a un desafío reciente. El servicio la verifica con la clave pública registrada." },
					{ p: "La credencial está acotada al servicio previsto, lo que ayuda a impedir que un sitio parecido la use para hacerse pasar por ese servicio." },
				],
			},
			{
				heading: "¿Por qué importan las passkeys?",
				blocks: [
					{ p: "Las passkeys pueden reducir la carga de recordar contraseñas y, al mismo tiempo, atender la reutilización de contraseñas y el phishing de credenciales." },
					{ p: "También cambian la planificación de la recuperación. Quien las usa necesita saber dónde se administran sus passkeys y cómo recuperará el acceso si un dispositivo o la cuenta del proveedor dejan de estar disponibles." },
					{ h3: "Passkeys sincronizadas y vinculadas al dispositivo" },
					{ p: "Hay dos arreglos principales:" },
					{ p: "Passkeys sincronizadas: un proveedor de credenciales las pone a disposición en los dispositivos compatibles." },
					{ p: "Passkeys vinculadas al dispositivo: permanecen asociadas a un autenticador determinado, como una llave de seguridad, y no se sincronizan en otro lugar." },
					{ p: "Las passkeys sincronizadas pueden simplificar el acceso en un dispositivo de reemplazo. Las vinculadas al dispositivo pueden exigir otro autenticador registrado o una vía separada de recuperación de cuenta si se pierde el original." },
					{ p: "La elección afecta la portabilidad y la recuperación. Por eso no es exacto decir que toda passkey permanece para siempre en un solo dispositivo." },
					{ p: "FIDO Alliance: tipos de passkey" },
					{ h3: "¿Qué establece una passkey?" },
					{ p: "Una passkey aporta evidencia de que la credencial aceptada se usó en las condiciones de autenticación exigidas." },
					{ p: "No establece por sí misma una identidad legal, no prueba una unicidad humana global ni revela qué característica biométrica autorizó la operación." },
					{ p: "Por ejemplo, la verificación local del usuario puede usar un PIN en lugar de un rostro. El servicio que recibe el resultado suele obtener un resultado de verificación, no una comparación facial nueva contra su propio cliente inscrito." },
					{ p: "La seguridad de la cuenta también depende de los métodos de recuperación, las sesiones activas, la protección del dispositivo y una implementación correcta." },
					{ h3: "Cómo funcionan las passkeys con HumanAuthn" },
					{ p: "Las passkeys son compatibles con HumanAuthn. La credencial aporta la autenticación de clave pública, y HumanAuthn puede agregar una verificación contra la persona inscrita para la cuenta. La verificación biométrica o el PIN locales siguen siendo parte de la operación propia de la passkey; un control de HumanAuthn configurado por separado atiende el requisito adicional de verificación de la persona que tenga la aplicación." },
					{ p: "Un despliegue puede usar passkeys para el inicio de sesión habitual y exigir una verificación reciente de HumanAuthn en pasos seleccionados de mayor riesgo. La aplicación debe vincular ambos resultados con la cuenta, la sesión y la acción previstas. Es un patrón de integración complementario, y la secuencia precisa la determina la política de la aplicación." },
					{ p: "HumanAuthn: passkeys y verificación de la persona inscrita" },
					{ p: "La experiencia de uso puede coordinar la autenticación de la credencial y la verificación facial en vivo dentro de un mismo flujo de inicio de sesión. Cómo se presentan estos controles depende de la integración y de la política de la aplicación; agregar la verificación de la persona no exige por sí mismo una segunda solicitud de passkey." },
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Acceso cotidiano del cliente: un cliente inicia sesión en una cuenta con una passkey desde un teléfono, una computadora o una llave de seguridad compatibles.",
					"Verificación reforzada: un servicio conserva el inicio de sesión con passkey y agrega la verificación de HumanAuthn antes de un cambio sensible del perfil o del enrolamiento de un dispositivo nuevo. El resultado debe aplicarse a esa solicitud específica.",
					"Planificación de la recuperación: una organización documenta cómo una persona recupera el acceso después de perder un dispositivo o la cuenta del proveedor de credenciales. Un control configurado de verificación de la persona puede aportar evidencia, mientras la política de recuperación controla qué credenciales se pueden reemplazar.",
				],
			},
		],
		related: ["WebAuthn", "Autenticación", "Autenticación biométrica", "Verificación de usuario", "Recuperación de cuenta", "Prueba de humanidad", "HumanAuthn"],
		references: [
			{ label: "W3C, Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "FIDO Alliance, Passkeys", href: "https://fidoalliance.org/passkeys/" },
			{ label: "Passkey Central, tipos de passkey", href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types" },
			{ label: "Descripción general del producto HumanAuthn", href: "https://humanauthn.com/" },
		],
	},
	{
		id: "webauthn",
		term: "WebAuthn",
		aliases: [],
		title: "¿Qué es WebAuthn? Autenticación web | HumanAuthn",
		description:
			"Aprenda qué es WebAuthn, cómo permite la autenticación de clave pública y cómo se relaciona con las passkeys, la verificación biométrica y HumanAuthn.",
		topic: "Autenticación y protección contra amenazas",
		definition:
			"WebAuthn es un estándar web que permite a las aplicaciones registrar y autenticar usuarios con credenciales de clave pública mediante navegadores y autenticadores compatibles.",
		sections: [
			{
				heading: "¿Qué es WebAuthn?",
				paragraphs: [
					"WebAuthn, abreviatura de Web Authentication, define cómo un sitio web solicita la creación y el uso de credenciales de clave pública.",
					"Conecta la aplicación con un autenticador, como el sistema de autenticación integrado de un dispositivo o una llave de seguridad. El navegador media la interacción.",
					"WebAuthn forma parte de la tecnología que está detrás de las passkeys. También admite otras configuraciones de autenticación de clave pública, incluidas las llaves de seguridad usadas como un factor adicional de inicio de sesión.",
					"Es un estándar y una interfaz de programación, no un administrador de contraseñas, un proveedor de identidad ni un servicio de reconocimiento biométrico.",
					"W3C: Web Authentication",
				],
			},
			{
				heading: "¿Cómo funciona WebAuthn?",
				blocks: [
					{ p: "WebAuthn tiene dos etapas principales: el registro y la autenticación." },
					{ h3: "1. Registrar una credencial" },
					{ p: "El sitio web solicita una credencial nueva a través del navegador." },
					{ p: "El autenticador crea un par de clave pública y clave privada asociado con el servicio. El sitio web recibe la clave pública y la información necesaria para reconocer la credencial más adelante." },
					{ p: "La clave privada la administra el autenticador o el proveedor de credenciales. No se envía al sitio web." },
					{ h3: "2. Solicitar la autenticación" },
					{ p: "Cuando el usuario regresa, el sitio web envía un desafío reciente: un valor impredecible que distingue este intento de autenticación de los anteriores." },
					{ p: "El navegador solicita una respuesta a un autenticador adecuado." },
					{ h3: "3. Confirmar la interacción" },
					{ p: "Según la configuración, el usuario puede tocar una llave de seguridad o completar la verificación con una huella, un control facial o un PIN." },
					{ p: "WebAuthn distingue la presencia del usuario de la verificación del usuario. Un toque puede establecer la interacción con un autenticador; un control biométrico o un PIN compatibles aportan una verificación adicional." },
					{ h3: "4. Verificar la respuesta" },
					{ p: "El autenticador produce una respuesta firmada. El sitio web comprueba la firma, el desafío, el origen esperado, el alcance de la credencial y los indicadores de verificación exigidos antes de aceptar la autenticación." },
					{ p: "La validación correcta en el servidor es esencial." },
					{ p: "MDN: API de Web Authentication" },
				],
			},
			{
				heading: "¿Por qué importa WebAuthn?",
				blocks: [
					{ p: "WebAuthn permite autenticar sin enviar una contraseña reutilizable al sitio web." },
					{ p: "Su vinculación con el servicio previsto ayuda a resistir el phishing: un dominio fraudulento no puede simplemente solicitar una credencial registrada para un servicio legítimo distinto." },
					{ p: "Para quien la usa, la experiencia puede ser directa. Por ejemplo, alguien que regresa a una cuenta en línea puede aprobar un aviso conocido del dispositivo en lugar de recordar y escribir una contraseña." },
					{ p: "La aplicación que la rodea sigue necesitando un enrolamiento seguro, gestión de sesiones, recuperación y autorización. Una autenticación WebAuthn exitosa no establece que todas las solicitudes posteriores sean seguras." },
					{ h3: "WebAuthn, passkeys y HumanAuthn" },
					{ p: "Los tres términos describen componentes distintos:" },
					{ p: "WebAuthn: la interfaz web para registrar y usar credenciales de clave pública." },
					{ p: "Passkey: una credencial FIDO sin contraseña que puede usarse mediante WebAuthn." },
					{ p: "HumanAuthn: una plataforma que combina capacidades de identidad con la verificación contra una persona inscrita por separado." },
					{ p: "WebAuthn informa la presencia del usuario y la verificación del usuario en su ceremonia de credencial. HumanAuthn puede agregar la verificación de la persona inscrita cuando una aplicación exige un control reciente de una persona en vivo. La aplicación debe asociar ese resultado con la cuenta y la acción previstas." },
					{ h3: "Cómo funciona WebAuthn con HumanAuthn" },
					{ p: "WebAuthn y HumanAuthn son componentes compatibles de un diseño de autenticación. Un servicio puede conservar su inicio de sesión con WebAuthn o passkey y agregar la verificación de HumanAuthn donde necesite evidencia sobre la persona inscrita. La inversión ya hecha en passkeys puede, por lo tanto, seguir siendo útil durante la adopción." },
					{ p: "Un despliegue combinado debe conectar el resultado de la credencial y el resultado de la verificación de la persona con la cuenta y la sesión correctas. Una aplicación puede realizar estos controles de forma directa o consumirlos mediante un proveedor de identidad configurado de manera adecuada; los permisos de la aplicación siguen siendo una decisión separada." },
					{ p: "HumanAuthn" },
					{ p: "Un flujo de autenticación puede combinar una firma del dispositivo respaldada por hardware con una verificación facial en vivo. La integración debe especificar si la firma se produce mediante WebAuthn y cómo se vinculan los resultados del dispositivo y de la verificación de la persona a la misma solicitud." },
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Inicio de sesión de clientes: un portal usa WebAuthn para el acceso con passkey y conserva sus políticas de enrolamiento, sesión y recuperación de la cuenta.",
					"Cambios sensibles de la cuenta: un servicio puede exigir un control reciente de HumanAuthn antes de registrar un autenticador de reemplazo o de cambiar un destino de recuperación. Vincula ese resultado con la solicitud concreta, en lugar de tratar un inicio de sesión anterior como aprobación de toda acción posterior.",
				],
			},
		],
		related: ["Passkey", "Autenticación", "Autorización", "Clave pública", "Firma digital", "Recuperación de cuenta", "Prueba de presencia", "HumanAuthn"],
		references: [
			{ label: "W3C, Web Authentication Level 2", href: "https://www.w3.org/TR/webauthn-2/" },
			{ label: "FIDO Alliance, Passkeys", href: "https://fidoalliance.org/passkeys/" },
			{ label: "Passkey Central, tipos de passkey", href: "https://www.passkeycentral.org/introduction-to-passkeys/passkey-types" },
			{ label: "MDN, API de Web Authentication", href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API" },
			{ label: "Descripción general del producto HumanAuthn", href: "https://humanauthn.com/" },
		],
	},
];
