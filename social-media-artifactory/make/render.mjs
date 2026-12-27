#!/usr/bin/env node
// Usage: node make/render.mjs posts/my-post/post.json [more.json] [--size story] [--out folder] [--pdf]
import fs from "node:fs";
import path from "node:path";
import { openChrome } from "./chrome.mjs";
import { templates, sizes, facts, words } from "./templates.mjs";

const args = process.argv.slice(2), files = []; let out, pdf = false, only;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--out") out = args[++i]; else if (args[i] === "--size") only = args[++i]; else if (args[i] === "--pdf") pdf = true; else files.push(args[i]);
}
if (!files.length) { console.log(`Usage: node make/render.mjs post.json [--size ${Object.keys(sizes).join("|")}] [--out folder] [--pdf]\nTemplates: ${Object.keys(templates).join(", ")}`); process.exit(1); }

const known = new Set(Object.values(words).flat().flatMap((w) => String(w).split(/\s+/)));
/** Wording that must wait for a confirmed fact. */
function checkWords(p) {
  const text = JSON.stringify(p), stop = [], look = [];
  if (!facts.tax_registration_confirmed && /\b80G\b|\b12AB?\b|\bCSR[- ](?:approved|eligible|registered)|tax[- ](?:exempt|deduct|benefit|saving|free)/i.test(text)) stop.push("It mentions tax relief or a registration that facts.json does not confirm.");
  if (!facts.donation_url && /donate (?:now|today|here)|\bUPI\b|scan to (?:pay|donate)/i.test(text)) stop.push("It asks for money, but facts.json has no donation_url yet.");
  for (const w of new Set(text.match(/[\u0C00-\u0C7F\u200C\u200D]+/g) ?? [])) if (!known.has(w)) look.push(`Telugu "${w}" is not in telugu-words.json. Have a Telugu reader check it before posting.`);
  if (/—|–/.test(text)) look.push("It uses a long dash. The brand writes in plain sentences.");
  return { stop, look };
}

const measure = `(() => {
  const fits = [...document.querySelectorAll(".fit")].map((f) => [f, f.querySelector(".in")]);
  const over = () => fits.some(([f, n]) => n.offsetHeight > f.clientHeight + 1 || n.scrollWidth > f.clientWidth + 1);
  let k = 1; const set = () => document.body.style.setProperty("--k", k);
  while (over() && k > 0.4) { k = +(k - 0.02).toFixed(2); set(); }
  const outside = [...document.querySelectorAll("[data-text] *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < 0 || r.top < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1); }).length;
  return { k, over: over(), outside };
})()`;

const chrome = await openChrome(); let bad = 0;
try {
  for (const file of files) {
    const post = JSON.parse(fs.readFileSync(file, "utf8")), dir = path.dirname(path.resolve(file)), dest = path.resolve(out ?? dir);
    const name = post.name ?? path.basename(path.dirname(path.resolve(file)));
    const { slides, sizes: many, name: _, ...common } = post;
    for (const size of only ? [only] : many ?? [post.size ?? "portrait"]) {
      const made = [], list = slides ?? [{}];
      for (let i = 0; i < list.length; i++) {
        const p = { ...common, ...list[i], size };
        if (slides) { p.page ??= `${i + 1}/${list.length}`; p.last = i === list.length - 1; }
        const label = `${name}-${size}${slides ? `-${i + 1}` : ""}.png`;
        try {
          if (!templates[p.template]) throw new Error(`Unknown template "${p.template}". Choose one of: ${Object.keys(templates).join(", ")}`);
          const { stop, look } = checkWords(p);
          if (stop.length) throw new Error(stop.join(" "));
          await chrome.load(templates[p.template](p, dir), sizes[size]?.W ?? 0, sizes[size]?.H ?? 0);
          const m = await chrome.run(measure);
          if (m.over || m.outside) throw new Error("The text does not fit. Use fewer words.");
          if (m.k < 0.62) look.push("The headline had to shrink a lot. Fewer words would look stronger.");
          await chrome.png(path.join(dest, label)); made.push(path.join(dest, label));
          console.log(`Made ${path.join(dest, label)}`); look.forEach((l) => console.log(`  Check: ${l}`));
        } catch (e) { bad++; console.error(`Stopped ${label}: ${e.message}`); }
      }
      if (pdf && made.length === list.length) {
        const { W, H } = sizes[size], imgs = made.map((f) => `<img src="data:image/png;base64,${fs.readFileSync(f).toString("base64")}">`).join("");
        await chrome.load(`<!doctype html><style>@page{size:${W}px ${H}px;margin:0}*{margin:0}img{display:block;width:${W}px;height:${H}px;break-after:page}img:last-child{break-after:auto}</style>${imgs}`, W, H);
        const f = path.join(dest, `${name}-${size}.pdf`); await chrome.pdf(f, W, H); console.log(`Made ${f}`);
      }
    }
  }
} finally { await chrome.close(); }
process.exit(bad ? 1 : 0);
