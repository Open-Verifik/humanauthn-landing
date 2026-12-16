import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const domains = JSON.parse(readFileSync(join(root, "src/data/org-domains.json"), "utf8"));
const outDir = join(root, "public/breach-logos");
mkdirSync(outDir, { recursive: true });

const UA = "Mozilla/5.0 (compatible; HumanAuthnLogoFetch/1.0)";

function pngSize(buf) {
	if (buf.length < 24 || buf[0] !== 0x89) return null;
	return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function imageKind(buf) {
	if (buf[0] === 0x89 && buf[1] === 0x50) return "png";
	if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
	if (buf.slice(0, 4).toString() === "RIFF" && buf.slice(8, 12).toString() === "WEBP") return "webp";
	const head = buf.slice(0, 240).toString("utf8").trimStart().toLowerCase();
	if (head.startsWith("<svg") || head.includes("<svg")) return "svg";
	return null;
}

async function getBuffer(url) {
	const response = await fetch(url, {
		redirect: "follow",
		headers: { "user-agent": UA, accept: "image/*,*/*" },
		signal: AbortSignal.timeout(12000),
	});
	if (!response.ok) throw new Error(String(response.status));
	const type = response.headers.get("content-type") || "";
	const buf = Buffer.from(await response.arrayBuffer());
	if (buf.length < 80) throw new Error("tiny");
	return { buf, type };
}

async function s2(domain) {
	return getBuffer(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`);
}

async function siteIcon(domain) {
	const page = await fetch(`https://${domain}/`, {
		redirect: "follow",
		headers: { "user-agent": UA, accept: "text/html" },
		signal: AbortSignal.timeout(8000),
	});
	if (!page.ok) throw new Error(String(page.status));
	const html = (await page.text()).slice(0, 80000);
	const base = new URL(page.url);
	const tags = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
	const hrefs = [];
	for (const tag of tags) {
		const rel = /rel=["']([^"']+)["']/i.exec(tag)?.[1] || "";
		const href = /href=["']([^"']+)["']/i.exec(tag)?.[1];
		if (!href) continue;
		if (/apple-touch-icon/i.test(rel)) hrefs.unshift(href);
		else if (/(^|\s)icon(\s|$)/i.test(rel)) hrefs.push(href);
	}
	for (const href of hrefs.slice(0, 3)) {
		try {
			const absolute = new URL(href, base).href;
			const got = await getBuffer(absolute);
			const kind = imageKind(got.buf);
			const size = pngSize(got.buf);
			if (kind && got.buf.length > 400 && kind !== "svg" && (!size || size.width >= 32)) return { ...got, kind };
			if (kind === "svg" && got.buf.length > 200 && got.buf.length < 200000) return { ...got, kind };
		} catch {
			/* try the next icon */
		}
	}
	throw new Error("no site icon");
}

let baselineHash = "";
try {
	const baseline = await s2("this-domain-does-not-exist-humanauthn-zzz.com");
	baselineHash = createHash("sha256").update(baseline.buf).digest("hex");
} catch {
	baselineHash = "";
}

const unique = [...new Set(Object.values(domains))];
const manifest = {};
let saved = 0;

async function one(domain) {
	let chosen = null;
	let via = "";
	try {
		const site = await siteIcon(domain);
		chosen = site.buf;
		via = "site";
	} catch {
		try {
			const icon = await s2(domain);
			const hash = createHash("sha256").update(icon.buf).digest("hex");
			const size = pngSize(icon.buf);
			if (imageKind(icon.buf) === "png" && hash !== baselineHash && icon.buf.length > 200 && (!size || size.width >= 16)) {
				chosen = icon.buf;
				via = "s2";
			}
		} catch {
			/* no logo */
		}
	}
	if (!chosen) {
		manifest[domain] = null;
		console.log("mono", domain);
		return;
	}
	const ext = imageKind(chosen) || "png";
	const file = `${domain.replaceAll("/", "_")}.${ext === "jpg" ? "jpg" : ext}`;
	writeFileSync(join(outDir, file), chosen);
	manifest[domain] = file;
	saved += 1;
	console.log(via, domain, chosen.length);
}

const queue = unique.slice();
const workers = Array.from({ length: 6 }, async () => {
	while (queue.length) await one(queue.shift());
});
await Promise.all(workers);
writeFileSync(join(root, "src/data/logo-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`saved ${saved} of ${unique.length}`);
