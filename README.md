# Xué 学 : le mandarin HSK 3, 10 minutes par jour

Web app installable sur iPhone (PWA) pour apprendre le chinois par l'écrit : lire les caractères, les tracer, écrire le pinyin avec les tons et les prononcer, avec une répétition espacée façon Anki (algorithme FSRS).

## Ce qu'il y a dedans

- **Le métro de Chengdu** : 6 lignes, 87 stations. Une station est une leçon d'environ 3 minutes : un mini-dialogue, quelques mots, un point de grammaire, des questions.
- **Le programme officiel du HSK 3** (révision de novembre 2025) : les 500 mots et les 96 points de grammaire, avec la source et le statut de chaque fiche.
- **Des révisions espacées** (algorithme FSRS, comme Anki), avec 4 exercices par mot :
  - **Lecture** : voir les caractères, se souvenir du son et du sens, se noter avec 4 boutons.
  - **Pinyin** : clavier intégré avec touches de ton (ā á ǎ à), correction syllabe par syllabe.
  - **Tracé** : écrire trait par trait les 250 caractères du programme.
  - **Oral** : reconnaissance vocale en chinois, plus l'enregistrement de ta voix pour la comparer au modèle.
- **Mode silencieux**, usage sans réseau, reprise au même endroit si on ferme l'app.
- Lexique avec recherche, statistiques, mode sombre, export et import de la progression, bouton feedback sur chaque page.

Pour reprendre le développement : `PLAN.md` (état, décisions, suite) et `CLAUDE.md` (commandes, fichiers, règles).

## Lancer en local

```bash
npm install
npm run dev
npm test
```

Node 24 ou plus récent.

## Mettre sur iPhone

Le micro, la reconnaissance vocale et le mode hors ligne exigent une adresse en **HTTPS** : il faut donc héberger l'app.
Le workflow `.github/workflows/deploy.yml` la publie sur GitHub Pages à chaque push sur `main`.
Ensuite, sur l'iPhone : ouvrir l'adresse dans Safari, **Partager**, **Sur l'écran d'accueil**.

Les progrès sont stockés sur le téléphone (localStorage). Pense à exporter une sauvegarde de temps en temps (Réglages).

## Crédits

- Traductions : [CFDICT](https://chine.in/mandarin/dictionnaire/CFDICT/) (CC BY-SA 3.0)
- Phrases d'exemple : [Tatoeba](https://tatoeba.org) (CC BY 2.0 FR), les autres sont rédigées par IA et signalées
- Liste officielle : programme HSK 3.0, via [hsk-2025-data](https://github.com/chelsea6502/hsk-2025-data)
- Données de tracé : [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) via `hanzi-writer-data` (Arphic Public License)
- Tracé : [Hanzi Writer](https://hanziwriter.org) (MIT)
- Répétition espacée : [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT)
- Pinyin des phrases : [pinyin-pro](https://github.com/zh-lx/pinyin-pro) (MIT)
