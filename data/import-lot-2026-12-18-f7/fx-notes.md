# Notes de change & revérification tarifaire — Lot F7 (30/12/2026)

## 1. Taux BCE officiel utilisé
- **Source :** `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`
- **Date du taux BCE :** **2026-12-29** (dernier taux officiel publié au 30/12/2026)
- **Taux :** `1 € = 1,0662 USD` · `0,83415 GBP` · `1,5336 CAD`
- **Arrondi :** `ROUND_HALF_UP`, 2 décimales exactes, jamais arrondi à l'euro entier.

## 2. Répartition des 60 fiches
- **€ officiels conservés tels quels (3) :** `codescene`, `dixa`, `oxolo`
- **Conversions USD → € au taux BCE du 29/12/2026 (46) :** 46 outils
- **Palier seul / géolocalisé / devis entreprise (11) :** `aimi`, `clickhouse`, `labelbox`, `matterport`, `numerade`, `century-tech`, `bigjpg`, `lightx`, `leadpages`, `edesk`, `maven-agi`

## 3. Écarts tarifaires relevés entre le 18/12/2026 et le 30/12/2026
- **`aimi`** : `aimi.fm/pricing` redirige désormais vers la page d'accueil B2B sans grille publique (passé en palier seul).
- **`listen2it`** : le plan gratuit (2 500 crédits uniques, non récurrents) passe le modèle en `Premium` ; offre d'appel 5 $ exclue, paliers officiels Starter 19 $ / Creator 29 $ / Team 99 $/mois.
- **`katalon`** : 1 000 $/siège/an identifié comme promo premier achat (-55 %) ; tarif régulier officiel 2 199 $/siège/an retenu.
- **`vectara`** : la grille live affiche des paliers annuels entreprise dès 100 000 $/an, 250 000 $/an et 500 000 $/an (et non 100 $/250 $/500 $/mois).
- **`databox`** : grille recentrée sur Business 399 $/mois en annuel (4 788 $/an) ou 499 $/mois en mensuel + Services managés dès 15 000 $.
- **`deepai`** : tarifs réguliers hors code `HOLIDAY30` relevés à Pro 7,50 $/9,99 $, Mega 22,50 $/29,99 $, Giga 75,00 $/99,99 $/mois.
- **`lightx`**, **`leadpages`**, **`edesk`**, **`numerade`** : tarifs géolocalisés (changement automatique de devise selon IP/région, sans sélecteur EUR fixe) → passés en palier seul.
- **`dixa`** : palier officiel EUR `Team` passé de 39 € à **49 €/agent/mois** en facturation annuelle (`Professional` confirmé à 139 €/agent/mois).
- **`richpanel`** : contrats annuels uniquement sans plan gratuit public → passé en `Premium` (Pro 69 $, Pro Max 99 $/agent/mois en annuel).
- **`omneky`** & **`chibi-ai`** : grilles publiques complètes relevées (`omneky.com/pricing-plans` : Lite 29 $, Standard 99 $, Pro 249 $/mois ; `chibi.ai/pricing` : 29 $/mois ou 290 $/an).
- **`plask`** : offre `Freemium` (0 €) confirmée en direct → modèle passé en `Freemium` (Standard 18 $/40 $, Pro 50 $/140 $).
- **`oxolo`** : produit recentré sur la dictée de chantier avec paliers EUR officiels Basic 99,00 €/mois (1 188,00 €/an) et Pro 199,00 €/mois (2 388,00 €/an).
- **`bearly`** : paliers corrigés lors de la QA #92 (Free 0 $ ; Pro 20 $/mois ou 200 $/an ; Analyst 60 $/mois ou 600 $/an ; Research 100 $/mois ou 1 000 $/an ; Business 25 $/siège/mois).

## 4. Tableau des 60 fiches
| # | Slug | Modèle | Devise off. | Palier seul | Tarif FR (EUR) |
|---:|---|---|---|---|---|
| 1 | `aimi` | Premium | USD | Oui | Offres sur mesure pour producteurs et équipes sync ; tarification sur demande auprès de l'équipe. |
| 2 | `cassetteai` | Premium | USD | Non | API à l'usage : 0,02 €/minute audio générée pour la musique et 0,01 €/génération SFX (sans frais mensuels par siège ; volumes entreprise sur devis). |
| 3 | `elevenreader` | Freemium | USD | Non | Free (0 €, 10 heures/mois) ; Ultra à 7,74 €/mois en facturation annuelle ou 10,32 €/mois en facturation mensuelle (TTS illimité et 20 heures/mois de livres audio premium). |
| 4 | `speechelo` | Premium | USD | Non | Licence standard en paiement unique à 90,98 € (sans abonnement mensuel). |
| 5 | `listen2it` | Premium | USD | Non | Starter à 17,82 €/mois, Creator à 27,20 €/mois et Team à 92,85 €/mois en facturation mensuelle (allocation d'essai ponctuelle disponible ; option de facturation annuelle proposée). |
| 6 | `beyondwords` | Premium | USD | Non | Starter à 92,85 €/mois (500 000 crédits/mois), Standard à 309,51 €/mois (2 M crédits/mois) en facturation mensuelle ; Enterprise sur devis. |
| 7 | `cosine` | Premium | USD | Non | Starter dès 17,82 €/mois, Team à 186,64 €/mois et Enterprise à 936,97 €/mois en facturation mensuelle (crédits supplémentaires disponibles). |
| 8 | `create-xyz` | Premium | USD | Non | Pro 20k à 17,82 €/mois en facturation annuelle (22,51 €/mois en facturation mensuelle) et Max à 186,64 €/mois en facturation annuelle (224,16 €/mois en facturation mensuelle) ; Teams sur devis. |
| 9 | `codescene` | Premium | EUR | Non | Standard à 18,00 €/auteur/mois en facturation annuelle (20,00 €/auteur/mois en facturation mensuelle) et Pro à 27,00 €/auteur/mois en facturation annuelle (30,00 €/auteur/mois en facturation mensuelle) ; Enterprise sur devis. |
| 10 | `katalon` | Premium | USD | Non | Professional à 2 062,46 €/siège/an en facturation annuelle ; Enterprise sur contrat annuel personnalisé. |
| 11 | `applitools` | Premium | USD | Non | Starter à 625,59 €/mois en facturation annuelle (utilisateurs illimités) ; Professional et Enterprise sur devis. |
| 12 | `bugbug` | Freemium | USD | Non | Free (0 €, exécution locale) ; Core à 92,85 €/mois en facturation annuelle et Pro à 177,27 €/mois en facturation annuelle ; Business sur devis. |
| 13 | `what-the-diff` | Freemium | USD | Non | Free (0 €) ; Pro à 17,82 €/mois en facturation mensuelle (200 000 jetons/mois, dépôts illimités). |
| 14 | `codeant-ai` | Freemium | USD | Non | CodeAnt Free (0 €, jusqu'à 10 développeurs) ; AI Code Review à 22,51 €/développeur/mois en facturation annuelle (270,12 €/développeur/an) ou 28,14 €/développeur/mois en facturation mensuelle ; Enterprise sur devis. |
| 15 | `vectara` | Premium | USD | Non | Paliers annuels entreprise dès 93 791,03 €/an, 234 477,58 €/an et 468 955,17 €/an en facturation annuelle (essai gratuit 30 jours disponible). |
| 16 | `clickhouse` | Premium | USD | Oui | Paliers ClickHouse Cloud à l'usage (Basic, Scale et Enterprise) facturés selon calcul, stockage et transfert ; pas de forfait fixe public. |
| 17 | `tinybird` | Freemium | USD | Non | Offre gratuite (0 €) ; Developer dès 23,45 €/mois et Pro à 45,96 €/mois en facturation mensuelle plus usage ; Enterprise sur devis. |
| 18 | `labelbox` | Premium | USD | Oui | Offres entreprise sur mesure adaptées au volume et au périmètre ; pas de grille tarifaire fixe publique. |
| 19 | `databox` | Premium | USD | Non | Business à 374,23 €/mois en facturation annuelle (4 490,71 €/an) ou 468,02 €/mois en facturation mensuelle ; services managés dès 14 068,66 €. |
| 20 | `chartmogul` | Freemium | USD | Non | Free (0 €, démarrage jusqu'à 10K MRR) ; Starter dès 53,46 €/mois en facturation annuelle, Pro dès 92,85 €/mois en facturation annuelle (évolutif selon MRR) ; Enterprise dès 18 664,42 €/an en facturation annuelle. |
| 21 | `snappa` | Freemium | USD | Non | Free (0 €) ; Pro à 9,38 €/mois en facturation annuelle (112,55 €/an) ou 14,07 €/mois en facturation mensuelle. |
| 22 | `slidebean` | Premium | USD | Non | Starter à 6,57 €/mois en facturation annuelle ; Accelerate à 92,85 €/mois en facturation mensuelle (mensuel uniquement) ; services agence sur devis. |
| 23 | `creasquare` | Premium | USD | Non | Basic à 16,32 €/mois en facturation annuelle (23,35 €/mois en facturation mensuelle), Professional à 32,73 €/mois en facturation annuelle (46,80 €/mois en facturation mensuelle) et Team à 52,43 €/mois en facturation annuelle (74,94 €/mois en facturation mensuelle). |
| 24 | `sivi` | Freemium | USD | Non | Free (0 €) ; Plus à 15,01 €/mois en facturation annuelle (180,08 €/an), Pro à 45,02 €/mois en facturation annuelle (540,24 €/an) et Power à 90,04 €/mois en facturation annuelle (1 080,47 €/an). |
| 25 | `matterport` | Freemium | USD | Oui | Offre gratuite de démarrage disponible ; paliers payants Starter, Professional, Business et Enterprise selon le nombre d'espaces actifs (grille publique non détaillée). |
| 26 | `numerade` | Premium | EUR | Oui | Abonnements Numerade Plus disponibles après inscription ; les montants géolocalisés varient selon la région et ne sont pas affichés. |
| 27 | `ankihub` | Freemium | USD | Non | Free (0 €) ; Core à 5,63 €/mois en facturation mensuelle, Premium à 9,38 €/mois en facturation mensuelle et Lifetime à 422,06 € en paiement unique. |
| 28 | `century-tech` | Premium | GBP | Oui | Tarification sur devis pour établissements scolaires et organismes de soutien ; pas de grille fixe publique actuelle. |
| 29 | `magicform` | Freemium | USD | Non | Free (0 €, 5 quiz/mois) ; Pro à 6,96 €/mois en facturation annuelle (83,47 €/an, quiz illimités). |
| 30 | `questgen` | Freemium | USD | Non | Free (0 €) ; Lite à 14,07 €/mois en facturation mensuelle ou 93,79 €/an en facturation annuelle ; Standard à 46,90 €/mois en facturation mensuelle ou 328,27 €/an en facturation annuelle. |
| 31 | `prepai` | Freemium | USD | Non | Free Plan (0 €) ; Annual Subscription à 327,33 €/an en facturation annuelle ; Lifetime Access à 749,39 € en paiement unique. |
| 32 | `opexams` | Freemium | USD | Non | Essai gratuit : 3 générations par jour ; abonnements web : Pro à 9,38 €/mois et Business à 14,06 €/mois en facturation mensuelle ; packs de crédits API à l'usage dès 4,69 € pour 1 000 questions, 37,52 € pour 10 000 questions et 140,69 € pour 50 000 questions (packs gros volumes jusqu'à 35 171,64 €). |
| 33 | `articulate` | Premium | USD | Non | Articulate 360 Teams avec IA à 1 640,41 €/siège/an en facturation annuelle ; option Localisation dès 234,48 € (50 000 crédits) et diffusion Reach dès 468,96 €/an en facturation annuelle. |
| 34 | `envato` | Premium | USD | Non | Core dès 15,48 €/mois en facturation annuelle (36,58 €/mois en facturation mensuelle), Plus dès 36,58 €/mois en facturation annuelle (55,34 €/mois en facturation mensuelle) et Ultimate dès 157,57 €/mois en facturation annuelle (242,92 €/mois en facturation mensuelle) ; Enterprise sur devis. |
| 35 | `deepai` | Freemium | USD | Non | Free (0 €) ; Pro à 7,03 €/mois en facturation annuelle (84,40 €/an) ou 9,37 €/mois en facturation mensuelle ; Mega à 21,10 €/mois en facturation annuelle (253,23 €/an) ou 28,13 €/mois en facturation mensuelle ; Giga à 70,34 €/mois en facturation annuelle (844,11 €/an) ou 93,78 €/mois en facturation mensuelle. |
| 36 | `imgupscaler` | Freemium | USD | Non | Free (0 €) ; Premium à 9,29 €/mois (500 crédits/mois) et Business à 18,66 €/mois en facturation mensuelle (option de facturation annuelle disponible). |
| 37 | `bigjpg` | Freemium | USD | Oui | Offre gratuite disponible ; abonnements payants 2, 6 et 12 mois pour quotas étendus et upscaling jusqu'à 16x (montants affichés dans l'application). |
| 38 | `lightx` | Freemium | EUR | Oui | Offre gratuite Starter disponible ; les abonnements Pro (mensuels ou annuels) et packs de crédits IA sont géolocalisés par région (tarifs variables selon la région). |
| 39 | `facetune` | Premium | USD | Non | Mensuel à 23,45 €/mois en facturation mensuelle, Trimestriel à 37,52 €/3 mois en facturation trimestrielle et Annuel à 73,15 €/an en facturation annuelle (essai gratuit 7 jours). |
| 40 | `leadpages` | Premium | USD | Oui | Paliers payants Business, Grow, Optimize et Enterprise (facturation mensuelle ou annuelle) ; l'affichage des devises étant géolocalisé, les montants fixes ne sont pas détaillés. |
| 41 | `optimonk` | Freemium | USD | Non | Free (0 €, gratuit à vie) ; Essential dès 17,82 €/mois en facturation annuelle (213,84 €/an) ou 27,20 €/mois en facturation mensuelle ; Growth dès 64,72 €/mois en facturation annuelle (776,59 €/an) ou 92,85 €/mois en facturation mensuelle ; Premium dès 167,89 €/mois en facturation annuelle (2 014,63 €/an) ou 233,54 €/mois en facturation mensuelle ; Master sur devis. |
| 42 | `omneky` | Premium | USD | Non | Lite à 22,51 €/mois en facturation annuelle (27,20 €/mois en facturation mensuelle), Standard à 74,09 €/mois en facturation annuelle (92,85 €/mois en facturation mensuelle) et Pro à 186,64 €/mois en facturation annuelle (233,54 €/mois en facturation mensuelle) (essai gratuit 7 jours ; recharges de crédits disponibles). |
| 43 | `textexpander` | Freemium | USD | Non | Free (0 €, gratuit à vie) ; Pro à 4,69 €/utilisateur/mois en facturation annuelle (56,27 €/utilisateur/an) ; Business à 9,38 €/utilisateur/mois en facturation annuelle (112,55 €/utilisateur/an) ; Enterprise sur devis. |
| 44 | `mycase` | Premium | USD | Non | MyCase Basic à 46,90 €/utilisateur/mois en facturation annuelle (56,27 €/utilisateur/mois en facturation mensuelle), MyCase Pro à 93,79 €/utilisateur/mois en facturation annuelle (112,55 €/utilisateur/mois en facturation mensuelle) et MyCase Advanced à 121,93 €/utilisateur/mois en facturation annuelle (140,69 €/utilisateur/mois en facturation mensuelle). |
| 45 | `dixa` | Premium | EUR | Non | Team à 49,00 €/agent/mois en facturation annuelle et Professional à 139,00 €/agent/mois en facturation annuelle (conversations agent IA à 0,40 €/conversation) ; Enterprise sur devis. |
| 46 | `richpanel` | Premium | USD | Non | Pro à 64,72 €/agent/mois en facturation annuelle (776,59 €/agent/an) et Pro Max à 92,85 €/agent/mois en facturation annuelle (1 114,24 €/agent/an) ; Enterprise sur devis. |
| 47 | `edesk` | Premium | EUR | Oui | Paliers payants Essential, Growth, Professional et Enterprise (facturation mensuelle ou annuelle) plus tarification à la résolution de l'agent IA ; devise géolocalisée, tarifs variables selon la région. |
| 48 | `maven-agi` | Premium | USD | Oui | Tarification entreprise sur devis selon le volume de support et les intégrations ; pas de grille fixe publique. |
| 49 | `cuppa` | Premium | USD | Non | Solo Plan à 92,85 €/mois en facturation annuelle (1 114,24 €/an) ou 111,61 €/mois en facturation mensuelle ; Studio Plan à 186,64 €/mois en facturation annuelle (2 239,73 €/an) ou 233,54 €/mois en facturation mensuelle ; Scale Plan à 346,09 €/mois en facturation annuelle (4 153,07 €/an) ou 421,12 €/mois en facturation mensuelle. |
| 50 | `zimmwriter` | Premium | USD | Non | Forfait mensuel à 23,42 €/mois en facturation mensuelle ou Forfait annuel à 231,66 €/an en facturation annuelle (consommation API BYOK facturée séparément). |
| 51 | `closerscopy` | Premium | USD | Non | Power à 46,89 €/mois (2 sièges), Superpower à 75,02 €/mois (3 sièges, rédaction IA illimitée) et Superpower Squad à 93,78 €/mois en facturation mensuelle (option annuelle disponible). |
| 52 | `chibi-ai` | Premium | USD | Non | Forfait unique à 27,20 €/mois en facturation mensuelle ou 271,99 €/an en facturation annuelle (essai gratuit 3 jours ; consommation des modèles IA réglée à part via OpenRouter). |
| 53 | `bearly` | Freemium | USD | Non | Free (0 €) ; Pro à 187,58 €/an en facturation annuelle (18,76 €/mois en facturation mensuelle), Analyst à 562,75 €/an en facturation annuelle (56,27 €/mois en facturation mensuelle), Research à 937,91 €/an en facturation annuelle (93,79 €/mois en facturation mensuelle) et Business à 23,45 €/siège/mois en facturation mensuelle ; Enterprise sur devis. |
| 54 | `sharly` | Freemium | USD | Non | Free (0 €) ; Pro à 11,72 €/mois en facturation annuelle et Team à 22,51 €/siège/mois en facturation annuelle ; Business sur devis. |
| 55 | `plask` | Freemium | USD | Non | Freemium (0 €) ; Standard à 16,88 €/mois en facturation annuelle (37,52 €/mois en facturation mensuelle) et Pro à 46,90 €/mois en facturation annuelle (131,31 €/mois en facturation mensuelle). |
| 56 | `rokoko` | Freemium | USD | Non | Starter (0 €, gratuit à vie) ; Basic à 9,38 €/mois en facturation annuelle, Plus à 18,76 €/mois en facturation annuelle et Pro à 46,90 €/mois en facturation annuelle ; Enterprise sur devis. |
| 57 | `oxolo` | Premium | EUR | Non | Basic à 99,00 €/mois en facturation annuelle (1 188,00 €/an, jusqu'à 5 licences) et Pro à 199,00 €/mois en facturation annuelle (2 388,00 €/an, jusqu'à 20 licences) ; Enterprise sur devis. |
| 58 | `zeemo` | Freemium | USD | Non | Offre gratuite disponible (0 €) ; Pro à 7,50 €/mois en facturation annuelle (9,37 €/mois en facturation mensuelle), Expert à 12,56 €/mois en facturation annuelle (18,75 €/mois en facturation mensuelle) et Business à 15,07 €/mois en facturation annuelle (22,50 €/mois en facturation mensuelle, 2 sièges inclus). |
| 59 | `vsub` | Premium | USD | Non | Premium à 92,85 €/mois en facturation mensuelle (ou 69,71 €/mois en facturation trimestrielle), Premium+ à 186,64 €/mois en facturation mensuelle (ou 140,06 €/mois en facturation trimestrielle) et Max à 468,02 €/mois en facturation mensuelle (ou 351,09 €/mois en facturation trimestrielle). |
| 60 | `choppity` | Freemium | USD | Non | Free (0 €) ; Starter à 15,76 €/mois en facturation annuelle (189,08 €/an) ou 22,51 €/mois en facturation mensuelle ; Creator à 21,01 €/mois en facturation annuelle (30,01 €/mois en facturation mensuelle) ; Team à 31,51 €/mois en facturation annuelle (45,02 €/mois en facturation mensuelle). |

## 5. Corrections QA #92 (30/12/2026)
Taux inchangé : **BCE du 29/12/2026, 1 € = 1,0662 USD**, arrondi half-up à 2 décimales.
- **bearly** (https://bearly.ai/pricing) : Pro 20 $/mois ou 200 $/an ; Analyst 60 $/mois ou 600 $/an ; Research 100 $/mois ou 1 000 $/an.
- **opexams** (https://opexams.com/pricing/) : abonnements web Pro 10 $/mois et Business 14,99 $/mois ajoutés, avec l'essai gratuit de 3 générations par jour ; packs API conservés. L'accès gratuit quotidien est permanent → modèle Freemium.
- **prepai** (https://www.prepai.io/us-pricing/) : tarifs EUR géolocalisés remplacés par la conversion de 349 $/an et 799 $ en paiement unique.
- **envato** (https://elements.envato.com/llm-info, page officielle mise à jour le 21/12/2026) : tarifs EUR géolocalisés remplacés par la conversion de la grille USD — Core dès 16,50 $/mois en facturation annuelle ou 39 $/mois en facturation mensuelle ; Plus dès 39 $ ou 59 $ ; Ultimate dès 168 $ ou 259 $.
- **omneky** (https://www.omneky.com/pricing-plans) : tarifs Lite 24 $, Standard 79 $ et Pro 199 $/mois en facturation annuelle ajoutés ; tarifs mensuels conservés.
- **oxolo**, **codescene**, **dixa** : EUR officiels conservés après les tests de locales et de fuseaux ; preuves dans review.md.
