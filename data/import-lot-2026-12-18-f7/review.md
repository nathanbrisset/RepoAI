# Revue qualité & visuelle — Lot F7 (60 outils, 30/12/2026)

## 1. Logos (60/60)
- 60 fichiers PNG 128×128 (`deliver-60/logos/*.png`), tous `logo_url` renseignés (60/60).
- Relecture complète sur planche contact (`work/logos-sheet.png`) : 60/60 lisibles, bon contraste sur fond clair, 0 icône cassée ou rognée.

## 2. Captures (60/60)
- 60 fichiers WebP 1440×900 q80 ≥ 15 Ko issus de PNG 1920×1072 en anglais.
- Relecture complète des 10 planches contact (`work/sheets3/s0.png` à `s9.png`).
- **14 reprises visuelles effectuées et relues** (anciennes versions archivées dans `work/alt/`) :
  - `applitools` : suppression bulle de chat + barre cookies ;
  - `bugbug` : suppression modale Cookiebot + bulle de chat ;
  - `chartmogul` : suppression modale cookies sombre ;
  - `codeant-ai` : suppression bulle de chat violette ;
  - `dixa` : suppression modale cookies + bulle de chat + bandeau haut ;
  - `katalon` : suppression modale cookies + widget chat + icône cookies ;
  - `leadpages` : suppression bannière cookies + badge/bandeau « Holiday Sale 60% off » ;
  - `lightx` : suppression bandeau rouge « CHRISTMAS SALE 60% off » ;
  - `maven-agi` : suppression bandeau cookies violet + bulle « Ask Maven » ;
  - `mycase` : suppression modale « Privacy Settings » ;
  - `numerade` : suppression info-bulle d'onboarding « 1 of 2 / Next » ;
  - `plask` : suppression bulle de chat + boîte « Your privacy choices » ;
  - `rokoko` : suppression bulle de chat + boîte cookies ;
  - `speechelo` : suppression bannière cookies + popup preuve sociale « just purchased ».

### Relecture complémentaire du 30/12/2026
- `numerade` : suppression de la mention « Get 5 free solutions » dans la barre latérale.
- Contrôle des 60 captures : bords gauche et droit de 200 px, en-têtes et vue complète, avec recherche de contenu saisonnier.
- 9 captures converties en pleine largeur pour conserver les logos, barres latérales et boutons de navigation : `numerade`, `lightx`, `codescene`, `century-tech`, `articulate`, `envato`, `deepai`, `bearly`, `rokoko`.
- `lightx` : carte « Christmas Video Trends » remplacée par la carte non saisonnière « The Tiny Desk Effect », hero inchangé.
- `deepai` : suppression de la fenêtre flottante de téléchargement DeepAI Code.
- `optimonk` : suppression de la galerie inférieure contenant une carte Halloween et une promotion « 10% OFF ».
- Anciennes versions archivées dans `work/alt/` et `work/alt/pass2-2026-12-30/`.
- Textes : mentions de crédits gratuits retirées de `imgupscaler`, `optimonk`, `snappa`, `sivi`, `what-the-diff`, `listen2it` et `clickhouse`.

## 3. Sélection IA, promotions et sécurité
- **Outils écartés (« sans IA ») :** 0 (60/60 outils IA vérifiés).
- **Promotions et crédits offerts écartés :** `speechelo` (licence standard 97 $ retenue, promo 47 $ exclue), `katalon` (tarif régulier 2 199 $/siège/an retenu, promo premier achat 1 000 $ exclue), `deepai` (tarifs réguliers Pro/Mega/Giga retenus, code `HOLIDAY30` exclu), `listen2it` (Starter régulier 19 $/mois retenu, offre d'appel 5 $ exclue), `clickhouse` (crédits d'essai 300 $ exclus).
- **Instructions cachées pour agents IA :** 0 domaine détecté sur les 60 sites scannés le 30/12/2026 (`elevenreader.io` vérifié : faux positif de texte éditorial visible, aucune instruction cachée).

## 4. Contrôles automatiques
- `check_copy.py` : 60 outils, **0 erreur**.
- `check_qa.py` : 60 outils, **0 erreur**.
- `check_titles.mjs` : 360 étapes, **0 titre tronqué / 0 anomalie**.
- **10 gardes PR #71** (`45, 50, 52, 53, 54, 58, 59, 60, 65, 70`) sur copie dédiée `/tmp/r3n-1230-f7-sim` : **`ALLOK True`**.
- `md5.json` : 60 logos + 60 captures vérifiés, **0 écart**.
