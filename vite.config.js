import { readdirSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { generateLearningPages } from "./scripts/generate-learning.mjs";
import { generateProductPage } from "./scripts/generate-product.mjs";
import { generateAttackPages } from "./scripts/generate-attack.mjs";
import { generateBreachPages } from "./scripts/generate-breaches.mjs";
import { generateCompanyBreachPages } from "./scripts/generate-company-breach.mjs";
import { generateBlogPages } from "./scripts/generate-blog.mjs";
import { generateGlobeIncidents } from "./scripts/generate-globe-incidents.mjs";
import { generateCountriesGeo } from "./scripts/generate-countries-geo.mjs";
import { generateSignaturePages } from "./scripts/generate-signature.mjs";
import { generateLlmsTxt } from "./scripts/generate-llms.mjs";
import { generateSitemap } from "./scripts/generate-sitemap.mjs";

const root = dirname(fileURLToPath(import.meta.url));

function collectHtml(dir, acc = {}) {
	for (const name of readdirSync(dir)) {
		if (name === "node_modules" || name === "dist" || name === "public" || name.startsWith(".")) continue;
		const abs = resolve(dir, name);
		if (statSync(abs).isDirectory()) collectHtml(abs, acc);
		else if (name.endsWith(".html")) {
			const rel = relative(root, abs).replaceAll("\\", "/");
			const key = rel.replace(/[\\/]/g, "-").replace(/\.html$/, "");
			acc[key] = abs;
		}
	}
	return acc;
}

export default defineConfig(async () => {
	await generateGlobeIncidents(root);
	await generateCountriesGeo(root);
	generateLearningPages(root);
	generateProductPage(root);
	generateSignaturePages(root);
	generateAttackPages(root);
	generateBreachPages(root);
	generateCompanyBreachPages(root);
	generateBlogPages(root);
	generateLlmsTxt(root);
	generateSitemap(root);

	return {
		build: {
			outDir: "dist",
			assetsDir: "assets",
			rollupOptions: {
				input: collectHtml(root),
			},
		},
		publicDir: "public",
		server: {
			port: 3100,
		},
	};
});
