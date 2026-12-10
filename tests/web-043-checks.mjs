// WEB-043 checks (Kinda Plugin block: taller, scenes ported from kinda-ecran). Usage:
//   node tests/web-043-checks.mjs [baseUrl] [outDir]
// 1 the #lilt block is at least one viewport high at 375x812, 768x1024, 1440x900 (no 960 px cap);
// 2 the sr list holds every scene's copy (grand, petit, liste) in loop order, the plugin second;
// 3 walking the loop with the pass button: at least five distinct kinda-ecran scene ids (data-ecran,
//   « a+b » when a scene chains two), the plugin scene second, a click on it moves on within 1 s;
// 4 contact sheets of every scene at 1440 and 375, taken mid-scene once its copy is up (outDir/sheet-<w>.png).
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4483";
const out = process.argv[3] || "design/web-043";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const safe = async (name, f) => { try { await f(); } catch (e) { ck(false, `${name}: ${String(e.message || e).split("\n")[0]}`); } };
const ecran = JSON.parse(fs.readFileSync("src/content/site.json", "utf8")).lilt.ecran;
const KINDA_ECRAN = ["apparition", "respiration", "trace", "tramage", "glitch", "bulles", "pixels", "licorne", "hyperespace", "motif", "tempo", "actus"];

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return { ctx, p };
};
const goEl = (p, sel) => p.evaluate((s) => { const y = scrollY + document.querySelector(s).getBoundingClientRect().top; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, sel);
const state = (p) => p.evaluate(() => { const s = document.querySelector("#lilt"); return { scene: s.dataset.scene || null, ecran: s.dataset.ecran || null }; });
const waitScene = async (p, pred, ms) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const s = await state(p); if (pred(s.scene)) return { ...s, ms: Date.now() - t0 }; await p.waitForTimeout(40); }
  return { ...(await state(p)), ms: Infinity };
};

// ---------- 1: height ----------
for (const [w, h] of [[375, 812], [768, 1024], [1440, 900]]) await safe(`${w} height`, async () => {
  const { ctx, p } = await open(w, h);
  const r = await p.evaluate(() => ({ h: document.querySelector("#lilt").getBoundingClientRect().height, vh: innerHeight }));
  ck(r.h >= r.vh - 0.5, `${w}x${h} #lilt at least one viewport (${Math.round(r.h)} >= ${r.vh})`);
  await ctx.close();
});

// ---------- 2, 3, 4 ----------
for (const [w, h, opts] of [[1440, 900, {}], [375, 812, { deviceScaleFactor: 2, hasTouch: true, isMobile: true }]]) await safe(`${w} loop`, async () => {
  const { ctx, p } = await open(w, h, opts);
  if (w === 1440) {
    const items = await p.evaluate(() => [...document.querySelectorAll("#lilt [data-lilt-liste] > li")].map((li) => li.textContent));
    // WEB-049: site.json's order; the logo slide has no copy, the plugin reads as its description
    const want = ecran.scenes.filter((s) => s.id === "plugin" || s.grand);
    const bad = [];
    want.forEach((s, i) => { if (s.id !== "plugin" && [s.grand, ...s.petit.split("\n")].some((t) => !items[i]?.includes(t))) bad.push(`${s.id} at ${i}`); });
    ck(items.length === want.length && bad.length === 0, `sr list: every scene's copy in loop order (${items.length} items) ${bad.join(" | ")}`);
  }
  await goEl(p, "#lilt");
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  const seen = [];
  let click = null;
  for (let k = 0; k < ecran.scenes.length; k++) {
    const s = await state(p);
    // mid-scene, once the copy is up (every scene has its copy swept in by 4 s and keeps it to its end)
    await p.waitForTimeout(s.scene === "plugin" ? 2200 : 4300);
    await p.locator("#lilt").screenshot({ path: path.join(out, `lilt-${w}-${k}-${s.scene}.png`) });
    seen.push(s);
    if (s.scene === "plugin") {
      const r = await p.evaluate(() => { const e = document.querySelector("#lilt"), o = e.getBoundingClientRect(), pr = JSON.parse(e.dataset.pluginRect || "null"); return pr && { x: o.left + pr.x + pr.w / 2, y: o.top + pr.y + pr.h / 2 }; });
      if (w === 375) await p.touchscreen.tap(r ? r.x : w / 2, r ? r.y : h / 2); else await p.mouse.click(r ? r.x : w / 2, r ? r.y : h / 2);
      click = await waitScene(p, (x) => x && x !== "plugin", 1000);
    } else {
      await p.locator("[data-lilt-passer]").click();
      await waitScene(p, (x) => x !== s.scene, 1500);
    }
  }
  const ids = new Set(seen.flatMap((s) => String(s.ecran || "").split("+")).filter((x) => KINDA_ECRAN.includes(x)));
  ck(ids.size >= 2, `${w} kinda-ecran scenes used (WEB-049: starfield + the Tracé, the rest is text): ${[...ids].join(", ")} (${ids.size} >= 2) — loop ${seen.map((s) => `${s.scene}[${s.ecran}]`).join(" > ")}`);
  const ip = ecran.scenes.findIndex((s) => s.id === "plugin"); // WEB-049: where site.json puts it (third)
  ck(seen[ip]?.scene === "plugin", `${w} plugin scene at ${ip + 1} (${seen.map((s) => s.scene).join(" > ")})`);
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

await b.close();
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
