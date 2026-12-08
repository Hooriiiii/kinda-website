// Moteur du bloc #lilt (WEB-039 ; WEB-030 et WEB-035 avant) : sans DOM, il tourne dans un Worker sur un
// OffscreenCanvas, ou dans la page si le navigateur ne sait pas faire.
// Le bloc est un écran LED (../ecran/ecran.js, repris de kinda-ecran) qui enchaîne les scènes Kinda
// Plugin ; l'une d'elles est la maquette de Mini Lilt (lilt-n3.js, la v2-n3 approuvée), dessinée ici
// dans sa fenêtre de 456 x 352 puis passée par les LED de l'écran (pixelisée, comme le rendu d'origine
// de WEB-030). Elle n'est plus manipulable : elle vit seule (démo automatique, voix simulée muette).
// Une seule boucle, plafonnée (30 ou 24 images/s), arrêtée hors écran ou onglet caché. Jamais de son,
// jamais de micro. Mouvement réduit : une image fixe, redessinée seulement à la taille ou au passage.
import { creerEtat, BOUTONS, NOMS_MOTIFS, SATURATIONS } from './etat.js';
import { creerSon } from './son.js';
import { creerAnim, animerBoutons, clamp, E } from './ui.js';
import { dessiner, W, H } from './lilt-n3.js';
import { DEPART } from './constantes.js';
import { creerEcran } from '../ecran/ecran.js';

const DEMOS = [
  { k: 'pitch', cible: 7 },
  { k: 'halo', cible: 90 },
  { quoi: 'motif' },
  { k: 'gloss', cible: 85 },
  { quoi: 'sat' },
];
const MONTEE = 1.2, TENUE = 0.6, RETOUR = 0.9, PERIODE = 2.6;

// La maquette : son état, sa démo, son dessin dans sa propre fenêtre (1 unité = 1 pixel).
function creerFenetre(creerCanvas, calme, lilt) {
  const c = creerCanvas(W, H);
  const ctx = c.getContext('2d');
  const e = creerEtat(), s = creerSon(), anim = creerAnim(e);
  e.stutterOn = true; // le Stutter allumé, pour montrer ses pas (la maquette démarre éteinte, D-049)
  Object.assign(e.v, DEPART.v); e.sat = DEPART.sat; // les valeurs de départ du vrai plugin
  const env = {
    W, H, ctx, e, s, anim, t: 0, dt: 0, joue: true,
    zones: [], ondes: [], glisse: null, focus: -1, souris: null, ouverture: -10, vitesseOuverture: 2.2,
    derniereAction: 0, mouvement: calme ? 'fixe' : 'complet', calme, instant: calme, rebond: true,
    lilt, legende: null, lampe: null, vue: 1, tactile: false,
    zone() {}, onde() {},
  };
  const auto = { prochain: 0, demo: null, i: 0 };
  function demo(t) {
    if (!auto.demo && t >= auto.prochain) {
      const d = DEMOS[auto.i++ % DEMOS.length];
      auto.demo = { ...d, t0: t, v0: d.k ? e.v[d.k] : 0 };
      if (d.quoi === 'motif') e.choisirMotif(1, t);
      if (d.quoi === 'sat') e.sat = (e.sat + 1) % SATURATIONS.length;
    }
    const d = auto.demo;
    if (!d) return;
    const u = t - d.t0;
    let txt;
    if (d.k) {
      const v = u < MONTEE ? d.v0 + (d.cible - d.v0) * E.inOut(u / MONTEE)
        : u < MONTEE + TENUE ? d.cible
          : d.cible + (d.v0 - d.cible) * E.inOut(clamp((u - MONTEE - TENUE) / RETOUR));
      e.regler(d.k, v);
      txt = `${BOUTONS[d.k].label} ${BOUTONS[d.k].fmt(e.v[d.k])}${d.k === 'pitch' ? '' : '%'}`;
    } else txt = d.quoi === 'motif' ? `STUTTER · ${NOMS_MOTIFS[e.motif]}` : `GLOSS · ${SATURATIONS[e.sat].toUpperCase()}`;
    const fin = d.k ? MONTEE + TENUE + RETOUR : 2.4;
    env.legende = { txt: `DEMO · ${txt}`, a: u > fin - 0.3 ? clamp((fin - u) / 0.3) : 1 };
    if (u >= fin) { auto.demo = null; auto.prochain = t + PERIODE - fin + 1; env.legende = null; }
  }
  let avant = 0;
  return {
    W, H,
    // à chaque entrée de la scène (t en temps de scène, 0 à l'entrée) : le logo retombe, la démo repart
    ouvrir(t) { env.ouverture = calme ? -10 : t + 0.1; auto.prochain = t + 1.2; auto.demo = null; env.legende = null; avant = t; },
    dessiner(t) {
      const dt = calme ? 0 : Math.min(0.05, Math.max(0, t - avant));
      avant = t;
      env.t = calme ? 0 : t; env.dt = dt;
      if (!calme) { demo(t); s.avancer(dt, e, true); }
      animerBoutons(anim, e, dt, env.t, calme);
      dessiner(env);
      return c;
    },
  };
}

export function creerMoteur(canvas, { envoyer, creerCanvas, fps = 30, calme = false, lilt = /** @type {any} */ (null), textes }) {
  const fenetre = creerFenetre(creerCanvas, calme, lilt);
  const scr = creerEcran(canvas, { creerCanvas, calme, textes, fenetre, signaler: envoyer });

  let pret = false;
  function image(ms) {
    scr.image(ms / 1000);
    if (!pret) { pret = true; envoyer({ type: 'pret' }); }
  }

  // ---- boucle (plafonnée, arrêtée hors écran) ----
  let actif = false, boucle = 0, derniere = 0;
  const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f) => setTimeout(() => f(performance.now()), 1000 / fps);
  const annuler = typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout;
  function tic(ms) {
    if (!actif) return;
    boucle = raf(tic);
    if (ms - derniere < 1000 / fps - 2) return;
    derniere = ms;
    image(ms);
  }
  function activer(on) {
    if (calme) { if (on && !pret) image(performance.now()); return; }
    if (on === actif) return;
    actif = on;
    if (on) boucle = raf(tic); else annuler(boucle);
  }

  return {
    recevoir(m) {
      switch (m.type) {
        case 'taille': scr.taille(m.w, m.h, m.dpr); break;
        case 'actif': activer(m.on); break;
        case 'passer': scr.passer(); break;
        default: break;
      }
    },
  };
}
