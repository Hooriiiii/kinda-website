// L'écran LED du plateau (WEB-037, bloc « Cinq murs, une branche pour chacun »). Le moteur de
// kinda-ecran déjà dans le site (panneau.js : LED rondes, joint, lueur ; kit.js : couleurs, trame de
// Bayer) écrit le verbe de la branche active avec la police 5 x 7 (mot.js).
// Léger : une petite source (environ 256 LED de large), dessinée seulement quand le mot change ou que
// la boîte change de taille ; aucune boucle au repos. Le changement de mot suit kinda-ecran
// (fondu « Tramage ») : le mot s'éteint en trame pendant la sortie, le suivant s'allume en trame à
// l'entrée. calme (mouvement réduit) : le mot change d'un coup.
import { creerPanneau } from './panneau.js';
import { C, bayer } from './kit.js';
import { motLed, cadrer } from './mot.js';

// Thèmes de kinda-ecran (src/kit.js THEMES) : « nuit » (LED rose sur prune) et « rose » (LED prune
// sur rose). fond = LED éteinte, texte = LED allumée.
export const THEMES = {
  nuit: { fond: '#160610', texte: C.rose, ombre: C.nuit, joint: '#070104', lueur: 0.3 },
  rose: { fond: C.rose, texte: C.prune, ombre: C.rose, joint: '#c96a9c', lueur: 0.12 }, // no halo: dark LEDs do not glow
};

const creerCanvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

export function creerPlateau(canvas, { mots, theme = 'nuit', calme = false }) {
  const T = THEMES[theme] || THEMES.nuit;
  const pan = creerPanneau(canvas, creerCanvas, { joint: T.joint, lueur: T.lueur });
  const formes = mots.map(motLed);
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
    if (i !== null) {
      const m = formes[i];
      const { s, x, y } = cadrer(m, pan.W, pan.H);
      // le halo d'abord (LED voisines à peine allumées), puis le mot
      ctx.fillStyle = T.ombre;
      for (const r of m.runs) ctx.fillRect(x + r.x * s - 1, y + r.y * s - 1, r.n * s + 2, s + 2);
      ctx.fillStyle = T.fond;
      for (const r of m.runs) ctx.fillRect(x + r.x * s, y + r.y * s, r.n * s, s);
      ctx.fillStyle = T.texte;
      for (const r of m.runs) ctx.fillRect(x + r.x * s, y + r.y * s, r.n * s, s);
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
      if (pan.taille(w, h, dpr)) cache.clear();
      if (!anim) peindre(image(actuel));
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
