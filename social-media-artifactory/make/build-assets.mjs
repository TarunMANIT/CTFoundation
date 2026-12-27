#!/usr/bin/env node
// Rebuilds the fixed assets: profile pictures, covers, patterns, icons, highlight covers, frames, video cards and logos.
// Usage: node make/build-assets.mjs [folder name to rebuild, such as covers]
import fs from "node:fs";
import path from "node:path";
import { openChrome } from "./chrome.mjs";
import { ROOT, C, themes, markSvg, logoSvg, iconSvg, icons, mosaic, svgBox, muggu, mugguSvg, fontCss, json } from "./brand.mjs";

const only = process.argv[2], chrome = await openChrome();
const doc = (W, H, body, bg = "transparent") => `<!doctype html><meta charset="utf-8"><style>${fontCss()}*{margin:0;padding:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;overflow:hidden;background:${bg};position:relative;font-family:Figtree,"Anek Telugu"}svg{display:block}.a{position:absolute}h1{font-family:"Anek Latin","Anek Telugu";font-weight:720;font-stretch:104%;letter-spacing:-.03em;line-height:.98;text-wrap:balance}h1 b{font-weight:inherit}</style>${body}`;
const want = (dir) => !only || only === dir;
const save = async (file, W, H, body, bg) => { await chrome.load(doc(W, H, body, bg), W, H); await chrome.png(path.join(ROOT, file), !bg); };
const write = (file, text) => { const f = path.join(ROOT, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

try {
  if (want("brand")) {
    for (const v of ["colour", "reversed", "mono-white", "mono-night"]) {
      write(`brand/logo/mark-${v}.svg`, markSvg(v)); write(`brand/logo/logo-${v}.svg`, logoSvg(v));
      await save(`brand/logo/mark-${v}.png`, 1250, 1100, markSvg(v, 'width="1250" height="1100"'));
      await save(`brand/logo/logo-${v}.png`, 1792, 440, logoSvg(v, 'width="1792" height="440"'));
    }
    for (const n of Object.keys(icons)) for (const [k, a, b] of [["colour", C.ink, C.pink], ["white", C.white, C.turmeric], ["night", C.night, C.night]]) {
      write(`brand/icons/${n}-${k}.svg`, iconSvg(n, a, b)); await save(`brand/icons/${n}-${k}.png`, 512, 512, iconSvg(n, a, b, 'width="512" height="512"'));
    }
  }

  if (want("profile-pictures")) {
    // The mark sits well inside the circle that every app cuts out.
    const S = 1080, mark = (v, w, dy = 0) => { const h = w * 110 / 125; return `<div class="a" style="left:${(S - w) / 2 + w * 0.0}px;top:${(S - h) / 2 + dy}px">${markSvg(v, `width="${w}" height="${h}"`)}</div>`; };
    const ring = [C.pink, C.turmeric, C.leaf, C.mist].map((c, i) => `<path d="M540 540L${[540, 1080, 540, 0][i]} ${[0, 540, 1080, 540][i]}A540 540 0 0 1 ${[1080, 540, 0, 540][i]} ${[540, 1080, 540, 0][i]}Z" fill="${c}"/>`).join("");
    const list = {
      "01-ink-blue-main": [C.ink, mark("reversed", 620)],
      "02-white": [C.white, mark("colour", 620)],
      "03-night": [C.night, mark("reversed", 620)],
      "04-turmeric": [C.turmeric, mark("mono-night", 620)],
      "05-rani-pink": [C.pink, mark("mono-white", 620)],
      "06-leaf": [C.leaf, mark("mono-night", 620)],
      "07-colour-ring": [C.ink, svgBox(S, S, `<rect width="1080" height="1080" fill="${C.ink}"/>${ring}<circle cx="540" cy="540" r="452" fill="${C.ink}"/>`, 'class="a"') + mark("reversed", 540)],
      "08-with-name": [C.white, mark("colour", 420, -125) + `<h1 class="a" style="left:0;width:1080px;top:655px;text-align:center;font-size:112px;color:${C.night}">CT<br>Foundation</h1>`],
    };
    for (const [n, [bg, body]] of Object.entries(list)) {
      await save(`profile-pictures/${n}.png`, S, S, body, bg);
      await save(`profile-pictures/round/${n}-round.png`, S, S, `<div class="a" style="inset:0;border-radius:50%;overflow:hidden;background:${bg}">${body}</div>`);
    }
  }

  if (want("covers")) {
    /** Tiles everywhere except a solid panel that holds the text. `text` is the part no app crops or covers. */
    const cover = async (name, o) => {
      const t = themes[o.theme], [x, y, w, h] = o.text;
      const solid = o.solid ? `<div class="a" style="left:${o.solid[0]}px;top:${o.solid[1]}px;width:${o.solid[2]}px;height:${o.solid[3]}px;background:${t.bg}"></div>` : "";
      const art = o.art.map((a, i) => svgBox(a.cols * o.T, a.rows * o.T, mosaic({ T: o.T, seed: name + i, ...a, x: 0, y: 0, avoid: a.avoid ?? { left: o.theme } }), `class="a" style="left:${a.x}px;top:${a.y ?? 0}px"`)).join("");
      const head = o.head.replace(/\*([^*]+)\*/g, `<b style="color:${t.hi}">$1</b>`);
      await save(`covers/${name}.png`, o.W, o.H, `${art}${solid}<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;flex-direction:column;justify-content:center;color:${t.text}">${o.logo ? `<div style="margin-bottom:${o.size * 0.55}px">${logoSvg(t.logo, `width="${o.logo}"`)}</div>` : ""}<h1 id="h" style="font-size:${o.size}px">${head}</h1>${o.sub ? `<p style="font-size:${o.size * 0.36}px;line-height:1.35;text-wrap:balance;margin-top:${o.size * 0.28}px">${o.sub}</p>` : ""}</div>`, t.bg);
      const over = await chrome.run(`(()=>{const d=document.querySelector("#h").parentElement;return d.scrollHeight>d.clientHeight+1||d.scrollWidth>d.clientWidth+1})()`);
      if (over) console.error(`Check covers/${name}.png: the text is larger than its safe area`);
    };
    const A = { head: "Every child deserves *a turn.*", sub: "Free education, scholarships and mentors" };
    const B = { head: "Talent is everywhere. *Opportunity is not.*", sub: "Free education, scholarships and mentors" };
    const climb = (c, bottom) => [[c, bottom], [c + 1, bottom], [c + 1, bottom - 1], [c + 2, bottom - 1]];

    for (const [k, theme, txt] of [["a-ink-blue", "ink", A], ["b-turmeric", "turmeric", B]]) {
      // Facebook shows the full width on a computer and only the middle 1120 px on a phone.
      await cover(`facebook-page-${k}`, { W: 1702, H: 630, T: 210, theme, ...txt, size: k[0] === "a" ? 112 : 92, text: [320, 40, 690, 550],
        art: [{ cols: 1, rows: 3, x: 0 }, { cols: 3, rows: 3, x: 1072, path: [[0, 2], [1, 2], [1, 1], [1, 0], [2, 0]] }] });
      await cover(`linkedin-page-${k}`, { W: 3024, H: 512, T: 256, theme, ...txt, size: k[0] === "a" ? 136 : 124, text: [690, 60, k[0] === "a" ? 1230 : 1270, 390],
        art: [{ cols: 4, rows: 2, x: 2000, path: [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0]] }] });
      // YouTube shows everything on a TV, but only the middle 1544 by 423 px on a phone.
      const yp = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [7, 4], [7, 3], [8, 3], [8, 2], [9, 2], [9, 1], [10, 1]];
      await cover(`youtube-banner-${k}`, { W: 2560, H: 1440, T: 240, theme, ...txt, size: k[0] === "a" ? 138 : 112, text: [530, 512, 1090, 416],
        solid: [440, 480, 1200, 480], art: [{ cols: 11, rows: 6, x: -40, path: yp, skip: { c: 2, r: 2, w: 5, h: 2 }, avoid: {} }] });
    }
    await cover("facebook-group", { W: 1640, H: 856, T: 214, theme: "ink", ...A, size: 124, logo: 300, text: [90, 60, 760, 736], art: [{ cols: 3, rows: 4, x: 998, path: [[0, 3], [1, 3], [1, 2], [1, 1], [2, 1]] }] });
    await cover("facebook-event-career-guidance", { W: 1920, H: 1005, T: 201, theme: "turmeric", head: "Career guidance day", sub: "Free for students and their parents", size: 160, logo: 340, text: [110, 70, 900, 865], art: [{ cols: 4, rows: 5, x: 1116, path: [[0, 4], [1, 4], [1, 3], [2, 3], [2, 2], [2, 1], [3, 1]] }] });
    await cover("facebook-event-blank", { W: 1920, H: 1005, T: 201, theme: "leaf", head: "Meet us in person", sub: "Details are in the event description", size: 150, logo: 340, text: [110, 70, 900, 865], art: [{ cols: 4, rows: 5, x: 1116, path: [[0, 4], [1, 4], [1, 3], [2, 3], [2, 2], [2, 1], [3, 1]] }] });
    await cover("linkedin-personal-for-founders", { W: 3168, H: 792, T: 264, theme: "ink", ...A, sub: "CT Foundation", size: 170, text: [1010, 70, 1300, 652], art: [{ cols: 3, rows: 3, x: 2376, path: [[0, 2], [1, 2], [1, 1], [1, 0], [2, 0]] }] });
    await cover("x-twitter-header", { W: 1500, H: 500, T: 125, theme: "ink", ...A, size: 84, text: [430, 40, 560, 420], art: [{ cols: 4, rows: 4, x: 1000, path: [[0, 3], [1, 3], [1, 2], [2, 2], [2, 1], [3, 1]] }] });
  }

  if (want("patterns")) {
    const tiles = [["portrait", 1080, 1350, 270, 4, 5, [[0, 4], [1, 4], [1, 3], [2, 3], [2, 2], [2, 1], [3, 1]]], ["story", 1080, 1920, 270, 4, 8, [[0, 6], [1, 6], [1, 5], [1, 4], [2, 4], [2, 3], [2, 2], [3, 2]]], ["square", 1080, 1080, 270, 4, 4, [[0, 3], [1, 3], [1, 2], [2, 2], [2, 1], [3, 1]]], ["wide", 1920, 1080, 216, 9, 5, [[0, 4], [1, 4], [2, 4], [2, 3], [3, 3], [4, 3], [4, 2], [5, 2], [6, 2], [6, 1], [7, 1], [8, 1]]]];
    for (const [n, W, H, T, cols, rows, route] of tiles) for (const [k, r] of [["line", route], ["shapes", []]]) {
      const svg = svgBox(W, H, mosaic({ cols, rows, T, seed: `pattern-${n}-${k}`, path: r })); write(`patterns/tiles-${n}-${k}.svg`, svg); await save(`patterns/tiles-${n}-${k}.png`, W, H, svg);
    }
    const colours = [["ink", "#fff", C.turmeric], ["night", "#fff", C.turmeric], ["pink", "#fff", C.turmeric], ["turmeric", C.night, C.pink], ["leaf", C.night, C.white], ["mist", C.ink, C.pink], ["white", C.ink, C.pink]];
    for (const [k, l, d] of colours) for (const [n, W, H, c, r] of [["portrait", 1080, 1350, 4, 5], ["story", 1080, 1920, 4, 7], ["wide", 1920, 1080, 7, 4]]) {
      const m = muggu(c, r, l, d), s = Math.min((W - 120) / m.w, (H - 120) / m.h);
      const svg = svgBox(W, H, `<rect width="${W}" height="${H}" fill="${C[k]}"/><g transform="translate(${(W - m.w * s) / 2} ${(H - m.h * s) / 2}) scale(${s})">${m.svg}</g>`);
      write(`patterns/muggu-${n}-${k}.svg`, svg); await save(`patterns/muggu-${n}-${k}.png`, W, H, svg);
    }
    await save("patterns/muggu-clear-white.png", 2000, 1160, mugguSvg(7, 4, "#fff", C.turmeric, 'width="2000" height="1160"'));
    await save("patterns/muggu-clear-ink.png", 2000, 1160, mugguSvg(7, 4, C.ink, C.pink, 'width="2000" height="1160"'));
  }

  if (want("highlight-covers")) {
    const list = [["about", "question", "ink"], ["learning", "learning-support", "turmeric"], ["scholarships", "scholarships", "pink"], ["mentors", "mentorship", "leaf"], ["careers", "career-guidance", "night"], ["events", "event", "ink"], ["volunteer", "volunteer", "turmeric"], ["partners", "partner", "leaf"], ["promises", "promise", "pink"], ["stories", "story", "night"], ["safety", "safety", "mist"]];
    for (const [n, i, th] of list) { const t = themes[th], hi = { pink: C.turmeric, turmeric: C.pink, leaf: C.white, mist: C.pink }[th] ?? t.hi; await save(`highlight-covers/${n}.png`, 1080, 1920, `<div class="a" style="left:315px;top:735px">${iconSvg(i, t.text, hi, 'width="450" height="450"')}</div>`, t.bg); }
  }

  if (want("video")) {
    const t = themes.ink;
    // End screen leaves clear spaces for the video, playlist and subscribe buttons YouTube adds.
    await save("video/youtube-end-screen.png", 1920, 1080, `${svgBox(1920, 216, mosaic({ cols: 9, rows: 1, T: 216, seed: "end", path: [[2, 0], [3, 0], [4, 0], [5, 0], [6, 0]], avoid: { top: "ink" } }), 'class="a" style="left:0;top:864px"')}<h1 class="a" style="left:96px;top:76px;font-size:104px;color:#fff">Watch <b style="color:${C.turmeric}">the next one</b></h1><div class="a" style="left:96px;top:250px;width:816px;height:459px;background:${C.night}"></div><div class="a" style="left:1008px;top:250px;width:816px;height:459px;background:${C.night}"></div><p class="a" style="left:96px;top:745px;font-size:36px;color:#fff">CT Foundation</p>`, C.ink);
    await save("video/reel-end-card.png", 1080, 1920, `${svgBox(1080, 540, mosaic({ cols: 4, rows: 2, T: 270, seed: "reel", path: [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0]], avoid: { top: "ink" } }), 'class="a" style="left:0;top:1380px"')}<div class="a" style="left:190px;top:560px">${logoSvg("reversed", 'width="700"')}</div><h1 class="a" style="left:78px;width:924px;top:850px;text-align:center;font-size:112px;color:#fff">Follow along from <b style="color:${C.turmeric}">day one.</b></h1>`, C.ink);
    await save("video/youtube-watermark.png", 300, 300, `<div class="a" style="inset:0;border-radius:50%;background:${C.ink}"></div><div class="a" style="left:62px;top:72px">${markSvg("reversed", 'width="176" height="155"')}</div>`);
    for (const [k, v] of [["white", "mono-white"], ["colour", "colour"]]) await save(`video/logo-corner-1920x1080-${k}.png`, 1920, 1080, `<div class="a" style="left:80px;top:70px">${logoSvg(v, 'width="300"')}</div>`);
  }

  if (want("frames")) {
    // Clear in the middle. Place a photo underneath.
    const ring = (body) => svgBox(1080, 1080, `<defs><mask id="m"><rect width="1080" height="1080" fill="#fff"/><circle cx="540" cy="540" r="430" fill="#000"/></mask><clipPath id="c"><circle cx="540" cy="540" r="540"/></clipPath></defs><g clip-path="url(#c)"><g mask="url(#m)">${body}</g></g>`);
    const curve = `<path id="p" d="M540 540m-466 0a466 466 0 0 0 932 0" fill="none"/>`;
    for (const [n, label, bg, tx] of [["supporter", "I SUPPORT CT FOUNDATION", C.ink, "#fff"], ["volunteer", "CT FOUNDATION VOLUNTEER", C.pink, "#fff"], ["mentor", "CT FOUNDATION MENTOR", C.turmeric, C.night]]) {
      await save(`frames/profile-frame-${n}.png`, 1080, 1080, ring(`<rect width="1080" height="1080" fill="${bg}"/>${curve}<text font-family="Anek Latin" font-weight="720" font-size="66" letter-spacing="4" fill="${tx}" dominant-baseline="central"><textPath href="#p" startOffset="50%" text-anchor="middle">${label}</textPath></text>`));
    }
    await save("frames/photo-frame-portrait.png", 1080, 1350, `${svgBox(1080, 270, mosaic({ cols: 4, rows: 1, T: 270, seed: "frame3", logo: { c: 0, r: 0 }, path: [[2, 0], [3, 0]] }), 'class="a" style="left:0;top:1080px"')}`);
    await save("frames/photo-frame-story.png", 1080, 1920, `${svgBox(1080, 540, mosaic({ cols: 4, rows: 2, T: 270, seed: "frame4", logo: { c: 0, r: 0 }, path: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0]] }), 'class="a" style="left:0;top:1380px"')}`);
  }
  console.log("Assets built.");
} finally { await chrome.close(); }
