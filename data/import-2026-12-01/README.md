# Lot A du 1er décembre 2026 — 23 outils publiables (sur 23, 0 hold)

Mise à jour QA #75 (tags publics seulement, phrases internes retirées, RemNote FR « Pro avec IA », captures Guidde / Rankhog / DronaHQ refaites : voir CHANGELOG.md (5)). Mise à jour après décisions PM (voir CHANGELOG.md) : **Episode** est désormais Premium (solde unique de 2 500 crédits, comme Motionflare). Scalekit : le palier à 699 $ reste intitulé Scale, comme sur la page officielle.

- logos/{slug}.png 128×128 -> public/logos/{id}.png (sources officielles : apple-touch-icon / icônes 180–512 px ou SVG officiels rendus en 128×128 ; aucun favicon 32 px agrandi)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80. Recadrage centre pour 18 outils ; recadrage calé à gauche pour **webless, paxton-ai, writeninja** (réduit la bulle de chat / le bouton Support en bas à droite) et **guidde, rankhog** (garde le wordmark et le hero entiers)
- lot-23.csv : 23 lignes publiables, même schéma de colonnes que lot-24.csv ; `category` = catégories publiques (taxonomie de PR #71 @1c506192, 25 entrées) ; short_description (EN) et short_description_fr remplis (textes de copy-23.json, tutoiement, sans $ ni £) ; `features` = points clés EN en euros uniquement ; colonnes `howTo` et `long_description` vides (remplacées par copy-23.json) ; `hqCountry` rempli uniquement pour 5 sièges confirmés par une source officielle (TestSprite, RemNote, Scalekit = United States ; ScreenApp = Australia ; CatchMeet = Georgia) ; tous les autres vides
- copy-23.json : 23 publiables, avec un champ `tags` (public, identique à la colonne du CSV), 0 hold ; pricing_en / pricing_fr en € uniquement (affichage site), howTo_en / howTo_fr (tutoiement), features_en / features_fr, short_en / short_fr, category, official_url / official_url_final ; `pricing_usd_official` = montants officiels en $ (référence, NE PAS afficher) ; `tier_only`, `promos`, `fx`, `hqCountry`, `logo_source_url`, `flags` en plus du schéma du lot du 25 nov.
- features-fr-23.json / features-en-23.json
- fx-notes.md : taux BCE du 01/12/2026, 1 € = 1,0907 $ ; conversion exacte à 2 décimales (half-up), jamais à l’euro entier
- md5.json (logos + screenshots des 23)
- review.md : détail par outil, promos, paliers sans montant, remaps de catégories, captures, contrôles

## Contrôles de build exécutés (garde-fous de PR #71 sur une copie de travail, outils du lot ajoutés)

Visitor-copy, parité FR/EN des prix, couverture et qualité des notes de prix FR, amount sanity, pricing-note-guard, pricing-notes, display-currency (aucun $/£/USD/« dollars » dans les champs affichés), tutoiement FR : tous OK. Hors de ces scripts : catégories publiques (25), 128×128 PNG, 1440×900 WebP ≥15 Ko, md5.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev ou à un autre agent depuis ce pack.
- Fichiers de travail (sources de logos, pages téléchargées, PNG 1920×1072) : `_work/` et `screenshots/` du dossier du lot.
