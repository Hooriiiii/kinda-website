// Moteur de la maquette Mini Lilt sur le site KINDA (WEB-030). Repris de la coquille de
// kinda-mini-motion/src/app.js (boucle, souris, clavier) et de src/matrice.js (dalle de LED), sans DOM :
// il tourne dans un Worker sur un OffscreenCanvas, ou dans la page si le navigateur ne sait pas faire.
// La page ne fait que lui passer les gestes (coordonnées déjà en LED) et les réglages des curseurs.
//
// Ce qui change par rapport à la maquette :
//  - (WEB-030 : dalle de LED par-dessus la maquette ; retirée en WEB-035, voir plus bas) ;
//  - cadence plafonnée (30 ou 24 images/s), arrêt complet hors écran ;
//  - démarrage : la dalle s'allume rangée par rangée (une fois par session), puis le logo et les gouttes ;
//  - démo automatique jusqu'au premier geste, reprise après 8 s sans geste ;
//  - glisser : vertical à la souris (comme le plugin), horizontal au doigt (la page défile en vertical) ;
//  - molette : seulement quand la démo a le focus (décidé par la page) ;
//  - mouvement réduit : une image fixe, redessinée seulement après un geste, valeurs appliquées d'un coup.
//
// WEB-035 : plus de dalle de LED sur le plugin. La fenêtre (456 x 352) est agrandie sans lissage à la
// taille que la page a choisie (un facteur entier de pixels réels dès que la place le permet) : nette,
// comme le vrai plugin. L'écran LED du bloc (../ecran/ecran.js, repris de kinda-ecran) tourne dans la
// même boucle, sur son propre canvas : une seule cadence, un seul arrêt hors écran.
import { creerEtat, BOUTONS, ORDRE_BOUTONS, NOMS_MOTIFS, SATURATIONS } from './etat.js';
import { creerSon } from './son.js';
import { creerAnim, animerBoutons, clamp, E } from './ui.js';
import { dessiner, W, H, FOND_PLUGIN as FOND } from './lilt-n3.js';
import { DEPART } from './constantes.js';
import { creerEcran } from '../ecran/ecran.js';

const DEMOS = [
  { k: 'pitch', cible: 7 },
  { k: 'halo', cible: 90 },
  { quoi: 'motif' },
  { quoi: 'sat' },
];
const MONTEE = 1.2, TENUE = 0.6, RETOUR = 0.9, PERIODE = 4.5, REPRISE = 8;

export function creerMoteur(canvas, { envoyer, creerCanvas, fps = 30, calme = false, lilt = /** @type {any} */ (null), ecran = /** @type {any} */ (null), textes = /** @type {any} */ (null) }) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const e = creerEtat(), s = creerSon(), anim = creerAnim(e);
  // Site : le Stutter est allumé, pour montrer ses pas (la maquette démarre éteinte, D-049).
  e.stutterOn = true;
  // WEB-035 : les valeurs de départ du vrai plugin (celles de la capture de référence).
  Object.assign(e.v, DEPART.v); e.sat = DEPART.sat;
  const scr = ecran && textes ? creerEcran(ecran, { creerCanvas, calme, textes }) : null;
  const env = {
    W, H, ctx, e, s, anim, t: 0, dt: 0, joue: true,
    zones: [], ondes: [], glisse: null, focus: -1, souris: null, ouverture: -10, vitesseOuverture: 2.2,
    derniereAction: 0, mouvement: calme ? 'fixe' : 'complet', calme, instant: calme, rebond: true,
    lilt, legende: null, lampe: null, vue: 1, tactile: false,
    zone(z) { this.zones.push(z); },
    onde(x, y, force = 1) { if (this.calme) return; this.ondes.push({ x, y, t0: this.t, force }); if (this.ondes.length > 12) this.ondes.shift(); },
  };

  // ---- fenêtre : la taille en pixels réels vient de la page (facteur entier si possible) ----
  // (plus de canvas source à 456 x 352 : tout est dessiné à la taille réelle)
  const dalle = { cw: 0, ch: 0 };
  function taille(w, h, dpr) {
    dalle.cw = canvas.width = Math.max(1, Math.round(w * (dpr || 1)));
    dalle.ch = canvas.height = Math.max(1, Math.round(h * (dpr || 1)));
    if (pret) image(performance.now());
  }

  // ---- démarrage ----
  let etat = calme ? 'ouvert' : 'attente'; // attente (dalle éteinte) | boot | ouvert
  let bootT0 = 0;
  function demarrer(mode) {
    if (mode === 'boot' && !calme) { etat = 'boot'; bootT0 = env.t; env.ouverture = env.t + 0.15; env.rebond = true; }
    else { etat = 'ouvert'; env.ouverture = env.t - 10; }
    auto.prochain = env.t + (etat === 'boot' ? 2 : 1.2);
    if (calme) image(0);
  }

  // ---- démo automatique ----
  const auto = { on: !calme, prochain: 1.5, demo: null, i: 0, reprise: 0, legendeJusque: 0 };
  function arreterDemo() {
    if (auto.on) { auto.on = false; auto.demo = null; }
    auto.reprise = env.t + REPRISE;
    if (!env.focusLegende) env.legende = null;
  }
  function demo() {
    const { t } = env;
    if (!auto.on) {
      if (!calme && !env.glisse && env.focus < 0 && t > auto.reprise && etat === 'ouvert') { auto.on = true; auto.prochain = t + 1; }
      return;
    }
    if (etat !== 'ouvert' && etat !== 'boot') return;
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
    if (u >= fin) { auto.demo = null; auto.prochain = d.t0 + PERIODE; env.legende = null; }
  }

  // ---- une image ----
  let pret = false, avant = 0, accum = 0, cout = 0;
  function image(ms) {
    const t0 = performance.now();
    const t = ms / 1000, dt = calme ? 0 : Math.min(0.05, Math.max(0, t - avant));
    avant = t;
    env.t = calme ? env.t : t; env.dt = dt;
    scr?.image(t);
    if (!calme) {
      demo();
      s.avancer(dt, e, env.joue);
      if (env.lampe) { env.lampe.f += ((env.lampe.vise ? 1 : 0) - env.lampe.f) * clamp(dt * 6); if (!env.lampe.vise && env.lampe.f < 0.01) env.lampe = null; }
    }
    animerBoutons(anim, e, dt, env.t, calme);
    env.zones = [];
    // WEB-035 : dessinée directement à la résolution réelle (1 unité = f pixels réels, f entier dès que
    // la page le peut) : texte pixel net, disques et logo lisses.
    const f = dalle.cw / W;
    if (etat !== 'attente' && dalle.cw) {
      ctx.setTransform(f, 0, 0, f, 0, 0);
      ctx.imageSmoothingEnabled = true;
      dessiner(env);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    if (env.glitch > 0 && etat === 'ouvert' && dalle.cw) {
      const r = Math.max(1, Math.round(f));
      for (let j = 0; j < env.glitch; j++) { const y = ((Math.random() * H) | 0) * r; ctx.drawImage(canvas, 0, y, dalle.cw, r, Math.random() < 0.5 ? -r : r, y, dalle.cw, r); }
      env.glitch = 0;
    }
    presenter();
    if (!pret) { pret = true; envoyer({ type: 'pret' }); }
    signalerValeurs();
    cout = cout * 0.9 + (performance.now() - t0) * 0.1;
  }
  function presenter() {
    const { cw, ch } = dalle;
    if (!cw) return;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    if (etat === 'attente') { ctx.fillStyle = FOND; ctx.fillRect(0, 0, cw, ch); return; }
    // WEB-035 : plus de masque de LED ni de lueur ajoutée sur la fenêtre.
    ctx.fillStyle = FOND;
    // D-051 : Stutter éteint, la fenêtre se réduit (ici : le bas de la dalle s'éteint).
    if (env.vue < 1) ctx.fillRect(0, Math.round(env.vue * ch), cw, ch);
    if (etat === 'boot') {
      // la fenêtre s'allume du haut vers le bas, par bandes de 2 rangées, en 0,35 s
      const p = (env.t - bootT0) / 0.35;
      if (p >= 1) etat = 'ouvert';
      else { const y = Math.floor((p * H) / 2) * 2; ctx.fillRect(0, Math.round((y / H) * ch), cw, ch); }
    }
  }

  // ---- boucle (plafonnée, arrêtée hors écran) ----
  let actif = false, boucle = 0;
  const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f) => setTimeout(() => f(performance.now()), 1000 / fps);
  const annuler = typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout;
  let derniere = 0;
  function tic(ms) {
    if (!actif) return;
    boucle = raf(tic);
    if (ms - derniere < 1000 / fps - 2) return;
    // après une pause, on reprend sans saut (dt plafonné à 50 ms par image)
    derniere = ms;
    image(ms);
  }
  function activer(on) {
    if (calme) { if (on && !pret) image(performance.now()); return; }
    if (on === actif) return;
    actif = on;
    if (on) { avant = performance.now() / 1000; boucle = raf(tic); } else annuler(boucle);
  }

  // ---- gestes ----
  const toucher = (p) => { for (let i = env.zones.length - 1; i >= 0; i--) { const z = env.zones[i]; if (p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h) return z; } return null; };
  // Au doigt : la zone la plus proche à 7 LED près (les cibles font quelques LED de large).
  const toucherDoigt = (p) => {
    let best = null, bd = 49;
    for (const z of env.zones) {
      const dx = Math.max(z.x - p.x, 0, p.x - (z.x + z.w)), dy = Math.max(z.y - p.y, 0, p.y - (z.y + z.h)), d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = z; }
    }
    return best;
  };
  let curseur = 'default';
  const majCurseur = (c) => { if (c !== curseur) { curseur = c; envoyer({ type: 'curseur', c }); } };
  function regler(k, v) { e.regler(k, v); env.lache = { cle: k, t: env.t }; }
  function apres() { env.derniereAction = env.t; if (calme) image(performance.now()); }

  function geste(m) {
    const p = { x: m.x, y: m.y };
    switch (m.type) {
      case 'down': {
        arreterDemo();
        env.clavier = false; env.tactile = m.doigt; env.derniereAction = env.t;
        const z = toucher(p) ?? (m.doigt ? toucherDoigt(p) : null);
        if (!z) break;
        if (z.bouton) {
          env.glisse = { cle: z.bouton, x0: p.x, y0: p.y, x: p.x, y: p.y, v0: e.v[z.bouton], doigt: m.doigt };
          env.focus = ORDRE_BOUTONS.indexOf(z.bouton);
        } else { env.onde(p.x, p.y, 0.6); z.clic?.(p); }
        break;
      }
      case 'move': {
        if (!m.doigt) {
          env.souris = p; env.tactile = false;
          env.lampe = calme ? null : { ...(env.lampe ?? { f: 0 }), x: p.x, y: p.y, vise: true };
        }
        const g = env.glisse;
        if (!g) { if (!m.doigt) { const z = toucher(p); majCurseur(z ? (z.bouton ? 'ns-resize' : 'pointer') : 'default'); } break; }
        g.x = p.x; g.y = p.y;
        const b = BOUTONS[g.cle], course = m.shift ? 400 : 90;
        // souris : vers le haut = plus (comme le plugin) ; doigt : vers la droite = plus
        const d = g.doigt ? p.x - g.x0 : g.y0 - p.y;
        e.regler(g.cle, g.v0 + (d * (b.max - b.min)) / course);
        break;
      }
      case 'up': case 'cancel': {
        if (env.glisse) { const g = env.glisse; env.onde(g.x, g.y, 1); env.lache = { cle: g.cle, t: env.t }; env.glisse = null; }
        if (m.doigt) env.souris = null;
        break;
      }
      case 'leave': env.souris = null; if (env.lampe) env.lampe.vise = false; majCurseur('default'); break;
      case 'dbl': { const z = toucher(p); if (z?.bouton) { e.v[z.bouton] = BOUTONS[z.bouton].def; env.lache = { cle: z.bouton, t: env.t }; } break; }
      case 'molette': {
        arreterDemo();
        const z = toucher(p), k = z?.bouton ?? (env.focus >= 0 ? ORDRE_BOUTONS[env.focus] : null);
        if (k) { const b = BOUTONS[k]; regler(k, e.v[k] - Math.sign(m.dy) * Math.max(b.pas, (b.max - b.min) / 50)); }
        break;
      }
      default: break;
    }
    apres();
  }

  // ---- réglages depuis les curseurs de la page (clavier, lecteur d'écran) ----
  function reglage(m) {
    arreterDemo();
    if (m.type === 'regler') { regler(m.k, m.v); legendeFocus(m.k); }
    if (m.type === 'stutter') e.stutterOn = m.on;
    if (m.type === 'motif') { e.motif = (m.i + NOMS_MOTIFS.length) % NOMS_MOTIFS.length; e.motifT0 = env.t; e.construire(); }
    if (m.type === 'sat') e.sat = (m.i + SATURATIONS.length) % SATURATIONS.length;
    if (m.type === 'focus') {
      env.focus = m.k && m.k in BOUTONS ? ORDRE_BOUTONS.indexOf(m.k) : -1;
      env.clavier = !!m.k;
      env.focusLegende = !!m.k;
      if (m.k) legendeFocus(m.k); else env.legende = null;
    }
    apres();
  }
  // Au clavier, le réglage choisi est écrit en bas à gauche (en plus du cercle autour de sa goutte).
  function legendeFocus(k) {
    if (!env.focusLegende) return;
    const txt = k in BOUTONS ? `${BOUTONS[k].label} ${BOUTONS[k].fmt(e.v[k])} ${BOUTONS[k].unite}`
      : k === 'stutter' ? `STUTTER ${e.stutterOn ? 'ON' : 'OFF'}`
        : k === 'motif' ? `PATTERN ${NOMS_MOTIFS[e.motif]}` : `GLOSS · ${SATURATIONS[e.sat].toUpperCase()}`;
    env.legende = { txt: `> ${txt}`, fort: true };
  }

  // ---- valeurs renvoyées à la page (pour les curseurs accessibles), au plus toutes les 150 ms ----
  let dernierEnvoi = '', envoiA = 0;
  function signalerValeurs() {
    const now = performance.now();
    if (now - envoiA < 150) return;
    const v = { ...e.v, stutterOn: e.stutterOn, motif: e.motif, sat: e.sat };
    const cle = JSON.stringify(v);
    if (cle === dernierEnvoi) return;
    dernierEnvoi = cle; envoiA = now;
    if (env.focusLegende && env.focus >= 0) legendeFocus(ORDRE_BOUTONS[env.focus]);
    envoyer({ type: 'valeurs', v });
  }

  return {
    recevoir(m) {
      switch (m.type) {
        case 'taille': taille(m.w, m.h, m.dpr); break;
        case 'ecran-taille': scr?.taille(m.w, m.h, m.dpr); break;
        case 'ecran-zones': scr?.zones(m.z); break;
        case 'demarrer': demarrer(m.mode); break;
        case 'actif': activer(m.on); break;
        case 'geste': geste(m.g); break;
        case 'glitch': if (!calme) env.glitch = Math.min(3, 1 + ((Math.random() * 3) | 0)); break;
        case 'lilt': env.lilt = m.lilt; break;
        case 'cout': envoyer({ type: 'cout', ms: cout, fps }); break;
        default: reglage(m);
      }
    },
  };
}
