# Lot hebdomadaire du 30 décembre 2026 — pack final (18 outils)

18 outils du CSV 2026-12-30-lot.csv (sources dans 2026-12-30-lot-notes.md). Aucun outil écarté parmi ces 18 : aucun ne se revendique explicitement « sans IA ».
Pack à empiler **après le lot F7** : compteur attendu **2 014 + 18 = 2 032 outils actifs**. À destination de PM uniquement.

- **Taux BCE du 29/12/2026** : 1 € = 1,0662 USD ; 0,83415 GBP ; 1,5336 CAD ; 99,7670 INR. Voir fx-notes.md.
- logos/{slug}.png : 18 PNG 128×128 → public/logos/{id}.png.
- screenshots/{slug}.webp : 18 WebP 1440×900, qualité 80, ≥ 15 Ko, issus de PNG 1920×1072 → public/screenshots/{id}.webp.
- lot-18.csv : 18 lignes ; logo_url renseigné pour 18/18 ; catégories publiques de taxonomy.json.
- copy-18.json : fiches EN/FR ; tags_fr contient les traductions des tags ; pricing_usd_official contient les montants d'origine (NE PAS afficher).
- features-en-18.json, features-fr-18.json, md5.json, review.md.

## Contrôles

- check_copy.py : 0 erreur ; check_qa.py : 0 erreur ; check_titles.mjs : 110 étapes, 0 titre tronqué.
- 10 gardes PR #71 (45, 50, 52, 53, 54, 58, 59, 60, 65, 70) : **ALLOK True**, sur une copie isolée de nathanbrisset/RepoAI, commit 7ef7fcc3d (PR #91, lot F6), en lecture seule côté dépôt.
- md5.json : 0 écart.

Aucun commit, aucun push et aucun envoi depuis ce pack.
