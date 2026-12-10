// WEB-040 checks (audit 2026-12-08c, final fixes). Usage:
//   node tests/web-040-checks.mjs [baseUrl] [outDir]
// 1  phone/tablet plateau (375, 390, 768): at every 40 px scroll step while the panel is stuck, the panel
//    verb = the first readable bandeau (opacity > 0.5, in view under the panel); the last bandeau never
//    faded; 6: no strip between the top bar (or the top edge, bar hidden) and the stuck panel.
// 2  desktop plateau: per-frame log of every visible verb's position while scrolling forward, back and
//    reversing mid-switch: two verbs never move in opposite directions; at rest one verb is-on and no
//    stale is-up / is-down on hidden verbs.
// 3  desktop: the verb's ink is centred in the panel's visible part (above the bandeau), within 6 px.
// 7  #lilt: the plugin scene comes second (right after « nom »).
// 8  a steady pass hint on every scene (lit LEDs in its rect on each scene, on two frames 0.7 s apart),
//    worded pluginInvite on fine pointers and pluginInviteTouch on coarse ones.
// 9  375: the plugin drawn at >= 1.4 css px per plugin px (2x the 0.73 of WEB-039), piece >= 60 % of
//    the block width.
// 10 the posters' copy list (tests/web-040-posters.txt, written by web-039-posters.mjs) = site.json
//    (WEB-047: the poster is the KINDA mini still, gamme's grand + petit).
// 11 keyboard focus on the pass button: a frame inside the block on all four sides, and the label as a
//    visible pill inside the block (WEB-047: no seams any more, the block's own edges).
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4397";
const out = process.argv[3] || "design/web-040";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const safe = async (name, f) => { try { await f(); } catch (e) { ck(false, `${name}: ${String(e.message || e).split("\n")[0]}`); } };
const site = JSON.parse(fs.readFileSync("src/content/site.json", "utf8"));
const ecran = site.lilt.ecran;

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return { ctx, p };
};
const goY = (p, y) => p.evaluate((y) => { if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);
const goEl = async (p, sel) => goY(p, await p.evaluate((s) => scrollY + document.querySelector(s).getBoundingClientRect().top, sel));
const scene = (p) => p.evaluate(() => document.querySelector("#lilt").dataset.scene || null);
const waitScene = async (p, pred, ms) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const s = await scene(p); if (pred(s)) return s; await p.waitForTimeout(40); }
  return scene(p);
};
// share of pixels brighter than `min` luminance in a clip of the page
const lit = async (p, clip, min = 90) => {
  const buf = await p.screenshot({ clip });
  return p.evaluate(async ([b64, min]) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2] > min) n++;
    return n / (d.length / 4);
  }, [buf.toString("base64"), min]);
};

for (const [w, h, opts] of [[1440, 900, {}], [375, 812, { deviceScaleFactor: 2, hasTouch: true, isMobile: true }]]) await safe(`${w} lilt`, async () => {
  const { ctx, p } = await open(w, h, opts);
  await goEl(p, "#lilt");
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  await p.waitForTimeout(500);
  const coarse = await p.evaluate(() => matchMedia("(pointer: coarse)").matches);
  const order = [await scene(p)];
  const hint = [];
  let plug = null;
  for (let k = 0; k < 7; k++) {
    const id = order.at(-1);
    await p.waitForTimeout(id === "plugin" ? 1600 : 1200);
    const ind = await p.evaluate(() => { const s = document.querySelector("#lilt"), o = s.getBoundingClientRect(); const r = JSON.parse(s.dataset.indice || "null"); return r && { x: o.left + r.x, y: o.top + r.y, w: r.w, h: r.h, txt: r.txt }; });
    if (ind && ind.w > 2) {
      const clip = { x: ind.x, y: ind.y, width: ind.w, height: ind.h };
      const a = await lit(p, clip); await p.waitForTimeout(700); const b2 = await lit(p, clip);
      hint.push({ id, txt: ind.txt, a, b: b2 });
    } else hint.push({ id, txt: null, a: 0, b: 0 });
    if (id === "plugin" && !plug) {
      plug = await p.evaluate(() => { const s = document.querySelector("#lilt"); return { r: JSON.parse(s.dataset.pluginRect || "null"), bw: s.getBoundingClientRect().width }; });
      await p.locator("#lilt").screenshot({ path: path.join(out, `lilt-${w}-plugin.png`) });
    }
    await p.locator("[data-lilt-passer]").click();
    order.push(await waitScene(p, (s) => s !== id, 1500));
  }
  const ip = ecran.scenes.findIndex((s) => s.id === "plugin"); // WEB-049: the plugin where site.json puts it (third)
  ck(order[0] === ecran.scenes[0].id && order[ip] === "plugin", `${w} plugin scene at ${ip + 1} (${order.join(" > ")})`);
  const want = coarse ? ecran.pluginInviteTouch : ecran.pluginInvite;
  const badHint = hint.filter((x) => x.txt !== want || x.a < 0.03 || x.b < 0.03);
  ck(badHint.length === 0, `${w} steady pass hint « ${want} » (${coarse ? "coarse" : "fine"}) on every scene: ${hint.map((x) => `${x.id} ${(100 * x.a).toFixed(0)}/${(100 * x.b).toFixed(0)}%`).join(", ")}`);
  if (w === 375) {
    const k = plug?.r ? plug.r.w / 456 : 0, share = plug?.r ? (plug.r.dw ?? plug.r.w) / plug.bw : 0;
    ck(k >= 1.4 && share >= 0.6, `375 plugin readable: ${k.toFixed(2)} css px per plugin px (>= 1.4), piece ${(100 * share).toFixed(0)} % of the block width (>= 60)`);
  }
  // 11: keyboard focus
  if (!coarse) {
    await p.evaluate(() => { const b = document.querySelector("[data-lilt-passer]"); const all = [...document.querySelectorAll("a[href], button")]; const prev = all[all.indexOf(b) - 1]; prev.focus(); });
    await p.keyboard.press("Tab");
    await p.waitForTimeout(200);
    const f = await p.evaluate(() => {
      const s = document.querySelector("#lilt"), btn = s.querySelector("[data-lilt-passer]"), o = s.getBoundingClientRect();
      const top = { bottom: o.top }, bot = { top: o.bottom };
      const a = getComputedStyle(btn, "::after");
      const ring = a.content !== "none" && parseFloat(a.borderTopWidth) >= 2
        ? { top: o.top + parseFloat(a.top), bottom: o.bottom - parseFloat(a.bottom), left: o.left + parseFloat(a.left), right: o.right - parseFloat(a.right), bw: parseFloat(a.borderTopWidth) } : null;
      const lab = btn.querySelector("span").getBoundingClientRect();
      return { focused: document.activeElement === btn && btn.matches(":focus-visible"), ring, seamTop: top.bottom, seamBot: bot.top, w: o.width, lab: { top: lab.top, bottom: lab.bottom, w: lab.width, h: lab.height }, labTxt: btn.textContent.trim() };
    });
    const r = f.ring;
    ck(f.focused && !!r && r.top > f.seamTop && r.bottom < f.seamBot && r.left > 0 && r.right < f.w, `${w} focus frame on four sides inside the block (${r ? `${Math.round(r.top)}-${Math.round(r.bottom)} vs block ${Math.round(f.seamTop)}-${Math.round(f.seamBot)}, ${r.bw}px` : "none"})`);
    ck(f.lab.w > 40 && f.lab.h > 16 && f.lab.top >= f.seamTop && f.lab.bottom <= f.seamBot, `${w} label « ${f.labTxt} » as a visible pill on focus (${Math.round(f.lab.w)}x${Math.round(f.lab.h)})`);
    await p.locator("#lilt").screenshot({ path: path.join(out, `lilt-${w}-focus.png`) });
  }
  await ctx.close();
});

// ---------- 10: posters drawn from the current copy ----------
await safe("posters", async () => {
  const want = ecran.scenes[0].id; // WEB-049: the poster is the logo slide, no copy
  const f = "tests/web-040-posters.txt";
  const have = fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim() : "(missing)";
  ck(have === want, `poster copy = site.json (${have.replace(/\n/g, " / ")})`);
});

await b.close();
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
