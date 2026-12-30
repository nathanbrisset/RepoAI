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

## 5. Corrections QA #92 (30/12/2026)
Version précédente archivée dans work/alt/qa92/ (pack livré cb24b1c50bb77ce70acbb415944c24c0). Conversions au taux BCE du 29/12/2026 (1 € = 1,0662 USD, half-up).

### Tests de devise et de géolocalisation
Tests réalisés le 30/12/2026 dans Chrome headless, avec cookies effacés entre les chargements. Cinq combinaisons pour oxolo, codescene, dixa et envato : `en-US,en;q=0.9` / America/New_York, `de-DE,de;q=0.9` / Europe/Berlin, `ja-JP,ja;q=0.9` / Asia/Tokyo, `en-IN,en;q=0.9,hi;q=0.8` / Asia/Kolkata, `en-GB,en;q=0.9` / Europe/London. Tous les tests partent de la même connexion réseau ; seul le paramétrage du navigateur varie.

- **prepai — convertir depuis les USD.** https://www.prepai.io/pricing/ redirige vers https://www.prepai.io/eu-pricing/ en en-US et en de-DE, et affiche 299 €/an et 699 € à vie, sans sélecteur de devise visible. Décision : utiliser https://www.prepai.io/us-pricing/ (349 $/an et 799 $ en paiement unique) et convertir. hqCountry : IN, d'après https://www.prepai.io/privacy-policy/ (DataToBiz Private Limited, Mohali, Punjab, India).
- **envato — convertir depuis la grille USD officielle.** https://elements.envato.com/pricing affiche les mêmes EUR dans les cinq combinaisons (la version de-DE redirige vers /de/pricing) et indique « Price in EUR, excludes local tax ». Aucun sélecteur de devise. Les tentatives ?currency=USD&country=US et les cookies de préférence USD restent en EUR ; /us/pricing renvoie une page introuvable. L'aide officielle d'Envato précise que les prix peuvent varier selon la localisation. La page officielle https://elements.envato.com/llm-info (mise à jour le 21/12/2026) publie la grille USD complète Core / Plus / Ultimate en facturation annuelle et mensuelle : ces montants sont convertis.
- **oxolo — conserver les EUR.** https://www.oxolo.com/pricing affiche Basic à 99 €/mois et Pro à 199 €/mois en facturation annuelle dans les cinq combinaisons, ainsi qu'avec `fr-FR,fr;q=0.9` / Europe/Paris, `zh-CN,zh;q=0.9` / Asia/Shanghai. Le seul changement en de-DE est la redirection linguistique vers /de/pricing. Pas de sélecteur de devise ; l'EUR est servi à toutes les variantes testées. hqCountry : DE, d'après https://www.oxolo.com/legal/notice (Oxolo GmbH, Bohnenstr. 2, 1 OG, 20457 Hamburg, Germany).
- **codescene — conserver les EUR.** Les cinq combinaisons affichent par défaut 18 € (Standard) et 27 € (Pro) par mois en facturation annuelle. La page https://codescene.com/pricing présélectionne la région selon l'adresse IP, mais propose un sélecteur visible **International / United States**. Le clic sur United States affiche 19 $ et 29 $ ; le retour sur International puis Monthly affiche 20 € et 30 €. L'EUR est donc un choix explicite du visiteur.
- **dixa — conserver les EUR.** Les cinq combinaisons affichent Team à 49 € et Professional à 139 € par agent/mois en facturation annuelle, et 0,40 € par conversation d'agent IA. https://www.dixa.com/pricing propose un sélecteur visible **€ EUR / £ GBP**. Le clic sur £ GBP fait passer Team à 40 £ ; le retour sur € EUR rétablit 49 €.

### Autres corrections
- **bearly** : 60 $/mois rattaché à Analyst, ajout de Research à 100 $/mois et des trois tarifs annuels.
- **opexams** : abonnements web Pro et Business et essai gratuit de 3 générations par jour ajoutés ; packs API conservés ; modèle Freemium, car l'accès gratuit se renouvelle chaque jour.
- **omneky** : tarifs annuels ajoutés après vérification de l'onglet Yearly ; tarifs mensuels conservés.
- **URL** : url et official_url_final remplacés par la racine pour cosine (https://cosine.sh/), prepai (https://www.prepai.io/) et numerade (https://www.numerade.com/), dans le JSON et le CSV ; champs source alignés.
- **speechelo.webp** : capture reprise en remplaçant la zone vidéo noire par la vignette officielle de la vidéo du hero ; hero en anglais, sans cookies, popup ni promotion ; image relue.
- **Tags FR** : aucune modification.
