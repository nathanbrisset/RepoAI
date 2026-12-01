# Lot C du 1er décembre 2026 — 9 outils publiables (sur 10, 1 hold : Supermaven)

**Supermaven** (arrêté officiellement le 21 nov 2025, voir review.md) est en hold : il n’est pas dans le pack (aucune ligne, aucun logo, aucune capture).

- logos/{slug}.png 128×128 -> public/logos/{id}.png (sources officielles ; aucun favicon 32 px agrandi : PhonicMind et SYSTRAN = marque recadrée du logo SVG officiel, centrée sur fond blanc uni avec marge ; Limbic Unpacked = apple-touch-icon officiel 256 px de limbic.ai ; Rize, Botkeeper, Ordalie, Fadr = icônes officielles 180–512 px ; Arthur et BriefCatch = SVG officiels rendus)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80. Recadrage centre : phonicmind, rize, briefcatch ; centre **sous la barre d’annonce** (40 px) : arthur, limbic-unpacked ; centre sous le bandeau promo (55 px) : fadr ; calé à gauche : botkeeper, ordalie, systran-translate-pro (évite de couper le logotype / le titre ; SYSTRAN recadré aussi en hauteur pour retirer l’onglet cookies)
- lot-9.csv : 9 lignes publiables, même schéma de colonnes que lot-24.csv ; `category` = catégories publiques (taxonomie de PR #71 @1c506192, 25 entrées) ; short_description (EN) et short_description_fr remplis (tutoiement, sans $ ni £) ; `features` = points clés EN en euros uniquement ; colonnes `howTo` et `long_description` vides (remplacées par copy-9.json) ; colonne `tags` = tags publics uniquement (aucun tag interne : ni statut, ni date, ni source, ni promo) ; colonne `source` = pages officielles consultées (aucune note interne) ; colonne `status` = `new` (valeur du schéma du CSV, pas un tag) ; `hqCountry` rempli avec source officielle pour PhonicMind (Lituanie), Rize, Arthur et Fadr (États-Unis), Limbic Unpacked (Royaume-Uni), SYSTRAN Translate Pro et Ordalie (France) ; vide pour Botkeeper et BriefCatch
- copy-9.json : 9 publiables ; pricing_en / pricing_fr en € uniquement (affichage site), howTo_en / howTo_fr (tutoiement), features_en / features_fr, short_en / short_fr, category, official_url / official_url_final ; `pricing_usd_official` = montants officiels en $ (référence, NE PAS afficher, ne pas importer dans content/tools) ; `tags` (tags publics de catégorie/usage, tirés du vocabulaire existant de #71), `tier_only`, `promos` et `flags` (vides : les informations internes sont uniquement dans review.md), `fx`, `hqCountry` (nom de pays ; ISO FR / US / LT / GB à l’import), `logo_source_url`
- features-fr-9.json / features-en-9.json
- fx-notes.md : taux BCE du 01/12/2026, 1 € = 1,0907 $ ; conversion exacte à 2 décimales (half-up), jamais à l’euro entier ; SYSTRAN et Ordalie = prix officiels en € gardés tels quels
- md5.json (logos + screenshots des 9)
- CHANGELOG.md : corrections QA/PM appliquées à ce pack (version précédente : MD5 bafb00a8147c843448a7d2839a26cf3a)
- review.md : détail par outil, promos, montants non affichés, remaps de catégories, captures, hold, points à décider, contrôles

## Contrôles de build exécutés (garde-fous de PR #71 sur une copie de travail, outils du lot ajoutés)

Visitor-copy, parité FR/EN des prix, couverture et qualité des notes de prix FR, amount sanity, pricing-note-guard, pricing-notes, display-currency (aucun $/£/USD/« dollars » dans les champs affichés), tutoiement FR : tous OK. Hors de ces scripts : catégories publiques (25), 128×128 PNG, 1440×900 WebP ≥15 Ko, md5, parité des montants € FR/EN (notes de prix et features), regex de vouvoiement propre, regex d’écriture interne, absence de collision (nom, slug, hôte) avec les 1 349 fichiers de #71 et tous les CSV de recherche.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev ou à un autre agent depuis ce pack.
- Fichiers de travail (sources de logos, pages téléchargées) : `_work/` du dossier du lot ; PNG 1920×1072 : `screenshots/`.
