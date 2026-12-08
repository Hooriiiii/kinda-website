// Repris de kinda-mini-motion/src/composants.js et src/lib/kit.js (Théo) pour le site KINDA (WEB-030) :
// le logo KINDA vivant, seul composant partagé dont la version N3 a besoin.
import { LOGO_KINDA } from './logo-forme.js';
import { C, clamp, E, eclat } from './ui.js';

// ---- Logo animable lettre par lettre (kit.js) ----
const bbox = (d) => {
  const n = d.match(/-?\d+\.?\d*/g).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) {
    x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
    y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
};
let F = null; // Path2D créés au premier dessin (dans le Worker comme dans la page)
const forme = () => (F ??= { ...LOGO_KINDA, p2d: LOGO_KINDA.paths.map((d) => new Path2D(d)), bb: LOGO_KINDA.paths.map(bbox) });
const ORDRE = [0, 4, 3, 2, 1, 5]; // K I N D A étoile
const SOL = 141; // ligne de base des lettres (bas du K)

function logo(ctx, { cx, cy, h, couleur, lettre }) {
  const f = forme();
  const [, , vw, vh] = f.viewBox;
  const k = h / vh;
  ORDRE.forEach((pi, i) => {
    const o = (lettre && lettre(i)) || {};
    if (o.cache || o.a === 0) return;
    const b = f.bb[pi];
    const px = b.cx, py = o.pivot === 'sol' ? Math.min(b.y1, SOL) : b.cy;
    ctx.save();
    ctx.globalAlpha *= o.a ?? 1;
    ctx.translate(cx + (px - vw / 2) * k + (o.dx || 0), cy + (py - vh / 2) * k + (o.dy || 0));
    if (o.rot) ctx.rotate(o.rot);
    ctx.scale(k * (o.sx ?? 1), k * (o.sy ?? 1));
    ctx.translate(-px, -py);
    ctx.fillStyle = o.couleur || couleur;
    ctx.fill(f.p2d[pi]);
    ctx.restore();
  });
  return { w: vw * k, h };
}
function positionsLettres() {
  const f = forme();
  const [, , vw, vh] = f.viewBox;
  return ORDRE.map((pi) => ({ x: (f.bb[pi].cx - vw / 2) / vh, y: (f.bb[pi].cy - vh / 2) / vh }));
}
const ratioLogo = () => { const [, , w, h] = LOGO_KINDA.viewBox; return w / h; };

// Logo KINDA (le vrai tracé de la charte) :
//  - à l'ouverture, les lettres tombent une à une et rebondissent ;
//  - ensuite chaque lettre suit une bande de fréquence de la voix (gelée qui danse) ;
//  - l'étoile tourne avec le Gloss et grossit sur les crêtes ; une étincelle aux attaques.
export function logoVivant(ctx, env, cx, cy, h, { couleur = C.rose, danse = 1, voix = 1, rebond = true } = {}) {
  const { s, e, t } = env;
  const age = (t - env.ouverture) * (env.vitesseOuverture ?? 1);
  env.phaseEtoile = (env.phaseEtoile ?? 0) + (env.dt ?? 0) * (0.3 + (e.v.gloss / 100) * 2.2) * danse;
  env.phaseDanse = (env.phaseDanse ?? 0) + (env.dt ?? 0) * danse;
  const B = s.bandesSortie;
  logo(ctx, {
    cx, cy, h, couleur,
    lettre: (i) => {
      const u = clamp((age - 0.15 - i * 0.09) / 0.55);
      if (u <= 0) return { cache: true };
      const chute = (1 - (rebond ? E.back(u) : E.out(u))) * -h * 1.4;
      if (i === 5) {
        const p = 1 + s.crete * 0.45 * voix + Math.max(0, Math.sin(env.phaseDanse * 2.4)) ** 8 * 0.2 * danse;
        return { dy: chute, rot: env.phaseEtoile, sx: p, sy: p };
      }
      const b = (B[Math.min(B.length - 1, 1 + i * 2)] ?? 0) * voix;
      const ph = env.phaseDanse * 2.2 - i * 0.65;
      const j = Math.sin(ph + 1.2) * 0.05 * danse + b * 0.18;
      return { dy: chute + Math.sin(ph) * h * 0.04 * danse - b * h * 0.22, rot: Math.sin(env.phaseDanse * 1.6 - i * 0.5) * 0.05 * danse, sy: 1 + j, sx: 1 - j * 0.7, pivot: 'sol' };
    },
  });
  if (voix > 0 && s.syllabe > 0.6 && e.v.gloss > 20) {
    const st = positionsLettres()[5];
    eclat(ctx, Math.round(cx + st.x * h + h * 0.2), Math.round(cy + st.y * h - h * 0.15), 1 - s.syllabe, C.pale);
  }
  return { w: h * ratioLogo() };
}
