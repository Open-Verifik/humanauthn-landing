const TABS = ["incident-globe", "incident-table", "company-analyses", "where-to-report"];

function currentTab() {
	const hash = (window.location.hash || "").replace(/^#/, "");
	return TABS.includes(hash) ? hash : "incident-globe";
}

function headerOffset() {
	return (document.querySelector(".db-bar")?.offsetHeight || 72) + 8;
}

export function showHubTab(id, { scroll = true, updateHash = true } = {}) {
	const tabId = TABS.includes(id) ? id : "incident-globe";
	for (const tab of document.querySelectorAll("[data-hub-tab]")) {
		const on = tab.dataset.hubTab === tabId;
		tab.classList.toggle("is-active", on);
		tab.setAttribute("aria-selected", on ? "true" : "false");
	}
	for (const panel of document.querySelectorAll("[data-hub-panel]")) {
		panel.hidden = panel.dataset.hubPanel !== tabId;
	}
	if (updateHash) {
		const next = `#${tabId}`;
		if (window.location.hash !== next) history.replaceState(null, "", next);
	}
	if (tabId === "incident-globe") window.dispatchEvent(new Event("resize"));
	if (scroll) {
		const panel = document.getElementById(tabId);
		if (panel) {
			const top = panel.getBoundingClientRect().top + window.scrollY - headerOffset();
			window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
		}
	}
	document.dispatchEvent(new CustomEvent("ha:hub-tab", { detail: { tab: tabId } }));
	return tabId;
}

export function bindHubTabs() {
	if (!document.body.hasAttribute("data-hub-tabs")) return;
	for (const tab of document.querySelectorAll("[data-hub-tab]")) {
		tab.addEventListener("click", (event) => {
			event.preventDefault();
			showHubTab(tab.dataset.hubTab, { scroll: true, updateHash: true });
		});
	}
	window.addEventListener("hashchange", () => {
		showHubTab(currentTab(), { scroll: true, updateHash: false });
	});
	const initial = currentTab();
	showHubTab(initial, { scroll: Boolean(window.location.hash), updateHash: Boolean(window.location.hash) });
}
