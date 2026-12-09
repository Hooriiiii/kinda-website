// L'écran LED du bloc #lilt (WEB-043 ; WEB-039 et WEB-035 avant), repris de kinda-ecran/src/ecran.js
// (Théo) : la boucle de scènes, la transition en trame de Bayer (l'ancienne image reste là où le seuil
// n'est pas atteint, le seuil avance aussi en diagonale), le thème « nuit », le rendu LED du panneau
// (panneau.js).
// WEB-043 : les scènes sont celles de kinda-ecran (scenes.js), dessinées à SA résolution : un calque
// d'environ 256 pixels de large (1 pixel logique = k x k LED, k entier), comme le 256 x 144 de
// kinda-ecran, agrandi sans lissage sur la grille du bloc ; les calques hors écran de kinda-ecran
// (moteur.js fabriqueCalques) sont des OffscreenCanvas à la taille de ce calque. La scène du plugin
// (fin) et l'invitation à passer restent à la pleine finesse de la grille.
// passer() (clic, toucher, Entrée ou Espace sur le bouton de la page) dissout la scène en cours en trame
// et passe à la suivante. Sans DOM ni clavier : il tourne dans le Worker (moteur.js).
// Mouvement réduit : une affiche fixe (le logo, le nom et la gamme) ; passer() montre l'image posée de la
// scène suivante (sa « pose »), d'un coup ; rien ne se redessine sans raison.
import { creerPanneau } from './panneau.js';
import { P, bayer } from './kit.js';
import { scenes as creerScenes, affiche, indice, reserver, reserveIndice } from './scenes.js';
import { PAS_ECRAN } from '../lilt/constantes.js';
import { SEAM_CELL, SEAM_ROWS } from '../lilt/seuil';

const DUREE_TRANSITION = 0.7;
const DUREE_PASSER = 0.45;
const LARGEUR_ECRAN = 256; // kinda-ecran : 256 x 144 par défaut

export function creerEcran(canvas, { creerCanvas, calme = false, textes, fenetre, signaler }) {
  const pan = creerPanneau(canvas, creerCanvas, { joint: P.joint, pasCss: PAS_ECRAN });
  const SCENES = creerScenes(textes, fenetre);
  const AFFICHE = affiche(textes);
  let i = calme ? -1 : 0, t0 = null, trans = -1, tTrans = 0, dureeTrans = DUREE_TRANSITION;
  let avant = null, demande = false, sale = true, place = null, placeIndice = null;
  // le calque de kinda-ecran : Wl x Hl pixels logiques, k LED chacun
  let k = 1, Wl = 0, Hl = 0, lc = null, lctx = null, cache = new Map();
  const calque = (n = 0, reel = false, q = 1) => {
    const w = Wl * q, h = Hl * q, cle = `${n}:${w}x${h}`;
    if (!cache.has(cle)) cache.set(cle, creerCanvas(w, h).getContext('2d', { willReadFrequently: true }));
    const c = cache.get(cle);
    c.setTransform(1, 0, 0, 1, 0, 0);
    return c;
  };

  const scene = () => (i < 0 ? AFFICHE : SCENES[i]);
  // la page lit la scène en cours (data-scene : l'id du texte, data-ecran : la scène de kinda-ecran) et,
  // pour le plugin, sa place en pixels CSS (tests, curseur)
  const annoncer = () => signaler({ type: 'scene', id: scene().id, ecran: scene().ecran });
  const placer = (r) => {
    const q = pan.pas / pan.d;
    const css = { x: r.x * q, y: r.y * q, w: r.w * q, h: r.h * q, ...(r.dw ? { dw: r.dw * q } : {}) };
    const cle = JSON.stringify(css);
    if (cle !== place) { place = cle; signaler({ type: 'plugin', r: css }); }
  };
  // l'invitation à passer (WEB-040) : sa place en pixels CSS et son texte, pour les tests
  const placerIndice = (r) => {
    const q = pan.pas / pan.d;
    const cle = JSON.stringify({ x: r.x * q, y: r.y * q, w: r.w * q, h: r.h * q, txt: textes.pluginInvite });
    if (cle !== placeIndice) { placeIndice = cle; signaler({ type: 'indice', r: JSON.parse(cle) }); }
  };

  function aller(t, n, duree) {
    // l'image d'avant : la dernière dessinée (encore dans la source)
    avant = calme ? null : pan.sctx.getImageData(0, 0, pan.W, pan.H);
    i = ((n % SCENES.length) + SCENES.length) % SCENES.length;
    t0 = t; trans = calme ? -1 : 0; tTrans = t; dureeTrans = duree;
    if (scene().plugin) fenetre.ouvrir(0);
    annoncer();
  }

  // Transition en trame sur toute la grille (kinda-ecran ecran.js, fondu()).
  function fondu(ctx, p) {
    const a = avant.data, W = pan.W, H = pan.H;
    const img = ctx.getImageData(0, 0, W, H), d = img.data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (bayer(x, y) * 0.6 + ((x + y) / (W + H)) * 0.4 > p) {
        const j = (y * W + x) * 4;
        d[j] = a[j]; d[j + 1] = a[j + 1]; d[j + 2] = a[j + 2];
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  let tDernier = 0;
  function image(t = tDernier) {
    tDernier = t;
    if (!pan.source) return;
    if (calme && !sale) return;
    sale = false;
    if (t0 === null) { t0 = t; if (scene().plugin) fenetre.ouvrir(0); annoncer(); }
    if (demande) { demande = false; aller(t, i + 1, DUREE_PASSER); }
    else if (!calme && t - t0 > scene().duree) aller(t, i + 1, DUREE_TRANSITION);
    const ctx = pan.sctx, W = pan.W, H = pan.H, sc = scene();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    // mouvement réduit : l'image posée de la scène
    const ts = calme ? sc.pose ?? Math.min(sc.duree, 9) - 0.05 : t - t0;
    // l'invitation à passer, fixe, au-dessus du joint du bas, sur toutes les scènes ; les scènes gardent
    // leur texte au-dessus d'elle et sous le joint du haut
    const joint = Math.ceil((SEAM_CELL * SEAM_ROWS) / (pan.pas / pan.d));
    if (sc.fin) {
      reserver(joint, reserveIndice(joint));
      sc.dessin(ctx, ts, { W, H, P, place: placer });
    } else {
      reserver(Math.ceil(joint / k), Math.ceil(reserveIndice(joint) / k));
      lctx.setTransform(1, 0, 0, 1, 0, 0);
      lctx.imageSmoothingEnabled = false;
      sc.dessin(lctx, ts, { W: Wl, H: Hl, P, calque });
      ctx.drawImage(lc, 0, 0, Wl * k, Hl * k);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const ri = indice(ctx, textes.pluginInvite, W, H, joint);
    if (ri) placerIndice(ri);
    if (trans >= 0 && avant && avant.width === W && avant.height === H) {
      const p = (t - tTrans) / dureeTrans;
      if (p < 1) fondu(ctx, p); else trans = -1;
    }
    pan.present();
  }

  return {
    image,
    taille(w, h, dpr) {
      if (pan.taille(w, h, dpr)) {
        avant = null; trans = -1; place = null; placeIndice = null;
        k = Math.max(1, Math.round(pan.W / LARGEUR_ECRAN));
        Wl = Math.ceil(pan.W / k); Hl = Math.ceil(pan.H / k);
        lc = creerCanvas(Wl, Hl);
        lctx = lc.getContext('2d', { willReadFrequently: true });
        cache = new Map();
      }
      sale = true;
      if (calme || t0 !== null) image();
    },
    // passer : la scène suivante (dissoute en trame ; d'un coup en mouvement réduit)
    passer() { demande = true; sale = true; if (calme) image(); },
    scene: () => scene(),
  };
}
