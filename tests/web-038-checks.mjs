// WEB-038 checks: the polish lot from the 2026-12-08b audits. Usage:
//   node tests/web-038-checks.mjs [baseUrl] [sourceRoot]
// sourceRoot (default: the repo root) is where the code-level checks read src/ and public/ (to run
// them on a copy of an older tree).
// Every numeric criterion of the item, measured on the built site (run from the repo root):
//  plateau: verb cap height ratio <= 1.7, LED pitch >= 4 px (375) / >= 6 px (1440), ~40svh per branch,
//    no cut card / empty rose-50 strip under the sticky screen (375, 768), lit LEDs read prune on phone,
//    kicker on the section rhythm, étoile 44 px inside the container, programme étiquettes one style
//    per row, active verb not SemiBold;
//  Mini Lilt: seams rest at a 4-5 row dither band across the width, phone side margins = --pad-x,
//    Tab reaches a control before the engine, a horizontal touch drag changes Pitch without scrolling
//    (a vertical one still scrolls), plugin header scripts without #FFFFFF, « BIENTÔT » keeps its Ô;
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

  // plateau
  await goEl(p, "#branches", 0);
  await p.waitForTimeout(400);
  const head = await p.evaluate(() => {
    const sec = document.querySelector("#branches"), vis = document.querySelector("#vision");
    const kick = sec.querySelector(".plateau-head p");
    return { kick: kick.getBoundingClientRect().top - sec.getBoundingClientRect().top, rhythm: parseFloat(getComputedStyle(vis).paddingTop) };
  });
  ck(Math.abs(head.kick - head.rhythm) <= 8, `plateau kicker on the section rhythm (${Math.round(head.kick)} px from the section top, sections use ${head.rhythm} px)`);
  await goEl(p, "#branches .plateau-scroll", 0.4);
  await p.waitForTimeout(1500);
  const pl = await p.evaluate(() => {
    const root = document.querySelector("[data-plateau]"); const scr = root.querySelector("[data-ecran]");
    const n = root.querySelectorAll("[data-branch]").length;
    const per = (root.offsetHeight - (innerHeight - 64)) / n / innerHeight;
    const star = document.querySelector("[data-etoile]").getBoundingClientRect();
    const cont = root.querySelector(".container"); const cr = cont.getBoundingClientRect(); const pad = parseFloat(getComputedStyle(cont).paddingRight);
    return { pas: Number(scr.dataset.ledPas || 0), caps: (scr.dataset.ledCaps || "").split(",").filter(Boolean).map(Number), per,
      star: { w: star.width, h: star.height, inside: star.right <= cr.right - pad + 0.5 && star.left >= cr.left + pad - 0.5 } };
  });
  const ratio = pl.caps.length ? Math.max(...pl.caps) / Math.min(...pl.caps) : Infinity;
  ck(pl.caps.length === 5 && ratio <= 1.7, `1440 verb cap height ratio ${ratio.toFixed(2)} <= 1.7 (caps ${pl.caps.map(Math.round).join("/")} px)`);
  ck(pl.pas >= 6, `1440 LED pitch ${pl.pas} px >= 6`);
  ck(pl.per >= 0.35 && pl.per <= 0.45, `1440 scroll per branch ${(pl.per * 100).toFixed(0)} svh (~40)`);
  ck(Math.abs(pl.star.w - 44) <= 1 && Math.abs(pl.star.h - 44) <= 1 && pl.star.inside, `plateau étoile 44 px inside the container (${pl.star.w} x ${pl.star.h}, inside ${pl.star.inside})`);
  // programme: one style per row, active verb Regular
  const prog = async () => p.evaluate(() => [...document.querySelectorAll("#branches .prog-btn")].map((bt) => {
    const e = bt.querySelector(".etiquette"); const s = getComputedStyle(e);
    return { cur: bt.getAttribute("aria-current") === "true", etq: `${s.backgroundColor}|${s.borderTopColor}|${s.color}`, w: getComputedStyle(bt.querySelector(".prog-verbe")).fontWeight };
  }));
  const a1 = await prog();
  await p.locator('#branches button[aria-controls="branch-3"]').click();
  await p.waitForTimeout(1600);
  const a2 = await prog();
  const changed = a1.map((r, i) => r.etq !== a2[i].etq ? i : -1).filter((i) => i >= 0);
  const i1 = a1.findIndex((r) => r.cur), i2 = a2.findIndex((r) => r.cur);
  ck(changed.length === 0 && i1 !== i2 && i2 === 3, `programme étiquettes keep one style when the highlight moves ${i1} -> ${i2} (rows changed: ${changed.join(",") || "none"})`);
  const weights = new Set([...a1, ...a2].map((r) => r.w));
  ck(weights.size === 1 && [...weights][0] === "400", `programme active verb Regular like the others (weights ${[...weights].join(",")})`);

  // grid spine and measures
  const grid = await p.evaluate(() => {
    const L = (s) => document.querySelector(s)?.getBoundingClientRect().left ?? NaN;
    const cont = document.querySelector("#ou-on-va .container"); const cs = getComputedStyle(cont); const cr = cont.getBoundingClientRect();
    const x0 = cr.left + parseFloat(cs.paddingLeft), inner = cr.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const g = parseFloat(getComputedStyle(document.querySelector(".roadmap-grid")).columnGap); const col = (inner - 11 * g) / 12;
    const colX = (k) => x0 + (k - 1) * (col + g);
    const m = (sel) => { const e = document.querySelector(sel); const s = getComputedStyle(e); return { mw: parseFloat(s.maxWidth), fs: parseFloat(s.fontSize) }; };
    const wrap = getComputedStyle(document.querySelector(".mission-bio")).maxWidth;
    return { bio: L(".mission-bio .corps"), princ: L(".principle-text"), faq: L(".faq-list"), col7: colX(7), col4: colX(4), col1: colX(1),
      body: L(".roadmap-body"), tag: L(".roadmap-tag"), bioM: m(".mission-bio .corps"), liltM: m(".lilt-body"), wrap,
      liltWrap: getComputedStyle(document.querySelector(".lilt-texte")).maxWidth };
  });
  ck([grid.bio, grid.princ, grid.faq].every((x) => Math.abs(x - grid.col7) <= 1), `second column at column 7: mission bio ${Math.round(grid.bio)}, principles ${Math.round(grid.princ)}, FAQ ${Math.round(grid.faq)} (col 7 = ${Math.round(grid.col7)})`);
  ck(Math.abs(grid.tag - grid.col1) <= 1 && Math.abs(grid.body - grid.col4) <= 1, `roadmap tag at col 1 (${Math.round(grid.tag)}/${Math.round(grid.col1)}), body at col 4 (${Math.round(grid.body)}/${Math.round(grid.col4)})`);
  const em = (m) => m.mw / m.fs;
  ck(em(grid.bioM) >= 24 && em(grid.bioM) <= 36 && grid.wrap === "none", `mission bio measure on the text: ${em(grid.bioM).toFixed(1)} em of its own size (wrapper max-width ${grid.wrap})`);
  ck(em(grid.liltM) >= 24 && em(grid.liltM) <= 36 && grid.liltWrap === "none", `Lilt text measure on the text: ${em(grid.liltM).toFixed(1)} em (wrapper max-width ${grid.liltWrap})`);

  // eyebrows, ticker, contact, footer, text-wrap
  const misc = await p.evaluate(() => {
    const gap = (eb, ti) => { const a = document.querySelector(eb), t = document.querySelector(ti); return a && t ? { gap: t.getBoundingClientRect().top - a.getBoundingClientRect().bottom, fs: getComputedStyle(a).fontSize, ls: getComputedStyle(a).letterSpacing } : null; };
    const tk = getComputedStyle(document.querySelector(".ticker"));
    const addr = document.querySelector(".contact-address").getBoundingClientRect();
    const soc = document.querySelector("#contact .social-link");
    const sr = soc?.getBoundingClientRect();
    const foot = document.querySelector(".footer .social-link .etiquette");
    return {
      mission: gap("#vision .mission-head p", "#vision-title"), plateau: gap("#branches .plateau-head p", "#branches-title"),
      tickerTop: `${tk.borderTopWidth} ${tk.borderTopColor}`, tickerBottom: `${tk.borderBottomWidth} ${tk.borderBottomColor}`,
      under: sr ? sr.top >= addr.bottom - 1 && Math.abs(sr.left - addr.left) <= 1 : false,
      footer: !!foot,
      wrap: ["#ou-on-va-title", ".figure figcaption", ".faq-panel p", ".tiers-ligne"].map((s) => [s, getComputedStyle(document.querySelector(s)).textWrap || getComputedStyle(document.querySelector(s)).textWrapStyle]),
    };
  });
  ck(misc.mission && misc.plateau && Math.abs(misc.mission.gap - misc.plateau.gap) <= 2 && misc.mission.fs === misc.plateau.fs && misc.mission.ls === misc.plateau.ls,
    `one eyebrow rule: gap to title mission ${misc.mission ? Math.round(misc.mission.gap) : "?"} / plateau ${misc.plateau ? Math.round(misc.plateau.gap) : "?"} px`);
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

// ---------- phone 375 x 812 (dpr 2) and tablet 768: plateau ----------
for (const [w, h] of [[375, 812], [768, 1024]]) await safe(`${w} plateau`, async () => {
  const { ctx, p } = await open(w, h, { deviceScaleFactor: 2 });
  await goEl(p, "#branches", 0);
  await p.waitForTimeout(1500);
  const sampled = await p.evaluate(async () => {
    const root = document.querySelector("#branches"); const mast = root.querySelector("[data-mast]");
    const cards = [...root.querySelectorAll("[data-branch]")];
    const bar = 56;
    const r0 = root.getBoundingClientRect(); const y0 = scrollY + r0.top, y1 = y0 + root.offsetHeight;
    const bad = [];
    for (let y = y0; y < y1; y += 23) {
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const mr = mast.getBoundingClientRect();
      if (mr.top > (w => w)(bar) + 30) continue; // not stuck yet
      for (const c of cards) {
        const cr = c.getBoundingClientRect(); const o = parseFloat(getComputedStyle(c).opacity);
        if (cr.bottom > mr.bottom + 1 && cr.top < mr.bottom - 24 && o > 0.5) bad.push(`y${Math.round(y - y0)} card ${c.dataset.branch} ${Math.round(mr.bottom - cr.top)}px under, opacity ${o.toFixed(2)}`);
      }
    }
    return bad;
  });
  ck(sampled.length === 0, `${w} no cut card or empty rose-50 strip under the sticky screen (${sampled.length} frames${sampled[0] ? "; e.g. " + sampled[0] : ""})`);
  // pitch, caps and prune LEDs, with the screen in view
  await goEl(p, "#branches [data-ecran]", -0.2);
  await p.waitForTimeout(1500);
  const led = await p.evaluate(() => {
    const scr = document.querySelector("#branches [data-ecran]"); const c = scr.querySelector("canvas");
    const pas = Number(scr.dataset.ledPas || 0), caps = (scr.dataset.ledCaps || "").split(",").filter(Boolean).map(Number);
    let contrast = null;
    if (c && scr.classList.contains("is-live") && c.width) {
      const x = c.getContext("2d"); const d = x.getImageData(0, 0, c.width, c.height).data;
      const dp = Math.max(1, Math.round((pas || 1.5) * Math.min(2, devicePixelRatio)));
      const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      const Lrose = L(0xfd, 0x8b, 0xc3), Lprune = L(0x3a, 0x0f, 0x26);
      const lit = [];
      for (let cy = 0; cy + dp <= c.height; cy += dp) for (let cx = 0; cx + dp <= c.width; cx += dp) {
        let r = 0, g = 0, bb = 0, n = 0;
        for (let yy = cy; yy < cy + dp; yy++) for (let xx = cx; xx < cx + dp; xx++) { const i = (yy * c.width + xx) * 4; r += d[i]; g += d[i + 1]; bb += d[i + 2]; n++; }
        const l = L(r / n, g / n, bb / n);
        if (l < (Lrose + Lprune) / 2) lit.push(l);
      }
      lit.sort((a, z) => a - z);
      const med = lit.length ? lit[Math.floor(lit.length / 2)] : null;
      contrast = med === null ? null : (Lrose + 0.05) / (med + 0.05);
    }
    return { pas, caps, contrast };
  });
  const ratio = led.caps.length ? Math.max(...led.caps) / Math.min(...led.caps) : Infinity;
  ck(led.caps.length === 5 && ratio <= 1.7, `${w} verb cap height ratio ${ratio.toFixed(2)} <= 1.7 (caps ${led.caps.map(Math.round).join("/")} px)`);
  ck(led.pas >= 4, `${w} LED pitch ${led.pas} px >= 4`);
  if (w === 375) ck(led.contrast !== null && led.contrast >= 4.5, `375 lit LEDs read prune on rose-500 (median lit LED contrast ${led.contrast ? led.contrast.toFixed(2) : "n/a"}:1 >= 4.5)`);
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
  if (w === 375) {
    const m = await p.evaluate(() => {
      const t = document.querySelector(".lilt-texte").getBoundingClientRect();
      const win = document.querySelector("[data-lilt-box]").getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--pad-x"));
      return { l: t.left, r: innerWidth - t.right, pad, wl: win.left };
    });
    ck(Math.abs(m.l - m.pad) <= 0.5 && Math.abs(m.r - m.pad) <= 0.5, `375 Lilt text side margins ${m.l} / ${m.r} px = --pad-x ${m.pad} (plugin window at ${Math.round(m.wl)} px may bleed)`);
  }
  await ctx.close();
});

await safe("375 Tab", async () => {
  const { ctx, p } = await open(375, 812);
  const pre = await p.evaluate(() => ({ hidden: document.querySelector("[data-lilt-controls]").hidden, live: document.querySelector("#lilt").classList.contains("is-live") }));
  let reached = null;
  for (let i = 0; i < 30 && !reached; i++) {
    await p.keyboard.press("Tab");
    reached = await p.evaluate(() => { const a = document.activeElement; return a && a.closest("[data-lilt-controls]") ? `${a.tagName.toLowerCase()}[data-k=${a.dataset.k}] after scrollY ${Math.round(scrollY)}` : null; });
  }
  ck(!pre.hidden && !pre.live && !!reached, `Tab reaches a Lilt control before the engine loads (controls hidden at load: ${pre.hidden}; ${reached || "never reached in 30 Tabs"})`);
  await ctx.close();
});

await safe("375 touch", async () => {
  const { ctx, p } = await open(375, 812, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await goEl(p, "#lilt [data-lilt-box]", -0.25);
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  await p.waitForTimeout(1500);
  const cdp = await ctx.newCDPSession(p);
  const knob = await p.evaluate(() => { const r = document.querySelector("[data-lilt-canvas]").getBoundingClientRect(); return { x: r.left + (65 / 456) * r.width, y: r.top + (120 / 352) * r.height }; });
  const touch = async (pts) => {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: pts[0][0], y: pts[0][1] }] });
    for (const [x, y] of pts.slice(1)) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] }); await p.waitForTimeout(16); }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  const before = await p.evaluate(() => ({ v: document.querySelector('[data-k="pitch"]').value, y: scrollY }));
  const path = Array.from({ length: 13 }, (_, i) => [knob.x + i * 6, knob.y + (i % 2)]);
  await touch(path);
  await p.waitForTimeout(800);
  const after = await p.evaluate(() => ({ v: document.querySelector('[data-k="pitch"]').value, y: scrollY }));
  ck(after.v !== before.v && Math.abs(after.y - before.y) < 1, `375 horizontal touch drag on Pitch changes it without scrolling (value ${before.v} -> ${after.v}, scrollY ${Math.round(before.y)} -> ${Math.round(after.y)})`);
  const vpath = Array.from({ length: 13 }, (_, i) => [knob.x + 40, knob.y + 120 - i * 12]);
  const y0 = await p.evaluate(() => scrollY);
  await touch(vpath);
  await p.waitForTimeout(900);
  const y1 = await p.evaluate(() => scrollY);
  ck(y1 - y0 > 40, `375 vertical swipe on the window still scrolls the page (scrollY +${Math.round(y1 - y0)})`);
  await ctx.close();
});

await safe("BIENTÔT in the page", async () => {
  const { ctx, p } = await open(1440, 900, { javaScriptEnabled: false });
  const vb = await p.evaluate(() => document.querySelector(".lilt-tag svg.led-sign")?.getAttribute("viewBox") || "");
  const h = Number(vb.split(" ")[3]);
  ck(h === 12, `the « … bientôt » LED sign has room for the Ô accent (viewBox ${vb})`);
  await ctx.close();
});

await b.close();
const third = [...hosts].filter((hh) => hh && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(hh));
ck(third.length === 0, `no third-party request ${third.join(",")}`);
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
