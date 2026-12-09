/**
 * Page side of the #lilt LED screen (WEB-030, WEB-035, WEB-039). Loaded with import() only when the
 * block is about one viewport away (section.ts). The drawing runs in a Worker on an OffscreenCanvas
 * (moteur.js); this file only sizes the screen to the block, runs it while it is near and the tab is
 * shown, forwards the pass button, and mirrors the current scene (data-scene, data-ecran: its kinda-ecran scenes, data-plugin-rect, data-logo-rect, data-indice) for
 * the cursor and the tests. Browsers without transferControlToOffscreen run the same engine here,
 * capped at 24 fps. Never asks for the microphone, never plays sound.
 */
import { POLICE_LILT, PAS_ECRAN } from "./constantes.js";
import { grille } from "../ecran/panneau.js";

type Msg = { type: string; [k: string]: unknown };
type Moteur = { recevoir: (m: Msg) => void };

/** « Lilt » under the plugin logo, in the site's self-hosted Archivo Narrow, as a bitmap for the engine.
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
  const canvas = root.querySelector<HTMLCanvasElement>("[data-lilt-ecran]");
  const passer = root.querySelector<HTMLButtonElement>("[data-lilt-passer]");
  let textes: unknown = null;
  try { textes = JSON.parse(root.dataset.liltTextes || "null"); } catch { textes = null; }
  if (!canvas || !textes) return;
  // the pass hint: « TOUCHE » wording on touch screens (WEB-040)
  const tx = textes as { pluginInvite?: string; pluginInviteTouch?: string };
  if (tx.pluginInviteTouch && window.matchMedia("(pointer: coarse)").matches) tx.pluginInvite = tx.pluginInviteTouch;

  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const fps = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 ? 24 : 30;
  const lilt = await imageLilt();

  let envoyer: (m: Msg) => void;
  const recevoir = (m: Msg) => {
    if (m.type === "pret") root.classList.add("is-live");
    else if (m.type === "scene") { root.dataset.scene = String(m.id); root.dataset.ecran = String(m.ecran); }
    else if (m.type === "plugin") root.dataset.pluginRect = JSON.stringify(m.r);
    else if (m.type === "indice") root.dataset.indice = JSON.stringify(m.r);
    else if (m.type === "logo") root.dataset.logoRect = JSON.stringify(m.r);
  };

  if ("transferControlToOffscreen" in canvas && typeof Worker === "function") {
    const off = canvas.transferControlToOffscreen();
    const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => recevoir(data);
    worker.onerror = () => root.classList.remove("is-live");
    const t: Transferable[] = [off];
    if (lilt) t.push(lilt.image);
    worker.postMessage({ type: "init", canvas: off, fps, calme, lilt, textes }, t);
    envoyer = (m) => worker.postMessage(m);
  } else {
    const { creerMoteur } = await import("./moteur.js");
    // results arrive on the next task, as they would from a Worker
    const m = creerMoteur(canvas, {
      envoyer: (msg: Msg) => queueMicrotask(() => recevoir(msg)),
      creerCanvas: (w: number, h: number) => Object.assign(document.createElement("canvas"), { width: w, height: h }),
      fps: Math.min(fps, 24),
      calme,
      lilt,
      textes,
    }) as Moteur;
    envoyer = (msg) => m.recevoir(msg);
  }

  // ---- size: the whole block, a whole number of device pixels per LED ----
  const taille = () => {
    const r = root.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    const g = grille(r.width, r.height, dpr, PAS_ECRAN);
    canvas.style.width = `${g.cssW}px`;
    canvas.style.height = `${g.cssH}px`;
    envoyer({ type: "taille", w: r.width, h: r.height, dpr });
  };
  new ResizeObserver(taille).observe(root);
  taille();

  // ---- run only near the viewport, never in a hidden tab ----
  let visible = false;
  const activer = () => envoyer({ type: "actif", on: visible && !document.hidden });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; activer(); }, { rootMargin: "200px 0px" }).observe(root);
  document.addEventListener("visibilitychange", activer);

  // ---- click, tap, Enter or Space: the scene dissolves, the next one comes ----
  passer?.addEventListener("click", () => envoyer({ type: "passer" }));
}
