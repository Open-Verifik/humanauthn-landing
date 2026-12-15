import { IA } from "../../pageA.js";
import {
	checkList,
	compare,
	esc,
	faq,
	finalBand,
	hero,
	link,
	pointList,
	productDocument,
	proof,
	stepMocks,
	steps,
} from "../shell.js";

const DEMO = "/es/book-meeting/";
const DOCS = "https://docs.verifik.co/verifik-es/intro/";
const PASSWORDLESS = "/es/products/passwordless-login/";
const FACE = "/es/products/face-authentication/";

const FAQ = [
	{
		q: "¿Qué es el SSO sin contraseña?",
		a: "Un solo inicio de sesión para muchas aplicaciones, sin contraseña. HumanAuthn agrega una verificación facial 1:1 en vivo a ese inicio de sesión, de modo que cada sesión empieza con la persona registrada, no solo con una credencial válida.",
	},
	{
		q: "¿Qué protocolos admite HumanAuthn?",
		a: "SAML 2.0 y OpenID Connect, además de una API REST y un SDK de Node.js.",
	},
	{
		q: "¿HumanAuthn guarda datos biométricos en mi proveedor de identidad?",
		a: "No. Cada inicio de sesión reconstruye una clave criptográfica a partir de un rostro en vivo y luego descarta la muestra facial. Ninguna imagen ni plantilla facial llega a tu IdP.",
	},
	{
		q: "¿HumanAuthn funciona con Okta o Auth0?",
		a: "Sí. Se ejecuta junto a ellos como el paso que verifica a la persona, sin agregar una base de datos de rostros a tu arquitectura de identidad.",
	},
	{
		q: "¿HumanAuthn reemplaza el IAM de empleados?",
		a: "No. Está pensado para la identidad de clientes y la identidad digital.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const docs = { href: DOCS, label: "Ver la documentación", external: true };

export function ssoDocumentEs() {
	const main = [
		hero({
			title: "Solución de SSO sin contraseña con verificación facial integrada",
			lead: "Ofrece a tus clientes un solo inicio de sesión en todas tus aplicaciones, con una verificación facial en vivo que confirma quién está detrás. Funciona con SAML y OpenID Connect, con cifrado resistente a la computación cuántica integrado.",
			primary: demo,
			secondary: docs,
		}),
		pointList({
			title: "Un inicio de sesión abre todas las aplicaciones. Tiene que ser la persona correcta.",
			lead: "El SSO facilita el ingreso, pero una credencial robada lo abre todo.",
			items: [
				[IA.passkey, esc("Una llave, muchas puertas"), esc("El robo de una sola cuenta llega a todas las aplicaciones conectadas.")],
				[IA.user, esc("Credenciales compartidas"), esc("Las contraseñas, los códigos y los dispositivos desbloqueados pasan de una persona a otra.")],
				[IA.phone, esc("Recuperación débil"), esc("Tras perder el teléfono, los flujos de restablecimiento son fáciles de explotar.")],
			],
		}),
		steps({
			title: "SSO verificado con el rostro, en tres pasos",
			lead: "Construido sobre los estándares que tus aplicaciones ya usan.",
			items: [
				[
					"Autenticar",
					`El cliente ingresa con una ${link(PASSWORDLESS, "passkey")} y una ${link(FACE, "coincidencia facial 1:1")} con prueba de vida.`,
				],
				["Federar", esc("HumanAuthn envía el resultado verificado por SAML u OpenID Connect.")],
				["Autorizar", esc("Cada aplicación aplica sus propios permisos y reglas de negocio.")],
			],
			mocks: stepMocks(
				{ head: "Autenticar", status: "Coincidencia facial 1:1" },
				{ head: "Federar", fields: ["SAML", "OpenID Connect"], status: "Resultado verificado" },
				{ title: "Autorizar", lines: ["Permisos", "Reglas de negocio"], status: "Cada aplicación" },
			),
			cta: docs,
		}),
		checkList({
			title: "Qué hace distinto a HumanAuthn",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. Demuestras que es la persona real y nunca conservas su rostro.",
			lines: [
				"Una nueva implementación de fuzzy extractors, para que nunca se almacene una plantilla facial",
				"Sin imágenes faciales y sin una base de datos biométrica que vulnerar",
				"Verificaciones 1:1 contra una sola identidad registrada, nunca una búsqueda de rostros",
				"Tokens revocables y no vinculables que se pueden reemitir en cualquier momento",
			],
		}),
		compare({
			title: "SSO estándar frente a SSO verificado con el rostro",
			lead: "Los mismos protocolos. Una respuesta más sólida sobre quién está ingresando.",
			left: "SSO estándar",
			right: "HumanAuthn",
			rows: [
				["Qué demuestra un inicio de sesión", "La contraseña, el código o la passkey correctos.", "La persona registrada está presente."],
				["Biometría", "Se desbloquea de forma local en el dispositivo del usuario.", "Se comprueba contra la persona registrada en tu servicio, sin base de datos."],
				["Teléfono perdido", "Un flujo de restablecimiento y un ticket de soporte.", "Se ingresa en el dispositivo nuevo con el mismo rostro."],
			],
		}),
		pointList({
			id: "platform",
			title: "Inicio de sesión único que verifica a la persona, no solo la credencial",
			lead: "Agrega HumanAuthn a tu SSO sin reconstruir tu arquitectura.",
			items: [
				[IA.openid, esc("Protocolos estándar"), esc("Conserva los flujos de SAML u OpenID Connect que ya operas.")],
				[IA.checkCircle, esc("Empieza en pequeño"), esc("Agrega el SSO verificado con el rostro a un flujo primero y luego extiéndelo.")],
				[IA.faceScan, esc("Verificaciones reforzadas"), esc("Pide una verificación facial nueva antes de pagos o acciones de administración.")],
				[IA.doc, esc("Listo para desarrolladores"), esc("API REST y SDK de Node.js para flujos a medida.")],
			],
		}),
		finalBand({
			title: "¿Listo para agregar verificaciones faciales a tu SSO?",
			lead: "Mira cómo HumanAuthn encaja junto a tus aplicaciones y tu configuración de identidad actuales.",
			cta: { href: DEMO, label: "Agendar una demo en vivo" },
		}),
		pointList({
			title: "SSO protegido con cifrado resistente a la computación cuántica",
			lead: "Tu proveedor de identidad es un objetivo prioritario para quienes roban datos hoy y los descifran después con computadoras cuánticas. HumanAuthn lo protege con cifrado resistente a la computación cuántica.",
			items: [
				[IA.hashLock, esc("Sin almacén biométrico en tu IdP"), esc("Sin contraseñas ni plantillas faciales que un atacante pueda recolectar.")],
				[IA.credential, esc("Tokens faciales revocables"), esc("Reemite los tokens si un algoritmo se debilita. No hace falta un rostro nuevo.")],
				[IA.checkCircle, esc("Resistente a la computación cuántica de forma predeterminada"), esc("Cifrado resistente a la computación cuántica, diseñado para resistir ataques de computadoras cuánticas.")],
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		proof({
			title: "Funciona con el SSO que ya tienes",
			lead: "Ejecuta HumanAuthn como tu proveedor de identidad, o junto a Okta o Auth0, como el paso que verifica a la persona.",
			cta: { href: DEMO, label: "Hablemos de tu configuración" },
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Un inicio de sesión. La persona correcta. Todas las aplicaciones.",
			lead: "Mira el SSO de HumanAuthn verificado con el rostro en tus propias aplicaciones.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/products/passwordless-sso/",
		url: "https://humanauthn.com/es/products/passwordless-sso/",
		title: "Solución de SSO sin contraseña con verificación facial | HumanAuthn",
		description:
			"Una solución de SSO sin contraseña sobre SAML y OpenID Connect que confirma a la persona registrada con una verificación facial en vivo. Sin datos faciales guardados. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
