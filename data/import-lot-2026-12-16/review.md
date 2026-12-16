# Revue — lot hebdo du 16 décembre 2026 (15 outils)

Construit le 16/12/2026 à 16:45 (Paris). 15 outils étudiés (CSV `2026-12-16-lot.csv`), **15 publiables côté fiche, 0 hold**. Les pages d’accueil et de prix ont été relues le 16/12/2026. Aucun commit, rien livré à Dev ni à PM. Taux : 1 € = 1.0704 $ (taux de référence BCE du 16/12/2026, source eurofxref-daily) — taux du jour du lot. Compteur attendu après ce pack : 1 521 + 15 = **1536** (aucun fichier de compteur trouvé dans l’outillage, donc rien à aligner).

## État par outil

| Outil | Catégorie publique | Palier | Prix | hqCountry | Capture |
|---|---|---|---|---|---|
| Knowmad | Education & Learning | Freemium | USD | — | webp OK |
| Oey! by VoiceTaking | Meetings & Notes | Freemium | USD | ID | webp OK |
| Sunzu | Design & UI | Premium | USD | — | webp OK |
| Brandy | Marketing & SEO | Premium | USD | US | webp OK |
| Behavly | Marketing & SEO | Freemium | USD | — | webp OK |
| Alrighty | Productivity & Workspace | Freemium | USD | — | webp OK |
| Nekomi | Video | Premium | USD | US | webp OK |
| Slatebox | Productivity & Workspace | Freemium | USD | US | webp OK |
| MailManager | Productivity & Workspace | Freemium | USD | — | webp OK |
| GrowDesk | Marketing & SEO | Premium | USD | — | webp OK |
| Ownfeed | Marketing & SEO | Premium | USD | JP | webp OK |
| Bond | Productivity & Workspace | Premium | USD | — | webp OK |
| Mina | Meetings & Notes | Premium | USD | — | webp OK |
| Citable | Marketing & SEO | Freemium | USD | — | webp OK |
| StatsRaven | Data & Analytics | Freemium | USD | ES | webp OK |

## Points de décision pour PM

1. **Taux BCE du 16/12/2026 appliqué (build final).** eurofxref-daily est daté du 16/12/2026 : 1 € = 1.0704 $. Tous les prix convertis depuis l'USD ont été recalculés (2 décimales, half-up).
2. **Prix douteux :** aucun. Aucun outil en palier seul. Aucun prix officiel en € : tous les prix viennent de l’USD.
3. **Knowmad :** la page tarifs indique « US prices » et le JSON-LD de l’accueil déclare priceCurrency USD : traité comme USD (Pro 20 $/mois ou 200 $/an). Catégorie du CSV « Education » : elle n’existe pas seule parmi les catégories publiques (il existe « Education & Learning »), donc **Education & Learning**. Freemium : le wiki est gratuit sur toutes les offres.
4. **Mina et Ownfeed :** noms sans « 2.0 », conformément à la consigne. Les captures d’Ownfeed et de Mina sont d’autres vues officielles du produit, sans « 2.0 » ni « $1 » (voir Captures).
5. **Behavly :** totaux annuels conservés pour Starter (792 $ par an) et Growth (2 496 $ par an), car ils s’affichent pour un visiteur quand le sélecteur Yearly de la section tarifs est sélectionné (« Billed $792 yearly », « Billed $2,496 yearly »). Scale n’affiche aucun total annuel : prix mensuel seul (699 $ par mois).
6. **Freemium (plan gratuit durable) :** Knowmad, Oey, Behavly, Alrighty, Slatebox, MailManager, Citable, StatsRaven.
7. **Premium (pas de plan gratuit durable) :** Sunzu (premier mois de Solo gratuit = essai), Brandy (essai à 1 $, non mentionné), Nekomi (essai de 7 minutes), GrowDesk (vérification gratuite = aimant à prospects), Ownfeed (essai à 1 $, non mentionné), Bond (essai de 14 jours), Mina (« Try Mina free » = essai, aucun plan gratuit durable décrit).
8. **Facturation (leçons QA #82) :** chaque montant indique sa facturation. Slatebox Business : 8 $ par membre et par mois ou 80 $ par membre et par an. Brandy Agency : 75 $ par marque et par mois ou 750 $ par marque et par an. Citable : annuel affiché par mois en facturation annuelle, sans total calculé. Aucune offre de bienvenue ni aucun crédit offert dans le texte ; quotas mensuels d’offre seulement.
9. **Montants ≥ 1 000 € :** seulement dans le champ prix (Sunzu, Brandy, Behavly), jamais dans les fonctionnalités.
10. **Catégories (choix du CSV remappé sur les catégories publiques ; alternative entre parenthèses) :** Knowmad → Education & Learning ; Oey! by VoiceTaking → Meetings & Notes ; Sunzu → Design & UI ; Brandy → Marketing & SEO ; Behavly → Marketing & SEO ; Alrighty → Productivity & Workspace ; Nekomi → Video ; Slatebox → Productivity & Workspace ; MailManager → Productivity & Workspace ; GrowDesk → Marketing & SEO ; Ownfeed → Marketing & SEO ; Bond → Productivity & Workspace ; Mina → Meetings & Notes ; Citable → Marketing & SEO ; StatsRaven → Data & Analytics. Mina et Oey : Meetings & Notes (alternative Productivity & Workspace).
11. **hqCountry (source officielle relue le 16/12) :** renseigné pour 6 outils : Oey! by VoiceTaking ID (politique de confidentialité (Helpedby AI, Jakarta, Indonésie)) ; Brandy US (mentions légales (Brandilite LLC, Harrisonville, Missouri)) ; Nekomi US (pied de page officiel : « © 2026 Nekomi · San Francisco », « Made in San Francisco ») ; Slatebox US (CGU (« Slatebox LLC, a Minnesota company »)) ; Ownfeed JP (pied de page officiel : entreprise individuelle, Kanagawa, Japon) ; StatsRaven ES (données structurées JSON-LD du site (Orihuela, Alicante, Espagne)). **Vide pour 9 outils**, sans source officielle de siège : Knowmad, Sunzu, Behavly, Alrighty, MailManager, GrowDesk, Bond, Mina, Citable.
12. **Tags FR :** le pack ne contient pas de champ tags_fr ; les libellés FR sont produits à l’affichage par le code du site (lib/i18n/tags.ts). Plusieurs tags de ce lot restent en anglais ou à moitié traduits : action-items → « action items », ai-visibility → « IA visibility », brand-visibility → « brand visibility », follow-ups → « follow ups », synthetic-users → « synthetic users », et categorization, heatmaps, inbox, whiteboard, desktop inchangés. devtools est traduit « outils dev » et non « outils de développement ». Correction à faire côté code du site, pas dans ce pack.
13. **Titres d’étapes :** les 108 étapes ont été contrôlées (limite de 90 caractères du script d’import) : aucun titre tronqué. Le « ! » de « Oey! » coupait le titre de la première étape ; un titre complet est fourni pour cette étape.
14. **Instructions cachées pour agents IA :** aucune trouvée dans les pages d’accueil et de prix ni dans les fichiers llms.txt des 15 domaines. Aucun domaine à signaler.
15. **Holds :** aucun.

## Captures

- Les 15 PNG 1920×1072 ont été reçus, convertis en WebP 1440×900 qualité 80 (tous ≥ 15 Ko). Chaque webp final a été regardé.
- **Sunzu :** bandeau d’annonce fixe en bas (à partir de y=1034) exclu par un recadrage arrêté à y=1030 ; logo et bouton de thème en haut à droite entiers.
- **Ownfeed : corrigée.** Le hero de l’accueil montre « Try for $1 », « $1 today, then $39/month » et la pastille « Ownfeed version 2.0 », et ces éléments ne peuvent pas être fermés. Solution retenue : autre vue officielle du produit, la page ownfeed.dev/check (« Find who's asking for your product »), capturée en PNG 1920×1072 le 16/12/2026. Le logo Ownfeed est visible en haut à gauche grâce à un recadrage à gauche (x 0→1715), car le recadrage centre le coupait. La vue ne montre ni « $1 », ni « 2.0 », ni bandeau, popup, bannière cookies ou bulle de chat. Aucun masquage n’a été nécessaire. Ancienne capture du hero conservée dans work/alt/ownfeed-hero-original.png (hors pack).
- **Alrighty : corrigée.** La pastille d’annonce « NEW Introducing Alrighty » au-dessus du titre a été masquée avec la couleur de fond (blanc, rectangle x 838→1066, y 188→234 sur le PNG 1920×1072), sans toucher au reste. Le logo est entier. Ancienne version conservée dans work/alt/alrighty-original.png (hors pack).
- **Mina : corrigée.** L’illustration du hero de l’accueil montre l’annonce « Mina 2.0 is here ». Solution retenue : autre vue officielle du produit, la page getmina.ai/product/ai-notetaker (« No manual notes or recap emails, ever. »), capturée en PNG 1920×1072 le 16/12/2026. Le logo Mina est entier dans la barre de navigation. La vue ne montre ni « 2.0 », ni annonce, ni promo, ni prix à 1 $, ni aucun autre interdit (le bouton « Try Mina free » est un essai gratuit standard). Recadrage centre. Ancienne capture du hero conservée dans work/alt/mina/mina-hero-original.png (hors pack).
- **Knowmad :** petite pastille « Now on the web, iPhone and Android », simple information de disponibilité, pas une promo.
- Les autres captures sont propres : pas de login, captcha, bannière cookies, popup, modal, pub, bandeau promo ou d’annonce, ni bulle de chat ; logos entiers, hero stable. Les mentions d’essai gratuit standard (Bond, StatsRaven, Nekomi, Mina) sont acceptées. Les badges Product Hunt (Brandy, Mina) ne sont pas des promos.
- **Revue des 15 webp (16/12/2026) :** chaque webp final a été regardé pour repérer « 2.0 », un bandeau d’annonce, une promo ou un prix à 1 $. Seule la capture Mina était concernée ; elle est corrigée. Knowmad : petite pastille « Now on the web, iPhone and Android », information de disponibilité, pas une annonce ni une promo. Slatebox : « Checkout v2 » est le nom d’un tableau dans la démo du produit, pas une version annoncée. MailManager : « Paid plans from $2 a month » est le tarif normal. Aucun autre webp ne montre « 2.0 », un bandeau d’annonce, une promo ou un prix à 1 $.

## Logos

- Knowmad : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Oey! by VoiceTaking : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Sunzu : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Brandy : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Behavly : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Alrighty : official site icon (SVG, rendered at 128 px)
- Nekomi : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Slatebox : official site icon (SVG, rendered at 128 px)
- MailManager : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- GrowDesk : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Ownfeed : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Bond : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Mina : official site icon 128px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Citable : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- StatsRaven : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)

Tous en PNG 128×128, fond blanc, icônes officielles (aucun favicon agrandi ; les icônes plus grandes sont réduites). Contrôle visuel de la planche de contact : OK.

## Récapitulatif des conversions

Voir `fx-notes.md`.

## Détail par outil

### Knowmad (`knowmad`)
- Prix officiels : Official pricing (USD, tryknowmad.com/pricing/, 2026-12-16): Free $0 to start (wiki free on every plan; 4 podcast episodes, once). Pro $20 a month, or $200 a year. 'US prices; the App Store and Google Play show yours.' Homepage JSON-LD priceCurrency USD.
- Category from the CSV (Education) mapped to the public category Education & Learning (Education alone is not a public category).
- 'US prices' on the pricing page, and the homepage JSON-LD declares priceCurrency USD: treated as USD.
- Freemium: wiki pages are free on every plan (durable free plan).
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Oey! by VoiceTaking (`oey`)
- Prix officiels : Official pricing (USD, voicetaking.com/oey, Pricing section, 2026-12-16): Oey! Free $0 (daily typed journal; first 7 minutes of meetings). Oey! Pro $10 /month or $68 /year. 'Prices in US dollars'.
- Category from the CSV (Productivity) mapped to the public category Meetings & Notes; alternative Productivity & Workspace.
- Freemium: the daily typed journal is free every day (durable); the first 7 minutes of meetings are a one-time allowance.
- 'Prices in US dollars'.
- hqCountry ID : politique de confidentialité (Helpedby AI, Jakarta, Indonésie)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Sunzu (`sunzu`)
- Prix officiels : Official pricing (USD, sunzu.com/pricing/, 2026-12-16): Solo $20 / month or $192 a year (first month free); Team $100 / month or $960 a year (billed yearly at $960); Enterprise from $2,000 / month. FAQ: 'by card in US dollars'.
- Category from the CSV (Design) mapped to the public category Design & UI.
- Premium: the first free month on Solo is a trial; no durable free plan.
- Yearly amounts (192, 960) in the pricing page data attributes and JSON-LD (yearly toggle); USD stated in the FAQ.
- Enterprise 'from $2,000 per month' is >= 1,000 € after conversion: kept in the pricing field only.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre, arrêté à y=1030 pour exclure un élément en bordure (x 136→1784, y 0→1030)

### Brandy (`brandy`)
- Prix officiels : Official pricing (USD, hibrandy.com/pricing, 2026-12-16): Starter $100 /mo billed monthly, or $1,000 a year; Growth $300 /mo, or $3,000 a year; Enterprise monthly retainer $1,000, $3,000 or $6,000; Agency $75 per client brand / mo, or $750 a brand a year, 5-brand minimum. 3-day trial for $1 on the first Starter plan (paid trial, not displayed). 'billed upfront in US dollars'.
- Category from the CSV (Marketing) mapped to the public category Marketing & SEO.
- Premium: the 3-day Starter trial costs $1 (paid trial), not mentioned anywhere.
- Yearly totals displayed ($1,000, $3,000 a year; Agency $750 a brand a year).
- Starter, Growth and Enterprise yearly/monthly amounts are >= 1,000 € after conversion: kept in the pricing field only.
- hqCountry US : mentions légales (Brandilite LLC, Harrisonville, Missouri)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Behavly (`behavly`)
- Prix officiels : Official pricing (USD, behavly.io homepage Pricing section, 2026-12-16): Free $0 / month, no credit card. Starter $79 / month billed monthly, or $66/month billed yearly ($792/year); Growth $249 / month, or $208/month billed yearly ($2,496/year); Scale $699 / month, or $583/month billed yearly ($6,996/year). Monthly/Yearly toggle visible on the pricing section: with Yearly selected, Starter shows 'Billed $792 yearly' and Growth 'Billed $2,496 yearly'; Scale shows '$583 / month' and 'Custom limits on request', no yearly total. 'Prices in USD, excluding VAT'.
- Category from the CSV (Marketing) mapped to the public category Marketing & SEO.
- Behavly: the pricing section has a Monthly/Yearly toggle visible to visitors. With Yearly selected, Starter shows 'Billed $792 yearly' and Growth 'Billed $2,496 yearly' (checked in a rendered browser on 2026-12-16): yearly totals kept for Starter and Growth. Scale shows no yearly total in either position ('Custom limits on request'): Scale monthly price only.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Alrighty (`alrighty`)
- Prix officiels : Official pricing (USD, alrighty.me/pricing, 2026-12-16): Free $0 for as long as you like; Pro $19 a month; Enterprise custom. No annual billing shown. Homepage JSON-LD priceCurrency USD. Referral: a free month of Pro per invited friend (not displayed).
- Category from the CSV (Productivity) mapped to the public category Productivity & Workspace.
- Freemium: Free '$0 for as long as you like'. Monthly billing only.
- Referral reward (a free month of Pro per invited friend) not mentioned.
- hqCountry vide
- Logo : official site icon (SVG, rendered at 128 px)
- Capture : centre (x 102→1817, y 0→1072)

### Nekomi (`nekomi`)
- Prix officiels : Official pricing (USD, nekomi.ai/pricing, 2026-12-16): Transcript $10/month or $96 billed once a year; Transcript Plus $25/month or $240/year; Starter $15/month or $120/year; Creator $28/month or $216/year; Professional $58/month or $576/year; Enterprise on request. Free trial: 7 minutes, no card. JSON-LD USD.
- Category from the CSV (Video) = public category Video.
- Premium: 7-minute free trial only.
- Monthly amounts from the Monthly toggle (data-monthly); yearly totals displayed ('billed once a year').
- hqCountry US : pied de page officiel : « © 2026 Nekomi · San Francisco », « Made in San Francisco »
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Slatebox (`slatebox`)
- Prix officiels : Official pricing (USD, slatebox.com/plans/, 2026-12-16): Free $0; Slatebox Pro $5 a month or $50 a year; Slatebox Business $8 per member per month or $80 per member per year; self-hosted free; prepaid top-up from $10. 'Amounts on this page are in US dollars'.
- Category from the CSV (Productivity) mapped to the public category Productivity & Workspace.
- Freemium: free open-source plan.
- Business is priced per member: monthly ($8 per member per month) and yearly ($80 per member per year) both displayed.
- 'Amounts on this page are in US dollars'.
- hqCountry US : CGU (« Slatebox LLC, a Minnesota company »)
- Logo : official site icon (SVG, rendered at 128 px)
- Capture : centre (x 102→1817, y 0→1072)

### MailManager (`mailmanager`)
- Prix officiels : Official pricing (USD, mailmanager.site/pricing/, 2026-12-16): Free $0, no card; Low $2 / month; Mid $4 / month; High $8 / month; one-time bulk packs 500 credits $3, 2,000 credits $5, 5,000 credits $8. Monthly only. JSON-LD USD.
- Category from the CSV (Productivity) mapped to the public category Productivity & Workspace.
- Freemium: durable Free plan. Monthly billing only.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### GrowDesk (`growdesk`)
- Prix officiels : Official pricing (USD, growdesk.io homepage Pricing section, 2026-12-16): free check; AI report $49 once; Starter $79 /month; Growth $189 /month; Pro $449 /month. 'Plans are monthly, with no setup fee and no contract.' JSON-LD USD.
- Category from the CSV (Marketing) mapped to the public category Marketing & SEO.
- Premium: the free check is a lead magnet, not a durable free plan. Monthly plans only.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Ownfeed (`ownfeed`)
- Prix officiels : Official pricing (USD, ownfeed.dev/pricing, 2026-12-16): Monthly $39 / month; 3 months $89. Trial $1 / 1 day then $39/month (paid trial, not displayed). 'Prices in USD'. No annual plan.
- Name without '2.0' (PM instruction).
- Premium: the only trial is a 1-day trial for $1 (paid trial), not mentioned.
- 'Prices in USD'.
- hqCountry JP : pied de page officiel : entreprise individuelle, Kanagawa, Japon
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : gauche (x 0→1715, y 0→1072)

### Bond (`bond`)
- Prix officiels : Official pricing (USD, bondapp.io/pricing/, 2026-12-16): Free 14-day trial; Bond $49/mo (20,000 credits), $99 (40,000 credits), $199 (80,000 credits); Enterprise custom. Monthly only. JSON-LD USD.
- Category from the CSV (Productivity) mapped to the public category Productivity & Workspace.
- Premium: 14-day free trial. Monthly billing only.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Mina (`mina`)
- Prix officiels : Official pricing (USD, getmina.ai/pricing, 2026-12-16): Pro $20 /month (2,000 credits a month); Enterprise custom. 'Start free, no credit card required.' Monthly only. JSON-LD USD.
- Name without '2.0' (PM instruction).
- Category from the CSV (Productivity) mapped to the public category Meetings & Notes; alternative Productivity & Workspace.
- Premium: 'Start free' is presented as trying before paying; no durable free plan described. Monthly billing only.
- hqCountry vide
- Logo : official site icon 128px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Citable (`citable`)
- Prix officiels : Official pricing (USD, getcitable.com/pricing, 2026-12-16): Free account $0 (200 credits a month); Audit $99/month or $83 /month billed annually; Optimize $299/month or $249 /month billed annually; Grow $799/month or $666 /month billed annually; Scale custom. Credit packs 1,000 for $30, 5,000 for $140, 20,000 for $500. 7-day trial on Audit and Optimize. Monthly amounts in JSON-LD.
- Category from the CSV (Marketing) mapped to the public category Marketing & SEO.
- Freemium: durable free account (200 credits a month).
- Annual prices displayed as per-month amounts billed annually (83, 249, 666); monthly prices (99, 299, 799) in the page JSON-LD. Annual totals not displayed, nothing calculated.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### StatsRaven (`statsraven`)
- Prix officiels : Official pricing (USD, statsraven.com/pricing/, 2026-12-16): Free $0 (1 project); Core $49 once, plus VAT (3 projects, 1 year of updates); add-ons Project pack $29, Alerts $29, Share $19; updates after the first year $19 a year, plus $5 for each project pack. 30-day free trial, no card. 'Prices are in US dollars and exclude VAT'.
- Category from the CSV (Data Processing) mapped to the public category Data & Analytics.
- Freemium: Free for one project.
- 'Prices are in US dollars and exclude VAT.' One-time license; planned Cluster pricing not mentioned (not available yet).
- hqCountry ES : données structurées JSON-LD du site (Orihuela, Alicante, Espagne)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

## Contrôles

- Gardes 45, 50, 52, 53, 54, 58, 59, 60, 65, 70 : OK sur la copie de travail avec les 15 fiches. `check_copy.py` : 0 erreur. `check_qa.py` : 0 erreur sur N 15. Montants affichés = conversion exacte des montants officiels (ou € officiels), taux 1.0704 $.
