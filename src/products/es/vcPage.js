import { IA } from "../../pageA.js";
import {
	checkList,
	compare,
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
const FACE = "/es/products/face-authentication/";

const faceCheck = link(FACE, "verificación facial 1:1");

const FAQ = [
	{
		q: "¿Qué son las credenciales verificables?",
		a: "Un estándar del W3C para afirmaciones digitales, como un título o una identidad, que otros sistemas pueden comprobar. HumanAuthn emite credenciales en este formato y agrega la prueba de que la persona correcta las está presentando.",
	},
	{
		q: "¿Cómo demuestra HumanAuthn al titular?",
		a: "En la emisión, el rostro en vivo del titular se convierte en un token protegido y el rostro se descarta. En la presentación, solo ese mismo rostro en vivo puede reconstruir la clave, con prueba de vida en cada verificación.",
	},
	{
		q: "¿Cuál es la diferencia entre una identidad digital y una credencial verificable?",
		a: "Una identidad digital es un tipo de credencial verificable. El mismo formato también cubre títulos, licencias, membresías y resultados de KYC.",
	},
	{
		q: "¿Qué pasa si un titular pierde su teléfono?",
		a: "Las credenciales tienen respaldo de forma predeterminada. El titular las recupera en un dispositivo nuevo con su rostro, sin frase semilla.",
	},
	{
		q: "¿HumanAuthn guarda el rostro del titular?",
		a: "No. El rostro se convierte en un token protegido y se descarta. Solo el rostro en vivo del titular puede desbloquearlo, y el token se puede reemitir en cualquier momento.",
	},
	{
		q: "¿Quién controla las llaves?",
		a: "Se define en cada implementación. Tú decides cómo funcionan las llaves, el almacenamiento, el respaldo y la recuperación, y eso define hasta dónde llega la autocustodia.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const how = { href: "#steps", label: "Mira cómo funciona" };

export function vcDocumentEs() {
	const main = [
		hero({
			title: "Plataforma de credenciales verificables que demuestra quién las presenta",
			leadHtml: `Emite credenciales verificables del W3C que tus usuarios llevan como un código QR. HumanAuthn agrega una ${faceCheck} en vivo, para que sepas que quien muestra la credencial es la persona a quien se le emitió. Sin rostro guardado y con cifrado resistente a la computación cuántica integrado.`,
			primary: demo,
			secondary: how,
		}),
		gaps({
			title: "Una credencial válida no demuestra que sea la persona correcta",
			lead: "Las credenciales verificables demuestran que una afirmación es real. Por sí solas, no demuestran quién la porta.",
			gap: "✕ LA BRECHA",
			withHa: "✓ CON H/",
			items: [
				[
					"Las credenciales se comparten",
					esc("Cualquiera con el código QR o la billetera puede presentarla."),
					"Demostrada por el titular",
					`Una ${faceCheck} con prueba de vida confirma a la persona a quien se le emitió.`,
				],
				[
					"Teléfono perdido, credencial perdida",
					esc("Las credenciales atadas a la billetera pueden desaparecer con el dispositivo."),
					"Respaldo de forma predeterminada",
					esc("Los titulares recuperan sus credenciales en un dispositivo nuevo con su rostro."),
				],
				[
					"Datos sensibles expuestos",
					esc("Algunas afirmaciones contienen datos que no deberían estar abiertos para todos."),
					"Atributos cifrados",
					esc("Las afirmaciones públicas siguen visibles. Los datos sensibles se abren solo para el titular verificado."),
				],
			],
		}),
		steps({
			title: "Credenciales verificables en tres pasos",
			lead: "Emite, porta y verifica sobre un estándar que otros sistemas ya aceptan.",
			items: [
				["Emitir", esc("Emites una credencial firmada digitalmente, con afirmaciones públicas y atributos cifrados.")],
				["Portar", esc("El titular la lleva como un código QR, con respaldo de forma predeterminada.")],
				["Verificar", `El verificador comprueba la firma y una ${faceCheck} confirma al titular.`],
			],
			mocks: stepMocks(
				{ head: "Emitir", status: "Credencial firmada digitalmente" },
				{ head: "Portar", fields: ["Código QR", "Respaldo de forma predeterminada"], status: "El titular la lleva" },
				{ title: "Verificar", lines: ["Firma", "Verificación facial 1:1"], status: "Confirma al titular" },
			),
			cta: { href: "#steps", label: "Mira el flujo completo" },
		}),
		pointList({
			id: "different",
			title: "Por qué los emisores eligen HumanAuthn",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. Cada credencial queda ligada a una persona real, no solo a un teléfono.",
			items: [
				[IA.faceScan, esc("Tu rostro se convierte en la clave"), esc("Una nueva implementación de fuzzy extractors reconstruye una clave a partir de un rostro en vivo, así que nunca se almacena una plantilla.")],
				[IA.checkCircle, esc("Nada que vulnerar"), esc("Sin imágenes faciales, sin plantillas y sin base de datos biométrica.")],
				[IA.user, esc("1:1, nunca una búsqueda de rostros"), esc("Cada verificación compara un rostro en vivo con una identidad registrada.")],
				[IA.hashLock, esc("Tokens revocables y no vinculables"), esc("Los tokens no se pueden volver a convertir en un rostro ni vincular entre servicios, y se pueden reemitir en cualquier momento.")],
			],
		}),
		compare({
			title: "Credenciales estándar frente a credenciales ligadas al rostro",
			lead: "El mismo estándar del W3C. Una respuesta más sólida sobre quién la presenta.",
			left: "Credenciales estándar",
			right: "HumanAuthn",
			rows: [
				["Qué demuestra una verificación", "La afirmación es real y no fue alterada.", "La afirmación es real y el titular legítimo está presente."],
				["Teléfono perdido", "Reemitir la credencial y empezar de nuevo.", "Recuperarla en un dispositivo nuevo con el mismo rostro."],
				["Datos sensibles", "Protegidos por la billetera o la aplicación que los guarda.", "Cifrados hasta que se verifica el rostro del titular."],
			],
		}),
		finalBand({
			title: "¿Listo para emitir credenciales que demuestran al titular?",
			lead: "Mira cómo HumanAuthn encaja en tu flujo de emisión y verificación.",
			cta: { href: DEMO, label: "Agendar una demo en vivo" },
		}),
		checkList({
			title: "Credenciales verificables con cifrado resistente a la computación cuántica integrado",
			lead: "Los títulos, las licencias y las identidades siguen vigentes durante años. HumanAuthn los protege con cifrado resistente a la computación cuántica, para que sigan siendo confiables a medida que crece la computación cuántica.",
			lines: [
				"Sin imágenes ni plantillas faciales detrás de ninguna credencial",
				"Tokens faciales revocables que se pueden reemitir a medida que cambian los algoritmos",
				"Cifrado resistente a la computación cuántica, diseñado para resistir ataques de computadoras cuánticas",
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		industries({
			title: "Credenciales verificables para todo tipo de emisor",
			lead: "HumanAuthn funciona para cualquier organización que emite credenciales que las personas necesitan demostrar.",
			items: [
				[
					lineIcon('<path d="M4 6.5h6.2A1.8 1.8 0 0 1 12 8.3V19a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 6.5h-6.2A1.8 1.8 0 0 0 12 8.3V19a1.8 1.8 0 0 1 1.8-1.8H20z"/>'),
					esc("Universidades"),
					esc("Títulos e identidades estudiantiles que los egresados pueden demostrar en cualquier lugar."),
				],
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Gobiernos"),
					esc("eID y licencias que los ciudadanos llevan en su propio dispositivo."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Salud"),
					esc("Credenciales de pacientes para la atención y el acceso a los datos."),
				],
				[
					lineIcon('<rect x="3" y="6.5" width="18" height="12" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>'),
					esc("Bancos y fintech"),
					esc("Convierte una incorporación verificada en una credencial de KYC reutilizable."),
				],
			],
			cta: { href: DEMO, label: "Hablemos de tu caso de uso" },
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Emite credenciales. Conoce quién las tiene.",
			lead: "Mira cómo HumanAuthn emite y verifica una credencial en tu propio flujo.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/products/verifiable-credentials/",
		url: "https://humanauthn.com/es/products/verifiable-credentials/",
		title: "Plataforma de credenciales verificables | HumanAuthn",
		description:
			"Emite credenciales verificables del W3C que las personas llevan como un código QR, con una verificación facial 1:1 en vivo que demuestra al titular. Sin rostro guardado. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
