import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { learningEn, learningEs } from "../src/learning/content.js";
import { loadCompanyBreaches } from "../src/company-breach/companies.js";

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
	for (const company of loadCompanyBreaches()) {
		const modified = isoDate(company.dateModified) || "2026-12-21";
		dates.set(`${ORIGIN}${company.paths.en}`, modified);
		dates.set(`${ORIGIN}${company.paths.es}`, modified);
	}
	for (const path of [
		"/blog/",
		"/blog/biggest-data-breaches-of-2026/",
		"/es/blog/",
		"/es/blog/biggest-data-breaches-of-2026/",
		...["colombia", "peru", "spain", "mexico", "brazil", "usa", "uk", "canada", "australia"].flatMap((slug) => [
			`/blog/biggest-data-breaches-of-2026-in-${slug}/`,
			`/es/blog/biggest-data-breaches-of-2026-in-${slug}/`,
		]),
	]) {
		dates.set(`${ORIGIN}${path}`, "2026-12-22");
	}
	for (const path of ["/blog/", "/es/blog/"]) {
		dates.set(`${ORIGIN}${path}`, "2026-12-31");
	}
	for (const path of [
		"/blog/china-passport-issuing-certificates-rsa-keys/",
		"/es/blog/china-passport-issuing-certificates-rsa-keys/",
	]) {
		dates.set(`${ORIGIN}${path}`, "2026-12-28");
	}
	for (const path of [
		"/blog/nist-accelerates-cryptographic-algorithm-transition/",
		"/es/blog/nist-accelerates-cryptographic-algorithm-transition/",
	]) {
		dates.set(`${ORIGIN}${path}`, "2026-12-31");
	}
	return dates;
}

function blogSitemapEntries() {
	const pairs = [
		["/blog/", "/es/blog/"],
		["/blog/nist-accelerates-cryptographic-algorithm-transition/", "/es/blog/nist-accelerates-cryptographic-algorithm-transition/"],
		["/blog/china-passport-issuing-certificates-rsa-keys/", "/es/blog/china-passport-issuing-certificates-rsa-keys/"],
		["/blog/biggest-data-breaches-of-2026/", "/es/blog/biggest-data-breaches-of-2026/"],
		...["colombia", "peru", "spain", "mexico", "brazil", "usa", "uk", "canada", "australia"].map((slug) => [
			`/blog/biggest-data-breaches-of-2026-in-${slug}/`,
			`/es/blog/biggest-data-breaches-of-2026-in-${slug}/`,
		]),
	];
	return pairs.flatMap(([enPath, esPath]) => {
		const en = `${ORIGIN}${enPath}`;
		const es = `${ORIGIN}${esPath}`;
		const block = (loc) => `	<url>
		<loc>${loc}</loc>
		<lastmod>2026-12-22</lastmod>
		<xhtml:link rel="alternate" hreflang="en" href="${en}"/>
		<xhtml:link rel="alternate" hreflang="es" href="${es}"/>
		<xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>
	</url>`;
		return [block(en), block(es)];
	});
}

function companySitemapEntries() {
	return loadCompanyBreaches().flatMap((company) => {
		const en = `${ORIGIN}${company.paths.en}`;
		const es = `${ORIGIN}${company.paths.es}`;
		const modified = isoDate(company.dateModified) || "2026-12-21";
		const block = (loc) => `	<url>
		<loc>${loc}</loc>
		<lastmod>${modified}</lastmod>
		<xhtml:link rel="alternate" hreflang="en" href="${en}"/>
		<xhtml:link rel="alternate" hreflang="es" href="${es}"/>
		<xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>
	</url>`;
		return [block(en), block(es)];
	});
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
	let xml = readFileSync(file, "utf8");
	const companies = loadCompanyBreaches();
	const missing = [...companySitemapEntries(), ...blogSitemapEntries()].filter((entry) => {
		const loc = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
		return loc && !xml.includes(`<loc>${loc}</loc>`);
	});
	if (missing.length) {
		xml = xml.replace("</urlset>", `${missing.join("\n")}\n</urlset>`);
	}
	const known = contentDates();
	const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
	const expected = 229 + companies.length * 2;
	if (urls.length !== expected) {
		throw new Error(`Expected ${expected} sitemap URLs, found ${urls.length}`);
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
