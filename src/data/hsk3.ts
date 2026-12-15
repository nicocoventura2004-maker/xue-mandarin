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
阿姨|ā yí|tante ; madame (femme d'âge mûr)|阿姨，您好！请问洗手间在哪儿？|Bonjour madame ! Où sont les toilettes, s'il vous plaît ?||3|ia|à relire
叔叔|shū shu|oncle ; monsieur (homme d'âge mûr)|叔叔给了我一个很好看的礼物。|Mon oncle m'a offert un très joli cadeau.||3|ia|à relire
奶奶|nǎi nai|grand-mère (paternelle)|奶奶每天早上去公园锻炼身体。|Ma grand-mère va faire de l'exercice au parc tous les matins.||2|ia|à relire
爷爷|yé ye|grand-père (paternel)|爷爷年轻的时候是一名司机。|Quand il était jeune, mon grand-père était chauffeur.||2|ia|à relire
邻居|lín jū|voisin|我的邻居很热情，经常帮助我。|Mon voisin est très chaleureux, il m'aide souvent.||3|ia|à relire
同事|tóng shì|collègue|我和同事一起去吃午饭。|Je vais déjeuner avec mes collègues.||3|ia|à relire
经理|jīng lǐ|directeur, manager|经理正在开会，请您等一下。|Le directeur est en réunion, veuillez patienter un instant.||3|ia|à relire
客人|kè rén|invité ; client|今天晚上家里有客人。|Ce soir, nous avons des invités à la maison.||3|ia|à relire
司机|sī jī|chauffeur|出租车司机对这个城市很了解。|Le chauffeur de taxi connaît très bien cette ville.||3|ia|à relire
校长|xiào zhǎng|directeur d'école|校长在学校门口欢迎新同学。|Le directeur accueille les nouveaux élèves à l'entrée de l'école.||3|ia|à relire
别人|bié rén|les autres, autrui|不要总是关心别人怎么说。|Ne te soucie pas toujours de ce que disent les autres.||3|ia|à relire
自己|zì jǐ|soi-même|这件事你应该自己决定。|Tu devrais décider de cette affaire toi-même.||2|ia|à relire
爱人|ài ren|époux, épouse|她爱人是一名医生。|Son mari est médecin.||3|cfdict,ia|à relire
出生|chū shēng|naître|这是他出生的城市。|C'est la ville où il est né.||3|cfdict,tatoeba:782373|sourcé
大人|dà ren|adulte|你现在是大人了。|Tu es un adulte maintenant.||3|cfdict,tatoeba:471372|sourcé
夫妻|fū qī|mari et femme, couple|他们是一对很幸福的夫妻。|C'est un couple très heureux.||3|cfdict,ia|à relire
姐妹|jiě mèi|sœurs|我的两个姐妹都结婚了。|Mes deux sœurs sont mariées.||3|cfdict,tatoeba:346791|sourcé
老人|lǎo rén|personne âgée|她把她的座位让给了一个老人。|Elle a laissé sa place à une personne âgée.||3|cfdict,tatoeba:847867|sourcé
名人|míng rén|célébrité|他是我们城市的名人。|C'est une célébrité dans notre ville.||3|cfdict,ia|à relire
男人|nán rén|homme|这是我见过的最高的男人了。|C'est l'homme le plus grand que j'aie jamais vu.||3|cfdict,tatoeba:334404|sourcé
女人|nǚ rén|femme|我看见一个穿黑衣服的女人。|J'ai vu une femme habillée en noir.||3|cfdict,tatoeba:333954|sourcé
咱们|zán men|nous (toi et moi compris)|这里人太多了。咱们换个地方吧。|Il y a trop de monde ici. Allons ailleurs.||3|cfdict,tatoeba:775903|sourcé

## Corps et santé
鼻子|bí zi|nez|熊猫的鼻子是黑色的。|Le nez du panda est noir.||4|ia|à relire
耳朵|ěr duo|oreille|他的耳朵有点儿疼。|Il a un peu mal à l'oreille.||3|ia|à relire
脸|liǎn|visage|她笑的时候脸很红。|Quand elle rit, son visage devient tout rouge.||3|ia|à relire
口|kǒu|bouche ; (classificateur des membres d'une famille)|我家有四口人。|Nous sommes quatre dans ma famille.||1|ia|à relire
脚|jiǎo|pied|走了一天，我的脚很疼。|J'ai marché toute la journée, j'ai mal aux pieds.||3|ia|à relire
腿|tuǐ|jambe|他的腿很长，跑得很快。|Il a de longues jambes, il court très vite.||3|ia|à relire
头发|tóu fa|cheveux|你的头发真好看！|Tes cheveux sont vraiment beaux !||3|ia|à relire
个子|gè zi|taille (d'une personne)|弟弟的个子比我高。|Mon petit frère est plus grand que moi.||2|ia|à relire
矮|ǎi|petit (de taille), bas|我比哥哥矮一点儿。|Je suis un peu plus petit que mon grand frère.||3|ia|à relire
胖|pàng|gros|这只猫太胖了！|Ce chat est trop gros !||3|ia|à relire
瘦|shòu|mince, maigre|她最近瘦了很多。|Elle a beaucoup maigri ces derniers temps.||3|ia|à relire
健康|jiàn kāng|santé ; en bonne santé|多运动对健康很好。|Faire beaucoup de sport, c'est très bon pour la santé.||3|ia|à relire
感冒|gǎn mào|rhume ; s'enrhumer|我感冒了，今天不能去上班。|J'ai attrapé un rhume, je ne peux pas aller travailler aujourd'hui.||3|ia|à relire
发烧|fā shāo|avoir de la fièvre|孩子发烧了，要去医院。|L'enfant a de la fièvre, il faut aller à l'hôpital.||3|ia|à relire
疼|téng|avoir mal, douloureux|我头疼，想休息一下。|J'ai mal à la tête, je voudrais me reposer un peu.||2|ia|à relire
锻炼|duàn liàn|faire de l'exercice, s'entraîner|我每个周末都去锻炼身体。|Je fais du sport tous les week-ends.||3|ia|à relire
刷牙|shuā yá|se brosser les dents|睡觉以前要刷牙。|Il faut se brosser les dents avant de dormir.|||ia|à relire
洗澡|xǐ zǎo|se laver, prendre une douche|我习惯晚上洗澡。|J'ai l'habitude de me doucher le soir.||3|ia|à relire
病人|bìng rén|malade, patient|医生每天早上去看病人。|Le médecin passe voir les malades chaque matin.||3|cfdict,ia|à relire
出院|chū yuàn|sortir de l'hôpital|奶奶下个星期就能出院了。|Grand-mère pourra sortir de l'hôpital la semaine prochaine.||3|cfdict,ia|à relire
身高|shēn gāo|taille (d'une personne)|他的身高是一米八。|Il mesure un mètre quatre-vingts.||3|cfdict,ia|à relire
牙|yá|dent|我牙疼，要去看医生。|J'ai mal aux dents, je dois aller chez le médecin.||3|cfdict,ia|à relire
住院|zhù yuàn|être hospitalisé|他病得很重，住院了。|Il est très malade, il a été hospitalisé.||3|cfdict,ia|à relire
嘴|zuǐ|bouche|嘴里有东西的时候不准说话。|On ne parle pas la bouche pleine.||3|cfdict,tatoeba:335276|sourcé

## La maison
厨房|chú fáng|cuisine (pièce)|妈妈在厨房做饭。|Maman prépare à manger dans la cuisine.||4|ia|à relire
冰箱|bīng xiāng|réfrigérateur|冰箱里还有一些啤酒。|Il reste quelques bières dans le frigo.||3|ia|à relire
空调|kōng tiáo|climatisation|天气太热了，快开空调吧。|Il fait trop chaud, allume vite la clim.||3|ia|à relire
灯|dēng|lampe, lumière|离开房间的时候请关灯。|Éteignez la lumière en quittant la pièce, s'il vous plaît.||3|ia|à relire
洗手间|xǐ shǒu jiān|toilettes|请问，洗手间在几层？|Excusez-moi, les toilettes sont à quel étage ?||2|ia|à relire
楼|lóu|immeuble ; étage|我住在那个楼的六层。|J'habite au sixième étage de cet immeuble.||2|ia|à relire
层|céng|étage ; couche|我们的办公室在十二层。|Notre bureau est au douzième étage.||3|ia|à relire
电梯|diàn tī|ascenseur|电梯坏了，我们只能走上去。|L'ascenseur est en panne, on doit monter à pied.||3|ia|à relire
搬|bān|déménager ; transporter|我们下个月要搬到北京。|Le mois prochain, nous allons déménager à Pékin.||3|ia|à relire
打扫|dǎ sǎo|nettoyer, faire le ménage|周末我要打扫房间。|Ce week-end, je dois faire le ménage dans ma chambre.||3|ia|à relire
干净|gān jìng|propre|房间打扫得很干净。|La chambre a été très bien nettoyée.||3|ia|à relire
安静|ān jìng|calme, silencieux|图书馆里很安静。|Il fait très calme dans la bibliothèque.||3|ia|à relire
盘子|pán zi|assiette|桌子上有三个盘子。|Il y a trois assiettes sur la table.||3|ia|à relire
碗|wǎn|bol|我吃了两碗米饭。|J'ai mangé deux bols de riz.||3|ia|à relire
筷子|kuài zi|baguettes|你会用筷子吗？|Tu sais utiliser des baguettes ?||3|ia|à relire
瓶子|píng zi|bouteille|这个瓶子里是什么？|Qu'y a-t-il dans cette bouteille ?||3|ia|à relire
伞|sǎn|parapluie|外面下雨了，别忘了带伞。|Il pleut dehors, n'oublie pas de prendre un parapluie.||3|ia|à relire
照相机|zhào xiàng jī|appareil photo|我的照相机是新买的。|Mon appareil photo est tout neuf.|||ia|à relire
照片|zhào piàn|photo|这张照片是在黄河边上照的。|Cette photo a été prise au bord du fleuve Jaune.||3|ia|à relire
笔记本|bǐ jì běn|carnet ; ordinateur portable|我把笔记本忘在教室了。|J'ai oublié mon carnet dans la salle de classe.||3|ia|à relire
行李箱|xíng li xiāng|valise|你的行李箱太重了！|Ta valise est trop lourde !|||ia|à relire
信用卡|xìn yòng kǎ|carte de crédit|在这儿可以用信用卡吗？|Peut-on payer par carte de crédit ici ?||3|ia|à relire
护照|hù zhào|passeport|出国的时候一定要带护照。|Il faut absolument prendre son passeport pour aller à l'étranger.||3|ia|à relire
礼物|lǐ wù|cadeau|这是我送给你的生日礼物。|Voici le cadeau d'anniversaire que je t'offre.||3|ia|à relire
包|bāo|sac ; envelopper|我的包里有一本书。|Il y a un livre dans mon sac.||2|ia|à relire
搬家|bān jiā|déménager|我下个月要搬家了。|Je déménage le mois prochain.||3|cfdict,tatoeba:425566|sourcé
电|diàn|électricité|家里没有电了。|Il n'y a plus d'électricité à la maison.||3|cfdict,ia|à relire
房子|fáng zi|maison, logement|这是我年轻时候住的房子。|C'est la maison où j'habitais quand j'étais jeune.||3|cfdict,tatoeba:334790|sourcé
花园|huā yuán|jardin|我爸爸在花园里。|Mon père est dans le jardin.||3|cfdict,tatoeba:791652|sourcé
楼梯|lóu tī|escalier|他跑上了楼梯。|Il a monté l'escalier en courant.||3|cfdict,tatoeba:1323689|sourcé
扫|sǎo|balayer|他在门口扫地。|Il balaie devant la porte.||3|cfdict,ia|à relire
沙发|shā fā|canapé|这个沙发很舒服。|Ce canapé est très confortable.||3|cfdict,tatoeba:10054257|sourcé
刷|shuā|brosser|我的儿子在刷牙。|Mon fils se brosse les dents.||3|cfdict,tatoeba:7781467|sourcé
卫生间|wèi shēng jiān|toilettes, salle de bain|请问，卫生间在哪儿？|Excusez-moi, où sont les toilettes ?||3|cfdict,ia|à relire
屋子|wū zi|pièce ; maison|屋子的主人是谁？|À qui appartient cette maison ?||3|cfdict,tatoeba:335543|sourcé
洗衣机|xǐ yī jī|machine à laver|你把衣服从洗衣机里拿出来了吗？|As-tu sorti le linge de la machine à laver ?||3|cfdict,tatoeba:2300179|sourcé
箱子|xiāng zi|caisse, valise, boîte|这箱子是空的，里面什么也没有。|Cette caisse est vide, il n'y a rien dedans.||3|cfdict,tatoeba:332721|sourcé
牙刷|yá shuā|brosse à dents|我忘了带牙刷。|J'ai oublié d'apporter ma brosse à dents.||3|cfdict,ia|à relire

## En ville
城市|chéng shì|ville|上海是一个很大的城市。|Shanghai est une très grande ville.||3|ia|à relire
街道|jiē dào|rue|这条街道很干净。|Cette rue est très propre.||4|ia|à relire
地方|dì fang|endroit, lieu|这个地方的环境很好。|Le cadre de cet endroit est très agréable.||3|ia|à relire
附近|fù jìn|à proximité, environs|这附近有银行吗？|Y a-t-il une banque près d'ici ?||3|ia|à relire
超市|chāo shì|supermarché|我去超市买点儿水果。|Je vais au supermarché acheter des fruits.||1|ia|à relire
银行|yín háng|banque|银行几点关门？|À quelle heure ferme la banque ?||3|ia|à relire
宾馆|bīn guǎn|hôtel|我们住的宾馆离车站很近。|L'hôtel où nous logeons est tout près de la gare.||3|ia|à relire
图书馆|tú shū guǎn|bibliothèque|我经常去图书馆复习。|Je vais souvent réviser à la bibliothèque.||3|ia|à relire
办公室|bàn gōng shì|bureau (pièce)|王经理在办公室吗？|Le directeur Wang est-il dans son bureau ?||3|ia|à relire
公园|gōng yuán|parc|公园里有很多花和树。|Il y a beaucoup de fleurs et d'arbres dans le parc.||3|ia|à relire
地铁|dì tiě|métro|坐地铁去机场很方便。|C'est très pratique d'aller à l'aéroport en métro.||2|ia|à relire
地图|dì tú|carte (géographique)|我们看一下地图吧。|Regardons un peu la carte.||3|ia|à relire
站|zhàn|station, arrêt ; se tenir debout|下一站是北京大学。|Le prochain arrêt est l'Université de Pékin.||3|ia|à relire
船|chuán|bateau|我们坐船去那个小岛。|On prend le bateau pour aller sur cette petite île.||3|ia|à relire
辆|liàng|(classificateur des véhicules)|门口停着一辆红色的车。|Une voiture rouge est garée devant la porte.||3|ia|à relire
骑|qí|monter (à vélo, à cheval)|我每天骑自行车上班。|Je vais au travail à vélo tous les jours.||3|ia|à relire
起飞|qǐ fēi|décoller|飞机马上就要起飞了。|L'avion va bientôt décoller.||3|ia|à relire
方便|fāng biàn|pratique, commode|住在这儿买东西很方便。|Habiter ici, c'est très pratique pour faire les courses.||3|ia|à relire
东|dōng|est|太阳从东边出来。|Le soleil se lève à l'est.||3|ia|à relire
西|xī|ouest|图书馆在学校的西边。|La bibliothèque est du côté ouest de l'école.||3|ia|à relire
南|nán|sud|我是南方人，不习惯北方的冬天。|Je viens du sud, je ne suis pas habitué aux hivers du nord.||3|ia|à relire
北方|běi fāng|nord, le Nord|北方的冬天很冷。|L'hiver est très froid dans le Nord.||3|ia|à relire
中间|zhōng jiān|milieu, entre|银行在超市和宾馆中间。|La banque est entre le supermarché et l'hôtel.||3|ia|à relire
向|xiàng|vers, en direction de|一直向前走，就到了。|Continue tout droit, tu y seras.||3|ia|à relire
经过|jīng guò|passer par|我每天都经过这个公园。|Je passe par ce parc tous les jours.||3|ia|à relire
离开|lí kāi|quitter, partir|他昨天离开了北京。|Il a quitté Pékin hier.||3|ia|à relire
国家|guó jiā|pays|你去过几个国家？|Combien de pays as-tu visités ?||3|ia|à relire
世界|shì jiè|monde|世界上有很多有意思的地方。|Il y a beaucoup d'endroits intéressants dans le monde.||3|ia|à relire
黄河|Huáng hé|le fleuve Jaune|黄河是中国第二长的河。|Le fleuve Jaune est le deuxième plus long fleuve de Chine.|||ia|à relire
环境|huán jìng|environnement, cadre|这个公园的环境很安静。|Le cadre de ce parc est très calme.||3|ia|à relire
北|běi|nord|风从北边来。|Le vent souffle du nord.||3|cfdict,tatoeba:2456086|sourcé
出发|chū fā|partir, se mettre en route|他明天出发去中国。|Il part pour la Chine demain.||3|cfdict,tatoeba:363883|sourcé
地点|dì diǎn|lieu, endroit (d'un rendez-vous, d'un événement)|请告诉我见面的时间和地点。|Dis-moi l'heure et le lieu du rendez-vous, s'il te plaît.||3|cfdict,ia|à relire
东北|dōng běi|nord-est|他是从东北来的。|Il vient du nord-est.||3|cfdict,ia|à relire
东方|dōng fāng|est ; l'Orient|太阳从东方出来。|Le soleil se lève à l'est.||3|cfdict,ia|à relire
东南|dōng nán|sud-est|我们的学校在城市的东南。|Notre école est au sud-est de la ville.||3|cfdict,ia|à relire
方向|fāng xiàng|direction|哪个方向是北？|Dans quelle direction est le nord ?||3|cfdict,tatoeba:392201|sourcé
高铁|gāo tiě|train à grande vitesse|坐高铁去上海只要五个小时。|En train à grande vitesse, il ne faut que cinq heures pour aller à Shanghai.||3|cfdict,ia|à relire
红绿灯|hóng lǜ dēng|feu de circulation|过马路的时候要看红绿灯。|Quand on traverse la rue, il faut regarder le feu.||3|cfdict,ia|à relire
检票|jiǎn piào|contrôler les billets|上车前要先检票。|Avant de monter dans le train, il faut faire contrôler son billet.||3|ia|à relire
街|jiē|rue|街上有几百辆车。|Il y avait des centaines de voitures dans la rue.||3|cfdict,tatoeba:429169|sourcé
路边|lù biān|bord de la route|他把车停在路边。|Il a garé la voiture au bord de la route.||3|cfdict,ia|à relire
路口|lù kǒu|carrefour|在十字路口右转。|Tourne à droite au carrefour.||3|cfdict,tatoeba:389828|sourcé
马路|mǎ lù|rue, route|我看见他穿过了马路。|Je l'ai vu traverser la rue.||3|cfdict,tatoeba:405046|sourcé
南方|nán fāng|le sud|南方的冬天不太冷。|Dans le sud, l'hiver n'est pas très froid.||3|cfdict,ia|à relire
汽车|qì chē|voiture|他买不起汽车，更不要说买房子了。|Il n'a pas les moyens d'acheter une voiture, encore moins une maison.||3|cfdict,tatoeba:333902|sourcé
市|shì|ville ; marché|他在市中心工作。|Il travaille dans le centre-ville.||3|cfdict,ia|à relire
外地|wài dì|ailleurs, une autre région|我在外地生活了很久。|J'ai longtemps vécu dans une autre région.||3|cfdict,tatoeba:9518534|sourcé
晚点|wǎn diǎn|être en retard (train, avion)|对不起，火车晚点了。|Désolé, le train était en retard.||3|cfdict,tatoeba:750140|sourcé
西北|xī běi|nord-ouest|这个城市在中国的西北。|Cette ville se trouve dans le nord-ouest de la Chine.||3|cfdict,ia|à relire
西方|xī fāng|ouest ; l'Occident|很多西方人喜欢中国菜。|Beaucoup d'Occidentaux aiment la cuisine chinoise.||3|cfdict,ia|à relire
西南|xī nán|sud-ouest|我的老家在中国西南。|Ma région d'origine est dans le sud-ouest de la Chine.||3|cfdict,ia|à relire
小区|xiǎo qū|résidence, quartier d'habitation|他不住在我的小区。|Il n'habite pas dans ma résidence.||3|cfdict,tatoeba:408271|sourcé
行李|xíng li|bagages|哪个是你的行李？|Laquelle est ta valise ?||3|cfdict,tatoeba:389811|sourcé
游客|yóu kè|touriste|夏天这里有很多游客。|L'été, il y a beaucoup de touristes ici.||3|cfdict,ia|à relire
园|yuán|jardin, parc (dans 公园, 动物园…)|动物园和公园都在这条路上。|Le zoo et le parc sont tous les deux sur cette route.||3|cfdict,ia|à relire
自行车|zì xíng chē|vélo|我有一辆红色的自行车。|J'ai un vélo rouge.||3|cfdict,tatoeba:6451981|sourcé

## École et études
班|bān|classe ; équipe|我们班有二十个学生。|Il y a vingt élèves dans notre classe.||2|ia|à relire
年级|nián jí|année (scolaire), niveau|我妹妹上三年级。|Ma petite sœur est en troisième année.||3|ia|à relire
黑板|hēi bǎn|tableau noir|老师在黑板上写字。|Le professeur écrit au tableau.||3|ia|à relire
成绩|chéng jì|résultats, notes|他这次考试成绩很好。|Il a eu de très bons résultats à cet examen.||3|ia|à relire
数学|shù xué|mathématiques|数学对我来说太难了。|Les maths, c'est trop difficile pour moi.||3|ia|à relire
历史|lì shǐ|histoire (discipline)|我对中国历史很感兴趣。|Je m'intéresse beaucoup à l'histoire de la Chine.||3|ia|à relire
文化|wén huà|culture|学习语言也要了解文化。|Apprendre une langue, c'est aussi comprendre sa culture.||3|ia|à relire
体育|tǐ yù|sport, éducation physique|我最喜欢上体育课。|Ce que je préfère, c'est le cours de sport.||3|ia|à relire
中文|Zhōng wén|chinois (langue)|你的中文说得越来越好了！|Ton chinois est de mieux en mieux !||1|ia|à relire
词典|cí diǎn|dictionnaire|这个词我不认识，查一下词典吧。|Je ne connais pas ce mot, cherchons dans le dictionnaire.||3|ia|à relire
句子|jù zi|phrase|请用这个词说一个句子。|Fais une phrase avec ce mot, s'il te plaît.||3|ia|à relire
复习|fù xí|réviser|明天考试，今天晚上要复习。|J'ai un examen demain, je dois réviser ce soir.||3|ia|à relire
练习|liàn xí|exercice ; s'exercer|每天练习十分钟就很有用。|S'exercer dix minutes par jour, c'est déjà très utile.||3|ia|à relire
作业|zuò yè|devoirs|你做完作业了吗？|Tu as fini tes devoirs ?||3|ia|à relire
教|jiāo|enseigner|她教我们写汉字。|Elle nous apprend à écrire les caractères chinois.|交|2|ia|à relire
讲|jiǎng|expliquer, raconter|老师讲得很清楚。|Le professeur explique très clairement.||3|ia|à relire
回答|huí dá|répondre ; réponse|请回答我的问题。|Réponds à ma question, s'il te plaît.||3|ia|à relire
留学|liú xué|étudier à l'étranger|明年我想去中国留学。|L'année prochaine, je voudrais aller étudier en Chine.||3|ia|à relire
水平|shuǐ píng|niveau|我的中文水平还不太高。|Mon niveau de chinois n'est pas encore très élevé.||3|ia|à relire
提高|tí gāo|améliorer, élever|多听多说可以提高口语水平。|Écouter et parler beaucoup permet d'améliorer son oral.||3|ia|à relire
努力|nǔ lì|faire des efforts ; travailleur|只要努力，就一定能学好。|Si on fait des efforts, on y arrivera forcément.||3|ia|à relire
认真|rèn zhēn|sérieux, consciencieux|他学习非常认真。|Il étudie très sérieusement.||3|ia|à relire
聪明|cōng ming|intelligent|这个孩子又聪明又可爱。|Cet enfant est à la fois intelligent et mignon.||3|ia|à relire
明白|míng bai|comprendre ; clair|你明白我的意思吗？|Tu comprends ce que je veux dire ?||3|ia|à relire
了解|liǎo jiě|connaître, comprendre (en profondeur)|我想多了解一下中国文化。|Je voudrais mieux connaître la culture chinoise.||3|ia|à relire
记得|jì de|se souvenir de|你还记得我们第一次见面吗？|Tu te souviens encore de notre première rencontre ?||2|ia|à relire
忘记|wàng jì|oublier|我忘记带护照了！|J'ai oublié de prendre mon passeport !||3|ia|à relire
故事|gù shi|histoire, conte|奶奶给我讲了一个故事。|Grand-mère m'a raconté une histoire.||3|ia|à relire
新闻|xīn wén|actualités, informations|爸爸每天晚上看新闻。|Papa regarde les informations tous les soirs.||3|ia|à relire
节目|jié mù|programme, émission|这个电视节目很有意思。|Cette émission de télé est très intéressante.||3|ia|à relire
音乐|yīn yuè|musique|你喜欢听什么音乐？|Quel genre de musique aimes-tu écouter ?||3|ia|à relire
游戏|yóu xì|jeu|孩子们在玩游戏。|Les enfants sont en train de jouer.||3|ia|à relire
电子邮件|diàn zǐ yóu jiàn|e-mail|我给你发了一封电子邮件。|Je t'ai envoyé un e-mail.|||ia|à relire
上网|shàng wǎng|aller sur Internet|我每天上网看新闻。|Je vais sur Internet tous les jours pour lire l'actualité.||2|ia|à relire
会议|huì yì|réunion, conférence|会议三点开始。|La réunion commence à trois heures.||3|ia|à relire
爱好|ài hào|loisir, passe-temps|你有什么爱好？|Quels sont tes loisirs ?||2|ia|à relire
班级|bān jí|classe (groupe d'élèves)|我们班级有三十个学生。|Notre classe compte trente élèves.||3|cfdict,ia|à relire
笔记|bǐ jì|notes (prises en cours)|上课的时候，他认真地记笔记。|En cours, il prend des notes avec sérieux.||3|cfdict,ia|à relire
查|chá|chercher, vérifier|在你的词典查一查这个词。|Cherche ce mot dans ton dictionnaire.||3|cfdict,tatoeba:399270|sourcé
初中|chū zhōng|collège|我弟弟今年上初中了。|Mon petit frère entre au collège cette année.||3|cfdict,ia|à relire
对话|duì huà|dialogue ; dialoguer|我们来练习这个对话吧。|Entraînons-nous sur ce dialogue.||3|cfdict,ia|à relire
放假|fàng jià|être en vacances|一个月后，我就放假了。|Dans un mois, je serai en vacances.||3|cfdict,tatoeba:799238|sourcé
放学|fàng xué|sortir de l'école (fin des cours)|放学后，我经常踢足球。|Après les cours, je joue souvent au football.||3|cfdict,tatoeba:452618|sourcé
假期|jià qī|vacances, congé|现在假期结束了。|Les vacances sont finies maintenant.||3|cfdict,tatoeba:502747|sourcé
课本|kè běn|manuel scolaire|这本课本很好。|Ce manuel est très bien.||3|cfdict,tatoeba:475474|sourcé
课文|kè wén|texte (d'une leçon)|请大家读一下第三课的课文。|Lisez tous le texte de la leçon 3, s'il vous plaît.||3|cfdict,ia|à relire
留学生|liú xué shēng|étudiant étranger|我们学校有很多留学生。|Il y a beaucoup d'étudiants étrangers dans notre école.||3|cfdict,ia|à relire
男生|nán shēng|garçon, élève (garçon)|他比其他男生高。|Il est plus grand que les autres garçons.||3|cfdict,tatoeba:783032|sourcé
女生|nǚ shēng|fille, élève (fille)|那个漂亮女生是我妹妹。|Cette jolie fille, c'est ma petite sœur.||3|cfdict,tatoeba:465927|sourcé
铅笔|qiān bǐ|crayon|你身上有铅笔吗？|Tu as un crayon sur toi ?||3|cfdict,tatoeba:389824|sourcé
室|shì|salle, pièce|我们的教室在二楼。|Notre salle de classe est au premier étage.||3|cfdict,ia|à relire
外语|wài yǔ|langue étrangère|学一门外语是很难的。|Apprendre une langue étrangère, c'est difficile.||3|cfdict,tatoeba:613887|sourcé
校园|xiào yuán|campus, cour de l'école|我们的校园很大，也很漂亮。|Notre campus est grand et très beau.||3|cfdict,ia|à relire
学期|xué qī|semestre|这个学期我们有两次考试。|Ce semestre, nous avons deux examens.||3|cfdict,tatoeba:1416248|sourcé
语言|yǔ yán|langue (langage)|中文是有四声的语言。|Le chinois est une langue à quatre tons.||3|cfdict,tatoeba:3667683|sourcé
纸|zhǐ|papier|请给我一张能写字的纸。|Donne-moi une feuille pour écrire, s'il te plaît.||3|cfdict,tatoeba:1325036|sourcé
字典|zì diǎn|dictionnaire (de caractères)|我能用一下你的字典吗？|Je peux utiliser ton dictionnaire ?||3|cfdict,tatoeba:333296|sourcé

## Nature et saisons
春|chūn|printemps|春天来了，花都开了。|Le printemps est arrivé, toutes les fleurs sont écloses.|||ia|à relire
夏|xià|été|北京的夏天很热。|L'été à Pékin est très chaud.|||ia|à relire
秋|qiū|automne|秋天是我最喜欢的季节。|L'automne est ma saison préférée.|||ia|à relire
冬|dōng|hiver|冬天的时候，这里经常下雪。|En hiver, il neige souvent ici.|||ia|à relire
季节|jì jié|saison|一年有四个季节。|Il y a quatre saisons dans une année.||3|ia|à relire
刮风|guā fēng|faire du vent|今天刮风了，多穿点儿衣服。|Il y a du vent aujourd'hui, couvre-toi bien.|||ia|à relire
太阳|tài yáng|soleil|今天太阳很大。|Le soleil tape fort aujourd'hui.||3|ia|à relire
月亮|yuè liang|lune|今天晚上的月亮又大又圆。|Ce soir, la lune est grande et ronde.||3|ia|à relire
云|yún|nuage|天上一朵云也没有。|Il n'y a pas un seul nuage dans le ciel.||4|ia|à relire
草|cǎo|herbe|请不要在草上走。|Merci de ne pas marcher sur l'herbe.||3|ia|à relire
树|shù|arbre|学校里有很多高高的树。|Il y a beaucoup de grands arbres dans l'école.||3|ia|à relire
花|huā|fleur ; dépenser|这些花真漂亮！我花了一百块。|Ces fleurs sont vraiment belles ! J'ai dépensé cent yuans.||2|ia|à relire
鸟|niǎo|oiseau|树上有一只小鸟。|Il y a un petit oiseau dans l'arbre.||2|ia|à relire
马|mǎ|cheval|你骑过马吗？|Tu es déjà monté à cheval ?||3|ia|à relire
熊猫|xióng māo|panda|熊猫非常可爱。|Les pandas sont très mignons.|||ia|à relire
动物|dòng wù|animal|你最喜欢什么动物？|Quel est ton animal préféré ?||3|ia|à relire
爬山|pá shān|faire de la randonnée en montagne|周末我们一起去爬山吧！|Allons faire une randonnée ensemble ce week-end !|||ia|à relire
冰|bīng|glace (eau gelée)|下周可能会结冰。|Il se peut qu'il gèle la semaine prochaine.||3|cfdict,tatoeba:501377|sourcé
草地|cǎo dì|pelouse, prairie|我们坐在草地上吧。|Asseyons-nous sur l'herbe.||3|cfdict,tatoeba:796652|sourcé
春天|chūn tiān|printemps|春天就要来了。|Le printemps est bientôt là.||3|cfdict,tatoeba:343938|sourcé
大熊猫|dà xióng māo|panda géant|大熊猫很喜欢吃竹子。|Le panda géant adore manger du bambou.||3|cfdict,ia|à relire
地2|dì|sol, terre|书掉在地上了。|Le livre est tombé par terre.|第|3|cfdict,ia|à relire
冬天|dōng tiān|hiver|冬天是我最喜欢的季节。|L'hiver est ma saison préférée.||3|cfdict,tatoeba:414622|sourcé
风|fēng|vent|昨天一点风也没有。|Il n'y avait pas du tout de vent hier.||3|cfdict,tatoeba:12420144|sourcé
刮|guā|souffler (vent) ; raser|今天刮冷风。|Aujourd'hui, le vent est froid.||3|cfdict,tatoeba:332571|sourcé
海|hǎi|mer|和海比起来，我更喜欢山。|Je préfère la montagne à la mer.||3|cfdict,tatoeba:344211|sourcé
河|hé|rivière, fleuve|一些孩子在河里游泳。|Quelques enfants se baignent dans la rivière.||3|cfdict,tatoeba:347072|sourcé
季|jì|saison|现在是雨季，常常下雨。|C'est la saison des pluies, il pleut souvent.||3|cfdict,ia|à relire
开花|kāi huā|fleurir|过两三天就要开花了。|Ça va fleurir dans deux ou trois jours.||3|cfdict,tatoeba:804893|sourcé
牛|niú|vache, bœuf|草地上有几头牛。|Il y a quelques vaches dans le pré.||3|cfdict,ia|à relire
秋天|qiū tiān|automne|现在是秋天。|C'est l'automne maintenant.||3|cfdict,tatoeba:503753|sourcé
山|shān|montagne|我弟弟很喜欢拍山的照片。|Mon petit frère adore prendre des photos de montagnes.||3|cfdict,tatoeba:334390|sourcé
四季|sì jì|les quatre saisons|一年四季，我最喜欢夏天，你呢？|Des quatre saisons, c'est l'été que je préfère. Et toi ?||3|cfdict,tatoeba:2301853|sourcé
夏天|xià tiān|été|今年夏天我要出国。|Cet été, je pars à l'étranger.||3|cfdict,tatoeba:472853|sourcé
羊|yáng|mouton, chèvre|我们有两只羊。|Nous avons deux moutons.||3|cfdict,tatoeba:942068|sourcé

## Repas et vêtements
菜单|cài dān|menu|服务员，请给我们菜单。|Serveur, le menu s'il vous plaît.||3|ia|à relire
蛋糕|dàn gāo|gâteau|生日蛋糕是妈妈做的。|C'est maman qui a fait le gâteau d'anniversaire.||3|ia|à relire
面包|miàn bāo|pain|我早饭只吃了一个面包。|Au petit-déjeuner, j'ai juste mangé un petit pain.||1|ia|à relire
香蕉|xiāng jiāo|banane|香蕉多少钱一斤？|Combien coûte la livre de bananes ?||3|ia|à relire
啤酒|pí jiǔ|bière|天气热的时候，喝啤酒很舒服。|Quand il fait chaud, boire une bière fait du bien.||3|ia|à relire
饮料|yǐn liào|boisson|你想喝什么饮料？|Qu'est-ce que tu veux boire ?||3|ia|à relire
新鲜|xīn xiān|frais|这些水果很新鲜。|Ces fruits sont très frais.||3|ia|à relire
甜|tián|sucré|这个蛋糕太甜了。|Ce gâteau est trop sucré.||3|ia|à relire
饿|è|avoir faim|我饿了，我们去吃饭吧。|J'ai faim, allons manger.||3|ia|à relire
渴|kě|avoir soif|我渴了，有水吗？|J'ai soif, il y a de l'eau ?||3|ia|à relire
饱|bǎo|rassasié|我吃饱了，谢谢！|J'ai bien mangé, merci !||3|ia|à relire
衬衫|chèn shān|chemise|这件白衬衫是新买的。|Cette chemise blanche vient d'être achetée.||3|ia|à relire
裤子|kù zi|pantalon|这条裤子有点儿短。|Ce pantalon est un peu court.||2|ia|à relire
裙子|qún zi|jupe, robe|你穿这条裙子真漂亮！|Tu es vraiment belle dans cette robe !||3|ia|à relire
帽子|mào zi|chapeau, bonnet|冬天出门要戴帽子。|En hiver, il faut porter un bonnet pour sortir.||4|ia|à relire
皮鞋|pí xié|chaussures en cuir|这双皮鞋多少钱？|Combien coûte cette paire de chaussures en cuir ?||4|ia|à relire
双|shuāng|paire (classificateur)|我买了一双筷子。|J'ai acheté une paire de baguettes.||3|ia|à relire
蓝|lán|bleu|今天的天特别蓝。|Le ciel est particulièrement bleu aujourd'hui.||3|ia|à relire
绿|lǜ|vert|春天，树都绿了。|Au printemps, les arbres reverdissent.|||ia|à relire
公斤|gōng jīn|kilogramme|我这个月瘦了两公斤。|J'ai perdu deux kilos ce mois-ci.||3|ia|à relire
元|yuán|yuan (unité monétaire)|这本书三十五元。|Ce livre coûte trente-cinq yuans.||1|ia|à relire
角|jiǎo|jiao (0,1 yuan) ; angle, coin|一块钱是十角。|Un yuan vaut dix jiao.|脚|3|ia|à relire
万|wàn|dix mille|这个城市有八百万人。|Cette ville compte huit millions d'habitants.||2|ia|à relire
米|mǐ|mètre ; riz|我家离地铁站只有五百米。|Ma maison n'est qu'à cinq cents mètres du métro.||3|ia|à relire
冰激凌|bīng jī líng|glace (dessert)|给我留点冰激凌。|Garde-moi un peu de glace.||3|cfdict,tatoeba:1662245|sourcé
尝|cháng|goûter|你尝过那么好喝的汤吗？|As-tu déjà goûté une aussi bonne soupe ?||3|cfdict,tatoeba:799208|sourcé
大小|dà xiǎo|taille, dimension|这双鞋大小正合适。|Cette paire de chaussures est juste à la bonne taille.||3|cfdict,ia|à relire
大衣|dà yī|manteau|她穿了一件蓝色大衣。|Elle portait un manteau bleu.||3|cfdict,tatoeba:423409|sourcé
短裤|duǎn kù|short|夏天我常常穿短裤。|L'été, je porte souvent un short.||3|cfdict,ia|à relire
方便面|fāng biàn miàn|nouilles instantanées|没时间做饭，我就吃方便面。|Quand je n'ai pas le temps de cuisiner, je mange des nouilles instantanées.||3|cfdict,ia|à relire
鸡|jī|poule, poulet|她买了一只鸡。|Elle a acheté un poulet.||3|cfdict,tatoeba:1325058|sourcé
酒|jiǔ|alcool, vin|我不知道他喝那么多酒。|Je ne savais pas qu'il buvait autant d'alcool.||3|cfdict,tatoeba:405195|sourcé
矿泉水|kuàng quán shuǐ|eau minérale|我要一瓶矿泉水。|Je voudrais une bouteille d'eau minérale.||3|cfdict,ia|à relire
请客|qǐng kè|inviter (payer pour les autres)|今天我来请客。|Aujourd'hui, c'est moi qui invite.||3|cfdict,tatoeba:420290|sourcé
上衣|shàng yī|haut, veste|他穿着一件蓝色上衣。|Il portait une veste bleue.||3|cfdict,tatoeba:349937|sourcé
勺子|sháo zi|cuillère|把勺子给我。|Donne-moi la cuillère.||3|cfdict,tatoeba:430661|sourcé
糖|táng|sucre ; bonbon|咖啡里糖太多了。|Il y a trop de sucre dans le café.||3|cfdict,tatoeba:843479|sourcé
外卖|wài mài|plat à emporter, livraison de repas|今天不想做饭，我们叫外卖吧。|Je n'ai pas envie de cuisiner aujourd'hui, commandons à manger.||3|cfdict,ia|à relire
西瓜|xī guā|pastèque|咱们吃个西瓜吧！|Mangeons une pastèque !||3|cfdict,tatoeba:421379|sourcé
鞋|xié|chaussure|我的鞋太小了，我需要新的。|Mes chaussures sont trop petites, il m'en faut des neuves.||3|cfdict,tatoeba:408482|sourcé
雨衣|yǔ yī|imperméable|你最好穿一件雨衣。|Tu ferais mieux de mettre un imperméable.||3|cfdict,tatoeba:469272|sourcé

## Émotions
害怕|hài pà|avoir peur|别害怕，我在这儿。|N'aie pas peur, je suis là.||3|ia|à relire
担心|dān xīn|s'inquiéter|别担心，我会小心的。|Ne t'inquiète pas, je ferai attention.||3|ia|à relire
着急|zháo jí|être pressé, s'inquiéter|别着急，我们还有时间。|Pas de panique, on a encore le temps.||3|ia|à relire
放心|fàng xīn|être rassuré, avoir l'esprit tranquille|你放心吧，我会照顾好自己。|Sois tranquille, je prendrai bien soin de moi.||3|ia|à relire
生气|shēng qì|se fâcher, être en colère|你为什么生气了？|Pourquoi t'es-tu fâché ?||3|ia|à relire
难过|nán guò|triste, affligé|听到这个消息，我很难过。|J'ai été très triste d'apprendre cette nouvelle.||3|ia|à relire
哭|kū|pleurer|孩子找不到妈妈，哭了。|L'enfant ne trouvait plus sa mère et s'est mis à pleurer.||3|ia|à relire
满意|mǎn yì|satisfait|你对这个成绩满意吗？|Es-tu satisfait de ce résultat ?||3|ia|à relire
愿意|yuàn yì|vouloir bien, être disposé à|你愿意和我一起去吗？|Veux-tu bien venir avec moi ?||3|ia|à relire
热情|rè qíng|chaleureux, enthousiaste|这里的人都很热情。|Les gens d'ici sont très chaleureux.||3|ia|à relire
关心|guān xīn|se soucier de, prendre soin de|谢谢你的关心！|Merci de ta sollicitude !||3|ia|à relire
感兴趣|gǎn xìng qù|s'intéresser à|我对音乐很感兴趣。|Je m'intéresse beaucoup à la musique.||3|ia|à relire
相信|xiāng xìn|croire, avoir confiance|我相信你一定能做好。|Je crois que tu vas forcément y arriver.||3|ia|à relire
可爱|kě ài|mignon, adorable|这只小狗真可爱！|Ce petit chien est vraiment mignon !||3|ia|à relire
舒服|shū fu|confortable, se sentir bien|我今天有点儿不舒服。|Je ne me sens pas très bien aujourd'hui.||2|ia|à relire
奇怪|qí guài|bizarre, étrange|真奇怪，他怎么还没来？|C'est bizarre, pourquoi n'est-il pas encore arrivé ?||3|ia|à relire
习惯|xí guàn|habitude ; s'habituer|你习惯这里的生活了吗？|Tu t'es habitué à la vie ici ?||3|ia|à relire
感到|gǎn dào|ressentir, se sentir|我说中文的时候，开始感到自在了。|Je commence à me sentir à l'aise quand je parle chinois.||3|cfdict,tatoeba:630656|sourcé
急|jí|pressé ; urgent ; s'inquiéter|慢慢来，没那么急。|Prends ton temps, ce n'est pas si urgent.||3|cfdict,tatoeba:334399|sourcé
开心|kāi xīn|content, joyeux|你今天看上去很开心。|Tu as l'air content aujourd'hui.||3|cfdict,tatoeba:844114|sourcé
怕|pà|avoir peur de|一开始我还真的有点怕。|Au début, j'avais vraiment un peu peur.||3|cfdict,tatoeba:398341|sourcé
喜爱|xǐ ài|aimer, apprécier|他小时候喜爱游泳。|Petit, il aimait nager.||3|cfdict,tatoeba:11294955|sourcé
心里|xīn lǐ|dans le cœur, au fond de soi|我把心里话说出来了。|J'ai dit ce que j'avais sur le cœur.||3|cfdict,tatoeba:900803|sourcé
兴趣|xìng qù|intérêt (pour quelque chose)|一是很忙，二是没有兴趣。|D'abord je suis occupé, ensuite ça ne m'intéresse pas.||3|cfdict,tatoeba:347120|sourcé

## Verbes du quotidien
把|bǎ|(particule : place l'objet avant le verbe)|请把门关上。|Ferme la porte, s'il te plaît.||3|ia|à relire
被|bèi|(marque du passif) par|我的自行车被人骑走了。|Mon vélo a été pris par quelqu'un.||3|ia|à relire
帮忙|bāng máng|aider, rendre service|你能帮我一个忙吗？|Tu peux me rendre un service ?||2|ia|à relire
参加|cān jiā|participer à|我参加了学校的比赛。|J'ai participé à la compétition de l'école.||3|ia|à relire
比赛|bǐ sài|compétition, match|明天有一场足球比赛。|Il y a un match de foot demain.||3|ia|à relire
打算|dǎ suàn|prévoir de, compter faire|你周末打算做什么？|Qu'est-ce que tu comptes faire ce week-end ?||3|ia|à relire
带|dài|apporter, emmener|出门的时候带上伞。|Prends un parapluie en sortant.||3|ia|à relire
发|fā|envoyer|到了以后给我发个短信。|Envoie-moi un message quand tu seras arrivé.||3|ia|à relire
发现|fā xiàn|découvrir, remarquer|我发现他今天不太高兴。|J'ai remarqué qu'il n'était pas très content aujourd'hui.||3|ia|à relire
放|fàng|mettre, poser|你把书放在哪儿了？|Où as-tu mis le livre ?||3|ia|à relire
关|guān|fermer, éteindre|出门的时候别忘了关空调。|N'oublie pas d'éteindre la clim en sortant.||3|ia|à relire
换|huàn|changer, échanger|我想换一件大一点儿的。|Je voudrais l'échanger contre une taille un peu plus grande.||3|ia|à relire
还|huán|rendre|我明天把书还给你。|Je te rendrai le livre demain.|环|3|ia|à relire
借|jiè|emprunter, prêter|我可以借你的词典吗？|Je peux emprunter ton dictionnaire ?||3|ia|à relire
接|jiē|aller chercher (qqn) ; recevoir|下午我去机场接朋友。|Cet après-midi, je vais chercher un ami à l'aéroport.||3|ia|à relire
见面|jiàn miàn|se voir, se rencontrer|我们明天在哪儿见面？|Où est-ce qu'on se voit demain ?||3|ia|à relire
检查|jiǎn chá|vérifier, examiner|请再检查一下作业。|Vérifie encore une fois tes devoirs, s'il te plaît.||3|ia|à relire
解决|jiě jué|résoudre|这个问题很容易解决。|Ce problème est très facile à résoudre.||3|ia|à relire
决定|jué dìng|décider ; décision|我决定明年去中国。|J'ai décidé d'aller en Chine l'année prochaine.||3|ia|à relire
结婚|jié hūn|se marier|他们去年结婚了。|Ils se sont mariés l'année dernière.||3|ia|à relire
结束|jié shù|finir, se terminer|比赛几点结束？|À quelle heure se termine le match ?||3|ia|à relire
完成|wán chéng|achever, terminer|我终于完成了今天的作业。|J'ai enfin terminé mes devoirs d'aujourd'hui.||3|ia|à relire
聊天|liáo tiān|bavarder, discuter|我们一边喝茶一边聊天。|On discute tout en buvant du thé.||3|ia|à relire
拿|ná|prendre, tenir|你手里拿的是什么？|Qu'est-ce que tu tiens dans la main ?||2|ia|à relire
请假|qǐng jià|demander un congé|我明天要请假去看医生。|Demain, je prends un congé pour aller chez le médecin.||3|ia|à relire
迟到|chí dào|être en retard|对不起，我迟到了。|Désolé, je suis en retard.||3|ia|à relire
试|shì|essayer|这件衣服我可以试一下吗？|Je peux essayer ce vêtement ?||3|ia|à relire
选择|xuǎn zé|choisir ; choix|你选择哪一个？|Lequel choisis-tu ?||3|ia|à relire
需要|xū yào|avoir besoin de|你需要帮忙吗？|Tu as besoin d'aide ?||3|ia|à relire
要求|yāo qiú|exiger ; exigence|老师要求我们每天写汉字。|Le professeur exige que nous écrivions des caractères tous les jours.||3|ia|à relire
照顾|zhào gù|s'occuper de|她在家照顾生病的奶奶。|Elle s'occupe à la maison de sa grand-mère malade.||3|ia|à relire
注意|zhù yì|faire attention à|过马路的时候要注意安全。|Fais attention en traversant la rue.||3|ia|à relire
小心|xiǎo xīn|faire attention ; prudent|小心！地上有水。|Attention ! Il y a de l'eau par terre.||3|ia|à relire
遇到|yù dào|rencontrer (par hasard), tomber sur|我在超市遇到了老同学。|J'ai croisé un ancien camarade au supermarché.||3|ia|à relire
出现|chū xiàn|apparaître|天上出现了很多云。|Beaucoup de nuages sont apparus dans le ciel.||4|ia|à relire
同意|tóng yì|être d'accord|我同意你的看法。|Je suis d'accord avec ton point de vue.||3|ia|à relire
认为|rèn wéi|penser, estimer|我认为这个办法很好。|Je pense que c'est une très bonne méthode.||3|ia|à relire
以为|yǐ wéi|croire (à tort)|我以为你已经走了。|Je croyais que tu étais déjà parti.||3|ia|à relire
起来|qǐ lái|se lever|快起来，已经八点了！|Lève-toi vite, il est déjà huit heures !||2|ia|à relire
画|huà|dessiner, peindre ; tableau|她画的画很漂亮。|Les tableaux qu'elle peint sont très beaux.||2|ia|à relire
用|yòng|utiliser|你会用这个照相机吗？|Tu sais utiliser cet appareil photo ?||3|ia|à relire
像|xiàng|ressembler à ; comme|你长得很像你妈妈。|Tu ressembles beaucoup à ta mère.||3|ia|à relire
长|zhǎng|grandir ; pousser|几年不见，你长高了！|Ça fait des années ! Tu as grandi !|涨|3|ia|à relire
过|guò|passer ; fêter (une fête)|你在哪儿过春节？|Où passes-tu la fête du Printemps ?||2|ia|à relire
办|bàn|faire, s'occuper de (une affaire)|这件事我来办吧。|Je vais m'occuper de cette affaire.||3|cfdict,ia|à relire
帮助|bāng zhù|aider ; aide|你需要我们的帮助吗？|As-tu besoin de notre aide ?||3|cfdict,tatoeba:427638|sourcé
变|biàn|changer|人应该明白世界在变。|Il faut comprendre que le monde change.||3|cfdict,tatoeba:389825|sourcé
变成|biàn chéng|devenir, se transformer en|这些绿叶到秋天变成红色或黄色。|Ces feuilles vertes deviennent rouges ou jaunes en automne.||3|cfdict,tatoeba:392236|sourcé
不见|bú jiàn|disparaître, être introuvable|我的手机不见了！|Mon téléphone a disparu !||3|cfdict,ia|à relire
得1|dé|obtenir, gagner|他在比赛中得了第一名。|Il a remporté la première place au concours.|德|3|cfdict,ia|à relire
得到|dé dào|obtenir, recevoir|我得到了一个好的工作机会。|J'ai reçu une bonne offre d'emploi.||3|cfdict,tatoeba:1325289|sourcé
得2|děi|devoir, falloir|太晚了，我得走了。|Il est tard, je dois y aller.||3|cfdict,ia|à relire
丢|diū|perdre (un objet)|我昨天丢了我的手表。|J'ai perdu ma montre hier.||3|cfdict,tatoeba:512443|sourcé
懂得|dǒng de|comprendre, savoir|长大后你就会开始懂得这段话。|Quand tu seras grand, tu commenceras à comprendre ces paroles.||3|cfdict,tatoeba:389974|sourcé
发生|fā shēng|se produire, arriver|昨晚发生了一件奇怪的事。|Une chose étrange s'est passée hier soir.||3|cfdict,tatoeba:335502|sourcé
发展|fā zhǎn|se développer|中国发展得太快了。|La Chine se développe trop vite.||3|cfdict,tatoeba:533405|sourcé
分开|fēn kāi|séparer ; se séparer|请把这两种东西分开放。|Range ces deux sortes de choses séparément, s'il te plaît.||3|cfdict,ia|à relire
该1|gāi|devoir (c'est le moment de)|你该上床了。|C'est l'heure d'aller au lit.||3|cfdict,ia|à relire
干|gàn|faire (familier)|我在想我今天该干什么。|Je me demande ce que je devrais faire aujourd'hui.|赣|3|cfdict,tatoeba:335326|sourcé
关注|guān zhù|suivre de près, s'intéresser à|他不太关注棒球。|Le baseball ne l'intéresse pas beaucoup.||3|cfdict,tatoeba:334854|sourcé
好像|hǎo xiàng|sembler, on dirait que|他好像十分高兴。|Il a l'air très content.||3|cfdict,tatoeba:439082|sourcé
欢迎|huān yíng|bienvenue ; accueillir|欢迎来到我们家！|Bienvenue chez nous !||3|cfdict,tatoeba:469438|sourcé
记|jì|noter ; retenir|他把这记在他的笔记本上。|Il l'a noté dans son carnet.||3|cfdict,tatoeba:333745|sourcé
加|jiā|ajouter ; plus|请再在我的茶里加点牛奶。|Un peu plus de lait dans mon thé, s'il te plaît.||3|cfdict,tatoeba:673272|sourcé
坚持|jiān chí|persévérer, tenir bon|学中文要每天坚持。|Pour apprendre le chinois, il faut s'y tenir chaque jour.||3|cfdict,ia|à relire
看来|kàn lái|on dirait que, apparemment|看来火车不太可能准时到。|On dirait que le train ne va pas arriver à l'heure.||3|cfdict,tatoeba:408238|sourcé
来自|lái zì|venir de|我来自法国，你呢？|Je viens de France, et toi ?||3|cfdict,tatoeba:10727087|sourcé
练|liàn|s'entraîner à|他每天都练写汉字。|Il s'entraîne tous les jours à écrire des caractères.||3|cfdict,ia|à relire
聊|liáo|bavarder, discuter|我们聊了聊该做的事。|Nous avons discuté de ce que nous devions faire.||3|cfdict,tatoeba:644773|sourcé
爬|pá|grimper ; ramper|我看见一些猴子正在爬树。|J'ai vu des singes grimper à un arbre.||3|cfdict,tatoeba:426391|sourcé
起|qǐ|se lever|早上我起得很早。|Le matin, je me lève très tôt.||3|cfdict,ia|à relire
认得|rèn de|reconnaître, connaître|你还认得我吗？|Tu me reconnais encore ?||3|cfdict,ia|à relire
收|shōu|recevoir ; ramasser|老师在收作业。|Le professeur ramasse les devoirs.||3|cfdict,ia|à relire
收到|shōu dào|recevoir|我收到了您的信。|J'ai bien reçu votre lettre.||3|cfdict,tatoeba:334694|sourcé
受|shòu|subir, recevoir|他在比赛中受伤了。|Il s'est blessé pendant le match.||3|cfdict,ia|à relire
受到|shòu dào|recevoir, faire l'objet de|我受到了热烈欢迎。|J'ai reçu un accueil chaleureux.||3|cfdict,tatoeba:465873|sourcé
跳|tiào|sauter|小狗高兴得跳了起来。|Le petit chien a sauté de joie.||3|cfdict,ia|à relire
听说|tīng shuō|entendre dire|听说你有新女朋友了。|J'ai entendu dire que tu avais une nouvelle copine.||3|cfdict,tatoeba:432317|sourcé
选|xuǎn|choisir|你可以在这两本书中选一本。|Tu peux choisir l'un de ces deux livres.||3|cfdict,tatoeba:1323991|sourcé
养|yǎng|élever (un animal), nourrir|我家养了一只小狗。|Chez nous, on a un petit chien.||3|cfdict,ia|à relire
遇见|yù jiàn|rencontrer (par hasard)|我在上学的路上遇见了她。|Je l'ai rencontrée sur le chemin de l'école.||3|cfdict,tatoeba:363870|sourcé

## Notions utiles
影响|yǐng xiǎng|influence ; influencer|天气会影响我们的心情。|La météo influence notre humeur.||3|ia|à relire
作用|zuò yòng|effet, rôle|这个药没什么作用。|Ce médicament n'a pas beaucoup d'effet.||4|ia|à relire
关系|guān xi|relation ; lien|我们的关系很好。|Nous avons de très bonnes relations.||3|ia|à relire
变化|biàn huà|changement ; changer|这几年北京的变化很大。|Pékin a beaucoup changé ces dernières années.||3|ia|à relire
机会|jī huì|occasion, opportunité|这是一个很好的机会。|C'est une très bonne occasion.||3|ia|à relire
办法|bàn fǎ|moyen, solution|我们一起想想办法吧。|Réfléchissons ensemble à une solution.||3|ia|à relire
声音|shēng yīn|son, voix|请说话的声音小一点儿。|Parle un peu moins fort, s'il te plaît.||3|ia|à relire
节日|jié rì|fête, jour férié|春节是中国最重要的节日。|La fête du Printemps est la fête la plus importante en Chine.||3|ia|à relire
周末|zhōu mò|week-end|周末你一般做什么？|Que fais-tu en général le week-end ?||3|ia|à relire
种|zhǒng|sorte, type|你喜欢哪种水果？|Quel genre de fruit aimes-tu ?|肿|3|ia|à relire
段|duàn|segment, période ; passage|这段时间我很忙。|Ces temps-ci, je suis très occupé.||3|ia|à relire
条|tiáo|(classificateur des objets longs)|这条路很长。|Cette route est très longue.||2|ia|à relire
张|zhāng|(classificateur des objets plats)|请给我一张地图。|Donnez-moi une carte, s'il vous plaît.||3|ia|à relire
位|wèi|(classificateur poli pour les personnes)|这位是我们的新老师。|Voici notre nouveau professeur.||2|ia|à relire
只1|zhī|(classificateur des animaux)|我家有两只猫。|Chez moi, il y a deux chats.|知|1|ia|à relire
分|fēn|minute ; point ; centime|我考了九十分。|J'ai eu quatre-vingt-dix points à l'examen.||1|ia|à relire
刻|kè|quart d'heure|现在是三点一刻。|Il est trois heures et quart.||3|ia|à relire
遍|biàn|fois (une action faite en entier)|请再说一遍。|Répète encore une fois, s'il te plaît.||3|cfdict,tatoeba:2977822|sourcé
别的|bié de|autre, d'autres|再想别的办法吧。|Cherchons un autre moyen.||3|cfdict,tatoeba:10511443|sourcé
不用|bú yòng|pas besoin de|你不用再为我担心了。|Tu n'as plus à t'inquiéter pour moi.||3|cfdict,tatoeba:12686304|sourcé
不行|bù xíng|ça ne va pas, impossible|明天不行，后天可以吗？|Demain, ce n'est pas possible. Après-demain, ça te va ?||3|cfdict,ia|à relire
差不多|chà bu duō|presque, à peu près pareil|她差不多和你一样高。|Elle est presque aussi grande que toi.||3|cfdict,tatoeba:407293|sourcé
大概|dà gài|environ ; probablement|我大概懂了。|J'ai à peu près compris.||3|cfdict,tatoeba:333776|sourcé
到处|dào chù|partout|我到处都找过了。|J'ai cherché partout.||3|cfdict,tatoeba:1313509|sourcé
方法|fāng fǎ|méthode, moyen|我想那是最好的方法。|Je pense que c'est la meilleure méthode.||3|cfdict,tatoeba:441501|sourcé
封|fēng|(classificateur des lettres)|我收到了朋友的一封信。|J'ai reçu une lettre d'un ami.||3|cfdict,tatoeba:1582769|sourcé
好多|hǎo duō|beaucoup de|这些天下了好多雪。|Ces derniers jours, il a beaucoup neigé.||3|cfdict,tatoeba:846710|sourcé
节|jié|(classificateur des cours) ; fête|午饭后我们还有两节课。|Après le déjeuner, nous avons encore deux cours.||3|cfdict,tatoeba:439087|sourcé
斤|jīn|livre chinoise (500 g)|多少钱一斤？|Combien coûte la livre (500 g) ?||3|cfdict,tatoeba:420274|sourcé
句|jù|(classificateur des phrases)|我想知道这句话的意思。|Je voudrais savoir ce que veut dire cette phrase.||3|cfdict,tatoeba:334097|sourcé
毛|máo|dixième de yuan (familier)|这个苹果三块五毛。|Cette pomme coûte trois yuans cinquante.||3|cfdict,ia|à relire
面前|miàn qián|devant, en face de|他在我面前坐了下来。|Il s'est assis devant moi.||3|cfdict,tatoeba:408492|sourcé
名单|míng dān|liste de noms|他的名字不在名单里。|Son nom n'est pas sur la liste.||3|cfdict,tatoeba:782335|sourcé
难题|nán tí|problème difficile|他帮我解决了一个难题。|Il m'a aidé à résoudre un problème difficile.||3|cfdict,ia|à relire
身边|shēn biān|à côté de soi, auprès de|不管发生什么，我都会在你身边的。|Quoi qu'il arrive, je serai à tes côtés.||3|cfdict,tatoeba:423358|sourcé
声|shēng|son, voix|你可以大声说吗？我听不见。|Tu peux parler plus fort ? Je ne t'entends pas.||3|cfdict,tatoeba:452598|sourcé
生活|shēng huó|vie ; vivre|她说很满意她的生活。|Elle dit qu'elle est très satisfaite de sa vie.||3|cfdict,tatoeba:465922|sourcé
信|xìn|lettre ; croire|我不知道是谁写了这封信。|Je ne sais pas qui a écrit cette lettre.||3|cfdict,tatoeba:408480|sourcé
行|xíng|d'accord, ça va ; capable|明天八点见，行不行？|On se voit demain à huit heures, ça te va ?|形|3|cfdict,ia|à relire
页|yè|page|这本书缺了两页。|Il manque deux pages à ce livre.||3|cfdict,tatoeba:335847|sourcé
一块儿|yí kuài r|ensemble|咱一块儿来唱首歌。|Chantons une chanson ensemble.||3|cfdict,tatoeba:12316272|sourcé
以上|yǐ shàng|plus de, au-dessus de|我有五个以上的朋友会说法语。|J'ai plus de cinq amis qui parlent français.||3|cfdict,tatoeba:1064594|sourcé
以外|yǐ wài|en dehors de, à part|除了中文以外，他还会说英语。|En plus du chinois, il parle aussi anglais.||3|cfdict,ia|à relire
以下|yǐ xià|moins de, en dessous de|六岁以下的孩子不用买票。|Les enfants de moins de six ans n'ont pas besoin de billet.||3|cfdict,ia|à relire
怎么办|zěn me bàn|que faire ?|我该怎么办？|Qu'est-ce que je dois faire ?||3|cfdict,tatoeba:449697|sourcé
怎样|zěn yàng|comment|法语课上得怎样？|Comment s'est passé le cours de français ?||3|cfdict,tatoeba:393408|sourcé
中|zhōng|milieu ; parmi|这朵花是所有花中最漂亮的。|Cette fleur est la plus belle de toutes.|钟|3|cfdict,tatoeba:343680|sourcé
子|zi|(suffixe de nom : 孩子, 桌子…)|我结婚了，而且有两个孩子。|Je suis marié et j'ai deux enfants.||3|cfdict,tatoeba:334650|sourcé
最好|zuì hǎo|il vaut mieux ; le meilleur|天气冷，你最好多穿点儿衣服。|Il fait froid, tu ferais mieux de te couvrir.||3|cfdict,ia|à relire

## Adjectifs
简单|jiǎn dān|simple|这个问题很简单。|Cette question est très simple.||3|ia|à relire
容易|róng yì|facile|说汉语容易，写汉字难。|Parler chinois est facile, écrire les caractères est difficile.||3|ia|à relire
难|nán|difficile|这次考试不太难。|Cet examen n'était pas trop difficile.||3|ia|à relire
清楚|qīng chu|clair|我听不清楚，你能再说一遍吗？|Je n'entends pas bien, tu peux répéter ?||3|ia|à relire
重要|zhòng yào|important|健康是最重要的。|La santé, c'est le plus important.||3|ia|à relire
特别|tè bié|particulièrement ; spécial|今天特别冷。|Il fait particulièrement froid aujourd'hui.||3|ia|à relire
主要|zhǔ yào|principal ; principalement|我来中国主要是为了学汉语。|Je suis venu en Chine principalement pour apprendre le chinois.||3|ia|à relire
有名|yǒu míng|célèbre|这家饭馆很有名。|Ce restaurant est très célèbre.||3|ia|à relire
年轻|nián qīng|jeune|你看起来很年轻。|Tu as l'air très jeune.||3|ia|à relire
老|lǎo|vieux, âgé|我爷爷老了，走得很慢。|Mon grand-père a vieilli, il marche lentement.||3|ia|à relire
旧|jiù|vieux, usé (objets)|这件衣服太旧了。|Ce vêtement est trop vieux.||3|ia|à relire
坏|huài|mauvais ; cassé|我的手机坏了。|Mon téléphone est cassé.||2|ia|à relire
短|duǎn|court|冬天白天很短。|En hiver, les journées sont courtes.||3|ia|à relire
差|chà|mauvais ; manquer|现在差五分八点。|Il est huit heures moins cinq.|诧|3|ia|à relire
其他|qí tā|autre(s)|你还有其他问题吗？|Tu as d'autres questions ?||3|ia|à relire
一样|yí yàng|pareil, identique|我和你的想法一样。|Je pense comme toi.||3|ia|à relire
安全|ān quán|sûr ; sécurité|你在一个安全的地方。|Tu es en lieu sûr.||3|cfdict,tatoeba:469314|sourcé
不同|bù tóng|différent|你的方法和我的不同。|Ta méthode est différente de la mienne.||3|cfdict,tatoeba:345936|sourcé
常见|cháng jiàn|courant, fréquent|这是一个很常见的问题。|C'est un problème très courant.||3|cfdict,ia|à relire
常用|cháng yòng|d'usage courant|这些是生活中常用的词。|Ce sont des mots courants dans la vie de tous les jours.||3|ia|à relire
合适|hé shì|qui convient, adapté|这件衣服你穿很合适。|Ce vêtement te va très bien.||3|cfdict,ia|à relire
黄色|huáng sè|jaune|办公室的门是黄色的。|La porte du bureau est jaune.||3|cfdict,tatoeba:397033|sourcé
凉快|liáng kuai|frais (agréablement)|今天很凉快。|Il fait frais aujourd'hui.||3|cfdict,tatoeba:405263|sourcé
难看|nán kàn|laid|她穿着一条很难看的裙子。|Elle portait une jupe très laide.||3|cfdict,tatoeba:343425|sourcé
难听|nán tīng|désagréable à entendre|这首歌真难听。|Cette chanson est vraiment désagréable à écouter.||3|cfdict,ia|à relire
有用|yǒu yòng|utile|我的字典非常有用。|Mon dictionnaire est très utile.||3|cfdict,tatoeba:466235|sourcé
脏|zāng|sale|把脏衣服拿去洗一洗！|Va laver les vêtements sales !||3|cfdict,tatoeba:419982|sourcé

## Adverbes de temps
马上|mǎ shàng|tout de suite, immédiatement|等一下，我马上就来！|Attends une seconde, j'arrive tout de suite !||3|ia|à relire
刚才|gāng cái|tout à l'heure, à l'instant|刚才谁给我打电话了？|Qui m'a appelé tout à l'heure ?||3|ia|à relire
后来|hòu lái|ensuite, plus tard (au passé)|我们以前是同学，后来成了好朋友。|On était camarades de classe, puis on est devenus de bons amis.||3|ia|à relire
然后|rán hòu|puis, ensuite|先洗手，然后吃饭。|D'abord on se lave les mains, puis on mange.||3|ia|à relire
以前|yǐ qián|avant, autrefois|以前我不会说汉语。|Avant, je ne savais pas parler chinois.||3|ia|à relire
以后|yǐ hòu|après, à l'avenir|下课以后我们去打篮球吧。|Après le cours, allons jouer au basket.||3|ia|à relire
过去|guò qù|le passé ; passer (là-bas)|过去的事就别想了。|Ne pense plus aux choses du passé.||3|ia|à relire
最近|zuì jìn|récemment, ces derniers temps|你最近忙不忙？|Tu es occupé ces temps-ci ?||3|ia|à relire
一会儿|yí huì r|un moment, un instant|请等一会儿。|Attendez un instant, s'il vous plaît.||2|ia|à relire
一直|yì zhí|toujours, sans arrêt ; tout droit|我一直想去中国看看。|J'ai toujours voulu aller voir la Chine.||3|ia|à relire
经常|jīng cháng|souvent|他经常去图书馆看书。|Il va souvent lire à la bibliothèque.||2|ia|à relire
总是|zǒng shì|toujours|他总是迟到。|Il est toujours en retard.||3|ia|à relire
一般|yì bān|en général ; ordinaire|我一般七点起床。|En général, je me lève à sept heures.||3|ia|à relire
终于|zhōng yú|enfin, finalement|我终于找到工作了！|J'ai enfin trouvé du travail !||3|ia|à relire
突然|tū rán|soudain, tout à coup|突然下起了大雨。|Soudain, une grosse pluie s'est mise à tomber.||3|ia|à relire
先|xiān|d'abord|你先走吧，我等一会儿。|Pars en premier, j'attends un peu.||3|ia|à relire
又|yòu|de nouveau ; à la fois|他又迟到了。|Il est encore en retard.||3|ia|à relire
才|cái|seulement (alors), ne… que|我十点才起床。|Je ne me suis levé qu'à dix heures.||3|ia|à relire
久|jiǔ|longtemps|好久不见！|Ça fait longtemps !||3|ia|à relire
半天|bàn tiān|une demi-journée ; un bon moment|我等了你半天了！|Ça fait un bon moment que je t'attends !||3|cfdict,ia|à relire
不久|bù jiǔ|bientôt, peu de temps après|他不久就能游得很好了。|Il saura bientôt bien nager.||3|cfdict,tatoeba:389447|sourcé
常|cháng|souvent|他常来我家玩。|Il vient souvent jouer chez moi.||3|cfdict,ia|à relire
常常|cháng cháng|souvent|我常常星期日去市中心。|Je vais souvent en centre-ville le dimanche.||3|cfdict,tatoeba:846103|sourcé
刚|gāng|venir de, à l'instant|我打电话的时候，她刚回到家。|Elle venait de rentrer chez elle quand j'ai téléphoné.||3|cfdict,tatoeba:333836|sourcé
刚刚|gāng gāng|tout juste, venir de|我刚刚吃完早饭。|Je viens de finir mon petit-déjeuner.||3|cfdict,tatoeba:3667685|sourcé
好久|hǎo jiǔ|longtemps|我好久没见到她了。|Ça fait très longtemps que je ne l'ai pas vue.||3|cfdict,tatoeba:345979|sourcé
后年|hòu nián|dans deux ans|他们打算后年结婚。|Ils prévoient de se marier dans deux ans.||3|cfdict,ia|à relire
后天|hòu tiān|après-demain|你后天有空吗？|Es-tu libre après-demain ?||3|cfdict,tatoeba:687045|sourcé
平时|píng shí|d'habitude, en temps normal|今天他比平时起得早。|Aujourd'hui, il s'est levé plus tôt que d'habitude.||3|cfdict,tatoeba:1138977|sourcé
前年|qián nián|il y a deux ans|我们是前年认识的。|Nous nous sommes rencontrés il y a deux ans.||3|cfdict,ia|à relire
前天|qián tiān|avant-hier|我前天碰到了他。|Je l'ai croisé avant-hier.||3|cfdict,tatoeba:10350436|sourcé
挺|tǐng|assez, plutôt (familier)|我挺喜欢那个歌手的。|J'aime bien ce chanteur.||3|cfdict,tatoeba:395055|sourcé
只能|zhǐ néng|ne pouvoir que|你一次只能做一件事。|Tu ne peux faire qu'une seule chose à la fois.||3|cfdict,tatoeba:352051|sourcé
只是|zhǐ shì|juste, seulement|我这么说只是开个玩笑。|Je disais ça juste pour plaisanter.||3|cfdict,tatoeba:1314327|sourcé
总|zǒng|toujours|你为什么总来得这么晚？|Pourquoi arrives-tu toujours si tard ?||3|cfdict,tatoeba:9955898|sourcé
最后|zuì hòu|à la fin ; dernier|我一直等到了最后一分钟。|J'ai attendu jusqu'à la dernière minute.||3|cfdict,tatoeba:770948|sourcé

## Mots de liaison
其实|qí shí|en fait|其实我不太喜欢吃甜的。|En fait, je n'aime pas trop les choses sucrées.||3|ia|à relire
当然|dāng rán|bien sûr|当然可以！|Bien sûr que oui !||3|ia|à relire
一定|yí dìng|certainement, absolument|你一定要来我家玩儿！|Tu dois absolument venir chez moi !||3|ia|à relire
一共|yí gòng|au total, en tout|一共多少钱？|Ça fait combien en tout ?||3|ia|à relire
必须|bì xū|devoir, il faut|我们必须八点以前到。|Nous devons arriver avant huit heures.||3|ia|à relire
应该|yīng gāi|devoir, il faudrait|你应该多休息。|Tu devrais te reposer davantage.||3|ia|à relire
比较|bǐ jiào|assez, relativement ; comparer|今天比较冷。|Il fait assez froid aujourd'hui.||3|ia|à relire
更|gèng|encore plus|我觉得这个更好看。|Je trouve que celui-ci est encore plus joli.||3|ia|à relire
极|jí|extrêmement|这个菜好吃极了！|Ce plat est délicieux !||3|ia|à relire
多么|duō me|comme, combien (exclamatif)|这里的风景多么美啊！|Que le paysage est beau ici !||4|ia|à relire
越|yuè|plus… plus…|雨越下越大。|La pluie tombe de plus en plus fort.||3|ia|à relire
几乎|jī hū|presque|我几乎每天都练习汉字。|Je m'entraîne aux caractères presque tous les jours.||3|ia|à relire
只2|zhǐ|seulement|我只有一个妹妹。|Je n'ai qu'une petite sœur.|指|3|ia|à relire
还是|hái shi|ou (dans une question) ; toujours|你喝茶还是喝咖啡？|Tu bois du thé ou du café ?||2|ia|à relire
或者|huò zhě|ou (dans une affirmation)|周末我在家看书或者看电视。|Le week-end, je lis ou je regarde la télé chez moi.||3|ia|à relire
而且|ér qiě|de plus, en outre|这家饭馆的菜很好吃，而且不贵。|Les plats de ce restaurant sont délicieux, et en plus ce n'est pas cher.||3|ia|à relire
如果|rú guǒ|si|如果明天下雨，我们就不去了。|S'il pleut demain, on n'y va pas.||3|ia|à relire
除了|chú le|à part, sauf|除了数学，我都喜欢。|À part les maths, j'aime toutes les matières.||3|ia|à relire
为|wèi|pour|我为你感到高兴。|Je suis content pour toi.|位|3|ia|à relire
为了|wèi le|afin de, pour|为了提高中文水平，他每天练习。|Pour améliorer son niveau de chinois, il s'entraîne tous les jours.||3|ia|à relire
关于|guān yú|au sujet de, concernant|这是一本关于中国历史的书。|C'est un livre sur l'histoire de la Chine.||3|ia|à relire
根据|gēn jù|selon, d'après|根据天气预报，明天会下雨。|D'après la météo, il va pleuvoir demain.||3|ia|à relire
跟|gēn|avec ; suivre|我跟你一起去。|J'y vais avec toi.||2|ia|à relire
一边|yì biān|tout en (faisant)|他一边吃饭一边看手机。|Il regarde son téléphone tout en mangeant.||3|ia|à relire
地|de|(particule adverbiale : -ment)|他高兴地笑了。|Il a souri joyeusement.|的|2|ia|à relire
啊|a|(particule exclamative)|今天天气多好啊！|Qu'il fait beau aujourd'hui !||2|ia|à relire
比如|bǐ rú|par exemple|我喜欢水果，比如苹果和香蕉。|J'aime les fruits, par exemple les pommes et les bananes.||3|cfdict,ia|à relire
不但|bú dàn|non seulement|她不但漂亮，而且聪明。|Elle est non seulement belle, mais aussi intelligente.||3|cfdict,tatoeba:333469|sourcé
的话|de huà|si (à la fin d'une condition)|如果你学习的话，这不难的。|Si tu étudies, ce n'est pas difficile.||3|cfdict,tatoeba:465924|sourcé
或|huò|ou|你可以坐地铁或坐公交车来。|Tu peux venir en métro ou en bus.||3|cfdict,ia|à relire
可|kě|mais|这个菜很好吃，可太贵了。|Ce plat est très bon, mais il est trop cher.||3|cfdict,ia|à relire
可是|kě shì|mais|可是你从来没告诉过我。|Mais tu ne me l'as jamais dit.||3|cfdict,tatoeba:1138979|sourcé
有关|yǒu guān|concernant, en rapport avec|他写了一本有关中国的书。|Il a écrit un livre sur la Chine.||3|cfdict,tatoeba:501289|sourcé
直到|zhí dào|jusqu'à|等在这儿直到我回来。|Attends ici jusqu'à ce que je revienne.||3|cfdict,tatoeba:461649|sourcé
只要|zhǐ yào|il suffit que, du moment que|你只要问就好了。|Il suffit de demander.||3|cfdict,tatoeba:843554|sourcé
只有|zhǐ yǒu|seulement, il n'y a que|我的班不大，只有十一个学生。|Ma classe n'est pas grande, elle n'a que onze élèves.||3|cfdict,tatoeba:333612|sourcé

## Loisirs et médias
报纸|bào zhǐ|journal (quotidien)|在那儿看报纸的男人是我叔叔。|L'homme qui lit le journal là-bas est mon oncle.||3|cfdict,tatoeba:336724|sourcé
表演|biǎo yǎn|jouer, se produire ; spectacle|孩子们在晚会上表演了一个节目。|Les enfants ont présenté un numéro à la soirée.||3|cfdict,ia|à relire
得分|dé fēn|marquer des points ; score|他在比赛中得分最多。|C'est lui qui a marqué le plus de points pendant le match.||3|cfdict,ia|à relire
动物园|dòng wù yuán|zoo|我昨天去了动物园。|Je suis allée au zoo hier.||3|cfdict,tatoeba:502847|sourcé
过节|guò jié|fêter une fête|春节的时候，我们全家一起过节。|À la fête du Printemps, toute la famille fait la fête ensemble.||3|cfdict,ia|à relire
画家|huà jiā|peintre (artiste)|我姐姐想当画家。|Ma grande sœur veut devenir peintre.||3|cfdict,ia|à relire
拍照|pāi zhào|prendre une photo|我能在这里拍照吗？|Je peux prendre des photos ici ?||3|cfdict,tatoeba:334387|sourcé
球场|qiú chǎng|terrain de sport (ballon)|他们每个星期六去球场踢足球。|Ils vont jouer au foot sur le terrain tous les samedis.||3|cfdict,ia|à relire
体育馆|tǐ yù guǎn|gymnase, salle de sport|我们学校新建了一个体育馆。|Notre école a construit un nouveau gymnase.||3|cfdict,ia|à relire
晚会|wǎn huì|soirée (fête, spectacle)|晚会很成功。|La soirée a été un succès.||3|cfdict,tatoeba:335877|sourcé
网球|wǎng qiú|tennis|昨天我第一次打了网球。|Hier, j'ai joué au tennis pour la première fois.||3|cfdict,tatoeba:335891|sourcé
相机|xiàng jī|appareil photo|出去玩别忘了带相机。|Quand tu pars en balade, n'oublie pas ton appareil photo.||3|cfdict,ia|à relire
新年|xīn nián|Nouvel An|新年的时候，我们全家一起吃饭。|Au Nouvel An, toute la famille mange ensemble.||3|cfdict,ia|à relire
羽毛球|yǔ máo qiú|badminton|下课后我们去打羽毛球吧。|Après les cours, allons jouer au badminton.||3|cfdict,ia|à relire
运动会|yùn dòng huì|rencontre sportive|我们学校下个月开运动会。|Notre école organise une rencontre sportive le mois prochain.||3|cfdict,ia|à relire
运动员|yùn dòng yuán|sportif, athlète|他是一名足球运动员。|Il est footballeur.||3|cfdict,ia|à relire
照|zhào|photographier ; éclairer|这张照片是在北京照的。|Cette photo a été prise à Pékin.||3|cfdict,ia|à relire
照相|zhào xiàng|prendre une photo|我们在长城前面照相吧。|Prenons une photo devant la Grande Muraille.||3|cfdict,ia|à relire
做客|zuò kè|être invité chez quelqu'un|欢迎你来我家做客！|Tu es le bienvenu chez moi !||3|cfdict,ia|à relire

## Téléphone et internet
电子书|diàn zǐ shū|livre électronique|我喜欢在手机上看电子书。|J'aime lire des livres électroniques sur mon téléphone.||3|cfdict,ia|à relire
耳机|ěr jī|écouteurs, casque|他戴着耳机听音乐。|Il écoute de la musique avec ses écouteurs.||3|cfdict,ia|à relire
关机|guān jī|éteindre (un appareil)|我电脑自动关机了。|Mon ordinateur s'est éteint tout seul.||3|cfdict,tatoeba:1511025|sourcé
号码|hào mǎ|numéro|你的电话号码是多少？|Quel est ton numéro de téléphone ?||3|cfdict,tatoeba:1216103|sourcé
卡|kǎ|carte (bancaire, de membre…)|您有会员卡吗？|Avez-vous une carte de fidélité ?||3|cfdict,tatoeba:437263|sourcé
开机|kāi jī|allumer (un appareil)|手机没电了，开不了机。|Le téléphone n'a plus de batterie, impossible de l'allumer.||3|ia|à relire
网站|wǎng zhàn|site internet|这个网站很有用。|Ce site internet est très utile.||3|cfdict,tatoeba:440111|sourcé
银行卡|yín háng kǎ|carte bancaire|可以用银行卡付钱吗？|Je peux payer par carte bancaire ?||3|cfdict,ia|à relire
邮件|yóu jiàn|e-mail ; courrier|他没有接电话，所以我给他发了封邮件。|Comme il ne répondait pas au téléphone, je lui ai envoyé un e-mail.||3|cfdict,tatoeba:461672|sourcé
邮箱|yóu xiāng|boîte mail ; boîte aux lettres|请把你的邮箱地址写给我。|Écris-moi ton adresse e-mail, s'il te plaît.||3|cfdict,ia|à relire

## Travail et services
服务|fú wù|service ; servir|这家酒店服务很好。|Le service est excellent dans cet hôtel.||3|cfdict,tatoeba:9953258|sourcé
工作日|gōng zuò rì|jour ouvré, jour de travail|星期天不是我的工作日。|Le dimanche n'est pas un jour de travail pour moi.||3|cfdict,tatoeba:798388|sourcé
会2|huì|réunion|下午的会几点开始？|À quelle heure commence la réunion de cet après-midi ?||3|cfdict,ia|à relire
开会|kāi huì|être en réunion, tenir une réunion|我现在必须去开会。|Je dois aller en réunion maintenant.||3|cfdict,tatoeba:10275146|sourcé
休假|xiū jià|être en congé|我下个月休假，想去海边玩。|Je suis en congé le mois prochain, je veux aller à la mer.||3|cfdict,ia|à relire
员|yuán|(suffixe : personne qui fait un métier)|他不是歌手，但是个演员。|Il n'est pas chanteur, mais acteur.||3|cfdict,tatoeba:334209|sourcé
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
