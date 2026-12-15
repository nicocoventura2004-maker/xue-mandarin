// Le métro du HSK 3 : 6 lignes (les 6 domaines du programme officiel), une station = une leçon.
// La ligne 1, la plus longue, est coupée en deux branches.
//
// Une ligne :   # identifiant | numéro | nom chinois | pinyin | nom français | branche (facultatif)
// Une station : = identifiant | titre | mots (identifiants de hsk3.ts) | points de grammaire
//               puis les deux répliques du dialogue : phrase chinoise | traduction
//
// Nouveau format (leçon type, à valider) : dialogue de 4 répliques qui contient les mots et la grammaire.
//   [个/的/们] : le trou de l'exercice de grammaire, bonne réponse en premier ;
//   des espaces : les blocs de la phrase à remettre dans l'ordre.
//
// Le premier mot d'une station lui donne son nom chinois.
// L'identifiant d'une station publiée ne change jamais : la progression y est attachée.
// Dialogues rédigés par IA, puis relus (voir PLAN.md, partie 5).

const RAW = `
# 1a|1|日常生活|rì cháng shēng huó|Vie quotidienne|À la maison
= matin|Le matin|起来 起 洗澡 刷 牙刷 洗手间|5
快起来，已经七点了！|Lève-toi vite, il est déjà sept heures !
我先去洗手间洗个澡。|Je vais d’abord prendre une douche dans la salle de bains.
= corps|Le corps|头发 脸 嘴 牙 耳朵 腿 脚|35
我的头发怎么样？|Comment sont mes cheveux ?
不长不短，很好看。|Ni trop longs ni trop courts, ils sont très jolis.
= apparence|L’apparence|个子 胖 瘦 矮 身高 像|40 41
你弟弟看起来很瘦。|Ton petit frère a l’air très mince.
对，他个子高，像我爸爸。|Oui, il est grand, il ressemble à mon père.
= malade|Malade|感冒 发烧 疼 舒服 病人 健康|48
你怎么了？不舒服吗？|Qu’est-ce que tu as ? Tu ne te sens pas bien ?
我感冒了，头很疼，一点儿也不想吃饭。|Je suis enrhumé, j’ai très mal à la tête et je n’ai pas du tout envie de manger.
= hopital|À l’hôpital|住院 出院 检查 需要 应该 照顾 愿意|4
医生，我爸爸需要住院吗？|Docteur, mon père a-t-il besoin d’être hospitalisé ?
不需要，但是他应该多休息。|Non, mais il devrait se reposer davantage.
= maison|La maison|房子 屋子 楼 层 电梯 楼梯|85
你的新房子怎么样？|Comment est ton nouveau logement ?
又大又安静，在八层，有电梯。|Il est à la fois grand et calme, au septième étage (le huitième en Chine, où le rez-de-chaussée compte), avec ascenseur.
= demenager|Déménager|搬家 搬 沙发 箱子 拿 帮忙|27 67
这个箱子放在哪儿？|Cette caisse, on la met où ?
请把它搬到我的房间里。|Porte-la dans ma chambre, s’il te plaît.
= menage|Le ménage|打扫 干净 脏 扫 洗衣机 卫生间|69
卫生间太脏了。|Les toilettes sont trop sales.
我现在就把它打扫干净。|Je vais les nettoyer tout de suite.
= cuisine|À table|碗 盘子 筷子 勺子 瓶子 冰箱|13
你要筷子还是勺子？|Tu veux des baguettes ou une cuillère ?
给我一双筷子和一碗米饭吧。|Donne-moi une paire de baguettes et un bol de riz.
= electricite|La climatisation|空调 电 灯 关 坏 一会儿|63
空调坏了，我热坏了！|La climatisation est en panne, je meurs de chaud !
别急，一会儿就有人来看。|Ne t’inquiète pas, quelqu’un vient la voir dans un moment.
= faim|J’ai faim|饿 渴 饱 面包 鸡 方便面|52
我饿了，家里有面包吗？|J’ai faim, il y a du pain à la maison ?
别吃面包了，十二点了，该吃午饭了。|Ne mange pas de pain, il est midi, c’est l’heure de déjeuner.
= gouts|Goûter|甜 糖 蛋糕 冰激凌 尝 新鲜|81
你做蛋糕做得真好！|Tu fais vraiment bien les gâteaux !
谢谢！你再尝一块吧，不太甜。|Merci ! Goûtes-en encore une part, il n’est pas trop sucré.
= boissons|Les boissons|饮料 啤酒 酒 矿泉水 或 或者|29
你想喝什么饮料？|Tu veux boire quoi ?
啤酒或者矿泉水都可以。|Une bière ou une eau minérale, les deux me vont.
= perdu|Perdu !|丢 不见 伞 雨衣 被 放 包|70 71
我的伞怎么不见了？|Comment ça se fait que mon parapluie a disparu ?
可能被弟弟拿走了。|Il a peut-être été pris par mon petit frère.
= preter|Emprunter et rendre|借 还 换 把 用 笔记本|68
你的笔记本能借我用一下吗？|Tu peux me prêter ton ordinateur portable un moment ?
可以，明天把它还给我就行。|D’accord, il suffit que tu me le rendes demain.

# 1b|1|日常生活|rì cháng shēng huó|Vie quotidienne|Les autres et les courses
= famille|La famille|爷爷 奶奶 叔叔 阿姨 姐妹 咱们 口|10
咱们周末去看爷爷奶奶吧。|Allons voir papi et mamie ce week-end.
好啊，叔叔也去吗？|D’accord ! Notre oncle y va aussi ?
= couple|Le couple|夫妻 爱人 结婚 男人 女人 跟|64
你跟你爱人结婚多久了？|Ça fait combien de temps que tu es marié avec ta femme ?
我们结婚三年了。|Nous sommes mariés depuis trois ans.
= ages|Grandir|出生 长 大人 老人 年轻 可爱 老|96
那个孩子长得真可爱！他几岁了？|Cet enfant est vraiment mignon ! Il a quel âge ?
看上去只有两三岁。|Il a l’air d’avoir seulement deux ou trois ans.
= marche|Au marché|西瓜 香蕉 斤 公斤 大概 毛 角|95
这个西瓜大概几斤？|Cette pastèque pèse environ combien de livres ?
大概八斤，一斤一块五毛。|Environ huit livres, à un yuan cinquante la livre.
= payer|Payer|超市 一共 元 信用卡 万 分|17
一共多少钱？|Ça fait combien en tout ?
一共三百六十元，可以用信用卡。|Trois cent soixante yuans en tout, vous pouvez payer par carte de crédit.
= restaurant|Au restaurant|菜单 外卖 请客 位 米 差|43
这家饭馆的外卖怎么样？|Les plats à emporter de ce restaurant, ils sont comment ?
不怎么样，咱们出去吃吧，我请客。|Pas terribles. Sortons manger, c’est moi qui invite.
= vetements|Les vêtements|裤子 裙子 衬衫 上衣 短裤 条 短|12
这条裙子多少钱？|Combien coûte cette jupe ?
两百块，那件衬衫也很漂亮。|Deux cents yuans. Cette chemise-là est jolie aussi.
= essayer|Essayer|试 合适 大小 双 鞋 大衣 特别|16
这双鞋大小合适吗？|Cette paire de chaussures est à la bonne taille ?
挺合适的，但是那双更好看。|Oui, elle me va plutôt bien, mais l’autre paire est encore plus jolie.
= couleurs|Les couleurs|黄色 蓝 旧 难看 其他 别的|11
黄色的有点儿难看，有别的颜色吗？|Le jaune n’est pas très beau, il y a d’autres couleurs ?
有，您看看这件蓝的。|Oui, regardez celui-ci, en bleu.
= joie|La joie|开心 感到 热情 满意 喜爱 啊|62
你今天怎么这么开心啊？|Pourquoi tu es si content aujourd’hui ?
老师对我的作业满意得很。|Le professeur est très satisfait de mon devoir.
= tristesse|Tristesse et colère|难过 哭 生气 着急 急 别人|59
她怎么突然哭起来了？|Pourquoi s’est-elle mise à pleurer tout à coup ?
她的猫丢了，她很难过。|Son chat s’est perdu, elle est très triste.
= peur|La peur|害怕 怕 担心 放心 小心 注意|51
我有点儿怕坐飞机。|J’ai un peu peur de prendre l’avion.
怕什么啊！放心吧，没问题。|Peur de quoi ! Sois tranquille, il n’y a pas de problème.
= amis|Entre amis|聊天 聊 见面 遇到 遇见 一边|20 86
我昨天在咖啡店遇见了小李。|Hier, j’ai rencontré Xiao Li par hasard au café.
你们是不是一边喝咖啡一边聊天了？|Vous avez bavardé en buvant un café, non ?
= voisins|Les voisins|邻居 小区 安静 声音 声 自己 难听|78 79
楼上搬走了一家人。|Une famille a déménagé de l’étage du dessus.
对，昨天又搬来了一个新邻居，他很安静。|Oui, et hier un nouveau voisin est arrivé, il est très calme.
= habitudes|Les habitudes|习惯 生活 平时 一般 总是 总|42
你平时几点睡觉？|D’habitude, tu te couches à quelle heure ?
一般来说，我十一点睡，已经习惯了。|En général, je me couche à onze heures, j’ai l’habitude.
= weekend|Le week-end|周末 打算 一块儿 还是 经常 爱好|83
这个周末你打算做什么？|Tu prévois de faire quoi ce week-end ?
或者去爬山，或者在家看书。|Soit aller marcher en montagne, soit lire à la maison.

# 2|2|教育情况|jiào yù qíng kuàng|Études
= classe|La classe|班级 班 年级 男生 女生 黑板|15
你们班有多少个学生？|Combien y a-t-il d’élèves dans votre classe ?
三十个，个个都很努力。|Trente, et tous sont très travailleurs.
= manuel|Le manuel|课本 课文 句子 段 页 讲 笔记|45
老师，今天讲哪一课？|Professeur, quelle leçon voyons-nous aujourd’hui ?
从今天起，我们讲第三课。请打开课本。|À partir d’aujourd’hui, nous voyons la leçon trois. Ouvrez votre manuel.
= devoirs|Les devoirs|作业 练习 练 复习 完成 认真|61
这么多作业，你今天做得完吗？|Autant de devoirs, tu peux les finir aujourd’hui ?
做不完，我还要复习课文。|Non, je n’y arriverai pas, je dois encore réviser le texte.
= dictionnaire|Le dictionnaire|词典 字典 查 铅笔 纸 地 常用|34
这些汉字你都认识吗？|Tu connais tous ces caractères ?
不认识，我要一个一个地查字典。|Non, je dois les chercher un par un dans le dictionnaire.
= langues|Les langues|语言 中文 外语 对话 水平 提高|39
你的中文越来越好了！|Ton chinois est de mieux en mieux !
谢谢，我还想提高中文水平。|Merci, j’aimerais encore améliorer mon niveau de chinois.
= matieres|Les matières|成绩 数学 历史 体育 文化 难|46
数学难不难？|Les mathématiques, c’est difficile ?
对我来说很难，但是我的历史成绩很好。|Pour moi, c’est très difficile, mais j’ai de très bons résultats en histoire.
= ecole|À l’école|校园 校长 初中 学期 室 迟到|82
新学期第一天，我们先去哪儿？|C’est le premier jour du semestre, où allons-nous d’abord ?
先去见校长，再看看校园。|D’abord voir le directeur, puis visiter le campus.
= comprendre|Comprendre|明白 清楚 懂得 了解 简单 容易|33
老师讲得清楚吗？|Le professeur explique clairement ?
讲得很清楚，我都明白了。|Il explique très clairement, j’ai tout compris.
= memoire|Se souvenir|记得 忘记 记 认得 遍 难题|14
你还记得这个字怎么写吗？|Tu te souviens comment on écrit ce caractère ?
忘记了，请你再写一遍。|J’ai oublié, peux-tu l’écrire encore une fois ?
= solutions|Trouver une solution|办法 怎样 怎么办 方法 解决 回答|7 65
这个问题怎样解决？|Comment résoudre ce problème ?
别着急，我们一起想办法。|Ne t’inquiète pas, cherchons une solution ensemble.
= etranger|Étudier à l’étranger|留学 留学生 教 聪明 不但 而且|87
那个留学生学习怎么样？|Cet étudiant étranger, il travaille bien ?
他不但聪明，而且很努力。|Non seulement il est intelligent, mais en plus il travaille beaucoup.
= vacances|Les vacances|放假 假期 放学 最后 的话 努力|31 90
你们什么时候放假？|Vous êtes en vacances quand ?
下星期。天气好的话，我们就去海边。|La semaine prochaine. S’il fait beau, nous irons au bord de la mer.
= perseverer|Persévérer|坚持 终于 机会 一定 得到 一直|60
学了两个月，我有点儿累了。|Après deux mois d’études, je suis un peu fatigué.
坚持下去，你的中文一定会越来越好的。|Continue comme ça, ton chinois va forcément s’améliorer.
= bibliotheque|À la bibliothèque|图书馆 故事 电子书 兴趣 感兴趣 看来|47
图书馆里有你感兴趣的书吗？|Il y a des livres qui t’intéressent à la bibliothèque ?
有，这里的故事书我一本也没看过，都想看看。|Oui. Les livres d’histoires d’ici, je n’en ai lu aucun, je voudrais tous les lire.

# 3|3|职场生活|zhí chǎng shēng huó|Travail
= collegues|Les collègues|同事 经理 办公室 员 客人 以外|1
老王在办公室吗？|Lao Wang est au bureau ?
不在，他跟经理出去见客人了。|Non, il est sorti voir un client avec le directeur.
= reunion|La réunion|会议 开会 会2 结束 参加 刚才|94
会议几点结束？|À quelle heure finit la réunion ?
三点。我开了会就给你打电话。|À trois heures. Je t’appelle dès que la réunion est finie.
= conges|Les congés|请假 休假 工作日 不用 行 不行|23
我明天下午要去医院，得请假吗？|Demain après-midi, je dois aller à l’hôpital. Il faut que je demande un congé ?
不用请假，你上午来就行。|Pas besoin, il suffit que tu viennes le matin.
= taches|Les tâches|办 干 得2 该1 必须 马上|21
这件事今天必须办完吗？|Il faut absolument régler cette affaire aujourd’hui ?
对，我们得马上开始干。|Oui, nous devons nous y mettre tout de suite.
= courrier|Le courrier|邮件 邮箱 封 信 发 收到 收|57
我昨天发的邮件你收到了吗？|Tu as reçu l’e-mail que j’ai envoyé hier ?
没收到，我再看看邮箱。|Non, je regarde encore ma boîte mail.
= banque|À la banque|银行 银行卡 卡 号码 服务 为|24
您好，我能为您做什么？|Bonjour, que puis-je faire pour vous ?
我想办一张银行卡。|Je voudrais une carte bancaire.
= choisir|Choisir|选择 选 决定 认为 以为 同意|80
你决定换工作了吗？|Tu as décidé de changer de travail ?
决定了，我认为这个选择是对的。|Oui, je pense que c’est le bon choix.
= problemes|Les problèmes|影响 发现 发生 关系 要求 可是 可|88
听说公司发生了一些问题。|J’ai entendu dire qu’il y a eu quelques problèmes dans l’entreprise.
虽然有问题，可是影响不大。|Il y a des problèmes, mais ils n’ont pas beaucoup d’effet.
= objectifs|Les objectifs|发展 为了 变 变成 重要 主要|26 93
你为什么学中文？|Pourquoi apprends-tu le chinois ?
为了找到更好的工作，这对我很重要。|Pour trouver un meilleur travail, c’est important pour moi.
= parcours|Mon parcours|以前 以后 过去 后来 然后 先|50
你来这儿以前做什么工作？|Que faisais-tu comme travail avant de venir ici ?
我以前是老师，后来开了一家小店。|Avant, j’étais professeur, puis j’ai ouvert une petite boutique.

# 4|4|自然与环境|zì rán yǔ huán jìng|Nature et environnement
= saisons|Les saisons|季节 季 四季 春天 夏天 秋天 冬天|74
我最喜欢的季节是秋天，你呢？|Ma saison préférée, c’est l’automne. Et toi ?
我跟你一样，也最喜欢秋天。|Comme toi, c’est l’automne que je préfère.
= temps|Le temps qu’il fait|太阳 风 刮 凉快 冰 变化|84
今天的天气变化真大。|Le temps change vraiment beaucoup aujourd’hui.
是啊，一会儿出太阳，一会儿刮风。|Oui, tantôt il y a du soleil, tantôt il y a du vent.
= paysages|Les paysages|山 河 海 爬 草 更|73
北边的山比南边的山还高。|La montagne au nord est encore plus haute que celle du sud.
那我们爬北边的吧，从山上能看见海。|Alors montons sur celle du nord, d’en haut on voit la mer.
= jardin|Au jardin|公园 花 开花 树 草地 花园 园|32
公园里的花都开了吗？|Les fleurs du parc sont toutes ouvertes ?
都开了，我们三个人还在树下照了相。|Oui, et tous les trois, on a même pris des photos sous les arbres.
= animaux|Les animaux|动物 动物园 大熊猫 只1 养 极 常见|75
动物园里有几只大熊猫？|Combien y a-t-il de pandas géants au zoo ?
有三只，都跟小孩子一样可爱。|Il y en a trois, aussi mignons que des petits enfants.
= ferme|À la campagne|牛 羊 马 鸟 地2 跳|76
你家的牛比马大吧？|Chez toi, la vache est plus grosse que le cheval, non ?
差不多，我家的牛不比马大。|C’est à peu près pareil, notre vache n’est pas plus grosse que le cheval.
= lune|La lune|月亮 世界 久 好久 半天 一样|36
你在外面站了半天，看什么呢？|Ça fait un long moment que tu es dehors, que regardes-tu ?
看月亮。刚才还看不见，不一会儿它就出来了。|La lune. On ne la voyait pas tout à l’heure, et elle est apparue peu après.
= environnement|L’environnement|环境 只要 比如 以上 以下 帮助|92
我们能为环境做什么？|Que pouvons-nous faire pour l’environnement ?
只要大家少开车，环境就会变好。|Il suffit que tout le monde prenne moins la voiture pour que l’environnement s’améliore.

# 5|5|当代社会|dāng dài shè huì|Société actuelle
= ville|La ville|城市 市 街 马路 地方 附近 地铁|55
你为什么喜欢这个地方？|Pourquoi tu aimes cet endroit ?
附近有地铁站。对我来说，上班方便最重要。|Il y a une station de métro tout près. Pour moi, le plus important, c’est que ce soit pratique pour aller au travail.
= orientation|Demander son chemin|路口 红绿灯 向 方向 路边 经过|25
请问，去银行怎么走？|Excusez-moi, comment aller à la banque ?
到前面的路口向左走，过了红绿灯就到了。|Au prochain carrefour, allez à gauche. C’est juste après le feu.
= points-cardinaux|Les points cardinaux|地图 东 西 南 北 中间|3
我们现在在地图上的什么地方？|Où sommes-nous maintenant sur la carte ?
在中间，学校在我们的东边。|Au milieu. L’école est à l’est par rapport à nous.
= velo|À vélo|自行车 骑 汽车 辆 方便 安全 司机|54
你每天骑自行车上班吗？|Tu vas au travail à vélo tous les jours ?
对，骑自行车很方便，对身体也很好。|Oui, faire du vélo est très pratique, et c’est bon pour la santé.
= train|Le train|高铁 站 检票 晚点 出发 如果|89
我们几点能到？|On arrive à quelle heure ?
如果高铁不晚点，我们九点一刻就到了。|Si le train n’est pas en retard, nous arriverons à neuf heures et quart.
= avion|L’avion|起飞 护照 行李 离开 带 接|66
你不是带护照了吗？|Tu as bien pris ton passeport, non ?
带了，在行李里，飞机十点起飞。|Oui, il est dans mes bagages. L’avion décolle à dix heures.
= voyage|Le voyage|宾馆 游客 外地 来自 欢迎 船|8
欢迎！你们是外地来的吗？|Bienvenue ! Vous venez d’une autre région ?
对，我们来自上海，哪儿都想去看看。|Oui, nous venons de Shanghai, nous voulons tout visiter.
= telephone|Le téléphone|关机 开机 耳机 只有 才 只能|91
你的手机怎么关机了？|Pourquoi ton téléphone est éteint ?
没电了，只有回家才能开机。|Plus de batterie. Je ne pourrai le rallumer qu’à la maison.
= internet|Sur Internet|上网 网站 关注 游戏 常 常常|6 19
这个网站怎么打不开？|Pourquoi ce site ne s’ouvre pas ?
你总是上网玩儿游戏，休息一下吧！|Tu joues tout le temps en ligne, repose-toi un peu !
= infos|Les nouvelles|新闻 报纸 节目 听说 根据 关于|28
根据新闻，明天会刮大风。|D’après les nouvelles, il y aura beaucoup de vent demain.
那我们别去爬山了，在家看节目吧。|Alors n’allons pas marcher en montagne, restons regarder une émission à la maison.
= recemment|Récemment|最近 刚 刚刚 不久 突然 前天|18
最近怎么没看见小王？|Pourquoi on ne voit pas Xiao Wang en ce moment ?
他前天刚从上海回来。|Il n’est rentré de Shanghai qu’avant-hier.
= monde|Le monde|到处 好多 几乎 比较 越 挺|49
这里到处都是人！|Il y a du monde partout ici !
是啊，越到周末人越多。|Oui, plus on approche du week-end, plus il y a de monde.
= opinions|Les opinions|相信 奇怪 其实 当然 有用 好像|38
在你看来，他说的话能相信吗？|À ton avis, on peut croire ce qu’il dit ?
当然能，其实他这个人挺好的。|Bien sûr, en fait c’est quelqu’un de bien.
= entraide|S’entraider|关心 身边 受 受到 心里 有关|53
你的病好了吗？|Tu es guéri ?
好了。在朋友们的关心和帮助下，我现在很健康。|Oui. Grâce à l’attention et à l’aide de mes amis, je suis en bonne santé maintenant.
= dates|Les dates|后天 后年 前年 刻 除了 节|44
你哪天有时间？|Quel jour es-tu disponible ?
除了后天以外，我都有时间。|Je suis libre tous les jours sauf après-demain.
= separations|Se séparer|分开 直到 又 只2 只是 面前|30
你们是什么时候分开的？|Quand vous êtes-vous séparés ?
去年，可是直到现在，我们还是好朋友。|L’année dernière, mais jusqu’à aujourd’hui, nous sommes restés bons amis.

# 6|6|文化与传统|wén huà yǔ chuán tǒng|Culture et traditions
= fetes|Les fêtes|节日 过节 过 新年 礼物 晚会|9
新年快到了，你想要什么礼物？|Le Nouvel An approche, quel cadeau veux-tu ?
不用送礼物，大家一起吃点儿什么就行。|Pas besoin de cadeau, il suffit qu’on mange quelque chose tous ensemble.
= artistes|Les artistes|画家 画 名人 有名 音乐 表演|2
他是谁？|Qui est-ce ?
他是一位非常有名的中国画家。|C’est un peintre chinois très célèbre.
= photos|Les photos|照片 拍照 照 照相 相机 张|72
你带相机了吗？我想照张照片。|Tu as pris l’appareil photo ? Je voudrais prendre une photo.
带了，大家笑着看这里！|Oui ! Tout le monde regarde ici en souriant !
= sport|Le sport|锻炼 体育馆 球场 网球 羽毛球 最好|58
我想锻炼身体，可是一个人没意思。|Je voudrais faire de l’exercice, mais tout seul, ce n’est pas amusant.
我想出了一个好办法：周末我们一起去打羽毛球吧！|J’ai trouvé une bonne idée : allons jouer au badminton ensemble ce week-end !
= competition|La compétition|比赛 运动会 运动员 得分 得1 加|77
昨天的比赛谁得了第一？|Qui a fini premier à la compétition d’hier ?
我哥哥，他比别的运动员早到一分钟。|Mon grand frère, il est arrivé une minute avant les autres athlètes.
= nord-sud|Le Nord et le Sud|北方 南方 东方 西方 不同 差不多|22
北方人和南方人的生活一样吗？|La vie est-elle la même dans le Nord et dans le Sud ?
其实有很多不同，比如北方人更爱吃面条。|En fait, il y a beaucoup de différences : par exemple, les gens du Nord préfèrent les nouilles.
= regions|Les régions|国家 东北 东南 西北 西南 地点|56
成都在哪儿？|Où se trouve Chengdu ?
在中国的西南，是一个很漂亮的大城市。|Dans le sud-ouest de la Chine. C’est une très belle grande ville.
= invite|Être invité|做客 名单 种 子 中 句|37
名单上有十五个客人。|Il y a quinze invités sur la liste.
看来我们要多做几种菜。|On dirait qu’il va falloir préparer quelques plats de plus.
`

/** Stations de révision entre deux lignes : identifiant, titre, station de chaque ligne. */
const CORRESPONDANCES: [string, string, string, string][] = [
  ['corr-sante', 'Santé et sport', 'hopital', 'sport'],
  ['corr-saisons', 'Vêtements et saisons', 'essayer', 'saisons'],
  ['corr-contacts', 'Amis et téléphone', 'amis', 'telephone'],
  ['corr-voyages', 'Vacances et voyages', 'vacances', 'voyage'],
  ['corr-choix', 'Solutions et choix', 'solutions', 'choisir'],
  ['corr-ville', 'Ville et nature', 'environnement', 'ville'],
]

export type Replique = {
  zh: string
  fr: string
  /** blocs de la phrase à remettre dans l'ordre, s'il y en a */
  blocs?: string[]
  /** trou de grammaire : texte avant et après, choix (le bon en premier) */
  trou?: { avant: string; apres: string; choix: string[] }
}

/** Lit une réplique brute : retire les marques de trou et de blocs. */
export function lireReplique(brut: string, fr: string): Replique {
  const r: Replique = { zh: brut, fr }
  const m = brut.match(/\[([^\]]+)\]/)
  if (m) {
    const choix = m[1].split('/')
    const [avant, apres] = brut.split(m[0])
    r.trou = { avant: avant.replace(/ /g, ''), apres: apres.replace(/ /g, ''), choix }
    r.zh = avant + choix[0] + apres
  }
  if (r.zh.includes(' ')) r.blocs = r.zh.split(' ').filter(Boolean)
  r.zh = r.zh.replace(/ /g, '')
  return r
}
export type Ligne = {
  id: string
  numero: number
  /** nom affiché : le numéro, avec la lettre de la branche s'il y en a une (1A, 1B, 2…) */
  code: string
  hanzi: string
  pinyin: string
  fr: string
  branche: string
  arrets: string[]
}
export type Arret = {
  id: string
  type: 'station' | 'correspondance' | 'terminus'
  /** lignes desservies (deux pour une correspondance) */
  lignes: string[]
  titre: string
  words: string[]
  grammaire: number[]
  dialogue: Replique[]
  /** 2 : nouveau déroulé de station (leçon type) */
  format?: 2
}

export const VILLE = { nom: 'Chengdu', hanzi: '成都', niveau: 'HSK 3' }

function parse() {
  const lignes: Ligne[] = []
  const arrets: Arret[] = []
  for (const line of RAW.split('\n')) {
    if (!line.trim()) continue
    if (line.startsWith('# ')) {
      const [id, numero, hanzi, pinyin, fr, branche = ''] = line.slice(2).split('|')
      lignes.push({ id, numero: Number(numero), code: id.toUpperCase(), hanzi, pinyin, fr, branche, arrets: [] })
    } else if (line.startsWith('= ')) {
      const [id, titre, words, points] = line.slice(2).split('|')
      const ligne = lignes[lignes.length - 1]
      arrets.push({ id, type: 'station', lignes: [ligne.id], titre, words: words.split(' '), grammaire: points.split(' ').map(Number), dialogue: [] })
      ligne.arrets.push(id)
    } else {
      const [zh, fr] = line.split('|')
      arrets[arrets.length - 1].dialogue.push(lireReplique(zh, fr))
    }
  }

  const byId = Object.fromEntries(arrets.map((a) => [a.id, a]))
  const ligneDe = (id: string) => lignes.find((l) => l.arrets.includes(id))!
  // Mots d'une station et des deux qui la précèdent
  const recents = (id: string) => {
    const { arrets: ids } = ligneDe(id)
    const i = ids.indexOf(id)
    return ids.slice(Math.max(0, i - 2), i + 1).flatMap((x) => byId[x].words)
  }
  const corr: Arret[] = CORRESPONDANCES.map(([id, titre, a, b]) => ({
    id,
    type: 'correspondance',
    lignes: [ligneDe(a).id, ligneDe(b).id],
    titre,
    words: [...recents(a), ...recents(b)],
    grammaire: [],
    dialogue: [],
  }))
  const termini: Arret[] = lignes.map((l) => ({
    id: `terminus-${l.id}`,
    type: 'terminus',
    lignes: [l.id],
    titre: 'Terminus',
    words: l.arrets.flatMap((id) => byId[id].words),
    grammaire: l.arrets.flatMap((id) => byId[id].grammaire),
    dialogue: [],
  }))
  CORRESPONDANCES.forEach(([id, , ...stations]) => {
    for (const st of stations) {
      const l = ligneDe(st)
      l.arrets.splice(l.arrets.indexOf(st) + 1, 0, id)
    }
  })
  lignes.forEach((l) => l.arrets.push(`terminus-${l.id}`))
  return { lignes, arrets: [...arrets, ...corr, ...termini] }
}

export const { lignes: LIGNES, arrets: ARRETS } = parse()

/**
 * Leçon type du nouveau déroulé, à valider avant de réécrire les stations.
 * Hors du plan (aucune ligne ne la dessert) : on l'ouvre avec ?demo dans l'adresse.
 */
export const DEMO: Arret = {
  id: 'demo-matin',
  type: 'station',
  lignes: ['1a'],
  titre: 'Le matin',
  words: ['起来', '洗澡', '刷', '牙刷'],
  grammaire: [5],
  format: 2,
  dialogue: [
    lireReplique('快起来！已经七点了。', 'Lève-toi vite ! Il est déjà sept heures.'),
    lireReplique('我起来了。我先去洗[个/的/们]澡。', 'Je suis debout. Je vais d’abord prendre une douche.'),
    lireReplique('洗完澡 别 忘了 刷牙。', 'Après la douche, n’oublie pas de te brosser les dents.'),
    lireReplique('好的。可是我的牙刷在哪儿？', 'D’accord. Mais où est ma brosse à dents ?'),
  ],
}

export const ARRET_BY_ID: Record<string, Arret> = Object.fromEntries([...ARRETS, DEMO].map((a) => [a.id, a]))
export const LIGNE_BY_ID: Record<string, Ligne> = Object.fromEntries(LIGNES.map((l) => [l.id, l]))
