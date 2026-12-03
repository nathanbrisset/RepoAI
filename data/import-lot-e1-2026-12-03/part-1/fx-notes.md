# Conversion des prix — lot E1 (3 décembre 2026), sous-pack 1/2, 32 outils

- **Source :** BCE eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), pack construit le 03/12/2026 à 16:26 (Madrid).
- **Taux utilisé :** 1 € = 1.0827 $ (taux de référence BCE du 03/12/2026, jour du lot)
- Taux du jour du lot (03/12/2026) : version finale.
- **Méthode :** montant officiel en USD ÷ 1.0827, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP`), jamais à l’euro entier (ex. 9,99 $ → 9,23 €, 25 $ → 23,09 €). Format EN `22.92 €`, FR `22,92 €` ; milliers EN `1,366.10 €` / FR `1 366,10 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiels en € gardés tels quels (aucune conversion) dans ce sous-pack :** Attention Insight, Amie.
- **Palier seul (aucun montant affiché, aucun calcul) dans ce sous-pack :** Slazzer, Erase.bg, Pixian.AI, Watermark Remover, Clueso, Trupeer, Komo, Equal Time, Langotalk, Lingvist, Lyrebird Health, Scribeberry, Mentalyc, TaxGPT.
- **Prix en € géolocalisés donc douteux, passés en palier seul (décision PM du 3 déc.) :** Slazzer, Erase.bg, Pixian.AI.
- **Promos jamais affichées comme tarif normal :** Amie, Media.io, Watermark Remover (jusqu’au 7 déc.), GPTExcel, Looppanel, Clueso, Kavout, AudioPen, Macaly, Attention Insight (détails dans review.md).
- **Tarifs sous le centime** (par page, requête ou transaction : Unstructured, PromptLayer, Chroma) : non affichés, aucun calcul par 1 000.
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, « dollars ».

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| BetterPic | 8 $ → 7,39 €, 10 $ → 9,24 €, 35 $ → 32,33 € |
| Try It On AI | 9 $ → 8,31 €, 19 $ → 17,55 €, 35 $ → 32,33 €, 39 $ → 36,02 € |
| Spacely AI | 9 $ → 8,31 € |
| Magic Patterns | 20 $ → 18,47 €, 100 $ → 92,36 € |
| Subframe | 20 $ → 18,47 € |
| Goodcall | 79 $ → 72,97 €, 129 $ → 119,15 €, 299 $ → 276,16 € |
| Rosie | 49 $ → 45,26 €, 149 $ → 137,62 €, 299 $ → 276,16 € |
| RecCloud | 3.75 $ → 3,46 €, 10.8 $ → 9,98 € |
| Media.io | 10.99 $ → 10,15 €, 19.99 $ → 18,46 € |
| AudioPen | 33 $ → 30,48 €, 99 $ → 91,44 €, 159 $ → 146,86 € |
| Cleft | 6.99 $ → 6,46 €, 39.99 $ → 36,94 € |
| Albus | 20 $ → 18,47 € |
| Orai | 12 $ → 11,08 €, 49.99 $ → 46,17 € |
| Magnifi | 99 $ → 91,44 € |
| Kavout | 20 $ → 18,47 € |
| GPTExcel | 19 $ → 17,55 €, 39 $ → 36,02 € |
