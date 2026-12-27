// Turns HTML into PNG with the Chrome or Chromium already on the machine. No npm install needed (Node 22+).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function findChrome() {
  const list = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"];
  for (const base of ["/opt/pw-browsers", path.join(os.homedir(), ".cache/ms-playwright")]) {
    if (!fs.existsSync(base)) continue;
    for (const d of fs.readdirSync(base)) for (const sub of ["chrome-linux/chrome", "chrome-linux64/chrome", "chrome-linux/headless_shell", "chrome-headless-shell-linux64/chrome-headless-shell"]) list.push(path.join(base, d, sub));
  }
  const hit = list.find((p) => p && fs.existsSync(p));
  if (!hit) throw new Error("No Chrome found. Install Chrome or Chromium (or run: npx playwright install chromium), or set CHROME_PATH.");
  return hit;
}

export async function openChrome() {
  if (typeof WebSocket === "undefined") throw new Error("Node 22 or newer is needed. This is " + process.version);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ctf-chrome-"));
  const args = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--force-color-profile=srgb", "--no-first-run", "--disable-background-networking", "--disable-component-update", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
  if (process.getuid?.() === 0) args.push("--no-sandbox"); // Chrome refuses to start as root otherwise
  const proc = spawn(findChrome(), [...args, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const url = await new Promise((ok, bad) => {
    let log = "";
    const t = setTimeout(() => bad(new Error("Chrome did not start:\n" + log)), 30000);
    proc.stderr.on("data", (d) => { log += d; const m = log.match(/DevTools listening on (ws:\S+)/); if (m) { clearTimeout(t); ok(m[1]); } });
    proc.on("exit", () => { clearTimeout(t); bad(new Error("Chrome stopped:\n" + log)); });
  });
  const ws = new WebSocket(url);
  await new Promise((ok, bad) => { ws.onopen = ok; ws.onerror = () => bad(new Error("Could not talk to Chrome")); });
  let id = 0; const wait = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); const w = wait.get(m.id); if (w) { wait.delete(m.id); m.error ? w.bad(new Error(m.error.message)) : w.ok(m.result); } };
  const raw = (method, params = {}, sessionId) => new Promise((ok, bad) => { wait.set(++id, { ok, bad }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  const { targetId } = await raw("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await raw("Target.attachToTarget", { targetId, flatten: true });
  const send = (m, p) => raw(m, p, sessionId);
  await send("Page.enable");

  async function load(html, W, H) {
    await send("Emulation.setDeviceMetricsOverride", { width: Math.round(W), height: Math.round(H), deviceScaleFactor: 1, mobile: false });
    const { frameTree } = await send("Page.getFrameTree");
    await send("Page.setDocumentContent", { frameId: frameTree.frame.id, html });
    await run("Promise.all([...document.images].map(i=>i.decode())).then(()=>Promise.all(['700 20px \"Anek Latin\"','600 20px \"Anek Telugu\"','400 20px Figtree'].map(f=>document.fonts.load(f,f.includes('Telugu')?'చ':'a')))).then(()=>document.fonts.ready).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))).then(()=>true)");
  }
  async function run(expression) {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  }
  return {
    load, run,
    async png(file, transparent = false) {
      await send("Emulation.setDefaultBackgroundColorOverride", transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, Buffer.from(data, "base64"));
    },
    /** Like png, but returns the picture instead of saving it. */
    async shot(transparent = false) {
      await send("Emulation.setDefaultBackgroundColorOverride", transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
      return Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64");
    },
    /** Opens an address and waits until the expression is true. */
    async open(url, ready) {
      await send("Page.navigate", { url });
      for (let i = 0; i < 400; i++) { if (await run(`location.href === ${JSON.stringify(url)} && (${ready})`).catch(() => false)) return; await new Promise((r) => setTimeout(r, 50)); }
      throw new Error("The 3D page did not start.");
    },
    async pdf(file, W, H) {
      const { data } = await send("Page.printToPDF", { printBackground: true, paperWidth: W / 96, paperHeight: H / 96, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
      fs.writeFileSync(file, Buffer.from(data, "base64"));
    },
    async close() {
      const gone = new Promise((r) => proc.on("exit", r));
      await raw("Browser.close").catch(() => {});
      await Promise.race([gone, new Promise((r) => setTimeout(r, 3000))]);
      proc.kill(); ws.close();
      try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); } catch {}
    },
  };
}
