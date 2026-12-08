// Worker de la maquette Mini Lilt (WEB-030) : tout le dessin se fait ici, sur l'OffscreenCanvas
// transféré par la page. La page ne garde que l'envoi des gestes.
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
    });
    return;
  }
  moteur?.recevoir(m);
};
