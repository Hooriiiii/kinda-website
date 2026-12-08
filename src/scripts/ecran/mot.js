// Les verbes sur l'écran LED du plateau (WEB-037, bloc « Cinq murs ») : la police pixel 5 x 7 de
// kinda-ecran (src/scripts/lilt/police-pixel.js, segments(), accents compris : CRÉER garde son É).
// Partagé par le rendu au build (Services.astro, SVG statique) et par l'écran vivant (plateau.js),
// pour que l'image sans JS et l'image animée soient la même.
// WEB-038 : les cinq verbes se lisent à la même échelle, à peu près. Chaque verbe prend la plus grande
// taille entière qui tient (sur une ligne, ou sur deux s'il a une espace : SE / RENCONTRER), puis
// toutes les tailles sont plafonnées à 1,7 fois la plus petite : la hauteur des capitales varie au plus
// de 1,7 fois d'un verbe à l'autre (avant : 3,5 fois).
import { segments, HAUT_ACCENT, HAUTEUR } from '../lilt/police-pixel.js';

export const ECART_MAX = 1.7;
// une ligne de mot : l'accent au-dessus (3 rangées) puis la lettre (7)
const LIGNE = HAUT_ACCENT + HAUTEUR;
// marges de l'écran : le bloc de texte prend au plus 94 % de la largeur et 72 % de la hauteur
const LARGE = 0.94;
const HAUT = 0.72;

// Les découpes possibles d'un mot : une ligne, ou deux à l'espace la plus proche du milieu.
function decoupes(mot) {
  const m = String(mot).trim();
  const out = [[m]];
  const espaces = [...m.matchAll(/ /g)].map((x) => x.index);
  if (espaces.length) {
    const i = espaces.reduce((a, b) => (Math.abs(b - m.length / 2) < Math.abs(a - m.length / 2) ? b : a));
    out.push([m.slice(0, i), m.slice(i + 1)]);
  }
  return out.map((lignes) => {
    const segs = lignes.map((l) => segments(l));
    return { segs, w: Math.max(...segs.map((s) => s.largeur)), h: segs.length * LIGNE };
  });
}
const tient = (d, W, H) => Math.min(Math.floor((W * LARGE) / d.w), Math.floor((H * HAUT) / d.h));

/**
 * Pose les mots sur une grille de W x H LED. Renvoie, pour chaque mot, { s, lignes, rects } :
 * s = taille d'un pixel de police en LED, rects = suites de LED allumées { x, y, w, h } en LED.
 */
export function poser(mots, W, H) {
  const choix = mots.map((m) => decoupes(m));
  const meilleur = choix.map((ds) => Math.max(1, ...ds.map((d) => tient(d, W, H))));
  const plafond = Math.max(1, Math.floor(Math.min(...meilleur) * ECART_MAX));
  return choix.map((ds, k) => {
    const s = Math.min(meilleur[k], plafond);
    // une ligne si elle tient à cette taille, sinon la découpe qui tient
    const d = ds.find((x) => tient(x, W, H) >= s) || ds[ds.length - 1];
    // l'œil centre les capitales, pas la boîte avec l'accent de la première ligne
    const y0 = Math.floor((H - (d.h - HAUT_ACCENT) * s) / 2) - HAUT_ACCENT * s;
    const rects = [];
    d.segs.forEach((seg, i) => {
      const x0 = Math.floor((W - seg.largeur * s) / 2);
      const yl = y0 + (i * LIGNE + HAUT_ACCENT) * s;
      for (const r of seg.runs) rects.push({ x: x0 + r.x * s, y: yl + r.y * s, w: r.n * s, h: s });
    });
    return { s, lignes: d.segs.length, rects };
  });
}
