# Textes du site KINDA (v1, option B)

- Item : WEB-003 · mission MSN-01 · porte G2 · rôle `web-content` · rédigé le 2026-12-07, révisé le 2026-12-07 (run 3) après W-005.
- Ce fichier est un document d'équipe, jamais publié. Les dates et chiffres internes y restent ; ils ne vont pas dans le texte visible des pages.
- Arborescence : option B choisie par Théo le 2026-12-07 (W-004, `docs/team/decisions.md`) : portail `kinda.xx`, `plugins.kinda.xx` (Kinda Plugin, FR + EN), `news.kinda.xx` (Kinda News, FR seul).
- Sources : dossier de conception v6 du 2026-11-22 (« le dossier ») ; dépôt `~/CLionProjects/kinda-mini` (fonctionnalités, registre des allégations, décisions de Théo du 2026-11-27, D-048) ; `docs/product/brief.md`, `docs/product/sitemap-options.md`, `docs/research/benchmark-2026-12-07.md`.
- Format : un fichier par page, `content/<univers>/<page>.<langue>.md`. Blocs nommés par type de contenu (hero, today, tomorrow, demo, controls, line, team…), jamais par mise en page. Chaque fichier finit par ses textes alternatifs.
- Convention : `[À FOURNIR: …]` = donnée manquante ; `[À CONFIRMER: …]` = fait probable à vérifier ; `[À DÉCIDER par Théo]` = choix ouvert. Rien de ce qui est entre crochets ne s'affiche tel quel. Les notes d'équipe (dates de jalons, identifiants C-xx du registre de kinda-mini, numéros de questions, items) sont dans des commentaires HTML `<!-- -->` ou dans le front matter, jamais dans le texte.

## Règle W-005 (Théo, 2026-12-07)

Le site est le point d'entrée que Théo montre aux partenaires qu'il rencontre : qui est KINDA, ce qui existe aujourd'hui, où KINDA va demain. Jamais dans le texte visible : calendrier ou dates de jalons, « provisoire », chiffres de travail (sources de l'outil de veille, mémoire d'artistes, citations, posts publiés, abonnés), phases ou prix de test, notes d'équipe, identifiants d'items. La vision s'écrit « aujourd'hui / demain », sans dates. Le mot « robot » est remplacé par « outil de veille ».

## Pages

| Univers | Page | Fichier(s) | Action principale | Variantes de titre |
|---|---|---|---|---|
| Portail | Accueil `kinda.xx/` | `portail/accueil.fr.md` | Écrire à KINDA (un seul contact direct) ; deux portes de même rang | 3 (A recommandée) |
| Vitrine (prototype v2, une page) | `/` | `portail/vitrine.fr.md` (textes affichés dans `src/content/site.json` et `src/content/projects/`) | Écrire à KINDA | 3 (A en place) |
| Portail | Manifeste et équipe `/manifeste` | `portail/manifeste.fr.md` | Écrire à KINDA (même adresse) | |
| Portail | Presse `/presse` | `portail/presse.fr.md` | Télécharger le kit presse | |
| Portail | Contact `/contact` | `portail/contact.fr.md` | Écrire (aiguillé, partenariat en premier) | |
| Portail | Mentions légales | `portail/mentions-legales.fr.md` | aucune | |
| Portail | Confidentialité | `portail/confidentialite.fr.md`, `portail/confidentialite.en.md` | aucune | |
| Kinda Plugin | Accueil `/` | `plugins/accueil.fr.md`, `plugins/accueil.en.md` | Ouvrir Kinda Mini | 3 FR + 3 EN (C recommandée) |
| Kinda Plugin | Kinda Mini `/kinda-mini` (mise en ligne seule le 2026-12-20, W-004) | `plugins/kinda-mini.fr.md`, `plugins/kinda-mini.en.md` | Télécharger | |
| Kinda Plugin | Confirmation `/kinda-mini/merci` | `plugins/kinda-mini-merci.fr.md`, `plugins/kinda-mini-merci.en.md` | Voter pour le prochain plugin | |
| Kinda Plugin | Le prochain plugin `/concepts` (pendant le vote, du 2026-12-20 au 2027-01-17) | `plugins/concepts.fr.md`, `plugins/concepts.en.md` | Voter | 2 FR + 2 EN (A recommandée) |
| Kinda Plugin | Le studio `/a-propos` | `plugins/a-propos.fr.md`, `plugins/a-propos.en.md` | Télécharger Kinda Mini | |
| Kinda News | Accueil `/` | `news/accueil.fr.md` | Suivre `@kindanewsfrance` | 3 (A recommandée) |
| Kinda News | Le fauteuil rose `/le-fauteuil-rose` | `news/le-fauteuil-rose.fr.md` | Suivre (avant le premier épisode) / Regarder | |
| Kinda News | Artistes émergents `/artistes` | `news/artistes.fr.md` | Se faire connaître | |
| Kinda News | Le média `/a-propos` | `news/a-propos.fr.md` | Suivre (partenaires : écrire) | |

Total : 12 pages durables + 1 temporaire + 2 légales de l'option B, soit 21 fichiers de page (15 en français, 6 en anglais : les 5 pages de l'univers des plugins et la confidentialité). Pas de version anglaise des mentions légales : à décider.

## Textes communs (barre, pied de page)

**Barre KINDA (au-dessus de la navigation de chaque univers)** : « KINDA › Plugin | News ». En anglais : identique, avec « News (FR) » ou un titre au survol « Kinda News, en français » / « Kinda News, in French ».
- Libellés accessibles : « Retour au portail KINDA » ; « Kinda Plugin, les plugins » ; « Kinda News, le média ».
- Bascule de langue (univers des plugins seulement) : « EN » / « FR » ; libellés accessibles « Read in English » / « Lire en français ».

**Navigation propre**
- Kinda Plugin : « Kinda Mini » · « Le prochain » (pendant le vote seulement) · « Le studio ». EN : « Kinda Mini » · « Next plugin » · « About ».
- Kinda News : « Le fauteuil rose » · « Artistes » · « Le média » · bouton « Suivre sur Instagram ».
- Portail : « Kinda Plugin » · « Kinda News » · « Manifeste » · « Presse » · « Contact ».

**Pied de page (les trois sites)** : « KINDA, depuis la Bretagne. » · Manifeste · Presse · Contact · Mentions légales · Confidentialité · Instagram `@kindanewsfrance`. EN : « KINDA, from Brittany, France. » · About · Contact · Privacy · Instagram.

**Page 404** : « Rien ici. » / « Le lien est cassé ou la page n'existe plus. » / « Retour à l'accueil ». EN : « Nothing here. » / « The link is broken or the page is gone. » / « Back home ».

## Chiffres : affichés ou internes

Règle : aucun chiffre sans source et sans date ; et depuis W-005, aucun chiffre de travail ni date de jalon dans le texte visible.

**Affichés (texte visible)**

| Chiffre | Où | Source | Date |
|---|---|---|---|
| Pitch de 0 à +12 demi-tons (« jusqu'à une octave ») | plugins/kinda-mini, plugins/accueil | kinda-mini `docs/fonctionnalites-kinda-mini.md` ; plages figées (décisions de Théo, question 1) | 2026-11-23 / 2026-11-27 |
| 8 motifs de Stutter (noms cités) | plugins/kinda-mini | kinda-mini `docs/fonctionnalites-kinda-mini.md` | 2026-11-23 |
| Stutter toutes les 1, 2, 4 ou 8 mesures | plugins/kinda-mini | même source | 2026-11-23 |
| 5 réglages (« cinq gestes ») | plugins/kinda-mini | même source | 2026-11-23 |
| macOS 12 ou plus récent, Apple Silicon et Intel | plugins/kinda-mini | kinda-mini `docs/beta/install.md` | lu le 2026-12-07 |
| 3 associés, 3 idées de plugin | portail, plugins | Dossier | 2026-11-22 |

**Internes seulement (retirés du texte visible par W-005, gardés ici pour l'équipe)**

| Chiffre | Était dans | Source | Date |
|---|---|---|---|
| 144 sources (128 comptes Instagram, 14 sites, 2 forums) | news/accueil, news/a-propos, portail/presse | Dossier, « Le robot : le prototype qui tourne déjà » | 2026-10-31 |
| 4 893 artistes en mémoire | news/artistes, news/a-propos, portail/presse | Dossier, même section | 2026-10-31 |
| 14 067 citations | news/a-propos | Dossier, même section | 2026-10-31 |
| 67 posts publiés, arrêt faute de crédits d'IA | news/a-propos | Dossier, « Première idée de concept » et « Le robot » | 2026-10-31 |
| 29 € (prix visé du premier payant, prix du test) | plugins/accueil, kinda-mini, merci, concepts, portail/presse | Dossier, « Stratégie marketing et prix » | 2026-11-22 |
| 20 décembre 2026 (sortie de Kinda Mini) | plusieurs | Dossier, jalon J1 | 2026-11-22 |
| 17 janvier 2027 (fin du vote) | plusieurs | Dossier, jalon J2 | 2026-11-22 |
| Janvier 2027 (premier épisode du fauteuil rose) | news, portail | Dossier, « Ce qui arrive » | 2026-11-22 |
| 15 septembre 2027 (premier payant, visé) | plusieurs | Dossier, jalon J7 | 2026-11-22 |
| Automne 2027 (site d'actualité de Kinda News) | news/artistes, portail | Dossier, « Ce qui arrive » ; brief §4 | 2026-11-22 |
| 30 novembre 2026 / 4 janvier 2027 (relance du média) | news/accueil, news/a-propos | Dossier, jalon J3 | 2026-11-22 |
| 14 novembre 2026 (communiqué daté) | portail/presse | Dossier, « Notre communiqué de presse » | 2026-11-14 |
| 15 février 2027 (Kbis visé) | mentions légales (commentaire) | Dossier, jalon J5 | 2026-11-22 |
| +4 demi-tons par défaut | plugins/accueil (justification d'une variante de titre, pas dans le texte) | décisions de Théo, question 4 | 2026-11-27 |
| Audience Instagram (16 abonnés) | jamais affichée | Dossier | 2026-11-14 |

**Jamais affichés, inconnus ou non prouvés** : la latence en mode Mix (120 ms, C-10), le nombre de personnes de la bêta (inconnu), le nombre de logiciels essayés (inconnu), la conversion, les objectifs (1 000 téléchargements, 1 000 abonnés), le nombre de votes du concept retenu (sans l'accord de Théo).

## Placeholders ouverts, par responsable

**Théo décide**
1. **Titres** : une variante pour le portail (A recommandée, réécrite pour les partenaires), l'accueil Kinda Plugin (FR et EN), l'accueil Kinda News, la page du prochain plugin (FR et EN).
2. **Adresse unique de contact du portail** (accueil et manifeste) : partenaires ou générale.
3. **Tutoiement sur le portail** : gardé partout ; à confirmer pour des partenaires (festivals, marques, structures).
4. **E-mail au téléchargement** : facultatif (Théo, 2026-11-27) contre « contre e-mail » dans le brief. Les textes suivent le 2026-11-27.
5. **Nom du plugin** : « Lilt » (D-048) pas confirmé pour le public ; marqué `[À CONFIRMER]`, le texte tient sans lui.
6. **« Gratuit pour toujours »** : seulement « gratuit » (C-13).
7. **Bloc « Et l'IA ? »** sur `plugins/a-propos` : le publier ou le retirer. Jamais « fait sans IA ».
8. **Canal pour les artistes** (question 7) et promesse « on écoute tout ».
9. **Derniers posts sur Kinda News** (question 9).
10. **Lieu du vote** (question 6) ; choix « Aucun des trois ».
11. **Mesure d'audience et hébergeur** (question 11).
12. **Mentions légales en anglais** : oui ou non.
13. **Communiqué de presse à jour**, sans dates de jalons, pour le kit.

**Théo ou l'équipe Kinda Mini fournissent**
- Démos audio avant/après (stutter, pitch), leurs réglages, la version utilisée, et si elles sont au même volume.
- Liste des logiciels où Kinda Mini a vraiment été essayé (matrice KB-033).
- Installeur signé et notarisé ou non (décision du 2026-12-10) : deux textes de repli prêts.
- Nom final des fichiers installés après le renommage.
- Lien du questionnaire de retour ; adresse de support.
- Des producteurs ont-ils essayé Kinda Mini avant sa sortie (ligne de `plugins/a-propos`).

**Tiphaine et Théo fournissent**
- Pour PATINA, FLIP, BLOOM : le problème, le geste, la transformation, une démo chacun.
- Capture finale de l'interface de Kinda Mini, logos (KINDA, Kinda Plugin, Kinda News ?), photos réelles de l'équipe, du fond rose et du fauteuil.

**Théo fournit (comptes, légal)**
- Éditeur du site avant et après la société, directeur de la publication, hébergeur, outil d'e-mail, durées de conservation, adresses (support, partenaires, presse, générale), délai de réponse tenable.
- Date et invité du premier épisode du fauteuil rose (pour l'équipe ; pas affichés avant d'être publics) ; le post régulier « émergents » a-t-il commencé.

## Règles suivies

- W-005 : aujourd'hui / demain, sans dates ; aucun chiffre de travail, aucune phase ni prix de test, aucune note d'équipe dans le texte.
- Tutoiement partout (aussi sur le portail), à confirmer par Théo pour les partenaires.
- Aucune mention de Hysta ni d'un plugin signé avec une DJ (brief §4).
- Phrases sur Kinda Mini limitées aux lignes « prouvées » du registre des allégations de kinda-mini ; « sans effet chipmunk » et « chaque export identique » ne sont pas utilisés (C-07, C-08).
- Ordre des démos : le stutter, puis le pitch ; Wide et Halo ne sont pas vendus comme uniques (décisions de Théo, 2026-11-27, question 5).
- Aucun faux texte : la recherche du mot latin de remplissage dans `content/` (critère 3 de G2) doit rester vide, ce fichier compris.
