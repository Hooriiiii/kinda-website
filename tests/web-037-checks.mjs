// WEB-037 checks on « Cinq murs, une branche pour chacun » (#branches). Usage:
//   node tests/web-037-checks.mjs [baseUrl] [outDir]
// The three faults Théo saw on the old block, plus what direction B « Le plateau » must hold:
//  (1) sync: after a scroll, a programme click or a keyboard focus, the active name (aria-current),
//      the visible card / lower-third and the LED screen show the same branch (one index);
//  (2) ghost text: during a switch (also a fast 4 -> 3 -> 2 scroll), never two cards readable at once;
//  (3) empty area: at 1440 x 900, pinned, no empty band taller than 96 px across the stage;
//  plus: the verb panel (WEB-039: was an LED screen) shows the active verb, no canvas; étoile not
//  clipped and off the panel;
//  phone: the screen sticks under the top bar while the lower-thirds scroll, and follows them;
//  reduced motion: instant swap, still in sync; no-JS: every branch readable; no third-party request.
// Generic markup contract (old and new): #branches holds the scroll wrapper (style --n), buttons with
// aria-controls="branch-i", cards with id="branch-i"; the panel is [data-ecran] (data-index), its verbs
// [data-mot] (the shown one .is-on).
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4324";
const out = process.argv[3] || "/private/tmp/claude-501/web-037";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };

// In-page helpers, injected once per page.
const HELPERS = () => {
  const root = document.querySelector("#branches");
  const wrap = root.querySelector('[style*="--n"]');
  const btns = [...root.querySelectorAll('button[aria-controls^="branch-"]')];
  const cards = btns.map((b) => document.getElementById(b.getAttribute("aria-controls")));
  const amount = (el) => {
    let a = 1;
    for (let e = el; e && e !== root; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.display === "none") return 0;
      a *= parseFloat(s.opacity);
      if (e === el && s.visibility === "hidden") return 0;
      const m = s.clipPath.match(/inset\(([^)]*)\)/);
      if (m) {
        const v = m[1].split(/\s+/).map((x) => (x.endsWith("%") ? parseFloat(x) / 100 : null));
        const [t, r = t, bo = t, l = r] = v;
        if (r !== null && l !== null) a *= Math.max(0, 1 - r - l);
        if (t !== null && bo !== null) a *= Math.max(0, 1 - t - bo);
      }
    }
    const r = el.getBoundingClientRect();
    return r.width > 2 && r.height > 2 ? a : 0;
  };
  window.__b = {
    n: btns.length,
    state() {
      const active = btns.findIndex((b) => b.getAttribute("aria-current") === "true");
      const vis = cards.map((c, i) => [i, c ? amount(c) : 0]).filter(([, a]) => a > 0.02);
      const scr = root.querySelector("[data-ecran]");
      return { active, vis, screen: scr ? Number(scr.dataset.index) : null };
    },
    sliceY(i) {
      const r = wrap.getBoundingClientRect();
      const total = Math.max(wrap.offsetHeight - innerHeight, 1);
      return scrollY + r.top + ((i + 0.5) / btns.length) * total;
    },
    go(y) {
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    },
  };
};
const state = (p) => p.evaluate(() => window.__b.state());
const syncOk = (s) => s.active >= 0 && s.vis.length === 1 && s.vis[0][0] === s.active && (s.screen === null || s.screen === s.active);
const fmt = (s) => `name ${s.active}, cards ${s.vis.map(([i, a]) => `${i}@${a.toFixed(2)}`).join("+") || "none"}, screen ${s.screen}`;

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const hosts = new Set();
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  const p = await ctx.newPage();
  p.on("request", (r) => hosts.add(new URL(r.url()).host));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  if (opts.javaScriptEnabled !== false) await p.evaluate(HELPERS);
  return { ctx, p };
};

// ---------- desktop 1440 x 900 ----------
{
  const { ctx, p } = await open(1440, 900);
  const n = await p.evaluate(() => window.__b.n);
  ck(n === 5, `1440 five programme buttons (${n})`);
  // (1) sync after scrolling to each slice
  let bad = [];
  for (let i = 0; i < n; i++) {
    await p.evaluate((i) => window.__b.go(window.__b.sliceY(i)), i);
    await p.waitForTimeout(900);
    const s = await state(p);
    if (!(syncOk(s) && s.active === i)) bad.push(`slice ${i}: ${fmt(s)}`);
  }
  ck(bad.length === 0, `1440 (1) sync after scroll, each slice ${bad.join(" | ")}`);

  // (2) ghost + per-frame sync: step 4 -> 3 -> 2 -> 1 at several speeds (a wheel, a fling), sample
  // every frame. A frame is out of sync if a readable card (or the screen) is not the aria-current one;
  // it has ghost text if two cards are readable at once.
  let frames = 0, ghosts = [], split = [], ends = [];
  for (const every of [16, 40, 60, 140, 220, 320]) {
    await p.evaluate(() => window.__b.go(window.__b.sliceY(4)));
    await p.waitForTimeout(1200);
    const samples = await p.evaluate(async (every) => {
      const res = [];
      const t0 = performance.now();
      let k = 4;
      while (performance.now() - t0 < 3 * every + 1100) {
        const want = Math.max(1, 4 - Math.floor((performance.now() - t0) / every) - 1);
        if (want !== k) { k = want; window.__b.go(window.__b.sliceY(k)); }
        await new Promise((r) => requestAnimationFrame(r));
        res.push(window.__b.state());
      }
      return res;
    }, every);
    frames += samples.length;
    ghosts.push(...samples.filter((s) => s.vis.filter(([, a]) => a > 0.02).length > 1).map((s) => `${every}ms: ${fmt(s)}`));
    split.push(...samples.filter((s) => s.vis.some(([i]) => i !== s.active) || (s.screen !== null && s.screen !== s.active)).map((s) => `${every}ms: ${fmt(s)}`));
    ends.push(samples[samples.length - 1]);
  }
  ck(ghosts.length === 0, `1440 (2) no ghost text while switching (${ghosts.length}/${frames} frames with two cards${ghosts[0] ? "; e.g. " + ghosts[0] : ""})`);
  ck(split.length === 0, `1440 (1) name, card and screen agree in every frame (${split.length}/${frames} split frames${split[0] ? "; e.g. " + split[0] : ""})`);
  ck(ends.every((e) => syncOk(e) && e.active === 1), `1440 (1) sync once the switching stops (${ends.map(fmt).join(" | ")})`);
  const hasScreen = await p.evaluate(() => !!document.querySelector("#branches [data-ecran]"));
  ck(hasScreen, `1440 verb panel driven by the same index (${hasScreen ? "[data-ecran]" : "no panel"})`);

  // keyboard and click: the button scrolls to its slice and everything follows
  bad = [];
  await p.evaluate(() => window.__b.go(window.__b.sliceY(0)));
  await p.waitForTimeout(700);
  for (const i of [3, 1, 4]) {
    await p.locator(`#branches button[aria-controls="branch-${i}"]`).click();
    await p.waitForTimeout(1800);
    const s = await state(p);
    if (!(syncOk(s) && s.active === i)) bad.push(`click ${i}: ${fmt(s)}`);
  }
  await p.evaluate(() => window.__b.go(window.__b.sliceY(0)));
  await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelector('#branches button[aria-controls="branch-0"]').focus());
  await p.keyboard.press("Tab");
  await p.keyboard.press("Tab");
  await p.waitForTimeout(1800);
  let s = await state(p);
  if (!(syncOk(s) && s.active === 2)) bad.push(`tab to 2: ${fmt(s)}`);
  ck(bad.length === 0, `1440 (1) sync after click and keyboard ${bad.join(" | ")}`);
  const focusRing = await p.evaluate(() => { const e = document.activeElement; const st = getComputedStyle(e); return st.outlineStyle !== "none" && parseFloat(st.outlineWidth) >= 2; });
  ck(focusRing, "1440 keyboard focus visible on the programme button");

  // (3) empty area while pinned
  await p.evaluate(() => window.__b.go(window.__b.sliceY(2)));
  await p.waitForTimeout(900);
  const gap = await p.evaluate(() => {
    const root = document.querySelector("#branches");
    const stage = root.querySelector('[style*="--n"]').firstElementChild;
    const sr = stage.getBoundingClientRect();
    const top = Math.max(sr.top, 64), bottom = Math.min(sr.bottom, innerHeight);
    const els = [...stage.querySelectorAll("h2, h3, p, li, button, canvas, svg, img, article, [data-fill], [data-tick], .branches-progress")].filter((e) => {
      const r = e.getBoundingClientRect(); const st = getComputedStyle(e);
      return r.width > 2 && r.height > 1 && st.visibility !== "hidden" && parseFloat(st.opacity) > 0.05;
    }).map((e) => e.getBoundingClientRect());
    let run = 0, worst = 0, worstAt = 0;
    for (let y = top; y < bottom; y += 2) {
      const hit = els.some((r) => r.top <= y && r.bottom >= y);
      run = hit ? 0 : run + 2;
      if (run > worst) { worst = run; worstAt = y; }
    }
    return { worst, worstAt: Math.round(worstAt), stageBottom: Math.round(sr.bottom), vh: innerHeight };
  });
  ck(gap.stageBottom >= gap.vh - 1 && gap.worst <= 96, `1440 (3) pinned stage fills the viewport, largest empty band ${gap.worst}px (ends y=${gap.worstAt}, stage bottom ${gap.stageBottom})`);

  // LED screen draws the active verb (lit LED count changes between two branches) and the étoile
  const led = await p.evaluate(() => {
    const scr = document.querySelector("#branches [data-ecran]");
    const star = document.querySelector("#branches [data-etoile]");
    if (!scr) return null;
    const on = [...scr.querySelectorAll("[data-mot].is-on")];
    const act = [...document.querySelectorAll("#branches [data-prog]")].find((x) => x.getAttribute("aria-current") === "true");
    const same = on.length === 1 && !!act && [...on[0].children].map((c) => c.textContent.trim()).join(" ").toUpperCase() === act.querySelector(".prog-verbe").textContent.trim().toUpperCase();
    const sec = document.querySelector("#branches").getBoundingClientRect();
    const sr = scr.getBoundingClientRect(), st = star && star.getBoundingClientRect();
    let clipped = !st;
    if (st) for (let e = star.parentElement; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (/hidden|clip/.test(cs.overflow + cs.overflowX + cs.overflowY)) {
        const r = e.getBoundingClientRect();
        if (st.left < r.left - 0.5 || st.right > r.right + 0.5 || st.top < r.top - 0.5 || st.bottom > r.bottom + 0.5) clipped = true;
      }
    }
    const overlap = st ? Math.max(0, Math.min(st.right, sr.right) - Math.max(st.left, sr.left)) * Math.max(0, Math.min(st.bottom, sr.bottom) - Math.max(st.top, sr.top)) : 0;
    return { live: same && !scr.querySelector("canvas"), clipped, overlap: st ? overlap / (st.width * st.height) : 1, inSection: st ? st.left >= sec.left && st.right <= sec.right : false };
  });
  ck(!!led && led.live, `1440 panel shows the active verb, no canvas (${led ? led.live : "no [data-ecran]"})`);
  ck(!!led && !led.clipped && led.inSection && led.overlap === 0, `1440 étoile not clipped and off the screen (${led ? `clipped ${led.clipped}, over screen ${(led.overlap * 100).toFixed(0)} %` : "n/a"})`);
  await p.evaluate(() => window.__b.go(window.__b.sliceY(0)));
  await p.waitForTimeout(1000);
  const st0 = await p.evaluate(() => document.querySelector("#branches").getBoundingClientRect().top);
  await p.screenshot({ path: path.join(out, "plateau-1440.png") });
  ck(true, `1440 screenshot ${path.join(out, "plateau-1440.png")} (section top ${Math.round(st0)})`);
  await ctx.close();
}

// ---------- reduced motion, 1440 ----------
{
  const { ctx, p } = await open(1440, 900, { reducedMotion: "reduce" });
  const bad = [];
  for (const i of [1, 4, 2]) {
    await p.evaluate((i) => window.__b.go(window.__b.sliceY(i)), i);
    await p.waitForTimeout(80);
    const s = await state(p);
    if (!(syncOk(s) && s.active === i)) bad.push(`slice ${i} after 80 ms: ${fmt(s)}`);
  }
  ck(bad.length === 0, `1440 reduced motion: instant swap, in sync ${bad.join(" | ")}`);
  await ctx.close();
}

// ---------- phone 375 x 812 and tablet 768 x 1024 ----------
for (const [w, h] of [[375, 812], [768, 1024]]) {
  const { ctx, p } = await open(w, h);
  const res = await p.evaluate(async () => {
    const root = document.querySelector("#branches");
    const scr = root.querySelector("[data-ecran]");
    const cards = [...root.querySelectorAll('[id^="branch-"]')];
    if (!scr) return null;
    const out = [];
    for (let i = 0; i < cards.length; i++) {
      // bring card i just under the screen once stuck (top bar + the sticky mast, or the screen)
      const mast = root.querySelector("[data-mast]") || scr;
      const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 56;
      const y = scrollY + cards[i].getBoundingClientRect().top - bar - mast.offsetHeight - 8;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 400));
      const r2 = scr.getBoundingClientRect();
      // WEB-040: the panel sticks under the bar's visible part (top 0 when the bar has slid away)
      const barBottom = Math.max(0, document.querySelector("[data-topbar]").getBoundingClientRect().bottom);
      out.push({ i, screen: Number(scr.dataset.index), top: Math.round(r2.top - barBottom), h: Math.round(r2.height), cardTop: Math.round(cards[i].getBoundingClientRect().top), sb: Math.round(r2.bottom) });
    }
    return out;
  });
  if (!res) ck(false, `${w} sticky screen (no [data-ecran])`);
  else {
    const notStuck = res.filter((r) => r.i > 0 && Math.abs(r.top) > 24);
    ck(notStuck.length === 0, `${w} screen sticks under the top bar (${res.map((r) => r.top).join(",")})`);
    const off = res.filter((r) => r.screen !== r.i);
    ck(off.length === 0, `${w} screen follows the lower-third under it (${res.map((r) => r.i + "->" + r.screen).join(" ")})`);
    ck(res[0].h <= h * 0.42, `${w} screen leaves room for the lower-thirds (${res[0].h}px of ${h})`);
  }
  await p.evaluate(() => { const r = document.querySelector("#branches"); const y = scrollY + r.getBoundingClientRect().top; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); });
  await p.waitForTimeout(800);
  await p.locator("#branches").screenshot({ path: path.join(out, `plateau-${w}.png`) }).catch(() => {});
  await ctx.close();
}

// ---------- no JS, 375 and 1440 ----------
for (const w of [375, 1440]) {
  const { ctx, p } = await open(w, 900, { javaScriptEnabled: false });
  const r = await p.evaluate(() => {
    const root = document.querySelector("#branches");
    const cards = [...root.querySelectorAll('[id^="branch-"]')];
    const hidden = cards.filter((c) => { const s = getComputedStyle(c); const r = c.getBoundingClientRect(); return s.visibility === "hidden" || s.display === "none" || parseFloat(s.opacity) < 0.9 || r.height < 20 || /inset\((?!0px\)|0%)/.test(s.clipPath); });
    const mot = root.querySelector("[data-ecran] [data-mot].is-on");
    return { n: cards.length, hidden: hidden.length, led: !!mot && getComputedStyle(mot).visibility === "visible" && mot.textContent.trim().length > 2 };
  });
  ck(r.n === 5 && r.hidden === 0, `${w} no-JS: the five branches readable (${r.n - r.hidden}/${r.n})`);
  ck(r.led, `${w} no-JS: static verb on the panel`);
  await ctx.close();
}
await b.close();
const third = [...hosts].filter((hh) => hh && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(hh));
ck(third.length === 0, `no third-party request ${third.join(",")}`);
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
