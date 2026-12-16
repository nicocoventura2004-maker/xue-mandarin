// Vocabulaire du HSK 3 (programme officiel de novembre 2025), regroupé par thèmes.
// Une ligne par mot, champs séparés par | :
//   1. identifiant (les caractères, plus un numéro pour les homographes)
//   2. pinyin, une syllabe par caractère
//   3. traduction française
//   4. phrase d'exemple   5. sa traduction
//   6. texte lu par la synthèse vocale, si différent (pour les caractères à plusieurs lectures :
//      on fait lire un homophone pour que l'audio corresponde au bon pinyin, 还 huán, 长 zhǎng…)
//   7. niveau HSK 3.0 du mot : 1, 2, 3, 4… ; vide s'il n'est plus au programme
//   8. sources, séparées par des virgules : cfdict (traduction tirée du CFDICT),
//      tatoeba:numéro (phrase tirée de Tatoeba), ia (rédigé par IA)
//   9. statut : sourcé, relu (relu par IA), à relire, douteux
//
// L'identifiant d'un mot est son premier champ : on peut donc ajouter, déplacer ou corriger des
// lignes sans toucher à la progression. Deux mots qui s'écrivent pareil portent un numéro, comme
// dans le programme officiel : 只1 (zhī) et 只2 (zhǐ). Ne jamais renommer un identifiant publié.

const RAW = `
## Famille et personnes
阿姨|ā yí|tante ; madame (femme d'âge mûr)|阿姨，您好！请问洗手间在哪儿？|Bonjour madame ! Où sont les toilettes, s'il vous plaît ?||3|ia|relu
叔叔|shū shu|oncle ; monsieur (homme d'âge mûr)|叔叔给了我一个很好看的礼物。|Mon oncle m'a offert un très joli cadeau.||3|ia|relu
奶奶|nǎi nai|grand-mère (paternelle)|奶奶每天早上去公园锻炼身体。|Ma grand-mère va faire de l'exercice au parc tous les matins.||2|ia|relu
爷爷|yé ye|grand-père (paternel)|爷爷年轻的时候是一名司机。|Quand il était jeune, mon grand-père était chauffeur.||2|ia|relu
邻居|lín jū|voisin|我的邻居很热情，经常帮助我。|Mon voisin est très chaleureux, il m'aide souvent.||3|ia|relu
同事|tóng shì|collègue|我和同事一起去吃午饭。|Je vais déjeuner avec mes collègues.||3|ia|relu
经理|jīng lǐ|directeur, manager|经理正在开会，请您等一下。|Le directeur est en réunion, veuillez patienter un instant.||3|ia|relu
客人|kè rén|invité ; client|今天晚上家里有客人。|Ce soir, nous avons des invités à la maison.||3|ia|relu
司机|sī jī|chauffeur|出租车司机对这个城市很了解。|Le chauffeur de taxi connaît très bien cette ville.||3|ia|relu
校长|xiào zhǎng|directeur d'école|校长在学校门口欢迎新同学。|Le directeur accueille les nouveaux élèves à l'entrée de l'école.||3|ia|relu
别人|bié rén|les autres, autrui|不要总是想别人会怎么说。|Ne pense pas toujours à ce que diront les autres.||3|ia|relu
自己|zì jǐ|soi-même|这件事你应该自己决定。|Tu devrais décider de cette affaire toi-même.||2|ia|relu
爱人|ài ren|époux, épouse|她爱人是一名医生。|Son mari est médecin.||3|cfdict,ia|relu
出生|chū shēng|naître|这是他出生的城市。|C'est la ville où il est né.||3|cfdict,tatoeba:782373|sourcé
大人|dà ren|adulte|你现在是大人了。|Tu es un adulte maintenant.||3|cfdict,tatoeba:471372|sourcé
夫妻|fū qī|mari et femme, couple|他们是一对年轻的夫妻。|C'est un jeune couple.||3|cfdict,ia|relu
姐妹|jiě mèi|sœurs|我的两个姐妹都结婚了。|Mes deux sœurs sont mariées.||3|cfdict,tatoeba:346791|sourcé
老人|lǎo rén|personne âgée|她把自己的位子让给了一个老人。|Elle a cédé sa place à une personne âgée.||3|cfdict,ia|relu
名人|míng rén|célébrité|他是我们城市的名人。|C'est une célébrité dans notre ville.||3|cfdict,ia|relu
男人|nán rén|homme|这是我见过的最高的男人了。|C'est l'homme le plus grand que j'aie jamais vu.||3|cfdict,tatoeba:334404|sourcé
女人|nǚ rén|femme|我看见一个穿黑衣服的女人。|J'ai vu une femme habillée en noir.||3|cfdict,tatoeba:333954|sourcé
咱们|zán men|nous (toi et moi compris)|这里人太多了。咱们换个地方吧。|Il y a trop de monde ici. Allons ailleurs.||3|cfdict,tatoeba:775903|sourcé

## Corps et santé
鼻子|bí zi|nez|熊猫的鼻子是黑色的。|Le nez du panda est noir.||4|ia|relu
耳朵|ěr duo|oreille|他的耳朵有点儿疼。|Il a un peu mal à l'oreille.||3|ia|relu
脸|liǎn|visage|她笑的时候脸很红。|Quand elle rit, son visage devient tout rouge.||3|ia|relu
口|kǒu|bouche ; (classificateur des membres d'une famille)|我家有四口人。|Nous sommes quatre dans ma famille.||1|ia|relu
脚|jiǎo|pied|走了一天，我的脚很疼。|J'ai marché toute la journée, j'ai mal aux pieds.||3|ia|relu
腿|tuǐ|jambe|他的腿很长，跑得很快。|Il a de longues jambes, il court très vite.||3|ia|relu
头发|tóu fa|cheveux|你的头发真好看！|Tes cheveux sont vraiment beaux !||3|ia|relu
个子|gè zi|taille (d'une personne)|弟弟的个子比我高。|Mon petit frère est plus grand que moi.||2|ia|relu
矮|ǎi|petit (de taille), bas|我比哥哥矮一点儿。|Je suis un peu plus petit que mon grand frère.||3|ia|relu
胖|pàng|gros|这只猫太胖了！|Ce chat est trop gros !||3|ia|relu
瘦|shòu|mince, maigre|她最近瘦了很多。|Elle a beaucoup maigri ces derniers temps.||3|ia|relu
健康|jiàn kāng|santé ; en bonne santé|多运动对健康很好。|Faire beaucoup de sport, c'est très bon pour la santé.||3|ia|relu
感冒|gǎn mào|rhume ; s'enrhumer|我感冒了，今天不能去上班。|J'ai attrapé un rhume, je ne peux pas aller travailler aujourd'hui.||3|ia|relu
发烧|fā shāo|avoir de la fièvre|孩子发烧了，要去医院。|L'enfant a de la fièvre, il faut aller à l'hôpital.||3|ia|relu
疼|téng|avoir mal, douloureux|我头疼，想休息一下。|J'ai mal à la tête, je voudrais me reposer un peu.||2|ia|relu
锻炼|duàn liàn|faire de l'exercice, s'entraîner|我每个周末都去锻炼身体。|Je fais du sport tous les week-ends.||3|ia|relu
刷牙|shuā yá|se brosser les dents|睡觉以前要刷牙。|Il faut se brosser les dents avant de dormir.|||ia|relu
洗澡|xǐ zǎo|se laver, prendre une douche|我习惯晚上洗澡。|J'ai l'habitude de me doucher le soir.||3|ia|relu
病人|bìng rén|malade, patient|医生每天早上去看病人。|Le médecin passe voir les malades chaque matin.||3|cfdict,ia|relu
出院|chū yuàn|sortir de l'hôpital|奶奶下个星期就能出院了。|Grand-mère pourra sortir de l'hôpital la semaine prochaine.||3|cfdict,ia|relu
身高|shēn gāo|taille (d'une personne)|他的身高是一米八。|Il mesure un mètre quatre-vingts.||3|cfdict,ia|relu
牙|yá|dent|我牙疼，要去看医生。|J'ai mal aux dents, je dois aller chez le médecin.||3|cfdict,ia|relu
住院|zhù yuàn|être hospitalisé|他病得很重，住院了。|Il est très malade, il a été hospitalisé.||3|cfdict,ia|relu
嘴|zuǐ|bouche|嘴里有东西的时候不准说话。|On ne parle pas la bouche pleine.||3|cfdict,tatoeba:335276|sourcé

## La maison
厨房|chú fáng|cuisine (pièce)|妈妈在厨房做饭。|Maman prépare à manger dans la cuisine.||4|ia|relu
冰箱|bīng xiāng|réfrigérateur|冰箱里还有一些啤酒。|Il reste quelques bières dans le frigo.||3|ia|relu
空调|kōng tiáo|climatisation|天气太热了，快开空调吧。|Il fait trop chaud, allume vite la clim.||3|ia|relu
灯|dēng|lampe, lumière|离开房间的时候请关灯。|Éteignez la lumière en quittant la pièce, s'il vous plaît.||3|ia|relu
洗手间|xǐ shǒu jiān|toilettes|请问，洗手间在几层？|Excusez-moi, les toilettes sont à quel étage ?||2|ia|relu
楼|lóu|immeuble ; étage|我住在那个楼的六层。|J'habite au cinquième étage de cet immeuble.||2|ia|relu
层|céng|étage ; couche|我们的办公室在十二层。|Notre bureau est au onzième étage.||3|ia|relu
电梯|diàn tī|ascenseur|电梯坏了，我们只能走上去。|L'ascenseur est en panne, on doit monter à pied.||3|ia|relu
搬|bān|déménager ; transporter|我们下个月要搬到北京。|Le mois prochain, nous allons déménager à Pékin.||3|ia|relu
打扫|dǎ sǎo|nettoyer, faire le ménage|周末我要打扫房间。|Ce week-end, je dois faire le ménage dans ma chambre.||3|ia|relu
干净|gān jìng|propre|房间打扫得很干净。|La chambre a été très bien nettoyée.||3|ia|relu
安静|ān jìng|calme, silencieux|图书馆里很安静。|Il fait très calme dans la bibliothèque.||3|ia|relu
盘子|pán zi|assiette|桌子上有三个盘子。|Il y a trois assiettes sur la table.||3|ia|relu
碗|wǎn|bol|我吃了两碗米饭。|J'ai mangé deux bols de riz.||3|ia|relu
筷子|kuài zi|baguettes|你会用筷子吗？|Tu sais utiliser des baguettes ?||3|ia|relu
瓶子|píng zi|bouteille|这个瓶子里是什么？|Qu'y a-t-il dans cette bouteille ?||3|ia|relu
伞|sǎn|parapluie|外面下雨了，别忘了带伞。|Il pleut dehors, n'oublie pas de prendre un parapluie.||3|ia|relu
照相机|zhào xiàng jī|appareil photo|我的照相机是新买的。|Mon appareil photo est tout neuf.|||ia|relu
照片|zhào piàn|photo|这张照片是在黄河边上照的。|Cette photo a été prise au bord du fleuve Jaune.||3|ia|relu
笔记本|bǐ jì běn|carnet ; ordinateur portable|我把笔记本忘在教室了。|J'ai oublié mon carnet dans la salle de classe.||3|ia|relu
行李箱|xíng li xiāng|valise|你的行李箱太重了！|Ta valise est trop lourde !|||ia|relu
信用卡|xìn yòng kǎ|carte de crédit|在这儿可以用信用卡吗？|Peut-on payer par carte de crédit ici ?||3|ia|relu
护照|hù zhào|passeport|出国的时候一定要带护照。|Il faut absolument prendre son passeport pour aller à l'étranger.||3|ia|relu
礼物|lǐ wù|cadeau|这是我送给你的生日礼物。|Voici le cadeau d'anniversaire que je t'offre.||3|ia|relu
包|bāo|sac ; envelopper|我的包里有一本书。|Il y a un livre dans mon sac.||2|ia|relu
搬家|bān jiā|déménager|我下个月要搬家了。|Je déménage le mois prochain.||3|cfdict,tatoeba:425566|sourcé
电|diàn|électricité|家里没有电了。|Il n'y a plus d'électricité à la maison.||3|cfdict,ia|relu
房子|fáng zi|maison, logement|这是我年轻时候住的房子。|C'est la maison où j'habitais quand j'étais jeune.||3|cfdict,tatoeba:334790|sourcé
花园|huā yuán|jardin|我爸爸在花园里。|Mon père est dans le jardin.||3|cfdict,tatoeba:791652|sourcé
楼梯|lóu tī|escalier|他跑上了楼梯。|Il a monté l'escalier en courant.||3|cfdict,tatoeba:1323689|sourcé
扫|sǎo|balayer|他在门口扫地。|Il balaie devant la porte.||3|cfdict,ia|relu
沙发|shā fā|canapé|这个沙发很舒服。|Ce canapé est très confortable.||3|cfdict,tatoeba:10054257|sourcé
刷|shuā|brosser|我的儿子在刷牙。|Mon fils se brosse les dents.||3|cfdict,tatoeba:7781467|sourcé
卫生间|wèi shēng jiān|toilettes, salle de bain|请问，卫生间在哪儿？|Excusez-moi, où sont les toilettes ?||3|cfdict,ia|relu
屋子|wū zi|pièce ; maison|这间屋子很大，也很干净。|Cette pièce est grande et très propre.||3|cfdict,ia|relu
洗衣机|xǐ yī jī|machine à laver|你把衣服从洗衣机里拿出来了吗？|As-tu sorti le linge de la machine à laver ?||3|cfdict,tatoeba:2300179|sourcé
箱子|xiāng zi|caisse, valise, boîte|这个箱子是空的，里面什么也没有。|Cette caisse est vide, il n'y a rien dedans.||3|cfdict,ia|relu
牙刷|yá shuā|brosse à dents|我忘了带牙刷。|J'ai oublié d'apporter ma brosse à dents.||3|cfdict,ia|relu

## En ville
城市|chéng shì|ville|上海是一个很大的城市。|Shanghai est une très grande ville.||3|ia|relu
街道|jiē dào|rue|这条街道很干净。|Cette rue est très propre.||4|ia|relu
地方|dì fang|endroit, lieu|这个地方的环境很好。|Le cadre de cet endroit est très agréable.||3|ia|relu
附近|fù jìn|à proximité, environs|这附近有银行吗？|Y a-t-il une banque près d'ici ?||3|ia|relu
超市|chāo shì|supermarché|我去超市买点儿水果。|Je vais au supermarché acheter des fruits.||1|ia|relu
银行|yín háng|banque|银行几点关门？|À quelle heure ferme la banque ?||3|ia|relu
宾馆|bīn guǎn|hôtel|我们住的宾馆离车站很近。|L'hôtel où nous logeons est tout près de la gare.||3|ia|relu
图书馆|tú shū guǎn|bibliothèque|我经常去图书馆复习。|Je vais souvent réviser à la bibliothèque.||3|ia|relu
办公室|bàn gōng shì|bureau (pièce)|王经理在办公室吗？|Le directeur Wang est-il dans son bureau ?||3|ia|relu
公园|gōng yuán|parc|公园里有很多花和树。|Il y a beaucoup de fleurs et d'arbres dans le parc.||3|ia|relu
地铁|dì tiě|métro|坐地铁去机场很方便。|C'est très pratique d'aller à l'aéroport en métro.||2|ia|relu
地图|dì tú|carte (géographique)|我们看一下地图吧。|Regardons un peu la carte.||3|ia|relu
站|zhàn|station, arrêt ; se tenir debout|下一站是北京大学。|Le prochain arrêt est l'Université de Pékin.||3|ia|relu
船|chuán|bateau|我们坐船过河吧。|Traversons la rivière en bateau.||3|ia|relu
辆|liàng|(classificateur des véhicules)|门口有一辆红色的车。|Il y a une voiture rouge devant la porte.||3|ia|relu
骑|qí|monter (à vélo, à cheval)|我每天骑自行车上班。|Je vais au travail à vélo tous les jours.||3|ia|relu
起飞|qǐ fēi|décoller|飞机马上就要起飞了。|L'avion va bientôt décoller.||3|ia|relu
方便|fāng biàn|pratique, commode|住在这儿买东西很方便。|Habiter ici, c'est très pratique pour faire les courses.||3|ia|relu
东|dōng|est|太阳从东边出来。|Le soleil se lève à l'est.||3|ia|relu
西|xī|ouest|图书馆在学校的西边。|La bibliothèque est du côté ouest de l'école.||3|ia|relu
南|nán|sud|学校的南边有一个公园。|Il y a un parc au sud de l'école.||3|ia|relu
北方|běi fāng|nord, le Nord|北方的冬天很冷。|L'hiver est très froid dans le Nord.||3|ia|relu
中间|zhōng jiān|milieu, entre|银行在超市和宾馆中间。|La banque est entre le supermarché et l'hôtel.||3|ia|relu
向|xiàng|vers, en direction de|一直向前走，就到了。|Continue tout droit, tu y seras.||3|ia|relu
经过|jīng guò|passer par|我每天都经过这个公园。|Je passe par ce parc tous les jours.||3|ia|relu
离开|lí kāi|quitter, partir|他昨天离开了北京。|Il a quitté Pékin hier.||3|ia|relu
国家|guó jiā|pays|你去过几个国家？|Combien de pays as-tu visités ?||3|ia|relu
世界|shì jiè|monde|世界上有很多有意思的地方。|Il y a beaucoup d'endroits intéressants dans le monde.||3|ia|relu
黄河|Huáng hé|le fleuve Jaune|黄河是中国第二长的河。|Le fleuve Jaune est le deuxième plus long fleuve de Chine.|||ia|relu
环境|huán jìng|environnement, cadre|这个公园的环境很安静。|Le cadre de ce parc est très calme.||3|ia|relu
北|běi|nord|风从北边来。|Le vent souffle du nord.||3|cfdict,tatoeba:2456086|sourcé
出发|chū fā|partir, se mettre en route|他明天出发去中国。|Il part pour la Chine demain.||3|cfdict,tatoeba:363883|sourcé
地点|dì diǎn|lieu, endroit (d'un rendez-vous, d'un événement)|请告诉我见面的时间和地点。|Dis-moi l'heure et le lieu du rendez-vous, s'il te plaît.||3|cfdict,ia|relu
东北|dōng běi|nord-est|他是从东北来的。|Il vient du nord-est.||3|cfdict,ia|relu
东方|dōng fāng|est ; l'Orient|他对东方文化很感兴趣。|Il s'intéresse beaucoup à la culture orientale.||3|cfdict,ia|relu
东南|dōng nán|sud-est|我们学校在城市的东南边。|Notre école est dans le sud-est de la ville.||3|cfdict,ia|relu
方向|fāng xiàng|direction|哪个方向是北？|Dans quelle direction est le nord ?||3|cfdict,tatoeba:392201|sourcé
高铁|gāo tiě|train à grande vitesse|坐高铁去上海只要五个小时。|En train à grande vitesse, il ne faut que cinq heures pour aller à Shanghai.||3|cfdict,ia|relu
红绿灯|hóng lǜ dēng|feu de circulation|过马路的时候要看红绿灯。|Quand on traverse la rue, il faut regarder le feu.||3|cfdict,ia|relu
检票|jiǎn piào|contrôler les billets|上车前要先检票。|Avant de monter dans le train, il faut faire contrôler son billet.||3|ia|relu
街|jiē|rue|街上有几百辆车。|Il y avait des centaines de voitures dans la rue.||3|cfdict,tatoeba:429169|sourcé
路边|lù biān|bord de la route|我们在路边等你。|On t'attend au bord de la route.||3|cfdict,ia|relu
路口|lù kǒu|carrefour|在第二个路口往右走。|Au deuxième carrefour, tourne à droite.||3|cfdict,ia|relu
马路|mǎ lù|rue, route|我看见他穿过了马路。|Je l'ai vu traverser la rue.||3|cfdict,tatoeba:405046|sourcé
南方|nán fāng|le sud|南方的冬天不太冷。|Dans le sud, l'hiver n'est pas très froid.||3|cfdict,ia|relu
汽车|qì chē|voiture|他家有两辆汽车。|Sa famille a deux voitures.||3|cfdict,ia|relu
市|shì|ville ; marché|他在市中心工作。|Il travaille dans le centre-ville.||3|cfdict,ia|relu
外地|wài dì|ailleurs, une autre région|我在外地生活了很久。|J'ai longtemps vécu dans une autre région.||3|cfdict,tatoeba:9518534|sourcé
晚点|wǎn diǎn|être en retard (train, avion)|对不起，火车晚点了。|Désolé, le train a du retard.||3|cfdict,tatoeba:750140,ia|relu
西北|xī běi|nord-ouest|这个城市在中国的西北。|Cette ville se trouve dans le nord-ouest de la Chine.||3|cfdict,ia|relu
西方|xī fāng|ouest ; l'Occident|很多西方人喜欢中国菜。|Beaucoup d'Occidentaux aiment la cuisine chinoise.||3|cfdict,ia|relu
西南|xī nán|sud-ouest|我的老家在中国西南。|Ma région d'origine est dans le sud-ouest de la Chine.||3|cfdict,ia|relu
小区|xiǎo qū|résidence, quartier d'habitation|他不住在我们小区。|Il n'habite pas dans notre résidence.||3|cfdict,ia|relu
行李|xíng li|bagages|哪个是你的行李？|Lequel de ces bagages est à toi ?||3|cfdict,tatoeba:389811,ia|relu
游客|yóu kè|touriste|夏天这里有很多游客。|L'été, il y a beaucoup de touristes ici.||3|cfdict,ia|relu
园|yuán|jardin, parc (dans 公园, 动物园…)|动物园和公园都在这条路上。|Le zoo et le parc sont tous les deux sur cette route.||3|cfdict,ia|relu
自行车|zì xíng chē|vélo|我有一辆红色的自行车。|J'ai un vélo rouge.||3|cfdict,tatoeba:6451981|sourcé

## École et études
班|bān|classe ; équipe|我们班有二十个学生。|Il y a vingt élèves dans notre classe.||2|ia|relu
年级|nián jí|année (scolaire), niveau|我妹妹上三年级。|Ma petite sœur est en troisième année.||3|ia|relu
黑板|hēi bǎn|tableau noir|老师在黑板上写字。|Le professeur écrit au tableau.||3|ia|relu
成绩|chéng jì|résultats, notes|他这次考试成绩很好。|Il a eu de très bons résultats à cet examen.||3|ia|relu
数学|shù xué|mathématiques|数学对我来说太难了。|Les maths, c'est trop difficile pour moi.||3|ia|relu
历史|lì shǐ|histoire (discipline)|我对中国历史很感兴趣。|Je m'intéresse beaucoup à l'histoire de la Chine.||3|ia|relu
文化|wén huà|culture|学习语言也要了解文化。|Apprendre une langue, c'est aussi comprendre sa culture.||3|ia|relu
体育|tǐ yù|sport, éducation physique|我最喜欢上体育课。|Ce que je préfère, c'est le cours de sport.||3|ia|relu
中文|Zhōng wén|chinois (langue)|你的中文说得越来越好了！|Ton chinois est de mieux en mieux !||1|ia|relu
词典|cí diǎn|dictionnaire|这个词我不认识，查一下词典吧。|Je ne connais pas ce mot, cherchons dans le dictionnaire.||3|ia|relu
句子|jù zi|phrase|请用这个词说一个句子。|Fais une phrase avec ce mot, s'il te plaît.||3|ia|relu
复习|fù xí|réviser|明天考试，今天晚上要复习。|J'ai un examen demain, je dois réviser ce soir.||3|ia|relu
练习|liàn xí|exercice ; s'exercer|每天练习十分钟就很有用。|S'exercer dix minutes par jour, c'est déjà très utile.||3|ia|relu
作业|zuò yè|devoirs|你做完作业了吗？|Tu as fini tes devoirs ?||3|ia|relu
教|jiāo|enseigner|她教我们写汉字。|Elle nous apprend à écrire les caractères chinois.|交|2|ia|relu
讲|jiǎng|expliquer, raconter|老师讲得很清楚。|Le professeur explique très clairement.||3|ia|relu
回答|huí dá|répondre ; réponse|请回答我的问题。|Réponds à ma question, s'il te plaît.||3|ia|relu
留学|liú xué|étudier à l'étranger|明年我想去中国留学。|L'année prochaine, je voudrais aller étudier en Chine.||3|ia|relu
水平|shuǐ píng|niveau|我的中文水平还不太高。|Mon niveau de chinois n'est pas encore très élevé.||3|ia|relu
提高|tí gāo|améliorer, élever|多听多说可以提高口语水平。|Écouter et parler beaucoup permet d'améliorer son oral.||3|ia|relu
努力|nǔ lì|faire des efforts ; travailleur|只要努力，就一定能学好。|Si on fait des efforts, on y arrivera forcément.||3|ia|relu
认真|rèn zhēn|sérieux, consciencieux|他学习非常认真。|Il étudie très sérieusement.||3|ia|relu
聪明|cōng míng|intelligent|这个孩子又聪明又可爱。|Cet enfant est à la fois intelligent et mignon.||3|ia|relu
明白|míng bai|comprendre ; clair|你明白我的意思吗？|Tu comprends ce que je veux dire ?||3|ia|relu
了解|liǎo jiě|connaître, comprendre (en profondeur)|我想多了解一下中国文化。|Je voudrais mieux connaître la culture chinoise.||3|ia|relu
记得|jì de|se souvenir de|你还记得我们第一次见面吗？|Tu te souviens encore de notre première rencontre ?||2|ia|relu
忘记|wàng jì|oublier|我忘记带护照了！|J'ai oublié de prendre mon passeport !||3|ia|relu
故事|gù shi|histoire, conte|奶奶给我讲了一个故事。|Grand-mère m'a raconté une histoire.||3|ia|relu
新闻|xīn wén|actualités, informations|爸爸每天晚上看新闻。|Papa regarde les informations tous les soirs.||3|ia|relu
节目|jié mù|programme, émission|这个电视节目很有意思。|Cette émission de télé est très intéressante.||3|ia|relu
音乐|yīn yuè|musique|你喜欢听什么音乐？|Quel genre de musique aimes-tu écouter ?||3|ia|relu
游戏|yóu xì|jeu|孩子们在玩游戏。|Les enfants sont en train de jouer.||3|ia|relu
电子邮件|diàn zǐ yóu jiàn|e-mail|我给你发了一封电子邮件。|Je t'ai envoyé un e-mail.|||ia|relu
上网|shàng wǎng|aller sur Internet|我每天上网看新闻。|Je vais sur Internet tous les jours pour lire l'actualité.||2|ia|relu
会议|huì yì|réunion, conférence|会议三点开始。|La réunion commence à trois heures.||3|ia|relu
爱好|ài hào|loisir, passe-temps|你有什么爱好？|Quels sont tes loisirs ?||2|ia|relu
班级|bān jí|classe (groupe d'élèves)|我们班级有三十个学生。|Notre classe compte trente élèves.||3|cfdict,ia|relu
笔记|bǐ jì|notes (prises en cours)|上课的时候，他认真地记笔记。|En cours, il prend des notes avec sérieux.||3|cfdict,ia|relu
查|chá|chercher, vérifier|在你的词典里查一查这个词。|Cherche ce mot dans ton dictionnaire.||3|cfdict,ia|relu
初中|chū zhōng|collège|我弟弟今年上初中了。|Mon petit frère entre au collège cette année.||3|cfdict,ia|relu
对话|duì huà|dialogue ; dialoguer|我们来练习这个对话吧。|Entraînons-nous sur ce dialogue.||3|cfdict,ia|relu
放假|fàng jià|être en vacances|一个月后，我就放假了。|Dans un mois, je serai en vacances.||3|cfdict,tatoeba:799238|sourcé
放学|fàng xué|sortir de l'école (fin des cours)|放学后，我经常踢足球。|Après les cours, je joue souvent au football.||3|cfdict,tatoeba:452618|sourcé
假期|jià qī|vacances, congé|现在假期结束了。|Les vacances sont finies maintenant.||3|cfdict,tatoeba:502747|sourcé
课本|kè běn|manuel scolaire|这本课本很好。|Ce manuel est très bien.||3|cfdict,tatoeba:475474|sourcé
课文|kè wén|texte (d'une leçon)|请大家读一下第三课的课文。|Lisez tous le texte de la leçon 3, s'il vous plaît.||3|cfdict,ia|relu
留学生|liú xué shēng|étudiant étranger|我们学校有很多留学生。|Il y a beaucoup d'étudiants étrangers dans notre école.||3|cfdict,ia|relu
男生|nán shēng|garçon, élève (garçon)|他比其他男生高。|Il est plus grand que les autres garçons.||3|cfdict,tatoeba:783032|sourcé
女生|nǚ shēng|fille, élève (fille)|那个漂亮女生是我妹妹。|Cette jolie fille, c'est ma petite sœur.||3|cfdict,tatoeba:465927|sourcé
铅笔|qiān bǐ|crayon|你身上有铅笔吗？|Tu as un crayon sur toi ?||3|cfdict,tatoeba:389824|sourcé
室|shì|salle, pièce|我们的教室在二楼。|Notre salle de classe est au premier étage.||3|cfdict,ia|relu
外语|wài yǔ|langue étrangère|学一门外语是很难的。|Apprendre une langue étrangère, c'est difficile.||3|cfdict,tatoeba:613887|sourcé
校园|xiào yuán|campus, cour de l'école|我们的校园很大，也很漂亮。|Notre campus est grand et très beau.||3|cfdict,ia|relu
学期|xué qī|semestre|这个学期我们有两次考试。|Ce semestre, nous avons deux examens.||3|cfdict,tatoeba:1416248|sourcé
语言|yǔ yán|langue (langage)|中文是有四声的语言。|Le chinois est une langue à quatre tons.||3|cfdict,tatoeba:3667683|sourcé
纸|zhǐ|papier|请给我一张能写字的纸。|Donne-moi une feuille pour écrire, s'il te plaît.||3|cfdict,tatoeba:1325036|sourcé
字典|zì diǎn|dictionnaire (de caractères)|我能用一下你的字典吗？|Je peux utiliser ton dictionnaire ?||3|cfdict,tatoeba:333296|sourcé

## Nature et saisons
春|chūn|printemps|春天来了，花都开了。|Le printemps est arrivé, toutes les fleurs sont écloses.|||ia|relu
夏|xià|été|北京的夏天很热。|L'été à Pékin est très chaud.|||ia|relu
秋|qiū|automne|秋天是我最喜欢的季节。|L'automne est ma saison préférée.|||ia|relu
冬|dōng|hiver|冬天的时候，这里经常下雪。|En hiver, il neige souvent ici.|||ia|relu
季节|jì jié|saison|一年有四个季节。|Il y a quatre saisons dans une année.||3|ia|relu
刮风|guā fēng|faire du vent|今天刮风了，多穿点儿衣服。|Il y a du vent aujourd'hui, couvre-toi bien.|||ia|relu
太阳|tài yáng|soleil|今天太阳很大。|Le soleil tape fort aujourd'hui.||3|ia|relu
月亮|yuè liang|lune|今天晚上的月亮很大。|Ce soir, la lune est très grosse.||3|ia|relu
云|yún|nuage|天上一朵云也没有。|Il n'y a pas un seul nuage dans le ciel.||4|ia|relu
草|cǎo|herbe|这里的草很绿。|Ici, l'herbe est très verte.||3|ia|relu
树|shù|arbre|学校里有很多高高的树。|Il y a beaucoup de grands arbres dans l'école.||3|ia|relu
花|huā|fleur ; dépenser|这些花真漂亮！我花了一百块。|Ces fleurs sont vraiment belles ! J'ai dépensé cent yuans.||2|ia|relu
鸟|niǎo|oiseau|树上有一只小鸟。|Il y a un petit oiseau dans l'arbre.||2|ia|relu
马|mǎ|cheval|你骑过马吗？|Tu es déjà monté à cheval ?||3|ia|relu
熊猫|xióng māo|panda|熊猫非常可爱。|Les pandas sont très mignons.|||ia|relu
动物|dòng wù|animal|你最喜欢什么动物？|Quel est ton animal préféré ?||3|ia|relu
爬山|pá shān|faire de la randonnée en montagne|周末我们一起去爬山吧！|Allons faire une randonnée ensemble ce week-end !|||ia|relu
冰|bīng|glace (eau gelée)|下周可能会结冰。|Il se peut qu'il gèle la semaine prochaine.||3|cfdict,tatoeba:501377|sourcé
草地|cǎo dì|pelouse, prairie|我们坐在草地上吧。|Asseyons-nous sur l'herbe.||3|cfdict,tatoeba:796652|sourcé
春天|chūn tiān|printemps|春天就要来了。|Le printemps est bientôt là.||3|cfdict,tatoeba:343938|sourcé
大熊猫|dà xióng māo|panda géant|我在动物园看到了大熊猫。|J'ai vu des pandas géants au zoo.||3|cfdict,ia|relu
地2|dì|sol, terre|孩子坐在地上玩。|L'enfant joue assis par terre.|第|3|cfdict,ia|relu
冬天|dōng tiān|hiver|冬天是我最喜欢的季节。|L'hiver est ma saison préférée.||3|cfdict,tatoeba:414622|sourcé
风|fēng|vent|昨天一点风也没有。|Il n'y avait pas du tout de vent hier.||3|cfdict,tatoeba:12420144|sourcé
刮|guā|souffler (vent) ; raser|外面刮大风了，别出去了。|Il y a un grand vent dehors, ne sors pas.||3|cfdict,ia|relu
海|hǎi|mer|和海比起来，我更喜欢山。|Je préfère la montagne à la mer.||3|cfdict,tatoeba:344211|sourcé
河|hé|rivière, fleuve|一些孩子在河里游泳。|Quelques enfants se baignent dans la rivière.||3|cfdict,tatoeba:347072|sourcé
季|jì|saison|现在是雨季，常常下雨。|C'est la saison des pluies, il pleut souvent.||3|cfdict,ia|relu
开花|kāi huā|fleurir|门口的树过两三天就要开花了。|L'arbre devant la porte va fleurir dans deux ou trois jours.||3|cfdict,ia|relu
牛|niú|vache, bœuf|草地上有几头牛。|Il y a quelques vaches dans le pré.||3|cfdict,ia|relu
秋天|qiū tiān|automne|现在是秋天。|C'est l'automne maintenant.||3|cfdict,tatoeba:503753|sourcé
山|shān|montagne|我弟弟很喜欢拍山的照片。|Mon petit frère adore prendre des photos de montagnes.||3|cfdict,tatoeba:334390|sourcé
四季|sì jì|les quatre saisons|一年四季，我最喜欢夏天，你呢？|Des quatre saisons, c'est l'été que je préfère. Et toi ?||3|cfdict,tatoeba:2301853|sourcé
夏天|xià tiān|été|今年夏天我要出国。|Cet été, je pars à l'étranger.||3|cfdict,tatoeba:472853|sourcé
羊|yáng|mouton, chèvre|我们有两只羊。|Nous avons deux moutons.||3|cfdict,tatoeba:942068|sourcé

## Repas et vêtements
菜单|cài dān|menu|服务员，请给我们菜单。|Serveur, le menu s'il vous plaît.||3|ia|relu
蛋糕|dàn gāo|gâteau|生日蛋糕是妈妈做的。|C'est maman qui a fait le gâteau d'anniversaire.||3|ia|relu
面包|miàn bāo|pain|我早饭只吃了一个面包。|Au petit-déjeuner, j'ai juste mangé un petit pain.||1|ia|relu
香蕉|xiāng jiāo|banane|香蕉多少钱一斤？|Combien coûte la livre de bananes ?||3|ia|relu
啤酒|pí jiǔ|bière|天气热的时候，喝啤酒很舒服。|Quand il fait chaud, boire une bière fait du bien.||3|ia|relu
饮料|yǐn liào|boisson|你想喝什么饮料？|Qu'est-ce que tu veux boire ?||3|ia|relu
新鲜|xīn xiān|frais|这些水果很新鲜。|Ces fruits sont très frais.||3|ia|relu
甜|tián|sucré|这个蛋糕太甜了。|Ce gâteau est trop sucré.||3|ia|relu
饿|è|avoir faim|我饿了，我们去吃饭吧。|J'ai faim, allons manger.||3|ia|relu
渴|kě|avoir soif|我渴了，有水吗？|J'ai soif, il y a de l'eau ?||3|ia|relu
饱|bǎo|rassasié|我吃饱了，谢谢！|J'ai bien mangé, merci !||3|ia|relu
衬衫|chèn shān|chemise|这件白衬衫是新买的。|Cette chemise blanche vient d'être achetée.||3|ia|relu
裤子|kù zi|pantalon|这条裤子有点儿短。|Ce pantalon est un peu court.||2|ia|relu
裙子|qún zi|jupe, robe|你穿这条裙子真漂亮！|Tu es vraiment belle dans cette robe !||3|ia|relu
帽子|mào zi|chapeau, bonnet|你的帽子真好看！|Ton chapeau est vraiment joli !||4|ia|relu
皮鞋|pí xié|chaussures en cuir|这双皮鞋多少钱？|Combien coûte cette paire de chaussures en cuir ?||4|ia|relu
双|shuāng|paire (classificateur)|我买了一双筷子。|J'ai acheté une paire de baguettes.||3|ia|relu
蓝|lán|bleu|今天的天特别蓝。|Le ciel est particulièrement bleu aujourd'hui.||3|ia|relu
绿|lǜ|vert|春天，树都绿了。|Au printemps, les arbres reverdissent.|||ia|relu
公斤|gōng jīn|kilogramme|我这个月瘦了两公斤。|J'ai perdu deux kilos ce mois-ci.||3|ia|relu
元|yuán|yuan (unité monétaire)|这本书三十五元。|Ce livre coûte trente-cinq yuans.||1|ia|relu
角|jiǎo|jiao (0,1 yuan) ; angle, coin|一块钱是十角。|Un yuan vaut dix jiao.|脚|3|ia|relu
万|wàn|dix mille|这个城市有八百万人。|Cette ville compte huit millions d'habitants.||2|ia|relu
米|mǐ|mètre ; riz|我家离地铁站只有五百米。|Ma maison n'est qu'à cinq cents mètres du métro.||3|ia|relu
冰激凌|bīng jī líng|glace (dessert)|给我留点冰激凌。|Garde-moi un peu de glace.||3|cfdict,tatoeba:1662245|sourcé
尝|cháng|goûter|你尝一尝这个菜吧。|Goûte donc ce plat.||3|cfdict,ia|relu
大小|dà xiǎo|taille, dimension|这双鞋大小正合适。|Cette paire de chaussures est juste à la bonne taille.||3|cfdict,ia|relu
大衣|dà yī|manteau|她穿了一件蓝色大衣。|Elle portait un manteau bleu.||3|cfdict,tatoeba:423409|sourcé
短裤|duǎn kù|short|夏天我常常穿短裤。|L'été, je porte souvent un short.||3|cfdict,ia|relu
方便面|fāng biàn miàn|nouilles instantanées|没时间做饭，我就吃方便面。|Quand je n'ai pas le temps de cuisiner, je mange des nouilles instantanées.||3|cfdict,ia|relu
鸡|jī|poule, poulet|她买了一只鸡。|Elle a acheté un poulet.||3|cfdict,tatoeba:1325058|sourcé
酒|jiǔ|alcool, vin|我不知道他喝那么多酒。|Je ne savais pas qu'il buvait autant d'alcool.||3|cfdict,tatoeba:405195|sourcé
矿泉水|kuàng quán shuǐ|eau minérale|我要一瓶矿泉水。|Je voudrais une bouteille d'eau minérale.||3|cfdict,ia|relu
请客|qǐng kè|inviter (payer pour les autres)|今天我来请客。|Aujourd'hui, c'est moi qui invite.||3|cfdict,tatoeba:420290|sourcé
上衣|shàng yī|haut, veste|他穿着一件蓝色上衣。|Il portait une veste bleue.||3|cfdict,tatoeba:349937|sourcé
勺子|sháo zi|cuillère|把勺子给我。|Donne-moi la cuillère.||3|cfdict,tatoeba:430661|sourcé
糖|táng|sucre ; bonbon|咖啡里糖太多了。|Il y a trop de sucre dans le café.||3|cfdict,tatoeba:843479|sourcé
外卖|wài mài|plat à emporter, livraison de repas|今天不想做饭，我们叫外卖吧。|Je n'ai pas envie de cuisiner aujourd'hui, commandons à manger.||3|cfdict,ia|relu
西瓜|xī guā|pastèque|咱们吃个西瓜吧！|Mangeons une pastèque !||3|cfdict,tatoeba:421379|sourcé
鞋|xié|chaussure|我的鞋太小了，我需要新的。|Mes chaussures sont trop petites, il m'en faut des neuves.||3|cfdict,tatoeba:408482|sourcé
雨衣|yǔ yī|imperméable|你最好穿一件雨衣。|Tu ferais mieux de mettre un imperméable.||3|cfdict,tatoeba:469272|sourcé

## Émotions
害怕|hài pà|avoir peur|别害怕，我在这儿。|N'aie pas peur, je suis là.||3|ia|relu
担心|dān xīn|s'inquiéter|别担心，我会小心的。|Ne t'inquiète pas, je ferai attention.||3|ia|relu
着急|zháo jí|être pressé, s'inquiéter|别着急，我们还有时间。|Pas de panique, on a encore le temps.||3|ia|relu
放心|fàng xīn|être rassuré, avoir l'esprit tranquille|你放心吧，我会照顾好自己。|Sois tranquille, je prendrai bien soin de moi.||3|ia|relu
生气|shēng qì|se fâcher, être en colère|你为什么生气了？|Pourquoi t'es-tu fâché ?||3|ia|relu
难过|nán guò|triste, affligé|考试没考好，我很难过。|J'ai raté mon examen, je suis très triste.||3|ia|relu
哭|kū|pleurer|孩子找不到妈妈，哭了。|L'enfant ne trouvait plus sa mère et s'est mis à pleurer.||3|ia|relu
满意|mǎn yì|satisfait|你对这个成绩满意吗？|Es-tu satisfait de ce résultat ?||3|ia|relu
愿意|yuàn yì|vouloir bien, être disposé à|你愿意和我一起去吗？|Veux-tu bien venir avec moi ?||3|ia|relu
热情|rè qíng|chaleureux, enthousiaste|这里的人都很热情。|Les gens d'ici sont très chaleureux.||3|ia|relu
关心|guān xīn|se soucier de, se préoccuper de|谢谢你的关心！|Merci de ta sollicitude !||3|ia|relu
感兴趣|gǎn xìng qù|s'intéresser à|我对音乐很感兴趣。|Je m'intéresse beaucoup à la musique.||3|ia|relu
相信|xiāng xìn|croire, avoir confiance|我相信你一定能做好。|Je crois que tu vas forcément y arriver.||3|ia|relu
可爱|kě ài|mignon, adorable|这只小狗真可爱！|Ce petit chien est vraiment mignon !||3|ia|relu
舒服|shū fu|confortable, se sentir bien|我今天有点儿不舒服。|Je ne me sens pas très bien aujourd'hui.||2|ia|relu
奇怪|qí guài|bizarre, étrange|真奇怪，他怎么还没来？|C'est bizarre, pourquoi n'est-il pas encore arrivé ?||3|ia|relu
习惯|xí guàn|habitude ; s'habituer|你习惯这里的生活了吗？|Tu t'es habitué à la vie ici ?||3|ia|relu
感到|gǎn dào|ressentir, se sentir|考试以后，我感到很累。|Après l'examen, je me suis senti très fatigué.||3|cfdict,ia|relu
急|jí|pressé ; urgent ; s'inquiéter|慢慢来，没那么急。|Prends ton temps, ce n'est pas si urgent.||3|cfdict,tatoeba:334399|sourcé
开心|kāi xīn|content, joyeux|你今天看上去很开心。|Tu as l'air content aujourd'hui.||3|cfdict,tatoeba:844114|sourcé
怕|pà|avoir peur de|一开始我还真的有点怕。|Au début, j'avais vraiment un peu peur.||3|cfdict,tatoeba:398341|sourcé
喜爱|xǐ ài|aimer, apprécier|他小时候喜爱游泳。|Petit, il aimait nager.||3|cfdict,tatoeba:11294955|sourcé
心里|xīn lǐ|dans le cœur, au fond de soi|我把心里话说出来了。|J'ai dit ce que j'avais sur le cœur.||3|cfdict,tatoeba:900803|sourcé
兴趣|xìng qù|intérêt (pour quelque chose)|我对中国历史很有兴趣。|L'histoire de la Chine m'intéresse beaucoup.||3|cfdict,ia|relu

## Verbes du quotidien
把|bǎ|(particule : place l'objet avant le verbe)|请把门关上。|Ferme la porte, s'il te plaît.||3|ia|relu
被|bèi|(marque du passif) par|我的自行车被人骑走了。|Mon vélo a été pris par quelqu'un.||3|ia|relu
帮忙|bāng máng|aider, rendre service|你能帮我一个忙吗？|Tu peux me rendre un service ?||2|ia|relu
参加|cān jiā|participer à|我参加了学校的比赛。|J'ai participé à la compétition de l'école.||3|ia|relu
比赛|bǐ sài|compétition, match|明天有一场足球比赛。|Il y a un match de foot demain.||3|ia|relu
打算|dǎ suàn|prévoir de, compter faire|你周末打算做什么？|Qu'est-ce que tu comptes faire ce week-end ?||3|ia|relu
带|dài|apporter, emmener|出门的时候带上伞。|Prends un parapluie en sortant.||3|ia|relu
发|fā|envoyer|到了以后给我发个短信。|Envoie-moi un message quand tu seras arrivé.||3|ia|relu
发现|fā xiàn|découvrir, remarquer|我发现他今天不太高兴。|J'ai remarqué qu'il n'était pas très content aujourd'hui.||3|ia|relu
放|fàng|mettre, poser|你把书放在哪儿了？|Où as-tu mis le livre ?||3|ia|relu
关|guān|fermer, éteindre|出门的时候别忘了关空调。|N'oublie pas d'éteindre la clim en sortant.||3|ia|relu
换|huàn|changer, échanger|我想换一件大一点儿的。|Je voudrais l'échanger contre une taille un peu plus grande.||3|ia|relu
还|huán|rendre|我明天把书还给你。|Je te rendrai le livre demain.|环|3|ia|relu
借|jiè|emprunter, prêter|我可以借你的词典吗？|Je peux emprunter ton dictionnaire ?||3|ia|relu
接|jiē|aller chercher (qqn) ; recevoir|下午我去机场接朋友。|Cet après-midi, je vais chercher un ami à l'aéroport.||3|ia|relu
见面|jiàn miàn|se voir, se rencontrer|我们明天在哪儿见面？|Où est-ce qu'on se voit demain ?||3|ia|relu
检查|jiǎn chá|vérifier, examiner|请再检查一下作业。|Vérifie encore une fois tes devoirs, s'il te plaît.||3|ia|relu
解决|jiě jué|résoudre|这个问题很容易解决。|Ce problème est très facile à résoudre.||3|ia|relu
决定|jué dìng|décider ; décision|我决定明年去中国。|J'ai décidé d'aller en Chine l'année prochaine.||3|ia|relu
结婚|jié hūn|se marier|他们去年结婚了。|Ils se sont mariés l'année dernière.||3|ia|relu
结束|jié shù|finir, se terminer|比赛几点结束？|À quelle heure se termine le match ?||3|ia|relu
完成|wán chéng|achever, terminer|我终于完成了今天的作业。|J'ai enfin terminé mes devoirs d'aujourd'hui.||3|ia|relu
聊天|liáo tiān|bavarder, discuter|我们一边喝茶一边聊天。|On discute tout en buvant du thé.||3|ia|relu
拿|ná|prendre, tenir|你手里拿的是什么？|Qu'est-ce que tu tiens dans la main ?||2|ia|relu
请假|qǐng jià|demander un congé|我明天要请假去看医生。|Demain, je prends un congé pour aller chez le médecin.||3|ia|relu
迟到|chí dào|être en retard|对不起，我迟到了。|Désolé, je suis en retard.||3|ia|relu
试|shì|essayer|这件衣服我可以试一下吗？|Je peux essayer ce vêtement ?||3|ia|relu
选择|xuǎn zé|choisir ; choix|你选择哪一个？|Lequel choisis-tu ?||3|ia|relu
需要|xū yào|avoir besoin de|你需要帮忙吗？|Tu as besoin d'aide ?||3|ia|relu
要求|yāo qiú|exiger ; exigence|老师要求我们每天写汉字。|Le professeur exige que nous écrivions des caractères tous les jours.||3|ia|relu
照顾|zhào gù|s'occuper de|她在家照顾生病的奶奶。|Elle s'occupe à la maison de sa grand-mère malade.||3|ia|relu
注意|zhù yì|faire attention à|过马路的时候要注意安全。|Fais attention en traversant la rue.||3|ia|relu
小心|xiǎo xīn|faire attention ; prudent|小心！地上有水。|Attention ! Il y a de l'eau par terre.||3|ia|relu
遇到|yù dào|rencontrer (par hasard), tomber sur|我在超市遇到了老同学。|J'ai croisé un ancien camarade au supermarché.||3|ia|relu
出现|chū xiàn|apparaître|他突然出现在我面前。|Il est soudain apparu devant moi.||4|ia|relu
同意|tóng yì|être d'accord|我同意你的看法。|Je suis d'accord avec ton point de vue.||3|ia|relu
认为|rèn wéi|penser, estimer|我认为这个办法很好。|Je pense que c'est une très bonne méthode.||3|ia|relu
以为|yǐ wéi|croire (à tort)|我以为你已经走了。|Je croyais que tu étais déjà parti.||3|ia|relu
起来|qǐ lái|se lever|快起来，已经八点了！|Lève-toi vite, il est déjà huit heures !||2|ia|relu
画|huà|dessiner, peindre ; tableau|她画的画很漂亮。|Les tableaux qu'elle peint sont très beaux.||2|ia|relu
用|yòng|utiliser|你会用这个照相机吗？|Tu sais utiliser cet appareil photo ?||3|ia|relu
像|xiàng|ressembler à ; comme|你长得很像你妈妈。|Tu ressembles beaucoup à ta mère.||3|ia|relu
长|zhǎng|grandir ; pousser|几年不见，你长高了！|Ça fait des années ! Tu as grandi !|涨|3|ia|relu
过|guò|passer ; fêter (une fête)|你在哪儿过春节？|Où passes-tu la fête du Printemps ?||2|ia|relu
办|bàn|faire, s'occuper de (une affaire)|这件事我来办吧。|Je vais m'occuper de cette affaire.||3|cfdict,ia|relu
帮助|bāng zhù|aider ; aide|你需要我们的帮助吗？|As-tu besoin de notre aide ?||3|cfdict,tatoeba:427638|sourcé
变|biàn|changer|几年不见，他变了很多。|Je ne l'ai pas vu depuis des années, il a beaucoup changé.||3|cfdict,ia|relu
变成|biàn chéng|devenir, se transformer en|几年以后，小树变成了大树。|Quelques années plus tard, le petit arbre est devenu un grand arbre.||3|cfdict,ia|relu
不见|bú jiàn|disparaître, être introuvable|我的手机不见了！|Mon téléphone a disparu !||3|cfdict,ia|relu
得1|dé|obtenir, gagner|他在比赛中得了第一名。|Il a remporté la première place au concours.|德|3|cfdict,ia|relu
得到|dé dào|obtenir, recevoir|我得到了一个好的工作机会。|J'ai reçu une bonne offre d'emploi.||3|cfdict,tatoeba:1325289|sourcé
得2|děi|devoir, falloir|太晚了，我得走了。|Il est tard, je dois y aller.||3|cfdict,ia|relu
丢|diū|perdre (un objet)|我昨天把手表丢了。|J'ai perdu ma montre hier.||3|cfdict,ia|relu
懂得|dǒng de|comprendre, savoir|长大以后，你就会懂得妈妈的话。|Quand tu seras grand, tu comprendras ce que dit maman.||3|cfdict,ia|relu
发生|fā shēng|se produire, arriver|昨晚发生了一件奇怪的事。|Une chose étrange s'est passée hier soir.||3|cfdict,tatoeba:335502|sourcé
发展|fā zhǎn|se développer|中国发展得太快了。|La Chine se développe vraiment vite.||3|cfdict,tatoeba:533405,ia|relu
分开|fēn kāi|séparer ; se séparer|请把这两种东西分开放。|Range ces deux sortes de choses séparément, s'il te plaît.||3|cfdict,ia|relu
该1|gāi|devoir (c'est le moment de)|你该上床了。|C'est l'heure d'aller au lit.||3|cfdict,ia|relu
干|gàn|faire (familier)|我在想我今天该干什么。|Je me demande ce que je devrais faire aujourd'hui.|赣|3|cfdict,tatoeba:335326|sourcé
关注|guān zhù|suivre de près, s'intéresser à|他每天都关注天气的变化。|Il suit de près la météo tous les jours.||3|cfdict,ia|relu
好像|hǎo xiàng|sembler, on dirait que|他好像十分高兴。|Il a l'air très content.||3|cfdict,tatoeba:439082|sourcé
欢迎|huān yíng|bienvenue ; accueillir|欢迎来到我们家！|Bienvenue chez nous !||3|cfdict,tatoeba:469438|sourcé
记|jì|noter ; retenir|他把我的电话号码记在本子上了。|Il a noté mon numéro de téléphone dans son carnet.||3|cfdict,ia|relu
加|jiā|ajouter ; plus|请在我的茶里再加点儿牛奶。|Un peu plus de lait dans mon thé, s'il te plaît.||3|cfdict,ia|relu
坚持|jiān chí|persévérer, tenir bon|学中文要每天坚持。|Pour apprendre le chinois, il faut s'y tenir chaque jour.||3|cfdict,ia|relu
看来|kàn lái|on dirait que, apparemment|看来火车不太可能准时到。|On dirait que le train ne va pas arriver à l'heure.||3|cfdict,tatoeba:408238|sourcé
来自|lái zì|venir de|我来自法国，你呢？|Je viens de France, et toi ?||3|cfdict,tatoeba:10727087|sourcé
练|liàn|s'entraîner à|他每天都练写汉字。|Il s'entraîne tous les jours à écrire des caractères.||3|cfdict,ia|relu
聊|liáo|bavarder, discuter|我们聊了聊该做的事。|Nous avons discuté de ce que nous devions faire.||3|cfdict,tatoeba:644773|sourcé
爬|pá|grimper ; ramper|我们周末去爬山吧。|Allons marcher en montagne ce week-end.||3|cfdict,ia|relu
起|qǐ|se lever|早上我起得很早。|Le matin, je me lève très tôt.||3|cfdict,ia|relu
认得|rèn de|reconnaître, connaître|你还认得我吗？|Tu me reconnais encore ?||3|cfdict,ia|relu
收|shōu|recevoir ; ramasser|老师在收作业。|Le professeur ramasse les devoirs.||3|cfdict,ia|relu
收到|shōu dào|recevoir|我收到了您的信。|J'ai bien reçu votre lettre.||3|cfdict,tatoeba:334694|sourcé
受|shòu|subir, recevoir|这本书很受欢迎。|Ce livre a beaucoup de succès.||3|cfdict,ia|relu
受到|shòu dào|recevoir, faire l'objet de|这个节目受到了很多人的欢迎。|Cette émission plaît à beaucoup de gens.||3|cfdict,ia|relu
跳|tiào|sauter|小狗高兴得跳了起来。|Le petit chien a sauté de joie.||3|cfdict,ia|relu
听说|tīng shuō|entendre dire|听说你有新女朋友了。|J'ai entendu dire que tu avais une nouvelle copine.||3|cfdict,tatoeba:432317|sourcé
选|xuǎn|choisir|你可以在这两本书中选一本。|Tu peux choisir l'un de ces deux livres.||3|cfdict,tatoeba:1323991|sourcé
养|yǎng|élever (un animal), nourrir|我家养了一只小狗。|Chez nous, on a un petit chien.||3|cfdict,ia|relu
遇见|yù jiàn|rencontrer (par hasard)|我在上学的路上遇见了她。|Je l'ai rencontrée sur le chemin de l'école.||3|cfdict,tatoeba:363870|sourcé

## Notions utiles
影响|yǐng xiǎng|influence ; influencer|天气会影响我们的心情。|La météo influence notre humeur.||3|ia|relu
作用|zuò yòng|effet, rôle|这个药没什么作用。|Ce médicament n'a pas beaucoup d'effet.||4|ia|relu
关系|guān xì|relation ; lien|我们的关系很好。|Nous avons de très bonnes relations.||3|ia|relu
变化|biàn huà|changement ; changer|这几年北京的变化很大。|Pékin a beaucoup changé ces dernières années.||3|ia|relu
机会|jī huì|occasion, opportunité|这是一个很好的机会。|C'est une très bonne occasion.||3|ia|relu
办法|bàn fǎ|moyen, solution|我们一起想想办法吧。|Réfléchissons ensemble à une solution.||3|ia|relu
声音|shēng yīn|son, voix|请说话声音小一点儿。|Parle un peu moins fort, s'il te plaît.||3|ia|relu
节日|jié rì|fête, jour férié|春节是中国最重要的节日。|La fête du Printemps est la fête la plus importante en Chine.||3|ia|relu
周末|zhōu mò|week-end|周末你一般做什么？|Que fais-tu en général le week-end ?||3|ia|relu
种|zhǒng|sorte, type|你喜欢哪种水果？|Quel genre de fruit aimes-tu ?|肿|3|ia|relu
段|duàn|segment, période ; passage|这段时间我很忙。|Ces temps-ci, je suis très occupé.||3|ia|relu
条|tiáo|(classificateur des objets longs)|这条路很长。|Cette route est très longue.||2|ia|relu
张|zhāng|(classificateur des objets plats)|请给我一张地图。|Donnez-moi une carte, s'il vous plaît.||3|ia|relu
位|wèi|(classificateur poli pour les personnes)|这位是我们的新老师。|Voici notre nouveau professeur.||2|ia|relu
只1|zhī|(classificateur des animaux)|我家有两只猫。|Chez moi, il y a deux chats.|知|1|ia|relu
分|fēn|minute ; point ; centime|我考了九十分。|J'ai eu quatre-vingt-dix points à l'examen.||1|ia|relu
刻|kè|quart d'heure|现在是三点一刻。|Il est trois heures et quart.||3|ia|relu
遍|biàn|fois (une action faite en entier)|请再说一遍。|Répète encore une fois, s'il te plaît.||3|cfdict,tatoeba:2977822|sourcé
别的|bié de|autre, d'autres|再想别的办法吧。|Cherchons un autre moyen.||3|cfdict,tatoeba:10511443|sourcé
不用|bú yòng|pas besoin de|你不用再为我担心了。|Tu n'as plus à t'inquiéter pour moi.||3|cfdict,tatoeba:12686304|sourcé
不行|bù xíng|ça ne va pas, impossible|明天不行，后天可以吗？|Demain, ce n'est pas possible. Après-demain, ça te va ?||3|cfdict,ia|relu
差不多|chà bu duō|presque, à peu près pareil|她差不多和你一样高。|Elle est presque aussi grande que toi.||3|cfdict,tatoeba:407293|sourcé
大概|dà gài|environ ; probablement|我大概懂了。|J'ai à peu près compris.||3|cfdict,tatoeba:333776|sourcé
到处|dào chù|partout|我到处都找过了。|J'ai cherché partout.||3|cfdict,tatoeba:1313509|sourcé
方法|fāng fǎ|méthode, moyen|我想那是最好的方法。|Je pense que c'est la meilleure méthode.||3|cfdict,tatoeba:441501|sourcé
封|fēng|(classificateur des lettres)|我收到了朋友的一封信。|J'ai reçu une lettre d'un ami.||3|cfdict,tatoeba:1582769|sourcé
好多|hǎo duō|beaucoup de|这些天下了好多雪。|Ces derniers jours, il a beaucoup neigé.||3|cfdict,tatoeba:846710|sourcé
节|jié|(classificateur des cours) ; fête|午饭后我们还有两节课。|Après le déjeuner, nous avons encore deux cours.||3|cfdict,tatoeba:439087|sourcé
斤|jīn|livre chinoise (500 g)|多少钱一斤？|Combien coûte la livre (500 g) ?||3|cfdict,tatoeba:420274|sourcé
句|jù|(classificateur des phrases)|我想知道这句话的意思。|Je voudrais savoir ce que veut dire cette phrase.||3|cfdict,tatoeba:334097|sourcé
毛|máo|dixième de yuan (familier)|这个苹果三块五毛。|Cette pomme coûte trois yuans cinquante.||3|cfdict,ia|relu
面前|miàn qián|devant, en face de|他在我面前坐了下来。|Il s'est assis devant moi.||3|cfdict,tatoeba:408492|sourcé
名单|míng dān|liste de noms|他的名字不在名单里。|Son nom n'est pas sur la liste.||3|cfdict,tatoeba:782335|sourcé
难题|nán tí|problème difficile|他帮我解决了一个难题。|Il m'a aidé à résoudre un problème difficile.||3|cfdict,ia|relu
身边|shēn biān|à côté de soi, auprès de|他总是把手机放在身边。|Il garde toujours son téléphone près de lui.||3|cfdict,ia|relu
声|shēng|son, voix|你可以大声说吗？我听不见。|Tu peux parler plus fort ? Je ne t'entends pas.||3|cfdict,tatoeba:452598|sourcé
生活|shēng huó|vie ; vivre|她对现在的生活很满意。|Elle est très satisfaite de sa vie actuelle.||3|cfdict,ia|relu
信|xìn|lettre ; croire|我不知道是谁写了这封信。|Je ne sais pas qui a écrit cette lettre.||3|cfdict,tatoeba:408480|sourcé
行|xíng|d'accord, ça va ; capable|明天八点见，行不行？|On se voit demain à huit heures, ça te va ?|形|3|cfdict,ia|relu
页|yè|page|请打开书，看第十页。|Ouvrez votre livre à la page dix.||3|cfdict,ia|relu
一块儿|yí kuài r|ensemble|我们一块儿去吃饭吧。|Allons manger ensemble.||3|cfdict,ia|relu
以上|yǐ shàng|plus de, au-dessus de|十八岁以上的人都可以参加。|Les personnes de dix-huit ans et plus peuvent toutes participer.||3|cfdict,ia|relu
以外|yǐ wài|en dehors de, à part|除了中文以外，他还会说英语。|En plus du chinois, il parle aussi anglais.||3|cfdict,ia|relu
以下|yǐ xià|moins de, en dessous de|六岁以下的孩子不用买票。|Les enfants de six ans et moins n'ont pas besoin de billet.||3|cfdict,ia|relu
怎么办|zěn me bàn|que faire ?|我该怎么办？|Qu'est-ce que je dois faire ?||3|cfdict,tatoeba:449697|sourcé
怎样|zěn yàng|comment|法语课上得怎样？|Comment s'est passé le cours de français ?||3|cfdict,tatoeba:393408|sourcé
中|zhōng|milieu ; parmi|这朵花是所有花中最漂亮的。|Cette fleur est la plus belle de toutes.|钟|3|cfdict,tatoeba:343680|sourcé
子|zi|(suffixe de nom : 孩子, 桌子…)|我结婚了，而且有两个孩子。|Je suis marié et j'ai deux enfants.||3|cfdict,tatoeba:334650|sourcé
最好|zuì hǎo|il vaut mieux ; le meilleur|天气冷，你最好多穿点儿衣服。|Il fait froid, tu ferais mieux de te couvrir.||3|cfdict,ia|relu

## Adjectifs
简单|jiǎn dān|simple|这个问题很简单。|Cette question est très simple.||3|ia|relu
容易|róng yì|facile|说汉语容易，写汉字难。|Parler chinois est facile, écrire les caractères est difficile.||3|ia|relu
难|nán|difficile|这次考试不太难。|Cet examen n'était pas trop difficile.||3|ia|relu
清楚|qīng chu|clair|我听不清楚，你能再说一遍吗？|Je n'entends pas bien, tu peux répéter ?||3|ia|relu
重要|zhòng yào|important|健康是最重要的。|La santé, c'est le plus important.||3|ia|relu
特别|tè bié|particulièrement ; spécial|今天特别冷。|Il fait particulièrement froid aujourd'hui.||3|ia|relu
主要|zhǔ yào|principal ; principalement|我来中国主要是为了学汉语。|Je suis venu en Chine principalement pour apprendre le chinois.||3|ia|relu
有名|yǒu míng|célèbre|这家饭馆很有名。|Ce restaurant est très célèbre.||3|ia|relu
年轻|nián qīng|jeune|你看起来很年轻。|Tu as l'air très jeune.||3|ia|relu
老|lǎo|vieux, âgé|我爷爷老了，走得很慢。|Mon grand-père a vieilli, il marche lentement.||3|ia|relu
旧|jiù|vieux, usé (objets)|这件衣服太旧了。|Ce vêtement est trop vieux.||3|ia|relu
坏|huài|mauvais ; cassé|我的手机坏了。|Mon téléphone est cassé.||2|ia|relu
短|duǎn|court|冬天白天很短。|En hiver, les journées sont courtes.||3|ia|relu
差|chà|mauvais ; manquer|现在差五分八点。|Il est huit heures moins cinq.|诧|3|ia|relu
其他|qí tā|autre(s)|你还有其他问题吗？|Tu as d'autres questions ?||3|ia|relu
一样|yí yàng|pareil, identique|我和你的想法一样。|Je pense comme toi.||3|ia|relu
安全|ān quán|sûr ; sécurité|这里很安全，别担心。|Ici, tu ne risques rien, ne t'inquiète pas.||3|cfdict,ia|relu
不同|bù tóng|différent|你的方法和我的不同。|Ta méthode est différente de la mienne.||3|cfdict,tatoeba:345936|sourcé
常见|cháng jiàn|courant, fréquent|这是一个很常见的问题。|C'est un problème très courant.||3|cfdict,ia|relu
常用|cháng yòng|d'usage courant|这些是生活中常用的词。|Ce sont des mots courants dans la vie de tous les jours.||3|ia|relu
合适|hé shì|qui convient, adapté|这件衣服你穿很合适。|Ce vêtement te va très bien.||3|cfdict,ia|relu
黄色|huáng sè|jaune|办公室的门是黄色的。|La porte du bureau est jaune.||3|cfdict,tatoeba:397033|sourcé
凉快|liáng kuai|frais (agréablement)|今天很凉快。|Il fait frais aujourd'hui.||3|cfdict,tatoeba:405263|sourcé
难看|nán kàn|laid|她穿着一条很难看的裙子。|Elle portait une jupe très laide.||3|cfdict,tatoeba:343425|sourcé
难听|nán tīng|désagréable à entendre|他唱歌真难听。|Il chante vraiment mal.||3|cfdict,ia|relu
有用|yǒu yòng|utile|我的字典非常有用。|Mon dictionnaire est très utile.||3|cfdict,tatoeba:466235|sourcé
脏|zāng|sale|把脏衣服拿去洗一洗！|Va laver les vêtements sales !||3|cfdict,tatoeba:419982|sourcé

## Adverbes de temps
马上|mǎ shàng|tout de suite, immédiatement|等一下，我马上就来！|Attends une seconde, j'arrive tout de suite !||3|ia|relu
刚才|gāng cái|tout à l'heure, à l'instant|刚才谁给我打电话了？|Qui m'a appelé tout à l'heure ?||3|ia|relu
后来|hòu lái|ensuite, plus tard (au passé)|我们以前是同学，后来成了好朋友。|On était camarades de classe, puis on est devenus de bons amis.||3|ia|relu
然后|rán hòu|puis, ensuite|先洗手，然后吃饭。|D'abord on se lave les mains, puis on mange.||3|ia|relu
以前|yǐ qián|avant, autrefois|以前我不会说汉语。|Avant, je ne savais pas parler chinois.||3|ia|relu
以后|yǐ hòu|après, à l'avenir|下课以后我们去打篮球吧。|Après le cours, allons jouer au basket.||3|ia|relu
过去|guò qù|le passé ; passer (là-bas)|过去的事就别想了。|Ne pense plus aux choses du passé.||3|ia|relu
最近|zuì jìn|récemment, ces derniers temps|你最近忙不忙？|Tu es occupé ces temps-ci ?||3|ia|relu
一会儿|yí huì r|un moment, un instant|请等一会儿。|Attendez un instant, s'il vous plaît.||2|ia|relu
一直|yì zhí|toujours, sans arrêt ; tout droit|我一直想去中国看看。|J'ai toujours voulu aller voir la Chine.||3|ia|relu
经常|jīng cháng|souvent|他经常去图书馆看书。|Il va souvent lire à la bibliothèque.||2|ia|relu
总是|zǒng shì|toujours|他总是迟到。|Il est toujours en retard.||3|ia|relu
一般|yì bān|en général ; ordinaire|我一般七点起床。|En général, je me lève à sept heures.||3|ia|relu
终于|zhōng yú|enfin, finalement|我终于找到工作了！|J'ai enfin trouvé du travail !||3|ia|relu
突然|tū rán|soudain, tout à coup|突然下起了大雨。|Soudain, une grosse pluie s'est mise à tomber.||3|ia|relu
先|xiān|d'abord|你先走吧，我等一会儿。|Pars en premier, j'attends un peu.||3|ia|relu
又|yòu|de nouveau ; à la fois|他又迟到了。|Il est encore en retard.||3|ia|relu
才|cái|seulement (alors), ne… que|我十点才起床。|Je ne me suis levé qu'à dix heures.||3|ia|relu
久|jiǔ|longtemps|好久不见！|Ça fait longtemps !||3|ia|relu
半天|bàn tiān|une demi-journée ; un bon moment|我等了你半天了！|Ça fait un bon moment que je t'attends !||3|cfdict,ia|relu
不久|bù jiǔ|bientôt, peu de temps après|他不久就能游得很好了。|Il saura bientôt bien nager.||3|cfdict,tatoeba:389447|sourcé
常|cháng|souvent|他常来我家玩。|Il vient souvent jouer chez moi.||3|cfdict,ia|relu
常常|cháng cháng|souvent|我星期天常常去市中心。|Je vais souvent en centre-ville le dimanche.||3|cfdict,ia|relu
刚|gāng|venir de, à l'instant|我打电话的时候，她刚回到家。|Elle venait de rentrer chez elle quand j'ai téléphoné.||3|cfdict,tatoeba:333836|sourcé
刚刚|gāng gāng|tout juste, venir de|我刚刚吃完早饭。|Je viens de finir mon petit-déjeuner.||3|cfdict,tatoeba:3667685|sourcé
好久|hǎo jiǔ|longtemps|我好久没见到她了。|Ça fait très longtemps que je ne l'ai pas vue.||3|cfdict,tatoeba:345979|sourcé
后年|hòu nián|dans deux ans|他们打算后年结婚。|Ils prévoient de se marier dans deux ans.||3|cfdict,ia|relu
后天|hòu tiān|après-demain|你后天有空吗？|Es-tu libre après-demain ?||3|cfdict,tatoeba:687045|sourcé
平时|píng shí|d'habitude, en temps normal|今天他比平时起得早。|Aujourd'hui, il s'est levé plus tôt que d'habitude.||3|cfdict,tatoeba:1138977|sourcé
前年|qián nián|il y a deux ans|我们是前年认识的。|Nous nous sommes rencontrés il y a deux ans.||3|cfdict,ia|relu
前天|qián tiān|avant-hier|我前天见到了他。|Je l'ai vu avant-hier.||3|cfdict,ia|relu
挺|tǐng|assez, plutôt (familier)|我挺喜欢那个歌手的。|J'aime bien ce chanteur.||3|cfdict,tatoeba:395055|sourcé
只能|zhǐ néng|ne pouvoir que|你一次只能做一件事。|Tu ne peux faire qu'une seule chose à la fois.||3|cfdict,tatoeba:352051|sourcé
只是|zhǐ shì|juste, seulement|我这么说只是开个玩笑。|Je disais ça juste pour plaisanter.||3|cfdict,tatoeba:1314327|sourcé
总|zǒng|toujours|你为什么总来得这么晚？|Pourquoi arrives-tu toujours si tard ?||3|cfdict,tatoeba:9955898|sourcé
最后|zuì hòu|à la fin ; dernier|我一直等到了最后一分钟。|J'ai attendu jusqu'à la dernière minute.||3|cfdict,tatoeba:770948|sourcé

## Mots de liaison
其实|qí shí|en fait|其实我不太喜欢吃甜的。|En fait, je n'aime pas trop les choses sucrées.||3|ia|relu
当然|dāng rán|bien sûr|当然可以！|Bien sûr que oui !||3|ia|relu
一定|yí dìng|certainement, absolument|你一定要来我家玩儿！|Tu dois absolument venir chez moi !||3|ia|relu
一共|yí gòng|au total, en tout|一共多少钱？|Ça fait combien en tout ?||3|ia|relu
必须|bì xū|devoir, il faut|我们必须八点以前到。|Nous devons arriver avant huit heures.||3|ia|relu
应该|yīng gāi|devoir, il faudrait|你应该多休息。|Tu devrais te reposer davantage.||3|ia|relu
比较|bǐ jiào|assez, relativement ; comparer|今天比较冷。|Il fait assez froid aujourd'hui.||3|ia|relu
更|gèng|encore plus|我觉得这个更好看。|Je trouve que celui-ci est encore plus joli.||3|ia|relu
极|jí|extrêmement|这个菜好吃极了！|Ce plat est vraiment délicieux !||3|ia|relu
多么|duō me|comme, combien (exclamatif)|这个孩子多么可爱啊！|Que cet enfant est mignon !||4|ia|relu
越|yuè|plus… plus…|雨越下越大。|La pluie tombe de plus en plus fort.||3|ia|relu
几乎|jī hū|presque|我几乎每天都练习汉字。|Je m'entraîne aux caractères presque tous les jours.||3|ia|relu
只2|zhǐ|seulement|我只有一个妹妹。|Je n'ai qu'une petite sœur.|指|3|ia|relu
还是|hái shi|ou (dans une question) ; toujours|你喝茶还是喝咖啡？|Tu bois du thé ou du café ?||2|ia|relu
或者|huò zhě|ou (dans une affirmation)|周末我在家看书或者看电视。|Le week-end, je lis ou je regarde la télé chez moi.||3|ia|relu
而且|ér qiě|de plus, en outre|这家饭馆的菜很好吃，而且不贵。|Les plats de ce restaurant sont délicieux, et en plus ce n'est pas cher.||3|ia|relu
如果|rú guǒ|si|如果明天下雨，我们就不去了。|S'il pleut demain, on n'y va pas.||3|ia|relu
除了|chú le|à part, sauf|除了数学，别的课我都喜欢。|À part les maths, j'aime toutes les matières.||3|ia|relu
为|wèi|pour|我为你感到高兴。|Je suis content pour toi.|位|3|ia|relu
为了|wèi le|afin de, pour|为了提高中文水平，他每天练习。|Pour améliorer son niveau de chinois, il s'entraîne tous les jours.||3|ia|relu
关于|guān yú|au sujet de, concernant|这是一本关于中国历史的书。|C'est un livre sur l'histoire de la Chine.||3|ia|relu
根据|gēn jù|selon, d'après|根据这张地图，我们应该往左走。|D'après cette carte, nous devons aller à gauche.||3|ia|relu
跟|gēn|avec ; suivre|我跟你一起去。|J'y vais avec toi.||2|ia|relu
一边|yì biān|tout en (faisant)|他一边吃饭一边看手机。|Il regarde son téléphone tout en mangeant.||3|ia|relu
地|de|(particule adverbiale : -ment)|他高兴地笑了。|Il a souri joyeusement.|的|2|ia|relu
啊|a|(particule exclamative)|今天天气多好啊！|Qu'il fait beau aujourd'hui !||2|ia|relu
比如|bǐ rú|par exemple|我喜欢水果，比如苹果和香蕉。|J'aime les fruits, par exemple les pommes et les bananes.||3|cfdict,ia|relu
不但|bú dàn|non seulement|她不但漂亮，而且聪明。|Elle est non seulement belle, mais aussi intelligente.||3|cfdict,tatoeba:333469|sourcé
的话|de huà|si (à la fin d'une condition)|你有时间的话，来我家玩吧。|Si tu as le temps, viens chez moi.||3|cfdict,ia|relu
或|huò|ou|你可以坐地铁或坐公交车来。|Tu peux venir en métro ou en bus.||3|cfdict,ia|relu
可|kě|mais|我很想去，可没有时间。|J'ai très envie d'y aller, mais je n'ai pas le temps.||3|cfdict,ia|relu
可是|kě shì|mais|可是你从来没告诉过我。|Mais tu ne me l'as jamais dit.||3|cfdict,tatoeba:1138979|sourcé
有关|yǒu guān|concernant, en rapport avec|他写了一本有关中国的书。|Il a écrit un livre sur la Chine.||3|cfdict,tatoeba:501289|sourcé
直到|zhí dào|jusqu'à|他直到晚上十点才回家。|Il n'est rentré qu'à dix heures du soir.||3|cfdict,ia|relu
只要|zhǐ yào|il suffit que, du moment que|你只要问就好了。|Il suffit de demander.||3|cfdict,tatoeba:843554|sourcé
只有|zhǐ yǒu|seulement, il n'y a que|我们班不大，只有十一个学生。|Notre classe n'est pas grande, elle n'a que onze élèves.||3|cfdict,ia|relu

## Loisirs et médias
报纸|bào zhǐ|journal (quotidien)|在那儿看报纸的男人是我叔叔。|L'homme qui lit le journal là-bas est mon oncle.||3|cfdict,tatoeba:336724|sourcé
表演|biǎo yǎn|jouer, se produire ; spectacle|孩子们在晚会上表演了一个节目。|Les enfants ont présenté un numéro à la soirée.||3|cfdict,ia|relu
得分|dé fēn|marquer des points ; score|他在比赛中得分最多。|C'est lui qui a marqué le plus de points pendant le match.||3|cfdict,ia|relu
动物园|dòng wù yuán|zoo|我昨天去了动物园。|Je suis allée au zoo hier.||3|cfdict,tatoeba:502847|sourcé
过节|guò jié|fêter une fête|春节的时候，我们全家一起过节。|À la fête du Printemps, toute la famille fait la fête ensemble.||3|cfdict,ia|relu
画家|huà jiā|peintre (artiste)|我姐姐想当画家。|Ma grande sœur veut devenir peintre.||3|cfdict,ia|relu
拍照|pāi zhào|prendre une photo|我能在这里拍照吗？|Je peux prendre des photos ici ?||3|cfdict,tatoeba:334387|sourcé
球场|qiú chǎng|terrain de sport (ballon)|他们每个星期六去球场踢足球。|Ils vont jouer au foot sur le terrain tous les samedis.||3|cfdict,ia|relu
体育馆|tǐ yù guǎn|gymnase, salle de sport|我们下午去体育馆打篮球吧。|Allons jouer au basket au gymnase cet après-midi.||3|cfdict,ia|relu
晚会|wǎn huì|soirée (fête, spectacle)|今天晚上学校有一个新年晚会。|Ce soir, l'école organise une soirée du Nouvel An.||3|cfdict,ia|relu
网球|wǎng qiú|tennis|昨天我第一次打了网球。|Hier, j'ai joué au tennis pour la première fois.||3|cfdict,tatoeba:335891|sourcé
相机|xiàng jī|appareil photo|出去玩别忘了带相机。|Quand tu pars en balade, n'oublie pas ton appareil photo.||3|cfdict,ia|relu
新年|xīn nián|Nouvel An|新年的时候，我们全家一起吃饭。|Au Nouvel An, toute la famille mange ensemble.||3|cfdict,ia|relu
羽毛球|yǔ máo qiú|badminton|下课后我们去打羽毛球吧。|Après les cours, allons jouer au badminton.||3|cfdict,ia|relu
运动会|yùn dòng huì|rencontre sportive|我们学校下个月开运动会。|Notre école organise une rencontre sportive le mois prochain.||3|cfdict,ia|relu
运动员|yùn dòng yuán|sportif, athlète|他是一名足球运动员。|Il est footballeur.||3|cfdict,ia|relu
照|zhào|photographier ; éclairer|这张照片是在北京照的。|Cette photo a été prise à Pékin.||3|cfdict,ia|relu
照相|zhào xiàng|prendre une photo|我们在长城前面照相吧。|Prenons une photo devant la Grande Muraille.||3|cfdict,ia|relu
做客|zuò kè|être invité chez quelqu'un|欢迎你来我家做客！|Tu es le bienvenu chez moi !||3|cfdict,ia|relu

## Téléphone et internet
电子书|diàn zǐ shū|livre électronique|我喜欢在手机上看电子书。|J'aime lire des livres électroniques sur mon téléphone.||3|cfdict,ia|relu
耳机|ěr jī|écouteurs, casque|我的耳机不见了。|Mes écouteurs ont disparu.||3|cfdict,ia|relu
关机|guān jī|éteindre (un appareil)|我的电脑自动关机了。|Mon ordinateur s'est éteint tout seul.||3|cfdict,ia|relu
号码|hào mǎ|numéro|你的电话号码是多少？|Quel est ton numéro de téléphone ?||3|cfdict,tatoeba:1216103|sourcé
卡|kǎ|carte (bancaire, de membre…)|您有会员卡吗？|Avez-vous une carte de fidélité ?||3|cfdict,tatoeba:437263|sourcé
开机|kāi jī|allumer (un appareil)|手机没电了，开不了机。|Le téléphone n'a plus de batterie, impossible de l'allumer.||3|ia|relu
网站|wǎng zhàn|site internet|这个网站很有用。|Ce site internet est très utile.||3|cfdict,tatoeba:440111|sourcé
银行卡|yín háng kǎ|carte bancaire|我的银行卡丢了。|J'ai perdu ma carte bancaire.||3|cfdict,ia|relu
邮件|yóu jiàn|e-mail ; courrier|他没有接电话，所以我给他发了封邮件。|Comme il ne répondait pas au téléphone, je lui ai envoyé un e-mail.||3|cfdict,tatoeba:461672|sourcé
邮箱|yóu xiāng|boîte mail ; boîte aux lettres|你的邮箱是多少？|Quelle est ton adresse e-mail ?||3|cfdict,ia|relu

## Travail et services
服务|fú wù|service ; servir|这家酒店服务很好。|Le service est excellent dans cet hôtel.||3|cfdict,tatoeba:9953258|sourcé
工作日|gōng zuò rì|jour ouvré, jour de travail|星期天不是我的工作日。|Le dimanche n'est pas un jour de travail pour moi.||3|cfdict,tatoeba:798388|sourcé
会2|huì|réunion|下午的会几点开始？|À quelle heure commence la réunion de cet après-midi ?||3|cfdict,ia|relu
开会|kāi huì|être en réunion, tenir une réunion|我现在必须去开会。|Je dois aller en réunion maintenant.||3|cfdict,tatoeba:10275146|sourcé
休假|xiū jià|être en congé|我下个月休假，想去海边玩。|Je suis en congé le mois prochain, je veux aller à la mer.||3|cfdict,ia|relu
员|yuán|(suffixe : personne qui fait un métier)|他不是歌手，是演员。|Il n'est pas chanteur, mais acteur.||3|cfdict,ia|relu

## Bases du niveau 1
爱|ài|aimer|我爱我的家。|J'aime ma famille.||1|ia|relu
八|bā|huit|我妹妹八岁。|Ma petite sœur a huit ans.||1|ia|relu
爸爸|bà ba|papa|我爸爸今年五十岁。|Mon père a cinquante ans cette année.||1|ia|relu
吧|ba|(particule de suggestion ou de supposition)|我们去吃饭吧。|Allons manger.||1|ia|relu
白天|bái tiān|la journée, le jour|白天我不在家。|Je ne suis pas à la maison dans la journée.||1|ia|relu
百|bǎi|cent|这个一百块。|Celui-ci coûte cent yuans.||1|ia|relu
包子|bāo zi|petit pain farci à la vapeur|我早饭吃了两个包子。|Au petit-déjeuner, j'ai mangé deux petits pains farcis.||1|ia|relu
杯子|bēi zi|verre, tasse|这是我的杯子。|C'est ma tasse.||1|ia|relu
本1|běn|(classificateur des livres et des cahiers)|我买了三本书。|J'ai acheté trois livres.||1|ia|relu
边|biān|côté, bord|书店在商店边上。|La librairie est à côté du magasin.||1|ia|relu
病|bìng|maladie ; tomber malade|他的病好了。|Il est guéri.||1|ia|relu
不|bù|ne… pas, non|我不喝咖啡。|Je ne bois pas de café.||1|ia|relu
不客气|bú kè qi|de rien|不客气，我们是朋友。|De rien, on est amis.||1|ia|relu
不要|bú yào|ne… pas (pour interdire) ; ne pas vouloir|不要在这里吃东西。|Ne mange pas ici.||1|ia|relu
菜|cài|plat ; légume|妈妈做的菜很好吃。|Les plats de maman sont très bons.||1|ia|relu
茶|chá|thé|你喝茶吗？|Tu bois du thé ?||1|ia|relu
唱|chàng|chanter|她很喜欢唱歌。|Elle aime beaucoup chanter.||1|ia|relu
车|chē|voiture, véhicule|我的车在外边。|Ma voiture est dehors.||1|ia|relu
吃|chī|manger|你想吃什么？|Qu'est-ce que tu veux manger ?||1|ia|relu
出租车|chū zū chē|taxi|我们坐出租车去吧。|Prenons un taxi.||1|ia|relu
穿|chuān|porter (un vêtement), mettre|你今天穿什么？|Qu'est-ce que tu mets aujourd'hui ?||1|ia|relu
打电话|dǎ diàn huà|téléphoner|我晚上给你打电话。|Je t'appelle ce soir.||1|ia|relu
大|dà|grand|这个房间很大。|Cette pièce est très grande.||1|ia|relu
大家|dà jiā|tout le monde|大家好！|Bonjour à tous !||1|ia|relu
大学|dà xué|université|我姐姐在大学学习汉语。|Ma grande sœur étudie le chinois à l'université.||1|ia|relu
大学生|dà xué shēng|étudiant (à l'université)|他是一个大学生。|C'est un étudiant.||1|ia|relu
到|dào|arriver ; jusqu'à|我到家了。|Je suis arrivé à la maison.||1|ia|relu
的|de|(particule du complément du nom)|这是我的书。|C'est mon livre.||1|ia|relu
第|dì|(préfixe des nombres ordinaux)|他是我的第一个中国朋友。|C'est mon premier ami chinois.||1|ia|relu
弟弟|dì di|petit frère|我弟弟今年十岁。|Mon petit frère a dix ans cette année.||1|ia|relu
店|diàn|magasin, boutique|这个店的衣服很便宜。|Les vêtements de ce magasin sont bon marché.||1|ia|relu
电话|diàn huà|téléphone|我给妈妈打电话。|J'appelle maman.||1|ia|relu
电脑|diàn nǎo|ordinateur|我在电脑上看电影。|Je regarde des films sur l'ordinateur.||1|ia|relu
电视|diàn shì|télévision|爷爷每天晚上看电视。|Grand-père regarde la télé tous les soirs.||1|ia|relu
电影|diàn yǐng|film|这个电影很好看。|Ce film est très bien.||1|ia|relu
电影院|diàn yǐng yuàn|cinéma (la salle)|我们明天去电影院吧。|Allons au cinéma demain.||1|ia|relu
东西|dōng xi|chose, objet|你想买什么东西？|Qu'est-ce que tu veux acheter ?||1|ia|relu
都|dōu|tous, tout|我们都是学生。|Nous sommes tous étudiants.|兜|1|ia|relu
读|dú|lire (à voix haute) ; étudier|请你读一下这个字。|Lis ce caractère, s'il te plaît.||1|ia|relu
读书|dú shū|lire ; faire des études|我儿子在大学读书。|Mon fils fait ses études à l'université.||1|ia|relu
对不起|duì bu qǐ|pardon, excusez-moi|对不起，我不知道。|Pardon, je ne savais pas.||1|ia|relu
多少|duō shao|combien|你们班有多少学生？|Combien d'élèves y a-t-il dans votre classe ?||1|ia|relu
儿子|ér zi|fils|他的儿子很高。|Son fils est très grand.||1|ia|relu
二|èr|deux|一、二、三，我们去吧！|Un, deux, trois, on y va !||1|ia|relu
饭|fàn|repas ; riz cuit|你吃饭了吗？|Tu as mangé ?||1|ia|relu
饭店|fàn diàn|restaurant ; hôtel|这家饭店的菜很好吃。|Les plats de ce restaurant sont très bons.||1|ia|relu
房间|fáng jiān|pièce, chambre|我的房间不大。|Ma chambre n'est pas grande.||1|ia|relu
非常|fēi cháng|très, extrêmement|今天非常热。|Il fait extrêmement chaud aujourd'hui.||1|ia|relu
飞机|fēi jī|avion|我坐飞机去中国。|Je vais en Chine en avion.||1|ia|relu
分钟|fēn zhōng|minute|我们再看五分钟。|On regarde encore cinq minutes.||1|ia|relu
高兴|gāo xìng|content, heureux|认识你很高兴。|Ravi de te connaître.||1|ia|relu
歌|gē|chanson|她唱的歌很好听。|Les chansons qu'elle chante sont très belles.||1|ia|relu
哥哥|gē ge|grand frère|我哥哥很会做饭。|Mon grand frère cuisine très bien.||1|ia|relu
个|gè|(classificateur général)|我有两个妹妹。|J'ai deux petites sœurs.||1|ia|relu
公司|gōng sī|entreprise, société|他在一家大公司工作。|Il travaille dans une grande entreprise.||1|ia|relu
工作|gōng zuò|travailler ; travail|你在哪儿工作？|Où travailles-tu ?||1|ia|relu
狗|gǒu|chien|我家有一只小狗。|Nous avons un petit chien à la maison.||1|ia|relu
贵|guì|cher|这件衣服太贵了。|Ce vêtement est trop cher.||1|ia|relu
国|guó|pays|中国是一个大国。|La Chine est un grand pays.||1|ia|relu
孩子|hái zi|enfant|孩子们在外边玩儿。|Les enfants jouent dehors.||1|ia|relu
汉语|Hàn yǔ|chinois (la langue)|我在学习汉语。|J'apprends le chinois.||1|ia|relu
汉字|Hàn zì|caractère chinois|这个汉字怎么读？|Comment se lit ce caractère ?||1|ia|relu
好吃|hǎo chī|bon (à manger)|这个苹果很好吃。|Cette pomme est très bonne.||1|ia|relu
好看|hǎo kàn|beau, joli ; bien (film, livre)|你的衣服真好看！|Tes vêtements sont vraiment jolis !||1|ia|relu
好听|hǎo tīng|agréable à entendre|她唱歌很好听。|Elle chante très bien.||1|ia|relu
好玩儿|hǎo wán r|amusant|那儿很好玩儿。|C'est très amusant là-bas.||1|ia|relu
号|hào|numéro ; jour (du mois)|今天几号？|Quel jour sommes-nous ?||1|ia|relu
喝|hē|boire|你想喝什么？|Qu'est-ce que tu veux boire ?||1|ia|relu
和1|hé|et ; avec|我和妈妈一起去商店。|Je vais au magasin avec maman.||1|ia|relu
很|hěn|très|今天天气很好。|Il fait très beau aujourd'hui.||1|ia|relu
后|hòu|après ; derrière|饭后我喜欢喝茶。|Après le repas, j'aime boire du thé.||1|ia|relu
火车|huǒ chē|train|我们坐火车回家。|Nous rentrons en train.||1|ia|relu
鸡蛋|jī dàn|œuf (de poule)|我早上吃了一个鸡蛋。|Ce matin, j'ai mangé un œuf.||1|ia|relu
几|jǐ|combien (petit nombre) ; quelques|你要几个？|Tu en veux combien ?||1|ia|relu
家人|jiā rén|famille, proches|我很想我的家人。|Ma famille me manque beaucoup.||1|ia|relu
见|jiàn|voir, rencontrer|明天见！|À demain !||1|ia|relu
件|jiàn|(classificateur des vêtements et des affaires)|我买了一件新衣服。|J'ai acheté un nouveau vêtement.||1|ia|relu
饺子|jiǎo zi|ravioli chinois|我很喜欢吃妈妈做的饺子。|J'adore les raviolis de maman.||1|ia|relu
姐姐|jiě jie|grande sœur|我姐姐比我大三岁。|Ma grande sœur a trois ans de plus que moi.||1|ia|relu
今年|jīn nián|cette année|我今年二十岁。|J'ai vingt ans cette année.||1|ia|relu
今天|jīn tiān|aujourd'hui|今天我在家。|Aujourd'hui, je suis à la maison.||1|ia|relu
九|jiǔ|neuf|这个九块钱。|Celui-ci coûte neuf yuans.||1|ia|relu
觉得|jué de|trouver, penser|你觉得这件衣服怎么样？|Que penses-tu de ce vêtement ?||1|ia|relu
开|kāi|ouvrir ; conduire ; allumer|火车十点开。|Le train part à dix heures.||1|ia|relu
开车|kāi chē|conduire (une voiture)|我爸爸每天开车。|Mon père conduit tous les jours.||1|ia|relu
看|kàn|regarder ; lire|我喜欢看书。|J'aime lire.||1|ia|relu
看病|kàn bìng|consulter un médecin ; soigner|我下午要去看病。|Cet après-midi, je dois aller chez le médecin.||1|ia|relu
看见|kàn jiàn|voir, apercevoir|你看见我的手机了吗？|Tu as vu mon téléphone ?||1|ia|relu
可以|kě yǐ|pouvoir (permission)|我可以坐这儿吗？|Je peux m'asseoir ici ?||1|ia|relu
课|kè|cours, leçon|今天下午没有课。|Il n'y a pas cours cet après-midi.||1|ia|relu
块|kuài|yuan (familier) ; morceau|一杯咖啡二十块。|Un café coûte vingt yuans.||1|ia|relu
来|lái|venir|你什么时候来我家？|Quand viens-tu chez moi ?||1|ia|relu
老师|lǎo shī|professeur|我们的老师是中国人。|Notre professeur est chinois.||1|ia|relu
了|le|(particule : action finie, changement)|我吃饭了。|J'ai mangé.||1|ia|relu
冷|lěng|froid|今天外边很冷。|Il fait très froid dehors aujourd'hui.||1|ia|relu
里|lǐ|dans, à l'intérieur|房间里有三个人。|Il y a trois personnes dans la pièce.||1|ia|relu
两1|liǎng|deux (devant un classificateur)|她有两个孩子。|Elle a deux enfants.||1|ia|relu
零|líng|zéro|这个一百零八块。|Celui-ci coûte cent huit yuans.||1|ia|relu
六|liù|six|他儿子六岁了。|Son fils a six ans.||1|ia|relu
妈妈|mā ma|maman|妈妈在家做饭。|Maman prépare le repas à la maison.||1|ia|relu
吗|ma|(particule des questions fermées)|你是老师吗？|Tu es professeur ?||1|ia|relu
买|mǎi|acheter|我想买一个新手机。|Je voudrais acheter un nouveau téléphone.||1|ia|relu
卖|mài|vendre|这个店卖水果。|Ce magasin vend des fruits.||1|ia|relu
忙|máng|occupé ; s'occuper de|我这几天很忙。|Je suis très occupé ces jours-ci.||1|ia|relu
猫|māo|chat|这只猫很可爱。|Ce chat est très mignon.||1|ia|relu
没关系|méi guān xi|ce n'est pas grave|没关系，我们明天再去。|Ce n'est pas grave, on ira demain.||1|ia|relu
没事|méi shì|ça va, ce n'est rien ; être libre|我没事，你回家吧。|Je vais bien, rentre chez toi.||1|ia|relu
没有|méi yǒu|ne pas avoir ; ne pas (au passé)|我没有哥哥。|Je n'ai pas de grand frère.||1|ia|relu
妹妹|mèi mei|petite sœur|我妹妹喜欢唱歌。|Ma petite sœur aime chanter.||1|ia|relu
们|men|(suffixe du pluriel des personnes)|同学们，你们好！|Bonjour à tous !||1|ia|relu
米饭|mǐ fàn|riz cuit|我中午想吃米饭。|À midi, je voudrais manger du riz.||1|ia|relu
面条儿|miàn tiáo r|nouilles|我很喜欢吃面条儿。|J'adore les nouilles.||1|ia|relu
明年|míng nián|l'année prochaine|明年我想去中国。|L'année prochaine, je veux aller en Chine.||1|ia|relu
明天|míng tiān|demain|明天你来我家吗？|Tu viens chez moi demain ?||1|ia|relu
名字|míng zi|nom, prénom|你叫什么名字？|Comment t'appelles-tu ?||1|ia|relu
哪|nǎ|quel, lequel|你喜欢哪本书？|Quel livre aimes-tu ?||1|ia|relu
哪个|nǎ ge|lequel|你要哪个？|Lequel veux-tu ?||1|ia|relu
哪里|nǎ lǐ|où|你住在哪里？|Où habites-tu ?||1|ia|relu
哪儿|nǎ r|où|你去哪儿？|Où vas-tu ?||1|ia|relu
哪些|nǎ xiē|lesquels, quels|你喜欢哪些菜？|Quels plats aimes-tu ?||1|ia|relu
那边|nà biān|là-bas, de ce côté-là|书店在那边。|La librairie est là-bas.||1|ia|relu
那个|nà ge|celui-là, ce… là|那个人是谁？|Qui est cette personne ?||1|ia|relu
那里|nà lǐ|là-bas|那里的东西很贵。|Là-bas, les choses sont chères.||1|ia|relu
那儿|nà r|là-bas|我爸爸在那儿。|Mon père est là-bas.||1|ia|relu
那些|nà xiē|ces… là|那些衣服都是我的。|Ces vêtements-là sont tous à moi.||1|ia|relu
男|nán|masculin, homme|我们班有十个男同学。|Il y a dix garçons dans notre classe.||1|ia|relu
男朋友|nán péng you|petit ami|她的男朋友很高。|Son petit ami est très grand.||1|ia|relu
呢|ne|(particule : et toi ?)|我很好，你呢？|Je vais bien, et toi ?||1|ia|relu
能|néng|pouvoir (capacité, possibilité)|你明天能来吗？|Tu peux venir demain ?||1|ia|relu
你|nǐ|tu, toi|你今天怎么样？|Comment vas-tu aujourd'hui ?||1|ia|relu
你好|nǐ hǎo|bonjour|你好！我叫小明。|Bonjour ! Je m'appelle Xiaoming.||1|ia|relu
你们|nǐ men|vous (pluriel)|你们是学生吗？|Vous êtes étudiants ?||1|ia|relu
年|nián|année, an|我在中国住了两年。|J'ai vécu deux ans en Chine.||1|ia|relu
您|nín|vous (politesse)|您好，请坐。|Bonjour, asseyez-vous, je vous prie.||1|ia|relu
牛奶|niú nǎi|lait|我每天早上喝牛奶。|Je bois du lait tous les matins.||1|ia|relu
女|nǚ|féminin, femme|我们公司女同事很多。|Il y a beaucoup de femmes parmi mes collègues.||1|ia|relu
女儿|nǚ ér|fille (son enfant)|他的女儿今年五岁。|Sa fille a cinq ans cette année.||1|ia|relu
女朋友|nǚ péng you|petite amie|这是我的女朋友。|Voici ma petite amie.||1|ia|relu
女士|nǚ shì|madame|女士们，先生们，你们好！|Mesdames et messieurs, bonjour !||1|ia|relu
朋友|péng you|ami|他是我最好的朋友。|C'est mon meilleur ami.||1|ia|relu
便宜|pián yi|bon marché|这里的水果很便宜。|Ici, les fruits sont bon marché.||1|ia|relu
漂亮|piào liang|beau, joli|你的房间真漂亮！|Ta chambre est vraiment belle !||1|ia|relu
苹果|píng guǒ|pomme|我想买几个苹果。|Je voudrais acheter quelques pommes.||1|ia|relu
七|qī|sept|我有七个好朋友。|J'ai sept bons amis.||1|ia|relu
起床|qǐ chuáng|se lever|我每天七点起床。|Je me lève tous les jours à sept heures.||1|ia|relu
千|qiān|mille|我的电视三千块。|Ma télé a coûté trois mille yuans.||1|ia|relu
前|qián|devant ; avant|我家前有很多人。|Il y a beaucoup de monde devant chez moi.||1|ia|relu
钱|qián|argent|我没有钱了。|Je n'ai plus d'argent.||1|ia|relu
请|qǐng|inviter ; s'il vous plaît|今天我请你吃饭。|Aujourd'hui, je t'invite à manger.||1|ia|relu
请问|qǐng wèn|excusez-moi (pour poser une question)|请问，医院怎么走？|Excusez-moi, comment va-t-on à l'hôpital ?||1|ia|relu
去|qù|aller|我们星期天去商店吧。|Allons au magasin dimanche.||1|ia|relu
去年|qù nián|l'année dernière|我去年去了中国。|L'année dernière, je suis allée en Chine.||1|ia|relu
热|rè|chaud|今天太热了！|Il fait trop chaud aujourd'hui !||1|ia|relu
人|rén|personne, être humain|这里人很多。|Il y a beaucoup de monde ici.||1|ia|relu
认识|rèn shi|connaître (quelqu'un)|你认识他吗？|Tu le connais ?||1|ia|relu
三|sān|trois|我有三个好朋友。|J'ai trois bons amis.||1|ia|relu
商店|shāng diàn|magasin|这个商店的东西很便宜。|Les articles de ce magasin sont bon marché.||1|ia|relu
上|shàng|sur, dessus ; monter|你的杯子在桌子上。|Ta tasse est sur la table.||1|ia|relu
上班|shàng bān|aller au travail|我爸爸八点上班。|Mon père commence le travail à huit heures.||1|ia|relu
上课|shàng kè|aller en cours, commencer le cours|上课的时候不要说话。|Ne parle pas pendant le cours.||1|ia|relu
上午|shàng wǔ|matin|我上午在家。|Ce matin, je suis à la maison.||1|ia|relu
上学|shàng xué|aller à l'école|孩子们每天走路上学。|Les enfants vont à l'école à pied tous les jours.||1|ia|relu
少|shǎo|peu ; manquer|今天外面人很少。|Il y a peu de monde dehors aujourd'hui.||1|ia|relu
谁|shéi|qui|他是谁？|Qui est-ce ?||1|ia|relu
什么|shén me|quoi, quel|这是什么？|Qu'est-ce que c'est ?||1|ia|relu
生病|shēng bìng|tomber malade|他生病了，没来上课。|Il est tombé malade et n'est pas venu en cours.||1|ia|relu
十|shí|dix|我有十个好朋友。|J'ai dix bons amis.||1|ia|relu
时候|shí hou|moment|你什么时候回家？|Quand rentres-tu à la maison ?||1|ia|relu
时间|shí jiān|temps|现在有时间吗？|Tu as un moment, là ?||1|ia|relu
事|shì|affaire, chose à faire|我有事，不能去。|J'ai quelque chose à faire, je ne peux pas venir.||1|ia|relu
是|shì|être|她是我的老师。|C'est ma professeure.||1|ia|relu
手机|shǒu jī|téléphone portable|我的手机在哪儿？|Où est mon téléphone ?||1|ia|relu
书|shū|livre|这是谁的书？|À qui est ce livre ?||1|ia|relu
书店|shū diàn|librairie|这个书店很大。|Cette librairie est très grande.||1|ia|relu
水|shuǐ|eau|我想喝一杯水。|Je voudrais un verre d'eau.||1|ia|relu
水果|shuǐ guǒ|fruit|我每天都吃水果。|Je mange des fruits tous les jours.||1|ia|relu
睡|shuì|dormir|昨天晚上我睡了八个小时。|Cette nuit, j'ai dormi huit heures.||1|ia|relu
睡觉|shuì jiào|dormir, se coucher|我十一点睡觉。|Je me couche à onze heures.||1|ia|relu
说|shuō|dire, parler|你说什么？|Qu'est-ce que tu dis ?||1|ia|relu
说话|shuō huà|parler|他不爱说话。|Il ne parle pas beaucoup.||1|ia|relu
四|sì|quatre|我家有四个人。|Nous sommes quatre dans ma famille.||1|ia|relu
岁|suì|an (âge)|我妹妹八岁了。|Ma petite sœur a huit ans.||1|ia|relu
他|tā|il, lui|他是我的同学。|C'est mon camarade de classe.||1|ia|relu
它|tā|il, elle (chose, animal)|这是我的猫，它很漂亮。|Voici mon chat, il est très beau.||1|ia|relu
她|tā|elle|她是我的姐姐。|C'est ma grande sœur.||1|ia|relu
他们|tā men|ils, eux|他们都是老师。|Ils sont tous professeurs.||1|ia|relu
它们|tā men|ils, elles (choses, animaux)|我有两只猫，它们都很可爱。|J'ai deux chats, ils sont tous les deux mignons.||1|ia|relu
她们|tā men|elles|她们是姐妹。|Elles sont sœurs.||1|ia|relu
太|tài|trop ; très|太好了！|Super !||1|ia|relu
天|tiān|jour ; ciel|我在朋友家住了三天。|Je suis restée trois jours chez une amie.||1|ia|relu
天气|tiān qì|temps (météo)|明天天气怎么样？|Quel temps fera-t-il demain ?||1|ia|relu
听|tīng|écouter|请听我说！|Écoute-moi, s'il te plaît !||1|ia|relu
听见|tīng jiàn|entendre|你听见了吗？|Tu as entendu ?||1|ia|relu
同学|tóng xué|camarade de classe|她是我的大学同学。|C'est une camarade de fac.||1|ia|relu
外|wài|dehors, extérieur|他在外国住了两年。|Il a vécu deux ans à l'étranger.||1|ia|relu
外边|wài bian|dehors|外边人很多。|Il y a beaucoup de monde dehors.||1|ia|relu
玩|wán|jouer, s'amuser|星期天我们去哪儿玩？|Où va-t-on s'amuser dimanche ?||1|ia|relu
晚|wǎn|tard|太晚了，我们回家吧。|Il est trop tard, rentrons.||1|ia|relu
晚饭|wǎn fàn|dîner|我们七点吃晚饭。|Nous dînons à sept heures.||1|ia|relu
晚上|wǎn shang|soir|晚上我们去看电影吧。|Allons voir un film ce soir.||1|ia|relu
喂1|wèi|allô|喂，你好！请问你找谁？|Allô, bonjour ! Vous voulez parler à qui ?||1|ia|relu
问|wèn|demander|我可以问你一个问题吗？|Je peux te poser une question ?||1|ia|relu
问题|wèn tí|question ; problème|没问题！|Pas de problème !||1|ia|relu
我|wǒ|je, moi|我是学生。|Je suis étudiant.||1|ia|relu
我们|wǒ men|nous|我们是好朋友。|Nous sommes de bons amis.||1|ia|relu
五|wǔ|cinq|这个五块钱。|Celui-ci coûte cinq yuans.||1|ia|relu
午饭|wǔ fàn|déjeuner|你午饭想吃什么？|Que veux-tu manger au déjeuner ?||1|ia|relu
喜欢|xǐ huan|aimer, apprécier|我喜欢吃中国菜。|J'aime la cuisine chinoise.||1|ia|relu
下|xià|sous ; descendre ; prochain|下个星期我去中国。|La semaine prochaine, je vais en Chine.||1|ia|relu
下雨|xià yǔ|pleuvoir|明天会下雨吗？|Est-ce qu'il va pleuvoir demain ?||1|ia|relu
下班|xià bān|finir le travail|我六点下班。|Je finis le travail à six heures.||1|ia|relu
下课|xià kè|finir le cours|下课了，我们去吃饭吧。|Le cours est fini, allons manger.||1|ia|relu
下午|xià wǔ|après-midi|下午我在家看电视。|L'après-midi, je regarde la télé à la maison.||1|ia|relu
先生|xiān sheng|monsieur ; mari|那位先生是谁？|Qui est ce monsieur ?||1|ia|relu
现在|xiàn zài|maintenant|现在几点了？|Quelle heure est-il maintenant ?||1|ia|relu
想|xiǎng|vouloir ; penser à|我很想你。|Tu me manques beaucoup.||1|ia|relu
小|xiǎo|petit|这是我的小妹妹。|Voici ma petite sœur.||1|ia|relu
小朋友|xiǎo péng yǒu|enfant (mot affectueux)|小朋友，你几岁了？|Mon petit, tu as quel âge ?||1|ia|relu
小时|xiǎo shí|heure (durée)|我看了两个小时电视。|J'ai regardé la télé pendant deux heures.||1|ia|relu
小学|xiǎo xué|école primaire|我弟弟在上小学。|Mon petit frère est à l'école primaire.||1|ia|relu
小学生|xiǎo xué shēng|écolier|这些小学生都很好玩儿。|Ces écoliers sont tous très drôles.||1|ia|relu
些|xiē|quelques (après 这, 那, 一)|我想买些水果。|Je voudrais acheter quelques fruits.||1|ia|relu
写|xiě|écrire|你会写这个字吗？|Tu sais écrire ce caractère ?||1|ia|relu
谢谢|xiè xie|merci|谢谢你来看我！|Merci d'être venu me voir !||1|ia|relu
新|xīn|nouveau|这是我的新衣服。|Ce sont mes nouveaux vêtements.||1|ia|relu
星期|xīng qī|semaine|这个星期你去看电影吗？|Tu vas au cinéma cette semaine ?||1|ia|relu
星期日|xīng qī rì|dimanche|星期日我在家看电视。|Le dimanche, je regarde la télé à la maison.||1|ia|relu
星期天|xīng qī tiān|dimanche|这个星期天你来我家吗？|Tu viens chez moi ce dimanche ?||1|ia|relu
休息|xiū xi|se reposer|星期天我在家休息。|Le dimanche, je me repose à la maison.||1|ia|relu
学|xué|apprendre, étudier|我在学开车。|J'apprends à conduire.||1|ia|relu
学生|xué shēng|élève, étudiant|我们学校有很多外国学生。|Il y a beaucoup d'élèves étrangers dans notre école.||1|ia|relu
学习|xué xí|étudier|她学习很认真。|Elle étudie très sérieusement.||1|ia|relu
学校|xué xiào|école|我家离学校很近。|J'habite tout près de l'école.||1|ia|relu
雪|xuě|neige|外边下雪了！|Il neige dehors !||1|ia|relu
要|yào|vouloir ; devoir ; aller (futur proche)|我要一杯咖啡。|Je voudrais un café.||1|ia|relu
也|yě|aussi|我也是学生。|Moi aussi, je suis étudiant.||1|ia|relu
一|yī|un|我有一个弟弟。|J'ai un petit frère.||1|ia|relu
衣服|yī fu|vêtement|这件衣服很大。|Ce vêtement est très grand.||1|ia|relu
医生|yī shēng|médecin|医生说我要多休息。|Le médecin dit que je dois me reposer davantage.||1|ia|relu
医院|yī yuàn|hôpital|他在医院工作。|Il travaille à l'hôpital.||1|ia|relu
一半|yí bàn|moitié|我的饭，小狗吃了一半！|Le petit chien a mangé la moitié de mon repas !||1|ia|relu
椅子|yǐ zi|chaise|我们家有六个椅子。|Nous avons six chaises à la maison.||1|ia|relu
一点儿|yì diǎn r|un peu|我会说一点儿汉语。|Je parle un peu chinois.||1|ia|relu
一些|yì xiē|quelques|这里有一些问题。|Il y a quelques problèmes ici.||1|ia|relu
有|yǒu|avoir ; il y a|我有一只猫。|J'ai un chat.||1|ia|relu
有的|yǒu de|certains|有的人喜欢喝茶，有的人喜欢喝咖啡。|Certains aiment le thé, d'autres le café.||1|ia|relu
有点儿|yǒu diǎn r|un peu (souvent en mal)|今天有点儿冷。|Il fait un peu froid aujourd'hui.||1|ia|relu
雨|yǔ|pluie|外边雨很大。|Il pleut fort dehors.||1|ia|relu
月|yuè|mois ; lune|我六月去中国。|Je vais en Chine en juin.||1|ia|relu
再|zài|de nouveau, encore|你明天再来吧。|Reviens demain.||1|ia|relu
在|zài|être (à un endroit) ; en train de|妈妈在家吗？|Maman est à la maison ?||1|ia|relu
再见|zài jiàn|au revoir|老师，再见！|Au revoir, professeur !||1|ia|relu
早|zǎo|tôt ; bonjour (le matin)|你今天真早！|Tu es vraiment matinal aujourd'hui !||1|ia|relu
早饭|zǎo fàn|petit-déjeuner|你吃早饭了吗？|Tu as pris ton petit-déjeuner ?||1|ia|relu
早上|zǎo shang|matin|早上好！|Bonjour ! (le matin)||1|ia|relu
怎么|zěn me|comment ; pourquoi|你怎么去书店？|Comment vas-tu à la librairie ?||1|ia|relu
怎么样|zěn me yàng|comment ; qu'en dis-tu ?|我们去看电影，怎么样？|Et si on allait au cinéma ?||1|ia|relu
找|zhǎo|chercher|你在找什么？|Qu'est-ce que tu cherches ?||1|ia|relu
这|zhè|ceci, ce|这是我的朋友小明。|Voici mon ami Xiaoming.||1|ia|relu
这边|zhè biān|ici, de ce côté|请到这边来。|Venez par ici, s'il vous plaît.||1|ia|relu
这个|zhè ge|celui-ci, ce… ci|我要这个。|Je veux celui-ci.||1|ia|relu
这里|zhè lǐ|ici|这里的饭很好吃。|Ici, la nourriture est très bonne.||1|ia|relu
这儿|zhè r|ici|你的杯子在这儿。|Ta tasse est ici.||1|ia|relu
这些|zhè xiē|ces… ci|这些都是你的吗？|Tout ça, c'est à toi ?||1|ia|relu
正在|zhèng zài|être en train de|我正在吃饭。|Je suis en train de manger.||1|ia|relu
知道|zhī dào|savoir|我不知道他叫什么。|Je ne sais pas comment il s'appelle.||1|ia|relu
中国|Zhōng guó|Chine|我想去中国旅游。|Je voudrais voyager en Chine.||1|ia|relu
中午|zhōng wǔ|midi|中午你回家吃饭吗？|Tu rentres déjeuner à la maison à midi ?||1|ia|relu
中学|zhōng xué|collège et lycée|我妹妹在上中学。|Ma petite sœur est au collège.||1|ia|relu
中学生|zhōng xué shēng|collégien, lycéen|这些中学生都很喜欢看电影。|Ces collégiens adorent tous le cinéma.||1|ia|relu
住|zhù|habiter|我住在学校旁边。|J'habite à côté de l'école.||1|ia|relu
桌子|zhuō zi|table, bureau|这个桌子很大。|Cette table est très grande.||1|ia|relu
字|zì|caractère, mot écrit|这个字我不认识。|Je ne connais pas ce caractère.||1|ia|relu
昨天|zuó tiān|hier|昨天我去看电影了。|Hier, je suis allé au cinéma.||1|ia|relu
坐|zuò|s'asseoir ; prendre (un transport)|请坐！|Asseyez-vous, je vous prie !||1|ia|relu
做|zuò|faire|你在做什么？|Qu'est-ce que tu fais ?||1|ia|relu
做饭|zuò fàn|faire la cuisine|晚上我常常在家做饭。|Le soir, je cuisine souvent à la maison.||1|ia|relu

好|hǎo|bien, bon|今天天气很好。|Il fait beau aujourd'hui.||1|ia|relu
叫|jiào|s'appeler ; appeler|我叫小明。|Je m'appelle Xiaoming.||1|ia|relu
家|jiā|maison, famille|我家有四个人。|Nous sommes quatre dans ma famille.||1|ia|relu
那|nà|ce…-là, cela ; alors|那是我的书。|Ça, c'est mon livre.||1|ia|relu
多|duō|beaucoup, nombreux|这里人很多。|Il y a beaucoup de monde ici.||1|ia|relu
对|duì|juste, correct ; envers|对，我是学生。|Oui, c'est ça, je suis étudiant.||1|ia|relu
给|gěi|donner ; pour, à|妈妈给我一本书。|Maman me donne un livre.||1|ia|relu
回|huí|rentrer, revenir|我六点回家。|Je rentre à la maison à six heures.||1|ia|relu
真|zhēn|vraiment ; vrai|这个苹果真好吃！|Cette pomme est vraiment bonne !||1|ia|relu
点1|diǎn|heure (sur l'horloge) ; point|现在八点。|Il est huit heures.||1|ia|relu
一下|yí xià|un instant, un peu (après un verbe)|你看一下这个。|Regarde ça un instant.||1|ia|relu
有些|yǒu xiē|certains, quelques|有些人不喜欢吃肉。|Certaines personnes n'aiment pas la viande.||1|ia|relu
半|bàn|demi, moitié|我女儿三岁半。|Ma fille a trois ans et demi.||1|ia|relu
日|rì|jour ; date (à l'écrit)|五月一日是我的生日。|Le 1er mai, c'est mon anniversaire.||1|ia|relu
还1|hái|encore ; aussi|你还在家吗？|Tu es encore à la maison ?||1|ia|relu
会1|huì|savoir (faire), pouvoir|我会说一点儿汉语。|Je sais parler un peu chinois.||1|ia|relu
## Bases du niveau 2
白色|bái sè|blanc|我喜欢白色的衣服。|J'aime les vêtements blancs.||2|ia|relu
帮|bāng|aider|你能帮我一下吗？|Tu peux m'aider ?||2|ia|relu
本子|běn zi|cahier|我的本子在书包里。|Mon cahier est dans mon cartable.||2|ia|relu
比|bǐ|comparer ; plus… que|哥哥比我大。|Mon grand frère est plus âgé que moi.||2|ia|relu
别1|bié|ne… pas (pour interdire)|别说话！|Ne parle pas !||2|ia|relu
不错|bú cuò|pas mal, bien|这个饭馆的菜不错。|Les plats de ce restaurant ne sont pas mal.||2|ia|relu
不好意思|bù hǎo yì si|désolé ; être gêné|不好意思，我来晚了。|Désolé, je suis en retard.||2|ia|relu
车站|chē zhàn|gare, arrêt|车站在书店旁边。|L'arrêt est à côté de la librairie.||2|ia|relu
出|chū|sortir|我们从这个门出。|On sort par cette porte.||2|ia|relu
出国|chū guó|aller à l'étranger|她明年想出国学习。|L'année prochaine, elle veut partir étudier à l'étranger.||2|ia|relu
出来|chū lái|sortir (vers celui qui parle)|你出来一下！|Sors un instant !||2|ia|relu
出门|chū mén|sortir (de chez soi)|很晚了，别出门了。|Il est tard, ne sors pas.||2|ia|relu
出去|chū qù|sortir (en s'éloignant)|我们出去走走吧。|Sortons faire un tour.||2|ia|relu
床|chuáng|lit|我的床很大。|Mon lit est très grand.||2|ia|relu
词|cí|mot|这个词是什么意思？|Que veut dire ce mot ?||2|ia|relu
从小|cóng xiǎo|depuis l'enfance|我从小就喜欢唱歌。|J'aime chanter depuis mon enfance.||2|ia|relu
错|cuò|faux, erroné|对不起，我说错了。|Pardon, je me suis trompé.||2|ia|relu
打1|dǎ|frapper ; jouer (à un jeu de balle)|下午我们去打篮球吧。|Allons jouer au basket cet après-midi.||2|ia|relu
打车|dǎ chē|prendre un taxi|太晚了，我们打车回家吧。|Il est trop tard, rentrons en taxi.||2|ia|relu
打开|dǎ kāi|ouvrir|请打开你们的书。|Ouvrez vos livres, s'il vous plaît.||2|ia|relu
但是|dàn shì|mais|这件衣服很漂亮，但是太贵了。|Ce vêtement est très joli, mais il est trop cher.||2|ia|relu
懂|dǒng|comprendre|你懂我的意思吗？|Tu comprends ce que je veux dire ?||2|ia|relu
动|dòng|bouger|别动！|Ne bouge pas !||2|ia|relu
饭馆|fàn guǎn|restaurant|这家饭馆人很多。|Il y a beaucoup de monde dans ce restaurant.||2|ia|relu
飞|fēi|voler (dans l'air)|飞机在天上飞。|L'avion vole dans le ciel.||2|ia|relu
高|gāo|haut, grand|我哥哥很高。|Mon grand frère est très grand.||2|ia|relu
高中|gāo zhōng|lycée|我弟弟在上高中。|Mon petit frère est au lycée.||2|ia|relu
告诉|gào su|dire, informer|请告诉我你叫什么名字。|Dis-moi comment tu t'appelles, s'il te plaît.||2|ia|relu
公交车|gōng jiāo chē|bus|我每天坐公交车。|Je prends le bus tous les jours.||2|ia|relu
过来|guò lái|venir (par ici)|你过来一下！|Viens ici un instant !||2|ia|relu
过年|guò nián|fêter le Nouvel An|过年的时候，我们都回家。|Au Nouvel An, nous rentrons tous chez nous.||2|ia|relu
黑色|hēi sè|noir|他穿了一件黑色的衣服。|Il porte un vêtement noir.||2|ia|relu
红茶|hóng chá|thé noir|你要红茶还是绿茶？|Tu veux du thé noir ou du thé vert ?||2|ia|relu
红色|hóng sè|rouge|过年的时候，中国人喜欢红色。|Pendant le Nouvel An, les Chinois aiment le rouge.||2|ia|relu
后面|hòu miàn|derrière|书店后面有一个商店。|Il y a un magasin derrière la librairie.||2|ia|relu
回来|huí lái|revenir|妈妈什么时候回来？|Quand maman revient-elle ?||2|ia|relu
回去|huí qù|retourner, rentrer|太晚了，我要回去了。|Il est trop tard, je dois rentrer.||2|ia|relu
机场|jī chǎng|aéroport|我坐出租车去机场。|Je vais à l'aéroport en taxi.||2|ia|relu
机票|jī piào|billet d'avion|我买了明天的机票。|J'ai acheté un billet d'avion pour demain.||2|ia|relu
教室|jiào shì|salle de classe|教室里有二十个学生。|Il y a vingt élèves dans la salle de classe.||2|ia|relu
介绍|jiè shào|présenter|我来介绍一下，这是我的朋友。|Je vous présente mon ami.||2|ia|relu
进|jìn|entrer|请进！|Entrez, je vous prie !||2|ia|relu
近|jìn|proche|书店很近，走路五分钟。|La librairie est tout près, à cinq minutes à pied.||2|ia|relu
进来|jìn lái|entrer (vers celui qui parle)|外边人很多，你进来吧。|Il y a beaucoup de monde dehors, entre.||2|ia|relu
进去|jìn qù|entrer (en s'éloignant)|你进去吧，我等一下。|Entre, j'attends un peu.||2|ia|relu
酒店|jiǔ diàn|hôtel|我们住在机场旁边的酒店。|Nous logeons dans un hôtel à côté de l'aéroport.||2|ia|relu
咖啡|kā fēi|café|你喝咖啡还是喝茶？|Tu bois du café ou du thé ?||2|ia|relu
开始|kāi shǐ|commencer|电影几点开始？|À quelle heure commence le film ?||2|ia|relu
开学|kāi xué|faire la rentrée|下个星期就开学了。|La rentrée, c'est la semaine prochaine.||2|ia|relu
考|kǎo|passer un examen|你考得怎么样？|Comment s'est passé ton examen ?||2|ia|relu
考试|kǎo shì|examen|明天有汉语考试。|Demain, il y a un examen de chinois.||2|ia|relu
可能|kě néng|possible ; peut-être|他可能不来了。|Il ne viendra peut-être pas.||2|ia|relu
快|kuài|rapide ; vite|时间过得真快！|Le temps passe vraiment vite !||2|ia|relu
快乐|kuài lè|heureux, joyeux|生日快乐！|Joyeux anniversaire !||2|ia|relu
快要|kuài yào|être sur le point de|快要十二点了。|Il va bientôt être midi.||2|ia|relu
篮球|lán qiú|basket-ball|我喜欢打篮球。|J'aime jouer au basket.||2|ia|relu
累|lèi|fatigué|我今天很累。|Je suis très fatigué aujourd'hui.||2|ia|relu
离|lí|être éloigné de|你家离这儿远吗？|Tu habites loin d'ici ?||2|ia|relu
里面|lǐ miàn|dedans, à l'intérieur|房间里面没有人。|Il n'y a personne dans la pièce.||2|ia|relu
路|lù|route, chemin|这条路车很多。|Il y a beaucoup de voitures dans cette rue.||2|ia|relu
路上|lù shang|en route, sur la route|路上车很多。|Il y a beaucoup de voitures sur la route.||2|ia|relu
旅游|lǚ yóu|voyager (en touriste)|我们明年去中国旅游。|L'an prochain, nous partons en voyage en Chine.||2|ia|relu
绿茶|lǜ chá|thé vert|我很喜欢喝绿茶。|J'aime beaucoup le thé vert.||2|ia|relu
慢|màn|lent|请你说慢一点儿。|Parle plus lentement, s'il te plaît.||2|ia|relu
没意思|méi yì si|ennuyeux, sans intérêt|这个电影真没意思。|Ce film est vraiment ennuyeux.||2|ia|relu
门|mén|porte|请开门！|Ouvre la porte, s'il te plaît !||2|ia|relu
门口|mén kǒu|entrée, devant la porte|我在书店门口等你。|Je t'attends devant la librairie.||2|ia|relu
门票|mén piào|billet d'entrée|门票在哪儿买？|Où achète-t-on les billets d'entrée ?||2|ia|relu
名|míng|nom ; (classificateur des personnes)|我们班有三十名学生。|Notre classe compte trente élèves.||2|ia|relu
那么|nà me|si, tellement ; alors|你那么喜欢她，就告诉她吧。|Tu l'aimes tellement, dis-le-lui.||2|ia|relu
那样|nà yàng|comme ça, ainsi|别那样做。|Ne fais pas comme ça.||2|ia|relu
奶茶|nǎi chá|thé au lait|我想喝一杯奶茶。|Je voudrais un thé au lait.||2|ia|relu
男孩儿|nán hái r|garçon|那个男孩儿是我弟弟。|Ce garçon, c'est mon petit frère.||2|ia|relu
女孩儿|nǚ hái r|fille|那个女孩儿很爱笑。|Cette fille rit souvent.||2|ia|relu
旁边|páng biān|à côté|我家旁边有一个书店。|Il y a une librairie à côté de chez moi.||2|ia|relu
跑|pǎo|courir|小狗跑过来了。|Le petit chien est arrivé en courant.||2|ia|relu
跑步|pǎo bù|faire du footing|我每天早上去跑步。|Je vais courir tous les matins.||2|ia|relu
票|piào|billet, ticket|我买了两个人的电影票。|J'ai acheté des places de cinéma pour deux.||2|ia|relu
妻子|qī zi|épouse|他的妻子是老师。|Sa femme est professeure.||2|ia|relu
前面|qián miàn|devant|前面有一个书店。|Il y a une librairie un peu plus loin.||2|ia|relu
晴|qíng|ensoleillé|明天是晴天。|Demain, il fera beau.||2|ia|relu
球|qiú|ballon, balle|这个球是谁的？|À qui est ce ballon ?||2|ia|relu
肉|ròu|viande|我不吃肉。|Je ne mange pas de viande.||2|ia|relu
商场|shāng chǎng|centre commercial|星期天商场里人很多。|Le dimanche, il y a beaucoup de monde au centre commercial.||2|ia|relu
上来|shàng lái|monter (vers celui qui parle)|你上来吧，我在上面。|Monte, je suis en haut.||2|ia|relu
上面|shàng miàn|dessus, au-dessus|桌子上面有一本书。|Il y a un livre sur la table.||2|ia|relu
上去|shàng qù|monter (en s'éloignant)|你上去吧，我现在就来。|Monte, j'arrive tout de suite.||2|ia|relu
身体|shēn tǐ|corps ; santé|我爸爸身体很好。|Mon père est en bonne santé.||2|ia|relu
生日|shēng rì|anniversaire|今天是我的生日。|Aujourd'hui, c'est mon anniversaire.||2|ia|relu
事情|shì qing|affaire, chose|我有一件事情想问你。|J'ai quelque chose à te demander.||2|ia|relu
手|shǒu|main|吃饭前要洗手。|Il faut se laver les mains avant de manger.||2|ia|relu
手表|shǒu biǎo|montre|这块手表是我爸爸送的。|C'est mon père qui m'a offert cette montre.||2|ia|relu
书包|shū bāo|cartable, sac d'école|你的书包真好看。|Ton cartable est vraiment joli.||2|ia|relu
送|sòng|offrir ; raccompagner|我送你回家吧。|Je te raccompagne chez toi.||2|ia|relu
虽然|suī rán|bien que|虽然很晚了，但是我们还是去了商店。|Bien qu'il soit tard, nous sommes quand même allés au magasin.||2|ia|relu
所以|suǒ yǐ|donc, c'est pourquoi|我很累，所以没去上班。|J'étais fatiguée, donc je ne suis pas allée travailler.||2|ia|relu
踢|tī|donner un coup de pied|我们去踢足球吧。|Allons jouer au foot.||2|ia|relu
题|tí|question, exercice|这个题我不会。|Je ne sais pas faire cet exercice.||2|ia|relu
跳舞|tiào wǔ|danser|她很喜欢跳舞。|Elle adore danser.||2|ia|relu
外国|wài guó|étranger (pays)|我有很多外国朋友。|J'ai beaucoup d'amis étrangers.||2|ia|relu
外面|wài miàn|dehors, à l'extérieur|外面有人找你。|Quelqu'un te demande dehors.||2|ia|relu
完|wán|finir|我吃完饭了。|J'ai fini de manger.||2|ia|relu
往|wǎng|vers, en direction de|往前走，就在右边。|Allez tout droit, c'est sur la droite.||2|ia|relu
网上|wǎng shang|sur internet|我常常在网上买东西。|J'achète souvent sur internet.||2|ia|relu
忘|wàng|oublier|我忘了他的名字。|J'ai oublié son nom.||2|ia|relu
为什么|wèi shén me|pourquoi|你为什么不高兴？|Pourquoi tu n'es pas content ?||2|ia|relu
希望|xī wàng|espérer ; espoir|我希望明天你能来。|J'espère que tu pourras venir demain.||2|ia|relu
洗|xǐ|laver|我在洗杯子。|Je lave les tasses.||2|ia|relu
下来|xià lái|descendre (vers celui qui parle)|你下来吧！|Descends !||2|ia|relu
下面|xià miàn|dessous, en dessous|你的书在桌子下面。|Ton livre est sous la table.||2|ia|relu
下去|xià qù|descendre (en s'éloignant)|我下去了。|Je descends.||2|ia|relu
小孩儿|xiǎo hái r|enfant|这个小孩儿很可爱。|Cet enfant est très mignon.||2|ia|relu
小时候|xiǎo shí hou|dans l'enfance|我小时候住在中国。|Dans mon enfance, j'habitais en Chine.||2|ia|relu
笑|xiào|rire, sourire|她笑得很高兴。|Elle rit de bon cœur.||2|ia|relu
姓|xìng|nom de famille ; s'appeler (de son nom)|您贵姓？|Quel est votre nom, s'il vous plaît ?||2|ia|relu
姓名|xìng míng|nom et prénom|请写一下你的姓名。|Écris ton nom et ton prénom, s'il te plaît.||2|ia|relu
颜色|yán sè|couleur|你喜欢什么颜色？|Quelle couleur aimes-tu ?||2|ia|relu
眼睛|yǎn jing|œil, yeux|她的眼睛很大。|Elle a de grands yeux.||2|ia|relu
药|yào|médicament|你吃药了吗？|Tu as pris ton médicament ?||2|ia|relu
药店|yào diàn|pharmacie|药店在饭馆旁边。|La pharmacie est à côté du restaurant.||2|ia|relu
已经|yǐ jīng|déjà|我已经吃饭了。|J'ai déjà mangé.||2|ia|relu
一起|yì qǐ|ensemble|我们一起去吧。|Allons-y ensemble.||2|ia|relu
意思|yì si|sens ; intérêt|你是什么意思？|Qu'est-ce que tu veux dire ?||2|ia|relu
阴|yīn|couvert, nuageux|今天是阴天。|Aujourd'hui, le ciel est couvert.||2|ia|relu
因为|yīn wèi|parce que|因为很晚了，所以我没出门。|Comme il était tard, je ne suis pas sortie.||2|ia|relu
游|yóu|nager|小鱼在水里游来游去。|Les petits poissons nagent dans l'eau.||2|ia|relu
游泳|yóu yǒng|nager, natation|天热的时候，我常常去游泳。|Quand il fait chaud, je vais souvent nager.||2|ia|relu
有意思|yǒu yì si|intéressant|学汉语很有意思。|Apprendre le chinois, c'est très intéressant.||2|ia|relu
有时|yǒu shí|parfois|我有时走路上班。|Parfois, je vais au travail à pied.||2|ia|relu
右|yòu|droite|往右走。|Allez à droite.||2|ia|relu
右边|yòu bian|à droite|右边的那个人是我哥哥。|La personne à droite, c'est mon grand frère.||2|ia|relu
鱼|yú|poisson|我很喜欢吃鱼。|J'aime beaucoup le poisson.||2|ia|relu
远|yuǎn|loin|我家离车站很远。|J'habite très loin de la gare.||2|ia|relu
运动|yùn dòng|sport ; faire du sport|你喜欢什么运动？|Quel sport aimes-tu ?||2|ia|relu
丈夫|zhàng fu|mari|她丈夫在医院工作。|Son mari travaille à l'hôpital.||2|ia|relu
这么|zhè me|si, tellement ; ainsi|你怎么来得这么晚？|Pourquoi arrives-tu si tard ?||2|ia|relu
这样|zhè yàng|ainsi, comme ceci|这个字要这样写。|Ce caractère s'écrit comme ça.||2|ia|relu
着|zhe|(particule : état qui dure)|门开着。|La porte est ouverte.||2|ia|relu
准备|zhǔn bèi|préparer|你准备好了吗？|Tu es prêt ?||2|ia|relu
走|zǒu|marcher ; partir|我们走吧。|Allons-y.||2|ia|relu
走路|zǒu lù|marcher, aller à pied|走路去书店要十分钟。|Il faut dix minutes à pied pour aller à la librairie.||2|ia|relu
足球|zú qiú|football|你喜欢看足球吗？|Tu aimes regarder le foot ?||2|ia|relu
最|zuì|le plus|你最喜欢什么水果？|Quel fruit préfères-tu ?||2|ia|relu
左|zuǒ|gauche|往左走就到了。|Tournez à gauche, vous y êtes.||2|ia|relu
左边|zuǒ bian|à gauche|左边的杯子是我的。|La tasse de gauche est à moi.||2|ia|relu
笔|bǐ|stylo, crayon|我的笔在哪儿？|Où est mon stylo ?||2|ia|relu
次|cì|fois|这个电影我看了两次。|J'ai vu ce film deux fois.||2|ia|relu
从|cóng|depuis, à partir de|他从中国来。|Il vient de Chine.||2|ia|relu
但|dàn|mais|这个很好，但太贵了。|C'est bien, mais trop cher.||2|ia|relu
等1|děng|attendre|我在车站等你。|Je t'attends à l'arrêt.||2|ia|relu
点2|diǎn|commander (un plat) ; cliquer|你想点什么菜？|Qu'est-ce que tu veux commander ?||2|ia|relu
间|jiān|(classificateur des pièces)|这间房间很大。|Cette chambre est grande.||2|ia|relu
就|jiù|tout de suite ; justement|你等我，我就来！|Attends-moi, j'arrive tout de suite !||2|ia|relu
绿色|lǜ sè|vert|我喜欢绿色。|J'aime le vert.||2|ia|relu
每|měi|chaque|我每天晚上十点睡觉。|Je me couche tous les soirs à dix heures.||2|ia|relu
面1|miàn|côté (après un mot de lieu : 上面, 外面)|杯子在桌子上面。|La tasse est sur la table.||2|ia|relu
让|ràng|laisser ; faire faire|妈妈让我去买菜。|Maman m'envoie acheter des légumes.||2|ia|relu
时|shí|moment, heure (où)|吃饭时，我不看电视。|Pendant le repas, je ne regarde pas la télé.||2|ia|relu
头|tóu|tête|他的头很大。|Il a une grosse tête.||2|ia|relu
正|zhèng|justement ; en train de|我正要给你打电话。|J'allais justement t'appeler.||2|ia|relu
周|zhōu|semaine|这周六你来我家吗？|Tu viens chez moi ce samedi ?||2|ia|relu
长1|cháng|long|这条路很长。|Cette route est longue.||2|ia|relu
得|de|(relie un verbe à sa description : 说得很好)|你汉语说得真好！|Tu parles vraiment bien chinois !||2|ia|relu
`

export type Word = {
  /** identifiant stable : le mot lui-même, suivi d'un numéro en cas d'homographes */
  id: string
  hanzi: string
  /** une syllabe pinyin (avec diacritiques) par caractère */
  syl: string[]
  fr: string
  ex: string
  exFr: string
  /** texte à faire lire par la synthèse vocale si différent de hanzi */
  tts?: string
  /** niveau HSK 3.0 ('1', '2', '3', '4'…), vide si le mot n'est plus au programme */
  level: string
  /** d'où viennent la traduction et l'exemple : cfdict, tatoeba:123, ia */
  sources: string[]
  status: Status
  lesson: number
}

export type Status = 'sourcé' | 'relu' | 'à relire' | 'douteux'
export const STATUSES: Status[] = ['sourcé', 'relu', 'à relire', 'douteux']

export type Lesson = { id: number; title: string; wordIds: string[] }

function parse() {
  const words: Word[] = []
  const lessons: Lesson[] = []
  let current: Lesson | null = null
  for (const rawLine of RAW.split('\n')) {
    const line = rawLine.trim()
    if (!line) continue
    if (line.startsWith('## ')) {
      current = { id: lessons.length, title: line.slice(3), wordIds: [] }
      lessons.push(current)
      continue
    }
    const [id, py, fr, ex, exFr, tts, level = '', sources = '', status = 'à relire'] = line.split('|')
    const hanzi = id.replace(/\d+$/, '')
    const syl = py.split(' ')
    if (syl.length !== [...hanzi].length && import.meta.env.DEV) {
      console.warn('Syllabes ≠ caractères pour', hanzi, py)
    }
    words.push({
      id,
      hanzi,
      syl,
      fr,
      ex,
      exFr,
      tts: tts || undefined,
      level,
      sources: sources ? sources.split(',') : [],
      status: status as Status,
      lesson: current!.id,
    })
    current!.wordIds.push(id)
  }
  return { words, lessons }
}

export const { words: WORDS, lessons: LESSONS } = parse()
export const WORD_BY_ID: Record<string, Word> = Object.fromEntries(WORDS.map((w) => [w.id, w]))

/** Tous les caractères distincts du vocabulaire (pour les données de tracé). */
export function allChars(): string[] {
  return [...new Set(WORDS.flatMap((w) => [...w.hanzi]))]
}
