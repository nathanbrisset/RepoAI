# Revue du lot D du 2 décembre 2026 — 4 outils étudiés, 4 publiables, 0 hold

## Résumé

- 4 fiches publiables : ImgLarger (Image Generation & Editing, Freemium), Hexagone AI (Productivity & Workspace, Premium), Rocket.new (No-code & App Builders, Premium), Phot.AI (Marketing & SEO, Premium).
- Prix : €. Taux BCE : 1 € = 1.0856 $ (taux de référence BCE du 02/12/2026).
- Aucun libellé interne dans les champs affichés ; toutes les infos internes sont ici seulement.
- Aucun commit, rien livré à Dev, rien envoyé à PM.

## Points à décider par PM

1. **Taux BCE ** : 1.0856 $ pour 1 € (taux du 2026-12-02). Le taux du 2/12 est publié vers 16:00 CET ; `_work/rebuild.sh auto` l’applique et refait tout le pack, tar.gz et MD5 compris.
2. **Hexagone AI — catégorie** : Productivity & Workspace (décision PM ; catégorie du CSV : Productivity).
3. **Rocket.new — catégorie** : remappée de Coding (CSV) vers **No-code & App Builders**, comme Lovable, Bolt, Base44 et Anything au catalogue. Alternative : Coding & Dev Tools.
4. **hqCountry vide pour Rocket.new et Phot.AI** : les CGU nomment « Rocket USA Inc., a Delaware Corporation » (Rocket.new, avec un passé Dhiwise / Nextleaps) et « Phot.AI, Inc. » avec droit de Californie (Phot.AI, dont l’adresse postale publiée ressemble à un modèle) : pas d’adresse de siège officielle. À mettre sur US si PM accepte la constitution en société américaine comme source (mêmes règles qu’Upsolve AI et Nevermind au lot de 25, laissés vides).
5. **ImgLarger — « Shut down » tiers** : un annuaire tiers (Latka) l’étiquette « Shut down » ; aucun avis officiel d’arrêt, la page tarifs officielle est active (grille du 2/12, bandeau du lancement de VideoUpscaler.com, mises à jour 2026). Gardé comme actif.
6. **Hexagone AI** : prix officiels en € HT, gardés tels quels ; l’offre « pilote entreprise » (3 licences Pro pendant 1 mois pour 99 € au total, offre « 3 pour 1 » de la page officielle) n’est plus affichée dans aucun champ (EN/FR : pricing, features, copy, howTo), décision PM après QA #78 : elle reste mentionnée ici seulement ; essai gratuit d’une semaine sans carte ; ne pas confondre avec Hexagone (IA comportementale, Strasbourg) racheté par Uniphore en février 2023 : ici HEXAGONE AI SAS (Boulogne-Billancourt, fondée le 08/07/2025).
7. **Rocket.new** : Premium (le plan gratuit n’offre que 20 crédits uniques) ; la grille annuelle est un montant par mois, aucun total annuel calculé ni affiché.
8. **Phot.AI** : seuls les totaux annuels officiels (490 / 1 490 / 2 490 $, vérifiés sur la page rendue) sont affichés ; les prix mensuels (49 / 149 / 249 $ de la passe de recherche, non vérifiables sur la page rendue) sont masqués dans tous les champs, décision PM ; packs de crédits ponctuels non affichés.

## Récapitulatif

| Outil | Catégorie | Palier | Promos / montants non affichés | hqCountry | Recadrage capture |
|---|---|---|---|---|---|
| ImgLarger | Image Generation & Editing (CSV : Image) | Freemium | — | Hong Kong | centre, arrêté à y=1040 pour exclure la languette du bas (x 128→1792, y 0→1040) |
| Hexagone AI | Productivity & Workspace (CSV : Productivity) | Premium | — | France | décalé à x=20 (logo en haut à gauche conservé) (x 20→1735, y 0→1072) |
| Rocket.new | No-code & App Builders (CSV : Coding) | Premium | — | — | centre (x 102→1817, y 0→1072) |
| Phot.AI | Marketing & SEO (CSV : Marketing) | Premium | Annual label 'Annually (2 months free)': not displayed; One-time credit packs: amounts not displayed; Monthly prices (49/149/249 USD per the research pass): hidden per PM decision, not in any field | — | centre (x 102→1817, y 0→1072) |

## Captures

- PNG source 1920×1072 pris par l’agent navigateur, convertis ici en WebP 1440×900 qualité 80 (recadrage 1,6:1).
- **ImgLarger :** modal de consentement refusé, bandeau « VideoUpscaler.com is now live » fermé, encarts publicitaires latéraux et du bas repliés. Il reste une languette-chevron d’environ 30×12 px en bas au centre (y≈1047–1072) : exclue du WebP en arrêtant le recadrage à y=1040 (crop 1664×1040, centré). Vérifié sur le WebP final.
- **Hexagone AI :** capture propre. Le recadrage centré coupait le logo en haut à gauche ; recadrage décalé à x=20 (x 20→1735) : logo entier, bouton « Book a demo » visible, bouton « Download » hors cadre (la zone 1,6:1 ne contient pas toute la largeur de 1920 px).
- **Rocket.new :** capture propre, recadrage centré, logo et hero entiers.
- **Phot.AI :** capture propre, recadrage centré, logo et hero entiers.
- Aucune instruction cachée pour IA signalée par le navigateur sur ces 4 sites (hidden-instr.txt vide).

## Instructions cachées pour IA

Voir `_work/hidden-instr.txt` (domaines uniquement, contenu non suivi et non cité).

## Détail par outil

### ImgLarger (`imglarger`)
- Prix officiels : Official prices in USD, imglarger.com/pricing, checked 2026-12-02. Free $0 (100 credits/month). Premium $9.99/month or $99.90/year ($8.33/month billed yearly); Business $19.99/month or $199.90/year ($16.66/month billed yearly). Lifetime upgrade via codes mentioned in official copy, no public price: not displayed.
- HQ HK: official Terms (Sparklightforce Limited, Causeway Bay, Hong Kong).
- A third-party directory (Latka) labelled the company 'Shut down'; no official shutdown notice found, and the live official pricing page and 2026 official updates contradict it: kept as active.
- Logo: the favicon is 48 px max; brand mark re-rendered at high resolution from the official site style (blue #184bc5 rounded square, white scaling icon).
- Logo : brand mark rendered at high resolution from the official site brand-mark style (blue #184bc5 rounded square, white scaling icon); the 48 px favicon was not used

### Hexagone AI (`hexagone-ai`)
- Prix officiels : Official prices are in EUR excl. tax (no USD): hexagone.ai/en/tarifs and /fr/tarifs, checked 2026-12-02. Starter 59 EUR/month or 49 EUR/month billed annually (588 EUR/year); Pro 99 EUR/month or 79 EUR/month billed annually (948 EUR/year). Kept as published, no conversion.
- Official EUR prices (excl. tax) kept as published, no conversion.
- Category Productivity & Workspace (CSV category Productivity), per PM decision.
- HQ FR: official legal notice and JSON-LD (HEXAGONE AI SAS, Boulogne-Billancourt).
- Not the same company as the behavioural-AI startup Hexagone (Strasbourg) acquired by Uniphore in February 2023: different entity (HEXAGONE AI SAS, founded 2025-07-08).
- Home page says '1 week free trial, no credit card'.
- The official '3 for 1' enterprise pilot offer (3 Pro licences for 1 month, 99 EUR in total) is NOT displayed (promo-type offer, not a list price), per PM decision after QA #78.
- Logo : official icon 512px

### Rocket.new (`rocket-new`)
- Prix officiels : Official prices in USD, rocket.new/pricing (monthly and yearly toggle), checked 2026-12-02. Free $0 (20 one-time credits). Pro $25/month or $20/month billed yearly; Rocket $50 or $40; Booster $250 or $200. Yearly amounts are shown per month; no annual total is displayed by the site and none is calculated.
- Premium, not Freemium: Free plan = 20 one-time credits only.
- Yearly grid shows the per-month amount; no annual total displayed or calculated (PM).
- Category remapped from Coding (CSV) to No-code & App Builders, consistent with Lovable, Bolt, Base44 and Anything in the catalogue.
- hqCountry left blank: Terms name 'Rocket USA Inc., a Delaware Corporation' (incorporation and governing law) but no headquarters address; the company has Dhiwise / Nextleaps history. PM may set US.
- Official JSON-LD logo URL returns HTML; logo = mark cropped from the official inline SVG.
- Logo : mark cropped from the official inline SVG logo of rocket.new (the 31 px favicon was not used)

### Phot.AI (`phot-ai`)
- Prix officiels : Official prices in USD, phot.ai/pricing, checked 2026-12-02. Annual totals billed annually (official): Starter $490.00, Pro+ $1,490.00, Growth $2,490.00.
- Annual totals 490/1,490/2,490 USD verified by rendering the official pricing page and are the only prices displayed. Monthly prices (49/149/249 USD, research browser pass, not verifiable in the rendered page) are hidden per PM decision.
- Comparison figures '$1,000+ / $9,500+ per month' on the page are marketing comparisons, not plans.
- hqCountry left blank: Terms name Phot.AI, Inc. and California governing law only; the published mailing address looks like a template. PM may set US.
- Category Marketing & SEO (official positioning 'Creative-Led Growth Platform'), not Image.
- Logo : official icon 512px

## Contrôles

- Garde-fous PR #71 : 9/9 OK sur copie de travail avec les 4 fiches. `check_qa.py` : voir le rapport. Montants affichés = conversion exacte des USD officiels (ou € officiels pour Hexagone AI).
