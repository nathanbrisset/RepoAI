# Conversion des prix — lot A du 1er décembre 2026, 23 outils publiables (0 hold)

- **Source :** ECB eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml)
- **Date du taux :** 2026-12-01 (taux de référence du jour de la fiche, publié ce jour-là ; récupéré le 2026-12-01 en soirée, Europe/Madrid, UTC+1)
- **Taux USD :** 1 EUR = 1.0907 USD (donc 1 USD = 0.916842 EUR)
- **Méthode :** montant officiel en USD ÷ 1.0907, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP` sur la 2ᵉ décimale), **jamais à l’euro entier** (ex. 5 $ → 4,58 €, 24 $ → 22,00 €). Format EN `4.58 €`, format FR `4,58 €`, milliers EN `1,099.37 €` / FR `1 099,37 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher). Aucun prix officiel en € n’a été trouvé dans ce lot (Gmelius accepte le paiement en €, sans grille en €) : toutes les conversions partent de l’USD.
- **Prix douteux ou incomplets = pas de montant, seulement le palier** : TestSprite, Agenda Hero, SparrowDesk, WriteNinja (tous les paliers payants) ; Beacon Pro (et Team, dont les chiffres de la page se contredisent). Le palier gratuit de Beacon, Agenda Hero, SparrowDesk, TestSprite est décrit en mots, sans montant ; Beacon Free = 0 €.
- **Promos jamais affichées comme prix normal :** TestSprite (premier mois Starter offert : mentionné comme promo, sans montant) ; Rankhog (−40 % code BLACKFRIDAY26 jusqu’au 1er déc. : prix de liste seul) ; TotalGTM (99 $ les 3 premiers sièges au lieu de 149 $ : prix de liste 136,61 €, promo 90,77 € explicitement étiquetée « offre promotionnelle »).
- **Pas de périodes de facturation ni de totaux annuels inventés** : seuls les montants annuels publiés tels quels sont convertis (Paxton : prix Individual mensuel et annuel officiels ; RemNote 96 $ / 216 $, WowTo, Searcherries, MyClaw, fastn, ScreenApp 228 $, ...). Webless : seuls les montants facturés annuellement sont affichés (les montants mensuels viennent d’un script de la page, non affichés).
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, GBP, « dollars ».
- Micro-montants qui arrondissent à 0 € non affichés (DronaHQ recharge de tâches 0,002 $).

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| Webless | 599 $ → 549,19 €, 1199 $ → 1099,29 €, 2399 $ → 2199,50 € |
| Episode | 20 $ → 18,34 €, 59 $ → 54,09 €, 159 $ → 145,78 €, 499 $ → 457,50 € |
| Paxton AI | 499 $ → 457,50 €, 2999 $ → 2749,61 € |
| RemNote | 8 $ → 7,33 €, 18 $ → 16,50 €, 96 $ → 88,02 €, 216 $ → 198,04 € |
| Rankhog | 99 $ → 90,77 € |
| Searcherries | 10 $ → 9,17 €, 47 $ → 43,09 €, 120 $ → 110,02 €, 156 $ → 143,03 €, 239 $ → 219,13 €, 564 $ → 517,10 €, 708 $ → 649,12 €, 2868 $ → 2629,50 €, 3588 $ → 3289,63 € |
| WowTo | 25 $ → 22,92 €, 45 $ → 41,26 €, 250 $ → 229,21 €, 450 $ → 412,58 € |
| Guidde | 19 $ → 17,42 €, 29 $ → 26,59 €, 39 $ → 35,76 €, 59 $ → 54,09 € |
| Scalekit | 0.5 $ → 0,46 €, 3 $ → 2,75 €, 99 $ → 90,77 €, 699 $ → 640,87 € |
| ScreenApp | 19 $ → 17,42 €, 30 $ → 27,51 €, 34 $ → 31,17 €, 69 $ → 63,26 €, 228 $ → 209,04 € |
| fastn | 50 $ → 45,84 €, 500 $ → 458,42 €, 600 $ → 550,11 €, 6000 $ → 5501,05 € |
| Clearbrief | 300 $ → 275,05 € |
| MyClaw | 17 $ → 15,59 €, 20 $ → 18,34 €, 34 $ → 31,17 €, 40 $ → 36,67 €, 167 $ → 153,11 €, 200 $ → 183,37 €, 400 $ → 366,74 €, 2000 $ → 1833,68 € |
| CatchMeet | 12.49 $ → 11,45 €, 16.67 $ → 15,28 €, 18.99 $ → 17,41 €, 20.83 $ → 19,10 €, 24.99 $ → 22,91 €, 49.99 $ → 45,83 € |
| TotalGTM | 5 $ → 4,58 €, 99 $ → 90,77 €, 149 $ → 136,61 €, 250 $ → 229,21 € |
| Gmelius | 19 $ → 17,42 €, 21 $ → 19,25 €, 25 $ → 22,92 €, 33 $ → 30,26 €, 40 $ → 36,67 €, 50 $ → 45,84 € |
| DronaHQ | 100 $ → 91,68 €, 140 $ → 128,36 €, 500 $ → 458,42 €, 700 $ → 641,79 € |
