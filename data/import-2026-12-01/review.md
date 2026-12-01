# Revue — lot A du 1er décembre 2026 (23 outils, 0 hold)

Base : PR #71 (`refs/pull/71/head`, 1c506192, 25 nov. 2026 13:56 UTC), la plus récente (contient #72 ; `restore3-new` est à 36f64287 du 11 nov.). 0 collision avec les 1 349 fiches de content/tools (tous statuts) ni avec les CSV de lots précédents (noms et hôtes).

## Publiables : 23 — Hold : 0

Les 5 réserves du 25 nov. sont toutes publiables : **TestSprite, Agenda Hero, SparrowDesk, Webless, OpenVorld** (OpenVorld : dépôt GitHub DigitalDreams-Lab/OpenVorld confirmé le 1er déc., licence MIT, créé le 15 nov.).

## Paliers sans montant (prix douteux ou incomplet, demande PM)

- **TestSprite, Agenda Hero, SparrowDesk, WriteNinja** : aucun montant, seulement les noms de paliers (le plan gratuit est décrit en mots, sans montant). 
- **Beacon** : Free = 0 € ; **Pro sans montant** (demande PM) ; **Team sans montant** aussi, car la page se contredit (carte : 30 $/siège + 10 $ de base, tableau comparatif : 40 $/siège) ; Enterprise sur mesure.

## Promos (jamais affichées comme prix normal)

- **TestSprite** : premier mois Starter offert, mentionné comme promotion, sans montant.
- **Rankhog** : −40 % sur 3 mois avec le code BLACKFRIDAY26, fin le 1er déc. 2026 → prix de liste seul (99 $ → 90,77 €/mois par produit), promo non affichée.
- **TotalGTM** : 99 $ sur les 3 premiers sièges au lieu de 149 $ → prix de liste 136,61 € ; la promo (90,77 €) est explicitement étiquetée « offre promotionnelle » dans la note de prix.

## Paliers Premium (pas de gratuit durable)

Webless (« Start free » = 100 premiers chats), CatchMeet (le « Free » est un essai de 120 min ou 14 jours), Gmelius (essai de 7 jours), DronaHQ (essai gratuit), Episode (solde unique de 2 500 crédits, décision PM), + Paxton AI, Rankhog, Clearbrief, MyClaw (CSV). Paxton : **prix individuel seulement**.
**Episode** est **Premium** (décision PM du 1er déc.) : son offre à 0 € est un solde unique de 2 500 crédits, pas une allocation gratuite durable, même règle que Motionflare.

## hqCountry (source officielle vérifiée)

- **TestSprite = United States** : politique de confidentialité (« headquartered in Seattle, in the United States »), conditions (société enregistrée dans l’État de Washington), adresse 701 5th Ave, Seattle.
- **Scalekit = United States** : « ScaleKit Inc. » (politique de confidentialité), JSON-LD de l’accueil (San Francisco, CA), pied de page des pages légales (Lewes, DE).
- **ScreenApp = Australia** : « ScreenApp Pty Ltd (ABN 71 665 460 024) », New South Wales, Australia (confidentialité et conditions, droit applicable : Nouvelle-Galles du Sud).
- **CatchMeet = Georgia (le pays, pas l’État américain)** : politique de confidentialité (« registered in Georgia », « established in Georgia »), conditions régies par le droit de Géorgie, JSON-LD addressCountry=GE.
- **RemNote = United States** : JSON-LD Organization de l’accueil (1013 Centre Rd, Wilmington, DE, US) et « © 2026 RemNote Inc. » ; **réserve** : les pages privacy/terms de remnote.com sont une application JS qui ne s’affiche pas hors navigateur, la source est donc le balisage de l’accueil (fiches développeur Google Play et Chrome Web Store concordantes).
- Les 18 autres : vide.

## Catégories remappées vers les 25 catégories publiques (le CSV utilisait des libellés courts)

- SparrowDesk : Customer Support (CSV : Productivity)
- Paxton AI, Clearbrief : Legal (CSV : Productivity)
- RemNote : Education & Learning (CSV : Productivity)
- DronaHQ : No-code & App Builders (CSV : Productivity)
- OpenVorld, MyClaw : AI Agents (CSV : Coding)
- CatchMeet : Meetings & Notes (CSV : Audio)
- TotalGTM : Sales & CRM (CSV : Marketing)
- WriteNinja : Writing & Content (CSV : Text)
- Les autres suivent le CSV : Coding & Dev Tools (TestSprite, Scalekit, Beacon, fastn), Productivity & Workspace (Agenda Hero, Gmelius), Marketing & SEO (Webless, Episode, Rankhog, Searcherries), Video (WowTo, Guidde, ScreenApp).

## Prix : écarts avec les notes de Chercheur (page officielle revérifiée le 1er déc.)

- **Scalekit** : le palier à 699 $/mois (640,87 €) est intitulé **Scale** sur la page officielle (confirmé par PM ; Chercheur l’avait noté « Enterprise »). Enterprise = sur mesure, sans prix public.
- **RemNote** (FR) : libellé « Pro avec IA » aligné sur Dev dans tous les champs FR ; `howTo_fr[2]` disait « Pro with AI » (seule incohérence, corrigée). La page affiche « 8 $ / mois » avec « 96 $ facturés à l’année » (idem 18 $ / 216 $) ; les deux chiffres sont repris tels quels (7,33 € et 88,02 € ; 16,50 € et 198,04 €), sans déduire de période de facturation.
- **Webless** : seuls les montants facturés annuellement (page officielle) sont affichés ; les montants mensuels (script `Math.round(prix × 1,2)`) restent dans `pricing_usd_official`.
- **CatchMeet** : montants avec décimales officielles (18,99 $, 24,99 $, 49,99 $ ; annuel 12,49 $, 16,67 $, 20,83 $), hors TVA du pays.
- **fastn** : Scale 500 $/mois facturé une fois par an, ou 600 $/mois en mensuel (FAQ officielle).
- **DronaHQ** : un bandeau Black Friday −5 % est visible sur le site (vu le 1er déc.) : **jamais affiché en prix** (aucun montant promo dans les champs affichés) et absent de la capture (recapturée sans bandeau). Grille « utilisateurs illimités, cloud » ; les offres par utilisateur et la grille agents ne sont pas affichées. Recharge de tâches 0,002 $ = 0,00 € : non affichée.
- **Gmelius** : la page indique accepter l’€ et l’USD sans grille en € : conversion depuis l’USD.
- **MyClaw** : limites « Loading Agent Engine limit… » non affichées.
- **Clearbrief** : vérification des citations officiellement sans IA générative, décrite ainsi.

## Redirections / URL

official_url = official_url_final pour les 23. Agenda Hero redirige vers /magic (accueil de l’application, la capture est prise dessus).

## Instructions cachées pour agents IA (non suivies)

www.testsprite.com, www.webless.ai, www.dronahq.com (liste dans `_work/hidden-instr.txt`, sans citation).

## Captures

Contrôle visuel des 23 : aucune page de login, captcha ni popup. Guidde, Rankhog et DronaHQ recapturés le 1er déc. (QA #75) : Guidde et Rankhog recadrés calés à gauche (wordmark et hero entiers) ; DronaHQ sans bandeau Black Friday ni cookie. Réserves mineures (acceptables) : petite bulle de chat / bouton Support en bas à droite sur webless, paxton-ai, writeninja (recadrage calé à gauche, bulle réduite mais pas supprimée) ; widget flottant discret sur gmelius (hors recadrage) ; bandeaux d’annonce en haut (contenu de la page) sur rankhog, beacon, scalekit ; capture ScreenApp peu chargée mais correcte. Aucun retake nécessaire.

## Logos

Sources officielles uniquement : icônes 180–512 px (TestSprite, Agenda Hero, SparrowDesk 512, Webless, Paxton, RemNote 196, Guidde, Scalekit, Beacon, fastn 512, MyClaw, CatchMeet, WriteNinja 256, TotalGTM, Gmelius, DronaHQ 192) ou SVG officiels rendus à 128×128 (OpenVorld, Episode, Rankhog, Searcherries, WowTo icône du pied de page, ScreenApp). Clearbrief : image d’icône officielle 353×405 (og:image), centrée dans un carré transparent. Le favicon CSV de WowTo (53×49), ScreenApp (32 px) et Clearbrief (48 px) n’a pas été utilisé.

## Contrôles

- Garde-fous du dépôt (PR #71) exécutés sur les champs affichés : OK (voir README).
- Pas de $, £, USD, « dollars » ; tutoiement FR (aucun vous / votre / vos) ; catégories publiques ; md5 ; 128×128 / 1440×900.
- Aucun montant ≥ 1 000 € dans les champs hors notes de prix (règle high-eur du garde-fou).
- Description du site = court texte (long_description vide), comme les lots précédents.

## Tags (QA #75)

Tags internes (`established`, `new-not-in-catalogue`, `new-30d`, `promo-*`) retirés du CSV et de copy-23.json ; seuls des tags de catégorie / usage déjà présents dans le catalogue de PR #71 sont conservés (3 à 6 par outil). Les colonnes CSV `source` et `status` (notes de recherche, `new`) ne sont pas des tags et n’ont pas été modifiées.

## Phrases internes retirées (QA #75)

Voir CHANGELOG.md (4). Les paliers sans montant (TestSprite, Agenda Hero, SparrowDesk, WriteNinja, Beacon Pro/Team) n’affichent plus que le palier ; la raison (prix non confirmés ou contradictoires) est conservée ici seulement.
