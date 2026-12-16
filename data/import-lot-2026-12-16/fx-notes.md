# Conversion des prix — lot hebdo du 16 décembre 2026 (15 outils)

- **Source :** BCE eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), relevé le 16/12/2026 à 16:45 (Paris). Le flux était daté du **16/12/2026**, le jour du lot.
- **Taux utilisé :** 1 € = 1.0704 $ (taux de référence BCE du 16/12/2026, source eurofxref-daily) — taux du jour du lot. Seul l’USD est converti dans ce lot (aucun prix en £ ni en CAD).
- **Méthode :** montant officiel ÷ taux, arrondi **à 2 décimales, half-up**, jamais à l’euro entier (ex. 15 $ → 14,01 € ; 299 $ → 279,33 €). Format EN `13.83 €`, FR `13,83 €` ; milliers EN `1,770.24 €` / FR `1 770,24 €`.
- Montants officiels (USD ou €) dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiels en € gardés tels quels (aucune conversion) :** aucun.
- **Palier seul (aucun montant affiché, aucun calcul) :** aucun.
- **Promos, essais et crédits offerts :** jamais présentés comme tarif normal. Les essais gratuits standards sont écrits comme tels, jamais comme un prix : Sunzu (premier mois de Solo gratuit), Bond (14 jours), Citable (7 jours sur Audit et Optimize), StatsRaven (30 jours), Nekomi (7 minutes), Mina (« Try Mina free »). Les essais payants à 1 $ de Brandy (3 jours) et d’Ownfeed ne sont pas mentionnés. La récompense de parrainage d’Alrighty (un mois de Pro offert par ami invité) n’est pas mentionnée. Les crédits mensuels inclus dans une offre (Alrighty, Bond, Mina, Citable) sont des quotas d’offre, pas des crédits offerts.
- **Montants ≥ 1 000 € :** présents seulement dans le champ prix (Sunzu, Brandy, Behavly), jamais dans les fonctionnalités (garde 58).
- **Facturation :** chaque montant précise la facturation mensuelle, annuelle, ponctuelle ou pour 3 mois. Slatebox Business (par membre) et Brandy Agency (par marque) donnent les deux facturations, mensuelle et annuelle, publiées par la source. Citable publie son annuel sous forme de montant par mois en facturation annuelle : repris tel quel, sans total annuel calculé.
- **Behavly :** la section tarifs de behavly.io a un sélecteur Monthly/Yearly visible pour un visiteur. En position Yearly, Starter affiche « Billed $792 yearly » et Growth « Billed $2,496 yearly » : ces totaux annuels sont repris. Scale n’affiche aucun total annuel, ni en Monthly ni en Yearly (« Custom limits on request ») : prix mensuel seul pour Scale. Vérifié le 16/12/2026 dans un navigateur, sélecteur Yearly cliqué.
- Champs affichés (`pricing_*`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, GBP ni « dollars ».

## Montants convertis (référence)

| Outil | Devise officielle | Conversions |
|---|---|---|
| Knowmad | USD | 20 $ → 18,68 €, 200 $ → 186,85 € |
| Oey! by VoiceTaking | USD | 10 $ → 9,34 €, 68 $ → 63,53 € |
| Sunzu | USD | 20 $ → 18,68 €, 100 $ → 93,42 €, 192 $ → 179,37 €, 960 $ → 896,86 €, 2000 $ → 1868,46 € |
| Brandy | USD | 75 $ → 70,07 €, 100 $ → 93,42 €, 300 $ → 280,27 €, 750 $ → 700,67 €, 1000 $ → 934,23 €, 3000 $ → 2802,69 €, 6000 $ → 5605,38 € |
| Behavly | USD | 79 $ → 73,80 €, 249 $ → 232,62 €, 699 $ → 653,03 €, 792 $ → 739,91 €, 2496 $ → 2331,84 € |
| Alrighty | USD | 19 $ → 17,75 € |
| Nekomi | USD | 10 $ → 9,34 €, 15 $ → 14,01 €, 25 $ → 23,36 €, 28 $ → 26,16 €, 58 $ → 54,19 €, 96 $ → 89,69 €, 120 $ → 112,11 €, 216 $ → 201,79 €, 240 $ → 224,22 €, 576 $ → 538,12 € |
| Slatebox | USD | 5 $ → 4,67 €, 8 $ → 7,47 €, 10 $ → 9,34 €, 50 $ → 46,71 €, 80 $ → 74,74 € |
| MailManager | USD | 2 $ → 1,87 €, 3 $ → 2,80 €, 4 $ → 3,74 €, 5 $ → 4,67 €, 8 $ → 7,47 € |
| GrowDesk | USD | 49 $ → 45,78 €, 79 $ → 73,80 €, 189 $ → 176,57 €, 449 $ → 419,47 € |
| Ownfeed | USD | 39 $ → 36,43 €, 89 $ → 83,15 € |
| Bond | USD | 49 $ → 45,78 €, 99 $ → 92,49 €, 199 $ → 185,91 € |
| Mina | USD | 20 $ → 18,68 € |
| Citable | USD | 30 $ → 28,03 €, 83 $ → 77,54 €, 99 $ → 92,49 €, 140 $ → 130,79 €, 249 $ → 232,62 €, 299 $ → 279,33 €, 500 $ → 467,12 €, 666 $ → 622,20 €, 799 $ → 746,45 € |
| StatsRaven | USD | 5 $ → 4,67 €, 19 $ → 17,75 €, 29 $ → 27,09 €, 49 $ → 45,78 € |
