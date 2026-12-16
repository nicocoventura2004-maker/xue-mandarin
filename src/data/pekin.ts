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
= pk-bonjour|Bonjour|你好 你 我 好|1009
你好！|Bonjour !
你好！你是小红吗？|Bonjour ! Tu es Xiaohong ?
是，[我/你/它]是小红。|Oui, je suis Xiaohong.
我 是 小明。|Moi, c’est Xiaoming.
= pk-qui|Qui est-ce ?|是 谁 他|1052
他是谁？|Qui est-ce ?
他[是/有/在]小明。|C’est Xiaoming.
你 是 谁？|Et toi, qui es-tu ?
我是小红。你好！|Je suis Xiaohong. Bonjour !
= pk-elle|Elle|她 吗 不|1047
她是谁？|Qui est-ce ?
她是小红。|C’est Xiaohong.
他是小明[吗/呢/的]？|Et lui, c’est Xiaoming ?
不， 他 不是 小明。|Non, ce n’est pas Xiaoming.
= pk-nom|Le nom|名字 什么 请问 叫|1048
请问，你叫[什么/谁/哪]名字？|Excuse-moi, comment tu t’appelles ?
我叫小明。你叫什么名字？|Je m’appelle Xiaoming. Et toi, comment tu t’appelles ?
我 叫 小红。|Je m’appelle Xiaohong.
小红，你好！|Bonjour, Xiaohong !
= pk-rencontre|Faire connaissance|认识 高兴 很|1043
你认识他吗？|Tu le connais ?
不认识。他是谁？|Non. Qui est-ce ?
他 叫 小明。|Il s’appelle Xiaoming.
小明，你好！认识你[很/是/在]高兴！|Bonjour, Xiaoming ! Ravie de te connaître !
= pk-merci|Merci et au revoir|谢谢 不客气 再见 了|
小明，你好了吗？|Xiaoming, tu es prêt ?
好了。 谢谢 你， 小红！|Oui, je suis prêt. Merci, Xiaohong !
不客气。再见！|De rien. Au revoir !
再见！|Au revoir !
= pk-pardon|Pardon|对不起 没关系 没事|1020
对不起，你叫我了吗？|Pardon, tu m’as appelée ?
我[没/不/很]叫你。对不起！|Non, je ne t’ai pas appelée. Désolé !
没关系， 我 没事。|Ce n’est pas grave, tout va bien.
好，再见！|D’accord, au revoir !
= pk-vous|Vous|您 请 也 还1|1019
您好！请问您认识小明吗？|Bonjour ! Excusez-moi, vous connaissez Xiaoming ?
认识，他[也/还/都]认识我。|Oui, et lui aussi me connaît.
您 还 认识 谁？|Et vous connaissez qui d’autre ?
我还认识小红。请叫我小高。|Je connais aussi Xiaohong. Appelez-moi Xiaogao, je vous prie.
= pk-nous|Nous et vous|们 我们 你们|1002
你[们/边/个]好！我是小明。|Bonjour à vous ! Je suis Xiaoming.
你好！我们认识你！|Bonjour ! On te connaît !
你们 认识 我 吗？|Vous me connaissez ?
是，我们也认识小红。|Oui, et on connaît aussi Xiaohong.
= pk-eux|Eux et elles|他们 她们 都|1016
你认识他们吗？|Tu les connais ?
认识，他们[都/是/个]认识我。|Oui, ils me connaissent tous.
她们 也 认识 你 吗？|Et elles, elles te connaissent aussi ?
不认识。|Non.
= pk-amis|Les amis|朋友 的 大家|1024
大家好！我是小明。|Bonjour à tous ! Je suis Xiaoming.
你好！你是小红[的/吗/们]朋友吗？|Bonjour ! Tu es un ami de Xiaohong ?
是， 我 是 她的 好朋友。|Oui, je suis son meilleur ami.
我们也是她的朋友！|Nous aussi, nous sommes ses amis !
= pk-celui|Celui-ci, celui-là|这 这个 那个 那|2035
这是谁的？|C’est à qui ?
这个是我[的/了/是]，那个是小明的。|Celui-ci est à moi, celui-là à Xiaoming.
那 是 谁的？|Et ça, c’est à qui ?
那是小红的。|Ça, c’est à Xiaohong.
= pk-famille|La famille|爸爸 妈妈 家人 家|1053
你家[有/是/在]谁？|Qui il y a dans ta famille ?
我家有爸爸、妈妈，还有我。|Il y a mon père, ma mère, et moi.
你的 家人 都 好 吗？|Toute ta famille va bien ?
都很好，谢谢！|Tout le monde va bien, merci !
= pk-petits|Les petits|孩子 小朋友 呢|1026
小朋友，你叫什么名字？|Mon petit, comment tu t’appelles ?
我叫小明。你[呢/吗/的]？|Je m’appelle Xiaoming. Et toi ?
我是小红，你妈妈的朋友。|Moi, c’est Xiaohong, une amie de ta maman.
你们 都 是 好 孩子！|Vous êtes tous de gentils enfants !
= pk-manger|Manger et boire|吃 喝 饭 给|1030
你吃饭了吗？|Tu as mangé ?
还没有。我们[吃饭/饭吃/吃的饭]吧！|Pas encore. Allons manger !
好！ 你 喝 什么？|D’accord ! Tu bois quoi ?
给我这个吧，谢谢！|Donne-moi ça, merci !
= pk-aller|Aller et venir|去 来 到 回|2036
妈妈，我到家了！|Maman, je suis rentré !
你回来了！我们吃饭吧。|Te voilà ! On mange.
我不吃了，我去小红家[看/在/是]她。|Je ne mange pas, je vais voir Xiaohong chez elle.
好， 你 去 吧。|D’accord, vas-y.
= pk-freres|Frères et sœurs|哥哥 姐姐 弟弟 妹妹|1049
你有哥哥吗？|Tu as un grand frère ?
没有。我有姐姐，还有弟弟。|Non. J’ai une grande sœur, et aussi un petit frère.
你[有没有/是没是/有不有]妹妹？|Et une petite sœur, tu en as une ?
没有， 我 没有 妹妹。|Non, je n’ai pas de petite sœur.
= pk-pays|Les pays|中国 国 人 住|1029
你是中国人吗？|Tu es chinoise ?
是，我是[中国/中国的/国]人。你呢？|Oui, je suis chinoise. Et toi ?
我 不是 中国人。|Moi, je ne suis pas chinois.
你住哪儿？|Tu habites où ?
= pk-couple|En couple|男朋友 女朋友 爱|1038
你有男朋友吗？|Tu as un petit ami ?
有，他很[爱我/我爱/爱是我]。|Oui, il m’aime beaucoup.
你 也 有 女朋友 吗？|Et toi, tu as une petite amie ?
有，她是中国人。|Oui, elle est chinoise.
= pk-tele|La télévision|电视 有 没有|1066
你家有电视吗？|Vous avez une télé chez toi ?
有，我们都很爱看电视。你家没有吗？|Oui, on adore tous regarder la télé. Vous n’en avez pas, chez toi ?
你 弟弟 呢？|Et ton petit frère ?
他看电视[呢/吗/吧]。|Il est en train de regarder la télé.
= pk-cinema|Au cinéma|电影 电影院 看|2074
你看[过/着/了过]这个电影吗？|Tu as déjà vu ce film ?
没看过。|Non, jamais.
我们 去 电影院 看 吧。|Allons le voir au cinéma.
好！你请我吗？|D’accord ! C’est toi qui m’invites ?
= pk-gouts|Ce qu’on aime|喜欢 想 觉得 知道|1005
你喜欢看电影吗？|Tu aimes le cinéma ?
喜欢！我[想/觉得/知道]去看那个新电影。|Oui ! J’ai envie d’aller voir ce nouveau film.
那个 电影 叫 什么？|Comment s’appelle ce film ?
我不知道。我觉得是中国电影。|Je ne sais pas. Je crois que c’est un film chinois.
= pk-parler|Parler|说 说话 事|1022
你[和/是/很]谁说话了？|Avec qui tu as parlé ?
小明。他有事。|Xiaoming. Il a quelque chose à me dire.
他 说 什么 了？|Qu’est-ce qu’il a dit ?
他说他不来了。|Il dit qu’il ne vient plus.
= pk-en-train|En train de|在 正在 正|1017 1065
你在家吗？|Tu es à la maison ?
在。我[正在/再/正再]吃饭。你呢？|Oui. Je suis en train de manger. Et toi ?
我在看电视[呢/吗/吧]。|Moi, je regarde la télé.
我 正 想 去 你家！|Justement, je voulais aller chez toi !
= pk-chiffres|Un, deux, trois|一 二 三 个|1011
你有哥哥吗？|Tu as des grands frères ?
有，我有[两/二/第二]个哥哥。|Oui, j’ai deux grands frères.
我 有 一个哥哥， 三个妹妹！|Moi, j’ai un grand frère et trois petites sœurs !
三个妹妹？一、二、三！我也想有妹妹！|Trois petites sœurs ? Une, deux, trois ! Moi aussi, je voudrais une petite sœur !
= pk-numeros|Les numéros|四 五 六 七|1044
你有弟弟妹妹吗？|Tu as des frères et sœurs plus jeunes ?
有，弟弟[七岁/是七/七个]。|Oui, mon petit frère a sept ans.
你 妹妹 六岁 吗？|Ta petite sœur a six ans ?
不，她五岁。我有四个弟弟妹妹！|Non, elle a cinq ans. J’ai quatre frères et sœurs plus jeunes !
= pk-dix|Jusqu’à dix|八 九 十|1032
你有好朋友吗？|Tu as de bons amis ?
有，我有[十个/个十/十个个]好朋友！|Oui, j’ai dix bons amis !
我 也 有 九个！|Moi, j’en ai neuf !
我哥哥有八个。|Mon grand frère en a huit.
= pk-enfants|Les enfants|儿子 女儿 岁 两1|1036
你有孩子吗？|Tu as des enfants ?
有， 两个， 一个 儿子， 一个 女儿。|Oui, deux : un fils et une fille.
他们都是小朋友吗？|Ce sont encore des petits ?
是，儿子五岁，女儿[三岁/是三/三个]。|Oui, mon fils a cinq ans, ma fille trois.
= pk-monsieur|Monsieur et madame|先生 女士 男 女|1039
那个先生是谁？|Qui est ce monsieur ?
他是我爸爸的朋友，一个很好[的/是/很]人。|C’est un ami de mon père, quelqu’un de très bien.
那个 女士 是 谁？|Et cette dame, qui est-ce ?
她也是我爸爸的朋友。我爸爸的朋友有男的，也有女的。|C’est aussi une amie de mon père. Mon père a des amis hommes et des amies femmes.
= pk-animaux|Les animaux|狗 猫 它 它们|1015
你家有狗吗？|Tu as un chien chez toi ?
没有，我家有猫。|Non, on a des chats.
它们 叫 什么 名字？|Comment ils s’appellent ?
它们没有名字。我[真/是/有]喜欢它们！|Ils n’ont pas de nom. Je les adore !
= pk-lequel|Lequel ?|哪 哪个 哪些|1008
这三个，你喜欢哪个？|Parmi ces trois-là, lequel tu aimes ?
我喜欢这个。你呢，你喜欢[哪个/几个/多少]？|J’aime celui-ci. Et toi, lequel tu aimes ?
我 都 喜欢！|Je les aime tous !
哪些是你的？|Lesquels sont à toi ?
= pk-taille|Grand ou petit|大 小 多 少|2076
你的猫大吗？|Ton chat est grand ?
不大，它很小。|Non, il est tout petit.
你的 朋友 多 吗？|Tu as beaucoup d’amis ?
不少！我有[十几个/十个几/几个十]好朋友。|Pas mal ! J’ai une bonne dizaine de bons amis.
= pk-magasin|Au magasin|买 多少 钱 块|1067
你好，这个多少钱？|Bonjour, combien coûte celui-ci ?
十八[块/岁/本]钱。|Dix-huit yuans.
我 想 买 两个。|J’en voudrais deux.
好的，两个三十六块。|D’accord, les deux font trente-six yuans.
= pk-tres|Très bien|非常 太 吧|2033
这个电影你看过吗？|Tu as déjà vu ce film ?
看过，非常好！|Oui, il est super bien !
太好了！ 我们 去 吧。|Génial ! Allons-y.
好[啊/的/吗]，我请你！|D’accord, je t’invite !
= pk-pouvoir|Pouvoir|可以 能 要 让|1006
我[可以/是/很]看看吗？|Je peux regarder ?
可以，你看吧。|Oui, vas-y, regarde.
你 能 来 我家 吗？|Tu peux venir chez moi ?
能，我妈妈让我去。你要我买什么吗？|Oui, ma mère me laisse y aller. Tu veux que j’achète quelque chose ?
= pk-apprendre|Apprendre|学 学习 汉语 会1|1004 2039
你会说汉语吗？|Tu sais parler chinois ?
[会/是/在]！我在学习。|Oui ! J’apprends.
你 在 哪儿 学？|Tu apprends où ?
和中国朋友学。[学汉语/汉语学/学的汉语]真好！|Avec des amis chinois. Apprendre le chinois, c’est vraiment bien !
= pk-jouer|S’amuser|玩 好玩儿 和1|1061
你去哪儿玩了？|Où es-tu allée t’amuser ?
我和朋友去玩了，[还/也是/都还]看了电影。|Je suis sortie avec des amis, et on a aussi vu un film.
好玩儿 不 好玩儿？|C’était amusant ?
很好玩儿！你也来吧！|Très ! Viens avec nous, toi aussi !
= pk-oui|Oui, mais…|对 真 但 就|
你是小明的妹妹吗？|Tu es la petite sœur de Xiaoming ?
对，我就是！|Oui, c’est bien moi !
我 认识 你哥哥， 他 真好！|Je connais ton grand frère, il est vraiment gentil !
对，但他很少说话。|Oui, mais il parle peu.
= pk-presenter|Présenter|介绍 外国 不好意思|2003
我来介绍介绍，这是我的外国朋友。|Je fais les présentations : voici mon ami étranger.
你好！你会说汉语，真好！|Bonjour ! Tu parles chinois, c’est super !
不好意思， 我的 汉语 还 不好。|Merci, mais mon chinois n’est pas encore très bon.
没关系。你可以[说说/说是/说的]你的国家吗？|Ce n’est rien. Tu peux nous parler un peu de ton pays ?
= pk-garcons|Garçons et filles|男孩儿 女孩儿 小孩儿|2009
那个小孩儿是男孩儿还是女孩儿？|Cet enfant, c’est un garçon ou une fille ?
是女孩儿，她叫小红。|C’est une fille, elle s’appelle Xiaohong.
她的猫[大大/很大大/大很]的，真好玩儿！|Son chat est tout gros, vraiment rigolo !
是啊， 大家 都 喜欢 她。|Oui, tout le monde l’aime.
= pk-prenom|Nom et prénom|姓 名 姓名|2007
请问，您姓什么？|Excusez-moi, quel est votre nom de famille ?
我姓高，叫高小红。|Je m’appelle Gao, Gao Xiaohong.
这 是 您的 姓名 吗？|C’est bien votre nom complet ?
对。我的名字是我[自己/我们/大家]想的！|Oui. Mon prénom, c’est moi-même qui l’ai trouvé !
= pk-maries|Mari et femme|丈夫 妻子 笑|2031
你认识她丈夫吗？|Tu connais son mari ?
认识，我去[过/着/的]他们家。他很爱笑。|Oui, je suis déjà allé chez eux. Il rit souvent.
他的 妻子 也 很 爱笑。|Et sa femme aussi aime rire.
对，他们都很高兴。|Oui, ils sont toujours contents.
= pk-anniversaire|L’anniversaire|生日 快乐 从小 小时候|2065
生日快乐！这是给你的。|Joyeux anniversaire ! C’est pour toi.
谢谢！这个[是/有/在]你买的吗？|Merci ! C’est toi qui l’as acheté ?
是啊！ 我们 从小 就是 朋友！|Oui ! On est amis depuis l’enfance !
对，小时候我们都很爱玩儿！|C’est vrai, petits, on adorait jouer !
# p2|2|一天|yì tiān|La journée
= pk-cent|Cent et mille|百 千 零|
你的电视多少钱？|Combien a coûté ta télé ?
三千块。|Trois mille yuans.
我的 电视 一千五百块。|La mienne a coûté mille cinq cents yuans.
小明的电视一百零八块！|Celle de Xiaoming, cent huit yuans !
= pk-combien|Combien et la moitié|几 一半 第 半|1068
你有几个孩子？|Combien d’enfants as-tu ?
三个。这是我的[第/是/几]三个孩子。|Trois. Voici mon troisième.
他 几 岁 了？|Il a quel âge ?
两岁半。你看，我的饭他吃了一半！|Deux ans et demi. Regarde, il a mangé la moitié de mon repas !
= pk-hier-demain|Hier et demain|今天 明天 昨天|1063
你明天去小明家吗？|Tu vas chez Xiaoming demain ?
不去[了/的/过]，我今天去。|Finalement non, j’y vais aujourd’hui.
昨天 你 也 去了 吧？|Tu y es allée hier aussi, non ?
对，他家的小狗太好玩儿了！|Oui, son petit chien est trop drôle !
= pk-semaine|La semaine|星期 星期日 星期天 周|1069
今天星期几？|Quel jour sommes-nous ?
今天[星期六/六星期/星期第六]，明天星期日。|Aujourd’hui, c’est samedi, et demain dimanche.
星期天 你 想 去 看电影 吗？|Dimanche, tu veux aller voir un film ?
好啊！这周我很想看电影。|Avec plaisir ! Cette semaine, j’ai très envie de voir un film.
= pk-date|Le mois et le jour|月 号 天 日|2075
你的生日是几月几号？|Ton anniversaire, c’est quel jour ?
[五月/五个月/第五月]八号。|Le 8 mai.
那 还有 十天！|Alors c’est dans dix jours !
对，那天我请你们吃饭。|Oui, ce jour-là je vous invite à manger.
= pk-annees|Les années|年 今年 去年 明年|1014
你在中国住了几[年/个年/年个]了？|Ça fait combien d’années que tu vis en Chine ?
我是去年来的，一年了。|Je suis arrivée l’an dernier, ça fait un an.
今年 你 回 国 吗？|Tu rentres dans ton pays cette année ?
不回，明年回。|Non, l’année prochaine.
= pk-heure|Quelle heure est-il ?|现在 时间 时候 点1|1070
现在几点？|Quelle heure est-il ?
现在八点[半/一半/分]。|Il est huit heures et demie.
你什么时候有时间？|Quand est-ce que tu as du temps ?
我 明天 三点 有 时间。|J’ai du temps demain à trois heures.
= pk-duree|Minutes et heures|分钟 小时 再 时|1018
小明，吃饭时不看电视！|Xiaoming, pas de télé pendant le repas !
再看五分钟，好吗？|Encore cinq minutes, d’accord ?
你 看了 一个小时 了！|Ça fait une heure que tu regardes !
好吧，那我明天[再/在/都]看。|Bon, alors je regarderai demain.
= pk-matin|Le matin|早上 上午 早|1040
早！|Bonjour !
早！你今天上午在家吗？|Bonjour ! Tu es chez toi ce matin ?
不在，我[早上八点/八点早上/去八点]去朋友家。|Non, je vais chez une amie à huit heures du matin.
那 我 明天上午 来！|Alors je viendrai demain matin !
= pk-midi-soir|Midi et soir|中午 下午 晚上|1042
中午我们去吃饭吧！|Allons manger à midi !
中午不可以，我[去/是/很]朋友家。|Pas à midi, je vais chez une amie.
那 晚上 呢？|Et ce soir ?
好啊，下午我在家，晚上去！|D’accord, l’après-midi je suis chez moi, ce soir j’y vais !
= pk-dormir|Dormir|白天 睡 睡觉 每|2053
你白天睡觉吗？|Tu dors dans la journée ?
不睡。我晚上睡[八个小时/小时八个/八小时个]。|Non. La nuit, je dors huit heures.
我 每天 睡 六个小时。|Moi, je dors six heures par jour.
太少了！|C’est trop peu !
= pk-lever|Se lever|起床 休息 晚 一下|1050
小明，[别/没/很]睡了，起床！|Xiaoming, arrête de dormir, lève-toi !
今天星期天，我想休息。|C’est dimanche, je veux me reposer.
现在十点了，太晚了！|Il est dix heures, c’est trop tard !
好吧， 我 再睡一下 就 起床！|Bon, je dors encore un peu et je me lève !
= pk-repas|Les trois repas|早饭 午饭 晚饭|2017
你吃早饭了吗？|Tu as pris ton petit-déjeuner ?
没有，我[常常/多/真常]不吃早饭。|Non, souvent je ne prends pas de petit-déjeuner.
那 你 午饭 要 多吃！|Alors mange beaucoup au déjeuner !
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
没有，我明天再去买。|Non, j’y retournerai demain.
= pk-pommes|Les pommes|苹果 好吃 牛奶|1051
这个苹果[太/是/有]好吃了！|Cette pomme est délicieuse !
是吗？我也吃一个。|Ah oui ? J’en prends une aussi.
你 要 喝 牛奶 吗？|Tu veux du lait ?
不要，谢谢。|Non, merci.
= pk-the|Le thé et l’eau|茶 水 杯子|1025 1013
你喝茶吗？|Tu veux du thé ?
不喝了，我喝[了/着/是]三杯了。|Non merci, j’en ai déjà bu trois tasses.
那 你 喝 水 吧。|Alors bois de l’eau.
好，给我一[杯/个/本]吧。你家的杯子真大！|D’accord, donne-m’en un verre. Vos tasses sont vraiment grandes !
= pk-chambre|La chambre|房间 间 桌子 椅子|1055 2011
你的房间[有/是/在]什么？|Qu’y a-t-il dans ta chambre ?
有 桌子， 也 有 椅子。|Il y a une table et des chaises.
你家有几[间/位/本]房间？|Combien de pièces y a-t-il chez toi ?
三间，都很小。|Trois, toutes petites.
= pk-dessus|Dessus, dessous|上 下 前 后|1003
我的杯子呢？|Où est ma tasse ?
在桌子[上/上里/在上]。|Sur la table.
桌子 下 也 有 一个。|Il y en a une aussi sous la table.
好。我吃饭前喝水，吃饭后喝茶！|D’accord. Je bois de l’eau avant le repas, et du thé après !
= pk-viande|Viande et poisson|肉 鱼 洗|2016
肉和鱼你买了吗？|Tu as acheté la viande et le poisson ?
买了，我[已经/正在/快要]洗了。|Oui, je les ai déjà lavés.
那 我们 晚上 吃鱼 吧。|Alors mangeons du poisson ce soir.
好，我还想吃肉！|D’accord, et je veux aussi de la viande !
= pk-boissons|Les boissons|红茶 绿茶 奶茶 咖啡|2014
你喜欢喝什么？|Qu’est-ce que tu aimes boire ?
我喜欢红茶，也喜欢绿茶。|J’aime le thé noir, et aussi le thé vert.
你 不 喝 咖啡 吗？|Tu ne bois pas de café ?
不喝。我[最/多/真最]喜欢奶茶！|Non. Ce que je préfère, c’est le thé au lait !
= pk-nuit|Au lit|床 已经 快要|2043
已经十一点了，你还不睡觉？|Il est déjà onze heures, tu ne dors pas encore ?
我快要睡觉[了/的/过]。|Je vais bientôt me coucher.
我的 小狗 在 床上！|Mon petit chien est sur le lit !
让它和你睡吧！|Laisse-le dormir avec toi !
# p3|3|出门|chū mén|En ville
= pk-vetements|Les vêtements|件 衣服 穿|1012
你今天穿的衣服是谁买的？|Qui a acheté les vêtements que tu portes aujourd’hui ?
是我妈妈买的。|C’est ma mère.
我 也 想 买 一件。|J’aimerais en acheter un aussi.
她买了两[件/个/本]，我给你一件吧！|Elle en a acheté deux, je t’en donne un !
= pk-prix|Le prix|卖 贵 便宜 店|2077
这件衣服多少钱？|Combien coûte ce vêtement ?
一百[多/很/个]块。|Un peu plus de cent yuans.
太贵了！那个店便宜，卖八十块。|C’est trop cher ! L’autre magasin est moins cher, il le vend quatre-vingts yuans.
好， 九十块 卖 给 你。|D’accord, je vous le vends quatre-vingt-dix yuans.
= pk-joli|C’est joli|好看 漂亮 新 颜色|1060
你的衣服真漂亮！|Ton vêtement est vraiment joli !
是新的。|Il est neuf.
颜色 很 好看。|La couleur est très belle.
对，很好看，[也/是/在]不贵。|Oui, il est beau, et en plus pas cher.
= pk-couleurs|Les couleurs|白色 黑色 红色 绿色|2058
你喜欢什么颜色？|Quelle couleur aimes-tu ?
我喜欢白色、黑色和绿色。|J’aime le blanc, le noir et le vert.
你 有 红色的 衣服 吗？|Tu as des vêtements rouges ?
没有，我的衣服都[是/有/很]黑色的。|Non, mes vêtements sont tous noirs.
= pk-affaires|Ces affaires|东西 这些 那些|1010
这些东西是谁的？|À qui sont ces affaires ?
[这些/这个些/些这]是我的，那些是小明的。|Celles-ci sont à moi, celles-là à Xiaoming.
你 买了 很多 东西！|Tu as acheté beaucoup de choses !
是啊，明天是我妈妈的生日。|Oui, demain c’est l’anniversaire de ma mère.
= pk-ici|Ici et là-bas|这里 那里 这儿 那儿|1054
请问，这儿是小明家吗？|Excusez-moi, c’est ici chez Xiaoming ?
不是，这里是小明家。|Non, ici c’est chez Xiaoming.
小明的家 在 那儿 吗？|La maison de Xiaoming, c’est là-bas ?
对，那里[是/很/在]小明家。|Oui, là-bas, c’est chez Xiaoming.
= pk-chercher|Chercher|哪里 哪儿 找|1021
你在哪里？|Où es-tu ?
我[在/是/有]房间找我的猫。|Je cherche mon chat dans la chambre.
它 在 桌子上 吗？|Il est sur la table ?
不在。哪儿都没有！|Non. Il n’est nulle part !
= pk-librairie|La librairie|商店 书店 书|1056
你去哪儿？|Où vas-tu ?
我去书店[买/的/在]书。|Je vais à la librairie acheter des livres.
你 也 去 商店 吗？|Tu vas aussi au magasin ?
去，我想买一件衣服。|Oui, je voudrais acheter un vêtement.
= pk-dedans|Dedans et dehors|里 外 外边|1034
外边人太多了！|Il y a trop de monde dehors !
那我们在[房间里/里房间/房间在里]玩吧。|Alors jouons dans la chambre.
外边 有 人 找 你。|Quelqu’un te demande dehors.
好，我去看看。|D’accord, je vais voir.
= pk-cotes|De ce côté|这边 那边 边|1033
小红，我[在/是/有]这边！|Xiaohong, je suis ici !
我看到你了！|Je te vois !
你 那边 人 多 吗？|Il y a du monde de ton côté ?
很多。你来这边吧！|Beaucoup. Viens plutôt de ce côté !
= pk-gauche-droite|À gauche, à droite|左边 右边 旁边|2002
你在哪儿？|Où es-tu ?
我在商店旁边。|À côté du magasin.
左边 还是 右边？|À gauche ou à droite ?
[左边/边左/左面边]，我看到你了！|À gauche, je te vois !
= pk-positions|Devant, derrière|前面 后面 上面 下面|2001
你的杯子在哪儿？|Où est ta tasse ?
在椅子[下面/面下/下边面]。|Sous la chaise.
上面 那个 是 谁的？|Et celle qui est dessus, elle est à qui ?
是小明的。他在我后面，你前面。|À Xiaoming. Il est derrière moi, devant toi.
= pk-restaurant|Au restaurant|饭店 坐 点2|
你好！你们几位？|Bonjour ! Vous êtes combien ?
三个人。|Trois personnes.
请 坐 这儿。|Asseyez-vous ici.
谢谢！我们想点这个饭店的包子。|Merci ! Nous voudrions les petits pains de ce restaurant.
= pk-voiture|La voiture|车 出租车 开车|1057
你明天坐什么车去？|Tu prends quel véhicule demain ?
我[坐/是/在]出租车去。|J’y vais en taxi.
你 不 开车 吗？|Tu ne conduis pas ?
我没有车。|Je n’ai pas de voiture.
= pk-train|Le train et l’avion|火车 飞机 开|1062
火车几点开？|À quelle heure part le train ?
已经开[了/的/过]！|Il est déjà parti !
那 我们 坐 飞机 吧。|Alors prenons l’avion.
飞机太贵了。|L’avion, c’est trop cher.
= pk-bus|Le bus ou le taxi|打车 公交车 车站 等1|2025 2061
我们坐公交车还是打车？|On prend le bus ou un taxi ?
打车[比/跟/和]坐公交车贵。|Le taxi est plus cher que le bus.
对，公交车比打车[便宜/很便宜/便宜很]。|Oui, le bus est moins cher que le taxi.
那 我们 去车站 等 吧。|Alors allons attendre à l’arrêt.
= pk-billets|Les billets|机场 机票 票 门票|2062
你买机票了吗？|Tu as acheté ton billet d’avion ?
买了，比火车票贵[五百块/很多块/五百块多]。|Oui, il est cinq cents yuans plus cher que le billet de train.
我们 几点 去 机场？|À quelle heure on part à l’aéroport ?
十点。门票我也买好了。|À dix heures. Les billets d’entrée, je les ai aussi achetés.
= pk-a-pied|À pied|路 路上 走 走路|2063
我们走路去吧。|Allons-y à pied.
走路[没有/不是/不有]打车贵。|À pied, c’est moins cher qu’en taxi.
没关系， 路上 可以 看看。|Et puis, on peut regarder en route.
好，走吧！这条路很漂亮。|D’accord, allons-y ! Cette rue est très jolie.
= pk-loin|Loin ou près|远 近 离 从|2021
你家离书店远吗？|Ta maison est loin de la librairie ?
不远，很近。|Pas loin, tout près.
[从/离/往]我家到书店，走路十分钟。|De chez moi à la librairie, c’est dix minutes à pied.
那 真 近！|C’est vraiment près !
= pk-direction|La direction|往 左 右|2022
请问，书店在哪儿？|Excusez-moi, où est la librairie ?
[往/在/从]前走，到了路口往右。|Allez tout droit, et au carrefour, à droite.
往 左 吗？|À gauche ?
不是左，是右。|Pas à gauche, à droite.
= pk-commerces|Les commerces|商场 饭馆 酒店 药店|2041
你家旁边有什么？|Qu’y a-t-il près de chez toi ?
有商场、饭馆、药店[什么的/的什么/什么]。|Un centre commercial, des restaurants, une pharmacie, ce genre de choses.
有 酒店 吗？|Il y a un hôtel ?
有，商场后面就有一个。|Oui, il y en a un juste derrière le centre commercial.
= pk-entree|À l’entrée|里面 外面 门口 面1|2060
你在哪儿？|Où es-tu ?
我在门口。里面人太多了！|À l’entrée. Il y a trop de monde dedans !
门口[站着/着站/站了着]很多人呢！|Il y a plein de gens debout à l’entrée !
好吧， 我 在外面 等 你。|Bon, je t’attends dehors.
= pk-rentrer|Rentrer|回来 回去 出门 门|2049
已经十点了，我要回去了。|Il est déjà dix heures, je dois rentrer.
好，明天还来吗？|D’accord, tu reviens demain ?
明天 我 不 出门。|Demain, je ne sors pas.
那星期一再回[来/去/到]吧！|Alors reviens lundi !
= pk-entrer|Entrer et sortir|进 出 进来 进去|2050
妈妈，我可以进来吗？|Maman, je peux entrer ?
进来吧，请坐[下/去/出]。小明呢？|Entre, assieds-toi. Et Xiaoming ?
他 在 外面， 不 想 进去。|Il est dehors, il ne veut pas entrer.
你出去叫他进来吧。|Va lui dire d’entrer.
= pk-sortir|Sortir et venir|出去 出来 过来|2051
你过来看！|Viens voir !
什么事？|Qu’y a-t-il ?
猫 从 桌子下面 出来 了。|Le chat est sorti de sous la table.
它要走[出去/去出/出到]了！|Il va sortir !
= pk-monter|Monter et descendre|上来 上去 下来 下去|2023
你在上面吗？|Tu es en haut ?
在，你上来吧！|Oui, monte !
我 不上去了， 你 下来 吧。|Je ne monte pas, descends plutôt.
好，我[从/往/离]这边下去。|D’accord, je descends par ici.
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
我是大学生，在这儿学汉语。|Je suis étudiante, j’apprends le chinois ici.
= pk-profs|Profs et camarades|老师 同学 本1|1028 2038
你的新学校好吗？|Elle est bien, ta nouvelle école ?
[老师和同学/老师同学和/和老师同学]都很好。|Les professeurs et les camarades sont très bien.
那位 是 谁？|Qui est-ce ?
他是[我的汉语老师/我汉语的老师/老师我的汉语]。他给了我一本书。|C’est mon professeur de chinois. Il m’a donné un livre.
= pk-lire|Lire|读 读书 字|1041
你在做什么？|Que fais-tu ?
我在读书。|Je lis.
这本 书 好看 吗？|Ce livre est bien ?
很好看，字也不多，我读了两[次/个/本]了。|Très bien, il n’y a pas trop de caractères, je l’ai lu deux fois.
= pk-cours|Les cours|课 上课 下课 上学|1007
你今天上学吗？|Tu vas à l’école aujourd’hui ?
上， 我 上午 有 课。|Oui, j’ai cours ce matin.
几点上课？|Le cours commence à quelle heure ?
八点，十二点下课。下[了课/课了了/课的了]我们去吃饭吧。|À huit heures, et il finit à midi. Après le cours, allons manger.
= pk-question|Poser une question|问题 问 听|1058
老师，我可以问[你一个问题/一个问题你/你问题一个]吗？|Professeur, je peux vous poser une question ?
可以，你说吧，我听着呢。|Oui, vas-y, je t’écoute.
这个字 你 会 读 吗？|Tu sais lire ce caractère ?
我也不会，你去问问别的同学吧。|Moi non plus, demande à un autre camarade.
= pk-ordinateur|L’ordinateur|忙 电脑 手机|1064 2040
你忙吗？|Tu es occupé ?
不忙，我[在/再/是]看手机。|Non, je regarde mon téléphone.
我的 电脑 有 问题。|Mon ordinateur a un problème.
我来看看。你的电脑[非常新/新非常/非常的新]啊！|Je vais voir. Ton ordinateur est tout neuf !
= pk-travail|Le travail|公司 工作 上班|1031
你在哪儿工作？|Où travailles-tu ?
在一个小公司。|Dans une petite entreprise.
你 每天 几点 上班？|À quelle heure tu commences chaque jour ?
九点。我觉得[工作很忙/很忙工作/工作忙很]，但是我很喜欢。|À neuf heures. Je trouve le travail très chargé, mais j’aime beaucoup.
= pk-telephone|Au téléphone|电话 打电话 喂1|1027 2037
[喂/好/吗]，你好！是小红吗？|Allô, bonjour ! C’est Xiaohong ?
是我， 有 什么 事？|C’est moi, qu’est-ce qu’il y a ?
我想[请你吃饭/你请吃饭/请吃饭你]。|Je voudrais t’inviter à manger.
好啊！明天我给你打电话。|Avec plaisir ! Je t’appelle demain.
= pk-comment|Comment ça va ?|怎么 怎么样 下班|1037
你今天怎么十点下班？|Pourquoi tu finis à dix heures aujourd’hui ?
工作太多了。|Trop de travail.
你 今天 怎么样？|Comment ça va aujourd’hui ?
[很忙/是忙/忙很]，我想休息。|Très occupée, j’ai envie de me reposer.
= pk-ecrire|Écrire|写 汉字 笔|2034
你会写汉字吗？|Tu sais écrire les caractères chinois ?
会写几个，你的笔给我，我写给你看。|Quelques-uns, passe-moi ton stylo, je vais te montrer.
你的 名字 怎么 写？|Comment s’écrit ton nom ?
我写[好/很/是]了，这几个字就是我的名字。|Voilà, je l’ai écrit, ces caractères, c’est mon nom.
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
= pk-examen|L’examen|考 考试 题 得|2052
明天考试，你学好了吗？|Il y a un examen demain, tu as bien révisé ?
学好了。|Oui, c’est bon.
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
你今天很累吧？|Tu es fatiguée aujourd’hui, non ?
是啊，今天事情太多了，我做得[比别人多/多比别人/比多别人]。|Oui, il y avait trop à faire, j’en ai fait plus que les autres.
那你 别在 网上 看电影 了。|Alors arrête de regarder des films sur internet.
好，我去好好[地/的/得]休息。|D’accord, je vais bien me reposer.
= pk-pourquoi|Pourquoi ?|比 别1 为什么|2006 2027
你[为什么/什么/怎么样]不出去玩？|Pourquoi tu ne sors pas t’amuser ?
外面人太多了，比昨天还多。|Il y a trop de monde dehors, encore plus qu’hier.
那 我们 别 出去 了。|Alors ne sortons pas.
对，[因为/所以/但是]人太多，我们在家玩吧。|Oui, à cause de la foule, jouons à la maison.
= pk-parce-que|Parce que|但是 虽然 所以 因为|2069 2070
明天我们去看电影吧！|Allons voir un film demain !
[虽然/因为/所以]我很想去，但是我没有时间。|J’ai très envie d’y aller, mais je n’ai pas le temps.
你 为什么 没有 时间？|Pourquoi tu n’as pas le temps ?
因为明天考试，[所以/但是/虽然]我要学习。|Il y a un examen demain, alors je dois étudier.
= pk-ensemble|Ensemble|一起 着 最|2015 2032
我们[一起/很/是]去学校吧！|Allons à l’école ensemble !
好啊。你看，教室的门开[着/了着/过]呢。|D’accord. Regarde, la porte de la classe est ouverte.
老师 已经 来 了 吧？|Le professeur est déjà arrivé, non ?
对，她最早到。|Oui, c’est toujours elle qui arrive la première.
= pk-ainsi|Comme ça|那么 那样 这么 这样|2029 2008
你的汉字写得这么好！[那/虽然/因为]你帮我吧。|Tu écris si bien les caractères ! Alors aide-moi.
好啊。我[每/很/都]天都写，你也可以写得那么好。|D’accord. J’en écris tous les jours, tu peux écrire aussi bien.
这样 写 对 吗？|C’est juste, écrit comme ça ?
不对，你看，要那样写。|Non, regarde, il faut l’écrire comme ça.
# p5|5|运动和天气|yùn dòng hé tiān qì|Loisirs, santé et météo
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
= pk-meteo|La météo|天气 冷 热|2046
今天天气怎么样？|Quel temps fait-il aujourd’hui ?
很冷。|Il fait très froid.
明天呢？ 会 热 吗？|Et demain ? Il fera chaud ?
明天[晴天/是晴/很晴天]，不冷也不热。|Demain, grand soleil, ni froid ni chaud.
= pk-pluie|La pluie et la neige|下雨 雨 雪|2044 1045
外面[下/有/是]雨了！|Il pleut dehors !
都下了三天雨[了/的/过]！|Ça fait déjà trois jours qu’il pleut !
雨 也 好， 我 喜欢 雨。|La pluie, c’est bien aussi, j’aime la pluie.
我最喜欢下雪。|Moi, ce que je préfère, c’est la neige.
= pk-malade|Malade|病 生病 看病|2042
你怎么了？生病了吗？|Qu’est-ce qu’il y a ? Tu es malade ?
对，我病了，还没去看病。|Oui, je suis malade, je ne suis pas encore allée voir le médecin.
你[还是/还/是]去看病吧。|Tu ferais mieux d’aller voir le médecin.
好， 我 下午 去。|D’accord, j’y vais cet après-midi.
= pk-hopital|À l’hôpital|医生 医院 不要 药|2057
医生，我要吃药吗？|Docteur, je dois prendre des médicaments ?
不要吃药，[别/没/不是]太累了，多休息。|Pas de médicaments. Ne te fatigue pas trop, repose-toi.
我 还 要 来 医院 吗？|Je dois revenir à l’hôpital ?
不要来了，你的病好了。|Pas la peine, tu es guérie.
= pk-un-peu|Un peu|有点儿 一点儿 些|2054
这件衣服有点儿大。|Ce vêtement est un peu grand.
那件小[一点儿/有点儿/一些点]，你看看。|Celui-là est un peu plus petit, regarde.
我 还 想 看看 那些。|Je voudrais aussi voir ceux-là.
好，那边还有一些。|D’accord, il y en a encore d’autres par là.
= pk-certains|Certains|有些 有的 一些|
这些水果都很好吃吗？|Ces fruits sont tous bons ?
有的好吃，有的不好吃。|Certains sont bons, d’autres non.
我 想 买 一些 苹果。|Je voudrais acheter quelques pommes.
好，有些苹果很便宜。|D’accord, certaines pommes sont bon marché.
= pk-vite|Vite ou lentement|跑 快 慢|2018
你[别/没/不是]跑那么快！|Ne cours pas si vite !
你太慢了！|Tu es trop lente !
等 我 一下！|Attends-moi !
好，我慢一点儿。|D’accord, je vais un peu moins vite.
= pk-sport|Le sport|跳舞 运动 跑步|2005
你喜欢什么运动？|Quel sport aimes-tu ?
我喜欢跑步，也喜欢跳舞。|J’aime courir, et aussi danser.
你 每天 都 跑步 吗？|Tu cours tous les jours ?
对，我每天跑[一个小时的步/步一个小时/一个步的小时]。|Oui, je cours une heure par jour.
= pk-foot|Le football|足球 踢 球|2020
你喜欢踢足球吗？|Tu aimes jouer au foot ?
很喜欢，我每个星期都踢。|Beaucoup, j’y joue toutes les semaines.
今天 也 去 踢 球 吗？|Tu vas jouer aujourd’hui aussi ?
不去了，[都/就/还]八点了。|Non, il est déjà huit heures.
= pk-basket|Le basket|篮球 打1 高 长1|2059
你弟弟喜欢打篮球吗？|Ton petit frère aime jouer au basket ?
喜欢，他很高，每天打很长时间。|Oui, il est très grand, il joue longtemps chaque jour.
他 多 高？|Il mesure combien ?
他十四岁，已经[有/是/在]我这么高了！|Il a quatorze ans et il est déjà aussi grand que moi !
= pk-natation|La natation|游泳 游 有时 次|2013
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
= pk-sante|La santé|身体 手 头 眼睛|2055
你妹妹身体好吗？|Ta petite sœur est en bonne santé ?
很好。她[眼睛很大/很眼睛大/眼睛大很]，很漂亮。|Très bonne. Elle a de grands yeux, elle est très jolie.
你呢？ 吃药 了 吗？|Et toi ? Tu as pris tes médicaments ?
吃了。我的头和手都好多了。|Oui. Ma tête et ma main vont beaucoup mieux.
= pk-interessant|Intéressant ou pas|有意思 没意思 不错|2073 2072
这本书怎么样？|Comment est ce livre ?
不错， 很 有意思。|Pas mal, très intéressant.
我[看着/着看/看了着]电视呢，但是电视没意思。|Moi, je regarde la télé, mais elle est ennuyeuse.
你看，小明[坐着/着坐/坐了着]睡了！|Regarde, Xiaoming s’est endormi assis !
`
