# Lot E1 du 3 décembre 2026 — sous-pack 2/2 : 32 outils

Premier sous-pack = les 32 premiers outils du CSV `2026-12-03-lotE1.csv` ; second = les 32 suivants (`split.json`). Pack séparé des lots précédents.


- logos/{slug}.png 128×128 -> public/logos/{id}.png (icônes officielles ; fond blanc ; jamais un favicon agrandi ; sources dans review.md)
- screenshots/{slug}.webp 1440×900 (≥15 Ko) -> public/screenshots/{id}.webp — recadrage 1,6:1 depuis les PNG 1920×1072, qualité 80 (détail par outil dans review.md)
- lot-32.csv : 32 lignes, mêmes colonnes que les lots précédents ; `category` = catégories publiques ; `hqCountry` vide ; `tags` = vocabulaire public (3 à 6) ; `status` = `new`
- copy-32.json : pricing_en / pricing_fr en € uniquement, howTo_en / howTo_fr (tutoiement), features_en / features_fr, short_en / short_fr, category, tags, hqCountry, official_url / official_url_final ; `pricing_usd_official` = montants officiels de référence (NE PAS afficher, ne pas importer dans content/tools)
- features-fr-32.json / features-en-32.json
- fx-notes.md : taux BCE (1.0827 $ pour 1 €, du 03/12/2026), méthode, conversions
- md5.json (logos + screenshots des 32)
- review.md : points de décision, détail par outil, captures, tolérances, instructions cachées

## Contrôles exécutés

Gardes de PR #78 (45 internal-catalogue-signals, 50 visitor-copy, 52 parité FR/EN des prix, 53 couverture des notes FR, 54 qualité FR, 58 amount sanity, 59 pricing-note-guard, 60 pricing-notes, 65 display-currency, 70 tutoiement FR) sur une copie de travail de PR #78 avec les 64 fiches du lot ; `check_qa.py` sur ce sous-pack ; logos 128×128 PNG ; screenshots 1440×900 WebP ≥15 Ko ; md5 ; 0 collision avec le catalogue (1 432 fiches) et les CSV de recherche.

## Ce qui n’est pas dans ce livrable

- Aucun commit, aucun envoi à Dev, à PM ou à un autre agent depuis ce pack.
- Fichiers de travail : `work/` ; PNG 1920×1072 : `screenshots/` du dossier du lot.
