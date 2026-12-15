/** GA4 measurement ID shared with sign.humanauthn.com. */
export const GA_MEASUREMENT_ID = "G-J2MP0H4YW4";

/**
 * Standard gtag.js snippet. The loader is async so it does not block parsing.
 * cookie_domain "auto" writes the client id on the registrable domain, so a
 * session started on humanauthn.com continues on sign.humanauthn.com.
 */
export const GA_SNIPPET = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"></script>
<script>
	window.dataLayer = window.dataLayer || [];
	function gtag(){dataLayer.push(arguments);}
	gtag('js', new Date());
	gtag('config', '${GA_MEASUREMENT_ID}', { 'cookie_domain': 'auto' });
</script>`;

/** Insert the snippet once, immediately after the opening head tag. */
export function injectGa4(html) {
	if (html.includes(GA_MEASUREMENT_ID)) return html;
	if (!/<head(\s[^>]*)?>/i.test(html)) return html;
	return html.replace(/<head(\s[^>]*)?>/i, (open) => `${open}\n${GA_SNIPPET}`);
}

/** Vite injects the tag into every HTML entry (dev and production build). */
export function ga4Plugin() {
	return {
		name: "inject-ga4",
		transformIndexHtml: {
			order: "pre",
			handler(html) {
				return injectGa4(html);
			},
		},
	};
}
