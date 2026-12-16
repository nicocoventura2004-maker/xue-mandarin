// Les 148 points de grammaire des niveaux 1 et 2 (programme officiel HSK 3.0, voir GRAMMAIRE_NIVEAU1 et
// GRAMMAIRE_NIVEAU2 dans officiel.ts), appris dans les stations de Pékin.
// Explications, exemples et exercices rédigés pour l'app (aucune phrase copiée du programme).
// Numéro dans l'app : 1000 + numéro officiel au niveau 1, 2000 + numéro au niveau 2. Il sert d'identifiant :
// ne jamais le changer une fois publié.
//
// Un point : g(numéro, titre, explication, [exemple, exemple], exercice), comme dans grammaire.ts.
// Les phrases n'emploient que des caractères des niveaux 1 et 2 (testé).

import type { PointGrammaire } from './grammaire'

export const POINTS_12: PointGrammaire[] = []

function g(
  n: number,
  titre: string,
  explication: string,
  exemples: [string, string][],
  [phrase, choix, fr]: [string, string[], string],
) {
  POINTS_12.push({
    n,
    titre,
    explication,
    exemples: exemples.map(([zh, fr]) => ({ zh, fr })),
    exercice: { phrase, choix, fr },
    sources: ['ia'],
    // rédigé pour l'app, puis relu (explication, naturel des phrases, un seul bon choix par exercice)
    status: 'relu',
  })
}

g(1067, 'Dire un prix : 块 et 元',
  'Pour l’argent, on dit 块 à l’oral et 元 à l’écrit (sur une étiquette). On peut ajouter 钱 à la fin : 十块钱. Pour demander le prix : 多少钱？',
  [['这本书三十五块。', 'Ce livre coûte trente-cinq yuans.'],
   ['一杯茶十块钱。', 'Un thé coûte dix yuans.']],
  ['这个苹果多少钱？两＿钱。', ['块', '个', '岁'], 'Combien coûte cette pomme ? Deux yuans.'])

// ——— Ligne 1 : moi et les autres ———

g(1009, 'Les pronoms : 我, 你, 他, 她, 它',
  '我 : je, moi. 你 : tu, toi. 他 : il, lui. 她 : elle. 它 : il ou elle pour une chose ou un animal. 您 est le vous de politesse. Le pronom ne change jamais de forme : 我 veut dire je, me et moi.',
  [['我是老师，他是学生。', 'Je suis professeur, il est étudiant.'],
   ['她是我妈妈。', 'C’est ma mère.']],
  ['我哥哥二十岁，＿是学生。', ['他', '她', '它'], 'Mon grand frère a vingt ans, il est étudiant.'])

g(1045, 'Les phrases sans sujet',
  'Certaines phrases n’ont pas de sujet : pour la météo (下雨了 : il pleut), pour saluer ou remercier (谢谢！再见！), ou pour annoncer quelque chose (上课了 : le cours commence).',
  [['下雪了！', 'Il neige !'],
   ['上课了，大家坐下吧。', 'Le cours commence, asseyez-vous tous.']],
  ['外边＿雨了，你别走了。', ['下', '有', '是'], 'Il pleut dehors, ne pars pas.'])

g(1020, 'Dire non : 不, 没 et 不要',
  '不 nie le présent, le futur ou une habitude : 我不喝茶. 没 (ou 没有) nie une action passée ou pas encore faite : 我没吃饭, et la possession : 我没有钱. 不要 sert à interdire : 不要说话 !',
  [['我今天不去学校。', 'Je ne vais pas à l’école aujourd’hui.'],
   ['他昨天没来。', 'Il n’est pas venu hier.']],
  ['我昨天＿去商店。', ['没', '不', '很'], 'Je ne suis pas allé au magasin hier.'])

g(1052, '是 : être',
  '是 relie deux noms : A 是 B, « A est B ». Il ne se met pas devant un adjectif : on dit 他很高, pas 他是高. À la négation : 不是.',
  [['我是中国人。', 'Je suis chinois.'],
   ['这不是我的书。', 'Ce n’est pas mon livre.']],
  ['她＿我的老师。', ['是', '很', '有'], 'C’est ma professeure.'])

g(1047, 'Les questions avec 吗',
  'Pour une question fermée (réponse oui ou non), on ajoute 吗 à la fin d’une phrase affirmative, sans changer l’ordre des mots. Pour répondre, on reprend le verbe : 是 ou 不是, 有 ou 没有.',
  [['你是学生吗？', 'Tu es étudiant ?'],
   ['你喜欢喝茶吗？', 'Tu aimes le thé ?']],
  ['你认识他＿？', ['吗', '呢', '的'], 'Tu le connais ?'])

g(1048, 'Les questions avec 什么, 谁, 哪儿',
  'Avec un mot interrogatif (什么 quoi, 谁 qui, 哪儿 où, 几 ou 多少 combien), on le place là où sera la réponse, et on n’ajoute pas 吗 : 你叫什么？我叫小明。',
  [['你想吃什么？', 'Qu’est-ce que tu veux manger ?'],
   ['他是谁？', 'Qui est-ce ?']],
  ['这是＿的书？是我的。', ['谁', '什么', '吗'], 'À qui est ce livre ? C’est le mien.'])

g(1043, 'Un adjectif comme verbe : 很高兴',
  'Un adjectif peut servir de verbe, sans 是 : 我很高兴, je suis content. On met presque toujours 很 devant ; ici, il ne veut pas vraiment dire « très ». Sans 很, la phrase sonne comme une comparaison.',
  [['今天很冷。', 'Il fait froid aujourd’hui.'],
   ['这个苹果很大。', 'Cette pomme est grosse.']],
  ['我的房间＿小。', ['很', '是', '有'], 'Ma chambre est petite.'])

g(1019, '也 et 还 : aussi',
  '也 se place après le sujet, devant le verbe : 我也是学生, moi aussi je suis étudiant. Jamais en début de phrase. 还 ajoute quelque chose de plus : 我要茶，还要水, je veux du thé, et aussi de l’eau.',
  [['他喜欢猫，也喜欢狗。', 'Il aime les chats, et aussi les chiens.'],
   ['我有一个哥哥，还有一个妹妹。', 'J’ai un grand frère, et aussi une petite sœur.']],
  ['你去，我＿去。', ['也', '还', '都'], 'Tu y vas, moi aussi j’y vais.'])

g(1002, 'Les suffixes 们 et 边',
  '们 après un pronom ou un nom de personne forme le pluriel : 我们, 同学们. On ne le met pas après un nombre : 三个同学, pas 三个同学们. 边 après 里, 外, 前, 后… forme un mot de lieu : 外边 (dehors), 里边 (dedans).',
  [['朋友们，我们走吧！', 'Les amis, allons-y !'],
   ['学校外边有一个商店。', 'Il y a un magasin à l’extérieur de l’école.']],
  ['孩子＿都在外边玩。', ['们', '边', '个'], 'Les enfants jouent tous dehors.'])

g(1016, '都 : tous',
  '都 veut dire « tous, tout ». Il se place après le sujet, juste devant le verbe, jamais devant le sujet : 我们都是学生, nous sommes tous étudiants.',
  [['我们都喜欢喝茶。', 'Nous aimons tous le thé.'],
   ['他的朋友都是中国人。', 'Ses amis sont tous chinois.']],
  ['他们三个人＿很忙。', ['都', '是', '个'], 'Ils sont occupés tous les trois.'])

g(1024, '的 : de, à (la possession)',
  '的 relie celui qui possède et ce qu’il possède : 我的书, mon livre ; 老师的名字, le nom du professeur. Devant un membre de la famille ou un ami proche, on peut l’enlever : 我妈妈, 我朋友.',
  [['这是妈妈的手机。', 'C’est le téléphone de maman.'],
   ['他的名字很好听。', 'Son nom est très joli.']],
  ['这是谁＿书？', ['的', '吗', '们'], 'À qui est ce livre ?'])

g(1029, 'Ce qui précise vient avant le nom',
  'En chinois, ce qui précise se place toujours avant le nom : 中国人 (une personne chinoise), 新书 (un livre neuf), 汉语老师 (un professeur de chinois). Pour la nationalité ou un mot d’une syllabe, pas de 的 : 中国人, pas 中国的人.',
  [['他是我的汉语老师。', 'C’est mon professeur de chinois.'],
   ['我想买新手机。', 'Je veux acheter un nouveau téléphone.']],
  ['我想买一本＿书。', ['新', '新是', '很新'], 'Je veux acheter un livre neuf.'])

g(1053, '有 : avoir, il y a',
  '有 veut dire « avoir » : 我有一个哥哥. La négation est toujours 没有, jamais 不有 : 我没有车.',
  [['我有两个妹妹。', 'J’ai deux petites sœurs.'],
   ['他没有手机。', 'Il n’a pas de téléphone portable.']],
  ['我＿有时间。', ['没', '不', '很'], 'Je n’ai pas le temps.'])

g(1049, 'Oui ou non : 是不是, 有没有',
  'On peut poser une question fermée en mettant le verbe deux fois, affirmatif puis négatif : 你是不是学生？ 你有没有哥哥？ 你去不去？ Dans ce cas, pas de 吗.',
  [['你喜欢不喜欢猫？', 'Tu aimes les chats, oui ou non ?'],
   ['他是不是你的朋友？', 'C’est ton ami, oui ou non ?']],
  ['你明天来＿来？', ['不', '没', '吗'], 'Tu viens demain, oui ou non ?'])

g(1036, 'L’âge, la date, le prix : sans verbe',
  'Pour l’âge, la date, l’heure ou un prix, le nombre peut servir de verbe, sans 是 : 我二十岁, j’ai vingt ans ; 今天星期一, aujourd’hui c’est lundi ; 这个十块, celui-ci fait dix yuans. À la négation, on remet 是 : 我不是二十岁.',
  [['我妹妹八岁。', 'Ma petite sœur a huit ans.'],
   ['明天星期六。', 'Demain, c’est samedi.']],
  ['你妈妈多大了？她四十＿。', ['岁', '年', '个'], 'Quel âge a ta mère ? Elle a quarante ans.'])

g(1026, 'Les petits mots de fin : 吗, 呢, 吧, 了',
  'Ces particules se mettent à la fin de la phrase. 吗 pose une question fermée. 呢 renvoie la question : 你呢 ?, et toi ? 吧 propose ou suppose : 我们走吧, allons-y. 了 annonce un changement : 下雨了, il s’est mis à pleuvoir.',
  [['我很好，你呢？', 'Je vais bien, et toi ?'],
   ['我们一起去吧！', 'Allons-y ensemble !']],
  ['太晚了，我们回家＿！', ['吧', '吗', '呢'], 'Il est trop tard, rentrons à la maison !'])

g(1038, 'Le complément d’objet, après le verbe',
  'Le complément d’objet se place après le verbe, comme en français : 我喝茶, je bois du thé. Le pronom aussi va après le verbe : 我爱你, je t’aime ; 我认识他, je le connais.',
  [['我每天看书。', 'Je lis tous les jours.'],
   ['她很喜欢她的老师。', 'Elle aime beaucoup sa professeure.']],
  ['我认识＿。', ['他', '他是', '是他'], 'Je le connais.'])

g(1039, 'Une description + 的 + le nom',
  'Pour décrire un nom avec plus d’un mot, on met 的 entre la description et le nom : 很好的朋友, un très bon ami ; 我买的书, le livre que j’ai acheté. Un adjectif d’une syllabe se colle au nom sans 的 : 好人, 新书.',
  [['她是一个很漂亮的女孩儿。', 'C’est une très jolie fille.'],
   ['这是很好吃的面条儿。', 'Ce sont des nouilles délicieuses.']],
  ['他有很多很好＿朋友。', ['的', '是', '了'], 'Il a beaucoup de très bons amis.'])

g(1015, 'Très, trop, un peu',
  'Devant un adjectif : 很 (très, souvent faible), 非常 (extrêmement), 真 (vraiment), 太……了 (trop, ou vraiment dans une exclamation), 有点儿 (un peu, souvent pour une gêne : 有点儿贵, un peu cher).',
  [['今天太冷了！', 'Il fait vraiment froid aujourd’hui !'],
   ['这个有点儿贵。', 'C’est un peu cher.']],
  ['这件衣服＿漂亮！', ['真', '是', '有'], 'Ce vêtement est vraiment joli !'])

g(1005, '想 et 要 : vouloir',
  '想 + verbe : avoir envie de (plus doux) : 我想去中国. 要 + verbe : vouloir, devoir, ou aller faire (plus décidé) : 我要回家了. 想 + une personne veut dire « penser à, manquer » : 我想妈妈, maman me manque.',
  [['我想喝一杯茶。', 'J’aimerais boire un thé.'],
   ['明天我要上班。', 'Demain, je dois travailler.']],
  ['我很＿去中国看看。', ['想', '觉得', '知道'], 'J’ai très envie d’aller voir la Chine.'])

g(1008, 'Les mots pour poser une question',
  '谁 qui, 什么 quoi ou quel, 哪 + classificateur lequel (哪个, 哪本), 哪些 lesquels, 哪儿 ou 哪里 où, 几 combien (petit nombre), 多少 combien, 怎么 comment, 怎么样 comment c’est, qu’en dis-tu.',
  [['你要哪个？', 'Lequel veux-tu ?'],
   ['你家有几口人？', 'Combien êtes-vous dans ta famille ?']],
  ['你的手机是＿个？', ['哪', '什么', '谁'], 'Ton téléphone, c’est lequel ?'])

g(2007, '自己 : soi-même',
  '自己 veut dire « soi-même ». Après un pronom, il insiste : 我自己, moi-même. Devant un verbe : 自己做, faire tout seul. 自己的 : son propre.',
  [['这是我自己做的饭。', 'C’est un repas que j’ai fait moi-même.'],
   ['孩子大了，可以自己去学校。', 'L’enfant a grandi, il peut aller à l’école tout seul.']],
  ['你的事情，你＿想想吧。', ['自己', '大家', '我们'], 'C’est ton affaire, réfléchis-y toi-même.'])

g(2003, 'Redoubler le verbe : un peu',
  'Redoubler un verbe adoucit, au sens de « un peu, rapidement ». Verbe d’une syllabe : 看看 ou 看一看. Verbe de deux syllabes : 介绍介绍, 休息休息. Au passé : 看了看.',
  [['你看看这本书吧。', 'Jette un œil à ce livre.'],
   ['我们休息休息吧。', 'Reposons-nous un peu.']],
  ['你来＿，这个字怎么写？', ['看看', '看是', '看的'], 'Viens regarder, comment s’écrit ce caractère ?'])

g(2009, 'Redoubler l’adjectif',
  'Un adjectif redoublé décrit de façon vivante, souvent avec affection : 大大的眼睛, de grands yeux ; 高高兴兴, tout joyeux. On ajoute 的 (ou 地 devant un verbe), et on n’emploie plus 很 : 大大的, pas 很大大的.',
  [['孩子们高高兴兴地回家了。', 'Les enfants sont rentrés tout joyeux.'],
   ['这个苹果红红的，很好看。', 'Cette pomme est bien rouge, elle est belle.']],
  ['他的个子＿的。', ['高高', '很高高', '高很'], 'Il est grand.'])

g(2031, '过 : avoir déjà fait',
  '过 après un verbe dit qu’on a déjà vécu quelque chose, au moins une fois : 我吃过饺子, j’ai déjà mangé des raviolis. Pour la question : 你……过……吗？',
  [['我见过你的妈妈。', 'J’ai déjà vu ta mère.'],
   ['你喝过红茶吗？', 'Tu as déjà bu du thé noir ?']],
  ['我看＿这个电影。', ['过', '着', '的'], 'J’ai déjà vu ce film.'])

g(2065, '是……的 : quand, où, comment',
  'Pour une action passée déjà connue, 是……的 met en avant le moment, le lieu ou la manière : 我是昨天来的, c’est hier que je suis venu ; 你是怎么来的？, comment es-tu venu ? 是 peut tomber, 的 reste.',
  [['他是坐飞机来的。', 'C’est en avion qu’il est venu.'],
   ['你是在哪儿学的汉语？', 'Où as-tu appris le chinois ?']],
  ['我是去年来中国＿。', ['的', '了', '过'], 'C’est l’an dernier que je suis venu en Chine.'])

// ——— Ligne 2 : la journée ———

g(1011, 'Les nombres, et 二 ou 两',
  'On compte : 一, 二, 三… 十 ; 十一 (dix-un), 二十 (deux-dix), 九十九. 百 : cent, 千 : mille, 零 : zéro, 半 : demi. Pour compter des choses, devant un classificateur, deux se dit 两 : 两个人. On garde 二 pour compter et dans les grands nombres : 十二, 二十.',
  [['我有两个哥哥。', 'J’ai deux grands frères.'],
   ['我的小狗两岁了。', 'Mon petit chien a deux ans.']],
  ['她有＿个女儿。', ['两', '二', '第二'], 'Elle a deux filles.'])

g(1044, 'La phrase avec un nom pour verbe',
  'Pour la date, l’heure, l’âge, un prix ou une origine, la phrase peut se passer de verbe : 今天七号, aujourd’hui on est le 7 ; 现在三点, il est trois heures. À la négation, il faut 不是 : 今天不是七号.',
  [['我妹妹六岁。', 'Ma petite sœur a six ans.'],
   ['这个七块钱。', 'Celui-ci coûte sept yuans.']],
  ['我弟弟＿。', ['七岁', '是七', '七个'], 'Mon petit frère a sept ans.'])

g(1032, 'Nombre + classificateur',
  'Entre un nombre et un nom, il faut un classificateur : 三本书, trois livres ; 五个人, cinq personnes. 这 et 那 en demandent un aussi : 这本书. Sans nom après, nombre + classificateur suffit : 我要两个.',
  [['他有两个女朋友！', 'Il a deux petites amies !'],
   ['这个多少钱？', 'Combien coûte celui-ci ?']],
  ['他有＿。', ['十个朋友', '个十朋友', '十朋友个'], 'Il a dix amis.'])

g(1013, 'Le classificateur emprunté : 杯',
  'Un récipient peut servir de classificateur : 一杯茶, une tasse de thé ; 两杯水, deux verres d’eau. On dit alors 杯 au lieu de 个.',
  [['我想喝一杯水。', 'J’aimerais boire un verre d’eau.'],
   ['我每天喝两杯牛奶。', 'Je bois deux verres de lait par jour.']],
  ['请给我一＿牛奶。', ['杯', '个', '本'], 'Un verre de lait, s’il vous plaît.'])

g(1068, 'Les rangs : 第 + nombre',
  '第 devant un nombre donne le rang : 第一, premier ; 第二天, le lendemain. On demande le rang avec 第几 : 你是第几次来？, c’est ta combientième visite ?',
  [['他是我的第一个朋友。', 'C’est mon premier ami.'],
   ['他是第三个到的。', 'Il est arrivé troisième.']],
  ['她是我们家的＿二个孩子。', ['第', '是', '几'], 'C’est la deuxième enfant de notre famille.'])

g(1070, 'Dire l’heure',
  '点 : l’heure ; 分 : les minutes ; 半 : et demie. 三点 : trois heures ; 八点半 : huit heures et demie ; 十点十分 : dix heures dix. Pour demander : 现在几点？ Le moment se dit avant le verbe : 我七点起床.',
  [['我们明天八点去吧。', 'Allons-y demain à huit heures.'],
   ['现在十点半。', 'Il est dix heures et demie.']],
  ['现在十二点＿。', ['半', '一半', '分'], 'Il est midi et demi.'])

g(1018, '再 : encore, de nouveau (plus tard)',
  '再 dit qu’une action se refera, ou se fera plus tard : 明天再来, reviens demain ; 再见, au revoir (« se revoir »). 再 + verbe sert aussi à demander encore : 再喝一杯吧, prends encore une tasse.',
  [['我想再看一个电影。', 'Je veux voir encore un film.'],
   ['我们明天再去吧。', 'Allons-y plutôt demain.']],
  ['妈妈，我想＿吃一个！', ['再', '在', '都'], 'Maman, j’en veux encore un !'])

g(1040, 'Le moment et le lieu, avant le verbe',
  'Ce qui dit quand ou comment se place avant le verbe, jamais à la fin : 我八点上班, je commence à huit heures. Le moment peut aussi aller en tête : 明天我去学校. Du plus grand au plus petit : 明天早上八点.',
  [['我明天上午在家。', 'Demain matin, je suis à la maison.'],
   ['我们在家吃饭。', 'Nous mangeons à la maison.']],
  ['我＿去朋友家。', ['早上八点', '八点早上', '去八点'], 'Je vais chez une amie à huit heures du matin.'])

g(1042, 'La phrase simple : sujet + verbe + complément',
  'La phrase la plus courante : sujet, puis verbe, puis complément. 我去学校, je vais à l’école ; 他吃苹果, il mange une pomme. Le moment et le lieu se mettent entre le sujet et le verbe.',
  [['我喜欢狗，他喜欢猫。', 'J’aime les chiens, il aime les chats.'],
   ['妈妈下午去朋友家。', 'Cet après-midi, maman va chez une amie.']],
  ['我弟弟＿电视。', ['看', '是', '很'], 'Mon petit frère regarde la télé.'])

g(1063, '了 en fin de phrase : ça a changé',
  '了 à la fin de la phrase annonce un changement ou une situation nouvelle : 下雨了, il s’est mis à pleuvoir ; 我二十岁了, j’ai vingt ans maintenant ; 我不去了, finalement je n’y vais pas.',
  [['我妹妹十岁了。', 'Ma petite sœur a dix ans maintenant.'],
   ['我会说汉语了。', 'Maintenant, je sais parler chinois.']],
  ['我不去＿，我想在家看电视。', ['了', '的', '过'], 'Finalement je n’y vais pas, je veux regarder la télé à la maison.'])

g(1069, 'L’année, le mois, le jour, la semaine',
  'On va du plus grand au plus petit : 二〇二六年五月八号, le 8 mai 2026. L’année se lit chiffre par chiffre. Le mois : un nombre + 月 (五月, mai). Le jour : un nombre + 号 (ou 日 à l’écrit). Les jours de la semaine : 星期 + un nombre, de 星期一 (lundi) à 星期六 ; dimanche : 星期日 ou 星期天.',
  [['今天是星期三。', 'Aujourd’hui, c’est mercredi.'],
   ['我星期六去朋友家。', 'Samedi, je vais chez une amie.']],
  ['明天是＿。', ['星期五', '五星期', '星期第五'], 'Demain, c’est vendredi.'])

g(1014, 'Les mots de temps qui comptent : 年, 天, 岁',
  '年 (an), 天 (jour) et 岁 (an d’âge) se mettent directement après le nombre, sans 个 : 三年, trois ans ; 两天, deux jours ; 五岁, cinq ans. Mais on dit 一个月, un mois, et 一个星期, une semaine.',
  [['他在中国住了三天。', 'Il est resté trois jours en Chine.'],
   ['我在家住了两年。', 'J’ai habité deux ans à la maison.']],
  ['他学了一＿汉语。', ['年', '个年', '年个'], 'Il a étudié le chinois pendant un an.'])

g(2075, 'Les numéros : 五月, 三号',
  'Un nombre + un mot comme 月, 号 ou 路 donne un numéro, sans 第 : 五月, le cinquième mois, mai ; 三号, le 3 ; 二〇八房间, la chambre 208. Attention : 五个月 veut dire « cinq mois » (une durée).',
  [['今天是五月八号。', 'Aujourd’hui, c’est le 8 mai.'],
   ['今天是十二月一号。', 'Aujourd’hui, c’est le 1er décembre.']],
  ['我是＿来中国的。', ['三月', '三个月', '第三月'], 'Je suis venu en Chine en mars.'])

g(2053, 'Combien de temps : verbe + durée',
  'La durée d’une action se met après le verbe : 我睡了八个小时, j’ai dormi huit heures ; 他学了两年汉语, il a étudié le chinois pendant deux ans. Elle ne va pas avant le verbe.',
  [['他睡了十个小时！', 'Il a dormi dix heures !'],
   ['我学了两年汉语。', 'J’ai étudié le chinois pendant deux ans.']],
  ['他每天睡＿。', ['八个小时', '小时八个', '八小时个'], 'Il dort huit heures par nuit.'])

g(1050, 'Donner un ordre ou demander',
  'Pour demander ou ordonner, on dit le verbe, souvent sans sujet : 坐 !, assieds-toi ! On adoucit avec 请 au début (请坐) ou 吧 à la fin (走吧). 快 presse : 快来 !, viens vite ! 别 ou 不要 interdisent.',
  [['大家请吃饭！', 'À table, tout le monde !'],
   ['请您休息一下！', 'Reposez-vous un peu, je vous en prie !']],
  ['很晚了，＿说话了！', ['别', '没', '很'], 'Il est tard, arrêtez de parler !'])

g(1030, 'Verbe + complément',
  'Beaucoup d’actions se disent avec un verbe et son complément, toujours dans cet ordre : 吃饭 (manger un repas), 喝茶 (boire du thé), 看书 (lire). Le complément ne passe jamais avant le verbe : 吃饭, pas 饭吃.',
  [['我喜欢看书。', 'J’aime lire.'],
   ['我们去喝茶吧。', 'Allons boire un thé.']],
  ['他晚上在家＿。', ['看电视', '电视看', '看的电视'], 'Le soir, il regarde la télé à la maison.'])

g(2017, '常 et 经常 : souvent',
  '常, 常常 et 经常 veulent dire « souvent ». Ils se placent devant le verbe : 我常常去书店. À la négation, on dit plutôt 不常 : 我不常看电视, je ne regarde pas souvent la télé.',
  [['我经常去朋友家吃饭。', 'Je vais souvent manger chez des amis.'],
   ['他常常来我家玩。', 'Il vient souvent jouer chez moi.']],
  ['我们＿在家吃晚饭。', ['常常', '多', '真常'], 'Nous dînons souvent à la maison.'])

g(2047, 'Une action pour décrire un nom : 我做的饭',
  'Un verbe, ou un sujet et son verbe, peut décrire un nom avec 的 : 我做的饭, le repas que j’ai fait ; 来的人, les gens qui viennent. Toute la description se met avant le nom.',
  [['这是妈妈做的饭。', 'C’est le repas que maman a préparé.'],
   ['你看的电影叫什么？', 'Comment s’appelle le film que tu regardes ?']],
  ['昨天来＿人是我朋友。', ['的', '了', '是'], 'La personne venue hier est une amie.'])

g(2056, 'A 还是 B ? : ou bien',
  '还是 relie deux choix dans une question : 你喝茶还是咖啡？, tu bois du thé ou du café ? La phrase est déjà une question : pas de 吗.',
  [['你今天去还是明天去？', 'Tu y vas aujourd’hui ou demain ?'],
   ['这是你的还是他的？', 'C’est à toi ou à lui ?']],
  ['你要米饭＿面条儿？', ['还是', '也是', '和'], 'Tu veux du riz ou des nouilles ?'])

g(1023, '和 : et (entre deux noms)',
  '和 relie deux noms ou deux pronoms : 我和你, toi et moi ; 苹果和牛奶. Il ne relie pas deux phrases ni deux verbes : pour « et » entre deux actions, on emploie 也 ou rien.',
  [['我和妈妈去买菜了。', 'Je suis allée acheter des légumes avec maman.'],
   ['他喜欢猫和狗。', 'Il aime les chats et les chiens.']],
  ['我买了鸡蛋＿水果。', ['和', '也', '都'], 'J’ai acheté des œufs et des fruits.'])

g(1051, 'S’exclamer : 太……了, 真……',
  'Pour une exclamation : 太 + adjectif + 了 (太好了 !, génial !), 真 + adjectif (真好看 !, que c’est beau !), ou 好 + adjectif à l’oral (好冷 !). Avec 太 seul, sans 了, le sens est « trop » : 太贵, trop cher.',
  [['你的猫真好玩儿！', 'Ton chat est vraiment drôle !'],
   ['你的家真大！', 'Ta maison est vraiment grande !']],
  ['这个苹果＿大了！', ['太', '是', '有'], 'Cette pomme est énorme !'])

g(1025, '了 après le verbe : c’est fait',
  '了 juste après le verbe dit que l’action est faite : 我喝了一杯茶, j’ai bu une tasse de thé. Souvent avec un nombre ou une précision après. À la négation, on enlève 了 et on met 没 : 我没喝茶.',
  [['我买了两个苹果。', 'J’ai acheté deux pommes.'],
   ['他吃了饭就回家了。', 'Après avoir mangé, il est rentré chez lui.']],
  ['我昨天看＿一个电影。', ['了', '着', '是'], 'Hier, j’ai vu un film.'])

g(1055, 'Il y a : lieu + 有 + chose',
  'Pour dire ce qu’il y a dans un lieu : le lieu d’abord, puis 有, puis la chose : 房间里有一个桌子, dans la chambre il y a une table. Pour demander : 房间里有什么？ Négation : 没有.',
  [['我的房间有一个大桌子。', 'Dans ma chambre, il y a une grande table.'],
   ['他家有很多椅子。', 'Chez lui, il y a beaucoup de chaises.']],
  ['我们家＿一个小狗。', ['有', '是', '在'], 'Chez nous, il y a un petit chien.'])

g(1066, '呢 : en ce moment',
  '呢 à la fin de la phrase peut dire que l’action est en cours : 他睡觉呢, il est en train de dormir. On peut le combiner avec 在 ou 正在 : 他在睡觉呢.',
  [['妈妈做饭呢。', 'Maman est en train de faire la cuisine.'],
   ['别说话，孩子们睡觉呢。', 'Ne parle pas, les enfants dorment.']],
  ['你等一下，我吃饭＿。', ['呢', '吗', '吧'], 'Attends un peu, je suis en train de manger.'])

g(1017, '在 et 正在 : être en train de',
  '在 ou 正在 devant un verbe disent que l’action est en cours : 我在吃饭, je suis en train de manger. 正在 insiste sur « juste maintenant ». À la négation, on dit 没在 : 我没在看电视.',
  [['他正在上课。', 'Il est en cours en ce moment.'],
   ['你在做什么？', 'Qu’est-ce que tu fais ?']],
  ['妈妈＿做饭。', ['正在', '再', '正再'], 'Maman est en train de faire la cuisine.'])

g(1065, '在 ou 正在 + verbe + 呢',
  'On peut dire « en train de » deux fois dans la même phrase : 在 (ou 正在) devant le verbe, et 呢 à la fin : 我在休息呢, je suis en train de me reposer. C’est très courant à l’oral.',
  [['他正在打电话呢。', 'Il est au téléphone en ce moment.'],
   ['我们在上课呢。', 'Nous sommes en cours.']],
  ['小明在睡觉＿，别说话。', ['呢', '吗', '吧'], 'Xiaoming est en train de dormir, ne parle pas.'])

g(2016, '已经, 还, 快要, 正 : le moment d’une action',
  'Ces adverbes se placent devant le verbe. 已经 : déjà (souvent avec 了). 还 : encore, toujours. 快, 快要 : bientôt. 正 : juste en ce moment. 有时候 : parfois.',
  [['他已经回家了。', 'Il est déjà rentré chez lui.'],
   ['我还在朋友家。', 'Je suis encore chez une amie.']],
  ['我＿吃饭了，你别做了。', ['已经', '正在', '快要'], 'J’ai déjà mangé, ne cuisine pas.'])

g(2014, '最, 多, 好 : le plus, que de',
  '最 devant un adjectif ou un verbe comme 喜欢 donne le superlatif : 最好, le meilleur ; 我最喜欢茶, ce que je préfère, c’est le thé. 多 et 好 dans une exclamation veulent dire « que, comme » : 多好看啊 !, que c’est beau !',
  [['他是我们家最小的孩子。', 'C’est le plus jeune enfant de notre famille.'],
   ['你的猫好大啊！', 'Qu’il est gros, ton chat !']],
  ['我＿喜欢吃面条儿。', ['最', '多', '真最'], 'Ce que je préfère manger, ce sont les nouilles.'])

g(2043, 'Bientôt : 要……了, 快要……了',
  '要……了, 快要……了 et 快……了 disent que quelque chose va arriver très bientôt : 快要下雨了, il va bientôt pleuvoir. Le 了 de la fin est obligatoire. Avec un moment précis, on emploie 就要……了 : 明天就要走了.',
  [['我妹妹快要十岁了。', 'Ma petite sœur va bientôt avoir dix ans.'],
   ['我们要吃饭了。', 'On va bientôt manger.']],
  ['饭快要好＿，你们来吃吧。', ['了', '的', '过'], 'Le repas est bientôt prêt, venez manger.'])

// ——— Ligne 3 : en ville ———

g(2077, 'Un peu plus de : nombre + 多 + classificateur',
  'Après un nombre rond (十, 百, 千…), 多 veut dire « et quelques » : 一百多块, un peu plus de cent yuans ; 二十多个人, une vingtaine de personnes. 多 se place avant le classificateur.',
  [['这个杯子三十多块。', 'Cette tasse coûte un peu plus de trente yuans.'],
   ['我们来了二十多个人。', 'Nous sommes venus à une vingtaine.']],
  ['他买了二十＿件衣服！', ['多', '很', '个'], 'Il a acheté une vingtaine de vêtements !'])

g(1056, 'Aller faire : deux verbes à la suite',
  'Deux verbes à la suite, sans mot entre eux, peuvent dire « aller quelque part pour faire quelque chose » : 我去商店买东西, je vais au magasin acheter des choses. Le premier verbe (aller, venir) vient d’abord, le but ensuite.',
  [['我们去商店买东西吧。', 'Allons faire des courses au magasin.'],
   ['我们去饭店吃饭吧。', 'Allons manger au restaurant.']],
  ['我去朋友家＿电视。', ['看', '的', '在'], 'Je vais regarder la télé chez une amie.'])

g(1010, 'Ceci et cela : 这, 那, 这些, 那些',
  '这 : ce, ceci (près) ; 那 : ce, cela (loin). Devant un nom, il faut un classificateur : 这个人, 那本书. Pour le pluriel : 这些, 那些. Pour un lieu : 这儿 ou 这里 (ici), 那儿 ou 那里 (là-bas).',
  [['这个杯子是我的。', 'Cette tasse est à moi.'],
   ['那些人是谁？', 'Qui sont ces gens-là ?']],
  ['＿苹果都很好吃。', ['这些', '这个些', '些这'], 'Ces pommes sont toutes très bonnes.'])

g(1012, 'Les classificateurs : 个, 本, 件, 口, 块',
  'Chaque nom a son classificateur : 个 pour les gens et beaucoup de choses, 本 pour les livres, 件 pour les vêtements et les affaires, 家 pour les magasins, 口 pour les membres d’une famille, 只 pour les animaux, 块 ou 元 pour les yuans.',
  [['我买了一件衣服。', 'J’ai acheté un vêtement.'],
   ['我家有五口人。', 'Nous sommes cinq dans ma famille.']],
  ['我想买三＿衣服。', ['件', '本', '个'], 'Je voudrais acheter trois vêtements.'])

g(2035, 'Le nom sous-entendu : 我的, 红的',
  'Avec 的, on peut ne pas répéter le nom : 这个是我的, celui-ci est à moi ; 我要红的, je veux le rouge ; 卖东西的, celui qui vend.',
  [['这本书是老师的。', 'Ce livre est au professeur.'],
   ['我不要大的，我要小的。', 'Je ne veux pas le grand, je veux le petit.']],
  ['这件衣服不是我＿。', ['的', '了', '是'], 'Ce vêtement n’est pas à moi.'])

g(1054, 'Ce qu’il y a à un endroit : lieu + 是 + chose',
  'Pour dire ce qui se trouve à un endroit : le lieu, puis 是, puis la chose : 前边是学校, devant, c’est l’école. Avec 是, on sait déjà qu’il y a quelque chose et on dit ce que c’est. Avec 有, on dit qu’il y a quelque chose.',
  [['那儿是我朋友的家。', 'Là-bas, c’est la maison de mon ami.'],
   ['这儿是我的房间。', 'Ici, c’est ma chambre.']],
  ['你看，那儿＿我们的家。', ['是', '很', '在'], 'Regarde, là-bas, c’est notre maison.'])

g(1021, '在 : à (un lieu), avant le verbe',
  '在 + un lieu dit où se passe l’action. Il se met avant le verbe : 我在家看书, je lis à la maison. Pas à la fin comme en français. 在 tout seul est aussi un verbe : 我在家, je suis à la maison.',
  [['妈妈在家做饭。', 'Maman cuisine à la maison.'],
   ['我们在朋友家吃饭吧。', 'Mangeons chez des amis.']],
  ['妈妈＿那儿买东西。', ['在', '是', '有'], 'Maman fait des courses là-bas.'])

g(1034, 'Le lieu : nom + 里, 上, 外',
  'Pour dire « dans, sur, hors de », on met un mot de position après le nom : 房间里, dans la chambre ; 桌子上, sur la table ; 门外, devant la porte (dehors). Cet ensemble est un lieu : on peut le mettre après 在 ou en début de phrase.',
  [['书在桌子上。', 'Le livre est sur la table.'],
   ['商店里有很多人。', 'Il y a beaucoup de monde dans le magasin.']],
  ['我的杯子在＿。', ['桌子上', '上桌子', '在上桌子'], 'Ma tasse est sur la table.'])

g(1003, 'Les positions : 上, 下, 里, 外, 前, 后',
  '上 : sur, au-dessus ; 下 : sous ; 里 : dans ; 外 : dehors ; 前 : devant, avant ; 后 : derrière, après. On peut ajouter 边 ou 面 pour en faire un mot seul : 上边, 前面. 上, 下, 前, 后 servent aussi pour le temps : 下星期, la semaine prochaine.',
  [['猫在桌子下。', 'Le chat est sous la table.'],
   ['饭前要喝水。', 'Il faut boire de l’eau avant le repas.']],
  ['你的杯子在椅子＿。', ['上', '上里', '在上'], 'Ta tasse est sur la chaise.'])

g(1033, '在 + lieu : un bloc',
  'Une préposition et ce qui la suit forment un bloc : 在这边, de ce côté ; 在学校, à l’école ; 给妈妈, à maman. Ce bloc se met avant le verbe : 我在这边等你.',
  [['我在那边吃饭。', 'Je mange là-bas.'],
   ['他在那边找你。', 'Il te cherche là-bas.']],
  ['你＿那儿做什么？', ['在', '是', '有'], 'Que fais-tu là-bas ?'])

g(2011, 'Les classificateurs : 条, 位, 间, 名',
  '条 pour ce qui est long (路, 鱼, 裤子) ; 位 pour les personnes, poli (这位老师, 几位？) ; 间 pour les pièces (一间房间) ; 名 pour les personnes, dans un groupe (三名学生).',
  [['这位先生是谁？', 'Qui est ce monsieur ?'],
   ['我家有三间房间。', 'Il y a trois pièces chez moi.']],
  ['这＿先生是我爸爸的朋友。', ['位', '间', '本'], 'Ce monsieur est un ami de mon père.'])

g(1057, 'Comment on y va : 坐车去',
  'Deux verbes à la suite peuvent dire « comment » : le moyen d’abord, l’action ensuite. 坐火车去, y aller en train ; 走路来, venir à pied ; 用手吃, manger avec les mains.',
  [['我们坐车去商店。', 'Nous allons au magasin en voiture.'],
   ['妈妈每天开车去商店。', 'Maman va au magasin en voiture tous les jours.']],
  ['你可以＿出租车去。', ['坐', '是', '在'], 'Tu peux y aller en taxi.'])

g(1062, 'Une action finie : 了',
  'Pour dire qu’une action est terminée, on met 了 après le verbe (了 de l’action), parfois aussi en fin de phrase. 火车开了, le train est parti. Pour une action qui n’a pas eu lieu : 没 + verbe, sans 了.',
  [['他来了。', 'Il est arrivé.'],
   ['我们吃了饭再去吧。', 'Allons-y après avoir mangé.']],
  ['飞机已经到＿。', ['了', '的', '过'], 'L’avion est déjà arrivé.'])

g(2036, 'Deux verbes à la suite pour le même sujet',
  'Plusieurs verbes peuvent se suivre pour le même sujet, sans mot pour les relier : 过去找你, passer te voir ; 回家休息, rentrer se reposer ; 打电话问, appeler pour demander. L’ordre est celui des actions.',
  [['我回家吃饭。', 'Je rentre manger à la maison.'],
   ['他打电话叫出租车。', 'Il appelle un taxi par téléphone.']],
  ['下课以后，我去朋友家＿他。', ['看', '在', '是'], 'Après le cours, je vais voir mon ami chez lui.'])

g(2041, 'Et cetera : 什么的',
  '什么的 à la fin d’une liste veut dire « etc., ce genre de choses » : 我买了苹果、牛奶什么的, j’ai acheté des pommes, du lait, ce genre de choses.',
  [['我喜欢看书、看电影什么的。', 'J’aime lire, regarder des films, ce genre de choses.'],
   ['桌子上有书、杯子什么的。', 'Sur la table, il y a des livres, des tasses, etc.']],
  ['我们吃了米饭、面条儿＿。', ['什么的', '的什么', '什么'], 'Nous avons mangé du riz, des nouilles, ce genre de choses.'])

g(2058, 'Décrire avec 是……的',
  '是 peut décrire une chose : 这件衣服是红色的, ce vêtement est rouge ; 这本书是新的, ce livre est neuf. On met 是 devant et 的 à la fin.',
  [['我的杯子是白色的。', 'Ma tasse est blanche.'],
   ['这件衣服是新的。', 'Ce vêtement est neuf.']],
  ['那个杯子＿红色的。', ['是', '有', '很'], 'Cette tasse-là est rouge.'])

g(2025, '比 : plus que',
  'Pour comparer : A 比 B + adjectif. 我比他高, je suis plus grand que lui. 比 se met entre les deux choses comparées.',
  [['这个苹果比那个大。', 'Cette pomme est plus grosse que celle-là.'],
   ['坐飞机比坐火车贵。', 'L’avion coûte plus cher que le train.']],
  ['哥哥＿我大三岁。', ['比', '跟', '和'], 'Mon grand frère a trois ans de plus que moi.'])

g(2061, 'A 比 B + adjectif, sans 很',
  'Après 比, l’adjectif est seul : 他比我高. On ne met pas 很, 真 ou 非常 : on ne dit pas 他比我很高. Pour dire « beaucoup plus », on ajoute 多了 après : 他比我高多了.',
  [['这个比那个便宜。', 'Celui-ci est moins cher que celui-là.'],
   ['这个房间比那个房间大多了。', 'Cette pièce est bien plus grande que celle-là.']],
  ['我的房间比你的＿。', ['大', '很大', '大很'], 'Ma chambre est plus grande que la tienne.'])

g(2062, 'De combien : 比 + adjectif + quantité',
  'Pour dire de combien on est plus ou moins : la quantité après l’adjectif. 他比我大两岁, il a deux ans de plus que moi ; 这个比那个贵五块, celui-ci coûte cinq yuans de plus. Aussi : 一点儿 (un peu), 多了 (beaucoup).',
  [['我比妹妹大三岁。', 'J’ai trois ans de plus que ma petite sœur.'],
   ['飞机比火车贵多了。', 'L’avion coûte bien plus cher que le train.']],
  ['这件衣服比那件贵＿。', ['十块', '很十块', '十块很'], 'Ce vêtement coûte dix yuans de plus que l’autre.'])

g(2063, 'Pas aussi… que : A 没有 B + adjectif',
  'Pour dire « moins… que » : A 没有 B + adjectif. 走路没有坐车快, à pied, ce n’est pas aussi rapide qu’en voiture. On peut ajouter 这么 ou 那么 : 他没有我这么高. En question : A 有 B……吗？',
  [['我的房间没有你的大。', 'Ma chambre n’est pas aussi grande que la tienne.'],
   ['我的汉语没有他好。', 'Mon chinois n’est pas aussi bon que le sien.']],
  ['我弟弟＿我大。', ['没有', '不是', '不有'], 'Mon petit frère est moins âgé que moi.'])

g(2021, '从……到…… : de… à…',
  '从 dit d’où l’on part, dans l’espace ou dans le temps. 从……到…… : de… jusqu’à… 从我家到学校, de chez moi à l’école ; 从早上到晚上, du matin au soir.',
  [['我从八点到十二点在家。', 'Je suis à la maison de huit heures à midi.'],
   ['从我家到商店要十分钟。', 'De chez moi au magasin, il faut dix minutes.']],
  ['他＿星期一到星期五都在中国。', ['从', '离', '往'], 'Il est en Chine du lundi au vendredi.'])

g(2022, '往 : vers',
  '往 + une direction ou un lieu dit vers où l’on va : 往前走, aller tout droit ; 往左, vers la gauche ; 往学校走, marcher vers l’école. 往 se met avant le verbe.',
  [['往右走就是书店。', 'En allant à droite, c’est la librairie.'],
   ['你往前看！', 'Regarde devant toi !']],
  ['到了路口，＿左走。', ['往', '在', '从'], 'Au carrefour, tourne à gauche.'])

g(2002, '左 et 右 : gauche et droite',
  '左 : gauche, 右 : droite. Pour en faire un lieu, on ajoute 边 ou 面 : 左边, à gauche ; 右边, à droite. 在商店左边, à gauche du magasin. Après 往, on peut garder 左 ou 右 seul : 往左走.',
  [['书店在商店右边。', 'La librairie est à droite du magasin.'],
   ['你左边的人是谁？', 'Qui est la personne à ta gauche ?']],
  ['我家在书店＿。', ['右边', '边右', '右面边'], 'J’habite à droite de la librairie.'])

g(2001, 'Le suffixe 面 : 上面, 前面',
  '面 après une position en fait un mot de lieu, comme 边 : 上面, dessus ; 下面, dessous ; 前面, devant ; 后面, derrière ; 里面, dedans ; 外面, dehors. 桌子上面 veut dire la même chose que 桌子上.',
  [['前面有一个商店。', 'Il y a un magasin devant.'],
   ['里面人很多，外面人很少。', 'Dedans, il y a beaucoup de monde ; dehors, très peu.']],
  ['猫在床＿。', ['下面', '面下', '下边面'], 'Le chat est sous le lit.'])

g(2060, 'Ce qui se trouve quelque part : lieu + verbe + 着',
  'Pour décrire une scène : le lieu, puis un verbe + 着, puis ce qui s’y trouve. 门口站着一个人, à l’entrée se tient quelqu’un ; 桌子上放着一本书, sur la table est posé un livre.',
  [['椅子上坐着一个孩子。', 'Un enfant est assis sur la chaise.'],
   ['门口坐着两个人。', 'Deux personnes sont assises à l’entrée.']],
  ['路边＿很多人。', ['站着', '着站', '站了着'], 'Beaucoup de gens se tiennent au bord de la route.'])

g(2049, 'Verbe + 来 ou 去 : vers moi ou loin de moi',
  '来 après un verbe veut dire « vers celui qui parle », 去 « loin de celui qui parle » : 回来, revenir (ici) ; 回去, retourner (là-bas) ; 上来, monter (vers moi). Un lieu se place avant 来 ou 去 : 回家来, 进教室去.',
  [['你什么时候回来？', 'Quand reviens-tu ?'],
   ['他已经回去了。', 'Il est déjà rentré.']],
  ['妈妈，你什么时候回＿？', ['来', '去', '到'], 'Maman, quand est-ce que tu reviens ?'])

g(2050, 'Verbe + direction : 走进, 坐下',
  'Après un verbe, 上 (monter), 下 (descendre), 进 (entrer), 出 (sortir), 回 (revenir), 过{guò} (passer) disent dans quelle direction va l’action : 坐下, s’asseoir ; 走进教室, entrer dans la classe ; 跑出门, sortir en courant.',
  [['他走进了商店。', 'Il est entré dans le magasin.'],
   ['请你坐下。', 'Assieds-toi, s’il te plaît.']],
  ['他走＿了房间。', ['出', '在', '是'], 'Il est sorti de la pièce.'])

g(2051, 'Verbe + 出去, 下来, 过来…',
  'On peut combiner les deux : direction (上, 下, 进, 出, 回, 过{guò}, 起) puis 来 (vers moi) ou 去 (loin de moi). 跑出去, sortir en courant (loin de moi) ; 走过来, venir par ici ; 坐下来, s’asseoir.',
  [['孩子们走出去了。', 'Les enfants sont sortis.'],
   ['你走过来吧。', 'Viens par ici.']],
  ['他从房间里走＿了。', ['出来', '来出', '出到'], 'Il est sorti de la pièce.'])

g(2023, '从 : depuis, par où',
  '从 + un lieu dit d’où l’on vient ou par où l’on passe : 从楼上下来, descendre de l’étage ; 从这儿走, passer par ici ; 我从中国来, je viens de Chine.',
  [['他从中国来。', 'Il vient de Chine.'],
   ['我们从这边走吧。', 'Passons par ici.']],
  ['你是＿哪儿来的？', ['从', '往', '离'], 'D’où viens-tu ?'])

// ——— Ligne 4 : école et travail ———

g(1001, 'Les préfixes 小 et 第',
  '小 devant un nom de famille donne un petit nom amical, pour quelqu’un de jeune : 小高, 小明. 第 devant un nombre donne le rang : 第一, premier ; 第三天, le troisième jour.',
  [['小明是我的好朋友。', 'Xiaoming est mon meilleur ami.'],
   ['今天是我在大学的第一天。', 'Aujourd’hui, c’est mon premier jour à l’université.']],
  ['这是我们的＿二本书。', ['第', '是', '几'], 'C’est notre deuxième livre.'])

g(1035, 'Le sujet : en tête de phrase',
  'Le sujet se met au début de la phrase, avant le verbe. Ce peut être un nom (老师), un pronom (他) ou un groupe de mots (我的妹妹). On peut l’omettre quand on le sait déjà : 你去吗？去。',
  [['我的朋友是中国人。', 'Mon ami est chinois.'],
   ['这个学校很大。', 'Cette école est très grande.']],
  ['＿在中学学汉语。', ['我哥哥', '很哥哥', '哥哥了'], 'Mon grand frère apprend le chinois au lycée.'])

g(2010, 'Les grands nombres : 万, 好多, 多',
  '万 : dix mille. 一万 = 10 000, 十万 = 100 000. Attention : en chinois, on compte par dix mille, pas par mille. 好多 : beaucoup de (à l’oral). 多 dans une question : 多大？ quel âge, quelle taille ?',
  [['这个学校有一万多个学生。', 'Cette école a plus de dix mille élèves.'],
   ['商店里有好多人。', 'Il y a plein de monde dans le magasin.']],
  ['他有＿朋友。', ['好多', '好很', '多好'], 'Il a plein d’amis.'])

g(1028, 'Deux mots côte à côte : 老师和同学',
  'Deux mots de même sorte peuvent se suivre, avec ou sans 和 : 老师和同学, les professeurs et les camarades ; 爸爸妈妈, papa et maman. L’ensemble sert comme un seul mot.',
  [['爸爸妈妈都在家。', 'Papa et maman sont tous les deux à la maison.'],
   ['我喜欢苹果和牛奶。', 'J’aime les pommes et le lait.']],
  ['＿都去了。', ['哥哥和姐姐', '哥哥姐姐和', '和哥哥姐姐'], 'Mon grand frère et ma grande sœur y sont allés tous les deux.'])

g(2038, 'Un groupe de mots qui sert de nom',
  'Plusieurs mots peuvent former un groupe qui joue le rôle d’un nom : 我的汉语老师, mon professeur de chinois ; 这三本书, ces trois livres. Ce qui précise se met devant, le nom principal à la fin.',
  [['我们学校的老师都很好。', 'Les professeurs de notre école sont tous très bien.'],
   ['这两个大苹果是你的。', 'Ces deux grosses pommes sont à toi.']],
  ['这是＿。', ['我妈妈的杯子', '我的杯子妈妈', '杯子我妈妈的'], 'C’est la tasse de ma mère.'])

g(1004, '会 et 能 : savoir, pouvoir',
  '会 + verbe : savoir faire, après l’avoir appris : 我会说汉语. 会 dit aussi « il est probable que » : 明天会下雨. 能 + verbe : pouvoir, être capable, en avoir la possibilité : 我今天不能去.',
  [['我会做饭。', 'Je sais cuisiner.'],
   ['你明天能来吗？', 'Tu peux venir demain ?']],
  ['他＿说一点儿汉语。', ['会', '是', '在'], 'Il sait parler un peu chinois.'])

g(2039, 'Une action comme sujet : 学汉语很有意思',
  'Un verbe et son complément peuvent former un groupe qui sert de sujet ou de complément : 学汉语很有意思, apprendre le chinois, c’est intéressant ; 我喜欢看电影, j’aime voir des films.',
  [['每天跑步很好。', 'Courir tous les jours, c’est bien.'],
   ['他喜欢打篮球。', 'Il aime jouer au basket.']],
  ['＿很快乐。', ['和朋友玩', '朋友和玩', '玩和朋友'], 'Jouer avec ses amis, c’est très gai.'])

g(1041, 'Combien de fois : verbe + nombre + 次',
  'Pour dire combien de fois on fait une action, on met le nombre et 次 (ou 下) après le verbe : 我去了两次, j’y suis allé deux fois. 一下 adoucit : 看一下, jeter un œil.',
  [['我看了三次这个电影。', 'J’ai vu ce film trois fois.'],
   ['请等一下。', 'Attendez un instant, s’il vous plaît.']],
  ['这本书我读了两＿。', ['次', '个', '本'], 'J’ai lu ce livre deux fois.'])

g(2034, 'Verbe + résultat : 写好, 做完',
  'Après un verbe, un deuxième mot peut dire le résultat de l’action : 写好, bien écrit, terminé ; 做完, fini de faire ; 听懂, compris en écoutant. La négation est 没 : 我没写好.',
  [['饭做好了，大家来吃吧！', 'Le repas est prêt, venez manger !'],
   ['我说完了。', 'J’ai fini de parler.']],
  ['你的名字我写＿了。', ['好', '很', '是'], 'J’ai écrit ton nom.'])

g(1007, 'Les verbes qui se coupent : 上课, 睡觉',
  'Certains verbes sont faits d’un verbe et d’un nom : 上课 (aller en cours), 睡觉 (dormir), 说话, 上班, 看病, 生病. On peut glisser des mots entre les deux : 上了课, 睡了一个小时的觉. Ils ne prennent pas de complément après eux.',
  [['下了课我就回家。', 'Après les cours, je rentre directement.'],
   ['他睡了一个小时的觉。', 'Il a dormi une heure.']],
  ['我们今天上了三个小时的＿。', ['课', '上课', '课上'], 'Aujourd’hui, nous avons eu trois heures de cours.'])

g(1058, 'Deux compléments : 问你一个问题',
  'Certains verbes ont deux compléments : d’abord la personne, ensuite la chose. 我问你一个问题, je te pose une question ; 他给我一本书, il me donne un livre. Ces verbes : 给, 问, 送, 告诉, 教.',
  [['妈妈给了我一杯牛奶。', 'Maman m’a donné un verre de lait.'],
   ['我问了老师一个问题。', 'J’ai posé une question au professeur.']],
  ['他给了＿。', ['我一本书', '一本书我', '我书一本'], 'Il m’a donné un livre.'])

g(1022, '和 et 对 : avec, à',
  '和 + une personne, avant le verbe : avec. 我和朋友说话, je parle avec un ami. 对 + une personne : à, envers. 他对我说, il me dit ; 老师对我们很好, le professeur est très gentil avec nous.',
  [['我想和你一起去。', 'Je veux y aller avec toi.'],
   ['他对我笑了笑。', 'Il m’a souri.']],
  ['他＿我很好。', ['对', '是', '很'], 'Il est très gentil avec moi.'])

g(1031, 'Un sujet et son verbe, à l’intérieur de la phrase',
  'Un petit groupe sujet + verbe peut servir de complément : 我觉得工作很忙, je trouve que le travail est chargé ; 我知道他是老师, je sais qu’il est professeur. Il se place après 觉得, 知道, 希望, 说.',
  [['我知道他今天不来。', 'Je sais qu’il ne vient pas aujourd’hui.'],
   ['妈妈说饭好了。', 'Maman dit que le repas est prêt.']],
  ['我觉得＿。', ['这个菜很好吃', '很好吃这个菜', '这个很菜好吃'], 'Je trouve ce plat très bon.'])

g(1064, '在 + verbe : en train de',
  '在 ou 正在 juste devant le verbe veulent dire « en train de » : 我在看书, je suis en train de lire. 正在 insiste sur le moment précis. On peut ajouter 呢 à la fin.',
  [['他在看电脑。', 'Il est sur l’ordinateur.'],
   ['我们正在吃饭。', 'Nous sommes en train de manger.']],
  ['弟弟＿睡觉，你别说话。', ['在', '再', '是'], 'Mon petit frère dort, ne parle pas.'])

g(2040, 'Un groupe qui décrit : 非常好, 很大很大',
  'Un adjectif avec ses mots de degré forme un groupe : 非常新, tout neuf ; 很好看. Ce groupe se place après le sujet, ou avant 的 et un nom : 一个非常好的人. Le mot de degré se met toujours avant l’adjectif.',
  [['他的房间非常大。', 'Sa chambre est très grande.'],
   ['这是一个非常好看的电影。', 'C’est un très bon film.']],
  ['我的房间＿。', ['非常小', '小非常', '非常的小'], 'Ma chambre est toute petite.'])

g(1027, '喂 : allô',
  '喂 sert à répondre au téléphone, ou à appeler quelqu’un : « allô ! », « hé ! ». Au téléphone, il se dit souvent avec le deuxième ton (wéi).',
  [['喂，你在哪儿？', 'Allô, tu es où ?'],
   ['喂，我是小明。', 'Allô, c’est Xiaoming.']],
  ['＿，请问是高老师吗？', ['喂', '好', '吗'], 'Allô, c’est bien le professeur Gao ?'])

g(2037, 'Inviter quelqu’un à faire : 请你吃饭',
  'Avec 请, 叫 ou 让, la personne au milieu fait l’action qui suit : 我请你吃饭, je t’invite à manger (c’est toi qui manges) ; 他叫我来, il m’a dit de venir.',
  [['我想请你来我家玩。', 'Je voudrais t’inviter à venir chez moi.'],
   ['老师叫我们读书。', 'Le professeur nous dit de lire.']],
  ['明天我＿喝咖啡。', ['请你', '你请', '请喝你'], 'Demain, je t’invite à prendre un café.'])

g(1006, '可以 : pouvoir (avoir le droit)',
  '可以 + verbe : avoir le droit, pouvoir, être possible. 我可以进来吗？, je peux entrer ? Pour répondre non, on dit plutôt 不行 ou 不可以. Pour demander une permission, 可以 est le mot le plus courant.',
  [['你可以坐这儿。', 'Tu peux t’asseoir ici.'],
   ['我可以看看吗？', 'Je peux regarder ?']],
  ['这儿＿说话吗？', ['可以', '是', '很'], 'On peut parler ici ?'])

g(1037, 'Un verbe ou un adjectif comme cœur de la phrase',
  'Le cœur de la phrase est souvent un verbe (他来了) ou un adjectif (我累). Devant, on met les adverbes : 有点儿累, 非常忙, 不来. Pas de 是 devant un adjectif.',
  [['我今天很忙。', 'Je suis très occupée aujourd’hui.'],
   ['他们都来了。', 'Ils sont tous venus.']],
  ['这个苹果很＿。', ['大', '是大', '大很'], 'Cette pomme est grosse.'])

g(2071, '一……就…… : dès que',
  '一 + action 1, 就 + action 2 : dès que l’une se fait, l’autre suit. 我一到家就睡觉, dès que j’arrive à la maison, je dors. 一 et 就 se placent devant les verbes, après les sujets.',
  [['我一到家就睡觉了。', 'Dès que je suis rentrée, je me suis couchée.'],
   ['他一下课就回家。', 'Dès que le cours finit, il rentre.']],
  ['我＿起床就喝咖啡。', ['一', '就', '都'], 'Dès que je me lève, je bois un café.'])

g(2045, 'La chose en premier : 本子我写完了',
  'On peut mettre ce dont on parle en tête de phrase, avant le sujet ou à sa place : 本子我写完了, le cahier, je l’ai fini ; 饭做好了, le repas est prêt. C’est très courant à l’oral.',
  [['苹果我买了。', 'Les pommes, je les ai achetées.'],
   ['这本书我看过。', 'Ce livre, je l’ai déjà lu.']],
  ['＿我已经做好了。', ['饭', '在饭', '是饭'], 'Le repas, je l’ai déjà préparé.'])

g(2012, 'Le classificateur 包',
  '包 (paquet, sac) sert de classificateur pour ce qui est emballé : 一包茶, un paquet de thé ; 两包东西, deux paquets.',
  [['我给了他一包东西。', 'Je lui ai donné un paquet.'],
   ['我买了一包茶。', 'J’ai acheté un paquet de thé.']],
  ['桌子上有一＿茶。', ['包', '本', '条'], 'Il y a un paquet de thé sur la table.'])

g(2048, 'Le résultat : 懂, 错, 完, 好, 会',
  'Après un verbe : 懂 (compris), 错 (de travers), 完 (fini), 好 (bien fait, prêt), 会 (su, appris). 听懂, comprendre à l’oral ; 写错, mal écrire ; 学会, avoir appris. La négation est 没 : 没听懂.',
  [['这个字你写错了。', 'Tu as mal écrit ce caractère.'],
   ['我学会做饭了。', 'J’ai appris à cuisiner.']],
  ['老师的问题，你听＿了吗？', ['懂', '会', '着'], 'Tu as compris la question du professeur ?'])

g(2052, 'Comment on fait : verbe + 得 + description',
  'Pour juger une action : verbe + 得 + adjectif. 他说得很好, il parle bien ; 你考得怎么样？, comment s’est passé ton examen ? S’il y a un complément, on répète le verbe : 他说汉语说得很好.',
  [['他睡得很晚。', 'Il se couche tard.'],
   ['你写得真好！', 'Tu écris vraiment bien !']],
  ['他今天来得＿。', ['很早', '早的', '得早'], 'Il est arrivé tôt aujourd’hui.'])

g(2019, '再 et 就 : ensuite, tout de suite',
  '再 : ensuite, seulement après (pour une action à venir) : 吃了饭再走, pars après avoir mangé. 就 : tout de suite, déjà, dès : 他八点就来了, il est venu dès huit heures.',
  [['你今天休息，明天再做。', 'Repose-toi aujourd’hui, tu le feras demain.'],
   ['我现在就来。', 'J’arrive tout de suite.']],
  ['我们吃了饭＿去吧。', ['再', '在', '都'], 'Allons-y après avoir mangé.'])

g(2066, 'Demander à quelqu’un de faire : 让, 叫, 请',
  '让, 叫 ou 请 + une personne + une action : faire faire, demander de faire. 妈妈让我告诉你, maman m’a demandé de te dire ; 老师叫我们读书 ; 我请他喝茶. La personne fait la seconde action.',
  [['爸爸让我早点儿回家。', 'Papa m’a dit de rentrer tôt.'],
   ['老师叫你去教室。', 'Le professeur te demande d’aller en classe.']],
  ['妈妈＿我多休息。', ['让', '给', '是'], 'Maman m’a dit de me reposer.'])

g(2024, '给 : pour, à (quelqu’un)',
  '给 + une personne, avant le verbe : pour quelqu’un, à quelqu’un. 我给他准备了一本书, je lui ai préparé un livre ; 给妈妈打电话, appeler maman.',
  [['我每天给妈妈打电话。', 'J’appelle maman tous les jours.'],
   ['他给我们做了饭。', 'Il nous a fait à manger.']],
  ['你＿我写一个字吧。', ['给', '在', '是'], 'Écris-moi un caractère.'])

g(2067, 'Offrir à : verbe + 给 + personne + chose',
  'Avec 送, 还, 带… on peut ajouter 给 après le verbe : 送给他一个杯子, lui offrir une tasse. D’abord la personne, ensuite la chose.',
  [['我送给你一本书。', 'Je t’offre un livre.'],
   ['他送给妈妈一件衣服。', 'Il a offert un vêtement à sa mère.']],
  ['这是我送给＿。', ['你的', '的你', '你是'], 'C’est un cadeau pour toi.'])

g(2064, 'Comparer une action : 比 et 得',
  'Pour comparer deux façons de faire : A 比 B + verbe + 得 + adjectif (他比我跑得快) ou A + verbe + 得 + 比 B + adjectif (他跑得比我快). Les deux veulent dire : il court plus vite que moi.',
  [['妹妹比我睡得早。', 'Ma petite sœur se couche plus tôt que moi.'],
   ['他说得比我好。', 'Il parle mieux que moi.']],
  ['他写得＿。', ['比我好', '好比我', '比好我'], 'Il écrit mieux que moi.'])

g(2030, '得 et 地 : deux 的 qui se prononcent de',
  '的, 得 et 地 se prononcent tous « de ». 的 avant un nom (我的书). 得 après un verbe, pour juger l’action (说得好). 地 après un adjectif, avant un verbe, pour dire comment on fait (高兴地说, dire joyeusement).',
  [['他高兴地笑了。', 'Il a ri de joie.'],
   ['你说得对。', 'Tu as raison.']],
  ['孩子们快乐＿玩着。', ['地', '的', '得'], 'Les enfants jouent joyeusement.'])

g(2069, '虽然……但是…… : bien que… mais',
  '虽然 (bien que) ouvre la première partie, 但是 ou 但 (mais) la seconde. En chinois, on met souvent les deux mots, alors qu’en français on n’en dit qu’un. 虽然 peut se placer avant ou après le sujet.',
  [['虽然很累，但是我很高兴。', 'Je suis fatiguée, mais très contente.'],
   ['他虽然很忙，但是每天学习汉语。', 'Il est très occupé, mais il étudie le chinois tous les jours.']],
  ['＿很晚了，但是他还是来了。', ['虽然', '因为', '所以'], 'Il était tard, mais il est quand même venu.'])

g(2070, '因为……所以…… : parce que… donc',
  '因为 (parce que) donne la cause, 所以 (donc) la conséquence. On peut mettre les deux, ou un seul. La cause vient presque toujours en premier.',
  [['因为人太多，所以我们没进去。', 'Comme il y avait trop de monde, nous ne sommes pas entrés.'],
   ['我很累，所以想早点儿睡。', 'Je suis fatiguée, alors j’ai envie de me coucher tôt.']],
  ['因为他很累，＿没来上课。', ['所以', '但是', '虽然'], 'Il est fatigué, donc il n’est pas venu en cours.'])

g(2006, '为什么 : pourquoi',
  '为什么 demande la raison. Il se place après le sujet, avant le verbe : 你为什么不去？ Pour répondre : 因为…… 怎么 peut aussi vouloir dire « pourquoi », avec de la surprise : 你怎么来了？',
  [['你为什么学汉语？', 'Pourquoi apprends-tu le chinois ?'],
   ['他为什么没来？', 'Pourquoi n’est-il pas venu ?']],
  ['你＿不喜欢喝咖啡？', ['为什么', '什么', '怎么样'], 'Pourquoi tu n’aimes pas le café ?'])

g(2027, '因为 + nom : à cause de',
  '因为 peut aussi précéder un simple nom ou groupe de mots : 因为这个天气, à cause de ce temps ; 因为工作, à cause du travail. Il se met en tête de phrase.',
  [['因为工作，他很少回家。', 'À cause de son travail, il rentre rarement.'],
   ['因为你，我喜欢上了汉语。', 'Grâce à toi, je me suis mise à aimer le chinois.']],
  ['＿这件事，他很不高兴。', ['因为', '所以', '但是'], 'À cause de cette affaire, il est très mécontent.'])

g(2015, '一起 : ensemble',
  '一起 se place devant le verbe : 我们一起去, allons-y ensemble. Avec quelqu’un : 和 (ou 跟) + personne + 一起 + verbe : 我和朋友一起吃饭.',
  [['我们一起学习吧。', 'Étudions ensemble.'],
   ['他和妈妈一起去商店。', 'Il va au magasin avec sa mère.']],
  ['明天我们＿看电影吧！', ['一起', '很', '是'], 'Allons voir un film ensemble demain !'])

g(2032, '着 : un état qui dure',
  '着 après un verbe dit qu’un état ou une action dure : 门开着, la porte est ouverte ; 他穿着白色的衣服, il porte un vêtement blanc. À la négation : 没 + verbe + 着.',
  [['他在椅子上坐着。', 'Il est assis sur la chaise.'],
   ['房间的门开着。', 'La porte de la chambre est ouverte.']],
  ['她穿＿一件红衣服。', ['着', '了着', '过'], 'Elle porte un vêtement rouge.'])

g(2029, 'Relier deux phrases : 但是, 所以, 那',
  'Ces mots relient deux phrases : 但是 ou 但 (mais), 所以 (donc), 因为 (parce que), 虽然 (bien que), 还是 (ou bien, dans une question), 那 (alors) : 那我们走吧, alors allons-y.',
  [['你不想去？那我一个人去吧。', 'Tu ne veux pas y aller ? Alors j’y vais seul.'],
   ['我想买，但是太贵了。', 'Je veux l’acheter, mais c’est trop cher.']],
  ['你累了？＿你休息吧。', ['那', '虽然', '因为'], 'Tu es fatiguée ? Alors repose-toi.'])

g(2008, '这么, 那么, 这样, 那样, 每',
  '这么 et 那么 + adjectif : si, tellement (这么好, si bien). 这样 et 那样 : comme ceci, comme cela (要这样写). 每 + classificateur : chaque (每天, tous les jours ; 每个人, chacun), souvent avec 都.',
  [['他每天都写汉字。', 'Il écrit des caractères tous les jours.'],
   ['你怎么来得这么早？', 'Pourquoi tu es venu si tôt ?']],
  ['＿个学生都有一本书。', ['每', '很', '都'], 'Chaque élève a un livre.'])

// ——— Ligne 5 : loisirs, santé et météo ———

g(1061, '……，还…… : et en plus',
  '还 relie deux actions ou deux choses, au sens de « et aussi, en plus ». Il se place devant le second verbe : 我买了苹果，还买了牛奶, j’ai acheté des pommes, et aussi du lait.',
  [['他会说汉语，还会写汉字。', 'Il sait parler chinois, et aussi écrire les caractères.'],
   ['我们吃了饭，还喝了茶。', 'Nous avons mangé, et aussi bu du thé.']],
  ['我去了商店，＿去了书店。', ['还', '也是', '都还'], 'Je suis allée au magasin, et aussi à la librairie.'])

g(2074, '过 : l’avoir déjà vécu',
  'Verbe + 过 : avoir déjà fait l’expérience de quelque chose. 我去过中国, je suis déjà allée en Chine. Négation : 没 + verbe + 过 : 我没看过, je ne l’ai jamais vu.',
  [['我吃过这个菜。', 'J’ai déjà mangé ce plat.'],
   ['他没坐过飞机。', 'Il n’a jamais pris l’avion.']],
  ['你去＿那个商店吗？', ['过', '着', '了过'], 'Tu es déjà allé dans ce magasin ?'])

g(1059, 'Deux phrases côte à côte, sans mot pour les relier',
  'Souvent, deux phrases se suivent sans « et », « mais » ou « donc » : le sens suffit. 我看见他了，他没看见我, je l’ai vu, (mais) il ne m’a pas vu. La virgule chinoise (，) les sépare.',
  [['你说，我听。', 'Parle, j’écoute.'],
   ['你去，我不去。', 'Toi, tu y vas ; moi, non.']],
  ['我叫他，＿。', ['他没听见', '他听没见', '没他听见'], 'Je l’ai appelé, il n’a pas entendu.'])

g(1046, 'La phrase qui raconte : l’ordre des mots',
  'Une phrase qui dit un fait suit l’ordre : moment, sujet, adverbes, verbe, complément. 明天我们会见到他, demain nous le verrons. La négation (不, 没) et les adverbes (也, 都, 会) se mettent devant le verbe.',
  [['我昨天没去学校。', 'Je ne suis pas allée à l’école hier.'],
   ['他们明天都会来。', 'Ils viendront tous demain.']],
  ['＿。', ['我今天不上班', '我不今天上班', '今天上班我不'], 'Je ne travaille pas aujourd’hui.'])

g(2026, '跟 : avec',
  '跟 + une personne, avant le verbe : avec. 我跟你一起去, j’y vais avec toi. Il veut dire la même chose que 和 dans ce sens, et se dit beaucoup à l’oral.',
  [['我跟妈妈去商店。', 'Je vais au magasin avec maman.'],
   ['你跟谁说话？', 'À qui tu parles ?']],
  ['他＿朋友一起看电影。', ['跟', '比', '在'], 'Il regarde un film avec un ami.'])

g(2028, '跟 : et (entre deux noms)',
  '跟 peut aussi relier deux noms, comme 和 : 我跟妹妹, ma sœur et moi ; 茶跟咖啡, le thé et le café.',
  [['我跟他都是学生。', 'Lui et moi, nous sommes étudiants.'],
   ['桌子上有书跟本子。', 'Il y a des livres et des cahiers sur la table.']],
  ['爸爸＿妈妈都在家。', ['跟', '对', '给'], 'Papa et maman sont tous les deux à la maison.'])

g(1060, '……，也…… : aussi',
  '也 dans la seconde partie relie deux faits qui vont ensemble : 他很高，也很快, il est grand, et rapide aussi. 也 se place devant le verbe ou l’adjectif, jamais en tête.',
  [['这个菜很好吃，也不贵。', 'Ce plat est très bon, et pas cher en plus.'],
   ['我喜欢喝茶，也喜欢喝咖啡。', 'J’aime le thé, et j’aime aussi le café.']],
  ['他会说汉语，＿会做饭。', ['也', '是', '在'], 'Il sait parler chinois, et il sait aussi cuisiner.'])

g(2046, 'Un groupe de noms comme verbe : 明天晴天',
  'Pour le temps qu’il fait, l’origine ou l’aspect, un groupe de noms peut servir de verbe, sans 是 : 明天晴天, demain il fera beau ; 他大眼睛, il a de grands yeux.',
  [['今天晴天。', 'Aujourd’hui, il fait beau.'],
   ['他中国人。', 'Il est chinois.']],
  ['后天＿。', ['晴天', '是晴', '很晴天'], 'Après-demain, il fera beau.'])

g(2044, '都……了 : déjà',
  '都……了 veut dire « déjà », avec l’idée que c’est beaucoup ou tard : 都十点了, il est déjà dix heures ! 都下了三天雨了, il pleut depuis trois jours déjà.',
  [['都十二点了，你去睡吧。', 'Il est déjà minuit, va dormir.'],
   ['他都二十岁了。', 'Il a déjà vingt ans.']],
  ['都八点＿，他还没起床。', ['了', '的', '过'], 'Il est déjà huit heures, et il n’est toujours pas levé.'])

g(2042, '还是……吧 : tu ferais mieux de',
  '还是 + verbe + 吧 donne un conseil après réflexion : 你还是去看病吧, tu ferais mieux d’aller voir le médecin. 还是 se place devant le verbe.',
  [['太晚了，我们还是回家吧。', 'Il est trop tard, on ferait mieux de rentrer.'],
   ['你还是别去了吧。', 'Tu ferais mieux de ne pas y aller.']],
  ['外面下雨，你＿坐车去吧。', ['还是', '还', '是'], 'Il pleut dehors, tu ferais mieux d’y aller en voiture.'])

g(2057, '别 et 不要 : ne… pas !',
  'Pour interdire ou déconseiller : 别 ou 不要 + verbe. 别说话 !, ne parle pas ! On ajoute souvent 了 pour dire « arrête de » : 别看电视了, arrête de regarder la télé.',
  [['别走，等我一下！', 'Ne pars pas, attends-moi !'],
   ['不要在这儿说话。', 'Ne parlez pas ici.']],
  ['你＿喝咖啡了，太晚了。', ['别', '没', '不是'], 'Arrête de boire du café, il est trop tard.'])

g(2076, 'Environ : 几 dans un nombre',
  '几 dans un nombre veut dire « quelques » (de 2 à 9) : 十几个, une bonne dizaine (11 à 19) ; 几十个, quelques dizaines ; 几个人, quelques personnes. Ce n’est pas une question.',
  [['教室里有二十几个学生。', 'Il y a une vingtaine d’élèves dans la classe.'],
   ['我买了几本书。', 'J’ai acheté quelques livres.']],
  ['我等了他十＿分钟。', ['几', '多少', '个'], 'Je l’ai attendu une bonne dizaine de minutes.'])

g(2033, 'Les petits mots de fin : 的, 啊, 吧, 呢',
  'À la fin d’une phrase : 的 rend sûr (他会来的, il viendra, c’est sûr) ; 啊 rend plus vivant (好啊 !, d’accord !) ; 吧 suppose (你是小红吧？, tu es Xiaohong, non ?) ; 呢 insiste (还早呢 !, il est encore tôt !).',
  [['他会来的。', 'Il viendra, c’est sûr.'],
   ['你是新来的同学吧？', 'Tu es le nouveau, non ?']],
  ['别忘了，明天他会来＿。', ['的', '了', '过'], 'N’oublie pas, il viendra demain, c’est sûr.'])

g(2054, 'Un peu plus : adjectif + 一点儿',
  'Après un adjectif, 一点儿 veut dire « un peu plus » : 小一点儿, un peu plus petit ; 便宜一点儿, un peu moins cher. Attention : 有点儿 se met avant l’adjectif et se plaint (有点儿大, un peu trop grand).',
  [['这件衣服大了，我想要小一点儿的。', 'Ce vêtement est trop grand, j’en veux un un peu plus petit.'],
   ['这个好一点儿。', 'Celui-ci est un peu mieux.']],
  ['你来早＿，好吗？', ['一点儿', '有点儿', '一些点'], 'Viens un peu plus tôt, d’accord ?'])

g(2005, 'Les verbes qui se coupent : 跑步, 游泳, 跳舞',
  '跑步 (courir), 游泳 (nager), 跳舞 (danser), 帮忙 (aider) sont faits de deux parties qu’on peut séparer : 跑了一个小时的步, courir une heure ; 帮了我很多忙, m’aider beaucoup. La durée se met entre les deux.',
  [['我们跑了两个小时的步。', 'Nous avons couru deux heures.'],
   ['他帮了我很多忙。', 'Il m’a beaucoup aidée.']],
  ['昨天我跑了一个小时的＿。', ['步', '跑步', '跑'], 'Hier, j’ai couru une heure.'])

g(2018, '别 : ne… pas',
  '别 se met devant le verbe pour demander de ne pas faire : 别跑 !, ne cours pas ! Avec 那么 ou 这么 : 别跑那么快, ne cours pas si vite.',
  [['别忘了你的手机！', 'N’oublie pas ton téléphone !'],
   ['别说了，我知道了。', 'Arrête, j’ai compris.']],
  ['你＿走，我们一起去。', ['别', '没', '不是'], 'Ne pars pas, on y va ensemble.'])

g(2020, '都, 就, 还是 pour insister',
  '都 peut vouloir dire « déjà », avec surprise : 都八点了 ! 就 insiste : 这就是我家, c’est justement chez moi. 还是 veut dire « toujours, quand même » : 他还是来了, il est quand même venu.',
  [['都十一点了，你还不睡？', 'Il est déjà onze heures, tu ne dors pas ?'],
   ['这就是我的学校。', 'Voici justement mon école.']],
  ['＿九点了，快起床！', ['都', '就', '还'], 'Il est déjà neuf heures, lève-toi vite !'])

g(2059, '有 : atteindre (une taille, un âge)',
  'A 有 B (这么, 那么) + adjectif : A atteint la taille de B. 他有我这么高了, il est déjà aussi grand que moi. 有 + un nombre : 这个孩子有十岁了吧, cet enfant a bien dix ans.',
  [['你弟弟有你高吗？', 'Ton petit frère est aussi grand que toi ?'],
   ['这个孩子有桌子那么高了。', 'Cet enfant est déjà aussi grand que la table.']],
  ['妹妹已经＿妈妈那么高了。', ['有', '是', '在'], 'Ma petite sœur est déjà aussi grande que maman.'])

g(2013, '次 : fois',
  '次 compte les fois : 一次, une fois ; 两次, deux fois. Il se met après le verbe : 我去了三次, j’y suis allé trois fois. Avec une durée : 一个星期两次, deux fois par semaine.',
  [['我来过两次中国。', 'Je suis venue deux fois en Chine.'],
   ['他一天喝三次茶。', 'Il boit du thé trois fois par jour.']],
  ['这个电影我看了三＿。', ['次', '个', '本'], 'J’ai vu ce film trois fois.'])

g(2068, '是……还是…… : ou bien ?',
  'Pour demander de choisir entre deux possibilités : (是) A 还是 B ? 你是去旅游还是去工作？, tu y vas en voyage ou pour travailler ? Pas de 吗 à la fin.',
  [['你是坐火车还是坐飞机？', 'Tu prends le train ou l’avion ?'],
   ['他是老师还是学生？', 'Il est professeur ou étudiant ?']],
  ['你是今天走＿明天走？', ['还是', '也是', '和'], 'Tu pars aujourd’hui ou demain ?'])

g(2078, 'Et quelques : nombre + classificateur + 多',
  'Avec un nombre de 1 à 9 et une mesure qui se divise (heure, yuan, an, mois), 多 se place après le classificateur : 一个多小时, un peu plus d’une heure ; 三块多, un peu plus de trois yuans. Comparez : 十多个人 (plus de dix personnes).',
  [['我等了一个多小时。', 'J’ai attendu un peu plus d’une heure.'],
   ['这个苹果两块多。', 'Cette pomme coûte un peu plus de deux yuans.']],
  ['他学汉语学了一年＿了。', ['多', '很', '些'], 'Il étudie le chinois depuis un peu plus d’un an.'])

g(2004, '可能 : peut-être',
  '可能 + verbe : il est possible que, peut-être. 明天可能会下雨, il pleuvra peut-être demain. 可能 se met devant le verbe, ou en tête de phrase. 不可能 : impossible.',
  [['他可能不来了。', 'Il ne viendra peut-être pas.'],
   ['可能是他。', 'C’est peut-être lui.']],
  ['小明今天＿生病了。', ['可能', '能可', '可以能'], 'Xiaoming est peut-être malade aujourd’hui.'])

g(2055, 'Une petite phrase comme verbe : 她眼睛很大',
  'Le cœur d’une phrase peut être lui-même une petite phrase : 她眼睛很大, elle a de grands yeux (littéralement « elle, les yeux sont grands ») ; 我身体很好, je suis en bonne santé.',
  [['她眼睛很大。', 'Elle a de grands yeux.'],
   ['他身体很好。', 'Il est en bonne santé.']],
  ['我哥哥＿。', ['身体很好', '很身体好', '身体好很'], 'Mon grand frère est en bonne santé.'])

g(2073, '着 : en train de, en continu',
  'Verbe + 着 dit qu’une action dure : 我看着电视呢, je suis devant la télé. Avec deux verbes, le premier + 着 dit comment on fait le second : 笑着说, dire en souriant.',
  [['他笑着说好。', 'Il a dit oui en souriant.'],
   ['妈妈做着饭呢。', 'Maman est en train de cuisiner.']],
  ['孩子们唱＿歌回家了。', ['着', '了着', '过'], 'Les enfants sont rentrés en chantant.'])

g(2072, '着 : une position qui dure',
  'Verbe de position + 着 (坐着, 站着, 开着) dit qu’un état dure : 他坐着, il est assis ; 门开着, la porte est ouverte. Avec un autre verbe après, il dit dans quelle position on fait l’action : 坐着睡, dormir assis.',
  [['他们站着说话。', 'Ils discutent debout.'],
   ['电视开着，没有人看。', 'La télé est allumée, personne ne la regarde.']],
  ['请大家＿听。', ['坐着', '着坐', '坐了着'], 'Écoutez assis, s’il vous plaît.'])
