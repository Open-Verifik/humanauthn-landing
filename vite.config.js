import { readdirSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { ga4Plugin } from "./scripts/inject-ga4.mjs";
import { generateLearningPages } from "./scripts/generate-learning.mjs";
import { generateProductPage } from "./scripts/generate-product.mjs";

const root = dirname(fileURLToPath(import.meta.url));

generateLearningPages(root);
generateProductPage(root);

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

export default defineConfig({
	plugins: [ga4Plugin()],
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
});
