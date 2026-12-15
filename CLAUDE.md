# Xué 学

PWA en français pour apprendre le mandarin HSK 3 sur iPhone. Vite, React, TypeScript, sans serveur. Feuille de route : `PLAN.md`.

## Commandes
- `npm run dev` : lancer l'app (port 5173)
- `npm test` : tests (contenu, pinyin, sauvegarde, session, feedback et script Google)
- `npm run typecheck` puis `npm run build`

Chaque push sur `main` publie l'app sur GitHub Pages, si les types et les tests passent.

## Fichiers clés
- `src/data/hsk3.ts` : mots, une ligne par mot, format décrit en tête du fichier
- `src/data/officiel.ts` : listes officielles (500 mots, 250 caractères à écrire, 96 points de grammaire), ne pas modifier à la main
- `src/data/grammaire.ts` : les 96 points de grammaire ; `src/lib/programme.ts` : mots au programme et caractères à tracer
- `src/lib/store.ts` : état et sauvegarde (localStorage, clé `xue:v2`)
- `src/lib/migrate.ts` : lecture des anciennes sauvegardes
- `src/lib/srs.ts` : révisions (FSRS) et file de la session
- `src/lib/update.ts` : mises à jour automatiques, jamais pendant une session
- `src/exercises/`, `src/screens/` : exercices et pages
- `src/components/Tiger.tsx` : mascotte (humeurs, animations en fin de `src/styles.css`) ; `src/components/Scenery.tsx` : soleil et collines
- `src/lib/strokes.ts` : tracés des caractères ; `Brush` dans `src/components/ui.tsx` : caractères au pinceau, clé en rouge. `public/strokes.json` est généré par `scripts/copy-strokes.mjs`
- `design/` : maquette validée et icône
- `src/lib/feedback.ts` : feedbacks (contexte, file locale `xue:feedback`, rapport) ; `src/lib/feedbackSend.ts` : seul fichier qui envoie sur le réseau
- `src/config.ts` : adresse du script Google des feedbacks ; `apps-script/` : ce script et son mode d'emploi

## Règles
- Ne jamais perdre la progression : elle n'existe que sur le téléphone. Tout changement de format passe par `migrate.ts`, avec un test.
- L'identifiant d'un mot est son premier champ (`阿姨`, `只1`, `只2`). Ne jamais le renommer une fois publié. Ne jamais modifier `legacy-ids.ts`.
- L'adresse de l'app ne change pas : le stockage du téléphone y est lié.
- Le dépôt est public : aucune adresse e-mail, aucun mot de passe, aucune clé secrète.
- Contenu chinois : programme HSK officiel de novembre 2025, sources citées (voir `PLAN.md`, partie 5). Chaque fiche a une source et un statut (sourcé, relu, à relire, douteux) ; « sourcé » seulement sans IA ; aucune fiche « à relire » publiée.
- Tout doit marcher hors ligne et à 375 px de large.
- Textes en français, simples, sans tiret cadratin.
