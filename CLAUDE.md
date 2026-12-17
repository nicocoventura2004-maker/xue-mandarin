# Xué 学

PWA en français pour apprendre le mandarin HSK 3 sur iPhone. Vite, React, TypeScript, sans serveur. **Commencer par `PLAN.md`, partie 0** : état du projet, accès, méthode et pièges connus.

## Commandes
- `npm run dev` : lancer l'app (port 5173)
- `npm test` : tests (contenu, pinyin, sauvegarde, session, feedback et script Google)
- `npm run typecheck` puis `npm run build`
- `npm run phrases` : toutes les phrases chinoises avec leur pinyin, à relire (`npm run phrases -- 得` pour filtrer)
- `npm run voix` : fait les sons Azure qui manquent dans `public/audio` (clé dans `azure.env`, jamais versionné). À relancer après tout changement de texte chinois, sinon un test échoue
- `npm run sources` : refait `sources.csv`, le tableau de contrôle des sources (une ligne par mot, exemple, phrase de grammaire et réplique). À relancer après tout changement de contenu, sinon un test échoue
- `npm run verif` : avant de publier, simule dans Chrome la mise à jour depuis la version en ligne, le hors ligne et les petits écrans

Chaque push sur `main` publie l'app sur GitHub Pages, si les types et les tests passent.

## Fichiers clés
- `src/data/hsk3.ts` : mots, une ligne par mot, format décrit en tête du fichier
- `src/data/officiel.ts` : listes officielles (500 mots, 250 caractères à écrire, 96 points de grammaire), ne pas modifier à la main
- `src/data/grammaire.ts` : les points de grammaire (96 du niveau 3, plus ceux de `grammaire12.ts` : 148 des niveaux 1 et 2, numérotés 1001 et 2001 et plus) ; `src/lib/programme.ts` : mots au programme (niveau 3, plus les mots des niveaux 1 et 2 placés dans une station) et caractères à tracer
- `src/data/metro.ts` : villes, lignes, stations et dialogues de Chengdu (format en tête du fichier) ; `src/data/pekin.ts` : Pékin, niveaux 1 et 2, même format, seulement des caractères des niveaux 1 et 2, lignes à faire dans l'ordre ; `src/lib/metro.ts` : trajet du jour, étapes d'une station, score, ordre des lignes (`ORDRE_FIXE`)
- `src/lib/vus.ts` : mots pas encore vus dans chaque phrase. Dès la deuxième station de Pékin, et partout à Chengdu (où les mots des niveaux 1 et 2 comptent comme vus), une phrase n'utilise que des mots des stations d'avant et de la station (testé, voir `PLAN.md`, partie 0)
- `src/screens/Library.tsx` : Lexique, onglets « Vocabulaire » et « Grammaire », filtres, tris, fiche d'un mot et d'un point de grammaire
- `src/screens/Metro.tsx` : plan (couleur et forme de chaque ligne dans `src/components/MetroDecor.tsx`, petit dessin de chaque station dans `src/components/Dessins.tsx`) ; `src/screens/Lesson.tsx` : déroulé d'une station ; `src/screens/Session.tsx` : révisions seulement
- `src/lib/phrase.ts` : pinyin des phrases entières, avec les exceptions (得, 地, 还…). Toute nouvelle phrase est à relire avec son pinyin
- `src/lib/store.ts` : état et sauvegarde (localStorage, clé `xue:v2`)
- `src/lib/migrate.ts` : lecture des anciennes sauvegardes
- `src/lib/srs.ts` : révisions (FSRS), file de la session, grammaire en révision, choix « quoi » et « d'où », entraînement ; `src/screens/Revision.tsx` : écran de choix des révisions
- `src/lib/niveau.ts` et `src/screens/Niveau.tsx` : test de niveau des niveaux 1 et 2, stations de Pékin connues (`estConnue` dans `src/lib/metro.ts`) et vérifications du jour (voir `PLAN.md`, partie 7)
- `src/lib/audio.ts` : voix Azure, liste des textes lus, nom des fichiers son ; `src/lib/speech.ts` : lecture (son enregistré, sinon voix du téléphone), cache hors ligne, reconnaissance vocale
- `src/lib/update.ts` : mises à jour automatiques, jamais pendant une session ou une station
- `src/exercises/`, `src/screens/` : exercices et pages
- `src/components/Tiger.tsx` : mascotte (humeurs, animations en fin de `src/styles.css`) ; `src/components/Scenery.tsx` : soleil et collines
- `src/lib/serie.ts` : série de jours, paliers, écran montré une fois par jour (`serieVue`) ; `src/components/SerieScreen.tsx` : écran « Série du jour gagnée » ; `src/lib/fete.ts` et `src/components/Fete.tsx` : danses du tigre, confettis ; `src/lib/sons.ts` : sons de fête (marimba, clochettes), calculés dans `sons.worker.ts`, à écouter sur `design/sons.html`
- `src/lib/strokes.ts` : tracés des caractères ; `Brush` dans `src/components/ui.tsx` : caractères au pinceau, clé en rouge. `public/strokes.json` est généré par `scripts/copy-strokes.mjs`
- `design/` : maquette validée et icône
- `src/lib/feedback.ts` : feedbacks (contexte, file locale `xue:feedback`, rapport) ; `src/lib/feedbackSend.ts` : envoi des feedbacks. `src/lib/enLigne.ts` : sauvegarde en ligne de la progression dans le même script (code par téléphone, récupération). Seul autre envoi : `src/lib/prononciation.ts`, qui envoie la voix à Azure pour noter la prononciation (laissez-passer donné par le script Google, ou par `azure.env` en local via `vite.config.ts`) ; `src/exercises/Oral.tsx` : oral commun aux deux cartes
- `src/config.ts` : adresse du script Google des feedbacks et du laissez-passer Azure ; `apps-script/` : ce script et son mode d'emploi (la clé Azure va dans les propriétés du script, jamais dans le code)

## Travailler avec le propriétaire
- Répondre en français, avec des mots simples et des phrases courtes. Donner une recommandation plutôt qu'une longue liste d'options.
- L'app est pour son amie, pas pour lui.
- Plan court et validation avant une grosse étape. Petite correction claire : la faire directement.
- Vérifier soi-même (tests, navigateur, captures) avant de dire que c'est fini, et dire ce qui n'a pas été vérifié.
- Commit et push seulement sur demande. **Demander avant chaque push** : il publie aussitôt. Pousser sur `origin`, jamais sur `amie`.
- Tenir `PLAN.md` à jour à la fin de chaque étape.

## Règles
- Ne jamais perdre la progression : elle n'existe que sur le téléphone. Tout changement de format passe par `migrate.ts`, avec un test.
- L'identifiant d'un mot est son premier champ (`阿姨`, `只1`, `只2`). Ne jamais le renommer une fois publié. Ne jamais modifier `legacy-ids.ts`.
- L'adresse de l'app ne change pas : le stockage du téléphone y est lié.
- Le dépôt est public : aucune adresse e-mail, aucun mot de passe, aucune clé secrète.
- L'identifiant d'une station (`matin`, `terminus-1a`) ne change plus une fois publié. Chaque mot au programme et chaque point de grammaire est dans une seule station (testé).
- Contenu chinois : programme HSK officiel de novembre 2025, sources citées (voir `PLAN.md`, partie 5). Chaque fiche a une source et un statut (sourcé, relu, à relire, douteux) ; « sourcé » seulement sans IA ; aucune fiche « à relire » publiée.
- Tout doit marcher hors ligne et à 375 px de large.
- Textes en français, simples, sans tiret cadratin.
