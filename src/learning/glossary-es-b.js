/**
 * Spanish glossary, part B. Identifiers stay English.
 * Post-quantum cryptography, ML-KEM, phishing, single sign-on, bots,
 * encryption, and identity providers.
 */

export const glossaryPartB = [
	{
		id: "post-quantum-cryptography",
		term: "Criptografía poscuántica",
		aliases: ["PQC", "Post-Quantum Cryptography (PQC)", "Post Quantum Cryptography", "Post-Quantum Cryptography"],
		title: "¿Qué es la criptografía poscuántica (PQC)? | HumanAuthn",
		description:
			"Aprenda cómo la criptografía poscuántica responde a las amenazas cuánticas futuras, en qué se diferencia el establecimiento de claves de las firmas y qué exige una migración completa.",
		topic: "Criptografía y seguridad",
		definition:
			"La criptografía poscuántica (PQC) se refiere a algoritmos criptográficos diseñados para resistir ataques conocidos, tanto de computadoras clásicas como de computadoras cuánticas con capacidad suficiente.",
		sections: [
			{
				heading: "¿Qué es la criptografía poscuántica?",
				paragraphs: [
					"La PQC responde a un cambio en la capacidad de cómputo del atacante. Una computadora cuántica con capacidad suficiente podría amenazar los problemas matemáticos en los que se apoyan mecanismos de clave pública muy extendidos, entre ellos RSA y la criptografía de curva elíptica. Los algoritmos poscuánticos usan construcciones alternativas, pensadas para seguir siendo seguras frente a los ataques clásicos y cuánticos conocidos.",
					"Estos algoritmos se ejecutan en computadoras comunes. No exigen que los usuarios tengan hardware cuántico. La PQC también se distingue de la distribución cuántica de claves, que usa técnicas físicas de comunicación cuántica y se apoya en supuestos de infraestructura distintos.",
					"El término cubre funciones distintas. Un mecanismo de encapsulación de claves (KEM), como ML-KEM, ayuda a establecer material de secreto compartido. Algoritmos de firma como ML-DSA y SLH-DSA sirven para firmar y verificar. Un mecanismo que establece un secreto no reemplaza, por sí solo, un esquema de firma.",
					"«Resistente a la computación cuántica» describe un objetivo de seguridad bajo supuestos declarados. No significa que un algoritmo, una implementación, un extremo o un producto sea inmune a todo ataque. Siguen importando el criptoanálisis futuro, el código defectuoso, las claves expuestas y las decisiones de confianza incorrectas.",
				],
			},
			{
				heading: "¿Cómo funciona la criptografía poscuántica?",
				steps: [
					"Identificar la función criptográfica. Determinar si el sistema necesita establecimiento de claves, firmas digitales u otra operación antes de elegir un reemplazo.",
					"Seleccionar una construcción estandarizada adecuada. Hacer coincidir su categoría de seguridad, sus requisitos de implementación y el perfil de protocolo admitido con las necesidades del sistema.",
					"Integrar el algoritmo en un protocolo completo. Incluir, cuando corresponda, la autenticación, la derivación de claves, los formatos de mensaje, la negociación y el manejo de entradas no válidas.",
					"Actualizar los dos lados de cada dependencia. Firmantes y verificadores, clientes y servidores, sistemas de certificados y herramientas de gestión deben admitir la construcción prevista.",
					"Probar la seguridad y la interoperabilidad. Evaluar el comportamiento de la implementación, el uso de recursos, la compatibilidad y las consecuencias de volver a mecanismos anteriores.",
					"Retirar de forma deliberada las dependencias vulnerables. Reemplazar las claves y las relaciones de confianza afectadas, y atender la información ya almacenada cuando el modelo de amenazas lo exija.",
				],
				after: [
					"Las familias poscuánticas se apoyan en supuestos distintos. ML-KEM y ML-DSA usan construcciones de retículos de módulos; SLH-DSA usa una construcción basada en hash y sin estado. Sus funciones, sus representaciones, su rendimiento y sus restricciones de operación difieren.",
					"Algunos despliegues usan el establecimiento híbrido de claves: combinan una contribución tradicional con una contribución poscuántica mediante un combinador especificado. La garantía prevista depende de que la construcción conserve la seguridad cuando una de las contribuciones se vuelve vulnerable, y de que la autenticación y la negociación sean correctas.",
					"El cifrado simétrico sigue protegiendo el volumen de datos después de establecer claves adecuadas. Una conexión puede, por lo tanto, combinar el establecimiento de claves poscuántico con protección de registros basada en AES o con ChaCha20-Poly1305. La presencia de un cifrador simétrico no describe todo el establecimiento de la conexión.",
					"Del mismo modo, pasar una conexión a un mecanismo poscuántico de establecimiento de claves no reemplaza por sí solo una firma clásica en su certificado o en los mensajes de la aplicación. Cada capa necesita una afirmación de seguridad explícita.",
				],
			},
			{
				heading: "¿Por qué importa la criptografía poscuántica?",
				paragraphs: [
					"Parte de la información necesita confidencialidad durante muchos años. Un adversario puede recopilar hoy material cifrado y conservarlo hasta disponer de una capacidad futura. La amenaza de cosechar ahora, descifrar después hace relevante el tiempo durante el cual esa información debe seguir siendo confidencial, antes de que exista un ataque cuántico práctico.",
					"La migración, por sí misma, lleva tiempo. Las organizaciones tienen que descubrir dependencias, evaluar a sus proveedores de tecnología, reemplazar componentes que no admiten el cambio, probar con sus socios y actualizar los procesos operativos. Esperar a que un algoritmo vulnerable pueda atacarse puede dejar muy poco tiempo para proteger la información de larga vida.",
					"El riesgo de las firmas tiene un calendario distinto del descifrado de material histórico. Una capacidad futura de falsificación puede afectar software ya aceptado, aserciones de identidad, certificados o transacciones firmadas. Que una firma antigua siga siendo significativa depende de su contexto de validación y de cualquier evidencia de confianza que la proteja.",
					"Un avance que afecte solo a RSA y un ataque cuántico con capacidad suficiente son escenarios distintos. El primero no tiene por qué vencer a la criptografía de curva elíptica; el segundo amenaza los supuestos de clave pública pertinentes de las dos familias. La planificación debe decir qué escenario atiende cada control.",
					"La verificación humana y la migración criptográfica también responden preguntas distintas. La privacidad biométrica, la prueba de vida, la prueba de humanidad y el manejo de la clave privada no hacen, por sí solos, que un algoritmo clásico de firma resista la computación cuántica. Las afirmaciones de un producto deben nombrar la operación protegida y el mecanismo desplegado.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"Confidencialidad de la red: las organizaciones despliegan un establecimiento de claves poscuántico admitido, o un establecimiento híbrido adecuado, para las comunicaciones sensibles, y evalúan por separado la autenticación y la protección de los extremos.",
					"Confianza en el software: un ecosistema de firma puede llevar a quienes publican y a quienes verifican hacia firmas poscuánticas admitidas. El enrolamiento de claves, la política de publicación y la protección contra la reversión tienen que cambiar junto con la ruta de firma.",
					"Certificados e identidad de la organización: una migración puede afectar los formatos de certificado, los almacenes de confianza, los tokens de autenticación, los módulos de hardware y las integraciones con socios. Actualizar un certificado visible no termina ese trabajo.",
					"Archivos de larga vida: un sistema revisa cómo se protegen las claves de los datos para los destinatarios y para quienes operan la recuperación. Cambiar la protección de los archivos nuevos no modifica, de forma retroactiva, las copias que un adversario ya obtuvo.",
					"Por ejemplo, un proveedor de salud envía registros por una conexión con establecimiento híbrido de claves, pero conserva paquetes de exportación protegidos con RSA. La mejora de la red fortalece una vía de confidencialidad; las exportaciones siguen siendo una tarea de migración aparte.",
					"Una hoja de ruta práctica identifica activos, propósitos criptográficos, el tiempo de vida de los datos, responsables, proveedores y dependencias del reemplazo. Después prueba y sigue cada transición frente a un objetivo de seguridad definido, en lugar de asignar a la organización una sola etiqueta de «segura frente a la computación cuántica».",
					"Los estándares y la orientación cambian. Los planes que se publiquen deben registrar el algoritmo y la versión de protocolo realmente desplegados, aplicar las actualizaciones y las erratas pertinentes, y distinguir el cumplimiento de un estándar de las afirmaciones sobre la seguridad de todo un servicio.",
				],
			},
		],
		related: [
			"Mecanismo de encapsulación de claves",
			"ML-KEM",
			"ML-DSA",
			"SLH-DSA",
			"Establecimiento híbrido de claves",
			"Criptoagilidad",
			"Cosechar ahora, descifrar después",
		],
		references: [
			"NIST FIPS 203 — ML-KEM",
			"NIST FIPS 204 — ML-DSA",
			"NIST FIPS 205 — SLH-DSA",
			"NIST IR 8547 — migración",
		],
	},
	{
		id: "ml-kem",
		term: "ML-KEM",
		aliases: [],
		title: "¿Qué es ML-KEM? Establecimiento de claves poscuántico | HumanAuthn",
		description:
			"Aprenda cómo ML-KEM establece secretos compartidos, qué significan sus conjuntos de parámetros y cómo la autenticación, la derivación de claves y los protocolos híbridos completan el diseño.",
		topic: "Criptografía y seguridad",
		definition:
			"ML-KEM es el mecanismo de encapsulación de claves basado en retículos de módulos estandarizado en NIST FIPS 203 para establecer material de secreto compartido, mediante una construcción diseñada para resistir ataques clásicos y cuánticos conocidos.",
		sections: [
			{
				heading: "¿Qué es ML-KEM?",
				paragraphs: [
					"ML-KEM es un mecanismo de encapsulación de claves, o KEM, concreto. Aporta algoritmos para generar un par de claves, encapsular un secreto compartido con la clave pública y desencapsular el texto cifrado correspondiente con la clave privada.",
					"Su seguridad se relaciona con la dificultad computacional del problema de aprendizaje con errores en módulos (Module Learning with Errors). La construcción proviene de la propuesta CRYSTALS-Kyber, pero las implementaciones deben seguir el estándar final de ML-KEM y sus actualizaciones aplicables. No conviene suponer que toda versión anterior de Kyber sea intercambiable.",
					"FIPS 203 define ML-KEM-512, ML-KEM-768 y ML-KEM-1024. Esos números identifican conjuntos de parámetros con características distintas de seguridad y de rendimiento. No son la longitud de una clave AES, ni significan que un producto tenga 512, 768 o 1024 bits de seguridad global.",
					"ML-KEM establece material secreto. No cifra de forma directa un documento completo ni una base de datos, y tampoco es un algoritmo de firma digital. Las aplicaciones necesitan un protocolo completo que conecte el mecanismo con la autenticación, la derivación de claves y la protección de los datos.",
				],
			},
			{
				heading: "¿Cómo funciona ML-KEM?",
				steps: [
					"Seleccionar un conjunto de parámetros admitido. Los dos participantes usan un mecanismo compatible y un perfil de protocolo que especifica cómo se representan la clave pública y el texto cifrado.",
					"Generar las claves de encapsulación y de desencapsulación. El destinatario crea la información pública que se usa para encapsular y protege el material privado necesario para desencapsular.",
					"Autenticar la clave pública prevista cuando corresponde. Quien encapsula debe saber que establece un secreto para el destinatario correcto o para el contexto de negociación correcto.",
					"Encapsular. El emisor ejecuta ML-KEM con la clave pública y la aleatoriedad exigida, y produce un secreto compartido y un texto cifrado de encapsulación.",
					"Desencapsular. El destinatario procesa ese texto cifrado con su clave privada, según las reglas de validación y de desencapsulación de ML-KEM.",
					"Derivar las claves de la aplicación. El protocolo que rodea al mecanismo usa el material compartido, el contexto pertinente y cualquier contribución adicional para producir las claves de la comunicación protegida.",
				],
				after: [
					"El texto cifrado puede cruzar un canal público. Su formato y la forma de tratar los fallos importan para la seguridad. Las implementaciones deben seguir las comprobaciones especificadas y el comportamiento de rechazo, en lugar de exponer, con respuestas personalizadas, detalles adicionales de la validación interna.",
					"Un protocolo puede usar ML-KEM solo como componente de establecimiento de clave pública, o combinar su contribución con un mecanismo tradicional en una construcción híbrida especificada. X25519MLKEM768 es un ejemplo concreto de TLS que combina X25519 con ML-KEM-768.",
					"El plan de claves completo determina cómo los secretos de cada componente se convierten en claves de tráfico utilizables. La autenticación sigue siendo una función aparte: una conexión puede resistir mejor un descifrado futuro y, aun así, usar una firma clásica para autenticar al par.",
					"La categoría de seguridad del conjunto de parámetros no resume todo el sistema. El compromiso de un extremo, los secretos expuestos, una aleatoriedad inadecuada, una negociación incorrecta del protocolo o una vía de recuperación vulnerable pueden debilitar la protección de los datos sin derrotar a ML-KEM en el plano matemático.",
				],
			},
			{
				heading: "¿Por qué importa ML-KEM?",
				paragraphs: [
					"ML-KEM ofrece un componente poscuántico estandarizado para establecer secretos. Ayuda a las organizaciones a reemplazar dependencias de clave pública cuyos supuestos matemáticos quedan amenazados por una computadora cuántica con capacidad suficiente.",
					"Su papel en la confidencialidad importa en especial frente a los ataques de cosechar ahora, descifrar después. Un adversario puede conservar información cifrada y el material público del intercambio que necesitaría para un ataque posterior. Proteger los secretos que se establecen ahora puede reducir esa exposición, bajo los supuestos de la construcción desplegada.",
					"El beneficio depende de dónde se use. Actualizar una conexión web no reemplaza una clave de archivo protegida con RSA, una firma de la aplicación ni un sistema de recuperación situado en otro punto. Esas vías necesitan su propio inventario y su propia migración.",
					"ML-KEM no demuestra la presencia de una persona, no verifica datos biométricos y no concede permisos de una cuenta. Puede sostener la capa de confidencialidad de un servicio de identidad, mientras el enrolamiento, la política de autenticación, la autorización y la recuperación siguen siendo funciones separadas.",
					"El nombre del mecanismo no garantiza, por sí solo, el secreto hacia adelante. La vida de las claves, la vinculación con la sesión, los mecanismos adicionales y las reglas de eliminación determinan qué compromisos posteriores pueden exponer sesiones anteriores. Una descripción de seguridad debe indicar el mecanismo y la propiedad que aporta el protocolo completo.",
				],
			},
			{
				heading: "Uso habitual y ejemplos",
				paragraphs: [
					"TLS híbrido: los extremos compatibles negocian una construcción como X25519MLKEM768, que combina una contribución tradicional de curva elíptica con una contribución de ML-KEM según las reglas que especifica el protocolo.",
					"Conexiones de servicios sensibles: las organizaciones pueden incorporar un establecimiento basado en ML-KEM y ya admitido en sus perfiles de conexión, y al mismo tiempo probar la autenticación, la interoperabilidad, el tamaño de los paquetes y el comportamiento operativo.",
					"Formatos cifrados de aplicación: un diseño revisado puede usar ML-KEM para establecer parte del material secreto con el que se protege una clave de contenido o un mensaje. La autenticación del destinatario y la derivación siguen siendo requisitos explícitos.",
					"Programas de migración criptográfica: los inventarios registran los conjuntos de parámetros de ML-KEM, las versiones de la implementación, la compatibilidad de hardware y las dependencias, de modo que el reemplazo quede desplegado de forma consistente en los sistemas que se comunican.",
					"Por ejemplo, un servicio de investigación pasa una conexión de cliente a servidor al establecimiento híbrido. El cambio protege el intercambio nuevo bajo los supuestos de esa construcción, pero una exportación cifrada antigua, que un adversario ya copió, conserva su protección original.",
					"Otro ejemplo es un banco que despliega un establecimiento basado en ML-KEM y sigue aceptando firmas clásicas en aserciones de la aplicación. Las dos capas cumplen propósitos distintos, y completar una no resuelve la otra.",
					"Un registro de implementación útil identifica, por lo tanto, el conjunto de parámetros, el perfil de protocolo, la vida de la clave, el método de autenticación, las reglas de derivación y el manejo del material almacenado más antiguo. Ese registro vuelve específica y revisable una afirmación poscuántica.",
				],
			},
		],
		related: [
			"Mecanismo de encapsulación de claves",
			"Criptografía poscuántica",
			"Establecimiento híbrido de claves",
			"X25519MLKEM768",
			"ECDH",
			"ML-DSA",
			"Cosechar ahora, descifrar después",
			"Criptoagilidad",
		],
		references: [
			"NIST FIPS 203 — ML-KEM",
			"NIST SP 800-227 — uso de KEM",
			"RFC 10024 — grupos híbridos de TLS",
			"NIST IR 8547 — transición",
		],
	},
	{
		id: "phishing",
		term: "Phishing",
		aliases: [],
		title: "¿Qué es el phishing? Ataques y prevención | HumanAuthn",
		description:
			"Aprenda qué es el phishing, cómo los atacantes roban credenciales y cómo los controles de autenticación ayudan a proteger las cuentas frente a solicitudes de inicio de sesión engañosas.",
		topic: "Autenticación y protección contra amenazas",
		definition:
			"El phishing es un ataque de ingeniería social que usa mensajes o sitios web engañosos para persuadir a alguien de revelar información sensible, aprobar una solicitud fraudulenta o abrir contenido malicioso.",
		sections: [
			{
				heading: "¿Qué es el phishing?",
				paragraphs: [
					"El phishing busca manipular a una persona para que confíe en una interacción controlada por un atacante. El atacante puede hacerse pasar por un banco, un empleador, un servicio de entregas, un colega o un agente de soporte. El objetivo puede ser robar credenciales, obtener información confidencial, instalar software malicioso o persuadir a la víctima de autorizar una acción que beneficia al atacante.",
					"El canal de entrega no define todo el ataque. El phishing por correo electrónico es habitual, pero un engaño parecido puede llegar por mensaje de texto, llamada de voz, herramienta de colaboración, red social o código QR. Un mensaje puede llevar a una página fraudulenta, pedir una respuesta directa o solicitar que la persona se comunique con un número de soporte controlado por el atacante.",
					"Algunas campañas llegan a muchas personas con un mensaje genérico. Otras se dirigen a una persona o a una organización concreta, y usan datos que hacen creíble la solicitud. Un nombre de remitente conocido, un logotipo reconocible o el cargo correcto pueden sostener la suplantación. Esos datos muestran cómo se presenta el mensaje; no prueban que la solicitud sea legítima.",
				],
			},
			{
				heading: "¿Cómo funciona el phishing?",
				steps: [
					"El atacante establece un contexto creíble. Puede ser un aviso sobre la cuenta, una solicitud de pago, un documento compartido o un mensaje que parece continuar una conversación que ya existía.",
					"El mensaje empuja una respuesta concreta. La urgencia, el temor a perder el acceso, la curiosidad o una instrucción que parece venir de una persona de confianza pueden acortar el tiempo que el destinatario dedica a comprobar la solicitud.",
					"La víctima interactúa con el ataque. Puede escribir una contraseña en un sitio que imita al verdadero, revelar un código de un solo uso, abrir un archivo adjunto o aprobar un aviso de autenticación que no esperaba.",
					"El atacante usa el resultado. La información robada puede abrir el acceso a la cuenta. Un pago aprobado o un cambio en la recuperación pueden producir otra forma de compromiso.",
					"La organización detecta el incidente y lo contiene. La respuesta puede incluir revocar sesiones, restablecer los autenticadores afectados, revisar los cambios de la cuenta e investigar a qué accedió el atacante.",
				],
				after: [
					"El phishing actual puede interponer una retransmisión entre la víctima y el servicio legítimo. En ese caso, la persona puede ver una secuencia de inicio de sesión convincente mientras el atacante captura un resultado de autenticación o una sesión. Conviene entender el flujo completo, en lugar de suponer que todo ataque se detiene al recoger una contraseña.",
				],
			},
			{
				heading: "¿Por qué importa el phishing?",
				paragraphs: [
					"El phishing apunta a las decisiones que las personas toman mientras usan un sistema. Un cifrado fuerte no impide que alguien escriba voluntariamente información en un formulario fraudulento. Una conexión bien protegida hacia un sitio controlado por el atacante puede, aun así, mostrar una experiencia engañosa.",
					"Las consecuencias van más allá del primer inicio de sesión. El acceso a una cuenta de correo puede dejar a la vista mensajes de restablecimiento de contraseña y conversaciones del negocio. El acceso a una cuenta de administrador puede afectar a muchas otras personas. Una solicitud convincente para cambiar instrucciones de pago puede causar una pérdida aunque no se robe ninguna contraseña.",
					"Las organizaciones necesitan protecciones técnicas y un proceso claro para informar. Las personas deben poder informar una interacción sospechosa enseguida, también después de haber hecho clic en un enlace o de haber escrito datos. Un aviso temprano da a quien responde más posibilidad de contener las consecuencias.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un empleado recibe un mensaje según el cual su cuenta de nómina exige una verificación inmediata. El mensaje usa el logotipo de la empresa y enlaza a una página parecida a la pantalla habitual de inicio de sesión. El empleado escribe una contraseña y después un código de una aplicación de autenticación.",
					"Si el atacante puede capturar o retransmitir las dos piezas de información, el código adicional puede no impedir el acceso. El empleado debería abrir el servicio de nómina por una dirección conocida o por el portal de la empresa, y comprobar allí la solicitud. Si las credenciales ya se revelaron, hay que informar el incidente y revisar las sesiones activas.",
					"Otra versión del mismo engaño puede pedir a quien administra la nómina que reemplace los datos bancarios de un empleado. El ejemplo muestra por qué las acciones sensibles del negocio también necesitan una aprobación y una verificación independientes.",
				],
			},
			{
				heading: "El phishing y la autenticación",
				paragraphs: [
					"La autenticación multifactor puede hacer menos útil una contraseña robada, pero los métodos de autenticación no protegen igual frente a la suplantación. Las contraseñas y los códigos que se escriben a mano pueden recogerse en un servicio fraudulento. Un aviso de aprobación inesperado también puede llevar a una persona a autorizar el intento de un atacante.",
					"La autenticación resistente al phishing usa mecanismos criptográficos que impiden que un verificador impostor obtenga un resultado de autenticación utilizable. Por ejemplo, las credenciales de WebAuthn están acotadas a una parte de confianza, y el protocolo que las rodea comprueba el origen y la solicitud que corresponden. Esa protección depende de una implementación correcta.",
					"Autenticar a la persona y proteger la sesión que resulta son requisitos relacionados. La organización sigue necesitando un manejo seguro de la sesión, protección frente a scripts maliciosos y malware, y una recuperación que no eluda el método más fuerte. Un mecanismo de inicio de sesión se evalúa junto con esas vías que lo rodean.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"La exposición baja cuando se usan puntos de entrada confiables de la aplicación, se filtran los mensajes sospechosos y, cuando es posible, se protegen los dominios frente a la suplantación. La capacitación enseña a comprobar una solicitud inesperada por un canal independiente, y debe respaldar los controles técnicos en lugar de sostener ella sola toda la prevención.",
					"Las cuentas valiosas exigen una autenticación adecuada, y los cambios sensibles una verificación adicional. El restablecimiento de contraseñas, el reemplazo de autenticadores y la recuperación por la mesa de ayuda son operaciones críticas para la seguridad. Un proceso de recuperación más débil puede volverse la vía preferida del atacante hacia una cuenta que, por lo demás, está bien protegida.",
					"Atender el incidente exige más que cambiar la contraseña. Hay que revisar las sesiones activas, los datos de recuperación, los autenticadores recién registrados, las reglas de reenvío y otros cambios de la cuenta que importen en el servicio afectado. La respuesta correcta depende de qué información, o de qué autoridad, obtuvo el atacante.",
				],
			},
			{
				heading: "Relación con HumanAuthn",
				paragraphs: [
					"HumanAuthn puede aportar verificación de la persona a un flujo de autenticación o de aprobación. Su valor depende de unir el resultado de la verificación con la cuenta prevista, la aplicación legítima y la solicitud concreta. Un resultado genérico de éxito, que pueda reutilizarse en otro contexto, protege menos.",
					"Un paso de verificación facial no vuelve, por sí solo, resistente al phishing todo el flujo. La integración tiene que definir cómo se autentican las solicitudes, cómo se protegen los resultados frente a la repetición o la sustitución, y cómo entiende la persona qué está aprobando. Esas preguntas de diseño unen la verificación humana con la arquitectura de autenticación más amplia.",
				],
			},
		],
		related: ["Autenticación", "Toma de control de la cuenta", "Autenticación de dos factores", "WebAuthn"],
		references: [
			"Guía de CISA sobre el phishing",
			"CISA — autenticación multifactor resistente al phishing",
			"Guía de autenticación del NIST",
			"Guía de autenticación de OWASP",
		],
	},
	{
		id: "single-sign-on",
		term: "Inicio de sesión único",
		aliases: ["SSO", "Single Sign-On", "Single Sign On"],
		title: "¿Qué es el inicio de sesión único (SSO)? | HumanAuthn",
		description:
			"Aprenda qué es el inicio de sesión único, cómo el SSO conecta las aplicaciones con un proveedor de identidad y cómo se relaciona con la autenticación y los permisos de acceso.",
		topic: "Gestión de identidad y acceso",
		definition:
			"El inicio de sesión único (SSO) es una capacidad de autenticación que permite a una persona acceder a varias aplicaciones conectadas mediante una sesión de inicio de sesión existente, con sujeción a los requisitos de seguridad de cada aplicación.",
		sections: [
			{
				heading: "¿Qué es el inicio de sesión único?",
				paragraphs: [
					"El inicio de sesión único permite que varias aplicaciones se apoyen en un proceso de autenticación gestionado por un sistema de identidad compartido. La persona inicia sesión según una política acordada, y las aplicaciones conectadas pueden aceptar un resultado adecuado sin pedirle que repita cada paso de autenticación.",
					"Los sistemas que participan tienen funciones distintas. El proveedor de identidad autentica a la persona y comunica la información de identidad. La aplicación, a menudo llamada parte de confianza o proveedor de servicios, valida esa información y establece su propia sesión. Un navegador suele llevar una parte de la interacción entre ellos.",
					"El SSO es una capacidad, no un protocolo único. OpenID Connect y SAML son formas habituales de implementar la federación que lo respalda. OAuth 2.0 aborda la autorización delegada y no define, por sí solo, un resultado estandarizado de inicio de sesión. OpenID Connect añade una capa de identidad a OAuth.",
					"La misma experiencia puede construirse, por lo tanto, con arreglos técnicos distintos. Lo que importa es la relación de confianza entre la aplicación y el proveedor, los requisitos de autenticación y las reglas para aceptar una respuesta.",
				],
			},
			{
				heading: "¿Cómo funciona el SSO?",
				steps: [
					"Una persona abre una aplicación que exige autenticación. La aplicación determina que puede apoyarse en un proveedor de identidad concreto.",
					"La aplicación crea una solicitud de autenticación y envía a la persona al proveedor por el flujo de protocolo que corresponde.",
					"El proveedor evalúa su sesión existente y los requisitos de la aplicación. Puede aceptar una autenticación reciente o pedir que la persona se autentique de nuevo.",
					"El proveedor devuelve un resultado propio del protocolo, destinado a la aplicación prevista. Puede ser una respuesta SAML, o un intercambio del código de autorización de OpenID Connect junto con un token de ID.",
					"La aplicación valida la respuesta. Las comprobaciones incluyen el emisor esperado, la audiencia prevista, los límites de tiempo pertinentes, la protección criptográfica y las condiciones propias de la solicitud.",
					"La aplicación asocia al sujeto autenticado con una cuenta y crea una sesión local. Después aplica sus propios permisos a las solicitudes de esa persona.",
				],
				after: [
					"Cuando la persona abre una segunda aplicación conectada, el proveedor puede reutilizar su sesión existente. La segunda aplicación realiza, aun así, su propia validación. Reutilizar la sesión del proveedor no elimina la necesidad de un intercambio de protocolo seguro.",
				],
			},
			{
				heading: "¿Por qué importa el SSO?",
				paragraphs: [
					"El SSO reduce la autenticación repetida en un grupo de servicios. También da a las organizaciones un punto central para aplicar políticas de autenticación e integrar métodos de verificación más fuertes. Quien usa los servicios recorre menos inicios de sesión distintos, y quienes administran pueden aplicar de forma consistente los controles del lado del proveedor.",
					"La centralización también crea dependencias. Si el proveedor de identidad no está disponible, algunos inicios de sesión nuevos pueden fallar. Si un atacante obtiene el control de una cuenta con privilegios altos en el proveedor, o de una capacidad de firma, las consecuencias pueden alcanzar a varias aplicaciones. La disponibilidad, la protección de la administración y la gestión de claves merecen atención explícita.",
					"Un despliegue de SSO necesita un alcance definido. Las aplicaciones de la fuerza laboral, los servicios para clientes y el acceso de socios pueden exigir políticas de cuenta y arreglos de confianza distintos. Conectar todo a un solo proveedor no vuelve igual de sensible cada aplicación, ni igual de adecuada cada autenticación.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un empleado inicia sesión en el portal de la empresa con un método de autenticación aprobado. Después abre una aplicación de gastos y una plataforma de soporte. Cada servicio pide un resultado de autenticación al proveedor compartido y, tras validarlo, crea su propia sesión.",
					"La aplicación de gastos permite presentar un gasto, pero no aprobarlo. La plataforma de soporte da acceso solo a las colas asignadas a ese empleado. Esos permisos provienen de la política de cada aplicación, aunque los dos servicios hayan aceptado al mismo proveedor.",
					"Más tarde, el empleado pide un cambio administrativo sensible. La aplicación puede exigir una autenticación reciente, o evidencia más fuerte, en lugar de apoyarse en una sesión establecida horas antes. El SSO puede facilitar el uso y, a la vez, conservar comprobaciones adicionales para las operaciones de mayor riesgo.",
				],
			},
			{
				heading: "El SSO y la autorización",
				paragraphs: [
					"La autenticación establece con quién, o con qué, trata una aplicación. La autorización determina qué acciones puede realizar ese sujeto. El SSO coordina sobre todo la autenticación entre servicios. La identidad que resulta tiene que asignarse, aun así, a los permisos de la aplicación.",
					"El aprovisionamiento de cuentas es otra cuestión. Un servicio puede admitir SSO sin crear por sí solo cada cuenta necesaria, sin asignar los grupos correctos o sin retirar el acceso cuando una persona se va. Estándares como SCIM pueden ayudar a sincronizar los cambios del ciclo de vida de la cuenta, cuando están disponibles.",
					"El cierre de sesión también exige coordinación. Cerrar sesión en una aplicación puede terminar solo su sesión local. Cerrar sesión en el proveedor puede dejar sesiones activas en otros lugares, según los protocolos y las implementaciones. La organización debe definir el comportamiento esperado, y no suponer que un cierre de sesión termina todo el acceso.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"Los identificadores de sujeto deben ser estables, y la política de vinculación de cuentas debe ser clara. Los nombres visibles y las direcciones de correo electrónico pueden cambiar. Apoyarse en ellos sin considerar las garantías del proveedor puede crear problemas al asociar cuentas. La aplicación debe saber qué emisor entregó el identificador.",
					"Los tokens y las aserciones se validan con bibliotecas mantenidas y con la orientación vigente del protocolo. Hay que proteger los destinos de redirección, las claves de firma y las cookies de sesión. La información de identidad compartida con cada aplicación se limita a lo que esa aplicación necesita.",
					"El plan cubre las interrupciones del proveedor, la recuperación de quienes administran, las cuentas comprometidas y el acceso de emergencia. Esos procedimientos conservan el nivel de seguridad que esperan las aplicaciones. El monitoreo debe permitir seguir una autenticación del proveedor hasta las sesiones y las acciones que vinieron después.",
				],
			},
			{
				heading: "Relación con HumanAuthn",
				paragraphs: [
					"En un despliegue que integra HumanAuthn con un proveedor de identidad, la verificación de la persona puede formar parte de la decisión de autenticación del proveedor. SAML u OpenID Connect comunican entonces un resultado aceptado a las aplicaciones que participan.",
					"La integración debe definir cuándo se exige la verificación, cómo se asocia con la cuenta y cómo su resultado influye en lo que pide la aplicación. La verificación humana, la federación, el aprovisionamiento de cuentas y los permisos de la aplicación siguen siendo responsabilidades distintas dentro del sistema completo de SSO.",
				],
			},
		],
		related: ["Proveedor de identidad", "OpenID Connect", "SAML", "Autorización"],
		references: [
			"NIST SP 800-63C — federación",
			"OpenID Connect Core",
			"OWASP — gestión de sesiones",
			"RFC 9700 — seguridad de OAuth",
		],
	},
	{
		id: "bot",
		term: "Bot",
		aliases: [],
		title: "¿Qué es un bot? La actividad automatizada | HumanAuthn",
		description:
			"Aprenda qué son los bots, cómo la actividad automatizada afecta a los servicios en línea y en qué se diferencia la verificación humana de la autenticación de la cuenta y de la detección de bots.",
		topic: "Autenticación y protección contra amenazas",
		definition:
			"Un bot es una aplicación de software que realiza tareas de forma automática, a menudo al interactuar con sitios web, API u otros servicios en línea.",
		sections: [
			{
				heading: "¿Qué es un bot?",
				paragraphs: [
					"Un bot es software que realiza tareas de forma automática. Algunos bots envían solicitudes directamente a interfaces de programación de aplicaciones. Otros operan navegadores, siguen enlaces, completan formularios o procesan la información que devuelve un servicio. Pueden ejecutarse con un calendario, responder a eventos o actuar según las instrucciones de una persona.",
					"La automatización puede prestar servicios útiles. Los rastreadores de los motores de búsqueda descubren páginas, las herramientas de monitoreo comprueban la disponibilidad y las integraciones de negocio mueven información entre sistemas. Un bot de atención al cliente puede responder preguntas habituales. Que una acción esté automatizada no decide si está permitida.",
					"Los bots maliciosos usan la automatización para buscar un resultado no deseado. Pueden probar credenciales robadas, crear cuentas abusivas, enviar spam o reclamar de forma repetida ofertas limitadas. Un solo programa automatizado puede hacer muchos intentos con más rapidez que una persona que trabaja de forma manual.",
					"Los agentes de IA pueden elegir herramientas y actuar en nombre de un usuario. Los servicios que reciben esas acciones siguen teniendo que determinar si están autorizadas.",
				],
			},
			{
				heading: "¿Cómo funcionan los bots?",
				steps: [
					"Un programa recibe un objetivo, un calendario o un evento. Sus instrucciones indican a qué servicio se dirige y qué intenta hacer.",
					"Interactúa con una interfaz. Puede ser una API documentada, una página web pública o un navegador controlado por software de automatización.",
					"Procesa la respuesta. El programa puede extraer información, actualizar su estado o decidir si continúa.",
					"Repite o cambia su comportamiento. Algunos bots siguen una secuencia fija; otros adaptan el paso siguiente a los resultados.",
					"El servicio que recibe la actividad la evalúa según sus políticas de acceso y de abuso. Puede permitir la solicitud, limitarla, plantear un desafío o bloquearla.",
				],
				after: [
					"Una botnet coordina actividad desde muchos dispositivos, a menudo sin el consentimiento de sus propietarios. Las solicitudes repartidas pueden hacer menos eficaces los controles basados en una sola dirección IP.",
					"Los patrones de tráfico dan indicios, pero ninguna señal explica por sí sola cada solicitud. Una integración útil puede generar un gran volumen, y una actividad dañina puede ser deliberadamente lenta. Las aplicaciones tienen que evaluar el comportamiento dentro de sus propios flujos de trabajo.",
				],
			},
			{
				heading: "¿Por qué importan los bots?",
				paragraphs: [
					"Los bots pueden afectar la seguridad de las cuentas, la disponibilidad del servicio, los costos de operación y la equidad de los procesos en línea. Los registros automatizados pueden agotar incentivos, saturar a los equipos de moderación o crear cuentas que después se usan para el abuso. Los intentos automatizados de inicio de sesión pueden aprovechar la reutilización de contraseñas.",
					"Al mismo tiempo, bloquear toda automatización puede romper la indexación de búsqueda, las herramientas de accesibilidad, el monitoreo y las integraciones autorizadas. Una política útil distingue el propósito y los permisos de la actividad, y no trata a todo bot como un atacante.",
					"La organización debe identificar el resultado de negocio que necesita proteger. Una página de inicio de sesión, un reclamo de recompensa y un catálogo público de productos enfrentan abusos distintos. Los controles que protegen uno pueden resultar innecesariamente disruptivos, o insuficientes, para otro.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Una plataforma de recompensas ofrece un beneficio después del registro. Un atacante automatiza una gran cantidad de registros e intenta reclamar el beneficio de forma repetida. La plataforma ve formularios completos, pero un formulario completo no establece por sí solo que cada cuenta represente a una persona elegible distinta.",
					"La plataforma puede aplicar varios controles. Puede limitar los intentos, verificar la información de cuenta exigida, examinar los patrones de reclamo y pedir una verificación humana en el momento de entregar el beneficio. También debe definir cómo se establece la elegibilidad y cómo se revisa el abuso sospechoso.",
					"Esa actividad contrasta con una integración autorizada de un socio, que crea cuentas legítimas de clientes en un lote controlado. Los dos procesos están automatizados. Difieren en la autorización, en el propósito y en el tratamiento que les da la política de la plataforma.",
				],
			},
			{
				heading: "Detección de bots y verificación humana",
				paragraphs: [
					"La detección de bots evalúa si la actividad parece automatizada o abusiva. Un control de verificación humana pone a prueba una interacción concreta. La autenticación de la cuenta evalúa evidencia vinculada a una cuenta. La verificación de identidad trata los atributos de identidad que se declaran. Estos controles pueden apoyarse entre sí, pero responden preguntas distintas.",
					"La detección de vida puede ayudar a evaluar si una presentación biométrica proviene de una persona en vivo, según el modelo de amenazas del método. Un control exitoso no demuestra por sí solo la identidad legal, ni que la misma persona carezca de otras cuentas.",
					"La elegibilidad de una cuenta por persona exige una política adicional de unicidad y un mecanismo capaz de hacerla cumplir. Un sistema diseñado para no conservar una base de datos de rostros no debe describirse como si hiciera, de forma automática, una deduplicación biométrica de toda la población.",
					"Una persona también puede autorizar a un programa para que actúe después de una verificación. Que un ser humano haya estado presente en un momento no significa que cada solicitud posterior sea manual o esté permitida.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"Los controles se aplican donde el abuso crea valor: al crear una cuenta, al iniciar sesión, al recuperar el acceso, al comprar o al canjear un beneficio. Exigir el mismo desafío en cada página pública puede agregar fricción sin proteger el resultado que importa.",
					"Conviene combinar límites de frecuencia, controles de cuenta, monitoreo del comportamiento y validación de las solicitudes. Un límite de frecuencia puede tener que considerar la cuenta, la acción y otro contexto disponible, y no solo una dirección de red. Las API se protegen igual que las interfaces del navegador.",
					"Las personas que usan el servicio de forma legítima necesitan una vía para recuperarse de un rechazo falso. Hay que revisar cómo los desafíos afectan la accesibilidad, los dispositivos, las condiciones de red y a quienes no pueden completar la vía habitual. Las acciones legítimas que se completan se miden junto con los intentos bloqueados.",
					"Las observaciones que se conservan se limitan a un propósito justificado, con reglas definidas de acceso y de retención.",
				],
			},
			{
				heading: "Relación con HumanAuthn",
				paragraphs: [
					"HumanAuthn puede aportar verificación de la persona en pasos elegidos de un flujo de trabajo. Por ejemplo, una aplicación puede exigir la verificación antes de un cambio sensible de la cuenta o de un reclamo de beneficio, y después vincular el resultado con esa cuenta y con esa acción.",
					"La aplicación que lo rodea sigue teniendo que determinar la elegibilidad, impedir que el resultado se reutilice, monitorear el abuso y decidir si permite la automatización delegada. El papel de HumanAuthn se describe según las comprobaciones que la integración realmente realiza, incluidos los requisitos de prueba de vida o de comparación.",
				],
			},
		],
		related: ["CAPTCHA", "Detección de vida", "Relleno de credenciales", "Prueba de humanidad"],
		references: [
			"Documentación de Cloudflare sobre bots",
			"OWASP — relleno de credenciales",
			"OWASP — prevención del relleno de credenciales",
			"OWASP — amenazas automatizadas",
		],
	},
	{
		id: "encryption",
		term: "Cifrado",
		aliases: ["Encryption"],
		title: "¿Qué es el cifrado? Protección de datos | HumanAuthn",
		description:
			"Aprenda qué es el cifrado, cómo las claves protegen los datos y en qué se diferencia el cifrado de las funciones hash, de las firmas digitales y de la verificación de identidad.",
		topic: "Criptografía y seguridad",
		definition:
			"El cifrado es un proceso criptográfico que transforma datos legibles, llamados texto en claro, en texto cifrado que puede recuperarse con la clave de descifrado adecuada.",
		sections: [
			{
				heading: "¿Qué es el cifrado?",
				paragraphs: [
					"El cifrado transforma información legible en texto cifrado, de modo que su significado queda oculto para quien no tiene la capacidad de descifrado adecuada. La entrada legible se llama texto en claro. Un algoritmo criptográfico usa una clave y, cuando hace falta, parámetros adicionales para producir la salida protegida.",
					"La misma idea se aplica en varios contextos. Un dispositivo puede cifrar archivos en el almacenamiento, una aplicación puede cifrar campos elegidos de una base de datos y un protocolo de red puede cifrar mensajes en tránsito. Cada arreglo protege un límite distinto y tiene sus propios requisitos de gestión de claves.",
					"El cifrado atiende sobre todo la confidencialidad. Según la construcción, hacen falta otros mecanismos criptográficos para detectar una modificación no autorizada y para autenticar a las partes que se comunican. Los esquemas modernos de cifrado autenticado unen la confidencialidad con una comprobación de integridad de los mensajes protegidos.",
					"Conviene definir la amenaza que se atiende. El cifrado de disco, frente a quien copia el almacenamiento con el dispositivo apagado, protege de un modo distinto que los controles frente a un administrador o frente a un atacante que ya controla un dispositivo desbloqueado.",
				],
			},
			{
				heading: "¿Cómo funciona el cifrado?",
				steps: [
					"Identificar la información y los destinatarios autorizados. Decidir dónde ocurren el cifrado y el descifrado.",
					"Seleccionar una implementación criptográfica mantenida y obtener material de claves seguro. Evitar algoritmos inventados y claves predecibles.",
					"Cifrar el texto en claro con el nonce, el valor de inicialización o los datos asociados que el esquema exige.",
					"Almacenar o transmitir el texto cifrado y los parámetros necesarios que no son secretos. Proteger la clave por separado.",
					"Comprobar la protección de integridad y recuperar el texto en claro solo ante una solicitud autorizada.",
					"Gestionar la distribución, el acceso, la rotación y el retiro de las claves, y cualquier respaldo exigido.",
				],
				after: [
					"El cifrado simétrico usa una clave secreta compartida. Algoritmos como AES se usan de forma amplia, dentro de construcciones adecuadas, para proteger datos. La criptografía asimétrica usa un par de clave pública y clave privada, y puede respaldar el cifrado, las firmas o el establecimiento de claves, según el esquema.",
					"Muchos sistemas combinan los dos enfoques. Un protocolo puede usar criptografía asimétrica para autenticar un extremo o para establecer secretos compartidos, y después usar un cifrado simétrico eficiente para los datos de la aplicación. TLS 1.3 es un ejemplo de protocolo que coordina estas operaciones distintas.",
				],
			},
			{
				heading: "¿Por qué importa el cifrado?",
				paragraphs: [
					"El cifrado puede reducir lo que un atacante aprende del tráfico interceptado o de un almacenamiento copiado. Es especialmente útil cuando la información cruza sistemas que no necesitan, todos, acceder a su contenido. También permite diseños en los que el almacenamiento y el permiso para descifrar se gestionan por separado.",
					"El texto cifrado y las claves forman parte del mismo problema de seguridad. Si un atacante obtiene una clave de descifrado utilizable, puede acceder a la información protegida. Si controla un extremo después del descifrado, puede leer allí el texto en claro.",
					"La organización debe decidir, por lo tanto, qué compromisos atiende su diseño de cifrado. Etiquetas como almacenamiento cifrado o transporte cifrado describen protecciones concretas. No establecen que todo componente que maneja la información sea incapaz de leerla.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Un navegador envía un documento a un servicio web por HTTPS. TLS protege la conexión frente a la interceptación y la modificación que correspondan en la red. El servicio web termina esa conexión y procesa el documento como texto en claro dentro de su aplicación.",
					"El servicio cifra después el documento para almacenarlo. Esa segunda protección puede ayudar si se copia el almacenamiento subyacente, pero el servicio puede seguir teniendo la clave de descifrado. El cifrado en tránsito y el cifrado en almacenamiento resuelven partes distintas del problema.",
					"En un diseño de cifrado de extremo a extremo, los extremos previstos controlan la capacidad de descifrado, y no se pretende que los intermediarios reciban el texto en claro. Que un servicio cumpla esa descripción depende de su arquitectura completa, incluida la distribución de claves y la recuperación.",
				],
			},
			{
				heading: "El cifrado y otras operaciones criptográficas",
				paragraphs: [
					"Una función hash produce un resumen de una entrada. Sirve para fines como comprobar la coherencia de los datos, y no crea un texto cifrado que después se descifra. Guardar contraseñas exige mecanismos de hash de contraseñas o de derivación de claves diseñados para ese fin. No basta con un esquema de cifrado reversible.",
					"Una firma digital permite a quien verifica comprobar la integridad y el origen de la información firmada, bajo la clave y los supuestos de confianza que correspondan. La información firmada puede seguir siendo legible. Firmar no debe describirse como cifrar un documento con una clave privada.",
					"La codificación cambia la representación, por ejemplo al pasar bytes a texto Base64. No aporta confidencialidad. Un valor codificado puede leerlo quien conozca la representación.",
					"La derivación de claves crea material de claves a partir de otras entradas, según una construcción definida. Reconstruir una clave y cifrar datos con ella son operaciones separadas.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"El uso correcto exige bibliotecas criptográficas mantenidas y el cumplimiento de los requisitos del esquema elegido. El manejo del nonce, la verificación de integridad y la separación de claves forman parte de ese uso. Elegir un algoritmo conocido no compensa una implementación incorrecta.",
					"Conviene reducir la exposición del texto en claro y restringir el acceso a las claves. Un servicio de gestión de claves, o un recurso respaldado por hardware, puede ayudar a mantener esos límites, pero su eficacia depende de los permisos y del modelo de amenazas. Las claves no deben quedar en el código fuente ni en los registros de actividad.",
					"Las claves perdidas y las claves comprometidas se tratan por separado. Una clave perdida puede hacer irrecuperables los datos legítimos. Una clave comprometida puede exigir reemplazar credenciales y volver a proteger el texto cifrado existente, según el diseño. Los mecanismos de recuperación se evalúan como parte de la arquitectura de seguridad.",
					"La retención y la eliminación siguen importando. El cifrado no justifica una recopilación innecesaria, y borrar una copia de la clave no demuestra que todas las copias de los datos sean irrecuperables.",
				],
			},
			{
				heading: "Relación con HumanAuthn",
				paragraphs: [
					"HumanAuthn describe un enfoque que evita almacenar imágenes faciales o plantillas biométricas. Eso es distinto de guardar una plantilla biométrica cifrada. Una aplicación que integra la tecnología debe, aun así, proteger la otra información que recopila o conserva.",
					"Cuando un despliegue usa la verificación humana para permitir la regeneración de una clave, o una operación criptográfica, el método de verificación, el ciclo de vida de la clave y el esquema de cifrado se explican por separado. Poder verificar a una persona no establece, por sí solo, quién puede descifrar cada registro del sistema más amplio.",
				],
			},
		],
		related: ["Clave criptográfica", "Criptografía de clave pública", "Firma digital", "TLS"],
		references: [
			"Glosario de cifrado del NIST",
			"NIST FIPS 197 — AES",
			"RFC 8446 — TLS 1.3",
			"OWASP — almacenamiento criptográfico",
			"Descripción general de HumanAuthn",
		],
	},
	{
		id: "identity-provider",
		term: "Proveedor de identidad",
		aliases: ["IdP", "Identity Provider"],
		title: "¿Qué es un proveedor de identidad (IdP)? | HumanAuthn",
		description:
			"Aprenda qué hace un proveedor de identidad, cómo los IdP autentican a los usuarios y cómo las aplicaciones usan aserciones y tokens de identidad para establecer sesiones.",
		topic: "Gestión de identidad y acceso",
		definition:
			"Un proveedor de identidad (IdP) es un sistema que autentica a los usuarios y proporciona aserciones o tokens de identidad que las aplicaciones conectadas pueden validar y usar para establecer sus propias sesiones.",
		sections: [
			{
				heading: "¿Qué es un proveedor de identidad?",
				paragraphs: [
					"Un proveedor de identidad autentica a un sujeto y entrega un resultado en el que otro sistema puede confiar. En un despliegue habitual orientado a las personas, el sujeto es una persona con una cuenta, y la aplicación que confía usa la respuesta del proveedor para establecer una sesión local.",
					"El proveedor suele guardar o consultar registros de cuentas, autenticadores registrados y la política de autenticación. También puede entregar atributos, como un nombre, una dirección de correo electrónico o una organización. La aplicación que confía debe entender qué significa cada atributo y con qué nivel de confianza se estableció.",
					"La terminología cambia según el protocolo. OpenID Connect usa el término OpenID Provider. SAML usa proveedor de identidad y proveedor de servicios. Esas funciones describen una relación de confianza entre sistemas. No exigen que todo ocurra dentro de un solo producto.",
					"Un IdP puede atender cuentas de la fuerza laboral, de clientes o de socios. Sus políticas deben reflejar qué aplicaciones aceptan sus resultados.",
				],
			},
			{
				heading: "¿Cómo funciona un proveedor de identidad?",
				steps: [
					"Una aplicación determina en qué proveedor de identidad confía para el inicio de sesión pedido. En un servicio de varias organizaciones, esa decisión también puede depender de la organización o del tenant de la cuenta.",
					"La aplicación crea una solicitud de autenticación propia del protocolo. Incluye lo necesario para identificar al cliente y para proteger el intercambio que resulta.",
					"El proveedor localiza la cuenta y evalúa su sesión y sus requisitos de autenticación. Puede pedir una contraseña, un autenticador criptográfico u otro paso de verificación admitido.",
					"El proveedor emite una aserción, o una respuesta con token, para el destinatario previsto. La respuesta comunica un resultado de autenticación y la información de identidad permitida.",
					"La aplicación valida la respuesta y asigna el sujeto a la cuenta local correcta. Después crea una sesión según sus propias reglas.",
					"Los registros del proveedor y de la aplicación respaldan el monitoreo, la investigación y las operaciones del ciclo de vida de la cuenta, según la responsabilidad de cada uno.",
				],
				after: [
					"La confianza depende de algo más que reconocer el nombre de un proveedor. Las aplicaciones necesitan los identificadores de emisor correctos, la configuración de los extremos y el material criptográfico de verificación. También deben validar la audiencia prevista de la respuesta, los tiempos que importan y la relación con la solicitud.",
				],
			},
			{
				heading: "¿Por qué importan los proveedores de identidad?",
				paragraphs: [
					"Un IdP puede ofrecer a las aplicaciones conectadas un servicio de autenticación consistente. La organización puede introducir una verificación más fuerte, aplicar la política del lado del proveedor y reducir la cantidad de sistemas de credenciales independientes que cada persona tiene que gestionar.",
					"El proveedor también se vuelve una dependencia de seguridad importante. Quienes lo administran, sus claves de firma, la configuración del software y los procedimientos de recuperación afectan a las aplicaciones que confían en él. Una clave de firma robada y una cuenta de usuario ordinaria comprometida crean riesgos distintos, y exigen medidas de contención distintas.",
					"Una interrupción del proveedor puede afectar los inicios de sesión nuevos de un modo distinto que las sesiones que ya existen. Conviene definir procedimientos de emergencia y entender de qué depende cada aplicación.",
				],
			},
			{
				heading: "Un ejemplo práctico",
				paragraphs: [
					"Una empresa conecta su plataforma de atención al cliente con un IdP corporativo. Cuando un empleado abre la plataforma, el navegador se dirige al proveedor. Después de la autenticación, el proveedor devuelve un resultado destinado a la plataforma de soporte.",
					"La plataforma valida ese resultado y asigna el identificador de sujeto del proveedor a una cuenta de empleado. Después comprueba el rol de soporte antes de mostrar las solicitudes de los clientes. El IdP aporta evidencia de identidad; la aplicación controla el acceso a sus propios datos.",
					"Si el empleado cambia de rol, la empresa actualiza los permisos que correspondan. Si el empleado se va, la empresa desactiva la cuenta y atiende las sesiones que las aplicaciones todavía tengan abiertas, cuando haga falta. La federación de la autenticación no garantiza, por sí sola, que cada cambio del ciclo de vida haya llegado a cada servicio.",
				],
			},
			{
				heading: "Proveedores de identidad y verificación de identidad",
				paragraphs: [
					"La autenticación da confianza de que un reclamante controla autenticadores asociados con una cuenta. La verificación de identidad da confianza sobre los atributos de identidad que se declaran. Una persona puede autenticarse bien en una cuenta cuya identidad legal nunca se verificó.",
					"Una afirmación como una dirección de correo electrónico también exige interpretación. El proveedor puede haber comprobado el control de esa dirección, haberla recibido de quien administra o haberla aceptado tal como la escribió el usuario. La aplicación debe apoyarse en el significado documentado de la afirmación.",
					"Del mismo modo, una comparación facial con una referencia enrolada puede respaldar la continuidad con ese enrolamiento. No muestra por sí sola que el enrolamiento estuviera unido a un documento de identidad de una autoridad. El nivel de seguridad del proceso completo depende del enrolamiento y de la autenticación posterior.",
					"La autorización sigue siendo una decisión aparte. Recibir un identificador de sujeto autenticado no le dice a una aplicación que ese sujeto pueda aprobar facturas, ver todos los registros de clientes o administrar otro tenant.",
				],
			},
			{
				heading: "Consideraciones de implementación",
				paragraphs: [
					"Al vincular cuentas se usan identificadores estables y el contexto de emisor correcto. Un nombre visible no sirve como identificador de seguridad duradero. La vinculación por correo electrónico tiene que considerar si las direcciones pueden cambiar, reasignarse o aparecer a través de proveedores distintos.",
					"Se entregan solo los atributos que una aplicación necesita. Algunos diseños de federación admiten identificadores que difieren entre las partes de confianza, lo que reduce una correlación innecesaria. Las decisiones de privacidad cubren el contenido de la respuesta y los registros que se conservan del inicio de sesión.",
					"La rotación de las claves de firma y los cambios de configuración del proveedor se gestionan con cuidado. Las aplicaciones necesitan material de verificación vigente, y no deben aceptar una clave arbitraria que llegue en una respuesta no confiable. Se usan bibliotecas de protocolo mantenidas y se protegen los cambios de administración.",
					"El aprovisionamiento de cuentas, el desaprovisionamiento, la recuperación y la revocación de sesiones se definen de forma explícita. Cuando SCIM está disponible, puede ayudar a intercambiar cambios del ciclo de vida. La organización sigue teniendo que comprobar que las aplicaciones conectadas procesaron las actualizaciones previstas.",
					"La investigación debe poder hacerse sin guardar contraseñas, tokens utilizables o datos personales innecesarios. Los fallos de autenticación se distinguen de los fallos de validación de la federación y de los fallos al asociar cuentas.",
				],
			},
			{
				heading: "Relación con HumanAuthn",
				paragraphs: [
					"HumanAuthn puede aportar verificación de la persona dentro de un flujo de autenticación del IdP, cuando los sistemas están integrados con ese fin. La integración necesita una asociación clara entre la solicitud de verificación, la cuenta enrolada y el resultado que el proveedor acepta.",
					"El IdP emite la respuesta dirigida a la aplicación. La aplicación la valida y hace cumplir el acceso. La función de verificación de HumanAuthn permanece separada de los directorios, de la federación y de la autorización.",
				],
			},
		],
		related: ["Inicio de sesión único", "SAML", "OpenID Connect", "Verificación de identidad"],
		references: [
			"NIST SP 800-63C — federación",
			"OpenID Connect Core",
			"NIST — verificación de identidad",
			"RFC 7644 — SCIM",
		],
	},
];
