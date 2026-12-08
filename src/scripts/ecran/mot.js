// Un mot sur l'écran LED du plateau (WEB-037, bloc « Cinq murs ») : la police pixel 5 x 7 de
// kinda-ecran (src/scripts/lilt/police-pixel.js, segments()), plus les accents du français posés
// au-dessus des capitales (la police les retire : CRÉER doit garder son É, ÊTRE son Ê).
// Partagé par le rendu au build (Services.astro, SVG statique) et par l'écran vivant (plateau.js),
// pour que l'image sans JS et l'image animée soient la même.
import { segments, largeur } from '../lilt/police-pixel.js';

// Deux rangées d'accent puis une rangée vide, au-dessus des 7 rangées de la lettre (5 de large).
const ACCENTS = {
  '́': ['...#.', '..#..'], // aigu
  '̀': ['.#...', '..#..'], // grave
  '̂': ['..#..', '.#.#.'], // circonflexe
  '̈': ['.#.#.', '.....'], // tréma
};
export const HAUT_ACCENT = 3;
export const HAUT_MOT = 7 + HAUT_ACCENT;

// Renvoie { runs: [{ x, y, n }], largeur, hauteur } : suites de pixels allumés, en pixels de police.
export function motLed(mot) {
  const runs = [];
  const lettres = [...String(mot).normalize('NFC')];
  let prefixe = '';
  for (const l of lettres) {
    const x0 = prefixe ? largeur(prefixe) + 1 : 0;
    for (const r of segments(l).runs) runs.push({ x: x0 + r.x, y: r.y + HAUT_ACCENT, n: r.n });
    for (const m of l.normalize('NFD').slice(1)) {
      const a = ACCENTS[m];
      if (!a) continue;
      a.forEach((ligne, y) => {
        for (let k = 0; k < ligne.length; ) {
          if (ligne[k] !== '#') { k++; continue; }
          let n = 0;
          while (ligne[k + n] === '#') n++;
          runs.push({ x: x0 + k, y, n });
          k += n;
        }
      });
    }
    prefixe += l;
  }
  return { runs, largeur: largeur(prefixe), hauteur: HAUT_MOT };
}

// Taille d'un pixel de police (en LED) et origine pour centrer le mot sur une grille de W x H LED.
// Le mot prend au plus 84 % de la largeur et 56 % de la hauteur (marges de l'écran kinda-ecran).
export function cadrer(m, W, H) {
  const s = Math.max(1, Math.min(Math.floor((W * 0.84) / m.largeur), Math.floor((H * 0.56) / m.hauteur)));
  // l'œil centre les capitales, pas la boîte avec ses accents : on remonte de la moitié de l'accent
  const x = Math.floor((W - m.largeur * s) / 2);
  const y = Math.floor((H - (m.hauteur + HAUT_ACCENT) * s) / 2);
  return { s, x, y };
}
