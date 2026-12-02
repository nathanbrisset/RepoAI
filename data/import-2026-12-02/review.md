# Revue du lot hebdomadaire du 2 décembre 2026 — 25 outils étudiés, 25 publiables, 0 hold

## Résumé

- 25 fiches publiables ; aucun produit arrêté ou douteux (pages officielles toutes accessibles le 2/12 ; aucune annonce d’arrêt).
- Marketing & SEO 7, Coding & Dev Tools 5, Productivity & Workspace 4, Video 2, Customer Support 1, No-code & App Builders 1, Legal 1, Sales & CRM 1, Writing & Content 1, Data & Analytics 1, Meetings & Notes 1 — soit 11 catégories publiques de la taxonomie #71. Freemium 14, Premium 11.
- Prix : €. Taux BCE : 1 € = 1.0856 $ (taux de référence BCE du 02/12/2026).
- Aucun libellé interne dans les champs affichés ; toutes les infos internes (promos, bandeaux, remaps, écarts) sont ici seulement.
- Aucun commit, rien livré à Dev.

## Points à décider par PM

1. **Taux BCE ** : 1.0856 $ pour 1 € (taux du 2026-12-02). Le taux du 2/12 sera publié vers 16:00 CET ; si PM veut le taux du 2/12, il suffit de remplacer `_work/rate.json` puis de relancer `assemble.py`, la simulation des gardes et `write_docs.py` (tous les montants affichés sont recalculés, le tar.gz et son MD5 changent).
2. **VibeCode.surf — décision PM appliquée : palier seul** (Premium, essai de 7 jours, licences par ordinateur), aucun montant affiché (ni 299 $ ni 199 $), aucun lien vers la page de prix dans les champs affichés ni dans la colonne `source` ; `pricing_usd_official` ne contient pas de montant. Montants officiels relevés le 2/12 (référence interne, ici seulement) : Pro 20 $/mois ou 200 $/an par ordinateur ; Teams 15 $/mois ou 150 $/an par ordinateur (à partir de 2 ordinateurs) ; Pro à vie 199 $ en vigueur (annoncé « 299 $ bientôt ») ; Teams à vie 149 $.
3. **Besydr — décision PM appliquée : Premium** (le gratuit n’existe qu’avec le client octomind) ; le texte de pricing indique des licences uniques avec essai de 14 jours et mentionne l’usage gratuit via octomind sans en faire un plan gratuit.
4. **Watari — Free vs essai** : la page d’accueil annonce « 14 jours gratuits, sans carte » alors que la grille tarifaire montre un plan Free (3 tickets/mois). Le pack affiche le plan Free (Freemium), pas l’essai. Enterprise « à partir de 24 000 $/an » non affiché (décision PM : inchangé).
5. **PartGenie — hqCountry vide** : les CGU nomment AuraLoom LLC (société américaine) alors que le pied de page montre une adresse à Shenzhen : ambigu, laissé vide. Catégorie Productivity & Workspace (CSV).
6. **Catégories remappées par rapport au CSV** : Superrelay Productivity → Customer Support ; Arcangel Productivity → Legal ; QuickVOC Productivity → Sales & CRM ; iwantmy.app Coding → No-code & App Builders ; MeetFolks Audio → Meetings & Notes ; Transept AI Text → Writing & Content ; Upsolve AI Data Processing → Data & Analytics ; AdCtrl, Depost AI, Bifura, Parallel AI, Responsly AI, AEOsome, Adject restent en Marketing & SEO ; Flurra et RecPix en Video.
7. **Upsolve AI et Contral — recaptures QA #78** : voir la section captures (éléments promo masqués avant capture).
8. **Prix Transept AI** : prix officiels en € ET en $ ; les € sont affichés tels quels. **Monton** : prix officiels en €, affichés tels quels.
9. **QA.tech** : seul Starter (89 $/mois) est self-serve ; Growth et Enterprise sont présentés comme passant par l’équipe commerciale, sans prix.

## Récapitulatif

| Outil | Catégorie | Palier | Promos / montants non affichés | hqCountry | Recadrage capture |
|---|---|---|---|---|---|
| Depost AI | Marketing & SEO (CSV : Marketing) | Premium | Black Friday 2026 lifetime deal (ends 31 Dec 2026): ignored per PM, not displayed; Yearly toggle '2 months free' without amounts: not displayed | Pakistan | centre (x 102→1817, y 0→1072) |
| Bifura | Marketing & SEO (CSV : Marketing) | Freemium | Launch-week prices until 2026-12-03 (Starter $14.99, Pro $49, Agency $199): not displayed, regular monthly grid shown (PM) | Estonia | centre (x 102→1817, y 0→1072) |
| Flurra | Video (CSV : Video) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| Parallel AI | Marketing & SEO (CSV : Marketing) | Premium | — | United States | centre (x 102→1817, y 0→1072) |
| Watari | Coding & Dev Tools (CSV : Coding) | Freemium | — | India | centre (x 102→1817, y 0→1072) |
| Responsly AI | Marketing & SEO (CSV : Marketing) | Premium | — | — | centre (x 102→1817, y 0→1072) |
| AEOsome | Marketing & SEO (CSV : Marketing) | Freemium | AppSumo deal linked from the site: not used | Estonia | centre (x 102→1817, y 0→1072) |
| QA.tech | Coding & Dev Tools (CSV : Coding) | Premium | — | Sweden | gauche (x 0→1715, y 0→1072) |
| Contral | Coding & Dev Tools (CSV : Coding) | Freemium | Launch annual prices ($119.88 / $499.99) and AppSumo lifetime deal 'from $79': not displayed; Annual prices left empty (PM) | — | centre (x 102→1817, y 0→1072), recapture QA #78 : promo masquée, bulle masquée |
| Superrelay | Customer Support (CSV : Productivity) | Freemium | — | — | centre décalé à gauche (x 90→1805, y 0→1072) pour laisser la bulle de chat flottante hors champ |
| Adject | Marketing & SEO (CSV : Marketing) | Freemium | — | Turkey | centre (x 102→1817, y 0→1072) |
| Monton | Productivity & Workspace (CSV : Productivity) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| Transept AI | Writing & Content (CSV : Text) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| Besydr | Coding & Dev Tools (CSV : Coding) | Premium | — | — | centre (x 102→1817, y 0→1072) |
| VibeCode.surf | Coding & Dev Tools (CSV : Coding) | Premium | Pro lifetime launch price 199 USD shown on the page (announced to rise to 299 USD): no amount displayed, tier only (PM); Pro, Teams monthly/yearly and Teams lifetime amounts: not displayed (tier only, PM) | — | centre (x 102→1817, y 0→1072) |
| Arcangel | Legal (CSV : Productivity) | Premium | — | United States | gauche (x 0→1715, y 0→1072) |
| QuickVOC | Sales & CRM (CSV : Productivity) | Premium | — | United States | centre (x 102→1817, y 0→1072) |
| AdCtrl | Marketing & SEO (CSV : Marketing) | Premium | — | Denmark | centre (x 102→1817, y 0→1072) |
| RecPix | Video (CSV : Video) | Premium | — | — | centre (x 102→1817, y 0→1072) |
| Woomool | Productivity & Workspace (CSV : Productivity) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| PartGenie | Productivity & Workspace (CSV : Productivity) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| Upsolve AI | Data & Analytics (CSV : Data Processing) | Freemium | — | — | centre sous le liseré coloré de 3 px (x 105→1815, y 3→1072), recapture QA #78 |
| Nevermind | Productivity & Workspace (CSV : Productivity) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| iwantmy.app | No-code & App Builders (CSV : Coding) | Freemium | — | — | centre (x 102→1817, y 0→1072) |
| MeetFolks | Meetings & Notes (CSV : Audio) | Premium | — | — | centre (x 102→1817, y 0→1072) |

## Captures

- PNG source 1920×1072 pris par l’agent navigateur, puis convertis ici en WebP 1440×900 qualité 80 (recadrage 1,6:1). Contrôle visuel de chaque WebP (planches de contrôle) : aucun cookie, popup, modal ni bandeau, aucune page vide.
- **upsolve-ai** (recapture du 2 déc. 17:37 après QA #78) : le bandeau noir « LAUNCH MONTH » et la pastille « NEW · LAUNCH MONTH · 30 SEPT TO 13 OCT » (périmée) ont été **masqués dans la page via la console (display:none), aucune autre modification** ; titre du hero complet « Build analytics agents that know your processes. » (animation terminée, sans curseur), panneau Analytics Agent complet et stable. Il reste un liseré coloré de 3 px en haut du PNG (lignes 0 à 2) : recadrage centré sous ce liseré, y 3→1072, x 105→1815, puis 1440×900. Contrôle pixel : premières lignes du WebP claires (≈ 234/238/244), aucune ligne noire ; logotype Upsolve AI, navigation et titre entiers ; aucune pastille ni bandeau promo.
- **depost-ai** et **aeosome** : PNG pris après 45 px de défilement ; plus aucun bandeau promo ; la navigation et le titre du hero sont entiers (le bas de la page est simplement tronqué). Aeosome montre un petit badge Product Hunt dans le hero (élément de la page).
- **transept-ai** : aucun décalage visible dans le PNG ni le WebP (les premières lignes de pixels sont uniformes, la navigation est complète) ; rien à signaler.
- **contral** (recapture du 2 déc. 17:33 après QA #78) : la pastille « Live on AppSumo · Lifetime deal from $79 », le lien « Lifetime deal » de la navigation et la bulle « Help » flottante ont été **masqués dans la page via la console (display:none), aucune autre modification**. Le bouton « Get lifetime access » (sans montant) reste dans le hero, comme sur la page. Recadrage centré x 102→1817, y 0→1072 ; wordmark « Contral » entier ; aucune bulle (zone en bas à droite uniforme), aucun montant. Un texte caché destiné aux agents IA existe sur contral.ai : ignoré, non suivi.
- **superrelay** : bulle d’aide flottante en bas à droite (à partir de x 1821) ; recadrage x 90→1805, bulle hors champ.
- **qa-tech** et **arcangel** : recadrage à gauche (le logotype est à moins de 100 px du bord gauche).
- **flurra** : les blocs pixellisés en bas du hero sont un motif décoratif de la page.
- Fichier de sortie : `screenshots/{slug}.webp`, tous ≥ 15 Ko.

## Instructions cachées pour IA

Détectées par le navigateur sur **depost.ai, superrelay.com, contral.ai** ; ignorées, non suivies, non citées. Domaines listés dans `_work/hidden-instr.txt`. Mon propre balayage du HTML (accueil + tarifs des 25 domaines) n’avait rien trouvé.

## Détail par outil

### Depost AI (`depost-ai`)
- Prix officiels : Official prices in USD, depost.ai/pricing, checked 2026-12-02. Solo $59/month; Pro $99/month; Team $199/month; extra LinkedIn account $59/month (up to 30). 7-day trial, card required. Yearly toggle '2 months free' (no amounts).
- HQ PK: official JSON-LD PostalAddress (Lahore) and Terms (laws of Pakistan, courts of Lahore).
- Logo : official apple-touch-icon 180px

### Bifura (`bifura`)
- Prix officiels : Official prices in USD, bifura.ai/pricing, checked 2026-12-02 (regular monthly prices, PM reference). Full report $14 one-off. Starter $19/month; Pro $59/month; Agency $249/month + $10.99/month per client site. Launch-week prices (Starter $14.99, Pro $49, Agency $199; yearly launch offers $149.90/$490/$1,990) until 2026-12-03 are NOT displayed. Yearly toggle 'Save 17%' without regular yearly amounts.
- HQ EE: official Terms/Privacy (AINOW Group OÜ, Tallinn).
- Logo : official apple-touch-icon 180px

### Flurra (`flurra`)
- Prix officiels : Official prices in USD, flurra.io/pricing, checked 2026-12-02. Free Auto-Cut $0. Starter $19.99/month; Spark $39.99/month; Nova $79.99/month. 3-day card trial on paid plans. Annual toggle 'Save 20%' without amounts (not displayed).
- No official HQ isolated: hqCountry blank.
- Annual 'Save 20%' toggle without amounts: not displayed.
- Logo : official apple-touch-icon 1024px (the 96px favicon was not used)

### Parallel AI (`parallel-ai`)
- Prix officiels : Official prices in USD, withparallel.ai/pricing, checked 2026-12-02. Starter $20/month; Pro $60/month; Max $200/month; Team $75/seat/month; Agency $225/seat/month (2-seat minimum). 5-day trial. Quarterly/annual toggle ('Annual billing includes two months free') without isolated amounts: not displayed.
- Not Parallel Web Systems (parallel.ai). Domain withparallel.ai.
- HQ US: official JSON-LD and Privacy Policy (Parallel AI, Inc., Charlotte, NC).
- Logo : official apple-icon 180px

### Watari (`watari`)
- Prix officiels : Official prices in USD, watari.ai/pricing, checked 2026-12-02. Free $0; Team $150/month (on-demand issue $10); Business $500/month (on-demand $8); Enterprise from $24,000/year (contract, not displayed). Annual toggle '2 months free' without amounts. Final billing currency set at checkout from billing address.
- HQ IN: official Privacy Policy 'Watari is headquartered in India' (BttrLabs Private Limited, Rajkot).
- Home page says '14 days free, no card' while the pricing grid shows a free plan: trial not displayed.
- Enterprise 'from $24,000/year' not displayed (contract).
- Logo : official icon 256px

### Responsly AI (`responsly-ai`)
- Prix officiels : Official prices in USD, responsly.ai/pricing, checked 2026-12-02. Basic $10/month or $100/year per location; Premium $25/month or $250/year per location. 7-day trial, card required.
- No official HQ isolated: hqCountry blank.
- Logo : official apple-icon 472px

### AEOsome (`aeosome`)
- Prix officiels : Official prices in USD, aeosome.com/pricing, checked 2026-12-02. Free $0. Starter $39/month or $390/year; Growth $99 or $990; Scale $249 or $2,490; Agency $499 or $4,990.
- HQ EE: official About page + JSON-LD (AEOsome AI OÜ, Tartu).
- Logo : official icon 512px

### QA.tech (`qa-tech`)
- Prix officiels : Official prices in USD, qa.tech/pricing, checked 2026-12-02. Free Trial $0 (10 credits). Starter $89/month (only self-serve public price). Growth and Enterprise custom via sales (not purchasable online, not priced).
- Only Starter is self-serve (PM); Growth/Enterprise shown as sales-led.
- HQ SE: official JSON-LD PostalAddress (Stockholm).
- Logo : official apple-touch-icon 180px

### Contral (`contral`)
- Prix officiels : Official prices in USD, contral.ai/pricing, checked 2026-12-02. Free $0. Pro $14.99/month; Pro+ $59.99/month. Annual amounts deliberately left empty (PM): regular annual $179.88 / $719.88 and launch annual $119.88 / $499.99 NOT displayed.
- Terms governed by Indian law but no HQ address: hqCountry blank.
- Logo : official apple-touch-icon 180px

### Superrelay (`superrelay`)
- Prix officiels : Official prices in USD, superrelay.com/pricing, checked 2026-12-02 (monthly from the page's data-monthly attributes; annual visible). Free $0. Starter $45/month or $37/month billed $444/year; Pro $99 or $82 ($984/year); Scale $295 or $245 ($2,940/year). Extra seats $10, extra products $15; AI-credit top-ups $10/$25/$50 (not displayed).
- Category remapped from Productivity (CSV) to Customer Support (help desk / live chat / AI support agent).
- No official HQ isolated: hqCountry blank.
- Logo : official icon 192px

### Adject (`adject`)
- Prix officiels : Official prices in USD, adject.ai/pricing, checked 2026-12-02. Free $0. Starter $29/month (+$15/month per extra person); Growth $79/month; Scale $199/month. Yearly toggle '2 months free' without amounts (not displayed).
- Yearly '2 months free' toggle without amounts: not displayed.
- HQ TR: official JSON-LD PostalAddress (Istanbul).
- Logo : official 1500px icon

### Monton (`monton`)
- Prix officiels : Official prices are in EUR (no USD): monton.app/pricing, checked 2026-12-02. Free; Team 29 EUR/month or 19 EUR/month billed annually; Pro 99 or 59; Scale 389 or 259. Kept as published, no conversion.
- Official EUR prices kept as published (no conversion).
- Visible amounts on the page are billed-annually; monthly amounts (29/99/389) read from the official pricing page JS.
- No official HQ isolated: hqCountry blank.
- Logo : official apple-touch-icon 180px

### Transept AI (`transept-ai`)
- Prix officiels : Official prices published in both EUR and USD, transept.ai/pricing, checked 2026-12-02. EUR kept as published (displayed): Free 0, Lite 9, Starter 29, Pro 79, Max 149 per month. USD (reference only, not displayed): $0 / $10 / $33 / $90 / $170.
- Official EUR prices kept as published (USD also published, not displayed, not converted).
- Terms governed by Czech law but no HQ address isolated: hqCountry blank.
- Logo : official icon 512px

### Besydr (`besydr`)
- Prix officiels : Official prices in USD, besydr.com/pricing, checked 2026-12-02. Free $0 with the octomind client. Personal licence $120 one-time (+$60 one-time for another year of updates). Team licence $200/seat one-time (+$100/seat per extra year).
- PM decision: Premium (free use exists only with the octomind client); research notes had Freemium.
- Seller named in Terms of sale (Muvon Un Limited) without country: hqCountry blank.
- Logo : official apple-touch-icon 180px

### VibeCode.surf (`vibecode-surf`)
- Prix officiels : No price displayed (tier only, PM decision). Official amounts are recorded in review.md only.
- PM decision: tier only, no amount displayed and no link to the pricing page (the official page charges 199 USD for lifetime today, announced 299 USD). Official amounts (review only): Pro 20 USD/month or 200 USD/year per computer; Teams 15 USD/month or 150 USD/year per computer; Pro lifetime 199 USD now (299 USD announced); Teams lifetime 149 USD.
- No official HQ isolated: hqCountry blank.
- Logo : official apple-touch-icon 180px

### Arcangel (`arcangel`)
- Prix officiels : Official prices in USD, arcangel.ai/pricing, checked 2026-12-02. Credit $10; provisional patent $150 self-file / $400 attorney-reviewed; non-provisional $1,000 / $5,000; trademark $200 first class (about $450 with attorney review) + $150 per extra class; PCT filing $2,500 and patent licensing $10,000 one-time not displayed. USPTO fees extra.
- Category remapped from Productivity (CSV) to Legal (patent and trademark filing).
- HQ US: official Terms (Arcangel App, Inc., Delaware corporation, East Brunswick NJ).
- Logo : official apple-touch-icon 750px

### QuickVOC (`quickvoc`)
- Prix officiels : Official prices in USD, quickvoc.com/pricing, checked 2026-12-02. Starter $149/month or $1,490/year; Pro $299 / $2,990; Business $549 / $5,490. Extra AI minutes $0.25/min and Google Profile package +$39/month not displayed.
- Category remapped from Productivity (CSV) to Sales & CRM (CRM with AI phone receptionist).
- HQ US: official Terms/Privacy (Baturintech LLC, Glendale CA).
- Logo : mark cropped from the official SVG logo (the 32px favicon was not used)

### AdCtrl (`adctrl`)
- Prix officiels : Official prices in USD, pricing section of adctrl.ai (no /pricing page), checked 2026-12-02. Solo $19/month or $190/year; Pro $39 / $390; Agency $99/user/month or $990/user/year.
- Pricing is in the #pricing section of the home page (the /pricing path returns 404).
- HQ DK: official Terms/Privacy (mondaybrew ApS, Copenhagen).
- Logo : official apple-touch-icon 180px

### RecPix (`recpix`)
- Prix officiels : Official prices in USD, recpix.app/pricing, checked 2026-12-02. Free: every feature, 3 finished videos with watermark. Lifetime $49 one-time.
- No official HQ isolated: hqCountry blank.
- Logo : official apple-icon 180px

### Woomool (`woomool`)
- Prix officiels : Official prices in USD, woomool.ai/pricing, checked 2026-12-02 (monthly from the official pricing JS; annual visible). Free $0 (starter AI credit $5 = 5,000 drops, one-time). Plus $20/month or $216/year; Pro $60/month or $648/year. $1 = 1,000 drops (not displayed).
- No official HQ isolated: hqCountry blank (Korean product name is not HQ evidence).
- Logo : official apple-touch-icon 180px

### PartGenie (`partgenie`)
- Prix officiels : Official prices in USD, partgenie.ai/pricing + FAQ, checked 2026-12-02. Free $0. Pro $29/month (Pro yearly amount not isolated). Team $149/month or $1,484/year, +$29/month per extra seat. Yearly toggle 'Save 20%' (no Pro amount).
- HQ ambiguous (Terms name AuraLoom LLC, a US limited liability company, while the footer shows a Shenzhen address): hqCountry blank.
- Pro yearly amount not isolated: not displayed.
- Logo : official icon 128px

### Upsolve AI (`upsolve-ai`)
- Prix officiels : Official prices in USD, upsolve.ai/pricing, checked 2026-12-02. Free $0 (1,000 one-time credits, $0.10/credit overage). Team $200/month or $160/month billed annually ($0.08 overage); Embedded $2,000 or $1,600 ($0.06 overage). Overage rates not displayed.
- Category from CSV 'Data Processing' mapped to Data & Analytics.
- Freemium = $0 plan with one-time credits and paid overage.
- Upsolve AI, Inc. named, no HQ address: hqCountry blank.
- Logo : official favicon 444px

### Nevermind (`nevermind`)
- Prix officiels : Official prices in USD, nevermind.app/pricing, checked 2026-12-02. Free $0 ($5 of Nevermind AI at signup). Personal $8/month or $6/month billed yearly; Personal Pro $20 or $16 ($15 AI/month); Personal Max $100/month monthly only ($80 AI/month).
- Terms reference ShySystems and US law without an HQ address: hqCountry blank.
- Logo : official apple-icon 180px

### iwantmy.app (`iwantmy-app`)
- Prix officiels : Official prices in USD, iwantmy.app/pricing, checked 2026-12-02. Free $0; Pro $19/month; Business $49/month.
- Category remapped from Coding (CSV) to No-code & App Builders (no-code mobile app builder).
- No official HQ isolated: hqCountry blank.
- Logo : official icon 512px

### MeetFolks (`meetfolks`)
- Prix officiels : Official prices in USD, meetfolks.app/pricing, checked 2026-12-02. Basic $5/month; Plus $10; Pro $20. Credit packs 300/$5, 600/$10, 1,200/$19. Local currency shown at checkout.
- Category remapped from Audio (CSV) to Meetings & Notes.
- Terms governed by Indian law, no HQ address: hqCountry blank.
- Logo : official apple-touch-icon 360px

## Contrôles

- Garde-fous PR #71 : 9/9 OK sur copie de travail avec les 25 fiches. `check_qa.py` : voir le rapport. Montants affichés = conversion exacte des USD officiels (ou € officiels pour Monton et Transept AI). Aucune collision de slug, nom ou domaine avec les fiches de #71.
