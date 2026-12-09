// WEB-041 checks (motion finish). Usage:
//   node tests/web-041-checks.mjs [baseUrl] [outDir]
// 1  only transform / opacity animate: document.getAnimations() sampled during a wheel scroll pass at
//    1440 and 375, plus every element's computed transitions (and ::before / ::after); the surlignage
//    bar (mark.surlignage::before, clip-path) and canvases are exempt; visibility is a discrete switch.
// 2  section titles: each line in its own overflow mask, the inner line below it before the reveal;
//    lines start rising in reading order and all land at 0.
// 3  CLS 0 over a full wheel scroll (1440, 375).
// 4  reduced motion: every heading / text at opacity 1 on load, no line parked off its mask.
//    no-JS: same.
// 5  magnetic CTAs: offset > 0 after hovering near a button's edge at 1440; 0 under touch emulation.
// 6  ticker: faster during a fast scroll than at rest, and runs the other way when scrolling up.
// 7  footer logo: letters lower while the footer enters, at rest (0) at the bottom of the page.
// Frame strips of the hero intro and one title reveal at 1440 go to outDir.
import { createRequire } from "module";
import fs from "fs";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://127.0.0.1:4471";
const out = process.argv[3] || "design/web-041";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const safe = async (name, f) => { try { await f(); } catch (e) { ck(false, `${name}: ${String(e.message || e).split("\n")[0]}`); } };

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  await ctx.addInitScript(() => {
    window.__cls = 0;
    try {
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return { ctx, p };
};
const goY = (p, y) => p.evaluate((y) => { if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);

// ---------- in-page probes ----------
const ALLOWED = ["transform", "translate", "scale", "rotate", "opacity", "visibility"];
const sampleAnimations = (allowed) => {
  const exempt = (t, pseudo) => !t || t.closest?.("canvas") || (pseudo === "::before" && t.closest?.("mark.surlignage"));
  const bad = [];
  for (const a of document.getAnimations()) {
    const t = a.effect?.target;
    const pseudo = a.effect?.pseudoElement;
    if (exempt(t, pseudo)) continue;
    let props = [];
    if (a.transitionProperty) props = [a.transitionProperty];
    else props = [...new Set((a.effect?.getKeyframes?.() || []).flatMap((k) => Object.keys(k)))].filter((k) => !["offset", "computedOffset", "easing", "composite"].includes(k));
    const css = props.map((p) => p.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()));
    for (const p of css) if (!allowed.includes(p)) bad.push(`${t.tagName.toLowerCase()}.${[...t.classList].join(".")}${pseudo || ""} ${p}`);
  }
  return bad;
};
const scanTransitions = (allowed) => {
  const bad = new Set();
  for (const el of document.querySelectorAll("body *")) {
    for (const pseudo of [null, "::before", "::after"]) {
      const cs = getComputedStyle(el, pseudo);
      if (pseudo && cs.content === "none") continue;
      if (pseudo === "::before" && el.matches("mark.surlignage")) continue;
      const props = cs.transitionProperty.split(", ");
      const durs = cs.transitionDuration.split(", ");
      const delays = cs.transitionDelay.split(", ");
      props.forEach((p, i) => {
        const d = parseFloat(durs[i % durs.length]) + parseFloat(delays[i % delays.length]);
        if (parseFloat(durs[i % durs.length]) > 0 && !allowed.includes(p)) bad.add(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")}${pseudo || ""} ${p}`);
        else if (d > 0 && p === "all") bad.add(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")}${pseudo || ""} all`);
      });
    }
  }
  return [...bad];
};
const effOpacity = () => {
  const op = (e) => { let a = 1; for (; e && e !== document.documentElement; e = e.parentElement) a *= parseFloat(getComputedStyle(e).opacity); return a; };
  return [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, footer p, footer a")]
    .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && !e.closest("#lilt") && getComputedStyle(e).visibility !== "hidden"; })
    .filter((e) => op(e) < 0.999)
    .map((e) => `${e.tagName.toLowerCase()} « ${e.textContent.trim().slice(0, 30)} » ${op(e).toFixed(2)}`);
};

// ---------- 1 + 3: scroll pass, animated properties, CLS ----------
for (const [w, h] of [[1440, 900], [375, 812]]) {
  await safe(`${w} scroll pass`, async () => {
    const { ctx, p } = await open(w, h);
    const bad = new Set(await p.evaluate(scanTransitions, ALLOWED));
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H + 400; y += 240) {
      await p.mouse.wheel(0, 240);
      await p.waitForTimeout(90);
      (await p.evaluate(sampleAnimations, ALLOWED)).forEach((x) => bad.add(x));
    }
    await p.waitForTimeout(900);
    (await p.evaluate(sampleAnimations, ALLOWED)).forEach((x) => bad.add(x));
    ck(bad.size === 0, `${w} only transform / opacity animate (${bad.size}${bad.size ? ": " + [...bad].slice(0, 8).join(" | ") : ""})`);
    const cls = await p.evaluate(() => window.__cls);
    ck(cls < 0.001, `${w} CLS 0 over a full scroll (${cls.toFixed(4)})`);
    await ctx.close();
  });
}

// ---------- 2: title lines masked, revealed in order (+ frames) ----------
await safe("title lines", async () => {
  const { ctx, p } = await open(1440, 900);
  for (const id of ["vision-title", "statement-title", "contact-title"]) {
    const top = await p.evaluate((id) => scrollY + document.getElementById(id).getBoundingClientRect().top, id);
    await goY(p, top - 900 * 0.97);
    await p.waitForTimeout(300);
    const before = await p.evaluate((id) => {
      const hd = document.getElementById(id);
      const lines = [...hd.querySelectorAll(".ln")];
      return lines.map((ln) => {
        const inn = ln.firstElementChild;
        const cs = getComputedStyle(ln);
        const mids = [...ln.querySelectorAll(".sw")].map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
        const lh = parseFloat(getComputedStyle(hd).lineHeight);
        return { clip: /clip|hidden/.test(cs.overflowY) || /inset/.test(cs.clipPath), below: inn.getBoundingClientRect().top - ln.getBoundingClientRect().top - parseFloat(cs.paddingTop), oneLine: Math.max(...mids) - Math.min(...mids) < lh / 2 };
      });
    }, id);
    const masked = before.length > 0 && before.every((l) => l.clip && l.below > 10 && l.oneLine);
    ck(masked, `#${id}: ${before.length} line(s), each in a mask, one visual line each, inner line below it before the reveal (${before.map((l) => `${l.clip ? "clip" : "open"}/${Math.round(l.below)}px/${l.oneLine ? 1 : "n"}`).join(", ") || "no .ln"})`);
    if (!before.length) continue;
    // reveal: bring the title to 70 % of the viewport, sample every 30 ms
    await goY(p, top - 900 * 0.7);
    const frames = [];
    const t0 = Date.now();
    let shot = 0;
    while (Date.now() - t0 < 1700) {
      frames.push(await p.evaluate((id) => [...document.getElementById(id).querySelectorAll(".ln")].map((ln) => ln.firstElementChild.getBoundingClientRect().top - ln.getBoundingClientRect().top - parseFloat(getComputedStyle(ln).paddingTop)), id));
      if (id === "vision-title" && shot < 10 && Date.now() - t0 > shot * 140) {
        const r = await p.evaluate((id) => { const x = document.getElementById(id).getBoundingClientRect(); return { x: Math.max(0, x.left - 20), y: Math.max(0, x.top - 20), width: Math.min(1400, x.width + 40), height: x.height + 40 }; }, id);
        await p.screenshot({ path: `${out}/title-${String(shot).padStart(2, "0")}.png`, clip: r });
        shot++;
      }
      await p.waitForTimeout(30);
    }
    const n = frames[0].length;
    const start = [...Array(n)].map((_, k) => frames.findIndex((f) => f[k] < before[k].below * 0.9));
    const last = frames[frames.length - 1];
    const ordered = start.every((s, k) => s >= 0 && (k === 0 || s >= start[k - 1])) && (n < 2 || start[n - 1] > start[0]);
    ck(ordered && last.every((v) => Math.abs(v) < 0.5), `#${id}: lines rise in order and land (start frames ${start.join(",")}, end ${last.map((v) => v.toFixed(1)).join(",")})`);
  }
  await ctx.close();
});

// hero intro frames
await safe("hero frames", async () => {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "commit" });
  const t0 = Date.now();
  for (let k = 0; k < 12; k++) {
    await p.waitForTimeout(Math.max(0, t0 + k * 150 - Date.now()));
    try { await p.screenshot({ path: `${out}/hero-${String(k).padStart(2, "0")}.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } }); } catch {}
  }
  await ctx.close();
});

// ---------- 4: reduced motion and no-JS, everything visible on load ----------
await safe("reduced motion", async () => {
  const { ctx, p } = await open(1440, 900, { reducedMotion: "reduce" });
  await p.waitForTimeout(100);
  const hidden = await p.evaluate(effOpacity);
  const parked = await p.evaluate(() => [...document.querySelectorAll(".ln > *")].filter((e) => Math.abs(e.getBoundingClientRect().top - e.parentElement.getBoundingClientRect().top - parseFloat(getComputedStyle(e.parentElement).paddingTop)) > 0.5).length);
  ck(hidden.length === 0 && parked === 0, `reduced motion: every heading / text at opacity 1 on load (${hidden.length}${hidden.length ? ": " + hidden.slice(0, 4).join(" | ") : ""}; lines parked ${parked})`);
  await ctx.close();
});
await safe("no-JS", async () => {
  const { ctx, p } = await open(1440, 900, { javaScriptEnabled: false });
  const hidden = await p.evaluate(effOpacity);
  ck(hidden.length === 0, `no-JS: every heading / text at opacity 1 (${hidden.length}${hidden.length ? ": " + hidden.slice(0, 4).join(" | ") : ""})`);
  await ctx.close();
});

// ---------- 5: magnetic CTAs ----------
const offsetOf = (p, sel) => p.evaluate((sel) => {
  const e = document.querySelector(sel);
  const m = new DOMMatrix(getComputedStyle(e).transform === "none" ? undefined : getComputedStyle(e).transform);
  const t = getComputedStyle(e).translate;
  const [tx = 0, ty = 0] = t === "none" ? [] : t.split(" ").map(parseFloat);
  return Math.hypot(m.e + tx, m.f + ty);
}, sel);
const hoverEdge = async (p, sel) => {
  const r = await p.evaluate((sel) => { const x = document.querySelector(sel).getBoundingClientRect(); return { x: x.left, y: x.top, w: x.width, h: x.height }; }, sel);
  await p.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
  // inside the pill's rounded end (its corners are not the button)
  await p.mouse.move(r.x + r.w - r.h / 2, r.y + r.h - 8, { steps: 4 });
  await p.waitForTimeout(700);
};
await safe("magnetic 1440", async () => {
  const { ctx, p } = await open(1440, 900);
  await p.waitForTimeout(2200); // the hero intro is over
  const res = [];
  for (const sel of [".hero .btn", ".topbar .btn"]) { await hoverEdge(p, sel); res.push([sel, await offsetOf(p, sel)]); }
  await p.mouse.move(5, 450);
  await p.waitForTimeout(800);
  const back = await offsetOf(p, ".hero .btn");
  ck(res.every(([, o]) => o > 2) && back < 0.5, `1440 magnetic CTAs follow the pointer (${res.map(([s, o]) => `${s} ${o.toFixed(1)}px`).join(", ")}; back to ${back.toFixed(1)}px on leave)`);
  await ctx.close();
});
await safe("magnetic touch", async () => {
  const { ctx, p } = await open(390, 844, { hasTouch: true, isMobile: true });
  await p.waitForTimeout(2200);
  await hoverEdge(p, ".hero .btn");
  const o = await offsetOf(p, ".hero .btn");
  ck(o < 0.5, `touch emulation: no magnetic offset (${o.toFixed(1)}px)`);
  await ctx.close();
});

// ---------- 6: ticker ----------
await safe("ticker", async () => {
  const { ctx, p } = await open(1440, 900);
  await p.waitForTimeout(2200);
  const read = () => p.evaluate(() => {
    const t = document.querySelector(".ticker-track");
    const cs = getComputedStyle(t);
    const m = new DOMMatrix(cs.transform === "none" ? undefined : cs.transform);
    const tr = cs.translate === "none" ? 0 : parseFloat(cs.translate);
    return { x: m.e + tr, half: t.scrollWidth / 2, t: performance.now() };
  });
  const speeds = async (ms, during) => {
    const s = [];
    let prev = await read();
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (during) await during();
      await p.waitForTimeout(40);
      const cur = await read();
      let dx = cur.x - prev.x;
      if (dx > cur.half / 2) dx -= cur.half;
      if (dx < -cur.half / 2) dx += cur.half;
      s.push((dx / (cur.t - prev.t)) * 1000);
      prev = cur;
    }
    return s;
  };
  const rest = await speeds(600);
  const vRest = rest.reduce((a, v) => a + v, 0) / rest.length;
  const down = await speeds(500, () => p.mouse.wheel(0, 60));
  await p.waitForTimeout(300);
  const up = await speeds(500, () => p.mouse.wheel(0, -60));
  const peak = Math.min(...down); // leftwards is negative
  const upPeak = Math.max(...up);
  ck(vRest < 0 && peak < vRest * 1.8, `ticker speeds up during a fast scroll (rest ${vRest.toFixed(0)} px/s, peak ${peak.toFixed(0)} px/s)`);
  ck(upPeak > 0, `ticker runs the other way when scrolling up (peak ${upPeak.toFixed(0)} px/s)`);
  await ctx.close();
});

// ---------- 7: footer logo ----------
await safe("footer logo", async () => {
  const { ctx, p } = await open(1440, 900);
  const lift = () => p.evaluate(() => [...document.querySelectorAll(".footer-logo [data-letter]")].map((g) => {
    const cs = getComputedStyle(g);
    const m = new DOMMatrix(cs.transform === "none" ? undefined : cs.transform);
    return m.f + (cs.translate === "none" ? 0 : parseFloat(cs.translate.split(" ")[1] || "0"));
  }));
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const fTop = await p.evaluate(() => scrollY + document.querySelector(".footer").getBoundingClientRect().top);
  await goY(p, fTop - 900 + 120);
  await p.waitForTimeout(200);
  const entering = await lift();
  await goY(p, H);
  await p.waitForTimeout(200);
  const atEnd = await lift();
  ck(entering.length >= 5 && entering.every((v) => v > 1) && entering[0] <= entering[entering.length - 1] && atEnd.every((v) => Math.abs(v) < 0.5),
    `footer logo letters scrubbed (${entering.length} letters; entering ${entering.map((v) => v.toFixed(1)).join(",")}; at the end ${atEnd.map((v) => v.toFixed(1)).join(",")})`);
  await ctx.close();
});

await b.close();
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
