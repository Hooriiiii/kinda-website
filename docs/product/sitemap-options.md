# Arborescence du site KINDA : deux options (porte G2)

- Item : WEB-002 · mission MSN-01 · rôle `web-product` · rédigé le 2026-12-07
- À lire avec [`brief.md`](brief.md) (publics, périmètre, priorités, critères des portes).
- Statut : **Théo choisit** (question 2 en fin de document). Le nom de domaine n'est pas encore choisi : il est écrit `kinda.xx` partout.
- Aucun benchmark n'existait dans `docs/research/` au moment de la rédaction (WEB-001 en cours) : les arguments de référencement ci-dessous sont des avis courants du métier, **à vérifier** par `web-researcher`, pas des chiffres.

## Le problème à résoudre

KINDA a deux marques actives qui ne parlent pas au même public :

- **Kinda Plugin** vend (bientôt) des outils à Léo, un producteur, **dans le monde entier** (dossier : « vendables dans le monde entier »).
- **Kinda News** informe Camille, une festivalière, **en France**, et vit sur Instagram (`@kindanewsfrance`).

Et pourtant, la force de KINDA est précisément qu'elles sont liées : « le média est le canal de distribution des outils » (dossier, résumé). La question n'est donc pas seulement « une adresse ou deux », mais : **comment rendre les deux univers impossibles à confondre tout en laissant voir qu'ils sont la même maison ?**

Les deux options ci-dessous ont été pensées séparément ; chacune se suffit à elle-même.

---

## Option A : un seul site, deux univers sous l'enseigne KINDA

**L'idée.** Un seul domaine, `kinda.xx`. L'accueil raconte KINDA et ouvre deux portes. Kinda Plugin vit sous `/plugins`, Kinda News sous `/news`. Chaque univers a sa page d'entrée, sa sous-navigation et son propre traitement visuel **dans la même charte** (à inventer en G3 : par exemple, l'un plutôt « studio », l'autre plutôt « matrice LED »). Le visiteur sait toujours dans quel univers il est, et passe de l'un à l'autre en un clic.

**Navigation principale** : `Kinda Plugin` · `Kinda News` · `KINDA` (à propos) · `Contact`. Pied de page : presse, artistes, mentions légales, confidentialité, Instagram.

### Pages

| URL | Page | Public | Rôle (ce que le visiteur doit comprendre ou faire) | Action principale | Preuve nécessaire | v1 / plus tard |
|---|---|---|---|---|---|---|
| `/` | Accueil | Tous (Léo d'abord) | Comprendre KINDA en une lecture : un écosystème pour les artistes qui émergent, trois murs (outil, visibilité, accès au marché), deux branches actives qui se renforcent, trois qui arrivent ; choisir sa porte | Aller vers Kinda Mini (la seule chose à prendre aujourd'hui) ; Kinda News en porte de même rang visuel | Kinda Mini réel (capture, son) ; derniers posts de Kinda News ; l'équipe nommée | v1 |
| `/plugins` | Kinda Plugin (entrée) | Léo | Comprendre la promesse « un son qui te ressemble, en quelques secondes » et la gamme (aujourd'hui un plugin gratuit, un payant annoncé pour septembre 2027) | Ouvrir la page de Kinda Mini | Démo avant/après ; principe « un problème, une interaction, une transformation reconnaissable » | v1 |
| `/plugins/kinda-mini` | Kinda Mini | Léo | Entendre ce que fait le plugin, savoir s'il tourne chez lui, le télécharger | **Télécharger** (e-mail, case newsletter séparée et non cochée) | Démo audio avant/après ; formats (VST3, AU), systèmes (macOS signé ; Windows en bêta non signée au lancement, d'après le dossier) ; capture de l'interface de Tiphaine | v1 (ou page provisoire dès le 2026-12-20, voir brief §3) |
| `/plugins/kinda-mini/merci` | Confirmation | Léo | Savoir que le lien arrive par e-mail (ou le recevoir ici), savoir installer | Répondre au test d'intention d'achat | Instructions d'installation ; adresse de support | v1 |
| `/plugins/concepts` | Test d'intention d'achat | Léo | Écouter les trois concepts (PATINA, FLIP, BLOOM, noms de travail) et choisir | Répondre « Tu peux en acheter un seul à 29 €, lequel ? » + e-mail pour être prévenu | Une démo par concept | v1, **temporaire** (2026-12-20 au 2027-01-17), puis retirée |
| `/plugins/[plugin]` | Page d'un plugin payant | Léo | Comprendre, entendre, acheter | Acheter (paiement Paddle) | Démo ; prix ; licence perpétuelle ; compatibilité ; manuel | Plus tard (2027-09-15) |
| `/plugins/licence`, `/plugins/support` | Licences, support, remboursement | Léo client | Retrouver sa licence, réinstaller, obtenir de l'aide | Retrouver sa licence | Conditions claires ; contact | Plus tard (avec la boutique, avril-mai 2027) |
| `/news` | Kinda News (entrée) | Camille | Comprendre ce qu'est Kinda News (l'actu électro et festivals en France, prise à la source, et les artistes qui arrivent avant tout le monde), voir qu'il est vivant | **Suivre `@kindanewsfrance`** | Derniers posts avec leur crédit photo ; la ligne (« jamais les visuels des autres médias ») ; comment travaille le robot, relu par un humain | v1 |
| `/news/le-fauteuil-rose` | Le fauteuil rose | Camille, Nadia | Comprendre le format d'interview (un invité, on parle de la personne ; « Qui es-tu ? » ; « Tu connais qui ? ») | Regarder un épisode (après le pilote de janvier 2027) ; avant : suivre sur Instagram | Le décor réel (fond rose, fauteuil) ; un épisode | v1 en annonce (section de `/news`), page propre après le pilote |
| `/news/articles/[slug]`, `/news/archives` | Articles et archives | Camille | Lire l'actu sur le site | Lire l'article suivant / suivre | Source citée, crédit photo, mention IA si nécessaire | Plus tard (octobre-novembre 2027) |
| `/news/artistes/[slug]` | Page d'un artiste émergent | Camille, Nadia | Découvrir un artiste repéré par KINDA | Écouter l'artiste (lien sortant) | Citations dans la mémoire du robot ; liens officiels | Plus tard (octobre-novembre 2027) |
| `/artistes` | KINDA et les artistes émergents | Nadia | Comprendre que KINDA existe pour ceux qui émergent et comment il les met en avant aujourd'hui | **Se faire connaître** (canal à décider, question 7) | Les valeurs ; le format régulier consacré aux émergents ; la règle « Tu connais qui ? » | v1 (peut être une section de `/kinda`) |
| `/kinda` | KINDA (manifeste, équipe, ce qui arrive) | Partenaires, presse, Nadia | Savoir qui porte KINDA, pourquoi, et ce qui arrive (boutique, site d'actualité, label, événements, communauté) | Écrire à KINDA | Les trois associés et leurs rôles ; les valeurs ; un calendrier daté et honnête ; le robot (144 sources, 4 893 artistes en mémoire, au 2026-10-31) | v1 |
| `/presse` | Presse | Presse | Avoir KINDA en une phrase et de quoi écrire | Télécharger le kit (logos, photos, communiqué) | Communiqué daté ; contact presse | v1 |
| `/contact` | Contact | Partenaires, presse, Nadia, Léo | Trouver le bon interlocuteur | Écrire (aiguillage : artiste, partenaire, presse, support) | Délai de réponse annoncé honnêtement | v1 |
| `/mentions-legales`, `/confidentialite` | Pages légales | Tous | Savoir qui édite le site et ce que deviennent les e-mails | (aucune) | Éditeur, hébergeur, finalité et durée de conservation des e-mails | v1 |
| `/cgv`, `/licence-utilisateur` | Conditions de vente, licence | Léo client | Conditions d'achat et d'usage | (aucune) | Rédigées avec Paddle (vendeur légal) | Plus tard (avec la boutique) |
| `/label`, `/evenements` | Branches futures | Nadia, Camille | | | | Plus tard (pas de date dans le dossier) |

**Nombre de pages v1** : 9 durables (le fauteuil rose étant une section de `/news`) + 1 temporaire + 2 légales.

---

## Option B : deux univers distincts, reliés par un portail KINDA

**L'idée.** Trois adresses : un **portail** `kinda.xx` qui raconte KINDA et aiguille, et deux sites qui se suffisent à eux-mêmes : `plugins.kinda.xx` (Kinda Plugin) et `news.kinda.xx` (Kinda News). Chacun a sa navigation, son identité propre et pourrait être visité sans jamais passer par le portail : un producteur qui arrive d'un forum sur la page de Kinda Mini ne voit que l'univers des plugins ; une festivalière qui arrive d'Instagram ne voit que le média. Le lien entre les deux passe par une barre KINDA discrète en haut de chaque site et par le portail.

**Navigation** : sur chaque univers, une barre fine « KINDA › Plugin | News » au-dessus de la navigation propre de l'univers.

### Pages

**Portail `kinda.xx`**

| URL | Page | Public | Rôle | Action principale | Preuve nécessaire | v1 / plus tard |
|---|---|---|---|---|---|---|
| `kinda.xx/` | Portail | Partenaires, presse, curieux | Comprendre KINDA en entier (trois murs, branches, comment elles se renforcent) et choisir un univers | Entrer dans un univers (deux portes de même rang) | L'équipe ; ce qui existe et ce qui arrive, daté | v1 |
| `kinda.xx/manifeste` | Manifeste et équipe | Partenaires, presse, Nadia | Savoir qui porte KINDA et pourquoi | Écrire à KINDA | Valeurs, associés, calendrier honnête | v1 (peut être fondu dans le portail) |
| `kinda.xx/presse` | Presse | Presse | Avoir de quoi écrire sur KINDA et ses deux marques | Télécharger le kit | Communiqué daté, logos des trois marques | v1 |
| `kinda.xx/contact` | Contact | Tous | Trouver le bon interlocuteur | Écrire | Aiguillage | v1 |
| `kinda.xx/mentions-legales`, `/confidentialite` | Légal commun | Tous | Qui édite les trois sites, ce que deviennent les données | (aucune) | Une politique couvrant les trois domaines | v1 |
| `kinda.xx/label`, `/evenements` | Branches futures | | | | | Plus tard (pas de date) |

**Kinda Plugin `plugins.kinda.xx`**

| URL | Page | Public | Rôle | Action principale | Preuve nécessaire | v1 / plus tard |
|---|---|---|---|---|---|---|
| `/` | Accueil Kinda Plugin | Léo | Comprendre la promesse et la gamme sans contexte préalable (il arrive souvent directement) | Ouvrir Kinda Mini | Démo avant/après ; ce qui distingue KINDA (un studio qui a aussi un média) | v1 |
| `/kinda-mini` | Kinda Mini | Léo | Entendre, vérifier la compatibilité, télécharger | **Télécharger** contre e-mail | Démo ; formats et systèmes ; interface | v1 |
| `/kinda-mini/merci` | Confirmation | Léo | Recevoir le lien, savoir installer | Répondre au test d'intention d'achat | Instructions ; support | v1 |
| `/concepts` | Test d'intention d'achat | Léo | Choisir un concept | Répondre + e-mail | Une démo par concept | v1, temporaire (jusqu'au 2027-01-17) |
| `/[plugin]` | Plugin payant | Léo | Comprendre, entendre, acheter | Acheter (Paddle) | Démo, prix, licence, compatibilité | Plus tard (2027-09-15) |
| `/compte`, `/support`, `/cgv`, `/licence-utilisateur` | Services de la boutique | Léo client | Licence, aide, conditions | Retrouver sa licence | Conditions, contact | Plus tard (avril-mai 2027) |
| `/a-propos` | Le studio | Léo | Qui fait ces plugins, pourquoi on peut leur faire confiance (méfiance possible envers des plugins « faits par IA », risque noté par le dossier) | Télécharger Kinda Mini | Théo (son et code), Tiphaine (interface) ; goût sonore travaillé à la main | v1 |

**Kinda News `news.kinda.xx`**

| URL | Page | Public | Rôle | Action principale | Preuve nécessaire | v1 / plus tard |
|---|---|---|---|---|---|---|
| `/` | Accueil Kinda News | Camille | Comprendre le média et voir qu'il est vivant | **Suivre `@kindanewsfrance`** | Derniers posts, crédits photo, la ligne éditoriale | v1 |
| `/le-fauteuil-rose` | Le fauteuil rose | Camille, Nadia | Comprendre le format, regarder | Regarder / suivre | Décor réel ; épisode | v1 en annonce, page pleine après le pilote (janvier 2027) |
| `/artistes` | Artistes émergents | Nadia | Savoir que Kinda News met en avant ceux qui émergent et comment se faire connaître | Se faire connaître | Format régulier « émergents », règle « Tu connais qui ? » | v1 |
| `/a-propos` | Le média | Camille, partenaires | Comment Kinda News travaille (robot, sources, relecture humaine, règles) | Suivre ; partenaires : écrire | 144 sources, 4 893 artistes (2026-10-31) ; garde-fous du robot | v1 |
| `/[article]`, `/archives`, `/artistes/[slug]` | Articles, archives, pages d'artistes | Camille, Nadia | Lire, découvrir | Lire la suite / écouter | Source, crédit photo, mention IA | Plus tard (octobre-novembre 2027) |

**Nombre de pages v1** : 4 (portail) + 4 durables et 1 temporaire (plugins) + 4 (news), soit 12 durables + 1 temporaire + 2 légales, avec trois accueils à écrire et à dessiner.

---

## Comparaison

| Critère | Option A : un site, deux univers | Option B : portail + deux sites |
|---|---|---|
| **Marque** | KINDA est la marque mère, visible partout ; le lien plugins-média, qui est la thèse du dossier, se voit à chaque page. Risque : que les deux univers se fondent en un site générique. Il se traite par le design (deux traitements visuels nets) et se mesure au test de cinq secondes de G2. | Chaque univers peut avoir sa personnalité forte et parler à son public sans détour. Risque : on retombe sur « un éditeur de plus » et « un compte de 16 abonnés », exactement ce que le dossier veut éviter ; trois accueils à rendre originaux au lieu d'un. |
| **Référencement** | Avis courant (à vérifier) : un seul domaine concentre l'autorité ; les liens gagnés par les articles de Kinda News profitent aussi aux pages des plugins. | Avis courant (à vérifier) : les sous-domaines sont souvent traités comme des sites à part ; chaque univers part de zéro. Avantage : des pages très ciblées par public. |
| **Effort pour l'équipe** | Un projet Astro, un déploiement, une navigation, un pied de page, une politique de confidentialité, un bandeau ou une absence de bandeau de mesure d'audience. Le plus léger. Rappel du dossier : Théo dispose d'environ 10 heures par semaine en période d'école ou d'entreprise (estimation). | Trois points d'entrée à concevoir, écrire, maquetter (en G3, chaque piste devrait montrer trois accueils), déployer et tenir à jour ; configuration multi-domaine à confirmer par `web-platform-engineer`. Nettement plus lourd. |
| **Boutique (2027-09-15)** | La boutique vit sous `/plugins` ; un seul domaine à déclarer à Paddle (règle exacte à vérifier) ; le parcours média → plugin reste sur le même site. | La boutique vit sur `plugins.kinda.xx`, propre et isolée ; le passage depuis un article de Kinda News change de site. |
| **Articles (automne 2027)** | Les articles arrivent sous `/news/articles/...` sans toucher au reste ; un article peut citer un plugin et inversement. Si un jour Kinda News doit devenir indépendant (revente, autre équipe), il faudra déménager avec des redirections. | Kinda News est déjà autonome : le jour où il publie six fois par jour, il ne pèse pas sur le site des plugins. Le plus simple à séparer plus tard. |
| **Gestion du contenu** | Un seul modèle de contenu (plugins, articles, épisodes, équipe) ; un article et un plugin peuvent se référencer. | Même modèle possible dans un seul projet, mais les références croisées deviennent des liens entre sites. |
| **Données personnelles** | Une liste d'e-mails, une politique, un registre. | Une politique qui couvre trois domaines ; consentement à reposer d'un domaine à l'autre si un outil de mesure en demande. |
| **Langues** | `/en/plugins/...` possible pour l'univers des plugins seul (le média reste en français). | Naturellement séparé : `plugins.kinda.xx` peut être en anglais et `news.kinda.xx` en français. **C'est le meilleur argument de B.** |

### Option écartée : « le site, c'est la boutique »

Un site centré sur les plugins, avec le média en simple lien vers Instagram. Écartée parce qu'elle ne répond pas à la demande de Théo (« expliquer le projet dans sa globalité ») et qu'elle fait disparaître la thèse de KINDA (le média distribue les outils, le label prolongera le tout).

## Recommandation

**Option A, un seul site avec deux univers nettement distincts**, pour trois raisons :

1. **La thèse de KINDA est le lien entre les branches.** Le site doit montrer ce lien, pas le cacher derrière un portail. Une page de Kinda News qui renvoie vers la démo de Kinda Mini, sur le même site, est exactement « le média comme canal de distribution ».
2. **La capacité de l'équipe.** Un site au lieu de trois, un accueil au lieu de trois, une politique de données au lieu d'une politique pour trois domaines. Avec Kinda Mini le 2026-12-20, la société en janvier et la boutique au printemps, l'effort compte.
3. **La croissance est prévue sans refonte** : `/plugins/[plugin]` accueille la boutique en 2027, `/news/articles` le site d'actualité, `/label` et `/evenements` les branches futures.

**Ce qu'on prend à l'option B** : chaque univers a sa page d'entrée qui tient seule (un visiteur qui arrive directement sur `/plugins/kinda-mini` depuis un forum n'a pas besoin de l'accueil), sa sous-navigation et son traitement visuel propre, à définir en G3. Et si l'anglais est retenu, il ne concerne que l'univers des plugins.

**Ce qui ferait changer d'avis** : si Théo veut que Kinda News puisse un jour vivre sans KINDA (autre équipe, autre propriétaire), ou si le volume d'articles de l'automne 2027 l'exige, B devient meilleure ; mieux vaut alors le décider maintenant que déménager en 2027.

---

## Comment les pages seront gérées

Trois manières de produire une page, chacune pour un usage. Les rôles qui écrivent chaque partie sont ceux de W-001.

| Type de page | Manière | Qui écrit quoi | Pages concernées |
|---|---|---|---|
| **Pages uniques** (une seule de leur espèce) | Gabarit Astro (`src/pages/*.astro`) dont le **texte est dans un fichier de contenu à part** (Markdown ou données), jamais dans le gabarit | `web-design-engineer` : le gabarit ; `web-content` : le texte | Accueil, entrées Kinda Plugin et Kinda News, KINDA, artistes, presse, contact, légal |
| **Pages d'une même espèce** | **Collections de contenu Astro** (une entrée Markdown ou MDX par élément, avec un schéma vérifié à la compilation) et un gabarit par espèce | `web-platform-engineer` : le schéma ; `web-content` : les entrées ; `web-design-engineer` : le gabarit | Plugins (Kinda Mini, puis le payant), concepts du test, épisodes du fauteuil rose, membres de l'équipe, communiqués de presse |
| **Pages alimentées par le robot du média** | Plus tard : le site **lit** ce que le robot publie (flux de données exposé par le robot, chargé à la compilation par le système de contenu d'Astro, reconstruction déclenchée à chaque publication). Le robot n'écrit pas dans le dépôt du site. | `web-platform-engineer` : le contrat de données, écrit avec Théo (qui développe le robot) | v1 : les derniers posts sur `/news` (si Théo accepte que le robot expose une petite liste) ; automne 2027 : articles, archives, pages d'artistes |

**Champs à prévoir dès maintenant** (exigés par le dossier, pour ne pas les découvrir en 2027) :

- **Plugin** : nom, statut (gratuit, à venir, en vente, retiré), prix, formats, systèmes, démos avant/après, version, identifiant de produit Paddle (vide en v1), lien du manuel.
- **Article ou post** : source d'origine, **crédit photo obligatoire**, droits de l'image (photo de presse ou accord de l'artiste ou du label), **mention IA** quand le texte n'a pas été relu par un humain, **mention « publicité »** pour un contenu payé, artistes cités (lien vers la mémoire A&R).
- **Épisode** : invité, date, liens vidéo, invité suivant désigné (« Tu connais qui ? »).

**Pas d'outil d'édition (CMS) en v1** : le contenu vit dans le dépôt, versionné, relu comme le code. Si Tiphaine ou Kévin doivent modifier des textes sans passer par l'équipe, un éditeur branché sur le dépôt pourra s'ajouter plus tard sans changer le modèle (question 8).

**Pas d'intégration Instagram par script tiers** (fil Instagram embarqué) : chargement lent, traceurs, consentement à demander. Les posts affichés viennent du robot (qui les connaît déjà) ou d'une sélection écrite à la main.

---

## Questions pour Théo

1. **Kinda Mini le 2026-12-20** : le dossier prévoit sa page de téléchargement sur le site (« Site de KINDA, première version », du 30/11 au 18/12/2026), mais la méthode de l'équipe demande trois pistes visuelles avant tout code. Choisis-tu la **voie 1** (une page provisoire de Kinda Mini sur la charte, à son adresse définitive, remplacée après G3) ou la **voie 2** (téléchargement et e-mails dans un outil externe le 20/12, site complet après G3) ? Une page de téléchargement existe-t-elle déjà ailleurs ?
2. **Arborescence** : option A (un site `kinda.xx` avec `/plugins` et `/news`, deux univers distincts sous KINDA, recommandée) ou option B (un portail et deux sous-domaines `plugins.` et `news.`) ?
3. **Noms affichés** : les deux univers s'appellent-ils « Kinda Plugin » et « Kinda News » sur le site (avec quelle graphie : KINDA, Kinda) ? Garde-t-on `/plugins` et `/news` dans les adresses, ou des mots français ?
4. **Nom de domaine** : lequel as-tu ou vises-tu ? Le dossier rappelle que la disponibilité de la marque « KINDA » n'était pas vérifiée (mot courant de l'anglais) ; le choix du domaine en dépend.
5. **Langues** : (a) français seul en v1 ; (b) français partout et **anglais pour l'univers des plugins** (Kinda Mini compris), le média restant en français ; (c) tout en deux langues. Je recommande (b), avec au minimum la structure prête dès la v1 et l'anglais des plugins en ligne avant le plugin payant du 2027-09-15. Kinda Mini doit-il être en anglais dès le 20/12, vu que tu le diffuses dans des communautés de producteurs ?
6. **Le test d'intention d'achat** (2026-12-20 au 2027-01-17) : sur une page du site, ou dans un outil de formulaire relié depuis la page de Kinda Mini ?
7. **Nadia** : veux-tu ouvrir un canal pour que les artistes émergents proposent leur musique (formulaire, adresse e-mail dédiée, messages Instagram) ? Si oui, qui lit les envois, et faut-il annoncer qu'on ne répond pas à tous ?
8. **Qui modifie le site après la mise en ligne** : uniquement toi et l'équipe d'agents (contenu dans le dépôt), ou aussi Tiphaine et Kévin sans passer par le code (il faudra alors un éditeur en ligne) ?
9. **Derniers posts de Kinda News sur le site** : acceptes-tu que le robot expose une petite liste de ses posts publiés (titre, date, image et son crédit, lien Instagram) que le site lit à chaque reconstruction ? Sinon, une sélection écrite à la main.
10. **Chiffres affichés** : peut-on montrer sur le site les chiffres du robot (144 sources, 4 893 artistes en mémoire, au 2026-10-31) ? Et l'audience d'Instagram, tant qu'elle est faible : la montrer (honnêteté) ou la taire (pas de valeur affichée) ?
11. **Comptes et outils** (actions qui sont les tiennes) : quel outil d'e-mail pour la liste de Kinda Mini, où sont hébergés les installeurs, quel hébergeur pour le site, et veux-tu une mesure d'audience (sans bandeau de cookies si possible) pour suivre l'objectif de 1 000 téléchargements au 2027-06-30 ?
12. **Date de la v1 complète** : après Kinda Mini, y a-t-il une date cible (par exemple avant le pilote du fauteuil rose en janvier 2027, ou avant le bilan J6 du 2027-06-30) ?
