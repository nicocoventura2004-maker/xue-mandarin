# Plan Xué 学

Version du 15 décembre 2026. Ce fichier dit où en est le projet, ce qui est décidé et ce qui reste à faire. `CLAUDE.md` donne les commandes, les fichiers et les règles. Les deux se tiennent à jour à chaque étape.

## 0. Reprendre le projet (à lire en premier)

### Où on en est
- **En ligne :** étapes 0 à 3, 5 et 6 (voir partie 9). L'app a les révisions, 87 stations de métro, 96 points de grammaire, le mode silencieux, le bouton feedback et le tigre animé.
- **À faire ensuite :** l'étape 4, le test de niveau (partie 7). Son principe est proposé, pas encore validé : le faire valider avant de coder.
- **Jamais fait :** les essais sur un vrai iPhone (partie 11) et une relecture par un sinophone.

### Pour qui
- **L'utilisatrice** (« elle » dans ce document) est une amie du propriétaire. Elle parle français, apprend sur son iPhone, 10 minutes par jour. Elle a fourni les images qui ont inspiré le style.
- **Le propriétaire** décide, transmet ses retours et publie depuis son compte GitHub. Il n'est pas l'utilisatrice. Il tient à ce que le contenu chinois soit vérifié et que les sources soient visibles.
- Tout doit pouvoir être transmis un jour à l'utilisatrice (partie 10).

### Ce qui ne dépend pas du compte Claude
| Élément | Où | Remarque |
|---|---|---|
| Code et historique | Dépôt GitHub `origin`, branche `main` | Le seul où publier |
| App en ligne | https://nicocoventura2004-maker.github.io/xue-mandarin/ (GitHub Pages du même compte) | Adresse à ne jamais changer |
| Autre dépôt distant, `amie` | Seulement dans la copie locale | Ancien dépôt de l'utilisatrice, abandonné. **Ne jamais y pousser** |
| Feedbacks reçus | Google Sheet, dans le compte Google du propriétaire | Claude n'y a pas accès : le propriétaire colle le rapport dans la discussion |
| Script des feedbacks | Apps Script lié à ce tableau, copie dans `apps-script/` | Modifier la copie ne change rien en ligne : il faut recoller et redéployer (voir `LISEZMOI.md`) |
| Progression de l'utilisatrice | Son iPhone, nulle part ailleurs | Réglages permet d'exporter une sauvegarde |
| Images d'inspiration (`moodboard*.pdf`) | Copie locale du propriétaire | Document personnel, exclu du dépôt. La maquette validée, elle, est dans `design/` |

Sur un autre ordinateur : installer Node 24 ou plus récent, cloner le dépôt, `npm install`, puis `npm run dev`. Pour publier, il faut être connecté au compte GitHub du propriétaire.

### Changer quelque chose, du début à la fin
1. Coder, puis regarder le résultat dans un navigateur à 375 px, en clair et en sombre.
2. `npm run typecheck` et `npm test`.
3. Si du chinois a changé : `npm run phrases`, puis relire les phrases touchées avec leur pinyin (méthode en partie 5).
4. `npm run verif` : simule la mise à jour depuis la version en ligne, l'usage sans réseau et les petits écrans, dans Chrome.
5. Montrer des captures au propriétaire et **attendre son accord avant chaque publication**.
6. Commit et push sur `main`. GitHub refait les tests et publie en une à deux minutes (onglet Actions). Vérifier ensuite l'app en ligne.
7. Mettre à jour ce plan.

### Traiter un rapport de feedback
Le propriétaire colle le rapport. Chaque entrée indique la page, le mot, l'exercice et les dernières actions : reproduire le cas avant de corriger. Pour « Chinois faux », vérifier dans une source écrite (partie 5), corriger la fiche et son statut. Le propriétaire note ensuite « corrigé » dans le tableau.

### Pièges déjà rencontrés
- **iOS garde l'app en mémoire :** la rouvrir ne recharge pas la page. `update.ts` cherche donc une mise à jour à chaque retour dans l'app, et l'applique tout de suite, sauf pendant une session, une station ou un feedback.
- **Un fichier de tracé par caractère** rendait l'installation très lente : tout est réuni dans `strokes.json`, généré avant `dev` et `build`. Un caractère affiché au pinceau hors du vocabulaire doit être ajouté à la liste de `scripts/copy-strokes.mjs`.
- **pinyin-pro se trompe** sur 得, 地, 还, 长, 只, 干, 没, 教, 种 et sur des tons neutres. Les corrections sont dans `src/lib/phrase.ts`, avec des tests.
- **Voix :** les sons sont enregistrés à l'avance avec une voix Azure (`npm run voix`, un mp3 par texte dans `public/audio`), puis gardés hors ligne par l'app en arrière-plan. S'il manque un son, l'app prend la voix du téléphone, bien moins bonne. Offre gratuite Azure : 20 sons par minute, le script attend tout seul. La voix lit parfois mal un caractère isolé à plusieurs lectures : le champ 6 de `hsk3.ts` fait lire un homophone.
- **Safari et le son :** un son ne peut jouer qu'après un premier toucher. L'app débloque son lecteur au premier toucher, avec un son vide.
- **Étages chinois :** 八层 est le septième étage français.
- **« Montre-moi » compte comme une erreur.** Une question ratée ne revient qu'une fois dans une station, sinon on pouvait rester coincé.
- **Effets React :** ne pas renvoyer le résultat de `scrollTo`, certains navigateurs donnent une promesse que React refuse.
- **Git sous Windows** affiche des avertissements LF/CRLF : sans conséquence.

## 1. Objectif

Une app iPhone pour apprendre le mandarin du nouveau HSK 3, en leçons courtes : lire, écrire les caractères, écrire le pinyin, prononcer. Dix minutes par jour, avec des flashcards pour les révisions, une mascotte animée et un bouton feedback sur chaque page.

**À propos du niveau B1-B2.** Réussir le HSK 3 ne garantit pas un B1. L'organisme chinois annonçait B1 pour l'ancien HSK 3, mais les associations de professeurs allemande et française le placent entre A1 et A2. Ce plan couvre le HSK 3. Un vrai B1-B2 demanderait de poursuivre vers les niveaux 5 et 6.

## 2. Décisions

| Sujet | État |
|---|---|
| Programme | **Validé** : nouveau HSK 3.0 (programme officiel de novembre 2025) |
| Format métro, une ville par niveau | **Validé**, détails en partie 6. Chengdu pour le HSK 3 |
| Relecture du chinois | **Validé** : Claude et des agents IA, méthode en partie 5 |
| Niveaux 1 et 2 | **Proposé, à valider** : test de niveau, partie 7 |
| Anciens mots hors programme | **Validé** : gardés en révision, jamais proposés comme nouveaux |
| Tracé | **Validé** : seulement les 250 caractères à savoir écrire, les autres caractères du mot sont affichés |
| Examen | Aucun de prévu pour l'instant |
| Type d'app | **Validé** : app web installable (PWA), car le propriétaire est sous Windows et une app iOS native demande un Mac |
| Hébergement | **Validé** : GitHub Pages, sur le compte du propriétaire |
| Mises à jour | **Validé** : automatiques et immédiates, jamais pendant une session |
| Mots nouveaux | **Validé avec l'étape 3** : ils arrivent par les stations. Les révisions ne contiennent que des mots déjà vus |
| Stockage des feedbacks | **En ligne** : Google Sheet (voir `apps-script/LISEZMOI.md`), essayé depuis un PC. Supabase en secours, partie 4 |
| Style et mascotte | **Validé** : maquette dans `design/maquette.png`, papier crème, encre, rouge, tigre qui porte une flamme |

## 3. Point de départ

État avant les étapes 0 à 3, gardé pour mémoire :

- 301 entrées de vocabulaire, surtout issues de la liste HSK 3 de 2012.
- 233 des 499 mots du nouveau niveau 3 sont présents. Il en manque 260 (quelques mots existent sous une autre forme, par exemple 春 et 春天).
- 454 mots des niveaux 1 et 2 ne sont pas dans l'app.
- Aucune leçon de grammaire, alors que le niveau 3 en compte 96 points.
- 250 caractères à savoir écrire à la main, dont 174 figurent déjà dans nos mots.
- Identifiants des mots et tests automatiques : réglés à l'étape 0.

**Après l'étape 2 :** 562 mots, dont les 500 du niveau 3 officiel (la liste compte 500 entrées). 22 anciens mots sont hors programme. 96 points de grammaire rédigés et relus, affichés dans les stations. 126 fiches sont sourcées (CFDICT et Tatoeba), les 436 autres sont relues par IA.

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

- **Adresse e-mail :** c'est celle du compte Google qui a publié le script. Elle n'apparaît jamais dans le dépôt, qui est public.
- **Risque de spam :** l'adresse d'envoi est visible dans le code de l'app. Le script limite la taille et le nombre d'envois par jour, et ne permet pas de lire le tableau.
- **Risque restant :** un témoignage signale un blocage de ce type d'envoi sur Chrome mobile. L'envoi marche depuis un PC, il reste à l'essayer depuis un vrai iPhone. En cas d'échec, on passe à Supabase, dans un projet séparé. Seul `src/lib/feedbackSend.ts` serait à changer.

## 5. Contenu et sources

| Contenu | Source | Droits |
|---|---|---|
| Mots, caractères, grammaire, thèmes | [Programme officiel](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf), [version en tableaux](https://github.com/chelsea6502/hsk-2025-data) | Utilisé comme liste de référence. Aucun de ses exemples n'est copié |
| Traductions | [CFDICT](https://chine.in/mandarin/dictionnaire/CFDICT/) (français), [CC-CEDICT](https://cc-cedict.org/wiki/) (anglais) | CC BY-SA : citer la source, partager sous la même licence |
| Phrases d'exemple | [Tatoeba](https://tatoeba.org/en/downloads), sinon rédigées par IA et signalées | CC BY 2.0 FR : citer la source |
| Grammaire (explications, exemples, exercices) | Rédigée pour l'app à partir de la liste officielle des 96 points | Aucune copie |
| Voix | Microsoft Azure, voix neuronale, sons générés pour l'app | Sons générés avec le compte Azure du propriétaire |
| Tracé des caractères | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) | Arphic Public License, déjà citée |

**À vérifier une fois :** la version en tableaux n'a pas été comparée ligne à ligne au PDF officiel, que l'environnement de Claude ne peut pas télécharger. Les tests s'appuient sur elle.

### Vérification en quatre passages
1. **Automatique :** chaque mot figure dans la liste officielle, le pinyin et la traduction sont comparés aux dictionnaires, et les caractères hors niveau sont signalés.
2. **Agent traducteur :** il retraduit chaque phrase sans voir le français. Les écarts de sens ressortent.
3. **Agent relecteur :** il cherche les phrases peu naturelles, les erreurs de grammaire et les mots trop difficiles.
4. **Arbitrage :** en cas de désaccord, la phrase est remplacée par une phrase sourcée, ou marquée « douteuse » et retirée des leçons.

**Limite :** des agents basés sur le même modèle peuvent faire la même erreur. Pour la réduire, les sources écrites passent avant l'avis d'une IA. Un modèle différent (par exemple DeepSeek) n'était pas disponible pour cette relecture. Pour le pinyin, la liste officielle l'emporte sur l'avis des relecteurs. Si un sinophone est disponible un jour, 50 phrases au hasard donneront une bonne idée de la qualité.

Chaque fiche affiche sa source et son statut : **sourcé**, **relu par IA** ou **douteux**. Résultat de l'étape 2 : 69 fiches corrigées après relecture (phrases trop difficiles, tournures traduites mot à mot, étages chinois mal convertis), 5 exercices de grammaire ambigus refaits. Les 87 dialogues des stations sont rédigés par IA pour l'app, puis relus par un second agent : 25 corrigés. Un feedback « Chinois faux » remet la fiche en vérification. Dans l'app, la fiche de chaque mot (Lexique) affiche sa source et son statut. Un tableau complet pour contrôle, promis au propriétaire, reste à fournir.

## 6. Leçons au format métro

### Une station = une leçon d'environ 3 minutes
1. Un mini-dialogue de deux répliques. Le pinyin et la traduction s'affichent à la demande.
2. Six ou sept mots, sans ceux déjà vus : sens, son, pinyin, ordre des traits, exemple. « Je le connais déjà » envoie le mot directement en révision espacée.
3. Un ou deux points de grammaire, avec deux exemples et un exercice à trou.
4. Une question par mot (cinq au plus) : sens, écoute, pinyin, retrouver les caractères, tracé, à tour de rôle.
5. Les mots reviennent dans les révisions le lendemain.

**Résultat :** 87 stations, 540 mots (les 500 du niveau 3 et 40 des niveaux 1 et 2) et 96 points de grammaire, chacun une seule fois. Des tests le vérifient.

### Fonctionnement, pour le code
- La leçon en cours est dans la sauvegarde (`lesson`). Chaque étape est un texte court, par exemple `dialogue`, `mot:搬家`, `grammaire:27`, `sens:拿` ou `trace:沙发`. Un `!` devant signale une question déjà ratée une fois : elle ne compte plus dans le score.
- L'étape est enregistrée dès qu'elle est passée : fermer l'app ne fait rien perdre. Si une mise à jour retire un mot, son étape est ignorée.
- Une station est réussie dès qu'elle est finie. Un terminus demande 7 bonnes réponses sur 10, et ne repose pas les questions ratées.
- Dans une ligne, les stations s'ouvrent dans l'ordre. Une correspondance s'ouvre quand la station d'avant est faite sur les deux lignes.
- Le trajet du jour reprend la leçon en cours, sinon choisit la ligne la moins avancée, différente de la dernière.
- Durée des révisions : le temps choisi dans Réglages, moins 4 minutes si la station du jour n'est pas faite (3 minutes au moins).
- En mode silencieux, les questions d'écoute deviennent des questions de sens, et l'oral attend.

### Le plan
- **6 lignes**, une par grand domaine du programme officiel : vie quotidienne (日常生活), études (教育情况), travail (职场生活), nature et environnement (自然与环境), société actuelle (当代社会), culture et traditions (文化与传统).
- Les domaines n'ont pas la même taille : la vie quotidienne est de loin la plus grande. La ligne 1 est coupée en deux branches.
- **Correspondances :** 6 stations de révision qui mélangent deux lignes, facultatives.
- **Terminus :** 10 questions, 7 bonnes réponses pour réussir.
- **Trajet du jour :** l'app propose la prochaine station et change de ligne pour varier. Elle peut aussi choisir une autre ligne. Dans une ligne, l'ordre est fixe, car la grammaire progresse.

### Une ville par niveau

| Ville | Lignes | Mots nouveaux | Points de grammaire | Stations environ |
|---|---|---|---|---|
| HSK 1 et 2 | 5 | 500 | 148 | selon le test de niveau |
| HSK 3, Chengdu | 6 | 500 | 96 | 87 |
| HSK 4 | 7 (science et technologie en plus) | 1 000 | 95 | 165 |

- On change de ville après avoir réussi les terminus, puis un test final. La mascotte prend le train.
- Les mots des villes passées restent dans les révisions, et on peut y retourner.
- De vraies villes chinoises. Chengdu pour le HSK 3, les autres restent à choisir.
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

### Avant de coder (étape 4)
- **À faire valider :** ce principe, et ce que fait l'app si un niveau est « ajouté aux leçons ». Créer la ville HSK 1 et 2 (environ 450 mots et 148 points de grammaire) est un gros travail de contenu. Version courte possible : mettre les mots ratés dans les révisions, sans stations.
- **Contenu manquant :** environ 450 mots des niveaux 1 et 2 ne sont pas dans `hsk3.ts`. Liste à prendre dans [hsk-2025-data](https://github.com/chelsea6502/hsk-2025-data), puis traductions, exemples et vérification comme en partie 5. Commencer par là : sans ces fiches, ni le test ni le tri ne sont possibles.
- **Attention :** les tests imposent que chaque mot au programme (niveaux 1 à 3, `inProgram`) soit dans une station. Il faudra distinguer les mots réservés au test.
- **Sauvegarde :** prévoir les mots présumés connus et le résultat du test dans `AppState`, avec `migrate.ts` et un test. Ne pas les mettre dans `introduced`, sinon les statistiques et les révisions les compteraient comme appris.
- **Réutilisable :** `WordChoice` et `PinyinCard` pour les questions, `markKnown` pour le tri, `EndScreen` pour le résultat.

## 8. Mascotte

Un petit tigre rouge, le signe 王 sur le front, une flamme au bout de la queue :
- humeurs : content, curieux, rusé, fâché (erreur répétée), triste (série perdue, flamme grise), endormi (tout est fait) ;
- endroits : accueil, exercices, bilan, lexique vide, feedback, plan du métro, fin de station ;
- dessin SVG animé en CSS : marche sans réseau et respecte le réglage iOS « Réduire les animations ». Il saute quand on le touche.

Le personnage doit être original, et ne pas ressembler à la chouette de Duolingo.

## 9. Étapes

| Étape | Contenu | Terminé quand |
|---|---|---|
| 0. Fondations (en ligne) | Identifiants stables, reprise de la progression, tests, `CLAUDE.md`, contrôles avant publication | Une sauvegarde actuelle s'importe sans perte, les tests passent |
| 1. Feedback (en ligne, à essayer sur iPhone) | Bouton, contexte, file hors ligne, tableau, rapport | Un feedback envoyé d'un vrai iPhone arrive dans le tableau et le rapport par e-mail |
| 2. Contenu (en ligne) | 500 mots, 96 points de grammaire, sources, vérification | Aucun mot officiel manquant, chaque fiche a une source et un statut |
| 3. Leçons et métro (en ligne) | Stations, plan, trajet du jour, mode silencieux | Une station se fait en entier hors ligne et reprend après fermeture |
| 4. Test de niveau (**prochaine étape**) | Échantillon, tri, vérification discrète | Les trois cas de résultat sont testés |
| 5. Mascotte (en ligne) | Humeurs et animations du tigre | Chaque réaction se déclenche au bon moment |
| 6. Design (en ligne) | Écrans, icône, modes clair et sombre | Comparaison des écrans avec la maquette |

Le feedback passe en premier pour qu'elle puisse signaler les problèmes dès le début. Chaque étape est validée avant publication.

Après l'étape 4 : choisir la ville suivante et préparer le HSK 4 (partie 6), une fois le HSK 3 bien essayé.

## 10. Règles à respecter

- L'adresse de l'app ne change pas, sinon la progression enregistrée sur le téléphone est perdue.
- Une mise à jour n'efface jamais la progression.
- Aucune donnée personnelle ni mot de passe dans le dépôt, qui est public.
- Le projet reste transférable : le tableau et le script sont documentés pour pouvoir changer de propriétaire.

## 11. À tester sur un vrai iPhone

Rien de ceci n'a pu être vérifié par Claude :
- Le micro et la reconnaissance vocale.
- La voix chinoise : qualité, et lecture d'un dialogue entier.
- Le tracé au doigt.
- L'envoi d'un feedback, avec et sans réseau.
- La place du bouton feedback pendant le tracé.
- Les boutons collés en bas de l'écran, avec la barre d'accueil de l'iPhone.
- Une station de bout en bout : dure-t-elle vraiment environ 3 minutes ?

## 12. Reste à décider

1. Le principe du test de niveau (partie 7).
2. Quelles villes après Chengdu ?
