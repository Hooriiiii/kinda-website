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
// 10 the posters' copy list (tests/web-040-posters.txt, written by web-039-posters.mjs) = site.json.
// 11 keyboard focus on the pass button: a frame inside the block, clear of both seams, and the label as
//    a visible pill clear of the seams.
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

// ---------- 1, 6: phone / tablet plateau ----------
for (const [w, h] of [[375, 812], [390, 844], [768, 1024]]) await safe(`${w} plateau`, async () => {
  const { ctx, p } = await open(w, h);
  const span = await p.evaluate(() => { const r = document.querySelector("#branches").getBoundingClientRect(); return { a: scrollY + r.top, z: scrollY + r.bottom }; });
  const bad = [], faded = [];
  let steps = 0, shot = false;
  for (let y = span.a; y < span.z; y += 40) {
    await goY(p, y);
    await p.waitForTimeout(60);
    const s = await p.evaluate(() => {
      const root = document.querySelector("#branches"), mast = root.querySelector("[data-mast]").getBoundingClientRect();
      const bar = document.querySelector("[data-topbar]").getBoundingClientRect();
      const tiers = [...root.querySelectorAll("[data-branch]")];
      // stuck: the panel held at (or above) the top bar's slot while bandeaux still pass under it
      const barH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h"));
      const stuck = mast.top <= barH + 1 && mast.top >= -1 && tiers.at(-1).getBoundingClientRect().bottom > mast.bottom + 24;
      const op = tiers.map((t) => parseFloat(getComputedStyle(t).opacity));
      const readable = tiers.findIndex((t, k) => { const r = t.getBoundingClientRect(); return op[k] > 0.5 && r.bottom > mast.bottom + 24 && r.top < innerHeight; });
      const lastIn = tiers.at(-1).getBoundingClientRect();
      return { stuck, index: Number(root.querySelector("[data-ecran]").dataset.index), readable, lastOp: op.at(-1), lastVisible: lastIn.bottom > mast.bottom && lastIn.top < innerHeight };
    });
    if (s.lastVisible && s.lastOp < 1) faded.push(`y+${Math.round(y - span.a)}: ${s.lastOp}`);
    if (!s.stuck) continue;
    steps++;
    if (s.index !== s.readable) bad.push(`y+${Math.round(y - span.a)}: panel ${s.index}, readable ${s.readable}`);
    if (w === 375 && !shot && s.index === 2) { shot = true; await p.waitForTimeout(600); await p.screenshot({ path: path.join(out, "plateau-375-mid.png") }); }
  }
  ck(steps > 10 && bad.length === 0, `${w} panel verb = first readable bandeau at ${steps - bad.length}/${steps} steps ${bad.slice(0, 4).join(" | ")}`);
  ck(faded.length === 0, `${w} last bandeau never left faded ${faded.slice(0, 3).join(" | ")}`);
  // 6: scroll down (the bar slides away), then measure the gap above the stuck panel
  const mid = await p.evaluate(() => { const c = document.getElementById("branch-2"); return scrollY + c.getBoundingClientRect().top - 300; });
  for (let k = 0; k < 6; k++) { await p.mouse.wheel(0, 60); await p.waitForTimeout(30); }
  await goY(p, mid);
  for (let k = 0; k < 4; k++) { await p.mouse.wheel(0, 40); await p.waitForTimeout(40); }
  await p.waitForTimeout(900);
  const g = await p.evaluate(() => {
    const m = document.querySelector("#branches [data-mast]").getBoundingClientRect(), bar = document.querySelector("[data-topbar]").getBoundingClientRect();
    return { mast: m.top, bar: bar.bottom };
  });
  ck(g.bar <= 1 && Math.abs(g.mast - Math.max(0, g.bar)) <= 1, `${w} no strip above the stuck panel, bar hidden (bar bottom ${Math.round(g.bar)}, panel top ${Math.round(g.mast)})`);
  await ctx.close();
});

// ---------- 2, 3: desktop plateau ----------
await safe("1440 plateau", async () => {
  const { ctx, p } = await open(1440, 900);
  const sliceY = (i) => p.evaluate((i) => {
    const wrap = document.querySelector("#branches [data-plateau]"); const r = wrap.getBoundingClientRect();
    return scrollY + r.top + ((i + 0.5) / 5) * Math.max(wrap.offsetHeight - innerHeight, 1);
  }, i);
  const ys = []; for (let i = 0; i < 5; i++) ys.push(await sliceY(i));
  await goY(p, ys[0]);
  await p.waitForTimeout(600);
  // 3: ink centre of each verb vs the centre of the panel's visible part
  const offs = [];
  for (let i = 0; i < 5; i++) {
    await goY(p, ys[i]);
    await p.waitForTimeout(900);
    const r = await p.evaluate(() => {
      const e = document.querySelector("#branches [data-ecran]"), er = e.getBoundingClientRect(), cs = getComputedStyle(e);
      const bt = parseFloat(cs.borderTopWidth), bl = parseFloat(cs.borderLeftWidth);
      const tiers = document.querySelector("#branches [data-tiers]").getBoundingClientRect();
      return { x: er.left + bl, y: er.top + bt, w: e.clientWidth, h: Math.min(e.clientHeight, tiers.top - er.top - bt) };
    });
    const buf = await p.screenshot({ clip: { x: r.x, y: r.y, width: r.w, height: r.h } });
    const rows = await p.evaluate(async (b64) => {
      const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
      const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
      const x = c.getContext("2d"); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      // rows of capital ink: accents (É, Ê) carry a few pixels per row and are left out of the optical centre
      const ink = [];
      for (let y = 0; y < c.height; y++) {
        let n = 0;
        for (let xx = 0; xx < c.width; xx++) { const j = (y * c.width + xx) * 4; if (0.2126 * d[j] + 0.7152 * d[j + 1] + 0.0722 * d[j + 2] < 110) n++; }
        ink.push(n);
      }
      // runs of inked rows; a run under a third of the tallest one is an accent (É, Ê), not a line
      const runs = [];
      ink.forEach((n, y) => { if (n > 2) { const r = runs.at(-1); if (r && r.b === y - 1) r.b = y; else runs.push({ a: y, b: y }); } });
      const tall = Math.max(...runs.map((r) => r.b - r.a));
      const lines = runs.filter((r) => r.b - r.a >= tall / 3);
      const top = lines[0].a, bot = lines.at(-1).b;
      return { top, bot, h: c.height };
    }, buf.toString("base64"));
    offs.push(Math.round((rows.top + rows.bot) / 2 - rows.h / 2));
    if (i === 3) await p.screenshot({ path: path.join(out, "plateau-1440.png") });
  }
  ck(offs.every((o) => Math.abs(o) <= 6), `1440 verb ink centred in the visible panel (offsets ${offs.join(", ")} px, <= 6)`);

  // 2: per-frame log
  await goY(p, ys[0]);
  await p.waitForTimeout(800);
  await p.evaluate(() => {
    window.__log = [];
    const mots = [...document.querySelectorAll("#branches [data-mot]")], e = document.querySelector("#branches [data-ecran]");
    const f = () => {
      const er = e.getBoundingClientRect();
      window.__log.push(mots.map((m) => { const r = m.getBoundingClientRect(); return getComputedStyle(m).visibility === "hidden" ? null : Math.round((r.top - er.top) * 10) / 10; }));
      window.__raf = requestAnimationFrame(f);
    };
    f();
  });
  const path_ = [1, 2, 3, 4, 3, 2, 1, 0, 2, 1, 3, 2];
  for (const i of path_) { await goY(p, ys[i]); await p.waitForTimeout(i === 2 && path_.indexOf(i) > 6 ? 120 : 700); }
  // reversal in the middle of a switch
  await goY(p, ys[3]); await p.waitForTimeout(250); await goY(p, ys[2]); await p.waitForTimeout(150); await goY(p, ys[3]); await p.waitForTimeout(900);
  const log = await p.evaluate(() => { cancelAnimationFrame(window.__raf); return window.__log; });
  const opposite = [];
  for (let k = 1; k < log.length; k++) {
    const d = log[k].map((v, j) => (v === null || log[k - 1][j] === null ? 0 : v - log[k - 1][j]));
    if (d.some((x) => x > 0.5) && d.some((x) => x < -0.5)) opposite.push(`frame ${k}: ${d.map((x) => x.toFixed(0)).join("/")}`);
  }
  fs.writeFileSync(path.join(out, "plateau-1440-frames.json"), JSON.stringify(log));
  ck(log.length > 100 && opposite.length === 0, `1440 no two verbs moving in opposite directions (${log.length} frames, ${opposite.length} bad) ${opposite.slice(0, 3).join(" | ")}`);
  const rest = await p.evaluate(() => [...document.querySelectorAll("#branches [data-mot]")].map((m) => m.className.replace("plateau-mot--demain", "").replace("plateau-mot", "").trim()));
  const stale = rest.filter((c, k) => k !== 3 && /is-(up|down|on)/.test(c) && !/is-(up|down)$/.test(c));
  ck(rest[3].includes("is-on") && rest.filter((c) => c.includes("is-on")).length === 1 && rest.filter((c) => /is-(up|down)/.test(c)).length <= 1 && stale.length === 0, `1440 at rest one verb on, no stale slide class (${rest.map((c) => c || "-").join(" | ")})`);
  await ctx.close();
});

// ---------- 7, 8, 9, 11: #lilt ----------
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
  ck(order[0] === "nom" && order[1] === "plugin", `${w} plugin scene second (${order.join(" > ")})`);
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
      const top = s.querySelector("[data-seam='top']").getBoundingClientRect(), bot = s.querySelector("[data-seam='bottom']").getBoundingClientRect();
      const a = getComputedStyle(btn, "::after");
      const ring = a.content !== "none" && parseFloat(a.borderTopWidth) >= 2
        ? { top: o.top + parseFloat(a.top), bottom: o.bottom - parseFloat(a.bottom), left: o.left + parseFloat(a.left), right: o.right - parseFloat(a.right), bw: parseFloat(a.borderTopWidth) } : null;
      const lab = btn.querySelector("span").getBoundingClientRect();
      return { focused: document.activeElement === btn && btn.matches(":focus-visible"), ring, seamTop: top.bottom, seamBot: bot.top, w: o.width, lab: { top: lab.top, bottom: lab.bottom, w: lab.width, h: lab.height }, labTxt: btn.textContent.trim() };
    });
    const r = f.ring;
    ck(f.focused && !!r && r.top >= f.seamTop && r.bottom <= f.seamBot && r.left > 0 && r.right < f.w, `${w} focus frame on four sides clear of the seams (${r ? `${Math.round(r.top)}-${Math.round(r.bottom)} vs seams ${Math.round(f.seamTop)}-${Math.round(f.seamBot)}, ${r.bw}px` : "none"})`);
    ck(f.lab.w > 40 && f.lab.h > 16 && f.lab.top >= f.seamTop && f.lab.bottom <= f.seamBot, `${w} label « ${f.labTxt} » as a visible pill on focus (${Math.round(f.lab.w)}x${Math.round(f.lab.h)})`);
    await p.locator("#lilt").screenshot({ path: path.join(out, `lilt-${w}-focus.png`) });
  }
  await ctx.close();
});

// ---------- 10: posters drawn from the current copy ----------
await safe("posters", async () => {
  const a = ecran.scenes.find((s) => s.id === "nom"), g = ecran.scenes.find((s) => s.id === "gamme");
  const want = [a.grand, a.petit, g.grand, g.petit].join("\n");
  const f = "tests/web-040-posters.txt";
  const have = fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim() : "(missing)";
  ck(have === want, `poster copy = site.json (${have.replace(/\n/g, " / ")})`);
});

await b.close();
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
