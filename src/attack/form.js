import "../styles.css";
import "../a.css";
import "./attack.css";
import { MEETINGS } from "./copy.js";

const form = document.querySelector(".ua-form");
if (form) {
	form.addEventListener("submit", (event) => {
		event.preventDefault();
		if (!form.reportValidity()) return;
		const lang = form.dataset.lang === "es" ? "es" : "en";
		window.location.assign(MEETINGS[lang]);
	});
}
