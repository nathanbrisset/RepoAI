# Changelog — deliver-9 (lot C du 1er décembre 2026)

Corrections QA/PM appliquées à la première version du pack (MD5 de l’archive précédente : bafb00a8147c843448a7d2839a26cf3a, 9 publiables). Mêmes outils, mêmes logos et captures ; `lot-9.csv`, `copy-9.json`, `features-*-9.json`, `README.md`, `review.md`, `md5.json` et `deliver-9.tar.gz` ont été régénérés.

## (1) Plus aucun tag interne

- Colonne `tags` de `lot-9.csv` : les tags du CSV de recherche (new-not-in-catalogue, established, tags de pays comme lithuania / eu, freemium, etc.) sont retirés. Chaque outil a désormais 3 à 5 tags de catégorie ou d’usage, tous présents dans les fiches existantes de #71 (ex. Arthur : observability, llm, evals, agents, open-source ; Fadr : audio, music, stems, vocal-removal, plugins).
- `copy-9.json` : nouveau champ `tags` avec les mêmes tags publics ; `flags` et `promos` vidés (les notes internes sont uniquement dans `review.md`) ; `category_note` réduit à « Catégorie publique : … ».
- Colonne `source` : remplacée par la liste des pages officielles consultées (plus de phrase interne du type « established tool absent from the catalogue »). La colonne `status` garde la valeur `new` du schéma du CSV.
- `features-fr-9.json` / `features-en-9.json` : relus, aucun tag ni note interne.

## (2) Aucune phrase interne dans les champs affichés

- Relecture de `short_*`, `pricing_*`, `features_*`, `howTo_*` : aucune formule du type « not fully confirmed », « figures that do not match » ou note interne. Trois formulations ajustées par prudence : Arthur (« activé sur demande » au lieu de « pas clairement en libre-service »), SYSTRAN (« Ces prix concernent SYSTRAN Translate Pro… »), PhonicMind (« il n’y a pas d’offre gratuite durable »). Aucun outil en palier seul dans ce lot.

## (3) Fadr

- Le bandeau Cyber Monday (« 65 % Off Fadr Plus ») est noté dans `review.md` (points spécifiques, captures) et dans `fx-notes.md` ; il n’apparaît dans aucun champ affiché, CSV, copy ou features ; seuls 10 $/mois et 100 $/an (9,17 € / 91,68 €) sont affichés.

## (4) Arthur

- Reste en **Freemium** dans le pack (plan Free durable). La demande PM « Premium, 60 $/mois, Request upgrade » est conservée comme point à décider dans `review.md` (point 2).

## Contrôles relancés

- Garde-fous de PR #71 (copie de travail) : tous OK. Script de contrôle du lot : 0 erreur. MD5 de l’archive : voir le rapport.
