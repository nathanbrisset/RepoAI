# Conversion des prix — lot E1 (3 décembre 2026), sous-pack 2/2, 32 outils

- **Source :** BCE eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), pack construit le 03/12/2026 à 16:26 (Madrid).
- **Taux utilisé :** 1 € = 1.0827 $ (taux de référence BCE du 03/12/2026, jour du lot)
- Taux du jour du lot (03/12/2026) : version finale.
- **Méthode :** montant officiel en USD ÷ 1.0827, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP`), jamais à l’euro entier (ex. 9,99 $ → 9,23 €, 25 $ → 23,09 €). Format EN `22.92 €`, FR `22,92 €` ; milliers EN `1,366.10 €` / FR `1 366,10 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiels en € gardés tels quels (aucune conversion) dans ce sous-pack :** StoryChief, AssessFirst.
- **Palier seul (aucun montant affiché, aucun calcul) dans ce sous-pack :** Mindee, Kadoa, Marvin, Qdrant, Mendable, Kapa.ai, Alli AI, LegalSifter, Jimini, Writefull.
- **Prix en € géolocalisés donc douteux, passés en palier seul (décision PM du 3 déc.) :** Writefull.
- **Promos jamais affichées comme tarif normal :** Amie, Media.io, Watermark Remover (jusqu’au 7 déc.), GPTExcel, Looppanel, Clueso, Kavout, AudioPen, Macaly, Attention Insight (détails dans review.md).
- **Tarifs sous le centime** (par page, requête ou transaction : Unstructured, PromptLayer, Chroma) : non affichés, aucun calcul par 1 000.
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, « dollars ».

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| Diffbot | 299 $ → 276,16 €, 899 $ → 830,33 € |
| Unstructured | 50 $ → 46,18 €, 150 $ → 138,54 € |
| Looppanel | 49 $ → 45,26 €, 395 $ → 364,83 €, 540 $ → 498,75 €, 4200 $ → 3879,19 € |
| Dovetail | 4800 $ → 4433,36 € |
| Tonic.ai | 10 $ → 9,24 €, 25 $ → 23,09 €, 29 $ → 26,78 € |
| Roboflow | 39 $ → 36,02 € |
| Eraser | 42 $ → 38,79 €, 45 $ → 41,56 €, 60 $ → 55,42 € |
| Braintrust | 3 $ → 2,77 €, 4 $ → 3,69 €, 249 $ → 229,98 € |
| Arize AX | 50 $ → 46,18 € |
| PromptLayer | 49 $ → 45,26 €, 500 $ → 461,81 € |
| Pinecone | 0.33 $ → 0,30 €, 20 $ → 18,47 €, 50 $ → 46,18 €, 300 $ → 277,09 €, 500 $ → 461,81 € |
| Chroma | 0.09 $ → 0,08 €, 0.33 $ → 0,30 €, 2.5 $ → 2,31 €, 5 $ → 4,62 € |
| Zilliz Cloud | 126 $ → 116,38 €, 197 $ → 181,95 € |
| Macaly | 10 $ → 9,24 €, 30 $ → 27,71 €, 90 $ → 83,13 €, 150 $ → 138,54 € |
| Softgen | 5 $ → 4,62 €, 10 $ → 9,24 €, 25 $ → 23,09 €, 49 $ → 45,26 € |
| Corgea | 39 $ → 36,02 €, 49 $ → 45,26 € |
| CustomGPT.ai | 99 $ → 91,44 €, 499 $ → 460,88 € |
| Arvow | 39 $ → 36,02 €, 69 $ → 63,73 €, 249 $ → 229,98 € |
| SEOwind | 189 $ → 174,56 € |
| Keyword Insights | 1 $ → 0,92 €, 58 $ → 53,57 €, 99 $ → 91,44 € |
