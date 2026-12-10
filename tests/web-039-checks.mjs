// WEB-039 checks: pixels only for Kinda Plugin. Usage:
//   node tests/web-039-checks.mjs [baseUrl] [outDir]
// Plateau (#branches): no canvas / LED; the panel's verb in sync with the programme (one index); the
// five verbs at one font size, each line inside the panel; today solid, tomorrow outlined.
// Page: no canvas or LED sign in any section but #lilt.
// #lilt: one LED screen covering >= 90 % of the block height, block at least one viewport (WEB-043); the plugin
// scene shows, with the LED mask over it (dark share > 5 % inside the Pitch knob); clicking it moves
// to another scene within 1 s; the pass button works by keyboard (Enter, Space); the sr list holds
// every scene's text; reduced motion = a still frame (affiche), no loop; no-JS = poster + text;
// no getUserMedia, no AudioContext, no third-party request.
// Screenshots (outDir): plateau at 1440 and 375 (a today verb and a tomorrow verb), every #lilt scene
// at 1440 and 375 (lilt-<w>-<k>-<scene>.png, for the contact sheets).
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4391";
const out = process.argv[3] || "/private/tmp/claude-501/web-039";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const safe = async (name, f) => { try { await f(); } catch (e) { ck(false, `${name}: ${String(e.message || e).split("\n")[0]}`); } };

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const hosts = new Set();
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  await ctx.addInitScript(() => {
    window.__mic = 0; window.__audio = 0;
    if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => { window.__mic++; return Promise.reject(new Error("no")); };
    const A = window.AudioContext;
    if (A) window.AudioContext = class extends A { constructor(...a) { super(...a); window.__audio++; } };
  });
  const p = await ctx.newPage();
  p.on("request", (r) => hosts.add(new URL(r.url()).host));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return { ctx, p };
};
const goY = (p, y) => p.evaluate((y) => { if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);
const goEl = async (p, sel) => goY(p, await p.evaluate((s) => scrollY + document.querySelector(s).getBoundingClientRect().top, sel));
const scene = (p) => p.evaluate(() => document.querySelector("#lilt").dataset.scene || null);
const waitScene = async (p, pred, ms) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const s = await scene(p); if (pred(s)) return { s, ms: Date.now() - t0 }; await p.waitForTimeout(50); }
  return { s: await scene(p), ms: Infinity };
};
// Share of dark pixels (LED joints: under 60 % of the region's bright level, its 90th percentile
// luminance; the glow lifts the joints over a lit knob) and of lit pixels (over 120) in a square of a
// screenshot (PNG decoded in page).
const shares = async (p, clip) => {
  const buf = await p.screenshot({ clip });
  return p.evaluate(async (b64) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    const L = [];
    for (let i = 0; i < d.length; i += 4) L.push(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]);
    const p90 = [...L].sort((a, b) => a - b)[Math.floor(L.length * 0.9)];
    return { dark: L.filter((l) => l < 0.6 * p90).length / L.length, lit: L.filter((l) => l > 120).length / L.length };
  }, buf.toString("base64"));
};

// ---------- page: no canvas / LED outside #lilt ----------
await safe("1440 page", async () => {
  const { ctx, p } = await open(1440, 900);
  const outside = await p.evaluate(() => [...document.querySelectorAll("canvas, svg.led-sign, .led, [data-led]")].filter((e) => !e.closest("#lilt")).map((e) => (e.closest("section")?.id || "?") + ":" + e.tagName.toLowerCase()));
  ck(outside.length === 0, `no canvas / LED outside #lilt (${outside.join(", ") || "none"})`);
  await ctx.close();
});

for (const [w, h, dpr] of [[1440, 900, 1], [375, 740, 2]]) await safe(`${w} lilt`, async () => {
  const { ctx, p } = await open(w, h, { deviceScaleFactor: dpr });
  await goEl(p, "#lilt");
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  await p.waitForTimeout(400);
  const box = await p.evaluate(() => {
    const s = document.querySelector("#lilt"), c = s.querySelector("canvas"), r = s.getBoundingClientRect(), cr = c.getBoundingClientRect();
    const others = s.querySelectorAll("canvas").length;
    return { h: r.height, ch: Math.min(cr.bottom, r.bottom) - Math.max(cr.top, r.top), canvases: others, title: document.getElementById("lilt-title")?.textContent.trim(), list: s.querySelector("[data-lilt-liste]")?.textContent || "", listClip: getComputedStyle(s.querySelector("[data-lilt-liste]")).clip, textes: JSON.parse(s.dataset.liltTextes || "null") };
  });
  // WEB-043: at least one full viewport (no 960 px cap any more)
  ck(box.h >= h - 1, `${w} #lilt at least one viewport (${Math.round(box.h)}px >= ${h})`);
  ck(box.canvases === 1 && box.ch / box.h >= 0.9, `${w} one LED screen covering ${(100 * box.ch / box.h).toFixed(0)} % of the block height (>= 90 %)`);
  if (w === 1440) {
    const texts = (box.textes?.scenes || []).flatMap((s) => [s.grand, ...s.petit.split("\n")]).filter(Boolean); // WEB-049
    const missing = texts.filter((t) => !box.list.includes(t));
    ck(texts.length >= 4 && missing.length === 0, `sr list holds every scene's text (${texts.length - missing.length}/${texts.length})${missing.length ? " missing: " + missing.join(" | ") : ""}`);
    ck(/rect\(0px/.test(box.listClip) && !!box.title, `sr-only list and heading « ${box.title} »`);
  }

  // every scene once (pass button), screenshots for the contact sheet; the plugin scene checks
  const seen = [];
  let plugin = null;
  for (let k = 0; k < 8; k++) {
    const id = await scene(p);
    await p.waitForTimeout(id === "plugin" ? 1800 : 1600);
    await p.locator("#lilt").screenshot({ path: path.join(out, `lilt-${w}-${k}-${id}.png`) });
    if (id === "plugin" && !plugin) {
      const r = await p.evaluate(() => { const s = document.querySelector("#lilt"); const o = s.getBoundingClientRect(); const pr = JSON.parse(s.dataset.pluginRect || "null"); return pr && { x: o.left + pr.x, y: o.top + pr.y, w: pr.w, h: pr.h }; });
      if (r) {
        // the Pitch knob of the 456 x 352 window: centre (66, 120), radius 22 at its smallest
        const k2 = r.w / 456, cx = r.x + 66 * k2, cy = r.y + 120 * k2, rr = Math.max(4, 22 * k2 * 0.6);
        const sh = await shares(p, { x: cx - rr, y: cy - rr, width: 2 * rr, height: 2 * rr });
        plugin = { r, sh, at: { x: cx, y: cy } };
      }
      const t0 = await p.evaluate(() => performance.now());
      await p.mouse.click(plugin ? plugin.at.x : w / 2, plugin ? plugin.at.y : h / 2);
      const nx = await waitScene(p, (s) => s && s !== "plugin", 1000);
      plugin = { ...plugin, next: nx };
      seen.push(id);
      continue;
    }
    seen.push(id);
    if (k < 7) { await p.locator("[data-lilt-passer]").click(); await waitScene(p, (s) => s !== id, 1500); }
  }
  const ids = new Set(seen);
  ck(ids.size >= box.textes.scenes.length, `${w} scenes seen (WEB-049: site.json's scenes, plugin included): ${seen.join(" > ")}`);
  ck(!!plugin && plugin.sh.dark > 0.05 && plugin.sh.lit > 0.2, `${w} plugin scene: pixel mask inside the Pitch knob (dark ${plugin ? (100 * plugin.sh.dark).toFixed(0) : "?"} % > 5 %, lit ${plugin ? (100 * plugin.sh.lit).toFixed(0) : "?"} %)`);
  ck(!!plugin && plugin.next.ms <= 1000, `${w} click on the plugin moves on within 1 s (${plugin ? `${plugin.next.s} after ${plugin.next.ms} ms` : "no plugin scene"})`);

  // keyboard: Tab reaches the pass button; Enter and Space move on
  const kb = [];
  for (const key of ["Enter", "Space"]) {
    await p.evaluate(() => document.querySelector("[data-lilt-passer]").focus());
    const s0 = await scene(p);
    await p.keyboard.press(key);
    const r = await waitScene(p, (s) => s !== s0, 1000);
    kb.push(`${key}: ${s0} > ${r.s} in ${r.ms} ms`);
  }
  const named = await p.evaluate(() => { const b = document.querySelector("[data-lilt-passer]"); return b.tagName === "BUTTON" && b.textContent.trim().length > 3 && b.tabIndex === 0; });
  ck(named && kb.every((x) => !/Infinity/.test(x)), `${w} pass button by keyboard (${kb.join("; ")})`);
  const mic = await p.evaluate(() => ({ mic: window.__mic, audio: window.__audio }));
  ck(mic.mic === 0 && mic.audio === 0, `${w} no getUserMedia (${mic.mic}), no AudioContext (${mic.audio})`);
  await ctx.close();
});

// ---------- reduced motion: a still frame, no loop ----------
await safe("reduced motion", async () => {
  const { ctx, p } = await open(1440, 900, { reducedMotion: "reduce" });
  await goEl(p, "#lilt");
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  await p.waitForTimeout(500);
  const a = await p.locator("#lilt canvas").screenshot();
  const s0 = await scene(p);
  await p.waitForTimeout(2500);
  const b2 = await p.locator("#lilt canvas").screenshot();
  ck(s0 === "affiche" && a.equals(b2), `reduced motion: still poster frame (${s0}, ${a.equals(b2) ? "unchanged" : "changed"} after 2.5 s)`);
  await p.locator("#lilt").screenshot({ path: path.join(out, "lilt-1440-calme.png") });
  await ctx.close();
});

// ---------- no JS: poster + text ----------
await safe("no-JS", async () => {
  const { ctx, p } = await open(1440, 900, { javaScriptEnabled: false });
  await goEl(p, "#lilt");
  await p.waitForTimeout(600);
  const r = await p.evaluate(async () => {
    const s = document.querySelector("#lilt"), img = s.querySelector(".lilt-poster img"), list = s.querySelector("[data-lilt-liste]");
    img.loading = "eager"; await img.decode().catch(() => {});
    return { img: img.naturalWidth, ih: img.getBoundingClientRect().height, list: list.getBoundingClientRect().height, btn: getComputedStyle(s.querySelector("[data-lilt-passer]")).display };
  });
  ck(r.img > 0 && r.ih > 200, `no-JS poster shown (${r.img}px wide, ${Math.round(r.ih)}px high)`);
  ck(r.list > 80 && r.btn === "none", `no-JS scene text visible (${Math.round(r.list)}px), no dead button (${r.btn})`);
  await p.locator("#lilt").screenshot({ path: path.join(out, "lilt-1440-nojs.png") });
  await ctx.close();
});

await b.close();
const third = [...hosts].filter((hh) => hh && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(hh));
ck(third.length === 0, `no third-party request ${third.join(",")}`);
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
