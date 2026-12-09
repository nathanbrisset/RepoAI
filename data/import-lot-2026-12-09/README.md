# Lot hebdo du 9 décembre 2026 — pack unique (17 outils)

17 outils du CSV `2026-12-09-lot.csv` (sources dans `2026-12-09-lot-notes.md`). Pack à empiler après #81 : compteur attendu **1 504 + 17 = 1521**. À destination de PM uniquement (rien pour Dev).



- logos/{slug}.png 128×128 -> public/logos/{id}.png (icônes officielles ; fond blanc ; jamais un favicon agrandi ; sources dans review.md)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80
- lot-17.csv : 17 lignes, mêmes colonnes que les lots précédents ; `category` = catégories publiques ; `hqCountry` = code ISO, seulement avec source officielle : 7 outils renseignés, 10 vides (dont OfinTech Desk, Morrow, HelpRange et Alesia) ; `tags` = vocabulaire public (3 à 6) ; `status` = `new`
- copy-17.json : pricing_en / pricing_fr en € uniquement, howTo_* (tutoiement), features_*, short_*, category, tags, hqCountry, official_url(_final) ; `pricing_usd_official` = montants officiels de référence (NE PAS afficher)
- features-fr-17.json / features-en-17.json ; fx-notes.md ; md5.json ; review.md

## Contrôles exécutés

Gardes de PR #78 (45, 50, 52, 53, 54, 58, 59, 60, 65, 70) sur une copie de travail de PR #78 avec les 17 fiches ; `check_copy.py` ; `check_qa.py` ; logos 128×128 PNG ; md5.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev, à PM ou à un autre agent depuis ce pack. Aucun fichier de compteur n’existe dans l’outillage : le compteur attendu (1521) est seulement noté ici et dans review.md.
