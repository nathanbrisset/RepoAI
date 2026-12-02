# Conversion des prix — lot hebdomadaire du 2 décembre 2026, 25 outils

- **Source :** ECB eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), relevé le 02/12/2026 à 17:38 CET (Europe/Madrid).
- **Taux utilisé :** 1 € = 1.0856 $ (taux de référence BCE du 02/12/2026)
- **Méthode :** montant officiel en USD ÷ 1.0856, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP`), **jamais à l’euro entier** (ex. 19 $ → 17,50 €, 59 $ → 54,35 €). Format EN `17.42 €`, format FR `17,42 €` ; milliers EN `1,099.37 €` / FR `1 099,37 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiels en € gardés tels quels (aucune conversion) :** Monton (Team 29 € / 19 € en annuel, Pro 99 € / 59 €, Scale 389 € / 259 € par offre et par mois) ; Transept AI (Lite 9 €, Starter 29 €, Pro 79 €, Max 149 € par mois ; les prix en $ également publiés ne sont pas affichés).
- **Prix douteux ou incomplets = pas de montant :** montants annuels « 2 mois offerts / Save 20 % » sans chiffre (Depost AI, Flurra, Parallel AI, Watari, Adject, PartGenie Pro) ; prix annuels réguliers Bifura ; prix annuels Contral (laissés vides, décision PM) ; Enterprise sans prix public ou sur contrat (Watari 24 000 $/an non affiché).
- **Promos jamais affichées comme prix normal :** Bifura (prix de lancement jusqu’au 3/12 non affichés, grille mensuelle normale affichée), Contral (annuel de lancement et offre à vie AppSumo non affichés), Depost AI (offre Black Friday ignorée), VibeCode.surf (aucun montant affiché, palier seul, sur décision PM : la page facture 199 $ à vie aujourd’hui et annonce 299 $ ; voir review.md).
- **Pas de périodes de facturation ni de totaux annuels inventés :** seuls les montants publiés sont convertis (annuels affichés seulement quand la page les imprime).
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, « dollars ».

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| Depost AI | 59 $ → 54,35 €, 99 $ → 91,19 €, 199 $ → 183,31 € |
| Bifura | 10.99 $ → 10,12 €, 14 $ → 12,90 €, 19 $ → 17,50 €, 59 $ → 54,35 €, 249 $ → 229,37 € |
| Flurra | 19.99 $ → 18,41 €, 39.99 $ → 36,84 €, 79.99 $ → 73,68 € |
| Parallel AI | 20 $ → 18,42 €, 60 $ → 55,27 €, 75 $ → 69,09 €, 200 $ → 184,23 €, 225 $ → 207,26 € |
| Watari | 8 $ → 7,37 €, 10 $ → 9,21 €, 150 $ → 138,17 €, 500 $ → 460,57 € |
| Responsly AI | 10 $ → 9,21 €, 25 $ → 23,03 €, 100 $ → 92,11 €, 250 $ → 230,29 € |
| AEOsome | 39 $ → 35,92 €, 99 $ → 91,19 €, 249 $ → 229,37 €, 390 $ → 359,25 €, 499 $ → 459,65 €, 990 $ → 911,94 €, 2490 $ → 2293,66 €, 4990 $ → 4596,54 € |
| QA.tech | 89 $ → 81,98 € |
| Contral | 14.99 $ → 13,81 €, 59.99 $ → 55,26 € |
| Superrelay | 37 $ → 34,08 €, 45 $ → 41,45 €, 82 $ → 75,53 €, 99 $ → 91,19 €, 245 $ → 225,68 €, 295 $ → 271,74 € |
| Adject | 15 $ → 13,82 €, 29 $ → 26,71 €, 79 $ → 72,77 €, 199 $ → 183,31 € |
| Besydr | 60 $ → 55,27 €, 100 $ → 92,11 €, 120 $ → 110,54 €, 200 $ → 184,23 € |
| Arcangel | 10 $ → 9,21 €, 150 $ → 138,17 €, 200 $ → 184,23 €, 400 $ → 368,46 €, 1000 $ → 921,15 €, 5000 $ → 4605,75 € |
| QuickVOC | 149 $ → 137,25 €, 299 $ → 275,42 €, 549 $ → 505,71 €, 1490 $ → 1372,51 €, 2990 $ → 2754,24 €, 5490 $ → 5057,11 € |
| AdCtrl | 19 $ → 17,50 €, 39 $ → 35,92 €, 99 $ → 91,19 €, 190 $ → 175,02 €, 390 $ → 359,25 €, 990 $ → 911,94 € |
| RecPix | 49 $ → 45,14 € |
| Woomool | 20 $ → 18,42 €, 60 $ → 55,27 €, 216 $ → 198,97 €, 648 $ → 596,90 € |
| PartGenie | 29 $ → 26,71 €, 149 $ → 137,25 €, 1484 $ → 1366,99 € |
| Upsolve AI | 160 $ → 147,38 €, 200 $ → 184,23 €, 1600 $ → 1473,84 €, 2000 $ → 1842,30 € |
| Nevermind | 6 $ → 5,53 €, 8 $ → 7,37 €, 15 $ → 13,82 €, 16 $ → 14,74 €, 20 $ → 18,42 €, 80 $ → 73,69 €, 100 $ → 92,11 € |
| iwantmy.app | 19 $ → 17,50 €, 49 $ → 45,14 € |
| MeetFolks | 5 $ → 4,61 €, 10 $ → 9,21 €, 19 $ → 17,50 €, 20 $ → 18,42 € |
