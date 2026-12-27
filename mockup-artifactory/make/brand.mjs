// Brand shapes, colours, logo, icons and the tile mosaic. Everything visual starts here.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p));
export const json = (p) => JSON.parse(read(p).toString("utf8"));

export const C = { ink: "#2036D6", pink: "#E0186C", turmeric: "#FFC21A", leaf: "#00A878", night: "#0D1546", mist: "#E6ECFF", white: "#FFFFFF", slate: "#4A5178" };

/** Text, highlight and logo colours that are safe on each background. */
export const themes = {
  ink: { bg: C.ink, text: C.white, hi: C.turmeric, logo: "reversed", btn: [C.turmeric, C.night] },
  night: { bg: C.night, text: C.white, hi: C.turmeric, logo: "reversed", btn: [C.turmeric, C.night] },
  pink: { bg: C.pink, text: C.white, hi: C.white, logo: "mono-white", btn: [C.white, C.night] },
  turmeric: { bg: C.turmeric, text: C.night, hi: C.ink, logo: "mono-night", btn: [C.night, C.white] },
  leaf: { bg: C.leaf, text: C.night, hi: C.night, logo: "mono-night", btn: [C.night, C.white] },
  mist: { bg: C.mist, text: C.night, hi: C.ink, logo: "mono-night", btn: [C.ink, C.white] },
  white: { bg: C.white, text: C.night, hi: C.ink, logo: "colour", btn: [C.pink, C.white] },
};

// ---- Logo. Outlines from the website build, whose curves were corrected. Do not redraw. ----
const LINE = "M62.15 52.14A29 29 0 1 0 42 102H66A26 26 0 0 0 92 76V20";
const BAR = "M68 14H116";
const WORDS = json("brand/logo/wordmark-paths.json");
const logoColours = {
  colour: [C.ink, C.pink, C.night], reversed: [C.white, C.turmeric, C.white],
  "mono-white": [C.white, C.white, C.white], "mono-night": [C.night, C.night, C.night],
};
export const markShapes = (v = "colour") => {
  const [l, a] = logoColours[v];
  return `<g fill="none" stroke-width="18" stroke-linecap="round"><path d="${LINE}" stroke="${l}"/><path d="${BAR}" stroke="${a}"/></g><circle cx="42" cy="73" r="9.5" fill="${a}"/>`;
};
const NS = 'xmlns="http://www.w3.org/2000/svg"';
export const markSvg = (v, attrs = "") => `<svg ${NS} viewBox="2 3 125 110" ${attrs}>${markShapes(v)}</svg>`;
export const logoSvg = (v, attrs = "") => `<svg ${NS} viewBox="2 3 448 110" ${attrs}>${markShapes(v)}${WORDS.map((d) => `<path d="${d}" fill="${logoColours[v][2]}"/>`).join("")}</svg>`;

// ---- Icons: a 12-wide round line and a dot, on a 120 box. ----
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="9"/>`;
export const icons = {
  "learning-support": `<path d="M20 100V52A32 32 0 0 1 100 52V100"/>${dot(60, 64)}`,
  scholarships: `<path d="M20 100H50A22 22 0 0 0 72 78V22"/><path d="M46 22H98"/>${dot(26, 66)}`,
  mentorship: `<path d="M12 102V72A19 19 0 0 1 50 72V102"/><path d="M72 102V88A16 16 0 0 1 104 88V102"/>${dot(31, 28)}${dot(88, 50)}`,
  "career-guidance": `<path d="M60 104V70"/><path d="M60 70A28 28 0 0 0 32 42H18"/><path d="M60 70A28 28 0 0 1 88 42H102"/>${dot(60, 20)}`,
  event: `<path d="M18 32H102V102H18Z"/><path d="M40 16V32M80 16V32M18 54H102"/>${dot(60, 78)}`,
  volunteer: `<path d="M22 42A38 38 0 0 0 98 42"/><path d="M60 80V106"/>${dot(60, 34)}`,
  partner: `<path d="M12 74V62A24 24 0 0 1 60 62A24 24 0 0 0 108 62V50"/>${dot(36, 72)}${dot(84, 48)}`,
  promise: `<path d="M18 66L46 94L102 38"/>${dot(48, 38)}`,
  story: `<path d="M20 104V42A24 24 0 0 1 44 18H76A24 24 0 0 1 100 42V56A24 24 0 0 1 76 80H44Z"/>${dot(60, 49)}`,
  question: `<path d="M34 42A26 26 0 1 1 60 68V76"/>${dot(60, 102)}`,
  safety: `<path d="M60 14L98 28V56C98 80 80 98 60 106C40 98 22 80 22 56V28Z"/>${dot(60, 58)}`,
  give: `<path d="M60 102L25 65A23 23 0 0 1 60 35A23 23 0 0 1 95 65Z"/>${dot(60, 66)}`,
  place: `<path d="M60 106C44 90 24 72 24 50A36 36 0 0 1 96 50C96 72 76 90 60 106Z"/>${dot(60, 50)}`,
  time: `<path d="M60 16A44 44 0 1 1 59.9 16Z"/><path d="M60 38V60H78"/>`,
};
export function iconSvg(name, line, dotFill = line, attrs = "") {
  if (!icons[name]) throw new Error(`Unknown icon "${name}". Choose one of: ${Object.keys(icons).join(", ")}`);
  return `<svg ${NS} viewBox="0 0 120 120" fill="none" stroke="${line}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${icons[name].replaceAll("<circle", `<circle stroke="none" fill="${dotFill}"`)}</svg>`;
}

// ---- Tiles, each on a 100 box. ----
export const shapes = {
  quarter: (a) => `<path d="M0 100A100 100 0 0 1 100 0V100Z" fill="${a}"/>`,
  corner: (a) => `<path d="M0 0A100 100 0 0 0 100 100V0Z" fill="${a}"/>`,
  ring: (a) => `<path d="M0 0H36A64 64 0 0 0 100 64V100A100 100 0 0 1 0 0Z" fill="${a}"/>`,
  halves: (a, b) => `<path d="M0 50A50 50 0 0 1 100 50Z" fill="${b}"/><path d="M0 100A50 50 0 0 1 100 100Z" fill="${a}"/>`,
  dot: (a) => `<circle cx="50" cy="50" r="30" fill="${a}"/>`,
  person: (a, b) => `<circle cx="50" cy="30" r="17" fill="${b}"/><path d="M12 100V90A38 38 0 0 1 88 90V100Z" fill="${a}"/>`,
  half: (a) => `<path d="M0 0H100L0 100Z" fill="${a}"/>`,
};
export const shapeSvg = (s, a, b, turn = 0, attrs = "") => `<svg ${NS} viewBox="0 0 100 100" ${attrs}><g transform="rotate(${turn} 50 50)">${shapes[s](C[a], C[b ?? "white"])}</g></svg>`;

// background, shape, main colour, second colour
const deck = [
  ["mist", "quarter", "ink"], ["turmeric", "person", "ink", "pink"], ["leaf", "dot", "night"], ["pink", "halves", "turmeric", "white"],
  ["turmeric", "corner", "night"], ["leaf", "ring", "night"], ["mist", "halves", "pink", "ink"], ["turmeric", "half", "night"],
  ["ink", "ring", "turmeric"], ["pink", "corner", "turmeric"], ["mist", "dot", "pink"], ["turmeric", "dot", "pink"],
  ["night", "quarter", "turmeric"], ["ink", "halves", "turmeric", "white"], ["mist", "person", "pink", "ink"], ["leaf", "quarter", "turmeric"],
  ["night", "ring", "pink"], ["pink", "quarter", "night"], ["turmeric", "ring", "ink"], ["night", "dot", "turmeric"], ["ink", "corner", "mist"],
];
const lineBg = ["ink", "pink", "night", "leaf"];

export function rng(seed = 1) {
  let s = [...String(seed)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const stroke = 'fill="none" stroke="#fff" stroke-width="26"';
const dirs = { "1,0": "E", "-1,0": "W", "0,-1": "N", "0,1": "S" };
const angle = { E: 0, S: 90, W: 180, N: 270 };
const flip = { E: "W", W: "E", N: "S", S: "N" };
/** One tile of the turning line. The line always joins its neighbours, whatever the route. */
function lineTile(inn, out) {
  if (!inn) return `<g transform="rotate(${angle[out]} 50 50)"><path d="M100 50H50" ${stroke}/><circle cx="42" cy="50" r="27" fill="${C.turmeric}"/></g>`;
  if (!out) return `<g transform="rotate(${angle[flip[inn]]} 50 50)"><path d="M0 50H56" ${stroke}/><rect x="50" y="10" width="26" height="80" fill="${C.turmeric}"/></g>`;
  if (flip[inn] === out) return `<g transform="rotate(${inn === "W" || inn === "E" ? 0 : 90} 50 50)"><path d="M0 50H100" ${stroke}/></g>`;
  const turn = { WN: 0, NW: 0, NE: 90, EN: 90, ES: 180, SE: 180, SW: 270, WS: 270 }[inn + out];
  return `<g transform="rotate(${turn} 50 50)"><path d="M0 50A50 50 0 0 0 50 0" ${stroke}/></g>`;
}

/**
 * Tile mosaic as one SVG.
 * path  list of [col,row] cells from the dot (the child) to the bar (the arrival)
 * logo  {c,r} two-cell-wide logo block      word  {c,r,te} Telugu word tile
 * ban   a tile colour to leave out, such as the colour of the fabric it is printed on
 * skip  {c,r,w,h} cells left empty          avoid {top,left} colour of the panel each edge touches
 */
export function mosaic({ cols, rows, T, seed = 1, path: route = [], logo, word, skip, ban, avoid = {}, x = 0, y = 0 }) {
  const rand = rng(seed), bg = {}, sh = {}, out = [];
  const at = (c, r) => bg[`${c},${r}`];
  const pathAt = Object.fromEntries(route.map(([c, r], i) => [`${c},${r}`, i]));
  const step = (a, b) => dirs[`${b[0] - a[0]},${b[1] - a[1]}`] ?? (() => { throw new Error(`Line route jumps between ${a} and ${b}`); })();
  const inside = (b, c, r) => b && c >= b.c && c < b.c + b.w && r >= b.r && r < b.r + b.h;
  const cell = (c, r, body, colour, w = 1) => {
    for (let i = 0; i < w; i++) bg[`${c + i},${r}`] = colour;
    out.push(`<svg x="${x + c * T}" y="${y + r * T}" width="${w * T}" height="${T}" viewBox="0 0 ${100 * w} 100"><rect width="${100 * w}" height="100" fill="${C[colour]}"/>${body}</svg>`);
  };
  const logoBg = avoid.top === "white" || avoid.left === "white" ? "ink" : "white";
  if (logo) {
    const s = 0.335;
    cell(logo.c, logo.r, `<g transform="translate(${100 - 225.5 * s} ${50 - 58 * s}) scale(${s})">${logoSvg(logoBg === "white" ? "colour" : "reversed").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`, logoBg, 2);
  }
  if (word) cell(word.c, word.r, `<text x="50" y="59" text-anchor="middle" font-family="Anek Telugu" font-weight="600" font-size="26" fill="#fff">${word.te}</text>`, "night");
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (at(c, r) || inside(skip, c, r)) continue;
    const near = [at(c - 1, r), at(c + 1, r), at(c, r - 1), at(c, r + 1), r === 0 && avoid.top, c === 0 && avoid.left].filter(Boolean);
    const i = pathAt[`${c},${r}`];
    if (i !== undefined) {
      const ok = lineBg.filter((b) => !near.includes(b) && b !== ban);
      const list = ok.length ? ok : lineBg.filter((b) => b !== ban && b !== at(c - 1, r));
      const inn = i > 0 ? step(route[i], route[i - 1]) : null, o = i < route.length - 1 ? step(route[i], route[i + 1]) : null;
      cell(c, r, lineTile(inn, o), list[Math.floor(rand() * list.length)]);
      continue;
    }
    const used = [sh[`${c - 1},${r}`], sh[`${c},${r - 1}`], sh[`${c - 1},${r - 1}`]];
    let list = deck.filter(([b, s]) => b !== ban && !near.includes(b) && !used.includes(s));
    if (!list.length) list = deck.filter(([b]) => b !== ban && b !== at(c - 1, r));
    const [b, s, a1, a2] = list[Math.floor(rand() * list.length)];
    const turn = s === "person" ? 0 : s === "halves" ? 180 * Math.floor(rand() * 2) : 90 * Math.floor(rand() * 4);
    sh[`${c},${r}`] = s;
    cell(c, r, `<g transform="rotate(${turn} 50 50)">${shapes[s](C[a1], C[a2 ?? "white"])}</g>`, b);
  }
  return out.join("");
}
export const svgBox = (w, h, body, attrs = "") => `<svg ${NS} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${attrs}>${body}</svg>`;

// ---- People, built from the same arch and dot. ----
export const figures = [
  `<path d="M40 200V150A60 60 0 0 1 160 150V200Z" fill="#fff"/><path d="M76 200V170A24 24 0 0 1 124 170V200Z" fill="${C.pink}"/><circle cx="100" cy="52" r="30" fill="${C.turmeric}"/>`,
  `<path d="M30 200A70 70 0 0 1 100 130V200Z" fill="${C.ink}"/><path d="M100 130A70 70 0 0 1 170 200H100Z" fill="${C.night}"/><circle cx="100" cy="82" r="34" fill="${C.pink}"/>`,
  `<path d="M36 200V100A64 64 0 0 0 100 164V200Z" fill="${C.turmeric}"/><path d="M164 200V100A64 64 0 0 1 100 164V200Z" fill="${C.night}"/><circle cx="100" cy="82" r="32" fill="#fff"/>`,
];

// ---- Muggu: one closed line that goes around every dot. ----
/** Works for any grid where cols and rows share no common factor, so the line stays single. */
export function muggu(cols, rows, line = "#fff", dotc = C.turmeric, width = 5) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  if (gcd(cols, rows) !== 1) throw new Error(`A ${cols} by ${rows} muggu would need more than one line. Pick sizes with no common factor, such as 4 by 3 or 5 by 4.`);
  const S = 20, W = cols * 2, H = rows * 2; // the line bounces between edge midpoints of the dot cells
  const pts = []; let x = 1, y = 0, dx = 1, dy = 1;
  do { pts.push([x, y]); x += dx; y += dy; if (x === 0 || x === W) dx = -dx; if (y === 0 || y === H) dy = -dy; } while (!(x === 1 && y === 0 && dx === 1) && pts.length < 4 * W * H);
  const n = pts.length, edge = ([a, b]) => a === 0 || a === W || b === 0 || b === H;
  const k = 0.54;
  const tan = pts.map((p, i) => { const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n]; const t = [(b[0] - a[0]) / 2, (b[1] - a[1]) / 2]; return edge(p) ? [t[0] * k * 1, t[1] * k * 1] : [t[0] * 0.38, t[1] * 0.38]; });
  const f = (v) => +(v * S).toFixed(2);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], a = tan[i], b = tan[(i + 1) % n]; d += `C${f(p[0] + a[0])} ${f(p[1] + a[1])} ${f(q[0] - b[0])} ${f(q[1] - b[1])} ${f(q[0])} ${f(q[1])}`; }
  let dots = "";
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) dots += `<circle cx="${(2 * c + 1) * S}" cy="${(2 * r + 1) * S}" r="4.5" fill="${dotc}"/>`;
  return { w: W * S, h: H * S, svg: `${dots}<path d="${d}Z" fill="none" stroke="${line}" stroke-width="${width}" stroke-linejoin="round"/>` };
}
export function mugguSvg(cols, rows, line, dotc, attrs = "", bg) {
  const m = muggu(cols, rows, line, dotc);
  return `<svg ${NS} viewBox="-8 -8 ${m.w + 16} ${m.h + 16}" ${attrs}>${bg ? `<rect x="-8" y="-8" width="${m.w + 16}" height="${m.h + 16}" fill="${bg}"/>` : ""}${m.svg}</svg>`;
}

const font = (file, family, extra) => `@font-face{font-family:"${family}";src:url(data:font/woff2;base64,${read(`brand/fonts/${file}`).toString("base64")}) format("woff2");${extra}}`;
export const fontCss = () => font("anek-latin.woff2", "Anek Latin", "font-weight:100 800;font-stretch:75% 125%") + font("anek-telugu.woff2", "Anek Telugu", "font-weight:100 800;unicode-range:U+0C00-0C7F,U+200C-200D") + font("figtree.woff2", "Figtree", "font-weight:300 900");
