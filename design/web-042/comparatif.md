# « Cinq murs, une branche pour chacun » : trois nouvelles pistes (WEB-042)

Théo, 2026-12-09 : « le rendu visuel et l'idée générale est pas ouf pour : Cinq murs, une branche pour chacun ».

Ce qui coince dans le bloc actuel (le plateau) : il demande beaucoup d'effort pour dire peu. Il faut faire défiler l'écran épinglé, lire un verbe géant, une carte et un programme. Ensuite, deux sections plus bas, la feuille de route « Ce qui existe déjà, ce qui arrive » raconte la même chose une seconde fois (audit Camille, point 4).

Chaque piste a été faite séparément, à partir de zéro. Aucune ne reprend le plateau. Les fichiers sont dans `design/web-042/<piste>/index.html`, avec les vues 1440 et 390 dans le même fichier. Les captures se font avec `node design/web-042/shoot.mjs`. Aucune piste n'utilise de pixel, de LED ou de canvas, et aucune n'ajoute de surlignage.

## A · L'affiche (`a-affiche/`), qui remet l'idée en question
- **Idée** : le bloc des cinq murs et la feuille de route deviennent un seul bloc, dessiné comme l'affiche d'événement de KINDA (brandboard 06, « music all night »). La programmation, ce sont les branches de KINDA, rangées par « jour » : Aujourd'hui, Bientôt, Demain. La taille du nom dit où en est la branche : Kinda News en tête d'affiche, Kinda Plugin et Mini Lilt en dessous, puis le label, le réseau, les événements, les interviews et les autres plugins. Les cinq murs restent présents sous forme de cinq verbes, en petit au-dessus de chaque nom (« Pour être vu », « Pour créer »…). La phrase des murs est déjà dans la bio de « La vision ».
- **Pourquoi c'est mieux qu'aujourd'hui** : aujourd'hui et demain ne sont racontés qu'une fois, ce qui supprime la répétition et raccourcit la page d'environ un écran. Plus besoin d'épingler, ni d'index à synchroniser. Le bug de décalage sur téléphone disparaît, puisqu'il n'y a plus de script. Un partenaire comprend en une image ce qui existe et ce qui vient. Enfin, c'est le langage des festivals, celui que Kinda News parle déjà.
- **Emprunté à KINDA** : la composition de l'affiche événement du brandboard (titre prune en haut à gauche, trois petites colonnes d'infos, grand logo KINDA pâle qui déborde du cadre, licorne Pégase en contour), le fond rose-500 des formats carrés, les étiquettes et les étoiles pâles « à disperser sur les fonds rose ».
- **Coût** : M. Un seul composant statique remplace `Services.astro` et `Awards.astro`, et le script du plateau est supprimé, donc le code diminue au total. Il faut réorganiser `awards` et `services` dans `site.json` en un seul tableau (travail de web-content).
- **Risque** : on perd le récit « mur, puis branche » comme moment fort de la page. Il ne reste que dans la bio. La taille des noms crée une hiérarchie, qui peut donner l'impression que Kinda News compte plus que les plugins. C'est vrai aujourd'hui, mais Théo doit l'assumer. L'affiche de festival est un genre connu : elle ne vaut que si Tiphaine la pousse vers la sienne.
- **Propositions de texte** : les étiquettes « Pour créer / être vu / sortir / se rencontrer / jouer » ; « Un label, des événements » séparé en « Le label », « Le réseau », « Les événements » (repris de `services`).

## B · La console (`b-console/`), qui change de métaphore
- **Idée** : on ne parle plus de murs mais de pistes. Un artiste qui monte, c'est un mix à cinq pistes. KINDA a un fader par piste, et la position du fader indique où en est KINDA : en haut pour aujourd'hui (Kinda News, avec l'étoile), à mi-course pour bientôt (Kinda Plugin), au repos pour demain (label, réseau, événements). Sur le côté, la graduation n'affiche pas des dB mais les mots « Aujourd'hui · Bientôt · Demain ». Le nom de chaque piste est écrit sur un bout de scotch, comme sur une vraie console.
- **Pourquoi c'est mieux qu'aujourd'hui** : une seule image dit à la fois ce qu'on fait et où on en est. La métaphore vient de la musique, pas du bâtiment, et elle parle autant à Léo le producteur qu'à un festival. Le bloc n'est plus épinglé. Sur téléphone, les faders se couchent à l'horizontale : on ne retombe pas sur une pile de cartes.
- **Emprunté à KINDA** : le fond rose du studio comme surface de la console, le bandeau Kinda News transformé en scotch, l'étoile, les étiquettes et le monde de Théo (son et code).
- **Coût** : M. Le dessin est en CSS (une variable de niveau par piste). Il faut ajouter la montée des faders à l'entrée et un nouveau titre à faire valider.
- **Risque** : juste après vient le bloc Lilt, qui est lui aussi un objet de studio (boutons du plugin). Deux « machines » à la suite, c'est un risque de rythme que Tiphaine doit juger. Un fader donne envie de le tirer : ce n'est pas un vrai contrôle, il faudra peut-être un retour au survol plus clair. La feuille de route reste un doublon, à réduire à ses lignes « Demain ».
- **Proposition de texte** : le titre « Cinq pistes pour faire monter un artiste » à la place de « Cinq murs, une branche pour chacun ». L'accroche reprend une phrase existante de la bio.

## C · Le carrousel (`c-carrousel/`), qui garde l'idée et change de support
- **Idée** : on raconte les cinq murs comme Kinda News les publierait, sous forme d'un carrousel de carrés. Le premier carré est une couverture : le logo KINDA pâle sur fond rose, et la phrase de la bio. Puis vient un carré par mur, avec le nom du mur, le verbe en grand, la branche qui répond et son étiquette. Aujourd'hui et bientôt sont en Carte Pleine (rose), demain en Carte Contour.
- **Pourquoi c'est mieux qu'aujourd'hui** : le bloc parle le format natif de KINDA, et non un format de site web. Le défilement est natif (scroll-snap) : pas d'épinglage, pas de décalage, et ça fonctionne sans JavaScript. C'est le bloc le plus court des trois, et les carrés pourraient être repris tels quels sur Instagram.
- **Emprunté à KINDA** : les formats carrés du brandboard 06, Carte Pleine et Carte Contour, l'étoile pâle sur rose et rose sur pâle, les étiquettes, le compteur « 02 / 06 » des posts.
- **Coût** : S. Du CSS, scroll-snap et quinze lignes de script pour les deux boutons.
- **Risque** : un carrousel cache du contenu. Sur ordinateur, 2,6 carrés sont visibles et les trois derniers murs demandent un geste, alors qu'un partenaire pressé ne le fera peut-être pas. C'est l'idée la plus proche de l'actuelle : elle répond au « rendu pas ouf », mais moins à « l'idée pas ouf ». Sur téléphone, la troisième ligne de chaque carré disparaît, faute de place. La feuille de route reste un doublon, à réduire.
- **Propositions de texte** : les boutons « Précédent / Suivant » et l'indication « Glisse pour passer d'un mur à l'autre ».

## Recommandation
**A, L'affiche.** C'est la seule piste qui règle les deux reproches : l'idée, puisqu'on raconte une fois au lieu de deux, et le rendu, puisqu'on reprend l'affiche de KINDA telle qu'elle existe dans le brandboard. En plus, le code diminue. **B** est la piste la plus mémorable si Théo veut garder un bloc « Ce qu'on fait » à part, à condition que Tiphaine accepte deux objets de studio à la suite. **C** est la solution de repli bon marché. Tiphaine tranche avec Théo.

## Contrôle anti-template
| Règle | A | B | C |
|---|---|---|---|
| Archivo Narrow en local, pas d'Inter ni de police système | oui | oui | oui |
| Pas de jeu d'icônes Lucide / Heroicons | aucune icône (étoile de la charte) | aucune icône | flèches typographiques ← →, pas d'icônes |
| Pas d'indigo ni de violet-bleu | oui | oui | oui |
| Pas de grille de cartes « icône + titre + texte » | une programmation en colonnes, sans carte | des tranches de console | des carrés sans icône, en une rangée qui défile (à surveiller) |
| Pas de dégradé décoratif | oui | oui | oui |
| Pas d'arrondi par défaut ni d'ombre portée | angles vifs, étiquettes en pilule (charte), aucune ombre | angles vifs, aucune ombre | angles vifs, aucune ombre |
| Pas de lorem, pas de chiffre sans source | textes de site.json, aucun chiffre | idem (01-05 sont des numéros de piste) | idem (01 / 06 est un compteur) |
| Pas d'image de stock | logo, licorne et étoile de la charte | aucune image | logo et étoile de la charte |
| Rose jamais en couleur de texte | oui, prune sur rose-500 (7,57:1) | oui | oui |
| Pas d'information portée par la couleur seule | mot de l'étiquette + taille du nom | mots sur la graduation + étiquette + position | mot de l'étiquette + Pleine / Contour |
| Pas de pixel ni de LED (réservés à Kinda Plugin) | aucun | aucun | aucun |
| Surlignage (budget de la page épuisé) | aucun | aucun | aucun |
| Rien d'interne (dates, prix, chiffres, « provisoire ») | oui (l'affiche d'origine a une date, ici remplacée par les statuts) | oui | oui |

Points pour Tiphaine : le logo pâle qui déborde et la licorne en contour (A), la taille du scotch (34 px au lieu de Console L 40, pour que « Se rencontrer » tienne) et les deux objets de studio à la suite (B), le carrousel sur ordinateur (C). Le fauteuil rose n'est utilisé nulle part, car il n'y a pas de photo dans `public/`.
