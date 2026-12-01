# Conversion des prix — lot C du 1er décembre 2026, 9 outils publiables (1 hold : Supermaven)

- **Source :** ECB eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml)
- **Date du taux :** 2026-12-01 (taux de référence publié le 2026-12-01, vérifié le 2026-12-01 en soirée, Europe/Madrid, UTC+1 ; identique à celui des lots A et B)
- **Taux USD :** 1 EUR = 1.0907 USD (donc 1 USD = 0.916842 EUR)
- **Méthode :** montant officiel en USD ÷ 1.0907, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP`), **jamais à l’euro entier** (ex. 60 $ → 55,01 €, 19 $ → 17,42 €). Format EN `55.01 €`, format FR `55,01 €`, milliers EN `1,099.37 €` / FR `1 099,37 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher).
- **Prix officiel en € gardé tel quel (aucune conversion) :** SYSTRAN Translate Pro (24,99 / 17,99 / 49,99 / 34,99 € par utilisateur et par mois ; la page ne précise pas HT/TTC) ; Ordalie (75 / 67,50 / 99 / 89,10 € HT par utilisateur et par mois ; annuel = 12 mois payés d’avance, −10 %).
- **Prix douteux ou incomplets = pas de montant, seulement le palier :** aucun outil du lot C n’est en palier seul. Montants volontairement non affichés : Rize (facturation trimestrielle individuelle non détaillée), Supermaven (hold ; le script de la page montre un prix annuel Pro de 99 $, non repris : PM interdit d’inventer un annuel et le produit est arrêté).
- **Promos jamais affichées comme prix normal :** Fadr (bandeau Cyber Monday « 65 % Off Fadr Plus » : non affiché ; seuls 10 $/mois et 100 $/an sont affichés, convertis).
- **Pas de périodes de facturation ni de totaux annuels inventés :** seuls les montants publiés tels quels sont convertis (annuels affichés uniquement lorsque la page les imprime : PhonicMind 99,90 / 189,90 / 299,90 $ par an, Fadr 100 $ par an ; Rize, Botkeeper et BriefCatch = équivalents mensuels en facturation annuelle, sans total annuel).
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, GBP, « dollars ».

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| PhonicMind | 6.99 $ → 6,41 €, 9.99 $ → 9,16 €, 18.99 $ → 17,41 €, 29.99 $ → 27,50 €, 99.9 $ → 91,59 €, 189.9 $ → 174,11 €, 299.9 $ → 274,96 € |
| Rize | 0.02 $ → 0,02 €, 9.99 $ → 9,16 €, 10 $ → 9,17 €, 12.99 $ → 11,91 €, 20 $ → 18,34 €, 23.99 $ → 22,00 €, 28.99 $ → 26,58 €, 29.99 $ → 27,50 €, 30 $ → 27,51 €, 39.99 $ → 36,66 €, 50 $ → 45,84 € |
| Arthur | 60 $ → 55,01 € |
| Botkeeper | 53 $ → 48,59 €, 59 $ → 54,09 €, 71 $ → 65,10 €, 79 $ → 72,43 €, 98 $ → 89,85 €, 109 $ → 99,94 €, 134 $ → 122,86 €, 149 $ → 136,61 € |
| Limbic Unpacked | 19 $ → 17,42 € |
| Fadr | 10 $ → 9,17 €, 100 $ → 91,68 € |
| BriefCatch | 60 $ → 55,01 €, 75 $ → 68,76 € |
