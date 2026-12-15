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
	stepMocks,
	steps,
} from "../shell.js";

const DEMO = "/es/book-meeting/";
const DIGITAL = "/es/products/digital-id-platform/";
const ENCRYPT = "/es/products/data-encryption/";
const FACE = "/es/products/face-authentication/";
const VC = "/es/products/verifiable-credentials/";

const FAQ = [
	{
		q: "¿Qué es la infraestructura de clave pública (PKI)?",
		a: "La PKI es el sistema de claves y certificados digitales que se usa para firmar, cifrar y demostrar identidad en línea. HumanAuthn ata esas claves a una persona en vivo, para que una clave funcione solo para su titular.",
	},
	{
		q: "¿En qué se diferencia HumanAuthn de la PKI tradicional?",
		a: "La PKI tradicional guarda las claves en un dispositivo, una tarjeta inteligente o un servidor. HumanAuthn reconstruye la clave a partir del rostro en vivo del titular y de datos aleatorios almacenados, así que la clave no queda atada a un solo dispositivo.",
	},
	{
		q: "¿HumanAuthn almacena rostros?",
		a: "No. El rostro se combina con datos aleatorios en un token protegido y luego se descarta. El token no se puede volver a convertir en un rostro.",
	},
	{
		q: "¿Qué pasa si alguien pierde su dispositivo?",
		a: "Reconstruye su clave en un dispositivo nuevo con su rostro. Sin frase semilla y sin ticket de soporte.",
	},
	{
		q: "¿Una foto o un deepfake puede reconstruir la clave?",
		a: "No. Cada verificación incluye prueba de vida, y solo el rostro en vivo de la persona registrada puede reconstruir la clave.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const how = { href: "#steps", label: "Mira cómo funciona" };
const chips = { gap: "✕ LA BRECHA", withHa: "✓ CON H/" };

export function pkiDocumentEs() {
	const main = [
		hero({
			title: "Infraestructura de clave pública donde la persona es la raíz de confianza",
			leadHtml: `Agrega HumanAuthn a tu PKI y ata las claves criptográficas a una persona real, no a un dispositivo ni a un archivo guardado. Las claves se reconstruyen a partir de una ${link(FACE, "verificación facial en vivo")}, sin almacenar el rostro y con cifrado resistente a la computación cuántica integrado.`,
			primary: demo,
			secondary: how,
		}),
		gaps({
			title: "La PKI demuestra una clave. No demuestra a la persona.",
			lead: "La PKI tradicional confía en quien tenga la clave. Las claves se pueden copiar, se pueden perder o las puede usar la persona equivocada.",
			...chips,
			items: [
				[
					"Claves atadas a un dispositivo",
					esc("Si se pierde el teléfono, la tarjeta o el archivo, la clave desaparece."),
					"Claves reconstruidas desde el rostro",
					esc("El titular reconstruye su clave en cualquier dispositivo con su rostro en vivo."),
				],
				[
					"Cualquiera que tenga la clave",
					esc("Una clave robada firma y descifra como si fuera el titular real."),
					"Solo el titular puede usarla",
					`Se necesita una ${link(FACE, "coincidencia facial 1:1")} con prueba de vida para reconstruir la clave.`,
				],
				[
					"Recuperación de claves difícil",
					esc("La recuperación depende de respaldos, frases semilla o equipos de soporte."),
					"Recuperación con el rostro",
					esc("Sin frase semilla y sin ticket de soporte."),
				],
			],
		}),
		steps({
			title: "Cómo funciona la PKI de HumanAuthn",
			lead: "Las contraseñas hicieron de un secreto la raíz de confianza. Las passkeys la pusieron en el dispositivo. HumanAuthn la pone en la persona.",
			items: [
				["Registrar", esc("Un rostro en vivo se combina con datos aleatorios de alta entropía en un token protegido. El rostro se descarta.")],
				["Reconstruir", esc("Un rostro en vivo con prueba de vida reconstruye la clave a partir del token. Una foto u otro rostro no pueden.")],
				["Usar", esc("La clave firma, descifra o demuestra la identidad, y tu aplicación recibe el resultado.")],
			],
			mocks: stepMocks(
				{ head: "Registrar", status: "Token protegido" },
				{ head: "Reconstruir", fields: ["Rostro en vivo", "Prueba de vida"], status: "Reconstruye la clave" },
				{ title: "Usar", lines: ["Firma", "Descifra"], status: "Tu aplicación recibe el resultado" },
			),
			cta: how,
		}),
		pointList({
			id: "different",
			title: "Por qué HumanAuthn es distinto",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. La clave pertenece a una persona y no se conserva ningún rostro.",
			items: [
				[IA.faceScan, esc("Tu rostro se convierte en la clave"), esc("Una nueva implementación de fuzzy extractors reconstruye una clave a partir de un rostro en vivo, así que nunca se almacena una plantilla.")],
				[IA.checkCircle, esc("Nada que filtrar"), esc("Sin imágenes faciales, sin plantillas y sin base de datos biométrica.")],
				[IA.user, esc("1:1, nunca una búsqueda de rostros"), esc("Cada verificación compara un rostro en vivo con una identidad registrada.")],
				[IA.hashLock, esc("Tokens revocables y no vinculables"), esc("Los tokens no se pueden volver a convertir en un rostro ni vincular entre servicios, y se pueden reemitir en cualquier momento.")],
			],
		}),
		pointList({
			id: "platform",
			tight: true,
			title: "Qué puedes hacer con claves ligadas al rostro",
			lead: "Una clave, atada a una persona, para muchas tareas.",
			items: [
				[IA.idCard, esc("Credenciales firmadas"), `Emite ${link(DIGITAL, "identidades digitales")} y ${link(VC, "credenciales")} firmadas digitalmente que otros sistemas pueden verificar.`],
				[IA.hashLock, link(ENCRYPT, "Cifrado de datos personales"), esc("Cifra los registros para su titular, para que solo esa persona pueda abrirlos.")],
				[IA.user, esc("Prueba de identidad"), esc("Confirma que quien tiene la clave es la persona registrada al ingresar o al presentar.")],
				[IA.credential, esc("Revocar y reemitir"), esc("Reemplaza un token expuesto sin cambiar el rostro que está detrás.")],
				[IA.phone, esc("Cualquier dispositivo con cámara"), esc("No hace falta una tarjeta inteligente ni un token de hardware.")],
			],
		}),
		finalBand({
			title: "¿Todo listo para atar tus claves a personas reales?",
			lead: "Mira cómo HumanAuthn encaja en tu PKI y en tu configuración de seguridad.",
			cta: { href: DEMO, label: "Agenda una demo en vivo" },
		}),
		checkList({
			title: "PKI con cifrado resistente a la computación cuántica integrado",
			lead: "Las computadoras cuánticas amenazan los algoritmos de clave pública sobre los que hoy corre la mayoría de las PKI. HumanAuthn protege las claves y los datos con un cifrado resistente a la computación cuántica, diseñado para resistirlas.",
			lines: [
				"Sin plantillas faciales y sin claves atadas a un solo dispositivo",
				"Tokens revocables que se pueden reemitir cuando cambian los algoritmos",
				"Cifrado resistente a la computación cuántica, diseñado para resistir ataques de computadoras cuánticas",
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		industries({
			title: "PKI para organizaciones que necesitan confiar en la persona",
			lead: "Usa HumanAuthn donde una clave o una firma deba pertenecer a una persona real y verificada.",
			items: [
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Gobierno"),
					esc("eID de la ciudadanía y registros firmados ligados a cada persona."),
				],
				[
					lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
					esc("Banca y fintech"),
					esc("Claves que solo el titular de la cuenta puede usar."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Salud"),
					esc("Registros de pacientes cifrados para el paciente."),
				],
				[
					lineIcon('<path d="M4 6.5h6.2A1.8 1.8 0 0 1 12 8.3V19a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 6.5h-6.2A1.8 1.8 0 0 0 12 8.3V19a1.8 1.8 0 0 1 1.8-1.8H20z"/>'),
					esc("Universidades"),
					esc("Títulos firmados y credenciales de estudiantes."),
				],
			],
			cta: { href: DEMO, label: "Hablemos de tu caso de uso" },
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Confía en la persona detrás de cada clave.",
			lead: "Mira la PKI de HumanAuthn en tu propio flujo de seguridad.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/products/public-key-infrastructure/",
		url: "https://humanauthn.com/es/products/public-key-infrastructure/",
		title: "Solución de PKI ligada a la persona | HumanAuthn",
		description:
			"Infraestructura de clave pública donde las claves se reconstruyen con una verificación facial 1:1 en vivo, sin quedar atadas a un dispositivo. Firma, cifra y recupera con el rostro. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
