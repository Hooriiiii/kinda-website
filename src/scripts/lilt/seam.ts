/**
 * Scrubbed dither seams around the Lilt night block (WEB-030, Inès §4.2 and §4.4).
 * WEB-038 (Hugo 2): both seams rest at a visible 4-5 row dither band (SEAM_REST) across the
 * full width, no diagonal. Top: as the section top travels from 100 % to 25 % of the viewport,
 * the band slides from the page side (p 0.3) to its rest. Bottom: as the section bottom travels
 * from 100 % to 25 %, it slides from the night side (p 0.7) to its rest. A strip canvas at 1/8 resolution,
 * one cell = 8 CSS px, pixelated; redrawn only while its value changes (one path,
 * a few hundred rects). Without JS, or with reduced motion, the static SVG from the
 * build stays (see LiltScreen.astro).
 */
import { onScrollFrame } from "../lib";
import { SEAM_CELL, SEAM_ROWS, SEAM_REST, seuil } from "./seuil";

const SCRUB = 0.2; // how far from rest the band starts

const clamp = (v: number) => Math.max(0, Math.min(1, v));
type Band = { el: HTMLElement; side: "top" | "bottom"; canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; cols: number; last: number; color: string };

export function seams(root: HTMLElement) {
  const bands = Array.from(root.querySelectorAll<HTMLElement>("[data-seam]")).map((el): Band => {
    const side = el.dataset.seam === "bottom" ? "bottom" : "top";
    const canvas = document.createElement("canvas");
    canvas.className = "lilt-seam-canvas";
    el.append(canvas);
    el.classList.add("is-live");
    const ctx = canvas.getContext("2d")!;
    return { el, side, canvas, ctx, cols: 0, last: -1, color: "" };
  });
  if (!bands.length) return;

  const draw = (b: Band, p: number) => {
    const { ctx, cols, side } = b;
    ctx.clearRect(0, 0, cols, SEAM_ROWS);
    ctx.fillStyle = b.color;
    ctx.beginPath();
    for (let y = 0; y < SEAM_ROWS; y++) {
      const edge = side === "top" ? y / (SEAM_ROWS - 1) : 1 - y / (SEAM_ROWS - 1);
      for (let x = 0; x < cols; ) {
        if (seuil(x, y, edge, 0.5) <= p) { x++; continue; }
        let n = 1;
        while (x + n < cols && seuil(x + n, y, edge, 0.5) > p) n++;
        ctx.rect(x, y, n, 1);
        x += n;
      }
    }
    ctx.fill();
  };

  const resize = () => {
    for (const b of bands) {
      b.cols = Math.ceil(b.el.clientWidth / SEAM_CELL) + 1;
      b.canvas.width = b.cols;
      b.canvas.height = SEAM_ROWS;
      b.canvas.style.width = `${b.cols * SEAM_CELL}px`;
      b.color = getComputedStyle(b.el).color;
      b.last = -1;
    }
  };
  const update = () => {
    const vh = window.innerHeight || 1;
    const r = root.getBoundingClientRect();
    for (const b of bands) {
      let p: number;
      if (b.side === "top") p = SEAM_REST - SCRUB * (1 - clamp((vh - r.top) / (vh * 0.75)));
      else p = SEAM_REST + SCRUB * (1 - clamp((vh - r.bottom) / (vh * 0.75)));
      const q = Math.round(p * 64) / 64;
      if (q === b.last) continue;
      b.last = q;
      draw(b, q);
    }
  };
  resize();
  new ResizeObserver(() => { resize(); update(); }).observe(root);
  onScrollFrame(update);
}
