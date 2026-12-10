// WEB-047 checks (Kinda Plugin block: clean edges, starfield + living logo, no Actus / Motif). Usage:
//   node tests/web-047-checks.mjs [baseUrl] [outDir]
// 1 no seam: no [data-seam] / .lilt-seam element, a single canvas in #lilt (the LED screen);
// 2 walking the loop (pass button) at 1440 and 375: on every scene data-ecran names the hyperespace
//   starfield and none of actus, glitch, motif, tempo; the starfield is drawn and moving (lit LEDs in a
//   corner clear of the logo, the copy and the hint, different on two frames 200 ms apart);
// 3 the logo is lit in its rect (data-logo-rect) on every scene but the plugin; the plugin scene passes
//   on a click / tap within 1 s;
// 4 the starfield keeps moving through a scene change (corner lit and changing on every frame of the
//   change); the frame strip of that change goes to outDir/strip-1440.png;
// 5 reduced motion: a still frame (two shots 1 s apart identical), logo lit, data-ecran « affiche »;
// contact sheets of every scene (mid-scene, copy up) at 1440 and 375: outDir/sheet-<w>.png.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4487";
const out = process.argv[3] || "design/web-047";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const safe = async (name, f) => { try { await f(); } catch (e) { ck(false, `${name}: ${String(e.message || e).split("\n")[0]}`); } };
const ecran = JSON.parse(fs.readFileSync("src/content/site.json", "utf8")).lilt.ecran;
const BANNI = ["actus", "glitch", "motif", "tempo"];

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return { ctx, p };
};
const goEl = (p, sel) => p.evaluate((s) => { const y = scrollY + document.querySelector(s).getBoundingClientRect().top; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, sel);
const state = (p) => p.evaluate(() => { const s = document.querySelector("#lilt"), o = s.getBoundingClientRect(); return { scene: s.dataset.scene || null, ecran: s.dataset.ecran || null, logo: JSON.parse(s.dataset.logoRect || "null"), o: { x: o.left, y: o.top, w: o.width, h: o.height } }; });
const waitScene = async (p, pred, ms) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const s = await state(p); if (pred(s.scene)) return { ...s, ms: Date.now() - t0 }; await p.waitForTimeout(40); }
  return { ...(await state(p)), ms: Infinity };
};
// pixels of a clip: share brighter than `min`, and a fingerprint to compare frames
const shot = async (p, clip, min = 70) => {
  const buf = await p.screenshot({ clip });
  return p.evaluate(async ([b64, min]) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let n = 0, h = 0;
    for (let i = 0; i < d.length; i += 4) { const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; if (l > min) { n++; h = (h * 31 + i) >>> 0; } }
    return { lit: n / (d.length / 4), h };
  }, [buf.toString("base64"), min]);
};
// a strip clear of the logo, the copy and the hint (WEB-049: the stars now leave from the centre, a small
// corner can be empty for a frame): the left 15 % of the block, from 15 % to 85 % of its height
const corner = (o) => ({ x: o.x + 2, y: o.y + Math.round(o.h * 0.15), width: Math.round(o.w * 0.15), height: Math.round(o.h * 0.7) });
const stars = async (p, o) => { const a = await shot(p, corner(o)); await p.waitForTimeout(200); const c = await shot(p, corner(o)); return { a, b: c, ok: a.lit > 0.0005 && c.lit > 0.0005 && a.h !== c.h }; };

// ---------- 1: no seam ----------
await safe("seams", async () => {
  const { ctx, p } = await open(1440, 900);
  const r = await p.evaluate(() => { const s = document.querySelector("#lilt"); return { seams: s.querySelectorAll("[data-seam], .lilt-seam, .lilt-seam-canvas").length, canvases: s.querySelectorAll("canvas").length }; });
  ck(r.seams === 0 && r.canvases === 1, `no seam element or canvas (${r.seams} seam nodes, ${r.canvases} canvas)`);
  await ctx.close();
});

// ---------- 2, 3, 4 ----------
for (const [w, h, opts] of [[1440, 900, {}], [375, 812, { deviceScaleFactor: 2, hasTouch: true, isMobile: true }]]) await safe(`${w} loop`, async () => {
  const { ctx, p } = await open(w, h, opts);
  await goEl(p, "#lilt");
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  const seen = [];
  let click = null;
  for (let k = 0; k < ecran.scenes.length; k++) {
    const s0 = await state(p);
    await p.waitForTimeout(s0.scene === "plugin" ? 2200 : 4300);
    const s = await state(p);
    await p.locator("#lilt").screenshot({ path: path.join(out, `lilt-${w}-${k}-${s.scene}.png`) });
    const st = await stars(p, s.o);
    let logo = null;
    if (s.logo) logo = await shot(p, { x: s.o.x + s.logo.x, y: s.o.y + s.logo.y, width: Math.max(1, s.logo.w), height: Math.max(1, s.logo.h) }, 90);
    seen.push({ ...s, st, logo });
    if (s.scene === "plugin") {
      const r = await p.evaluate(() => { const e = document.querySelector("#lilt"), o = e.getBoundingClientRect(), pr = JSON.parse(e.dataset.pluginRect || "null"); return pr && { x: o.left + pr.x + pr.w / 2, y: o.top + pr.y + pr.h / 2 }; });
      if (w === 375) await p.touchscreen.tap(r ? r.x : w / 2, r ? r.y : h / 2); else await p.mouse.click(r ? r.x : w / 2, r ? r.y : h / 2);
      click = await waitScene(p, (x) => x && x !== "plugin", 1000);
    } else if (w === 1440 && k === 0) {
      // 4: a scene change, frame by frame
      await p.locator("[data-lilt-passer]").click();
      const frames = [];
      for (let f = 0; f < 8; f++) {
        const buf = await p.locator("#lilt").screenshot();
        const c = await shot(p, corner(s.o));
        frames.push({ buf, c });
        await p.waitForTimeout(60);
      }
      // a busy headless worker may show the same frame to two shots in a row: ask for 6 distinct of 8
      const distinct = new Set(frames.map((f) => f.c.h)).size;
      const moving = frames.every((f) => f.c.lit > 0.0005) && distinct >= 6;
      ck(moving, `${w} starfield keeps moving through a scene change (corner lit ${frames.map((f) => (100 * f.c.lit).toFixed(1)).join("/")} %, ${distinct} distinct frames of 8, >= 6)`);
      const html = `<body style="margin:0;background:#160610;display:grid;grid-template-columns:repeat(4,360px);gap:4px;padding:4px">${frames.map((f) => `<img style="width:360px" src="data:image/png;base64,${f.buf.toString("base64")}">`).join("")}</body>`;
      const sp = await (await b.newContext({ viewport: { width: 4 * 364 + 4, height: 300 } })).newPage();
      await sp.setContent(html); await sp.waitForTimeout(200);
      await sp.screenshot({ path: path.join(out, `strip-${w}.png`), fullPage: true });
      await waitScene(p, (x) => x !== s.scene, 1500);
    } else {
      await p.locator("[data-lilt-passer]").click();
      await waitScene(p, (x) => x !== s.scene, 1500);
    }
  }
  const ids = seen.map((s) => String(s.ecran || "").split("+"));
  ck(ids.every((x) => x.includes("hyperespace")) && ids.every((x) => !x.some((y) => BANNI.includes(y))), `${w} every scene on the hyperespace starfield, none of ${BANNI.join("/")}: ${seen.map((s) => `${s.scene}[${s.ecran}]`).join(" > ")}`);
  const noStars = seen.filter((s) => !s.st.ok);
  ck(noStars.length === 0, `${w} starfield drawn and moving on every scene (corner lit %: ${seen.map((s) => `${s.scene} ${(100 * s.st.a.lit).toFixed(1)}${s.st.ok ? "" : " NO"}`).join(", ")})`);
  // WEB-049: the logo is on the first slide only (the others are text or the plugin)
  const lg = seen.filter((s) => s.scene === "logo");
  ck(lg.length > 0 && lg.every((s) => s.logo && s.logo.lit > 0.08), `${w} logo lit in its rect on the logo slide (${lg.map((s) => (s.logo ? (100 * s.logo.lit).toFixed(0) + "%" : "no rect")).join(", ") || "not seen"})`);
  ck(!!click && click.ms <= 1000, `${w} ${w === 375 ? "tap" : "click"} on the plugin moves on within 1 s (${click ? `${click.scene} after ${click.ms} ms` : "no plugin"})`);
  // contact sheet
  const files = seen.map((s, k) => path.resolve(out, `lilt-${w}-${k}-${s.scene}.png`));
  const cols = w === 1440 ? 2 : 4, tw = w === 1440 ? 720 : 300;
  const html = `<body style="margin:0;background:#160610;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px;padding:8px;font:14px sans-serif;color:#FEDCEC">${files.map((f, k) => `<figure style="margin:0"><img style="width:${tw}px;display:block" src="data:image/png;base64,${fs.readFileSync(f).toString("base64")}"><figcaption>${k + 1}. ${seen[k].scene} · ${seen[k].ecran}</figcaption></figure>`).join("")}</body>`;
  const sp = await (await b.newContext({ viewport: { width: cols * (tw + 8) + 8, height: 400 } })).newPage();
  await sp.setContent(html);
  await sp.waitForTimeout(300);
  await sp.screenshot({ path: path.join(out, `sheet-${w}.png`), fullPage: true });
  await ctx.close();
});

// ---------- 5: reduced motion ----------
await safe("reduced motion", async () => {
  const { ctx, p } = await open(1440, 900, { reducedMotion: "reduce" });
  await goEl(p, "#lilt");
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  await p.waitForTimeout(400);
  const s = await state(p);
  const clip = { x: s.o.x, y: s.o.y, width: s.o.w, height: s.o.h };
  const a = await shot(p, clip); await p.waitForTimeout(1000); const c = await shot(p, clip);
  const logo = s.logo ? await shot(p, { x: s.o.x + s.logo.x, y: s.o.y + s.logo.y, width: s.logo.w, height: s.logo.h }, 90) : null;
  const st = await shot(p, corner(s.o));
  ck(s.ecran === "affiche" && a.h === c.h && !!logo && logo.lit > 0.08 && st.lit > 0.0005, `reduced motion: still frame (${s.ecran}, ${a.h === c.h ? "unchanged" : "changed"} after 1 s), logo ${logo ? (100 * logo.lit).toFixed(0) : "?"} %, stars ${(100 * st.lit).toFixed(1)} %`);
  await p.locator("#lilt").screenshot({ path: path.join(out, "lilt-1440-reduced.png") });
  await ctx.close();
});

await b.close();
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
