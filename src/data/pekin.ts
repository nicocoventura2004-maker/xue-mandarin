// Le métro de Pékin : les mots et la grammaire des niveaux 1 et 2 (programme officiel HSK 3.0, novembre 2025).
// 5 lignes par thème. Dans chaque ligne, le niveau 1 vient d'abord, puis le niveau 2.
//
// Même format que Chengdu (en tête de metro.ts) :
// Une ligne :   # identifiant | numéro | nom chinois | pinyin | nom français
// Une station : = identifiant | titre | mots (identifiants de hsk3.ts) | point de grammaire (ou rien)
//               puis les 4 répliques du dialogue : phrase chinoise | traduction
//   [块/岁/本] : le trou de l'exercice de grammaire, bonne réponse en premier ;
//   des espaces : les blocs de la phrase à remettre dans l'ordre (une seule réplique, de 3 à 6 blocs).
//   Seulement des caractères des niveaux 1 et 2 (A_LIRE_NIVEAU12 de officiel.ts), plus ceux des mots de la
//   station : c'est testé.
// Points de grammaire : 1000 + numéro officiel au niveau 1, 2000 + numéro au niveau 2 (voir grammaire12.ts).
// Identifiants : « pk- » devant chaque station, « p1 » à « p5 » pour les lignes. Ils ne changent plus une fois publiés.
// Dialogues rédigés par IA, puis relus (voir PLAN.md, partie 5).

export const RAW_PEKIN = `
# p1|1|我和大家|wǒ hé dà jiā|Moi et les autres
= pk-bonjour|Bonjour|你好 你 我|1009
你好！|Bonjour !
你好！你是小红吗？|Bonjour ! Tu es Xiaohong ?
是，[我/你/它]是小红。|Oui, je suis Xiaohong.
我 是 小明。|Moi, c’est Xiaoming.
= pk-merci|Merci et au revoir|谢谢 不客气 再见|1045
[下/有/是]雨了，我要回家了。|Il pleut, je rentre à la maison.
好的，这是你的书。|D’accord, voici ton livre.
谢谢！再见！|Merci ! Au revoir !
不客气。 明天 见！|De rien. À demain !
= pk-pardon|Pardon|对不起 没关系 没事|1020
对不起，我来晚了。|Pardon, je suis en retard.
没关系，电影还[没/不/很]开始。|Ce n’est pas grave, le film n’a pas encore commencé.
你没事吧？|Tout va bien ?
我 没事， 谢谢！|Ça va, merci !
= pk-qui|Qui est-ce ?|是 谁 他|1052
他是谁？|Qui est-ce ?
他[是/有/在]我哥哥。|C’est mon grand frère.
他 是 老师 吗？|Il est professeur ?
不是，他是学生。|Non, il est étudiant.
= pk-elle|Elle|她 吗 不|1047
她是你妹妹[吗/呢/的]？|C’est ta petite sœur ?
不是，她是我的朋友。|Non, c’est mon amie.
她 是 中国人 吗？|Elle est chinoise ?
是，她是中国人。|Oui, elle est chinoise.
= pk-nom|Le nom|名字 什么 请问|1048
请问，你叫[什么/谁/哪]名字？|Excuse-moi, comment tu t’appelles ?
我叫小明。你呢？|Je m’appelle Xiaoming. Et toi ?
我 叫 小红。|Je m’appelle Xiaohong.
你的名字很好听！|Ton prénom est très joli !
= pk-rencontre|Faire connaissance|认识 高兴 很|1043
你好，我是小红。|Bonjour, je suis Xiaohong.
认识你很高兴！|Ravi de te connaître !
我也[很/是/在]高兴。|Moi aussi, je suis très content.
我们 是 朋友 了。|Maintenant, nous sommes amis.
= pk-vous|Vous|您 请 也|1019
您好！请进。|Bonjour ! Entrez, je vous prie.
谢谢。我是小红的老师。|Merci. Je suis la professeure de Xiaohong.
我[也/还/都]是老师！|Moi aussi, je suis professeur !
请 坐， 请 喝茶。|Asseyez-vous, prenez du thé.
= pk-nous|Nous et vous|们 我们 你们|1002
同学[们/边/个]，你们好！|Bonjour, les élèves !
老师好！|Bonjour, professeur !
你们 是 新 同学 吗？|Vous êtes de nouveaux élèves ?
是，我们是新来的。|Oui, nous venons d’arriver.
= pk-eux|Eux et elles|他们 她们 都|1016
他们是谁？|Qui sont-ils ?
他们[都/很/太]是我的同学。|Ce sont tous mes camarades de classe.
她们呢？|Et elles ?
她们 都 是 我的 朋友。|Ce sont toutes mes amies.
= pk-amis|Les amis|朋友 的 大家|1024
这是我[的/们/吗]朋友，小明。|Voici mon ami, Xiaoming.
大家好！|Bonjour à tous !
你好！你是小红的同学吗？|Bonjour ! Tu es un camarade de classe de Xiaohong ?
不是， 我 是 她的 好朋友。|Non, je suis son meilleur ami.
= pk-pays|Les pays|中国 国 人|1029
你是哪国人？|Tu viens de quel pays ?
我是[中国/中国的/国]人。你呢？|Je suis chinoise. Et toi ?
我 不是 中国人。|Moi, je ne suis pas chinois.
你的汉语很好！|Ton chinois est très bon !
= pk-famille|La famille|爸爸 妈妈 家人|1053
你家有几口人？|Vous êtes combien dans ta famille ?
我家[有/是/在]三口人：爸爸、妈妈和我。|Nous sommes trois : papa, maman et moi.
你 想 你的 家人 吗？|Ta famille te manque ?
很想。我每天给妈妈打电话。|Beaucoup. J’appelle maman tous les jours.
= pk-freres|Frères et sœurs|哥哥 姐姐 弟弟 妹妹|1049
你有哥哥吗？|Tu as un grand frère ?
没有。我有一个姐姐，还有一个弟弟。|Non. J’ai une grande sœur, et aussi un petit frère.
你[有没有/是没是/有不有]妹妹？|Et une petite sœur, tu en as une ?
没有， 我 没有 妹妹。|Non, je n’ai pas de petite sœur.
= pk-enfants|Les enfants|儿子 女儿 岁|1036
你有孩子吗？|Tu as des enfants ?
有， 一个 儿子， 一个 女儿。|Oui, un fils et une fille.
他们几岁了？|Quel âge ont-ils ?
儿子五岁，女儿[三岁/是三/三个]。|Mon fils a cinq ans, ma fille trois.
= pk-petits|Les petits|孩子 小朋友 呢|1026
小朋友，你叫什么名字？|Mon petit, comment tu t’appelles ?
我叫小明。你[呢/吗/的]？|Je m’appelle Xiaoming. Et toi ?
我是小红，你妈妈的朋友。|Moi, c’est Xiaohong, une amie de ta maman.
妈妈 和 别的 孩子 在 外边。|Maman est dehors avec les autres enfants.
= pk-couple|En couple|男朋友 女朋友 爱|1038
你有男朋友吗？|Tu as un petit ami ?
有，他很爱我，每天给我[打电话/电话打/电话]。|Oui, il m’aime beaucoup, il m’appelle tous les jours.
你 也 有 女朋友 吗？|Et toi, tu as une petite amie ?
有，她是我的同学。|Oui, c’est une camarade de classe.
= pk-monsieur|Monsieur et madame|先生 女士 男 女|1039
这位先生是谁？|Qui est ce monsieur ?
他是我们的汉语老师，一个很好[的/是/很]人。|C’est notre professeur de chinois, quelqu’un de très bien.
那位 女士 也 是 老师 吗？|Et cette dame, elle est professeure aussi ?
是，我们有男老师，也有女老师。|Oui, nous avons des professeurs hommes et des professeures femmes.
= pk-animaux|Les animaux|狗 猫 它 它们|1015
你家有狗吗？|Tu as un chien chez toi ?
没有，我有两只猫。|Non, j’ai deux chats.
它们 可爱 吗？|Ils sont mignons ?
[非常/是/有]可爱！|Très mignons !
= pk-gouts|Ce qu’on aime|喜欢 想 觉得 知道|1005
你喜欢喝什么？|Qu’est-ce que tu aimes boire ?
我喜欢喝茶。现在我[想/觉得/知道]喝一杯牛奶。|J’aime le thé. Là, j’ai envie d’un verre de lait.
你 觉得 这个 茶 怎么样？|Comment tu trouves ce thé ?
很好喝！你知道它叫什么吗？|Il est très bon ! Tu sais comment il s’appelle ?
= pk-lequel|Lequel ?|哪 哪个 哪些|1008
这三本书，你喜欢哪本？|Parmi ces trois livres, lequel tu aimes ?
我喜欢这本。你呢，你喜欢[哪个/几个/多少]？|J’aime celui-ci. Et toi, lequel tu aimes ?
我 都 喜欢！|Je les aime tous !
哪些是你买的？|Lesquels as-tu achetés ?
= pk-prenom|Nom et prénom|姓 名 姓名|2007
您贵姓？|Quel est votre nom de famille ?
我姓高，叫高小红。|Je m’appelle Gao, Gao Xiaohong.
请 写 您的 姓名。|Écrivez votre nom complet, s’il vous plaît.
好，我[自己/我们/大家]写。|D’accord, je l’écris moi-même.
= pk-presenter|Présenter|介绍 外国 不好意思|2003
我来介绍一下，这是我的外国朋友。|Je fais les présentations : voici mon ami étranger.
你好！你的汉语说得真好！|Bonjour ! Tu parles vraiment bien chinois !
不好意思， 我的 汉语 还 不好。|Merci, mais mon chinois n’est pas encore très bon.
没关系。你可以[说说/说是/说的]你的国家吗？|Ce n’est rien. Tu peux nous parler un peu de ton pays ?
= pk-garcons|Garçons et filles|男孩儿 女孩儿 小孩儿|2009
那个小孩儿是男孩儿还是女孩儿？|Cet enfant, c’est un garçon ou une fille ?
是女孩儿，她叫小红。|C’est une fille, elle s’appelle Xiaohong.
她的眼睛[大大/很大大/大很]的，真漂亮！|Elle a de grands yeux, elle est vraiment jolie !
是啊， 大家 都 喜欢 她。|Oui, tout le monde l’aime.
= pk-maries|Mari et femme|丈夫 妻子 笑|2031
你见过她丈夫吗？|Tu as déjà vu son mari ?
见[过/着/的]，他很爱笑。|Oui, il rit souvent.
他的 妻子 也 很 爱笑。|Et sa femme aussi aime rire.
是啊，他们都很快乐。|Oui, ils sont très heureux.
= pk-anniversaire|L’anniversaire|生日 快乐 从小 小时候|2065
生日快乐！|Joyeux anniversaire !
谢谢！你[是/有/在]怎么知道的？|Merci ! Comment tu l’as su ?
我们 从小 就是 朋友 啊！|On est amis depuis l’enfance !
对，小时候我们天天一起玩。|C’est vrai, petits, on jouait ensemble tous les jours.
# p2|2|一天|yì tiān|La journée
= pk-chiffres|Un, deux, trois|一 二 三|1011
一、二、三，我们走吧！|Un, deux, trois, on y va !
等一下，我有[两/二/第二]个包。|Attends, j’ai deux sacs.
我 来 帮 你。|Je vais t’aider.
谢谢！你真好。|Merci ! Tu es vraiment gentil.
= pk-numeros|Les numéros|四 五 六 七|1044
今天几号？|On est le combien aujourd’hui ?
今天[七号/是七/七个]，星期四。|Aujourd’hui, c’est le 7, un jeudi.
你的房间是多少号？|Ta chambre, c’est quel numéro ?
我的 房间 是 五六四。|Ma chambre, c’est la 564.
= pk-dix|Jusqu’à dix|八 九 十 零|1032
你有多少本书？|Combien de livres as-tu ?
不多，[十本/本十/十个本]。我妹妹有八本，我弟弟有九本。|Pas beaucoup, dix. Ma petite sœur en a huit, mon petit frère neuf.
小明呢？|Et Xiaoming ?
他 一本 也 没有， 是 零！|Il n’en a aucun : zéro !
= pk-cent|Cent et mille|百 千 两1|1013
我要两[杯/个/本]茶。|Je voudrais deux thés.
好的，两杯，一百块。|D’accord, deux tasses, cent yuans.
一百块？太贵了！|Cent yuans ? C’est trop cher !
不贵， 别的店 卖 一千块！|Ce n’est pas cher, ailleurs c’est mille yuans !
= pk-combien|Combien et la moitié|几 一半 第|1068
这是你第几次来中国？|C’est ta combientième visite en Chine ?
[第/是/几]一次。我会住一年。|La première. Je vais rester un an.
你 在 这儿 学 汉语 吗？|Tu apprends le chinois ici ?
对，一半时间学汉语，一半时间工作。|Oui, la moitié du temps j’étudie le chinois, l’autre moitié je travaille.
= pk-heure|Quelle heure est-il ?|现在 时间 时候|1070
现在几点？|Quelle heure est-il ?
现在八点[半/一半/分]。|Il est huit heures et demie.
你什么时候有时间？|Quand est-ce que tu as du temps ?
我 下午 三点 有 时间。|J’ai du temps à trois heures de l’après-midi.
= pk-duree|Minutes et heures|分钟 小时 再|1018
我们走吧！|Allons-y !
再等五分钟，好吗？|Encore cinq minutes, d’accord ?
你 已经 说了 一个 小时 了！|Ça fait une heure que tu dis ça !
对不起，我们明天[再/在/都]来吧。|Pardon, on reviendra demain.
= pk-matin|Le matin|早上 上午 早|1040
早！|Bonjour !
早！你几点上班？|Bonjour ! Tu commences à quelle heure ?
我[早上八点/八点早上/上班八点]上班。|Je commence à huit heures du matin.
我 上午 也 很 忙。|Moi aussi, je suis occupée le matin.
= pk-midi-soir|Midi et soir|中午 下午 晚上|1042
中午我们一起吃饭吧！|Déjeunons ensemble à midi !
中午不可以，我[去/是/很]学校。|Pas à midi, je vais à l’école.
那 晚上 呢？|Et ce soir ?
好啊，下午我有课，晚上见！|D’accord, j’ai cours l’après-midi, à ce soir !
= pk-hier-demain|Hier et demain|今天 明天 昨天|1063
昨天很冷，今天热[了/的/过]。|Hier il faisait froid, aujourd’hui il fait plus chaud.
明天呢？|Et demain ?
明天会下雨。|Demain, il va pleuvoir.
那 我们 今天 出去 玩 吧！|Alors sortons aujourd’hui !
= pk-semaine|La semaine|星期 星期日 星期天|1069
今天星期几？|Quel jour sommes-nous ?
今天[星期六/六星期/星期第六]，明天星期日。|Aujourd’hui, c’est samedi, et demain dimanche.
星期天 你 做 什么？|Que fais-tu dimanche ?
我在家看电视。|Je regarde la télé à la maison.
= pk-annees|Les années|年 今年 去年 明年|1014
你在中国住了几[年/个年/年个]了？|Ça fait combien d’années que tu vis en Chine ?
我是去年来的，一年了。|Je suis arrivée l’an dernier, ça fait un an.
今年 你 回 国 吗？|Tu rentres dans ton pays cette année ?
不回，明年回。|Non, l’année prochaine.
= pk-date|Le mois et le jour|月 号 天|2075
你的生日是几月几号？|Ton anniversaire, c’est quel jour ?
[五月/五个月/第五月]八号。|Le 8 mai.
那 还有 十天！|Alors c’est dans dix jours !
对，那天我请你们吃饭。|Oui, ce jour-là je vous invite à manger.
= pk-dormir|Dormir|白天 睡 睡觉|2053
你白天睡觉吗？|Tu dors dans la journée ?
不睡。我晚上睡[八个小时/小时八个/八小时个]。|Non. La nuit, je dors huit heures.
我 只 睡 六个 小时。|Moi, je ne dors que six heures.
太少了！|C’est trop peu !
= pk-lever|Se lever|起床 休息 晚|1050
小明，[快/很/是]起床！|Xiaoming, lève-toi vite !
今天星期天，我想休息。|C’est dimanche, je veux me reposer.
已经十点了，太晚了！|Il est déjà dix heures, c’est trop tard !
好， 我 起床 了！|Bon, je me lève !
= pk-manger|Manger et boire|吃 喝 饭|1030
你吃饭了吗？|Tu as mangé ?
还没有。|Pas encore.
我们去[吃饭/饭吃/吃的饭]吧！|Allons manger !
好， 我 还 想 喝 茶。|D’accord, et je veux aussi boire du thé.
= pk-repas|Les trois repas|早饭 午饭 晚饭|2017
你吃早饭了吗？|Tu as pris ton petit-déjeuner ?
没有，我[常常/多/真常]不吃早饭。|Non, souvent je ne prends pas de petit-déjeuner.
那你 午饭 要 多吃 一点儿。|Alors mange un peu plus au déjeuner.
好，晚饭也来我家吃吧！|D’accord, et viens aussi dîner chez moi !
= pk-cuisine|Faire la cuisine|做饭 米饭 做|2047
谁做饭？|Qui fait la cuisine ?
今天我来做。|Aujourd’hui, c’est moi.
你 会 做 什么？|Qu’est-ce que tu sais faire ?
米饭！我做[的/了/是]米饭很好吃。|Du riz ! Le riz que je fais est très bon.
= pk-nouilles|Nouilles et raviolis|面条儿 饺子 包子|2056
你要面条儿[还是/也是/和]饺子？|Tu veux des nouilles ou des raviolis ?
饺子！|Des raviolis !
我 也 想 吃 包子。|Moi, j’ai aussi envie de petits pains farcis.
好，饺子和包子都要。|D’accord, on prend des raviolis et des petits pains.
= pk-marche|Au marché|鸡蛋 菜 水果|1023
你买什么了？|Qu’as-tu acheté ?
我买了鸡蛋[和/也/都]菜。|J’ai acheté des œufs et des légumes.
没 买 水果 吗？|Tu n’as pas acheté de fruits ?
忘了！我明天再去买。|J’ai oublié ! J’y retournerai demain.
= pk-pommes|Les pommes|苹果 好吃 牛奶|1051
这个苹果[太/是/有]好吃了！|Cette pomme est délicieuse !
是吗？我也吃一个。|Ah oui ? J’en prends une aussi.
你 要 喝 牛奶 吗？|Tu veux du lait ?
不要，谢谢。|Non, merci.
= pk-the|Le thé et l’eau|茶 水 杯子|1025
你喝茶吗？|Tu veux du thé ?
不喝了，我喝[了/着/是]三杯了。|Non merci, j’en ai déjà bu trois tasses.
那 喝 点儿 水 吧。|Alors bois un peu d’eau.
好，我的杯子呢？|D’accord, où est ma tasse ?
= pk-chambre|La chambre|房间 桌子 椅子 住|1055
你住在哪儿？|Où habites-tu ?
我住在学校。我的房间很小。|J’habite à l’école. Ma chambre est petite.
房间里[有/是/在]什么？|Qu’y a-t-il dans la chambre ?
有 桌子， 也 有 椅子。|Il y a une table et des chaises.
= pk-tele|La télévision|电视 有 没有|1066
你家有电视吗？|Vous avez une télé chez toi ?
有，但是我没有时间看。|Oui, mais je n’ai pas le temps de la regarder.
你 弟弟 呢？|Et ton petit frère ?
他看电视[呢/吗/吧]。|Il est en train de regarder la télé.
= pk-en-train|En train de|在 正在 了|1017 1065
喂，你在做什么呢？|Allô, tu fais quoi ?
我[正在/再/正再]吃饭。你呢？|Je suis en train de manger. Et toi ?
我吃了，现在在休息[呢/吗/吧]。|J’ai mangé, là je me repose.
那 我 一会儿 给你 打电话。|Alors je t’appelle tout à l’heure.
= pk-viande|Viande et poisson|肉 鱼 洗|2016
肉和鱼你买了吗？|Tu as acheté la viande et le poisson ?
买了，我[已经/正在/快要]洗了。|Oui, je les ai déjà lavés.
你 真 快！|Tu es rapide !
我们晚上吃鱼吧。|Mangeons du poisson ce soir.
= pk-boissons|Les boissons|红茶 绿茶 奶茶 咖啡|2014
你喜欢喝什么？|Qu’est-ce que tu aimes boire ?
我喜欢红茶，也喜欢绿茶。|J’aime le thé noir, et aussi le thé vert.
你 不 喝 咖啡 吗？|Tu ne bois pas de café ?
不喝。我[最/多/真最]喜欢奶茶！|Non. Ce que je préfère, c’est le thé au lait !
= pk-nuit|Au lit|床 门 已经 快要|2043
已经十一点了，你还不上床？|Il est déjà onze heures, tu ne vas pas au lit ?
我快要睡觉[了/的/过]。|Je vais bientôt me coucher.
请 你 关 门。|Ferme la porte, s’il te plaît.
好的，明天见！|D’accord, à demain !
# p3|3|出门|chū mén|En ville
= pk-magasin|Au magasin|买 多少 钱|1067
你好，这个杯子多少钱？|Bonjour, combien coûte cette tasse ?
不贵，十八[块/岁/本]钱。|Pas cher, dix-huit yuans.
我 想 买 两个。|J’en voudrais deux.
好的，两个三十六块。|D’accord, les deux font trente-six yuans.
= pk-prix|Le prix|卖 块 贵 便宜|2077
这件衣服多少钱？|Combien coûte ce vêtement ?
一百[多/很/个]块。|Un peu plus de cent yuans.
太贵了！便宜一点儿吧。|C’est trop cher ! Un peu moins cher, s’il vous plaît.
好， 九十块 卖 给 你。|D’accord, je vous le vends quatre-vingt-dix yuans.
= pk-librairie|La librairie|商店 店 书店|1056
你去哪儿？|Où vas-tu ?
我去书店[买/的/在]书。|Je vais à la librairie acheter des livres.
书店 旁边 有 商店 吗？|Il y a un magasin à côté de la librairie ?
有，那个店很大。|Oui, et il est très grand.
= pk-affaires|Ces affaires|东西 这些 那些|1010
这些东西是谁的？|À qui sont ces affaires ?
[这些/这个些/些这]是我的，那些是小明的。|Celles-ci sont à moi, celles-là à Xiaoming.
你 买了 很多 东西！|Tu as acheté beaucoup de choses !
是啊，明天是我妈妈的生日。|Oui, demain c’est l’anniversaire de ma mère.
= pk-vetements|Les vêtements|件 衣服 穿|1012
你今天穿的衣服真好看！|Tes vêtements sont très beaux aujourd’hui !
谢谢！这是我新买的。|Merci ! Je viens de les acheter.
我 也 想 买 一件。|J’aimerais en acheter un aussi.
我买了两[件/个/本]，给你一件吧！|J’en ai acheté deux, je t’en donne un !
= pk-celui|Celui-ci, celui-là|这 这个 那个|2035
这是谁的手机？|À qui est ce téléphone ?
这个是我[的/了/是]，那个是小明的。|Celui-ci est à moi, celui-là à Xiaoming.
那个 手机 很 新。|Le sien est tout neuf.
对，他昨天买的。|Oui, il l’a acheté hier.
= pk-ici|Ici et là-bas|这里 那里 这儿 那儿|1054
请问，这儿是学校吗？|Excusez-moi, c’est ici l’école ?
不是，这里是医院。|Non, ici c’est l’hôpital.
学校 在 哪儿？|Où est l’école ?
在那儿！那里[是/很/在]学校。|Là-bas ! C’est l’école, là-bas.
= pk-chercher|Chercher|哪里 哪儿 找|1021
你在哪里？|Où es-tu ?
我[在/是/有]家里找手机。|Je cherche mon téléphone à la maison.
它 在 桌子上 吗？|Il est sur la table ?
不在。哪儿都没有！|Non. Il n’est nulle part !
= pk-dedans|Dedans et dehors|里 外 外边|1034
外边很冷，你进来吧。|Il fait froid dehors, entre.
谢谢。[房间里/里房间/房间在里]很热。|Merci. Il fait chaud dans la pièce.
门外 有 人 找 你。|Quelqu’un te demande à la porte.
好，我去看看。|D’accord, je vais voir.
= pk-dessus|Dessus, dessous|上 下 前 后|1003
我的书呢？|Où est mon livre ?
在桌子[上/上里/在上]。|Sur la table.
桌子 下 也 有 一本。|Il y en a un aussi sous la table.
好，我前后都找找。|D’accord, je cherche devant et derrière.
= pk-cotes|De ce côté|这边 那边 边|1033
小红，我[在/是/有]这边！|Xiaohong, je suis ici !
我看见你了！|Je te vois !
你 那边 人 多 吗？|Il y a du monde de ton côté ?
很多。那我们在路边见吧。|Beaucoup. Alors retrouvons-nous au bord de la route.
= pk-restaurant|Au restaurant|饭店 坐 个|2011
你好！你们几[位/本/条]？|Bonjour ! Vous êtes combien ?
三个人。|Trois personnes.
请 坐 这儿。|Asseyez-vous ici.
这个饭店人真多！|Il y a vraiment du monde dans ce restaurant !
= pk-voiture|La voiture|车 出租车 开车|1057
你怎么去机场？|Comment vas-tu à l’aéroport ?
我[坐/是/在]出租车去。|J’y vais en taxi.
你 不 开车 吗？|Tu ne conduis pas ?
我没有车。|Je n’ai pas de voiture.
= pk-train|Le train et l’avion|火车 飞机 开|1062
火车几点开？|À quelle heure part le train ?
已经开[了/的/过]！|Il est déjà parti !
那 我们 坐 飞机 吧。|Alors prenons l’avion.
飞机太贵了。|L’avion, c’est trop cher.
= pk-aller|Aller et venir|去 来 到|2036
你什么时候到？|Tu arrives quand ?
我 明天 到。|J’arrive demain.
明天你来我家吗？|Demain, tu viens chez moi ?
不去了，我先回家，晚上再过去[找/在/是]你。|Non, je rentre d’abord chez moi, je passerai te voir ce soir.
= pk-commerces|Les commerces|商场 饭馆 酒店 药店|2041
你家旁边有什么？|Qu’y a-t-il près de chez toi ?
有商场、饭馆、药店[什么的/的什么/什么]。|Un centre commercial, des restaurants, une pharmacie, ce genre de choses.
有 酒店 吗？|Il y a un hôtel ?
有，商场后面就有一个。|Oui, il y en a un juste derrière le centre commercial.
= pk-couleurs|Les couleurs|颜色 白色 黑色 红色|2058
你喜欢什么颜色？|Quelle couleur aimes-tu ?
我喜欢白色和黑色。|J’aime le blanc et le noir.
你 有 红色的 衣服 吗？|Tu as des vêtements rouges ?
没有，我的衣服都[是/有/很]黑色的。|Non, mes vêtements sont tous noirs.
= pk-bus|Le bus ou le taxi|打车 公交车 车站|2025 2061
我们坐公交车还是打车？|On prend le bus ou un taxi ?
打车[比/跟/和]坐公交车快。|Le taxi est plus rapide que le bus.
但是公交车比打车[便宜/很便宜/便宜很]。|Mais le bus est moins cher que le taxi.
车站 就在 前面。|L’arrêt est juste devant.
= pk-billets|Les billets|机场 机票 票 门票|2062
你买机票了吗？|Tu as acheté ton billet d’avion ?
买了，比火车票贵[五百块/很多块/五百块多]。|Oui, il est cinq cents yuans plus cher que le billet de train.
我们 几点 去 机场？|À quelle heure on part à l’aéroport ?
十点。门票我也买好了。|À dix heures. Les billets d’entrée, je les ai aussi achetés.
= pk-a-pied|À pied|路 路上 走 走路|2063
我们走路去吧。|Allons-y à pied.
走路[没有/不是/不有]坐车快。|À pied, c’est moins rapide qu’en voiture.
没关系， 路上 可以 看看。|Pas grave, on peut regarder en route.
好，走吧！这条路很漂亮。|D’accord, allons-y ! Cette rue est très jolie.
= pk-loin|Loin ou près|远 近 离|2021
你家离学校远吗？|Ta maison est loin de l’école ?
不远，很近。|Pas loin, tout près.
[从/离/往]我家到学校，走路十分钟。|De chez moi à l’école, c’est dix minutes à pied.
那 真 近！|C’est vraiment près !
= pk-direction|La direction|往 左 右|2022
请问，书店怎么走？|Excusez-moi, comment aller à la librairie ?
[往/在/从]前走，到了路口往右。|Allez tout droit, et au carrefour, à droite.
往 左 吗？|À gauche ?
不是左，是右。|Pas à gauche, à droite.
= pk-gauche-droite|À gauche, à droite|左边 右边 旁边|2002
你在哪儿？|Où es-tu ?
我在商店旁边。|À côté du magasin.
左边 还是 右边？|À gauche ou à droite ?
[左边/边左/左面边]，我看见你了！|À gauche, je te vois !
= pk-positions|Devant, derrière|前面 后面 上面 下面|2001
你的包在哪儿？|Où est ton sac ?
在椅子[下面/面下/下边面]。|Sous la chaise.
上面 那个 是 谁的？|Et celui qui est dessus, il est à qui ?
是小明的。他坐在我后面，你前面。|À Xiaoming. Il est assis derrière moi, devant toi.
= pk-entree|À l’entrée|里面 外面 门口|2060
外面下雨了，你进来吧。|Il pleut dehors, entre.
里面人太多了。我在门口等你。|Il y a trop de monde dedans. Je t’attends à l’entrée.
门口[站着/着站/站了着]很多人呢！|Il y a plein de gens debout à l’entrée !
好吧， 我 进去。|Bon, j’entre.
= pk-rentrer|Rentrer|回来 回去 出门|2049
已经十点了，我要回去了。|Il est déjà dix heures, je dois rentrer.
好，明天还来吗？|D’accord, tu reviens demain ?
明天 我 不 出门。|Demain, je ne sors pas.
那星期一再回[来/去/到]吧！|Alors reviens lundi !
= pk-entrer|Entrer et sortir|进 出 进来 进去|2050
老师，我可以进来吗？|Professeur, je peux entrer ?
进来吧，请坐[下/去/出]。小明呢？|Entre, assieds-toi. Et Xiaoming ?
他 在 外面， 不 想 进去。|Il est dehors, il ne veut pas entrer.
你出去叫他进来吧。|Va lui dire d’entrer.
= pk-sortir|Sortir et venir|出去 出来 过来|2051
你快过来看！|Viens vite voir !
什么事？|Qu’y a-t-il ?
猫 从 桌子下面 出来 了。|Le chat est sorti de sous la table.
它要跑[出去/去出/出到]了！|Il va s’enfuir dehors !
= pk-monter|Monter et descendre|上来 上去 下来 下去|2023
你在楼上吗？|Tu es en haut ?
在，你上来吧！|Oui, monte !
我 不上去了， 你 下来 吧。|Je ne monte pas, descends plutôt.
好，我[从/往/离]楼上下去。|D’accord, je descends.
# p4|4|学习和工作|xué xí hé gōng zuò|École et travail
= pk-ecoles|Les écoles|学校 小学 中学 大学|1001 1035
你在哪个学校？|Tu es dans quelle école ?
我上大学，这是我在大学的[第/是/几]一年。|Je suis à l’université, c’est ma première année.
你 妹妹 呢？|Et ta petite sœur ?
[我妹妹/很妹妹/妹妹了]上小学，弟弟上中学。|Ma petite sœur est à l’école primaire, mon petit frère au collège.
= pk-eleves|Les élèves|学生 小学生 中学生 大学生|2010
你们学校有多少学生？|Il y a combien d’élèves dans ton école ?
有[好多/好很/多好]学生，小学生、中学生都有。|Plein : des écoliers et des collégiens.
你 也 是 学生 吗？|Tu es élève aussi ?
我是大学生，在这儿工作。|Je suis étudiante, je travaille ici.
= pk-profs|Profs et camarades|老师 同学 本1|1028 2038
你的新学校怎么样？|Comment est ta nouvelle école ?
[老师和同学/老师同学和/和老师同学]都很好。|Les professeurs et les camarades sont très bien.
那位 是 谁？|Qui est-ce ?
他是[我的汉语老师/我汉语的老师/老师我的汉语]。他给了我一本书。|C’est mon professeur de chinois. Il m’a donné un livre.
= pk-apprendre|Apprendre|学 学习 汉语|1004 2039
你会说汉语吗？|Tu sais parler chinois ?
[会/是/在]一点儿。我在学习。|Un peu. J’apprends.
你 学了 多 长 时间？|Tu apprends depuis combien de temps ?
一年。[学汉语/汉语学/学的汉语]很有意思！|Un an. Apprendre le chinois, c’est très intéressant !
= pk-lire|Lire|读 读书 书|1041
你在做什么？|Que fais-tu ?
我在读书。|Je lis.
这本 书 好看 吗？|Ce livre est bien ?
很好看，我读了两[次/个/本]了。|Très bien, je l’ai lu deux fois.
= pk-ecrire|Écrire|写 字 汉字|2034
你会写汉字吗？|Tu sais écrire les caractères chinois ?
会写一些。|J’en sais écrire quelques-uns.
你的 名字 怎么 写？|Comment s’écrit ton nom ?
我写[好/很/是]了，这几个字就是我的名字。|Voilà, je l’ai écrit, ces caractères, c’est mon nom.
= pk-cours|Les cours|课 上课 下课 上学|1007
你今天上学吗？|Tu vas à l’école aujourd’hui ?
上， 我 上午 有 课。|Oui, j’ai cours ce matin.
几点上课？|Le cours commence à quelle heure ?
八点，十二点下课。下[了课/课了了/课的了]我们去吃饭吧。|À huit heures, et il finit à midi. Après le cours, allons manger.
= pk-question|Poser une question|问题 问 听|1058
老师，我可以问[你一个问题/一个问题你/你问题一个]吗？|Professeur, je peux vous poser une question ?
可以，你说吧，我听着呢。|Oui, vas-y, je t’écoute.
这个字 是 什么 意思？|Que veut dire ce caractère ?
我也不知道，你去问问别的同学吧。|Je ne sais pas non plus, demande à un autre camarade.
= pk-parler|Parler|说 说话 事|1022
你在[和/是/很]谁说话？|Avec qui tu parles ?
小明。他有事找我。|Xiaoming. Il a quelque chose à me demander.
他 说 什么 了？|Qu’est-ce qu’il a dit ?
他说明天不来了。|Il dit qu’il ne vient plus demain.
= pk-travail|Le travail|公司 工作 上班|1031
你在哪儿工作？|Où travailles-tu ?
在一个小公司。|Dans une petite entreprise.
你 每天 几点 上班？|À quelle heure tu commences chaque jour ?
九点。我觉得[工作很忙/很忙工作/工作忙很]，但是很有意思。|À neuf heures. Je trouve le travail très chargé, mais très intéressant.
= pk-ordinateur|L’ordinateur|忙 电脑 手机|1064 2040
你忙吗？|Tu es occupé ?
不忙，我[在/再/是]看手机。|Non, je regarde mon téléphone.
我的 电脑 有 问题。|Mon ordinateur a un problème.
我来看看。你的电脑[非常新/新非常/非常的新]啊！|Je vais voir. Ton ordinateur est tout neuf !
= pk-telephone|Au téléphone|电话 打电话 喂1|1027 2037
[喂/好/吗]，你好！是小红吗？|Allô, bonjour ! C’est Xiaohong ?
是我， 有 什么 事？|C’est moi, qu’est-ce qu’il y a ?
我想[请你吃饭/你请吃饭/请吃饭你]。|Je voudrais t’inviter à manger.
好啊！明天我给你打电话。|Avec plaisir ! Je t’appelle demain.
= pk-pouvoir|Pouvoir|可以 能 要|1006
我[可以/是/很]坐这儿吗？|Je peux m’asseoir ici ?
可以，请坐。|Oui, asseyez-vous.
你 能 帮 我 吗？|Tu peux m’aider ?
能，你要什么？|Oui, qu’est-ce qu’il te faut ?
= pk-comment|Comment ça va ?|怎么 怎么样 下班|1037
你今天怎么下班这么晚？|Pourquoi tu finis si tard aujourd’hui ?
工作太多了。|Trop de travail.
你 身体 怎么样？|Comment tu te sens ?
有点儿[累/是累/累很]，想休息。|Un peu fatiguée, j’ai envie de me reposer.
= pk-rentree|La rentrée|高中 开学 教室|2071
你们什么时候开学？|Quand est la rentrée ?
九月一号。我上高中了！|Le 1er septembre. J’entre au lycée !
你的 教室 在 哪儿？|Où est ta salle de classe ?
不知道，我[一/就/都]到学校就去找。|Je ne sais pas, je la chercherai dès que j’arriverai.
= pk-cartable|Le cartable|本子 书包 打开|2045 2012
你的本子呢？|Où est ton cahier ?
[本子/在本子/是本子]我写完了，在书包里。|Le cahier, je l’ai fini, il est dans mon cartable.
你 打开 书包 看看。|Ouvre ton cartable pour voir.
书包里还有一[包/本/条]东西，是你的吗？|Il y a aussi un paquet dans mon cartable, c’est à toi ?
= pk-sens|Le sens des mots|词 意思 懂|2048
这个词是什么意思？|Que veut dire ce mot ?
我也不知道。|Je ne sais pas non plus.
你 问 老师 吧。|Demande au professeur.
我问了，但是没听[懂/会/着]。|J’ai demandé, mais je n’ai pas compris.
= pk-examen|L’examen|考 考试 题|2052
明天考试，你准备好了吗？|Il y a un examen demain, tu es prête ?
准备好了。|Oui, je suis prête.
上次 你 考得 怎么样？|Comment ça s’est passé la dernière fois ?
考得[不错/不错的/得不错]，题我都会做。|Pas mal, je savais faire toutes les questions.
= pk-finir|Finir|错 完 开始|2019
你写完了吗？|Tu as fini d’écrire ?
写完了。|Oui.
我们 开始 看 吧。|Commençons à regarder.
等一下，我看看有没有错的，看完[再/在/都]开始。|Attends, je vérifie s’il y a des fautes, on commencera après.
= pk-dire|Dire et oublier|告诉 忘 希望|2066
妈妈[让/给/是]我告诉你，明天早点儿回家。|Maman m’a demandé de te dire de rentrer tôt demain.
好的，我不会忘的。|D’accord, je n’oublierai pas.
我 希望 你 别忘了。|J’espère que tu n’oublieras pas.
你说了三次了！|Tu l’as déjà dit trois fois !
= pk-cadeau|Le cadeau|帮 送 准备|2024 2067
明天是小明的生日，你准备了什么？|Demain c’est l’anniversaire de Xiaoming, qu’as-tu préparé ?
我[给/在/是]他准备了一本书。你呢？|Je lui ai préparé un livre. Et toi ?
我想送给[他一个杯子/一个杯子他/他杯子一个]。|Je voudrais lui offrir une tasse.
你 帮 我 看看 吧！|Aide-moi à choisir !
= pk-fatigue|Fatiguée|累 事情 网上|2064 2030
你看起来很累。|Tu as l’air fatiguée.
是啊，今天事情太多了，我做得[比别人多/多比别人/比多别人]。|Oui, il y avait trop à faire, j’en ai fait plus que les autres.
那你 别在 网上 看电影 了。|Alors arrête de regarder des films sur internet.
好，我去好好[地/的/得]休息。|D’accord, je vais bien me reposer.
= pk-parce-que|Parce que|但是 虽然 所以 因为|2069 2070
明天我们去看电影吧！|Allons voir un film demain !
[虽然/因为/所以]我很想去，但是我没有时间。|J’ai très envie d’y aller, mais je n’ai pas le temps.
你 为什么 没有 时间？|Pourquoi tu n’as pas le temps ?
因为明天考试，[所以/但是/虽然]我要学习。|Il y a un examen demain, alors je dois étudier.
= pk-pourquoi|Pourquoi ?|比 别1 为什么|2006 2027
你[为什么/什么/怎么样]不出去玩？|Pourquoi tu ne sors pas t’amuser ?
今天比昨天冷多了。|Aujourd’hui, il fait bien plus froid qu’hier.
那 我们 别 出去 了。|Alors ne sortons pas.
对，[因为/所以/但是]这个天气，大家都不出门。|Oui, à cause de ce temps, personne ne sort.
= pk-ensemble|Ensemble|一起 着 最|2015 2032
我们[一起/很/是]去学校吧！|Allons à l’école ensemble !
好啊。你看，教室的门开[着/了着/过]呢。|D’accord. Regarde, la porte de la classe est ouverte.
老师 已经 来 了 吧？|Le professeur est déjà arrivé, non ?
对，她最早到。|Oui, c’est toujours elle qui arrive la première.
= pk-ainsi|Comme ça|那么 那样 这么 这样|2029 2008
你的汉字写得这么好！[那/虽然/因为]你教我吧。|Tu écris si bien les caractères ! Alors apprends-moi.
好啊。我[每/很/都]天都写，你也可以写得那么好。|D’accord. J’en écris tous les jours, tu peux écrire aussi bien.
这样 写 对 吗？|C’est juste, écrit comme ça ?
不对，你看，要那样写。|Non, regarde, il faut l’écrire comme ça.
# p5|5|运动和天气|yùn dòng hé tiān qì|Loisirs, santé et météo
= pk-jouer|S’amuser|玩 好玩儿 和1|1061
星期天你做什么了？|Qu’as-tu fait dimanche ?
我和朋友去玩了，[还/也是/都还]看了电影。|Je suis sortie avec des amis, et on a aussi vu un film.
好玩儿 不 好玩儿？|C’était amusant ?
很好玩儿！下次你也来吧。|Très ! La prochaine fois, viens aussi.
= pk-cinema|Au cinéma|电影 电影院 看|2074
你看[过/着/了过]这个电影吗？|Tu as déjà vu ce film ?
没看过。|Non, jamais.
我们 去 电影院 看 吧。|Allons le voir au cinéma.
好啊，几点的？|D’accord, à quelle heure ?
= pk-voir|Voir et entendre|看见 听见 见|1059 1046
你看见小明了吗？|Tu as vu Xiaoming ?
我看见他了，[他没看见我/他没我看见/没他看见我]。|Je l’ai vu, mais lui ne m’a pas vue.
我 叫 他， 他 也没 听见。|Je l’ai appelé, il n’a pas entendu non plus.
没关系，明天[我们会见到他/会我们见到他/我们见会到他]。|Pas grave, on le verra demain.
= pk-chanter|Chanter|唱 歌 好听|2026 2028
你唱的歌真好听！|La chanson que tu chantes est vraiment belle !
谢谢！你[跟/比/在]我一起唱吧！|Merci ! Chante avec moi !
我 不 会 唱。|Je ne sais pas chanter.
没关系，我[跟/对/给]妹妹也唱得不好！|Pas grave, ma sœur et moi non plus, on ne chante pas bien !
= pk-joli|C’est joli|好看 漂亮 新|1060
你的衣服真漂亮！|Ton vêtement est vraiment joli !
是新的。|Il est neuf.
颜色 很 好看。|La couleur est très belle.
对，很好看，[也/是/在]不贵。|Oui, il est beau, et en plus pas cher.
= pk-meteo|La météo|天气 冷 热|2046
今天天气怎么样？|Quel temps fait-il aujourd’hui ?
很冷。|Il fait très froid.
明天呢？ 会 热 吗？|Et demain ? Il fera chaud ?
明天[晴天/是晴/很晴天]，不冷也不热。|Demain, grand soleil, ni froid ni chaud.
= pk-pluie|La pluie et la neige|下雨 雨 雪|2044
外面下雨了！|Il pleut dehors !
都下了三天雨[了/的/过]！|Ça fait déjà trois jours qu’il pleut !
雨 也 好， 我 喜欢 雨。|La pluie, c’est bien aussi, j’aime la pluie.
我最喜欢下雪。|Moi, ce que je préfère, c’est la neige.
= pk-malade|Malade|病 生病 看病|2042
你怎么了？生病了吗？|Qu’est-ce qu’il y a ? Tu es malade ?
对，我病了，还没去看病。|Oui, je suis malade, je ne suis pas encore allée voir le médecin.
你[还是/还/是]去看病吧。|Tu ferais mieux d’aller voir le médecin.
好， 我 下午 去。|D’accord, j’y vais cet après-midi.
= pk-hopital|À l’hôpital|医生 医院 不要|2057
医生，我要吃药吗？|Docteur, je dois prendre des médicaments ?
不要吃药，[别/没/不是]太累了，多休息。|Pas de médicaments. Ne te fatigue pas trop, repose-toi.
我 还 要 来 医院 吗？|Je dois revenir à l’hôpital ?
不要来了，你的病好了。|Pas la peine, tu es guérie.
= pk-taille|Grand ou petit|大 小 少 有的|2076
这些苹果有的大，有的小。|Parmi ces pommes, certaines sont grosses, d’autres petites.
你要多少？|Tu en veux combien ?
我 要 大的。|Je veux les grosses.
好，给你[十几个/十个几/几个十]，不少吧？|D’accord, je t’en donne une bonne dizaine, ce n’est pas rien, hein ?
= pk-tres|Très bien|非常 太 吧|2033
这个电影怎么样？|Comment est ce film ?
非常好看，你会喜欢[的/了/过]。|Très bien, il va te plaire.
太好了！ 我们 去 吧。|Super ! Allons-y.
好啊，明天见。|D’accord, à demain.
= pk-un-peu|Un peu|有点儿 一点儿 一些 些|2054
这件衣服有点儿大。|Ce vêtement est un peu grand.
那件小[一点儿/有点儿/一些点]，你看看。|Celui-là est un peu plus petit, regarde.
我 还 想 看看 那些。|Je voudrais aussi voir ceux-là.
好，那边还有一些。|D’accord, il y en a encore d’autres par là.
= pk-sport|Le sport|跳舞 运动 跑步|2005
你喜欢什么运动？|Quel sport aimes-tu ?
我喜欢跑步，也喜欢跳舞。|J’aime courir, et aussi danser.
你 每天 都 跑步 吗？|Tu cours tous les jours ?
对，我每天跑[一个小时的步/步一个小时/一个步的小时]。|Oui, je cours une heure par jour.
= pk-vite|Vite ou lentement|跑 快 慢|2018
你[别/没/不是]跑那么快！|Ne cours pas si vite !
你太慢了！|Tu es trop lente !
等 我 一下！|Attends-moi !
好，我慢一点儿。|D’accord, je vais un peu moins vite.
= pk-foot|Le football|足球 踢 球|2020
你喜欢踢足球吗？|Tu aimes jouer au foot ?
很喜欢，我每个星期都踢。|Beaucoup, j’y joue toutes les semaines.
今天 也 去 踢 球 吗？|Tu vas jouer aujourd’hui aussi ?
不去了，[都/就/还]八点了。|Non, il est déjà huit heures.
= pk-basket|Le basket|篮球 打1 高|2059
你弟弟喜欢打篮球吗？|Ton petit frère aime jouer au basket ?
喜欢，他很高。|Oui, il est très grand.
他 多 高？|Il mesure combien ?
他十四岁，已经[有/是/在]我这么高了！|Il a quatorze ans et il est déjà aussi grand que moi !
= pk-natation|La natation|游泳 游 有时|2013
你会游泳吗？|Tu sais nager ?
会，我一个星期游两[次/个/本]。|Oui, je nage deux fois par semaine.
你 跟 谁 一起 游？|Avec qui tu nages ?
有时跟朋友，有时一个人。|Parfois avec des amis, parfois seule.
= pk-voyage|Le voyage|旅游 出国 飞|2068
你明年要出国吗？|Tu pars à l’étranger l’an prochain ?
对。|Oui.
你是去旅游[还是/也是/和]去工作？|Tu y vas en voyage ou pour travailler ?
去 旅游， 要 飞 十个 小时！|En voyage, et je vais voler dix heures !
= pk-nouvel-an|Le Nouvel An|过年 手表 动|2078
你过年回家吗？|Tu rentres chez toi pour le Nouvel An ?
回，坐火车要五个[多/很/些]小时。|Oui, le train met plus de cinq heures.
你看， 我 给爸爸 买了 手表。|Regarde, j’ai acheté une montre pour mon père.
很漂亮！你别动，我看看。|Très jolie ! Ne bouge pas, je regarde.
= pk-ciel|Le ciel|晴 阴 可能|2004
明天晴天吗？|Il fera beau demain ?
不是，明天阴天，[可能/能可/可以能]会下雨。|Non, demain sera couvert, il pleuvra peut-être.
那 我们 在家 看 电影 吧。|Alors regardons un film à la maison.
好，后天可能是晴天。|D’accord, après-demain il fera peut-être beau.
= pk-sante|La santé|身体 药 手 眼睛|2055
你妹妹身体好吗？|Ta petite sœur est en bonne santé ?
很好。她[眼睛很大/很眼睛大/眼睛大很]，很漂亮。|Très bonne. Elle a de grands yeux, elle est très jolie.
你呢？ 吃药 了 吗？|Et toi ? Tu as pris tes médicaments ?
吃了。你看，我的手好多了。|Oui. Regarde, ma main va beaucoup mieux.
= pk-interessant|Intéressant ou pas|有意思 没意思 不错|2073 2072
这本书怎么样？|Comment est ce livre ?
不错， 很 有意思。|Pas mal, très intéressant.
我[看着/着看/看了着]电视呢，但是电视没意思。|Moi, je regarde la télé, mais elle est ennuyeuse.
你看，小明[坐着/着坐/坐了着]睡了！|Regarde, Xiaoming s’est endormi assis !
`
