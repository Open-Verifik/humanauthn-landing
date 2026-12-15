import { IA } from "../../pageA.js";
import {
	compare,
	esc,
	faq,
	finalBand,
	gaps,
	hero,
	industries,
	link,
	pointList,
	productDocument,
	stepMocks,
	steps,
} from "../shell.js";

const DEMO = "/es/book-meeting/";
const PASSWORDLESS = "/es/products/passwordless-login/";
const SSO = "/es/products/passwordless-sso/";
const DIGITAL = "/es/products/digital-id-platform/";

const FAQ = [
	{
		q: "¿Qué es la autenticación facial?",
		a: "Confirma la identidad al comparar un rostro en vivo. Con HumanAuthn, el rostro en vivo reconstruye una clave criptográfica, así que demuestra a tu cliente registrado sin conservar ningún dato facial.",
	},
	{
		q: "¿Cuál es la diferencia entre autenticación facial y reconocimiento facial?",
		a: "El reconocimiento busca entre muchos rostros. La autenticación compara a una persona con una identidad. HumanAuthn solo hace verificaciones 1:1.",
	},
	{
		q: "¿HumanAuthn guarda imágenes o plantillas faciales?",
		a: "No. En el registro, el rostro se combina con datos aleatorios en un token protegido y luego se descarta. El token no se puede volver a convertir en un rostro y se puede revocar en cualquier momento.",
	},
	{
		q: "¿Una foto o un deepfake puede superar la verificación?",
		a: "No. Cada verificación incluye detección de prueba de vida, y solo el rostro en vivo de la persona registrada puede reconstruir la clave. Las fotos, las pantallas, las máscaras y las repeticiones fallan.",
	},
	{
		q: "¿HumanAuthn es lo mismo que Face ID?",
		a: "No. Face ID demuestra al dueño del teléfono. HumanAuthn demuestra a tu cliente registrado en cualquier dispositivo con cámara.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const how = { href: "#steps", label: "Mira cómo funciona" };

export function faceDocumentEs() {
	const main = [
		hero({
			title: "Solución de autenticación facial que no guarda rostros",
			lead: "Agrega autenticación facial a tu aplicación con nuestra API y nuestro SDK. HumanAuthn confirma a cada uno de tus clientes con una coincidencia facial 1:1 y prueba de vida en cada verificación. Sin imágenes faciales, sin plantillas y con cifrado resistente a la computación cuántica integrado.",
			primary: demo,
			secondary: how,
		}),
		pointList({
			title: "Una plantilla facial guardada es una contraseña que no puedes restablecer",
			lead: "Si se filtra una base de datos de rostros, los clientes no pueden cambiar su rostro. El desbloqueo facial del teléfono tiene otra brecha: demuestra al dueño del teléfono, no a tu cliente.",
			items: [
				[IA.hashLock, esc("Las plantillas pueden filtrarse"), esc("Una base de datos de rostros vulnerada expone datos que no se pueden revocar.")],
				[IA.phone, esc("El desbloqueo del teléfono demuestra el teléfono"), esc("La biometría del dispositivo confirma al dueño, no a tu cliente registrado.")],
				[IA.faceScan, esc("Deepfakes y repeticiones"), esc("Las fotos, las pantallas y las máscaras engañan a los sistemas que no tienen prueba de vida.")],
			],
		}),
		steps({
			title: "Cómo funciona la autenticación facial sin guardar el rostro",
			lead: "Los fuzzy extractors reconstruyen una clave criptográfica a partir de un rostro en vivo, así que nunca se conserva una plantilla.",
			items: [
				["Registrar", esc("Una muestra de rostro en vivo se convierte en un token protegido. La imagen del rostro se descarta.")],
				["Verificar", esc("Un rostro en vivo con prueba de vida reconstruye la clave. Una foto o un rostro distinto no pueden.")],
				["Demostrar", esc("Tu aplicación recibe un simple sí o no.")],
			],
			mocks: stepMocks(
				{ head: "Registrar", status: "Token protegido" },
				{ head: "Verificar", fields: ["Rostro en vivo", "Prueba de vida"], status: "Reconstruye la clave" },
				{ title: "Demostrar", lines: ["Sí o no", "Tu aplicación"], status: "Un simple sí o no" },
			),
			cta: how,
		}),
		pointList({
			id: "different",
			title: "Por qué el software de autenticación facial de HumanAuthn es diferente",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. Demuestras que es la persona real y nunca conservas su rostro.",
			items: [
				[IA.user, esc("Verificación facial 1:1"), esc("Cada verificación compara un rostro en vivo con una identidad registrada.")],
				[IA.faceScan, esc("Prueba de vida en cada verificación"), esc("Detiene fotos, pantallas, máscaras y ataques de repetición.")],
				[IA.hashLock, esc("Tokens faciales revocables"), esc("Si un token queda expuesto, emite uno nuevo. El rostro nunca tiene que cambiar.")],
				[IA.phone, esc("Cualquier dispositivo con cámara"), esc("Teléfono, tablet o laptop. Sin hardware especial.")],
				[IA.doc, esc("API y SDK"), `API REST, SDK de Node.js, ${link(SSO, "SAML y OpenID Connect")}.`],
			],
		}),
		compare({
			title: "Por qué HumanAuthn supera el desbloqueo facial del teléfono",
			lead: "El desbloqueo facial del teléfono solo demuestra quién es dueño del teléfono. HumanAuthn demuestra que es el cliente registrado en tu servicio, en cualquier dispositivo.",
			left: "Desbloqueo facial del teléfono",
			right: "HumanAuthn",
			rows: [
				["Qué aprende tu aplicación", "Un sí del teléfono.", "Que tu cliente específico está presente."],
				["Dónde funciona", "Solo en ese teléfono.", "Cualquier dispositivo con cámara."],
				["Teléfono nuevo o perdido", "Empezar de nuevo.", "El mismo rostro, la misma identidad."],
			],
		}),
		finalBand({
			title: "¿Listo para ver autenticación facial sin una base de datos de rostros?",
			lead: "Agenda una demo personalizada y pruébala en tu propio flujo de inicio de sesión.",
			cta: { href: DEMO, label: "Agendar una demo en vivo" },
		}),
		gaps({
			title: "Autenticación facial con cifrado resistente a la computación cuántica integrado",
			lead: "Una contraseña robada se puede restablecer. Una plantilla facial robada, no. Eso convierte a la biometría almacenada en el peor dato que se puede perder ante futuros ataques cuánticos. HumanAuthn no guarda ninguna y protege cada token con cifrado resistente a la computación cuántica.",
			two: true,
			gap: "✕ LA BRECHA",
			withHa: "✓ CON H/",
			items: [
				[
					"Plantillas faciales almacenadas",
					esc("Una plantilla robada hoy puede descifrarse mañana, y el rostro nunca se puede restablecer."),
					"Ningún rostro guardado",
					esc("No hay una plantilla que robar, ni ahora ni después."),
				],
				[
					"Credenciales fijas",
					esc("La mayoría de los sistemas no puede reemplazar una biometría una vez que queda expuesta."),
					"Tokens faciales revocables",
					esc("Reemplaza cualquier token sin cambiar el rostro que lo respalda, todo protegido con cifrado resistente a la computación cuántica."),
				],
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		industries({
			title: "Autenticación facial para el inicio de sesión, la recuperación y las acciones de alto riesgo",
			lead: "Usa HumanAuthn donde tu aplicación necesite saber que realmente es tu cliente: en banca, fintech, cripto, comercio electrónico y más.",
			items: [
				[IA.passkey, esc("Inicio de sesión de clientes"), `Agrega una verificación facial al ${link(PASSWORDLESS, "inicio de sesión con passkey")}.`],
				[IA.phone, esc("Recuperación de cuenta"), esc("Devuelve el acceso a tus clientes en un dispositivo nuevo, sin tickets de soporte.")],
				[IA.checkCircle, esc("Verificaciones reforzadas"), esc("Confirma a la persona correcta antes de pagos o cambios de perfil.")],
				[IA.idCard, link(DIGITAL, "Presentación de identidad digital"), esc("Demuestra que el titular es la persona a quien se emitió la identidad.")],
			],
			cta: { href: DEMO, label: "Hablemos de tu caso de uso" },
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Confirma que es tu cliente. No guardes rostros.",
			lead: "Mira la autenticación facial de HumanAuthn en tu propio flujo de inicio de sesión.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/products/face-authentication/",
		url: "https://humanauthn.com/es/products/face-authentication/",
		title: "Solución de autenticación facial, sin rostros guardados | HumanAuthn",
		description:
			"Una solución de autenticación facial con coincidencia 1:1 y prueba de vida en cada verificación. Sin imágenes ni plantillas faciales guardadas, lista para API y SDK. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
