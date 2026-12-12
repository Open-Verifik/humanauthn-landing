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
		"En diciembre de 2026 un investigador mostró que los sistemas de pasaportes y visas de seis países devolvían registros de otras personas, a veces sin inicio de sesión. Gran parte de los datos estaba cifrada. El navegador igual podía descifrarlos.",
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
		"En diciembre de 2026, Eaton Zveare informó que sistemas de pasaportes y visas de Nigeria, Etiopía, Fiyi, Sri Lanka, Zambia y Ghana devolvían registros de otras personas, a veces sin iniciar sesión. Dice que esas vulnerabilidades ya están corregidas.",
		"Los registros de viajeros de Nigeria estaban cifrados con AES. El JavaScript de la propia página los descifraba, así que el cifrado no detuvo a quien podía engañar a la aplicación.",
		"Las fallas fueron la falta de autenticación, cambiar un identificador para leer el registro de otra persona, una cuenta normal que llamaba funciones de administrador, y controles de acceso decididos en el navegador.",
		"El diseño de HumanAuthn deja las claves fuera de la aplicación y libera un registro a la vez, solo después de una verificación facial en vivo en el servidor de un oficial inscrito. Un token en el navegador no alcanza. La exportación masiva y los cambios de administración pueden exigir la verificación facial de uno o dos administradores.",
		"Ese diseño no reemplaza la autorización en el servidor, sacar estos sistemas de internet abierto, ni una prueba de seguridad independiente. Una verificación facial no es una certificación, y no habría vuelto correcta una API rota.",
	],
	intro: [
		"El 10 de diciembre de 2026, en Black Hat Europe en Londres, Eaton Zveare presentó un año de trabajo sobre sistemas de pasaportes, visas e inmigración de Nigeria, Etiopía, Fiyi, Sri Lanka, Zambia y Ghana. Las cifras de esta guía salen de su informe, God Mode at the Border. Afirma que cada vulnerabilidad descrita ya está corregida y que no hay una amenaza activa. [[c:1]]",
		"El sistema fronterizo de Nigeria cifraba los datos del viajero con [[g:aes|AES]]. No rompió AES. La aplicación lo trató como personal, o se saltó el control. Esta guía sigue el informe y después describe un diseño que deja las claves de descifrado fuera de la aplicación y las libera de un registro a la vez, solo después de una verificación facial en el servidor de un oficial inscrito.",
		"Es un enfoque de diseño, no una certificación, y no una afirmación de que un control facial habría cerrado cada hueco. [[u:/learning/cybersecurity/if-rsa-2048-were-broken/|Si se rompiera RSA-2048]], en inglés, trata otra falla: la criptografía misma. Aquí el cifrado aguantó. Las reglas alrededor de la clave, no.",
	],
	sections: [
		{
			heading: "1. Qué pasó",
			blocks: [
				{
					p: "Nigeria fue el caso más grande. El resumen cuenta unas 830.000 solicitudes internacionales de pasaporte en 54 embajadas, 2,47 millones de solicitudes nacionales desde el 13 de noviembre de 2023, 404.000 solicitudes de visa, 304.000 de e-visa, 262.000 registros de visa a la llegada y 5 millones de registros anticipados de pasajeros. Son registros de sistemas con nombre, no personas únicas. Un tablero revisado el 30 de enero de 2026 mostraba 370.000 solicitudes internacionales ese día, 121.000 de ellas en Londres. Es una foto de ese momento, no un segundo total de 830.000. [[c:1]]",
				},
				{
					p: "El portal de e-visa de Etiopía expuso cerca de 1,3 millones de solicitudes desde el 1 de octubre de 2022, y una búsqueda devolvió 334.000 registros de 2025. El resumen de Fiyi habla de 24.000 archivos de visa y permiso. El relato detallado dice que poner el id de usuario en 0 devolvió 26.000. El sistema de readmisión de Sri Lanka tenía unas 40.000 causas presentadas por autoridades extranjeras. En Zambia, buscar el nombre John devolvió 87.000 registros de pasaporte. Una búsqueda sin filtros superó el tiempo de espera, así que no hay un conteo completo. Interpreta una ficha del proveedor como probablemente más de 1 millón de personas, y eso no es una extracción terminada. Los id de visa de Ghana llegaron a 1.510.023, cerca de 1,51 millones, después de un muestreo sin huecos. [[c:1]]",
				},
				{
					p: "Entre los archivos con nombre están Bill Gates (Nigeria, Etiopía y Zambia), Sam Altman (Nigeria, 2023), el príncipe Harry, Meghan Markle y el príncipe Edward. Algunos incluían niños, y un archivo de Sri Lanka incluía huellas. También se podía llegar a pantallas para aprobar, rechazar y cambiar tarifas. No suspendió embajadas. Todo está corregido, con plazos distintos: Etiopía del 22 de febrero al 11 de junio de 2026, Fiyi del 4 de febrero al 12 de octubre, Sri Lanka y Zambia a los pocos días de que el contratista recibiera el aviso, y Nigeria a lo largo de 2026. Su conclusión es que la mayoría de estos sistemas no debería haber estado en internet abierto. [[c:1]]",
				},
			],
		},
		{
			heading: "2. Cómo pasó, en lenguaje claro",
			blocks: [
				{
					p: "El informe muestra cuatro tipos de falla.",
				},
				{
					h3: "Sin inicio de sesión",
				},
				{
					p: "El sistema fronterizo de Nigeria respondió a una consulta de viajero sin iniciar sesión. El cuerpo era texto cifrado, no un error. Sri Lanka entregó listas de usuarios, incluidas cuentas de policía e inteligencia, a quien abriera la API, y una llamada posterior devolvió contraseñas en texto plano. Ghana sirvió una visa por id sin sesión. Fiyi devolvió códigos de correo, respuestas del CAPTCHA y contraseñas de un solo uso dentro de la respuesta de la API. [[c:1]]",
				},
				{
					h3: "Cambiar un identificador devolvía el registro de otra persona",
				},
				{
					p: "Él llama a esto autorización rota a nivel de objeto. Donde había sesión, el servidor igual confiaba en el id del pedido. En Fiyi, poner el id de usuario de un filtro de solicitudes en 0 devolvió todos los archivos, y el mismo cambio funcionó en otras lecturas. Zambia buscaba por nombre. Los id de visa de Ghana se podían recorrer hasta que se acababan. [[c:1]]",
				},
				{
					h3: "Una cuenta normal podía llamar funciones de administrador",
				},
				{
					p: "El sitio público de Etiopía y el portal de los oficiales compartían APIs. Cambiar la cabecera clientClaim por un valor que ya estaba en su token hizo que las llamadas de administrador funcionaran, incluida aprobar o rechazar. Fiyi aceptaba un token común en APIs de administrador. La API de cuentas de Ghana devolvió una plantilla que se convirtió en superadministrador, y después comprobó que esas APIs no verificaban la autenticación. [[c:1]]",
				},
				{
					h3: "El navegador decidía quién había entrado",
				},
				{
					p: "La oficina de pasaportes de Nigeria usa Keycloak, un [[g:identity-provider|proveedor de identidad]], pero la página decidía si el login había fallado y qué roles aplicaban. Editar ese script e insertar los roles esperados abrió la oficina. En el sistema fronterizo, cualquier contraseña servía en cuanto toda respuesta contaba como éxito. Etiopía leía los roles desde el almacenamiento del navegador. Sri Lanka aceptaba un objeto de sesión armado en el navegador. Había verificación de varios factores, límites de IP y geocercado, y escribe que la API no los hacía cumplir. [[c:1]]",
				},
			],
		},
		{
			heading: "3. Por qué el cifrado solo no protege",
			blocks: [
				{
					p: "El registro del viajero estaba cifrado con AES. Nada en el informe dice que haya atacado el cifrado. Detuvo la página dentro de su propio código de login, le pasó el texto cifrado, y la página descifró a un viajero real. El [[g:encryption|cifrado]] aguantó. La rutina que lo deshace ya vivía en el navegador, así que quien pudiera ejecutar la página podía leer la fila. [[c:1]]",
				},
				{
					p: "El [[g:symmetric-encryption|cifrado simétrico]] sirve solo después de que una regla decide que esta persona puede usar la clave para este registro. Si ese manejo está en la aplicación, engañar a la aplicación abre la cerradura. [[g:tls|TLS]] protege la conexión. La [[g:public-key-infrastructure|infraestructura de clave pública]] comprueba el nombre de un servidor. Ninguna de las dos nota un rol reescrito en el navegador. El algoritmo hizo su trabajo.",
				},
			],
		},
		{
			heading: "4. El modelo de HumanAuthn: un registro, una liberación",
			blocks: [
				{
					p: "El enfoque de HumanAuthn es liberar la clave por registro, con la decisión en el servidor. No es un login que abre toda la base.",
				},
				{
					p: "Las claves que descifran las filas quedan fuera de la aplicación. El sistema de pasaportes guarda texto cifrado. No tiene una clave que abra una fila cualquiera. Cuando un oficial abre a un viajero, HumanAuthn libera el descifrado de ese registro solo después de una verificación facial en vivo, coincidente con un oficial inscrito y autorizado para esa acción. La coincidencia se comprueba en el servidor. Un token o una bandera de rol en el navegador no alcanzan: ese es el control que Nigeria y Etiopía dejaron en la página.",
				},
				{
					p: "Un control no abre la tabla. El descifrado masivo, la exportación de claves y los cambios de administración, como tarifas o la facultad de aprobar una visa, piden la verificación facial en vivo del administrador de la base de datos. Un despliegue puede exigir dos administradores, de modo que una cuenta robada o una persona de adentro no pueda abrir todo. Cada liberación queda registrada contra la persona que pasó el control, no contra un nombre de usuario que el navegador inventó. Esto supone un alta real y un servidor que le pregunta a HumanAuthn por la clave. No certifica un despliegue, y no reemplaza una política de autorización.",
				},
			],
		},
		{
			heading: "5. El mismo ataque, contra este diseño",
			blocks: [
				{
					p: "Un login falsificado en el navegador, como en el sistema fronterizo de Nigeria, todavía podría sacar texto cifrado de una API laxa. La clave no está en la página. HumanAuthn no la libera, porque en el servidor no hubo una verificación facial en vivo de un oficial inscrito. Quien llama se queda con un registro cerrado.",
				},
				{
					p: "Cambiar un id, como en Fiyi, debería rechazarse en el servidor. Si ese control también falta, la respuesta sigue siendo texto cifrado, sin la clave, no un archivo descifrado por cada id. Dejar roto el control del id sigue siendo un defecto.",
				},
				{
					p: "Una contraseña o un token robados fallan en el paso siguiente. La liberación exige un rostro en vivo que coincida con el oficial inscrito. Una sesión copiada, un token de Keycloak editado o la cabecera clientClaim de Etiopía los puede presentar la página. El servidor no los trata como una persona. La exportación masiva y los cambios de tarifas, roles o reglas de visa piden la verificación facial del administrador de la base, y pueden pedir un segundo administrador. Repetir la API no descifra el archivo nacional ni el conjunto de pasajeros.",
				},
				{
					p: "Esto no vuelve imposible cualquier otro error. Un oficial inscrito, frente a la cámara, todavía puede usar mal un registro que tiene permitido abrir, y una API que devuelve el texto cifrado de otra persona sigue estando mal. El cambio que corresponde a este incidente es otro: engañar a la página ya no engaña a la clave.",
				},
			],
		},
		{
			heading: "6. Que el viajero lleve sus propios datos",
			blocks: [
				{
					p: "Gran parte de lo filtrado era una copia de un pasaporte o de un archivo de viaje, subida a una oficina interna expuesta a internet y dejada ahí. Encontró la primera oficina nigeriana con una búsqueda en Bing. Menos copias completas significa una brecha más pequeña cuando esa oficina falla. [[c:1]]",
				},
				{
					p: "HumanAuthn puede emitir un HumanID como credencial verificable: datos firmados, atributos sensibles cifrados, presentados en un código QR. El viajero lo muestra en la frontera, el lector comprueba la firma, y un campo se descifra solo con la misma regla por registro. El viajero prueba que la credencial es suya con una verificación facial en vivo contra la identidad inscrita. La oficina ya no necesita otra imagen completa del pasaporte en un portal público. Los registros que la ley exige, incluidos los datos de pasajeros y las listas de vigilancia, se quedan. Lo que se reduce es el conjunto de copias completas en internet abierto.",
				},
			],
		},
		{
			heading: "7. Lo que HumanAuthn no reemplaza",
			blocks: [
				{
					p: "Una clave condicionada al rostro no habría vuelto correcta una API rota. Si cambiar un id devuelve el registro de otra persona, esa API sigue mal aunque el cuerpo sea texto cifrado. La autorización tiene que correr en el servidor para leer, buscar, aprobar y exportar. Los roles pertenecen a esa decisión, no a un JavaScript que el usuario puede editar.",
				},
				{
					p: "También escribe que la mayoría de estos sistemas no deberían haber estado en línea. Una red privada habría quitado el camino que usó, que empezó en un buscador. El cifrado no es motivo para publicar una API de viajeros. Ghana guardaba las contraseñas como MD5 sin sal, y varios de los otros errores se veían llamando una API desde el navegador. Una prueba independiente antes de salir a producción, y otra después de un cambio grande, es la forma en que una agencia lo encuentra. HumanAuthn no hace esa prueba. La [[g:zero-trust|confianza cero]], en este caso, significa comprobar a la persona y la acción en el servidor cada vez, en lugar de confiar en la página. [[c:1]]",
				},
			],
		},
		{
			heading: "8. Lista corta para agencias de frontera e inmigración",
			blocks: [
				{
					ul: [
						"Dejar los sistemas de pasaportes, visas, listas de vigilancia y pasajeros fuera de internet abierto, detrás de una compuerta que no sea la aplicación.",
						"Autorizar cada API en el servidor: lectura, búsqueda, aprobación, exportación y listas de usuarios.",
						"No confiar en un rol, una afirmación del token o una bandera de sesión que el navegador pueda reescribir.",
						"Cifrar los registros y dejar las claves fuera del JavaScript del frontend.",
						"Liberar la clave de un solo registro por vez, después de una verificación facial en el servidor de un oficial inscrito.",
						"Exigir la verificación facial en vivo de un administrador, y considerar un segundo administrador, antes del descifrado masivo, la exportación de claves o un cambio de administración.",
						"Registrar cada liberación contra la persona que pasó el control.",
						"Dejar que el viajero presente una credencial firmada con campos cifrados, en lugar de otra copia completa del pasaporte en línea.",
						"Probar antes de salir a producción y después de cada cambio grande. Una verificación facial no reemplaza esa prueba.",
					],
				},
				{
					p: "Para recorrer este diseño sobre un sistema que ya operas, agenda una reunión. El botón de abajo usa el mismo flujo de reserva que el resto del sitio.",
				},
			],
		},
	],
};
