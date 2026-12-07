---
page: Kinda Mini
url: plugins.kinda.xx/kinda-mini
lang: fr
alternate: plugins.kinda.xx/en/kinda-mini   # [À CONFIRMER: schéma d'URL de l'anglais, rôle web-platform-engineer]
audience: Léo, le producteur (arrive souvent directement, depuis un forum, un Discord ou Instagram)
job: Entendre ce que fait le plugin, vérifier qu'il tourne chez lui, le télécharger
primary_action: Télécharger Kinda Mini
meta_title: "Kinda Mini : plugin vocal gratuit, VST3 et AU | KINDA"
meta_description: "Dépose une voix, découpe-la en rythme, monte-la jusqu'à une octave. Kinda Mini est gratuit, sans compte et sans carte. macOS, VST3 et AU."
status: brouillon WEB-003 run 3, 2026-12-07 (révisé après W-005)
first_version: "page mise en ligne seule le 2026-12-20 à son adresse définitive, remplacée après G3 (W-004) ; jamais dit sur la page"
---

<!--
Nom du plugin. « Kinda Mini » est la gamme gratuite ; le plugin vocal actuel s'appelle « Lilt »
(kinda-mini D-048, Théo 2026-12-06 ; le logiciel affiche « Lilt Mini »), nom NON confirmé pour le public.
Dans ce fichier, « Lilt [À CONFIRMER] » marque chaque endroit où le nom apparaît. S'il n'est pas confirmé
à la mise en ligne, supprimer ces mentions : le texte tient sans elles.
Registre des allégations de kinda-mini (docs/design/words/claims-ledger.md) : les identifiants C-xx sont
dans des commentaires, à côté de la phrase qu'ils couvrent.
W-005 : retirés du texte visible : la date et le prix visés du premier payant, la date de fin du vote,
les notes d'équipe (ordre des démos, test d'écoute, matrice des logiciels, date de décision sur l'installeur).
-->

## hero

**Titre** : Dépose une voix. Elle ressort avec du caractère.

**Sous-titre** : Kinda Mini, c'est la gamme gratuite de KINDA. Le premier plugin, Lilt [À CONFIRMER], travaille la voix : il la découpe en rythme, la monte jusqu'à une octave, lui donne de l'air. Gratuit, sans compte, sans carte.

<!-- C-13 : « gratuit » seulement ; « pour toujours » attend la signature de Théo. -->

**Action principale** : Télécharger pour macOS

**Ligne sous le bouton** : VST3 et AU · macOS 12 ou plus récent · Windows pas encore

## demo

<!-- Ordre des écoutes : le stutter d'abord, puis le pitch (décision de Théo du 2026-11-27, question 5). -->

1. **Le stutter**
   - Légende : Une voix brute, puis la même avec le Stutter. [À FOURNIR: motif, réglages et tempo exacts de la démo]
   - Boutons : « Avant » · « Après »
2. **Le pitch**
   - Légende : La même voix montée de [À FOURNIR: nombre] demi-tons. Le timbre suit le pitch à moitié, pour qu'elle reste une voix.
   - Boutons : « Avant » · « Après »

<!-- C-08 : ne pas écrire « sans effet chipmunk » avant l'écoute KB-002. -->

**Mention sous les démos** : Démos enregistrées avec la version [À FOURNIR: numéro de version]. Avant et après sont au même volume. [À CONFIRMER: oui ou non ; sinon retirer cette phrase]

## controls

Ce qu'il y a dedans. Cinq gestes, peu de réglages.

- **Stutter.** Huit motifs, du plus discret au plus spectaculaire : Flicker, Shuffle, Rattle, Brake, Half-Time, Triplets, Speed-Up, Build. Tu choisis s'il joue toutes les 1, 2, 4 ou 8 mesures, et tu redessines les cases à la main si tu veux. Il suit la position du morceau : morceau arrêté, rien ne bouge.
- **Pitch.** Monte la voix de 0 à +12 demi-tons. Le timbre suit à moitié, et Character le règle autour de ce naturel.
- **Gloss.** De l'air dans les aigus, un peu de saturation, le volume compensé. Plusieurs couleurs de saturation au choix.
- **Halo.** Une réverb qui s'efface quand la voix chante, plus un doubleur.
- **Wide.** Élargit la voix en stéréo et garde les basses au centre (sur une piste stéréo).

<!-- Stutter : C-17. Wide : C-15, C-16. -->

**La règle du zéro** : tout à zéro, ton son passe tel quel, juste décalé du délai que le plugin annonce à ton logiciel. Tu montes ce dont tu as besoin, le reste ne touche à rien.

<!-- C-01. -->

## compatibility

| | |
|---|---|
| Formats | VST3, Audio Unit (AU) |
| Système | macOS 12 ou plus récent, Mac Apple Silicon et Intel |
| Windows | Pas encore. Laisse ton e-mail plus bas pour être prévenu. |
| Vérifié avec | [À FOURNIR: liste des logiciels où Kinda Mini a vraiment été essayé] |
| Installeur | [À CONFIRMER: signé et notarisé par Apple, ou non signé] |
| Prix | Gratuit |

<!--
Windows : C-20 ; garder « pas encore » tant qu'aucune date n'est confirmée.
Logiciels : matrice KB-033 de kinda-mini.
Installeur : décision attendue le 2026-12-10.
Prix : « pour toujours » à signer par Théo (C-13).
-->

**Si l'installeur n'est pas notarisé (texte de repli)** : macOS va te dire qu'il ne peut pas vérifier le développeur. C'est attendu : clic droit sur le fichier, « Ouvrir », puis « Ouvrir » encore. Les étapes sont sur la page qui suit le téléchargement.

## download

**Titre du bloc** : Prends-le.

**Champ** : Ton e-mail (facultatif)

**Aide du champ** : Pour recevoir le lien et les mises à jour de Kinda Mini. Sans e-mail, le téléchargement démarre quand même.

**Case à cocher (non cochée par défaut)** : Je veux aussi recevoir les nouvelles de KINDA : nouveaux plugins, sorties, coulisses. Je peux me désinscrire quand je veux.

**Bouton** : Télécharger Kinda Mini (macOS)

**Ligne légale** : Ton adresse ne sert qu'à ce que tu as choisi ci-dessus. Elle n'est ni vendue ni prêtée. Détails dans la [politique de confidentialité].

**Erreur, e-mail mal écrit** : Cette adresse a l'air incomplète. Vérifie-la, ou vide le champ pour télécharger sans e-mail.

<!-- Conflit à trancher par Théo : le brief (G1) dit « téléchargement contre e-mail » ;
Théo a choisi le 2026-11-27 un e-mail FACULTATIF (kinda-mini, decisions-theo-2026-11-27.md, question 3).
Ce texte suit la décision du 2026-11-27. Si l'e-mail devient obligatoire : retirer « (facultatif) »
et la phrase « Sans e-mail… ». -->

## studio

**Titre du bloc** : Qui le fait

**Texte** : Un petit studio breton. Théo écrit le son et le code, Tiphaine dessine l'interface. Chaque réglage est choisi à l'oreille avant de sortir. Et KINDA, c'est aussi Kinda News, le média électro qu'on tient à côté.

**Lien** : Le studio → `/a-propos`

<!-- Masquer ce lien tant que /a-propos n'existe pas (première mise en ligne de la page seule, W-004). -->

## next

**Titre du bloc** : Et le prochain ?

**Texte** : On a trois idées pour le prochain plugin. C'est toi qui choisis celle qu'on fabrique.

**Lien** : Écouter les trois idées et voter → `/concepts`

<!-- Pendant le vote seulement. Après la fermeture : retirer le bloc ou le remplacer par le plugin retenu. -->

## images (texte alternatif)

- **Capture de l'interface** : « Interface du plugin : le logo KINDA mini en LED à gauche, le nom Lilt au centre, la bande du Stutter avec sa tête de lecture, et les boutons Pitch, Character, Gloss, Halo et Wide. » [À AJUSTER sur la capture finale de Tiphaine ; retirer « Lilt » s'il n'est pas confirmé]
- **Lecteur avant/après (stutter)** : « Lecteur audio : la voix d'origine, puis la même voix avec le Stutter de Kinda Mini. »
- **Lecteur avant/après (pitch)** : « Lecteur audio : la voix d'origine, puis la même voix montée par le Pitch de Kinda Mini. »
- **Forme d'onde décorative, si elle existe** : texte alternatif vide (`alt=""`), elle ne porte pas d'information.

<!--
Note d'équipe, non affichée (W-004) : à la première mise en ligne, cette page vit seule.
- Les liens vers /a-propos et vers le portail sont masqués si ces pages n'existent pas ; la barre « KINDA › Plugin | News »
  pointe vers Instagram @kindanewsfrance pour « News » tant que news.kinda.xx n'existe pas.
- Le bloc next pointe vers /concepts si le vote est sur le site, sinon vers l'outil de formulaire choisi par Théo
  (question 6 de sitemap-options.md).
-->
