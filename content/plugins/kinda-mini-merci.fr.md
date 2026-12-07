---
page: Confirmation du téléchargement de Kinda Mini
url: plugins.kinda.xx/kinda-mini/merci
lang: fr
alternate: plugins.kinda.xx/en/kinda-mini/thanks
audience: Léo, qui vient de cliquer sur « Télécharger »
job: Avoir le fichier, savoir l'installer, savoir à qui écrire si ça coince
primary_action: Voter pour le prochain plugin
meta_title: "Kinda Mini est à toi | KINDA"
meta_description: "Ton téléchargement de Kinda Mini a démarré. Installation sur macOS en trois étapes, et le prochain plugin de KINDA, à choisir toi-même."
robots: noindex
status: brouillon WEB-003 run 3, 2026-12-07 (révisé après W-005)
---

<!-- W-005 : le bloc « test d'intention d'achat » (prix, date de fin) devient une invitation à voter. -->

## hero

**Titre** : C'est parti.

**Sous-titre (sans e-mail)** : Le téléchargement a démarré. Rien ne se passe ? [Relancer le téléchargement]

**Sous-titre (avec e-mail)** : Le téléchargement a démarré, et le lien t'attend aussi dans ta boîte mail. Rien ne se passe ? [Relancer le téléchargement]

## install

**Titre du bloc** : L'installer sur ton Mac

1. Double-clique sur le fichier `.pkg` et suis les étapes. Il installe le VST3 et l'AU.
2. Si macOS dit qu'il ne peut pas vérifier le développeur : clic droit sur le fichier, « Ouvrir », puis « Ouvrir » encore. Ou Réglages Système › Confidentialité et sécurité › « Ouvrir quand même ».
3. Relance ton logiciel et fais-lui rechercher les plugins. Dans FL Studio : Options › Manage plugins › Find installed plugins.

<!-- Étape 2 = texte de repli : à retirer si l'installeur est notarisé (décision attendue le 2026-12-10). -->

**Il se trouve ensuite ici** : `/Library/Audio/Plug-Ins/VST3/` et `/Library/Audio/Plug-Ins/Components/`.

<!-- Noms des fichiers : « Kinda Mini.vst3 » et « Kinda Mini.component » au 2026-12-07 (kinda-mini docs/beta/install.md) ; À CONFIRMER après le renommage. -->

**Le désinstaller** : supprime ces deux fichiers. Tes projets gardent leurs réglages, le plugin y apparaîtra juste comme manquant.

## next-plugin (le prochain plugin)

**Titre du bloc** : Et le prochain, tu le choisis ?

**Texte** : On a trois idées de plugin. Écoute-les et vote pour celle que tu veux voir arriver : c'est celle-là qu'on fabrique.

**Action principale** : Écouter les trois et voter → `/concepts`

<!-- Pendant le vote seulement ; après la fermeture, retirer le bloc ou annoncer le plugin retenu. -->

## support

**Titre du bloc** : Ça coince ?

**Texte** : Plantage, plugin introuvable, son bizarre : écris-nous à [À FOURNIR: adresse de support]. Dis-nous ton logiciel, ta version de macOS, et ce que tu faisais. On répond [À FOURNIR: délai honnête, ou retirer la phrase].

**Retours** : Tu l'as essayé ? Dis-nous ce qui marche et ce qui manque : [À FOURNIR: lien du questionnaire de retour].

## images (texte alternatif)

- Aucune image prévue. Si une capture du dossier des plugins est ajoutée : « Fenêtre du Finder ouverte sur le dossier VST3, avec le fichier Kinda Mini. »
