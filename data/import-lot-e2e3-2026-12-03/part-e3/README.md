# Lot E3 du 3 décembre 2026 — sous-pack 2/2 (41 outils)

Sous-pack 1 = les 42 outils du CSV `2026-12-03-lotE2.csv` ; sous-pack 2 = les 41 outils restants de `2026-12-03-lotE3.csv` (42 moins pine-ai, mis en hold ; `split.json`). Pack séparé des lots précédents.


- logos/{slug}.png 128×128 -> public/logos/{id}.png (icônes officielles ; fond blanc ; jamais un favicon agrandi ; sources dans review.md)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80
- lot-41.csv : 41 lignes, mêmes colonnes que les lots précédents ; `category` = catégories publiques ; `hqCountry` rempli seulement quand une source officielle existe (code ISO, comme le catalogue) ; `tags` = vocabulaire public (3 à 6) ; `status` = `new`
- copy-41.json : pricing_en / pricing_fr en € uniquement, howTo_* (tutoiement), features_*, short_*, category, tags, hqCountry, official_url(_final) ; `pricing_usd_official` = montants officiels de référence (NE PAS afficher)
- features-fr-41.json / features-en-41.json ; fx-notes.md ; md5.json ; review.md

## Contrôles exécutés

Gardes de PR #78 (45, 50, 52, 53, 54, 58, 59, 60, 65, 70) sur une copie de travail de PR #78 avec les 83 fiches ; `check_qa.py` sur ce sous-pack ; logos 128×128 PNG ; screenshots 1440×900 WebP ≥15 Ko ; md5 ; 0 collision avec le catalogue (1 432 fiches) et les CSV de recherche.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev, à PM ou à un autre agent depuis ce pack.
