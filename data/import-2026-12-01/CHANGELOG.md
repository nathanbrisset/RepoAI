# Changelog — deliver-23 (lot A du 1er décembre 2026)

Mise à jour après les décisions PM sur les 4 points soulevés à la première livraison. Les noms et la disposition des fichiers restent les mêmes. `md5.json` et `deliver-23.tar.gz` ont été reconstruits.

## (5) Corrections QA (#75), 1er déc. 2026 en soirée

Version précédente : `deliver-23.tar.gz` MD5 `2779d61dc9916924883c435be0b7fed2`. Nombre de publiables inchangé : **23** (0 hold).

1. **Tags publics seulement.** Retirés de `lot-23.csv` (colonne `tags`) : `established`, `new-not-in-catalogue`, `new-30d` et tout tag de statut / promo / date / source (dont `promo-black-friday-ends-2026-12-01`, `promo-starter-first-3-seats`). Il ne reste que des tags de catégorie ou d’usage **déjà utilisés par des fiches existantes de PR #71** (les tags absents du catalogue, comme `how-to`, `mit`, `local-first`, `spaced-repetition`, `unified-api`, `openclaw`, `humanizer`, `account-research`, `walkthrough`, ont été retirés). Guidde (2 → 4 tags) et WriteNinja (retrait de `text`) complétés par des tags du catalogue. `copy-23.json` porte désormais un champ `tags` identique à la colonne du CSV. Aucun tag interne ne figure dans `features-*.json` ni dans les champs affichés.
2. **DronaHQ.** Le bandeau Black Friday −5 % vu sur le site est noté dans `review.md` et dans `flags` / `promos` de `copy-23.json` (jamais affiché comme prix). La capture a été refaite : le nouveau PNG ne montre aucun bandeau. `screenshots/dronahq.webp` régénéré (recadrage centre).
3. **RemNote FR.** Incohérence trouvée : `howTo_fr[2]` disait « Pro with AI » (libellé anglais) alors que `short_fr`, `features_fr[2]`, `features_fr[3]` et `pricing_fr` disaient « Pro avec IA ». `howTo_fr[2]` corrigé en « Passe à Pro ou Pro avec IA pour les outils PDF et davantage de crédits IA. » ; libellé aligné sur celui corrigé côté Dev. Les champs EN gardent « Pro with AI ». Tutoiement conservé ; montants (7,33 € / 88,02 € ; 16,50 € / 198,04 €) et palier Freemium inchangés. Retiré aussi : « aucun montant n’est indiqué pour [les offres à vie et éducation] ».
4. **Phrases internes retirées** (EN et FR) : « No amounts are given because the monthly and yearly figures are not fully confirmed » / « Aucun montant n’est indiqué car … ne sont pas entièrement confirmés » (TestSprite, Agenda Hero, SparrowDesk, WriteNinja), « No amounts are given for Pro and Team because the page shows figures that do not match each other » (Beacon), et les phrases équivalentes « No amount is given here » / « Aucun montant n’est indiqué ici » dans `features_en[3]` et `features_fr[3]` (TestSprite, Agenda Hero, SparrowDesk, WriteNinja, Beacon) ; Scalekit : « (figures from the official site) » / « (chiffres du site officiel) ». Ces fiches affichent maintenant le palier seul, sans amorce de justification. Le contenu de `fx-notes.md` et de `review.md` (qui explique pourquoi) est inchangé.
5. **Captures.** Guidde et Rankhog recapturés (nouveaux PNG 1920×1072) ; DronaHQ aussi. Webp 1440×900 q80 refaits avec un recadrage **calé à gauche** pour Guidde et Rankhog (garde le wordmark « guidde. » / « Rankhog » et le hero entiers ; seul le bouton de menu à l’extrême droite est rogné) et centre pour DronaHQ. `md5.json` mis à jour (3 captures).

Mise à jour de `copy-23.json`, `lot-23.csv`, `features-*-23.json`, `md5.json`, `README.md`, `review.md`, `CHANGELOG.md`. Garde-fous PR #71 (visitor-copy, parité, couverture/qualité FR, amount sanity, pricing-note-guard, pricing-notes, display-currency, tutoiement) relancés : tous OK ; contrôles perso (devises, tutoiement, tags, phrases internes, md5, dimensions) : 0 erreur.

---

Historique de la livraison précédente :

## (1) Episode : Premium (changement)

Le palier passe de Freemium à **Premium**, comme Motionflare : l’offre à 0 € est un solde unique de 2 500 crédits, pas une allocation gratuite durable.

- `lot-23.csv` : colonne `pricing` = Premium (au lieu de Freemium).
- `copy-23.json` : `pricing_label` = Premium ; `pricing_en`, `pricing_fr`, `features_en[3]`, `features_fr[3]`, `howTo_en[0]`, `howTo_fr[0]`, `pricing_usd_official` et `flags` réécrits pour le dire clairement. Les montants (54,09 €, 145,78 €, 457,50 €, packs 18,34 €) sont inchangés, au taux BCE du 1er déc. 2026 (1 € = 1,0907 $).
- `features-en-23.json` et `features-fr-23.json` : 4ᵉ point aligné.
- `README.md` et `review.md` : Episode retiré de l’arbitrage et ajouté aux paliers Premium.

## (2) Scalekit : palier « Scale » (déjà conforme, confirmé)

Le palier à 699 $ (640,87 €/mois) était déjà intitulé **Scale** dans les champs EN et FR affichés, comme sur la page officielle, et non « Enterprise ». Enterprise reste l’offre sur mesure, sans prix public. Aucun changement de texte affiché ni de montant. Mention confirmée dans `review.md`.

## (3) RemNote : aucun changement

Les deux montants officiels restent affichés tels quels (8 $/mois → 7,33 €/mois et 96 $ facturés à l’année → 88,02 € ; Pro avec IA : 18 $ → 16,50 € et 216 $ → 198,04 €), sans période de facturation déduite. `hqCountry` = United States.

## (4) Webless : aucun changement

Seuls les montants facturés annuellement, visibles sur la page, restent affichés (549,19 € / 1 099,29 € / 2 199,50 € par mois). Les montants mensuels du script officiel ne sont pas affichés.

## Contrôles relancés

Mêmes garde-fous que la première livraison (copie de travail de PR #71, 23 outils du lot ajoutés) : visitor-copy, parité FR/EN des prix, couverture et qualité des notes FR, amount sanity, pricing-note-guard, pricing-notes, display-currency, plus un contrôle de tutoiement FR par regex dédiée (vous / votre / vos, hors « rendez-vous »). Catégories publiques, 128×128, 1440×900 ≥15 Ko, md5.
