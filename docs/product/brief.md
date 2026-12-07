# Brief du site KINDA (porte G1)

- Item : WEB-002 · mission MSN-01 · rôle `web-product` · rédigé le 2026-12-07
- Statut : **à valider par Théo** (porte G1). L'arborescence est dans [`sitemap-options.md`](sitemap-options.md), les questions à trancher à la fin de ce même fichier.
- Source unique des faits et des chiffres : *Dossier de conception de KINDA*, version 6 du 2026-11-22 (ci-dessous « le dossier »). Chaque chiffre porte sa date. Aucun chiffre n'a été ajouté.

## 1. Pourquoi ce site existe

Théo, 2026-12-07 : « Ceci est le repo pour la création du site web pour Kinda. Qui doit expliquer le projet dans sa globalité. […] distinction Kinda News, kinda Plugin. Faire en sorte que le site ne semble pas vibe codé. Avoir un design original. »

Aujourd'hui, KINDA existe à deux endroits qui ne se parlent pas : un compte Instagram (`@kindanewsfrance`, 16 abonnés au 2026-11-14) et un plugin qui sort le 2026-12-20 (Kinda Mini). Le site est **le seul endroit où l'on voit que c'est la même maison**, et pourquoi c'est une force : « séparés, les plugins seraient un éditeur de plus dans un marché saturé, et le média un compte de 16 abonnés » (dossier, « Comment les branches se renforcent »).

Le site a donc trois rôles, dans cet ordre de durée :

1. **Maintenant** : expliquer KINDA en entier (un écosystème pour les artistes émergents, qui agit sur trois murs : l'outil, la visibilité, l'accès au marché) et donner à chaque public sa porte d'entrée.
2. **Dès le 2026-12-20** : distribuer Kinda Mini contre une adresse e-mail. Le dossier en fait un critère du jalon J1 : « publié et signé sur macOS, **page de téléchargement et liste d'e-mails ouvertes** ».
3. **Ensuite** : devenir la boutique des plugins (premier plugin payant vendu « sur le site de KINDA » le 2027-09-15, par Paddle) puis le site d'actualité de Kinda News (octobre et novembre 2027). L'architecture de la v1 doit accueillir ces deux produits sans refonte.

**Le message de fond**, tiré des valeurs du dossier : KINDA ne s'adresse pas à ceux qui débutent mais à ceux qui **émergent** ; « les grands noms sont le moyen, les émergents sont le but » ; « dire la vérité ou se taire » (une valeur non mesurée s'affiche « inconnue »). Le site applique la même honnêteté : il montre ce qui existe, annonce ce qui arrive avec sa date, et n'affiche aucun chiffre flatteur sans source.

## 2. Objectifs par public

Chaque public a **un** objectif principal, une action attendue et ce qui le fera agir (preuve). Les personas viennent du dossier ; ils n'ont pas encore été confrontés à des entretiens (le dossier le dit : « aucun entretien client n'a encore été mené »).

| Public | Qui (dossier) | Ce qu'il doit comprendre | Action attendue en v1 | Preuve qui le fera agir | Plus tard |
|---|---|---|---|---|---|
| **Léo, le producteur** (Kinda Plugin) | 21 ans, Rennes, techno mélodique sur FL Studio depuis 4 ans, 50 à 100 € de plugins par an, achète en soldes | Un plugin KINDA « fait quelque chose dès qu'on l'ouvre » : un son qui a du caractère en quelques secondes, sans chaîne d'effets | **Télécharger Kinda Mini** (adresse e-mail, case newsletter séparée et non cochée, règle CNIL citée par le dossier) ; puis, jusqu'au 2027-01-17, **répondre au test d'intention d'achat** sur les trois concepts | « Une démo avant/après convaincante, un prix sous les 30 €, une marque qui lui ressemble » (dossier, persona Léo) ; formats et systèmes compatibles affichés | Acheter le plugin payant (29 € visés) le 2027-09-15 ; retrouver sa licence ; support |
| **Camille, la festivalière** (Kinda News) | 24 ans, Lyon, 3 festivals par an, s'informe sur Instagram et TikTok, « jamais dans la presse » | Kinda News est l'actu électro et festivals en France, prise à la source, avec des artistes qu'elle ne voit pas ailleurs | **Suivre `@kindanewsfrance`** sur Instagram (le média vit là ; le site y renvoie) | Des posts récents visibles (avec crédit photo), le format « Le fauteuil rose » annoncé, la règle « jamais les visuels des autres médias » | Lire les articles, les archives et les pages d'artistes (automne 2027) ; TikTok |
| **Nadia, l'artiste émergente** | 27 ans, Brest, sort ses titres seule, ni manager ni attaché de presse | KINDA existe pour mettre en avant ceux qui émergent, et compte les accompagner « sans contrat qui l'enferme » | **Se faire connaître de KINDA** (un canal clair pour envoyer sa musique ou son actu ; forme à décider, voir question 7) | Les valeurs écrites noir sur blanc ; le format régulier consacré aux émergents ; la règle « Tu connais qui ? » du fauteuil rose | Pages d'artistes émergents (automne 2027) ; label et événements (pas de date dans le dossier) |
| **Partenaires** (festivals, clubs, labels, marques) | Festivals bretons visés au premier semestre 2027 (Trans Musicales, Astropolis, Label Charrues : rencontres « prévues ») ; réseau de Kévin | Ce qu'est KINDA, qui le porte, ce que le média peut faire pour un festival | **Écrire à KINDA** (contact partenaires) | L'équipe et ses rôles ; le robot qui tourne (144 sources, 4 893 artistes en mémoire, au 2026-10-31) ; la ligne éditoriale | Un vrai dossier partenaire (packs, audience) **quand l'audience existera** : le dossier dit que le média ne cherche pas de revenus tout de suite (orientation du 2026-11-21) |
| **Presse** | Médias musique, presse régionale bretonne, presse tech | KINDA en une phrase, ce qui sort et quand | **Télécharger le kit presse** ou écrire au contact presse | Le communiqué du 2026-11-14 (texte dans le dossier), logos, photos de l'équipe, dates | Communiqués de chaque sortie (plugin payant 2027-09-15, plugin signé avec une DJ en 2027-2028) |

**Ordre des publics** (qui l'emporte en cas de conflit sur une page partagée, comme l'accueil) : 1. Léo, 2. Camille, 3. Nadia, 4. partenaires, 5. presse. Raison : les plugins sont la « priorité commerciale n°1 depuis le 2026-09-30 » et Kinda Mini a la seule échéance dure de la v1 ; Camille vient ensuite parce que le média est le canal de distribution des plugins ; Nadia est la raison d'être de KINDA mais n'a pas encore d'offre concrète à prendre (le label est « plus tard »).

## 3. Périmètre de la v1

La v1 est un **site de marque avec un produit gratuit à distribuer**. Elle contient :

1. **L'accueil** : KINDA en entier (les trois murs, les branches et comment elles se renforcent, ce qui existe et ce qui arrive), et deux portes nettes : Kinda Plugin et Kinda News.
2. **Kinda Plugin** : la page d'entrée de la gamme (un plugin aujourd'hui, la promesse « raccourcis créatifs ») et **la page de Kinda Mini** (démo avant/après à écouter, ce qu'il fait, compatibilité, téléchargement contre e-mail, page de confirmation).
3. **Le test d'intention d'achat** (page temporaire, du 2026-12-20 au 2027-01-17) : les trois concepts PATINA, FLIP, BLOOM (noms de travail) et la question du dossier « Tu peux en acheter un seul à 29 €, lequel ? ». À retirer ou archiver après le 2027-01-17.
4. **Kinda News** : la page d'entrée du média (ce qu'il est, sa ligne, comment il travaille, les derniers posts, « Le fauteuil rose » annoncé pour janvier 2027) et le lien vers Instagram.
5. **KINDA** (à propos) : le manifeste et les valeurs, l'équipe (Théo, Tiphaine, Kévin), ce qui arrive (boutique, site d'actualité, label, événements, communauté), avec les dates du dossier quand il y en a.
6. **Artistes émergents** : ce que KINDA fait pour eux aujourd'hui et comment se faire connaître (peut être une section de la page KINDA si Théo préfère moins de pages, voir les options).
7. **Presse** et **contact** (avec un aiguillage : artiste, partenaire, presse, support de Kinda Mini).
8. **Pages légales** : mentions légales, politique de confidentialité (la liste d'e-mails l'exige).

La v1 doit aussi **préparer, sans les construire** : les URL et le modèle de contenu du catalogue de plugins (prix, statut, identifiant de produit Paddle), des articles et des pages d'artistes, et la place d'une seconde langue (question 5).

### Le problème de calendrier (à trancher en premier)

Le dossier prévoit « Site de KINDA, première version » du 2026-11-30 au 2026-12-18, avec Kinda Mini le 2026-12-20. Nous sommes le 2026-12-07 et la méthode de l'équipe (W-001) demande trois pistes visuelles validées en G3 avant tout code. **Les deux ne tiennent pas ensemble.** Deux voies, à choisir (question 1 de `sitemap-options.md`) :

- **Voie 1, une page provisoire pour le 2026-12-20** : une seule page Kinda Mini (téléchargement, e-mail, consentement, questionnaire), construite directement sur la charte Figma, **à l'adresse définitive** qu'elle aura dans l'arborescence choisie, puis remplacée par la v1 après G3. Coût : une exception à « pas de code avant G3 », limitée à une page.
- **Voie 2, Kinda Mini hors du site** : le téléchargement et l'e-mail passent par un outil externe le 2026-12-20, et la v1 du site arrive après G3, sans date imposée. Coût : un critère de J1 rempli ailleurs que sur le site, des e-mails collectés dans un outil qu'il faudra raccorder.

Dans les deux cas, les comptes nécessaires (nom de domaine, outil d'e-mail, hébergement des installeurs, hébergement du site) sont des actions de Théo : l'équipe ne crée aucun compte.

## 4. Hors v1, et quand

| Hors v1 | Quand (dossier) | Pourquoi pas maintenant |
|---|---|---|
| **Boutique** : paiement par Paddle, comptes et licences, conditions générales de vente, licence d'utilisation | Construite en avril et mai 2027 (examen du dossier Paddle du 2027-05-03 au 2027-05-30) ; première vente le **2027-09-15** (J7) | Il faut la société (dossier déposé le 2027-01-31, Kbis vers le 2027-02-15) et un plugin payant choisi (J4, 2027-01-24) |
| **Site d'actualité de Kinda News** : articles du média, archives, pages d'artistes émergents | **Octobre et novembre 2027**, « après la boutique des plugins » | Le robot publie sur Instagram ; le contrat de données entre le robot et le site reste à écrire ; une obligation légale s'y attache (texte généré par IA à signaler, depuis le 2026-08-02, sauf relecture humaine) |
| Pages du plugin signé avec une DJ (Hysta, plan B prévu) | Annonce le 2027-12-06 (J9), sortie vers le 2028-06-15 (J10, estimation) | Rien ne doit en apparaître avant le feu vert J8 du 2027-09-30 : **aucune mention de Hysta sur le site** d'ici là |
| Abonnement à l'ensemble des plugins | Quand le catalogue sera assez large (nombre de plugins « reste à fixer ») | Un seul plugin aujourd'hui |
| Label, événements, communauté | Pas de date dans le dossier | Branches pas encore actives : la v1 les **annonce** seulement, sans page propre |
| Dossier partenaire chiffré (packs festival, audience) | Quand le média « fonctionnera mieux, avec une audience établie » | À 16 abonnés (2026-11-14), afficher une audience desservirait la marque |
| Playlists KINDA | Pas de date | Pas encore lancées |
| TikTok | Après l'audit de TikTok | Les vidéos publiées par une application restent privées avant cet audit |
| Espace membre, forum, commentaires | Pas prévu | Aucun besoin dans le dossier pour 2027 |

## 5. Priorités, classées

1. **Kinda Mini téléchargeable contre e-mail le 2026-12-20**, avec un consentement conforme (case newsletter séparée, non cochée) : seule échéance dure, critère du jalon J1. Voie 1 ou voie 2 selon la décision de Théo.
2. **Le test d'intention d'achat accessible du 2026-12-20 au 2027-01-17** (J2 : au moins 100 réponses, au moins 30 % sur un même concept). Sur le site ou dans un outil, mais relié à la page de Kinda Mini.
3. **Kinda News et Kinda Plugin distingués sans ambiguïté** : deux noms, deux portes, deux actions principales, dès l'accueil.
4. **KINDA expliqué en entier** : la promesse, les trois murs, les branches qui se renforcent, l'équipe, ce qui arrive. C'est la demande de Théo.
5. **Un design original, ancré dans ce que KINDA possède** (charte Figma, matrice LED de `kinda-ecran`, logo en LED, fond rose du studio, fauteuil rose) et qui passe la liste anti-gabarit.
6. **Une porte pour Nadia** : un moyen clair de se faire connaître.
7. **Presse et partenaires** : un kit presse et un contact aiguillé.
8. **Une structure prête pour la boutique et les articles** : URL stables, modèle de contenu prévu, aucune refonte nécessaire en 2027.
9. **Une seconde langue** (anglais) selon la décision de Théo (question 5).

Si le temps manque, on coupe par le bas : 9, puis 7 réduit à une adresse e-mail, puis 6 fondu dans la page KINDA.

## 6. Critères de la porte G2 (structure), fixés à l'avance

G2 est passée quand **tous** ces points sont vrais :

1. **Arborescence choisie** : la réponse de Théo à la question 2 de `sitemap-options.md` est citée avec sa date dans WEB-006.
2. **Chaque page v1** de l'option choisie a, dans `sitemap-options.md` : un public, un rôle, **une seule** action principale, la preuve dont elle a besoin. Vérification : 0 page v1 sans ces quatre champs.
3. **Texte réel** : chaque page v1 a son texte dans `content/` (titres, paragraphes, boutons, textes alternatifs, titre et description pour les moteurs). Vérification : `grep -ri "lorem" content/` ne renvoie rien ; 0 page v1 sans fichier de texte.
4. **Trois variantes de titre** pour l'accueil, Kinda Plugin et Kinda News (WEB-003).
5. **Aucun chiffre sans source** : chaque chiffre affiché dans les textes renvoie au dossier avec sa date (liste tenue par `web-content`). Vérification : 0 chiffre sans source dans la liste.
6. **Kinda News et Kinda Plugin sans ambiguïté**, mesuré par un test de cinq secondes : on montre la maquette d'accueil (mobile) pendant 5 secondes à **3 personnes** qui n'ont pas travaillé sur le site (Tiphaine, Kévin, une troisième) ; **3 sur 3** savent dire où aller pour télécharger un plugin et où aller pour l'actu des festivals. Et chacun des deux est atteignable **en un clic depuis toutes les pages**.
7. **Maquettes fil de fer** dans le Figma « 🎀 Kinda » (nouvelle section, page node 7-7) : accueil, Kinda Plugin, page de Kinda Mini, Kinda News, KINDA, et un gabarit d'article (pour vérifier la place future), en mobile et en bureau, avec le texte réel ; **0 nœud existant modifié**.
8. **Modèle de contenu listé** : les collections et leurs champs (au minimum plugins, articles, épisodes, équipe) sont écrits, y compris les champs exigés par le dossier : crédit photo, mention IA, mention « publicité », statut du plugin, identifiant Paddle (vide en v1).
9. **Langue décidée** (question 5) et, si l'anglais est retenu, la liste des pages traduites en v1.

## 7. Critères de la porte G3 (direction visuelle), fixés à l'avance

G3 est passée quand Théo et Tiphaine ont choisi une piste (ou tué les trois) sur un ensemble qui remplit tous ces points :

1. **Trois pistes indépendantes** (pas trois variations d'une même idée) : chacune a une planche d'ambiance et une maquette d'accueil en **bureau et mobile**, avec le texte réel de G2.
2. Chaque piste montre aussi **la page de Kinda Mini** et **la page d'entrée de Kinda News**, pour juger la distinction entre les deux univers.
3. **Liste anti-gabarit** cochée pour chaque piste, point par point (pas d'Inter ni de police système comme police de marque ; pas d'icônes Lucide ou Heroicons par défaut ; pas d'indigo ni de violet-bleu ; pas de grille « icône + titre + texte » ; pas de dégradé décoratif ; pas de coins arrondis et d'ombres par défaut ; pas de lorem ipsum ; pas de chiffre sans source ; pas d'image d'accroche de banque d'images) : **9 sur 9** pour chaque piste présentée.
4. **Charte respectée** : rose `#FD8BC3` seulement en fond et en signes, jamais en couleur de texte (le dossier note 2,06:1 seulement sur le fond pâle) ; texte en prune `#3A0F26` ; Archivo Narrow présente. Vérification : 0 texte rose.
5. **Contraste** : tout texte courant atteint au moins 4,5:1 (WCAG AA), mesuré sur la maquette ; aucune information portée par la seule couleur.
6. **Ancrage KINDA** : chaque piste utilise au moins **un** actif propre à KINDA (matrice LED de `kinda-ecran`, logo en LED, fond rose du studio, fauteuil rose) de façon structurante, pas en décoration.
7. **Mouvement décrit** : pour chaque piste, une phrase sur ce qui bouge et pourquoi (ce que Figma rend mal sera prototypé à G4).
8. **Verdict écrit** de Théo et de Tiphaine, avec la date, dans WEB-005.

## 8. Ce que ce brief ne décide pas

Les textes définitifs (`web-content`), le visuel (`web-art-director`, Tiphaine décide), le choix des outils et des comptes (Théo), le schéma technique (`web-platform-engineer`). Ce brief fixe seulement ce que chaque page doit obtenir, de qui, et dans quel ordre.
