// Worker du bloc #lilt (WEB-030, WEB-039) : tout le dessin se fait ici, sur l'OffscreenCanvas de l'écran
// transféré par la page. La page ne garde que la taille, l'arrêt hors écran et le bouton « passer ».
import { creerMoteur } from './moteur.js';

let moteur = null;
self.onmessage = ({ data: m }) => {
  if (m.type === 'init') {
    moteur = creerMoteur(m.canvas, {
      envoyer: (msg) => self.postMessage(msg),
      creerCanvas: (w, h) => new OffscreenCanvas(w, h),
      fps: m.fps,
      calme: m.calme,
      lilt: m.lilt,
      textes: m.textes,
    });
    return;
  }
  moteur?.recevoir(m);
};
