# Conversion des prix — lot E2 du 3 décembre 2026 — sous-pack 1/2 (42 outils)

- **Source :** BCE eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), construit le 03/12/2026 à 17:41 (Madrid).
- **Taux utilisés :** 1 € = 1.0827 $, 1 € = 0.83400 £ et 1 € = 1.5439 CAD (taux de référence BCE du 03/12/2026, jour du lot)
- Taux du jour du lot (03/12/2026) : version finale.
- **Méthode :** montant officiel ÷ taux, arrondi **à 2 décimales, half-up**, jamais à l’euro entier (ex. 9,99 $ → 9,23 € ; 25 $ → 23,09 € ; 9,99 £ → 11,98 € ; 39,99 CAD → 25,90 €). Format EN `22.92 €`, FR `22,92 €` ; milliers EN `1,366.10 €` / FR `1 366,10 €`.
- Montants officiels (USD, GBP ou CAD) dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiels en £ convertis au taux BCE GBP :** aucun.
- **Prix officiels en CAD convertis au taux BCE CAD (1 € = 1.5439 CAD, flux eurofxref-daily daté du 2026-12-03) :** aucun.
- **Prix officiels en € gardés tels quels (aucune conversion) :** TeacherMatic, ChatSEO, Picmim, Novamira, VideoGen, GenFlick, KeywordsPeopleUse, SoftSync.
- **SoftSync (€ officiels, QA #80) :** sélecteur « Price in » = EUR sur softsync.ai/pricing : Pro 24 € (annuel) / 29 € (mensuel) et Business 55 € / 69 € par siège et par mois, repris tels quels. Réserve : la page ne dit pas si ces € sont natifs ou convertis, mais ils ne dérivent pas du taux BCE (Pro 29 $/39 $, Business 59 $/79 $) : prix fixés par devise. Les $ restent dans `pricing_usd_official`.
- **Palier seul (aucun montant affiché, aucun calcul) :** Quetext.
- **Promos jamais affichées comme tarif normal :** Explee, VidAI, BoltAI, inReels, RepliQ, Picmim, Novamira, Magica, Distribb (détail dans review.md).
- Champs affichés (`pricing_*`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, GBP, CAD ni « dollars ».

## Montants convertis (référence)

| Outil | Devise officielle | Conversions |
|---|---|---|
| VisionStory | USD | 9.99 $ → 9,23 €, 29.9 $ → 27,62 €, 99.9 $ → 92,27 € |
| Explee | USD | 5 $ → 4,62 €, 10 $ → 9,24 €, 30 $ → 27,71 € |
| VidAI | USD | 59 $ → 54,49 €, 99 $ → 91,44 €, 199 $ → 183,80 €, 549 $ → 507,07 €, 947 $ → 874,67 €, 1919 $ → 1772,42 € |
| Fireply | USD | 69 $ → 63,73 €, 99 $ → 91,44 €, 129 $ → 119,15 € |
| BoltAI | USD | 79 $ → 72,97 €, 99 $ → 91,44 €, 199 $ → 183,80 € |
| inReels | USD | 19 $ → 17,55 €, 39 $ → 36,02 €, 299 $ → 276,16 € |
| RankPrompt | USD | 39 $ → 36,02 €, 71 $ → 65,58 €, 119 $ → 109,91 €, 239 $ → 220,74 €, 470 $ → 434,10 €, 855 $ → 789,69 €, 1430 $ → 1320,77 €, 2870 $ → 2650,78 € |
| Pikzels | USD | 27 $ → 24,94 €, 39 $ → 36,02 €, 41 $ → 37,87 €, 59 $ → 54,49 €, 83 $ → 76,66 €, 119 $ → 109,91 € |
| RepliQ | USD | 39 $ → 36,02 € |
| CourseAI | USD | 19 $ → 17,55 €, 49 $ → 45,26 €, 249 $ → 229,98 € |
| Nouswise | USD | 19.99 $ → 18,46 €, 49.99 $ → 46,17 € |
| PostNitro | USD | 10 $ → 9,24 €, 15 $ → 13,85 €, 30 $ → 27,71 €, 60 $ → 55,42 € |
| Mozify | USD | 39 $ → 36,02 €, 59 $ → 54,49 €, 99 $ → 91,44 € |
| LucroVox | USD | 29 $ → 26,78 € |
| ClipFlare | USD | 11.99 $ → 11,07 €, 22.99 $ → 21,23 €, 32.99 $ → 30,47 € |
| DimeADozen | USD | 9 $ → 8,31 €, 129 $ → 119,15 € |
| Typli | USD | 14.99 $ → 13,85 €, 19.99 $ → 18,46 €, 29.99 $ → 27,70 €, 39.99 $ → 36,94 €, 59.99 $ → 55,41 €, 79.99 $ → 73,88 € |
| TruthScan | USD | 24 $ → 22,17 €, 83 $ → 76,66 €, 290 $ → 267,85 €, 990 $ → 914,38 € |
| aiCarousels | USD | 10 $ → 9,24 €, 39 $ → 36,02 €, 99 $ → 91,44 €, 120 $ → 110,83 €, 468 $ → 432,25 € |
| Weav | USD | 29 $ → 26,78 €, 119 $ → 109,91 € |
| ContentBot | USD | 0.5 $ → 0,46 €, 9 $ → 8,31 €, 29 $ → 26,78 €, 49 $ → 45,26 € |
| Magica | USD | 14.99 $ → 13,85 €, 15 $ → 13,85 €, 100 $ → 92,36 €, 200 $ → 184,72 € |
| Heyy | USD | 41 $ → 37,87 €, 49 $ → 45,26 €, 125 $ → 115,45 €, 149 $ → 137,62 €, 499 $ → 460,88 € |
| Laxis | USD | 9.99 $ → 9,23 €, 19.99 $ → 18,46 € |
| AskLi | USD | 49 $ → 45,26 €, 99 $ → 91,44 €, 499 $ → 460,88 € |
| HyNote | USD | 79.99 $ → 73,88 €, 129.99 $ → 120,06 € |
| Marky | USD | 7 $ → 6,47 €, 39 $ → 36,02 €, 79 $ → 72,97 €, 229 $ → 211,51 € |
| AIWriter | USD | 8.49 $ → 7,84 €, 14.49 $ → 13,38 €, 84.9 $ → 78,42 € |
| ClickRank | USD | 59 $ → 54,49 €, 79 $ → 72,97 €, 399 $ → 368,52 €, 590 $ → 544,93 €, 790 $ → 729,66 €, 3990 $ → 3685,23 € |
| Distribb | USD | 97 $ → 89,59 € |
| Guideless | USD | 29 $ → 26,78 € |
| Jupitrr | USD | 15 $ → 13,85 €, 17 $ → 15,70 €, 34 $ → 31,40 €, 204 $ → 188,42 €, 408 $ → 376,84 € |
| Viktor | USD | 100 $ → 92,36 € |
