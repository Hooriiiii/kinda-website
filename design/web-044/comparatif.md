# « Cinq murs » : trois pistes épurées (WEB-044)

Théo, 2026-12-09, sur les pistes WEB-042 : « je veux un rendu plus "epuré" et "minimaliste" ».

Les trois pistes suivent les mêmes règles. Elles ont deux tailles de texte seulement, en Archivo Narrow et sur l'échelle KINDA/*. Elles n'ont ni étoile, ni licorne, ni logo, ni carte, ni étiquette en pilule, ni pixel, ni LED, ni canvas, ni surlignage, ni écran épinglé. Les seuls traits sont des filets de 1 px, et C n'en a aucun. Le fond est rose-50 ou rose-100. Tout le texte est en prune, et le rose ne sert qu'au fond. Le statut est toujours écrit en toutes lettres. Côté mouvement, chaque bloc a une seule apparition, discrète et jouée une seule fois, avec les tokens `--dur-*` et `--ease-*`. Elle est décrite en tête de chaque fichier mais pas codée dans les maquettes. Avec le mouvement réduit, rien ne bouge.

Fichiers : `design/web-044/<piste>/index.html` (vues 1440 et 390 dans le même fichier). Captures : `node design/web-044/shoot.mjs`.

## A · Trois temps (`a-trois-temps/`) : fusionne les cinq murs et la feuille de route
- **Idée** : ce que fait KINDA, raconté une seule fois, en trois lignes : Aujourd'hui, Bientôt, Demain. On garde l'idée de la piste A de WEB-042 et on enlève l'affiche.
- **Pourquoi c'est épuré** : un titre, trois lignes et trois filets. Il y a deux tailles de texte (46 et 15) et une seule couleur de texte. Les trois lignes ont un poids égal (le statut, les noms, une phrase), donc on ne retrouve pas la zone rose vide de WEB-042. La colonne de gauche reste presque vide, et c'est elle qui donne l'air.
- **Coût** : S. Un composant statique remplace `Services.astro` et `Awards.astro`, et le script du plateau disparaît, donc le code diminue. web-content regroupe `awards` et `services`.
- **Risque** : les cinq murs ne survivent que dans la bio de « La vision ». Le récit « mur, puis branche » disparaît de la page. Les verbes (créer, être vu…) disparaissent aussi.
- **Propositions de texte** : les trois lignes de noms (« Kinda Plugin, et Mini Lilt » ; « Un label, un réseau, des événements, des interviews, d'autres plugins »), les phrases raccourcies d'Aujourd'hui et de Bientôt, et la phrase de Demain, qui reprend « de ceux qui émergent aux plus grands ». Kinda Lilt n'est plus cité par son nom. On peut l'ajouter à la phrase de Demain si Théo y tient.

## B · Cinq verbes (`b-cinq-verbes/`) : ne garde que les cinq murs
- **Idée** : cinq verbes en très grand, l'un sous l'autre. À côté de chacun, en petit, la branche qui y répond avec son statut, puis le mur.
- **Pourquoi c'est épuré** : tout tient dans l'écart entre deux tailles (88 et 15), sans rien entre les deux. Il n'y a ni image ni signe, seulement cinq filets. Tout le texte existe déjà dans `site.json`, sans aucune proposition.
- **Coût** : S. Un composant statique remplace le plateau et son script. `Awards.astro` reste tel quel.
- **Risque** : sur fond rose-50, le bloc prolonge « La vision », qui est pâle. Seuls le premier filet et l'espace marquent la séparation. Si Tiphaine veut une coupure plus nette, on passe en rose-100. La feuille de route, deux sections plus bas, redit les statuts : le doublon relevé par Camille (point 4) reste entier. C'est aussi le bloc le plus haut des trois sur ordinateur.
- **Propositions de texte** : aucune.

## C · La phrase (`c-la-phrase/`) : les cinq murs en un paragraphe
- **Idée** : le bloc se lit au lieu de se parcourir des yeux. C'est un seul paragraphe : « Cinq murs, une branche pour chacun. Pour créer, Kinda Plugin (bientôt). Pour être vu, Kinda News (aujourd'hui)… ». Le statut est un petit mot en capitales, placé dans la ligne comme un crédit dans un programme.
- **Pourquoi c'est épuré** : c'est la piste la plus dépouillée. Il n'y a ni filet, ni colonne, ni liste, seulement un paragraphe et une phrase de fin. C'est le bloc le plus court des trois.
- **Coût** : S. Le code est le plus léger : un paragraphe. Le texte doit être validé.
- **Risque** : un paragraphe se lit moins vite qu'une liste, alors qu'un partenaire pressé parcourt la page en diagonale. Les petits mots de statut au milieu des lignes sont fragiles : au téléphone, ils passent en 13 px, ce qui fait une troisième taille de texte. La feuille de route reste un doublon, qu'il vaut mieux réduire à ses lignes « Demain ».
- **Propositions de texte** : la formulation du paragraphe (« Pour créer, Kinda Plugin… ») et la phrase de fin, tirée de la bio : « Un artiste qui monte bute sur cinq murs. KINDA l'aide à les passer, et reste là quand il est devenu grand. De ceux qui émergent aux plus grands. »

## Recommandation
**A, Trois temps.** Elle règle à la fois le rendu (épuré, équilibré) et le fond (on ne raconte plus deux fois la même chose), et le code diminue. **B** convient si Théo veut garder les cinq murs comme moment à part : c'est la plus forte visuellement, et aucun texte n'est à valider. **C** est la plus radicale, mais elle dépend entièrement de son texte. Tiphaine tranche avec Théo.

## Contrôle anti-template
| Règle | A | B | C |
|---|---|---|---|
| Archivo Narrow en local, pas d'Inter ni de police système | oui | oui | oui |
| Pas de jeu d'icônes Lucide / Heroicons | aucune icône | aucune icône | aucune icône |
| Pas d'indigo ni de violet-bleu | oui | oui | oui |
| Pas de grille de cartes « icône + titre + texte » | trois lignes, aucune carte | une liste, aucune carte | un paragraphe |
| Pas de dégradé décoratif | oui | oui | oui |
| Pas d'arrondi par défaut ni d'ombre | aucun | aucun | aucun |
| Pas de lorem, pas de chiffre sans source | textes de site.json, plus des propositions signalées, aucun chiffre | textes de site.json | textes de site.json, plus des propositions signalées |
| Pas d'image de stock | aucune image | aucune image | aucune image |
| Rose jamais en couleur de texte | prune sur rose-100 (13,1:1) | prune sur rose-50 (16:1), mauve (6,5:1) | prune sur rose-100 (13,1:1) |
| Pas d'information portée par la couleur seule | statut écrit en tête de ligne | statut écrit après la branche ; le mauve ne porte que le nom du mur, qui est aussi écrit | statut écrit dans la ligne |
| Pas de pixel ni de LED | aucun | aucun | aucun |
| Pas de surlignage (budget épuisé) | aucun | aucun | aucun |
| Rien d'interne (dates, prix, chiffres, « provisoire ») ; Kinda Plugin « bientôt » | oui | oui | oui |
| Positionnement (de ceux qui émergent aux plus grands) | phrase de Demain | non, il reste porté par la bio et le ticker | phrase de fin |

Ancrage KINDA : ces pistes laissent volontairement de côté les éléments propres à KINDA (LED, logo, licorne, étoiles) pour suivre la demande. Ce qui reste de la marque, c'est la typographie (Archivo Narrow, échelle KINDA/*), le fond rose du studio en aplat pâle et l'encre prune. Le bloc nuit de Mini Lilt, juste après, porte la LED. C'est le contraste voulu.

Points pour Tiphaine : le rose-50 de B, qui se fond avec « La vision » ; les 13 px de C au téléphone ; la longue ligne « Demain » de A, qui passe sur deux lignes à 1440 et sur cinq au téléphone.
