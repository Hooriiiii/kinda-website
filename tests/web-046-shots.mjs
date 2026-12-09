// WEB-046: per-section screenshots at 1440 and 375, hero entrance frame strip, and the checks that go with
// the blocks rebuild. Usage: node tests/web-046-shots.mjs [baseUrl]   (default http://localhost:4447)
// Checks: no console/page errors, no request leaves localhost, no canvas/pixel element outside #lilt,
// at most three surlignage marks, reduced motion = nothing hidden, no-JS = nothing hidden.
import { createRequire } from "module";
import fs from "fs";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4447";
const out = "design/web-046";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const sections = [["hero", ".hero"], ["vision", "#vision"], ["trois-temps", "#ou-on-va"], ["kinda-plugin", "#lilt"], ["statement", ".statement"], ["principes", "#principes"], ["questions", "#questions"], ["contact", "#contact"], ["footer", ".footer"]];

const hidden = (p) => p.evaluate(() => [...document.querySelectorAll("h1,h2,h3,p,li,figure,a,button")].filter((e) => {
  if (e.closest("#lilt, .sr-only, .topbar-mobile, .faq-panel, [aria-hidden='true']")) return false;
  const s = getComputedStyle(e); const r = e.getBoundingClientRect();
  return r.height > 0 && (+s.opacity < 0.99 || s.visibility === "hidden");
}).map((e) => e.tagName + ":" + e.textContent.trim().slice(0, 30)));

for (const [w, h] of [[1440, 900], [375, 812]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [], ext = [];
  p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("request", (r) => { const u = new URL(r.url()); if (!["localhost", "127.0.0.1"].includes(u.hostname) && !u.protocol.startsWith("data")) ext.push(r.url()); });
  await p.goto(base + "/", { waitUntil: "networkidle" });
  if (w === 1440) {
    // hero entrance: frames from load
    await p.reload({ waitUntil: "domcontentloaded" });
    const t0 = Date.now(), frames = [];
    for (const t of [100, 350, 600, 900, 1300, 2000]) {
      await p.waitForTimeout(Math.max(0, t - (Date.now() - t0)));
      frames.push([t, (await p.screenshot({ type: "jpeg", quality: 80 })).toString("base64")]);
    }
    // one strip, 3 x 2, each frame labelled with its time since load
    const sp = await ctx.newPage();
    await sp.setViewportSize({ width: 1440, height: 640 });
    await sp.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(3,480px);font:14px sans-serif">${frames.map(([t, b64]) => `<figure style="margin:0;position:relative"><img src="data:image/jpeg;base64,${b64}" style="width:480px;height:300px;display:block"><figcaption style="position:absolute;left:6px;bottom:6px;background:#fff;padding:2px 6px">${t} ms</figcaption></figure>`).join("")}</body>`);
    await sp.screenshot({ path: `${out}/strip-hero-entrance.png` });
    await sp.close();
    await p.waitForTimeout(800);
  }
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 300) { await p.mouse.wheel(0, 300); await p.waitForTimeout(120); }
  await p.waitForTimeout(1200);
  for (const [name, sel] of sections) {
    const el = p.locator(sel).first();
    await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
    await el.screenshot({ path: `${out}/${w}-${name}.png` });
  }
  ck(errs.length === 0, `${w} no console/page errors ${errs.slice(0, 2).join(" | ")}`);
  ck(ext.length === 0, `${w} no request leaves localhost ${ext.slice(0, 3).join(" ")}`);
  const pix = await p.evaluate(() => [...document.querySelectorAll("canvas, [style*='pixelated'], [class*='pixel'], [class*='dither'], [class*='seam']")].filter((e) => !e.closest("#lilt")).map((e) => e.outerHTML.slice(0, 60)));
  ck(pix.length === 0, `${w} no canvas/pixel element outside #lilt ${pix.join(" | ")}`);
  const marks = await p.evaluate(() => new Set([...document.querySelectorAll("mark.surlignage")].map((m) => m.closest("h1,h2,h3,p")?.id || m.textContent)).size);
  ck(marks <= 3, `${w} surlignage marks <= 3 (${marks})`);
  const hid = await hidden(p);
  ck(hid.length === 0, `${w} after scroll nothing left hidden ${hid.slice(0, 4).join(" | ")}`);
  await ctx.close();
}
// reduced motion
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage(); await p.goto(base + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/1440-reduced-motion-hero.png` });
  const hid = await hidden(p);
  ck(hid.length === 0, `reduced motion: nothing hidden ${hid.slice(0, 4).join(" | ")}`);
  const split = await p.evaluate(() => document.querySelectorAll(".ln-mask, .ln").length);
  ck(split === 0, `reduced motion: no title split (${split})`);
  await ctx.close();
}
// no JS
{
  const ctx = await b.newContext({ viewport: { width: 375, height: 812 }, javaScriptEnabled: false });
  const p = await ctx.newPage(); await p.goto(base + "/", { waitUntil: "load" });
  await p.screenshot({ path: `${out}/375-nojs-full.png`, fullPage: true });
  const hid = await hidden(p);
  ck(hid.length === 0, `no-JS: nothing hidden ${hid.slice(0, 4).join(" | ")}`);
  await ctx.close();
}
await b.close();
console.log(fails ? `${fails} FAIL` : "all pass"); process.exit(fails ? 1 : 0);
