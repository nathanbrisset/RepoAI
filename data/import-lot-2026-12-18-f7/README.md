# Lot F7 du 18 décembre 2026 (60 outils, tarifs revérifiés le 30/12/2026) — pack final deliver-60

60 outils issus de `2026-12-18-lotF7.csv` (preuves dans `2026-12-18-lotF7-notes.md`), tous tarifs revérifiés en direct le **30/12/2026**.
Pack final du sprint 2 000 outils à empiler après F6 : compteur attendu **1 954 + 60 = 2 014 actifs**. À destination de **PM Projet uniquement** (rien pour Dev, aucun commit).

- **Taux BCE :** dernier taux officiel disponible au 30/12/2026 — **29/12/2026** (`1 € = 1,0662 USD · 0,83415 GBP · 1,5336 CAD`, arrondi half-up à 2 décimales).
- **Contenu :** `copy-60.json`, `features-en-60.json`, `features-fr-60.json`, `lot-60.csv`, 60 logos PNG 128×128 (`logos/`), 60 captures WebP 1440×900 q80 ≥ 15 Ko (`screenshots/`), `md5.json`, `fx-notes.md`, `review.md`, `README.md`.
- **Sécurité :** 0 domaine avec instructions cachées pour agents IA sur les 60 sites (faux positif texte visible écarté sur `elevenreader.io`). 0 outil « sans IA ».
- **Contrôles :** `check_copy` = 0 erreur, `check_qa` = 0 erreur, `check_titles` = 0 erreur (360 étapes), 10 gardes PR #71 (`45, 50, 52, 53, 54, 58, 59, 60, 65, 70`) = `ALLOK True` sur copie dédiée `/tmp/r3n-1230-f7-sim`.
