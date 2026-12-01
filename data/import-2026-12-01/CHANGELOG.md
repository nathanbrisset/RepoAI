# Changelog — deliver-23 (lot A du 1er décembre 2026)

Mise à jour après les décisions PM sur les 4 points soulevés à la première livraison. Les noms et la disposition des fichiers restent les mêmes. `md5.json` et `deliver-23.tar.gz` ont été reconstruits.

## (1) Episode : Premium (changement)

Le palier passe de Freemium à **Premium**, comme Motionflare : l’offre à 0 € est un solde unique de 2 500 crédits, pas une allocation gratuite durable.

- `lot-23.csv` : colonne `pricing` = Premium (au lieu de Freemium).
- `copy-23.json` : `pricing_label` = Premium ; `pricing_en`, `pricing_fr`, `features_en[3]`, `features_fr[3]`, `howTo_en[0]`, `howTo_fr[0]`, `pricing_usd_official` et `flags` réécrits pour le dire clairement. Les montants (54,09 €, 145,78 €, 457,50 €, packs 18,34 €) sont inchangés, au taux BCE du 1er déc. 2026 (1 € = 1,0907 $).
- `features-en-23.json` et `features-fr-23.json` : 4ᵉ point aligné.
- `README.md` et `review.md` : Episode retiré de l’arbitrage et ajouté aux paliers Premium.

## (2) Scalekit : palier « Scale » (déjà conforme, confirmé)

Le palier à 699 $ (640,87 €/mois) était déjà intitulé **Scale** dans les champs EN et FR affichés, comme sur la page officielle, et non « Enterprise ». Enterprise reste l’offre sur mesure, sans prix public. Aucun changement de texte affiché ni de montant. Mention confirmée dans `review.md`.

## (3) RemNote : aucun changement

Les deux montants officiels restent affichés tels quels (8 $/mois → 7,33 €/mois et 96 $ facturés à l’année → 88,02 € ; Pro with AI : 18 $ → 16,50 € et 216 $ → 198,04 €), sans période de facturation déduite. `hqCountry` = United States.

## (4) Webless : aucun changement

Seuls les montants facturés annuellement, visibles sur la page, restent affichés (549,19 € / 1 099,29 € / 2 199,50 € par mois). Les montants mensuels du script officiel ne sont pas affichés.

## Contrôles relancés

Mêmes garde-fous que la première livraison (copie de travail de PR #71, 23 outils du lot ajoutés) : visitor-copy, parité FR/EN des prix, couverture et qualité des notes FR, amount sanity, pricing-note-guard, pricing-notes, display-currency, plus un contrôle de tutoiement FR par regex dédiée (vous / votre / vos, hors « rendez-vous »). Catégories publiques, 128×128, 1440×900 ≥15 Ko, md5.
