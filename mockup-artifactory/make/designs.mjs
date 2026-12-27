// Flat brand designs, one for each item. Each takes the fields in guides/designs.md and returns the HTML for one picture.
// Text inside .fit shrinks to fit its box. Everything is drawn from brand.mjs, so a logo or colour change carries through.
import { C, themes, logoSvg, markSvg, iconSvg, mosaic, svgBox, figures, muggu, fontCss, json } from "./brand.mjs";

export const words = json("telugu-words.json");
export const facts = json("facts.json");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/** *word* gets the highlight colour, and \n is a line break. */
const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, '<b class="hi">$1</b>').replace(/\n/g, "<br>");
export const telugu = (key) => { if (!key) return null; if (key !== "_read_me" && words[key]) return words[key]; throw new Error(`Unknown Telugu word "${key}". Choose one of: ${Object.keys(words).slice(1).join(", ")}`); };
const theme = (name) => { const t = themes[name]; if (!t) throw new Error(`Unknown theme "${name}". Choose one of: ${Object.keys(themes).join(", ")}`); return t; };
/** Icon dot colour that shows on each theme. */
const spark = { ink: C.turmeric, night: C.turmeric, pink: C.turmeric, turmeric: C.pink, leaf: C.white, mist: C.pink, white: C.pink };

const page = (t, body, { clear = false, u = 1 } = {}) => `<!doctype html><html lang="en"><meta charset="utf-8"><style>${fontCss()}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:100%;height:100%;overflow:hidden}
body{--k:1;--u:${u}px;font-family:"Figtree","Anek Telugu",sans-serif;color:${t.text};background:${clear ? "transparent" : t.bg};position:relative;-webkit-font-smoothing:antialiased}
svg{display:block}.abs{position:absolute}
h1,h2,.d{font-family:"Anek Latin","Anek Telugu",sans-serif;font-weight:720;letter-spacing:-.03em;line-height:.96;text-wrap:balance}
h1{font-stretch:104%}h2{letter-spacing:-.012em;line-height:1.06}b.hi{font-weight:inherit;color:${t.hi}}
.te{font-family:"Anek Telugu","Anek Latin",sans-serif;font-weight:600;line-height:1.35;letter-spacing:0}
.fit{position:absolute;display:flex;flex-direction:column}.fit.mid{justify-content:center}.fit.end{justify-content:flex-end}.in{width:100%}
.line{border-top:2px solid currentColor}</style><body>${body}</body></html>`;
const px = (n) => `calc(var(--k)*${n}px)`;
const box = (x, y, w, h, body, cls = "", style = "") => `<div class="fit ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><div class="in">${body}</div></div>`;
const put = (x, y, svg) => `<div class="abs" style="left:${x}px;top:${y}px">${svg}</div>`;
const fill = (x, y, w, h, c) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c}"></div>`;
const tiles = (x, y, cols, rows, T, o = {}) => put(x, y, svgBox(cols * T, rows * T, mosaic({ cols, rows, T, seed: 1, ...o })));
const wordTile = (key, c, r) => { const w = telugu(key); return w ? { c, r, te: w[0] } : undefined; };
const logo = (v, w) => logoSvg(v, `width="${w}"`);
const mugguArt = (c, r, w, line, dot, weight = 5) => { const m = muggu(c, r, line, dot, weight); return `<svg width="${w}" height="${(w * (m.h + 8)) / (m.w + 8)}" viewBox="-4 -4 ${m.w + 8} ${m.h + 8}">${m.svg}</svg>`; };
const words3 = (h, t, size, sub) => `<h1 style="font-size:${px(size)}">${rich(h)}</h1>${t ? `<p style="font-size:${px(sub ?? size * 0.32)};line-height:1.36;margin-top:${px(size * 0.26)};text-wrap:pretty">${rich(t)}</p>` : ""}`;
/** Contact lines. Anything facts.json does not confirm prints as a plain label, never as a made-up detail. */
const contact = (p) => [p.phone || facts.phone || "Phone number", p.email || facts.email || "Email address", p.website || facts.website || "Website"];

export const designs = {
  // ---- Stationery ----
  "card-front": { W: 1050, H: 600, defaults: { name: "Full name", role: "Role", word: "" }, draw(p) {
    const t = theme("white"), w = telugu(p.word);
    return page(t, `${box(70, 62, 690, 230, `<h1 style="font-size:${px(82)}">${rich(p.name)}</h1>${w ? `<p class="te" style="font-size:${px(40)}">${w[0]}</p>` : ""}<p style="font-size:${px(36)};margin-top:${px(14)};color:${C.slate}">${rich(p.role)}</p>`)}
      ${box(70, 330, 620, 212, `<p style="font-size:${px(32)};line-height:1.5">${contact(p).map(esc).join("<br>")}</p>`, "end")}
      ${tiles(850, 0, 1, 3, 200, { seed: p.seed ?? 8, path: [[0, 2], [0, 1], [0, 0]], avoid: { left: "white" } })}`);
  } },
  "card-back": { W: 1050, H: 600, defaults: { theme: "ink", word: "disha" }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${put(80, 78, logo(t.logo, 520))}${tiles(0, 390, 5, 1, 210, { seed: p.seed ?? 5, path: [[0, 0], [1, 0], [2, 0], [3, 0]], word: wordTile(p.word, 4, 0), avoid: { top: p.theme } })}`);
  } },
  letterhead: { W: 1240, H: 1754, defaults: { date: "Date", to: "Recipient name\nOrganisation\nAddress", greeting: "Dear recipient,", body: "Letters are set in Figtree at 10 to 11 points, aligned left, with generous margins.\n\nKeep one idea to a paragraph, and say what you are asking for in the first two sentences.\n\nSign off with a name, a role and a direct way to reply.", sign: "Name\nRole, CT Foundation" }, draw(p) {
    const t = theme("white"), para = (s) => `<p style="margin-top:${px(44)}">${rich(s)}</p>`;
    return page(t, `${put(110, 104, logo("colour", 340))}${tiles(980, 0, 2, 2, 130, { seed: 11, path: [[0, 1], [1, 1], [1, 0]], avoid: { left: "white" } })}
      ${box(110, 340, 900, 1130, `<div style="font-size:${px(27)};line-height:1.56">${para(p.date).replace(/margin-top:[^"]+/, "")}${para(p.to)}${para(p.greeting)}${p.body.split(/\n\n/).map((s) => para(s)).join("")}${para(p.sign)}</div>`)}
      ${box(110, 1590, 900, 90, `<p style="font-size:${px(21)};line-height:1.5;color:${C.slate}">${contact(p).map(esc).join("&ensp;/&ensp;")}<br>${esc(p.address || facts.address || "Registered address")}</p>`, "end")}${fill(0, 1734, 1240, 20, C.ink)}${fill(1110, 1734, 130, 20, C.turmeric)}`);
  } },
  envelope: { W: 1320, H: 660, defaults: { to: "Recipient name\nAddress line\nCity and PIN code" }, draw(p) {
    return page(theme("white"), `${put(70, 64, logo("colour", 330))}${box(620, 330, 440, 220, `<p style="font-size:${px(34)};line-height:1.5">${rich(p.to)}</p>`)}${tiles(1155, 0, 1, 4, 165, { seed: 4, path: [[0, 3], [0, 2], [0, 1], [0, 0]], avoid: { left: "white" } })}`);
  } },
  receipt: { W: 1488, H: 1050, defaults: { headline: "Donation receipt", rows: [["Receipt number", ""], ["Received from", ""], ["Amount", ""], ["Date and method", ""], ["Used for", ""]], note: "Sample layout. Registration details go here once they are confirmed." }, draw(p) {
    const t = theme("turmeric");
    return page(theme("white"), `${fill(0, 0, 1488, 230, C.turmeric)}${put(90, 68, logo("mono-night", 380))}${box(700, 0, 698, 230, `<h2 style="font-size:${px(66)};text-align:right;letter-spacing:-.02em;color:${t.text}">${rich(p.headline)}</h2>`, "mid")}
      ${box(90, 300, 1308, 550, p.rows.map(([a, b]) => `<div style="display:flex;justify-content:space-between;gap:40px;border-bottom:3px solid ${C.mist};padding:${px(27)} 0;font-size:${px(36)};line-height:1.25"><b style="font-weight:600">${rich(a)}</b><span style="color:${C.slate}">${rich(b)}</span></div>`).join(""))}
      ${box(90, 880, 860, 104, `<p style="font-size:${px(27)};line-height:1.4;color:${C.slate}">${rich(p.note)}</p>`, "end")}${tiles(1128, 915, 2, 1, 135, { seed: 3, path: [[0, 0], [1, 0]], avoid: { top: "white", left: "white" } })}${tiles(1398, 915, 1, 1, 135, { seed: 9, avoid: { top: "white" } })}`);
  } },
  certificate: { W: 1754, H: 1240, defaults: { headline: "Certificate of completion", intro: "This is to confirm that", name: "Student name", text: "completed the programme name, held at the venue on the date.", signs: ["Programme lead", "Trustee"] }, draw(p) {
    const sign = (s) => `<div style="width:300px"><div class="line"></div><p style="font-size:26px;margin-top:14px;color:${C.slate}">${rich(s)}</p></div>`;
    return page(theme("white"), `${tiles(0, 0, 2, 6, 207, { seed: p.seed ?? 21, path: [[0, 5], [0, 4], [1, 4], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1], [1, 0]] })}
      ${put(520, 110, logo("colour", 390))}${box(520, 330, 1124, 570, `<h1 style="font-size:${px(96)};letter-spacing:-.03em">${rich(p.headline)}</h1><p style="font-size:${px(34)};margin-top:${px(48)}">${rich(p.intro)}</p><h2 style="font-size:${px(78)};margin-top:${px(26)};padding-bottom:${px(12)};border-bottom:3px solid ${C.night};color:${C.ink}">${rich(p.name)}</h2><p style="font-size:${px(34)};line-height:1.45;margin-top:${px(28)}">${rich(p.text)}</p>`)}
      <div class="abs" style="left:520px;bottom:110px;width:1124px;display:flex;justify-content:space-between">${p.signs.map(sign).join("")}</div>`);
  } },
  notebook: { W: 1000, H: 1450, defaults: { theme: "ink", headline: "Notes for *what comes next*", text: "" }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${box(86, 96, 780, 520, words3(p.headline, p.text, 128))}${put(86, 640, logo(t.logo, 290))}${tiles(0, 950, 4, 2, 250, { seed: p.seed ?? 14, path: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0]], avoid: { top: p.theme } })}`);
  } },

  // ---- People ----
  "id-front": { W: 640, H: 1010, defaults: { name: "Full name", role: "Role", label: "Volunteer", figure: 0, number: "ID number", valid: "Valid until" }, draw(p) {
    const f = Number(p.figure) % 3, bg = [C.pink, C.turmeric, C.ink][f], fig = figures[f].replaceAll(f === 0 ? C.pink : "\u0000", C.ink);
    return page(theme("white"), `${put(50, 96, logo("colour", 270))}<div class="abs" style="left:50px;top:206px;width:540px;height:380px;background:${bg};border-radius:0 84px 0 84px;overflow:hidden;display:grid;place-items:end center"><svg width="360" height="360" viewBox="0 0 200 200">${fig}</svg></div>
      ${box(50, 612, 540, 140, `<h1 style="font-size:${px(66)}">${rich(p.name)}</h1><p style="font-size:${px(32)};margin-top:${px(8)};color:${C.slate}">${rich(p.role)}</p>`)}${box(50, 768, 540, 92, `<p style="font-size:${px(25)};line-height:1.5">${rich(p.number)}<br>${rich(p.valid)}</p>`)}
      ${fill(0, 880, 640, 130, C.ink)}${box(50, 880, 540, 130, `<h2 style="font-size:${px(50)};color:#fff">${rich(p.label)}</h2>`, "mid")}${tiles(510, 880, 1, 1, 130, { seed: 2, path: [], avoid: { left: "ink" } })}`);
  } },
  "id-back": { W: 640, H: 1010, defaults: { theme: "pink", headline: "If you find this card, please return it.", text: "Return address", emergency: "Emergency contact" }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${box(50, 112, 540, 400, `<h2 style="font-size:${px(62)};letter-spacing:-.025em;line-height:1">${rich(p.headline)}</h2><p style="font-size:${px(29)};line-height:1.45;margin-top:${px(30)}">${rich(facts.address || p.text)}<br>${rich(p.emergency)}</p>`)}${put(50, 550, logo(t.logo, 280))}${tiles(0, 690, 4, 2, 160, { seed: 6, path: [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0]], avoid: { top: p.theme } })}`);
  } },
  /** Clothing prints have a clear background. "on" is the fabric colour. */
  "tee-front": { W: 1200, H: 1500, clear: true, defaults: { on: "ink", art: "mark" }, draw(p) {
    const t = theme(p.on);
    if (p.art === "logo") return page(t, put(150, 260, logo(t.logo, 900)), { clear: true });
    if (p.art === "line") return page(t, tiles(150, 230, 3, 3, 300, { seed: p.seed ?? 31, path: [[0, 2], [1, 2], [1, 1], [1, 0], [2, 0]], ban: p.on }), { clear: true });
    return page(t, put(790, 90, markSvg(t.logo, 'width="270"')), { clear: true });
  } },
  "tee-back": { W: 1200, H: 1500, clear: true, defaults: { on: "ink", headline: "Every child deserves *a turn.*", label: "Volunteer" }, draw(p) {
    const t = theme(p.on);
    return page(t, `${box(0, 60, 1200, 620, words3(p.headline, "", 214))}${tiles(0, 740, 4, 2, 300, { seed: p.seed ?? 17, path: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0]], ban: p.on })}${p.label ? box(0, 1365, 1200, 130, `<h2 style="font-size:${px(104)}">${rich(p.label)}</h2>`, "mid") : ""}`, { clear: true });
  } },
  badge: { W: 900, H: 900, clear: true, defaults: { on: "night" }, draw: (p) => page(theme(p.on), put(150, 190, markSvg(theme(p.on).logo, 'width="600"')), { clear: true }) },
  tote: { W: 1400, H: 1500, clear: true, defaults: { on: "white", headline: "Talent is everywhere. *Opportunity* is not." }, draw(p) {
    const t = theme(p.on);
    return page(t, `${tiles(0, 0, 4, 2, 350, { seed: p.seed ?? 23, path: [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0]] })}${box(0, 780, 1400, 540, words3(p.headline, "", 172))}${put(0, 1370, logo(t.logo, 480))}`, { clear: true });
  } },
  mug: { W: 2400, H: 928, defaults: { theme: "white", headline: "Every child deserves *a turn.*" }, draw(p) {
    // The handle sits where the two ends meet, so each side of the mug shows one of the two text blocks.
    const t = theme(p.theme), side = (x) => box(x, 150, 610, 430, words3(p.headline, "", 126)) + put(x, 640, logo(t.logo, 380));
    return page(t, `${side(200)}${tiles(852, 0, 3, 4, 232, { seed: p.seed ?? 9, path: [[0, 3], [1, 3], [1, 2], [1, 1], [2, 1], [2, 0]], avoid: { left: p.theme } })}${side(1640)}`);
  } },
  /** art: mark, person, muggu. Or give an icon, or a Telugu word. */
  pin: { W: 900, H: 900, defaults: { theme: "ink", art: "mark" }, draw(p) {
    const t = theme(p.theme), w = telugu(p.word), mid = (s) => `<div class="abs" style="inset:0;display:grid;place-items:center">${s}</div>`;
    if (w) return page(t, `<div class="fit mid" style="inset:150px 130px"><div class="in" style="text-align:center"><p class="te" style="font-size:${px(290)};line-height:1.15;white-space:nowrap">${w[0]}</p><p class="d" style="font-size:${px(70)};letter-spacing:0">${esc(w[2])}</p></div></div>`);
    if (p.icon) return page(t, mid(iconSvg(p.icon, t.text, spark[p.theme], 'width="500"')));
    if (p.art === "person") return page(t, `<div class="abs" style="left:150px;bottom:0"><svg width="600" height="690" viewBox="0 0 200 230"><path d="M22 230V166A78 78 0 0 1 178 166V230Z" fill="${p.theme === "pink" ? C.white : C.pink}"/><circle cx="100" cy="46" r="35" fill="${p.theme === "turmeric" ? C.ink : C.turmeric}"/></svg></div>`);
    if (p.art === "muggu") return page(t, mid(mugguArt(4, 3, 640, t.text === C.white ? C.white : p.theme === "mist" || p.theme === "white" ? C.ink : C.night, spark[p.theme], 7)));
    return page(t, mid(markSvg(t.logo, 'width="500" style="margin-left:-10px"')));
  } },

  // ---- Print ----
  /** The three outside panels side by side: back, middle, front. */
  brochure: { W: 2376, H: 1680, defaults: { panels: [
    { theme: "ink", headline: "Learning support", text: "Free help after school, with books and digital learning tools.", icon: "learning-support" },
    { theme: "turmeric", headline: "Scholarships", text: "Fees and study costs covered, with the selection rules published first.", icon: "scholarships" },
    { theme: "pink", headline: "Mentorship", text: "A working professional who meets the same student regularly.", icon: "mentorship" }], note: "Programmes we are planning" }, draw(p) {
    return page(theme("white"), p.panels.slice(0, 3).map((q, i) => { const t = theme(q.theme), x = i * 792; return `${fill(x, 0, 792, 1680, t.bg)}<div style="color:${t.text}">${put(x + 60, 90, iconSvg(q.icon ?? "promise", t.text, spark[q.theme], 'width="330"'))}${box(x + 76, 520, 640, 560, words3(q.headline, q.text, 116, 46))}${i === 0 ? box(x + 76, 1160, 640, 80, `<p style="font-size:${px(36)};font-weight:600">${rich(p.note)}</p>`, "end") : ""}</div>`; }).join("") + tiles(0, 1284, 6, 1, 396, { seed: p.seed ?? 12, path: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]] }));
  } },
  "brochure-cover": { W: 792, H: 1680, defaults: { theme: "white", headline: "Every child deserves *a turn.*", text: "Free education, scholarships and mentors. Starting in Andhra Pradesh and Telangana." }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${put(76, 90, logo(t.logo, 360))}${box(76, 270, 650, 610, words3(p.headline, p.text, 126, 40))}${tiles(0, 888, 2, 2, 396, { seed: p.seed ?? 18, path: [[0, 1], [1, 1], [1, 0]], avoid: { top: p.theme } })}`);
  } },
  "report-cover": { W: 1240, H: 1754, defaults: { theme: "leaf", headline: "What we did, and what we learned", text: "Annual report, year" }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${tiles(0, 0, 4, 3, 310, { seed: p.seed ?? 40, path: [[0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [3, 0]] })}${box(96, 1000, 1040, 520, words3(p.headline, p.text, 142, 44))}${put(96, 1590, logo(t.logo, 330))}`);
  } },
  /** Left page opens a chapter, right page holds the text. */
  "report-spread": { W: 2480, H: 1754, defaults: { theme: "turmeric", headline: "Where the money goes", text: "Income and spending, set out by programme.", icon: "give", title: "What each page will answer", points: [["What came in", "Every source of income for the year."], ["What went out", "Spending on each programme, and on running the foundation."], ["What changed", "The same measures each year, so readers can compare."]] }, draw(p) {
    const t = theme(p.theme);
    return page(theme("white"), `${fill(0, 0, 1240, 1754, t.bg)}<div style="color:${t.text}">${p.icon ? put(110, 130, iconSvg(p.icon, t.text, spark[p.theme], 'width="380"')) : ""}${box(120, 600, 960, 700, words3(p.headline, p.text, 158, 48))}</div>${tiles(0, 1444, 4, 1, 310, { seed: p.seed ?? 6, path: [[0, 0], [1, 0], [2, 0]], avoid: { top: p.theme } })}
      ${box(1400, 150, 940, 1300, `<h1 style="font-size:${px(92)};color:${C.night}">${rich(p.title)}</h1><div style="margin-top:${px(90)}">${p.points.map(([a, b]) => `<div style="border-top:3px solid ${C.night};padding:${px(38)} 0 ${px(56)}"><h2 style="font-size:${px(58)};color:${C.ink}">${rich(a)}</h2><p style="font-size:${px(38)};line-height:1.45;margin-top:${px(14)}">${rich(b)}</p></div>`).join("")}</div>`)}${put(1400, 1590, logo("colour", 260))}`);
  } },
  poster: { W: 1400, H: 1980, defaults: { theme: "ink", headline: "Every child deserves *a turn.*", text: "Free education, scholarships and mentors. Starting in Andhra Pradesh and Telangana.", word: "chaduvu", icon: "" }, draw(p) {
    const t = theme(p.theme), T = 350, top = p.icon ? 480 : 110;
    return page(t, `${p.icon ? put(82, 100, iconSvg(p.icon, t.text, spark[p.theme], 'width="340"')) : ""}${box(104, top, 1192, 1230 - top, words3(p.headline, p.text, p.icon ? 196 : 226, 52))}${tiles(0, 1280, 4, 2, T, { seed: p.seed ?? 26, path: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0]], logo: { c: 0, r: 0 }, word: wordTile(p.word, 3, 1), avoid: { top: p.theme } })}`);
  } },
  sign: { W: 2400, H: 600, clear: true, defaults: { on: "ink" }, draw: (p) => page(theme(p.on), put(25, 14, logo(theme(p.on).logo, 2330)), { clear: true }) },

  // ---- Events ----
  standee: { W: 850, H: 2000, defaults: { theme: "pink", headline: "Ask what comes *after school*", text: "Career guidance for students and their parents. Free to attend.", icon: "career-guidance" }, draw(p) {
    const t = theme(p.theme), T = 213, top = p.icon ? 560 : 330;
    return page(t, `${put(72, 100, logo(t.logo, 400))}${p.icon ? put(52, 270, iconSvg(p.icon, t.text, spark[p.theme], 'width="240"')) : ""}${box(72, top, 706, 1290 - top, words3(p.headline, p.text, 158, 46))}${tiles(0, 1361, 4, 3, T, { seed: p.seed ?? p.headline, path: [[0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [3, 0]], avoid: { top: p.theme } })}`);
  } },
  backdrop: { W: 2400, H: 1200, defaults: { theme: "ink", headline: "Every child deserves *a turn.*", text: "" }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${put(110, 110, logo(t.logo, 480))}${box(110, 290, 1240, 790, words3(p.headline, p.text, 226, 56), "end")}${tiles(1500, 0, 3, 4, 300, { seed: p.seed ?? 44, path: [[0, 3], [0, 2], [1, 2], [1, 1], [2, 1], [2, 0]], avoid: { left: p.theme } })}`);
  } },
  podium: { W: 700, H: 900, defaults: { theme: "white" }, draw: (p) => page(theme(p.theme), `${put(130, 120, markSvg(theme(p.theme).logo, 'width="440"'))}${tiles(0, 666, 3, 1, 234, { seed: 3, path: [[0, 0], [1, 0], [2, 0]], avoid: { top: p.theme } })}`) },
  banner: { W: 2400, H: 960, defaults: { theme: "ink", headline: "Come and ask about *what comes next*", text: "Free for students and their parents", word: "randi" }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${tiles(0, 0, 1, 3, 320, { seed: 5, path: [], })}${box(410, 100, 1250, 600, words3(p.headline, p.text, 178, 62))}${put(410, 760, logo(t.logo, 430))}${tiles(1760, 0, 2, 3, 320, { seed: p.seed ?? 19, path: [[0, 2], [0, 1], [1, 1], [1, 0]], word: wordTile(p.word, 1, 2), avoid: { left: p.theme } })}`);
  } },

  // ---- Screens ----
  slide: { W: 1920, H: 1080, defaults: { theme: "white", headline: "One clear statement for each slide", text: "Support it with one piece of evidence, one picture or one short list." }, draw(p) {
    const t = theme(p.theme);
    return page(t, `${box(110, 120, 1130, 700, words3(p.headline, p.text, 148, 46))}${put(110, 880, logo(t.logo, 360))}${tiles(1380, 0, 2, 4, 270, { seed: p.seed ?? 28, path: [[0, 3], [0, 2], [0, 1], [1, 1], [1, 0]], avoid: { left: p.theme } })}`);
  } },
};
