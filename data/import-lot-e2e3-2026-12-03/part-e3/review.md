# Revue — lot E3 du 3 décembre 2026 — sous-pack 2/2 (41 outils)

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
| MakeForms | E3 | No-code & App Builders (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Uplup | E3 | Marketing & SEO (CSV : Marketing) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| The New Black AI | E3 | Image Generation & Editing (CSV : Image) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| AI Aware | E3 | AI Detection (CSV : Text) | Premium | GBP | GB | gauche (x 0→1715, y 0→1072) |
| SchemaWriter.ai | E3 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Segwise | E3 | Marketing & SEO (CSV : Marketing) | Premium | palier seul | — | centre (x 102→1817, y 0→1072) |
| MixTranslate | E3 | Writing & Content (CSV : Text) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| DeepKolor | E3 | Image Generation & Editing (CSV : Image) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| DemoRiff | E3 | Video (CSV : Video) | Freemium | USD | US | centre (x 102→1817, y 0→1072) |
| Superscribe | E3 | Meetings & Notes (CSV : Audio) | Premium | EUR | EE | centre (x 102→1817, y 0→1072) |
| LocalBanana | E3 | Image Generation & Editing (CSV : Image) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| FineVoice | E3 | Voice & Speech (CSV : Audio) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| TradeOS AI | E3 | Finance & Accounting (CSV : Data Processing) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| AskYura | E3 | Customer Support (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Superscale AI | E3 | Marketing & SEO (CSV : Marketing) | Freemium | EUR | — | gauche (x 0→1715, y 0→1072) |
| VocalLab AI | E3 | Voice & Speech (CSV : Audio) | Freemium | USD | US | gauche (x 0→1715, y 0→1072) |
| HumanFlow | E3 | HR & Recruiting (CSV : Productivity) | Freemium | USD | — | gauche (x 0→1715, y 0→1072) |
| AISEO | E3 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| KindredMind | E3 | Health & Medical (CSV : Productivity) | Premium | USD | — | gauche (x 0→1715, y 0→1072) |
| Leelo | E3 | Voice & Speech (CSV : Audio) | Freemium | USD | GB | centre (x 102→1817, y 0→1072) |
| Vivgrid | E3 | Coding & Dev Tools (CSV : Coding) | Freemium | USD | US | gauche (x 0→1715, y 0→1072) |
| Watermelon | E3 | Customer Support (CSV : Productivity) | Freemium | EUR | — | centre (x 102→1817, y 0→1072) |
| Call24 | E3 | Voice & Speech (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Gatsbi | E3 | Search & Research (CSV : Text) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Wavel AI | E3 | Video (CSV : Video) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| RehearseNow | E3 | Education & Learning (CSV : Audio) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Research Studio | E3 | Data & Analytics (CSV : Data Processing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| NoimosAI | E3 | Marketing & SEO (CSV : Marketing) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| MindPal | E3 | AI Agents (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| AskMuse | E3 | Voice & Speech (CSV : Productivity) | Premium | CAD | — | centre (x 102→1817, y 0→1072) |
| Robylon AI | E3 | Customer Support (CSV : Productivity) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Handoff | E3 | Productivity & Workspace (CSV : Productivity) | Premium | palier seul | — | centre (x 102→1817, y 0→1072) |
| Liminary | E3 | Productivity & Workspace (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| VoiceAppear | E3 | Voice & Speech (CSV : Audio) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Qodex | E3 | Coding & Dev Tools (CSV : Coding) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| DubTab | E3 | Video (CSV : Video) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Clockk | E3 | Productivity & Workspace (CSV : Productivity) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| CamClo AI | E3 | Image Generation & Editing (CSV : Image) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| Trainn | E3 | Video (CSV : Video) | Premium | USD | — | centre (x 102→1817, y 0→1072) |
| BotPenguin | E3 | Customer Support (CSV : Marketing) | Freemium | USD | — | centre (x 102→1817, y 0→1072) |
| Brik | E3 | Design & UI (CSV : Design) | Freemium | USD | — | gauche (x 0→1715, y 0→1072) |

## Détail par outil

### MakeForms (`makeforms`)
- Prix officiels : Official pricing (USD): Launch $65/month billed yearly; Scale $133/month billed yearly; free trial. Monthly-billing amounts not recorded.
- Category remapped from Productivity (CSV) to No-code & App Builders (form builder).
- Logo : full official SVG wordmark fitted in the square (favicon only 48px)
- Capture : recapturée : widget du hero chargé, bulle de chat et barre « Announcing 2 new apps » masquées, cookies refusés ; logo entier, pas de bande blanche (point résolu)

### Uplup (`uplup`)
- Prix officiels : Official pricing (USD): Free $0/month (10 responses); Pro $19/month; Business $49/month; overage $10 per 1,000 extra responses. Yearly amounts (2 months free) not recorded.
- Logo : official site icon 128px

### The New Black AI (`the-new-black-ai`)
- Prix officiels : Official pricing (USD, billed monthly): Starter $15/month; Pro $35/month; Business $65/month; Enterprise Multi-brands $195/month. Yearly amounts (2 months free) not recorded.
- Promo (non affichée) : Credit packs 15% off: not displayed
- Logo : official X account avatar 400px (site favicon 96px)

### AI Aware (`ai-aware`)
- Prix officiels : Official pricing (GBP): free credits to try; one-off packs Starter £9.99 (50 credits), Plus £24.99 (150 credits), Pro £69.99 (500 credits); monthly plans from £9.99 per month.
- Official prices in GBP: converted at the ECB GBP rate.
- 'Monthly plans from £9.99' not displayed as an amount (plan detail not isolated).
- Category remapped from Text (CSV) to AI Detection.
- Logo : official logo 1000px from the site (site icon crops the wordmark)

### SchemaWriter.ai (`schemawriter-ai`)
- Prix officiels : Official pricing (USD): Starter $59/month or $600/year; Expert $89/month; Agency $119/month; no free trial. Black Friday code excluded; yearly amounts for Expert/Agency not recorded.
- Promo (non affichée) : Black Friday code (30% off): not displayed
- Logo : full official wordmark 1000px fitted in the square (site icon shows only ".ai")

### Segwise (`segwise`)
- Prix officiels : Pricing page redirects to a demo booking page (cal.com); site structured data mentions $99/month startup pricing and $999/month, the earlier record said $499 and $999: price doubtful, tier only, no amount displayed. No permanent free plan: Premium.
- Promo (non affichée) : 'Get 30% off' banner: not displayed
- Pricing page redirects to a demo booking page; amounts on the site are inconsistent (structured data shows $99 and $999 per month, the earlier record said $499 and $999): price doubtful, tier only, no amount displayed.
- Logo : official site icon 300px
- Capture : « Cyber Monday » dans une maquette produit (toléré)

### MixTranslate (`mixtranslate`)
- Prix officiels : Official pricing (USD): Free $0 (100,000 credits/month); Plus $11.99/month billed yearly; Pro $29.99/month billed yearly. Monthly-billing amounts not recorded.
- Category remapped from Text (CSV) to Writing & Content (translation).
- Logo : official site icon 512px

### DeepKolor (`deepkolor`)
- Prix officiels : Official pricing (USD, one-time packs): Value Pack $99 (6,000 credits); Studio Pack $199 (13,000 credits). Monthly and yearly subscriptions not recorded.
- Monthly and yearly subscriptions not recorded: only one-time packs displayed.
- Logo : official site icon (SVG)

### DemoRiff (`demoriff`)
- Prix officiels : Official pricing (USD): Free forever (no card); Bring your own keys $20/mo billed $240 for the year; Studio $99/mo (+$49 per 10 more projects); overage $1.20 a minute.
- Logo : official site icon (SVG)

### Superscribe (`superscribe`)
- Prix officiels : Official pricing (EUR, excl. VAT): €49 a month; team €39 per user a month; pay-per-minute €0.15; 1,000 extra minutes €40.
- Category remapped from Audio (CSV) to Meetings & Notes (call notes).
- Logo : official site icon (SVG)

### LocalBanana (`localbanana`)
- Prix officiels : Official pricing (USD): Starter $4.99/month or $47.99/year; Basic $10/month or $96/year; Creator $19.99/month or $191.99/year; Studio $39.99/month or $383.99/year.
- Logo : official site icon (SVG)

### FineVoice (`finevoice`)
- Prix officiels : Official pricing (USD, annual view): Free $0.00; Basic $71.99/year; Pro $99.99/year; Ultra $129.99/year. Monthly-billing amounts not recorded.
- Promo (non affichée) : Education discount 30% off: not displayed
- Category remapped from Audio (CSV) to Voice & Speech.
- Logo : official site icon px
- Capture : bandeau cookies masqué (sans effet)

### TradeOS AI (`tradeos-ai`)
- Prix officiels : Official pricing (USD): Plus $9/month; Pro $19/month; Pro Max $99/month; free trial with limits.
- Promo (non affichée) : Early Bird 50% off the first month: not displayed
- Category remapped from Data Processing (CSV) to Finance & Accounting.
- Logo : official site icon 192px

### AskYura (`askyura`)
- Prix officiels : Official pricing (USD, monthly plan): Free $0 forever (100 AI responses a day); Starter $25/month; Pro $125/month; self-hosted via sales.
- Promo (non affichée) : '20% OFF' badge (annual billing): not displayed
- Category remapped from Productivity (CSV) to Customer Support.
- Logo : official site icon px

### Superscale AI (`superscale-ai`)
- Prix officiels : Official pricing (EUR, plus VAT): Free EUR 0 (3 credits a day); Pro EUR 49 a month (100 credits); 200 credits a month EUR 99 (400 credits EUR 199, 800 credits EUR 399 not recorded).
- Logo : official site icon 192px

### VocalLab AI (`vocallab-ai`)
- Prix officiels : Official pricing (USD): Free plan; Lite $9/mo (3,000 points); Pro $24/mo (12,000 points); Max Agency $299/mo (150,000 points); team seats $12 per seat/month; 7-day money-back guarantee.
- Promo (non affichée) : First month discounted for new monthly subscriptions: not displayed
- Category remapped from Audio (CSV) to Voice & Speech.
- Logo : official site icon (SVG)
- Capture : bandeau cookies masqué (sans effet)

### HumanFlow (`humanflow`)
- Prix officiels : Official pricing (USD): Starter $0/month; Pro $49/month; free trial on Pro.
- Category remapped from Productivity (CSV) to HR & Recruiting.
- Logo : official site icon 512px
- Capture : bouton à reflet animé (toléré)

### AISEO (`aiseo`)
- Prix officiels : Official pricing (USD): entry AI Visibility plan $39/month after a 1-day trial for $1, or $470 billed yearly. Other plan amounts not recorded.
- Promo (non affichée) : 1-day trial for $1: not presented as the price
- Logo : full official logo 568px fitted in the square (favicon 32px)

### KindredMind (`kindredmind`)
- Prix officiels : Official pricing (USD/CAD as displayed): Essential $99 USD/month ($139 CAD); Standard $169 USD/month ($239 CAD); reminders add-on from US$12.99 a month; free for 14 days, no card.
- Prices displayed in USD and CAD: USD amounts converted.
- Category remapped from Productivity (CSV) to Health & Medical.
- Logo : official site icon 405px

### Leelo (`leelo`)
- Prix officiels : Official pricing (USD): Free $0; Starter $19/month regular price (first-month 50% promotion excluded); lifetime deals from $79. Other plan amounts not recorded.
- Promo (non affichée) : First-month 50% promotion: not displayed
- Promo (non affichée) : Lifetime deals from $79 (new offer): not displayed
- Category remapped from Audio (CSV) to Voice & Speech.
- Logo : official site icon 512px

### Vivgrid (`vivgrid`)
- Prix officiels : Official pricing (USD): Free $0 to start (pay-as-you-go model usage); Growth $25/month with $25 in token credits included; enterprise via sales.
- Logo : official GitHub org avatar (vivgrid) 256px; site favicon only 48px

### Watermelon (`watermelon`)
- Prix officiels : Official pricing (EUR): Free €0/month (100 credits); Pro €299/month billed yearly (€3,588/year); one-time credit bundles from 500 credits €35.
- Category remapped from Productivity (CSV) to Customer Support.
- Logo : official site icon 180px

### Call24 (`call24`)
- Prix officiels : Official pricing (USD): Basic $99/mo monthly or $75/mo billed $900/yr; Pro $199/mo monthly or $170/mo billed $2,040/yr; 7-day trial on the first paid plan.
- Category remapped from Productivity (CSV) to Voice & Speech (AI phone agent).
- Logo : official site icon 512px

### Gatsbi (`gatsbi`)
- Prix officiels : Official pricing (USD): Pro $19.99/month (monthly); 1-day free trial; yearly plan saves 33% (amount not recorded). Coupon prices excluded.
- Promo (non affichée) : Coupon prices and 'Limited time offer': not displayed
- Category remapped from Text (CSV) to Search & Research.
- Logo : official site icon 192px

### Wavel AI (`wavel-ai`)
- Prix officiels : Official pricing (USD, monthly): Basic $25/mo; Pro $40/mo. Limited-time annual prices excluded.
- Promo (non affichée) : Limited-time annual prices: not displayed
- Logo : official site icon 192px

### RehearseNow (`rehearsenow`)
- Prix officiels : Official pricing (USD): $15/mo or $140/yr.
- Category remapped from Audio (CSV) to Education & Learning.
- Logo : official site icon 512px

### Research Studio (`research-studio`)
- Prix officiels : Official pricing (USD): Individual (Freelancer) $12/month on annual billing or $24/month monthly; Business $15/user/month on annual billing; 3-day trial (7 days for Business).
- Promo (non affichée) : '25% Off' banner: not displayed
- Logo : official X account avatar 288px (site favicon 78px)

### NoimosAI (`noimosai`)
- Prix officiels : Official pricing (USD): Pro $99.00/user/month ($0 for the first 7 days); Team $249.00/user/month; Advanced $499.00/user/month.
- Logo : official site icon 4043px

### MindPal (`mindpal`)
- Prix officiels : Official pricing (USD): Free $0 forever; Pro regular $468 billed yearly; Advanced regular $1,788 billed yearly. Current 60% promotion and monthly amounts excluded.
- Promo (non affichée) : Current 60% promotion (Black Friday): not displayed; regular yearly prices shown
- Category remapped from Productivity (CSV) to AI Agents.
- Logo : official site icon px

### AskMuse (`askmuse`)
- Prix officiels : Official CAD (pricing page: 'All prices in CAD, before tax'): Solo CAD 39.99 per month or CAD 31.99 per month billed CAD 383.88 a year (40 calls included, then CAD 1.00 a call); Starter CAD 59.99 per month or CAD 47.99 per month billed CAD 575.88 a year; 7-day free trial. Converted at the ECB CAD rate of 2026-12-03 (1 EUR = 1.5439 CAD). Pro plan (CAD 99.99) not recorded.
- Category remapped from Productivity (CSV) to Voice & Speech.
- Official prices in CAD ('All prices in CAD, before tax'): converted at the ECB CAD rate of 2026-12-03.
- Logo : official site icon 192px
- Capture : lanceur de chat résiduel hors du cadre recadré (toléré)

### Robylon AI (`robylon-ai`)
- Prix officiels : Official pricing (USD): Starter $0 free forever (300 credits a month); Pro $25/mo billed monthly or $22/mo billed yearly; Business $180/mo monthly or $162/mo yearly.
- Promo (non affichée) : SPRING20 code (20% off): not displayed
- Category remapped from Productivity (CSV) to Customer Support.
- Logo : official site icon 256px

### Handoff (`handoff`)
- Prix officiels : Official pricing page: Flex plan with 7-day free trial (first estimate free) and Pro plan with 12-month commitment; amounts are shown as two figures per plan beside an annual “Save 20%” toggle and the pairing is not isolated in static HTML — left empty.
- Two amounts per plan beside a 'Save 20%' toggle, pairing with billing period unclear: amounts left empty (tier only).
- Logo : official site icon (SVG)
- Capture : petits carrés blancs dans l’animation du hero (toléré)

### Liminary (`liminary`)
- Prix officiels : Official pricing (USD): free trial; Pro $29 per month; Team $50 per user per month.
- Logo : official SVG mark from the site header (favicon only 64px)

### VoiceAppear (`voiceappear`)
- Prix officiels : Official FAQ (USD): plans start at $5.83 per month billed yearly or $8.99 billed monthly; 14-day free trial, no card.
- Category remapped from Audio (CSV) to Voice & Speech.
- Logo : mark cropped from the official SVG logo
- Capture : bandeau cookies masqué (sans effet)

### Qodex (`qodex`)
- Prix officiels : Official pricing (USD): Individual $0 per project/month; Startup from $1,299 per project/month; Scale from $2,500 per project/month.
- Logo : official site icon (SVG)
- Capture : bandeau cookies masqué (sans effet)

### DubTab (`dubtab`)
- Prix officiels : Official pricing (USD, as displayed): Free $0 (15 minutes total); Starter $19/mo (9 hours); Pro $39/mo (20 hours); Power $69/mo (40 hours). Yearly amounts not recorded.
- Logo : official site icon (SVG)

### Clockk (`clockk`)
- Prix officiels : Official pricing (USD): Insight $12/user/mo monthly or $8/user/mo yearly; Studio $18/user/mo or $15/user/mo yearly; free trial. Agency tier not recorded.
- Logo : official site icon 512px

### CamClo AI (`camclo-ai`)
- Prix officiels : Official pricing (USD): Creator $49 a month. The '7-day trial for $1' (20 credits) is a promotional entry offer: kept here only, not displayed. Studio amounts not recorded.
- Promo (non affichée) : 7-day trial for $1 (20 credits): promotional entry offer, not displayed
- Logo : icon cropped from the official logo 1563px (favicon 32px)

### Trainn (`trainn`)
- Prix officiels : Official pricing (USD): Creator $19/month (3-day free trial); Launch $2,400/year (14-day free trial); $10,000/year tier via sales.
- Logo : official site icon 128px

### BotPenguin (`botpenguin`)
- Prix officiels : Official pricing (USD): free forever plan; paid plans from $29/month; 7-day free trial.
- Category remapped from Marketing (CSV) to Customer Support.
- Logo : official site icon px
- Capture : image figée de l’animation du hero (toléré)

### Brik (`brik`)
- Prix officiels : Official pricing (USD): Free plan (60 credits/month, watermark); Play $9/month; Standard $15/month; Pro $50/month.
- Logo : official site icon 620px

## Contrôles

- Gardes 45, 50, 52, 53, 54, 58, 59, 60, 65, 70 : OK sur la copie de travail avec les 83 fiches. `check_qa.py` : OK sur la copy (voir rapport). Montants affichés = conversion exacte des montants officiels (ou € officiels), taux 1.0827 $ / 0.83400 £.
