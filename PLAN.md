# Plan Xué 学

Version du 15 décembre 2026. Les étapes 0, 1 et 2 sont en ligne. Les étapes 5 et 6 (mascotte et design) sont en ligne, sauf le plan du métro. Le tableau Google est branché et testé depuis un PC. Il reste à essayer l'envoi sur un vrai iPhone.

## 1. Objectif

Une app iPhone pour apprendre le mandarin du nouveau HSK 3, en leçons courtes : lire, écrire les caractères, écrire le pinyin, prononcer. Dix minutes par jour, avec des flashcards pour les révisions, une mascotte animée et un bouton feedback sur chaque page.

**À propos du niveau B1-B2.** Réussir le HSK 3 ne garantit pas un B1. L'organisme chinois annonçait B1 pour l'ancien HSK 3, mais les associations de professeurs allemande et française le placent entre A1 et A2. Ce plan couvre le HSK 3. Un vrai B1-B2 demanderait de poursuivre vers les niveaux 5 et 6.

## 2. Décisions

| Sujet | État |
|---|---|
| Programme | **Validé** : nouveau HSK 3.0 (programme officiel de novembre 2025) |
| Format métro, une ville par niveau | **Validé**, détails en partie 6 |
| Relecture du chinois | **Validé** : Claude et des agents IA, méthode en partie 5 |
| Niveaux 1 et 2 | **Proposé** : test de niveau, partie 7 |
| Anciens mots hors programme | **Validé** : gardés en révision, jamais proposés comme nouveaux |
| Tracé | **Validé** : seulement les 250 caractères à savoir écrire, les autres caractères du mot sont affichés |
| Examen | Aucun de prévu pour l'instant |
| Stockage des feedbacks | **Codé** : Google Sheet (branché, voir `apps-script/LISEZMOI.md`), Supabase en secours, partie 4 |
| Style et mascotte | **Validé** : maquette dans `design/maquette.png`, papier crème, encre, rouge, tigre qui porte une flamme |

## 3. Point de départ

- 301 entrées de vocabulaire, surtout issues de la liste HSK 3 de 2012.
- 233 des 499 mots du nouveau niveau 3 sont présents. Il en manque 260 (quelques mots existent sous une autre forme, par exemple 春 et 春天).
- 454 mots des niveaux 1 et 2 ne sont pas dans l'app.
- Aucune leçon de grammaire, alors que le niveau 3 en compte 96 points.
- 250 caractères à savoir écrire à la main, dont 174 figurent déjà dans nos mots.
- Identifiants des mots et tests automatiques : réglés à l'étape 0.

**Après l'étape 2 :** 562 mots, dont les 500 du niveau 3 officiel (la liste compte 500 entrées). 22 anciens mots sont hors programme. 96 points de grammaire rédigés et relus, pas encore affichés (étape 3). 126 fiches sont sourcées (CFDICT et Tatoeba), les 436 autres sont relues par IA.

## 4. Bouton feedback

### Ce qu'elle voit
- Une petite icône au même endroit sur toutes les pages, y compris pendant les exercices et à la fin d'une session. Elle reste hors de la zone de tracé et du clavier pinyin.
- Un panneau s'ouvre : **Bug**, **Chinois faux**, **Pas pratique** ou **Idée**, puis un texte facultatif. Deux touches suffisent pour envoyer.
- La session se met en pause pendant ce temps, et elle reprend exactement au même endroit.
- Si l'app plante, un écran lui propose d'envoyer le bug.

### Ce que l'app ajoute toute seule

| Information | Exemple |
|---|---|
| Où | page, leçon, mot, exercice |
| État | réponse donnée, réponse attendue, carte retournée ou non, cartes restantes |
| Ce qu'elle faisait | ses 20 dernières actions |
| Technique | erreurs récentes, version de l'app, taille d'écran, version d'iOS, connexion |
| Réglages | durée, exercices activés, voix |

Pas d'enregistrement audio ni de nom. Le panneau indique ce qui est envoyé.

Une app web ne peut pas faire de vraie capture d'écran sur iPhone. L'état enregistré doit permettre de reproduire la page. Joindre une photo pourra venir plus tard.

### Où ça va
1. Le feedback est d'abord enregistré sur le téléphone, donc rien ne se perd sans réseau.
2. Dès que possible, il part vers un **Google Sheet**, une ligne par feedback. Un identifiant unique évite les doublons.
3. Un compteur dans Réglages affiche le total. À partir de 10, l'app propose de générer le rapport.
4. Le bouton **Envoyer le rapport** déclenche un e-mail automatique avec tous les feedbacks non traités, regroupés par page et par mot.
5. Si l'envoi échoue, le menu Partager de l'iPhone s'ouvre avec le rapport, à envoyer par message.

Le rapport est en texte structuré : il suffit de le donner à Claude pour lancer les corrections. Une colonne « statut » du tableau permet de marquer ce qui est corrigé.

### Choix technique
L'app est hébergée sur GitHub Pages, qui n'a pas de serveur. Un script Google gratuit (Apps Script) reçoit les feedbacks, remplit le tableau et envoie l'e-mail.

- **À faire par le propriétaire du tableau :** créer le Google Sheet, coller le script fourni et l'autoriser. Je ne peux pas donner cette autorisation à sa place.
- **Adresse e-mail :** elle reste dans le script et n'apparaît jamais dans le dépôt, qui est public.
- **Risque de spam :** l'adresse d'envoi est visible dans le code de l'app. Le script limitera la taille et le nombre d'envois par jour, et ne permettra pas de lire le tableau.
- **Risque principal :** un témoignage signale un blocage de ce type d'envoi sur Chrome mobile. Premier travail : un essai minimal depuis un vrai iPhone. Si cela échoue, on passe à Supabase, dans un projet séparé des autres apps. L'envoi sera isolé dans un seul fichier pour que ce changement reste simple.

## 5. Contenu et sources

| Contenu | Source | Droits |
|---|---|---|
| Mots, caractères, grammaire, thèmes | [Programme officiel](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf), [version en tableaux](https://github.com/chelsea6502/hsk-2025-data) | Utilisé comme liste de référence. Aucun de ses exemples n'est copié |
| Traductions | [CFDICT](https://chine.in/mandarin/dictionnaire/CFDICT/) (français), [CC-CEDICT](https://cc-cedict.org/wiki/) (anglais) | CC BY-SA : citer la source, partager sous la même licence |
| Phrases d'exemple | [Tatoeba](https://tatoeba.org/en/downloads), sinon rédigées par IA et signalées | CC BY 2.0 FR : citer la source |
| Grammaire (explications, exemples, exercices) | Rédigée pour l'app à partir de la liste officielle des 96 points | Aucune copie |
| Tracé des caractères | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) | Arphic Public License, déjà citée |

**À vérifier une fois :** la version en tableaux n'a pas été comparée ligne à ligne au PDF officiel, que l'environnement de Claude ne peut pas télécharger. Les tests s'appuient sur elle.

### Vérification en quatre passages
1. **Automatique :** chaque mot figure dans la liste officielle, le pinyin et la traduction sont comparés aux dictionnaires, et les caractères hors niveau sont signalés.
2. **Agent traducteur :** il retraduit chaque phrase sans voir le français. Les écarts de sens ressortent.
3. **Agent relecteur :** il cherche les phrases peu naturelles, les erreurs de grammaire et les mots trop difficiles.
4. **Arbitrage :** en cas de désaccord, la phrase est remplacée par une phrase sourcée, ou marquée « douteuse » et retirée des leçons.

**Limite :** des agents basés sur le même modèle peuvent faire la même erreur. Pour la réduire, les sources écrites passent avant l'avis d'une IA. Un modèle différent (par exemple DeepSeek) n'était pas disponible pour cette relecture. Pour le pinyin, la liste officielle l'emporte sur l'avis des relecteurs. Si un sinophone est disponible un jour, 50 phrases au hasard donneront une bonne idée de la qualité.

Chaque fiche affiche sa source et son statut : **sourcé**, **relu par IA** ou **douteux**. Résultat de l'étape 2 : 69 fiches corrigées après relecture (phrases trop difficiles, tournures traduites mot à mot, étages chinois mal convertis), 5 exercices de grammaire ambigus refaits. Un feedback « Chinois faux » remet la fiche en vérification. Un tableau complet sera fourni pour contrôle.

## 6. Leçons au format métro

### Une station = une leçon d'environ 3 minutes
1. Une phrase ou un mini-dialogue qui donne le contexte.
2. Cinq ou six mots : sens, son, pinyin, tracé.
3. Un point de grammaire, avec deux exemples et un exercice.
4. Un mini-test de cinq questions.
5. Les mots passent ensuite dans les flashcards.

Avec 499 mots, cela donne environ 85 stations. Certaines porteront deux points de grammaire pour couvrir les 96.

### Le plan
- **6 lignes**, une par grand domaine du programme officiel : vie quotidienne (日常生活), études (教育情况), travail (职场生活), nature et environnement (自然与环境), société actuelle (当代社会), culture et traditions (文化与传统).
- Les domaines n'ont pas la même taille : la vie quotidienne est de loin la plus grande. Les lignes trop longues seront coupées en branches.
- **Correspondances :** stations de révision qui mélangent deux lignes.
- **Terminus :** petit test dans l'esprit du HSK 3.
- **Trajet du jour :** l'app propose la prochaine station et change de ligne pour varier. Elle peut aussi choisir une autre ligne. Dans une ligne, l'ordre est fixe, car la grammaire progresse.

### Une ville par niveau

| Ville | Lignes | Mots nouveaux | Points de grammaire | Stations environ |
|---|---|---|---|---|
| HSK 1 et 2 | 5 | 500 | 148 | selon le test de niveau |
| HSK 3 | 6 | 500 | 96 | 85 |
| HSK 4 | 7 (science et technologie en plus) | 1 000 | 95 | 165 |

- On change de ville après avoir réussi les terminus, puis un test final. La mascotte prend le train.
- Les mots des villes passées restent dans les révisions, et on peut y retourner.
- De vraies villes chinoises, par exemple Chengdu puis Shanghai, avec leurs couleurs. À choisir.
- Côté code : un fichier de contenu par ville. On termine HSK 3 avant de commencer HSK 4.

### Utilisable dans le métro
- Fonctionne sans réseau.
- **Mode silencieux** en une touche : pas de son ni d'oral. Les exercices oraux sont gardés pour plus tard.
- Utilisable à une main.
- Si elle ferme l'app, la leçon reprend au même endroit.

### Une journée type de 10 minutes
Révisions, 5 min. Une station, 3 à 4 min. Bilan avec la mascotte, 1 min.

## 7. Test de niveau

Le test ne peut pas prouver qu'elle connaît chacun des 498 mots des niveaux 1 et 2. Il estime son niveau, puis l'app vérifie le reste petit à petit.

1. **Échantillon de 40 mots**, environ 5 minutes : 20 de niveau 1 et 20 de niveau 2, répartis par thème et par difficulté. Elle voit le mot et choisit le sens, ou écrit le pinyin. Un bouton « Je ne sais pas » évite les réponses au hasard.
2. **Résultat par niveau :**
   - 18 sur 20 ou plus : les autres mots du niveau sont **présumés connus** ;
   - entre 12 et 17 : elle trie rapidement les mots du niveau, « je connais » ou « à apprendre » ;
   - moins de 12 : le niveau est ajouté aux leçons.
3. **Vérification discrète :** 5 mots présumés connus se glissent chaque jour dans les révisions. En trois mois environ, tous les mots manquants sont passés en revue. Un mot raté rejoint les mots à apprendre.

Tout mot raté pendant le test est à apprendre, quel que soit le score. Lire et écrire étant deux choses différentes, les 250 caractères à tracer sont évalués à part. Les seuils seront ajustés après son premier test.

## 8. Mascotte

Un petit tigre rouge, le signe 王 sur le front, une flamme au bout de la queue :
- humeurs : content, curieux, rusé, fâché (erreur répétée), triste (série perdue, flamme grise), endormi (tout est fait) ;
- endroits : accueil, exercices, bilan, lexique vide, feedback. Les leçons viendront à l'étape 3 ;
- dessin SVG animé en CSS : marche sans réseau et respecte le réglage iOS « Réduire les animations ». Il saute quand on le touche.

Le personnage doit être original, et ne pas ressembler à la chouette de Duolingo.

## 9. Étapes

| Étape | Contenu | Terminé quand |
|---|---|---|
| 0. Fondations (en ligne) | Identifiants stables, reprise de la progression, tests, `CLAUDE.md`, contrôles avant publication | Une sauvegarde actuelle s'importe sans perte, les tests passent |
| 1. Feedback (en ligne, à essayer sur iPhone) | Bouton, contexte, file hors ligne, tableau, rapport | Un feedback envoyé d'un vrai iPhone arrive dans le tableau et le rapport par e-mail |
| 2. Contenu (en ligne) | 500 mots, 96 points de grammaire, sources, vérification | Aucun mot officiel manquant, chaque fiche a une source et un statut |
| 3. Leçons et métro | Stations, plan, trajet du jour, mode silencieux | Une station se fait en entier hors ligne et reprend après fermeture |
| 4. Test de niveau | Échantillon, tri, vérification discrète | Les trois cas de résultat sont testés |
| 5. Mascotte (en ligne) | Humeurs et animations du tigre | Chaque réaction se déclenche au bon moment |
| 6. Design (en ligne, plan du métro à faire avec l'étape 3) | Écrans, icône, modes clair et sombre | Comparaison des écrans avec la maquette |

Le feedback passe en premier pour qu'elle puisse signaler les problèmes dès le début. Chaque étape est validée avant publication.

### Principaux fichiers concernés
- `src/data/` : nouveau contenu, grammaire, stations, sources
- `src/lib/store.ts` : nouvelle version de la sauvegarde et migration
- `src/lib/srs.ts` : choix des mots par station, mots présumés connus
- `src/lib/feedback.ts`, `src/components/FeedbackButton.tsx` : à créer
- `src/App.tsx`, `src/screens/Session.tsx` : navigation, pause et reprise
- `.github/workflows/deploy.yml` : tests avant publication

## 10. Règles à respecter

- L'adresse de l'app ne change pas, sinon la progression enregistrée sur le téléphone est perdue.
- Une mise à jour n'efface jamais la progression.
- Aucune donnée personnelle ni mot de passe dans le dépôt, qui est public.
- Le projet reste transférable : le tableau et le script sont documentés pour pouvoir changer de propriétaire.

## 11. À tester sur un vrai iPhone

- Le micro et la reconnaissance vocale, jamais testés par Claude.
- L'envoi d'un feedback, avec et sans réseau.
- La place du bouton feedback pendant le tracé.

## 12. Reste à décider

1. Quelles villes pour quels niveaux ?
