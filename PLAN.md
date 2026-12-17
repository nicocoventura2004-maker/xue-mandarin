# Plan Xué 学

Version du 16 décembre 2026. Ce fichier dit où en est le projet, ce qui est décidé et ce qui reste à faire. `CLAUDE.md` donne les commandes, les fichiers et les règles. Les deux se tiennent à jour à chaque étape.

## 0. Reprendre le projet (à lire en premier)

### Où on en est (17 décembre 2026)
- **En ligne depuis le 16 décembre : Pékin (niveaux 1 et 2) et le nouveau test de niveau** (commit `da67893`).
- **En ligne depuis le 16 décembre, soir** (commit `444a974`) : pause plus courte entre les répliques, plan qui garde la ligne regardée, pinyin des mots chinois dans les fiches de grammaire (`AvecPinyin`, accolades `得{děi}`), 过 après un verbe lu « guo ».
- **En ligne depuis le 16 décembre, nuit** (commit `7f4fff7`) : une phrase n'utilise que des mots déjà vus à Pékin, après la ligne 1 (demande du propriétaire). Détail :
  1. Pékin : les lignes se font dans l'ordre. La ligne 2 s'ouvre quand la ligne 1 est finie (« D’abord : finir la ligne 1 » sur le plan), et le trajet du jour reste sur la première ligne pas finie (`ORDRE_FIXE` et `ligneAvant` dans `src/lib/metro.ts`).
  2. Pékin réécrit : de la ligne 2 à la ligne 5, chaque réplique, exemple de grammaire, exercice et exemple de fiche n'utilise que les mots des stations d'avant et ceux de la station. La ligne 1 fait exception (tout début). Stations réordonnées et déplacées entre lignes pour que ça marche ; aucun identifiant de station changé ni retiré.
  3. 34 mots officiels qui manquaient ajoutés (好, 叫, 家, 给, 对, 多, 那, 就, 从, 每, 但, 还1, 会1, 长1, 得…) : la liste officielle avait été lue sans les mots présents à plusieurs niveaux. `officiel.ts` refait (500 mots), testé. Deux stations nouvelles : `pk-oui` et `pk-certains`. Pékin : 133 stations, 456 mots.
  4. Contrôle : `src/lib/vus.ts` (`motsPasVus`) découpe chaque phrase en mots et liste ceux pas encore vus ; un test (`src/tests/vus.test.ts`) échoue s'il en reste un à Pékin après la ligne 1. Mots vus : ceux des stations d'avant, de la station, des noms propres (`NOMS`), et les mots clés des titres de grammaire (2 caractères au plus). Un caractère seul compte comme vu s'il est dans un mot appris (杯 dans 杯子).
  5. Pinyin relu pour les 387 phrases nouvelles ou changées : une erreur trouvée et corrigée (觉 de 睡了一个小时的觉 lu « jiào », règle dans `phrase.ts`, testée).
- **En ligne depuis le 17 décembre** (commit `7d64365`) : la règle dès la deuxième station, et Chengdu.
  1. Le propriétaire a trouvé des mots pas encore vus dès la leçon 2 : exempter toute la ligne 1 de Pékin était une erreur. Maintenant, seule la première station (`pk-bonjour`, `STATIONS_LIBRES` dans `src/lib/vus.ts`) est exemptée.
  2. Ligne 1 de Pékin réordonnée (43 stations) et réécrite avec des mots simples déjà vus. Les stations des nombres (`pk-chiffres`, `pk-numeros`, `pk-dix`) passent de la ligne 2 à la ligne 1. 了 passe dans `pk-merci`, le point 1045 dans `pk-pluie`, 个 et 两 sont échangés entre `pk-chiffres` et `pk-enfants`. Aucun identifiant changé.
  3. Chengdu : lignes dans l'ordre aussi (1A, 1B, puis 2 à 6), après Pékin (`ORDRE_FIXE = ['pekin', 'chengdu']`). Les mots des niveaux 1 et 2 comptent comme vus. Environ 600 répliques, exemples de grammaire et exemples de fiches réécrits. `matin` a maintenant 4 mots (牙 ajouté), `corps`, `demenager` et `perdu-2` changent de mots.
  4. Un mot appris seul par un titre de grammaire (没) se lit seul : 没有 = 没 + 有. 春节 compte comme nom propre.
  5. Test : `vus.test.ts` échoue s'il reste un mot pas encore vu, à Pékin dès la deuxième station et dans tout Chengdu. Les deux sont à zéro.
  6. Pinyin relu pour les 568 phrases nouvelles ou changées : deux erreurs corrigées dans `phrase.ts` (一个字一个字地 lu « de », 见过马 lu « guo »).
  7. Pour les essais du propriétaire : « La famille » (1B) était commencée sur son téléphone. Elle reste fermée tant que la 1A n'est pas finie. L'utilisatrice n'est pas touchée (pas encore d'accès).
- **En ligne depuis le 17 décembre** (commits `f2d86eb` à `194f79b`) :
  1. Le chinois des fiches de grammaire (titre et explication) suit aussi la règle des mots déjà vus : 208 mots corrigés dans une centaine de fiches, contrôlé par `vus.ts` et testé. Quand l'exemple n'est pas encore possible, la fiche dit qu'il viendra plus loin.
  2. Dialogues : moins de blanc entre les répliques (`BLANC_FIN` 0,5 s, plus de pause ajoutée, dans `speech.ts`). Mesuré : chaque son Azure finit par 0,55 s de blanc au moins et commence par 0,18 s environ.
  3. Mode admin, seulement en local : `http://localhost:5173/?admin` ouvre toutes les stations et toutes les lignes, avec sa propre sauvegarde (`xue:admin`). Sans effet sur le site en ligne.
  4. Révisions à la carte : bouton « Réviser » toujours sur l'accueil (avec le nombre de cartes), même avec une leçon en cours, et sur le plan pour une station faite. Écran `src/screens/Revision.tsx` : durée (5, 10, 15 min ou tout), quoi (lecture, pinyin, tracé, oral, grammaire), d'où (tout, une ville, une ligne, une station). Le choix est gardé (`settings.revision`, lu par `migrate.ts`, testé).
  5. La grammaire entre dans les révisions : une carte `grammaire:<n>` par point d'une station faite, le lendemain de la station. À la première révision, la station compte comme une carte déjà apprise. L'exercice alterne la phrase à trou de la fiche et la réplique à trou de la station ; « Revoir la règle » sous l'exercice.
  6. « S'entraîner » quand rien n'est à revoir : les cartes les plus fragiles du choix, sans toucher au calendrier (`setEntrainement` dans `srs.ts`).
  7. L'oral n'existait que dans les révisions : le propriétaire ne l'avait jamais vu (toujours une leçon en cours, donc jamais de révision). Chaque station a maintenant une étape « Dire » : répéter une réplique de la scène (`dire:<n>`, `repliqueADire` dans `src/lib/metro.ts`, `DireCard` dans `src/exercises/StationCards.tsx`, jugement `judgePhrase` dans `src/lib/speech.ts`, tests `oral.test.ts`). `npm run verif` sait passer cette étape. Pas encore essayé sur un vrai iPhone.
  8. Oral sur iPhone, après le premier essai du propriétaire (micro allumé, « Je t'écoute… », puis rien) : la reconnaissance démarre maintenant tout de suite dans le toucher, sans enregistrer la voix en même temps (les deux se disputaient le micro). Elle juge aussi sur les résultats provisoires (Safari n'en donne pas toujours de final), s'arrête 1,3 s après la dernière syllabe, et au plus après 9 s. Après deux écoutes sans aucun résultat, l'app passe à l'enregistrement et à la comparaison avec le modèle (`listen`, `canRecognize` dans `speech.ts`, tests dans `oral.test.ts`). « Ma voix » n'existe plus qu'en mode enregistrement. Sur iPhone, la dictée doit être activée (Réglages › Général › Clavier).
  9. Prononciation notée par Azure (publié avec le commit suivant `cada6b8`) : la reconnaissance de l'iPhone comprenait mal, même un mot bien dit. Maintenant on s'enregistre (arrêt seul 1,2 s après la voix, 10 s au plus), la voix est convertie en WAV 16 kHz et envoyée à l'évaluation de prononciation d'Azure, qui note chaque caractère (vert, orange, rouge). Bien dit : précision et phrase complète à 80 au moins, aucun caractère sous 60 ; presque : note de 55 au moins. Essais avec la voix modèle : 他是小明 98/100, une autre phrase 10/100 ; 是 dit « si » 21/100. Un ton faux baisse moins la note (笑 au lieu de 小 : 73/100). Les petits mots seuls au ton neutre (吗, 呢, 了, 着) sont mal notés même par la voix modèle : jugés sur le mot reconnu (`tonNeutreSeul`). Laissez-passer de 10 minutes donné par le script Google (`?action=jeton`, clé dans les propriétés du script, voir `apps-script/LISEZMOI.md`, partie 5), ou par `azure.env` en local (`/__jeton`, seulement avec `npm run dev`). Sans réseau ou sans laissez-passer : reconnaissance du téléphone, puis enregistrement et comparaison (`src/exercises/Oral.tsx`). Script Google à jour depuis le 17 décembre : laissez-passer vérifié en ligne (accepté par Azure, phrase notée 98/100). Il a fallu ajouter la liste des droits à la main (`apps-script/appsscript.json`), car Google ne demandait pas le droit d'appeler Azure. Pas encore essayé avec une vraie voix humaine sur iPhone.
  10. Premiers mots coupés (retour du propriétaire) : l'iPhone met près d'une seconde à ouvrir le micro. Le bouton reste gris avec « Attends… », puis devient rouge avec « Parle ! » quand l'enregistrement tourne vraiment (`enregistrer(pret)`, 200 ms après le début, le temps de mesurer le bruit de fond). Une prise trop courte ou illisible compte comme « rien entendu » et ne coupe plus Azure.
  11. Nouveau métro, plus joli et moins uniforme (demande du propriétaire, maquette `design/metro.html`, publié le 17 décembre, commit `8e55004`). Une couleur par ligne, comme un vrai métro, et une forme par ligne (vagues, escaliers ou serpent). En haut, le Temple du Ciel à Pékin, un panda et un piment à Chengdu. Pastilles : faite (pleine, cochée), en cours (grand rond qui bat, avec le tigre), ouverte (anneau), fermée (petit point gris), correspondance (aux deux couleurs, avec le numéro de l'autre ligne), terminus (drapeau).
  12. Retours du propriétaire sur le métro (publié le 17 décembre, commit `194f79b`) : le bouton « Plan » (toute la ville) n'était pas clair, il est retiré. Les dessins sur le côté n'avaient pas de rapport avec les leçons : remplacés par un petit dessin à côté du nom de chaque station qui a un thème concret (bol pour « Manger et boire », panda pour « Les animaux »…), rien pour une station abstraite (« Pourquoi ? »). Liste dans `src/components/Dessins.tsx` (`DESSIN_STATION`) ; testé : seulement de vraies stations, jamais le même dessin deux fois de suite.
  13. Nouveau Lexique (demande du propriétaire, publié le 17 décembre, commit `194f79b`). Deux onglets : « Vocabulaire » et « Grammaire » (les 244 points, pour retrouver une règle). Les onglets, la recherche et les filtres restent en haut quand on descend. Filtres : niveau HSK (1, 2, 3), vus ou pas (et « bien sus » pour les mots). Tri : par station (ordre du métro, nom de la station en titre), de A à Z (pinyin) ou par titre, « à revoir d'abord » et « derniers appris » pour les mots. Fiche d'un point : explication et exemples avec pinyin et son, la station où on l'apprend, la source. Les choix restent quand on change de page. Tout est dans `src/screens/Library.tsx`.
  14. Fêtes à la Duolingo (demande du propriétaire, publié le 17 décembre, commit qui suit `194f79b`). À la fin d'une station réussie et d'une révision : confettis, chiffres qui défilent, et le tigre fait une de 5 danses au hasard, jamais la même deux fois de suite (danse avec des notes, pirouette avec des étoiles, kung-fu, pétards, lanternes). Petit air joué par le code, sans fichier son, muet en mode silencieux. Le premier carillon (ondes simples) faisait « robot » : refait le 17 décembre en imitant un marimba (lame de bois, choc de la baguette), des clochettes et un souffle de flamme, en stéréo avec un peu d'écho (`src/lib/sons.ts`). Le calcul se fait dans un worker (`src/lib/sons.worker.ts`), préparé 2,5 s après le début d'une station ou d'une révision : l'écran ne fige jamais. `design/sons.html` (avec `npm run dev`) fait écouter l'ancien et le nouveau. Corrections du 17 décembre, après essai sur iPhone : (1) l'écran de série se fermait tout seul : « Continuer » est pile à la place de « Terminer », et un double toucher le validait. Un écran qui vient d'apparaître ignore maintenant un toucher commencé avant lui ou dans les premières 0,4 s (fin) ou 0,7 s (série) (`useVraiToucher` dans `src/components/Fete.tsx`) ; le rapport de feedback note quand la série est montrée et quand un toucher est ignoré. (2) La barre des révisions avançait avec le temps seulement (10 minutes) : une révision courte finissait à 30 %. Elle suit maintenant les cartes faites, ou le temps s'il est plus avancé. Après la première station ou révision du jour : écran « Série du jour gagnée ! » (flamme qui grandit, nombre de jours qui tourne, semaine du lundi au dimanche, barre vers le prochain palier avec une lanterne). Paliers : 3, 7, 14, 30, 50, 100, 150, 200, 300, 365 jours, puis chaque centaine (pas 250 : 二百五 veut dire « idiot »). Un jour de palier : feu d'artifice, tigre qui danse, message, la barre se remplit, puis repart vers le palier suivant (« Prochain palier : 14 jours, encore 7 jours »). Pas de « gel de série ». Le jour où l'écran a été montré est gardé dans la sauvegarde (`serieVue`, lu par `migrate.ts`, testé). Avec « Réduire les animations » sur l'iPhone : pas de confettis ni de danse, prochain palier affiché tout de suite. Code : `src/lib/serie.ts`, `src/lib/fete.ts`, `src/components/Fete.tsx`, `src/components/SerieScreen.tsx`, fin de `src/styles.css`. `npm run verif` passe par l'écran de série et vérifie qu'il tient à 320 × 568 sans défiler.
  15. Sauvegarde en ligne (demande du propriétaire, 17 décembre). La progression n'existait que sur le téléphone. Maintenant une copie part dans le script Google des feedbacks, onglet « Sauvegardes » du tableau : après chaque station et révision (écran de fin), au démarrage, au retour du réseau et quand l'app passe en arrière-plan, seulement si elle a changé (`src/lib/enLigne.ts`). Chaque téléphone a un code de 8 lettres (sans I, O, 0, 1), affiché dans les Réglages, partie « Sauvegarde », avec la date de la dernière copie, un bouton « Sauvegarder » et un bouton « Récupérer ». Récupérer demande le code, montre la sauvegarde trouvée (date, mots, stations, jours) et remplace la progression seulement après confirmation, en gardant l'ancienne dans `xue:avant-recuperation` ; le téléphone reprend alors ce code. Données compressées (gzip, environ 10 fois plus petites), une ligne par code, en morceaux de 40 000 caractères entourés de « x » pour que Google Sheets ne les transforme pas. Le code est rangé à part (`xue:enligne`), hors de la sauvegarde de l'app : aucun changement de format. En local (`npm run dev`), seulement à la main ; `npm run verif` bloque le vrai script. Tests : `enligne.test.ts` (app) et `sauvegarde-script.test.ts` (script). **Le propriétaire doit recoller `apps-script/Code.gs` et déployer une nouvelle version** (`apps-script/LISEZMOI.md`, « Si le script change ») ; avant, les Réglages disent « pas encore active sur le serveur ».
- **En ligne avant Pékin** (commit `34248e3`). Étapes 0 à 6 faites (partie 9) :
  - révisions FSRS : un exercice par carte, la production d'abord, exercice « Quel ton entends-tu ? », 60 révisions par jour au plus ;
  - 174 stations de 3 ou 4 mots, dialogues de 4 répliques, 96 points de grammaire, 216 caractères à écrire répartis (partie 6) ;
  - 422 fiches des mots des niveaux 1 et 2 hors stations, et leur test de niveau (partie 7) ;
  - voix Azure (2 935 sons), mode silencieux, bouton feedback, tigre animé ;
  - tableau de contrôle des sources, `sources.csv` (partie 5) ;
  - bloc « Hors ligne » dans les Réglages : dit si l'app s'ouvre en mode avion.
- **Essayé sur un vrai iPhone :** l'app s'ouvre en mode avion depuis l'icône d'accueil (16 décembre). Le reste de la partie 11 n'a pas encore été essayé.
- **L'utilisatrice n'a pas encore accès à l'app :** aucune vraie progression à protéger pour l'instant, mais les règles de sauvegarde s'appliquent déjà.
- **En cours : niveaux 1 et 2 en stations (demande de l'utilisatrice, validée le 16 décembre).** Trois étapes :
  1. Écran « Dans cette station » avec « Je connais déjà » (partie 6) : **en ligne depuis le 16 décembre** (commit `34248e3`).
  2. Une ville Pékin pour les niveaux 1 et 2 : **en ligne depuis le 16 décembre** (partie 6). 422 mots (456 depuis la réécriture) (les 40 déjà à Chengdu y restent), 131 stations, 5 lignes et 5 terminus, les 148 points de grammaire officiels des niveaux 1 et 2, des dialogues avec seulement des caractères des niveaux 1 et 2, 971 sons de plus. Un choix de ville sur le plan, les deux restent ouvertes. 48 exemples de fiches trop difficiles réécrits.
  3. Le test de niveau place dans Pékin : **en ligne depuis le 16 décembre** (partie 7). Finalement sans changement de sauvegarde : « connue » est calculé à partir des mots présumés connus, rien n'est enregistré.
- **À faire ensuite, dans cet ordre :**
  1. ~~Relire les dialogues et les 422 fiches des niveaux 1 et 2~~ : fait le 16 décembre par Claude. 18 répliques corrigées (phrases maladroites, incohérences dans le dialogue, traductions approximatives), 3 exemples de fiches, et 小明 lu Xiǎo Míng. Aucune erreur de sens grave trouvée. Ces textes restent écrits et relus par IA (statut « relu ») : seule une relecture par un sinophone les rendrait plus sûrs.
  2. Le propriétaire regarde la réécriture (une ou deux stations par ligne, Pékin et Chengdu), puis on publie.
  3. Essayer sur iPhone la liste de la partie 11, puis donner l'accès à l'utilisatrice.
  4. Après son premier test de niveau : ajuster les seuils (partie 7).
- **Clé Azure :** la clé 1 est passée dans une discussion avec Claude. Le propriétaire a choisi de la garder : compte gratuit, sans passage prévu à l'offre payante. Ne plus le lui proposer.
- **Jamais fait :** une relecture par un sinophone.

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
- **Hors ligne sur iPhone :** juste après une publication, l'app peut ne pas s'ouvrir en mode avion tant que la nouvelle version n'a pas fini de s'installer. L'ouvrir avec du réseau, la fermer complètement, puis la rouvrir. Le bloc « Hors ligne » des Réglages dit si elle est prête. Essayé sur iPhone le 16 décembre : ça marche. Le navigateur intégré de Claude bloque ce module sur les sites en ligne : tester avec `npm run verif` ou sur l'iPhone.
- **Safari et le son :** un son ne peut jouer qu'après un premier toucher. L'app débloque son lecteur au premier toucher, avec un son vide.
- **Étages chinois :** 八层 est le septième étage français.
- **« Montre-moi » compte comme une erreur.** Une question ratée ne revient qu'une fois dans une station, sinon on pouvait rester coincé.
- **Effets React :** ne pas renvoyer le résultat de `scrollTo`, certains navigateurs donnent une promesse que React refuse.
- **Git sous Windows** affiche des avertissements LF/CRLF : sans conséquence. Seule exception, `sources.csv` est marqué `-text` dans `.gitattributes`, car un test le compare octet par octet.

## 1. Objectif

Une app iPhone pour apprendre le mandarin du nouveau HSK 3, en leçons courtes : lire, écrire les caractères, écrire le pinyin, prononcer. Dix minutes par jour, avec des flashcards pour les révisions, une mascotte animée et un bouton feedback sur chaque page.

**À propos du niveau B1-B2.** Réussir le HSK 3 ne garantit pas un B1. L'organisme chinois annonçait B1 pour l'ancien HSK 3, mais les associations de professeurs allemande et française le placent entre A1 et A2. Ce plan couvre le HSK 3. Un vrai B1-B2 demanderait de poursuivre vers les niveaux 5 et 6.

## 2. Décisions

| Sujet | État |
|---|---|
| Programme | **Validé** : nouveau HSK 3.0 (programme officiel de novembre 2025) |
| Format métro, une ville par niveau | **Validé**, détails en partie 6. Chengdu pour le HSK 3 |
| Relecture du chinois | **Validé** : Claude et des agents IA, méthode en partie 5 |
| Niveaux 1 et 2 | **En ligne** : test de niveau, version courte (mots à apprendre dans les révisions, sans stations), partie 7 |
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

Chaque fiche affiche sa source et son statut : **sourcé**, **relu par IA** ou **douteux**. Résultat de l'étape 2 : 69 fiches corrigées après relecture (phrases trop difficiles, tournures traduites mot à mot, étages chinois mal convertis), 5 exercices de grammaire ambigus refaits. Les dialogues des stations sont rédigés par IA pour l'app, puis relus par IA. Un feedback « Chinois faux » remet la fiche en vérification. Dans l'app, la fiche de chaque mot (Lexique) affiche sa source et son statut.

**Tableau de contrôle :** `sources.csv`, à ouvrir dans Excel ou Google Sheets. Une ligne par mot, exemple, phrase de grammaire et réplique de dialogue, avec chinois, pinyin, français, source et statut. `npm run sources` le refait ; un test échoue s'il n'est plus à jour.

**Pékin (16 décembre), le moins sûr de tout :** 131 dialogues et 148 points de grammaire (`src/data/pekin.ts`, `src/data/grammaire12.ts`) rédigés et relus par IA, en une seule passe, sans agents de relecture. Vérifié par script et par les tests : caractères des niveaux 1 et 2 seulement (plus ceux des mots de la station), chaque mot dans son dialogue, un trou par point de grammaire, seulement des mots déjà vus dès la deuxième station (réécriture du 16 décembre, nuit), pinyin relu phrase par phrase. Limite connue : les compléments de direction gardent leur ton. À faire relire en priorité, avant ou juste après la publication.

**Ajouts du 16 décembre, moins sûrs que le reste :**
- les 174 dialogues réécrits pour les nouvelles stations (rédigés et relus par IA) ;
- les 422 fiches des niveaux 1 et 2 (section « Bases » de `hsk3.ts`), rédigées par IA puis vérifiées par un script : pinyin de la liste officielle, caractères des niveaux 1 à 3, mot présent dans l'exemple, pas de doublon. Le même modèle a écrit et relu : à faire relire en priorité.

## 6. Leçons au format métro

### Une station = une leçon d'environ 3 minutes
0. **Dans cette station :** les mots (caractères, pinyin, sens), la grammaire en une ligne et les caractères à écrire. Deux boutons :
   - « Commencer » : la station normale ;
   - « Je connais déjà » : une vérification rapide, une question par mot (sens ou caractères) et l'exercice de grammaire. Tout juste : la station est validée et ses mots pas encore vus partent en révision, sans y toucher s'ils y sont déjà. Une erreur : un écran « On la fait ensemble », puis la station en entier.
1. **La scène :** un dialogue de 4 répliques qui contient tous les mots de la station. Pinyin et traduction à la demande.
2. **Les mots** (3 ou 4), sans ceux déjà vus : sens, son, pinyin, exemple. « Je le connais déjà » l'envoie directement en révision.
3. **Écrire** 1 ou 2 caractères du programme d'écriture, chacun appris dans une seule station.
4. **La grammaire** vue dans la scène : une réplique à trou.
5. **Une question par mot**, dans un ordre fixe : écoute, pinyin, retrouver les caractères, pinyin.
6. **Le tracé** de mémoire des mots qui ont un caractère à écrire.
7. **Remettre une réplique dans l'ordre.**
8. **Dire une réplique à voix haute** : la plus courte avec un mot de la station (4 à 12 caractères). La reconnaissance vocale dit « Bien dit », « Presque » ou « Pas tout à fait » ; pas compté dans le score. Sans reconnaissance, on s'enregistre et on compare. Mode silencieux : on passe.
9. Réécouter la scène. Les mots et la grammaire reviennent dans les révisions le lendemain.

**Résultat :** 174 stations, 540 mots (les 500 du niveau 3 et 40 des niveaux 1 et 2) et 96 points de grammaire, chacun une seule fois. 216 caractères à écrire sont répartis dans les stations ; les 34 autres sont dans le test de niveau. Des tests le vérifient.

Format d'une station : en tête de `src/data/metro.ts`. Les identifiants `matin`, `matin-2`… ne changent plus une fois publiés.

### Fonctionnement, pour le code
- La leçon en cours est dans la sauvegarde (`lesson`). Chaque étape est un texte court, par exemple `dialogue`, `mot:搬家`, `grammaire:27`, `sens:拿` ou `trace:沙发`. Un `!` devant signale une question déjà ratée une fois : elle ne compte plus dans le score. Un `?` devant signale une question de la vérification rapide : elle ne touche pas aux révisions. `apercu` est l'écran « Dans cette station », `rate` l'écran après une erreur de vérification. Pas de changement de format de sauvegarde : les étapes restent des textes.
- L'étape est enregistrée dès qu'elle est passée : fermer l'app ne fait rien perdre. Si une mise à jour retire un mot, son étape est ignorée.
- Une station est réussie dès qu'elle est finie. Un terminus demande 7 bonnes réponses sur 10, et ne repose pas les questions ratées.
- Révisions : un seul exercice par carte, produire avant de reconnaître (tracé, puis pinyin, oral, sens). La carte pinyin alterne « écris le pinyin » et « Quel ton entends-tu ? » ; en mode silencieux, cette question devient « Quels sont les tons de ce mot ? ». 60 révisions par jour au plus.
- Dans une ligne, les stations s'ouvrent dans l'ordre. Une correspondance s'ouvre quand la station d'avant est faite sur les deux lignes.
- Les lignes se font dans l'ordre, à Pékin comme à Chengdu (`ORDRE_FIXE`, `ligneAvant`) : une ligne s'ouvre quand celle d'avant est finie.
- Le trajet du jour reprend la leçon en cours, sinon prend la première ligne pas finie.
- Durée des révisions : le temps choisi dans Réglages, moins 4 minutes si la station du jour n'est pas faite (3 minutes au moins).
- En mode silencieux, les questions d'écoute deviennent des questions de sens, et l'oral attend.

### Le plan
- **6 lignes**, une par grand domaine du programme officiel : vie quotidienne (日常生活), études (教育情况), travail (职场生活), nature et environnement (自然与环境), société actuelle (当代社会), culture et traditions (文化与传统).
- Les domaines n'ont pas la même taille : la vie quotidienne est de loin la plus grande. La ligne 1 est coupée en deux branches.
- **Correspondances :** 6 stations de révision qui mélangent deux lignes, facultatives.
- **Terminus :** 10 questions, 7 bonnes réponses pour réussir.
- **Dessin :** chaque ligne a sa couleur et sa forme (`src/components/MetroDecor.tsx`). Une station au thème concret a un petit dessin à côté de son nom (`src/components/Dessins.tsx`) : en ajouter un pour toute nouvelle station concrète.
- **Trajet du jour :** l'app propose la prochaine station et change de ligne pour varier. Elle peut aussi choisir une autre ligne. Dans une ligne, l'ordre est fixe, car la grammaire progresse.

### Une ville par niveau

| Ville | Lignes | Mots nouveaux | Points de grammaire | Stations environ |
|---|---|---|---|---|
| HSK 1 et 2, Pékin | 5 | 456 (les 40 autres sont à Chengdu) | 148 | 133 |
| HSK 3, Chengdu | 6 | 500 | 96 | 174 |
| HSK 4 | 7 (science et technologie en plus) | 1 000 | 95 | 165 |

- **Pékin** (`src/data/pekin.ts`, même format que Chengdu) : 5 lignes, de « Moi et les autres » à « Loisirs, santé et météo ». Lignes de 43, 23, 26, 23 et 18 stations, à faire dans l'ordre. Une station = 3 ou 4 mots et 1 point de grammaire (2 dans 20 stations, aucun dans 5, un trou par point dans le dialogue). Dès la deuxième station, une phrase n'utilise que des mots déjà vus (`src/lib/vus.ts`, testé). Identifiants en `pk-`. Points de grammaire : niveau 1 numérotés 1001 à 1070, niveau 2 2001 à 2078 (`GRAMMAIRE_NIVEAU1` et `GRAMMAIRE_NIVEAU2` dans `officiel.ts`). Les 33 caractères à écrire qu'aucune station de Chengdu ne fait tracer sont tracés à Pékin.
- **Choix de la ville :** deux onglets en haut du plan, Pékin d'abord. La ville choisie est gardée (`ville` dans `AppState`, Pékin pour une nouvelle sauvegarde, Chengdu si une station de Chengdu est déjà faite). Le trajet du jour reste dans cette ville, puis passe à l'autre quand elle est finie. Le compteur de mots de l'accueil compte les deux villes (996 mots).
- Ensuite : on change de ville après avoir réussi les terminus, puis un test final. La mascotte prend le train.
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

Refait le 16 décembre pour Pékin, en ligne. Code : `src/lib/niveau.ts`, `src/screens/Niveau.tsx`, et `estConnue` dans `src/lib/metro.ts`. Le test trie les 456 mots des stations de Pékin.

1. **40 mots**, environ 5 minutes : 20 de niveau 1, puis 20 de niveau 2. Elle voit le mot et choisit son sens parmi quatre, ou touche « Je ne sais pas ».
2. **Résultat par niveau :**
   - 18 sur 20 ou plus : les autres mots du niveau sont **présumés connus** ;
   - de 12 à 17 : elle touche, dans la grille des autres mots du niveau, ceux qu'elle ne connaît pas ;
   - moins de 12 : tous les mots du niveau sont à apprendre.
3. **Écriture :** 8 mots à tracer de mémoire, parmi ceux qui font tracer un des 33 caractères des stations de Pékin. Un mot mal tracé est à apprendre ; moins de 6 sur 8, tous ces mots le sont.
4. **Stations connues :** une station de Pékin dont tous les mots sont présumés connus (terminus compris) est **connue** : rond clair coché sur le plan, « Connue, d'après ton test de niveau » et un bouton « La faire quand même ». Le trajet du jour la saute. Si tout Pékin est connu, le trajet passe à Chengdu.
5. **Chaque jour :** 5 mots présumés connus sont vérifiés au début des révisions (« Je savais » ou « Je ne savais pas »). Un mot raté sort des mots connus : sa station redevient à faire. Les « 5 mots à apprendre par jour » ont disparu : les mots à apprendre s'apprennent dans les stations.

« Connue » n'est pas enregistré : c'est calculé à partir du champ `niveau.connus` de la sauvegarde, qui existait déjà. Pas de changement de format, donc rien dans `migrate.ts`. Les champs `aApprendre` et `ajoutJour` restent dans la sauvegarde mais ne servent plus. Une sauvegarde qui a fait l'ancien test : ses mots ajoutés aux révisions ne marquent pas de station connue, sauf si elle refait le test (ils comptent alors comme connus).

Le test est proposé sur l'accueil tant qu'il n'est ni fait ni remis à plus tard. Il se fait ou se refait dans les Réglages, qui affichent aussi le bilan (mots présumés connus, stations connues). Les mots présumés connus ne sont pas dans `introduced` : les statistiques ne les comptent pas comme appris.

Vérifié dans le navigateur le 16 décembre : test fait en entier (19 et 18 sur 20, écriture passée), 118 stations sur 131 marquées connues, plan en clair et en sombre à 375 px.

**Limites, à revoir après son premier test :**
- le test vérifie la lecture (le sens), pas le pinyin ni les tons, ni la grammaire des stations sautées ;
- la grille de tri est longue (environ 250 mots au niveau 1) ;
- les seuils sont des estimations.

## 8. Mascotte

Un petit tigre rouge, le signe 王 sur le front, une flamme au bout de la queue :
- humeurs : content, curieux, rusé, fâché (erreur répétée), triste (série perdue, flamme grise), endormi (tout est fait) ;
- endroits : accueil, exercices, bilan, lexique vide, feedback, plan du métro, fin de station ;
- dessin SVG animé en CSS : marche sans réseau et respecte le réglage iOS « Réduire les animations ». Il saute quand on le touche.

En fin de station ou de révision réussie, il fait une de 5 danses au hasard (voir partie 0, point 14).

Le personnage doit être original, et ne pas ressembler à la chouette de Duolingo.

## 9. Étapes

| Étape | Contenu | Terminé quand |
|---|---|---|
| 0. Fondations (en ligne) | Identifiants stables, reprise de la progression, tests, `CLAUDE.md`, contrôles avant publication | Une sauvegarde actuelle s'importe sans perte, les tests passent |
| 1. Feedback (en ligne, à essayer sur iPhone) | Bouton, contexte, file hors ligne, tableau, rapport | Un feedback envoyé d'un vrai iPhone arrive dans le tableau et le rapport par e-mail |
| 2. Contenu (en ligne) | 500 mots, 96 points de grammaire, sources, vérification | Aucun mot officiel manquant, chaque fiche a une source et un statut |
| 3. Leçons et métro (en ligne) | Stations, plan, trajet du jour, mode silencieux | Une station se fait en entier hors ligne et reprend après fermeture |
| 4. Test de niveau (en ligne) | Échantillon, tri, vérification discrète | Les trois cas de résultat sont testés |
| 5. Mascotte (en ligne) | Humeurs et animations du tigre | Chaque réaction se déclenche au bon moment |
| 6. Design (en ligne) | Écrans, icône, modes clair et sombre | Comparaison des écrans avec la maquette |
| 7. Niveaux 1 et 2 (en ligne) | « Dans cette station », ville de Pékin, test de niveau qui marque les stations connues | Publié le 16 décembre |
| 8. Mots déjà vus (en ligne) | Lignes dans l'ordre, phrases avec seulement des mots déjà vus | Test `vus.test.ts` à zéro pour chaque ville |
| 9. Fêtes et série (en ligne) | Danses du tigre, confettis, écran « Série du jour gagnée », paliers | Tient à 320 px, `npm run verif` |
| 10. Sauvegarde en ligne | Copie automatique dans le tableau, code par téléphone, récupération | Une sauvegarde faite sur un téléphone se récupère sur un autre |

Le feedback passe en premier pour qu'elle puisse signaler les problèmes dès le début. Chaque étape est validée avant publication.

Ensuite : choisir la ville suivante et préparer le HSK 4 (partie 6), une fois le HSK 3 bien essayé.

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
- Le test de niveau en entier, et la grille de tri au doigt.
- Le choix de ville en haut du plan, et une station de Pékin à deux points de grammaire.
- Les menus de filtres et de tri du Lexique (menu de choix de l'iPhone).
- La sauvegarde en ligne : la date se met à jour après une station, et « Récupérer » avec le code marche sur un autre appareil.
- Les fêtes de fin : fluidité des danses et des confettis, carillon (après un toucher, et muet en mode silencieux), écran de série avec la barre d'accueil.

## 12. Reste à décider

1. Les seuils du test de niveau, après son premier test (partie 7).
2. Quelles villes après Chengdu ?
