import { IA } from "../../pageA.js";
import {
	checkList,
	compare,
	esc,
	faq,
	finalBand,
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
const DOCS = "https://docs.verifik.co/verifik-es/intro/";
const PASSWORDLESS = "/es/products/passwordless-login/";
const SSO = "/es/products/passwordless-sso/";
const FACE = "/es/products/face-authentication/";
const DIGITAL = "/es/products/digital-id-platform/";

const FAQ = [
	{
		q: "¿Qué es el IAM de clientes (CIAM)?",
		a: "La gestión de identidad y acceso de clientes controla cómo se registran, ingresan y llegan a tus aplicaciones. HumanAuthn agrega una verificación facial 1:1 en vivo, para que cada sesión empiece con el cliente registrado, no solo con una credencial válida.",
	},
	{
		q: "¿Cuál es la diferencia entre el CIAM y el IAM de empleados?",
		a: "El CIAM es para tus clientes. El IAM de empleados es para tu personal. HumanAuthn está hecho para la identidad de clientes y la identidad digital, no para el IAM de empleados.",
		aHtml: `El CIAM es para tus clientes. El IAM de empleados es para tu personal. HumanAuthn está hecho para la identidad de clientes y la ${link(DIGITAL, "identidad digital")}, no para el IAM de empleados.`,
	},
	{
		q: "¿HumanAuthn puede funcionar con Okta o Auth0?",
		a: "Sí. Funciona junto a ellos como el paso que comprueba a la persona, sin agregar una base de datos de rostros a tu plataforma de identidad.",
	},
	{
		q: "¿Qué protocolos soporta HumanAuthn?",
		a: "SAML 2.0, OpenID Connect y passkeys (FIDO2 / WebAuthn), además de una API REST y un SDK de Node.js.",
	},
	{
		q: "¿HumanAuthn almacena los rostros de los clientes?",
		a: "No. Cada ingreso reconstruye una clave criptográfica a partir de un rostro en vivo y luego descarta la muestra facial. No se conservan imágenes ni plantillas faciales.",
	},
	{
		q: "¿Qué pasa si un cliente pierde su teléfono?",
		a: "Ingresa en un dispositivo nuevo con su rostro y conserva su cuenta. La identidad está ligada a la persona, no al teléfono.",
	},
];

const demo = { href: DEMO, label: "Solicitar una demo" };
const docs = { href: DOCS, label: "Ver la documentación para desarrolladores", external: true };

export function ciamDocumentEs() {
	const main = [
		hero({
			title: "Solución de IAM de clientes que reconoce a tu cliente, no solo su dispositivo",
			leadHtml: `Agrega HumanAuthn a tus aplicaciones y ofrece a tus clientes un ${link(PASSWORDLESS, "inicio de sesión sin contraseña")} y un ${link(SSO, "inicio de sesión único")} con una ${link(FACE, "verificación facial en vivo")}. Sin contraseñas, sin datos faciales almacenados y con cifrado resistente a la computación cuántica integrado.`,
			primary: demo,
			secondary: docs,
		}),
		pointList({
			title: "La mayoría de los CIAM comprueba credenciales, no personas",
			lead: "Las contraseñas, los códigos y las passkeys demuestran lo que alguien tiene. No demuestran quién está ingresando.",
			items: [
				[IA.hashLock, esc("Toma de cuentas"), esc("Las contraseñas robadas y los códigos obtenidos por phishing abren cuentas reales de clientes.")],
				[IA.user, esc("Cuentas compartidas"), esc("Un mismo inicio de sesión pasa entre amigos, familiares y revendedores.")],
				[IA.phone, esc("Bloqueos por teléfono perdido"), esc("Los ingresos atados al dispositivo convierten un teléfono nuevo en un ticket de soporte.")],
			],
		}),
		steps({
			title: "Gestión de identidad y acceso de clientes en tres pasos",
			lead: "HumanAuthn funciona como tu proveedor de identidad sobre los estándares que tus aplicaciones ya usan.",
			items: [
				[
					"Autenticar",
					`El cliente ingresa con una ${link(PASSWORDLESS, "passkey")} y una ${link(FACE, "coincidencia facial 1:1")} con prueba de vida.`,
				],
				["Federar", `HumanAuthn envía el resultado verificado por ${link(SSO, "SAML u OpenID Connect")}.`],
				["Autorizar", esc("Tu aplicación aplica sus propios permisos, controles de transacción y reglas de negocio.")],
			],
			mocks: stepMocks(
				{ head: "Autenticar", status: "Coincidencia facial 1:1" },
				{ head: "Federar", fields: ["SAML", "OpenID Connect"], status: "Resultado verificado" },
				{ title: "Autorizar", lines: ["Permisos", "Reglas de negocio"], status: "Tu aplicación" },
			),
			cta: docs,
		}),
		checkList({
			title: "Qué hace distinto a HumanAuthn",
			lead: "HumanAuthn convierte un rostro en vivo en una clave criptográfica. Compruebas al cliente real y nunca conservas su rostro.",
			lines: [
				"Una nueva implementación de fuzzy extractors, para que nunca se almacene una plantilla facial",
				"Sin imágenes faciales y sin una base de datos biométrica que pueda filtrarse",
				"Verificaciones 1:1 contra un solo cliente registrado, nunca una búsqueda de rostros",
				"Tokens revocables y no vinculables que se pueden reemitir en cualquier momento",
			],
		}),
		pointList({
			id: "platform",
			title: "Una plataforma de CIAM hecha para tus clientes",
			lead: "Una sola capa de identidad para el ingreso, el SSO y las acciones sensibles.",
			items: [
				[IA.passkey, link(PASSWORDLESS, "Inicio de sesión sin contraseña"), esc("Una passkey más una verificación facial. Sin contraseñas que restablecer.")],
				[IA.openid, link(SSO, "Inicio de sesión único"), esc("Un solo ingreso en todas tus aplicaciones por SAML u OpenID Connect.")],
				[IA.faceScan, esc("Verificación reforzada"), esc("Pide una verificación facial nueva antes de pagos o acciones sensibles.")],
				[IA.phone, esc("Sin bloqueos"), esc("Los clientes ingresan en un dispositivo nuevo con su rostro.")],
				[IA.browser, esc("Cualquier dispositivo con cámara"), esc("Teléfono, tableta o laptop, en tu aplicación o en la web.")],
			],
		}),
		compare({
			title: "HumanAuthn frente a Okta y Auth0 para identidad de clientes",
			lead: "Okta y Auth0 comprueban credenciales y dispositivos. HumanAuthn comprueba que esté el cliente correcto.",
			left: "Okta / Auth0",
			right: "HumanAuthn",
			rows: [
				["Qué demuestra un inicio de sesión", "El usuario tiene la contraseña, el factor MFA o la passkey correctos.", "Tu cliente registrado está presente, con una coincidencia facial 1:1 y prueba de vida."],
				["Biometría", "Se usa en el dispositivo para desbloquear un factor.", "Se comprueba contra el cliente registrado en tu servicio, sin una base de datos biométrica."],
				["Teléfono nuevo o perdido", "Un flujo de recuperación o un ticket de soporte.", "El mismo rostro, la misma cuenta en el dispositivo nuevo."],
			],
			note: "¿Ya usas Okta o Auth0? Ejecuta HumanAuthn junto a ellos como el paso que comprueba a la persona.",
			cta: { href: DEMO, label: "Hablemos de tu configuración" },
		}),
		finalBand({
			title: "¿Todo listo para agregar verificación facial al ingreso de tus clientes?",
			lead: "Mira cómo HumanAuthn encaja en tus aplicaciones y en tu configuración de identidad.",
			cta: { href: DEMO, label: "Agenda una demo en vivo" },
		}),
		pointList({
			title: "IAM de clientes con cifrado resistente a la computación cuántica integrado",
			lead: "Tu sistema de identidad de clientes guarda las claves de cada cuenta. HumanAuthn lo protege con cifrado resistente a la computación cuántica, para que los datos robados hoy no se puedan descifrar mañana.",
			items: [
				[IA.hashLock, esc("Sin contraseñas ni plantillas faciales"), esc("Nada almacenado que los atacantes puedan recopilar.")],
				[IA.credential, esc("Tokens faciales revocables"), esc("Reemite los tokens si un algoritmo se debilita. No hace falta un rostro nuevo.")],
				[IA.checkCircle, esc("Resistente a lo cuántico por defecto"), esc("Cifrado diseñado para resistir ataques de computadoras cuánticas.")],
			],
			cta: { href: DEMO, label: "Hablemos de seguridad cuántica" },
		}),
		industries({
			title: "IAM de clientes para negocios con cuentas de alto valor",
			lead: "Usa HumanAuthn donde una toma de cuentas te cueste dinero o confianza.",
			items: [
				[
					lineIcon('<path d="M4 10 12 5l8 5"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7"/><path d="M4 17h16M3 20h18"/>'),
					esc("Banca y fintech"),
					esc("Confirma al titular de la cuenta antes de transferencias y pagos."),
				],
				[
					lineIcon('<path d="M6.5 8h11l-.8 11.5H7.3L6.5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
					esc("Comercio electrónico y marketplaces"),
					esc("Mantén las cuentas de compradores y vendedores en las manos correctas."),
				],
				[
					lineIcon('<path d="M7.5 17.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .1 5.8z"/>'),
					esc("Cripto y Web3"),
					esc("Permite que los usuarios ingresen y recuperen billeteras con el rostro, en lugar de una frase semilla."),
				],
				[
					lineIcon('<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 13h2M9 12v2M16 12.2h.01M18 14.2h.01"/>'),
					esc("Videojuegos y boletería"),
					esc("Evita que se compartan las cuentas y mantén cada cuenta con su titular real."),
				],
			],
		}),
		faq(FAQ, "Preguntas frecuentes"),
		finalBand({
			title: "Ten la certeza de que cada ingreso es tu cliente.",
			lead: "Mira el IAM de clientes de HumanAuthn en tu propio flujo de ingreso.",
			cta: demo,
		}),
	].join("");

	return productDocument({
		locale: "es",
		path: "/es/solutions/customer-iam/",
		url: "https://humanauthn.com/es/solutions/customer-iam/",
		title: "Solución de IAM de clientes (CIAM) con verificación facial | HumanAuthn",
		description:
			"Solución de IAM de clientes con inicio de sesión sin contraseña, SSO por SAML y OpenID Connect, y una verificación facial 1:1 en vivo. Sin rostro almacenado. Solicita una demo.",
		faq: FAQ,
		main,
	});
}
