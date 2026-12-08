# « Cinq murs, une branche pour chacun » : trois pistes (WEB-036)

Théo, 2026-12-08 : « bonne idée ce bloc mais le rendu est pas pro ». On garde l'idée : cinq murs, cinq branches, aujourd'hui / demain. Le texte est celui de `site.json`, sans rien ajouter.

Ce qui ne va pas aujourd'hui : la scène épinglée n'occupe que le haut de l'écran. La carte est petite et sa hiérarchie faible. Le nom actif et la carte peuvent se décaler. Sur téléphone, on empile cinq cartes roses identiques.

Les trois pistes ont été faites séparément, chacune à partir de zéro. Elles se trouvent dans `design/web-036/<piste>/index.html` (1440 et 390 dans le même fichier). Les captures se font avec `node design/web-036/shoot.mjs`.

## A · Le sommaire barré (`a-sommaire/`)
- **Idée** : le bloc ressemble au sommaire d'un magazine. Cinq entrées numérotées sur une grille stricte de 12 colonnes, avec pour chaque ligne le verbe en très grand, le mur, puis la branche. Un trait rose profond barre chaque mur : KINDA l'enlève.
- **Pourquoi ça fait pro** : la grille éditoriale est rigoureuse et il n'y a plus de carte. Les deux groupes « Aujourd'hui » et « Demain » se lisent tout de suite. Les verbes d'aujourd'hui sont en lettres pleines, ceux de demain en lettres contour. Le bloc n'est plus épinglé, donc il n'y a plus de vide ni de décalage.
- **Emprunté à KINDA** : la paire Carte Pleine / Carte Contour du brandboard, appliquée aux lettres. On garde aussi les étiquettes, l'échelle KINDA/* et les chiffres en rose profond, utilisé uniquement sur fond pâle.
- **Coût** : S. Ce sont surtout du CSS et une animation de trait au scroll, avec ScrollWords qui existe déjà.
- **Risque** : sa forme est proche du bloc « Ce qui existe déjà, ce qui arrive » placé deux sections plus bas, qui utilise aussi des lignes et des étiquettes. Il faudra peut-être différencier ce bloc-là. La piste n'utilise pas la LED.

## B · Le plateau (`b-plateau/`)
- **Idée** : le bloc représente le studio KINDA. Sur le fond rose du décor, un écran LED écrit le verbe (CRÉER) et un bandeau télé, comme un « lower third », nomme la branche qui répond. À droite, la grille des programmes de 01 à 05.
- **Pourquoi ça fait pro** : la scène prend tout l'écran, sans zone vide. Il n'y a qu'un seul objet fort, l'écran, et la hiérarchie est claire : l'écran porte le verbe, le bandeau porte la branche. L'écran et le bandeau changent à partir du même index, au même moment, donc ils ne peuvent plus se décaler. Sur téléphone, l'écran reste collé en haut et ce sont les bandeaux qui défilent : ce n'est plus une pile de cartes.
- **Emprunté à KINDA** : la matrice LED et la police 5 × 7 de kinda-ecran (Gouluk Station), le fond rose du studio, les scènes « Actus » et « Invité » (bandeau), l'étoile pâle et le fondu « Tramage » pour passer d'un mot à l'autre.
- **Coût** : M. Il faut un petit moteur SVG pour l'écran, l'épinglage existant réécrit sur un seul index, et le fondu en trame.
- **Risque** : l'écran est un objet sombre juste avant le bloc Lilt, qui est nuit et LED lui aussi. Cela peut faire doublon. Il faudrait alors passer l'écran en thème « rose » de kinda-ecran (LED prune sur rose), à valider pour le contraste. Avec deux sections LED à la suite, il faut que Tiphaine juge le rythme de la page.

## C · Cinq murs (`c-cinq-murs/`)
- **Idée** : on prend le titre au pied de la lettre. Cinq dalles verticales remplissent l'écran côte à côte, et le mur qu'on atteint s'ouvre sur sa branche. Sur les murs fermés, le verbe est écrit à la verticale.
- **Pourquoi ça fait pro** : la composition est architecturale et occupe tout l'écran. Les angles sont vifs, sans ombre, avec de simples joints de 6 px entre les dalles. Le mur ouvert donne une vraie hiérarchie : verbe en Display, titre de branche en Console L. Aujourd'hui, ce sont des murs pleins roses avec l'étoile pâle ; demain, des murs en contour. Sur téléphone, les dalles deviennent des assises pleine largeur empilées comme des briques.
- **Emprunté à KINDA** : Carte Pleine / Carte Contour à l'échelle d'un mur, l'étoile « à disperser sur les fonds rose » et l'échelle KINDA/*.
- **Coût** : M. Il faut un accordéon horizontal épinglé avec une transition de colonnes, un repli propre pour le clavier et le mode « mouvement réduit », et la structure accessible d'un panneau dépliable.
- **Risque** : les accordéons horizontaux se voient sur beaucoup de sites primés, l'effet peut sembler déjà vu. Le texte à la verticale est moins lisible. Sur téléphone, on garde cinq blocs empilés, même s'ils sont mieux rythmés.

## Recommandation
**B, Le plateau.** C'est la seule piste qui n'aurait pas sa place sur un autre site. Elle montre le studio KINDA (décor rose, écran LED, bandeau Kinda News) et explique le bloc en une image : un mur, un verbe, une branche. Elle corrige aussi les trois défauts relevés : le vide, la hiérarchie et le décalage. **A** est la solution de repli si on veut un coût S et zéro risque, mais elle est moins propre à KINDA. Tiphaine tranche avec Théo.

## Contrôle anti-template (les trois pistes)
| Règle | A | B | C |
|---|---|---|---|
| Archivo Narrow local, pas d'Inter ni de police système | oui | oui | oui |
| Pas de jeu d'icônes Lucide / Heroicons | aucune icône | aucune icône | aucune icône |
| Pas d'indigo ni de violet-bleu | oui | oui | oui |
| Pas de grille de cartes « icône + titre + texte » | des lignes, pas de cartes | écran + bandeau | des dalles, sans icône |
| Pas de dégradé décoratif | oui | oui (halo LED = rendu kinda-ecran) | oui |
| Pas d'arrondi par défaut + ombre portée | angles vifs, étiquettes en pilule (charte) | écran 4 px, bandeau à angles vifs, aucune ombre | angles vifs, contour en `inset`, aucune ombre |
| Pas de lorem, pas de chiffre sans source | texte de site.json, aucun chiffre | idem | idem |
| Pas d'image de stock | oui | oui | oui |
| Rose jamais en couleur de texte | oui (rose-700 seulement pour les numéros de 40 px sur fond pâle) | oui (texte prune sur rose, 7,57:1) | oui |
| Pas d'information portée par la couleur seule | mot d'étiquette + plein / contour | mot d'étiquette + ■ + graisse | mot d'étiquette + plein / contour |
| Surlignage (budget de la page épuisé) | aucun | aucun | aucun |
| Rien d'interne (dates, prix, chiffres de travail, « provisoire ») | oui | oui | oui |

Points à valider par Tiphaine : le trait barré en rose-700 (A), l'écran sombre juste avant le bloc Lilt (B), le verbe vertical (C). Le fauteuil rose ne sert dans aucune piste, car il n'y a pas de photo dans `public/`.
