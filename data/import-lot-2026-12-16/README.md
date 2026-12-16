# Lot hebdo du 16 décembre 2026 — pack unique (15 outils)

15 outils du CSV `2026-12-16-lot.csv` (sources dans `2026-12-16-lot-notes.md`). Pack à empiler après #82 : compteur attendu **1 521 + 15 = 1536**. À destination de PM uniquement (rien pour Dev).

**Taux BCE du 16/12/2026 (build final)** : 1 € = 1.0704 $, flux eurofxref-daily daté du 16/12/2026. Tous les prix convertis depuis l’USD ont été recalculés (2 décimales, arrondi half-up).



- logos/{slug}.png 128×128 -> public/logos/{id}.png (icônes officielles ; fond blanc ; jamais un favicon agrandi ; sources dans review.md)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80
- lot-15.csv : 15 lignes, mêmes colonnes que les lots précédents ; `category` = catégories publiques ; `hqCountry` = code ISO, seulement avec source officielle : 6 outils renseignés, 9 vides ; `tags` = vocabulaire public (3 à 6) ; `status` = `new`
- copy-15.json : pricing_en / pricing_fr en € uniquement, howTo_* (tutoiement), features_*, short_*, category, tags, hqCountry, official_url(_final) ; `pricing_usd_official` = montants officiels de référence (NE PAS afficher)
- features-fr-15.json / features-en-15.json ; fx-notes.md ; md5.json ; review.md

## Contrôles exécutés

Gardes de PR #71 (45, 50, 52, 53, 54, 58, 59, 60, 65, 70) sur une copie de travail de PR #82 (commit e246d924) avec les 15 fiches ; `check_copy.py` ; `check_qa.py` ; logos 128×128 PNG ; md5.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev, à PM ou à un autre agent depuis ce pack. Aucun fichier de compteur n’existe dans l’outillage : le compteur attendu (1536) est seulement noté ici et dans review.md.
