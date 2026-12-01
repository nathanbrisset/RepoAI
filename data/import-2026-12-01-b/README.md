# Lot B du 1er décembre 2026 — 24 outils publiables (sur 24, 0 hold)

Les 3 réserves de Chercheur (Softgen, Amie, OffiAI) ne font pas partie des 24 : elles ne sont pas dans le pack (aucune ligne, aucun logo, aucune capture).

- logos/{slug}.png 128×128 -> public/logos/{id}.png (sources officielles : apple-touch-icon / icônes 180–512 px, PNG ou SVG officiels rendus en 128×128 ; aucun favicon 32 px agrandi ; Powerdrill = marque extraite du SVG officiel de l’en-tête ; WordHero = mascotte recadrée depuis le logo horizontal officiel haute résolution ; les logotypes Colorize, Exploratory et Speak AI sont recadrés, centrés sur fond blanc uni avec marge)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80. Recadrage centre pour 10 outils ; recadrage calé à gauche pour **3d-ai-studio, bannerbear, bricks, colorize, compose-ai, exploratory, iconifyai, mootion, noteslide, photo-ai, powerdrill, removal-ai, speak-ai** (évite de couper le logotype / le titre à gauche) ; **Color Magic** : recadrage sous la bannière publicitaire AliExpress inévitable de la page (voir CHANGELOG.md)
- lot-24.csv : 24 lignes publiables, même schéma de colonnes que lot-23.csv ; `category` = catégories publiques (taxonomie de PR #71 @1c506192 incl. #72, 25 entrées) ; short_description (EN) et short_description_fr remplis (textes de copy-24.json, tutoiement, sans $ ni £) ; `features` = points clés EN en euros uniquement ; colonnes `howTo` et `long_description` vides (remplacées par copy-24.json) ; `hqCountry` rempli uniquement pour **TextBulker = France** (mentions légales officielles : ASF COLLECTOR, RCS Nice) ; tous les autres vides
- copy-24.json : 24 publiables, avec un champ `tags` (public, identique à la colonne du CSV), 0 hold ; pricing_en / pricing_fr en € uniquement (affichage site), howTo_en / howTo_fr (tutoiement), features_en / features_fr, short_en / short_fr, category, official_url / official_url_final ; `pricing_usd_official` = montants officiels en $ (référence, NE PAS afficher) ; `tier_only` (true pour 3D AI Studio), `promos`, `fx`, `hqCountry`, `logo_source_url`, `flags` comme au lot A
- features-fr-24.json / features-en-24.json
- fx-notes.md : taux BCE du 01/12/2026, 1 € = 1,0907 $ ; conversion exacte à 2 décimales (half-up), jamais à l’euro entier ; TextBulker = prix officiels en € gardés tels quels
- md5.json (logos + screenshots des 24)
- CHANGELOG.md : corrections PM appliquées à ce pack (version précédente : MD5 f5887937c69b9cfdc26591a93434e2c8)
- review.md : détail par outil, promos, montants non affichés, remaps de catégories, captures, contrôles

## Contrôles de build exécutés (garde-fous de PR #71 sur une copie de travail, outils du lot ajoutés)

Visitor-copy, parité FR/EN des prix, couverture et qualité des notes de prix FR, amount sanity, pricing-note-guard, pricing-notes, display-currency (aucun $/£/USD/« dollars » dans les champs affichés), tutoiement FR : tous OK. Hors de ces scripts : catégories publiques (25), 128×128 PNG, 1440×900 WebP ≥15 Ko, md5, parité des montants € FR/EN (notes de prix et features), regex de vouvoiement propre, regex d’écriture interne.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev ou à un autre agent depuis ce pack.
- Fichiers de travail (sources de logos, pages téléchargées, PNG 1920×1072) : `_work/` et `screenshots/` du dossier du lot (dont `screenshots/color-magic-ad-banner.png`, l’ancienne capture avec bannière).
