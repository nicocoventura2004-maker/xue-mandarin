// Deux villes : Pékin pour les niveaux 1 et 2 (contenu dans pekin.ts, même format), Chengdu pour le HSK 3.
// Le métro de Chengdu : 6 lignes (les 6 domaines du programme officiel), une station = une leçon.
// La ligne 1, la plus longue, est coupée en deux branches.
//
// Une ligne :   # identifiant | numéro | nom chinois | pinyin | nom français | branche (facultatif)
// Une station : = identifiant | titre | mots (identifiants de hsk3.ts) | point de grammaire (ou rien)
//               puis les 4 répliques du dialogue : phrase chinoise | traduction
//   Le dialogue contient tous les mots de la station (un mot séparable peut être coupé : 洗个澡).
//   [个/的/们] : le trou de l'exercice de grammaire, bonne réponse en premier (une réplique, si la station a un point) ;
//   des espaces : les blocs de la phrase à remettre dans l'ordre (une seule réplique, de 3 à 6 blocs).
//   Seulement des caractères des niveaux 1 à 3 (A_LIRE de officiel.ts) : c'est testé.
//
// Le premier mot d'une station lui donne son nom chinois.
// L'identifiant d'une station publiée ne change jamais : la progression y est attachée.
// Dialogues rédigés par IA, puis relus (voir PLAN.md, partie 5).

import { RAW_PEKIN } from './pekin'

const RAW = `
# 1a|1|日常生活|rì cháng shēng huó|Vie quotidienne|À la maison
= matin|Le matin|起来 洗澡 刷|5
快起来！已经七点了。|Lève-toi vite ! Il est déjà sept heures.
我起来了。我先去洗[个/的/们]澡。|Je suis debout. Je vais d’abord prendre une douche.
洗完澡 别 忘了 刷牙。|Après la douche, n’oublie pas de te brosser les dents.
知道了，妈妈！|C’est compris, maman !
= matin-2|La salle de bains|起 牙刷 洗手间|
你今天怎么起得这么早？|Pourquoi tu t’es levé si tôt aujourd’hui ?
我要早点儿去公司。洗手间有人吗？|Je dois aller tôt au bureau. Il y a quelqu’un aux toilettes ?
没有人。你的新牙刷在桌子上。|Personne. Ta nouvelle brosse à dents est sur la table.
我 刷完牙 就 走。|Je pars dès que je me suis brossé les dents.
= corps|Le corps|头发 脸 嘴 牙|35
你看，我的头发怎么样？|Regarde, comment tu trouves mes cheveux ?
不长不[短/长/白]，很好看。|Ni trop longs ni trop courts, c’est très joli.
我的脸 是不是 太红了？|Est-ce que mon visage n’est pas trop rouge ?
不红。你笑的时候，嘴很好看，牙也很白。|Non. Quand tu souris, ta bouche est jolie et tes dents sont très blanches.
= corps-2|Les jambes et les pieds|耳朵 腿 脚|
我跑了一个小时，腿和脚都很疼。|J’ai couru une heure, j’ai mal aux jambes et aux pieds.
你 应该 好好 休息 一下。|Tu devrais bien te reposer un peu.
还有，我的耳朵也有点儿疼。|Et puis, j’ai aussi un peu mal à l’oreille.
那我们明天去看医生吧。|Alors allons voir le médecin demain.
= apparence|L’apparence|个子 瘦 像|40
你弟弟看[起来/出来/下来]很瘦。|Ton petit frère a l’air très mince.
对，他个子很高，像我爸爸。|Oui, il est grand, il ressemble à mon père.
你呢？你像谁？|Et toi ? Tu ressembles à qui ?
大家 都说 我像 妈妈。|Tout le monde dit que je ressemble à ma mère.
= apparence-2|Grand ou petit|胖 矮 身高|41
你的身高是多少？|Tu mesures combien ?
一米六。我有点儿矮，也有点儿胖。|Un mètre soixante. Je suis un peu petite, et un peu ronde aussi.
不会啊，你看[上去/上来/下去]很好。|Pas du tout, tu as l’air très bien.
你 真 会 说话！|Tu sais toujours quoi dire !
= malade|Malade|感冒 发烧 舒服|48
你怎么了？不舒服吗？|Qu’est-ce que tu as ? Tu ne te sens pas bien ?
我感冒了，还有点儿发烧。|Je suis enrhumé, et j’ai un peu de fièvre.
你 想吃 点儿 东西吗？|Tu veux manger un petit quelque chose ?
不想，我一点儿也[不/很/太]想吃。|Non, je n’ai pas du tout envie de manger.
= malade-2|La santé|疼 病人 健康|
医生，我头很疼，晚上也睡不好。|Docteur, j’ai très mal à la tête et je dors mal la nuit.
别担心，你不是病人，只是太累了。|Ne vous inquiétez pas, vous n’êtes pas malade, vous êtes juste trop fatigué.
那我应该怎么做？|Alors, que dois-je faire ?
多休息， 身体 才会 健康。|Reposez-vous davantage, c’est comme ça que vous serez en bonne santé.
= hopital|À l’hôpital|住院 检查 需要 应该|4
医生，我爸爸需要住院吗？|Docteur, mon père a-t-il besoin d’être hospitalisé ?
不[需要/应该/愿意]，可是他应该多休息。|Non, mais il devrait se reposer davantage.
那他还要做什么？|Et qu’est-ce qu’il doit encore faire ?
明天 再做 一个 检查。|Un autre examen demain.
= hopital-2|Prendre soin|出院 照顾 愿意|
奶奶下个星期就能出院了。|Grand-mère pourra sortir de l’hôpital dès la semaine prochaine.
太好了！谁来照顾她？|Super ! Qui va s’occuper d’elle ?
我 愿意 照顾 她。|Moi, je veux bien m’occuper d’elle.
你真是一个好孩子。|Tu es vraiment un bon enfant.
= maison|La maison|房子 屋子 楼|85
你的新房子怎么样？|Comment est ton nouveau logement ?
[又/也/还]大又安静。|Il est à la fois grand et calme.
有几个屋子？|Il y a combien de pièces ?
有三个屋子， 就在 那个 楼里。|Il y a trois pièces, c’est dans cet immeuble-là.
= maison-2|Les étages|层 电梯 楼梯|
你家在几层？|Tu habites à quel étage ?
八层。可是电梯坏了。|Au huitième. Mais l’ascenseur est en panne.
那 我们 走 楼梯 吧。|Alors prenons l’escalier.
好，正好锻炼身体。|D’accord, ça fera de l’exercice.
= demenager|Déménager|搬家 箱子 拿|67
明天我搬家，你能来吗？|Je déménage demain, tu peux venir ?
能。这个箱子放在哪儿？|Oui. Cette caisse, on la met où ?
请[把/被/给]它放在我的房间里。|Mets-la dans ma chambre, s’il te plaît.
我先 拿 这个 小箱子。|Je prends d’abord cette petite caisse.
= demenager-2|Le canapé|搬 沙发 帮忙|27
沙发太重了，我一个人搬不动。|Le canapé est trop lourd, je n’arrive pas à le porter seul.
别急，我来帮忙。|Pas de panique, je viens t’aider.
我们先 把它 搬到 门口。|Portons-le d’abord jusqu’à la porte.
好。你的椅子[被/把/对]谁拿走了？|D’accord. Ta chaise, qui l’a prise ?
= menage|Le ménage|打扫 干净 脏|69
你的房间太脏了！|Ta chambre est trop sale !
我知道，我下午打扫。|Je sais, je fais le ménage cet après-midi.
不行，你现在就[把/被/比]房间打扫干净。|Non, tu nettoies ta chambre maintenant.
好吧， 我 马上 就去。|Bon, j’y vais tout de suite.
= menage-2|La lessive|扫 洗衣机 卫生间|
我想洗衣服，洗衣机在哪儿？|Je veux laver des vêtements, où est la machine à laver ?
在卫生间里，门的旁边。|Dans la salle de bains, à côté de la porte.
卫生间的地上有水，小心点儿。|Il y a de l’eau par terre dans la salle de bains, fais attention.
我先 把地 扫一下。|Je vais d’abord balayer un peu le sol.
= cuisine|À table|碗 筷子 勺子|13
你要筷子还是勺子？|Tu veux des baguettes ou une cuillère ?
给我一双筷子，还有一[碗/张/条]米饭。|Donne-moi une paire de baguettes, et un bol de riz.
我 还要 一个 勺子。|Il me faut aussi une cuillère.
好，谢谢你。|D’accord, merci.
= cuisine-2|Le frigo|盘子 瓶子 冰箱|
冰箱里还有什么？|Qu’est-ce qu’il reste dans le frigo ?
有一些水果，在那个盘子里。|Il y a des fruits, dans cette assiette-là.
那个 瓶子里 是什么？|Qu’est-ce qu’il y a dans cette bouteille ?
是牛奶，你喝吧。|C’est du lait, bois-le.
= electricite|La climatisation|空调 坏 一会儿|63
空调坏了，房间里太热了。|La clim est en panne, il fait trop chaud dans la pièce.
一会儿 就 有人 来看。|Quelqu’un va venir voir dans un moment.
好。我们先出去吧，外面凉快[极/很/非常]了。|D’accord. Sortons d’abord, dehors il fait super frais.
好啊，走吧！|Bonne idée, allons-y !
= electricite-2|La lumière|电 灯 关|
出门的时候，别忘了关灯。|Quand tu sors, n’oublie pas d’éteindre la lumière.
电视 也要 关吗？|La télé aussi, il faut l’éteindre ?
对，电太贵了。|Oui, l’électricité coûte trop cher.
知道了，我都关了。|Compris, j’ai tout éteint.
= faim|J’ai faim|饿 面包 方便面|52
我饿了，家里有面包吗？|J’ai faim, il y a du pain à la maison ?
没有面包，只有方便面。|Pas de pain, seulement des nouilles instantanées.
别吃 方便面 了。|Ne mange pas de nouilles instantanées.
十二点了，[该/还/再]吃午饭了。|Il est midi, c’est l’heure de déjeuner.
= faim-2|Rassasié|渴 饱 鸡|
你还要吃鸡吗？|Tu veux encore du poulet ?
不要了，我已经吃饱了。|Non merci, j’ai déjà bien mangé.
那 你 渴不渴？|Et tu as soif ?
有点儿渴，我想喝水。|Un peu, je voudrais boire de l’eau.
= gouts|Goûter|甜 蛋糕 尝|81
你做的蛋糕真好看！|Le gâteau que tu as fait est vraiment beau !
谢谢！你[尝/甜/新]尝吧。|Merci ! Goûte-le donc.
真好吃，不太甜，我很喜欢。|C’est délicieux, pas trop sucré, j’adore.
那你 再吃 一块吧。|Alors reprends-en une part.
= gouts-2|Une glace|糖 冰激凌 新鲜|
我想吃冰激凌。|J’ai envie d’une glace.
冰激凌里的糖太多了。|Il y a trop de sucre dans la glace.
那 我们 买点儿 新鲜的 水果吧。|Alors achetons des fruits frais.
好啊！|D’accord !
= boissons|Les boissons|饮料 矿泉水 或者|29
你想喝什么饮料？|Qu’est-ce que tu veux boire ?
一瓶 矿泉水 就行。|Une bouteille d’eau minérale, ça ira.
不喝茶吗？|Tu ne prends pas de thé ?
不喝，我平时喝咖啡[或者/还是/但是]矿泉水。|Non, d’habitude je bois du café ou de l’eau minérale.
= boissons-2|Boire un verre|啤酒 酒 或|
这个周末一起去喝酒，好吗？|On va boire un verre ensemble ce week-end ?
好啊，周六或周日都行。|D’accord, samedi ou dimanche, ça me va.
你喜欢 喝 什么酒？|Qu’est-ce que tu aimes boire comme alcool ?
我只喝啤酒。|Je ne bois que de la bière.
= perdu|Perdu !|不见 伞 被|70
我的伞怎么不见了？|Comment ça se fait que mon parapluie a disparu ?
可能[被/把/对]弟弟拿走了。|Il a peut-être été pris par mon petit frère.
外面 正在 下雨。|Dehors, il pleut en ce moment.
你先用我的吧。|Prends le mien en attendant.
= perdu-2|Le sac|丢 雨衣 放 包|71
我的包丢了！|J’ai perdu mon sac !
你把包 放在 哪儿了？|Où est-ce que tu as mis ton sac ?
放在椅子上，跟我的雨衣一起。|Sur la chaise, avec mon imperméable.
雨衣还在，包可能[被/把/对]拿走了。|L’imperméable est encore là, le sac a peut-être été pris.
= preter|Emprunter et rendre|借 还 把|68
你的书能借我看看吗？|Tu peux me prêter ton livre ?
可以，明天[把/被/给]它还给我就行。|D’accord, il suffit que tu me le rendes demain.
我 看完 就还你。|Je te le rends dès que je l’ai fini.
不用着急。|Pas besoin de te presser.
= preter-2|L’ordinateur|换 用 笔记本|
我的笔记本太旧了，想换一个新的。|Mon ordinateur portable est trop vieux, je veux en changer.
你 用了 几年了？|Tu l’as depuis combien d’années ?
用了五年了。|Ça fait cinq ans.
那该换了。|Alors il est temps d’en changer.

# 1b|1|日常生活|rì cháng shēng huó|Vie quotidienne|Les autres et les courses
= famille|La famille|爷爷 奶奶 口 咱们|10
你家有几口人？|Vous êtes combien dans ta famille ?
五口人：爷爷、奶奶、爸爸、妈妈和我。|Cinq : mon grand-père, ma grand-mère, mon père, ma mère et moi.
周末[咱们/别人/自己]一起去看你爷爷奶奶吧。|Ce week-end, allons voir tes grands-parents ensemble.
他们 一定 很高兴。|Ils seront sûrement très contents.
= famille-2|Oncles et tantes|叔叔 阿姨 姐妹|
你有姐妹吗？|Tu as des sœurs ?
没有，我只有一个哥哥。|Non, j’ai seulement un grand frère.
那个阿姨 是 谁？|Qui est cette dame ?
那是我阿姨，她旁边是我叔叔。|C’est ma tante, et à côté d’elle, c’est mon oncle.
= couple|Le couple|结婚 爱人 跟|64
你结婚了吗？|Tu es marié ?
结婚了，我跟我爱人结婚三年[了/过/着]。|Oui, ça fait trois ans que je suis marié avec ma femme.
你们 是怎么 认识的？|Comment vous vous êtes rencontrés ?
在大学认识的。|À l’université.
= couple-2|Mari et femme|夫妻 男人 女人|
那对夫妻是你的邻居吗？|Ce couple, ce sont tes voisins ?
对，那个男人是医生，那个女人是老师。|Oui, l’homme est médecin et la femme est professeure.
他们 有 两个孩子。|Ils ont deux enfants.
他们一家人都很热情。|Toute leur famille est très chaleureuse.
= ages|Grandir|出生 长 可爱|96
你的女儿多大了？|Ta fille a quel âge ?
她是 二零二二年 出生的。|Elle est née en 2022.
她长得真快，也真可爱！|Elle grandit vraiment vite, et elle est vraiment mignonne !
她们班有十[五六/六八/七九]个孩子，她最小。|Il y a quinze ou seize enfants dans sa classe, c’est la plus petite.
= ages-2|Jeunes et vieux|大人 老人 年轻 老|
公园里有很多老人。|Il y a beaucoup de personnes âgées au parc.
对，早上大人和老人都来这里锻炼。|Oui, le matin, les adultes et les personnes âgées viennent tous faire de l’exercice ici.
那个 老爷爷 跑得 真快。|Ce vieux monsieur court vraiment vite.
他看起来很年轻！|Il a l’air très jeune !
= marche|Au marché|西瓜 斤 公斤 大概|95
老板，这个西瓜多重？|Patron, combien pèse cette pastèque ?
[大概/必须/马上]五公斤，就是十斤。|Environ cinq kilos, c’est-à-dire dix livres.
我 只要 半个。|Je n’en veux que la moitié.
好，一共十五块。|D’accord, ça fait quinze yuans en tout.
= marche-2|La monnaie|香蕉 毛 角|
香蕉怎么卖？|Combien coûtent les bananes ?
三块五角一斤，就是三块五毛。|Trois yuans cinq jiao la livre, c’est-à-dire trois yuans cinq mao.
给我 两斤 香蕉。|Donnez-moi deux livres de bananes.
好，一共七块。|D’accord, ça fait sept yuans en tout.
= payer|Payer|超市 一共 分|17
你在超市买了什么？|Qu’est-ce que tu as acheté au supermarché ?
一些水果和牛奶。|Des fruits et du lait.
[一共/到处/一块儿]多少钱？|Ça fait combien en tout ?
九十九块 九毛 九分。|Quatre-vingt-dix-neuf yuans, neuf mao et neuf fen.
= payer-2|La carte|元 信用卡 万|
这个电脑一万元。|Cet ordinateur coûte dix mille yuans.
太贵了！可以用信用卡吗？|C’est trop cher ! Je peux payer par carte de crédit ?
可以。请 在这儿 写名字。|Oui. Signez ici, s’il vous plaît.
好的，给你。|D’accord, voilà.
= restaurant|Au restaurant|菜单 请客 差|43
你觉得这家饭馆怎么样？|Tu trouves comment ce restaurant ?
菜[不怎么样/怎么样/不怎么]，服务也很差。|Les plats ne sont pas terribles, et le service est mauvais aussi.
可是 菜单上的菜 很便宜。|Mais les plats de la carte sont très bon marché.
那今天我请客，我们去别的饭馆吧。|Alors c’est moi qui invite aujourd’hui, allons dans un autre restaurant.
= restaurant-2|À emporter|外卖 位 米|
您好，请问几位？|Bonjour, vous êtes combien ?
三位。 还有 地方吗？|Trois. Il reste de la place ?
对不起，今天人太多了。|Désolé, il y a trop de monde aujourd’hui.
那我们回家叫外卖吧，我想吃米饭。|Alors rentrons commander à emporter, j’ai envie de riz.
= vetements|Les vêtements|裤子 裙子 条|12
你买了什么？|Qu’est-ce que tu as acheté ?
一[条/张/本]裤子和一条裙子。|Un pantalon et une jupe.
裙子 漂亮 吗？|La jupe est jolie ?
很漂亮，你看看。|Très jolie, regarde.
= vetements-2|L’été|衬衫 上衣 短裤 短|
夏天到了，我想买几条短裤。|L’été est là, je veux acheter quelques shorts.
我想买一件衬衫。|Moi, je veux acheter une chemise.
这件 上衣 有点儿短。|Ce haut est un peu court.
不短，很好看。|Il n’est pas court, il est très joli.
= essayer|Essayer|试 鞋 双 大小|
这双鞋我可以试试吗？|Je peux essayer cette paire de chaussures ?
可以。大小怎么样？|Bien sûr. Et la taille ?
有 小一点儿的 吗？|Vous en avez une plus petite ?
有，你再试试这双。|Oui, essayez celle-ci.
= essayer-2|Le manteau|合适 大衣 特别|16
这件大衣怎么样？|Comment tu trouves ce manteau ?
[特别/比/得]好看，也很合适。|Il est particulièrement beau, et il te va bien.
可是 有点儿 贵。|Mais il est un peu cher.
不贵，比那件便宜多了。|Il n’est pas cher, il est beaucoup moins cher que l’autre.
= couleurs|Les couleurs|黄色 蓝 别的|11
你喜欢黄色的还是蓝的？|Tu préfères le jaune ou le bleu ?
都不太喜欢。有没有[别的/别人/咱们]颜色？|Je n’aime pas trop les deux. Vous avez d’autres couleurs ?
还有 白的 和红的。|Il y a aussi du blanc et du rouge.
我要白的。|Je prends le blanc.
= couleurs-2|Vieux et laid|旧 难看 其他|
你这件衣服太旧了。|Ce vêtement est trop vieux.
是吗？我觉得不难看。|Ah bon ? Je ne le trouve pas laid.
其他的 衣服 呢？|Et tes autres vêtements ?
其他的都在洗衣机里。|Les autres sont tous dans la machine à laver.
= joie|La joie|开心 满意 啊|62
你今天怎么这么开心啊？|Pourquoi tu es si content aujourd’hui ?
我的成绩很好，老师很满意。|J’ai de très bonnes notes, le professeur est très satisfait.
真 为你 高兴！|Je suis vraiment content pour toi !
我也高兴[得/的/地]很！|Moi aussi, je suis très content !
= joie-2|Bien accueilli|感到 热情 喜爱|
你在中国生活，感到开心吗？|Tu te sens heureux de vivre en Chine ?
很开心，大家都很热情。|Oui, tout le monde est très chaleureux.
你最 喜爱 哪个城市？|Quelle ville tu préfères ?
我最喜爱成都。|Je préfère Chengdu.
= tristesse|La tristesse|难过 哭 别人|59
她怎么哭[起来/下来/过去]了？|Pourquoi elle s’est mise à pleurer ?
她的小狗丢了，她很难过。|Son petit chien a disparu, elle est très triste.
我们 去帮她 找吧。|Allons l’aider à le chercher.
好，别人也在找。|D’accord, les autres cherchent aussi.
= tristesse-2|La colère|生气 着急 急|
你别生气了。|Ne te fâche pas.
我能不急吗？他又迟到了。|Comment ne pas m’énerver ? Il est encore en retard.
着急 也 没有用。|Ça ne sert à rien de s’énerver.
好吧，我们再等十分钟。|Bon, attendons encore dix minutes.
= peur|La peur|害怕 怕 担心|51
我很害怕坐飞机。|J’ai très peur de prendre l’avion.
怕[什么/怎么/多少]啊，飞机很安全。|Peur ? Pas du tout, l’avion est très sûr.
我 还是 有点儿担心。|Je suis quand même un peu inquiète.
别担心，我和你一起去。|Ne t’inquiète pas, j’y vais avec toi.
= peur-2|Fais attention|放心 小心 注意|
路上小心！|Fais attention en route !
放心吧，我会注意的。|Ne t’inquiète pas, je ferai attention.
到了 给我 打电话。|Appelle-moi quand tu seras arrivée.
好的，再见！|D’accord, au revoir !
= amis|Entre amis|聊天 聊 一边|86
好久不见！咱们去喝茶聊天吧。|Ça fait longtemps ! Allons boire un thé et discuter.
好啊，我们可以一边喝茶，[一边/又/一起]聊。|D’accord, on peut discuter en buvant le thé.
你想 聊 什么？|De quoi tu veux parler ?
聊聊你的新工作。|De ton nouveau travail.
= amis-2|Rencontres|见面 遇到 遇见|20
你知道我今天遇到谁了吗？|Tu sais qui j’ai croisé aujourd’hui ?
谁？|Qui ?
小王！我[一边/一起/也]走路一边听音乐，就遇见了他。|Xiao Wang ! J’écoutais de la musique en marchant, et je suis tombé sur lui.
我 跟他 好久 没见面了。|Ça fait longtemps que je ne l’ai pas vu.
= voisins|Les voisins|邻居 小区 安静 自己|78
你们小区怎么样？|Comment est ta résidence ?
很安静。昨天楼里搬来了[一个/这个/那个]新邻居。|Très calme. Hier, un nouveau voisin a emménagé dans l’immeuble.
他 一个人 住吗？|Il habite seul ?
对，他自己住，很少出门。|Oui, il vit seul et sort rarement.
= voisins-2|Le bruit|声音 声 难听|79
你听，什么声音？|Écoute, c’est quoi ce bruit ?
楼上 有人 在唱歌。|Quelqu’un chante à l’étage.
真难听！以前楼上很安静。|C’est affreux ! Avant, c’était calme à l’étage.
上个月楼上搬[走/着/在]了一家人，又搬来了一家新的。|Le mois dernier, une famille est partie de l’étage, et une nouvelle est arrivée.
= habitudes|Les habitudes|习惯 生活 一般|42
你习惯这里的生活了吗？|Tu t’es habitué à la vie ici ?
习惯了。一般[来说/看来/起来]，我晚上十点睡觉。|Oui. En général, je me couche à dix heures du soir.
那你 几点 起床？|Et tu te lèves à quelle heure ?
早上六点。|À six heures du matin.
= habitudes-2|Toujours en retard|平时 总是 总|
你平时几点吃早饭？|D’habitude, tu prends ton petit-déjeuner à quelle heure ?
七点。可是我总是起晚。|À sept heures. Mais je me lève toujours en retard.
你 为什么 总起晚？|Pourquoi tu te lèves toujours en retard ?
因为我晚上总是看手机。|Parce que je regarde toujours mon téléphone le soir.
= weekend|Le week-end|周末 打算 一块儿|83
这个周末你打算做什么？|Qu’est-ce que tu comptes faire ce week-end ?
[或者/还是/和]去爬山，或者在家看书。|Soit aller en montagne, soit lire à la maison.
我们 一块儿 去爬山吧。|Allons en montagne ensemble.
好啊！|D’accord !
= weekend-2|Les loisirs|还是 经常 爱好|
你有什么爱好？|Qu’est-ce que tu as comme loisirs ?
我经常去游泳。|Je vais souvent nager.
你喜欢 游泳 还是跑步？|Tu préfères nager ou courir ?
都喜欢。|J’aime les deux.

# 2|2|教育情况|jiào yù qíng kuàng|Études
= classe|La classe|班级 班 黑板|15
你们班级有多少学生？|Combien d’élèves il y a dans votre classe ?
三十个。我们班的同学[个个/张张/本本]都很努力。|Trente. Dans notre classe, les élèves sont tous très travailleurs.
你的名字 写在 黑板上 了。|Ton nom est écrit au tableau.
因为我今天考得最好！|Parce que j’ai eu la meilleure note aujourd’hui !
= classe-2|Garçons et filles|年级 男生 女生|
你上几年级？|Tu es en quelle année ?
我上三年级。|Je suis en troisième année.
你们 年级 男生多 还是 女生多？|Dans ton année, il y a plus de garçons ou de filles ?
女生多一点儿。|Un peu plus de filles.
= manuel|Le manuel|课本 课文 句子 讲|45
从今天[起/到/去]，我们学第五课。|À partir d’aujourd’hui, on étudie la leçon cinq.
请大家打开课本，看课文。|Ouvrez tous votre manuel et regardez le texte.
老师，这个句子 是 什么意思？|Professeur, que veut dire cette phrase ?
别急，我先讲一下。|Pas de panique, je vais d’abord l’expliquer.
= manuel-2|Prendre des notes|段 页 笔记|
请看第二十页的第一段。|Regardez le premier paragraphe de la page vingt.
老师讲的，我 都 写在 笔记里了。|Ce que le professeur a expliqué, je l’ai tout noté.
你的笔记能借我看看吗？|Tu peux me prêter tes notes ?
可以，给你。|Oui, tiens.
= devoirs|Les devoirs|作业 完成 认真|61
今天的作业太多了！|Il y a trop de devoirs aujourd’hui !
你今天写得[完/见/开]吗？|Tu vas réussir à les finir aujourd’hui ?
写得完。我 会 认真 完成的。|Oui. Je vais les terminer sérieusement.
那我等你一起吃饭。|Alors je t’attends pour manger ensemble.
= devoirs-2|Réviser|练习 练 复习|
明天考试，你复习了吗？|Il y a un examen demain, tu as révisé ?
复习了。我还做了很多练习。|Oui. J’ai aussi fait beaucoup d’exercices.
我也 想练 一下 口语。|Moi aussi, je veux m’entraîner un peu à l’oral.
那我们一起练吧。|Alors entraînons-nous ensemble.
= dictionnaire|Le dictionnaire|词典 字典 查|
这个字是什么意思？|Que veut dire ce caractère ?
我也不知道，查一下字典吧。|Je ne sais pas non plus, cherchons dans le dictionnaire.
我没有字典，只有词典。|Je n’ai pas de dictionnaire de caractères, seulement un dictionnaire de mots.
词典 也 可以。|Un dictionnaire de mots, ça marche aussi.
= dictionnaire-2|Le crayon et le papier|铅笔 纸 地 常用|34
给我一张纸，还有你的铅笔。|Donne-moi une feuille, et ton crayon.
你要做什么？|Qu’est-ce que tu vas faire ?
我要把常用的字 一个 一个地 写下来。|Je vais écrire les caractères courants un par un.
好办法，[一个/个个/一些]一个地记，就不会忘。|Bonne méthode : en les apprenant un par un, on ne les oublie pas.
= langues|Les langues|语言 中文 外语|39
你会说几种外语？|Tu parles combien de langues étrangères ?
两种：法语和中文。|Deux : le français et le chinois.
学中文的人越来[越/更/很]多了。|Il y a de plus en plus de gens qui apprennent le chinois.
中文 是一种 很有意思的 语言。|Le chinois est une langue très intéressante.
= langues-2|Progresser|对话 水平 提高|
我想提高我的中文水平。|Je veux améliorer mon niveau de chinois.
你可以 多听 中文 对话。|Tu peux écouter plus de dialogues en chinois.
好主意，我每天听半个小时。|Bonne idée, j’en écouterai une demi-heure par jour.
你会越来越好的！|Tu vas progresser de plus en plus !
= matieres|Les matières|成绩 数学 难|46
你的数学成绩怎么样？|Comment sont tes notes en maths ?
不太好。[对/给/向]我来说，数学太难了。|Pas terribles. Pour moi, les maths, c’est trop difficile.
别担心，我 可以 帮你。|Ne t’inquiète pas, je peux t’aider.
谢谢你！|Merci !
= matieres-2|Histoire et sport|历史 体育 文化|
你最喜欢哪门课？|Quelle matière préfères-tu ?
我喜欢历史，可以了解很多文化。|J’aime l’histoire, on peut découvrir beaucoup de cultures.
我 最喜欢 体育课。|Moi, je préfère le sport.
你真爱运动！|Tu aimes vraiment le sport !
= ecole|À l’école|校园 校长 迟到|82
你们的校园真漂亮！|Votre campus est vraiment beau !
谢谢！我们先去教室，[再/又/才]去图书馆。|Merci ! Allons d’abord en classe, puis à la bibliothèque.
快点儿，别 迟到 了。|Dépêche-toi, ne sois pas en retard.
你看，校长在门口。|Regarde, le directeur est à la porte.
= ecole-2|Le collège|初中 学期 室|
你妹妹上初中了吗？|Ta petite sœur est au collège ?
上了，这个学期她很忙。|Oui, ce semestre, elle est très occupée.
她 今天 在家吗？|Elle est à la maison aujourd’hui ?
不在，她在学校的音乐室练习唱歌。|Non, elle répète ses chansons dans la salle de musique de l’école.
= comprendre|Comprendre|明白 清楚 简单|33
老师讲的你听得[懂/极/坏]吗？|Tu arrives à comprendre ce que le professeur explique ?
听得懂，他讲得很清楚。|Oui, il explique très clairement.
这个问题很简单，你明白了吗？|Cette question est très simple, tu as compris ?
我 明白 了， 谢谢！|J’ai compris, merci !
= comprendre-2|Facile ou pas|懂得 了解 容易|
学中文容易吗？|C’est facile d’apprendre le chinois ?
不容易，可是很有意思。|Ce n’est pas facile, mais c’est très intéressant.
你 了解 中国 文化吗？|Tu connais la culture chinoise ?
了解一点儿。我懂得，学语言也要学文化。|Un peu. Je sais qu’apprendre une langue, c’est aussi apprendre une culture.
= memoire|Se souvenir|记得 忘记 遍|14
你还记得这个字吗？|Tu te souviens encore de ce caractère ?
我忘记了，你再说一[遍/张/双]吧。|Je l’ai oublié, redis-le une fois.
好，我 再说 一遍。|D’accord, je le redis une fois.
谢谢，这次我记住了。|Merci, cette fois je l’ai retenu.
= memoire-2|Un problème difficile|记 认得 难题|
这个字你认得吗？|Tu reconnais ce caractère ?
认得，可是我写不出来。|Je le reconnais, mais je n’arrive pas à l’écrire.
这是一个难题。|C’est un problème difficile.
你 每天 记 五个字 吧。|Retiens cinq caractères par jour.
= solutions|Trouver une solution|办法 怎样 怎么办|7
我的电脑坏了，怎么办？|Mon ordinateur est en panne, que faire ?
别急，我们 一起 想 办法。|Pas de panique, cherchons une solution ensemble.
你想买一个[怎样/什么/多少]的电脑？|Quel genre d’ordinateur tu veux acheter ?
我也不知道，你帮我看看吧。|Je ne sais pas trop, aide-moi à regarder.
= solutions-2|Résoudre|方法 解决 回答|65
这个问题[怎样/什么/哪个]解决？|Comment résoudre ce problème ?
我有一个好方法。|J’ai une bonne méthode.
什么方法？快回答我！|Quelle méthode ? Réponds-moi vite !
先 问 老师， 再 自己 练习。|D’abord demander au professeur, puis s’entraîner seul.
= etranger|Étudier à l’étranger|留学 不但 而且|87
你为什么想去中国留学？|Pourquoi tu veux aller étudier en Chine ?
在中国，不但可以学中文，[而且/但是/所以]可以了解中国文化。|En Chine, non seulement on peut apprendre le chinois, mais on peut aussi découvrir la culture chinoise.
你 什么时候 去？|Tu pars quand ?
明年九月。|En septembre de l’année prochaine.
= etranger-2|Les étudiants étrangers|留学生 教 聪明|
你们学校有很多留学生吗？|Il y a beaucoup d’étudiants étrangers dans ton école ?
有，我 教 他们 中文。|Oui, je leur enseigne le chinois.
他们学得怎么样？|Ils apprennent comment ?
他们都很聪明，学得很快。|Ils sont tous très intelligents, ils apprennent très vite.
= vacances|Les vacances|放假 假期 的话|31
你们什么时候放假？|Vous êtes en vacances quand ?
下个星期。 假期 你 打算 做什么？|La semaine prochaine. Qu’est-ce que tu comptes faire pendant les vacances ?
有时间[的话/如果/因为]，我想去上海。|Si j’ai le temps, je voudrais aller à Shanghai.
那我们一起去吧！|Alors allons-y ensemble !
= vacances-2|Après les cours|放学 最后 努力|90
你每天几点放学？|Tu finis les cours à quelle heure tous les jours ?
四点。可是今天是最后一次考试。|À quatre heures. Mais aujourd’hui, c’est le dernier examen.
你努力的话，[就/才/都]会考得很好。|Si tu fais des efforts, tu réussiras très bien.
我 一定 会 努力的。|Je ferai sûrement des efforts.
= perseverer|Persévérer|坚持 终于 一直|60
学了两个月，我有点儿累了。|Après deux mois d’études, je suis un peu fatigué.
你一直学得很好，要坚持[下去/上去/过来]。|Tu as toujours bien travaillé, il faut continuer.
好， 我会 坚持 下去的。|D’accord, je vais continuer.
你看，你终于能看懂中文书了！|Regarde, tu arrives enfin à lire des livres en chinois !
= perseverer-2|Saisir sa chance|机会 一定 得到|
我得到了一个去中国的机会！|J’ai eu une occasion d’aller en Chine !
太好了！ 你 一定 要去。|Super ! Il faut absolument que tu y ailles.
我也这么想。|C’est aussi ce que je pense.
这样的机会不多。|Ce genre d’occasion n’est pas fréquent.
= bibliotheque|À la bibliothèque|图书馆 故事 电子书|47
你 经常 去 图书馆 吗？|Tu vas souvent à la bibliothèque ?
不常去，我看电子书。|Pas souvent, je lis des livres électroniques.
图书馆有很多故事书。|Il y a beaucoup de livres d’histoires à la bibliothèque.
可是我一本[也/很/就]没看过。|Mais je n’en ai pas lu un seul.
= bibliotheque-2|Ça m’intéresse|兴趣 感兴趣 看来|
你对什么感兴趣？|Qu’est-ce qui t’intéresse ?
我对中国历史 很 感兴趣。|L’histoire chinoise m’intéresse beaucoup.
看来你的兴趣很多。|On dirait que tu as beaucoup de centres d’intérêt.
是啊，我什么都想学。|Oui, j’ai envie de tout apprendre.

# 3|3|职场生活|zhí chǎng shēng huó|Travail
= collegues|Les collègues|同事 经理 办公室|1
[老/们/家]王在办公室吗？|Lao Wang est au bureau ?
不在，他跟经理去开会了。|Non, il est parti en réunion avec le directeur.
你们 是 同事 吗？|Vous êtes collègues ?
对，我们在一个办公室工作。|Oui, on travaille dans le même bureau.
= collegues-2|Les clients|员 客人 以外|
今天来了很多客人。|Beaucoup de clients sont venus aujourd’hui.
服务员 都 很忙。|Les serveurs sont tous très occupés.
除了你以外，还有谁能来帮忙？|À part toi, qui d’autre peut venir aider ?
小李也能来。|Xiao Li peut venir aussi.
= reunion|La réunion|会议 开会 会2|94
你在哪儿？快来开会！|Tu es où ? Viens vite à la réunion !
我下[了/着/得]车就来。|J’arrive dès que je descends du bus.
今天的会议 很 重要。|La réunion d’aujourd’hui est très importante.
我知道，这个会我一定参加。|Je sais, je participerai sans faute à cette réunion.
= reunion-2|C’est fini|结束 参加 刚才|
会议什么时候结束？|La réunion se termine quand ?
刚才 已经 结束 了。|Elle vient de se terminer.
有多少人参加了？|Combien de personnes y ont participé ?
二十多个人。|Une vingtaine.
= conges|Les congés|请假 休假 工作日|24
你明天不来上班吗？|Tu ne viens pas travailler demain ?
对，我[向/关于/从]经理请假了。|Non, j’ai demandé un congé au directeur.
明天 是 工作日， 你去 哪儿？|Demain, c’est un jour de travail, tu vas où ?
我去休假，下个星期回来。|Je pars en congé, je reviens la semaine prochaine.
= conges-2|Pas besoin|不用 行 不行|23
我帮你拿箱子吧。|Je vais t’aider à porter la valise.
[不用/没有/不是]，我自己能拿。|Pas besoin, je peux la porter seul.
这么重， 你 一个人 不行。|Elle est si lourde, tu n’y arriveras pas seul.
那好吧，一起拿行吗？|Bon d’accord, on la porte ensemble, ça te va ?
= taches|Les tâches|办 干 必须|21
你在干什么呢？|Qu’est-ce que tu fais ?
经理让我办一件事，我必须今天做完。|Le directeur m’a demandé de m’occuper d’une affaire, je dois la finir aujourd’hui.
你 一个人 做得完 吗？|Tu vas réussir à la finir seul ?
没问题，[大概/必须/一共]六点就能做完。|Pas de problème, je devrais avoir fini vers six heures.
= taches-2|Tout de suite|得2 该1 马上|
已经十点了，我得走了。|Il est déjà dix heures, je dois y aller.
别急，你 该 先 吃饭。|Pas si vite, tu devrais d’abord manger.
不吃了，我马上就要上班。|Je ne mange pas, je commence le travail tout de suite.
那你带一个面包吧。|Alors prends un pain avec toi.
= courrier|Le courrier|邮件 邮箱 发|57
你收到我的邮件了吗？|Tu as reçu mon e-mail ?
没有。你 发到 哪个 邮箱 了？|Non. Tu l’as envoyé à quelle adresse ?
我发到你公司的邮箱了。|À ta boîte mail du travail.
等一下，我找[到/住/走]了。|Attends, je l’ai trouvé.
= courrier-2|Une lettre|封 信 收到 收|
妈妈，我收到了一封信！|Maman, j’ai reçu une lettre !
是谁 写给你 的？|Qui te l’a écrite ?
是我的中国朋友。|Mon ami chinois.
你好好收着吧。|Garde-la bien.
= banque|À la banque|银行 银行卡 服务|
你好，我想办一张银行卡。|Bonjour, je voudrais demander une carte bancaire.
好的，请 先 写 你的名字。|D’accord, écrivez d’abord votre nom, s’il vous plaît.
这家银行的服务真好。|Le service de cette banque est vraiment bien.
谢谢，欢迎再来。|Merci, au plaisir de vous revoir.
= banque-2|Le numéro|卡 号码 为|
你的电话号码是多少？|Quel est votre numéro de téléphone ?
一三九，八八六六，五五二二。|139 8866 5522.
你的卡 明天 就 能 拿到。|Vous pourrez retirer votre carte dès demain.
太好了，谢谢你为我做了这么多。|Super, merci d’avoir fait tout ça pour moi.
= choisir|Choisir|选择 选 决定|
这两个工作，你选择哪个？|Entre ces deux emplois, lequel tu choisis ?
我也 不知道 选 哪个。|Je ne sais pas non plus lequel choisir.
你自己决定吧。|Décide toi-même.
好，我想一想。|D’accord, je vais réfléchir.
= choisir-2|D’accord ou pas|认为 以为 同意|80
我以为你不同意。|Je croyais que tu n’étais pas d’accord.
我同意。我认为这个办法是很好[的/了/吗]。|Je suis d’accord. Je pense que cette solution est vraiment bonne.
那 我们 就这样 做吧。|Alors faisons comme ça.
好！|D’accord !
= problemes|Les problèmes|影响 发现 发生 可是|88
发生了什么事？|Qu’est-ce qui s’est passé ?
我发现电脑坏了，会影响我的工作。|J’ai découvert que l’ordinateur est en panne, ça va gêner mon travail.
虽然电脑坏了，[可是/所以/而且]你可以用我的。|Même si ton ordinateur est en panne, tu peux utiliser le mien.
谢谢， 你 帮了我 大忙。|Merci, tu me rends un grand service.
= problemes-2|Exigeant|关系 要求 可|
经理对我们的要求很高。|Le directeur est très exigeant avec nous.
没关系， 我们 可以 做好。|Ce n’est pas grave, on peut bien faire.
可我有点儿担心。|Mais je suis un peu inquiet.
别担心，有问题就问我。|Ne t’inquiète pas, si tu as un problème, demande-moi.
= objectifs|Les objectifs|发展 为了 重要|26
[为了/因为/所以]公司的发展，我们要多学习。|Pour le développement de l’entreprise, nous devons apprendre davantage.
对，学习很重要。|Oui, apprendre, c’est très important.
你 最近 在学 什么？|Qu’est-ce que tu apprends en ce moment ?
我在学中文。|J’apprends le chinois.
= objectifs-2|Changer|变 变成 主要|93
你变了很多！|Tu as beaucoup changé !
是吗？[为了/因为/所以]身体健康，我每天跑步。|Ah bon ? Pour être en bonne santé, je cours tous les jours.
你 变成了 一个 运动员！|Tu es devenu un sportif !
主要是我想多锻炼。|C’est surtout que je veux faire plus d’exercice.
= parcours|Mon parcours|以前 以后 过去|50
你以前做什么工作？|Tu faisais quel travail avant ?
我以前是老师，过去的工作很有意思。|Avant, j’étais professeur, mon ancien travail était très intéressant.
那 以后 你 想做 什么？|Et plus tard, tu veux faire quoi ?
我想先学中文，学完[以后/时间/中间]去中国工作。|Je veux d’abord apprendre le chinois, et une fois fini, aller travailler en Chine.
= parcours-2|Et ensuite|后来 然后 先|
你是怎么来这家公司的？|Comment tu es arrivé dans cette entreprise ?
我 先 在 银行 工作了 三年。|J’ai d’abord travaillé trois ans dans une banque.
后来呢？|Et ensuite ?
然后我就来这儿了。|Ensuite, je suis venu ici.

# 4|4|自然与环境|zì rán yǔ huán jìng|Nature et environnement
= saisons|Les saisons|季节 季 四季 春天|
你最喜欢哪个季节？|Quelle saison préfères-tu ?
我最喜欢春天， 春天的 花 很漂亮。|Je préfère le printemps, les fleurs du printemps sont très jolies.
成都四季都很好。|À Chengdu, les quatre saisons sont agréables.
对，每一季都有好吃的水果。|Oui, chaque saison a ses bons fruits.
= saisons-2|L’été et l’hiver|夏天 秋天 冬天|74
这里的冬天冷吗？|L’hiver est froid ici ?
不太冷，可是夏天很热。|Pas trop, mais l’été est très chaud.
那 秋天 怎么样？|Et l’automne ?
秋天跟春天[一样/一起/一点儿]，不冷也不热。|L’automne, c’est pareil que le printemps, ni froid ni chaud.
= temps|Le temps qu’il fait|太阳 风 刮|84
今天的天气真奇怪。|Le temps est vraiment bizarre aujourd’hui.
是啊，一会儿出太阳，[一会儿/一边/一起]刮风。|Oui, tantôt il y a du soleil, tantôt il y a du vent.
外面的 风 大 吗？|Il y a beaucoup de vent dehors ?
很大，你多穿点儿衣服。|Beaucoup, mets plus de vêtements.
= temps-2|Il fait frais|凉快 冰 变化|
最近天气变化很大。|Le temps change beaucoup ces derniers temps.
昨天很热，今天 就 凉快 了。|Hier, il faisait très chaud, aujourd’hui il fait déjà frais.
明天会下雪吗？|Il va neiger demain ?
不会，还没有那么冷。冬天河上才会有冰。|Non, il ne fait pas encore assez froid. C’est en hiver qu’il y a de la glace sur la rivière.
= paysages|Les paysages|山 河 海|
你家 附近 有 山 吗？|Il y a des montagnes près de chez toi ?
有，山下还有一条河。|Oui, et il y a une rivière en bas de la montagne.
我家附近只有海。|Près de chez moi, il n’y a que la mer.
那你经常去海边吧？|Alors tu vas souvent au bord de la mer ?
= paysages-2|Grimper|爬 草 更|73
明天我们去爬山吧！|Allons en montagne demain !
好啊！那边的山 很高， 草 也很多。|D’accord ! Les montagnes là-bas sont très hautes, et il y a beaucoup d’herbe.
那边的山比这边的山[更/很/非常]高吗？|Elles sont encore plus hautes que celles d’ici ?
对，而且也更漂亮。|Oui, et elles sont aussi plus belles.
= jardin|Au jardin|公园 花 开花 树|32
公园里的树开花了，花很漂亮！|Les arbres du parc ont fleuri, les fleurs sont très belles !
是吗？我们去看看吧。|Ah bon ? Allons voir.
[我们/我的/我了]两个人一起去吧。|Allons-y tous les deux ensemble.
好，我们 在 树下面 见。|D’accord, on se retrouve sous l’arbre.
= jardin-2|Le jardin|草地 花园 园|
你家有花园吗？|Ta maison a un jardin ?
有，我 每天 在 花园里 看书。|Oui, je lis dans le jardin tous les jours.
花园里有草地吗？|Il y a une pelouse dans le jardin ?
有，这个园子不大，可是很漂亮。|Oui, ce jardin n’est pas grand, mais il est très joli.
= animaux|Les animaux|动物 动物园 大熊猫 只1|75
你喜欢什么动物？|Quel animal tu aimes ?
我 最 喜欢 大熊猫。|Je préfère le panda géant.
成都的动物园有好几只大熊猫。|Le zoo de Chengdu a plusieurs pandas géants.
小熊猫[跟/比/对]大熊猫一样可爱吗？|Le petit panda est aussi mignon que le panda géant ?
= animaux-2|Élever un animal|养 极 常见|
你养过小狗吗？|Tu as déjà eu un petit chien ?
养过，我的小狗 可爱 极了。|Oui, mon petit chien était super mignon.
在中国，养狗的人多吗？|En Chine, il y a beaucoup de gens qui ont un chien ?
很多，这是很常见的。|Beaucoup, c’est très courant.
= ferme|À la campagne|牛 羊 马|76
你奶奶家 有 牛 吗？|Il y a des vaches chez ta grand-mère ?
有，还有很多羊和马。|Oui, il y a aussi beaucoup de moutons et de chevaux.
马跑得比牛快多了。|Les chevaux courent beaucoup plus vite que les vaches.
羊[不比/不跟/比不]牛跑得快。|Les moutons ne courent pas plus vite que les vaches.
= ferme-2|Les oiseaux|鸟 地2 跳|
你看，树上有很多鸟！|Regarde, il y a plein d’oiseaux dans l’arbre !
一只小鸟 跳到 地上 了。|Un petit oiseau a sauté par terre.
它在找东西吃。|Il cherche quelque chose à manger.
我们别动，看看它。|Ne bougeons pas, regardons-le.
= lune|La lune|月亮 世界 久|36
你看，今天的月亮真大！|Regarde, la lune est vraiment grosse aujourd’hui !
是啊，世界上 每个 地方的人 都能 看到它。|Oui, partout dans le monde, les gens peuvent la voir.
我们看了很久了，现在怎么看不清楚了？|On la regarde depuis longtemps, pourquoi on ne la voit plus bien ?
别急，不一会儿[就/才/都]能看清楚了。|Patience, dans peu de temps on la verra bien.
= lune-2|Longtemps|好久 半天 一样|
好久不见！|Ça fait longtemps !
是啊，我等了你半天。|Oui, je t’ai attendu un bon moment.
对不起， 路上 车 太多了。|Désolé, il y avait trop de voitures sur la route.
没事，你跟以前一样，还是喜欢迟到。|Ce n’est rien, tu es comme avant, toujours en retard.
= environnement|L’environnement|环境 只要 比如|92
环境 对我们 很 重要。|L’environnement est très important pour nous.
只要大家都努力，环境[就/才/也]会变好。|Du moment que tout le monde fait des efforts, l’environnement va s’améliorer.
我们可以做什么？|Qu’est-ce qu’on peut faire ?
比如，少开车，多骑自行车。|Par exemple, moins conduire et faire plus de vélo.
= environnement-2|S’entraider|以上 以下 帮助|
这个城市有一百万人以上。|Cette ville a plus d’un million d’habitants.
可是 十岁 以下的 孩子 不多。|Mais il n’y a pas beaucoup d’enfants de moins de dix ans.
我们公司在帮助城里的学校。|Notre entreprise aide les écoles de la ville.
你们做得真好。|Vous faites vraiment du bon travail.

# 5|5|当代社会|dāng dài shè huì|Société actuelle
= ville|La ville|城市 市 街 地铁|55
你喜欢这个城市吗？|Tu aimes cette ville ?
喜欢，市里的街都很干净。|Oui, les rues de la ville sont toutes très propres.
你每天 怎么 去 上班？|Comment tu vas au travail tous les jours ?
坐地铁。[地铁方便/方便地铁的/地铁的很方便]最重要。|En métro. Que le métro soit pratique, c’est le plus important.
= ville-2|Le quartier|马路 地方 附近|
你家附近有超市吗？|Il y a un supermarché près de chez toi ?
有，就在马路对面。|Oui, juste en face, de l’autre côté de la rue.
这个地方 真 不错。|Cet endroit est vraiment pas mal.
是啊，我很喜欢住在这儿。|Oui, j’aime beaucoup habiter ici.
= orientation|Demander son chemin|路口 红绿灯 向|25
请问，银行怎么走？|Excusez-moi, comment aller à la banque ?
你[向/在/对]前走，到了路口就能看到。|Allez tout droit, au carrefour vous la verrez.
路口 有 红绿灯 吗？|Il y a un feu au carrefour ?
有，过了红绿灯就是。|Oui, c’est juste après le feu.
= orientation-2|La bonne direction|方向 路边 经过|
我们 是不是 走错 方向 了？|On ne s’est pas trompés de direction ?
没有，我们刚才经过了那个公园。|Non, on vient de passer devant ce parc.
我累了，在路边休息一下吧。|Je suis fatigué, reposons-nous un peu au bord de la route.
好，就五分钟。|D’accord, juste cinq minutes.
= points-cardinaux|La carte|地图 东 西|
你 看得懂 这张 地图吗？|Tu arrives à lire cette carte ?
看得懂。这边是东，那边是西。|Oui. De ce côté, c’est l’est, de l’autre, l’ouest.
我们要去哪边？|On doit aller de quel côté ?
我们要往西走。|On doit aller vers l’ouest.
= points-cardinaux-2|Nord et sud|南 北 中间|3
你家在城市的南边还是北边？|Ta maison est au sud ou au nord de la ville ?
在中间。|Au milieu.
中国的[北/前/里]方冬天很冷吗？|Dans le nord de la Chine, il fait très froid l’hiver ?
对， 南方 不太 冷。|Oui. Dans le sud, il ne fait pas trop froid.
= velo|À vélo|自行车 骑 汽车 辆|
你今天骑自行车来的吗？|Tu es venu à vélo aujourd’hui ?
对，我的 汽车 坏了。|Oui, ma voiture est en panne.
你还有别的车吗？|Tu as une autre voiture ?
没有，我家只有一辆车。|Non, chez moi on n’a qu’une seule voiture.
= velo-2|En sécurité|方便 安全 司机|54
你为什么不开车？|Pourquoi tu ne conduis pas ?
[骑车/在骑车/骑车了]又方便又便宜。|Le vélo, c’est pratique et bon marché.
可是 骑车 安全 吗？|Mais est-ce que c’est sûr, le vélo ?
很安全，这里的司机开车都很小心。|Très sûr, ici les conducteurs font tous très attention.
= train|Le train|高铁 站 检票|
我们坐几点的高铁？|On prend le TGV de quelle heure ?
十点的，我们 九点 到 车站 吧。|Celui de dix heures, arrivons à la gare à neuf heures.
什么时候检票？|Quand est-ce qu’on contrôle les billets ?
九点半就开始检票了。|Le contrôle commence dès neuf heures et demie.
= train-2|En retard|晚点 出发 如果|89
我们的车晚点了。|Notre train est en retard.
那我们 什么时候 出发？|Alors on part quand ?
可能十一点吧。|Peut-être à onze heures.
如果你饿了，[就/才/都]先去吃点儿东西吧。|Si tu as faim, va d’abord manger quelque chose.
= avion|L’avion|起飞 护照 行李|66
飞机几点起飞？|L’avion décolle à quelle heure ?
三点。你的护照带了吗？|À trois heures. Tu as pris ton passeport ?
带了，在我的 行李 里。|Oui, il est dans mes bagages.
你[不是/是不是/不]说要放在包里吗？|Tu n’avais pas dit que tu le mettrais dans ton sac ?
= avion-2|Partir et accueillir|离开 带 接|
你什么时候离开成都？|Quand est-ce que tu quittes Chengdu ?
明天早上。|Demain matin.
到了以后，谁 去 机场 接你？|Une fois arrivé, qui viendra te chercher à l’aéroport ?
我哥哥会来接我，我给他带了很多礼物。|Mon frère viendra me chercher, je lui ai apporté beaucoup de cadeaux.
= voyage|Le voyage|宾馆 游客 外地|8
这家宾馆有很多外地游客。|Il y a beaucoup de touristes d’autres régions dans cet hôtel.
是啊，这里什么[都/就/才]很贵。|Oui, ici, tout est très cher.
我们 去 别的 地方 住吧。|Allons loger ailleurs.
好，我们走吧。|D’accord, allons-y.
= voyage-2|Bienvenue|来自 欢迎 船|
欢迎你们来成都！|Bienvenue à Chengdu !
谢谢！ 我们 来自 法国。|Merci ! Nous venons de France.
你们是怎么来的？坐船吗？|Comment êtes-vous venus ? En bateau ?
不是，我们坐飞机来的。|Non, nous sommes venus en avion.
= telephone|Le téléphone|关机 开机 耳机|
你的手机怎么关机了？|Pourquoi ton téléphone est éteint ?
没电了。我 现在 开机。|Il n’avait plus de batterie. Je l’allume maintenant.
你的耳机呢？|Et tes écouteurs ?
在包里，我一会儿用。|Dans mon sac, je vais m’en servir tout à l’heure.
= telephone-2|Seulement si|只有 才 只能|91
我的手机坏了，只能用你的了。|Mon téléphone est en panne, je ne peux utiliser que le tien.
用吧。 你 要 给谁 打电话？|Vas-y. Tu veux appeler qui ?
给我妈妈，可是我记不住她的号码。|Ma mère, mais je n’arrive pas à retenir son numéro.
那只有问你爸爸，[才/就/都]能知道了。|Alors il n’y a qu’en demandant à ton père que tu le sauras.
= internet|Sur Internet|上网 网站 关注|6
你 每天 上网 多长时间？|Tu passes combien de temps sur Internet par jour ?
两个小时。我很关注这个网站。|Deux heures. Je suis ce site de près.
这个网站我怎么打不[开/见/好]？|Pourquoi je n’arrive pas à ouvrir ce site ?
你的电脑太旧了。|Ton ordinateur est trop vieux.
= internet-2|Les jeux|游戏 常 常常|19
你 常常 玩 游戏 吗？|Tu joues souvent aux jeux vidéo ?
常玩，昨天我玩了三个小时。|Souvent, hier j’ai joué trois heures.
今天你[又/再/就]玩了三个小时！|Aujourd’hui, tu as encore joué trois heures !
对不起，明天我少玩一点儿。|Désolé, demain je jouerai un peu moins.
= infos|Les nouvelles|新闻 报纸 节目|
你每天看新闻吗？|Tu regardes les informations tous les jours ?
看，我还看报纸。|Oui, et je lis aussi le journal.
晚上 有 一个 很好看的 节目。|Ce soir, il y a une émission très bien.
那我们一起看吧。|Alors regardons-la ensemble.
= infos-2|D’après les nouvelles|听说 根据 关于|28
你听说了吗？明天要下大雨。|Tu as entendu ? Il va pleuvoir très fort demain.
[根据/关于/对]今天的新闻，明天还会刮大风。|D’après les informations d’aujourd’hui, il y aura aussi beaucoup de vent demain.
关于 明天的 比赛， 你 知道 什么吗？|Pour le match de demain, tu sais quelque chose ?
下雨的话，就不比赛了。|S’il pleut, il n’y aura pas de match.
= recemment|Récemment|最近 刚 刚刚|
你最近怎么样？|Comment tu vas ces derniers temps ?
很好，我刚找到了一个新工作。|Très bien, je viens de trouver un nouveau travail.
太好了！什么时候 开始 上班？|Super ! Tu commences quand ?
今天刚刚开始！|Je viens tout juste de commencer, aujourd’hui !
= recemment-2|Soudain|不久 突然 前天|18
前天晚上，电突然没有了。|Avant-hier soir, il y a eu une coupure d’électricité soudaine.
是吗？ 后来 呢？|Ah bon ? Et ensuite ?
不久就有电了，可是我[一直/马上/先]没睡好。|L’électricité est revenue peu après, mais je n’ai pas bien dormi de toute la nuit.
你今天早点儿睡吧。|Couche-toi tôt ce soir.
= monde|Le monde|到处 好多 几乎|
这个城市到处都是人。|Dans cette ville, il y a du monde partout.
是啊，几乎 每天 都有 好多 游客。|Oui, il y a beaucoup de touristes presque tous les jours.
他们来自哪儿？|D’où viennent-ils ?
来自世界上的很多地方。|De nombreux endroits du monde.
= monde-2|De plus en plus|比较 越 挺|49
你觉得成都怎么样？|Comment tu trouves Chengdu ?
挺好的，比较安静。|Plutôt bien, assez calme.
我也是，越住 越 喜欢。|Moi aussi, plus j’y habite, plus j’aime.
我的中文也越说越[好/很好/更好]了。|Et mon chinois s’améliore à mesure que je le parle.
= opinions|Les opinions|相信 奇怪 其实|38
你相信他说的话吗？|Tu crois ce qu’il dit ?
我不太相信，他说的话有点儿奇怪。|Pas trop, ce qu’il dit est un peu bizarre.
[在/给/对]我看来，他其实是个好人。|Selon moi, en fait, c’est quelqu’un de bien.
你 说得 也 对。|Tu as raison aussi.
= opinions-2|Bien sûr|当然 有用 好像|
这本书有用吗？|Ce livre est utile ?
当然有用！|Bien sûr que oui !
你 好像 很 喜欢 这本书。|On dirait que tu aimes beaucoup ce livre.
是啊，我看了三遍了。|Oui, je l’ai lu trois fois.
= entraide|S’entraider|关心 身边 受|
你最近很累吧？|Tu es très fatigué ces derniers temps, non ?
谢谢你关心我。工作太多了，我有点儿受不了。|Merci de te soucier de moi. J’ai trop de travail, je n’en peux plus.
别着急， 我 来 帮你。|Ne t’inquiète pas, je vais t’aider.
还好我身边有你。|Heureusement que tu es là, près de moi.
= entraide-2|Recevoir de l’aide|受到 心里 有关|53
你的中文进步很快！|Ton chinois progresse très vite !
在老师的帮助[下/中/外]，我学得越来越好。|Avec l’aide du professeur, j’apprends de mieux en mieux.
我 心里 很 高兴。|Ça me fait très plaisir.
你受到了很多帮助，这跟你的努力也有关。|Tu as reçu beaucoup d’aide, et c’est aussi lié à tes efforts.
= dates|Les dates|后天 后年 前年|
我们后天见吧。|Voyons-nous après-demain.
好。 你 什么时候 去中国？|D’accord. Tu pars en Chine quand ?
后年。我前年去过一次。|Dans deux ans. J’y suis allé une fois il y a deux ans.
真好！|Super !
= dates-2|Les heures|刻 除了 节|44
现在几点？|Quelle heure est-il ?
八点一刻。 我 九点 有 一节课。|Huit heures et quart. J’ai un cours à neuf heures.
除了你以外，别的同学[都/还/就]有课吗？|À part toi, les autres élèves ont tous cours ?
没有，只有我有课。|Non, il n’y a que moi qui ai cours.
= separations|Se séparer|分开 直到 又|30
我们 分开 已经 十年了。|Ça fait déjà dix ans qu’on s’est séparés.
是啊，直到今天我们才又见面了。|Oui, ce n’est qu’aujourd’hui qu’on se revoit.
我很想你，[可是/然后/如果]我没有时间来看你。|Tu m’as beaucoup manqué, mais je n’avais pas le temps de venir te voir.
没关系，你现在来了。|Ce n’est pas grave, tu es là maintenant.
= separations-2|Juste devant moi|只2 只是 面前|
你怎么不说话？|Pourquoi tu ne parles pas ?
我只是太高兴了。|Je suis juste trop content.
我 只 想 好好 看看你。|Je veux seulement bien te regarder.
我就在你面前啊！|Je suis juste devant toi !

# 6|6|文化与传统|wén huà yǔ chuán tǒng|Culture et traditions
= fetes|Les fêtes|节日 过节 过|9
你最喜欢哪个节日？|Quelle fête préfères-tu ?
春节。 过节的 时候， 一家人 都在一起。|La fête du Printemps. Pendant la fête, toute la famille est réunie.
今年你在哪儿过春节？|Où est-ce que tu passes la fête du Printemps cette année ?
在奶奶家。我想买点儿[什么/哪儿/谁]送给她。|Chez ma grand-mère. Je voudrais lui acheter quelque chose.
= fetes-2|Le Nouvel An|新年 礼物 晚会|
新年快乐！这是给你的礼物。|Bonne année ! Voici un cadeau pour toi.
谢谢！ 今天晚上 你 来 晚会 吗？|Merci ! Tu viens à la soirée ce soir ?
当然来！|Bien sûr que je viens !
那我们晚上见。|Alors à ce soir.
= artistes|Les artistes|画家 画 名人|2
你看，这是一个画家画的。|Regarde, c’est un peintre qui l’a peint.
他 是 一个 名人 吗？|C’est quelqu’un de célèbre ?
是，在中国很多人都知道他。|Oui, en Chine, beaucoup de gens le connaissent.
我也想当画[家/员/子]！|Moi aussi, je veux être peintre !
= artistes-2|Le spectacle|有名 音乐 表演|
晚上有一个音乐表演，你想去吗？|Il y a un spectacle de musique ce soir, tu veux y aller ?
谁表演？|Qui joue ?
一个 很有名的 歌手。|Un chanteur très célèbre.
太好了，我们一起去吧。|Super, allons-y ensemble.
= photos|Les photos|照片 拍照 照|
这些照片是你拍的吗？|C’est toi qui as pris ces photos ?
对，我 很 喜欢 拍照。|Oui, j’adore prendre des photos.
你照得真好！|Tu prends vraiment de belles photos !
谢谢，下次我给你照。|Merci, la prochaine fois, je te prendrai en photo.
= photos-2|L’appareil photo|照相 相机 张|72
你的新相机真好看！|Ton nouvel appareil photo est vraiment beau !
来，我们照一张相吧。|Viens, prenons une photo.
好，大家 笑着 看 这边。|D’accord, tout le monde regarde par ici en souriant.
我妹妹总是站[着/了/过]照相。|Ma petite sœur prend toujours les photos debout.
= sport|Le sport|锻炼 体育馆 球场|
你每天锻炼身体吗？|Tu fais de l’exercice tous les jours ?
每天都锻炼，我 经常 去 体育馆。|Tous les jours, je vais souvent au gymnase.
体育馆旁边有一个球场。|Il y a un terrain à côté du gymnase.
对，我们周末去那儿打球。|Oui, on va y jouer au ballon le week-end.
= sport-2|Tennis ou badminton|网球 羽毛球 最好|58
你会打网球吗？|Tu sais jouer au tennis ?
不会，我只会打羽毛球。|Non, je sais seulement jouer au badminton.
那我教你吧。 你 最好 穿 运动鞋。|Alors je vais t’apprendre. Tu ferais mieux de mettre des chaussures de sport.
好，我把你的电话写[下/起/到]来。|D’accord, je note ton numéro.
= competition|La compétition|比赛 运动会 运动员|
下个月 学校 有 运动会。|Le mois prochain, il y a une rencontre sportive à l’école.
你参加什么比赛？|Tu participes à quelle épreuve ?
跑步。我想当一个运动员。|La course. Je veux devenir sportif.
你一定能跑得很快！|Tu vas sûrement courir très vite !
= competition-2|Marquer des points|得分 得1 加|77
昨天的比赛你得了第一吗？|Tu as gagné la première place au match d’hier ?
得了！我比别人[多/很多/更多]得了五分。|Oui ! J’ai marqué cinq points de plus que les autres.
太好了！ 你的 得分 是 多少？|Super ! C’est quoi ton score ?
二十加五，二十五分。|Vingt plus cinq, vingt-cinq points.
= nord-sud|Le Nord et le Sud|北方 南方 东方|22
你是北方人还是南方人？|Tu es du Nord ou du Sud ?
我是南方人，可是我在北方住了很多年。|Je suis du Sud, mais j’ai vécu de nombreuses années dans le Nord.
东方的 文化 很 有意思。|La culture orientale est très intéressante.
我以为你是北方人，[其实/终于/当然]你是南方人！|Je croyais que tu étais du Nord, en fait tu es du Sud !
= nord-sud-2|Différent ou pareil|西方 不同 差不多|
中国和西方的节日有什么不同？|Quelle différence y a-t-il entre les fêtes chinoises et occidentales ?
有 很多 不同。|Il y a beaucoup de différences.
新年呢？|Et le Nouvel An ?
新年差不多，大家都很高兴。|Le Nouvel An, c’est à peu près pareil, tout le monde est content.
= regions|Les régions|国家 东北 东南|56
中国是一个很大的国家。|La Chine est un très grand pays.
你去过东北吗？|Tu es déjà allé dans le Nord-Est ?
没去过， 我 只 去过 东南。|Non, je ne suis allé que dans le Sud-Est.
[我的那本新/那本的新/新那本的]书里有很多东南的照片。|Mon nouveau livre a beaucoup de photos du Sud-Est.
= regions-2|Le lieu|西北 西南 地点|
成都在中国的西南。|Chengdu est dans le sud-ouest de la Chine.
那西北呢？|Et le Nord-Ouest ?
西北 有 很多 山。|Il y a beaucoup de montagnes dans le Nord-Ouest.
我们下次见面的地点就在成都吧！|Notre prochain lieu de rendez-vous, ce sera Chengdu !
= invite|Être invité|做客 名单 种|37
明天我去朋友家做客。|Demain, je suis invité chez un ami.
你 的 名字 在 名单上 吗？|Ton nom est sur la liste ?
在。我要带哪种礼物？|Oui. Quel genre de cadeau je dois apporter ?
[看来/看完/看书]你很担心，带点儿水果就行。|On dirait que tu t’inquiètes, apporte juste quelques fruits.
= invite-2|Les bonnes phrases|子 中 句|
到了朋友家，我说什么？|Une fois chez mon ami, qu’est-ce que je dis ?
你说一句谢谢就行。|Il suffit de dire merci.
在 中文的 句子中， 哪句 最 常用？|Parmi les phrases en chinois, laquelle est la plus courante ?
我觉得是谢谢，孩子们都会说。|Je crois que c’est merci, même les enfants savent le dire.
`

/** Stations de révision entre deux lignes : identifiant, titre, station de chaque ligne. */
const CORRESPONDANCES: [string, string, string, string][] = [
  ['corr-sante', 'Santé et sport', 'hopital-2', 'sport-2'],
  ['corr-saisons', 'Vêtements et saisons', 'essayer-2', 'saisons-2'],
  ['corr-contacts', 'Amis et téléphone', 'amis-2', 'telephone-2'],
  ['corr-voyages', 'Vacances et voyages', 'vacances-2', 'voyage-2'],
  ['corr-choix', 'Solutions et choix', 'solutions-2', 'choisir-2'],
  ['corr-ville', 'Ville et nature', 'environnement-2', 'ville-2'],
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
export type VilleId = 'pekin' | 'chengdu'
export type Ville = { id: VilleId; nom: string; hanzi: string; niveau: string }
/** Dans l'ordre du programme : Pékin d'abord. */
export const VILLES: Ville[] = [
  { id: 'pekin', nom: 'Pékin', hanzi: '北京', niveau: 'HSK 1 et 2' },
  { id: 'chengdu', nom: 'Chengdu', hanzi: '成都', niveau: 'HSK 3' },
]
export const VILLE_BY_ID = Object.fromEntries(VILLES.map((v) => [v.id, v])) as Record<VilleId, Ville>

export type Ligne = {
  id: string
  ville: VilleId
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
  ville: VilleId
  type: 'station' | 'correspondance' | 'terminus'
  /** lignes desservies (deux pour une correspondance) */
  lignes: string[]
  titre: string
  words: string[]
  grammaire: number[]
  dialogue: Replique[]
}

function parse(raw: string, ville: VilleId, correspondances: [string, string, string, string][]) {
  const lignes: Ligne[] = []
  const arrets: Arret[] = []
  for (const line of raw.split('\n')) {
    if (!line.trim() || line.startsWith('//')) continue
    if (line.startsWith('# ')) {
      const [id, numero, hanzi, pinyin, fr, branche = ''] = line.slice(2).split('|')
      // Chengdu : 1A, 1B, 2… ; Pékin (p1, p2…) : 1, 2…
      const code = ville === 'pekin' ? numero : id.toUpperCase()
      lignes.push({ id, ville, numero: Number(numero), code, hanzi, pinyin, fr, branche, arrets: [] })
    } else if (line.startsWith('= ')) {
      const [id, titre, words, points] = line.slice(2).split('|')
      const ligne = lignes[lignes.length - 1]
      arrets.push({ id, ville, type: 'station', lignes: [ligne.id], titre, words: words.split(' '), grammaire: (points ?? '').split(' ').filter(Boolean).map(Number), dialogue: [] })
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
  const corr: Arret[] = correspondances.map(([id, titre, a, b]) => ({
    id,
    ville,
    type: 'correspondance',
    lignes: [ligneDe(a).id, ligneDe(b).id],
    titre,
    words: [...recents(a), ...recents(b)],
    grammaire: [],
    dialogue: [],
  }))
  const termini: Arret[] = lignes.map((l) => ({
    id: `terminus-${l.id}`,
    ville,
    type: 'terminus',
    lignes: [l.id],
    titre: 'Terminus',
    words: l.arrets.flatMap((id) => byId[id].words),
    grammaire: l.arrets.flatMap((id) => byId[id].grammaire),
    dialogue: [],
  }))
  correspondances.forEach(([id, , ...stations]) => {
    for (const st of stations) {
      const l = ligneDe(st)
      l.arrets.splice(l.arrets.indexOf(st) + 1, 0, id)
    }
  })
  lignes.forEach((l) => l.arrets.push(`terminus-${l.id}`))
  return { lignes, arrets: [...arrets, ...corr, ...termini] }
}

const PEKIN = parse(RAW_PEKIN, 'pekin', [])
const CHENGDU = parse(RAW, 'chengdu', CORRESPONDANCES)
/** Lignes et arrêts des deux villes, Pékin d'abord. */
export const LIGNES = [...PEKIN.lignes, ...CHENGDU.lignes]
export const ARRETS = [...PEKIN.arrets, ...CHENGDU.arrets]

export const ARRET_BY_ID: Record<string, Arret> = Object.fromEntries(ARRETS.map((a) => [a.id, a]))
export const LIGNE_BY_ID: Record<string, Ligne> = Object.fromEntries(LIGNES.map((l) => [l.id, l]))
