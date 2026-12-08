/**
 * Page side of the Mini Lilt mockup (WEB-030). Loaded with import() only when the
 * section is about one viewport away (section.ts). The drawing runs in a Worker on an
 * OffscreenCanvas (moteur.js); this file only forwards gestures in LED coordinates,
 * keeps the accessible sliders in sync, sizes the panel and pauses it off screen.
 * Browsers without transferControlToOffscreen run the same engine here, capped.
 * Never asks for the microphone, never plays sound.
 *
 * WEB-035: the block is one LED screen (kinda-ecran's engine, ../ecran/), a second canvas behind the
 * whole section, drawn in the same Worker loop. This file sizes it to the section, sends it the zones
 * of the page (title band, text, plugin window, ticker) and runs both only while the section is near.
 * The plugin window gets an integer device-pixel scale of its 456 x 352 window (crisp, like the real
 * plugin) whenever that gives at least 300 CSS px; narrower phones fit the width instead.
 */
import { BOUTONS } from "./etat.js";
import { W, H, POLICE_LILT, DEPART } from "./constantes.js";
import { grille } from "../ecran/panneau.js";

/** Largest window <= 912 CSS px (the reference at x2) at an integer device-pixel scale. */
export function largeurFenetre(dispo: number, dpr: number) {
  const max = Math.min(dispo, 912);
  const s = Math.floor((max * dpr) / W);
  const css = (s * W) / dpr;
  return s >= 1 && css >= Math.min(300, max) ? css : max;
}

type Msg = { type: string; [k: string]: unknown };
type Moteur = { recevoir: (m: Msg) => void };

const BOOT_KEY = "kinda-lilt-boot";
const dejaVu = () => {
  try {
    const v = sessionStorage.getItem(BOOT_KEY) === "1";
    sessionStorage.setItem(BOOT_KEY, "1");
    return v;
  } catch {
    return false;
  }
};

/** « Lilt » under the logo, in the site's self-hosted Archivo Narrow, as a bitmap for the engine.
 *  WEB-038: rose-50 (the charter's lightest tone, ui.js C.pale), never pure white. */
const ROSE_50 = "#FFF7FA";
async function imageLilt() {
  const k = 4;
  try {
    await Promise.race([document.fonts.load(`${POLICE_LILT}px "Archivo Narrow"`), new Promise((r) => setTimeout(r, 800))]);
  } catch { /* the fallback face is fine */ }
  const c = document.createElement("canvas");
  c.width = 32 * k;
  c.height = 16 * k;
  const x = c.getContext("2d");
  if (!x || typeof createImageBitmap !== "function") return null;
  const oy = 13 * k;
  x.font = `${POLICE_LILT * k}px "Archivo Narrow", "Arial Narrow", sans-serif`;
  x.textAlign = "center";
  x.textBaseline = "alphabetic";
  x.fillStyle = x.strokeStyle = ROSE_50;
  x.lineWidth = 0.6 * k;
  x.lineJoin = "round";
  x.fillText("Lilt", c.width / 2, oy);
  x.strokeText("Lilt", c.width / 2, oy);
  return { image: await createImageBitmap(c), ox: c.width / 2 / k, oy: oy / k, k };
}

export async function monter(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>("[data-lilt-box]");
  const canvas = root.querySelector<HTMLCanvasElement>("[data-lilt-canvas]");
  const controls = root.querySelector<HTMLElement>("[data-lilt-controls]");
  if (!box || !canvas || !controls) return;
  const ecran = root.querySelector<HTMLCanvasElement>("[data-lilt-ecran]");
  let textes: { eyebrow: string; title: string; tag: string } | null = null;
  try { textes = JSON.parse(root.dataset.liltTextes || "null"); } catch { textes = null; }
  const avecEcran = !!(ecran && textes);

  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const fps = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 ? 24 : 30;
  const lilt = await imageLilt();
  const debug = /[?&]lilt-debug\b/.test(location.search);

  let envoyer: (m: Msg, t?: Transferable[]) => void;
  const recevoir = (m: Msg) => {
    if (m.type === "pret") pret();
    else if (m.type === "curseur") canvas.style.cursor = String(m.c);
    else if (m.type === "valeurs") syncControls(m.v as Record<string, number | boolean>);
    else if (m.type === "cout") root.dataset.liltCout = `${(m.ms as number).toFixed(2)}ms@${m.fps}`;
  };

  if ("transferControlToOffscreen" in canvas && typeof Worker === "function") {
    const off = canvas.transferControlToOffscreen();
    const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => recevoir(data);
    worker.onerror = () => root.classList.remove("is-live");
    const t: Transferable[] = [off];
    if (lilt) t.push(lilt.image);
    let offEcran: OffscreenCanvas | null = null;
    if (avecEcran) { offEcran = ecran!.transferControlToOffscreen(); t.push(offEcran); }
    worker.postMessage({ type: "init", canvas: off, fps, calme, lilt, ecran: offEcran, textes: avecEcran ? textes : null }, t);
    envoyer = (m, tr) => worker.postMessage(m, tr ?? []);
  } else {
    const { creerMoteur } = await import("./moteur.js");
    let moteur: Moteur | null = null;
    // results arrive on the next task, as they would from a Worker
    const m = creerMoteur(canvas, {
      envoyer: (msg: Msg) => queueMicrotask(() => recevoir(msg)),
      creerCanvas: (w: number, h: number) => Object.assign(document.createElement("canvas"), { width: w, height: h }),
      fps: Math.min(fps, 24),
      calme,
      lilt,
      ecran: avecEcran ? ecran : null,
      textes: avecEcran ? textes : null,
    }) as Moteur;
    moteur = m;
    envoyer = (msg) => moteur?.recevoir(msg);
  }

  // ---- size: the window width at an integer scale; the box keeps the 456 / 352 ratio ----
  const cadre = box.parentElement!;
  const placer = () => {
    const w = largeurFenetre(cadre.clientWidth, window.devicePixelRatio || 1);
    box.style.width = `${w}px`;
  };
  const taille = () => {
    const r = box.getBoundingClientRect();
    envoyer({ type: "taille", w: r.width, h: r.height, dpr: window.devicePixelRatio || 1 });
  };
  new ResizeObserver(placer).observe(cadre);
  placer();
  new ResizeObserver(taille).observe(box);
  taille();

  // ---- the LED screen: the whole section, a whole number of device pixels per LED ----
  if (avecEcran) {
    const zone = (el: Element | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect(), o = root.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    const ecranTaille = () => {
      const r = root.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      const g = grille(r.width, r.height, dpr);
      ecran!.style.width = `${g.cssW}px`;
      ecran!.style.height = `${g.cssH}px`;
      envoyer({ type: "ecran-taille", w: r.width, h: r.height, dpr });
      envoyer({ type: "ecran-zones", z: {
        titre: zone(root.querySelector("[data-zone='titre']")),
        texte: zone(root.querySelector("[data-zone='texte']")),
        plugin: zone(box),
        bandeau: zone(root.querySelector("[data-zone='bandeau']")),
      } });
    };
    new ResizeObserver(ecranTaille).observe(root);
    new ResizeObserver(ecranTaille).observe(box);
    ecranTaille();
  }

  // ---- run only near the viewport, never in a hidden tab ----
  let visible = false;
  let ratio = 0;
  const activer = () => envoyer({ type: "actif", on: visible && !document.hidden });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; activer(); }, { rootMargin: "200px 0px" }).observe(root);
  document.addEventListener("visibilitychange", activer);
  let attendBoot = false;
  const boot = () => {
    if (!attendBoot) return;
    attendBoot = false;
    envoyer({ type: "demarrer", mode: dejaVu() ? "ouvert" : "boot" });
  };
  new IntersectionObserver(([e]) => { ratio = e.intersectionRatio; if (ratio >= 0.4) boot(); }, { threshold: [0, 0.4] }).observe(box);

  // First frame drawn: the canvas replaces the poster. If the visitor is already looking
  // at the panel, it opens straight away (no boot over a poster they were reading).
  let estPret = false;
  function pret() {
    if (estPret) return;
    estPret = true;
    if (calme || ratio >= 0.4) {
      dejaVu();
      envoyer({ type: "demarrer", mode: "ouvert" });
    } else attendBoot = true;
    root.classList.add("is-live");
    // the native controls work before the engine (WEB-038): a value changed meanwhile is sent now
    for (const el of inputs) {
      const k = el.dataset.k!;
      if (el instanceof HTMLInputElement && el.type === "checkbox") {
        if (el.checked !== el.defaultChecked) envoyer({ type: "stutter", on: el.checked });
      } else if (el instanceof HTMLSelectElement) {
        if (!el.options[el.selectedIndex]?.defaultSelected) envoyer({ type: k, i: Number(el.value) });
      } else if (Number(el.value) !== (DEPART.v as Record<string, number>)[k]) envoyer({ type: "regler", k, v: Number(el.value) });
    }
    if (debug) setInterval(() => envoyer({ type: "cout" }), 1000);
  }
  // A worker that never answers leaves the poster in place.

  // ---- gestures, in LED coordinates ----
  const versLed = (ev: PointerEvent | WheelEvent | MouseEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) / r.width) * W, y: ((ev.clientY - r.top) / r.height) * H };
  };
  const geste = (type: string, ev: PointerEvent | MouseEvent, extra: Record<string, unknown> = {}) =>
    envoyer({ type: "geste", g: { type, ...versLed(ev), doigt: (ev as PointerEvent).pointerType === "touch", shift: ev.shiftKey, ...extra } });

  let move: PointerEvent | null = null;
  canvas.addEventListener("pointerdown", (ev) => {
    if (ev.button > 0) return;
    if (ev.pointerType !== "touch") {
      ev.preventDefault();
      canvas.setPointerCapture(ev.pointerId);
      box.focus({ preventScroll: true });
    }
    geste("down", ev);
  });
  canvas.addEventListener("pointermove", (ev) => {
    const first = !move;
    move = ev;
    if (first) requestAnimationFrame(() => { if (move) geste("move", move); move = null; });
  });
  const flush = () => { if (move) { geste("move", move); move = null; } };
  canvas.addEventListener("pointerup", (ev) => { flush(); geste("up", ev); });
  canvas.addEventListener("pointercancel", (ev) => { flush(); geste("cancel", ev); });
  canvas.addEventListener("pointerleave", (ev) => { if (ev.pointerType !== "touch") geste("leave", ev); });
  canvas.addEventListener("dblclick", (ev) => geste("dbl", ev));
  // Wheel never steals the page scroll: it turns a control only while the demo has focus.
  canvas.addEventListener("wheel", (ev) => {
    if (!box.contains(document.activeElement)) return;
    ev.preventDefault();
    ev.stopPropagation();
    geste("molette", ev, { dy: ev.deltaY });
  }, { passive: false });

  // Fast scroll (Lenis velocity) shifts a few LED rows for one frame, at most twice a second.
  let glitchA = 0;
  window.addEventListener("scroll", () => {
    const v = Math.abs(window.__lenis?.velocity ?? 0);
    const now = performance.now();
    if (visible && !calme && v > 25 && now - glitchA > 500) { glitchA = now; envoyer({ type: "glitch" }); }
  }, { passive: true });

  // ---- accessible controls: native sliders, a switch and two lists ----
  const semitones = controls.dataset.semitones || "";
  const texteValeur = (k: string, v: number) => {
    const b = BOUTONS[k as keyof typeof BOUTONS];
    const n = b.fmt(v).replace(".", ",");
    return b.unite === "ST" ? `${n} ${semitones}` : `${n} %`;
  };
  const inputs = Array.from(controls.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-k]"));
  for (const el of inputs) {
    const k = el.dataset.k!;
    if (el instanceof HTMLInputElement && el.type === "range") el.setAttribute("aria-valuetext", texteValeur(k, Number(el.value)));
    el.addEventListener("focus", () => envoyer({ type: "focus", k }));
    el.addEventListener("blur", () => envoyer({ type: "focus", k: null }));
    el.addEventListener("input", () => {
      if (el instanceof HTMLInputElement && el.type === "checkbox") envoyer({ type: "stutter", on: el.checked });
      else if (k === "motif" || k === "sat") envoyer({ type: k, i: Number(el.value) });
      else {
        envoyer({ type: "regler", k, v: Number(el.value) });
        el.setAttribute("aria-valuetext", texteValeur(k, Number(el.value)));
      }
    });
    // keep the focused control's caption in the panel after a value change
    el.addEventListener("change", () => envoyer({ type: "focus", k }));
  }
  function syncControls(v: Record<string, number | boolean>) {
    for (const el of inputs) {
      const k = el.dataset.k!;
      if (el instanceof HTMLInputElement && el.type === "checkbox") el.checked = Boolean(v.stutterOn);
      else if (k in v && document.activeElement !== el) {
        el.value = String(v[k]);
        if (el instanceof HTMLInputElement) el.setAttribute("aria-valuetext", texteValeur(k, Number(v[k])));
      }
    }
  }
}
