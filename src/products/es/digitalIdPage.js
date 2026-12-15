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
const FACE = "/es/products/face-authentication/";

const FAQ = [
	{
		q: "¿Qué es una plataforma de identidad digital?",
		a: "Una plataforma para emitir, gestionar y verificar identidades en formato digital. Las identidades de HumanAuthn están firmadas, se portan como un código QR y solo las desbloquea el rostro en vivo del titular, sin guardar el rostro.",
	},
	{
		q: "¿Qué son las credenciales verificables?",
		a: "Un estándar del W3C para afirmaciones digitales que otros sistemas pueden comprobar. HumanAuthn emite identidades en este formato y agrega la prueba de que la persona correcta las está presentando.",
	},
	{
		q: "¿Qué pasa si un titular pierde su teléfono?",
		a: "Las identidades tienen respaldo de forma predeterminada. El titular las recupera en un dispositivo nuevo con su rostro, sin frase semilla ni ticket de soporte.",
	},
	{
		q: "¿HumanAuthn guarda el rostro del titular?",
		a: "No. El rostro se convierte en un token protegido y se descarta. Solo el rostro en vivo del titular puede desbloquearlo, y el token se puede reemitir en cualquier momento.",
	},
	{
		q: "¿Qué es el eKYC reutilizable?",
		a: "Verificar a una persona una vez y reutilizar esos datos en lugar de repetir el KYC en cada servicio. HumanAuthn mantiene esos datos cifrados hasta que se verifica el rostro de la persona correcta.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const how = { href: "#steps", label: "Mira cómo funciona" };
const faceCheck = link(FACE, "verificación facial 1:1");

export function digitalIdDocumentEs() {
	const main = [
		hero({
			title: "Plataforma de identidad digital que demuestra al titular",
			lead: "Emite identidades digitales firmadas para tus ciudadanos, estudiantes, pacientes o miembros. Las llevan como un código QR, con respaldo de forma predeterminada, y se demuestran con una verificación facial 1:1 en vivo. Sin rostro guardado y con cifrado resistente a la computación cuántica integrado.",
			primary: demo,
			secondary: how,
		}),
		gaps({
			title: "Una identidad digital solo funciona si sabes quién la porta",
			lead: "Las identidades físicas se pierden y se falsifican. Muchas identidades digitales viven en un solo teléfono y solo demuestran que existe una credencial.",
			gap: "✕ LA BRECHA",
			withHa: "✓ CON H/",
			items: [
				["Las identidades se pierden", esc("Un teléfono nuevo significa empezar de nuevo."), "Respaldo de forma predeterminada", esc("Los titulares recuperan su identidad con su rostro, sin frase semilla.")],
				["Las identidades se comparten", esc("Cualquiera que tenga el código QR puede mostrarlo."), "Demostrada por el titular", `Una ${faceCheck} confirma a la persona a quien se emitió la identidad.`],
				[
					"El KYC se repite",
					esc("Las personas verifican los mismos datos en cada servicio nuevo."),
					"eKYC reutilizable",
					esc("Verifica una vez y reutiliza los datos verificados entre servicios."),
				],
			],
		}),
		steps({
			title: "Emisión de identidad digital en tres pasos",
			lead: "Emite una vez. Llévala a donde sea. Demuéstrala cada vez.",
			items: [
				["Emitir", esc("Emites una identidad firmada digitalmente, con afirmaciones públicas y atributos cifrados.")],
				["Llevar", esc("El titular la lleva como un código QR, con respaldo de forma predeterminada.")],
				["Demostrar", `Una ${faceCheck} con prueba de vida confirma al titular legítimo.`],
			],
			mocks: stepMocks(
				{ head: "Emitir", status: "Identidad firmada digitalmente" },
				{ head: "Llevar", fields: ["Código QR", "Respaldo de forma predeterminada"], status: "El titular la lleva" },
				{ title: "Demostrar", lines: ["Verificación facial 1:1", "Prueba de vida"], status: "Titular legítimo" },
			),
			cta: { href: "#steps", label: "Mira el flujo completo" },
		}),
		pointList({
			id: "different",
			title: "Por qué los emisores eligen HumanAuthn",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. Demuestras que es la persona real y nunca conservas su rostro.",
			items: [
				[IA.faceScan, esc("Tu rostro se convierte en la clave"), esc("Una nueva implementación de fuzzy extractors reconstruye una clave a partir de un rostro en vivo, así que nunca se almacena una plantilla.")],
				[IA.checkCircle, esc("Nada que vulnerar"), esc("Sin imágenes faciales, sin plantillas y sin base de datos biométrica.")],
				[IA.user, esc("1:1, nunca una búsqueda de rostros"), esc("Cada verificación compara un rostro en vivo con una identidad registrada.")],
				[IA.hashLock, esc("Tokens revocables y no vinculables"), esc("Los tokens no se pueden volver a convertir en un rostro ni vincular entre servicios, y se pueden reemitir en cualquier momento.")],
			],
		}),
		pointList({
			id: "platform",
			tight: true,
			title: "Identidades digitales portables sobre credenciales verificables",
			lead: "Identidades basadas en estándares que permanecen con el titular.",
			items: [
				[IA.idCard, esc("Credenciales verificables del W3C"), esc("Identidades que otros sistemas pueden verificar.")],
				[IA.hashLock, esc("Atributos cifrados"), esc("Los datos sensibles se abren solo después de verificar el rostro correcto.")],
				[IA.user, esc("Opciones de autocustodia"), esc("Tú decides cómo funcionan las llaves, el almacenamiento y la recuperación en cada implementación.")],
				[IA.phone, esc("Cualquier dispositivo con cámara"), esc("No hace falta un lector especial.")],
			],
		}),
		finalBand({
			title: "¿Listo para emitir tus primeras identidades digitales?",
			lead: "Mira cómo HumanAuthn encaja en tu flujo de emisión y verificación.",
			cta: { href: DEMO, label: "Agendar una demo en vivo" },
		}),
		checkList({
			title: "Identidades digitales con cifrado resistente a la computación cuántica integrado",
			lead: "Las identidades digitales duran años, así que deben seguir siendo seguras a medida que crece la computación cuántica. HumanAuthn las protege con cifrado resistente a la computación cuántica.",
			lines: [
				"Sin imágenes ni plantillas faciales detrás de ninguna identidad",
				"Tokens faciales revocables que se pueden reemitir a medida que cambian los algoritmos",
				"Cifrado resistente a la computación cuántica, diseñado para resistir ataques de computadoras cuánticas",
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		industries({
			title: "Una solución de identidad digital para emisores públicos y privados",
			lead: "HumanAuthn es una sola plataforma para cualquier organización que emite identidades.",
			items: [
				[
					lineIcon('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 20h16"/>'),
					esc("Gobiernos"),
					esc("eID que los ciudadanos llevan y demuestran en su propio dispositivo."),
				],
				[
					lineIcon('<path d="M4 6.5h6.2A1.8 1.8 0 0 1 12 8.3V19a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 6.5h-6.2A1.8 1.8 0 0 0 12 8.3V19a1.8 1.8 0 0 1 1.8-1.8H20z"/>'),
					esc("Universidades"),
					esc("Identidades estudiantiles para servicios del campus, exámenes y acceso de egresados."),
				],
				[
					lineIcon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'),
					esc("Hospitales"),
					esc("Identidades de pacientes para la atención y el acceso a los datos."),
				],
				[
					lineIcon('<rect x="3" y="6.5" width="18" height="12" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>'),
					esc("Bancos y empresas"),
					esc("Convierte una incorporación verificada en una identidad reutilizable."),
				],
			],
			cta: { href: DEMO, label: "Hablemos de tu caso de uso" },
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Emite identidades que las personas llevan. Conoce quién las tiene.",
			lead: "Mira cómo HumanAuthn emite y verifica una identidad digital.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/products/digital-id-platform/",
		url: "https://humanauthn.com/es/products/digital-id-platform/",
		title: "Plataforma de identidad digital sin base de datos de rostros | HumanAuthn",
		description:
			"Emite identidades digitales firmadas que las personas llevan como un código QR, con respaldo de forma predeterminada y demostradas con una verificación facial 1:1. eKYC reutilizable, sin rostro guardado. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
