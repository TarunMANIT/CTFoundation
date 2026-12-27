// Browser side. Builds a scene in 3D and renders it with soft studio light. render.mjs drives it.
import * as THREE from "./vendor/three.min.js";
import { scenes } from "./scenes.js";

export const C = { ink: "#2036D6", pink: "#E0186C", turmeric: "#FFC21A", leaf: "#00A878", night: "#0D1546", mist: "#E6ECFF", white: "#FFFFFF", slate: "#4A5178" };
const hex = (c) => C[c] ?? c;
const rad = (d) => (d * Math.PI) / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const noise = (x, y) => Math.sin(x * 1.7 + 1.3 * Math.sin(y * 1.1)) * Math.sin(y * 1.9 + 1.1 * Math.sin(x * 0.7));

const loadImage = (src) => new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => bad(new Error("Could not load artwork " + src.slice(0, 80))); i.src = src; });

/** Everything a scene can build with. Lengths are in any one unit, usually centimetres. y is up. */
class Kit {
  constructor(job, images, renderer) {
    Object.assign(this, { THREE, C, V, rad, job, images, tall: job.width / job.height < 1, wide: job.width / job.height > 1.6 });
    this.world = new THREE.Scene(); this.heroes = []; this.maxAniso = renderer.capabilities.getMaxAnisotropy();
  }
  opt(name) { return this.job.options[name]; }
  hex(c) { return hex(c); }
  /** Text and logo colour that reads on this background. */
  on(c) { return ["turmeric", "leaf", "mist", "white"].includes(c) ? "night" : "white"; }
  mat(colour, o = {}) {
    const { gloss, ...rest } = o;
    return gloss ? new THREE.MeshStandardMaterial({ color: hex(colour), roughness: 1 - gloss, ...rest }) : new THREE.MeshLambertMaterial({ color: hex(colour), ...rest });
  }
  texture(source) {
    const t = new THREE.CanvasTexture(source); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.maxAniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
  }
  canvas(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; }
  /** The artwork of a slot as a material. */
  art(slot, o = {}) {
    const img = this.images[slot]; if (!img) throw new Error(`This scene has no artwork for "${slot}".`);
    const { gloss, part, ...rest } = o; let src = img;
    if (part) src = this.canvas(Math.round(img.width * part[2]), Math.round(img.height * part[3]), (g, w, h) => g.drawImage(img, img.width * part[0], img.height * part[1], img.width * part[2], img.height * part[3], 0, 0, w, h));
    const map = this.texture(src);
    return gloss ? new THREE.MeshStandardMaterial({ map, roughness: 1 - gloss, ...rest }) : new THREE.MeshLambertMaterial({ map, ...rest });
  }
  mesh(geo, mat) { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; return m; }
  group(...kids) { const g = new THREE.Group(); g.add(...kids.filter(Boolean)); return g; }
  at(o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { o.position.set(x, y, z); o.rotation.set(rad(rx), rad(ry), rad(rz)); return o; }

  roundRect(w, h, r) {
    const s = new THREE.Shape(), x = w / 2, y = h / 2; r = Math.min(r, x, y);
    if (r <= 0) { s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath(); return s; }
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
    s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return s;
  }
  /** Solid from a flat shape, facing +z and centred on z. */
  solid(shape, depth, mat, bevel = 0) {
    const b = Math.min(bevel, depth / 2 - 1e-4), geo = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * b, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 5, curveSegments: 40 });
    geo.translate(0, 0, -depth / 2 + b); return this.mesh(geo, mat);
  }
  slab(w, h, d, r, mat, bevel = 0) { return this.solid(this.roundRect(w, h, r), d, mat, bevel); }
  /** Flat face with the artwork stretched across it. */
  face(w, h, r, mat) {
    const geo = new THREE.ShapeGeometry(this.roundRect(w, h, r), 40), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    return this.mesh(geo, mat);
  }
  /** Card or board with artwork on the front, and on the back if given. */
  card(w, h, d, r, front, { edge = "white", back } = {}) {
    const g = this.group(this.slab(w, h, d, r, typeof edge === "string" ? this.mat(edge) : edge));
    const f = this.face(w, h, r, front); f.position.z = d / 2 + d * 0.02 + 0.002; g.add(f);
    if (back) { const b = this.face(w, h, r, back); b.position.z = -(d / 2 + d * 0.02 + 0.002); b.rotation.y = Math.PI; g.add(b); }
    return g;
  }
  /** Bendable sheet. bend(u,v) gives the lift at each point, u and v from 0 to 1. */
  sheet(w, h, front, { bend, back = "white", n = 90 } = {}) {
    const geo = new THREE.PlaneGeometry(w, h, n, n), p = geo.attributes.position, uv = geo.attributes.uv;
    if (bend) for (let i = 0; i < p.count; i++) p.setZ(i, bend(uv.getX(i), uv.getY(i)));
    geo.computeVertexNormals();
    const f = this.mesh(geo, front), b = this.mesh(geo, this.mat(back, { side: THREE.BackSide })); b.castShadow = false; f.material.shadowSide = THREE.DoubleSide;
    return this.group(f, b);
  }
  tube(points, r, mat, closed = false) { return this.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => V(...p)), closed, "centripetal"), 160, r, 20, closed), mat); }
  cyl(r, h, mat, r2 = r) { return this.mesh(new THREE.CylinderGeometry(r2, r, h, 96), mat); }
  ball(r, mat) { return this.mesh(new THREE.SphereGeometry(r, 96, 64), mat); }
  lathe(points, mat, seg = 160) { return this.mesh(new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), seg), mat); }
  /** Flat strap following a list of [x,y] points. */
  strap(points, w, d, mat) {
    const c = new THREE.CatmullRomCurve3(points.map(([x, y]) => V(x, y, 0)), false, "centripetal"), N = 220, L = [], R = [];
    for (let i = 0; i <= N; i++) { const p = c.getPointAt(i / N), t = c.getTangentAt(i / N); L.push(new THREE.Vector2(p.x - t.y * w / 2, p.y + t.x * w / 2)); R.push(new THREE.Vector2(p.x + t.y * w / 2, p.y - t.x * w / 2)); }
    const pos = [], idx = []; // built by hand so that a strap may cross itself
    for (let i = 0; i <= N; i++) for (const [q, z] of [[L[i], d], [R[i], d], [L[i], 0], [R[i], 0]]) pos.push(q.x, q.y, z);
    for (let i = 0; i < N; i++) { const a = i * 4, b = a + 4; idx.push(a, a + 1, b + 1, a, b + 1, b, a, b, b + 2, a, b + 2, a + 2, a + 1, a + 3, b + 3, a + 1, b + 3, b + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
    const flat = geo.toNonIndexed(); flat.computeVertexNormals(); mat.side = THREE.DoubleSide; return this.mesh(flat, mat);
  }
  /** Raised letters or a raised logo: any artwork with a clear background, given thickness. */
  raised(w, h, d, slot, layers = 28) {
    const g = new THREE.Group(), mat = this.art(slot, { alphaTest: 0.5, shadowSide: THREE.DoubleSide }), side = mat.clone(); side.color.set("#c9c9d4");
    for (let i = 0; i < layers; i++) { const m = this.mesh(new THREE.PlaneGeometry(w, h), i === layers - 1 ? mat : side); m.position.z = (d * (i + 1)) / layers; g.add(m); }
    return g;
  }
  /**
   * Soft fabric lying flat. outline(g,w,h) draws the silhouette, paint(g,w,h) colours it,
   * height(u,v,edge) gives the folds. u runs right and v runs down, both 0 to 1.
   */
  fabric(w, h, { outline, paint, height, puff = 1.2, soft = 1.6, px = 2200, n = 420 }) {
    const W = px, H = Math.round((px * h) / w), mw = 512, mh = Math.round((512 * h) / w);
    const small = this.canvas(mw, mh, (g) => { g.beginPath(); outline(g, mw, mh); g.fill(); }).getContext("2d").getImageData(0, 0, mw, mh).data;
    const D = new Float32Array(mw * mh); // distance to the edge, in scene units
    const unit = w / mw, dg = Math.SQRT2 * unit, get = (x, y) => (x < 0 || y < 0 || x >= mw || y >= mh ? 0 : D[y * mw + x]);
    for (let i = 0; i < D.length; i++) D[i] = small[i * 4 + 3] > 127 ? 1e6 : 0;
    for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) { const i = y * mw + x; if (D[i]) D[i] = Math.min(D[i], get(x - 1, y) + unit, get(x, y - 1) + unit, get(x - 1, y - 1) + dg, get(x + 1, y - 1) + dg); }
    for (let y = mh - 1; y >= 0; y--) for (let x = mw - 1; x >= 0; x--) { const i = y * mw + x; if (D[i]) D[i] = Math.min(D[i], get(x + 1, y) + unit, get(x, y + 1) + unit, get(x + 1, y + 1) + dg, get(x - 1, y + 1) + dg); }
    const dist = (u, v) => { const x = u * mw - 0.5, y = v * mh - 0.5, a = Math.floor(x), b = Math.floor(y), s = x - a, t = y - b; return (get(a, b) * (1 - s) + get(a + 1, b) * s) * (1 - t) + (get(a, b + 1) * (1 - s) + get(a + 1, b + 1) * s) * t; };
    const colour = this.canvas(W, H, (g) => { g.save(); g.beginPath(); outline(g, W, H); g.clip(); paint(g, W, H); g.restore(); });
    const m = Math.round((n * h) / w), geo = new THREE.PlaneGeometry(w, h, n, m), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) { const u = uv.getX(i), v = 1 - uv.getY(i), e = dist(u, v), k = 1 - Math.exp(-e / soft); p.setZ(i, 0.12 + puff * k + (height ? height(u, v, e) * k : 0)); }
    geo.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({ map: this.texture(colour), alphaTest: 0.5, side: THREE.DoubleSide });
    return this.mesh(geo, mat);
  }
  /** One soft crease from a to b, for use inside height(). */
  crease(u, v, [ax, ay], [bx, by], width, amp) {
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy)));
    const d = Math.hypot(u - ax - t * dx, v - ay - t * dy), s = width * (0.5 + t);
    return amp * Math.exp(-((d / s) ** 2)) * (1 - t) ** 0.7 * Math.min(1, t * 8 + 0.35);
  }
  noise(x, y) { return noise(x, y); }

  // ---- Brand shapes as solid props ----
  arch(w, h, d, colour, thick = 0.32) {
    const s = new THREE.Shape(), r = w / 2, i = r * (1 - thick * 2 > 0 ? 1 - thick : 0.4);
    s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(i, 0); s.lineTo(i, h - r); s.absarc(0, h - r, i, 0, Math.PI, false); s.lineTo(-i, 0); s.closePath();
    return this.solid(s, d, this.mat(colour), d * 0.02);
  }
  quarter(r, d, colour) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(r, 0); s.absarc(0, 0, r, 0, Math.PI / 2, false); s.closePath(); return this.solid(s, d, this.mat(colour), d * 0.02); }
  halfDisc(r, d, colour) { const s = new THREE.Shape(); s.moveTo(-r, 0); s.lineTo(r, 0); s.absarc(0, 0, r, 0, Math.PI, false); s.closePath(); return this.solid(s, d, this.mat(colour), d * 0.02); }
  /** Abstract person: the dot and the arch. Stands on y=0. */
  person(h, body, head) {
    const r = h * 0.21, bh = h * 0.62, pts = []; pts.push([0, 0], [r, 0]);
    for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; pts.push([r * Math.cos(a), bh - r + r * Math.sin(a)]); }
    const g = this.group(this.lathe(pts, this.mat(body)), this.ball(h * 0.15, this.mat(head))); g.children[1].position.y = h * 0.83; return g;
  }
  pencil(l, r, body, tip = "night") {
    const hexa = (h, a, b, m) => this.mesh(new THREE.CylinderGeometry(a, b, h, 6), m);
    const g = this.group(hexa(l, r, r, this.mat(body, { flatShading: true })), hexa(r * 5, r * 0.28, r, this.mat("#F1CFA2", { flatShading: true })), this.cyl(r * 0.29, r * 1.2, this.mat(tip), r * 0.05), this.cyl(r * 1.02, r * 2.2, this.mat(tip)));
    g.children[1].position.y = l / 2 + r * 2.5; g.children[2].position.y = l / 2 + r * 5.6; g.children[3].position.y = -l / 2 - r; return g;
  }

  // ---- Placing. Heroes decide the framing; props may run out of the picture. ----
  add(o, { prop = false } = {}) { this.world.add(o); if (!prop) this.heroes.push(o); return o; }
  prop(o) { return this.add(o, { prop: true }); }
  /** Lay something built facing +z flat on the table. deg turns it anticlockwise seen from above. */
  lay(o, x, z, deg = 0, y = 0, tilt = 0) { const g = new THREE.Group(); o.rotation.x = -Math.PI / 2 + rad(tilt); g.add(o); g.position.set(x, y, z); g.rotation.y = rad(deg); return g; }
  stand(o, x, z, deg = 0, y = 0) { const g = new THREE.Group(); g.add(o); g.position.set(x, y, z); g.rotation.y = rad(deg); return g; }
}

function surroundings(k, spec, { radius, centre, all }) {
  const [floor, wall] = [k.job.background].flat(), S = radius * 60;
  if (floor === "clear") return;
  const plane = (c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(S, S), k.mat(c)); m.receiveShadow = true; return m; };
  if (spec.view !== "wall") { const f = plane(floor); f.rotation.x = -Math.PI / 2; k.world.add(f); }
  if (spec.view === "table") return;
  let back = k.wallZ ?? centre.z - radius * 1.5;
  if (spec.view === "wall" || (wall && wall !== floor)) { const w = plane(wall ?? floor); w.position.z = back; k.world.add(w); return; }
  // One colour: the floor curves up into the wall, like a photo studio.
  const r = radius * 1.1, pts = []; back = all.min.z - r * 1.02; for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI / 2; pts.push([-r * Math.sin(a) + r, r - r * Math.cos(a)]); } pts.push([0, S]);
  const pos = [], idx = []; pts.forEach(([z, y]) => pos.push(-S, y, back + z, S, y, back + z));
  for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, k.mat(floor, { side: THREE.DoubleSide })); m.receiveShadow = true; m.position.y = 0.001 * radius; k.world.add(m);
}

/** Moves the camera until the heroes fill the picture, whatever its shape. */
function frame(k, spec) {
  const pts = [], cam = new THREE.PerspectiveCamera(spec.fov ?? 24, k.job.width / k.job.height, 1, 1e5);
  k.world.updateMatrixWorld(true);
  for (const h of k.heroes) h.traverse((o) => { if (!o.isMesh) return; const p = o.geometry.attributes.position, step = Math.max(1, Math.floor(p.count / 400)); for (let i = 0; i < p.count; i += step) pts.push(V(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(o.matrixWorld)); });
  const box = new THREE.Box3().setFromPoints(pts), ball = box.getBoundingSphere(new THREE.Sphere()), target = ball.center.clone();
  const cams = spec.camera ?? [0, 60], [az, el] = [rad(k.opt("turn") ?? cams[0]), rad(k.opt("height") ?? cams[1])];
  const dir = V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  let d = ball.radius * 5; const fill = (k.opt("zoom") ?? 1) * (1 - 2 * (spec.margin ?? 0.1));
  const right = V(), up = V();
  for (let i = 0; i < 40; i++) {
    cam.position.copy(target).addScaledVector(dir, d); cam.up.set(0, 1, 0); if (el > 1.55) cam.up.set(0, 0, -1); cam.lookAt(target); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
    const b = new THREE.Box2().setFromPoints(pts.map((p) => { const q = p.clone().project(cam); return new THREE.Vector2(q.x, q.y); }));
    const cx = (b.min.x + b.max.x) / 2, cy = (b.min.y + b.max.y) / 2, half = Math.tan(rad(cam.fov / 2)) * d;
    right.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
    target.addScaledVector(right, cx * half * cam.aspect).addScaledVector(up, cy * half);
    d *= Math.max((b.max.x - b.min.x) / 2, (b.max.y - b.min.y) / 2) / fill;
  }
  cam.near = d / 50; cam.far = d * 40; cam.updateProjectionMatrix();
  const all = new THREE.Box3().setFromObject(k.world), reach = all.getBoundingSphere(new THREE.Sphere());
  return { cam, radius: ball.radius, centre: ball.center, all, reach };
}

/** Average of many renders, each lit from a slightly different place. This gives true soft shadows. */
async function expose(renderer, k, spec, view, samples) {
  const { cam } = view, centre = view.reach.center, { width: W, height: H } = k.job, world = k.world;
  const n = spec.view === "table" ? V(0, 1, 0) : V(0, 0, 1);
  const keyDir = V(...(spec.light ?? (spec.view === "table" ? [-0.75, 1.25, -0.35] : [-0.6, 0.95, 1.05]))).normalize();
  const axis = spec.view === "table" ? V(0, 1, 0) : V(0, 0.75, 0.66), R = view.reach.radius * 1.15;
  const light = (blur) => { const l = new THREE.DirectionalLight("#fff", 1); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.1, far: R * 6 }); l.shadow.radius = blur; l.shadow.bias = -0.0003; l.shadow.normalBias = (R / 1024) * 1.3; l.target.position.copy(centre); world.add(l, l.target); return l; };
  const key = light(2.5), dome = light(5), q = new THREE.Quaternion();
  const keyShare = spec.key ?? 0.56, fill = 0.14, domeShare = 1 - keyShare - fill;
  // dome directions, and their average strength on a surface that faces the viewer
  q.setFromUnitVectors(V(0, 1, 0), axis.clone().normalize());
  const domes = Array.from({ length: samples }, (_, i) => { const a = 2 * Math.PI * halton(i + 1, 2), y = 0.12 + 0.88 * halton(i + 1, 3), s = Math.sqrt(1 - y * y); return V(Math.cos(a) * s, y, Math.sin(a) * s).applyQuaternion(q); });
  const domeAvg = domes.reduce((t, d) => t + Math.max(0, d.dot(n)), 0) / samples;
  // The brightest angle in the picture is set to exactly the brand colour, so nothing washes out.
  const ks = keyDir.dot(n), level = spec.view === "table" ? 1 : Math.max(...[0, 15, 30, 45, 60, 75, 90].map((a) => { const m = V(0, Math.sin(rad(a)), Math.cos(rad(a))); return fill + (keyShare * Math.max(0, keyDir.dot(m))) / ks + (domeShare * domes.reduce((t, d) => t + Math.max(0, d.dot(m)), 0)) / samples / domeAvg; }));
  const gain = 1 / (1 + (level - 1) * 0.4); world.add(new THREE.AmbientLight("#fff", Math.PI * fill * gain));
  const rt = (o) => new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, ...o });
  const shot = rt({ depthBuffer: true, samples: 0, type: THREE.HalfFloatType }); let sum = rt(), next = rt();
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), pass = (frag, uniforms) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms, vertexShader: "in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "precision highp float;in vec2 uv;out vec4 o;" + frag }))); return s; };
  const mixU = { a: { value: null }, b: { value: null }, t: { value: 1 } }, mixer = pass("uniform sampler2D a,b;uniform float t;void main(){vec4 s=min(texture(b,uv),vec4(4.));o=mix(texture(a,uv),s,t);}", mixU);
  renderer.setClearColor(0x000000, 0);
  for (let i = 0; i < samples; i++) {
    const a = 2 * Math.PI * halton(i + 1, 5), r = Math.sqrt(halton(i + 1, 7)) * (spec.softness ?? 0.2);
    const u = V(0, 1, 0).cross(keyDir).normalize(), v = keyDir.clone().cross(u);
    const kd = keyDir.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r).normalize();
    key.position.copy(centre).addScaledVector(kd, R * 3); key.intensity = (gain * Math.PI * keyShare) / ks;
    dome.position.copy(centre).addScaledVector(domes[i], R * 3); dome.intensity = (gain * Math.PI * domeShare) / domeAvg;
    cam.setViewOffset(W, H, halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5, W, H);
    renderer.setRenderTarget(shot); renderer.clear(); renderer.render(world, cam);
    mixU.a.value = sum.texture; mixU.b.value = shot.texture; mixU.t.value = 1 / (i + 1);
    renderer.setRenderTarget(next); renderer.render(mixer, quadCam); [sum, next] = [next, sum];
    if (i % 8 === 7) await new Promise((r) => setTimeout(r));
  }
  renderer.setRenderTarget(null);
  // Linear light to sRGB. No grain is added, because it makes the PNG files five times larger.
  renderer.render(pass("uniform sampler2D a;void main(){vec4 c=texture(a,uv);vec3 l=c.a>0.?clamp(c.rgb/c.a,0.,1.):vec3(0.);vec3 s=mix(l*12.92,1.055*pow(l,vec3(1./2.4))-.055,step(.0031308,l));o=vec4(clamp(s,0.,1.),c.a);}", { a: { value: sum.texture } }), quadCam);
  [shot, sum, next].forEach((t) => t.dispose());
}

window.renderMockup = async (job) => {
  const spec = scenes[job.scene], images = {};
  await Promise.all(Object.entries(job.art).map(async ([s, src]) => (images[s] = await loadImage(src))));
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.autoClear = true;
  renderer.setPixelRatio(1); renderer.setSize(job.width, job.height);
  const k = new Kit(job, images, renderer); spec.build(k);
  const view = frame(k, spec); surroundings(k, spec, view);
  await expose(renderer, k, spec, view, job.samples);
  const blob = await new Promise((r) => renderer.domElement.toBlob(r, "image/png"));
  const url = await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
  renderer.dispose(); renderer.forceContextLoss(); return url.split(",")[1];
};
window.engineReady = true;
