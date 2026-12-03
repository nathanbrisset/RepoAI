# Revue — lot E2 du 3 décembre 2026 — sous-pack 1/2 (42 outils)

Construit le 03/12/2026 à 17:41 (Madrid). Lot complet : 84 outils étudiés (E2 : 42, E3 : 42), 83 publiables côté fiche, 1 hold (pine-ai, retiré des packs : E2 = 42 outils, E3 = 41 outils, total 83), 0 doublon avec le catalogue (PR #78, 1 432 fiches) ni avec les CSV de recherche. Aucune URL morte (159 pages lues, toutes en 200, aucune redirection vers un autre domaine).
Aucun commit, rien livré à Dev ni à PM.





## Décisions PM appliquées (3 décembre 2026) — plus rien en attente côté PM

1. **pine-ai : HOLD.** Raison : les images du carrousel du hero sont cassées sur le site officiel (texte alternatif affiché à la place des visuels) après rechargement, 2 tentatives de capture. **Retiré des deux sous-packs** (copy, features, CSV, logo, webp, md5.json, README, split.json). PM demande un remplaçant à Chercheur. Fichiers conservés hors pack dans `hold/` (PNG, webp, logo). Le sous-pack E3 passe à **41 outils** (E2 reste à 42 ; total 83).
2. **Quetext : palier seul, aucun montant** (décision PM). Le « à partir de » est à côté d’un badge « 40% off », donc douteux. Palier **Freemium** : la page tarifs officielle montre une offre Free à 0 $ par mois sans limite de durée, plus des offres payantes Essential et Professional. Champs de prix sans montant ; `pricing_usd_official` garde les montants de référence avec une note.
3. **makeforms : point résolu.** Capture refaite (widget du hero chargé, bulle de chat et barre « Announcing 2 new apps » masquées, cookies refusés) ; webp régénéré depuis le nouveau PNG, contrôlé visuellement (logo entier, pas de bande blanche).
4. **clipflare : recapture faite.** Les cartes publicitaires « Sponsored / Ad space » sont masquées ; plus aucune recapture en attente.
5. **Prix en livres sterling : validé PM.** AI Aware converti au taux BCE GBP du jour (1 € = 0.83400 £) : la page n’a pas de sélecteur €. « Offres mensuelles à partir de 9,99 £ » non affiché. (TeacherMatic : désormais en € officiels, voir QA #80 ci-dessous.)
6. **Handoff : palier seul — validé PM.** Deux montants par offre à côté d’un sélecteur « Save 20% », sans période claire ; seuls l’essai gratuit de 7 jours (Flex) et l’engagement de 12 mois (Pro) sont décrits.
7. **Prix officiels en € gardés tels quels — validé PM** : ChatSEO, Picmim, Novamira, GenFlick, Superscribe, Superscale, Watermelon ; et, depuis QA #80, TeacherMatic, VideoGen, KeywordsPeopleUse, SoftSync (vue € du sélecteur de devise).
8. **Montants élevés gardés dans les prix uniquement — validé PM** : Qodex (à partir de 1 299 $ / 2 500 $), Trainn Launch (2 400 $), Watermelon (3 588 €).
9. **Offres partielles — validé PM** : RepliQ (seule l’offre d’entrée à 39 $ est isolée), LucroVox (seul Chat Starter affiché), DeepKolor (seuls les packs ponctuels affichés), CourseAI (montants sans nom d’offre), KindredMind (USD convertis, CAD ignorés).
10. **Catégories : premier choix retenu — validé PM** (alternative entre parenthèses, pour mémoire) : Handoff Productivity & Workspace (Finance & Accounting) ; TruthScan, Quetext, AI Aware AI Detection ; Magica AI Agents (LLM & Chatbots) ; BoltAI LLM & Chatbots (Productivity & Workspace) ; Research Studio Data & Analytics (Search & Research) ; MakeForms No-code & App Builders (Productivity & Workspace) ; Segwise Marketing & SEO (Data & Analytics) ; RehearseNow Education & Learning (Voice & Speech).
11. **Logos — validé PM.** Pris hors du site principal : KeywordsPeopleUse (official X account avatar 319px (site favicon 32px)), Jupitrr (official X account avatar 229px (site favicon 126px)), The New Black AI (official X account avatar 400px (site favicon 96px)), Vivgrid (official GitHub org avatar (vivgrid) 256px; site favicon only 48px), Research Studio (official X account avatar 288px (site favicon 78px)). Logotypes complets réduits dans le carré (pas d’icône seule ≥ 128 px utilisable) : MakeForms, AI Aware, SchemaWriter.ai, AISEO. CamClo AI : icône découpée dans le logo officiel. AskLi (sphère grise) et Distribb (point orange flou) : marques officielles. Aucun favicon agrandi.
12. **Instructions cachées pour IA — aucun hold, validé PM** (jamais suivies, texte non cité ; domaines seuls) : askyura.com, botpenguin.com, contentbot.ai, explee.com, heyy.io, nouswise.com, picmim.com, trainn.co, vivgrid.com, weav.com. Les domaines du lot E1 sont dans le review du lot E1. Plusieurs sites publient un `llms.txt` : fichier public normal, pas une instruction cachée. Aucun domaine nouveau vu pendant cette passe.

## Corrections QA #80 (3 décembre 2026) — relecture de chaque page officielle

- **B1 AskMuse :** prix officiels en **CAD** (« All prices in CAD, before tax »), reconvertis au taux BCE CAD du 3/12 (1 € = 1.5439 CAD) : Solo 39,99 CAD → 25,90 €/mois, annuel 31,99 CAD → 20,72 €/mois et 383,88 CAD → 248,64 €/an, 40 appels puis 1,00 CAD → 0,65 € ; Starter 59,99 CAD → 38,86 €, annuel 47,99 CAD → 31,08 €. `official_currency` = CAD, `converted_from_usd` = false ; note `pricing_usd_official` annotée « Official CAD ». L’offre Pro (99,99 CAD) reste non reprise.
- **B2 Nouswise :** page tarifs officielle (nouswise.com/pricing, vue mensuelle) : Starter 0 $, Essential 19,99 $, Pro 49,99 $ → **18,46 €** et **46,17 €** par mois. Noms d’offre Essential et Pro. Remise annuelle (−17 %) non affichée. Palier Freemium inchangé.
- **B3 Segwise :** **palier seul**, Premium (pas d’offre gratuite permanente), aucun montant dans pricing, features ni howTo. La page tarifs redirige vers une page de prise de rendez-vous (cal.com) ; les données structurées du site montrent 99 $ et 999 $ par mois alors que l’ancienne fiche disait 499 $ : prix douteux.
- **B4 € officiels (sélecteur de devise) :** TeacherMatic 8,99 €/mois et 89 €/an (TTC, « Inclusive of 20% VAT ») ; VideoGen Pro 25,50 € (16 € en annuel), Advanced 52 € (34 €), Ultra 130 € (86 €) ; KeywordsPeopleUse Lite 14 €, Standard 37 €, Pro 73 € par mois. `official_currency` = EUR, `converted_from_usd` = false. Ces montants € ne sont pas dans le HTML statique (rendu par script) : relevés sur les captures d’écran de la QA #80 (`pr80-official-*.png`, `pr80-official-evidence.txt`), à reconfirmer au besoin ; pour KeywordsPeopleUse le Lite 14 € vient du relevé texte de la QA (masqué par le bandeau cookies sur l’image). **SoftSync :** € officiels repris tels quels (sélecteur « Price in » = EUR sur softsync.ai/pricing, preuve `work/softsync-eur-proof.png` relevée par un autre agent avec navigateur) : Pro 24 €/siège/mois en annuel, 29 € en mensuel ; Business 55 € en annuel, 69 € en mensuel ; Enterprise sur devis (non repris). `official_currency` = EUR, `converted_from_usd` = false ; les $ restent dans `pricing_usd_official` (Pro 29/39 $, Business 59/79 $). **Réserve :** la page ne dit pas si les € sont natifs ou convertis, mais ils ne dérivent pas du taux (29 $ ≠ 24 €, 59 $ ≠ 55 € au taux 1,0827) : prix fixés par devise. **AI Aware** : £ uniquement, pas de sélecteur €, conversion BCE GBP conservée.
- **M1 CamClo AI :** « essai de 7 jours à 0,92 € » retiré de pricing, features et howTo (EN et FR) ; l’essai à 1 $ est noté comme promo dans `pricing_usd_official`, non affiché. AISEO (39 $, essai à 1 $ non affiché) et Explee (aucun texte sur le crédit offert de 30 $ ; seul le tarif à l’usage de 0,04 $ par e-mail, soit 750 e-mails pour 30 $, est affiché) : rien à changer dans les fiches. Les captures de ces trois outils (« $1 trial », « $30 in free credits ») ont été refaites par un autre agent (PNG validés visuellement : plus de « $1 » ni de « $30 » visibles ; bandeau d’annonce d’AISEO conservé, accepté) ; webp régénérés depuis ces PNG (1440×900, qualité 80, ≥ 15 Ko). Anciennes versions dans `work/old-captures/<built-in function id>.before-qa80.png`.
- **M4 Superscale :** « 200 crédits **par mois** pour 99 € » (EN « 200 credits per month for 99 € ») dans pricing ; la ligne features ne cite que l’offre Pro à 49 €.
- **M6 GenFlick :** page officielle relue : Starter annuel **15,40 €** (au lieu de 15,30) et pack 100 crédits **4,80 €** (au lieu de 4,79) ; autres montants confirmés (18,20 / 47 / 39 / 191 / 159).
- **M7 TeacherMatic FR :** « Prix TTC (TVA britannique de 20 % incluse) ».
- **M2, M3, M5, M8, M9, M10 :** information ou côté Dev, rien à faire.

## Informations (aucune décision attendue)

- **Taux BCE du 3 décembre 2026 (jour du lot)** : 1 € = 1.0827 $, 1 € = 0.83400 £ et 1 € = 1.5439 CAD (flux eurofxref-daily daté du 2026-12-03, vérifié le 3/12 ; CAD ajouté pour AskMuse) ; USD et GBP réutilisés tels quels.
- **hqCountry rempli pour 9 outils seulement** (source officielle : pied de page ou page légale), en code ISO comme le catalogue : Pikzels US, Mozify US, aiCarousels SE, AI Aware GB, DemoRiff US, Superscribe EE, VocalLab AI US, Leelo GB, Vivgrid US. Vide pour les 74 autres.
- **Promos jamais affichées comme tarif normal (24 outils)** : Explee, VidAI, BoltAI, inReels, RepliQ, Picmim, Novamira, Magica, Distribb, The New Black AI, SchemaWriter.ai, Segwise, FineVoice, TradeOS AI, AskYura, VocalLab AI, AISEO, Leelo, Gatsbi, Wavel AI, Research Studio, MindPal, Robylon AI, CamClo AI. MindPal : prix annuels standards affichés ; BoltAI : licence à vie en promo non affichée ; AISEO : essai d’un jour à 1 $ non présenté comme prix.
- **Noms proches (pas des doublons)** : BoltAI ≠ Bolt, Magica ≠ Magical, Weav ≠ Weaviate, VideoGen (aucune fiche existante) ; TruthScan est édité par Undetectable Inc. (absent du catalogue) ; aiCarousels a absorbé PreviewMyProfile.
- **Holds** : Pine AI (pine-ai) (images du carrousel du hero cassées sur le site officiel après rechargement (2 tentatives) ; PM demande un remplaçant à Chercheur ; fichiers conservés dans hold/).


## Captures

- PNG 1920×1072 reçus du capteur, convertis en WebP 1440×900 qualité 80 (≥ 15 Ko), recadrage 1,6:1, contrôle visuel de chacune des 83 (pine-ai exclue, en hold).
- **À recapturer (0) :**
  aucune
- **Recadrages « gauche » (x 0→1715)** pour ne pas couper le wordmark ou la marque en haut à gauche : VisionStory, PostNitro, TruthScan, Magica, Heyy, Marky, Quetext, The New Black AI, AI Aware, LocalBanana, TradeOS AI, Superscale AI, VocalLab AI, HumanFlow, KindredMind, Vivgrid, Brik. Les autres sont recadrés au centre (x 102→1817). **TeacherMatic** : recadrage gauche réduit (x 0→1640, y 0→1025) pour exclure les rubans de récompense coupés par le bord droit. **Magica** : page d’application connectée, wordmark très petit en haut du panneau latéral (visible).
- **Toléré (notes du capteur)** : Handoff (petits carrés blancs dans l’animation du hero) ; HumanFlow (bouton à reflet animé) ; Segwise (« Cyber Monday » dans une maquette produit) ; BotPenguin (image figée de l’animation du hero) ; AskMuse (lanceur de chat résiduel : hors du cadre recadré, non visible) ; VocalLab AI, FineVoice, Qodex, VoiceAppear (bandeau cookies masqué plutôt que refusé, sans effet sur l’image).
- **Toléré (constaté au contrôle visuel)** : PostNitro (barre de navigation flottante en pilule ; encart « Give your agent access to PostNitro » = élément du site) ; Liminary (pastille de récompense dans le hero) ; CamClo AI (petite infobulle dans le hero) ; Robylon (bulle de chat fictive de la démo) ; MindPal (bandeau Black Friday absent).
- Éléments promo / cookies / chat masqués en `display:none` par le capteur sur de nombreux sites : captures propres, rien à signaler de plus.

## Remaps de catégorie par rapport au CSV (33 ; correspondances directes non listées)

- Explee (E2) : Marketing → Sales & CRM
- TeacherMatic (E2) : Productivity → Education & Learning
- BoltAI (E2) : Productivity → LLM & Chatbots
- RepliQ (E2) : Marketing → Sales & CRM
- CourseAI (E2) : Productivity → Education & Learning
- Nouswise (E2) : Productivity → Search & Research
- LucroVox (E2) : Productivity → Voice & Speech
- DimeADozen (E2) : Productivity → Search & Research
- TruthScan (E2) : Image → AI Detection
- Weav (E2) : Productivity → Customer Support
- Magica (E2) : Productivity → AI Agents
- Heyy (E2) : Marketing → Customer Support
- Laxis (E2) : Productivity → Meetings & Notes
- AskLi (E2) : Productivity → Customer Support
- HyNote (E2) : Productivity → Meetings & Notes
- SoftSync (E2) : Marketing → Sales & CRM
- Quetext (E2) : Text → AI Detection
- Viktor (E2) : Productivity → AI Agents
- MakeForms (E3) : Productivity → No-code & App Builders
- AI Aware (E3) : Text → AI Detection
- Superscribe (E3) : Audio → Meetings & Notes
- TradeOS AI (E3) : Data Processing → Finance & Accounting
- AskYura (E3) : Productivity → Customer Support
- HumanFlow (E3) : Productivity → HR & Recruiting
- KindredMind (E3) : Productivity → Health & Medical
- Watermelon (E3) : Productivity → Customer Support
- Call24 (E3) : Productivity → Voice & Speech
- Gatsbi (E3) : Text → Search & Research
- RehearseNow (E3) : Audio → Education & Learning
- MindPal (E3) : Productivity → AI Agents
- AskMuse (E3) : Productivity → Voice & Speech
- Robylon AI (E3) : Productivity → Customer Support
- BotPenguin (E3) : Marketing → Customer Support

## Récapitulatif de ce sous-pack

| Outil | Lot | Catégorie | Palier | Prix | hqCountry | Capture |
|---|---|---|---|---|---|---|
| VisionStory | E2 | Video (CSV : Video) | Freemium | USD | — | gauche (x 0→1715, y 0→1072) |
| Explee | E2 | Sales & CRM (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| VidAI | E2 | Video (CSV : Video) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Fireply | E2 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| TeacherMatic | E2 | Education & Learning (CSV : Productivity) | Freemium | EUR | — | gauche, arrêté à y=1025 pour exclure un élément en bordure (x 0→1640, y 0→1025) |
| BoltAI | E2 | LLM & Chatbots (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| inReels | E2 | Video (CSV : Video) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| ChatSEO | E2 | Marketing & SEO (CSV : Marketing) | Premium | EUR | — | centre (x 102→1817, y 0→1072) |
| RankPrompt | E2 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Pikzels | E2 | Image Generation & Editing (CSV : Image) | Premium | USD | US | centre (x 102→1817, y 0→1072) |
| RepliQ | E2 | Sales & CRM (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| CourseAI | E2 | Education & Learning (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Nouswise | E2 | Search & Research (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| PostNitro | E2 | Design & UI (CSV : Design) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| Mozify | E2 | Video (CSV : Video) | Premium | USD | US | centre (x 102→1817, y 0→1072) |
| LucroVox | E2 | Voice & Speech (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Picmim | E2 | Marketing & SEO (CSV : Marketing) | Premium | EUR | — | centre (x 102→1817, y 0→1072) |
| ClipFlare | E2 | Video (CSV : Video) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| DimeADozen | E2 | Search & Research (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Novamira | E2 | Coding & Dev Tools (CSV : Coding) | Freemium | EUR | — | centre (x 102→1817, y 0→1072) |
| VideoGen | E2 | Video (CSV : Video) | Premium | EUR | — | centre (x 102→1817, y 0→1072) |
| GenFlick | E2 | Video (CSV : Video) | Premium | EUR | — | centre (x 102→1817, y 0→1072) |
| Typli | E2 | Writing & Content (CSV : Text) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| KeywordsPeopleUse | E2 | Marketing & SEO (CSV : Marketing) | Premium | EUR | — | centre (x 102→1817, y 0→1072) |
| TruthScan | E2 | AI Detection (CSV : Image) | Freemium | USD | — | gauche (x 0→1715, y 0→1072) |
| aiCarousels | E2 | Design & UI (CSV : Design) | Premium | USD | SE | centre (x 102→1817, y 0→1072) |
| Weav | E2 | Customer Support (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| ContentBot | E2 | Writing & Content (CSV : Text) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Magica | E2 | AI Agents (CSV : Productivity) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| Heyy | E2 | Customer Support (CSV : Marketing) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| Laxis | E2 | Meetings & Notes (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| AskLi | E2 | Customer Support (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| HyNote | E2 | Meetings & Notes (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Marky | E2 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| AIWriter | E2 | Writing & Content (CSV : Text) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| ClickRank | E2 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| SoftSync | E2 | Sales & CRM (CSV : Marketing) | Premium | EUR | — | centre (x 102→1817, y 0→1072) |
| Distribb | E2 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Guideless | E2 | Video (CSV : Video) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Quetext | E2 | AI Detection (CSV : Text) | Freemium | palier seul | — | gauche (x 0→1715, y 0→1072) |
| Jupitrr | E2 | Video (CSV : Video) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Viktor | E2 | AI Agents (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |

## Détail par outil

### VisionStory (`visionstory`)
- Prix officiels : Official pricing (USD, monthly view): Free $0/mo (10 credits); Pro $9.99/mo (120 credits); Advanced $29.9/mo (480 credits); Ultra $99.9/mo (1,920 credits). Annual amounts not recorded.
- Logo : official site icon 128px

### Explee (`explee`)
- Prix officiels : Official pricing (USD): pay as you go, no subscription; $30 buys 750 emails; deep research from $5 per 1k, emails from $10 per 1k; “Get $30 to try it”. Enterprise via sales.
- Promo (non affichée) : “Get $30 to try it” welcome credit: not displayed as a price
- Category remapped from Marketing (CSV) to Sales & CRM (B2B prospecting agent).
- Logo : official site icon 180px

### VidAI (`vidai`)
- Prix officiels : Official pricing FAQ (USD): Starter $59 a month or $549 a year; Plus $99 a month or $947 a year; Pro $199 a month or $1,919 a year.
- Promo (non affichée) : 50% off the first month for eligible new monthly subscribers: not displayed
- Logo : official site icon 192px

### Fireply (`fireply`)
- Prix officiels : Official pricing (USD, billed monthly): Growth $69/month; Advanced $99/month; Scale $129/month; free trial offered. Yearly amounts (save 20%) not recorded.
- Logo : official site icon (SVG)

### TeacherMatic (`teachermatic`)
- Prix officiels : Official pricing (EUR via the site's currency selector, shown as published, 'Inclusive of 20% VAT'): Free Individual EUR 0.00/month; Professional Individual EUR 8.99/month or EUR 89.00/year; organisational licences via the site. Default view in GBP: GBP 6.99/month or GBP 69.00/year.
- Official prices read in EUR through the site's currency selector (GBP/USD/EUR; default view in GBP): kept as published, no conversion.
- Logo : official site icon 192px

### BoltAI (`boltai`)
- Prix officiels : Official pricing (USD, one-time licences): Pro $99 (2 desktop + 1 mobile, one year of updates); Pro+ $199 (3 desktop + 2 mobile); Lifetime regular price $399 (sale price not recorded); team licence $99 per seat with optional $79/seat/year renewal; 30-day money-back guarantee.
- Promo (non affichée) : Lifetime licence shown at a sale price ($239 instead of $399): not displayed
- Category remapped from Productivity (CSV) to LLM & Chatbots (multi-model chat app).
- Logo : official site icon 128px

### inReels (`inreels`)
- Prix officiels : Official pricing (USD, billed monthly): Starter $19 a month; Pro $39 a month; Business $299 a month. Yearly amounts not recorded.
- Promo (non affichée) : Black Friday 50% off yearly plans: not displayed
- Logo : official SVG mark from the site header (favicon only 64px)

### ChatSEO (`chatseo`)
- Prix officiels : Official pricing (EUR): Starter €39/month or €31/month billed yearly (€374.40); Pro €59/month or €47/month (€566.40/year); Ranker €89/month or €71/month (€854.40/year); 7-day trial on each plan.
- Logo : official site icon 512px

### RankPrompt (`rankprompt`)
- Prix officiels : Official pricing (USD, annual billing view): Starter $39/month billed $470/year; Pro $71/month billed $855/year; Agency $119/month billed $1,430/year; Agency Plus $239/month billed $2,870/year; free trial. Monthly-billing amounts not recorded.
- Logo : official site icon 192px

### Pikzels (`pikzels`)
- Prix officiels : Official pricing (USD): Essential regular price $39/month or $27/month billed annually; Premium $59/month or $41/month billed annually; Ultimate $119/month or $83/month billed annually.
- Logo : official site icon 512px

### RepliQ (`repliq`)
- Prix officiels : Official pricing (USD): entry plan $39 per month with 200 credits/month; free trial offered. Other plan amounts not isolated — left empty.
- Promo (non affichée) : Annual plan 50% off: not displayed
- Only one plan amount isolated ($39, 200 credits); other plans not displayed.
- Category remapped from Marketing (CSV) to Sales & CRM.
- Logo : official site icon 256px

### CourseAI (`courseai`)
- Prix officiels : Official pricing (USD): $19/mo (5 course generations/month); $49/mo (15 generations); $249/mo (85 generations). Plan names and annual amounts not recorded.
- Plan names not recorded: amounts shown without plan names.
- Logo : official site icon 512px

### Nouswise (`nouswise`)
- Prix officiels : Official pricing (USD, nouswise.com/pricing, monthly view): Starter $0/month (free plan); Essential $19.99/month; Pro $49.99/month. A yearly toggle (-17%) is a promotion: not displayed.
- Logo : official site icon 1024px

### PostNitro (`postnitro`)
- Prix officiels : Official pricing (USD, monthly): Starter $15/month; Creator+ $30/month; Team+ $60/month; 3-day trial; API add-on $10/month on Starter. Yearly amounts (2 months free) not recorded.
- Logo : official site icon 512px

### Mozify (`mozify`)
- Prix officiels : Official pricing (USD, billed monthly): Starter $39/month; Pro $59/month; Studio $99/month. Yearly amounts not recorded.
- Logo : official site icon (SVG)

### LucroVox (`lucrovox`)
- Prix officiels : Official pricing (USD): Chat Starter $29/mo; 14-day free trial, no credit card. Voice plan amounts not isolated — left empty.
- Voice plan amounts not isolated: only Chat Starter displayed.
- Category remapped from Productivity (CSV) to Voice & Speech (AI phone agent).
- Logo : official site icon (SVG)

### Picmim (`picmim`)
- Prix officiels : Official pricing (EUR): regular price €29 per month or €290 billed yearly; Pro €79 per month or €790 billed yearly; add-ons from €10/mo. First-month −50% promotion excluded.
- Promo (non affichée) : 50% off the first month: not displayed
- Logo : official site icon 512px

### ClipFlare (`clipflare`)
- Prix officiels : Official pricing (USD as displayed on the French page): Gratuit $0/mois; Starter $11.99/mois or 119 USD/year; Creator $22.99/mois or 229 USD/year; Pro $32.99/mois or 329 USD/year; coin packs 50 = 7.99 USD, 150 = 24.99 USD, 500 = 59.99 USD.
- Logo : official site icon 512px

### DimeADozen (`dimeadozen`)
- Prix officiels : Official pricing (USD, one-time, no subscription): free idea score; Starter report $9; Entrepreneur report $129.
- Category remapped from Productivity (CSV) to Search & Research (market research reports).
- Logo : official site icon 512px

### Novamira (`novamira`)
- Prix officiels : Official pricing (EUR): Novamira free €0 forever (open source); Pro Starter €69/year regular price (3 sites). Black Friday prices excluded; other Pro amounts not recorded.
- Promo (non affichée) : Black Friday prices (extended): not displayed
- Logo : official site icon 192px

### VideoGen (`videogen`)
- Prix officiels : Official pricing (EUR via the site's currency selector, shown as published): Pro EUR 25.50/mo or EUR 16/mo billed yearly; Advanced EUR 52/mo or EUR 34/mo billed yearly; Ultra EUR 130/mo or EUR 86/mo billed yearly. USD view: Pro $29/$19, Advanced $59/$39, Ultra $149/$99.
- Official prices read in EUR through the site's currency selector (EUR/USD): kept as published, no conversion.
- Logo : official site icon px

### GenFlick (`genflick`)
- Prix officiels : Official pricing (EUR, as published): Starter EUR 15.40/month annual or EUR 18.20/month monthly; Creator EUR 39/month annual or EUR 47 monthly; Pro EUR 159/month annual or EUR 191 monthly; credit pack 100 credits EUR 4.80.
- Logo : official site icon 512px

### Typli (`typli`)
- Prix officiels : Official pricing (USD): Plus $14.99/month billed annually or $19.99 monthly; Pro $29.99/month billed annually or $39.99 monthly; Max $59.99/month billed annually or $79.99 monthly.
- Logo : official site icon 1024px

### KeywordsPeopleUse (`keywordspeopleuse`)
- Prix officiels : Official pricing (EUR via the site's currency selector, monthly view, shown as published): Lite EUR 14/month (150 credits); Standard EUR 37/month (500 credits); Pro EUR 73/month (1,500 credits); Unlimited EUR 278/month not recorded; 7-day trial. USD view: $15 / $39 / $79.
- Official prices read in EUR through the site's currency selector ($ £ € ₹): kept as published, no conversion.
- Logo : official X account avatar 319px (site favicon 32px)

### TruthScan (`truthscan`)
- Prix officiels : Official pricing (USD): Free $0/month (25 results); Starter $24/month or $290/yr; Professional $83/month or $990/yr. Higher tiers not recorded.
- Category remapped from Image (CSV) to AI Detection.
- Published by Undetectable Inc. dba TruthScan; Undetectable not in the catalogue.
- Logo : official site icon 180px

### aiCarousels (`aicarousels`)
- Prix officiels : Official pricing (USD): free try (one carousel, no download); Pro $10 a month billed yearly ($120); Team $39 a month billed yearly ($468, 5 seats); Pro Lifetime $99 once. Monthly-billing amounts not recorded.
- Logo : official site icon 512px

### Weav (`weav`)
- Prix officiels : Official pricing (USD, monthly): Lite $0/month (20 AI credits); Plus $29/month; Pro $119/month; annual billing 20% discount (amounts not recorded).
- Category remapped from Productivity (CSV) to Customer Support.
- Logo : official site icon (SVG)

### ContentBot (`contentbot`)
- Prix officiels : Official pricing (USD): prepaid $0.5 per 1,000 words; Starter $9/month; Premium $29/month; Premium+ $49/month.
- Logo : official site icon 500px

### Magica (`magica`)
- Prix officiels : Official pricing (USD): Hobby $14.99 per month; Pro $100 per month; Max $200 per month; Teams $15 per user/month. Black-Friday-only lifetime offer excluded.
- Promo (non affichée) : Black-Friday-only lifetime offer: not displayed
- Category remapped from Productivity (CSV) to AI Agents.
- Logo : official site icon 180px

### Heyy (`heyy`)
- Prix officiels : Official pricing (USD): Hobby $49 per month or $41 billed yearly; Pro $149 per month or $125 billed yearly; Ultra $499 per month; 7-day free trial.
- Category remapped from Marketing (CSV) to Customer Support.
- Logo : official site icon 256px

### Laxis (`laxis`)
- Prix officiels : Official pricing (USD, default view): Basic $0/mo; Premium $9.99/mo; Business $19.99/mo; 14-day free trial for new accounts. Yearly amounts not recorded.
- Logo : official site icon (SVG)

### AskLi (`askli`)
- Prix officiels : Official pricing (USD): Free $0/mo; Growth $49/mo; Pro $99/mo; Enterprise $499/mo.
- Category remapped from Productivity (CSV) to Customer Support.
- Logo : official site icon 441px

### HyNote (`hynote`)
- Prix officiels : Official pricing (USD, annual view): Free $0/month; Pro $79.99/year; Plus $129.99/year; 7-day free trial on paid plans. Monthly amounts and Unlimited tier not recorded.
- Logo : official site icon 512px

### Marky (`marky`)
- Prix officiels : Official pricing (USD, monthly view): Solo $39 per month; Growth $79 per month; Pro $229 per month; +$7/mo per extra channel; free try. Yearly amounts not recorded.
- Logo : official site icon 256px

### AIWriter (`aiwriter`)
- Prix officiels : Official pricing (USD): Free $0 forever (with limits); Plus $8.49/month billed monthly or $84.90/year; Gold $14.49/month billed monthly (yearly amount not recorded); 14-day money-back on yearly.
- Logo : official site icon 512px

### ClickRank (`clickrank`)
- Prix officiels : Official pricing (USD): Solo $59/mo or $590/yr; Business $79/mo or $790/yr; Agency $399/mo or $3,990/yr; 7-day money-back guarantee.
- Logo : official site icon 192px

### SoftSync (`softsync`)
- Prix officiels : Official pricing (EUR, 'Price in' selector set to EUR, per seat per month, shown as published): Pro EUR 24 billed yearly or EUR 29 monthly; Business EUR 55 billed yearly or EUR 69 monthly; Enterprise on request; 14-day free trial. The page does not say whether EUR prices are native or converted, but they are not a direct conversion of the USD prices (Pro $29 yearly / $39 monthly, Business $59 yearly / $79 monthly at 1 EUR = 1.0827 USD), so they are per-currency prices: kept as published. Proof: work/softsync-eur-proof.png.
- Category remapped from Marketing (CSV) to Sales & CRM.
- Official prices read in EUR through the site's 'Price in' selector (EUR): kept as published, no conversion.
- Logo : official site icon (SVG)

### Distribb (`distribb`)
- Prix officiels : Official pricing (USD): Pro $97/month; 3-day free trial. First-month $9 promotion excluded; yearly amount not recorded.
- Promo (non affichée) : $9 first-month promotion (countdown): not displayed
- Logo : official site icon 2001px

### Guideless (`guideless`)
- Prix officiels : Official pricing (USD): Free $0 per creator/month (not time-limited); Pro $29 per creator/month as displayed; Enterprise via sales.
- Logo : official site icon 512px

### Quetext (`quetext`)
- Prix officiels : Official USD amounts seen (Free $0/month; Essential and Professional 'Starting from' $14.99 and $29.98 per month) beside a '40% off' badge: regular price unclear, no amount displayed.
- Category remapped from Text (CSV) to AI Detection.
- PM 3 Dec 2026: amounts shown as 'Starting from' next to a '40% off' badge are doubtful: switched to tier only, no amount displayed. Tier Freemium: the official pricing page shows a durable Free plan at $0/month.
- Logo : mark cropped from the official SVG logo

### Jupitrr (`jupitrr`)
- Prix officiels : Official pricing (USD): Lite $15/month billed monthly; Starter $17/month billed $204 yearly; Pro $34/month billed $408 yearly. Monthly amounts for Starter/Pro not recorded.
- Logo : official X account avatar 229px (site favicon 126px)

### Viktor (`viktor`)
- Prix officiels : Official pricing (USD): free to start with up to $100 of credits; Team plan $100 a month.
- Category remapped from Productivity (CSV) to AI Agents.
- Logo : official site icon 180px

## Contrôles

- Gardes 45, 50, 52, 53, 54, 58, 59, 60, 65, 70 : OK sur la copie de travail avec les 83 fiches. `check_qa.py` : OK sur la copy (voir rapport). Montants affichés = conversion exacte des montants officiels (ou € officiels), taux 1.0827 $ / 0.83400 £.
