# CHANGELOG — lot B du 1er décembre 2026

## Corrections QA (#75), 1er déc. 2026 en soirée

Version précédente : `deliver-24.tar.gz` MD5 `bd9e2ad69e77310c61fe174b9a1750c4`. Nombre de publiables inchangé : **24** (0 hold).

1. **Tags publics seulement.** Aucun tag interne n’était présent dans ce lot (pas de `established`, `new-*`, `promo-*`), mais la colonne `tags` a été alignée sur le catalogue de PR #71 : seuls des tags déjà utilisés par des fiches existantes sont conservés ; retirés : `free`, `pay-as-you-go` (statut / prix), `data-processing` et `text` (restes des catégories CSV), et les tags absents du catalogue (`ai-studio`, `ai-photos`, `headshots`, `colorization`, `photo-restoration`, `generative-studio`, `color-palette`, `google-sheets`, `conversation-intelligence`, `superset`, `articles`, `bulk` et `eu`). Les outils qui tombaient sous 3 tags ont été complétés par des tags du catalogue. `copy-24.json` porte un champ `tags` identique au CSV.
2. **Phrases internes retirées** (EN et FR) : 3D AI Studio (« No amounts are given because the monthly figures are not fully confirmed » et « No amount is given here » dans `features[3]`) → palier seul, sans amorce de justification ; et les phrases équivalentes : YouArt (« the free allowances are not detailed… » et « …so no free tier is counted here »), Color Magic (« no price is published for it, so none is given here »), WordHero (« the price with the other billing period is not published »), RightBlogger (« Seasonal promotion codes are not regular prices and are not shown »), Compose AI (« …are given here ») → « Monthly billing is also available. », Removal.AI (« only the starting prices are given »). Les explications restent dans `review.md` / `fx-notes.md`.
3. **Correction de ponctuation** Powerdrill (« …pas le prix habituel,. » → « …pas le prix habituel. »).
4. **Captures :** inchangées (aucune capture du lot B n’a été recapturée).

Mise à jour de `copy-24.json`, `lot-24.csv`, `features-*-24.json`, `md5.json` (logos et captures inchangés), `README.md`, `review.md`, `CHANGELOG.md`. Garde-fous PR #71 relancés : tous OK ; contrôles perso : 0 erreur.

---

Historique de la livraison précédente :

Version précédente : `deliver-24.tar.gz` MD5 `f5887937c69b9cfdc26591a93434e2c8`. Cette version corrige le pack selon les décisions de PM. Nombre de publiables inchangé : **24** (0 hold).

## Changements

1. **3D AI Studio → palier seul.** Plus aucun montant (ni mensuel, ni annuel, ni packs de crédits) dans `pricing_en`, `pricing_fr`, `features_en`, `features_fr` ni dans le CSV. Texte : crédits gratuits pour démarrer, offres Basic / Studio / Pro avec leurs crédits mensuels, packs à l’unité, sans phrase de justification affichée. Palier : Premium. `tier_only` = true. Retiré de fx-notes.md.
2. **Removal.AI : « à partir de » conservés.** Vérifié dans le HTML officiel : chaque pack est un bloc (crédits, tarif par image, prix) ; premier palier ponctuel = 3 crédits pour 1,89 $ (1,73 €), premier palier mensuel = 100 crédits pour 5,99 $ (5,49 €). Non ambigu, donc maintenu ; seuls les prix de départ sont affichés. Les notes `flags` / `pricing_usd_official` corrigées : l’« ambiguïté » venait du texte aplati ; la note de Chercheur « 450 $ pour 13 500 crédits » était erronée (la page donne 439,90 $ pour 13 500 et 450 $ pour 14 000).
3. **Décisions confirmées sans changement de texte :** RightBlogger Freemium ; TextBulker hqCountry France ; Compose AI montants annuels seulement ; Speak AI en Data & Analytics.
4. **Logos Colorize, Exploratory, Speak AI refaits :** rendus à partir des sources officielles (SVG rendu en grand pour Colorize, PNG 600×600 pour Exploratory, PNG 512 pour Speak AI), recadrés sur le contenu, centrés sur fond blanc uni avec 14 px de marge, 128×128 PNG. Avant : Colorize avait un fond transparent et touchait les bords ; Exploratory et Speak AI occupaient tout le carré avec un texte minuscule.
5. **Color Magic : recapture propre impossible** (bannière AliExpress en ligne sous l’en-tête, qui revient ; ancien fichier conservé sous `screenshots/color-magic-ad-banner.png`, manifest.md en « retake »). **Méthode :** recadrage 1,6:1 sous la bannière sur le PNG 1920×1072 d’origine : région x=234–1685, y=165–1072 (1451×907) redimensionnée en 1440×900, WebP q80, 50 Ko. Vérifié (image et pixels) : aucune trace de bannière ni de modal ; titre, champ, bouton et bloc « AI Image Generator » lisibles ; l’en-tête est exclu. Color Magic reste publiable (pas de hold).
6. `copy-24.json`, `lot-24.csv`, `features-*-24.json`, `fx-notes.md`, `md5.json`, `README.md` et `review.md` régénérés ; `md5.json` recalculé (logos : colorize, exploratory, speak-ai ; captures : color-magic ; les autres identiques).

## Contrôles relancés sur cette version

Garde-fous de PR #71 (visitor-copy, parité FR/EN, couverture et qualité des notes FR, amount sanity, pricing-note-guard, pricing-notes, display-currency, tutoiement) : tous OK. Contrôles propres (devises, vouvoiement, notes internes, parité des montants € FR/EN, catégories publiques, logos 128×128, WebP 1440×900 ≥ 15 Ko, md5) : 0 erreur.
