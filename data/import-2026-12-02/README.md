# Lot hebdomadaire du 2 décembre 2026 — 25 outils publiables (sur 25, aucun hold)

- logos/{slug}.png 128×128 -> public/logos/{id}.png (icônes officielles 180–1500 px réduites ; aucun favicon 32 px agrandi ; QuickVOC = marque recadrée du SVG officiel ; fond blanc quand le logo est transparent)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80. Centre pour 20 outils ; calé à gauche : qa-tech, arcangel (logotype au bord gauche) ; centre décalé de 90 px vers la gauche : superrelay (bulle d’aide flottante laissée hors champ) ; contral et upsolve-ai : recaptures du 2 déc. après QA #78, éléments promo masqués dans la page avant capture, recadrage centré (voir review.md)
- lot-25.csv : 25 lignes, même schéma de colonnes que lot-9.csv ; `category` = catégories publiques (taxonomie de PR #71 @1c506192, 25 entrées) ; short_description (EN) et short_description_fr remplis (tutoiement, sans $ ni £) ; `features` = points clés EN en euros uniquement ; colonnes `howTo` et `long_description` vides (remplacées par copy-25.json) ; colonne `tags` = tags publics uniquement (vocabulaire de #71) ; colonne `source` = liste des pages officielles ; `status` = `new`
- copy-25.json : pricing_en / pricing_fr en € uniquement (affichage site), howTo_en / howTo_fr (tutoiement), features_en / features_fr, short_en / short_fr, category, tags, hqCountry (seulement avec source officielle), official_url / official_url_final ; `pricing_usd_official` = montants officiels en $ (référence, NE PAS afficher, ne pas importer dans content/tools)
- features-fr-25.json / features-en-25.json
- fx-notes.md : taux BCE utilisé (1.0856 $ pour 1 €), méthode, montants convertis, prix en € gardés tels quels
- md5.json (logos + screenshots des 25)
- review.md : détail par outil, promos, montants non affichés, remaps de catégories, captures, points à décider, contrôles

## Contrôles exécutés

Les 9 garde-fous de PR #71 (visitor-copy, parité FR/EN des prix, couverture et qualité des notes de prix FR, amount sanity, pricing-note-guard, pricing-notes, display-currency, tutoiement FR) sur une copie de travail avec les 25 fiches : tous OK. Puis `check_qa.py` : 0 erreur ; catégories publiques ; logos 128×128 PNG ; screenshots 1440×900 WebP ≥15 Ko ; md5 ; aucune collision de slug, nom ou domaine avec les 1 349 fiches de #71.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev ou à un autre agent depuis ce pack.
- Fichiers de travail (sources de logos, pages téléchargées, scripts) : `_work/` ; PNG 1920×1072 : `screenshots/` du dossier du lot.
