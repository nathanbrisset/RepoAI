# Conversion des prix — lot B du 1er décembre 2026, 24 outils publiables (0 hold)

- **Source :** ECB eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml)
- **Date du taux :** 2026-12-01 (taux de référence publié le 2026-12-01, récupéré le 2026-12-01 en soirée, Europe/Madrid, UTC+1 ; identique à celui du lot A)
- **Taux USD :** 1 EUR = 1.0907 USD (donc 1 USD = 0.916842 EUR)
- **Méthode :** montant officiel en USD ÷ 1.0907, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP`), **jamais à l’euro entier** (ex. 5 $ → 4,58 €, 9 $ → 8,25 €). Format EN `4.58 €`, format FR `4,58 €`, milliers EN `1,099.37 €` / FR `1 099,37 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher).
- **Prix officiel en € gardé tel quel (aucune conversion) :** TextBulker (79 / 199 / 299 / 999 / 1 999 € les packs, prix hors taxes ; 1,12 / 0,99 / 0,93 / 0,90 / 0,86 € l’unité). Le JSON-LD AggregateOffer (49–199, 3 offres) est périmé et ignoré.
- **Prix douteux ou incomplets = pas de montant, seulement le palier :** **3D AI Studio** (correction PM : aucun montant ; montants mensuels illisibles, compteur animé). Autres montants volontairement non affichés : Compose AI (facturation mensuelle 14,99 / 44,99 $ : présents seulement dans le JS de la page, pas dans la page rendue ; seuls les prix annuels de la page rendue sont affichés), WordHero (prix de l’autre période de facturation non isolé), Removal.AI (seuls les prix de départ, non ambigus dans le HTML : 3 crédits = 1,73 € ; 100 crédits = 5,49 € par mois), Color Magic (gratuit, aucun montant publié pour le générateur d’images).
- **Promos jamais affichées comme prix normal :** RightBlogger (code BF2026-50 : −50 % annuel), WordHero (code BF30 : −30 % à la caisse), Powerdrill (−20 % la première année : 159,20 / 319,20 / 1 592 $ non affichés ; seuls les tarifs annuels habituels 199 / 399 / 1 990 $ sont affichés).
- **Pas de périodes de facturation ni de totaux annuels inventés :** seuls les montants publiés tels quels sont convertis (totaux annuels affichés uniquement lorsque la page les imprime : WordHero, RightBlogger, Compose AI, Speak AI ; Powerdrill = tarif annuel).
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, GBP, « dollars ».
- Micro-montants par unité (ex. Layer 0,08 $/CU, Leap tarifs par génération, SheetAI estimation fournisseur) non affichés quand ils arrondissent mal ; exceptions affichées : Colorize 0,22 € par crédit, IconifyAI 0,19 / 0,11 / 0,07 € par icône, AskYourDatabase 0,14 € par question supplémentaire.

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| YouArt | 5 $ → 4,58 €, 7.99 $ → 7,33 €, 11 $ → 10,09 €, 23.99 $ → 22,00 €, 36 $ → 33,01 €, 119.99 $ → 110,01 €, 198 $ → 181,53 €, 263.99 $ → 242,04 €, 435 $ → 398,83 € |
| Photo AI | 9 $ → 8,25 €, 19 $ → 17,42 €, 29 $ → 26,59 €, 49 $ → 44,93 €, 99 $ → 90,77 €, 199 $ → 182,45 € |
| Bannerbear | 49 $ → 44,93 €, 149 $ → 136,61 €, 299 $ → 274,14 € |
| Removal.AI | 1.89 $ → 1,73 €, 5.99 $ → 5,49 € |
| Colorize | 0.24 $ → 0,22 €, 12 $ → 11,00 €, 49 $ → 44,93 €, 199 $ → 182,45 € |
| IconifyAI | 0.08 $ → 0,07 €, 0.12 $ → 0,11 €, 0.21 $ → 0,19 €, 17 $ → 15,59 €, 24 $ → 22,00 €, 37 $ → 33,92 € |
| Layer | 40 $ → 36,67 €, 60 $ → 55,01 € |
| Leap | 5 $ → 4,58 €, 9 $ → 8,25 € |
| NoteSlide | 12 $ → 11,00 €, 20 $ → 18,34 €, 29 $ → 26,59 €, 49 $ → 44,93 €, 120 $ → 110,02 €, 200 $ → 183,37 € |
| Powerdrill | 199 $ → 182,45 €, 399 $ → 365,82 €, 1990 $ → 1824,52 € |
| SheetAI | 12 $ → 11,00 €, 29 $ → 26,59 €, 79 $ → 72,43 €, 139 $ → 127,44 €, 299 $ → 274,14 € |
| AskYourDatabase | 0.15 $ → 0,14 €, 39 $ → 35,76 €, 49 $ → 44,93 €, 149 $ → 136,61 €, 329 $ → 301,64 € |
| Exploratory | 49 $ → 44,93 €, 59 $ → 54,09 €, 99 $ → 90,77 €, 118 $ → 108,19 €, 119 $ → 109,10 €, 149 $ → 136,61 €, 299 $ → 274,14 €, 324 $ → 297,06 €, 399 $ → 365,82 €, 590 $ → 540,94 €, 890 $ → 815,99 € |
| Speak AI | 1 $ → 0,92 €, 20 $ → 18,34 €, 25 $ → 22,92 €, 240 $ → 220,04 € |
| Bricks | 17.5 $ → 16,04 €, 25 $ → 22,92 €, 70 $ → 64,18 €, 100 $ → 91,68 € |
| Preset | 20 $ → 18,34 €, 25 $ → 22,92 €, 500 $ → 458,42 € |
| Compose AI | 9.99 $ → 9,16 €, 29.99 $ → 27,50 €, 119.88 $ → 109,91 €, 359.88 $ → 329,95 € |
| Article Forge | 13 $ → 11,92 €, 27 $ → 24,75 € |
| WordHero | 15 $ → 13,75 €, 29 $ → 26,59 €, 59 $ → 54,09 €, 180 $ → 165,03 €, 348 $ → 319,06 €, 708 $ → 649,12 € |
| RightBlogger | 20 $ → 18,34 €, 30 $ → 27,51 €, 49 $ → 44,93 €, 59 $ → 54,09 €, 69 $ → 63,26 €, 89 $ → 81,60 €, 199 $ → 182,45 €, 299 $ → 274,14 €, 588 $ → 539,10 €, 828 $ → 759,15 €, 2388 $ → 2189,42 € |
| Mootion | 5 $ → 4,58 €, 6 $ → 5,50 €, 12 $ → 11,00 €, 15 $ → 13,75 €, 20 $ → 18,34 €, 25 $ → 22,92 €, 40 $ → 36,67 €, 50 $ → 45,84 €, 160 $ → 146,69 €, 200 $ → 183,37 €, 400 $ → 366,74 €, 500 $ → 458,42 € |
