/**
 * Spanish glossary, part D. Slugs stay English.
 * Cryptography terms for key agreement, signatures, hashes, and migration.
 */

export const glossaryPartD = [
	{
		id: "forward-secrecy",
		term: "Secreto hacia adelante",
		aliases: ["Forward Secrecy"],
		title: "¿Qué es el secreto hacia adelante? Sesiones anteriores | HumanAuthn",
		description:
			"Comprenda cómo el secreto hacia adelante protege las claves de sesión anteriores frente al compromiso posterior de una clave de largo plazo, y dónde empieza y termina esa protección.",
		topic: "Criptografía y seguridad",
		definition:
			"El secreto hacia adelante es una propiedad de un protocolo criptográfico que protege las claves de sesión ya establecidas frente al compromiso posterior de claves de largo plazo determinadas, conforme a los supuestos del protocolo.",
		sections: [
			{
				heading: "¿Qué es el secreto hacia adelante?",
				paragraphs: [
					"Muchos sistemas de comunicación usan claves de largo plazo para autenticar a los participantes y claves de vida corta para proteger cada sesión. El secreto hacia adelante limita la relación entre esas funciones: la exposición posterior de una clave de autenticación de largo plazo no debería, por sí sola, revelar las claves de sesión anteriores.",
					"La propiedad suele analizarse frente a un atacante que registra tráfico cifrado y más adelante obtiene la clave privada de autenticación de un servidor. Un protocolo adecuado puede mantener la confidencialidad de las sesiones registradas porque sus secretos se establecieron con material efímero separado.",
					"Hay que precisar la clave y el modelo de compromiso. Proteger las sesiones pasadas frente a la divulgación posterior de una clave de autenticación es distinto de protegerlas frente a la divulgación de sus propias claves de sesión o del texto en claro.",
					"En la literatura técnica también se usa la expresión secreto hacia adelante perfecto. Perfecto no significa seguridad incondicional frente a todo ataque posible. La garantía práctica depende del protocolo, de la implementación, del borrado de las claves y de que los mecanismos subyacentes sigan siendo seguros.",
				],
			},
			{
				heading: "¿Cómo funciona el secreto hacia adelante?",
				steps: [
					"Los participantes crean material privado efímero nuevo para una sesión mediante un mecanismo de acuerdo de claves adecuado.",
					"Intercambian la información pública correspondiente y autentican el intercambio conforme a las reglas del protocolo.",
					"Cada parte deriva el material secreto compartido necesario para generar las claves de sesión.",
					"Usan esas claves para proteger la sesión y limitan el tiempo de vida del material sensible.",
					"Cuando terminan las operaciones pertinentes, la implementación borra los secretos efímeros y las claves retiradas que ya no necesita.",
					"Si más adelante se compromete una clave de largo plazo determinada, esa clave, por sí sola, no debería bastar para reconstruir los secretos de sesión que se borraron.",
				],
				after: [
					"Los mecanismos Diffie–Hellman efímeros son una forma habitual de respaldar esta propiedad. Establecen secretos compartidos sin transportar esos secretos directamente bajo una clave de autenticación estática.",
					"El contraste es el transporte de claves RSA heredado. Si el handshake registrado contiene un secreto de sesión cifrado con una clave RSA de largo plazo, la recuperación posterior de esa clave privada puede exponer el material de claves de la sesión. El resultado para la confidencialidad histórica es, por lo tanto, distinto.",
					"Las opciones del protocolo siguen importando. TLS 1.3 admite el acuerdo de claves efímero, pero un modo que usa solo una clave precompartida no ofrece la misma propiedad de secreto hacia adelante. Los datos anticipados también tienen protecciones distintas. Un número de versión, por sí solo, no describe por completo cada sesión negociada.",
				],
			},
			{
				heading: "¿Por qué importa el secreto hacia adelante?",
				paragraphs: [
					"Sin secreto hacia adelante, el compromiso de una clave de largo plazo puede convertirse en el descifrado de un archivo histórico. Un atacante que haya reunido sesiones cifradas adecuadas puede obtener acceso a comunicaciones que ocurrieron mucho antes del compromiso.",
					"Con un intercambio que tenga secreto hacia adelante, el daño de esa exposición concreta de la clave es más limitado. Las sesiones históricas no quedan legibles solo porque se haya recuperado una clave de autenticación antigua.",
					"Esta distinción es central en un escenario con RSA-2048. Recuperar una clave de firma RSA puede permitir la suplantación activa mientras esa clave siga aceptándose. No revela de forma automática los secretos de sesión anteriores establecidos mediante un mecanismo efímero distinto que siga siendo seguro.",
					"El secreto hacia adelante no protege el texto en claro que se guardó por separado en registros, capturas de pantalla, copias de seguridad o una base de datos de la aplicación. Tampoco puede preservar la confidencialidad cuando un atacante obtiene las claves de sesión reales o controla un extremo mientras se procesan los datos pertinentes.",
					"No debe equipararse con la seguridad poscuántica. Si una capacidad futura rompe el propio mecanismo efímero de acuerdo de claves a partir del intercambio público registrado, el tráfico histórico puede quedar expuesto aunque exista protección frente al compromiso de la clave de largo plazo.",
					"El borrado de las claves es igual de importante. Conservar exportaciones de depuración o copias indefinidas del material de sesión antiguo puede anular los supuestos operativos de una afirmación de secreto hacia adelante. La aplicación y sus procesos de diagnóstico deben ajustarse al ciclo de vida previsto por el protocolo.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Sesiones HTTPS: los handshakes de TLS adecuados usan acuerdo de claves efímero, de modo que el compromiso posterior de la clave de autenticación del servidor no descifra, por sí solo, el tráfico de aplicación registrado.",
					"VPN y otros canales protegidos: el secreto hacia adelante depende del establecimiento de claves negociado y del comportamiento de renovación de claves. Debe evaluarse a partir de la configuración real, no suponerse por la categoría del producto.",
					"Protocolos de mensajería: algunos diseños hacen evolucionar las claves con el tiempo y borran el material antiguo para limitar el efecto histórico de un compromiso. Sus garantías precisas pueden diferir de las de un solo handshake de transporte y deben evaluarse según sus propias especificaciones.",
					"Investigaciones de seguridad: quienes responden distinguen una clave de firma filtrada, un registro copiado de claves de tráfico y un extremo comprometido de forma activa. Cada caso puede exponer un conjunto distinto de comunicaciones pasadas o futuras.",
					"Por ejemplo, una organización descubre que una clave de autenticación RSA antigua es recuperable. Reemplaza la clave e investiga una posible suplantación. Para evaluar la exposición histórica, comprueba si las conexiones afectadas usaron transporte RSA estático o un intercambio efímero, y si se conservaron los secretos de sesión.",
					"Otra organización puede tener sesiones de red con secreto hacia adelante y, al mismo tiempo, conservar registros completos en texto en claro en un archivo accesible. La propiedad del transporte no protege ese archivo. El acceso al almacenamiento y la conservación exigen controles separados.",
					"La pregunta práctica es, por lo tanto, concreta: ¿qué claves anteriores siguen protegidas después de qué compromiso posterior? Responderla evita tratar el secreto hacia adelante como una etiqueta general para la confidencialidad de todo un servicio.",
				],
			},
		],
		related: [
			"TLS",
			"Cifrado RSA",
			"Intercambio de claves Diffie–Hellman",
			"ECDH",
			"Cosechar ahora, descifrar después",
			"Criptografía poscuántica",
			"Cifrado simétrico",
		],
		references: [
			{
				label: "RFC 8446 — propiedades de seguridad del handshake",
				href: "https://www.rfc-editor.org/rfc/rfc8446",
			},
			{
				label: "RFC 9325 — configuraciones con secreto hacia adelante",
				href: "https://www.rfc-editor.org/rfc/rfc9325",
			},
			{ label: "NIST IR 8547 — confidencialidad y migración" },
			{
				label: "RFC 9420 — propiedades de seguridad de la mensajería",
				href: "https://www.rfc-editor.org/rfc/rfc9420",
			},
		],
	},
	{
		id: "harvest-now-decrypt-later",
		term: "Cosechar ahora, descifrar después",
		aliases: ["Harvest Now, Decrypt Later"],
		title: "¿Qué es cosechar ahora, descifrar después? | HumanAuthn",
		description:
			"Aprenda por qué un atacante puede recopilar información cifrada para descifrarla en el futuro, cómo queda expuesta la información de larga vida y por qué la migración debe empezar antes de una ruptura.",
		topic: "Criptografía y seguridad",
		definition:
			"Cosechar ahora, descifrar después es una amenaza en la que un adversario recopila hoy información cifrada con la expectativa de que capacidades futuras permitan descifrarla.",
		sections: [
			{
				heading: "¿Qué es cosechar ahora, descifrar después?",
				paragraphs: [
					"La estrategia se apoya en la diferencia entre el momento en que se recopila la información y el momento en que puede vencerse su protección. Un atacante puede ser incapaz de leer los datos de inmediato y, aun así, considerarlos lo bastante valiosos como para conservarlos durante años.",
					"La computación cuántica es una razón principal por la que esta amenaza aparece en la planificación de la migración. Una computadora cuántica con capacidad suficiente podría debilitar mecanismos de clave pública muy usados, incluidos RSA y las técnicas de curva elíptica. Otros descubrimientos futuros, o la obtención posterior de una clave pertinente, también pueden cambiar el valor de un archivo capturado.",
					"No todo objeto cifrado tiene la misma exposición. El atacante necesita material que realmente pueda descifrarse si llega la capacidad prevista. El esquema de cifrado, el establecimiento de claves, la información de protocolo registrada y la disponibilidad del texto cifrado pertinente influyen en ese resultado.",
					"La amenaza se refiere a la confidencialidad futura. Es distinta de falsificar una firma nueva o de suplantar un servicio después de que una clave de firma sea recuperable. Esos resultados pueden ser graves sin revelar el contenido cifrado histórico.",
				],
			},
			{
				heading: "¿Cómo funciona cosechar ahora, descifrar después?",
				steps: [
					"Identificar la información cuya sensibilidad se extiende más allá del presente. Los ejemplos pueden incluir historiales médicos, registros gubernamentales, investigación o comunicaciones de valor comercial.",
					"Recopilar el material cifrado accesible y la información pública del protocolo necesaria para interpretarlo. El adversario no necesita capacidad inmediata de descifrado para que la recopilación valga la pena.",
					"Conservar el material mientras cambian las técnicas, el hardware o las oportunidades de obtener claves.",
					"Aplicar una capacidad futura a una parte vulnerable de la protección, como un mecanismo de establecimiento de clave pública afectado.",
					"Recuperar los secretos necesarios y descifrar la información correspondiente cuando el material capturado y las condiciones criptográficas lo permitan.",
				],
				after: [
					"Considere un archivo cifrado con una clave simétrica aleatoria que se protege para un destinatario mediante RSA. Un atacante puede conservar tanto el archivo cifrado como la clave protegida. Si más adelante es recuperable la capacidad de la clave privada RSA pertinente, el atacante puede obtener la clave simétrica sin romper el cifrado de volumen.",
					"Una sesión de red registrada puede tener un resultado distinto. El secreto hacia adelante puede proteger frente a la exposición posterior de una clave de autenticación de largo plazo. No garantiza protección frente a un ataque futuro contra el mecanismo efímero de acuerdo de claves usado en esa sesión registrada.",
					"La misma distinción se aplica a un avance específico de RSA frente a una amenaza cuántica más amplia. Un ataque limitado a RSA no resuelve de forma automática el acuerdo de claves de curva elíptica. Un ataque cuántico con capacidad suficiente contra ese mecanismo separado crea un escenario distinto de exposición histórica.",
				],
			},
			{
				heading: "¿Por qué importa cosechar ahora, descifrar después?",
				paragraphs: [
					"Alguna información debe permanecer confidencial durante más tiempo que el ciclo normal de actualización de un despliegue. Reemplazar el año próximo un mecanismo vulnerable no protege de forma retroactiva una copia de información sensible que un adversario recopiló este año.",
					"Esto crea un problema de planificación que involucra el tiempo de vida de la confidencialidad y el tiempo de migración. Una empresa puede necesitar varios años para inventariar dependencias, actualizar proveedores, probar la interoperabilidad y desplegar reemplazos. Esperar a una ruptura práctica antes de empezar ese trabajo puede dejar expuesta la información de larga vida.",
					"La fecha importante no es solo aquella en la que un atacante futuro adquiere la capacidad. También lo es el momento en que la información recién creada o transmitida empieza a recibir una protección adecuada a su tiempo de vida exigido.",
					"La migración debe, por lo tanto, distinguir la autenticación de la confidencialidad. Reemplazar la firma de un certificado puede atender un riesgo futuro de suplantación y, al mismo tiempo, dejar sin cambios el mecanismo de establecimiento de claves del tráfico capturado.",
					"La conservación y la minimización de datos pueden reducir la cantidad de información sensible disponible para la recopilación, aunque no pueden borrar las copias que un adversario ya obtuvo. Limitar la recopilación innecesaria complementa una protección criptográfica más sólida.",
					"La criptografía poscuántica y los mecanismos de establecimiento híbrido de claves diseñados de forma adecuada pueden formar parte de la respuesta. Su despliegue sigue necesitando integración en el protocolo, calidad de implementación, pruebas operativas y una revisión completa de las rutas pertinentes. Agregar el nombre de un algoritmo nuevo no establece que todo archivo o toda ruta de recuperación esté protegida.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Salud: los historiales de pacientes y la información genética pueden seguir siendo sensibles durante décadas. Proteger solo contra el acceso no autorizado inmediato puede dejar un desajuste entre el tiempo de vida de los datos y la planificación criptográfica.",
					"Gobierno y defensa: las comunicaciones o los registros cifrados pueden conservar valor de inteligencia mucho después de la transmisión. Las necesidades futuras de confidencialidad pueden justificar priorizar la migración antes de que exista la capacidad prevista.",
					"Investigación y archivos comerciales: los diseños, las fórmulas, las negociaciones y los conjuntos de datos propios pueden seguir siendo valiosos durante años. Una copia cifrada almacenada puede convertirse en un objetivo aunque el atacante no pueda leerla en ese momento.",
					"Información financiera y de identidad: algunos registros tienen periodos largos de conservación o implicaciones duraderas de privacidad. Las organizaciones deben evaluar la información real y el mecanismo de protección, en lugar de suponer que todo mensaje financiero tiene el mismo tiempo de vida.",
					"Por ejemplo, un laboratorio envía un archivo de investigación de larga vida mediante un mecanismo que usa protección de clave pública vulnerable para su clave de datos. Un adversario conserva el paquete cifrado. Una actualización posterior protege los paquetes futuros, pero no cambia la criptografía de la copia capturada antes.",
					"El laboratorio debe identificar qué información necesita confidencialidad a largo plazo, qué mecanismos de clave pública la protegen y qué proveedores o extremos deben cambiar juntos. También debe revisar las copias compartidas, las copias de seguridad y los arreglos de recuperación.",
					"La lección central es práctica: el riesgo de descifrado futuro puede influir en la protección que se elige hoy. La respuesta es un plan documentado de migración y de ciclo de vida de los datos, basado en la información que realmente debe permanecer en secreto.",
				],
			},
		],
		related: [
			"Secreto hacia adelante",
			"RSA-2048",
			"Factorización de enteros",
			"Cifrado simétrico",
			"Criptografía poscuántica",
			"Mecanismo de encapsulación de claves",
			"Establecimiento híbrido de claves",
			"Criptoagilidad",
		],
		references: [
			{ label: "NIST — introducción a la criptografía poscuántica" },
			{ label: "NIST IR 8547 — migración y confidencialidad a largo plazo" },
			{ label: "NIST SP 800-57 — tiempos de vida de la protección" },
			{
				label: "RFC 8446 — secreto hacia adelante y datos anticipados",
				href: "https://www.rfc-editor.org/rfc/rfc8446",
			},
		],
	},
	{
		id: "diffie-hellman-key-exchange",
		term: "Intercambio de claves Diffie–Hellman",
		aliases: ["Diffie-Hellman", "Diffie-Hellman Key Exchange", "Diffie–Hellman", "Diffie–Hellman Key Exchange"],
		title: "¿Qué es el intercambio de claves Diffie–Hellman? | HumanAuthn",
		description:
			"Aprenda cómo Diffie–Hellman establece un secreto compartido, por qué la autenticación es indispensable y cómo las claves efímeras respaldan el secreto hacia adelante en las conexiones seguras.",
		topic: "Criptografía y seguridad",
		definition:
			"El intercambio de claves Diffie–Hellman es un método que permite a dos partes establecer material secreto compartido por un canal público sin transmitir ese secreto de forma directa.",
		sections: [
			{
				heading: "¿Qué es el intercambio de claves Diffie–Hellman?",
				paragraphs: [
					"Dos sistemas que se comunican necesitan claves de cifrado antes de poder proteger su conversación. Diffie–Hellman ofrece una forma de establecer material secreto aunque un observador pueda ver los mensajes intercambiados durante la preparación. Cada participante combina su propia información privada con la información pública recibida del otro.",
					"La construcción original opera en un grupo matemático asociado a un cuerpo finito. El intercambio Diffie–Hellman de curva elíptica, o ECDH, aplica un enfoque relacionado mediante grupos de curvas elípticas. Son formas de acuerdo de claves, con distintas elecciones de parámetros y requisitos de implementación.",
					"El acuerdo de claves es distinto de cifrar un mensaje para un destinatario. Diffie–Hellman no cifra, por sí solo, los archivos de la aplicación ni demuestra la identidad de ninguno de los participantes. Un protocolo completo conecta el secreto acordado con la autenticación, la derivación de claves y un esquema de cifrado simétrico.",
					"El problema de seguridad es distinto del problema de factorización de enteros pertinente para RSA. Un avance de factorización específico de RSA no derrota, por lo tanto, de forma automática a Diffie–Hellman. Una computadora cuántica con capacidad suficiente plantearía una amenaza más amplia, porque los algoritmos cuánticos conocidos también se aplican a los problemas de logaritmo discreto pertinentes.",
				],
			},
			{
				heading: "¿Cómo funciona el intercambio de claves Diffie–Hellman?",
				steps: [
					"Acordar parámetros aprobados. Ambas partes usan el mismo grupo matemático admitido y las reglas del protocolo asociadas.",
					"Generar valores privados. Cada parte crea material secreto adecuado y calcula un valor público correspondiente. Los valores nuevos, específicos de la sesión, se llaman valores efímeros.",
					"Intercambiar los valores públicos. Los valores pueden cruzar una red observable. El protocolo debe validarlos conforme a la construcción seleccionada.",
					"Calcular el material secreto compartido. Cada parte combina su valor privado con el valor público de la otra. Una ejecución correcta produce material secreto coincidente.",
					"Derivar claves utilizables. Una función de derivación de claves incorpora el material compartido y el contexto pertinente del protocolo para generar claves destinadas a las operaciones previstas.",
					"Autenticar y confirmar el intercambio. El protocolo circundante comprueba las identidades, vincula el intercambio con la sesión y establece que los participantes obtuvieron las claves esperadas.",
				],
				after: [
					"Un intercambio sin autenticar es vulnerable a un intermediario activo. El intermediario puede establecer un secreto con cada participante y retransmitir el tráfico entre ellos. Para impedir esa sustitución, conforme al modelo de amenazas del protocolo, hacen falta certificados, firmas, secretos precompartidos u otro método de autenticación adecuado.",
					"Diffie–Hellman efímero puede respaldar el secreto hacia adelante cuando los secretos de sesión son independientes de las claves de autenticación de largo plazo y se borran de forma adecuada. Reutilizar un valor privado estático cambia el análisis del compromiso. La etiqueta Diffie–Hellman, por sí sola, no establece qué propiedad ofrece un despliegue.",
					"El secreto calculado no debería tratarse simplemente como una clave de aplicación lista para usar. La derivación de claves separa los usos, vincula el contexto y produce las longitudes de clave exigidas. Las implementaciones también deben proteger los cálculos privados frente a fugas por canal lateral y seguir los requisitos de validación del grupo elegido.",
				],
			},
			{
				heading: "¿Por qué importa el intercambio de claves Diffie–Hellman?",
				paragraphs: [
					"Diffie–Hellman ayuda a explicar cómo las conexiones seguras modernas pueden usar un certificado RSA sin usar RSA para transportar sus secretos de sesión. Un servidor puede autenticar un intercambio efímero con una firma, mientras el intercambio aporta el material independiente con el que se derivan las claves de tráfico.",
					"Si más adelante se recupera la clave de autenticación RSA del servidor, ese compromiso puede permitir la suplantación mientras la clave siga siendo de confianza. No reconstruye, por sí solo, los secretos borrados de intercambios efímeros autenticados anteriores. Esta distinción es central para evaluar la exposición del tráfico histórico.",
					"El secreto hacia adelante sigue condicionado a que el mecanismo de acuerdo de claves permanezca seguro frente al atacante en cuestión. Un adversario con una capacidad futura para resolver el problema matemático del intercambio registrado puede recuperar su secreto sin llegar a robar la clave de autenticación.",
					"El despliegue también importa. Parámetros débiles, valores privados repetidos, ausencia de autenticación del par o una validación defectuosa pueden anular la protección prevista. Elegir una familia de algoritmos es solo una parte de implementar una conexión segura.",
					"La planificación de la migración debe identificar tanto el algoritmo de autenticación como el mecanismo de establecimiento de claves. Reemplazar un certificado RSA no hace, de forma automática, que el Diffie–Hellman clásico resista ataques cuánticos futuros. Esas dependencias exigen una evaluación separada.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Conexiones web seguras: TLS puede usar mecanismos Diffie–Hellman efímeros para establecer material secreto antes de proteger el tráfico de aplicación con cifrado simétrico autenticado. El comportamiento exacto depende de la versión del protocolo y del handshake negociado.",
					"Acceso remoto: las configuraciones admitidas de SSH y de VPN usan el acuerdo de claves como parte del establecimiento de canales protegidos. Los administradores deben inspeccionar el grupo negociado y el método de autenticación, en lugar de inferir la seguridad a partir de la categoría del producto.",
					"Mensajería: un protocolo de mensajería puede usar operaciones Diffie–Hellman durante la preparación de la sesión o en actualizaciones posteriores de las claves. El manejo de las claves almacenadas, de los participantes desconectados y de la recuperación tras un compromiso determina las garantías resultantes.",
					"Migración híbrida: un protocolo puede combinar una contribución Diffie–Hellman clásica con una contribución poscuántica mediante un combinador especificado. La combinación debe preservar la seguridad prevista aunque una de las contribuciones subyacentes se vuelva vulnerable.",
					"Por ejemplo, el sitio web de un banco autentica un intercambio de claves efímero con una clave de firma RSA. Un compromiso posterior específico de RSA crea un problema de confianza para las conexiones futuras, mientras las sesiones registradas antes exigen un análisis separado del intercambio y de los secretos conservados.",
					"Un inventario útil registra, por lo tanto, el grupo, si las claves son efímeras o estáticas, cómo se autentican los pares, qué función de derivación se usa y dónde persisten los secretos. Esos detalles explican mucho más que la afirmación de que un servicio usa cifrado.",
				],
			},
		],
		related: [
			"ECDH",
			"TLS",
			"Secreto hacia adelante",
			"Cifrado RSA",
			"Establecimiento híbrido de claves",
			"Criptografía poscuántica",
		],
		references: [
			{ label: "NIST SP 800-56A — acuerdo de claves" },
			{
				label: "RFC 7748 — acuerdo de curva elíptica",
				href: "https://www.rfc-editor.org/rfc/rfc7748",
			},
			{ label: "RFC 8446 — TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc8446" },
			{
				label: "RFC 5869 — derivación de claves",
				href: "https://www.rfc-editor.org/rfc/rfc5869",
			},
		],
	},
	{
		id: "elliptic-curve-cryptography",
		term: "Criptografía de curva elíptica",
		aliases: ["ECC", "Elliptic-Curve Cryptography (ECC)", "Elliptic-Curve Cryptography"],
		title: "¿Qué es la criptografía de curva elíptica? | HumanAuthn",
		description:
			"Comprenda la criptografía de curva elíptica, sus aplicaciones de acuerdo de claves y de firma, y por qué una ruptura específica de RSA es distinta de una amenaza cuántica más amplia.",
		topic: "Criptografía y seguridad",
		definition:
			"La criptografía de curva elíptica es una familia de técnicas de clave pública que usa operaciones matemáticas sobre grupos de curvas elípticas para aplicaciones como el acuerdo de claves y las firmas digitales.",
		sections: [
			{
				heading: "¿Qué es la criptografía de curva elíptica?",
				paragraphs: [
					"La criptografía de curva elíptica describe una familia matemática, no un único algoritmo de cifrado. Distintas construcciones usan operaciones de curva elíptica para resolver problemas distintos. ECDH establece material secreto compartido; ECDSA y EdDSA crean y verifican firmas digitales. Esas funciones deben permanecer diferenciadas en las descripciones de un producto.",
					"Una construcción de curva elíptica especifica una curva, un cuerpo finito, parámetros de grupo y reglas para representar y procesar los valores. Esas elecciones definen el entorno en el que ocurren las operaciones criptográficas. El nombre de una curva, por sí solo, no identifica el protocolo ni la aplicación completos.",
					"Los dibujos geométricos habituales de las curvas son ilustraciones explicativas. La criptografía desplegada trabaja con valores matemáticos discretos, no con mediciones de un dibujo continuo. Su seguridad depende de problemas computacionales y de operaciones especificadas con cuidado.",
					"Entre los ejemplos están P-256, también llamada secp256r1, y secp256k1. Son curvas distintas aunque ambos nombres contengan 256. X25519 es una función concreta de acuerdo de claves asociada a Curve25519, mientras que Ed25519 es un esquema de firma que usa una construcción de curva de Edwards. Los nombres parecidos no hacen que estos mecanismos sean intercambiables.",
				],
			},
			{
				heading: "¿Cómo funciona la criptografía de curva elíptica?",
				steps: [
					"Seleccionar una construcción completa. La aplicación elige un esquema admitido, parámetros adecuados, reglas de codificación y un perfil de protocolo para su propósito.",
					"Generar material privado. Una implementación segura crea la información secreta que exige ese esquema y deriva la información pública correspondiente.",
					"Realizar operaciones de grupo. Una operación central, la multiplicación escalar, combina un escalar con un punto de la curva. Calcular la operación directa es eficiente para los participantes legítimos.",
					"Usar el resultado en el esquema seleccionado. El acuerdo de claves combina información privada e información pública del par; un esquema de firma procesa un mensaje conforme a sus reglas de firma y de verificación.",
					"Validar y proteger la implementación. Los sistemas aplican las comprobaciones de entrada del esquema, los requisitos de codificación, las reglas de aleatoriedad o de nonce, y la resistencia a fugas observables.",
				],
				after: [
					"Con parámetros adecuados, se considera computacionalmente difícil para un atacante clásico recuperar un escalar privado a partir del punto público correspondiente. Se trata de un problema de logaritmo discreto en curvas elípticas. Su relación con la seguridad depende del esquema real y de los supuestos, no solo de usar una curva.",
					"La criptografía de curva elíptica suele ofrecer un nivel dado de seguridad clásica con representaciones de clave pública más cortas que RSA. Esa comparación se refiere a la fortaleza de seguridad bajo modelos de ataque específicos. Un parámetro de curva elíptica de 256 bits no equivale a 256 bits de seguridad clásica, y los archivos de claves exportados contienen estructura adicional.",
					"Los detalles de implementación siguen siendo decisivos. Reutilizar un nonce en una construcción de firma vulnerable, aceptar entradas inadecuadas o filtrar información mediante el tiempo de ejecución puede exponer una clave sin resolver el problema matemático general. Por eso son indispensables las bibliotecas revisadas y la validación específica del protocolo.",
					"Las claves deben usarse solo para las operaciones y los contextos previstos por el protocolo. Reutilizar un mismo valor privado en sistemas no relacionados de firma, autenticación y acuerdo de claves puede introducir relaciones que el análisis de seguridad original del diseño no cubría.",
				],
			},
			{
				heading: "¿Por qué importa la criptografía de curva elíptica?",
				paragraphs: [
					"La criptografía de curva elíptica sustenta muchas formas de autenticación y de comunicación segura. Su eficiencia la hace útil en navegadores, dispositivos móviles, hardware de autenticación y equipos con recursos limitados. El esquema de clave pública sigue necesitando una distribución de confianza de las claves y permisos de aplicación adecuados.",
					"También establece un límite importante alrededor de un incidente específico de RSA. Factorizar un módulo RSA no recupera de forma automática una clave privada de curva elíptica. Una aplicación que usa criptografía de curva elíptica para la firma de su credencial puede, por lo tanto, tener una exposición directa distinta de la de una aplicación que usa una clave RSA afectada.",
					"Ese límite no hace que todo componente circundante sea independiente de RSA. Las cadenas de certificados, las actualizaciones de software, la autenticación del servidor, los sistemas de recuperación o las integraciones con socios pueden introducir dependencias criptográficas adicionales alrededor de una función basada en curva elíptica.",
					"La criptografía de curva elíptica no se considera, en general, criptografía poscuántica. Una computadora cuántica con capacidad suficiente, que ejecute un algoritmo adecuado, podría amenazar sus supuestos de logaritmo discreto. Pasar de RSA a un esquema de curva elíptica cambia el diseño clásico sin completar una migración poscuántica.",
					"Una afirmación sobre un sistema de identidad debe, por lo tanto, identificar la operación y el algoritmo involucrados. Verificar la posesión de una clave privada de curva elíptica no demuestra, por sí sola, la identidad de una persona, su presencia física ni su aprobación informada de una transacción.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Establecimiento de la conexión: ECDH y ECDH efímero pueden establecer material compartido dentro de protocolos de canal seguro. Un mecanismo de autenticación separado conecta ese intercambio con los participantes previstos.",
					"Credenciales de autenticación: las credenciales WebAuthn admitidas pueden usar firmas de curva elíptica. La parte que confía debe verificar el algoritmo real de la credencial y las comprobaciones del protocolo sobre el desafío, el origen y la parte que confía.",
					"Firmas digitales: las organizaciones usan esquemas de firma de curva elíptica admitidos para certificados, mensajes de aplicación o software firmado. La verificación sigue exigiendo la clave pública correcta, el algoritmo y la política de confianza.",
					"Activos digitales: algunas redes usan curvas como secp256k1 para las firmas de transacción. La curva, el esquema de firma, el formato de dirección y las reglas de verificación de la red son componentes separados del sistema completo.",
					"Por ejemplo, una aplicación usa una credencial ECDSA P-256 mientras su servidor web presenta un certificado RSA. Una ruptura específica de RSA podría afectar la clave de autenticación aceptada del servidor sin derivar de forma directa la clave privada ECDSA del usuario. Revisar solo la credencial pasaría por alto la dependencia del lado del servidor.",
					"Otro servicio podría combinar X25519 con ML-KEM para el establecimiento de claves de la conexión y conservar una firma clásica para la autenticación del servidor. Esa combinación puede mejorar una propiedad de seguridad y dejar pendiente otra tarea de migración.",
					"La descripción útil es, por lo tanto, específica: qué curva, qué esquema, qué protocolo y qué función. Ese vocabulario hace que las comparaciones de seguridad y los planes de reemplazo sean mucho más precisos que tratar la criptografía de curva elíptica como una función universal.",
				],
			},
		],
		related: [
			"ECDH",
			"ECDSA",
			"EdDSA",
			"Criptografía de clave pública",
			"RSA-2048",
			"Criptografía poscuántica",
			"Passkey",
		],
		references: [
			{ label: "NIST SP 800-56A — esquemas de curva elíptica" },
			{ label: "RFC 7748 — curvas elípticas", href: "https://www.rfc-editor.org/rfc/rfc7748" },
			{ label: "RFC 8032 — EdDSA", href: "https://www.rfc-editor.org/rfc/rfc8032" },
			{ label: "SEC 2 — parámetros de dominio" },
		],
	},
	{
		id: "ecdh",
		term: "ECDH",
		aliases: [
			"ECDH",
			"Elliptic-Curve Diffie–Hellman (ECDH)",
			"Elliptic-Curve Diffie-Hellman (ECDH)",
			"Elliptic-Curve Diffie–Hellman",
		],
		title: "¿Qué es ECDH? Acuerdo de claves de curva elíptica | HumanAuthn",
		description:
			"Aprenda cómo ECDH establece secretos compartidos, cómo encaja X25519 en la familia y por qué la autenticación, las claves efímeras y la derivación de claves siguen siendo indispensables.",
		topic: "Criptografía y seguridad",
		definition:
			"ECDH es un método de acuerdo de clave pública que usa operaciones de curva elíptica para que dos partes deriven material secreto compartido coincidente.",
		sections: [
			{
				heading: "¿Qué es ECDH?",
				paragraphs: [
					"ECDH aplica el enfoque Diffie–Hellman dentro de un grupo de curva elíptica. Cada participante tiene información privada e información pública correspondiente. Combinar el valor privado con el valor público del otro participante produce material a partir del cual el protocolo puede derivar claves compartidas.",
					"ECDH es un mecanismo de acuerdo de claves. No cifra directamente una base de datos, no firma un documento ni establece una identidad humana. Las aplicaciones lo combinan con autenticación y cifrado simétrico para crear el comportamiento de seguridad que experimentan quienes lo usan.",
					"ECDHE suele designar el intercambio Diffie–Hellman efímero de curva elíptica. La letra adicional destaca el uso de material de claves temporal para el intercambio. ECDH estático usa material de claves de vida más larga y, por lo tanto, tiene un análisis de compromiso distinto.",
					"X25519 es una función concreta de acuerdo de claves especificada en el RFC 7748. Es muy pertinente al explicar los intercambios modernos de curva elíptica, pero no debe describirse como un algoritmo de firma ECDSA. Ed25519 también es distinto: es un esquema de firma, no un nombre del acuerdo de claves X25519.",
				],
			},
			{
				heading: "¿Cómo funciona ECDH?",
				steps: [
					"Elegir parámetros compatibles. Ambos extremos admiten el mecanismo basado en la curva seleccionado, las representaciones y las reglas del protocolo que rodean el intercambio.",
					"Generar información privada y pública. Cada extremo crea material privado adecuado y calcula el valor público correspondiente. Un intercambio efímero genera material nuevo para la sesión prevista.",
					"Intercambiar los valores públicos. Un valor público está diseñado para transmitirse. Quien lo recibe lo procesa conforme a los requisitos de validación de la construcción seleccionada.",
					"Calcular el material compartido. Cada extremo combina su propia información privada con el valor público del otro extremo. Los intercambios bien formados producen un valor secreto común.",
					"Aplicar la derivación de claves. El protocolo vincula ese valor con el contexto del intercambio y deriva claves separadas para sus direcciones y usos previstos.",
					"Autenticar la sesión y retirar los secretos. El protocolo verifica el par previsto, confirma la información pertinente del handshake y borra el material que no debe sobrevivir a la sesión.",
				],
				after: [
					"Los valores públicos, por sí solos, no deberían permitir que un observador clásico calcule el secreto compartido conforme a los supuestos de la construcción. Los valores privados deben seguir protegidos, y las implementaciones deben respetar el tratamiento que el mecanismo seleccionado da a las entradas inadecuadas y a los resultados excepcionales.",
					"La autenticación es indispensable frente a la sustitución activa. Sin ella, un intermediario puede negociar secretos separados con los dos extremos. Una firma sobre el intercambio, un secreto precompartido de confianza u otro mecanismo de protocolo adecuado aporta la vinculación que falta.",
					"Un intercambio efímero puede respaldar el secreto hacia adelante cuando las claves de sesión anteriores no pueden reconstruirse solo a partir de una clave de autenticación de largo plazo comprometida después. Esa afirmación depende de una independencia adecuada, del borrado y de que el intercambio siga siendo seguro. Generar un valor temporal no demuestra, por sí solo, la propiedad completa.",
					"Un protocolo también puede combinar ECDH con una contribución poscuántica. El secreto combinado debe producirse mediante una construcción especificada que maneje ambas contribuciones, el contexto de la transcripción, la negociación y el comportamiento ante fallos. Agregar dos nombres de algoritmo a la configuración no basta.",
				],
			},
			{
				heading: "¿Por qué importa ECDH?",
				paragraphs: [
					"ECDH explica por qué el algoritmo de clave pública de un certificado y el algoritmo de establecimiento de claves de una conexión pueden ser distintos. Una clave de firma RSA puede autenticar una sesión que deriva sus secretos mediante un intercambio efímero de curva elíptica.",
					"Un compromiso posterior específico de RSA puede permitir la suplantación mientras esa clave de firma siga aceptándose. No resuelve de forma directa el intercambio de curva elíptica separado registrado en una sesión anterior. Esta distinción evita exagerar qué comunicaciones históricas quedan legibles.",
					"ECDH también fija un límite a esa garantía. Un atacante cuántico con capacidad suficiente podría amenazar el propio problema matemático de la curva elíptica. Los valores públicos registrados pueden entonces volverse pertinentes para un descifrado futuro, aunque el protocolo haya ofrecido secreto hacia adelante frente al compromiso de la clave de autenticación.",
					"Para la migración, la pregunta clave es qué establece la confidencialidad. Reemplazar un certificado RSA por un certificado de curva elíptica no convierte el ECDH clásico en establecimiento de claves poscuántico. Del mismo modo, proteger el establecimiento de claves no reemplaza de forma automática cada firma de autenticación vulnerable.",
					"En los productos de identidad y de recuperación, ECDH debe describirse como una operación criptográfica dentro de un diseño más amplio. No puede establecer, por sí solo, la presencia en vivo, la titularidad de la cuenta, la autorización ni la seguridad de un proceso de recuperación.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Handshakes de TLS: las configuraciones de TLS admitidas usan intercambios efímeros de curva elíptica para establecer secretos de tráfico. Las reglas de autenticación y de validación del handshake siguen formando parte del límite de seguridad.",
					"Mensajería protegida: un protocolo puede usar intercambios de curva elíptica para crear o actualizar las claves de una conversación. Su especificación completa determina qué ocurre cuando se comprometen un dispositivo, una clave almacenada o un participante.",
					"Acceso remoto: los despliegues de SSH y de VPN pueden negociar acuerdo de claves de curva elíptica. El administrador debe inspeccionar los mecanismos realmente negociados y la configuración de confianza de los pares.",
					"TLS híbrido: X25519MLKEM768 combina un intercambio X25519 con ML-KEM-768 dentro de una construcción de TLS especificada. Es un mecanismo combinado de establecimiento de claves, no el nombre de una firma poscuántica.",
					"Por ejemplo, una aplicación en la nube conserva capturas de red cifradas para el diagnóstico. Su evaluación debe determinar si las sesiones usaron ECDH efímero, si se conservaron registros de claves de sesión y qué capacidad futura del atacante se supone. Esas preguntas distinguen la exposición de una clave de autenticación de la recuperación directa de los secretos de sesión.",
					"Un inventario práctico registra el mecanismo, la curva o el grupo, el uso efímero o estático, el método de autenticación, la función de derivación y la conservación de secretos. Esa información respalda tanto la respuesta a incidentes como una transición planificada hacia una protección poscuántica adecuada.",
				],
			},
		],
		related: [
			"Intercambio de claves Diffie–Hellman",
			"Criptografía de curva elíptica",
			"Secreto hacia adelante",
			"TLS",
			"Establecimiento híbrido de claves",
			"ML-KEM",
			"Cosechar ahora, descifrar después",
		],
		references: [
			{
				label: "RFC 7748 — X25519 y X448",
				href: "https://www.rfc-editor.org/rfc/rfc7748",
			},
			{ label: "NIST SP 800-56A — esquemas de acuerdo" },
			{
				label: "RFC 8446 — handshake de TLS",
				href: "https://www.rfc-editor.org/rfc/rfc8446",
			},
			{
				label: "RFC 10024 — grupos híbridos",
				href: "https://www.rfc-editor.org/rfc/rfc10024",
			},
		],
	},
	{
		id: "ecdsa",
		term: "ECDSA",
		aliases: ["ECDSA", "Elliptic Curve Digital Signature Algorithm (ECDSA)", "Elliptic Curve Digital Signature Algorithm"],
		title: "¿Qué es ECDSA? Firmas digitales | HumanAuthn",
		description:
			"Aprenda cómo ECDSA crea firmas digitales, por qué importa el manejo del nonce y en qué se diferencian P-256 y secp256k1 de RSA y de los algoritmos de firma poscuánticos.",
		topic: "Criptografía y seguridad",
		definition:
			"ECDSA es un esquema de firma de clave pública que usa matemáticas de curva elíptica para respaldar la verificación de la integridad de un mensaje y de su asociación con una clave de firma.",
		sections: [
			{
				heading: "¿Qué es ECDSA?",
				paragraphs: [
					"ECDSA permite a quien posee una clave privada crear una firma que otros sistemas pueden comprobar con la clave pública correspondiente. La verificación determina si la firma es válida para el mensaje y la clave especificados, conforme a las reglas del esquema.",
					"Una firma digital no oculta el mensaje. Puede respaldar la autenticación de un firmante cuando quien verifica tiene una asociación de confianza entre la clave pública y la identidad prevista. La firma, por sí sola, no establece si una persona entendió o aprobó la acción firmada.",
					"ECDSA se usa con parámetros concretos de curva elíptica. P-256 y secp256k1 son ejemplos pertinentes, pero son curvas distintas, con definiciones de parámetros distintas. Una implementación debe acordar la curva, el procesamiento del hash, la codificación de la firma y el contexto de la aplicación.",
					"ECDSA también debe distinguirse de ECDH. Ambos pertenecen a la criptografía de curva elíptica, pero ECDH establece material secreto compartido y ECDSA firma mensajes. Un producto puede usar ambos mecanismos para operaciones separadas sin que sus claves o sus resultados sean intercambiables.",
				],
			},
			{
				heading: "¿Cómo funciona ECDSA?",
				steps: [
					"Generar un par de claves de firma. La clave privada permanece protegida; la clave pública correspondiente se pone a disposición mediante un método de distribución de confianza.",
					"Preparar el mensaje. La aplicación define exactamente qué bytes se firman, y el esquema procesa un hash criptográfico conforme a los parámetros seleccionados.",
					"Generar el secreto por mensaje. La firma usa un valor que suele llamarse nonce. Debe cumplir los requisitos del esquema y permanecer protegido frente a la divulgación.",
					"Calcular la firma. La operación de firma combina la representación del mensaje, la clave privada y el secreto por mensaje para producir los valores de firma que suelen representarse como r y s.",
					"Verificar el resultado. El destinatario comprueba la representación de la firma y los rangos exigidos, y luego aplica el cálculo de verificación de ECDSA con el mensaje y la clave pública.",
					"Aplicar la política de la aplicación. Una firma matemáticamente válida se acepta solo cuando el firmante, el algoritmo, el contexto del mensaje, la vigencia y los permisos satisfacen las reglas de la aplicación.",
				],
				after: [
					"El manejo del nonce es particularmente sensible. Reutilizar el mismo secreto vulnerable por mensaje en mensajes distintos, exponerlo o producir valores sesgados puede revelar la clave privada de firma. Una clave puede fallar por esta vía sin que nadie resuelva el problema general del logaritmo discreto en curvas elípticas.",
					"Los métodos ECDSA deterministas pueden derivar el valor por mensaje a partir de entradas de firma protegidas, conforme a una construcción especificada, y así reducir la dependencia de aleatoriedad nueva durante la firma. Siguen exigiendo una implementación correcta y protección frente a fallos y canales laterales. Determinista no significa público ni predecible para un atacante.",
					"La representación de la firma y la codificación del mensaje también importan. Dos aplicaciones pueden serializar de forma distinta el mismo objeto de negocio aparente. Los protocolos definen, por lo tanto, la representación exacta que se firma y las reglas de validación, en lugar de depender de cómo se ve un mensaje en pantalla.",
					"Quien verifica debe usar el algoritmo y la clave pública previstos. Aceptar una clave suministrada por una parte no confiable, o confundir un formato de firma con otro, puede anular la autenticación de la aplicación aunque el cálculo de ECDSA en sí siga siendo correcto.",
				],
			},
			{
				heading: "¿Por qué importa ECDSA?",
				paragraphs: [
					"ECDSA respalda firmas de clave pública compactas en muchos sistemas de autenticación y de transacciones. Su función es hacer detectables las modificaciones no autorizadas de un mensaje o las firmas no autorizadas, conforme a los supuestos criptográficos y de confianza declarados.",
					"Ante un incidente específico de RSA, una credencial ECDSA tiene una dependencia matemática distinta. Recuperar claves privadas RSA mediante factorización no recupera de forma directa una clave de firma ECDSA. Esa separación es útil, pero el servicio circundante puede seguir dependiendo de RSA en otro lugar.",
					"Por ejemplo, la recuperación de cuenta, la confianza en certificados, los tokens de un proveedor de identidad o el software firmado pueden introducir otros algoritmos. Una aplicación debe trazar esas dependencias antes de afirmar que una función basada en ECDSA deja todo el sistema sin afectación.",
					"ECDSA también es vulnerable, en principio, a un ataque cuántico con capacidad suficiente contra sus supuestos de curva elíptica. Es un esquema clásico de firma de clave pública, no una alternativa poscuántica a RSA. Una transición puede exigir una familia de firmas distinta, no simplemente una curva más grande.",
					"La firma criptográfica y la verificación de una persona responden preguntas distintas. Proteger o regenerar una clave privada mediante un proceso biométrico puede cambiar el manejo de la clave, pero no cambia el supuesto matemático de seguridad de la firma ECDSA que acepta quien verifica.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Autenticación web: muchas credenciales WebAuthn usan ES256 (ECDSA P-256); otras usan EdDSA o RSA (RS256). La parte que confía debe comprobar el algoritmo de la credencial y también debe aplicar el desafío, el origen, el identificador de la parte que confía y las demás comprobaciones aplicables del protocolo.",
					"Mensajes de aplicación: un servicio firma una representación definida de una solicitud, una respuesta o un token. El destinatario valida la firma y después comprueba el emisor, el destinatario, el vencimiento y la autorización según lo exija la aplicación.",
					"Activos digitales: algunos sistemas de transacciones usan ECDSA con secp256k1. Una firma autoriza una operación solo mediante el formato de transacción y las reglas de verificación de esa red; el nombre de la curva no define todo el sistema de activos.",
					"Certificados y software: los ecosistemas admitidos pueden usar firmas ECDSA para autenticación o integridad. Cada verificador y cada dispositivo dependiente debe admitir el perfil seleccionado antes de que una migración esté completa.",
					"Por ejemplo, un empleado se autentica con una credencial ECDSA mientras un proveedor de identidad separado firma aserciones de acceso con RSA. Una debilidad en la capa RSA del proveedor puede crear una vía distinta de suplantación aunque la credencial del empleado permanezca matemáticamente intacta.",
					"Una revisión útil registra la curva, el hash, el formato de la firma, la identidad del firmante, el método de generación del nonce, la protección de la clave y el contexto de aplicación aceptado. Esos detalles hacen que la afirmación de seguridad pueda comprobarse e identifican qué debe cambiar durante una migración de algoritmos.",
				],
			},
		],
		related: [
			"Criptografía de curva elíptica",
			"Firma digital",
			"Clave pública",
			"Función hash",
			"EdDSA",
			"WebAuthn",
			"Criptografía poscuántica",
		],
		references: [
			{ label: "NIST FIPS 186-5 — firmas" },
			{
				label: "RFC 6979 — firma determinista",
				href: "https://www.rfc-editor.org/rfc/rfc6979",
			},
			{ label: "SEC 2 — parámetros de curva" },
			{ label: "W3C WebAuthn" },
		],
	},
	{
		id: "eddsa",
		term: "EdDSA",
		aliases: ["EdDSA", "Edwards-Curve Digital Signature Algorithm (EdDSA)", "Edwards-Curve Digital Signature Algorithm"],
		title: "¿Qué es EdDSA? Firmas Ed25519 | HumanAuthn",
		description:
			"Comprenda las firmas EdDSA, la función de Ed25519, la firma determinista y por qué la verificación de la firma sigue dependiendo de claves de confianza y de las reglas de la aplicación.",
		topic: "Criptografía y seguridad",
		definition:
			"EdDSA es una familia de esquemas de firma de curva elíptica, que incluye Ed25519 y Ed448, para crear y verificar firmas digitales.",
		sections: [
			{
				heading: "¿Qué es EdDSA?",
				paragraphs: [
					"EdDSA permite a quien posee una clave privada firmar un mensaje y al destinatario verificar la firma con la clave pública correspondiente. La firma respalda la comprobación de la integridad y de la asociación del mensaje con esa clave de firma, conforme a los supuestos del esquema.",
					"El RFC 8032 describe instancias de EdDSA que usan construcciones de curva de Edwards. Ed25519 y Ed448 son esquemas específicos dentro de la familia. No deben tratarse como etiquetas intercambiables, porque sus parámetros, codificaciones y reglas de procesamiento difieren.",
					"Ed25519 es un esquema de firma. X25519, pese a su nombre relacionado y a su antecedente matemático, es una función de acuerdo de claves. Una aplicación que usa uno no usa de forma automática el otro, y las claves no deben convertirse ni reutilizarse entre funciones sin un diseño que respalde de forma explícita esa operación.",
					"EdDSA también difiere de ECDSA. Ambos usan matemáticas de curva elíptica para firmas, pero sus construcciones y formatos de firma son distintos. Quien verifica debe conocer el esquema y la variante reales, en lugar de aceptar una afirmación genérica de que un mensaje usa criptografía de curva elíptica.",
				],
			},
			{
				heading: "¿Cómo funciona EdDSA?",
				steps: [
					"Generar material de clave privada. La implementación crea una entrada secreta adecuada y deriva la clave pública conforme a la instancia de EdDSA elegida.",
					"Seleccionar la variante de firma. El protocolo especifica la instancia y cualquier variante de contexto o de prehash admitida, junto con los bytes exactos que se firman.",
					"Derivar los valores de firma. EdDSA usa material secreto protegido y un procesamiento dependiente del mensaje para producir los valores internos que exige la firma.",
					"Producir la firma. El algoritmo de firma combina sus entradas conforme al esquema seleccionado y entrega una firma codificada para ese mensaje.",
					"Verificar la firma. El destinatario procesa la clave pública, la firma y el mensaje conforme a las reglas de decodificación y de verificación matemática de la instancia.",
					"Aplicar la política del protocolo. La aplicación determina si el firmante de confianza está autorizado para este mensaje, esta audiencia, este propósito y este momento.",
				],
				after: [
					"El enfoque habitual de firma determinista de EdDSA reduce la dependencia de generar un nonce aleatorio nuevo para cada firma. Las entradas privadas siguen exigiendo protección, y la generación de claves sigue necesitando aleatoriedad adecuada. Una construcción de firma determinista no hace inofensivos todos los fallos de implementación.",
					"Las variantes importan al procesar mensajes. Ed25519 puro, las variantes con contexto y las variantes con prehash tienen diferencias especificadas. Aplicar un hash externo a un mensaje y pasar el resumen a una variante distinta no equivale de forma automática a usar el esquema de prehash definido.",
					"Las implementaciones deben seguir el tratamiento que el perfil elegido da a los valores codificados y a la validación. Un análisis permisivo distinto puede crear una aceptación incoherente entre sistemas. Los protocolos deben identificar implementaciones compatibles y probar los casos límite pertinentes.",
					"Firmar el contenido correcto es tan importante como comprobar la firma. Una aplicación necesita una representación inequívoca del mensaje y separación de dominios cuando su protocolo lo exige. De lo contrario, una firma válida destinada a un contexto puede aceptarse en un contexto que el firmante no previó.",
				],
			},
			{
				heading: "¿Por qué importa EdDSA?",
				paragraphs: [
					"EdDSA ofrece una opción de firma eficiente para sistemas de autenticación, de software y de transacciones que admiten la instancia pertinente. La verificación pública puede respaldar decisiones de confianza distribuidas sin compartir la clave privada de firma con cada verificador.",
					"No proporciona cifrado. Una firma EdDSA puede acompañar un mensaje confidencial, pero otra construcción debe proteger el contenido de ese mensaje. La validez de la firma tampoco establece, por sí sola, la presencia física de una persona ni los permisos de una cuenta.",
					"Un avance de factorización específico de RSA no recupera de forma directa las claves privadas de EdDSA. Es una distinción útil al evaluar la exposición directa de un algoritmo. Sigue siendo necesario examinar las cadenas de certificados, la recuperación de cuenta, la distribución de software y otras dependencias que rodean la función de firma.",
					"EdDSA sigue siendo criptografía clásica de curva elíptica. Una computadora cuántica con capacidad suficiente podría amenazar sus supuestos matemáticos subyacentes. Reemplazar firmas RSA por Ed25519 no completa, por sí solo, una migración de firmas poscuánticas.",
					"La compatibilidad operativa importa durante el reemplazo. Cada firmante, verificador, formato de almacenamiento, componente de hardware e integración debe acordar el algoritmo y la representación aceptados. Un tipo de clave nuevo es útil solo cuando la ruta completa de verificación lo maneja de forma correcta.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Acceso remoto: los despliegues de SSH admitidos usan firmas Ed25519 para la autenticación del host o del usuario. Sus decisiones de confianza también dependen de la clave de host aceptada, de las claves de usuario autorizadas y de las políticas de acceso del servidor.",
					"Datos de aplicación firmados: un servicio puede usar una instancia de EdDSA para firmar un formato definido de mensaje o de token. El destinatario debe comprobar tanto la firma como las afirmaciones específicas de la aplicación.",
					"Integridad del software: un sistema de actualizaciones o de versiones puede usar firmas EdDSA admitidas para asociar artefactos con un editor de confianza. La política de versiones y la protección contra la reversión siguen siendo requisitos separados.",
					"Redes de transacciones: algunos sistemas de activos digitales usan firmas basadas en Ed25519. Sus formatos de clave, representaciones de dirección y semántica de transacción deben evaluarse mediante la especificación real de la red.",
					"Por ejemplo, una persona que desarrolla software firma un manifiesto de versión con Ed25519. Un cliente verifica el manifiesto con una clave pública que ya es de confianza y comprueba el archivo descargado contra la información firmada. La firma aporta una comprobación de integridad y de origen; el cliente sigue necesitando una política sobre qué versiones instalar.",
					"Una revisión de migración debe registrar la instancia y la variante exactas, el método de distribución de claves, el formato del mensaje, las versiones de verificador admitidas y la ruta de recuperación. Esos detalles impiden que el nombre de una familia oculte despliegues incompatibles o incompletos.",
					"Cuando un producto de identidad usa EdDSA, su documentación debe identificar esa función de firma por separado del enrolamiento, los controles biométricos, la presencia en vivo, la autorización y la recuperación de claves. Esas funciones pueden complementar una firma sin ser propiedades de EdDSA.",
				],
			},
		],
		related: [
			"Criptografía de curva elíptica",
			"Firma digital",
			"ECDSA",
			"Clave pública",
			"Función hash",
			"ML-DSA",
			"Criptografía poscuántica",
		],
		references: [
			{
				label: "RFC 8032 — instancias de EdDSA",
				href: "https://www.rfc-editor.org/rfc/rfc8032",
			},
			{ label: "NIST FIPS 186-5 — estándar de firmas" },
			{
				label: "RFC 8709 — Ed25519 en SSH",
				href: "https://www.rfc-editor.org/rfc/rfc8709",
			},
		],
	},
	{
		id: "chacha20-poly1305",
		term: "ChaCha20-Poly1305",
		aliases: [],
		title: "¿Qué es ChaCha20-Poly1305? Cifrado autenticado | HumanAuthn",
		description:
			"Aprenda cómo ChaCha20-Poly1305 combina cifrado y autenticación, dónde se usa y por qué el manejo del nonce y el establecimiento de claves siguen siendo indispensables.",
		topic: "Criptografía y seguridad",
		definition:
			"ChaCha20-Poly1305 es una construcción de cifrado autenticado que combina el cifrado de flujo ChaCha20 con el autenticador Poly1305 para proteger la confidencialidad y detectar una modificación no autorizada.",
		sections: [
			{
				heading: "¿Qué es ChaCha20-Poly1305?",
				paragraphs: [
					"La construcción combinada proporciona cifrado autenticado con datos asociados, a menudo abreviado como AEAD. Cifra un texto en claro y produce una etiqueta de autenticación. También puede autenticar información seleccionada que permanece sin cifrar, como encabezados del protocolo.",
					"ChaCha20 aporta el componente de cifrado. Poly1305 aporta un componente de autenticación de mensajes. Su combinación especificada es la construcción de seguridad; usar solo el nombre de uno de los algoritmos no describe todas las reglas necesarias para proteger un mensaje.",
					"La construcción del IETF definida en el RFC 8439 usa una clave secreta de 256 bits, un nonce de 96 bits y una etiqueta de autenticación de 128 bits. Esas cantidades tienen propósitos distintos. El nonce no es una segunda clave secreta, y la etiqueta no es una firma digital de clave pública.",
					"ChaCha20-Poly1305 es criptografía simétrica. Los extremos autorizados necesitan la capacidad de la clave secreta compartida pertinente. Otro mecanismo debe establecer o distribuir esa clave y, cuando haga falta, autenticar a los participantes antes de intercambiar datos de aplicación.",
				],
			},
			{
				heading: "¿Cómo funciona ChaCha20-Poly1305?",
				steps: [
					"Establecer una clave secreta. El protocolo circundante genera, deriva o distribuye de forma segura la clave necesaria para la conexión o el objeto de datos seleccionado.",
					"Asignar un nonce. La implementación sigue las reglas de la construcción para impedir la reutilización bajo la misma clave. El nonce puede acompañar al texto cifrado.",
					"Cifrar el texto en claro. ChaCha20 genera un flujo de clave a partir de la clave, el nonce y los contadores; la construcción combina ese flujo de clave con el mensaje para crear el texto cifrado.",
					"Autenticar la información protegida. La construcción especificada deriva el material de autenticación de un solo uso y calcula una etiqueta Poly1305 sobre la representación definida de los datos asociados y del texto cifrado.",
					"Enviar o almacenar el resultado. El destinatario recibe el texto cifrado, el nonce o la información necesaria para reconstruirlo, los datos asociados y la etiqueta de autenticación.",
					"Validar antes de aceptar el mensaje. El destinatario comprueba la etiqueta y entrega la información recuperada a la aplicación solo conforme a las reglas de autenticación de la construcción.",
				],
				after: [
					"Reutilizar un nonce bajo una clave puede exponer relaciones entre textos en claro y debilitar la autenticación. Los sistemas necesitan una estrategia de nonce que funcione entre reinicios, emisores en paralelo y copias de seguridad restauradas. Que los valores parezcan aleatorios no justifica incumplir las condiciones de unicidad exigidas.",
					"Los datos asociados se autentican, pero siguen siendo legibles. Incluir un identificador de registro o un contexto de protocolo puede ayudar a impedir que un texto cifrado se acepte en el entorno equivocado, siempre que la aplicación defina y verifique esa asociación de forma coherente.",
					"La etiqueta de autenticación muestra coherencia con la posesión del secreto compartido, conforme a los supuestos de la construcción. No ofrece la misma verificación pública ni la misma separación del firmante que una firma digital. Cualquier participante que posea la clave compartida pertinente puede crear mensajes aceptados.",
					"Las implementaciones deben respetar los límites de volumen de datos y de contador, comparar los resultados de autenticación de forma adecuada y evitar exponer texto en claro no autenticado como entrada de confianza de la aplicación. Un protocolo o una biblioteca revisados deben aportar estos detalles, en lugar de dejar que cada aplicación invente su propia combinación.",
				],
			},
			{
				heading: "¿Por qué importa ChaCha20-Poly1305?",
				paragraphs: [
					"ChaCha20-Poly1305 ofrece a los protocolos de canal seguro una alternativa al cifrado autenticado basado en AES. Las características de su implementación en software lo hacen útil en procesadores diversos, incluidos entornos sin aceleración especializada de AES.",
					"La comparación debe hacerse entre construcciones completas. AES-GCM y ChaCha20-Poly1305 proporcionan AEAD conforme a sus respectivos supuestos y reglas de operación. Una comparación simple entre AES y Poly1305 mezcla tipos distintos de componentes.",
					"Una ruptura específica de RSA no derrota de forma directa a ChaCha20 ni a Poly1305. Sin embargo, recuperar una clave utilizable de tráfico o de datos a través de una capa afectada de establecimiento o de protección de claves puede exponer el contenido protegido sin un ataque separado contra la construcción simétrica.",
					"Esta distinción importa en TLS. Una conexión puede autenticarse con un esquema de clave pública, establecer las claves con otro mecanismo y cifrar los registros con ChaCha20-Poly1305. Conocer solo el cifrado de registros no establece la exposición completa de la conexión.",
					"Del mismo modo, una clave simétrica de 256 bits no hace que todo un servicio sea seguro frente a la computación poscuántica. La migración también debe considerar las operaciones de clave pública, la derivación de claves, el almacenamiento, los extremos y las rutas de recuperación que determinan quién puede obtener el secreto.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Registros de TLS: un conjunto de cifrado de TLS admitido puede usar ChaCha20-Poly1305 después de que el handshake establezca los secretos de tráfico exigidos. La validación del certificado y la seguridad del handshake siguen siendo necesarias.",
					"Protocolos de red protegidos: los protocolos pueden especificar ChaCha20-Poly1305 para confidencialidad e integridad, y definir por su cuenta la autenticación, el establecimiento de claves y el manejo de números de secuencia.",
					"Datos de aplicación cifrados: un formato de aplicación revisado puede usar la construcción para proteger un mensaje y vincular metadatos pertinentes como datos asociados. Debe definir cómo los destinatarios obtienen las claves y reconstruyen los nonces.",
					"Software para dispositivos móviles y portátiles: quienes desarrollan pueden seleccionar una implementación según las plataformas admitidas, la interoperabilidad, las mediciones de rendimiento y las opciones de algoritmo aprobadas por el protocolo.",
					"Por ejemplo, un cliente envía una solicitud protegida con un número de registro vinculado como dato asociado. Un atacante que cambie el número de registro autenticado o el texto cifrado debería provocar un fallo de validación, conforme a los supuestos de la construcción. El servidor sigue necesitando comprobaciones de aplicación para impedir la repetición de una solicitud que, por lo demás, sería válida.",
					"Una revisión de seguridad pregunta, por lo tanto, quién controla la clave, cómo los nonces siguen siendo únicos, qué metadatos se autentican, qué ocurre ante un fallo y dónde queda disponible el texto en claro. Esos detalles operativos determinan si la construcción elegida entrega la protección prevista.",
				],
			},
		],
		related: [
			"Cifrado simétrico",
			"AES",
			"TLS",
			"Secreto hacia adelante",
			"Firma digital",
			"Establecimiento híbrido de claves",
		],
		references: [
			{
				label: "RFC 8439 — ChaCha20 y Poly1305",
				href: "https://www.rfc-editor.org/rfc/rfc8439",
			},
			{
				label: "RFC 8446 — conjuntos de cifrado de TLS",
				href: "https://www.rfc-editor.org/rfc/rfc8446",
			},
			{
				label: "RFC 5116 — interfaz de cifrado autenticado",
				href: "https://www.rfc-editor.org/rfc/rfc5116",
			},
		],
	},
	{
		id: "sha-256",
		term: "SHA-256",
		aliases: [],
		title: "¿Qué es SHA-256? Hash e integridad | HumanAuthn",
		description:
			"Aprenda qué produce SHA-256, cómo el hash respalda la integridad y las firmas, y por qué un hash es distinto del cifrado, de un hash de contraseñas o de una prueba de origen.",
		topic: "Criptografía y seguridad",
		definition:
			"SHA-256 es una función hash criptográfica de la familia SHA-2 que asigna una entrada a un resumen fijo de 256 bits para usos como la comprobación de integridad y otras construcciones criptográficas.",
		sections: [
			{
				heading: "¿Qué es SHA-256?",
				paragraphs: [
					"Una función hash toma bytes de entrada y produce un resumen. SHA-256 produce siempre 256 bits de salida, con independencia de la longitud ordinaria de la entrada. Una representación hexadecimal de ese resumen contiene 64 caracteres, porque cada carácter hexadecimal representa cuatro bits.",
					"SHA-256 está especificado en el Secure Hash Standard, FIPS 180-4. Pertenece a SHA-2, junto con funciones relacionadas que tienen tamaños de salida y características de procesamiento distintos. No debe confundirse con SHA-3, que usa una construcción diferente.",
					"Aplicar un hash no es cifrar. No existe una clave de descifrado de SHA-256 que recupere la entrada original. Los mismos bytes de entrada producen el mismo resumen, lo que hace útil el hash para comparaciones y también permite intentos de adivinación cuando la entrada proviene de un conjunto pequeño o predecible.",
					"Los objetivos de seguridad pertinentes incluyen la resistencia a encontrar una entrada para un resumen especificado, una entrada distinta que coincida con el resumen de una entrada dada, o dos entradas distintas cualesquiera con el mismo resumen. Son problemas distintos, con costos genéricos de ataque distintos.",
				],
			},
			{
				heading: "¿Cómo funciona SHA-256?",
				steps: [
					"Definir los bytes de entrada. Una aplicación decide exactamente qué representación se va a procesar con el hash. Las diferencias de codificación, de espacios o de serialización cambian la entrada.",
					"Aplicar el relleno especificado. SHA-256 agrega relleno e información sobre la longitud del mensaje para que la entrada pueda procesarse en su estructura de bloques definida.",
					"Procesar los bloques del mensaje. El algoritmo actualiza un estado interno mediante una secuencia fija de operaciones que usa el bloque actual y valores derivados de él.",
					"Producir el resumen. Después de procesar todos los bloques, el estado resultante aporta la salida fija de 256 bits.",
					"Usar el resumen dentro de la aplicación. Un sistema puede compararlo con un valor esperado de confianza o incorporarlo a una construcción especificada de firma, autenticación o derivación de claves.",
				],
				after: [
					"Un cambio pequeño en la entrada produce, normalmente, un resumen de aspecto muy distinto. Ese comportamiento ayuda a hacer evidentes las modificaciones accidentales, pero la apariencia, por sí sola, no es una prueba de seguridad. Las implementaciones deben probarse con vectores autorizados y usarse dentro de la construcción correcta.",
					"Un resumen sin clave no demuestra quién creó un mensaje. Un atacante que pueda reemplazar tanto un archivo descargado como su resumen anunciado puede hacer que ambos coincidan. El resumen esperado necesita, por lo tanto, una vía de distribución de confianza cuando importa la autenticidad.",
					"Las aplicaciones no deberían inventar un esquema de autenticación de mensajes adjuntando de forma informal un secreto a la entrada de un hash. Una construcción especificada, como HMAC, define cómo se usa una función hash con una clave secreta. Del mismo modo, los estándares de firma y de derivación definen sus propios requisitos de procesamiento.",
					"Para un hash ideal de 256 bits, la búsqueda genérica clásica de colisiones tiene una escala distinta de la búsqueda de preimágenes: factores de trabajo de aproximadamente 128 bits y 256 bits, respectivamente. Son comparaciones basadas en un modelo, no garantías de que todo sistema que contiene SHA-256 tenga esa fortaleza de seguridad global.",
				],
			},
			{
				heading: "¿Por qué importa SHA-256?",
				paragraphs: [
					"El hash permite a los sistemas trabajar con representaciones compactas de los datos al comprobar la integridad, definir identificadores o construir firmas. Su utilidad depende de preservar la conexión entre el resumen y los datos o el contexto exactos que la aplicación pretende proteger.",
					"Un esquema de firma puede procesar un mensaje mediante una función hash antes de firmar su representación definida. Si el algoritmo de firma queda comprometido, la seguridad continua del hash no impide que un atacante produzca firmas aceptadas con la capacidad de firma recuperada.",
					"Una ruptura específica de RSA no rompe, por lo tanto, de forma directa SHA-256. Sí puede derrotar un sistema de firmas basado en RSA que use SHA-256. El hash y el algoritmo de firma protegen partes distintas de esa construcción.",
					"SHA-256 tampoco debe describirse, por sí solo, como un sistema adecuado de almacenamiento de contraseñas. Las contraseñas suelen ser adivinables, y un hash rápido hace eficientes los intentos repetidos. El almacenamiento de contraseñas necesita una construcción de hash o de derivación de contraseñas diseñada para ese fin, con sal y con parámetros de costo adecuados.",
					"El análisis cuántico difiere entre el hash y la factorización de clave pública o los logaritmos discretos. Una afirmación de que RSA se vuelve vulnerable no debe extenderse de forma automática a todo mecanismo basado en hash. Cada construcción y cada objetivo de seguridad exigen su propia evaluación.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Integridad de archivos: un destinatario calcula el resumen de un archivo y lo compara con un valor esperado obtenido por un canal de confianza. Una coincidencia respalda la comprobación de integridad prevista, conforme a los supuestos del hash.",
					"Firmas digitales: un esquema de firma especificado puede usar SHA-256 como parte del procesamiento del mensaje. Quien verifica debe validar el esquema completo y la relación de confianza, en lugar de comprobar solo que un resumen coincide.",
					"Autenticación de mensajes: HMAC-SHA-256 combina SHA-256 con un secreto compartido conforme a una construcción definida. Es distinto de publicar un resumen SHA-256 ordinario junto al mensaje.",
					"Derivación de claves: construcciones como HKDF pueden usar HMAC con SHA-256 para derivar material de claves específico de un propósito. Exigen los supuestos de entrada correctos y la vinculación del contexto.",
					"Por ejemplo, un proveedor firma un manifiesto que contiene el resumen SHA-256 de un paquete de software. El cliente verifica la firma del manifiesto con una clave de editor de confianza, luego calcula el hash del paquete descargado y compara el resumen. El hash comprueba el artefacto contra la información firmada; la firma establece la comprobación de origen prevista, basada en la clave.",
					"Si la clave de firma del editor se vuelve recuperable, el atacante puede firmar un manifiesto distinto que contenga un resumen perfectamente válido de software malicioso. En ese escenario, SHA-256 no ha fallado; ha fallado la confianza asociada a la firma.",
					"Una revisión útil identifica la función del resumen, su valor de referencia de confianza, la codificación del mensaje y la construcción circundante. Eso hace que la afirmación de integridad sea lo bastante específica para evaluarla.",
				],
			},
		],
		related: [
			"Función hash",
			"Firma digital",
			"Criptografía de clave pública",
			"Cifrado RSA",
			"Cifrado simétrico",
			"SLH-DSA",
			"Criptoanálisis",
		],
		references: [
			{ label: "NIST FIPS 180-4 — hashes seguros" },
			{ label: "RFC 2104 — HMAC", href: "https://www.rfc-editor.org/rfc/rfc2104" },
			{ label: "RFC 5869 — HKDF", href: "https://www.rfc-editor.org/rfc/rfc5869" },
			{ label: "NIST SP 800-63B-4 — verificadores de contraseñas" },
		],
	},
	{
		id: "key-encapsulation-mechanism",
		term: "Mecanismo de encapsulación de claves",
		aliases: ["KEM", "Key Encapsulation Mechanism (KEM)", "Key Encapsulation Mechanism"],
		title: "¿Qué es un mecanismo de encapsulación de claves? | HumanAuthn",
		description:
			"Comprenda cómo un mecanismo de encapsulación de claves establece un secreto compartido mediante la generación de claves, la encapsulación y la desencapsulación, y en qué se diferencia del cifrado y de las firmas.",
		topic: "Criptografía y seguridad",
		definition:
			"Un mecanismo de encapsulación de claves es un conjunto de algoritmos que permite a las partes establecer material secreto compartido mediante una clave pública de encapsulación, un texto cifrado de encapsulación y una clave privada de desencapsulación.",
		sections: [
			{
				heading: "¿Qué es un mecanismo de encapsulación de claves?",
				paragraphs: [
					"Un mecanismo de encapsulación de claves aporta un componente para establecer material secreto por un canal público. Una parte crea un par de claves y distribuye la clave pública de encapsulación. Otra parte usa esa clave pública para producir un secreto compartido y un texto cifrado que permite al dueño de la clave obtener el secreto correspondiente.",
					"El texto cifrado no es un documento de aplicación cifrado para leerse más adelante. Es un resultado del proceso de encapsulación. Un sistema de cifrado completo puede usar claves derivadas del secreto compartido para proteger el archivo, el mensaje o los registros de red reales.",
					"La interfaz genérica tiene tres operaciones: generación de claves, encapsulación y desencapsulación. Los mecanismos particulares difieren en sus supuestos matemáticos, formatos, tamaños, propiedades de seguridad y requisitos para manejar entradas no válidas.",
					"Un mecanismo de encapsulación de claves no significa, de forma automática, poscuántico. Puede construirse con técnicas tradicionales de clave pública o con construcciones poscuánticas. ML-KEM es un mecanismo de encapsulación de claves poscuántico estandarizado y específico; la interfaz más amplia no determina, por sí sola, la resistencia cuántica.",
				],
			},
			{
				heading: "¿Cómo funciona un mecanismo de encapsulación de claves?",
				steps: [
					"Generar un par de claves. La parte receptora crea una clave pública de encapsulación y una clave privada de desencapsulación conforme al mecanismo seleccionado.",
					"Distribuir la clave pública mediante el protocolo. La parte que encapsula debe obtener la clave prevista y cualquier información de autenticación pertinente.",
					"Encapsular. Con la clave pública y las entradas que exige el mecanismo, el emisor obtiene material secreto compartido y un texto cifrado de encapsulación.",
					"Transmitir el texto cifrado. Puede viajar por un canal público, sujeto a los requisitos del protocolo circundante en cuanto a integridad, contexto y autenticación.",
					"Desencapsular. El destinatario procesa el texto cifrado con su clave privada de desencapsulación para obtener el material secreto correspondiente, conforme a las reglas del mecanismo.",
					"Derivar y usar claves de aplicación. El protocolo aplica un proceso de derivación adecuado y usa las claves resultantes para el cifrado u otras funciones previstas.",
				],
				after: [
					"La encapsulación, en general, crea material secreto nuevo en lugar de aceptar un mensaje arbitrario elegido por la aplicación para cifrarlo. Es una diferencia importante respecto de una interfaz genérica de cifrado de clave pública, aunque los mecanismos estén estrechamente relacionados en muchos diseños.",
					"El manejo correcto de textos cifrados mal formados forma parte de la construcción. Las implementaciones deben seguir las comprobaciones y el comportamiento ante fallos especificados, y evitar fugas adicionales de información mediante el tiempo o respuestas distinguibles. Las aplicaciones no deberían reemplazar estas reglas por un manejo informal de errores.",
					"El mecanismo, por sí solo, no autentica al emisor ni establece que la clave pública del destinatario pertenezca al servicio previsto. Un atacante que sustituya una clave pública puede redirigir el establecimiento hacia sí mismo, a menos que el protocolo aporte la vinculación de autenticación exigida.",
					"El tiempo de vida de las claves también afecta la seguridad. Una clave de desencapsulación de larga vida y una efímera tienen consecuencias de compromiso distintas. El secreto hacia adelante debe establecerlo el protocolo completo y su comportamiento de borrado, no inferirse solo por la presencia de un mecanismo de encapsulación de claves.",
				],
			},
			{
				heading: "¿Por qué importa un mecanismo de encapsulación de claves?",
				paragraphs: [
					"La interfaz separa el establecimiento de un secreto pequeño de la protección eficiente de grandes volúmenes de datos. Ofrece a quienes diseñan protocolos una forma estructurada de combinar el establecimiento de clave pública con el cifrado simétrico y la derivación de claves.",
					"Esa separación ayuda a explicar tanto la migración como el compromiso. Si un atacante puede recuperar el secreto establecido pertinente mediante un mecanismo vulnerable, puede derivar la clave de datos sin romper el cifrado simétrico usado para el archivo o la sesión.",
					"Para la planificación poscuántica, identificar el mecanismo real y el conjunto de parámetros importa más que identificar solo la interfaz. Un mecanismo convencional puede conservar un supuesto vulnerable a la computación cuántica, mientras un mecanismo poscuántico integrado de forma adecuada responde a una capacidad distinta del atacante.",
					"Estos mecanismos también ayudan a precisar el establecimiento híbrido de claves. Un protocolo puede combinar contribuciones secretas de mecanismos distintos mediante una construcción diseñada para ese fin. Su seguridad depende del combinador y del contexto del protocolo, no solo de la cantidad de algoritmos enumerados.",
					"La autenticación, la autorización y la recuperación siguen siendo responsabilidades separadas. Establecer material secreto coincidente no demuestra una identidad humana, no otorga permisos de aplicación ni determina quién puede recuperar más adelante una clave de respaldo. Esas operaciones deben incluirse en la revisión del sistema.",
					"El RFC 9180 especifica HPKE. En esa especificación, híbrido significa un mecanismo de encapsulación de claves combinado con cifrado simétrico. Eso es distinto del establecimiento híbrido de claves, que combina contribuciones tradicionales y poscuánticas de establecimiento de claves.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Canales seguros: un protocolo usa una contribución de este mecanismo para establecer secretos a partir de los cuales deriva claves de tráfico. El protocolo define por separado cómo se autentican los pares y cómo se confirma el handshake.",
					"Objetos cifrados: un sistema establece material secreto para un destinatario, deriva una clave de protección del contenido y cifra los datos de aplicación conforme a una construcción simétrica especificada.",
					"Migración híbrida: un despliegue combina una contribución tradicional de establecimiento de claves con una contribución de un mecanismo de encapsulación de claves poscuántico. Debe probar tanto la interoperabilidad como la seguridad de la negociación y del retroceso.",
					"Interfaces criptográficas: una biblioteca expone la generación de claves, la encapsulación y la desencapsulación como operaciones distintas. Quienes las llaman deben seguir, aun así, los requisitos de parámetros y de manejo de claves del mecanismo.",
					"Por ejemplo, un cliente obtiene una clave de encapsulación autenticada del servidor, encapsula un secreto y envía el texto cifrado resultante. El servidor desencapsula, y el protocolo deriva las claves de aplicación adecuadas. El texto cifrado cruza la red; el secreto compartido no se transmite como una clave en texto en claro.",
					"Si el cliente acepta una clave pública sustituida por un atacante, un cálculo correcto de encapsulación establecerá un secreto con el destinatario equivocado. Este ejemplo muestra por qué la corrección matemática y la autenticación del par deben evaluarse juntas.",
					"Un inventario debe registrar, por lo tanto, el mecanismo, el conjunto de parámetros, la ruta de confianza de la clave pública, el tiempo de vida de la clave privada, las reglas de derivación, el manejo del texto cifrado y el perfil de protocolo admitido. Esos detalles determinan qué exige realmente un reemplazo futuro de algoritmos.",
				],
			},
		],
		related: [
			"ML-KEM",
			"Establecimiento híbrido de claves",
			"Criptografía poscuántica",
			"Cifrado simétrico",
			"Criptografía de clave pública",
			"Secreto hacia adelante",
			"Criptoagilidad",
		],
		references: [
			{ label: "NIST SP 800-227 — recomendaciones sobre mecanismos de encapsulación de claves" },
			{ label: "NIST FIPS 203 — interfaz del mecanismo de encapsulación de claves" },
			{ label: "RFC 9180 — HPKE", href: "https://www.rfc-editor.org/rfc/rfc9180" },
		],
	},
	{
		id: "ml-dsa",
		term: "ML-DSA",
		aliases: ["Module-Lattice-Based Digital Signature Algorithm"],
		title: "¿Qué es ML-DSA? Firmas poscuánticas | HumanAuthn",
		description:
			"Aprenda cómo ML-DSA crea firmas digitales poscuánticas, en qué se diferencian sus conjuntos de parámetros y qué necesitan los firmantes y quienes verifican para una migración completa.",
		topic: "Criptografía y seguridad",
		definition:
			"ML-DSA es el algoritmo de firma digital basado en retículos de módulos, estandarizado en NIST FIPS 204, para firmas diseñadas para resistir los ataques clásicos y cuánticos conocidos.",
		sections: [
			{
				heading: "¿Qué es ML-DSA?",
				paragraphs: [
					"ML-DSA es un esquema de firma de clave pública. Un firmante usa una clave privada para firmar un mensaje, y quien verifica usa la clave pública correspondiente para comprobar esa firma. El resultado respalda comprobaciones de integridad y de origen basadas en la clave, conforme a los supuestos del esquema.",
					"La construcción deriva de la propuesta CRYSTALS-Dilithium presentada al proceso de estandarización poscuántica del NIST. Las implementaciones deben seguir la especificación final de ML-DSA y las actualizaciones aplicables, en lugar de tratar toda implementación anterior de Dilithium como idéntica.",
					"FIPS 204 especifica ML-DSA-44, ML-DSA-65 y ML-DSA-87. Los nombres identifican conjuntos de parámetros con distintas compensaciones de seguridad y de rendimiento. No describen la cantidad de bits de una clave simétrica ni una puntuación universal de seguridad de un producto.",
					"ML-DSA firma información; no cifra la información ni establece un secreto de tráfico compartido. ML-KEM cumple una función distinta. Un sistema puede necesitar tanto un mecanismo de firma poscuántico como un mecanismo separado de establecimiento de claves poscuántico.",
				],
			},
			{
				heading: "¿Cómo funciona ML-DSA?",
				steps: [
					"Elegir un conjunto de parámetros y un perfil de protocolo. El sistema especifica el algoritmo admitido, el formato de la firma, la representación del mensaje y cualquier contexto exigido.",
					"Generar el par de claves de firma. La clave privada se protege, mientras la clave pública se distribuye mediante un proceso de confianza de enrolamiento, de certificado o de configuración de la aplicación.",
					"Preparar el mensaje conforme a la variante seleccionada. La implementación sigue las reglas de procesamiento del mensaje y de contexto del estándar, en lugar de sustituirlas por un paso informal de preprocesamiento.",
					"Generar una firma. El firmante ejecuta el algoritmo de firma basado en retículos con el material privado y las entradas de firma exigidas.",
					"Verificar la firma. El destinatario procesa la clave pública, el mensaje, la firma y el contexto conforme a las reglas de validación definidas.",
					"Aplicar la política de confianza y de autorización. La aplicación comprueba si este firmante se acepta para esta operación, esta audiencia, este momento y este tipo de mensaje.",
				],
				after: [
					"El estándar admite un comportamiento de firma especificado, incluida la firma con aleatoriedad adicional (hedged) y una opción determinista. Cualquiera de los dos enfoques exige una implementación correcta y la protección del material secreto. Una afirmación sobre el manejo de la aleatoriedad debe identificar el modo realmente desplegado.",
					"La seguridad de ML-DSA está conectada con problemas de retículos de módulos, no con la factorización RSA ni con los logaritmos discretos de curva elíptica. Esa base matemática distinta es la razón por la que pertenece a una migración de firmas poscuánticas, y no solo el uso de un formato de clave nuevo.",
					"La construcción incluye requisitos detallados de validación y de muestreo interno. El comportamiento temporal, el manejo de fallos y el almacenamiento de la clave secreta siguen siendo preocupaciones de seguridad. La estandarización no hace que toda versión de biblioteca o toda implementación en un dispositivo sea igualmente confiable.",
					"Las representaciones de la firma y de la clave pueden ser más grandes que las alternativas clásicas habituales. Los sistemas deben probar el procesamiento de certificados, los límites de los tokens, los mensajes de red, las interfaces de hardware, el almacenamiento y el rendimiento de la verificación. La interoperabilidad forma parte del despliegue, no es un asunto posterior.",
				],
			},
			{
				heading: "¿Por qué importa ML-DSA?",
				paragraphs: [
					"Un ataque práctico contra claves de firma aceptadas puede debilitar actualizaciones de software, aserciones de autenticación, certificados o transacciones. ML-DSA aporta una alternativa estandarizada, diseñada para un modelo de amenazas que incluye atacantes cuánticos con capacidad suficiente.",
					"Reemplazar las firmas exige más que actualizar al firmante. Cada verificador pertinente debe reconocer el algoritmo, entender la representación, obtener la clave pública correcta y aplicar una política de confianza adecuada. Un verificador que no lo admita puede impedir por completo que un despliegue funcione.",
					"Un sistema de transición puede seguir aceptando firmas anteriores junto con las nuevas. Esa política necesita un análisis cuidadoso: aceptar cualquiera de las dos firmas puede conservar una vía del atacante a través de la opción más débil. Exigir varias firmas es una construcción distinta, con sus propios requisitos.",
					"Las firmas poscuánticas no impiden todas las formas de suplantación. Las sesiones robadas, los extremos comprometidos, las claves enroladas de forma maliciosa o una autorización incorrecta pueden eludir la propiedad que aporta el algoritmo de firma.",
					"En los productos de identidad, la distinción entre una persona y una clave de firma sigue siendo indispensable. Una firma ML-DSA válida puede respaldar una declaración basada en la clave, mientras el enrolamiento, la presencia en vivo, la recuperación y la intención de la transacción exigen controles adicionales.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Distribución de software: un editor puede migrar la firma de versiones a un ecosistema que admita ML-DSA. Los clientes deben recibir claves de verificación de confianza y software de actualización compatible antes de depender de las firmas nuevas.",
					"Aserciones de aplicación: un formato admitido de mensaje o de token puede usar firmas ML-DSA. El destinatario sigue validando el emisor, el destinatario, el vencimiento y la autorización conforme a las reglas de la aplicación.",
					"Sistemas de certificados: una infraestructura de clave pública puede introducir perfiles de firma poscuántica admitidos. La emisión de certificados, la validación de la ruta, los almacenes de confianza y los dispositivos dependientes deben coordinarse.",
					"Registros firmados de larga vida: las organizaciones pueden evaluar cómo se validarán las firmas a lo largo del tiempo, incluidos sellos de tiempo de confianza, la preservación de evidencia y la política futura de verificación. Un algoritmo de firma nuevo, por sí solo, no define el efecto jurídico.",
					"Por ejemplo, un servicio firma aserciones de cuenta con ML-DSA, pero un socio sigue aceptando una aserción anterior firmada con RSA desde la misma ruta de confianza. La revisión de la migración debe examinar ambas rutas aceptadas, en lugar de dar por completa la integración porque cambió una ruta.",
					"Otra organización puede actualizar todos los firmantes de la aplicación y descubrir que un dispositivo integrado no puede analizar el formato de firma más grande. Esa brecha de compatibilidad se convierte en una dependencia de despliegue que exige una resolución explícita.",
					"Un registro de implementación debe identificar el conjunto de parámetros, la variante de firma, el contexto del mensaje, la ruta de la clave pública de confianza, las reglas de retroceso aceptadas y las versiones de los verificadores. Esos detalles hacen clara la cobertura de la migración y los riesgos que quedan.",
				],
			},
		],
		related: [
			"Firma digital",
			"Criptografía poscuántica",
			"SLH-DSA",
			"ML-KEM",
			"Infraestructura de clave pública",
			"Criptoagilidad",
			"Autenticación y autorización",
		],
		references: [
			{ label: "NIST FIPS 204 — ML-DSA" },
			{ label: "NIST IR 8547 — transición de firmas" },
			{ label: "NIST — guía de criptoagilidad" },
		],
	},
	{
		id: "slh-dsa",
		term: "SLH-DSA",
		aliases: ["Stateless Hash-Based Digital Signature Algorithm"],
		title: "¿Qué es SLH-DSA? Firmas basadas en hash | HumanAuthn",
		description:
			"Comprenda SLH-DSA, el estándar de firmas sin estado basado en hash del NIST, sus supuestos distintos de los de los esquemas de retículos y las compensaciones del despliegue.",
		topic: "Criptografía y seguridad",
		definition:
			"SLH-DSA es el algoritmo de firma digital sin estado basado en hash, estandarizado en NIST FIPS 205, que usa una construcción basada en hash diseñada para resistir los ataques clásicos y cuánticos conocidos.",
		sections: [
			{
				heading: "¿Qué es SLH-DSA?",
				paragraphs: [
					"SLH-DSA es un esquema de firma de clave pública derivado de SPHINCS+. Permite a quien posee una clave privada firmar información y al destinatario comprobar la firma con la clave pública correspondiente. Aporta una comprobación de integridad y de origen basada en la clave, no cifrado.",
					"Su construcción usa funciones hash criptográficas como componentes principales. Eso le da una base de supuestos distinta de la de los esquemas de retículos de módulos, como ML-DSA. La distinción puede importar cuando una organización evalúa la diversidad de algoritmos y las dependencias criptográficas a largo plazo.",
					"Sin estado significa que el firmante no necesita mantener el contador persistente de uso de firmas que exigen ciertos esquemas de firma basados en hash con estado. No significa que el sistema carezca de clave privada, de estado operativo o de la responsabilidad de gestionar las claves de forma segura.",
					"FIPS 205 define varios conjuntos de parámetros que usan construcciones basadas en SHA-2 o en SHAKE, y distintas elecciones de seguridad y de rendimiento. Las variantes s y f reflejan compensaciones distintas de tamaño de firma y de velocidad de firma. Un despliegue debe seleccionar un conjunto de parámetros completo.",
				],
			},
			{
				heading: "¿Cómo funciona SLH-DSA?",
				steps: [
					"Seleccionar el conjunto de parámetros admitido. La aplicación identifica la construcción basada en hash y las características de seguridad, de tamaño de firma y de rendimiento que necesita.",
					"Generar material privado y una clave pública de verificación. La implementación crea los valores secretos que exige la construcción y protege la clave privada resultante.",
					"Preparar el mensaje y el contexto. El firmante sigue las reglas de la variante seleccionada para el procesamiento del mensaje, la vinculación del contexto y las entradas de firma exigidas.",
					"Construir la firma mediante la estructura basada en hash especificada. La construcción combina firmas de componentes e información de autenticación para que quien verifica pueda conectar el mensaje firmado con la clave pública de verificación.",
					"Verificar la estructura y la vinculación del mensaje. El destinatario procesa la firma conforme al conjunto de parámetros exacto y confirma la coherencia con la clave pública de confianza.",
					"Aplicar la política de la aplicación. El sistema comprueba si el firmante está autorizado para la operación prevista y si la información firmada está vigente y es aceptable.",
				],
				after: [
					"SLH-DSA combina componentes basados en hash diseñados con cuidado, en lugar de firmar simplemente con un resumen ordinario de archivo. Calcular el hash de un mensaje con SHA-256 no lo convierte en una firma SLH-DSA ni aporta, por sí solo, autenticación de clave pública.",
					"El diseño sin estado maneja el uso de los componentes mediante su construcción especificada, en lugar de exigir un contador de firmas de un solo uso mantenido por la aplicación. Las aplicaciones deben, aun así, usar el algoritmo de forma correcta y proteger el material privado frente a la copia, la divulgación, los fallos de implementación y la firma no autorizada.",
					"La aleatoriedad y el manejo del mensaje siguen formando parte del estándar. Quienes implementan deben usar implementaciones revisadas y seguir el modo y la variante de firma aplicables. La palabra sin estado nunca debe usarse como atajo para ignorar estos requisitos.",
					"Sus tamaños de firma y sus características de rendimiento difieren de los de las firmas clásicas y de los de ML-DSA. La pregunta pertinente es si el ecosistema completo de verificación puede manejar el perfil elegido con el volumen de mensajes y la latencia esperados.",
				],
			},
			{
				heading: "¿Por qué importa SLH-DSA?",
				paragraphs: [
					"SLH-DSA ofrece a los programas de migración poscuántica una opción estandarizada de firma basada en hash. Su base matemática distinta puede ser útil al evaluar la dependencia de una sola familia de supuestos de clave pública.",
					"Las compensaciones deben evaluarse con honestidad. Firmas más grandes o costos de firma distintos pueden afectar certificados, paquetes de actualización, enlaces de comunicación, dispositivos limitados y almacenamiento. Son consideraciones prácticas de ingeniería, no una prueba de que una familia sea universalmente superior.",
					"El mecanismo de firma no establece la confidencialidad de un canal cifrado. Un servicio que usa SLH-DSA para autenticación puede seguir necesitando un mecanismo adecuado de establecimiento de claves poscuántico para hacer frente al descifrado futuro del tráfico capturado.",
					"Tampoco establece todos los sentidos de la autenticidad. Una firma válida vincula información con una clave aceptada, conforme a los supuestos del esquema. Vincular esa clave con un editor, una institución, un dispositivo o una persona exige enrolamiento y una política de confianza.",
					"La diversidad de algoritmos es útil solo cuando las implementaciones y las operaciones son sólidas. Un servicio de firma comprometido o una política incorrecta del verificador pueden anular el límite de confianza previsto sin un ataque matemático contra SLH-DSA.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Software y firmware: un ecosistema admitido puede usar SLH-DSA para verificar las firmas de versión de un editor. La capacidad del dispositivo, los formatos de actualización, el enrolamiento de claves y la política de reversión necesitan pruebas explícitas.",
					"Información firmada de larga vida: una organización puede evaluar firmas basadas en hash para registros cuyos requisitos de verificación se extienden durante muchos años, junto con la preservación de evidencia y la política de validación.",
					"Diversidad criptográfica: un programa de migración puede comparar SLH-DSA y ML-DSA como opciones de firma estandarizadas y distintas. Sus algoritmos, formatos de clave, rendimiento y perfiles admitidos deben evaluarse por separado.",
					"Verificación sin conexión: un verificador que tenga la clave pública de confianza puede comprobar una firma admitida sin contactar al firmante en cada operación. Cómo obtiene la información vigente de confianza o de revocación es una pregunta separada.",
					"Por ejemplo, un fabricante evalúa una firma basada en hash para actualizaciones de firmware instaladas en equipos con una vida de servicio larga. Mide el tamaño del paquete, el tiempo de verificación, los requisitos de memoria y el proceso para reemplazar las claves de editor de confianza.",
					"Si una ruta de verificación RSA anterior sigue aceptándose sin restricciones adecuadas, la opción de firma nueva no cierra necesariamente esa ruta anterior. La migración debe atender la política completa de aceptación del verificador.",
					"Un registro de despliegue útil indica, por lo tanto, el conjunto exacto de parámetros de SLH-DSA, el modo de firma, la distribución de la clave de confianza, el formato del mensaje, la compatibilidad de los verificadores y las reglas de aceptación heredadas. Ese registro define el alcance real de la afirmación de firma poscuántica.",
					"En la autenticación centrada en la persona, SLH-DSA puede proteger una declaración firmada dentro de un sistema más amplio. El sistema sigue necesitando evidencia separada de presencia humana, aseguramiento de la identidad, autorización y seguridad de la recuperación.",
				],
			},
		],
		related: [
			"Criptografía poscuántica",
			"Firma digital",
			"Función hash",
			"SHA-256",
			"ML-DSA",
			"Infraestructura de clave pública",
			"Criptoagilidad",
		],
		references: [
			{ label: "NIST FIPS 205 — SLH-DSA" },
			{ label: "NIST IR 8547 — migración" },
			{ label: "NIST FIPS 204 — familia alternativa de firmas" },
		],
	},
	{
		id: "crypto-agility",
		term: "Criptoagilidad",
		aliases: ["Crypto Agility"],
		title: "¿Qué es la criptoagilidad? Migración criptográfica | HumanAuthn",
		description:
			"Aprenda cómo la criptoagilidad ayuda a las organizaciones a reemplazar algoritmos, claves y protocolos criptográficos, y al mismo tiempo a gestionar dependencias, compatibilidad y retroceso.",
		topic: "Criptografía y seguridad",
		definition:
			"La criptoagilidad es la capacidad de reemplazar y adaptar algoritmos criptográficos y componentes relacionados en los sistemas, y al mismo tiempo conservar la seguridad y el comportamiento operativo exigidos.",
		sections: [
			{
				heading: "¿Qué es la criptoagilidad?",
				paragraphs: [
					"La criptografía cambia por ataques nuevos, estándares revisados, defectos de implementación y requisitos de seguridad que cambian. La criptoagilidad describe la capacidad de responder a esos cambios mediante procesos de reemplazo diseñados y probados.",
					"La capacidad va más allá de elegir un algoritmo de un menú. Un reemplazo puede afectar claves, certificados, protocolos, módulos de hardware, formatos de datos, bibliotecas, software de verificación, socios e información almacenada. Toda dependencia pertinente tiene que participar en la transición.",
					"La agilidad también incluye la gobernanza: saber quién es responsable de una dependencia criptográfica, qué protege, cómo se aprueba un reemplazo y cómo la organización confirma que una ruta vulnerable anterior ya no se acepta.",
					"Es una propiedad del sistema y de la organización, no un cifrado nuevo. Un producto puede admitir varios algoritmos y, aun así, ser difícil de migrar si sus formatos, dispositivos, contratos o procesos de recuperación dependen de una elección específica.",
				],
			},
			{
				heading: "¿Cómo funciona la criptoagilidad?",
				steps: [
					"Descubrir las dependencias criptográficas. Inventariar algoritmos, parámetros, claves, certificados, bibliotecas, hardware, formatos de datos y servicios externos, incluidas las rutas menos visibles de recuperación y de copia de seguridad.",
					"Conectar cada dependencia con su propósito. Registrar si protege la confidencialidad, autentica un servicio, verifica software, firma aserciones o realiza otra operación.",
					"Establecer límites de reemplazo. Usar interfaces adecuadas y formatos con versión para que las implementaciones puedan cambiar sin alterar en silencio el significado de seguridad de un mensaje o de una credencial.",
					"Probar la migración completa. Comprobar clientes, servidores, firmantes, verificadores, dispositivos, herramientas de gestión y socios frente a tráfico y condiciones de fallo realistas.",
					"Controlar la transición. Desplegar los cambios compatibles en un orden deliberado, vigilar los fallos y hacer explícita y limitada en el tiempo cualquier aceptación temporal de un mecanismo heredado, cuando sea necesaria.",
					"Retirar la dependencia antigua y verificar la cobertura. Reemplazar las claves y los ajustes de confianza afectados, atender el material almacenado cuando sea factible y confirmar que ya no se depende de las rutas vulnerables.",
				],
				after: [
					"La negociación exige cuidado. Permitir que los pares elijan entre muchos algoritmos no basta si un atacante puede forzar la selección de una opción obsoleta. Los protocolos necesitan una protección adecuada contra la degradación y una política clara sobre qué mecanismos siguen siendo aceptables.",
					"La reversión también necesita una política de seguridad. Los equipos operativos pueden necesitar una forma de recuperarse de fallos de despliegue, pero restaurar un mecanismo criptográficamente roto puede reintroducir la exposición original. El plan de retroceso debe reflejar el modelo de amenazas del incidente.",
					"Las pruebas deben incluir cambios realistas de tamaño y de rendimiento. Una firma nueva puede afectar límites de tokens o formatos de firmware; un intercambio de claves nuevo puede afectar el tamaño del handshake o las interfaces de hardware. Esas consecuencias deben descubrirse antes de un reemplazo de emergencia.",
					"Los inventarios necesitan mantenimiento. Una hoja de cálculo estática que omite servicios, dependencias y responsables nuevos pierde valor con rapidez. La agilidad depende de la capacidad de convertir la evidencia actual en una decisión de despliegue confiable.",
				],
			},
			{
				heading: "¿Por qué importa la criptoagilidad?",
				paragraphs: [
					"Una ruptura criptográfica grave se convierte en un problema operativo en cuanto los sistemas necesitan cambiar. Las organizaciones con inventarios incompletos pueden reemplazar un certificado visible y omitir tokens firmados, exportaciones cifradas, API de socios o dispositivos integrados que usan el mecanismo afectado.",
					"Ante un incidente de RSA-2048, reemplazar una clave por otra clave RSA-2048 vulnerable no resuelve una ruptura general de esa elección de parámetros. La organización debe entender si el remedio cambia el supuesto pertinente, el parámetro, la implementación o la ruta de confianza.",
					"La migración poscuántica hace especialmente visibles estas dependencias. Mover el establecimiento de claves y mover las firmas son tareas separadas, y ninguna reprotege de forma automática el material cifrado que un adversario ya copió.",
					"La agilidad puede reducir la interrupción al preparar capacidades de reemplazo antes de una crisis. No puede prometer una transición sin costo ni hacer recuperable todo objeto almacenado. El tiempo de vida de los datos, el tiempo de vida de los dispositivos y las restricciones de los proveedores siguen determinando lo que es factible.",
					"En los sistemas de autenticación, la agilidad criptográfica complementa el aseguramiento del enrolamiento, la verificación de la persona, la autorización y el diseño de la recuperación. No los reemplaza. Un sistema necesita preservar esas propiedades de seguridad mientras cambian los componentes criptográficos subyacentes.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Reemplazo de certificados: una organización identifica las autoridades afectadas, los certificados de entidad final, los almacenes de confianza, los clientes y los procesos de renovación antes de cambiar el algoritmo o la política de claves de un certificado.",
					"Aserciones firmadas: una integración de identidad coordina claves de firma nuevas, identificadores de algoritmo, la distribución de la clave de confianza, el soporte de los verificadores y el retiro de las firmas anteriores aceptadas.",
					"Almacenamiento cifrado: un servicio sigue las claves de contenido y sus capas de protección para poder actualizar la envoltura del destinatario o de la recuperación sin confundir ese cambio con el cifrado de volumen.",
					"Actualizaciones de software: un proveedor diseña un proceso admitido para cambiar las claves de editor de confianza y los algoritmos de firma en toda la población de dispositivos instalados.",
					"Por ejemplo, un banco cambia el certificado TLS de su API mientras un socio de pagos sigue exigiendo un formato anterior de firma de aplicación. Un plan de migración completo trata esas dependencias como separadas, asigna responsables y prueba la ruta nueva de verificación del socio.",
					"Otra organización descubre que su archivo de recuperación usa un mecanismo de clave pública retirado, aunque su servicio activo ya migró. La ruta de recuperación sigue formando parte del límite de seguridad y debe rastrearse de forma explícita.",
					"Un registro práctico de evidencia incluye, para cada componente, al responsable, el propósito, los algoritmos aceptados, el tiempo de vida de los datos, el procedimiento de reemplazo, los resultados de compatibilidad y el estado de retiro. Eso hace medible el avance sin reducirlo a un conteo de algoritmos instalados.",
					"La criptoagilidad se demuestra cuando la organización puede llevar a cabo y verificar la transición en condiciones realistas. La documentación, las interfaces y las opciones de configuración respaldan esa capacidad, pero no la establecen por sí solas.",
				],
			},
		],
		related: [
			"Criptografía poscuántica",
			"Infraestructura de clave pública",
			"Establecimiento híbrido de claves",
			"RSA-2048",
			"ML-KEM",
			"ML-DSA",
			"Recuperación de cuenta",
		],
		references: [
			{ label: "NIST CSWP 39upd1 — criptoagilidad" },
			{ label: "NIST IR 8547 — transición" },
			{ label: "NIST SP 800-57 — gestión de claves" },
		],
	},
	{
		id: "hybrid-key-establishment",
		term: "Establecimiento híbrido de claves",
		aliases: ["Hybrid Key Establishment"],
		title: "¿Qué es el establecimiento híbrido de claves? | HumanAuthn",
		description:
			"Aprenda cómo el establecimiento híbrido de claves combina contribuciones tradicionales y poscuánticas, qué protege el combinador y por qué la autenticación permanece separada.",
		topic: "Criptografía y seguridad",
		definition:
			"El establecimiento híbrido de claves combina contribuciones de varios mecanismos de establecimiento de claves, conforme a una construcción especificada, para derivar claves compartidas con propiedades de seguridad definidas.",
		sections: [
			{
				heading: "¿Qué es el establecimiento híbrido de claves?",
				paragraphs: [
					"En la migración poscuántica, el establecimiento híbrido de claves suele combinar un mecanismo tradicional con un mecanismo poscuántico. Un protocolo deriva su material secreto utilizable de ambas contribuciones, en lugar de depender de una sola familia matemática.",
					"El objetivo de seguridad previsto suele ser preservar la confidencialidad si un atacante derrota un componente mientras el otro sigue siendo seguro, sujeto a los supuestos del combinador y del protocolo. Ese objetivo debe establecerlo la construcción real, no inferirse de la palabra híbrido.",
					"X25519MLKEM768 es un ejemplo concreto para TLS 1.3. Combina X25519 con ML-KEM-768 dentro de la construcción de protocolo especificada. El nombre identifica el establecimiento de claves, no el algoritmo de firma del servidor ni el método con el que la aplicación verifica a una persona.",
					"Este uso de híbrido debe distinguirse del cifrado híbrido en el sentido más amplio de combinar el establecimiento de clave pública con el cifrado simétrico de volumen. Ambos términos describen combinaciones, pero se refieren a relaciones distintas entre componentes criptográficos.",
				],
			},
			{
				heading: "¿Cómo funciona el establecimiento híbrido de claves?",
				steps: [
					"Seleccionar una combinación especificada. Ambos extremos admiten los mismos mecanismos componentes, conjuntos de parámetros, codificaciones y perfil de protocolo.",
					"Crear el material privado y público exigido. Cada componente sigue sus propias reglas de generación de claves, de aleatoriedad y de tiempo de vida de las claves.",
					"Intercambiar la información de los componentes. El protocolo transporta los valores públicos o la información de encapsulación que exige la combinación seleccionada.",
					"Obtener los secretos de los componentes. Cada extremo realiza las operaciones pertinentes de acuerdo, o de encapsulación y desencapsulación, conforme a las reglas de cada componente.",
					"Combinar y derivar. El combinador especificado del protocolo y su programa de claves procesan las contribuciones y el contexto pertinente para obtener las claves compartidas previstas.",
					"Autenticar, confirmar y retirar. El handshake vincula el intercambio con los participantes previstos, comprueba el resultado y gestiona el borrado de secretos según se exija.",
				],
				after: [
					"El combinador es una parte crítica para la seguridad del diseño. Concatenar salidas arbitrarias, aplicar una operación informal de o exclusivo o cifrar dos veces de forma independiente no es, de forma automática, un sustituto sólido de la construcción especificada.",
					"El protocolo también debe definir el comportamiento ante fallos, la vinculación con la transcripción, la negociación y la resistencia a la degradación. Si un atacante puede forzar a un extremo a aceptar un retroceso vulnerable que no es híbrido, la presencia de soporte híbrido en otro lugar no protege esa conexión.",
					"La validación de los componentes sigue siendo necesaria. Combinar un mecanismo con otro no excusa el manejo de entradas mal formadas, los secretos filtrados, la aleatoriedad débil o los fallos de implementación. La prueba prevista y el modelo de amenazas deben cubrir la forma en que interactúan los componentes.",
					"El establecimiento de claves y la autenticación pueden migrar en momentos distintos. Un intercambio híbrido puede proteger frente al descifrado futuro mientras el handshake sigue usando una firma clásica de certificado. Esa distinción debe aparecer en las descripciones de seguridad, en lugar de etiquetar toda la conexión como poscuántica sin matices.",
				],
			},
			{
				heading: "¿Por qué importa el establecimiento híbrido de claves?",
				paragraphs: [
					"Las construcciones híbridas pueden respaldar una transición en la que los sistemas conservan una contribución tradicional mientras introducen una poscuántica. Con un diseño adecuado, las contribuciones pueden cubrir fallos matemáticos distintos.",
					"El enfoque es especialmente pertinente para la confidencialidad de larga vida. Un adversario que registre el intercambio no debería recuperar el secreto final solo por derrotar un componente, si la otra contribución y el combinador siguen siendo seguros conforme a los supuestos declarados.",
					"Eso no elimina todo ataque. Un extremo comprometido, una clave final de tráfico robada, un registro expuesto de texto en claro o un ataque activo contra un mecanismo de autenticación aceptado pueden crear rutas fuera de la propiedad que aporta la combinación híbrida.",
					"La distinción importa en un escenario de RSA. Reemplazar el establecimiento clásico de claves por un mecanismo híbrido adecuado puede cambiar la exposición de la confidencialidad, mientras una clave de firma RSA afectada puede seguir permitiendo la suplantación activa hasta que se atienda esa dependencia de autenticación.",
					"El despliegue híbrido también crea trabajo de compatibilidad y de operación. Los extremos deben admitir mensajes de handshake más grandes o distintos, negociar la combinación correcta y mantener una política clara para los pares que no la admiten. La planificación de la migración debe probar esas condiciones de forma explícita.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Conexiones TLS 1.3: los grupos admitidos combinan una contribución efímera de curva elíptica con una contribución de ML-KEM. El RFC 10024 especifica combinaciones concretas, incluida X25519MLKEM768.",
					"Tráfico sensible de aplicación: las organizaciones pueden desplegar un perfil de conexión híbrida admitido para comunicaciones con requisitos largos de confidencialidad, y revisar por separado las firmas de certificados y de aplicación.",
					"Pruebas de migración de protocolos: los equipos miden el comportamiento del handshake, la interoperabilidad, el rendimiento y la aceptación del retroceso en navegadores, proxies, servidores, dispositivos y socios.",
					"Evaluación de proveedores: quien compra pregunta qué combinación exacta está desplegada, qué extremos la usan y si la política operativa permite que las conexiones retrocedan a un mecanismo tradicional.",
					"Por ejemplo, un portal de investigación negocia X25519MLKEM768 para una sesión nueva. Derrotar solo el componente X25519 no debería revelar el secreto derivado, conforme a los supuestos de la construcción híbrida, si ML-KEM y el resto del diseño siguen siendo seguros. Un servidor comprometido puede, aun así, leer el texto en claro en su propio extremo.",
					"Un segundo servicio anuncia soporte híbrido, pero acepta una ruta heredada cuando un proxy no admite el grupo nuevo. La ruta realmente negociada determina la protección de esa sesión, no la lista de funciones del servicio.",
					"Un inventario útil registra los mecanismos componentes, el combinador o el perfil de protocolo, el algoritmo de autenticación, el resultado negociado, la política de retroceso y los tiempos de vida de los secretos. Esos detalles definen qué protege el despliegue híbrido y qué queda por migrar.",
				],
			},
		],
		related: [
			"ML-KEM",
			"Mecanismo de encapsulación de claves",
			"ECDH",
			"TLS",
			"Criptografía poscuántica",
			"Secreto hacia adelante",
			"Criptoagilidad",
		],
		references: [
			{
				label: "RFC 9954 — construcción híbrida de TLS",
				href: "https://www.rfc-editor.org/rfc/rfc9954",
			},
			{
				label: "RFC 10024 — grupos híbridos de TLS",
				href: "https://www.rfc-editor.org/rfc/rfc10024",
			},
			{ label: "NIST SP 800-227 — recomendaciones sobre mecanismos de encapsulación de claves" },
			{ label: "NIST IR 8547 — migración" },
		],
	},
];
