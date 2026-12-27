#!/usr/bin/env node
// Usage: node make/render.mjs mockups/my-mockup/mockup.json [more.json] [--draft] [--size portrait] [--out folder]
//        node make/render.mjs --design poster [--out folder]      flat design only
//        node make/render.mjs --list                               every scene, slot and design
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { openChrome } from "./chrome.mjs";
import { ROOT, C, themes } from "./brand.mjs";
import { designs, facts, words } from "./designs.mjs";
import { scenes } from "./scenes.js";

export const sizes = { wide: [2000, 1500], portrait: [1600, 2000], square: [2000, 2000], story: [1440, 2560], landscape: [2400, 1350] };
const args = process.argv.slice(2), files = []; let out, only, draft = false, flat, list = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--out") out = args[++i]; else if (args[i] === "--size") only = args[++i]; else if (args[i] === "--draft") draft = true;
  else if (args[i] === "--design") flat = args[++i]; else if (args[i] === "--list") list = true; else files.push(args[i]);
}
if (list) {
  for (const [n, s] of Object.entries(scenes)) console.log(`${n}: ${s.title}\n  slots: ${Object.entries(s.slots).map(([k, v]) => `${k} ${v.size.join("x")}${v.clear ? " clear" : ""}`).join(", ")}${s.options ? `\n  options: ${JSON.stringify(s.options)}` : ""}`);
  console.log(`\ndesigns: ${Object.entries(designs).map(([n, d]) => `${n} ${d.W}x${d.H}`).join(", ")}\nsizes: ${Object.entries(sizes).map(([n, s]) => `${n} ${s.join("x")}`).join(", ")}`); process.exit(0);
}
if (!files.length && !flat) { console.log("Usage: node make/render.mjs mockups/my-mockup/mockup.json [--draft] [--size wide|portrait|square|story|landscape] [--out folder]\n       node make/render.mjs --design poster\n       node make/render.mjs --list"); process.exit(1); }

const pick = (kind, table, name) => { if (!Object.hasOwn(table, name)) throw new Error(`Unknown ${kind} "${name}". Choose one of: ${Object.keys(table).join(", ")}`); return table[name]; };
const colour = (c, extra = []) => { if (C[c] || extra.includes(c) || /^#[0-9a-f]{6}$/i.test(c)) return c; throw new Error(`Unknown colour "${c}". Choose one of: ${[...Object.keys(C), ...extra].join(", ")}`); };
const known = new Set(Object.values(words).flat().flatMap((w) => String(w).split(/\s+/)));
/** Wording that must wait for a confirmed fact. */
function checkWords(p) {
  const text = JSON.stringify(p), look = [];
  if (!facts.tax_registration_confirmed && /\b80G\b|\b12AB?\b|\bCSR[- ](?:approved|eligible|registered)|tax[- ](?:exempt|deduct|benefit|saving|free)/i.test(text)) throw new Error("It mentions tax relief or a registration that facts.json does not confirm.");
  if (!facts.donation_url && /donate (?:now|today|here)|\bUPI\b|scan to (?:pay|donate)/i.test(text)) throw new Error("It asks for money, but facts.json has no donation_url yet.");
  for (const w of new Set(text.match(/[\u0C00-\u0C7F\u200C\u200D]+/g) ?? [])) if (!known.has(w)) look.push(`Telugu "${w}" is not in telugu-words.json. Have a Telugu reader check it.`);
  return look;
}
const measure = `(() => {
  const fits = [...document.querySelectorAll(".fit")].map((f) => [f, f.querySelector(".in")]);
  const over = () => fits.some(([f, n]) => n.offsetHeight > f.clientHeight + 1 || n.scrollWidth > f.clientWidth + 1);
  let k = 1; while (over() && k > 0.4) { k = +(k - 0.02).toFixed(2); document.body.style.setProperty("--k", k); }
  return { k, over: over() };
})()`;

const chrome = await openChrome();
// The 3D page loads its files from this small local server, which only this computer can reach.
const kinds = { ".js": "text/javascript", ".html": "text/html" };
const server = http.createServer((q, r) => {
  const n = decodeURIComponent(new URL(q.url, "http://x").pathname);
  if (n === "/") { r.setHeader("content-type", "text/html"); return r.end('<!doctype html><meta charset="utf-8"><script type="module" src="/engine.js"></script>'); }
  const f = path.join(ROOT, "make", path.normalize(n)); if (!f.startsWith(path.join(ROOT, "make")) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
  r.setHeader("content-type", kinds[path.extname(f)] ?? "application/octet-stream"); fs.createReadStream(f).pipe(r);
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));

const cache = new Map();
/** Draws one flat design and returns it as PNG data. */
async function drawDesign(art) {
  const key = JSON.stringify(art); if (cache.has(key)) return cache.get(key);
  const { design, ...fields } = art, d = pick("design", designs, design), p = { ...d.defaults, ...fields }, look = checkWords(p);
  const stray = Object.keys(fields).filter((f) => !(f in d.defaults) && !["seed", "phone", "email", "website", "address", "icon", "word"].includes(f)); if (stray.length) look.push(`The "${design}" design does not use: ${stray.join(", ")}.`);
  await chrome.load(d.draw(p), d.W, d.H);
  const m = await chrome.run(measure); if (m.over) throw new Error(`The text does not fit on "${design}". Use fewer words.`); if (m.k < 0.62) look.push(`The text on "${design}" had to shrink a lot. Fewer words would look stronger.`);
  const res = { png: await chrome.shot(!!d.clear), look, size: [d.W, d.H] }; cache.set(key, res); return res;
}
const pngSize = (b) => (b.readUInt32BE(0) === 0x89504e47 ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null);
/** Any picture, cropped or padded to the shape of its slot. */
async function drawImage(art, slot, name, dir) {
  const from = [path.resolve(dir, art.image), path.resolve(ROOT, art.image)].find((f) => fs.existsSync(f)); if (!from) throw new Error(`No picture at ${art.image}`);
  const ext = path.extname(from).slice(1).toLowerCase().replace("jpg", "jpeg").replace("svg", "svg+xml"); if (!["png", "jpeg", "webp", "svg+xml"].includes(ext)) throw new Error(`Save ${art.image} as PNG, JPG, WebP or SVG first.`);
  const data = fs.readFileSync(from), look = [], [W, H] = slot.size, real = pngSize(data), fit = art.fit ?? (slot.clear ? "contain" : "cover");
  if (!["cover", "contain"].includes(fit)) throw new Error('"fit" is "cover" or "contain".');
  if (real) { const r = real[0] / real[1] / (W / H); if (Math.abs(r - 1) > 0.03) look.push(`${path.basename(from)} is ${real.join("x")} but "${name}" is ${W}x${H}, so it was ${fit === "cover" ? "cropped" : "padded"}.`); if (real[0] < W * 0.6 && real[1] < H * 0.6) look.push(`${path.basename(from)} is small for "${name}" and may look soft. ${W}x${H} is best.`); }
  await chrome.load(`<!doctype html><style>*{margin:0}body{background:${slot.clear && !art.fill ? "transparent" : C[art.fill] ?? art.fill ?? "#fff"};overflow:hidden}img{display:block;width:${W}px;height:${H}px;object-fit:${fit};object-position:${String(art.focus ?? "50% 50%").replace(/[^\w%. -]/g, "")}}</style><img src="data:image/${ext};base64,${data.toString("base64")}">`, W, H);
  return { png: await chrome.shot(!!slot.clear), look };
}

const save = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, data); console.log(`Made ${file}`); };
let bad = 0;
try {
  if (flat) for (const n of flat === "all" ? Object.keys(designs) : [flat]) {
    try { const r = await drawDesign({ design: n }); save(path.resolve(out ?? path.join(ROOT, "designs"), `${n}.png`), r.png); r.look.forEach((l) => console.log(`  Check: ${l}`)); } catch (e) { bad++; console.error(`Stopped ${n}: ${e.message}`); }
  }
  for (const file of files) {
    const name = path.basename(path.dirname(path.resolve(file)));
    try {
      const m = JSON.parse(fs.readFileSync(file, "utf8")), dir = path.dirname(path.resolve(file)), scene = pick("scene", scenes, m.scene);
      const view = ["turn", "height", "zoom"], options = { ...scene.options, ...m.options }; for (const o of Object.keys(m.options ?? {})) if (!view.includes(o) && !(o in (scene.options ?? {}))) throw new Error(`"${m.scene}" has no option "${o}". It has: ${[...Object.keys(scene.options ?? {}), ...view].join(", ")}`);
      for (const o of ["colour", "brim", "handles", "strap", "frame"]) if (options[o]) colour(options[o]);
      const background = [m.background ?? scene.background].flat(); background.forEach((b) => colour(b, ["clear"]));
      for (const s of Object.keys(m.art ?? {})) pick(`slot in "${m.scene}"`, scene.slots, s);
      const art = {}, look = new Set();
      for (const [s, slot] of Object.entries(scene.slots)) {
        let a = m.art?.[s] ?? slot.design; if (typeof a === "string") a = { image: a };
        if (!a.image && !a.design) a = { ...slot.design, ...a };
        // Prints on fabric take their logo and text colours from the fabric.
        const base = slot.clear && (options.colour ?? (m.scene === "sign" ? background.at(-1) : null)); if (a.design && base && themes[base] && !a.on) a = { ...a, on: base };
        const r = a.image ? await drawImage(a, slot, s, dir) : await drawDesign(a);
        if (a.design) { const [w, h] = r.size, [W, H] = slot.size; if (Math.abs(w / h / (W / H) - 1) > 0.03) throw new Error(`The "${a.design}" design is ${w}x${h}, but "${s}" needs the shape ${W}x${H}.`); }
        r.look.forEach((l) => look.add(l)); art[s] = "data:image/png;base64," + r.png.toString("base64");
      }
      for (const size of only ? [only] : [m.size ?? "wide"].flat()) {
        let [width, height] = pick("size", sizes, size); if (draft) [width, height] = [width / 3, height / 3].map(Math.round);
        await chrome.open(`http://127.0.0.1:${server.address().port}/`, "window.engineReady === true");
        const data = await chrome.run(`renderMockup(${JSON.stringify({ scene: m.scene, art, options, background, width, height, samples: draft ? 24 : m.samples ?? 64 })})`);
        save(path.join(path.resolve(out ?? dir), `${m.name ?? name}-${size}${draft ? "-draft" : ""}.png`), Buffer.from(data, "base64"));
      }
      look.forEach((l) => console.log(`  Check: ${l}`));
    } catch (e) { bad++; console.error(`Stopped ${file}: ${e.message}`); }
  }
} finally { server.close(); await chrome.close(); }
process.exit(bad ? 1 : 0);
