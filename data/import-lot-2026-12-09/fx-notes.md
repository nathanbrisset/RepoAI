# Conversion des prix — lot hebdo du 9 décembre 2026 (17 outils)

- **Source :** BCE eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), relevé le 09/12/2026 à 17:14 (Paris). Le flux était daté du **09/12/2026**, le jour du lot.
- **Taux utilisé :** 1 € = 1.0880 $ (taux de référence BCE du 09/12/2026, source eurofxref-daily) — taux du jour du lot. Seul l’USD est converti dans ce lot (aucun prix en £ ni en CAD).
- **Méthode :** montant officiel ÷ taux, arrondi **à 2 décimales, half-up**, jamais à l’euro entier (ex. 15 $ → 13,79 € ; 299 $ → 274,82 €). Format EN `13.83 €`, FR `13,83 €` ; milliers EN `1,770.24 €` / FR `1 770,24 €`.
- Montants officiels (USD ou €) dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiels en € gardés tels quels (aucune conversion) :** pagent, Alesia.
- **Palier seul (aucun montant affiché, aucun calcul) :** Chui (devise géolocalisée : la page affiche des € ou des $ selon le visiteur, donc aucun prix fiable).
- **Promos, essais et crédits offerts :** jamais présentés comme tarif normal. Les essais gratuits (pagent 7 jours, CLIPZO 7 jours, ArcDemo 14 jours, Signal by Vouch 14 jours, Agnost AI 14 jours de Pro, Wafflenote 3 premières réunions) sont écrits comme tels, jamais comme un prix. L’offre de départ « 1 000 crédits offerts » de Landbase a été **retirée** du texte affiché (QA #82, M5). Les remises annuelles standard (« 20 % de moins », « 2 mois offerts ») ne sont pas des promos : seuls les montants publiés sont repris.
- **Montants ≥ 1 000 € :** présents seulement dans le champ prix (Trotta Mail, Localhero.ai, CLIPZO, Signal by Vouch, Aera), jamais dans les fonctionnalités (garde 58).
- **Signal by Vouch :** la page affiche aussi des équivalents mensuels arrondis (37 $ et 149 $ par mois en annuel) ; ce sont des arrondis de 439 $ et 1 799 $. On affiche les totaux annuels exacts.
- **ArcDemo, HelpRange, Encoded Brands :** les prix annuels sont publiés par mois (facturation annuelle) ; ils sont repris tels quels (« par mois en facturation annuelle »), sans total annuel calculé.
- Champs affichés (`pricing_*`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, GBP ni « dollars ».

## Montants convertis (référence)

| Outil | Devise officielle | Conversions |
|---|---|---|
| Wafflenote | USD | 12 $ → 11,03 €, 15 $ → 13,79 € |
| Trotta Mail | USD | 20 $ → 18,38 €, 192 $ → 176,47 €, 200 $ → 183,82 €, 1920 $ → 1764,71 € |
| Localhero.ai | USD | 19 $ → 17,46 €, 29 $ → 26,65 €, 79 $ → 72,61 €, 290 $ → 266,54 €, 350 $ → 321,69 €, 790 $ → 726,10 €, 3500 $ → 3216,91 € |
| Ante | USD | 2 $ → 1,84 €, 5 $ → 4,60 € |
| CLIPZO | USD | 10 $ → 9,19 €, 20 $ → 18,38 €, 100 $ → 91,91 €, 200 $ → 183,82 €, 220 $ → 202,21 €, 1100 $ → 1011,03 €, 2200 $ → 2022,06 € |
| ArcDemo | USD | 24 $ → 22,06 €, 29 $ → 26,65 €, 39 $ → 35,85 €, 49 $ → 45,04 €, 239 $ → 219,67 €, 299 $ → 274,82 € |
| Landbase | USD | 49 $ → 45,04 €, 499 $ → 458,64 € |
| OfinTech Desk | USD | 25 $ → 22,98 €, 99 $ → 90,99 €, 249 $ → 228,86 € |
| Agnost AI | USD | 499 $ → 458,64 € |
| Morrow | USD | 199 $ → 182,90 €, 499 $ → 458,64 €, 999 $ → 918,20 € |
| Encoded Brands | USD | 499 $ → 458,64 €, 599 $ → 550,55 € |
| HelpRange | USD | 39 $ → 35,85 €, 49 $ → 45,04 €, 69 $ → 63,42 €, 87 $ → 79,96 €, 139 $ → 127,76 €, 174 $ → 159,93 €, 299 $ → 274,82 € |
| Signal by Vouch | USD | 49 $ → 45,04 €, 199 $ → 182,90 €, 439 $ → 403,49 €, 1799 $ → 1653,49 € |
| Aera | USD | 20 $ → 18,38 €, 200 $ → 183,82 €, 220 $ → 202,21 €, 2200 $ → 2022,06 € |
