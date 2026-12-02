# Lot D du 2 décembre 2026 — 4 outils publiables (sur 4, aucun hold)

Pack séparé du lot hebdomadaire de 25 outils du 2 décembre.

- logos/{slug}.png 128×128 -> public/logos/{id}.png (icônes officielles 512 px pour Hexagone AI et Phot.AI ; marque de Rocket.new recadrée du SVG officiel ; marque d’ImgLarger rendue en haute résolution d’après le style officiel du site, le favicon ne dépassant pas 48 px ; fond blanc)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80 (détail par outil dans review.md)
- lot-4.csv : 4 lignes, même schéma de colonnes que lot-9.csv ; `category` = catégories publiques (taxonomie de PR #71 @1c506192) ; short_description (EN) et short_description_fr remplis (tutoiement, sans $ ni £) ; `features` = points clés EN en euros uniquement ; colonnes `howTo` et `long_description` vides (remplacées par copy-4.json) ; colonne `tags` = tags publics uniquement ; colonne `source` = pages officielles ; `status` = `new`
- copy-4.json : pricing_en / pricing_fr en € uniquement (affichage site), howTo_en / howTo_fr (tutoiement), features_en / features_fr, short_en / short_fr, category, tags, hqCountry (seulement avec source officielle), official_url / official_url_final ; `pricing_usd_official` = montants officiels de référence (NE PAS afficher, ne pas importer dans content/tools)
- features-fr-4.json / features-en-4.json
- fx-notes.md : taux BCE utilisé (1.0856 $ pour 1 €), méthode, montants convertis, prix en € gardés tels quels
- md5.json (logos + screenshots des 4)
- review.md : détail par outil, remaps de catégories, captures, points à décider, contrôles

## Contrôles exécutés

Les 9 garde-fous de PR #71 (visitor-copy, parité FR/EN des prix, couverture et qualité des notes de prix FR, amount sanity, pricing-note-guard, pricing-notes, display-currency, tutoiement FR) sur une copie de travail avec les 4 fiches : tous OK. Puis `check_qa.py` ; logos 128×128 PNG ; screenshots 1440×900 WebP ≥15 Ko ; md5 ; aucune collision avec les fiches de #71 ni avec les CSV de recherche.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev, à PM ou à un autre agent depuis ce pack.
- Fichiers de travail : `_work/` ; PNG 1920×1072 : `screenshots/` du dossier du lot.
