# Conversion des prix — lot D du 2 décembre 2026, 4 outils

- **Source :** ECB eurofxref-daily (https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), relevé le 02/12/2026 à 16:54 CET (Europe/Madrid).
- **Taux utilisé :** 1 € = 1.0856 $ (taux de référence BCE du 02/12/2026)
- **Méthode :** montant officiel en USD ÷ 1.0856, arrondi **à 2 décimales, half-up** (`ROUND_HALF_UP`), **jamais à l’euro entier** (ex. 9,99 $ → 9,20 €, 25 $ → 23,03 €). Format EN `22.92 €`, format FR `22,92 €` ; milliers EN `1,366.10 €` / FR `1 366,10 €`.
- Les montants officiels en USD sont dans `pricing_usd_official` (référence, NE PAS afficher, ne pas importer dans content/tools).
- **Prix officiel en € gardé tel quel (aucune conversion) :** Hexagone AI (Starter 59 € HT/mois ou 49 € HT/mois en annuel, soit 588 € HT par an ; Pro 99 € HT/mois ou 79 € HT/mois en annuel, soit 948 € HT par an ; pilote entreprise 99 € HT au total).
- **Rocket.new :** la grille annuelle officielle affiche le montant PAR MOIS (20 / 40 / 200 $) ; aucun total annuel n’est calculé ni affiché.
- **Phot.AI :** seuls les totaux annuels officiels 490 / 1 490 / 2 490 $ sont affichés, convertis au taux ci-dessus ; les prix mensuels sont masqués (décision PM) et absents de `pricing_usd_official`.
- **Prix douteux ou incomplets = pas de montant :** offre « Lifetime » par codes d’ImgLarger (aucun prix public) ; Enterprise et offre clé en main de Phot.AI ; Enterprise d’Hexagone AI ; prix mensuels et packs de crédits ponctuels de Phot.AI (montants non affichés).
- **Promos jamais affichées comme prix normal :** libellé « Annually (2 months free) » de Phot.AI non affiché.
- Champs affichés (`pricing_en`, `pricing_fr`, `short_*`, `features_*`, `howTo_*`, colonnes visibles du CSV) : euros uniquement, sans $, £, USD, « dollars ».

## Montants convertis (référence)

| Outil | Conversions |
|---|---|
| ImgLarger | 9.99 $ → 9,20 €, 19.99 $ → 18,41 €, 99.9 $ → 92,02 €, 199.9 $ → 184,14 € |
| Rocket.new | 20 $ → 18,42 €, 25 $ → 23,03 €, 40 $ → 36,85 €, 50 $ → 46,06 €, 200 $ → 184,23 €, 250 $ → 230,29 € |
| Phot.AI | 490 $ → 451,36 €, 1490 $ → 1372,51 €, 2490 $ → 2293,66 € |
