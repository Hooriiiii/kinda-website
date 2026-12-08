/**
 * The dither seam between the light page and the Lilt night block (WEB-030), after
 * kinda-ecran src/ecran.js fondu(): a 4 x 4 Bayer threshold, plus a ramp across the
 * band and a slight diagonal, decides which cells still show the page colour.
 * Shared by the build (static SVG, no JS / reduced motion) and the scrubbed canvas.
 */
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const SEAM_CELL = 8; // CSS px per cell
export const SEAM_ROWS = 12; // 96 px band
/** Resting coverage: how far the night has eaten the band when nothing scrubs. */
export const SEAM_REST = 0.6;

/**
 * Threshold of a cell: the page colour stays while threshold > p.
 * `edge` = 0 for the row touching the page, 1 for the row touching the night.
 */
export function seuil(x: number, y: number, edge: number, diag: number) {
  return BAY[(y & 3) * 4 + (x & 3)] * 0.5 + (1 - edge) * 0.4 + diag * 0.1;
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
