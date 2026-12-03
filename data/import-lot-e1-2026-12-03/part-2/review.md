# Revue du lot E1 du 3 décembre 2026 — sous-pack 2/2 (32 outils)

Construit le 03/12/2026 à 17:12 (Madrid). Lot complet : 64 outils étudiés, 64 publiables côté fiche, 0 hold proposé, 0 doublon avec le catalogue (PR #78, 1 432 fiches) ni avec les CSV de recherche. Aucune URL morte (kavout.com/pricing en 404, prix lu sur l’accueil).
Aucun commit, rien livré à Dev ni à PM.




## Correctifs QA #79 (3 décembre 2026, 17:05 Madrid)

- **Macaly : € officiels tels quels (plus de conversion).** La page officielle propose un sélecteur de devise USD / EUR / CZK ; les montants en € publiés par le site (Free 0 €, Starter 9 €, Pro 27 €, Max 81 €, Royal 162 €, Team 135 €, Agency 315 €, Scale 675 €) remplacent les anciens montants convertis (9,24 / 27,71 / 83,13 € et Team 138,54 €). Affichés : Starter 9 €, Pro 27 €, Max 81 € et « offres d’équipe à partir de 135 € » dans le prix et dans les fonctionnalités, EN et FR. Palier inchangé (Freemium). `official_currency` = EUR, `converted_from_usd` = false ; Macaly passe de « converti » à « € officiels tels quels » dans fx-notes.md. Le montant de 162 € est celui de l’offre Royal, pas de l’offre Team (Team = 135 €).
- **Keyword Insights : point résolu (capture).** Capture refaite sans la promo « $1 trial » (PNG md5 bb24918773b1aa097712f6d45ee1edc1) ; webp 1440×900 régénéré et contrôlé (logo entier, aucun « $1 »).
- **Keyword Insights : essai à 1 $ retiré des champs visiteur (décision PM, correctif final QA #79).** L’essai de 7 jours à 1 $ (0,92 €) est une promo, donc plus aucun montant d’essai dans pricing, features ni howTo. Les prix réguliers restent affichés (Basic 53,57 € et Professional 91,44 € par mois). Palier inchangé (Premium). `pricing_usd_official` conserve une note que l’essai à 1 $ est une promo non affichée. Le premier pas du howTo ne renvoie plus vers l’essai promo (« choisis une offre »).
- **Clueso « 0 € par mois » et Komo « 0 € » : plans gratuits réels**, conservés tels quels.

## Décisions PM appliquées (3 décembre 2026)

1. **Classification Freemium / Premium des 12 outils en palier seul** : Freemium seulement si un plan gratuit durable (permanent) figure sur la page officielle de l’éditeur. Un essai gratuit, une démo, des crédits d’essai ou un « free trial » sans plan gratuit permanent → Premium. En cas de doute, Premium. Détail et preuves : section dédiée ci-dessous. **Pinecone reste Freemium (validé PM)** : la grille officielle montre une offre gratuite à côté des offres payantes.
2. **Slazzer, Erase.bg, Pixian.AI et Writefull** : prix en € géolocalisés donc douteux → **palier seul, aucun montant** (champs de prix vides, pas de montant dans les fonctionnalités ni ailleurs). **Validé PM.**
3. **Attention Insight, Amie, StoryChief, AssessFirst** : prix officiels en € gardés tels quels. **Validé PM.** **Macaly** les rejoint (correctif QA #79, voir ci-dessous).
4. **Autres outils déjà en palier seul (prix douteux)** : Lyrebird Health et Scribeberry (« $ » sans devise précise) ; Mentalyc (prix « Now: » avec mentions « Save USD ») ; Mindee (montants sans symbole de devise) ; Watermark Remover (promo jusqu’au 7 déc. sur tous les montants) ; Clueso (Solo/Business affichés en « Full price… now… ») ; Trupeer et Alli AI (montants non isolés avec leur période de facturation). **Validé PM.**
5. **Taux BCE** : 1.0827 $ pour 1 €, du 03/12/2026 (jour du lot).
6. **Prix lus seulement par la passe navigateur du lot D (page rendue côté client)** : RecCloud (Pro hebdo 10,8 $ ; annuel 3,75 $/mois ; Business 139 $ non affiché, période ambiguë). Writefull figurait aussi dans cette liste : ses € géolocalisés ne sont plus affichés (point 2).
7. **GPTExcel** : le code de la page liste 29/49 $ alors que la grille visible affiche 19/39 $ : grille visible utilisée.
8. **Mendable** : site actif, mais le bandeau du haut pousse Firecrawl : risque d’activité ; gardé actif (aucun avis d’arrêt).
9. **SEOwind** : l’accueil met maintenant en avant des services de contenu en marque blanche ; l’offre plateforme IA est toujours vendue.
10. **Catégories incertaines** (alternative entre parenthèses) : Roboflow Data & Analytics (Coding & Dev Tools) ; Looppanel, Dovetail, Marvin Data & Analytics (Search & Research) ; Attention Insight Design & UI (Marketing & SEO) ; Spacely Design & UI (Image Generation & Editing) ; Try It On AI Image Generation & Editing (Writing & Content).
11. **Noms proches (pas des doublons)** : Magnifi ≠ Magnific, Chroma ≠ Khroma, Clueso ≠ Cleo, Orai ≠ Kore.ai, Arize ≠ Rize.
12. **hqCountry vide pour les 64** (consigne).
13. **Logos pris hors du site principal** (aucune icône ≥ 128 px sur le site) : RecCloud et Kavout (avatar du compte X officiel), Amie (avatar GitHub de l’organisation officielle amieso) ; LegalSifter : logotype complet réduit dans le carré (aucune icône seule ≥ 128 px ; l’avatar X date de 2017 avec l’ancien logo). Aucun favicon agrandi. **Validé PM.**
14. **Instructions cachées pour IA, domaines concernés** (jamais suivies, contenu non cité) : trupeer.ai, scribeberry.com, kavout.com, taxgpt.com, looppanel.com, tonic.ai, arize.com, qdrant.tech, storychief.io, assessfirst.com. Dans ce sous-pack : looppanel.com, tonic.ai, arize.com, qdrant.tech, storychief.io, assessfirst.com. **Aucun hold proposé** : ces instructions ne changent ni l’existence du produit ni ses prix.
15. **Komo et Diffbot : captures acceptées (validé PM).** Komo : komo.ai charge directement l’application, sans page marketing ; la capture montre l’interface de recherche avec le logo et un bouton « Sign in ». Diffbot : la démo du hero tape en boucle (une ligne en cours de frappe) ; capture tolérée.
16. **Promos non affichées comme tarif normal** : Amie, Media.io, Watermark Remover (jusqu’au 7 déc.), GPTExcel, Looppanel, Clueso, Kavout, plus AudioPen (bandeau Black Friday / Cyber Week), Macaly (2× crédits le 1er mois), Attention Insight (code AT40) et Keyword Insights (essai de 7 jours à 1 $, non affiché).

## Classification Freemium/Premium des 12

Relecture un par un sur la source officielle (page pricing officielle, ou accueil s’il n’existe pas de page pricing), le 3 décembre 2026. Règle PM : Freemium seulement si un plan gratuit durable figure sur la page ; sinon Premium.

| Outil | Classification finale | Sous-pack | Preuve courte |
|---|---|---|---|
| Equal Time | Premium | 1 | Accueil officiel (equaltime.io ; pas de page /pricing) : appel à essayer gratuitement ou à réserver une démo ; mention d’offres Team et Company License, aucun plan gratuit permanent décrit. Reclassé de Freemium vers Premium (doute → Premium, règle PM). |
| Langotalk | Premium | 1 | Accueil officiel : « Free to start ». Conditions officielles : essai gratuit de 7 jours sur l’offre annuelle uniquement, puis facturation. Aucun plan gratuit permanent. |
| Lingvist | Premium | 1 | Page pricing officielle : application par abonnement ; essai gratuit sans frais associé à l’abonnement 12 mois. La FAQ indique qu’il s’agit d’un abonnement avec période d’essai, pas d’une offre gratuite durable. |
| TaxGPT | Premium | 1 | Page pricing officielle : offres Pro, Pro Plus et Enterprise ; le démarrage se fait en réservant une démo. Aucun plan gratuit. |
| Kadoa | Premium | 2 | Page pricing officielle : essai / période d’évaluation sans engagement, puis tarif à la consommation sur devis. |
| Kapa.ai | Premium | 2 | Page pricing officielle : offre Starter gratuite pendant 14 jours, puis offres payantes. |
| LegalSifter | Premium | 2 | Page d’essai officielle : essai de 7 jours (jusqu’à 20 contrats), ensuite il faut acheter une offre. Page de prix : uniquement des abonnements annuels payants, pas de plan gratuit. |
| Jimini | Premium | 2 | Page tarifs officielle : plan individuel avec essai gratuit de 2 semaines ; plan organisation via l’équipe commerciale. |
| Qdrant | Freemium | 2 | Page pricing officielle : offre Free Tier indiquée comme gratuite sans limite de durée, pour tests et prototypes, à côté des offres payantes. |
| Komo | Freemium | 1 | Page pricing officielle : offre Free à 0 $ sans limite de durée, avec des crédits gratuits chaque jour (connexion requise). |
| Marvin | Freemium | 2 | Page pricing officielle : invitation à essayer le plan gratuit. La FAQ indique un plan gratuit avec les fonctions de base, sans carte, avant les offres payantes. |
| Mendable | Freemium | 2 | Page pricing officielle : offre Free à 0 $/mois avec 500 crédits de messages par mois, à côté d’une offre Enterprise sur mesure. |

Pinecone (hors de ces 12) : Freemium, **validé PM**.

## Captures

- PNG 1920×1072 reçus du capteur, convertis en WebP 1440×900 qualité 80, recadrage 1,6:1 (détail par outil ci-dessous).
- **À recapturer (0) :**
  aucune
- **Recadrages « gauche » (x 0→1715)** pour ne pas couper le wordmark ou la marque en haut à gauche : Erase.bg, Watermark Remover, Subframe, RecCloud, Komo, Equal Time, Magnifi, Kavout, Unstructured, Dovetail, Roboflow, PromptLayer, Qdrant, Kapa.ai, Alli AI, TaxGPT. Les autres sont recadrés au centre (x 102→1817).
- **Scribeberry** : bandeau d’annonce rouge de 38 px recadré (y 38→1072).
- **Toléré** : Eraser (dégradé animé en boucle) ; LegalSifter (vidéo en lecture) ; Macaly (icône mascotte d’accessibilité en bas à gauche, hors du recadrage centre) ; Media.io (bouton flottant « Start Creating For Free » dans le cadre ; petite icône bouclier en bas à gauche hors cadre) ; Lingvist, Lyrebird Health, Marvin (petite icône réglages cookies en bas à gauche, hors du recadrage centre, donc invisible) ; BetterPic (bulle de chat en bas à droite à x≈1850, hors cadre) ; Kavout (rail d’icônes à gauche et petite icône bleue en bas à gauche, visibles avec le recadrage gauche ; page sans wordmark, seule la marque « K » apparaît) ; Roboflow (hero vidéo sans titre visible au moment de la capture) ; Jimini (texte du hero en fondu, animation non terminée) ; Diffbot (la démo du hero tape en boucle : une ligne est en cours de frappe sur la capture ; toléré, **validé PM**) ; Komo (interface de l’application, **validé PM**).
- Éléments masqués en `display:none` par le capteur (promos, bandeaux, chat) sur plusieurs sites : captures propres, rien à signaler de plus.

## Remaps de catégorie par rapport au CSV (lot complet : 28 ; les correspondances directes ne sont pas listées)

- Goodcall : Audio → Voice & Speech
- Rosie : Audio → Voice & Speech
- AudioPen : Productivity → Voice & Speech
- Cleft : Productivity → Voice & Speech
- Komo : Productivity → Search & Research
- Equal Time : Productivity → Meetings & Notes
- Orai : Productivity → Education & Learning
- Langotalk : Text → Education & Learning
- Lingvist : Text → Education & Learning
- Lyrebird Health : Productivity → Health & Medical
- Scribeberry : Productivity → Health & Medical
- Mentalyc : Productivity → Health & Medical
- Magnifi : Productivity → Finance & Accounting
- Kavout : Productivity → Finance & Accounting
- TaxGPT : Productivity → Finance & Accounting
- Pinecone : Coding → Data & Analytics
- Qdrant : Coding → Data & Analytics
- Chroma : Coding → Data & Analytics
- Zilliz Cloud : Coding → Data & Analytics
- Mendable : Coding → Customer Support
- Macaly : Coding → No-code & App Builders
- Kapa.ai : Coding → Customer Support
- Softgen : Coding → No-code & App Builders
- Corgea : Coding → Security
- CustomGPT.ai : Marketing → Customer Support
- AssessFirst : Productivity → HR & Recruiting
- LegalSifter : Text → Legal
- Jimini : Text → Legal

Précédents du catalogue suivis : bases vectorielles → Data & Analytics (Weaviate) ; chatbots de doc/support → Customer Support (Chatbase) ; générateurs d’apps → No-code & App Builders (Lovable, Rocket.new) ; sécurité du code → Security (Snyk) ; agents vocaux → Voice & Speech (Synthflow, Bland).

## Outils du lot D repris de la file (lot complet)

Slazzer, Erase.bg, Pixian.AI, Watermark Remover, RecCloud, Media.io, Amie, Softgen, StoryChief, Jimini, Writefull : données validées de `2026-12-02-lotD-browser-results.csv` reprises.

## Récapitulatif de ce sous-pack

| Outil | Catégorie | Palier | Prix | Repris lot D | Recadrage capture |
|---|---|---|---|---|---|
| Diffbot | Data & Analytics (CSV : Data Processing) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Mindee | Data & Analytics (CSV : Data Processing) | Premium | palier seul |  | centre (x 102→1817, y 0→1072) |
| Unstructured | Data & Analytics (CSV : Data Processing) | Freemium | montants |  | gauche (x 0→1715, y 0→1072) |
| Looppanel | Data & Analytics (CSV : Data Processing) | Premium | montants |  | centre (x 102→1817, y 0→1072) |
| Dovetail | Data & Analytics (CSV : Data Processing) | Premium | montants |  | gauche (x 0→1715, y 0→1072) |
| Tonic.ai | Data & Analytics (CSV : Data Processing) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Roboflow | Data & Analytics (CSV : Data Processing) | Freemium | montants |  | gauche (x 0→1715, y 0→1072) |
| Kadoa | Data & Analytics (CSV : Data Processing) | Premium | palier seul |  | centre (x 102→1817, y 0→1072) |
| Marvin | Data & Analytics (CSV : Data Processing) | Freemium | palier seul |  | centre (x 102→1817, y 0→1072) |
| Eraser | Coding & Dev Tools (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Braintrust | Coding & Dev Tools (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Arize AX | Coding & Dev Tools (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| PromptLayer | Coding & Dev Tools (CSV : Coding) | Freemium | montants |  | gauche (x 0→1715, y 0→1072) |
| Pinecone | Data & Analytics (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Qdrant | Data & Analytics (CSV : Coding) | Freemium | palier seul |  | gauche (x 0→1715, y 0→1072) |
| Chroma | Data & Analytics (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Zilliz Cloud | Data & Analytics (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Mendable | Customer Support (CSV : Coding) | Freemium | palier seul |  | centre (x 102→1817, y 0→1072) |
| Macaly | No-code & App Builders (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| Kapa.ai | Customer Support (CSV : Coding) | Premium | palier seul |  | gauche (x 0→1715, y 0→1072) |
| Softgen | No-code & App Builders (CSV : Coding) | Premium | montants | oui | centre (x 102→1817, y 0→1072) |
| Corgea | Security (CSV : Coding) | Freemium | montants |  | centre (x 102→1817, y 0→1072) |
| CustomGPT.ai | Customer Support (CSV : Marketing) | Premium | montants |  | centre (x 102→1817, y 0→1072) |
| Alli AI | Marketing & SEO (CSV : Marketing) | Premium | palier seul |  | gauche (x 0→1715, y 0→1072) |
| Arvow | Marketing & SEO (CSV : Marketing) | Premium | montants |  | centre (x 102→1817, y 0→1072) |
| SEOwind | Marketing & SEO (CSV : Marketing) | Premium | montants |  | centre (x 102→1817, y 0→1072) |
| Keyword Insights | Marketing & SEO (CSV : Marketing) | Premium | montants |  | centre (x 102→1817, y 0→1072) |
| StoryChief | Marketing & SEO (CSV : Marketing) | Premium | montants | oui | centre (x 102→1817, y 0→1072) |
| AssessFirst | HR & Recruiting (CSV : Productivity) | Premium | montants |  | centre (x 102→1817, y 0→1072) |
| LegalSifter | Legal (CSV : Text) | Premium | palier seul |  | centre (x 102→1817, y 0→1072) |
| Jimini | Legal (CSV : Text) | Premium | palier seul | oui | centre (x 102→1817, y 0→1072) |
| Writefull | Writing & Content (CSV : Text) | Freemium | palier seul | oui | centre (x 102→1817, y 0→1072) |

## Détail par outil

### Diffbot (`diffbot`)
- Prix officiels : Official USD (diffbot.com/pricing): Free $0/month; Startup $299/month (overage $0.001/credit, not displayed); Plus $899/month.
- Logo : official site icon (SVG)

### Mindee (`mindee`)
- Prix officiels : Plan amounts render without a currency symbol in static HTML; 'additional credits from $0.05' (unit unclear). No amount displayed.
- Plan amounts without currency symbol in static HTML: tier only.
- Logo : official site icon 256px

### Unstructured (`unstructured`)
- Prix officiels : Official USD (unstructured.io/pricing): Personal $150 one-time free credit; $0.010/page (Balanced), $0.015/page (Best); Team $0.01/page with balance from $50. Per-page rates not displayed (sub-cent amounts).
- Per-page rates ($0.010 / $0.015) not displayed: they would round to 0.01 € and mislead; no per-1,000 calculation made.
- Logo : official site icon (SVG)

### Looppanel (`looppanel`)
- Prix officiels : Official USD (looppanel.com/pricing, regular amounts): Solo $49/month or $540/year; Pro $395/month or $4,200/year. 25%-off coupon display ignored.
- Promo (non affichée) : 25%-off coupon display: ignored
- Logo : official site icon 256px

### Dovetail (`dovetail`)
- Prix officiels : Official USD (dovetail.com/pricing): Bronze $4,800/year (platform + 5 users), credits 15c each; Gold 30-day free trial.
- Logo : official site icon (SVG)

### Tonic.ai (`tonic-ai`)
- Prix officiels : Official USD (tonic.ai/pricing): Free $0/month ($10 monthly credits); Plus $29/month ($25 monthly credits).
- Logo : official site icon 256px

### Roboflow (`roboflow`)
- Prix officiels : Official USD (roboflow.com/pricing): Free $0; Core $39/month (20 credits total); add-on levels $89, $139, $229 ... a month (not displayed).
- Logo : official site icon (SVG)

### Kadoa (`kadoa`)
- Prix officiels : No amount published (free trial; consumption-based tailored quote).
- Logo : official site icon (SVG)

### Marvin (`marvin`)
- Prix officiels : No paid amount isolated in static HTML (free plan with core features).
- Logo : official site icon 256px

### Eraser (`eraser`)
- Prix officiels : Official USD (eraser.io/pricing): Free $0; Business $45/member/month billed annually or $60 monthly; Business Plus $42/member/month (min. 10 seats, annual).
- Logo : official site icon 180px

### Braintrust (`braintrust`)
- Prix officiels : Official USD (braintrust.dev/pricing): Starter $0/month (then $4/GB); Pro $249/month (then $3/GB).
- Logo : official site icon (SVG)

### Arize AX (`arize-ax`)
- Prix officiels : Official USD (arize.com/pricing): AX Free $0; AX Pro $50/month.
- Logo : mark cropped from the official SVG logo

### PromptLayer (`promptlayer`)
- Prix officiels : Official USD (promptlayer.com/pricing): Free $0; Pro $49/month (+$0.003/txn); Team $500/month (+$0.002/txn). Per-transaction rates not displayed.
- Logo : official site icon 512px

### Pinecone (`pinecone`)
- Prix officiels : Official USD (pinecone.io/pricing): Free plan; Builder $20/month flat; Standard $50/month minimum (3-week trial with $300 credits); Enterprise $500/month minimum; storage $0.33/GB/month.
- Pricing label set to Freemium (CSV: Premium): the official grid shows a free plan ('Start for free') next to paid plans.
- Category remapped from Coding (CSV) to Data & Analytics, like Weaviate in the catalogue.
- Logo : official brand icon 512px

### Qdrant (`qdrant`)
- Prix officiels : Official Free Tier 'free forever'; paid usage-based amounts not isolated.
- Category remapped from Coding (CSV) to Data & Analytics, like Weaviate in the catalogue.
- Logo : official site icon 512px

### Chroma (`chroma`)
- Prix officiels : Official USD (trychroma.com/pricing): Starter $0/month + $5 free credits; writes $2.50/GiB; storage $0.33/GiB/month; queries $0.0075/TiB (not displayed); network $0.09/GiB.
- Category remapped from Coding (CSV) to Data & Analytics, like Weaviate in the catalogue.
- Name close to Khroma (khroma.co, colour tool) already in the catalogue: different product.
- Logo : official site icon px

### Zilliz Cloud (`zilliz-cloud`)
- Prix officiels : Official USD (zilliz.com/pricing): Free $0 (5 GB); from $0/month serverless; from $126/month dedicated; from $197/month dedicated (higher plan); 30-day free trial.
- Category remapped from Coding (CSV) to Data & Analytics, like Weaviate in the catalogue.
- Logo : official site icon (SVG)

### Mendable (`mendable`)
- Prix officiels : Official free plan $0/month (500 message credits); paid plans custom.
- Site live but the team now promotes Firecrawl in the top banner: activity risk, kept as active (no shutdown notice).
- Category remapped from Coding (CSV) to Customer Support (docs chatbot), like Chatbase in the catalogue.
- Logo : official site icon 512px

### Macaly (`macaly`)
- Prix officiels : Official prices in EUR (macaly.com/pricing, currency selector USD/EUR/CZK, EUR shown): Free €0; Starter €9; Pro €27; Max €81; Royal €162; Team €135; Agency €315; Scale €675 per month. USD equivalents also published ($10 / $30 / $90 / $180 / $150 / $350 / $750). Kept as published.
- Promo (non affichée) : Black Friday: 2x credits in the first month: not displayed (regular credits displayed)
- Category remapped from Coding (CSV) to No-code & App Builders, like Lovable and Rocket.new.
- QA #79: the official page has a USD/EUR/CZK currency selector; the euro amounts published by the site are kept as is (no conversion).
- Logo : official site icon (SVG)

### Kapa.ai (`kapa-ai`)
- Prix officiels : No amount published ('Start free trial'; plans via sales).
- Category remapped from Coding (CSV) to Customer Support (AI support agent), like Chatbase in the catalogue.
- Logo : official site icon 360px

### Softgen (`softgen`)
- Prix officiels : Official USD (softgen.ai/builder, browser pass 2026-12-02): Starter $25/mo; Pro $49/mo; packs 500=$5, 1,000=$10, 2,500=$25. Comparison table 'Price per year $468' for Pro not displayed (no separate annual plan).
- Category remapped from Coding (CSV) to No-code & App Builders, like Lovable and Rocket.new.
- Logo : official site icon (SVG)

### Corgea (`corgea`)
- Prix officiels : Official USD (corgea.com/pricing): Free $0; Growth $39/dev/month; Scale $49/dev/month; 14-day trial.
- Category remapped from Coding (CSV) to Security, like Snyk in the catalogue.
- Logo : official site icon 396px

### CustomGPT.ai (`customgpt-ai`)
- Prix officiels : Official USD (customgpt.ai/pricing): Standard $99/month, Premium $499/month; yearly billing 'saves 10%' ($120 / $600 a year saved; savings, not prices, not displayed).
- Category remapped from Marketing (CSV) to Customer Support, like Chatbase in the catalogue.
- Logo : official site icon 192px

### Alli AI (`alli-ai`)
- Prix officiels : 10-day free trial; plan amounts not isolated with their billing period in static HTML.
- Logo : official site icon 192px

### Arvow (`arvow`)
- Prix officiels : Official USD (arvow.com/pricing, yearly-billing view): Solo $39/mo, Business $69/mo, Ultimate $249/mo billed yearly. Managed SEO service from $2,000/mo (service, not displayed).
- Logo : official site icon 180px

### SEOwind (`seowind`)
- Prix officiels : Official USD (seowind.io/pricing): Platform $189/mo billed annually; 3-day free trial; SEO services from $3,000/mo (service, not displayed).
- Home page now leads with white-label content services for agencies; the AI platform plan is still sold.
- Logo : mark cropped from the official SVG logo

### Keyword Insights (`keyword-insights`)
- Prix officiels : Official USD (keywordinsights.ai/pricing): Basic $58/month; Professional $99/month. A $1 trial for 7 days is a promotion and is not displayed.
- Promo (non affichée) : 7-day $1 trial: promotion, not displayed.
- QA #79 final: the $1 / 7-day trial is a promotion; no trial amount in visitor fields.
- Logo : mark cropped from the official SVG logo

### StoryChief (`storychief`)
- Prix officiels : Official prices in EUR (storychief.io/pricing, browser pass 2026-12-02): Starter €59/mo or €49/mo yearly (€588); Growth €299 or €249 (€2,988/yr); Scale €479 or €399 (€4,788/yr); Agency €95/mo per workspace. Kept as published.
- Logo : official SVG mark from the home page

### AssessFirst (`assessfirst`)
- Prix officiels : Official price in EUR (assessfirst.com/en/pricing): 'From €409 /month', unlimited licences. Kept as published.
- Logo : official site icon 256px

### LegalSifter (`legalsifter`)
- Prix officiels : No amount published ('Start Free Trial, No Credit Card Required').
- Logo : full official wordmark fitted in the square (no icon >=128 px published)

### Jimini (`jimini`)
- Prix officiels : No amount published (individual plan: 2-week free trial; organisation plan via sales).
- Logo : official site icon (SVG)

### Writefull (`writefull`)
- Prix officiels : Official EUR prices are geolocated and therefore treated as doubtful: no amount displayed.
- PM 3 Dec 2026: geolocated EUR prices treated as doubtful; switched to tier only, no amounts displayed.
- Logo : official logo 200x207 from the home page

## Contrôles

- Gardes 45, 50, 52, 53, 54, 58, 59, 60, 65, 70 : OK sur la copie de travail avec les 64 fiches. `check_qa.py` : voir le rapport de `rebuild.sh`. Montants affichés = conversion exacte des USD officiels (ou € officiels), taux 1.0827.
