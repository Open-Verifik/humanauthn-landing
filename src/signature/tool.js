import "../styles.css";
import "../a.css";
import "../b.css";
import "./tool.css";
import { SIGN_FONTS } from "./content.js";
import { bindLangHover } from "../langMenu.js";
import { bindLogoCollapse } from "../megaMenu.js";

bindLogoCollapse();
bindLangHover();

const bar = document.querySelector(".sg-bar");
const topBand = document.querySelector(".sg-top");
const syncBand = () => {
	if (!topBand) return;
	document.documentElement.style.setProperty("--sg-top-h", `${topBand.offsetHeight}px`);
};
const markBar = () => {
	syncBand();
	bar?.classList.toggle("is-stuck", window.scrollY > 8);
};
markBar();
window.addEventListener("scroll", markBar, { passive: true });
window.addEventListener("resize", syncBand);

const PATHS = { en: "/signature-generator/", es: "/es/generador-de-firmas/" };

document.addEventListener("click", (event) => {
	const choice = event.target.closest("[data-lang]");
	if (!choice) return;
	const path = PATHS[choice.dataset.lang];
	if (!path) return;
	const here = window.location.pathname.replace(/\/index\.html$/, "");
	const normalized = here.endsWith("/") ? here : `${here}/`;
	if (normalized !== path) window.location.assign(path);
});

const canvas = document.getElementById("sg-canvas");
if (!canvas) throw new Error("Signature canvas missing");

const ctx = canvas.getContext("2d");
const preview = document.getElementById("sg-preview-draw");
const previewType = document.getElementById("sg-preview-type");
const placeholder = document.getElementById("sg-preview-placeholder");
const nameInput = document.getElementById("sg-name");
const typeface = document.getElementById("sg-typeface");
const fontBtn = document.getElementById("sg-font-btn");
const fontList = document.getElementById("sg-font-list");
const fontCurrent = document.getElementById("sg-font-current");
const typeHint = document.querySelector(".sg-typeface__ghost")?.textContent || "";

const state = {
	mode: "draw",
	tool: "pen",
	color: "#0d0b4a",
	weight: 3,
	radius: 4,
	size: 100,
	font: SIGN_FONTS[0].id,
	strokes: [],
	history: [],
	names: [],
	drawing: null,
};

function cssSize() {
	const rect = canvas.getBoundingClientRect();
	return { width: rect.width, height: rect.height };
}

function resizeCanvas() {
	const { width, height } = cssSize();
	if (width < 2 || height < 2) return;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	canvas.width = Math.max(1, Math.round(width * dpr));
	canvas.height = Math.max(1, Math.round(height * dpr));
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	paint();
}

function pointFromEvent(event) {
	const rect = canvas.getBoundingClientRect();
	return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function jitter(index, amount) {
	const n = Math.sin(index * 12.9898) * 43758.5453;
	const frac = n - Math.floor(n);
	return (frac - 0.5) * amount;
}

function trace(points, radius, rough) {
	const smooth = Math.min(1, Math.max(0, radius / 10));
	const pts = points.map((point, index) => {
		if (!rough) return point;
		return { x: point.x + jitter(index, 1.1), y: point.y + jitter(index + 3, 1.1) };
	});
	const commands = [];
	if (!pts.length) return commands;
	commands.push(["M", pts[0].x, pts[0].y]);
	if (pts.length === 1) return commands;
	if (smooth < 0.08) {
		for (let i = 1; i < pts.length; i++) commands.push(["L", pts[i].x, pts[i].y]);
		return commands;
	}
	for (let i = 1; i < pts.length - 1; i++) {
		const next = pts[i + 1];
		const midX = (pts[i].x + next.x) / 2;
		const midY = (pts[i].y + next.y) / 2;
		commands.push(["Q", pts[i].x, pts[i].y, midX, midY]);
	}
	const last = pts[pts.length - 1];
	commands.push(["L", last.x, last.y]);
	return commands;
}

function strokePath(context, commands) {
	if (!commands.length) return;
	context.beginPath();
	for (const command of commands) {
		if (command[0] === "M") context.moveTo(command[1], command[2]);
		else if (command[0] === "L") context.lineTo(command[1], command[2]);
		else context.quadraticCurveTo(command[1], command[2], command[3], command[4]);
	}
}

function renderStroke(context, stroke) {
	const rough = stroke.tool === "pencil";
	const commands = trace(stroke.points, stroke.radius, rough);
	context.save();
	context.lineCap = "round";
	context.lineJoin = "round";
	context.strokeStyle = stroke.color;
	context.fillStyle = stroke.color;
	context.globalAlpha = rough ? 0.82 : 1;
	context.lineWidth = rough ? Math.max(0.8, stroke.weight * 0.62) : stroke.weight;
	if (!rough) {
		context.shadowColor = stroke.color;
		context.shadowBlur = Math.min(6, stroke.weight * 0.35);
	}
	if (stroke.points.length < 2) {
		const point = stroke.points[0];
		context.beginPath();
		context.arc(point.x, point.y, context.lineWidth / 2, 0, Math.PI * 2);
		context.fill();
	} else {
		strokePath(context, commands);
		context.stroke();
	}
	context.restore();
	return commands;
}

function paint() {
	const { width, height } = cssSize();
	ctx.clearRect(0, 0, width, height);
	for (const stroke of state.strokes) renderStroke(ctx, stroke);
	if (state.drawing) renderStroke(ctx, state.drawing);
	paintPreview();
}

function boundsOf(strokes) {
	let minX = Infinity;
	let minY = Infinity;
	let maxX = -Infinity;
	let maxY = -Infinity;
	for (const stroke of strokes) {
		const pad = stroke.weight + 4;
		for (const point of stroke.points) {
			minX = Math.min(minX, point.x - pad);
			minY = Math.min(minY, point.y - pad);
			maxX = Math.max(maxX, point.x + pad);
			maxY = Math.max(maxY, point.y + pad);
		}
	}
	if (!Number.isFinite(minX)) return null;
	return { x: minX, y: minY, w: Math.max(8, maxX - minX), h: Math.max(8, maxY - minY) };
}

function strokeMarkup(stroke) {
	const commands = trace(stroke.points, stroke.radius, stroke.tool === "pencil");
	const d = commands
		.map((command) => (command[0] === "Q" ? `Q ${command[1]} ${command[2]} ${command[3]} ${command[4]}` : `${command[0]} ${command[1]} ${command[2]}`))
		.join(" ");
	const width = stroke.tool === "pencil" ? Math.max(0.8, stroke.weight * 0.62) : stroke.weight;
	if (stroke.points.length < 2) {
		const point = stroke.points[0];
		return `<circle cx="${point.x}" cy="${point.y}" r="${width / 2}" fill="${stroke.color}" opacity="${stroke.tool === "pencil" ? "0.82" : "1"}"/>`;
	}
	return `<path d="${d}" fill="none" stroke="${stroke.color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${stroke.tool === "pencil" ? "0.82" : "1"}"/>`;
}

function paintPreview() {
	const ready = signatureReady();
	document.getElementById("sg-download").disabled = !ready;
	if (!ready) closeDownload();
	const font = SIGN_FONTS.find((item) => item.id === state.font) || SIGN_FONTS[0];
	placeholder.style.fontFamily = font.family;
	if (state.mode !== "draw") {
		const text = nameInput.value.trim();
		if (!text) {
			showPreview("placeholder");
			return;
		}
		showPreview("type");
		previewType.textContent = text;
		previewType.style.fontFamily = font.family;
		previewType.style.color = state.color;
		fitPreviewText(previewType);
		return;
	}
	const live = state.drawing ? [...state.strokes, state.drawing] : state.strokes;
	const box = boundsOf(live);
	if (!box) {
		preview.innerHTML = "";
		showPreview("placeholder");
		return;
	}
	showPreview("draw");
	const pad = 10;
	preview.innerHTML = `<svg viewBox="${box.x - pad} ${box.y - pad} ${box.w + pad * 2} ${box.h + pad * 2}" preserveAspectRatio="xMidYMax meet" role="img">${live.map(strokeMarkup).join("")}</svg>`;
	showPreview("draw");
}

function showPreview(which) {
	preview.hidden = which !== "draw";
	previewType.hidden = which !== "type";
	placeholder.hidden = which !== "placeholder";
}

function fitPreviewText(el) {
	el.style.transform = "scale(1)";
	const available = el.parentElement.clientWidth - 8;
	const needed = el.scrollWidth;
	if (needed > available && available > 0) {
		el.style.transform = `scale(${available / needed})`;
	}
}

function signatureReady() {
	return state.mode === "draw" ? state.strokes.length > 0 || Boolean(state.drawing) : Boolean(nameInput.value.trim());
}

function syncTypeface() {
	const font = SIGN_FONTS.find((item) => item.id === state.font) || SIGN_FONTS[0];
	const text = nameInput.value;
	const shown = text.trim() || typeHint;
	typeface.style.fontFamily = font.family;
	typeface.style.color = state.color;
	typeface.style.fontSize = `${Math.round(54 * (state.size / 100))}px`;
	const ghost = typeface.querySelector(".sg-typeface__ghost");
	if (text.trim()) {
		if (ghost) ghost.remove();
		typeface.textContent = text;
	} else if (!ghost) {
		typeface.textContent = "";
		const span = document.createElement("span");
		span.className = "sg-typeface__ghost";
		span.textContent = shown;
		typeface.appendChild(span);
	}
	fontCurrent.textContent = text.trim() || font.name;
	fontCurrent.style.fontFamily = font.family;
	for (const option of fontList.querySelectorAll("[role='option']")) {
		const item = SIGN_FONTS.find((fontItem) => fontItem.id === option.dataset.font);
		option.textContent = text.trim() || item.name;
		option.setAttribute("aria-selected", option.dataset.font === state.font ? "true" : "false");
	}
	paintPreview();
}

function setMode(mode) {
	state.mode = mode;
	const draw = mode === "draw";
	document.getElementById("sg-panel-draw").hidden = !draw;
	document.getElementById("sg-panel-type").hidden = draw;
	document.getElementById("sg-tab-draw").classList.toggle("is-active", draw);
	document.getElementById("sg-tab-type").classList.toggle("is-active", !draw);
	document.getElementById("sg-tab-draw").setAttribute("aria-selected", String(draw));
	document.getElementById("sg-tab-type").setAttribute("aria-selected", String(!draw));
	document.getElementById("sg-tab-draw").tabIndex = draw ? 0 : -1;
	document.getElementById("sg-tab-type").tabIndex = draw ? -1 : 0;
	document.querySelectorAll("[data-draw-only]").forEach((node) => {
		node.hidden = !draw;
	});
	paint();
	if (!draw) syncTypeface();
}

function setColor(value, source = "swatch") {
	state.color = value;
	document.querySelectorAll(".sg-swatch").forEach((button) => {
		const on = source !== "custom" && button.dataset.color.toLowerCase() === value.toLowerCase();
		button.classList.toggle("is-active", on);
		button.setAttribute("aria-pressed", String(on));
	});
	document.getElementById("sg-custom").classList.toggle("is-active", source === "custom");
	paint();
	if (state.mode === "type") syncTypeface();
}

function download(filename, blob) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportDrawCanvas() {
	const box = boundsOf(state.strokes);
	if (!box) return null;
	const pad = 18;
	const scale = 3 * (state.size / 100);
	const out = document.createElement("canvas");
	out.width = Math.ceil((box.w + pad * 2) * scale);
	out.height = Math.ceil((box.h + pad * 2) * scale);
	const context = out.getContext("2d");
	context.scale(scale, scale);
	context.translate(pad - box.x, pad - box.y);
	for (const stroke of state.strokes) renderStroke(context, stroke);
	return out;
}

function svgForDraw() {
	const box = boundsOf(state.strokes);
	if (!box) return "";
	const pad = 18;
	const parts = state.strokes.map((stroke) => {
		const commands = trace(stroke.points, stroke.radius, stroke.tool === "pencil");
		const d = commands
			.map((command) => (command[0] === "Q" ? `Q ${command[1]} ${command[2]} ${command[3]} ${command[4]}` : `${command[0]} ${command[1]} ${command[2]}`))
			.join(" ");
		const width = stroke.tool === "pencil" ? Math.max(0.8, stroke.weight * 0.62) : stroke.weight;
		return `<path d="${d}" fill="none" stroke="${stroke.color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${stroke.tool === "pencil" ? "0.82" : "1"}"/>`;
	});
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.x - pad} ${box.y - pad} ${box.w + pad * 2} ${box.h + pad * 2}">${parts.join("")}</svg>`;
}

function exportTypeCanvas() {
	const text = nameInput.value.trim();
	if (!text) return null;
	const font = SIGN_FONTS.find((item) => item.id === state.font) || SIGN_FONTS[0];
	const size = Math.round(96 * (state.size / 100));
	const measure = document.createElement("canvas").getContext("2d");
	measure.font = `${size}px ${font.family}`;
	const width = Math.ceil(measure.measureText(text).width + 48);
	const height = Math.ceil(size * 1.5);
	const out = document.createElement("canvas");
	out.width = width * 2;
	out.height = height * 2;
	const context = out.getContext("2d");
	context.scale(2, 2);
	context.font = `${size}px ${font.family}`;
	context.fillStyle = state.color;
	context.textBaseline = "middle";
	context.fillText(text, 24, height / 2);
	return out;
}

function svgForType() {
	const text = nameInput.value.trim();
	if (!text) return "";
	const font = SIGN_FONTS.find((item) => item.id === state.font) || SIGN_FONTS[0];
	const size = Math.round(96 * (state.size / 100));
	const safe = text.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.max(240, text.length * size * 0.7)}" height="${size * 1.6}"><text x="12" y="${size}" fill="${state.color}" font-size="${size}" font-family="${font.family}">${safe}</text></svg>`;
}

canvas.addEventListener("pointerdown", (event) => {
	if (state.mode !== "draw") return;
	canvas.setPointerCapture(event.pointerId);
	state.drawing = {
		tool: state.tool,
		color: state.color,
		weight: state.weight,
		radius: state.radius,
		points: [pointFromEvent(event)],
	};
	paint();
});

canvas.addEventListener("pointermove", (event) => {
	if (!state.drawing) return;
	const next = pointFromEvent(event);
	const last = state.drawing.points[state.drawing.points.length - 1];
	if (Math.hypot(next.x - last.x, next.y - last.y) < 1.4) return;
	state.drawing.points.push(next);
	paint();
});

function endStroke(event) {
	if (!state.drawing) return;
	if (event?.pointerId != null && canvas.hasPointerCapture?.(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
	state.history.push(state.strokes.map((stroke) => ({ ...stroke, points: stroke.points.map((point) => ({ ...point })) })));
	state.strokes.push(state.drawing);
	state.drawing = null;
	paint();
}

canvas.addEventListener("pointerup", endStroke);
canvas.addEventListener("pointercancel", endStroke);

document.getElementById("sg-tab-draw").addEventListener("click", () => setMode("draw"));
document.getElementById("sg-tab-type").addEventListener("click", () => setMode("type"));
document.querySelector(".sg-tabs__modes").addEventListener("keydown", (event) => {
	if (!event.target.closest("[role='tab']")) return;
	if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
	event.preventDefault();
	const next = state.mode === "draw" ? "type" : "draw";
	setMode(next);
	document.getElementById(next === "draw" ? "sg-tab-draw" : "sg-tab-type").focus();
});

function bindPair(rangeId, numberId, key, min, max) {
	const range = document.getElementById(rangeId);
	const number = document.getElementById(numberId);
	const write = (value) => {
		const next = Math.min(max, Math.max(min, Number(value) || min));
		state[key] = next;
		range.value = String(next);
		number.value = String(next);
		if (key === "size" && state.mode === "type") syncTypeface();
		else paint();
	};
	range.addEventListener("input", () => write(range.value));
	number.addEventListener("input", () => write(number.value));
}

bindPair("sg-weight", "sg-weight-num", "weight", 1, 12);
bindPair("sg-radius", "sg-radius-num", "radius", 0, 10);
bindPair("sg-size", "sg-size-num", "size", 60, 160);

document.querySelectorAll("[data-tool]").forEach((button) => {
	button.addEventListener("click", () => {
		state.tool = button.dataset.tool;
		document.querySelectorAll("[data-tool]").forEach((item) => {
			const on = item === button;
			item.classList.toggle("is-active", on);
			item.setAttribute("aria-pressed", String(on));
		});
	});
});

document.querySelectorAll(".sg-swatch").forEach((button) => {
	button.addEventListener("click", () => {
		closePicker();
		setColor(button.dataset.color);
	});
});

const picker = document.getElementById("sg-picker");
const plus = document.getElementById("sg-custom");
const hueInput = document.getElementById("sg-hue");
const valueInput = document.getElementById("sg-value");
const pickerSwatch = document.getElementById("sg-picker-swatch");

function hsvToHex(hue, saturation, value) {
	const s = saturation / 100;
	const v = value / 100;
	const c = v * s;
	const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
	const m = v - c;
	let r = 0;
	let g = 0;
	let b = 0;
	if (hue < 60) [r, g] = [c, x];
	else if (hue < 120) [r, g] = [x, c];
	else if (hue < 180) [g, b] = [c, x];
	else if (hue < 240) [g, b] = [x, c];
	else if (hue < 300) [r, b] = [x, c];
	else [r, b] = [c, x];
	const channel = (n) => Math.round((n + m) * 255).toString(16).padStart(2, "0");
	return `#${channel(r)}${channel(g)}${channel(b)}`;
}

function paintPicker() {
	const hue = Number(hueInput.value);
	const full = hsvToHex(hue, 100, 100);
	valueInput.style.background = `linear-gradient(90deg, #141414, ${full})`;
	const hex = hsvToHex(hue, 100, Number(valueInput.value));
	pickerSwatch.style.background = hex;
	setColor(hex, "custom");
}

function closePicker() {
	picker.hidden = true;
	plus.setAttribute("aria-expanded", "false");
}

function openPicker() {
	valueInput.value = "50";
	paintPicker();
	picker.hidden = false;
	plus.setAttribute("aria-expanded", "true");
	valueInput.focus();
}

plus.addEventListener("click", () => {
	if (picker.hidden) openPicker();
	else closePicker();
});
hueInput.addEventListener("input", paintPicker);
valueInput.addEventListener("input", paintPicker);
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && !picker.hidden) closePicker();
});
document.addEventListener("click", (event) => {
	if (picker.hidden) return;
	if (event.target.closest("#sg-picker") || event.target.closest("#sg-custom")) return;
	closePicker();
});

nameInput.addEventListener("input", () => {
	state.names.push(nameInput.value);
	if (state.names.length > 40) state.names.shift();
	syncTypeface();
});

function closeFonts() {
	fontList.hidden = true;
	fontBtn.setAttribute("aria-expanded", "false");
}

function openFonts() {
	fontList.hidden = false;
	fontBtn.setAttribute("aria-expanded", "true");
	fontList.querySelector("[aria-selected='true']")?.focus?.();
}

fontBtn.addEventListener("click", () => {
	if (fontList.hidden) openFonts();
	else closeFonts();
});

fontBtn.addEventListener("keydown", (event) => {
	if (event.key !== "ArrowDown") return;
	event.preventDefault();
	openFonts();
});

fontList.addEventListener("click", (event) => {
	const option = event.target.closest("[role='option']");
	if (!option) return;
	state.font = option.dataset.font;
	syncTypeface();
	closeFonts();
	fontBtn.focus();
});

fontList.addEventListener("keydown", (event) => {
	const options = [...fontList.querySelectorAll("[role='option']")];
	const index = options.findIndex((option) => option.dataset.font === state.font);
	if (event.key === "Escape") {
		closeFonts();
		fontBtn.focus();
	} else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
		event.preventDefault();
		const next = options[(index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length];
		state.font = next.dataset.font;
		syncTypeface();
		next.focus();
	} else if (event.key === "Enter") {
		closeFonts();
		fontBtn.focus();
	}
});

document.addEventListener("click", (event) => {
	if (!event.target.closest(".sg-font")) closeFonts();
});

document.getElementById("sg-clear").addEventListener("click", () => {
	if (state.mode === "draw") {
		if (!state.strokes.length) return;
		state.history.push(state.strokes.map((stroke) => ({ ...stroke, points: stroke.points.map((point) => ({ ...point })) })));
		state.strokes = [];
		paint();
		return;
	}
	if (!nameInput.value) return;
	state.names.push("");
	nameInput.value = "";
	syncTypeface();
});

const downloadBtn = document.getElementById("sg-download");
const downloadMenu = document.getElementById("sg-download-menu");

function closeDownload() {
	downloadMenu.hidden = true;
	downloadBtn.setAttribute("aria-expanded", "false");
}

function openDownload() {
	if (downloadBtn.disabled) return;
	closeFonts();
	downloadMenu.hidden = false;
	downloadBtn.setAttribute("aria-expanded", "true");
	downloadMenu.querySelector("[role='menuitem']")?.focus();
}

function saveFormat(format) {
	closeDownload();
	if (format === "png") {
		const image = state.mode === "draw" ? exportDrawCanvas() : exportTypeCanvas();
		if (!image) return;
		image.toBlob((blob) => {
			if (blob) download("signature.png", blob);
		}, "image/png");
		return;
	}
	const markup = state.mode === "draw" ? svgForDraw() : svgForType();
	if (!markup) return;
	download("signature.svg", new Blob([markup], { type: "image/svg+xml" }));
}

downloadBtn.addEventListener("click", () => {
	if (downloadMenu.hidden) openDownload();
	else closeDownload();
});

downloadBtn.addEventListener("keydown", (event) => {
	if (event.key !== "ArrowDown") return;
	event.preventDefault();
	openDownload();
});

downloadMenu.addEventListener("click", (event) => {
	const item = event.target.closest("[data-format]");
	if (item) saveFormat(item.dataset.format);
});

downloadMenu.addEventListener("keydown", (event) => {
	const items = [...downloadMenu.querySelectorAll("[role='menuitem']")];
	const index = items.indexOf(document.activeElement);
	if (event.key === "Escape") {
		closeDownload();
		downloadBtn.focus();
	} else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
		event.preventDefault();
		const next = items[(index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length];
		next.focus();
	} else if (event.key === "Enter" || event.key === " ") {
		event.preventDefault();
		const item = document.activeElement?.closest?.("[data-format]");
		if (item) saveFormat(item.dataset.format);
	}
});

document.addEventListener("click", (event) => {
	if (!event.target.closest(".sg-download")) closeDownload();
});

document.querySelectorAll(".va-faq__item").forEach((item) => {
	const summary = item.querySelector("summary");
	item.addEventListener("toggle", () => summary?.setAttribute("aria-expanded", String(item.open)));
});

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
setMode("draw");
