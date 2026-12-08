// L'écran LED du plateau (WEB-037, bloc « Cinq murs, une branche pour chacun »). Le moteur de
// kinda-ecran déjà dans le site (panneau.js : LED rondes, joint, lueur ; kit.js : couleurs, trame de
// Bayer) écrit le verbe de la branche active avec la police 5 x 7 (mot.js).
// Léger : une petite source, dessinée seulement quand le mot change ou que la boîte change de taille ;
// aucune boucle au repos. WEB-038 : le pas des LED vient de la largeur de la boîte (environ 128 LED,
// entre 4 et 8 px CSS : des LED qu'on voit, comme dans le bloc Mini Lilt), les cinq verbes sont posés
// ensemble (mot.js poser() : même échelle à 1,7 fois près, deux lignes pour SE RENCONTRER). Le changement de mot suit kinda-ecran
// (fondu « Tramage ») : le mot s'éteint en trame pendant la sortie, le suivant s'allume en trame à
// l'entrée. calme (mouvement réduit) : le mot change d'un coup.
import { creerPanneau } from './panneau.js';
import { C, bayer } from './kit.js';
import { poser } from './mot.js';

// Thèmes de kinda-ecran (src/kit.js THEMES) : « nuit » (LED rose sur prune) et « rose » (LED prune
// sur rose). fond = LED éteinte, texte = LED allumée.
// point : la part du pas prise par une LED ; sur le thème rose, des LED plus pleines pour que le mot
// se lise prune (et non mauve, mélangé au joint) sur téléphone.
export const THEMES = {
  nuit: { fond: '#160610', texte: C.rose, ombre: C.nuit, joint: '#070104', lueur: 0.3, point: 0.8 },
  rose: { fond: C.rose, texte: C.prune, ombre: C.rose, joint: '#c96a9c', lueur: 0.12, point: 0.94 }, // no halo: dark LEDs do not glow
};
// Pas des LED : environ 128 en largeur, au moins 4 px CSS (téléphone), au plus 8.
export const PAS = { colonnes: 128, min: 4, max: 8 };

const creerCanvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

export function creerPlateau(canvas, { mots, theme = 'nuit', calme = false }) {
  const T = THEMES[theme] || THEMES.nuit;
  const pan = creerPanneau(canvas, creerCanvas, { joint: T.joint, lueur: T.lueur, pasCss: PAS, point: T.point });
  let poses = []; // les mots posés sur la grille actuelle (mot.js)
  let actuel = 0;
  let anim = null; // { de, vers, t0, duree, sens: 'sort' | 'entre' }
  let raf = 0;
  const cache = new Map(); // index -> ImageData du mot seul

  function image(i) {
    if (cache.has(i)) return cache.get(i);
    const ctx = pan.sctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = T.fond;
    ctx.fillRect(0, 0, pan.W, pan.H);
    if (i !== null && poses[i]) {
      const { rects } = poses[i];
      // le halo d'abord (LED voisines à peine allumées), puis le mot
      ctx.fillStyle = T.ombre;
      for (const r of rects) ctx.fillRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2);
      ctx.fillStyle = T.texte;
      for (const r of rects) ctx.fillRect(r.x, r.y, r.w, r.h);
    }
    const d = ctx.getImageData(0, 0, pan.W, pan.H);
    cache.set(i, d);
    return d;
  }

  // Trame : un pixel prend la nouvelle image quand le seuil (Bayer + diagonale) est dépassé.
  function trame(a, b, p) {
    const out = pan.sctx.createImageData(pan.W, pan.H);
    const o = out.data, da = a.data, db = b.data, W = pan.W, H = pan.H;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const src = bayer(x, y) * 0.7 + ((x + y) / (W + H)) * 0.3 > p ? da : db;
      const i = (y * W + x) * 4;
      o[i] = src[i]; o[i + 1] = src[i + 1]; o[i + 2] = src[i + 2]; o[i + 3] = 255;
    }
    return out;
  }

  function peindre(d) {
    pan.sctx.putImageData(d, 0, 0);
    pan.present();
  }

  function frame(t) {
    raf = 0;
    if (!anim || !pan.source) return;
    const p = Math.min(1, (t - anim.t0) / anim.duree);
    const vide = image(null);
    if (anim.sens === 'sort') peindre(trame(image(anim.de), vide, p));
    else peindre(trame(vide, image(anim.vers), p));
    if (p < 1) raf = requestAnimationFrame(frame);
    else anim = null;
  }
  const lancer = (a) => {
    anim = { ...a, t0: performance.now() };
    if (!raf) raf = requestAnimationFrame(frame);
  };

  return {
    // la boîte (px CSS) : recalcule la grille, redessine le mot actuel
    taille(w, h, dpr) {
      if (pan.taille(w, h, dpr)) {
        cache.clear();
        poses = poser(mots, pan.W, pan.H);
        // le canvas à la taille exacte de la grille (la boîte coupe la LED qui déborde) : pas de flou
        canvas.style.width = `${(pan.W * pan.pas) / pan.d}px`;
        canvas.style.height = `${(pan.H * pan.pas) / pan.d}px`;
      }
      if (!anim) peindre(image(actuel));
    },
    // mesures pour les tests (WEB-038) : pas des LED et hauteur des capitales de chaque verbe, en px CSS
    mesure() {
      const pas = pan.pas / pan.d;
      return { pas, caps: poses.map((p) => 7 * p.s * pas), lignes: poses.map((p) => p.lignes) };
    },
    // sortie : le mot affiché s'éteint en trame (duree ms)
    sortir(duree) {
      if (calme || !pan.source) return;
      lancer({ de: actuel, sens: 'sort', duree });
    },
    // entrée : le mot i s'allume en trame (ou d'un coup)
    entrer(i, duree) {
      actuel = i;
      if (!pan.source) return;
      if (calme || !duree) { anim = null; peindre(image(i)); return; }
      lancer({ vers: i, sens: 'entre', duree });
    },
    // hors écran : on termine tout de suite, plus aucune image avant le retour
    figer() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      anim = null;
      if (pan.source) peindre(image(actuel));
    },
  };
}
