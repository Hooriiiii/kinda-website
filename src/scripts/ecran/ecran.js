// L'écran LED du bloc #lilt (WEB-039 ; WEB-035 avant), repris de kinda-ecran/src/ecran.js (Théo) : la
// boucle de scènes, la transition en trame de Bayer (l'ancienne image reste là où le seuil n'est pas
// atteint, le seuil avance aussi en diagonale), le thème « nuit », le rendu LED du panneau (panneau.js).
// WEB-039 : le bloc entier est l'écran, les scènes prennent toute sa hauteur ; le plugin est l'une
// d'elles, dans la même grille. passer() (clic, toucher, Entrée ou Espace sur le bouton de la page)
// dissout la scène en cours en trame et passe à la suivante.
// Sans DOM ni clavier : il tourne dans le Worker (moteur.js), appelé à chaque image.
// Mouvement réduit : une affiche fixe (le nom et la gamme) ; passer() montre l'image fixe de la scène
// suivante, d'un coup ; rien ne se redessine sans raison.
import { creerPanneau } from './panneau.js';
import { P, bayer } from './kit.js';
import { scenes as creerScenes, affiche, poussiere, indice, reserver, reserveIndice } from './scenes.js';
import { PAS_ECRAN } from '../lilt/constantes.js';
import { SEAM_CELL, SEAM_ROWS } from '../lilt/seuil';

const DUREE_TRANSITION = 0.7;
const DUREE_PASSER = 0.45;

export function creerEcran(canvas, { creerCanvas, calme = false, textes, fenetre, signaler }) {
  const pan = creerPanneau(canvas, creerCanvas, { joint: P.joint, pasCss: PAS_ECRAN });
  const SCENES = creerScenes(textes, fenetre);
  const AFFICHE = affiche(textes);
  let i = calme ? -1 : 0, t0 = null, trans = -1, tTrans = 0, dureeTrans = DUREE_TRANSITION;
  let avant = null, demande = false, sale = true, place = null, placeIndice = null;

  const scene = () => (i < 0 ? AFFICHE : SCENES[i]);
  // la page lit la scène en cours et, pour le plugin, sa place en pixels CSS (tests, curseur)
  const annoncer = () => signaler({ type: 'scene', id: scene().id });
  const placer = (r) => {
    const k = pan.pas / pan.d;
    const css = { x: r.x * k, y: r.y * k, w: r.w * k, h: r.h * k, ...(r.dw ? { dw: r.dw * k } : {}) };
    const cle = JSON.stringify(css);
    if (cle !== place) { place = cle; signaler({ type: 'plugin', r: css }); }
  };
  // l'invitation à passer (WEB-040) : sa place en pixels CSS et son texte, pour les tests
  const placerIndice = (r) => {
    const k = pan.pas / pan.d;
    const cle = JSON.stringify({ x: r.x * k, y: r.y * k, w: r.w * k, h: r.h * k, txt: textes.pluginInvite });
    if (cle !== placeIndice) { placeIndice = cle; signaler({ type: 'indice', r: JSON.parse(cle) }); }
  };

  function aller(t, k, duree) {
    // l'image d'avant : la dernière dessinée (encore dans la source)
    avant = calme ? null : pan.sctx.getImageData(0, 0, pan.W, pan.H);
    i = ((k % SCENES.length) + SCENES.length) % SCENES.length;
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
    const ctx = pan.sctx, W = pan.W, H = pan.H;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = P.fond;
    ctx.fillRect(0, 0, W, H);
    poussiere(ctx, calme ? 0 : t, W, H, P.ombre, Math.round((W * H) / 300), 4);
    // mouvement réduit : l'image posée de la scène (tout est arrivé, tout est tapé)
    const ts = calme ? Math.min(scene().duree, 9) - 0.05 : t - t0;
    // l'invitation à passer, fixe, au-dessus du joint du bas, sur toutes les scènes ; les scènes gardent
    // leur texte au-dessus d'elle
    const joint = Math.ceil((SEAM_CELL * SEAM_ROWS) / (pan.pas / pan.d));
    reserver(reserveIndice(joint));
    scene().dessin(ctx, ts, { W, H, P, place: placer });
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
    taille(w, h, dpr) { if (pan.taille(w, h, dpr)) { avant = null; trans = -1; place = null; placeIndice = null; } sale = true; if (calme || t0 !== null) image(); },
    // passer : la scène suivante (dissoute en trame ; d'un coup en mouvement réduit)
    passer() { demande = true; sale = true; if (calme) image(); },
    scene: () => scene(),
  };
}
