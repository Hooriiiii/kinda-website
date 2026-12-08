/**
 * The dither seam between the light page and the Lilt night block (WEB-030), after
 * kinda-ecran src/ecran.js fondu(): a 4 x 4 Bayer threshold, plus a ramp across the
 * band and an optional slight diagonal, decides which cells still show the page colour.
 * Shared by the build (static SVG, no JS / reduced motion) and the scrubbed canvas.
 * WEB-038: the ramp weighs more than the Bayer noise, so at rest the mixed rows form one
 * visible dither band of 4-5 rows (of 12) across the full width, page colour above it on
 * the page side and night below it, instead of a hard cut or a sparse scatter.
 */
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const SEAM_CELL = 8; // CSS px per cell
export const SEAM_ROWS = 12; // 96 px band
/** Resting coverage: how far the night has eaten the band when nothing scrubs (the band is centred). */
export const SEAM_REST = 0.5;
// A row only meets 4 of the 16 Bayer thresholds (spread 0.625): mixed rows = 0.625 x NOISE / RAMP x 11 = 4.6.
const NOISE = 0.4;
const RAMP = 0.6;

/**
 * Threshold of a cell: the page colour stays while threshold > p.
 * `edge` = 0 for the row touching the page, 1 for the row touching the night.
 * `diag` in 0..1 shifts the band a little along the width (0.5 = no shift).
 */
export function seuil(x: number, y: number, edge: number, diag: number) {
  return BAY[(y & 3) * 4 + (x & 3)] * NOISE + (1 - edge) * RAMP + (diag - 0.5) * 0.06;
}

/** Runs of page-coloured cells as an SVG path (one LED cell = 1 unit). */
export function seamPath(cols: number, rows: number, p: number, side: "top" | "bottom", diagonal = true) {
  let d = "";
  for (let y = 0; y < rows; y++) {
    const edge = side === "top" ? y / (rows - 1) : 1 - y / (rows - 1);
    let x = 0;
    while (x < cols) {
      const keep = (c: number) => seuil(c, y, edge, diagonal ? c / cols : 0.5) > p;
      if (!keep(x)) { x++; continue; }
      let n = 0;
      while (x + n < cols && keep(x + n)) n++;
      d += `M${x} ${y}h${n}v1h-${n}z`;
      x += n;
    }
  }
  return d;
}
