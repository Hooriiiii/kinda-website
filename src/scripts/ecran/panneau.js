// Repris de kinda-ecran/src/panneau.js (Théo, moteur LED de Gouluk Station) pour le site KINDA (WEB-035) :
// le rendu « led » seulement : LED rondes (carré arrondi à 80 % du pas, rayon 32 %), joint couleur du
// thème, lueur ajoutée en lumière. Ce qui change pour le site :
//  - sans DOM : il dessine sur un canvas ou un OffscreenCanvas donné (Worker), creerCanvas fourni ;
//  - la taille vient de la boîte (le bloc de la page), pas de la fenêtre : le pas des LED est un nombre
//    entier de pixels réels, choisi pour avoir environ 256 LED en largeur (le repère de kinda-ecran),
//    et la grille déborde d'une LED au plus pour remplir toute la largeur (grille() ci-dessous) ;
//  - le masque est un motif (une LED dessinée une fois, répétée) au lieu d'un roundRect par LED ;
//  - la lueur est l'image lissée ajoutée en lumière (au lieu de ctx.filter = blur, absent ou lent
//    dans certains navigateurs sur OffscreenCanvas).

// La grille pour une boîte de w x h pixels CSS : partagée par la page (taille du canvas) et le moteur.
// pasCss (WEB-038 ; bloc #lilt depuis WEB-039, constantes.js PAS_ECRAN) : le pas des LED vient de la largeur de la boîte, borné en pixels CSS
// { colonnes, min, max } ; sans lui, environ 256 LED en largeur (le bloc Mini Lilt).
export function grille(w, h, dpr, pasCss = null) {
  const d = Math.min(2, dpr || 1);
  const pas = pasCss
    ? Math.max(2, Math.round(d * Math.min(pasCss.max, Math.max(pasCss.min, w / pasCss.colonnes))))
    : Math.max(2, Math.round((w * d) / 256));
  const W = Math.max(1, Math.ceil((w * d) / pas)), H = Math.max(1, Math.ceil((h * d) / pas));
  return { pas, W, H, d, cw: W * pas, ch: H * pas, cssW: (W * pas) / d, cssH: (H * pas) / d };
}

// point : la part du pas prise par une LED (0,8 dans kinda-ecran).
export function creerPanneau(canvas, creerCanvas, { joint, lueur = 0.3, pasCss = null, point = 0.8 }) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const p = { W: 0, H: 0, pas: 2, d: 1, source: null, sctx: null, motif: null };

  p.taille = (w, h, dpr) => {
    const g = grille(w, h, dpr, pasCss);
    if (g.W === p.W && g.H === p.H && g.pas === p.pas) return false;
    Object.assign(p, { W: g.W, H: g.H, pas: g.pas, d: g.d });
    canvas.width = g.cw;
    canvas.height = g.ch;
    p.source = creerCanvas(g.W, g.H);
    p.sctx = p.source.getContext('2d', { willReadFrequently: true });
    // Masque : couleur du joint partout sauf un trou par LED (kinda-ecran buildMask, rendu « led »).
    const t = creerCanvas(g.pas, g.pas), c = t.getContext('2d');
    c.fillStyle = joint;
    c.fillRect(0, 0, g.pas, g.pas);
    c.globalCompositeOperation = 'destination-out';
    const s = g.pas * point, o = (g.pas - s) / 2;
    c.beginPath();
    if (c.roundRect) c.roundRect(o, o, s, s, s * 0.32); else c.rect(o, o, s, s);
    c.fill();
    p.motif = ctx.createPattern(t, 'repeat');
    return true;
  };

  p.present = () => {
    if (!p.source) return;
    const cw = canvas.width, ch = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(p.source, 0, 0, cw, ch);
    if (p.motif) { ctx.fillStyle = p.motif; ctx.fillRect(0, 0, cw, ch); }
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = lueur;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(p.source, 0, 0, cw, ch);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };
  return p;
}
