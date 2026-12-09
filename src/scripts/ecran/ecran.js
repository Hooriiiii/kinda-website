// L'écran LED du bloc #lilt (WEB-047 ; WEB-043, WEB-039 et WEB-035 avant), repris de kinda-ecran/src/ecran.js
// (Théo) : la boucle de scènes, la transition en trame de Bayer, le thème « nuit », le rendu LED du
// panneau (panneau.js).
// WEB-047 : un seul fond, le champ d'étoiles (scenes.js etoiles()), dessiné à chaque image au temps de la
// page : un changement de scène ne le coupe jamais. Les scènes ne dessinent que leur premier plan (le logo,
// le message) sur un calque transparent ; la transition en trame ne mêle que ces premiers plans (l'ancienne
// scène continue de bouger pendant qu'elle part). Plus de joints tramés : le bloc a des bords nets ; une
// marge de 24 px CSS en haut et en bas.
// Les scènes sont dessinées à la résolution de kinda-ecran : un calque d'environ 256 pixels de large
// (1 pixel logique = k x k LED, k entier), agrandi sans lissage sur la grille du bloc ; la scène du plugin
// (fin) et l'invitation à passer restent à la pleine finesse de la grille.
// passer() (clic, toucher, Entrée ou Espace sur le bouton de la page) passe à la scène suivante.
// Sans DOM ni clavier : il tourne dans le Worker (moteur.js).
// Mouvement réduit : une affiche fixe (étoiles arrêtées, le logo KINDA mini et son message) ; passer()
// montre l'image posée de la scène suivante (sa « pose »), d'un coup ; rien ne se redessine sans raison.
import { creerPanneau } from './panneau.js';
import { P, bayer } from './kit.js';
import { scenes as creerScenes, affiche, indice, reserver, reserveIndice, etoiles, disposition } from './scenes.js';
import { PAS_ECRAN } from '../lilt/constantes.js';

const DUREE_TRANSITION = 0.7;
const DUREE_PASSER = 0.45;
const LARGEUR_ECRAN = 256; // kinda-ecran : 256 x 144 par défaut
const MARGE_CSS = 24; // px CSS gardés en haut et en bas de la zone des scènes
const T_CALME = 2; // l'instant des étoiles arrêtées (mouvement réduit)

export function creerEcran(canvas, { creerCanvas, calme = false, textes, fenetre, signaler }) {
  const pan = creerPanneau(canvas, creerCanvas, { joint: P.joint, pasCss: PAS_ECRAN });
  const SCENES = creerScenes(textes, fenetre);
  const AFFICHE = affiche(textes);
  let i = calme ? -1 : 0, t0 = null, trans = -1, tTrans = 0, dureeTrans = DUREE_TRANSITION;
  let ancien = null, demande = false, sale = true, place = null, placeIndice = null, placeLogo = null;
  // le calque de kinda-ecran : Wl x Hl pixels logiques, k LED chacun ; lc : les étoiles, lf : un premier
  // plan logique ; pa, pb : les premiers plans (scène en cours, scène qui part) à la finesse de la grille
  let k = 1, Wl = 0, Hl = 0, lc = null, lctx = null, lf = null, pa = null, pb = null, cache = new Map();
  const ctx2d = (w, h) => creerCanvas(w, h).getContext('2d', { willReadFrequently: true });
  const calque = (n = 0) => {
    const cle = `${n}:${Wl}x${Hl}`;
    if (!cache.has(cle)) cache.set(cle, ctx2d(Wl, Hl));
    const c = cache.get(cle);
    c.setTransform(1, 0, 0, 1, 0, 0);
    return c;
  };

  const scene = () => (i < 0 ? AFFICHE : SCENES[i]);
  // la page lit la scène en cours (data-scene : l'id du texte, data-ecran : les scènes de kinda-ecran) et
  // les places en pixels CSS du plugin, du logo et de l'invitation (tests, curseur)
  const annoncer = () => signaler({ type: 'scene', id: scene().id, ecran: scene().ecran });
  const css = (r, q) => ({ x: r.x * q, y: r.y * q, w: r.w * q, h: r.h * q, ...(r.dw ? { dw: r.dw * q } : {}) });
  const placer = (r) => {
    const cle = JSON.stringify(css(r, pan.pas / pan.d));
    if (cle !== place) { place = cle; signaler({ type: 'plugin', r: JSON.parse(cle) }); }
  };
  const placerIndice = (r) => {
    const cle = JSON.stringify({ ...css(r, pan.pas / pan.d), txt: textes.pluginInvite });
    if (cle !== placeIndice) { placeIndice = cle; signaler({ type: 'indice', r: JSON.parse(cle) }); }
  };
  const placerLogo = (r) => {
    const cle = JSON.stringify(css(r, (k * pan.pas) / pan.d));
    if (cle !== placeLogo) { placeLogo = cle; signaler({ type: 'logo', r: JSON.parse(cle) }); }
  };

  function aller(t, n, duree) {
    ancien = calme ? null : { sc: scene(), t0 };
    i = ((n % SCENES.length) + SCENES.length) % SCENES.length;
    t0 = t; trans = calme ? -1 : 0; tTrans = t; dureeTrans = duree;
    if (scene().plugin) fenetre.ouvrir(0);
    annoncer();
  }

  // Le premier plan d'une scène sur c (transparent, à la finesse de la grille).
  const marge = () => Math.ceil(MARGE_CSS / (pan.pas / pan.d));
  function premierPlan(c, sc, ts) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, pan.W, pan.H);
    c.imageSmoothingEnabled = false;
    if (sc.fin) {
      reserver(marge(), reserveIndice(marge()));
      sc.dessin(c, ts, { W: pan.W, H: pan.H, P, place: placer });
    } else {
      reserver(Math.ceil(marge() / k), Math.ceil(reserveIndice(marge()) / k));
      lf.setTransform(1, 0, 0, 1, 0, 0);
      lf.clearRect(0, 0, Wl, Hl);
      lf.imageSmoothingEnabled = false;
      sc.dessin(lf, ts, { W: Wl, H: Hl, P, calque });
      c.drawImage(lf.canvas, 0, 0, Wl * k, Hl * k);
    }
  }

  // Transition en trame (kinda-ecran ecran.js, fondu()) entre deux premiers plans : l'ancien reste là où le
  // seuil n'est pas atteint ; le seuil avance aussi en diagonale.
  function fondu(p) {
    const W = pan.W, H = pan.H;
    const img = pa.getImageData(0, 0, W, H), d = img.data, a = pb.getImageData(0, 0, W, H).data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (bayer(x, y) * 0.6 + ((x + y) / (W + H)) * 0.4 > p) {
        const j = (y * W + x) * 4;
        d[j] = a[j]; d[j + 1] = a[j + 1]; d[j + 2] = a[j + 2]; d[j + 3] = a[j + 3];
      }
    }
    pa.putImageData(img, 0, 0);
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
    // le fond : les étoiles, au temps de la page, qui fuient depuis le logo
    reserver(Math.ceil(marge() / k), Math.ceil(reserveIndice(marge()) / k));
    const D = disposition(Wl, Hl);
    placerLogo(D.rect);
    etoiles(lctx, calme ? T_CALME : t, Wl, Hl, D.cx, D.cy);
    ctx.drawImage(lc, 0, 0, Wl * k, Hl * k);
    // le premier plan ; mouvement réduit : l'image posée de la scène
    premierPlan(pa, sc, calme ? sc.pose ?? Math.min(sc.duree, 9) - 0.05 : t - t0);
    if (trans >= 0 && ancien) {
      const p = (t - tTrans) / dureeTrans;
      if (p < 1) { premierPlan(pb, ancien.sc, t - ancien.t0); fondu(p); } else { trans = -1; ancien = null; }
    }
    ctx.drawImage(pa.canvas, 0, 0);
    const ri = indice(ctx, textes.pluginInvite, W, H, marge());
    if (ri) placerIndice(ri);
    pan.present();
  }

  return {
    image,
    taille(w, h, dpr) {
      if (pan.taille(w, h, dpr)) {
        ancien = null; trans = -1; place = null; placeIndice = null; placeLogo = null;
        k = Math.max(1, Math.round(pan.W / LARGEUR_ECRAN));
        Wl = Math.ceil(pan.W / k); Hl = Math.ceil(pan.H / k);
        lc = creerCanvas(Wl, Hl);
        lctx = lc.getContext('2d');
        lf = ctx2d(Wl, Hl);
        pa = ctx2d(pan.W, pan.H);
        pb = ctx2d(pan.W, pan.H);
        cache = new Map();
      }
      sale = true;
      if (calme || t0 !== null) image();
    },
    // passer : la scène suivante (fondue en trame ; d'un coup en mouvement réduit)
    passer() { demande = true; sale = true; if (calme) image(); },
    scene: () => scene(),
  };
}
