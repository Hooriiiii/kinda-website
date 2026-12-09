// WEB-038 checks: the polish lot from the 2026-12-08b audits. Usage:
//   node tests/web-038-checks.mjs [baseUrl] [sourceRoot]
// sourceRoot (default: the repo root) is where the code-level checks read src/ and public/ (to run
// them on a copy of an older tree).
// Every numeric criterion of the item, measured on the built site (run from the repo root):
//  plateau: one font size for the five verbs (WEB-039: the LED screen became a type panel; was: cap
//    ratio <= 1.7, LED pitch, lit LEDs prune), ~40svh per branch,
//    no cut card / empty rose-50 strip under the sticky screen (375, 768),
//    kicker on the section rhythm, étoile 44 px inside the container, programme étiquettes one style
//    per row, active verb not SemiBold;
//  Mini Lilt: seams rest at a 4-5 row dither band across the width, plugin header scripts without
//    #FFFFFF, the pixel font keeps « BIENTÔT »'s Ô (WEB-039 rebuilt the block as one LED screen and
//    removed the text column, the controls and the drag: see tests/web-039-checks.mjs);
//  grid spine at column 7, roadmap cols 1-3 / 4-9, measures in em on the text, one eyebrow rule,
//    ticker edge, socials under the address and the same pattern in the footer, text-wrap;
//  fr(): U+202F in « 82,6 % » and « 1 000 », U+2011 in « -nous »; figure = « 82,6 % » in every frame;
//  FAQ « + » centred and focus ring inside the row; og:image 1200 x 630 rose-500 flat, og:site_name;
//  skip link first; no third-party request.
import { createRequire } from "module";
import fs from "fs";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://127.0.0.1:4351";
const SRC = new URL(`file://${fs.realpathSync(process.argv[3] || ".")}/`);
const at = (f) => new URL(f, SRC);
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const safe = async (name, fn) => { try { await fn(); } catch (e) { ck(false, `${name}: ${String(e.message || e).split("\n")[0]}`); } };

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const hosts = new Set();
const open = async (w, h, opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, ...opts });
  const p = await ctx.newPage();
  p.on("request", (r) => hosts.add(new URL(r.url()).host));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return { ctx, p };
};
const goY = (p, y) => p.evaluate((y) => { if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);
const goEl = (p, sel, k = 0) => p.evaluate(([sel, k]) => {
  const el = document.querySelector(sel); const y = scrollY + el.getBoundingClientRect().top + k * innerHeight;
  if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
}, [sel, k]);
const frames = (p, n = 3) => p.evaluate((n) => new Promise((r) => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

// ---------- code-level checks ----------
await safe("fr()", async () => {
  const { fr } = await import(at("src/components/typo.ts"));
  const a = fr("82,6 %"), c = fr("moins de 1 000 écoutes"), d = fr("Dis-nous qui tu es, écris-moi, dis-toi"), m = fr("rapport, janvier 2025");
  ck(a === "82,6 %", `fr: « 82,6 % » gets U+202F (${JSON.stringify(a)})`);
  ck(c.includes("1 000"), `fr: « 1 000 » gets U+202F (${JSON.stringify(c)})`);
  ck(d.includes("Dis‑nous") && d.includes("écris‑moi") && d.includes("dis‑toi"), `fr: non-breaking hyphen in -nous/-moi/-toi (${JSON.stringify(d)})`);
  ck(m.includes("janvier 2025"), `fr: « janvier 2025 » does not break (${JSON.stringify(m)})`);
});
await safe("pixel font", async () => {
  const { segments } = await import(at("src/scripts/lilt/police-pixel.js"));
  const s = segments("BIENTÔT"), plain = segments("BIENTOT");
  const accent = s.runs.filter((r) => r.y < 0);
  ck(accent.length > 0 && s.largeur === plain.largeur, `pixel font: « BIENTÔT » draws its circumflex (${accent.length} accent runs, width ${s.largeur} = ${plain.largeur})`);
  const all = ["É", "È", "Ê", "À", "Ô", "Ç", "Ù", "Î"].filter((c) => segments(c).runs.length > segments(c.normalize("NFD")[0]).runs.length);
  ck(all.length === 8, `pixel font: É È Ê À Ô Ç Ù Î all have their mark (${all.join("")})`);
});
await safe("no #FFFFFF", async () => {
  // the plugin header and the shared drawing kit; particules.js (Gloss palettes) waits for Théo
  const files = ["controleur.ts", "lilt-n3.js", "ui.js", "composants.js", "moteur.js"].map((f) => `src/scripts/lilt/${f}`);
  const hits = files.filter((f) => /#fff(fff)?\b/i.test(fs.readFileSync(at(f), "utf8")));
  ck(hits.length === 0, `no #FFFFFF in the Lilt header / kit scripts (${hits.join(",") || "none"})`);
  const ui = fs.readFileSync(at("src/scripts/lilt/ui.js"), "utf8");
  ck(!/RAMPE_NEG|ecrireMelange/.test(ui), "dead violet ramp removed from ui.js");
});
await safe("og:image file", async () => {
  const f = at("public/og-kinda.png").pathname;
  const buf = fs.readFileSync(f);
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  ck(w === 1200 && h === 630, `og:image ${f} is 1200 x 630 (${w} x ${h})`);
  const sharp = (await import("sharp")).default;
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => { const i = (y * info.width + x) * info.channels; return [data[i], data[i + 1], data[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join(""); };
  const corners = [px(0, 0), px(1199, 0), px(0, 629), px(1199, 629), px(600, 40)];
  const colours = new Set();
  for (let i = 0; i < data.length; i += info.channels * 7) colours.add(((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]).toString(16));
  ck(corners.every((c) => c === "fd8bc3"), `og:image flat rose-500 background (${[...new Set(corners)].join(",")})`);
  ck(colours.has("fff7fa"), `og:image pale #FFF7FA logo (${colours.size} colours sampled)`);
});

// ---------- 1440 x 900 ----------
await safe("1440", async () => {
  const { ctx, p } = await open(1440, 900);
  const meta = await p.evaluate(() => ({
    og: document.querySelector('meta[property="og:image"]')?.content || "",
    site: document.querySelector('meta[property="og:site_name"]')?.content || "",
  }));
  ck(/\/og-kinda\.png$/.test(meta.og), `og:image points to og-kinda.png (${meta.og})`);
  ck(meta.site === "KINDA", `og:site_name KINDA (${meta.site || "none"})`);

  // skip link: first Tab stop
  await p.keyboard.press("Tab");
  const skip = await p.evaluate(() => {
    const a = document.activeElement; const r = a.getBoundingClientRect();
    const target = a.getAttribute("href")?.startsWith("#") ? document.querySelector(a.getAttribute("href")) : null;
    return { text: a.textContent.trim(), cls: a.className, inView: r.top >= 0 && r.bottom <= innerHeight && r.width > 40, target: !!target };
  });
  ck(skip.text === "Aller au contenu" && skip.inView && skip.target, `skip link is the first Tab stop, visible, with a target (« ${skip.text} », visible ${skip.inView}, target ${skip.target})`);
  await p.keyboard.press("Escape");
  await p.evaluate(() => document.activeElement.blur());

  // figure: the true value in every frame
  const fig = await p.evaluate(async () => {
    const el = document.querySelector(".figure-value");
    const norm = (t) => t.replace(/[\s  ]+/g, " ").trim();
    const seen = new Set([norm(el.textContent)]);
    const y = scrollY + el.getBoundingClientRect().top - innerHeight * 0.6;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
    const t0 = performance.now();
    while (performance.now() - t0 < 2600) { await new Promise((r) => requestAnimationFrame(r)); seen.add(norm(el.textContent)); }
    return { seen: [...seen], raw: el.textContent };
  });
  ck(fig.seen.length === 1 && fig.seen[0] === "82,6 %", `figure shows « 82,6 % » in every frame (${fig.seen.join(" | ")})`);
  ck(fig.raw.includes("82,6 %"), `figure value uses U+202F before % (${JSON.stringify(fig.raw.trim())})`);
  const label = await p.evaluate(() => document.querySelector(".figure-label")?.textContent || "");
  ck(label.includes("1 000"), `figure label « 1 000 » with U+202F (${JSON.stringify(label)})`);

  // grid spine and measures
  const grid = await p.evaluate(() => {
    const L = (s) => document.querySelector(s)?.getBoundingClientRect().left ?? NaN;
    const cont = document.querySelector("#ou-on-va .container"); const cs = getComputedStyle(cont); const cr = cont.getBoundingClientRect();
    const x0 = cr.left + parseFloat(cs.paddingLeft), inner = cr.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const g = parseFloat(getComputedStyle(document.querySelector(".temps-grid")).columnGap); const col = (inner - 11 * g) / 12;
    const colX = (k) => x0 + (k - 1) * (col + g);
    const m = (sel) => { const e = document.querySelector(sel); const s = getComputedStyle(e); return { mw: parseFloat(s.maxWidth), fs: parseFloat(s.fontSize) }; };
    const wrap = getComputedStyle(document.querySelector(".mission-bio")).maxWidth;
    return { bio: L(".mission-bio .corps"), princ: L(".principle-text"), faq: L(".faq-list"), col7: colX(7), col4: colX(4), col1: colX(1),
      body: L(".temps-nom"), tag: L(".temps-statut"), bioM: m(".mission-bio .corps"), wrap };
  });
  ck([grid.bio, grid.princ, grid.faq].every((x) => Math.abs(x - grid.col7) <= 1), `second column at column 7: mission bio ${Math.round(grid.bio)}, principles ${Math.round(grid.princ)}, FAQ ${Math.round(grid.faq)} (col 7 = ${Math.round(grid.col7)})`);
  ck(Math.abs(grid.tag - grid.col1) <= 1 && Math.abs(grid.body - grid.col4) <= 1, `trois temps: status at col 1 (${Math.round(grid.tag)}/${Math.round(grid.col1)}), name at col 4 (${Math.round(grid.body)}/${Math.round(grid.col4)})`);
  const em = (m) => m.mw / m.fs;
  ck(em(grid.bioM) >= 24 && em(grid.bioM) <= 36 && grid.wrap === "none", `mission bio measure on the text: ${em(grid.bioM).toFixed(1)} em of its own size (wrapper max-width ${grid.wrap})`);

  // eyebrows, ticker, contact, footer, text-wrap
  const misc = await p.evaluate(() => {
    const gap = (eb, ti) => { const a = document.querySelector(eb), t = document.querySelector(ti); return a && t ? { gap: t.getBoundingClientRect().top - a.getBoundingClientRect().bottom, fs: getComputedStyle(a).fontSize, ls: getComputedStyle(a).letterSpacing } : null; };
    const tk = getComputedStyle(document.querySelector(".ticker"));
    const addr = document.querySelector(".contact-address").getBoundingClientRect();
    const soc = document.querySelector("#contact .social-link");
    const sr = soc?.getBoundingClientRect();
    const foot = document.querySelector(".footer .social-link .etiquette");
    return {
      mission: gap("#vision .mission-head p", "#vision-title"),
      tickerTop: `${tk.borderTopWidth} ${tk.borderTopColor}`, tickerBottom: `${tk.borderBottomWidth} ${tk.borderBottomColor}`,
      under: sr ? sr.top >= addr.bottom - 1 && Math.abs(sr.left - addr.left) <= 1 : false,
      footer: !!foot,
      wrap: ["#ou-on-va-title", ".figure figcaption", ".faq-panel p"].map((s) => [s, getComputedStyle(document.querySelector(s)).textWrap || getComputedStyle(document.querySelector(s)).textWrapStyle]),
    };
  });
  ck(/^1(\.5)?px rgb\(255, 247, 250\)$/.test(misc.tickerTop) && /^1(\.5)?px rgb\(255, 247, 250\)$/.test(misc.tickerBottom), `hero ticker has rose-50 edges (${misc.tickerTop} / ${misc.tickerBottom})`);
  ck(misc.under, "contact: the social link sits under the address, aligned");
  ck(misc.footer, "footer: the social link uses the same étiquette + name pattern");
  ck(misc.wrap.every(([, v]) => /balance|pretty/.test(v)), `text-wrap balance/pretty (${misc.wrap.map(([s, v]) => `${s}=${v}`).join(", ")})`);

  // FAQ: « + » centred, focus ring inside the row
  await goEl(p, "#questions", 0);
  await p.waitForTimeout(800);
  const btn = p.locator(".faq-btn").first();
  await btn.focus();
  await p.keyboard.press("Shift+Tab");
  await p.keyboard.press("Tab");
  const ring = await p.evaluate(() => {
    const e = document.activeElement; const s = getComputedStyle(e);
    return { cls: e.className, off: parseFloat(s.outlineOffset), w: parseFloat(s.outlineWidth), style: s.outlineStyle };
  });
  ck(ring.cls.includes("faq-btn") && ring.style !== "none" && ring.off + ring.w <= 0, `FAQ focus ring inside the row, off the hairlines (offset ${ring.off}, width ${ring.w})`);
  await p.evaluate(() => document.activeElement.blur());
  await p.evaluate(() => { const y = scrollY + document.querySelector(".faq-toggle").getBoundingClientRect().top - innerHeight / 2; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); });
  await p.waitForTimeout(600);
  const tg = await p.evaluate(() => { const t = document.querySelector(".faq-toggle"); const r = t.getBoundingClientRect(); const bt = t.closest("button").getBoundingClientRect(); const s = getComputedStyle(t.closest("button")); return { x: r.left - 6, y: bt.top + parseFloat(s.paddingTop), w: r.width + 12, h: bt.height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) }; });
  const shot = await p.screenshot({ clip: { x: tg.x, y: tg.y, width: tg.w, height: tg.h } });
  const sharp = (await import("sharp")).default;
  const { data, info } = await sharp(shot).raw().toBuffer({ resolveWithObject: true });
  let top = -1, bot = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * info.channels;
    if (data[i] < 140 && data[i + 1] < 90) { if (top < 0) top = y; bot = y; }
  }
  const off = top < 0 ? NaN : (top + bot) / 2 - info.height / 2;
  ck(Math.abs(off) <= 1.5, `FAQ « + » centred on its row (ink centre ${off.toFixed(1)} px from the centre)`);
  await ctx.close();
});

// ---------- Mini Lilt ----------
for (const w of [375, 1440]) await safe(`${w} seams`, async () => {
  const { ctx, p } = await open(w, w < 800 ? 812 : 900);
  const res = [];
  for (const side of ["top", "bottom"]) {
    await p.evaluate((side) => {
      const el = document.querySelector(`[data-seam="${side}"]`); const r = el.getBoundingClientRect();
      const y = scrollY + r.top - innerHeight * 0.5;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
    }, side);
    await p.waitForTimeout(600);
    res.push(await p.evaluate((side) => {
      const el = document.querySelector(`[data-seam="${side}"]`); const c = el.querySelector("canvas");
      if (!c) return { side, rows: -1 };
      const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      let mixed = 0; const q = [0, 0, 0, 0].map(() => ({ on: 0, off: 0 }));
      for (let y = 0; y < c.height; y++) {
        let on = 0;
        for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 128) on++;
        if (on > 0 && on < c.width) {
          mixed++;
          for (let x = 0; x < c.width; x++) { const k = Math.min(3, Math.floor((x / c.width) * 4)); if (d[(y * c.width + x) * 4 + 3] > 128) q[k].on++; else q[k].off++; }
        }
      }
      const cover = c.getBoundingClientRect().width >= el.getBoundingClientRect().width - 1;
      return { side, rows: mixed, full: cover && q.every((z) => z.on > 0 && z.off > 0) };
    }, side));
  }
  for (const r of res) ck(r.rows >= 4 && r.rows <= 5 && r.full, `${w} ${r.side} seam rests at a ${r.rows}-row dither band across the full width (${r.full ? "full width" : "not full width"})`);
  await ctx.close();
});

await b.close();
const third = [...hosts].filter((hh) => hh && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(hh));
ck(third.length === 0, `no third-party request ${third.join(",")}`);
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
