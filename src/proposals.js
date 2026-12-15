import "./styles.css";
import "./a.css";
import "./b.css";
import { COPY_A } from "./copyA.js";
import { FLOW_OPTIONS, flowMarkup, staticMarkup } from "./howMotion.js";
import { SOLUTION_GROUPS, solutionMarkup } from "./solutionMotion.js";

const params = new URLSearchParams(window.location.search);
const lang = params.get("lang") === "es" ? "es" : "en";
const copy = {
	en: {
		kicker: "Preview only",
		title: "How it works, four ways",
		lead: "Homepage Variant A uses option B, Morph. Each step also has a static image and the other loops, so you can compare. Nothing here is linked from the site.",
		home: "Open Variant A",
		other: "Ver en español",
		otherHref: "/proposals/how-it-works/?lang=es",
		solutionsTitle: "Solution cards",
		solutionsLead: "Not on the homepage yet. Each loop plays on the same dark purple as the Digital ID, Customer IAM, and Data protection cards.",
	},
	es: {
		kicker: "Solo vista previa",
		title: "Cómo funciona, cuatro opciones",
		lead: "La variante A de la página de inicio usa la opción B, Transformación. Cada paso también tiene una imagen fija y los otros bucles, para comparar. Esta página no está enlazada desde el sitio.",
		home: "Abrir la variante A",
		other: "View in English",
		otherHref: "/proposals/how-it-works/",
		solutionsTitle: "Tarjetas de soluciones",
		solutionsLead: "Todavía no están en la página de inicio. Cada bucle usa el mismo violeta oscuro de las tarjetas de identidad digital, IAM de clientes y protección de datos.",
	},
}[lang];

const steps = COPY_A[lang].how.steps;

document.documentElement.lang = lang;
document.body.classList.add("va", "ha-proposals");
document.getElementById("app").innerHTML = `
	<main class="ha-proposals__main">
		<div class="va-container">
			<p class="ha-proposals__kicker">${copy.kicker}</p>
			<h1>${copy.title}</h1>
			<p class="ha-proposals__lead">${copy.lead}</p>
			<p class="ha-proposals__links"><a href="/?variant=a">${copy.home}</a><a href="${copy.otherHref}">${copy.other}</a></p>
			${steps
				.map((step, index) => {
					const cards = FLOW_OPTIONS.map((option) => {
						const visual = option.id === "static" ? staticMarkup(step, index) : flowMarkup(step, option.id, index);
						return `<article class="va-step">
							<p class="va-step__label">${option.title[lang]}</p>
							${visual}
							<p>${option.body[lang]}</p>
						</article>`;
					}).join("");
					return `<section class="ha-proposals__step">
						<h2>${step.label}</h2>
						<div class="ha-proposals__grid">${cards}</div>
					</section>`;
				})
				.join("")}
			<section class="ha-proposals__step" id="solutions">
				<h2>${copy.solutionsTitle}</h2>
				<p class="ha-proposals__lead">${copy.solutionsLead}</p>
				${SOLUTION_GROUPS.map((group) => {
					const cards = group.options
						.map(
							(option) => `<article class="va-step">
							<p class="va-step__label">${option.title[lang]}</p>
							${solutionMarkup(group.id, option.id)}
							<p>${option.body[lang]}</p>
						</article>`,
						)
						.join("");
					return `<section class="ha-proposals__step">
						<h3>${group.title[lang]}</h3>
						<div class="ha-proposals__grid">${cards}</div>
					</section>`;
				}).join("")}
			</section>
		</div>
	</main>`;
