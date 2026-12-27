// Every mockup scene. "slots" are the places artwork goes, with the size to draw it at.
// Each slot has a brand design as its default. "options" can be changed from the mockup file.
// view: "table" looks down at a flat surface, "room" has a floor and a wall, "wall" has only a wall.

const shirtOutline = (g, w, h) => {
  const p = (x, y) => [x * w, y * h], M = (x, y) => g.moveTo(...p(x, y)), L = (x, y) => g.lineTo(...p(x, y)), B = (...a) => g.bezierCurveTo(a[0] * w, a[1] * h, a[2] * w, a[3] * h, a[4] * w, a[5] * h);
  M(0.385, 0.03); B(0.3, 0.055, 0.25, 0.075, 0.215, 0.115); B(0.15, 0.2, 0.08, 0.3, 0.02, 0.4); B(0.018, 0.41, 0.022, 0.416, 0.03, 0.42);
  L(0.175, 0.485); B(0.185, 0.488, 0.192, 0.484, 0.197, 0.474); B(0.215, 0.435, 0.232, 0.405, 0.243, 0.385); B(0.25, 0.55, 0.244, 0.78, 0.236, 0.955); B(0.236, 0.967, 0.242, 0.972, 0.254, 0.973);
  B(0.4, 0.985, 0.6, 0.985, 0.746, 0.973); B(0.758, 0.972, 0.764, 0.967, 0.764, 0.955); B(0.756, 0.78, 0.75, 0.55, 0.757, 0.385); B(0.768, 0.405, 0.785, 0.435, 0.803, 0.474); B(0.808, 0.484, 0.815, 0.488, 0.825, 0.485);
  L(0.97, 0.42); B(0.978, 0.416, 0.982, 0.41, 0.98, 0.4); B(0.92, 0.3, 0.85, 0.2, 0.785, 0.115); B(0.75, 0.075, 0.7, 0.055, 0.615, 0.03); B(0.56, 0.052, 0.44, 0.052, 0.385, 0.03);
};
/** T-shirt, 74 wide by 74 tall, lying flat. */
function shirt(k, colour, slot, back) {
  const dark = ["ink", "night", "pink", "leaf"].includes(colour), seam = dark ? "rgba(0,0,0,.28)" : "rgba(13,21,70,.2)", img = k.images[slot];
  const folds = [[[0.245, 0.4], [0.4, 0.52], 0.02, 0.9], [[0.755, 0.4], [0.6, 0.5], 0.02, 0.9], [[0.25, 0.42], [0.33, 0.62], 0.018, 0.7], [[0.75, 0.42], [0.68, 0.64], 0.018, 0.7], [[0.24, 0.78], [0.46, 0.7], 0.02, 0.55], [[0.76, 0.82], [0.56, 0.76], 0.022, 0.6], [[0.235, 0.94], [0.4, 0.84], 0.02, 0.5], [[0.22, 0.14], [0.13, 0.36], 0.018, 0.6], [[0.78, 0.14], [0.87, 0.36], 0.018, 0.6], [[0.24, 0.38], [0.12, 0.33], 0.018, 0.7], [[0.76, 0.38], [0.88, 0.33], 0.018, 0.7]];
  return k.fabric(74, 74, {
    outline: shirtOutline, puff: 1.5, soft: 1.5,
    paint(g, w, h) {
      g.fillStyle = k.hex(colour); g.fillRect(0, 0, w, h);
      if (img) g.drawImage(img, 0.31 * w, 0.2 * h, 0.38 * w, 0.38 * w * (img.height / img.width));
      const line = (f, lw = 0.0022, dash) => { g.beginPath(); f(); g.lineWidth = lw * w; g.strokeStyle = seam; g.setLineDash(dash ? dash.map((d) => d * w) : []); g.stroke(); };
      const drop = back ? 0.06 : 0.135; // the front neckline sits lower
      if (!back) { g.beginPath(); g.moveTo(0.385 * w, 0.02 * h); g.bezierCurveTo(0.41 * w, drop * h, 0.59 * w, drop * h, 0.615 * w, 0.02 * h); g.closePath(); g.fillStyle = k.hex(colour); g.fill(); g.fillStyle = dark ? "rgba(0,0,0,.42)" : "rgba(13,21,70,.26)"; g.fill(); }
      for (const o of [0, 0.022]) line(() => { g.moveTo((0.385 - o) * w, (0.028 + o * 0.35) * h); g.bezierCurveTo((0.41 - o * 0.6) * w, (drop + o * 1.3) * h, (0.59 + o * 0.6) * w, (drop + o * 1.3) * h, (0.615 + o) * w, (0.028 + o * 0.35) * h); });
      for (const s of [1, -1]) { const X = (x) => (s > 0 ? x : 1 - x) * w; line(() => { g.moveTo(X(0.215), 0.115 * h); g.bezierCurveTo(X(0.262), 0.2 * h, X(0.262), 0.3 * h, X(0.243), 0.385 * h); }); line(() => { g.moveTo(X(0.034), 0.375 * h); g.lineTo(X(0.194), 0.447 * h); }, 0.0018, [0.004, 0.003]); }
      line(() => { g.moveTo(0.23 * w, 0.945 * h); g.bezierCurveTo(0.4 * w, 0.957 * h, 0.6 * w, 0.957 * h, 0.77 * w, 0.945 * h); }, 0.0018, [0.004, 0.003]);
    },
    height(u, v) {
      let z = 0.16 * k.noise(u * 5 + (back ? 2 : 0), v * 5) + 0.07 * k.noise(u * 13, v * 11);
      for (const [a, b, s, m] of folds) z += 1.7 * k.crease(u, v, a, b, s, m);
      if (!back) { const x = (u - 0.5) / 0.125, y = (v - 0.02) / 0.082; if (x * x + y * y < 1 && v < 0.11) z -= 0.9; }
      for (const X of [u, 1 - u]) { const s = 0.215 + 0.045 * Math.sin(Math.max(0, Math.min(1, (v - 0.115) / 0.27)) * 2.6); if (v > 0.1 && v < 0.4) z -= 0.4 * Math.exp(-(((X - s) / 0.006) ** 2)); }
      return z;
    },
  });
}

const bagOutline = (g, w, h) => { const r = 0.02 * w; g.moveTo(0.02 * w + r, 0.012 * h); g.lineTo(0.98 * w - r, 0.012 * h); g.quadraticCurveTo(0.98 * w, 0.012 * h, 0.98 * w, 0.012 * h + r); g.bezierCurveTo(0.99 * w, 0.4 * h, 0.965 * w, 0.7 * h, 0.985 * w, 0.985 * h - r); g.quadraticCurveTo(0.985 * w, 0.985 * h, 0.985 * w - r, 0.985 * h); g.bezierCurveTo(0.7 * w, 0.975 * h, 0.3 * w, 0.995 * h, 0.015 * w + r, 0.985 * h); g.quadraticCurveTo(0.015 * w, 0.985 * h, 0.015 * w, 0.985 * h - r); g.bezierCurveTo(0.035 * w, 0.7 * h, 0.01 * w, 0.4 * h, 0.02 * w, 0.012 * h + r); };

function phone(k, slot, colour = "night") {
  const g = k.group(k.slab(7.3, 15.2, 0.82, 1.15, k.mat(colour, { gloss: 0.45 }), 0.16)), s = k.face(6.86, 14.76, 0.95, k.art(slot)); s.position.z = 0.425; g.add(s);
  const side = k.mat(colour, { gloss: 0.4 }); g.add(k.at(k.slab(0.12, 1.7, 0.26, 0.05, side), 3.68, 2.4), k.at(k.slab(0.12, 1.1, 0.26, 0.05, side), -3.68, 3.4), k.at(k.slab(0.12, 1.1, 0.26, 0.05, side), -3.68, 1.9)); return g;
}
function laptop(k, slot, body = "#D5D9E6") {
  const w = 31, d = 21.6, metal = () => k.mat(body, { gloss: 0.4 }), g = k.group();
  const deck = k.canvas(1860, 1296, (c, W, H) => {
    c.fillStyle = body; c.fillRect(0, 0, W, H); c.fillStyle = "#1a2040"; c.beginPath(); c.roundRect(130, 90, 1600, 630, 26); c.fill();
    const rows = [[14, 1], [14, 1], [13, 1], [12, 1], [11, 1]]; c.fillStyle = "#2c345c";
    rows.forEach(([n], r) => { const y = 108 + r * 100, extra = r > 1 ? 1564 - (n - 1) * 112 : 1564 - (n - 1) * 112, lead = r > 1 ? extra * 0.5 : 104; let x = 148; for (let i = 0; i < n; i++) { const kw = i === 0 ? lead - 8 : i === n - 1 ? 1712 - x : 104; c.beginPath(); c.roundRect(x, y, kw, 92, 12); c.fill(); x += kw + 8; } });
    let x = 148; for (const kw of [104, 104, 104, 130, 560, 130, 104, 104, 104]) { const f = (1564 - 64) / 1444; c.beginPath(); c.roundRect(x, 608, kw * f, 92, 12); c.fill(); x += kw * f + 8; }
    c.fillStyle = "rgba(13,21,70,.1)"; c.beginPath(); c.roundRect(590, 790, 680, 430, 24); c.fill();
  });
  const base = k.lay(k.slab(w, d, 1.1, 1.1, metal(), 0.3), 0, 0, 0, 0.75), top = k.lay(k.face(w - 0.2, d - 0.2, 1, new k.THREE.MeshLambertMaterial({ map: k.texture(deck) })), 0, 0, 0, 1.315); g.add(base, top);
  const lid = k.group(k.slab(w, 20.2, 0.55, 1.1, metal(), 0.2), k.at(k.face(w - 0.5, 19.7, 0.9, k.mat("night")), 0, 0, 0.29), k.at(k.face(29.4, 18.375, 0.3, k.art(slot)), 0, 0.1, 0.3));
  lid.children.forEach((c) => (c.position.y += 10.1)); g.add(k.at(lid, 0, 1.2, -d / 2 + 0.3, -17)); return g;
}
function tablet(k, slot) { return k.group(k.slab(18, 25, 0.75, 1.3, k.mat("night", { gloss: 0.45 }), 0.18), k.at(k.face(16.6, 23.6, 0.5, k.art(slot)), 0, 0, 0.39)); }
function mug(k, slot, colour) {
  const m = k.mat(colour, { gloss: 0.55, side: 2 }), R = 4.1, H = 9.6, g = k.group(k.lathe([[0, 0], [R - 0.5, 0], [R - 0.15, 0.12], [R, 0.5], [R, H - 0.15], [R - 0.06, H], [R - 0.26, H], [R - 0.32, H - 0.15], [R - 0.32, 0.9], [R - 0.8, 0.5], [0, 0.5]], m));
  const arc = (300 * Math.PI) / 180, geo = new k.THREE.CylinderGeometry(R + 0.012, R + 0.012, H * 0.86, 160, 1, true, -arc / 2, arc), art = k.mesh(geo, k.art(slot, { gloss: 0.55, transparent: false, alphaTest: 0.5 })); art.castShadow = false; g.add(k.at(art, 0, H * 0.5));
  g.add(k.tube([[0, 7.6, -R + 0.2], [0, 7.9, -R - 1.4], [0, 6.9, -R - 2.9], [0, 4.9, -R - 3.1], [0, 2.9, -R - 2.1], [0, 2.2, -R + 0.2]], 0.52, k.mat(colour, { gloss: 0.55 }))); return g;
}
const lanyard = (k, colour) => k.mat(colour);
const legs = (k, g, x, y, z, r, m) => g.add(k.at(k.cyl(r, y, m), x, y / 2, z));

const web = (f) => ({ image: `samples/${f}.png` });

export const scenes = {
  // ---- Stationery ----
  "visiting-cards": {
    title: "Visiting cards", view: "table", camera: [0, 58], background: "turmeric", margin: 0.1,
    slots: { front: { size: [1050, 600], design: { design: "card-front" } }, back: { size: [1050, 600], design: { design: "card-back" } } },
    build(k) {
      const card = (s, o) => k.card(9, 5.14, 0.07, 0.12, k.art(s), o);
      for (let i = 0; i < 9; i++) k.add(k.lay(card("back"), -3.4 + 0.07 * Math.sin(i * 2.3), -1.6 + 0.06 * Math.cos(i * 3.1), 14 + 1.6 * Math.sin(i * 1.7) * (i < 8 ? 1 : 0), 0.05 + i * 0.09));
      k.add(k.lay(card("front"), 3.3, 1.9, 14, 0.62, 4.2));
      k.prop(k.at(k.ball(1.1, k.mat("pink")), 5.6, 1.1, -3.6)); k.prop(k.lay(k.quarter(3.4, 1.1, "ink"), -8.2, 6.0, 14, 0.55));
    },
  },
  stationery: {
    title: "Stationery set", view: "table", camera: [0, 74], background: "ink", margin: 0.07,
    slots: { letter: { size: [1240, 1754], design: { design: "letterhead" } }, envelope: { size: [1320, 660], design: { design: "envelope" } }, front: { size: [1050, 600], design: { design: "card-front" } }, back: { size: [1050, 600], design: { design: "card-back", theme: "pink" } }, notebook: { size: [1000, 1450], design: { design: "notebook", theme: "turmeric" } } },
    build(k) {
      const letter = k.sheet(21, 29.7, k.art("letter"), { bend: (u, v) => 0.06 + 2.2 * Math.max(0, u * 0.6 + (1 - v) * 0.7 - 0.95) ** 2 * 6 });
      const env = k.card(22, 11, 0.16, 0.15, k.art("envelope")), nb = k.card(13, 18.85, 1.3, 0.7, k.art("notebook"), { edge: "white" });
      const c1 = k.card(9, 5.14, 0.07, 0.12, k.art("front")), c2 = k.card(9, 5.14, 0.07, 0.12, k.art("back")), pen = k.pencil(6.6, 0.38, "pink");
      if (k.tall) { k.add(k.lay(letter, -7.5, -5, 0, 0.02)); k.add(k.lay(env, 1.5, 17.5, 0, 0.1)); k.add(k.lay(nb, 11.5, -9.6, 0, 0.7)); k.add(k.lay(c1, 9.6, 3.4, 0, 0.06)); k.add(k.lay(c2, 9.6, 9.2, 0, 0.06)); return; }
      k.add(k.lay(letter, -13.5, 0, 0, 0.02)); k.add(k.lay(env, 10, 9.35, 0, 0.1)); k.add(k.lay(nb, 5.5, -5.4, 0, 0.7)); k.add(k.lay(c1, 17.3, -12.2, 0, 0.06)); k.add(k.lay(c2, 17.3, -6, 0, 0.06)); k.add(k.lay(pen, 16.6, 0.6, 90, 0.4));
    },
  },
  letterhead: {
    title: "Letterhead or any A4 page", view: "table", camera: [0, 66], background: "mist", margin: 0.08,
    slots: { page: { size: [1240, 1754], design: { design: "letterhead" } } },
    build(k) {
      k.add(k.lay(k.sheet(21, 29.7, k.mat("white")), 1.1, -0.4, -3, 0.03)); k.add(k.lay(k.sheet(21, 29.7, k.art("page"), { bend: (u, v) => 0.12 + 9 * Math.max(0, u * 0.7 + (1 - v) * 0.7 - 1) ** 2 }), 0, 0, 3, 0.05));
      k.prop(k.lay(k.pencil(16, 0.4, "pink"), 15.6, 3, 8, 0.4)); k.prop(k.at(k.ball(2, k.mat("turmeric")), -14.6, 2, -9)); k.prop(k.lay(k.quarter(6, 2, "ink"), -19, 14, 0, 1));
    },
  },
  receipt: {
    title: "Receipt or any A5 slip", view: "table", camera: [0, 60], background: "ink", margin: 0.1,
    slots: { slip: { size: [1488, 1050], design: { design: "receipt" } } },
    build(k) {
      k.add(k.lay(k.slab(21, 14.8, 1.5, 0.12, k.mat("white")), 0, 0, -5, 0.76)); const s = k.lay(k.sheet(21, 14.8, k.art("slip"), { bend: (u, v) => 0.05 + 7 * Math.max(0, u * 0.8 + (1 - v) * 0.6 - 0.95) ** 2 }), 0, 0, -5, 1.53); k.add(s);
      k.add(k.lay(k.slab(21.2, 1.3, 1.7, 0.1, k.mat("night"), 0.04), 0.63, -7.2, -5, 0.86)); k.prop(k.lay(k.pencil(14, 0.4, "turmeric"), 14, 1.8, 14, 0.4)); k.prop(k.at(k.ball(1.6, k.mat("pink")), -13.6, 1.6, -5));
    },
  },
  certificate: {
    title: "Certificate in a frame", view: "room", camera: [16, 9], background: ["mist", "white"], margin: 0.12,
    slots: { certificate: { size: [1754, 1240], design: { design: "certificate" } } }, options: { frame: "night" },
    build(k) {
      const f = k.group(k.slab(35, 26.4, 1.6, 0.25, k.mat(k.opt("frame")), 0.12), k.at(k.face(32.6, 24, 0, k.mat("white")), 0, 0, 0.83), k.at(k.face(29.7, 21, 0, k.art("certificate")), 0, 0, 0.86));
      f.position.y = 13.2; const g = k.group(f); g.rotation.x = -0.1; k.add(k.stand(g, 0, 0, 0, 0.1)); k.wallZ = -7;
      k.prop(k.stand(k.arch(10, 17, 5, "ink"), -23.5, -2, 14)); k.prop(k.at(k.ball(3, k.mat("turmeric")), -18.2, 3, 6.5)); k.prop(k.stand(k.quarter(8.5, 3.4, "pink"), 18.6, 2.5, -14));
    },
  },
  notebook: {
    title: "Notebook", view: "table", camera: [-14, 56], background: "leaf", margin: 0.1,
    slots: { cover: { size: [1000, 1450], design: { design: "notebook", theme: "ink" } }, second: { size: [1000, 1450], design: { design: "notebook", theme: "turmeric" } } }, options: { strap: "white" },
    build(k) {
      const nb = (s) => { const g = k.group(k.slab(12.6, 18.4, 1.3, 0.6, k.mat("white"))); const c = k.card(13, 18.85, 0.16, 0.75, k.art(s), { edge: "night" }); c.position.z = 0.73; const b = k.slab(13, 18.85, 0.16, 0.75, k.mat("night")); b.position.z = -0.73; g.add(c, b, k.at(k.slab(0.7, 19, 1.76, 0.02, k.mat(k.opt("strap"))), 4.9)); return g; };
      k.add(k.lay(nb("second"), 5.4, -1.8, -10, 0.82)); k.add(k.lay(nb("cover"), -3.6, 1.6, 8, 2.46)); k.prop(k.lay(k.pencil(15, 0.38, "turmeric", "night"), 14, 5.6, -24, 0.4));
    },
  },

  // ---- People ----
  "id-card": {
    title: "ID card on a lanyard", view: "table", camera: [0, 66], background: "pink", margin: 0.08,
    slots: { front: { size: [640, 1010], design: { design: "id-front" } }, back: { size: [640, 1010], design: { design: "id-back", theme: "turmeric" } } }, options: { strap: "ink" },
    build(k) {
      const id = (slot, x, z, deg, flip) => {
        const g = k.group(k.card(5.8, 9.15, 0.12, 0.35, k.art(slot))); const metal = k.mat("#C9CEDD", { gloss: 0.6 });
        g.add(k.at(k.slab(1.5, 0.34, 0.08, 0.16, k.mat("night")), 0, 4.15, 0.08), k.at(k.slab(0.55, 1.7, 0.16, 0.12, metal, 0.05), 0, 4.95, 0.2), k.at(k.slab(1.9, 0.8, 0.34, 0.2, metal, 0.1), 0, 6, 0.24));
        const s = flip, a = k.strap([[-0.12, 6.1], [-1.1 * s, 9], [-3 * s, 13], [-2.6 * s, 17.5], [0.8 * s, 19.4], [3.6 * s, 17], [3 * s, 12.6], [1.2 * s, 9], [0.12, 6.1]], 1.25, 0.1, lanyard(k, k.opt("strap"))); a.position.z = 0.12; g.add(a); return k.lay(g, x, z, deg, 0.08);
      };
      k.add(id("front", -4.4, 4, 5, 1)); k.add(id("back", 4.4, 5, -7, -1));
    },
  },
  tshirt: {
    title: "T-shirt, front and back", view: "table", camera: [0, 78], background: "turmeric", margin: 0.06,
    slots: { front: { size: [1200, 1500], design: { design: "tee-front" }, clear: true }, back: { size: [1200, 1500], design: { design: "tee-back" }, clear: true } }, options: { colour: "ink", show: "both" },
    build(k) {
      const v = k.opt("show"), c = k.opt("colour"), both = v === "both";
      if (v !== "back") k.add(k.lay(shirt(k, c, "front"), both ? (k.tall ? -15 : -39) : 0, both && k.tall ? -30 : 0, 3)); if (v !== "front") k.add(k.lay(shirt(k, c, "back", true), both ? (k.tall ? 15 : 39) : 0, both && k.tall ? 42 : 0, -3, both && k.tall ? 2.2 : 0));
    },
  },
  cap: {
    title: "Cap", view: "room", camera: [24, 14], background: "pink", margin: 0.14,
    slots: { badge: { size: [900, 900], design: { design: "badge" }, clear: true } }, options: { colour: "night", brim: "turmeric" },
    build(k) {
      const T = k.THREE, m = k.mat(k.opt("colour")), R = 9, g = k.group(), sy = 0.9, sz = 1.12;
      const dome = new T.SphereGeometry(R, 128, 64, 0, Math.PI * 2, 0, Math.PI * 0.5), shell = k.mesh(dome, k.mat(k.opt("colour"), { side: 2 })); shell.scale.set(1, sy, sz); g.add(shell);
      g.add(k.at(k.mesh(new T.CylinderGeometry(R, R, 2.3, 128, 1, true), k.mat(k.opt("colour"), { side: 2 })), 0, -1.15)); g.children[1].scale.z = sz;
      g.add(k.at(k.ball(0.75, m), 0, R * sy)); g.children[2].scale.y = 0.45;
      for (let i = 0; i < 3; i++) { const t = k.mesh(new T.TorusGeometry(R + 0.015, 0.055, 8, 160, Math.PI), k.mat("#060b2b")); t.scale.set(1, sy, sz); t.rotation.y = (Math.PI / 3) * i + Math.PI / 6; const h = k.group(t); h.scale.set(1, 1, 1); g.add(h); }
      const n = 90, pos = [], idx = []; // brim, curved down at the sides
      for (let i = 0; i <= n; i++) { const a = -1.13 + (2.26 * i) / n; for (let j = 0; j <= 20; j++) { const t = j / 20, x = Math.sin(a) * R * (1 + t * 0.13), z = Math.cos(a) * R * sz + t * 7.6 * Math.cos((a / 1.13) * Math.PI * 0.5) ** 0.7; pos.push(x, -1.1 - ((x / R) ** 2) * 0.75 * (0.45 + t * 0.55) - t * 0.4, z); } }
      for (let i = 0; i < n; i++) for (let j = 0; j < 20; j++) { const a = i * 21 + j, b = a + 21; idx.push(a, a + 1, b + 1, a, b + 1, b); }
      const bg = new T.BufferGeometry(); bg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); bg.setIndex(idx); bg.computeVertexNormals(); const bm = k.mat(k.opt("brim"), { side: 2 }); bm.shadowSide = 2; g.add(k.mesh(bg, bm));
      const low = bg.clone(); low.translate(0, -0.28, 0); g.add(k.mesh(low, bm));
      // badge wrapped on the front of the crown
      const s = 0.62, pg = new T.PlaneGeometry(1, 1, 50, 50), p = pg.attributes.position; for (let i = 0; i < p.count; i++) { const th = p.getX(i) * s, ph = 0.42 + p.getY(i) * s; p.setXYZ(i, Math.sin(th) * Math.cos(ph) * (R + 0.07), Math.sin(ph) * (R + 0.07) * sy, Math.cos(th) * Math.cos(ph) * (R + 0.07) * sz); } pg.computeVertexNormals();
      g.add(k.mesh(pg, k.art("badge", { alphaTest: 0.5 }))); g.position.y = 2.45; k.add(g);
      k.prop(k.stand(k.arch(13, 21, 5, "ink"), -20, -14, 16)); k.prop(k.at(k.ball(3, k.mat("turmeric")), 17, 3, -6));
    },
  },
  "tote-bag": {
    title: "Tote bag", view: "table", camera: [0, 74], background: "pink", margin: 0.08,
    slots: { print: { size: [1400, 1500], design: { design: "tote" }, clear: true } }, options: { colour: "white", handles: "night" },
    build(k) {
      const img = k.images.print, c = k.opt("colour"), h = k.opt("handles");
      for (const [s, y, dx] of [[1, 0.1, 1.4], [-1, 1.2, 0]]) { const p = [[-8.6 + dx, 15], [-9 + dx, 24], [-6.6 + dx, 33 + s], [0 + dx, 36 + s * 1.4], [6.6 + dx, 33 + s], [9 + dx, 24], [8.6 + dx, 15]]; k.add(k.lay(k.strap(p, 2.5, 0.25, k.mat(h)), 0, 0, 3, y)); }
      k.add(k.lay(k.fabric(38, 41, {
        outline: bagOutline, puff: 1.8, soft: 1.2,
        paint(g, w, H) { g.fillStyle = k.hex(c); g.fillRect(0, 0, w, H); const iw = 0.78 * w, ih = (iw * img.height) / img.width; g.drawImage(img, 0.11 * w, 0.11 * H, iw, ih); g.strokeStyle = "rgba(13,21,70,.22)"; g.lineWidth = w * 0.002; g.setLineDash([w * 0.007, w * 0.005]); g.beginPath(); g.moveTo(0, 0.07 * H); g.lineTo(w, 0.07 * H); g.stroke(); },
        height(u, v) { let z = 0.14 * k.noise(u * 5, v * 5) + 0.06 * k.noise(u * 12, v * 13); for (const [a, b, s, m] of [[[0.02, 0.96], [0.28, 0.72], 0.03, 0.9], [[0.98, 0.95], [0.75, 0.78], 0.03, 0.9], [[0.27, 0.02], [0.34, 0.3], 0.025, 0.5], [[0.73, 0.02], [0.64, 0.28], 0.025, 0.5], [[0.01, 0.45], [0.25, 0.52], 0.025, 0.5], [[0.99, 0.5], [0.8, 0.45], 0.025, 0.5]]) z += k.crease(u, v, a, b, s, m); return z; },
      }), 0, 0, 3, 0.35));
      if (!k.tall) { k.prop(k.lay(k.quarter(12, 3.5, "ink"), -36, 17, 0, 1.75)); k.prop(k.at(k.ball(4, k.mat("turmeric")), 30, 4, -20)); }
    },
  },
  mug: {
    title: "Mug", view: "room", camera: [0, 13], background: "turmeric", margin: 0.13,
    slots: { wrap: { size: [2400, 928], design: { design: "mug" } } }, options: { colour: "white" },
    build(k) {
      const a = mug(k, "wrap", k.opt("colour")), b = mug(k, "wrap", k.opt("colour")); 
      k.add(k.at(a, -6, 2.2, 0.6, 0, 74)); k.add(k.at(b, 6, 0, 1.4, 0, -80)); k.add(k.at(k.cyl(5.6, 2.2, k.mat("pink")), -6, 1.1, 0.6)); k.prop(k.stand(k.arch(9, 15, 4, "ink"), 0, -9, 0)); k.prop(k.at(k.ball(1.7, k.mat("ink")), 14.6, 1.7, 2.6));
    },
  },
  pins: {
    title: "Badges", view: "table", camera: [0, 62], background: "mist", margin: 0.1,
    slots: { a: { size: [900, 900], design: { design: "pin", theme: "turmeric", art: "mark" } }, b: { size: [900, 900], design: { design: "pin", theme: "pink", icon: "mentorship" } }, c: { size: [900, 900], design: { design: "pin", theme: "ink", art: "person" } }, d: { size: [900, 900], design: { design: "pin", theme: "leaf", word: "seva" } }, e: { size: [900, 900], design: { design: "pin", theme: "night", art: "muggu" } } },
    build(k) {
      const pin = (slot) => { const T = k.THREE, R = 2.9, n = 64, pos = [], uv = [], idx = []; for (let j = 0; j <= 30; j++) for (let i = 0; i <= n * 2; i++) { const t = j / 30, r = R * Math.sin((t * Math.PI) / 2), a = (i / (n * 2)) * Math.PI * 2, e = r / R; pos.push(r * Math.cos(a), r * Math.sin(a), 0.62 * (1 - e ** 5) + 0.1 * (1 - e * e)); uv.push(0.5 + (Math.cos(a) * e) / 2, 0.5 + (Math.sin(a) * e) / 2); } for (let j = 0; j < 30; j++) for (let i = 0; i < n * 2; i++) { const a = j * (n * 2 + 1) + i, b = a + n * 2 + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return k.mesh(g, k.art(slot, { gloss: 0.5 })); };
      const p = k.tall ? [["a", -3.3, -6.2], ["b", 3.3, -6.2], ["c", 0, -0.2], ["d", -3.3, 5.8], ["e", 3.3, 5.8]] : [["a", -6.6, -2.9], ["b", 0, -2.9], ["c", 6.6, -2.9], ["d", -3.3, 2.9], ["e", 3.3, 2.9]];
      p.forEach(([s, x, z], i) => k.add(k.lay(pin(s), x, z, [6, -5, 4, -7, 5][i], 0.05)));
    },
  },

  // ---- Print ----
  brochure: {
    title: "Three-fold brochure", view: "room", camera: [-12, 20], background: "mist", margin: 0.1,
    slots: { outside: { size: [2376, 1680], design: { design: "brochure" } }, cover: { size: [792, 1680], design: { design: "brochure-cover" } } },
    build(k) {
      const w = 9.9, h = 21, fold = (parts, a) => { const g = k.group(); let x = 0, z = 0; parts.forEach((m, i) => { const t = (i % 2 ? 1 : -1) * k.rad(a), c = k.card(w, h, 0.05, 0, m, {}); c.position.set(x + (Math.cos(t) * w) / 2, h / 2, z - (Math.sin(t) * w) / 2); c.rotation.y = t; g.add(c); x += Math.cos(t) * w; z -= Math.sin(t) * w; }); return g; };
      k.add(k.at(fold([0, 1, 2].map((i) => k.art("outside", { part: [i / 3, 0, 1 / 3, 1] })), 24), -17.5, 0, 1)); const c = k.card(w, h, 0.5, 0, k.art("cover")); c.position.y = h / 2; k.add(k.stand(k.group(c), 17.2, -1, -14));
      k.prop(k.stand(k.arch(12, 27, 4, "turmeric"), 13, -11, -6)); k.prop(k.at(k.ball(2.4, k.mat("pink")), 23.5, 2.4, 6)); k.wallZ = -26;
    },
  },
  report: {
    title: "Annual report or booklet", view: "table", camera: [10, 56], background: "ink", margin: 0.08,
    slots: { cover: { size: [1240, 1754], design: { design: "report-cover" } }, spread: { size: [2480, 1754], design: { design: "report-spread" } } },
    build(k) {
      const book = () => { const g = k.group(k.slab(20.7, 29.4, 1.3, 0.05, k.mat("white"))); const c = k.card(21, 29.7, 0.08, 0.05, k.art("cover")); c.position.z = 0.7; g.add(c, k.at(k.slab(0.12, 29.7, 1.44, 0.02, k.mat("night")), -10.5)); return g; };
      const page = (u) => 1.55 * Math.exp(-u * 5) * (1 - Math.exp(-u * 26)) * 1.7 + 0.75 * (1 - u * 0.55);
      const open = k.group(k.sheet(42, 29.7, k.art("spread"), { n: 200, bend: (u) => page(Math.abs(u - 0.5) * 2) }), k.at(k.slab(42.4, 30.1, 0.14, 0.05, k.mat("leaf")), 0, 0, 0.07));
      for (let i = 1; i < 5; i++) open.add(k.sheet(42 - i * 0.12, 29.6, k.mat("white"), { n: 120, bend: (u) => page(Math.abs(u - 0.5) * 2) * (1 - i * 0.19) }));
      if (k.tall) { k.add(k.lay(open, 0, 14, 4, 0.02)); k.add(k.lay(book(), -5, -20, 4, 0.75)); k.prop(k.at(k.ball(4, k.mat("turmeric")), 14, 4, -14)); } else { k.add(k.lay(open, 13, 2, 0, 0.02)); k.add(k.lay(book(), -23, -1, 10, 0.75)); }
    },
  },
  poster: {
    title: "Posters on a wall", view: "wall", camera: [-13, 4], background: "mist", margin: 0.1,
    slots: { left: { size: [1400, 1980], design: { design: "poster", theme: "ink" } }, right: { size: [1400, 1980], design: { design: "poster", theme: "turmeric", headline: "Career *guidance* day", text: "Free for students and their parents. Date and venue to be announced.", icon: "career-guidance" } } }, options: { frame: "white" },
    build(k) { k.wallZ = 0; const f = (s) => k.group(k.slab(45, 62.4, 2.4, 0.1, k.mat(k.opt("frame")), 0.15), k.at(k.face(42, 59.4, 0, k.art(s)), 0, 0, 1.23)); k.add(k.at(f("left"), -26.5, 0, 1.2)); k.add(k.at(f("right"), 26.5, 0, 1.2)); },
  },
  sign: {
    title: "Raised logo on a wall", view: "wall", camera: [-22, 6], background: "ink", margin: 0.16, light: [-0.8, 1, 0.9],
    slots: { logo: { size: [2400, 600], design: { design: "sign" }, clear: true } }, options: { depth: 1 },
    build(k) { k.wallZ = 0; const img = k.images.logo, w = 80; k.add(k.at(k.raised(w, (w * img.height) / img.width, 2.6 * k.opt("depth"), "logo", 18), 0, 0, 0.6)); },
  },

  // ---- Events ----
  standee: {
    title: "Roll-up standee", view: "room", camera: [-14, 6], background: "mist", margin: 0.08,
    slots: { left: { size: [850, 2000], design: { design: "standee", theme: "pink" } }, right: { size: [850, 2000], design: { design: "standee", theme: "ink", headline: "Every child deserves *a turn.*", text: "Free education, scholarships and mentors.", icon: "" } } }, options: { count: 2 },
    build(k) {
      const one = (s) => { const metal = () => k.mat("#C9CEDD", { gloss: 0.5 }), g = k.group(k.at(k.slab(89, 9, 17, 2, metal(), 1.6), 0, 5.6, 0), k.at(k.cyl(1, 202, metal()), 0, 108, -3), k.at(k.card(85, 200, 0.4, 0, k.art(s)), 0, 109.5, 0), k.at(k.slab(87, 3.2, 3.2, 1, metal(), 0.8), 0, 210.6, 0)); for (const x of [-28, 28]) g.add(k.at(k.slab(4, 1.6, 34, 0.5, metal(), 0.4), x, 0.8, 0)); return g; };
      const n = k.opt("count"); k.add(k.stand(one("left"), n > 1 ? -56 : 0, 0, 0)); if (n > 1) k.add(k.stand(one("right"), 56, -14, 0));
      k.prop(k.at(k.person(118, "ink", "turmeric"), n > 1 ? -140 : -95, 0, -20)); k.prop(k.at(k.person(94, "turmeric", "pink"), n > 1 ? 137 : 90, 0, 6)); k.wallZ = -110;
    },
  },
  backdrop: {
    title: "Event stage and backdrop", view: "room", camera: [-9, 8], background: "night", margin: 0.05, fov: 28,
    slots: { backdrop: { size: [2400, 1200], design: { design: "backdrop" } }, podium: { size: [700, 900], design: { design: "podium" } } }, options: { audience: true },
    build(k) {
      k.add(k.at(k.slab(760, 40, 300, 2, k.mat("white"), 1), 0, 20, 20)); k.add(k.at(k.card(600, 300, 8, 0, k.art("backdrop"), { edge: "white" }), 0, 194, -90)); const pole = k.mat("#B9C0D6", { gloss: 0.5 }); for (const x of [-308, 308]) k.add(k.at(k.cyl(5, 320, pole), x, 198, -92));
      const pod = k.group(k.at(k.slab(62, 100, 44, 4, k.mat("white"), 1.5), 0, 50), k.at(k.face(60, 77.1, 3, k.art("podium")), 0, 54, 22.3), k.at(k.slab(74, 5, 54, 2, k.mat("turmeric"), 1), 0, 103, 0, 10)); k.add(k.at(pod, 255, 40, 70, 0, -12)); k.add(k.at(k.person(165, "pink", "white"), 255, 40, 8));
      if (k.opt("audience")) { const c = [["ink", "turmeric"], ["pink", "white"], ["leaf", "turmeric"], ["turmeric", "pink"], ["mist", "ink"], ["ink", "pink"], ["turmeric", "white"], ["leaf", "white"], ["pink", "turmeric"]]; c.forEach(([b, h], i) => k.add(k.at(k.person(112 + 14 * Math.sin(i * 2.2), b, h), -340 + i * 85 + 8 * Math.sin(i * 3), 0, 262 + (i % 2) * 34))); }
      k.wallZ = -330;
    },
  },
  banner: {
    title: "Hanging cloth banner", view: "room", camera: [10, 5], background: "mist", margin: 0.08,
    slots: { banner: { size: [2400, 960], design: { design: "banner" } } },
    build(k) {
      const w = 300, h = 120, m = k.mat("night"), g = k.group(); const s = k.sheet(w, h, k.art("banner"), { n: 200, bend: (u, v) => 3.4 * Math.sin(u * 15 + v * 1.2) * (0.25 + 0.75 * (1 - v)) * Math.sin(Math.PI * u) ** 0.5 + 1.4 * Math.sin(u * 31 + 2) * (1 - v) });
      g.add(k.at(s, 0, 175)); for (const x of [-165, 165]) { g.add(k.at(k.cyl(3.4, 262, m), x, 131), k.at(k.ball(7, k.mat("pink")), x, 266), k.at(k.cyl(22, 8, m), x, 4)); for (const y of [233, 117]) g.add(k.tube([[Math.sign(x) * 148, y, 0], [Math.sign(x) * 156, y + 1, 0], [x, y + 2, 0]], 0.8, k.mat("white"))); } k.add(g);
      k.prop(k.at(k.person(118, "ink", "pink"), -95, 0, 40)); k.prop(k.at(k.person(92, "pink", "white"), -42, 0, 56)); k.prop(k.at(k.person(105, "leaf", "night"), 92, 0, 46)); k.wallZ = -160;
    },
  },

  // ---- Screens ----
  laptop: {
    title: "Laptop", view: "room", camera: [-20, 17], background: "leaf", margin: 0.1,
    slots: { screen: { size: [1920, 1200], design: web("website-home-desktop") } },
    build(k) { k.add(laptop(k, "screen")); k.prop(k.stand(k.arch(14, 25, 6, "pink"), -21, -19, 10)); k.prop(k.at(k.ball(3.2, k.mat("ink")), 23, 3.2, -3)); k.wallZ = -40; },
  },
  phone: {
    title: "One phone", view: "room", camera: [-17, 7], background: "pink", margin: 0.1,
    slots: { screen: { size: [1080, 2324], design: web("website-home-phone") } }, options: { colour: "night" },
    build(k) { const p = phone(k, "screen", k.opt("colour")); p.position.y = 7.75; const g = k.group(p); g.rotation.x = -0.06; k.add(k.stand(g, 0, 0, 0, 1.6)); k.add(k.at(k.cyl(6.4, 1.6, k.mat("white")), 0, 0.8, 0)); k.prop(k.stand(k.arch(9, 16, 3.5, "turmeric"), -9.5, -8, 12)); k.prop(k.at(k.ball(1.9, k.mat("ink")), 8.8, 1.9, -2)); k.wallZ = -18; },
  },
  phones: {
    title: "Three phones", view: "table", camera: [0, 64], background: "ink", margin: 0.08,
    slots: { left: { size: [1080, 2324], design: web("website-programmes-phone") }, middle: { size: [1080, 2324], design: web("website-home-phone") }, right: { size: [1080, 2324], design: web("website-about-phone") } }, options: { colour: "night" },
    build(k) { const c = k.opt("colour"); k.add(k.lay(phone(k, "left", c), -9, 1.2, 12, 0.42)); k.add(k.lay(phone(k, "middle", c), 0, -0.8, 12, 0.42)); k.add(k.lay(phone(k, "right", c), 9, -2.8, 12, 0.42)); },
  },
  devices: {
    title: "Laptop, tablet and phone", view: "room", camera: [0, 15], background: "mist", margin: 0.09,
    slots: { laptop: { size: [1920, 1200], design: web("website-home-desktop") }, tablet: { size: [1660, 2360], design: web("website-programmes-tablet") }, phone: { size: [1080, 2324], design: web("website-home-phone") } },
    build(k) {
      k.add(k.stand(laptop(k, "laptop"), 0, 0, 0)); const t = tablet(k, "tablet"); t.position.y = 12.5; const g = k.group(t); g.rotation.x = -0.12; k.add(k.stand(g, -22.5, 3, 12)); const p = phone(k, "phone"); p.position.y = 7.6; const q = k.group(p); q.rotation.x = -0.12; k.add(k.stand(q, 19.5, 6, -10)); k.prop(k.stand(k.arch(15, 27, 6, "ink"), 22, -15, -8)); k.prop(k.at(k.ball(2.4, k.mat("pink")), 26.5, 2.4, 3)); k.wallZ = -36;
    },
  },
  presentation: {
    title: "Slides on a big screen", view: "room", camera: [14, 7], background: "turmeric", margin: 0.06,
    slots: { slide: { size: [1920, 1080], design: { design: "slide" } } }, options: { audience: true },
    build(k) {
      const g = k.group(k.at(k.slab(232, 134, 6, 3, k.mat("night", { gloss: 0.3 }), 1.2), 0, 165), k.at(k.face(224, 126, 0, k.art("slide")), 0, 165, 3.1)); const m = k.mat("night"); for (const x of [-52, 52]) g.add(k.at(k.cyl(3, 100, m), x, 50, -2), k.at(k.slab(6, 5, 62, 1.5, m), x, 2.5, 0)); k.add(g);
      if (k.opt("audience")) [["ink", "turmeric"], ["pink", "white"], ["turmeric", "ink"], ["white", "pink"]].forEach(([b, h], i) => k.add(k.at(k.person(78 + 8 * Math.sin(i * 2.4), b, h), -96 + i * 64, 0, 118 + (i % 2) * 16))); k.wallZ = -90;
    },
  },
  posts: {
    title: "Social media posts", view: "table", camera: [-8, 62], background: "mist", margin: 0.07,
    slots: { a: { size: [1080, 1350], design: web("post-hello") }, b: { size: [1080, 1350], design: web("post-chaduvu") }, c: { size: [1080, 1350], design: web("post-one-line") }, d: { size: [1080, 1350], design: web("post-mentor") }, e: { size: [1080, 1350], design: web("post-talent") }, f: { size: [1080, 1350], design: web("post-events") } },
    build(k) { const n = k.tall ? 2 : 3; "abcdef".split("").forEach((s, i) => { const c = i % n, r = Math.floor(i / n), lift = [0.3, 1.5, 0.6, 1.2, 0.3, 1.8][i]; k.add(k.lay(k.card(10.8, 13.5, 0.3, 0.3, k.art(s)), (c - (n - 1) / 2) * 12.2, (r - (6 / n - 1) / 2) * 15, 0, lift)); }); },
  },
};
