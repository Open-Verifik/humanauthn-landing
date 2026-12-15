import { IA } from "../../pageA.js";
import {
	checkList,
	esc,
	faq,
	finalBand,
	gaps,
	hero,
	industries,
	lineIcon,
	link,
	pointList,
	productDocument,
	proof,
	stepMocks,
	steps,
} from "../shell.js";

const DEMO = "/es/book-meeting/";
const FACE = "/es/products/face-authentication/";

const FAQ = [
	{
		q: "¿Qué es el cifrado de datos personales?",
		a: "Bloquea nombres, números de identificación y datos de contacto para que solo las personas correctas puedan leerlos. Con HumanAuthn, los datos se cifran para su titular y se abren solo después de verificar el rostro en vivo de esa persona.",
	},
	{
		q: "¿Dónde se guarda la clave de cifrado?",
		a: "No se guarda como una clave lista para usar. HumanAuthn la reconstruye a partir del rostro en vivo del cliente y de datos aleatorios almacenados, y luego descarta la muestra facial.",
	},
	{
		q: "¿Qué pasa si vulneran nuestra base de datos?",
		a: "Los campos cifrados siguen ilegibles, porque abrirlos requiere el rostro en vivo del titular.",
	},
	{
		q: "¿HumanAuthn almacena los rostros de los clientes?",
		a: "No. No se conservan imágenes ni plantillas faciales. El token no se puede volver a convertir en un rostro, y se puede reemitir en cualquier momento.",
	},
	{
		q: "¿HumanAuthn nos hace cumplir el GDPR?",
		a: "HumanAuthn apoya la privacidad desde el diseño y las solicitudes de portabilidad de datos. El cumplimiento completo del GDPR también depende de cómo tu organización recopila y trata los datos personales.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const how = { href: "#steps", label: "Mira cómo funciona" };
const chips = { gap: "✕ LA BRECHA", withHa: "✓ CON H/" };

export function encryptionDocumentEs() {
	const main = [
		hero({
			title: "Solución de cifrado de datos personales que solo se abre para su titular",
			leadHtml: `Agrega HumanAuthn a tu aplicación y cifra los nombres, números de identificación y datos de contacto de tus clientes para la persona a la que pertenecen. Los registros se abren solo después de una ${link(FACE, "verificación facial en vivo")}, con cifrado resistente a la computación cuántica integrado.`,
			primary: demo,
			secondary: how,
		}),
		pointList({
			title: "Los datos cifrados son tan seguros como la clave",
			lead: "La mayoría de los sistemas cifra los datos personales y luego guarda las claves cerca de ellos. Una sola filtración puede exponer ambos.",
			items: [
				[IA.hashLock, esc("Las claves quedan junto a los datos"), esc("Quienes entran a tus servidores a menudo también llegan a las claves.")],
				[IA.user, esc("Demasiadas personas pueden leerlos"), esc("Administradores, proveedores y herramientas de soporte pueden abrir registros que no necesitan.")],
				[IA.doc, esc("El KYC se repite"), esc("Los clientes envían los mismos documentos a cada servicio nuevo.")],
			],
		}),
		steps({
			title: "Cómo funciona el cifrado de datos personales sin almacenar el rostro",
			lead: "El rostro en vivo del cliente reconstruye la clave. Sin ese rostro, el registro permanece cerrado.",
			items: [
				["Registrar", esc("Un rostro en vivo se combina con datos aleatorios en un token protegido. El rostro se descarta.")],
				["Cifrar", esc("Los datos personales se cifran para ese cliente y se guardan en tu base de datos.")],
				["Abrir", `Una ${link(FACE, "coincidencia facial 1:1")} con prueba de vida reconstruye la clave y abre el registro para el cliente correcto.`],
			],
			mocks: stepMocks(
				{ head: "Registrar", status: "Token protegido" },
				{ head: "Cifrar", fields: ["Nombres", "Números de identificación"], status: "Guardado en tu base de datos" },
				{ title: "Abrir", lines: ["Coincidencia facial 1:1", "Prueba de vida"], status: "Abre el registro" },
			),
			cta: how,
		}),
		checkList({
			title: "Por qué HumanAuthn es distinto",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. Proteges los datos y nunca conservas un rostro.",
			lines: [
				"Una nueva implementación de fuzzy extractors, para que nunca se almacene una plantilla facial",
				"Sin imágenes faciales y sin una base de datos biométrica que pueda filtrarse",
				"Verificaciones 1:1 contra una sola persona registrada, nunca una búsqueda de rostros",
				"Tokens revocables y no vinculables que se pueden reemitir en cualquier momento",
			],
		}),
		pointList({
			id: "platform",
			tight: true,
			title: "Software de cifrado de datos hecho para registros de clientes",
			lead: "Protege los datos personales que ya tienes.",
			items: [
				[IA.hashLock, esc("Los registros robados siguen ilegibles"), esc("Sin el rostro en vivo del titular, los campos cifrados no le sirven a un atacante.")],
				[IA.doc, esc("eKYC reutilizable"), esc("Verifica a un cliente una vez y reutiliza esos datos en lugar de repetir el KYC.")],
				[IA.user, esc("Portabilidad de datos"), esc("Autentica a los clientes que piden exportar o transferir sus datos, y apoya las solicitudes del Artículo 20 del GDPR.")],
				[IA.phone, esc("Cualquier dispositivo con cámara"), esc("Los clientes abren sus datos en un teléfono, una tableta o una laptop.")],
				[IA.browser, esc("API y SDK"), esc("Una API REST y un SDK de Node.js para integrarlo en tu plataforma.")],
			],
		}),
		finalBand({
			title: "¿Todo listo para cifrar los datos del cliente para su titular?",
			lead: "Mira cómo HumanAuthn encaja en tu base de datos y en los flujos de tus clientes.",
			cta: { href: DEMO, label: "Agenda una demo en vivo" },
		}),
		gaps({
			title: "Cifrado de datos con protección resistente a la computación cuántica integrada",
			lead: "Los atacantes roban datos cifrados hoy para abrirlos cuando las computadoras cuánticas estén listas. Los datos personales conservan valor durante años, así que su protección tiene que durar.",
			two: true,
			...chips,
			items: [
				[
					"Cosechar ahora, descifrar después",
					esc("Los registros robados hoy pueden abrirse con las computadoras cuánticas del futuro."),
					"Cifrado resistente a lo cuántico",
					esc("HumanAuthn protege cada registro con un cifrado diseñado para resistir ataques cuánticos."),
				],
				[
					"Claves guardadas junto a los datos",
					esc("Una sola filtración puede exponer los registros y las claves al mismo tiempo."),
					"Claves reconstruidas desde un rostro en vivo",
					esc("No hay una plantilla facial que robar, y los tokens se pueden reemitir en cualquier momento."),
				],
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		industries({
			title: "Cifrado de datos personales para industrias que guardan registros sensibles",
			lead: "Usa HumanAuthn donde tus clientes te confían sus datos personales.",
			items: [
				[
					lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
					esc("Banca y fintech"),
					esc("Mantén los números de identificación y los datos de KYC cerrados hasta verificar al titular de la cuenta."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Salud"),
					esc("Protege los registros de pacientes para que solo el paciente correcto pueda abrirlos."),
				],
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Gobierno"),
					esc("Mantén los datos de la ciudadanía detrás del propio rostro de cada persona."),
				],
				[
					lineIcon('<path d="M7.5 17.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .1 5.8z"/>'),
					esc("SaaS y servicios en línea"),
					esc("Protege los perfiles de clientes y los datos de contacto ante filtraciones."),
				],
			],
			cta: { href: DEMO, label: "Hablemos de tu caso de uso" },
		}),
		proof({
			title: "Ya protege datos personales en producción",
			leadHtml: `<a href="https://privateoffice.so/" target="_blank" rel="noopener">PrivateOffice.so</a> protege los datos personales de sus usuarios con el cifrado de HumanAuthn.`,
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Cifra los datos para su titular. No conserves rostros.",
			lead: "Mira el cifrado de datos de HumanAuthn en tus propios registros de clientes.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/products/data-encryption/",
		url: "https://humanauthn.com/es/products/data-encryption/",
		title: "Solución de cifrado de datos personales | HumanAuthn",
		description:
			"Cifra los datos personales para su titular. Los registros se abren solo tras una verificación facial 1:1 en vivo, así que los datos robados siguen ilegibles. Sin rostro almacenado. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
