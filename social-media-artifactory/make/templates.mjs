// Post templates. Each takes a post (see guides/templates.md) and returns the HTML for one PNG.
import fs from "node:fs";
import path from "node:path";
import { C, themes, logoSvg, iconSvg, icons, shapes, shapeSvg, mosaic, svgBox, figures, muggu, fontCss, json } from "./brand.mjs";

export const words = json("telugu-words.json");
export const facts = json("facts.json");

/** T is the tile size. top and bottom are the parts of the screen the app covers with its own buttons. */
export const sizes = {
  portrait: { W: 1080, H: 1350, T: 270, kind: "stack", u: 1 },
  square: { W: 1080, H: 1080, T: 270, kind: "stack", u: 0.9 },
  story: { W: 1080, H: 1920, T: 270, kind: "stack", u: 1, top: 310, bottom: 310 },
  reel: { W: 1080, H: 1920, T: 270, kind: "stack", u: 1, top: 480, bottom: 480 },
  landscape: { W: 1200, H: 630, T: 210, kind: "split", u: 0.68 },
  thumbnail: { W: 1280, H: 720, T: 240, kind: "split", u: 0.78 },
};

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/** *word* gets the highlight colour, and a line break in the text stays a line break. */
const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, '<b class="hi">$1</b>').replace(/\n/g, "<br>");
const need = (p, ...keys) => { for (const k of keys) if (!p[k] || (Array.isArray(p[k]) && !p[k].length)) throw new Error(`The "${p.template}" template needs "${k}".`); };
export const telugu = (key) => { if (!key) return null; if (words[key] && key !== "_read_me") return words[key]; throw new Error(`Unknown Telugu word "${key}". Choose one of: ${Object.keys(words).slice(1).join(", ")}`); };

const css = (S, t) => `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${S.W}px;height:${S.H}px;overflow:hidden}
body{--k:1;--u:${S.u};font-family:"Figtree","Anek Telugu",sans-serif;color:${t.text};background:${t.bg};position:relative;-webkit-font-smoothing:antialiased}
svg{display:block}
.abs{position:absolute}
.panel{position:absolute;display:flex;flex-direction:column;gap:calc(var(--u)*28px)}
.fit{flex:1;min-height:0;display:flex;flex-direction:column}
.end{justify-content:flex-end}.mid{justify-content:center}
.in{width:100%}
h1{font-family:"Anek Latin","Anek Telugu",sans-serif;font-weight:720;font-stretch:104%;letter-spacing:-.032em;line-height:.95;text-wrap:balance;font-size:calc(var(--k)*var(--u)*var(--h,150)*1px)}
h2{font-family:"Anek Latin","Anek Telugu",sans-serif;font-weight:720;letter-spacing:-.012em;line-height:1.06}
b.hi{font-weight:inherit;color:${t.hi}}
.sub{font-size:max(calc(var(--k)*var(--u)*46px),calc(var(--u)*34px));line-height:1.38;margin-top:calc(var(--k)*var(--u)*32px);text-wrap:pretty}
.top{display:flex;justify-content:space-between;align-items:center;gap:30px;font-family:"Anek Latin","Anek Telugu",sans-serif;font-weight:650;font-size:calc(var(--u)*36px);line-height:1.25}
.te{font-family:"Anek Telugu","Anek Latin",sans-serif;font-weight:600;line-height:1.35;letter-spacing:0}
.btn{display:inline-block;font-family:"Anek Latin","Anek Telugu",sans-serif;font-weight:700;font-size:calc(var(--u)*46px);line-height:1;padding:calc(var(--u)*32px) calc(var(--u)*50px) calc(var(--u)*28px);border-radius:999px;background:${t.btn[0]};color:${t.btn[1]}}
.foot{display:flex;justify-content:space-between;align-items:flex-end}
.handle{font-weight:600;font-size:calc(var(--u)*34px)}
`;

const arrow = (c, w) => `<svg width="${w}" viewBox="0 0 90 48" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M6 24H82M62 6L82 24L62 42"/></svg>`;
const logo = (v, w) => logoSvg(v, `width="${w}"`);

function base(p) {
  const S = sizes[p.size ?? "portrait"]; if (!S) throw new Error(`Unknown size "${p.size}". Choose one of: ${Object.keys(sizes).join(", ")}`);
  const t = themes[p.theme ?? "ink"]; if (!t) throw new Error(`Unknown theme "${p.theme}". Choose one of: ${Object.keys(themes).join(", ")}`);
  const pad = Math.round(S.kind === "stack" ? 78 : 64);
  return { S, t, pad, theme: p.theme ?? "ink" };
}
const page = (S, t, body, extra = "") => `<!doctype html><html lang="en"><meta charset="utf-8"><style>${fontCss()}${css(S, t)}${extra}</style><body>${body}</body></html>`;

const topLine = (p, t) => {
  const left = p.kicker ? `<span>${esc(p.kicker)}</span>` : "<span></span>";
  const right = p.page ? `<span style="display:flex;align-items:center;gap:20px">${esc(p.page)}${p.last ? "" : arrow(t.text, 58)}</span>` : "";
  return p.kicker || p.page ? `<div class="top" data-text>${left}${right}</div>` : "";
};
const fit = (body, cls = "") => `<div class="fit ${cls}"><div class="in" data-text>${body}</div></div>`;
const button = (p) => (p.cta ? `<p style="margin-top:calc(var(--k)*var(--u)*44px)"><span class="btn">${esc(p.cta)}</span></p>` : "");
const heading = (p, h) => `<h1 style="--h:${h}">${rich(p.headline)}</h1>${p.text ? `<p class="sub">${rich(p.text)}</p>` : ""}`;

/** Text panel plus a tile mosaic. Used by most templates. */
function withTiles(p, inner, { rows = 2, cls = "", min } = {}) {
  const { S, t, pad, theme } = base(p);
  const te = telugu(p.word), w = te ? { te: te[0] } : null, seed = p.seed ?? p.headline ?? 1;
  let art, box;
  if (S.kind === "stack") {
    const tall = S.H === 1920;
    if (tall) rows = 3; else rows = Math.min(rows, S.H === 1080 ? (min ?? 1) : rows);
    const y = S.H - rows * S.T, flipLogo = Math.floor(seedNum(seed) * 2);
    // The dot is the child and the bar is where they arrive. The logo block stays clear of the line.
    const plan = tall ? { path: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0]], logo: { c: 0, r: 0 }, word: w && { c: 3, r: 1, ...w } }
      : rows === 3 ? { path: [[0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [3, 0]], logo: { c: 2, r: 2 }, word: w && { c: 0, r: 0, ...w } }
      : rows === 2 ? (flipLogo ? { path: [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0]], logo: { c: 2, r: 1 }, word: w && { c: 0, r: 0, ...w } }
        : { path: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0]], logo: { c: 0, r: 0 }, word: w && { c: 3, r: 1, ...w } })
      : [{ path: [[2, 0], [3, 0]], logo: { c: 0, r: 0 } }, { path: [[0, 0], [1, 0]], logo: { c: 2, r: 0 } }, { logo: { c: 0, r: 0 } }][Math.floor(seedNum(seed) * 3)];
    art = svgBox(1080, rows * S.T, mosaic({ cols: 4, rows, T: S.T, seed, avoid: { top: theme }, ...plan }), `class="abs" style="left:0;top:${y}px"`);
    box = `left:0;top:${S.top ?? 0}px;width:${S.W}px;height:${y - (S.top ?? 0)}px;padding:${S.top ? 20 : pad}px ${pad}px ${rows === 1 ? 52 : 60}px`;
  } else {
    const cols = 2, x = S.W - cols * S.T;
    const plan = { path: [[0, 2], [1, 2], [1, 1]], logo: { c: 0, r: 0 }, word: w && { c: 0, r: 1, ...w } };
    art = svgBox(cols * S.T, S.H, mosaic({ cols, rows: 3, T: S.T, seed, avoid: { left: theme }, ...plan }), `class="abs" style="left:${x}px;top:0"`);
    box = `left:0;top:0;width:${x}px;height:${S.H}px;padding:${pad}px 48px ${pad - 8}px ${pad}px`;
  }
  return page(S, t, `<div class="panel" style="${box}">${topLine(p, t)}${fit(inner, cls)}</div>${art}`);
}
const seedNum = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 997 / 997;

/** Full-colour page with the logo at the foot. */
function plain(p, inner, { cls = "", art = "", css: extra = "" } = {}) {
  const { S, t, pad } = base(p);
  const top = S.top ?? pad, bottom = S.bottom ?? pad;
  return page(S, t, `${art}<div class="panel" style="left:0;top:0;width:${S.W}px;height:${S.H}px;padding:${top}px ${pad}px ${bottom}px">${topLine(p, t)}${fit(inner, cls)}<div class="foot">${logo(t.logo, S.kind === "stack" ? 330 : 250)}${p.footArt ?? ""}</div></div>`, extra);
}

export const templates = {
  /** Headline over the turning tiles. The everyday post. */
  tiles: (p) => (need(p, "headline"), withTiles(p, heading(p, 158) + button(p), { cls: "mid" })),

  /** One sentence, as large as it will go. */
  statement(p) {
    need(p, "headline");
    const { S, t, theme } = base(p), T = Math.round(S.T * 0.8);
    const art = svgBox(T * 2, T, mosaic({ cols: 2, rows: 1, T, seed: p.seed ?? p.headline, path: [[0, 0], [1, 0]], avoid: { top: theme, left: theme } }), `class="abs" style="right:0;bottom:${S.bottom ? S.bottom - 40 : 0}px"`);
    return plain({ ...p }, heading(p, S.kind === "stack" ? 205 : 170), { art });
  },

  /** A Telugu word, how to say it and what it means. */
  word(p) {
    need(p, "word", "headline");
    const { S, t, pad, theme } = base(p), [te, say, means] = telugu(p.word);
    const paper = themes.white, stack = S.kind === "stack", seed = p.seed ?? p.word;
    const split = stack ? { portrait: 810, square: 540, story: 1080, reel: 1010 }[p.size ?? "portrait"] : S.T * 3;
    const cellsY = Math.round(split / S.T);
    const strip = stack ? svgBox(S.W, S.T, mosaic({ cols: 4, rows: 1, T: S.T, seed, avoid: { top: theme }, path: [] }), `class="abs" style="left:0;top:${split}px"`) : "";
    const topBox = stack ? `left:0;top:${S.top ?? 0}px;width:${S.W}px;height:${split - (S.top ?? 0)}px;padding:${S.top ? 10 : pad}px ${pad}px 40px` : `left:0;top:0;width:${S.W / 2}px;height:${S.H}px;padding:${pad}px`;
    const useStrip = stack && S.H >= 1350 && p.size !== "reel", y = split + (useStrip ? S.T : 0);
    const low = stack ? `left:0;top:${y}px;width:${S.W}px;height:${S.H - y - (S.bottom ?? 0)}px;padding:${S.H === 1920 ? 36 : 52}px ${pad}px ${S.bottom ? 0 : 60}px` : `left:${S.W / 2}px;top:0;width:${S.W / 2}px;height:${S.H}px;padding:${pad}px`;
    const lowBg = stack ? `left:0;top:${y}px;width:${S.W}px;height:${S.H - y}px` : `left:${S.W / 2}px;top:0;width:${S.W / 2}px;height:${S.H}px`;
    const n = [...new Intl.Segmenter("te", { granularity: "grapheme" }).segment(te)].length;
    const big = Math.min(560, (stack ? 1650 : 1050) / Math.max(n, 2));
    const small = stack ? (p.size === "square" ? 120 : p.size === "reel" ? 96 : 84) : 128;
    return page(S, t, `<div class="panel" style="${topBox}">${topLine(p, t)}<div class="fit mid"><div class="in" data-text style="text-align:center"><p lang="te" class="te" style="font-size:calc(var(--k)*${big}px);line-height:1.2;white-space:nowrap">${te}</p><p style="font-family:'Anek Latin';font-weight:650;font-size:calc(var(--u)*50px);line-height:1.2">${esc(say)}, ${esc(means)}</p></div></div></div>
      ${useStrip ? strip : ""}<div class="abs" style="${lowBg};background:#fff"></div>
      <div class="panel" style="${low};color:${paper.text};justify-content:space-between;gap:16px"><div class="fit ${stack ? "" : "mid"}"><div class="in" data-text><h2 style="font-size:max(calc(var(--k)*var(--u)*${small}px),calc(var(--u)*38px));text-wrap:balance">${rich(p.headline).replaceAll('class="hi"', `style="color:${C.ink};font-weight:inherit"`)}</h2></div></div>${logo("colour", stack ? 230 : 230)}</div>`);
  },

  /** Event announcement. A missing date prints as "To be announced", never as a guess. */
  event(p) {
    need(p, "headline");
    const { t } = base(p), tba = "To be announced";
    const rows = [["Date", p.date || tba], ["Time", p.time], ["Venue", p.venue || (p.date ? tba : null)], ["For", p.for]].filter(([, v]) => v);
    const table = `<div style="margin-top:calc(var(--k)*var(--u)*44px);display:grid;grid-template-columns:auto 1fr;gap:calc(var(--k)*var(--u)*12px) calc(var(--u)*40px);font-size:max(calc(var(--k)*var(--u)*46px),calc(var(--u)*34px));line-height:1.3">${rows.map(([k, v]) => `<b style="font-weight:700">${k}</b><span>${rich(v)}</span>`).join("")}</div>`;
    const ic = p.icon ?? "event";
    return withTiles(p, `<div style="margin-bottom:calc(var(--k)*var(--u)*26px);margin-left:-10px">${iconSvg(ic, t.text, t.hi, 'style="width:max(calc(var(--k)*var(--u)*190px),calc(var(--u)*110px))"')}</div><h1 style="--h:138">${rich(p.headline)}</h1>${p.text ? `<p class="sub">${rich(p.text)}</p>` : ""}${table}${button(p)}`, { rows: 1, cls: "mid" });
  },

  /** Up to five numbered points. */
  list(p) {
    need(p, "headline", "items");
    if (p.items.length > 5) throw new Error("A list holds five points at most. Use a carousel for more.");
    const { t } = base(p), num = p.numbered !== false;
    const items = p.items.map((i, n) => { const it = typeof i === "string" ? { name: i } : i; return `<li style="display:grid;grid-template-columns:${num ? "calc(var(--u)*84px)" : "calc(var(--u)*54px)"} 1fr;border-top:4px solid ${t.text};padding:calc(var(--k)*var(--u)*22px) 0 calc(var(--k)*var(--u)*20px)">${num ? `<b style="font-family:'Anek Latin';font-weight:750;font-size:max(calc(var(--k)*var(--u)*66px),calc(var(--u)*44px));line-height:.95;color:${t.hi}">${n + 1}</b>` : `<i style="width:calc(var(--u)*26px);height:calc(var(--u)*26px);border-radius:50%;background:${t.hi};margin-top:calc(var(--k)*var(--u)*14px)"></i>`}<span><h2 style="font-size:max(calc(var(--k)*var(--u)*54px),calc(var(--u)*38px))">${rich(it.name)}</h2>${it.text ? `<p style="font-size:max(calc(var(--k)*var(--u)*40px),calc(var(--u)*32px));line-height:1.32;margin-top:4px">${rich(it.text)}</p>` : ""}</span></li>`; }).join("");
    return withTiles(p, `<h1 style="--h:112">${rich(p.headline)}</h1><ol style="list-style:none;margin-top:calc(var(--k)*var(--u)*40px)">${items}</ol>`, { rows: 1, cls: "mid" });
  },

  /** Someone's real words. Only with their permission. */
  quote(p) {
    need(p, "quote", "by");
    const { t, theme } = base(p), a = { ink: "turmeric", night: "turmeric", pink: "white", turmeric: "pink", leaf: "night", mist: "pink", white: "pink" }[theme];
    const mark = `<div style="display:flex;gap:calc(var(--u)*14px);margin-bottom:calc(var(--k)*var(--u)*34px)">${[0, 1].map(() => shapeSvg("quarter", a, null, 0, 'style="width:calc(var(--u)*92px)"')).join("")}</div>`;
    return withTiles(p, `${mark}<h1 style="--h:104;line-height:1.02;letter-spacing:-.02em">${rich(p.quote)}</h1><p class="sub" style="font-weight:600">${rich(p.by)}</p>`, { rows: 1, cls: "mid" });
  },

  /** A programme or topic, led by its icon. */
  programme(p) {
    need(p, "headline", "icon");
    const { S, t, pad, theme } = base(p), stack = S.kind === "stack", seed = p.seed ?? p.headline, te = telugu(p.word);
    const alt = { ink: "turmeric", night: "leaf", pink: "turmeric", turmeric: "ink", leaf: "night", mist: "ink", white: "ink" }[theme], at = themes[alt];
    const B = stack ? (S.H === 1920 ? 540 : S.H === 1080 ? 360 : 540) : S.H / 2;
    const small = B / 2;
    const iconBox = (x, y, s) => `<div class="abs" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${at.bg};display:grid;place-items:center">${iconSvg(p.icon, at.text, alt === "turmeric" ? C.pink : at.hi, `width="${s * 0.68}"`)}</div>`;
    const body = `<h1 style="--h:140">${rich(p.headline)}</h1>${te ? `<p lang="te" class="te" style="font-size:calc(var(--u)*62px);margin-top:calc(var(--k)*var(--u)*14px)">${te[0]}</p>` : ""}${p.text ? `<p class="sub" style="margin-top:calc(var(--k)*var(--u)*20px)">${rich(p.text)}</p>` : ""}`;
    if (!stack) {
      const x = S.W - B, w = S.W - B;
      return page(S, t, `<div class="panel" style="left:0;top:0;width:${w}px;height:${S.H}px;padding:${pad}px 48px ${pad}px ${pad}px">${topLine(p, t)}${fit(body, "mid")}${logo(t.logo, 230)}</div>${iconBox(x, 0, B)}${svgBox(B, B, mosaic({ cols: 2, rows: 2, T: B / 2, seed, avoid: { left: theme, top: alt } }), `class="abs" style="left:${x}px;top:${B}px"`)}`);
    }
    // On stories the picture fills the part the app covers, and the icon sits just below it.
    const y0 = S.H === 1920 ? S.top : 0, cols = (1080 - B) / small;
    const over = y0 ? svgBox(1080, y0, mosaic({ cols: 4, rows: 2, T: 270, y: y0 - 540, seed: seed + "t" }), 'class="abs" style="left:0;top:0"') : "";
    const pic = svgBox(1080 - B, B, mosaic({ cols, rows: 2, T: small, seed, avoid: { left: alt } }), `class="abs" style="left:${B}px;top:${y0}px"`);
    const y = y0 + B;
    return page(S, t, `${over}${iconBox(0, y0, B)}${pic}<div class="panel" style="left:0;top:${y}px;width:1080px;height:${S.H - y - (S.bottom ?? 0)}px;gap:44px;padding:60px ${pad}px ${S.bottom ? 10 : pad - 6}px">${topLine(p, t)}${fit(body)}${logo(t.logo, 300)}</div>`);
  },

  /** One figure with its source. It will not render without a source. */
  number(p) {
    need(p, "number", "headline", "source");
    return withTiles(p, `<h1 style="--h:${String(p.number).length > 4 ? 250 : 520};line-height:.8;white-space:nowrap"><b class="hi">${esc(p.number)}</b></h1><h2 style="font-size:max(calc(var(--k)*var(--u)*82px),calc(var(--u)*48px));margin-top:calc(var(--k)*var(--u)*34px);text-wrap:balance">${rich(p.headline)}</h2><p class="sub" style="font-size:calc(var(--u)*34px)">${rich(p.source)}</p>`, { rows: 1, cls: "mid" });
  },

  /** Team member, volunteer or mentor, drawn as an abstract figure. */
  person(p) {
    need(p, "headline");
    const { S, t, pad, theme } = base(p), stack = S.kind === "stack", te = telugu(p.word);
    const f = Number(p.figure ?? 0) % 3, box = f === 1 ? C.turmeric : f === 2 ? C.pink : theme === "ink" ? C.leaf : C.ink;
    const same = box === t.bg ? C.mist : box;
    const s = stack ? { portrait: 700, square: 480, story: 700, reel: 480 }[p.size ?? "portrait"] : S.H - pad * 2, r = s * 0.24;
    const y0 = S.top ?? pad;
    const pic = `<div class="abs" style="left:${stack ? pad : S.W - s - pad}px;top:${y0}px;width:${stack ? S.W - pad * 2 : s}px;height:${s}px;background:${same};border-radius:0 ${r}px 0 ${r}px;overflow:hidden;display:grid;place-items:end center"><svg width="${s * 0.94}" height="${s * 0.94}" viewBox="0 0 200 200">${figures[f]}</svg></div>`;
    const body = `<h1 style="--h:150">${rich(p.headline)}</h1>${te ? `<p lang="te" class="te" style="font-size:calc(var(--u)*62px);margin-top:6px">${te[0]}</p>` : ""}${p.text ? `<p class="sub" style="margin-top:calc(var(--k)*var(--u)*12px)">${rich(p.text)}</p>` : ""}`;
    const pos = stack ? `left:0;top:${y0 + s}px;width:1080px;height:${S.H - y0 - s - (S.bottom ?? 0)}px;padding:48px ${pad}px ${S.bottom ? 0 : pad - 6}px` : `left:0;top:0;width:${S.W - s - pad}px;height:${S.H}px;padding:${pad}px 48px ${pad}px ${pad}px`;
    return page(S, t, `${pic}<div class="panel" style="${pos}">${topLine(p, t)}${fit(body, stack ? "" : "mid")}${logo(t.logo, stack ? 300 : 230)}</div>`);
  },

  /** A real photo from a real event, with written consent on file. */
  photo(p, dir) {
    need(p, "photo", "headline", "alt");
    if (p.consent !== true) throw new Error('Set "consent": true only after written consent is on file for everyone who can be recognised. For a child that means a parent or guardian.');
    const { S, t, pad, theme } = base(p), stack = S.kind === "stack", file = path.resolve(dir, p.photo);
    const ext = path.extname(file).slice(1).toLowerCase().replace("jpg", "jpeg");
    if (!["jpeg", "png", "webp"].includes(ext)) throw new Error(`Save the photo as JPG, PNG or WebP first. This one is .${ext}`);
    const src = `data:image/${ext};base64,${fs.readFileSync(file).toString("base64")}`;
    const T = stack ? 270 : S.T, h = stack ? { portrait: 810, square: 540, story: 1080, reel: 1080 }[p.size ?? "portrait"] : S.H, w = stack ? S.W : S.H;
    const x = stack ? 0 : S.W - w;
    // One tile covers a corner of the photo, so it always reads as ours.
    const tile = svgBox(T, T, mosaic({ cols: 1, rows: 1, T, seed: p.seed ?? p.headline, avoid: { top: theme, left: theme } }), `class="abs" style="left:${stack ? 810 : x}px;top:${h - T}px"`);
    const pos = stack ? `left:0;top:${h}px;width:1080px;height:${S.H - h - (S.bottom ?? 0)}px;padding:50px ${pad}px ${S.bottom ? 0 : pad - 14}px` : `left:0;top:0;width:${x}px;height:${S.H}px;padding:${pad}px 40px ${pad}px ${pad}px`;
    return page(S, t, `<img class="abs" alt="${esc(p.alt)}" src="${src}" style="left:${x}px;top:0;width:${w}px;height:${h}px;object-fit:cover;object-position:${esc(p.focus ?? "50% 40%")}">${tile}<div class="panel" style="${pos}">${topLine(p, t)}${fit(`<h1 style="--h:104">${rich(p.headline)}</h1>${p.text ? `<p class="sub" style="margin-top:calc(var(--k)*var(--u)*20px)">${rich(p.text)}</p>` : ""}`, stack ? "" : "mid")}${logo(t.logo, stack ? 280 : 230)}</div>`);
  },

  /** The muggu pattern, large, with a short line. Good for festivals and thank-yous. */
  muggu(p) {
    need(p, "headline");
    const { S, t, pad, theme } = base(p), stack = S.kind === "stack";
    const dotc = { ink: C.turmeric, night: C.turmeric, pink: C.turmeric, turmeric: C.pink, leaf: C.white, mist: C.pink, white: C.pink }[theme], line = { mist: C.ink, white: C.ink }[theme] ?? t.text;
    const [c, r] = stack ? (S.H === 1080 || p.size === "reel" ? [7, 3] : [5, 4]) : [3, 4], m = muggu(c, r, line, dotc);
    const w = stack ? S.W - pad * 2 : (S.H - pad * 2) * m.w / m.h, h = w * m.h / m.w, y0 = S.top ?? pad;
    const pic = `<svg class="abs" style="left:${stack ? pad : S.W - pad - w}px;top:${y0}px" width="${w}" height="${h}" viewBox="-3 -3 ${m.w + 6} ${m.h + 6}">${m.svg}</svg>`;
    const pos = stack ? `left:0;top:${y0 + h}px;width:1080px;height:${S.H - y0 - h - (S.bottom ?? 0)}px;padding:44px ${pad}px ${S.bottom ? 0 : pad - 14}px` : `left:0;top:0;width:${S.W - pad - w}px;height:${S.H}px;padding:${pad}px 48px ${pad}px ${pad}px`;
    return page(S, t, `${pic}<div class="panel" style="${pos}">${topLine(p, t)}${fit(`<h1 style="--h:112">${rich(p.headline)}</h1>${p.text ? `<p class="sub" style="margin-top:calc(var(--k)*var(--u)*20px)">${rich(p.text)}</p>` : ""}`, stack ? "" : "mid")}${logo(t.logo, stack ? 280 : 230)}</div>`);
  },

  /** Last slide of a carousel, or any post that asks for one action. */
  cta(p) {
    need(p, "headline", "cta");
    return withTiles(p, `<h1 style="--h:150">${rich(p.headline)}</h1>${p.text ? `<p class="sub">${rich(p.text)}</p>` : ""}${button(p)}${facts.handle ? `<p class="handle" style="margin-top:34px">${esc(facts.handle)}</p>` : ""}`, { cls: "mid", rows: 2 });
  },
};
