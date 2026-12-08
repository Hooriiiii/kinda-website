// L'écran LED du bloc Mini Lilt (WEB-035), repris de kinda-ecran/src/ecran.js (Théo) : la boucle de
// scènes, la transition en trame de Bayer (l'ancienne image reste là où le seuil n'est pas atteint, le
// seuil avance aussi en diagonale), le thème « nuit », le rendu LED du panneau (panneau.js).
// Ce qui change pour le site : pas de DOM ni de clavier (il tourne dans le Worker du plugin, appelé à
// chaque image par moteur.js) ; l'écran couvre tout le bloc et la page lui donne ses zones, en pixels
// CSS : la bande de titre (où passent les scènes), le texte (laissé sombre pour rester lisible), la
// fenêtre du plugin (une lueur autour) et le bandeau défilant. Mouvement réduit : une image fixe
// (le titre surligné, le bandeau arrêté), redessinée seulement si la taille change.
import { creerPanneau } from './panneau.js';
import { P, bayer } from './kit.js';
import { scenes as creerScenes, bandeau, poussiere } from './scenes.js';

const DUREE_TRANSITION = 0.7;
const GESTES = ['PITCH', 'GLOSS', 'HALO', 'WIDE', 'STUTTER'];

export function creerEcran(canvas, { creerCanvas, calme = false, textes }) {
  const pan = creerPanneau(canvas, creerCanvas, { joint: P.joint });
  const SCENES = creerScenes(textes);
  // le bandeau : le nom, les cinq gestes, la ligne de la gamme (textes de site.json)
  const BANDEAU = [textes.title, ...GESTES, textes.tag];
  let zonesCss = null, Z = null, sale = true;
  let scene = 0, t0 = null, trans = -1, avant = null, tAvant = 0;

  const versLed = (r) => {
    const k = pan.d / pan.pas;
    const x = Math.floor(r.x * k), y = Math.floor(r.y * k);
    return { x, y, w: Math.ceil((r.x + r.w) * k) - x, h: Math.ceil((r.y + r.h) * k) - y };
  };
  function calculer() {
    if (!zonesCss || !pan.W) return;
    Z = Object.fromEntries(Object.entries(zonesCss).map(([k, r]) => [k, r ? versLed(r) : null]));
    avant = null; trans = -1;
    sale = true;
  }

  // Lueur tramée autour de la fenêtre du plugin : calculée une fois par taille (intensité par LED).
  let lueur = null;
  function preparerLueur() {
    const z = Z.plugin;
    lueur = [];
    if (!z) return;
    const R = 6;
    for (let y = z.y - R; y < z.y + z.h + R; y++) for (let x = z.x - R; x < z.x + z.w + R; x++) {
      if (x < 0 || y < 0 || x >= pan.W || y >= pan.H) continue;
      const dx = Math.max(z.x - x - 1, 0, x - (z.x + z.w)), dy = Math.max(z.y - y - 1, 0, y - (z.y + z.h));
      const d = Math.hypot(dx, dy);
      if ((dx === 0 && dy === 0 && x >= z.x && x < z.x + z.w && y >= z.y && y < z.y + z.h) || d >= R) continue;
      lueur.push(x, y, 1 - d / R);
    }
  }

  function fond(ctx, t) {
    ctx.fillStyle = P.fond;
    ctx.fillRect(0, 0, pan.W, pan.H);
    const eviter = [Z.texte, Z.plugin, Z.titre].filter(Boolean);
    poussiere(ctx, calme ? 0 : t, 0, 0, pan.W, pan.H, P.ombre, Math.round((pan.W * pan.H) / 260), 3, eviter);
    // la fenêtre du plugin respire à 124 BPM, très doucement
    const battement = calme ? 0.5 : 0.5 + 0.5 * Math.exp(-(((t * 124) / 60) % 1) * 4);
    for (let i = 0; i < lueur.length; i += 3) {
      const x = lueur[i], y = lueur[i + 1], it = lueur[i + 2] ** 1.5 * (0.75 + 0.25 * battement);
      if (it > bayer(x, y)) { ctx.fillStyle = it > 0.8 ? P.accent : P.ombre; ctx.fillRect(x, y, 1, 1); }
    }
  }

  // Transition en trame sur la bande de titre (kinda-ecran ecran.js, fondu()).
  function fondu(ctx, z, p) {
    const a = avant.data;
    const img = ctx.getImageData(z.x, z.y, z.w, z.h);
    const d = img.data;
    for (let y = 0; y < z.h; y++) for (let x = 0; x < z.w; x++) {
      if (bayer(x, y) * 0.6 + ((x + y) / (z.w + z.h)) * 0.4 > p) {
        const i = (y * z.w + x) * 4;
        d[i] = a[i]; d[i + 1] = a[i + 1]; d[i + 2] = a[i + 2];
      }
    }
    ctx.putImageData(img, z.x, z.y);
  }

  let tDernier = 0;
  function image(t = tDernier) {
    tDernier = t;
    if (!pan.source || !Z) return;
    if (calme && !sale) return;
    if (sale) preparerLueur();
    sale = false;
    if (t0 === null) t0 = t;
    const ctx = pan.sctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    fond(ctx, t);
    const z = Z.titre;
    if (z && z.w > 8 && z.h > 8) {
      let s = SCENES[scene], ts = t - t0;
      if (calme) { s = SCENES[1]; ts = 4; }
      else if (ts > s.duree) {
        // l'image d'avant : la dernière image dessinée de la scène qui s'en va
        avant = dernier;
        scene = (scene + 1) % SCENES.length; t0 = t; ts = 0; trans = 0; tAvant = t; s = SCENES[scene];
      }
      ctx.save();
      ctx.translate(z.x, z.y);
      ctx.beginPath(); ctx.rect(0, 0, z.w, z.h); ctx.clip();
      ctx.fillStyle = P.fond; ctx.fillRect(0, 0, z.w, z.h);
      poussiere(ctx, calme ? 0 : t, 0, 0, z.w, z.h, P.ombre, Math.round((z.w * z.h) / 160), 4);
      s.dessin(ctx, ts, { W: z.w, H: z.h, P });
      ctx.restore();
      if (trans >= 0 && avant && avant.width === z.w && avant.height === z.h) {
        const p = (t - tAvant) / DUREE_TRANSITION;
        if (p < 1) fondu(ctx, z, p); else trans = -1;
      }
      if (!calme) dernier = ctx.getImageData(z.x, z.y, z.w, z.h);
    }
    if (Z.bandeau && Z.bandeau.h > 4) bandeau(ctx, calme ? 0 : t, { x0: 0, y0: Z.bandeau.y, W: pan.W, H: Z.bandeau.h }, BANDEAU);
    pan.present();
  }
  let dernier = null;

  return {
    image,
    taille(w, h, dpr, t) { if (pan.taille(w, h, dpr)) { dernier = null; calculer(); } sale = true; image(t); },
    zones(z, t) { zonesCss = z; calculer(); image(t); },
  };
}
