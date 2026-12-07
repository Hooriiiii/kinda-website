---
page: Kinda Mini download confirmation
url: plugins.kinda.xx/en/kinda-mini/thanks   # [À CONFIRMER: English URL scheme]
lang: en
alternate: plugins.kinda.xx/kinda-mini/merci
audience: Léo, who just clicked "Download"
job: Get the file, know how to install it, know who to write to if it breaks
primary_action: Answer the purchase-intent test
meta_title: "Kinda Mini is yours | KINDA"
meta_description: "Your Kinda Mini download has started. Install it on macOS in three steps, then tell us which KINDA plugin you would buy next."
robots: noindex
status: draft WEB-003, 2026-12-07
---

## hero

**Headline**: Here it comes.

**Sub (no email)**: Your download has started. Nothing happening? [Start the download again]

**Sub (with email)**: Your download has started, and the link is also waiting in your inbox. Nothing happening? [Start the download again]

## install

**Block title**: Install it on your Mac

1. Double-click the `.pkg` file and follow the steps. It installs the VST3 and the AU.
2. If macOS says it cannot verify the developer: right-click the file, "Open", then "Open" again. Or System Settings › Privacy & Security › "Open Anyway". [Fallback text: remove if the installer is notarized, À CONFIRMER on 2026-12-10]
3. Restart your DAW and rescan plugins. In FL Studio: Options › Manage plugins › Find installed plugins.

**Where it lives**: `/Library/Audio/Plug-Ins/VST3/` and `/Library/Audio/Plug-Ins/Components/`. [File names "Kinda Mini.vst3" and "Kinda Mini.component" as of 2026-12-07, kinda-mini docs/beta/install.md; À CONFIRMER after the rename]

**Uninstall**: delete those two files. Your projects keep their settings; the plugin just shows as missing.

## intent-test

**Block title**: One question before you go

**Text**: We're working on a first paid plugin. Three ideas, none built yet. If you could buy only one, at €29, which would it be?

**Primary action**: Hear the three and pick

**Line under the button**: Open until 17 January 2027.

## support

**Block title**: Something wrong?

**Text**: Crash, plugin not showing up, weird sound: write to [À FOURNIR: support address]. Tell us your DAW, your macOS version and what you were doing. We reply [À FOURNIR: honest delay, or remove the sentence]. We answer in English or French.

**Feedback**: Tried it? Tell us what works and what's missing: [À FOURNIR: feedback form link].

## images (alt text)

- No image planned. If a screenshot of the plugin folder is added: "Finder window open on the VST3 folder, showing the Kinda Mini file."
