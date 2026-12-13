/** Spanish guide: God Mode at the Border. Same slug and glossary ids as the English article. */

export const borderArticleEs = {
	slug: "god-mode-at-the-border",
	category: "cybersecurity",
	featured: true,
	date: "2026-12-12",
	title: "God Mode en la frontera: por qué falló el cifrado, y cómo lo cambian las claves ligadas a la persona",
	metaTitle: "God Mode en la frontera: por qué falló el cifrado | HumanAuthn",
	description:
		"Cómo fallaron los controles de acceso en los pasaportes de seis países, y qué cambia liberar la clave de un solo registro tras una verificación facial en el servidor.",
	summary:
		"En diciembre de 2026, Eaton Zveare mostró que los sistemas de pasaportes y visas de seis países devolvían registros de otras personas, a veces sin inicio de sesión. El Border Management Information System de Nigeria cifraba los registros de viajeros con AES, y el JavaScript de esa página igual podía descifrarlos.",
	glossaryTerms: ["encryption", "aes", "symmetric-encryption", "identity-provider", "tls", "public-key-infrastructure", "zero-trust"],
	glossaryLabels: {
		encryption: "Cifrado",
		aes: "AES",
		"symmetric-encryption": "Cifrado simétrico",
		"identity-provider": "Proveedor de identidad",
		tls: "TLS",
		"public-key-infrastructure": "Infraestructura de clave pública",
		"zero-trust": "Confianza cero",
	},
	referencesHeading: "Fuentes",
	referencesNote:
		"Las cifras y la descripción de las fallas salen del informe de Eaton Zveare. Dark Reading y ZeroHedge son cobertura secundaria. Si una nota añade un dato que el informe no respalda, esta guía no lo usa.",
	references: [
		{
			label: "Eaton Zveare, God Mode at the Border (10 de diciembre de 2026), informe principal",
			href: "https://eaton-works.com/2026/12/10/god-mode-at-the-border/",
		},
		{
			label: "Dark Reading, fallas God Mode y el control fronterizo (24 de noviembre de 2026), cobertura anterior a la presentación",
			href: "https://www.darkreading.com/vulnerabilities-threats/god-mode-flaws-wreak-border-control-havoc",
		},
		{
			label: "ZeroHedge, cobertura del informe God Mode at the Border (diciembre de 2026)",
			href: "https://www.zerohedge.com/technology/god-mode-border-researcher-finds-security-flaws-exposed-passports-world-leaders-bill",
		},
	],
	takeaways: [
		"En diciembre de 2026, Eaton Zveare informó que sistemas de pasaportes y visas de Nigeria, Etiopía, Fiyi, Sri Lanka, Zambia y Ghana devolvían registros de otras personas, a veces sin iniciar sesión. Zveare dice que esas vulnerabilidades ya están corregidas.",
		"El Border Management Information System de Nigeria devolvía registros de viajeros cifrados con AES, y el JavaScript de ese sitio los descifraba. El cifrado no detuvo a quien podía engañar a la página del BMIS.",
		"El informe de Zveare muestra cuatro fallas: falta de autenticación, cambiar un identificador para leer el registro de otra persona, una cuenta normal que llamaba funciones de administrador, y controles de acceso decididos en el navegador.",
		"El diseño de HumanAuthn deja las claves de descifrado fuera de la aplicación de pasaportes y libera un registro a la vez, solo después de una verificación facial en vivo en el servidor de un oficial inscrito. Un token del navegador no alcanza. La exportación masiva y los cambios de administración pueden exigir la verificación facial del administrador de la base de datos, o de dos administradores.",
		"La liberación de claves de HumanAuthn no reemplaza la autorización en el servidor, sacar los sistemas de pasaportes y visas de internet abierto, ni una prueba de seguridad independiente. Una verificación facial no es una certificación, y no habría vuelto correcta una API que cambia el identificador.",
	],
	intro: [
		"El 10 de diciembre de 2026, en Black Hat Europe en Londres, Eaton Zveare presentó un año de trabajo sobre sistemas de pasaportes, visas e inmigración de Nigeria, Etiopía, Fiyi, Sri Lanka, Zambia y Ghana. Las cifras de esta guía salen de su informe, God Mode at the Border. Zveare afirma que cada vulnerabilidad de ese informe ya está corregida y que no hay una amenaza activa. [[c:1]]",
		"El Border Management Information System (BMIS) de Nigeria cifraba los registros de viajeros con [[g:aes|AES]]. Zveare no rompió AES. La página del BMIS descifró los registros después de que Zveare evitó el control de acceso desde el navegador. Esta guía sigue el informe y después describe un diseño que deja las claves de descifrado fuera de la aplicación de pasaportes y las libera de un registro a la vez, solo después de una verificación facial en el servidor de un oficial inscrito.",
		"El diseño de HumanAuthn es un enfoque, no una certificación, y no una afirmación de que un control facial habría cerrado cada hueco en los sistemas de esos seis países. [[u:/learning/cybersecurity/if-rsa-2048-were-broken/|Si se rompiera RSA-2048]], en inglés, trata otra falla: la criptografía misma. En el caso del BMIS el cifrado AES aguantó. Las reglas alrededor de la clave de descifrado, no.",
	],
	sections: [
		{
			heading: "1. Qué pasó",
			blocks: [
				{
					p: "Nigeria fue el caso más grande del informe de Eaton Zveare. El resumen del informe cuenta unas 830.000 solicitudes internacionales de pasaporte en 54 embajadas, 2,47 millones de solicitudes nacionales desde el 13 de noviembre de 2023, 404.000 solicitudes de visa, 304.000 de e-visa y 262.000 registros de visa a la llegada, más 5 millones de registros anticipados de pasajeros en el Border Management Information System (BMIS). Esas cifras cuentan registros de esos sistemas, no personas únicas. El tablero de la oficina de pasaportes internacionales, revisado el 30 de enero de 2026, mostraba 370.000 solicitudes internacionales, 121.000 de ellas en Londres. La cifra de 370.000 es una foto de esa fecha, no un segundo total de 830.000. [[c:1]]",
				},
				{
					p: "El portal de administración de e-visa de Etiopía expuso cerca de 1,3 millones de solicitudes desde el 1 de octubre de 2022, y una búsqueda devolvió 334.000 solicitudes de 2025. El resumen de Zveare sobre el ImmiHub de Fiyi habla de 24.000 archivos de visa y permiso. En el relato detallado, poner el id de usuario del ImmiHub en 0 devolvió 26.000. El Readmission Case Management System (RCMS) de Sri Lanka tenía unas 40.000 causas presentadas por autoridades extranjeras. En el Immigration Management System (ZIMS) de Zambia, buscar el nombre John devolvió 87.000 registros de pasaporte. Una búsqueda del ZIMS sin parámetros superó el tiempo de espera, así que Zveare no publicó un conteo completo. Zveare lee una ficha de proyecto de dotGov Solutions como probablemente más de 1 millón de personas, y eso no es una extracción que haya terminado. Los id de visa del eCIMS de Ghana llegaron a 1.510.023, cerca de 1,51 millones, después de un muestreo sin huecos. [[c:1]]",
				},
				{
					p: "Los archivos que Zveare nombra incluyen a Bill Gates (Nigeria, Etiopía y Zambia), Sam Altman (Nigeria, 2023), el príncipe Harry, Meghan Markle y el príncipe Edward. Algunas solicitudes familiares del ImmiHub de Fiyi incluían datos de pasaporte de niños, y una solicitud del RCMS de la autoridad central de extranjería de Alemania incluía huellas. En Nigeria y Etiopía se podía llegar a pantallas para aprobar o rechazar una solicitud y para cambiar una tarifa. Zveare no probó el control que suspendería a las embajadas nigerianas para que dejaran de aceptar solicitudes. Zveare dice que cada problema del informe está corregido, con fechas distintas: la falla de la e-visa de Etiopía del 22 de febrero al 11 de junio de 2026, las fallas del ImmiHub de Fiyi del 4 de febrero al 12 de octubre, el RCMS de Sri Lanka y el ZIMS de Zambia a los pocos días de que el contratista recibiera el aviso, y los problemas que quedaban en Nigeria a lo largo de 2026. La conclusión de Zveare es que la mayoría de estos sistemas fronterizos no debería haber estado en internet abierto. [[c:1]]",
				},
			],
		},
		{
			heading: "2. Cómo pasó, en lenguaje claro",
			blocks: [
				{
					p: "El informe de Eaton Zveare muestra cuatro tipos de falla.",
				},
				{
					h3: "Sin inicio de sesión",
				},
				{
					p: "El Border Management Information System de Nigeria respondió a una consulta de viajero sin iniciar sesión. La respuesta era texto cifrado con AES, no un error. El Readmission Case Management System de Sri Lanka devolvió cuentas de usuario, incluidas cuentas de policía e inteligencia, a quien abriera la API de la lista de usuarios, y una consulta siguiente de una cuenta devolvió esa contraseña en texto plano. El sistema de visas eCIMS de Ghana sirvió una visa por id sin sesión. El ImmiHub de Fiyi devolvió códigos de verificación de correo, respuestas del CAPTCHA y contraseñas de un solo uso dentro de las respuestas de la API. [[c:1]]",
				},
				{
					h3: "Cambiar un identificador devolvía el registro de otra persona",
				},
				{
					p: "Zveare llama a este patrón autorización rota a nivel de objeto. Donde había una sesión, el servidor igual confiaba en el id del pedido. En el ImmiHub de Fiyi, poner el id de usuario de un filtro de solicitudes en 0 devolvió todas las solicitudes, y el mismo cambio de id funcionó en otras lecturas del ImmiHub. El Immigration Management System (ZIMS) de Zambia devolvió registros de pasaporte al buscar por nombre. Los id de visa del eCIMS de Ghana se podían recorrer hasta que se acababan los registros. [[c:1]]",
				},
				{
					h3: "Una cuenta normal podía llamar funciones de administrador",
				},
				{
					p: "El sitio público de e-visa de Etiopía y el portal de administración de los oficiales compartían APIs. Zveare cambió la cabecera clientClaim por un valor que ya estaba en su propio token, y entonces las llamadas de administrador funcionaron, incluida aprobar o rechazar. El ImmiHub de Fiyi aceptaba un token de solicitante común en APIs de administrador. La API de cuentas del eCIMS de Ghana devolvió una plantilla que se convirtió en una cuenta de superadministrador, y Zveare comprobó enseguida que esas APIs del eCIMS no verificaban la autenticación. [[c:1]]",
				},
				{
					h3: "El navegador decidía quién había entrado",
				},
				{
					p: "La oficina internacional de pasaportes de Nigeria usa Keycloak, un [[g:identity-provider|proveedor de identidad]], pero el JavaScript de la página decidía si el inicio de sesión había fallado y qué roles aplicaban. Zveare editó ese script, insertó los roles que la oficina esperaba, y la oficina se abrió. En el BMIS de Nigeria, cualquier contraseña servía en cuanto Zveare cambió el manejador de login para que toda respuesta contara como éxito. El portal de administración de Etiopía leía los roles desde el almacenamiento del navegador. El RCMS de Sri Lanka aceptaba un objeto de sesión armado en el navegador. El BMIS tenía verificación de varios factores, límites de IP y geocercado, y Zveare escribe que la API del BMIS no los hacía cumplir. [[c:1]]",
				},
			],
		},
		{
			heading: "3. Por qué el cifrado solo no protege",
			blocks: [
				{
					p: "El registro get-traveler del Border Management Information System (BMIS) de Nigeria estaba cifrado con [[g:aes|AES]]. El informe de Eaton Zveare no dice que haya atacado el cifrado. Zveare detuvo la página del BMIS dentro de su código de inicio de sesión, le pasó el texto cifrado, y la página descifró el registro de un viajero real. El [[g:encryption|cifrado]] aguantó. La rutina de descifrado ya vivía en el navegador, así que quien pudiera ejecutar la página del BMIS podía leer la fila. [[c:1]]",
				},
				{
					p: "El [[g:symmetric-encryption|cifrado simétrico]] sirve solo después de que una regla decide que este oficial puede usar la clave para este registro. Si el manejo de la clave está en la aplicación de pasaportes, engañar a esa aplicación abre la cerradura. [[g:tls|TLS]] protege la conexión. La [[g:public-key-infrastructure|infraestructura de clave pública]] comprueba el nombre de un servidor. Ni TLS ni el certificado notan un rol reescrito en el navegador. En el caso del BMIS, AES hizo su trabajo.",
				},
			],
		},
		{
			heading: "4. El modelo de HumanAuthn: un registro, una liberación",
			blocks: [
				{
					p: "El enfoque de HumanAuthn para un sistema de pasaportes o visas es liberar la clave por registro, con la decisión en el servidor. Ese enfoque no es un inicio de sesión que abre toda la base.",
				},
				{
					p: "Las claves de descifrado quedan fuera de la aplicación de pasaportes. La aplicación guarda texto cifrado y no tiene una clave que abra una fila cualquiera. Cuando un oficial abre a un viajero, HumanAuthn libera el descifrado de ese registro solo después de una verificación facial en vivo, coincidente con un oficial inscrito y autorizado para esa acción. La coincidencia se comprueba en el servidor. Un token o una bandera de rol en el navegador no alcanzan. Ese control hecho en el navegador es el que el login del BMIS de Nigeria y el portal de administración de e-visa de Etiopía le permitieron editar a Eaton Zveare.",
				},
				{
					p: "Una verificación facial no abre toda la tabla de registros. El descifrado masivo, la exportación de claves y los cambios de administración, como tarifas o la facultad de aprobar una visa, piden la verificación facial en vivo del administrador de la base de datos. Un despliegue puede exigir dos administradores, de modo que una cuenta robada o una persona de adentro no pueda abrir cada registro. Cada liberación queda registrada contra el oficial que pasó el control, no contra un nombre de usuario que el navegador inventó. El diseño supone un alta real y un servidor que le pregunta a HumanAuthn por la clave. HumanAuthn no certifica un despliegue fronterizo, y una verificación facial no reemplaza una política de autorización.",
				},
			],
		},
		{
			heading: "5. El mismo ataque, contra este diseño",
			blocks: [
				{
					p: "Un inicio de sesión falsificado en el navegador, como el que Eaton Zveare usó en el BMIS de Nigeria, todavía podría sacar texto cifrado de una API laxa. La clave de descifrado no está en la página del BMIS. HumanAuthn no libera esa clave, porque en el servidor no hubo una verificación facial en vivo de un oficial inscrito. Quien llama se queda con un registro cerrado.",
				},
				{
					p: "Cambiar un id, como hizo Zveare en el ImmiHub de Fiyi, debería rechazarse en el servidor. Si el control del id en el servidor también falta, la respuesta sigue siendo texto cifrado, sin la clave de descifrado, no un archivo descifrado por cada id. Dejar roto el control del id sigue siendo un defecto.",
				},
				{
					p: "Una contraseña o un token de sesión robados fallan en el paso de liberación de la clave de HumanAuthn. Esa liberación exige un rostro en vivo que coincida con el oficial inscrito. Una sesión copiada, un token de Keycloak editado de la oficina de pasaportes de Nigeria, o la cabecera clientClaim de Etiopía, los puede presentar el navegador. El servidor no trata esos valores del navegador como una persona. La exportación masiva y los cambios de tarifas, roles o reglas de visa piden la verificación facial del administrador de la base de datos, y pueden pedir un segundo administrador. Llamar en bucle la API de pasaportes nacionales de Nigeria, o la API de pasajeros del BMIS, no descifra los 2,47 millones de solicitudes nacionales ni los 5 millones de registros de pasajeros.",
				},
				{
					p: "Repetir los caminos de Zveare contra este diseño de claves no vuelve imposible cualquier otro error. Un oficial inscrito, frente a la cámara, todavía puede usar mal un registro que ese oficial tiene permitido abrir, y una API que devuelve el texto cifrado de otra persona sigue estando mal. El cambio que corresponde a este incidente es que engañar al navegador ya no libera la clave de descifrado.",
				},
			],
		},
		{
			heading: "6. Que el viajero lleve sus propios datos",
			blocks: [
				{
					p: "Gran parte de lo que encontró Eaton Zveare era una copia de un pasaporte o de un archivo de viaje, subida a una oficina interna expuesta a internet y dejada ahí. Zveare encontró la oficina internacional de pasaportes de Nigeria con una búsqueda en Bing de un login de back office. Menos copias completas de pasaporte significa una brecha más pequeña cuando falla una oficina de ese tipo. [[c:1]]",
				},
				{
					p: "HumanAuthn puede emitir un HumanID como credencial verificable: datos firmados, atributos sensibles cifrados, presentados en un código QR. El viajero presenta el código en la frontera. El control fronterizo verifica la firma, y un campo sensible se descifra solo con la misma regla por registro. El viajero prueba que la credencial es suya con una verificación facial en vivo contra la identidad inscrita. La oficina de pasaportes ya no necesita otra imagen completa del pasaporte en un portal público. Los registros anticipados de pasajeros y las listas de vigilancia que un gobierno ya guarda son un almacén aparte. Lo que se reduce es el conjunto de copias completas de pasaporte en oficinas expuestas a internet, como la oficina nigeriana que encontró Zveare.",
				},
			],
		},
		{
			heading: "7. Lo que HumanAuthn no reemplaza",
			blocks: [
				{
					p: "Una clave de descifrado condicionada al rostro no habría vuelto correcto el control de id del ImmiHub de Fiyi. Si cambiar un id devuelve el registro de otra persona, esa API sigue mal aunque el cuerpo sea texto cifrado. La autorización tiene que correr en el servidor para leer, buscar, aprobar y exportar. Los roles pertenecen a esa decisión del servidor, no a un JavaScript que el usuario puede editar.",
				},
				{
					p: "Eaton Zveare también escribe que la mayoría de los sistemas de los seis países no deberían haber estado en línea. Una red privada habría quitado el camino que usó Zveare, que empezó con una búsqueda en Bing de la oficina de pasaportes de Nigeria. El cifrado no es motivo para publicar en internet abierto la API get-traveler del BMIS de Nigeria. El eCIMS de Ghana guardaba las contraseñas como MD5 sin sal, y fallas como la lista de usuarios de Sri Lanka se veían abriendo una API en el navegador. Una prueba independiente antes de salir a producción, y otra después de un cambio grande, es la forma en que una agencia de inmigración encuentra esas fallas. HumanAuthn no hace esa prueba. La [[g:zero-trust|confianza cero]], en este caso, significa comprobar a la persona y la acción en el servidor cada vez, en lugar de confiar en la página del navegador. [[c:1]]",
				},
			],
		},
		{
			heading: "8. Lista corta para agencias de frontera e inmigración",
			blocks: [
				{
					ul: [
						"Dejar los sistemas de pasaportes, visas, listas de vigilancia y pasajeros fuera de internet abierto, detrás de una compuerta que no sea la propia aplicación de pasaportes o visas.",
						"Autorizar cada API en el servidor: lectura, búsqueda, aprobación, exportación y listas de usuarios.",
						"No confiar en un rol, una afirmación del token o una bandera de sesión que el navegador pueda reescribir.",
						"Cifrar los registros de pasaportes y visas, y dejar las claves de descifrado fuera del JavaScript del frontend.",
						"Liberar la clave de descifrado de un solo registro por vez, después de una verificación facial en el servidor de un oficial inscrito.",
						"Exigir la verificación facial en vivo del administrador de la base de datos, y considerar un segundo administrador, antes del descifrado masivo, la exportación de claves o un cambio de administración.",
						"Registrar cada liberación de clave contra el oficial que pasó el control facial.",
						"Dejar que el viajero presente una credencial firmada con campos cifrados, en lugar de otra copia completa del pasaporte en una oficina expuesta a internet.",
						"Encargar una prueba de seguridad independiente antes de salir a producción y después de cada cambio grande. Una verificación facial no reemplaza esa prueba.",
					],
				},
				{
					p: "Para recorrer la liberación de claves por registro de HumanAuthn sobre un sistema fronterizo que ya operas, agenda una reunión. El botón de abajo usa el mismo flujo de reserva que el resto del sitio.",
				},
			],
		},
	],
};
