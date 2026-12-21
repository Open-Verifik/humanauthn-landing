import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { learningEn, learningEs } from "../src/learning/content.js";

const defaultRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://humanauthn.com";

function isoDate(value) {
	if (!value) return "";
	const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
	return match ? match[1] : "";
}

function gitDate(root, relPath) {
	if (!relPath || !existsSync(join(root, relPath))) return "";
	try {
		const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", relPath], {
			cwd: root,
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
		}).trim();
		return isoDate(out);
	} catch {
		return "";
	}
}

function fileDate(root, relPath) {
	const abs = join(root, relPath);
	if (!existsSync(abs)) return "";
	return statSync(abs).mtime.toISOString().slice(0, 10);
}

function contentDates() {
	const dates = new Map();
	const addArticle = (bundle) => {
		for (const article of bundle.articles || []) {
			const path = `${bundle.basePath}/${article.category}/${article.slug}/`;
			dates.set(`${ORIGIN}${path}`, isoDate(article.date) || isoDate(bundle.draftDate));
		}
		dates.set(`${ORIGIN}${bundle.basePath}/`, isoDate(bundle.draftDate));
		const glossaryPath = bundle.glossaryIndexPath || `${bundle.basePath}/glossary/`;
		dates.set(`${ORIGIN}${glossaryPath}`, isoDate(bundle.draftDate));
	};
	addArticle(learningEn);
	addArticle(learningEs);
	for (const path of [
		"/data-breaches/",
		"/data-breaches/spain/",
		"/data-breaches/brazil/",
		"/data-breaches/colombia/",
		"/data-breaches/peru/",
		"/data-breaches/mexico/",
		"/data-breaches/usa/",
		"/data-breaches/uk/",
		"/es/brechas/",
		"/es/brechas/espana/",
		"/es/brechas/brasil/",
		"/es/brechas/colombia/",
		"/es/brechas/peru/",
		"/es/brechas/mexico/",
		"/es/brechas/estados-unidos/",
		"/es/brechas/reino-unido/",
	]) {
		dates.set(`${ORIGIN}${path}`, "2026-12-16");
	}
	dates.set(`${ORIGIN}/data-breach/doordash/`, "2026-12-21");
	dates.set(`${ORIGIN}/es/brechas/doordash/`, "2026-12-21");
	return dates;
}

function sourceForUrl(url) {
	const path = url.replace(ORIGIN, "") || "/";
	if (path === "/") return "index.html";
	if (path === "/en/") return "en/index.html";
	if (path === "/es/") return "es/index.html";
	const clean = path.replace(/^\//, "").replace(/\/$/, "");
	return `${clean}/index.html`;
}

function lastmodFor(root, url, known) {
	if (known.has(url) && known.get(url)) return known.get(url);
	const source = sourceForUrl(url);
	return gitDate(root, source) || fileDate(root, source) || gitDate(root, "public/sitemap.xml") || new Date().toISOString().slice(0, 10);
}

export function generateSitemap(root = defaultRoot) {
	const file = join(root, "public", "sitemap.xml");
	const xml = readFileSync(file, "utf8");
	const known = contentDates();
	const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
	if (urls.length !== 205) {
		throw new Error(`Expected 205 sitemap URLs, found ${urls.length}`);
	}
	const next = xml.replace(/<url>([\s\S]*?)<\/url>/g, (block, inner) => {
		const loc = inner.match(/<loc>(.*?)<\/loc>/)?.[1];
		if (!loc) return block;
		const lastmod = lastmodFor(root, loc, known);
		const without = inner.replace(/\s*<lastmod>.*?<\/lastmod>/g, "");
		const updated = without.replace(/<loc>.*?<\/loc>/, `<loc>${loc}</loc>\n\t\t<lastmod>${lastmod}</lastmod>`);
		return `<url>${updated}</url>`;
	});
	writeFileSync(file, next.endsWith("\n") ? next : `${next}\n`);
	return urls.length;
}

const isDirect = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
	console.log(`Updated lastmod on ${generateSitemap()} sitemap URLs`);
}
