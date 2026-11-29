import "../styles.css";
import "../a.css";
import "./learning.css";

const menuButton = document.querySelector("[data-menu]");
const menu = document.querySelector("[data-mobile-menu]");

function setMenu(open) {
	if (!menu || !menuButton) return;
	menu.hidden = !open;
	menuButton.setAttribute("aria-expanded", String(open));
	const label = menuButton.querySelector(".ln-sr");
	if (label) label.textContent = open ? menuButton.dataset.labelClose : menuButton.dataset.labelOpen;
}

menuButton?.addEventListener("click", () => setMenu(menu.hidden));

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape") setMenu(false);
});

menu?.addEventListener("click", (event) => {
	if (event.target.closest("a")) setMenu(false);
});

function showingText(node, count) {
	if (!node) return;
	node.textContent = count === 1 ? node.dataset.one : node.dataset.many.replace("{n}", String(count));
}

const search = document.querySelector("[data-learning-search]");
const filterButtons = [...document.querySelectorAll("[data-category-filter]")];
const cards = [...document.querySelectorAll("[data-article-card]")];
const featured = document.querySelector("[data-featured]");
const heroGrid = document.querySelector(".ln-hero__grid");
const empty = document.querySelector("[data-empty]");
const resultCount = document.querySelector("[data-result-count]");

if (search && filterButtons.length) {
	const params = new URLSearchParams(window.location.search);
	const requested = params.get("category");
	let category = filterButtons.some((button) => button.dataset.categoryFilter === requested) ? requested : "all";
	if (params.get("q")) search.value = params.get("q");

	const apply = () => {
		const query = search.value.trim().toLowerCase();
		let shown = 0;
		const match = (el) => {
			if (!el) return false;
			const hay = el.dataset.search || "";
			const cat = el.dataset.category;
			return (category === "all" || cat === category) && (!query || hay.includes(query));
		};
		if (featured) {
			const ok = match(featured);
			featured.hidden = !ok;
			if (ok) shown += 1;
		}
		heroGrid?.classList.toggle("is-solo", Boolean(featured?.hidden));
		for (const card of cards) {
			const ok = match(card);
			card.hidden = !ok;
			if (ok) shown += 1;
		}
		if (empty) empty.hidden = shown !== 0;
		showingText(resultCount, shown);
		for (const button of filterButtons) {
			button.setAttribute("aria-pressed", String(button.dataset.categoryFilter === category));
		}
	};

	const writeUrl = () => {
		const url = new URL(window.location.href);
		if (category === "all") url.searchParams.delete("category");
		else url.searchParams.set("category", category);
		const query = search.value.trim();
		if (query) url.searchParams.set("q", query);
		else url.searchParams.delete("q");
		const next = url.pathname + url.search + url.hash;
		if (next !== window.location.pathname + window.location.search + window.location.hash) {
			history.replaceState(null, "", next);
		}
	};

	let urlTimer = 0;
	const scheduleUrl = () => {
		window.clearTimeout(urlTimer);
		urlTimer = window.setTimeout(writeUrl, 180);
	};

	search.form?.addEventListener("submit", (event) => event.preventDefault());
	search.addEventListener("input", () => {
		apply();
		scheduleUrl();
	});
	for (const button of filterButtons) {
		button.addEventListener("click", () => {
			category = button.dataset.categoryFilter;
			apply();
			writeUrl();
		});
	}
	if (category !== "all" || search.value.trim()) apply();
}

const glossarySearch = document.querySelector("[data-glossary-search]");
const termNodes = [...document.querySelectorAll("[data-term]")];
const letterGroups = [...document.querySelectorAll("[data-letter]")];
const glossaryEmpty = document.querySelector("[data-glossary-empty]");

if (glossarySearch && termNodes.length) {
	const params = new URLSearchParams(window.location.search);
	if (params.get("q")) glossarySearch.value = params.get("q");

	const applyGlossary = () => {
		const query = glossarySearch.value.trim().toLowerCase();
		let shown = 0;
		for (const group of letterGroups) {
			let any = false;
			for (const term of group.querySelectorAll("[data-term]")) {
				const ok = !query || (term.dataset.search || "").includes(query);
				term.hidden = !ok;
				if (ok) {
					any = true;
					shown += 1;
				}
			}
			group.hidden = !any;
		}
		if (glossaryEmpty) glossaryEmpty.hidden = shown !== 0;
		for (const link of document.querySelectorAll("[data-az]")) {
			const group = document.querySelector(`[data-letter="${link.dataset.az}"]`);
			const dim = !group || group.hidden;
			link.classList.toggle("is-dim", dim);
			if (dim) {
				link.setAttribute("aria-disabled", "true");
				link.tabIndex = -1;
			} else {
				link.removeAttribute("aria-disabled");
				link.removeAttribute("tabindex");
			}
		}
	};

	glossarySearch.form?.addEventListener("submit", (event) => event.preventDefault());
	glossarySearch.addEventListener("input", () => {
		applyGlossary();
		const url = new URL(window.location.href);
		const query = glossarySearch.value.trim();
		if (query) url.searchParams.set("q", query);
		else url.searchParams.delete("q");
		history.replaceState(null, "", url.pathname + url.search + url.hash);
	});
	document.querySelector(".ln-az")?.addEventListener("click", (event) => {
		const link = event.target.closest("[data-az]");
		if (link?.getAttribute("aria-disabled") === "true") event.preventDefault();
	});
	if (glossarySearch.value.trim()) applyGlossary();

	const azLinks = new Map([...document.querySelectorAll("[data-az]")].map((link) => [link.getAttribute("href"), link]));
	const observer = new IntersectionObserver(
		(entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (!visible) return;
			const href = `#${visible.target.id}`;
			for (const [target, link] of azLinks) {
				if (target === href) link.setAttribute("aria-current", "location");
				else link.removeAttribute("aria-current");
			}
		},
		{ rootMargin: "-30% 0px -60% 0px", threshold: [0.1, 0.4] },
	);
	for (const group of letterGroups) observer.observe(group);
}

const toc = document.querySelector(".ln-toc");
const tocToggle = toc?.querySelector(".ln-toc__toggle");
const tocLinks = [...document.querySelectorAll(".ln-toc a")];
if (toc && tocToggle) {
	const mq = window.matchMedia("(max-width: 860px)");
	const sync = () => {
		if (mq.matches) {
			toc.classList.add("is-collapsed");
			tocToggle.setAttribute("aria-expanded", "false");
		} else {
			toc.classList.remove("is-collapsed");
			tocToggle.setAttribute("aria-expanded", "true");
		}
	};
	sync();
	mq.addEventListener("change", sync);
	tocToggle.addEventListener("click", () => {
		const collapsed = toc.classList.toggle("is-collapsed");
		tocToggle.setAttribute("aria-expanded", String(!collapsed));
	});
}

if (tocLinks.length) {
	const heads = tocLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
	const observer = new IntersectionObserver(
		(entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (!visible) return;
			const id = `#${visible.target.id}`;
			for (const link of tocLinks) {
				if (link.getAttribute("href") === id) link.setAttribute("aria-current", "location");
				else link.removeAttribute("aria-current");
			}
		},
		{ rootMargin: "-20% 0px -65% 0px", threshold: [0, 1] },
	);
	for (const head of heads) observer.observe(head);
}

const progress = document.querySelector("[data-progress]");
const prose = document.querySelector(".ln-prose");
if (progress && prose) {
	const paint = () => {
		const rect = prose.getBoundingClientRect();
		const traveled = Math.min(Math.max(-rect.top, 0), prose.offsetHeight);
		const ratio = prose.offsetHeight ? traveled / prose.offsetHeight : 0;
		progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
	};
	document.addEventListener("scroll", paint, { passive: true });
	window.addEventListener("resize", paint);
	paint();
}
