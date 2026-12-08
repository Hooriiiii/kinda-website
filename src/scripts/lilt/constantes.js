// Tailles de la maquette N3, partagées par la page et le moteur (sans rien charger d'autre).
export const W = 456, H = 352; // matrice de LED (la maquette Figma 760 × 524 à 1/1,67, un peu plus haute)
export const POLICE_LILT = 10; // WEB-035 : « Lilt » sous le logo, police 10 (relevé sur la capture du plugin)
// WEB-035 : valeurs de départ sur le site = celles du vrai plugin (capture organic-motion-stutter-on.png).
export const DEPART = { v: { pitch: 4, character: 0, wide: 0, gloss: 40, halo: 30 }, sat: 0 };
// WEB-039 : le pas des LED de l'écran #lilt (panneau.js grille()) : environ 480 LED en largeur, entre
// 2,5 et 3 px CSS ; assez fin pour que le plugin, réduit sur la grille, se lise comme la maquette.
export const PAS_ECRAN = { colonnes: 480, min: 2.5, max: 3 };
