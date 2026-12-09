# Revue — lot hebdo du 9 décembre 2026 (17 outils)

Construit le 09/12/2026 à 17:14 (Paris). 17 outils étudiés (CSV `2026-12-09-lot.csv`), **17 publiables côté fiche, 0 hold**. Les pages d’accueil et de prix ont été relues le 09/12/2026. Aucun commit, rien livré à Dev ni à PM. Taux : 1 € = 1.0880 $ (taux de référence BCE du 09/12/2026, source eurofxref-daily) — taux du jour du lot. Compteur attendu après ce pack : 1 504 + 17 = **1521** (aucun fichier de compteur trouvé dans l’outillage, donc rien à aligner).

## État par outil

| Outil | Catégorie publique | Palier | Prix | hqCountry | Capture |
|---|---|---|---|---|---|
| Wafflenote | Meetings & Notes | Premium | USD | — | webp OK |
| Chui | Meetings & Notes | Freemium | palier seul | US | webp OK |
| Trotta Mail | Security | Freemium | USD | US | webp OK |
| Localhero.ai | Coding & Dev Tools | Freemium | USD | SE | webp OK |
| pagent | Marketing & SEO | Premium | EUR | DE | webp OK |
| Alesia | Security | Freemium | EUR | — | webp OK |
| Ante | Productivity & Workspace | Freemium | USD | AU | webp OK |
| CLIPZO | Video | Premium | USD | — | webp OK |
| ArcDemo | Marketing & SEO | Freemium | USD | — | webp OK |
| Landbase | Data & Analytics | Premium | USD | US | webp OK |
| OfinTech Desk | Finance & Accounting | Freemium | USD | — | webp OK |
| Agnost AI | Coding & Dev Tools | Freemium | USD | — | webp OK |
| Morrow | Productivity & Workspace | Freemium | USD | — | webp OK |
| Encoded Brands | Marketing & SEO | Freemium | USD | US | webp OK |
| HelpRange | Productivity & Workspace | Freemium | USD | — | webp OK |
| Signal by Vouch | Marketing & SEO | Premium | USD | — | webp OK |
| Aera | AI Agents | Freemium | USD | — | webp OK |

## Points de décision pour PM

1. **Taux BCE du 09/12/2026 appliqué (build final).** eurofxref-daily est daté du 09/12/2026 : 1 € = 1.0880 $. Tous les prix convertis depuis l'USD ont été recalculés (2 décimales, half-up). Les € officiels de pagent et Alesia restent tels quels ; Chui reste en palier seul.
2. **Chui : palier seul (Freemium), aucun montant.** La page tarifs affiche des € pour un visiteur européen et des $ pour un visiteur américain (« Store prices can differ »), donc la devise officielle n’est pas fiable. Plan gratuit durable lu (10 réunions par mois, 30 jours d’historique) → Freemium ; Chui Pro et l’offre entreprise sont décrits sans montant. Les montants de référence restent dans `pricing_usd_official`.
3. **Premium maintenu (pas de plan gratuit durable) :** Wafflenote (3 premières réunions gratuites = essai), pagent (essai de 7 jours), CLIPZO (essai de 7 jours de Pro), Landbase (aucun plan gratuit durable), Signal by Vouch (essai de 14 jours).
4. **Freemium confirmé :** Trotta Mail, Localhero.ai (gratuit sans limite de durée pour l’open source et les projets perso), Alesia (gratuit jusqu’à 10 utilisateurs), Ante, ArcDemo, OfinTech Desk (offre gratuite et auto-hébergement gratuit), Agnost AI, Morrow (2 sièges), Encoded Brands, HelpRange, Aera (gratuit avec son propre modèle connecté).
5. **Prix officiels en € gardés tels quels (aucune conversion) :** pagent (hors TVA, mensuel et annuel affiché par mois) et Alesia (par siège ; prix annuels facturés d’avance). Comme le précédent de QA #80 (€ affichés par un sélecteur de devise), ils sont conservés tels que publiés.
6. **Signal by Vouch :** totaux annuels exacts affichés (439 $ et 1 799 $) ; les équivalents mensuels arrondis de la page (37 $ et 149 $) ne sont pas utilisés.
7. **Montants ≥ 1 000 € :** seulement dans le champ prix (Trotta Mail, Localhero.ai, CLIPZO, Signal by Vouch, Aera), jamais dans les fonctionnalités.
8. **Catégories (choix du CSV remappé sur les 25 publiques ; alternative entre parenthèses) :** Wafflenote Meetings & Notes (Productivity & Workspace) ; Chui Meetings & Notes (Productivity & Workspace) ; Trotta Mail Security (AI Agents, Productivity & Workspace) ; Alesia Security (Coding & Dev Tools) ; OfinTech Desk Finance & Accounting (Data & Analytics) ; Aera AI Agents (Productivity & Workspace) ; Landbase Data & Analytics (Sales & CRM) ; Agnost AI Coding & Dev Tools (Data & Analytics).
9. **hqCountry (source officielle relue le 09/12, décision du 09/12 à 09:35) :** renseigné pour 7 outils : Chui US (mentions légales des CGU (Generative Chaos LLC, Austin, Texas)) ; Trotta Mail US (page « made by » du site (Trotta Technologies, Inc., San Francisco)) ; Localhero.ai SE (pied de page officiel : « Made in Stockholm, Sweden ») ; pagent DE (mentions légales du site (aihumin GmbH, Bonn)) ; Ante AU (CGU (Adaca One Pty Ltd, société australienne, ACN)) ; Landbase US (adresse américaine dans le pied de page de la page tarifs (Palo Alto, CA)) ; Encoded Brands US (CGU (Estuary Group LLC, droit californien)). **Vide pour 10 outils :** OfinTech Desk et Morrow (consigne), **HelpRange** et **Alesia** (décision : pas de source officielle solide de siège ; HelpRange reposait sur « Made in Poland » et le bureau du DPO, Alesia sur la société mère seatbase Technologies GmbH), et les outils sans source officielle (Wafflenote, CLIPZO, ArcDemo, Agnost AI, Signal by Vouch, Aera).
10. **Slug de Localhero.ai :** `localhero-ai` (décision confirmée). Le PNG de l’agent de capture s’appelle `localheroai.png` ; l’alias le lit et le webp est produit sous `localhero-ai.webp` (logo et webp = id de la fiche).
11. **Instructions cachées pour agents IA** (jamais suivies, texte non cité, aucun hold proposé) : les domaines **trotta.email**, **localhero.ai**, **getalesia.com**, **helprange.com** et **pagent.ai** en contenaient (pagent.ai publie aussi un `llms.txt`, fichier public non ouvert). Aucun autre domaine à signaler. Elles ne changent ni l’existence des produits ni leurs prix.
12. **Holds :** aucun.

## Delta QA #82 (09/12/2026, 17:14)

- **M3 — Alesia :** 5 € et 8 € par siège et par mois sont les tarifs en **facturation annuelle** (sélecteur Annual, défaut de la page) ; le sélecteur Monthly affiche **6 €** (Pro) et **10 €** (Business) par utilisateur actif et par mois. Vérifié le 09/12 sur getalesia.com/en/pricing : la capture de la QA (`pr82-official-alesia-monthly.png`) montre le sélecteur Monthly avec 6 € et 10 € ; le HTML statique de la page (état Annual) et les données de traduction du site confirment les libellés « per seat / month », « per active user / month » et « billed monthly in arrears for active users ». Le texte affiché précise maintenant « en facturation annuelle » et ajoute les tarifs mensuels (prix officiels en €, non convertis).
- **M4 — ArcDemo :** une source officielle donne bien le prix annuel de l’éditeur supplémentaire : le bundle JavaScript du site (`arcdemo.io/assets/index-*.js`, objet de tarifs `Ko.team.seatPrice = {month: 49, year: 39}`) et le texte généré « then $49 per extra editor ($239 and $39 billed annually) ». 39 $ ÷ 1,0880 = **35,85 €** (half-up). Le texte affiché précise donc « 45,04 € en facturation mensuelle ou 35,85 € en facturation annuelle ».
- **M5 — Landbase :** « 1 000 crédits offerts pour démarrer » retiré du texte affiché (EN et FR). Capture `screenshots/landbase.webp` regardée : aucune mention de crédits offerts, de promo, de popup, de bannière cookies ni de chat (le bouton « Start for free » est un simple appel à l’action).


## Logos

- Wafflenote : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Chui : official site icon 256px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Trotta Mail : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Localhero.ai : official site icon 152px (touch icon declared in the page, reduced to 128 px, never enlarged)
- pagent : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Alesia : official site icon (SVG, rendered at 128 px)
- Ante : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- CLIPZO : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- ArcDemo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Landbase : official site icon 256px (touch icon declared in the page, reduced to 128 px, never enlarged)
- OfinTech Desk : official site icon 512px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Agnost AI : official site icon 1024px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Morrow : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Encoded Brands : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- HelpRange : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Signal by Vouch : official site icon (SVG, rendered at 128 px)
- Aera : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)

Tous en PNG 128×128, fond blanc, icônes officielles (aucun favicon agrandi ; les icônes plus grandes sont réduites). Contrôle visuel de la planche de contact : OK.

## Captures

- Les 17 PNG 1920×1072 ont été reçus (aucun doublon md5), convertis en WebP 1440×900 qualité 80 (tous ≥ 15 Ko, aucun doublon md5). Contrôle visuel de chaque webp (planche de contact et zooms des coins) : logos et wordmarks entiers, hero chargé, pas de popup ni de bandeau cookies.
- **Recadrages :** Wafflenote, Alesia, Ante et Encoded Brands en « gauche » (x 0→1715) parce que le recadrage centre (x 102→1817) coupait le wordmark en haut à gauche (Wafflenote, Alesia, Ante) ou le titre « Keep any AI on-brand. » (Encoded Brands). Les 13 autres en « centre ».
- **Localhero.ai :** PNG source `localheroai.png` (alias), webp `localhero-ai.webp`.
- Les mentions d’essai gratuit standard visibles sur certaines captures (wafflenote, localheroai, pagent, clipzo, signal-by-vouch) sont acceptées. Aucune capture ne montre d’essai à 1 $ ni de crédit offert.

## Récapitulatif des conversions

Voir `fx-notes.md`.

## Détail par outil

### Wafflenote (`wafflenote`)
- Prix officiels : Official pricing (USD, wafflenote.com/pricing, 2026-12-09): Free = first 3 meetings free, no card (a trial of the full product, not a durable free plan). Pro $15 per person per month, or $12 per person per month billed yearly ($144 a year). 'Prices in US dollars, per person.'
- Category from the CSV (Productivity) mapped to the public category Meetings & Notes; alternative Productivity & Workspace.
- Premium: the first 3 free meetings are a trial of the full product, not a durable free plan.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : gauche (x 0→1715, y 0→1072)

### Chui (`chui`)
- Prix officiels : Official pricing (chui.io/pricing, 2026-12-09): Free 10 meetings per month, 30 days of history. Chui Pro 9.99 per month or 99.99 per year, plus tax; company plan 9.99 per colleague per month. The page shows EUR for a European visitor and USD for a US visitor (currency depends on location; 'Store prices can differ'): no amount displayed, tier only.
- Category from the CSV (Productivity) mapped to the public category Meetings & Notes; alternative Productivity & Workspace.
- Tier only: the pricing page shows amounts in EUR for a European visitor and in USD for a US visitor (currency depends on location), so no amount is displayed.
- hqCountry US : mentions légales des CGU (Generative Chaos LLC, Austin, Texas)
- Logo : official site icon 256px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Trotta Mail (`trotta-mail`)
- Prix officiels : Official pricing (USD, trotta.email/pricing, 2026-12-09): Free $0 (3 agent inboxes, 3,000 agent emails per month, 1 human). Developer $20 per month or $192 per year; Startup $200 per month or $1,920 per year (the '20% off' on yearly is the regular annual discount); Enterprise custom. Add-ons not displayed.
- Category from the CSV (Productivity) mapped to the public category Security; alternatives AI Agents, Productivity & Workspace.
- Home page shows an example of a hidden instruction as a product demo: not followed, domain reported only.
- hqCountry US : page « made by » du site (Trotta Technologies, Inc., San Francisco)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Localhero.ai (`localhero-ai`)
- Prix officiels : Official pricing (USD, localhero.ai/pricing, 2026-12-09): Starter $29 per month or $290 per year; Growth $79 per month or $790 per year; Professional $350 per month or $3,500 per year; open source or side project free forever (1 project, 250 credits per month); top-up pack of 500 credits $19.
- hqCountry SE : pied de page officiel : « Made in Stockholm, Sweden »
- Logo : official site icon 152px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### pagent (`pagent`)
- Prix officiels : Official pricing (EUR excl. VAT, pagent.ai/pricing, 2026-12-09), kept as published: Basic EUR 79 per month or EUR 63 per month billed yearly; Growth EUR 199 or EUR 159; Scale EUR 499 or EUR 399; Team from EUR 599 per month, billed by invoice; 7-day free trial, no card. Yearly totals not displayed.
- llms.txt linked from the pages: public file, not an instruction.
- hqCountry DE : mentions légales du site (aihumin GmbH, Bonn)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Alesia (`alesia`)
- Prix officiels : Official pricing (EUR, getalesia.com/en/pricing, 2026-12-09), kept as published: Free EUR 0 (up to 10 users, free forever); Pro EUR 5 per seat per month billed annually (annual billing) or EUR 60 per seat per year billed upfront, EUR 6 per active user per month billed monthly; Business EUR 8 per seat per month billed annually or EUR 96 per seat per year billed upfront, EUR 10 per active user per month billed monthly; Enterprise custom.
- Category from the CSV (Coding) mapped to the public category Security; alternative Coding & Dev Tools.
- hqCountry vide
- Logo : official site icon (SVG, rendered at 128 px)
- Capture : gauche (x 0→1715, y 0→1072)

### Ante (`ante`)
- Prix officiels : Official pricing (USD, ante.io/pricing, 2026-12-09): Free $0 for up to 10 users; Standard $2 per user per month; Premium $5 per user per month. FAQ: billed monthly in US dollars, per user; no annual billing.
- hqCountry AU : CGU (Adaca One Pty Ltd, société australienne, ACN)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : gauche (x 0→1715, y 0→1072)

### CLIPZO (`clipzo`)
- Prix officiels : Official pricing (USD, clipzo.studio/pricing, 2026-12-09; the Terms state US$ and yearly billing at twelve months for the price of eleven): Creator $20 per month or $220 per year; Pro $100 per month or $1,100 per year; Max $200 per month or $2,200 per year; extra minutes on Pro and Max $10 per 10; 7-day Pro trial, no card.
- Yearly amounts read in the plan toggle; the Terms state US$ and 'twelve months for the price of eleven'.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### ArcDemo (`arcdemo`)
- Prix officiels : Official pricing (USD, arcdemo.io/pricing, 2026-12-09): Free $0 (5 demos, 300 AI credits per month); Pro $29 per editor per month, $24 per editor per month billed annually; Team $299 per month (5 editors included, then $49 per extra editor billed monthly), $239 per month billed annually (then $39 per extra editor billed annually, from the site's pricing data in its JavaScript bundle); 14-day Team trial, no card. Annual totals not displayed.
- Annual prices are only given as per-month equivalents (Pro 24, Team 239); no annual total shown, nothing calculated.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Landbase (`landbase`)
- Prix officiels : Official pricing (USD, landbase.com/pricing, 2026-12-09): Personal $49 per month (1,000 credits); Business $499 per month (15,000 credits); Enterprise custom; 1,000 free credits to start (one-time starting offer, not a free plan); monthly plans only.
- Category from the CSV (Data Processing) mapped to Data & Analytics; alternative Sales & CRM.
- Premium: no durable free plan. The one-time starting offer of free credits was removed from the displayed text (QA #82, M5).
- hqCountry US : adresse américaine dans le pied de page de la page tarifs (Palo Alto, CA)
- Logo : official site icon 256px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### OfinTech Desk (`ofintech-desk`)
- Prix officiels : Official pricing (USD, ofintech.ai/pricing, 2026-12-09): Free $0 (1 workspace, 1 member); Team $99 per month; Business $249 per month; Firm $25 per workspace per month from 10 workspaces; Enterprise by agreement; self-hosting free. No annual billing shown.
- Category from the CSV (Data Processing) mapped to Finance & Accounting; alternative Data & Analytics.
- hqCountry left empty by instruction.
- hqCountry vide
- Logo : official site icon 512px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Agnost AI (`agnost-ai`)
- Prix officiels : Official pricing (USD, agnost.ai/pricing, 2026-12-09): Free $0 (100,000 events per month, 3 patterns, 10,000 eval runs per month, 30 days of history); Pro $499 per month; Enterprise custom, annual contract. Every new workspace starts with 14 days of Pro.
- Category from the CSV (Coding) kept as Coding & Dev Tools; alternative Data & Analytics.
- hqCountry vide
- Logo : official site icon 1024px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Morrow (`morrow`)
- Prix officiels : Official pricing (USD, morrowos.com/pricing, 2026-12-09): Business Free $0 (2 seats); Business Pro $199 per month (5 seats); Business Ultra $499 per month (15 seats); Business Max $999 per month (30 seats); Enterprise custom. No annual billing shown.
- hqCountry left empty by instruction.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Encoded Brands (`encoded-brands`)
- Prix officiels : Official pricing (USD, encodedbrands.ai pricing section and Terms, 2026-12-09): Free $0 (one brand, one complete encode); Registry Certified $599 per brand per month billed monthly, or $499 per brand per month billed annually ($5,988 per year, Terms); Enterprise custom fee.
- Monthly and annual prices from the home page pricing section; the Terms confirm USD and the annual total.
- hqCountry US : CGU (Estuary Group LLC, droit californien)
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : gauche (x 0→1715, y 0→1072)

### HelpRange (`helprange`)
- Prix officiels : Official pricing (USD, helprange.com/pricing, 2026-12-09): Free $0; Pro $49 per team per month or $39 per team per month billed yearly ($470 per year); Deal $87 or $69 ($835 per year); Firm $174 or $139 ($1,670 per year); Deal Room Pass $299 once (90 days). Yearly totals not displayed.
- Prices stated in USD on the page and in the FAQ.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

### Signal by Vouch (`signal-by-vouch`)
- Prix officiels : Official pricing (USD, signal.vouchfor.com/pricing, 2026-12-09): Signal Lite $49 per month or $439 per year; Signal $199 per month or $1,799 per year (the per-month equivalents on the page, $37 and $149, are rounded and are not used); Enterprise: talk to sales; 14-day free trial on every plan.
- Annual plans shown as the annual totals published on the page (439 and 1,799); the per-month equivalents shown on the page (37 and 149) are rounded and are not used.
- hqCountry vide
- Logo : official site icon (SVG, rendered at 128 px)
- Capture : centre (x 102→1817, y 0→1072)

### Aera (`aera`)
- Prix officiels : Official pricing (USD, getaera.app/pricing, 2026-12-09): Free $0 with a model you connect yourself; Pro $20 per month or $220 per year; Ultra $200 per month or $2,200 per year (11 times the usage of Pro).
- Category from the CSV (Productivity) mapped to the public category AI Agents; alternative Productivity & Workspace.
- Annual amounts come from the plan data loaded by the Yearly toggle; JSON-LD in USD.
- hqCountry vide
- Logo : official site icon 180px (touch icon declared in the page, reduced to 128 px, never enlarged)
- Capture : centre (x 102→1817, y 0→1072)

## Contrôles

- Gardes 45, 50, 52, 53, 54, 58, 59, 60, 65, 70 : OK sur la copie de travail avec les 17 fiches. `check_copy.py` : 0 erreur. `check_qa.py` : voir rapport. Montants affichés = conversion exacte des montants officiels (ou € officiels), taux 1.0880 $.
