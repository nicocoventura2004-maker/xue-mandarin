// Les 96 points de grammaire du niveau 3 (numéros 1 à 96 ; ceux des niveaux 1 et 2 sont dans grammaire12.ts) (programme officiel HSK 3.0, voir GRAMMAIRE_NIVEAU3).
// Explications, exemples et exercices rédigés pour l'app (aucune phrase copiée du programme).
//
// Un point : g(numéro officiel, titre, explication, [exemple, exemple], exercice).
// Exemple : [phrase chinoise, traduction].
// Exercice : [phrase avec ＿, choix (le premier est la bonne réponse), traduction de la phrase complète].
// Le pinyin est calculé par l'app. Ne jamais changer le numéro d'un point publié : il sert d'identifiant.

import { POINTS_12 } from './grammaire12'
import type { Status } from './hsk3'

export type Exemple = { zh: string; fr: string }
export type Exercice = { phrase: string; choix: string[]; fr: string }
export type PointGrammaire = {
  /** numéro dans le programme officiel (1 à 96 au niveau 3, 1000 + n au niveau 1, 2000 + n au niveau 2), sert d'identifiant */
  n: number
  titre: string
  explication: string
  exemples: Exemple[]
  exercice: Exercice
  sources: string[]
  status: Status
}

export const TROU = '＿'

const POINTS: PointGrammaire[] = []

function g(
  n: number,
  titre: string,
  explication: string,
  exemples: [string, string][],
  [phrase, choix, fr]: [string, string[], string],
) {
  POINTS.push({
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

// Formation des mots
g(1, 'Le préfixe 老',
  'Devant un nom de famille, 老 sert à appeler un ami ou un collègue de façon familière et amicale : 老王, 老李. Il ne veut pas dire que la personne est vieille, mais on l’emploie pour un adulte d’âge mûr. Pour quelqu’un de plus jeune, on dit 小 : 小王.',
  [['老王是我们公司的经理。', 'Lao Wang est le directeur de notre entreprise.'],
   ['老李，你明天有时间吗？', 'Lao Li, tu as le temps demain ?']],
  ['我的同事＿张今年五十岁了。', ['老', '们', '家'], 'Mon collègue Lao Zhang a cinquante ans cette année.'])

g(2, 'Les suffixes 家, 子 et 员',
  'Ces suffixes forment des noms. 家 désigne un spécialiste (画家, peintre). 子 forme des noms courants (桌子, table ; 孩子, enfant). 员 désigne une personne qui exerce un métier ou une fonction (服务员, 运动员).',
  [['她是一个很有名的画家。', 'C’est une peintre très connue.'],
   ['我哥哥是足球运动员。', 'Mon grand frère est footballeur.']],
  ['这个饭馆的服务＿都很热情。', ['员', '家', '子'], 'Les serveurs de ce restaurant sont tous très chaleureux.'])

// Noms de lieu
g(3, 'Les points cardinaux et 中间',
  '东, 南, 西, 北 sont l’est, le sud, l’ouest et le nord. Avec 边, ils indiquent un côté : 东边, à l’est. Avec 方, ils désignent une région : 北方, le nord du pays. 中间 veut dire « au milieu, entre ».',
  [['我家在城市的东边。', 'J’habite dans l’est de la ville.'],
   ['我坐在爸爸和妈妈中间。', 'Je suis assis entre papa et maman.']],
  ['中国的＿方冬天很冷。', ['北', '前', '里'], 'Dans le nord de la Chine, l’hiver est très froid.'])

// Verbes
g(4, 'Les verbes de besoin et de devoir',
  'Ces verbes se placent devant un autre verbe. 需要 : avoir besoin de. 应该 et 该 : devoir (conseil) ; 该……了 veut dire « il est temps de ». 得 (děi) : être obligé de, à l’oral. 愿意 : vouloir bien, accepter.',
  [['你病了，应该多休息。', 'Tu es malade, tu devrais te reposer davantage.'],
   ['我很愿意帮助你。', 'Je veux bien t’aider.']],
  ['已经十二点了，你＿睡觉了。', ['该', '愿意', '会'], 'Il est déjà minuit, tu devrais aller te coucher.'])

g(5, 'Les verbes séparables (verbe et objet)',
  '放假, 见面, 结婚, 洗澡 sont formés d’un verbe et de son objet. On peut les séparer pour glisser 了, 过 ou une durée : 见过一次面. Ils ne prennent pas d’autre objet : on dit 跟他见面, jamais 见面他.',
  [['我们只见过一次面。', 'Nous ne nous sommes vus qu’une fois.'],
   ['他洗了澡就睡觉了。', 'Il a pris sa douche et il s’est couché.']],
  ['我和她已经三年没见过＿了。', ['面', '她', '见'], 'Elle et moi, ça fait trois ans qu’on ne s’est pas vus.'])

g(6, 'Les verbes séparables (verbe et résultat)',
  '打开, 看见, 离开, 完成, 分开 sont formés d’un verbe et de son résultat. On glisse 得 ou 不 au milieu pour dire si c’est possible : 打得开 (on peut ouvrir), 打不开 (on n’arrive pas à ouvrir).',
  [['这个门我打不开。', 'Je n’arrive pas à ouvrir cette porte.'],
   ['字太小了，我看不见。', 'Les caractères sont trop petits, je ne les vois pas.']],
  ['这个箱子我打不＿，你能帮我吗？', ['开', '见', '好'], 'Je n’arrive pas à ouvrir cette valise, tu peux m’aider ?'])

// Pronoms
g(7, 'Le mot interrogatif 怎样',
  '怎样 veut dire « comment, de quelle manière ». Devant un verbe, il demande la manière : 怎样做. Avec 的 devant un nom, il demande le genre : 怎样的人, quel genre de personne. Il est un peu plus soutenu que 怎么.',
  [['你是怎样学好汉语的？', 'Comment as-tu fait pour bien apprendre le chinois ?'],
   ['他是一个怎样的人？', 'Quel genre de personne est-il ?']],
  ['你想找一个＿的工作？', ['怎样', '什么', '多少'], 'Quel genre de travail veux-tu trouver ?'])

g(8, 'Les mots interrogatifs pour dire « tout, n’importe »',
  'Suivi de 都 ou 也, un mot interrogatif veut dire « tout, n’importe qui, n’importe où » : 谁都 (tout le monde), 哪儿都不 (nulle part). Répété dans deux parties de phrase, il renvoie à la même chose : 你想吃什么就吃什么, mange ce que tu veux.',
  [['这个问题谁都会回答。', 'Tout le monde sait répondre à cette question.'],
   ['你想吃什么就吃什么。', 'Mange ce que tu veux.']],
  ['周末我哪儿＿不想去，只想在家休息。', ['都', '就', '才'], 'Ce week-end, je ne veux aller nulle part, je veux juste me reposer à la maison.'])

g(9, 'Les mots interrogatifs pour dire « quelque chose »',
  'Quand ils ne servent pas à poser la question, 什么, 哪儿 et 谁 peuvent vouloir dire « quelque chose », « quelque part », « quelqu’un ». C’est souvent le cas dans une phrase affirmative, ou dans une question avec 吗 : 你想吃点儿什么吗？ (tu veux manger quelque chose ?).',
  [['我好像在哪儿见过他。', 'J’ai l’impression de l’avoir vu quelque part.'],
   ['你饿了吧？先吃点儿什么。', 'Tu as faim, non ? Mange d’abord quelque chose.']],
  ['妈妈生日快到了，我想买点儿＿送给她。', ['什么', '谁', '哪儿'], 'C’est bientôt l’anniversaire de maman, je veux lui acheter quelque chose.'])

g(10, '别人 et 咱们',
  '别人 veut dire « les autres, autrui ». 咱们 veut dire « nous » en comptant la ou les personnes à qui l’on parle (toi et moi, vous et nous). 我们 peut les exclure.',
  [['别人都走了，只有他还在。', 'Les autres sont tous partis, il n’y a plus que lui.'],
   ['咱们一起去吃饭吧。', 'Allons manger ensemble, toi et moi.']],
  ['小王，＿一起去看电影吧！', ['咱们', '别人', '自己'], 'Xiao Wang, allons voir un film ensemble !'])

g(11, '别的 et 其他',
  '别的 se place devant un nom : « un autre, d’autres » (别的菜). 其他 désigne « les autres » d’un groupe déjà connu (其他同学, les autres élèves).',
  [['你还想吃别的菜吗？', 'Tu veux manger un autre plat ?'],
   ['其他同学都回家了。', 'Les autres élèves sont tous rentrés chez eux.']],
  ['除了汉语，你还会说＿语言吗？', ['别的', '别人', '咱们'], 'À part le chinois, tu parles d’autres langues ?'])

// Classificateurs
g(12, 'Les classificateurs des noms',
  'Entre un nombre et un nom, on met un classificateur choisi selon le nom. 把 : objets à poignée (伞, 椅子). 双 : paires (鞋). 张 : objets plats (纸, 桌子). 辆 : véhicules. 节 : cours. 封 : lettres. 页 : pages. 句 : phrases. 层 : étages. 所 : écoles. 头 : gros animaux. Pour les mesures : 公斤 (kilo), 斤 (demi-kilo), 米 (mètre), 刻 (quart d’heure), 角 ou 毛 (dixième de yuan).',
  [['我买了一双新鞋。', 'J’ai acheté une nouvelle paire de chaussures.'],
   ['门口有一辆出租车。', 'Il y a un taxi devant la porte.']],
  ['我今天上午有两＿汉语课。', ['节', '张', '把'], 'Ce matin, j’ai deux cours de chinois.'])

g(13, 'Les récipients comme classificateurs : 碗 et 盘',
  'Un récipient peut servir de classificateur pour ce qu’il contient : 一碗米饭 (un bol de riz), 一盘饺子 (une assiette de raviolis).',
  [['我要一碗面条。', 'Je voudrais un bol de nouilles.'],
   ['他一个人吃了一盘饺子。', 'Il a mangé une assiette de raviolis à lui tout seul.']],
  ['服务员，再来一＿米饭！', ['碗', '本', '件'], 'Serveur, encore un bol de riz !'])

g(14, 'Les classificateurs d’actions : 口, 回, 遍, 声',
  'Ils se placent après le verbe et comptent les actions. 口 : une bouchée, une gorgée. 回 : une fois (oral). 遍 : une fois du début à la fin. 声 : un cri, un appel.',
  [['这个电影我看了三遍。', 'J’ai vu ce film trois fois.'],
   ['他喝了一口茶。', 'Il a bu une gorgée de thé.']],
  ['我没听懂，请您再说一＿。', ['遍', '张', '双'], 'Je n’ai pas compris, pourriez-vous le redire une fois ?'])

g(15, 'Le classificateur répété : 个个, 张张',
  'Un classificateur répété veut dire « chacun, tous sans exception ». Il se place devant le verbe, souvent avec 都.',
  [['这些苹果个个都很甜。', 'Ces pommes sont toutes très sucrées.'],
   ['她的照片张张都很漂亮。', 'Ses photos sont toutes très belles.']],
  ['我们班的同学＿都很努力。', ['个个', '张张', '本本'], 'Dans notre classe, tous les élèves travaillent dur.'])

// Adverbes
g(16, 'Les adverbes de degré',
  'Ils se placent devant un adjectif. 比较 : assez. 挺……的 : plutôt (oral). 特别 : particulièrement. 有些 : un peu (souvent négatif). 更 et 还 : encore plus, dans une comparaison. 极 : extrêmement ; à l’oral, il se met surtout après l’adjectif, avec 了 : 好极了.',
  [['今天挺冷的。', 'Il fait plutôt froid aujourd’hui.'],
   ['这个问题比较难。', 'Cette question est assez difficile.']],
  ['这件衣服很好看，那件＿好看。', ['更', '比', '得'], 'Ce vêtement est joli, celui-là est encore plus joli.'])

g(17, 'Les adverbes de quantité',
  '一共 : en tout. 只 et 就 : seulement. 只是 : c’est juste que. 一块儿 : ensemble. 到处 : partout. Ils se placent devant le verbe.',
  [['这些东西一共多少钱？', 'Combien coûtent ces choses en tout ?'],
   ['春天到了，公园里到处都是花。', 'Le printemps est là, il y a des fleurs partout dans le parc.']],
  ['我们班＿有二十个学生。', ['一共', '到处', '一块儿'], 'Notre classe compte vingt élèves en tout.'])

g(18, 'Les adverbes de temps',
  '刚 et 刚刚 : venir de. 才 : seulement maintenant, à peine. 马上 : tout de suite. 先 : d’abord. 一会儿 : un moment. 一直 : sans arrêt, tout le temps.',
  [['我刚到家，还没吃饭。', 'Je viens d’arriver à la maison, je n’ai pas encore mangé.'],
   ['请等一下，我马上来。', 'Attends un instant, j’arrive tout de suite.']],
  ['他＿在等你，等了两个小时了。', ['一直', '马上', '先'], 'Il t’attend depuis tout ce temps, ça fait deux heures.'])

g(19, 'Les adverbes de fréquence',
  '常常 : souvent. 总 et 总是 : toujours, tout le temps. 又 : de nouveau, pour une action qui s’est déjà répétée (on utilise 再 pour une action à venir).',
  [['他总是很晚才睡觉。', 'Il se couche toujours très tard.'],
   ['你怎么又忘了带手机？', 'Comment ça, tu as encore oublié ton téléphone ?']],
  ['昨天他迟到了，今天他＿迟到了。', ['又', '再', '就'], 'Hier il était en retard, et aujourd’hui il est encore en retard.'])

g(20, '一边 : en même temps',
  '一边……一边…… relie deux actions faites en même temps par la même personne.',
  [['他一边吃饭一边看手机。', 'Il regarde son téléphone en mangeant.'],
   ['我喜欢一边听音乐一边写作业。', 'J’aime faire mes devoirs en écoutant de la musique.']],
  ['孩子们一边唱歌，＿跳舞。', ['一边', '又', '也'], 'Les enfants chantent en dansant.'])

g(21, 'Les adverbes de probabilité et d’obligation',
  '大概 : sans doute, à peu près. 好像 : on dirait que. 一定 : sûrement, absolument. 必须 : il faut, obligatoirement. 差不多 : presque, à peu près. 几乎 : presque.',
  [['他好像生病了。', 'On dirait qu’il est malade.'],
   ['明天你必须早点儿来。', 'Demain, tu dois absolument venir un peu plus tôt.']],
  ['十点了，他＿已经到家了。', ['大概', '必须', '一共'], 'Il est dix heures, il est sans doute déjà rentré.'])

g(22, 'Les adverbes de ton',
  '当然 : bien sûr. 其实 : en fait. 终于 : enfin, après une longue attente. 才 et 就 peuvent aussi insister : 这才是我的书 (ça, c’est vraiment mon livre), 这就是我家 (voilà justement ma maison).',
  [['这个问题其实不难。', 'En fait, cette question n’est pas difficile.'],
   ['等了一个小时，公共汽车终于来了。', 'Après une heure d’attente, le bus est enfin arrivé.']],
  ['我以为他是老师，＿他是学生。', ['其实', '终于', '当然'], 'Je croyais qu’il était professeur, en fait il est étudiant.'])

g(23, '不必 et 不用 : pas besoin',
  '不用 et 不必 veulent dire « pas besoin de, inutile de ». 不用 est plus courant à l’oral.',
  [['你不用担心，我自己可以。', 'Pas besoin de t’inquiéter, je peux me débrouiller seul.'],
   ['明天不必来得太早。', 'Demain, inutile de venir trop tôt.']],
  ['＿帮我，我自己能做。', ['不用', '没有', '不是'], 'Pas besoin de m’aider, je peux le faire tout seul.'])

// Prépositions
g(24, '为, 向 et 关于 devant une personne ou un sujet',
  '为 : pour quelqu’un (为你做饭). 向 : à, auprès de quelqu’un (向老师请假). 关于 : au sujet de, sur (关于中国的书).',
  [['妈妈为我做了一个蛋糕。', 'Maman m’a fait un gâteau.'],
   ['这是一本关于中国文化的书。', 'C’est un livre sur la culture chinoise.']],
  ['明天我不能来上课，要＿老师请假。', ['向', '关于', '从'], 'Demain je ne peux pas venir en cours, je dois demander congé au professeur.'])

g(25, '向 : vers, en direction de',
  '向 indique la direction d’un mouvement : 向前走 (avancer tout droit), 向左 (vers la gauche).',
  [['一直向前走，就到学校了。', 'Va tout droit et tu arriveras à l’école.'],
   ['他向我走了过来。', 'Il s’est avancé vers moi.']],
  ['你＿左走，银行就在那儿。', ['向', '在', '对'], 'Va à gauche, la banque est juste là.'])

g(26, '为了 et 为 : le but et la cause',
  '为了 annonce un but : « pour, afin de ». 为 peut annoncer la cause d’un sentiment : 为他高兴, être content pour lui.',
  [['为了身体健康，他每天跑步。', 'Pour rester en bonne santé, il court tous les jours.'],
   ['大家都为他高兴。', 'Tout le monde est content pour lui.']],
  ['＿学好汉语，她每天听中文歌。', ['为了', '因为', '所以'], 'Pour bien apprendre le chinois, elle écoute des chansons chinoises tous les jours.'])

g(27, '把 et 被',
  '把 place l’objet devant le verbe pour dire ce qu’on en fait : 我把作业做完了. Le verbe ne reste pas seul : il est suivi d’un résultat, d’une direction ou de 了. 被 forme le passif : l’objet devient sujet et 被 introduit l’auteur de l’action.',
  [['我把作业做完了。', 'J’ai fini mes devoirs.'],
   ['我的自行车被朋友借走了。', 'Mon vélo a été emprunté par un ami.']],
  ['我的蛋糕＿弟弟吃了！', ['被', '把', '对'], 'Mon gâteau a été mangé par mon petit frère !'])

g(28, '根据 : d’après, selon',
  '根据 indique sur quoi on s’appuie : une information, une règle, un document.',
  [['你可以根据自己的兴趣选课。', 'Tu peux choisir tes cours selon tes centres d’intérêt.'],
   ['根据这张地图，银行就在前边。', 'D’après cette carte, la banque est juste devant.']],
  ['＿大家的意见，我们决定周六去爬山。', ['根据', '关于', '对'], 'D’après l’avis de tous, nous avons décidé d’aller en montagne samedi.'])

// Conjonctions et particules
g(29, '或 et 或者 : ou',
  '或者 (ou 或, plus écrit) veut dire « ou » dans une phrase affirmative. Dans une question, on utilise 还是.',
  [['我们可以坐地铁或者打车去。', 'On peut y aller en métro ou en taxi.'],
   ['你今天或明天来都可以。', 'Tu peux venir aujourd’hui ou demain.']],
  ['我周末常常看书＿看电影。', ['或者', '还是', '但是'], 'Le week-end, je lis souvent ou je regarde des films.'])

g(30, 'Les mots qui relient deux phrases',
  '可是 et 可 : mais. 然后 : ensuite. 如果 : si. 不但……而且 : non seulement… mais aussi. 只要 : du moment que. 只有 : seulement si. 可是, 然后 et 而且 se placent en tête de la partie de phrase qu’ils introduisent. 如果, 只要, 只有 et 不但 peuvent aussi venir juste après le sujet : 他不但会说汉语，而且会说法语.',
  [['我先吃饭，然后去图书馆。', 'Je mange d’abord, ensuite je vais à la bibliothèque.'],
   ['这家饭馆的菜很好吃，可是有点儿贵。', 'Les plats de ce restaurant sont très bons, mais un peu chers.']],
  ['我很想去，＿我没有时间。', ['可是', '然后', '如果'], 'J’ai très envie d’y aller, mais je n’ai pas le temps.'])

g(31, '的话 : si',
  '的话 se place à la fin d’une condition et veut dire « si ». On peut l’utiliser seul ou avec 如果 au début.',
  [['你累了的话，就休息一下吧。', 'Si tu es fatigué, repose-toi un peu.'],
   ['明天下雨的话，我们就不去了。', 'S’il pleut demain, nous n’irons pas.']],
  ['你有时间＿，就来我家吃饭吧。', ['的话', '如果', '因为'], 'Si tu as le temps, viens manger chez moi.'])

// Groupes de mots
g(32, 'Deux mots pour la même chose',
  'Deux noms ou pronoms côte à côte peuvent désigner la même chose : 首都北京 (la capitale Pékin), 我们学生 (nous, les élèves), 他一个人 (lui tout seul).',
  [['他一个人住在这里。', 'Il habite ici tout seul.'],
   ['我们学生都喜欢这位老师。', 'Nous, les élèves, nous aimons tous ce professeur.']],
  ['＿一个人吃了三碗米饭！', ['他', '的', '了'], 'Il a mangé trois bols de riz à lui tout seul !'])

g(33, 'Le verbe suivi d’un complément',
  'Après un verbe ou un adjectif, un complément dit le résultat, la possibilité ou le degré : 看不懂 (ne pas arriver à comprendre en lisant), 写得完 (pouvoir finir d’écrire), 累坏了 (épuisé), 漂亮极了 (magnifique).',
  [['这本书太难，我看不懂。', 'Ce livre est trop difficile, je ne le comprends pas.'],
   ['今天走了一天，累坏了。', 'J’ai marché toute la journée, je suis épuisé.']],
  ['作业太多了，今天晚上我写不＿。', ['完', '极', '坏'], 'Il y a trop de devoirs, je n’arriverai pas à tout finir ce soir.'])

g(34, 'Un par un : 一个一个',
  'Nombre et classificateur répétés deux fois, suivis de 地, veulent dire « un par un, petit à petit » : 一个一个地, 一步一步地.',
  [['老师一句一句地教我们。', 'Le professeur nous enseigne phrase par phrase.'],
   ['学汉语要一步一步地来。', 'Le chinois, ça s’apprend pas à pas.']],
  ['同学们一个＿地走进教室。', ['一个', '个个', '一些'], 'Les élèves entrent dans la classe un par un.'])

g(35, '不A不B : ni trop A ni trop B',
  'Avec deux adjectifs contraires, 不A不B veut dire « ni trop A ni trop B », donc juste comme il faut.',
  [['这件衣服不大不小，正合适。', 'Ce vêtement n’est ni trop grand ni trop petit, il est parfait.'],
   ['今天不冷不热，很舒服。', 'Aujourd’hui il ne fait ni trop froid ni trop chaud, c’est agréable.']],
  ['这碗饭不多不＿，正好。', ['少', '多', '好'], 'Il n’y a ni trop ni trop peu de riz dans ce bol, c’est parfait.'])

g(36, '不一会儿 : peu après',
  '不一会儿 veut dire « peu de temps après, en un rien de temps ». On le place en tête de phrase ou devant le verbe, souvent avec 就.',
  [['不一会儿，他就回来了。', 'Peu après, il est revenu.'],
   ['他太累了，不一会儿就睡着了。', 'Il était si fatigué qu’il s’est endormi en un rien de temps.']],
  ['他出去买水果，不一会儿＿回来了。', ['就', '才', '都'], 'Il est sorti acheter des fruits et il est revenu peu après.'])

g(37, '看来 : on dirait que',
  '看来 sert à tirer une conclusion de ce qu’on voit : « on dirait que, apparemment ».',
  [['他今天没来上课，看来他生病了。', 'Il n’est pas venu en cours aujourd’hui, on dirait qu’il est malade.'],
   ['电梯坏了，看来我们只能走楼梯了。', 'L’ascenseur est en panne, apparemment on va devoir prendre l’escalier.']],
  ['外面的人都打着伞，＿下雨了。', ['看来', '看完', '看书'], 'Les gens dehors ont tous un parapluie, on dirait qu’il pleut.'])

g(38, '在……看来 : selon, pour',
  '在 + personne + 看来 donne l’avis de quelqu’un : « selon moi, aux yeux de ».',
  [['在我看来，健康最重要。', 'Pour moi, la santé, c’est le plus important.'],
   ['在妈妈看来，我还是个孩子。', 'Aux yeux de maman, je suis encore un enfant.']],
  ['＿我看来，这个办法不错。', ['在', '给', '对'], 'À mon avis, cette méthode est bonne.'])

g(39, '越来越 : de plus en plus',
  '越来越 se place devant un adjectif ou un verbe de sentiment et veut dire « de plus en plus ». On ne met pas 很 après.',
  [['天气越来越冷了。', 'Il fait de plus en plus froid.'],
   ['他的汉语越来越好。', 'Son chinois est de mieux en mieux.']],
  ['学汉语的人越来＿多了。', ['越', '更', '很'], 'Il y a de plus en plus de gens qui apprennent le chinois.'])

g(40, '看起来 : avoir l’air',
  '看起来 veut dire « avoir l’air, sembler », d’après ce qu’on voit.',
  [['这个蛋糕看起来很好吃。', 'Ce gâteau a l’air délicieux.'],
   ['你看起来有点儿累。', 'Tu as l’air un peu fatigué.']],
  ['他今天看＿很高兴。', ['起来', '上来', '下去'], 'Il a l’air très content aujourd’hui.'])

g(41, '看上去 : avoir l’air',
  '看上去 a le même sens que 看起来 : « avoir l’air », d’après l’apparence.',
  [['她看上去只有二十岁。', 'Elle a l’air d’avoir seulement vingt ans.'],
   ['这道题看上去很难，其实很简单。', 'Cet exercice a l’air difficile, mais en fait il est très simple.']],
  ['这个房间看＿很干净。', ['上去', '出来', '下去'], 'Cette pièce a l’air très propre.'])

g(42, '一般来说 : en général',
  '一般来说 se place en tête de phrase et veut dire « en général, d’habitude ».',
  [['一般来说，南方比北方热。', 'En général, le sud est plus chaud que le nord.'],
   ['一般来说，我晚上十一点睡觉。', 'En général, je me couche à onze heures du soir.']],
  ['一般＿，早上锻炼比较好。', ['来说', '看来', '起来'], 'En général, c’est mieux de faire du sport le matin.'])

g(43, '不怎么样 : pas terrible',
  '不怎么样 veut dire « pas terrible, pas fameux ». C’est une façon polie de dire que quelque chose n’est pas bon.',
  [['这个电影不怎么样。', 'Ce film n’est pas terrible.'],
   ['那家饭馆的菜不怎么样。', 'Les plats de ce restaurant ne sont pas fameux.']],
  ['大家都说这本书好，可是我觉得＿。', ['不怎么样', '怎么样', '不怎么'], 'Tout le monde dit que ce livre est bien, mais moi, je ne le trouve pas terrible.'])

// Structures fixes
g(44, '除了……以外 : à part',
  '除了……(以外) veut dire « à part ». Avec 还 ou 也 ensuite : « en plus de ». Avec 都 ensuite : « sauf ».',
  [['除了汉语以外，他还会说法语。', 'En plus du chinois, il parle aussi français.'],
   ['除了小王，大家都来了。', 'Tout le monde est venu, sauf Xiao Wang.']],
  ['除了我以外，别的同学＿去过上海。', ['都', '还', '就'], 'À part moi, tous les autres élèves sont allés à Shanghai.'])

g(45, '从……起 : à partir de',
  '从 + moment + 起 veut dire « à partir de ce moment ».',
  [['从明天起，我每天早上跑步。', 'À partir de demain, je cours tous les matins.'],
   ['从那天起，我们成了好朋友。', 'À partir de ce jour, nous sommes devenus de bons amis.']],
  ['从下个月＿，我要开始学游泳。', ['起', '到', '去'], 'À partir du mois prochain, je vais commencer à apprendre à nager.'])

g(46, '对……来说 : pour quelqu’un',
  '对 + personne + 来说 veut dire « pour cette personne, de son point de vue ».',
  [['对我来说，汉字比较难。', 'Pour moi, les caractères sont assez difficiles.'],
   ['这个机会对他来说很重要。', 'Cette occasion est très importante pour lui.']],
  ['＿老人来说，身体健康最重要。', ['对', '给', '向'], 'Pour les personnes âgées, la santé est ce qui compte le plus.'])

g(47, '一……也不 : pas un seul',
  '一 + classificateur + nom, puis 也 ou 都 + 不 ou 没, veut dire « pas un seul ».',
  [['我一句汉语也不会说。', 'Je ne sais pas dire une seule phrase en chinois.'],
   ['冰箱里一个苹果都没有了。', 'Il n’y a plus une seule pomme dans le frigo.']],
  ['今天我太忙了，一口水＿没喝。', ['也', '很', '就'], 'Aujourd’hui j’étais trop occupé, je n’ai pas bu une gorgée d’eau.'])

g(48, '一点儿也不 : pas du tout',
  '一点儿也不 (ou 一点儿都不) + adjectif veut dire « pas du tout ».',
  [['这个菜一点儿也不贵。', 'Ce plat n’est pas du tout cher.'],
   ['我一点儿也不累。', 'Je ne suis pas du tout fatigué.']],
  ['今天天气很好，一点儿＿不冷。', ['也', '很', '就'], 'Il fait beau aujourd’hui, il ne fait pas du tout froid.'])

g(49, '越……越…… : plus… plus…',
  '越A越B veut dire « plus A, plus B ». Avec un seul verbe, on traduit souvent par « de plus en plus » : 雨越下越大, il pleut de plus en plus fort. On ne met pas 很 ni 更 devant B.',
  [['雨越下越大。', 'La pluie tombe de plus en plus fort.'],
   ['这本书我越看越喜欢。', 'Plus je lis ce livre, plus je l’aime.']],
  ['他越跑越＿。', ['快', '很快', '更快'], 'Plus il court, plus il va vite.'])

g(50, '以前, 以后 : avant, après',
  'Action ou moment + 以前 (ou 前) : avant. Action ou moment + 以后 (ou 后) : après. 在 peut se mettre devant.',
  [['吃饭以前要洗手。', 'Il faut se laver les mains avant de manger.'],
   ['下课后，我们去打球吧。', 'Après le cours, allons jouer au ballon.']],
  ['睡觉＿，别忘了关灯。', ['以前', '时间', '中间'], 'Avant de te coucher, n’oublie pas d’éteindre la lumière.'])

g(51, 'X什么啊 : pas du tout X',
  'On reprend le mot que l’autre vient de dire, puis on ajoute 什么啊 pour le contester : 贵什么啊, « cher, tu parles ! ».',
  [['贵什么啊，才十块钱。', 'Cher, tu parles ! C’est seulement dix yuans.'],
   ['难什么啊，我五分钟就做完了。', 'Difficile, tu parles ! Je l’ai fini en cinq minutes.']],
  ['A：这件衣服太贵了！B：贵＿啊，才五十块。', ['什么', '怎么', '多少'], 'A : Ce vêtement est trop cher ! B : Cher, tu parles ! Il coûte seulement cinquante yuans.'])

g(52, '该……了 : c’est l’heure de',
  '该 + verbe + 了 veut dire « c’est le moment de, il est temps de ».',
  [['八点了，该上课了。', 'Il est huit heures, c’est l’heure du cours.'],
   ['天黑了，我们该回家了。', 'Il fait nuit, il est temps de rentrer.']],
  ['十二点了，该吃午饭＿。', ['了', '的', '过'], 'Il est midi, c’est l’heure de déjeuner.'])

g(53, '在……上, 在……下, 在……中',
  '在……上 : dans un domaine (在学习上, pour les études). 在……下 : sous une condition (在老师的帮助下, avec l’aide du professeur). 在……中 : pendant, au cours de (在比赛中).',
  [['在学习上，他给了我很多帮助。', 'Pour les études, il m’a beaucoup aidé.'],
   ['在老师的帮助下，我的汉语进步很快。', 'Avec l’aide du professeur, mon chinois a vite progressé.']],
  ['在这次比赛＿，我认识了很多新朋友。', ['中', '下', '外'], 'Pendant cette compétition, je me suis fait beaucoup de nouveaux amis.'])

// Parties de la phrase
g(54, 'Un verbe ou un adjectif comme sujet',
  'Un verbe ou un adjectif peut être le sujet d’une phrase, sans rien ajouter : 哭没有用, pleurer ne sert à rien.',
  [['哭没有用。', 'Pleurer ne sert à rien.'],
   ['多运动对身体好。', 'Bouger beaucoup, c’est bon pour la santé.']],
  ['＿是一种很好的运动。', ['游泳', '在游泳', '游泳了'], 'La natation est un très bon sport.'])

g(55, 'Une petite phrase comme sujet',
  'Un groupe sujet + verbe ou sujet + adjectif peut servir de sujet à toute la phrase : 身体健康最重要, être en bonne santé est le plus important.',
  [['身体健康最重要。', 'Être en bonne santé, c’est le plus important.'],
   ['他不来也没关系。', 'Qu’il ne vienne pas, ce n’est pas grave.']],
  ['＿最重要。', ['身体健康', '健康身体的', '身体的很健康'], 'Être en bonne santé, c’est le plus important.'])

g(56, 'Plusieurs mots devant un nom',
  'Quand plusieurs mots décrivent un nom, l’ordre est : à qui (我的), lequel (那), combien (一件), comment (红), puis le nom.',
  [['我昨天买的那件红衣服很漂亮。', 'Le vêtement rouge que j’ai acheté hier est très joli.'],
   ['他是我们学校的一位老师。', 'C’est un professeur de notre école.']],
  ['＿书很有意思。', ['我的那本新', '那本的新', '新那本的'], 'Mon nouveau livre est très intéressant.'])

// Compléments
g(57, 'Le résultat : 到, 住, 走, 上',
  'Après un verbe, ces mots disent le résultat. 到 : réussir à (买到, trouver à acheter). 住 : fixer, retenir (记住). 走 : partir avec (拿走, emporter). 上 : fermer ou ajouter (关上, fermer).',
  [['老师说的话我都记住了。', 'J’ai retenu tout ce qu’a dit le professeur.'],
   ['我终于买到了那本书。', 'J’ai enfin réussi à acheter ce livre.']],
  ['出门的时候，请关＿门。', ['上', '到', '走'], 'En sortant, ferme la porte s’il te plaît.'])

g(58, 'Le résultat : 出, 起, 下',
  '出 : faire apparaître (想出, trouver une idée). 起 : faire revenir en mémoire (想起, se rappeler). 下 : laisser une trace (写下, noter ; 留下, laisser).',
  [['我想起来了，他叫小李。', 'Ça me revient, il s’appelle Xiao Li.'],
   ['我们终于想出了一个好办法。', 'Nous avons enfin trouvé une bonne idée.']],
  ['请把你的电话号码写＿来。', ['下', '起', '到'], 'Note ton numéro de téléphone, s’il te plaît.'])

g(59, 'Le début d’une action : 上, 起来',
  'Après un verbe, 起来 marque le début d’une action : 笑起来, se mettre à rire. Avec un objet, on le place au milieu : 下起雨来. 上 marque aussi un début : 喜欢上, se mettre à aimer.',
  [['孩子们听了，都笑了起来。', 'En entendant ça, les enfants se sont mis à rire.'],
   ['他来北京以后，喜欢上了中国菜。', 'Après son arrivée à Pékin, il s’est mis à aimer la cuisine chinoise.']],
  ['外面下＿雨来了，我们回家吧。', ['起', '上', '去'], 'Il commence à pleuvoir dehors, rentrons.'])

g(60, 'La suite d’une action : 下去, 下来',
  '下去 : continuer, à partir de maintenant (学下去, continuer d’apprendre). 下来 : continuer jusqu’à maintenant (坚持下来, avoir tenu bon).',
  [['学汉语不容易，但是我会学下去。', 'Le chinois n’est pas facile, mais je vais continuer.'],
   ['跑步很累，可是他坚持了下来。', 'Courir est fatigant, mais il a tenu bon.']],
  ['这个故事很有意思，请你讲＿。', ['下去', '上去', '过来'], 'Cette histoire est très intéressante, continue de la raconter.'])

g(61, 'Pouvoir ou ne pas pouvoir : 得 et 不',
  'Verbe + 得 + résultat : on peut. Verbe + 不 + résultat : on ne peut pas. 听得懂, pouvoir comprendre en écoutant ; 看不清楚, ne pas voir nettement.',
  [['老师说的话你听得懂吗？', 'Tu comprends ce que dit le professeur ?'],
   ['字太小，我看不清楚。', 'Les caractères sont trop petits, je ne vois pas bien.']],
  ['菜太多了，我们两个人吃不＿。', ['完', '见', '开'], 'Il y a trop de plats, à deux nous n’arriverons pas à tout finir.'])

g(62, 'Adjectif + 得很 : très',
  'Adjectif + 得很 veut dire « très ». C’est surtout oral.',
  [['这个地方安静得很。', 'Cet endroit est très calme.'],
   ['他最近忙得很。', 'Il est très occupé ces temps-ci.']],
  ['这件衣服便宜＿很。', ['得', '的', '地'], 'Ce vêtement est très bon marché.'])

g(63, '极了 et 坏了 : extrêmement',
  'Adjectif + 极了 : extrêmement (高兴极了). 坏了 marque aussi un degré très fort, souvent pour un état pénible : 累坏了, 饿坏了.',
  [['我考了一百分，高兴极了。', 'J’ai eu cent sur cent, je suis ravi.'],
   ['跑了一个小时，我累坏了。', 'J’ai couru une heure, je suis épuisé.']],
  ['这个菜好吃＿了！', ['极', '很', '太'], 'Ce plat est délicieux !'])

g(64, 'Le temps écoulé depuis une action',
  'Verbe + durée + 了 dit combien de temps s’est écoulé depuis que l’action a eu lieu : 来中国两年了, ça fait deux ans que je suis arrivé en Chine.',
  [['我来中国已经两年了。', 'Ça fait déjà deux ans que je suis arrivé en Chine.'],
   ['他走了半个小时了。', 'Ça fait une demi-heure qu’il est parti.']],
  ['我们已经认识十年＿。', ['了', '过', '着'], 'Ça fait déjà dix ans que nous nous connaissons.'])

// Types de phrases
g(65, 'Les questions avec 怎样 + verbe',
  '怎样 + verbe pose une question sur la manière : « comment faire ? ».',
  [['怎样才能学好汉语？', 'Comment faire pour bien apprendre le chinois ?'],
   ['这个字怎样写？', 'Comment s’écrit ce caractère ?']],
  ['请问，这个菜＿做？', ['怎样', '什么', '哪个'], 'Excusez-moi, comment prépare-t-on ce plat ?'])

g(66, '不是……吗 : n’est-ce pas ?',
  '不是……吗 ne pose pas vraiment une question : on rappelle quelque chose qu’on croit vrai, souvent avec surprise. « Tu n’étais pas… ? ».',
  [['你不是去过上海吗？', 'Tu n’es pas déjà allé à Shanghai ?'],
   ['明天不是星期六吗？', 'Demain, ce n’est pas samedi ?']],
  ['你＿说今天不来吗？怎么来了？', ['不是', '是不是', '不'], 'Tu n’avais pas dit que tu ne venais pas aujourd’hui ? Pourquoi es-tu venu ?'])

g(67, '把 : mettre quelque chose quelque part',
  'Sujet + 把 + objet + verbe + 在 ou 到 + lieu : on déplace l’objet vers un endroit.',
  [['请把书放在桌子上。', 'Pose le livre sur la table, s’il te plaît.'],
   ['我们把桌子搬到外面了。', 'Nous avons porté la table dehors.']],
  ['请把你的名字写＿这儿。', ['在', '了', '给'], 'Écris ton nom ici, s’il te plaît.'])

g(68, '把 : donner quelque chose à quelqu’un',
  'Sujet + 把 + objet + verbe + 给 + personne : on donne, prête ou envoie l’objet à quelqu’un. Avec le verbe 给 lui-même, on dit simplement 把书给我.',
  [['我把礼物送给了老师。', 'J’ai offert le cadeau au professeur.'],
   ['他把那本书借给我了。', 'Il m’a prêté ce livre.']],
  ['我已经把照片发＿你了。', ['给', '在', '到'], 'Je t’ai déjà envoyé les photos.'])

g(69, '把 : le résultat de l’action',
  'Sujet + 把 + objet + verbe + résultat : on dit ce que l’action a fait à l’objet. Le verbe ne reste jamais seul après 把.',
  [['我已经把作业做完了。', 'J’ai déjà fini mes devoirs.'],
   ['请把门关上。', 'Ferme la porte, s’il te plaît.']],
  ['你把衣服洗＿了吗？', ['干净', '很干净', '干净得'], 'Tu as bien lavé les vêtements ?'])

g(70, '被 avec l’auteur de l’action',
  'Sujet + 被 + auteur + verbe + autre élément : le sujet subit l’action. Le verbe est suivi d’un résultat ou de 了.',
  [['我的手机被弟弟拿走了。', 'Mon téléphone a été pris par mon petit frère.'],
   ['蛋糕被小猫吃了。', 'Le gâteau a été mangé par le chaton.']],
  ['我的词典＿同学借走了。', ['被', '把', '从'], 'Mon dictionnaire a été emprunté par un camarade.'])

g(71, '被 sans l’auteur de l’action',
  'On peut dire 被 + verbe sans préciser qui a fait l’action, quand on ne le sait pas ou que ça n’a pas d’importance.',
  [['桌子上的水果被吃完了。', 'Les fruits sur la table ont été mangés.'],
   ['他被送到医院了。', 'Il a été emmené à l’hôpital.']],
  ['我的自行车被＿了。', ['骑走', '走骑', '骑着'], 'Quelqu’un est parti avec mon vélo.'])

g(72, 'Verbe + 着 + verbe : en faisant',
  'Verbe 1 + 着 + verbe 2 : la première action accompagne la seconde. 笑着说, dire en souriant.',
  [['老师笑着说：“大家好！”', 'Le professeur dit en souriant : « Bonjour à tous ! »'],
   ['我喜欢听着音乐跑步。', 'J’aime courir en écoutant de la musique.']],
  ['他每天走＿去学校。', ['着', '了', '过'], 'Il va à l’école à pied tous les jours.'])

g(73, '比 avec 更 ou 还',
  'A比B + 更 ou 还 + adjectif : A est encore plus… que B. On ne met jamais 很 ou 非常 dans une phrase avec 比.',
  [['今天比昨天还冷。', 'Aujourd’hui il fait encore plus froid qu’hier.'],
   ['她的汉语比我更好。', 'Son chinois est encore meilleur que le mien.']],
  ['哥哥很高，弟弟比哥哥＿高。', ['更', '很', '非常'], 'Le grand frère est grand, le petit frère est encore plus grand que lui.'])

g(74, 'A跟B一样 : pareil',
  'A跟B一样 veut dire « A est pareil que B ».',
  [['我的手机跟你的一样。', 'Mon téléphone est le même que le tien.'],
   ['他的爱好跟我一样。', 'Il a les mêmes loisirs que moi.']],
  ['我的生日跟妈妈的生日＿。', ['一样', '一起', '一点儿'], 'Mon anniversaire est le même jour que celui de maman.'])

g(75, 'A跟B一样 + adjectif : aussi… que',
  'A跟B一样 + adjectif veut dire « A est aussi… que B ».',
  [['弟弟跟哥哥一样高。', 'Le petit frère est aussi grand que le grand frère.'],
   ['坐地铁跟坐公交车一样方便。', 'Le métro est aussi pratique que le bus.']],
  ['这个房间＿那个房间一样大。', ['跟', '比', '对'], 'Cette pièce est aussi grande que celle-là.'])

g(76, 'A不比B : pas plus… que',
  'A不比B + adjectif veut dire « A n’est pas plus… que B » : ils sont à peu près pareils. C’est souvent une réponse à un avis.',
  [['我的汉语不比他差。', 'Mon chinois n’est pas moins bon que le sien.'],
   ['这个房间不比那个小。', 'Cette pièce n’est pas plus petite que celle-là.']],
  ['这件衣服＿那件贵。', ['不比', '不跟', '比不'], 'Ce vêtement n’est pas plus cher que celui-là.'])

g(77, '比 : arriver plus tôt, manger plus…',
  'A比B + 早, 晚, 多 ou 少 + verbe + quantité : A a fait l’action plus tôt, plus tard, plus ou moins que B, de tant.',
  [['我比他早到了十分钟。', 'Je suis arrivé dix minutes plus tôt que lui.'],
   ['哥哥比我多吃了两个饺子。', 'Mon grand frère a mangé deux raviolis de plus que moi.']],
  ['今天我比你＿来了半个小时。', ['晚', '很晚', '更晚'], 'Aujourd’hui, je suis arrivé une demi-heure plus tard que toi.'])

g(78, 'Quelqu’un ou quelque chose apparaît',
  'Lieu + verbe + direction ou résultat (+ 了) + quantité + personne ou chose : quelqu’un ou quelque chose apparaît à cet endroit. Ce qui apparaît est nouveau, donc on dit 一个, 两个, jamais 这个.',
  [['前面开过来一辆出租车。', 'Un taxi arrive devant nous.'],
   ['我们班来了一个新同学。', 'Un nouvel élève est arrivé dans notre classe.']],
  ['教室里走进来＿学生。', ['两个', '这两个', '那两个'], 'Deux élèves entrent dans la classe.'])

g(79, 'Quelqu’un ou quelque chose disparaît',
  'Lieu + verbe + résultat + 了 + quantité + personne ou chose : quelqu’un ou quelque chose quitte cet endroit.',
  [['树上飞走了一只鸟。', 'Un oiseau s’est envolé de l’arbre.'],
   ['我们班走了两个同学。', 'Deux élèves ont quitté notre classe.']],
  ['我们公司＿了三个人。', ['走', '走着', '在'], 'Trois personnes ont quitté notre entreprise.'])

g(80, '是……的 pour insister sur un avis',
  '是 + avis + 的 renforce ce qu’on pense : on affirme avec conviction.',
  [['这个问题是很简单的。', 'Cette question est vraiment très simple.'],
   ['学好汉语是不难的。', 'Bien apprendre le chinois, ce n’est vraiment pas difficile.']],
  ['多听多说对学汉语是很有帮助＿。', ['的', '了', '吗'], 'Écouter et parler beaucoup, ça aide vraiment à apprendre le chinois.'])

g(81, 'Le verbe répété',
  'Quand un verbe a un objet et un complément de manière (avec 得), on répète le verbe : verbe + objet + verbe + 得 + complément (唱歌唱得很好). Pour une durée, on peut aussi répéter le verbe : 打篮球打了两个小时.',
  [['他打篮球打了两个小时。', 'Il a joué au basket pendant deux heures.'],
   ['你今天上课上得怎么样？', 'Comment s’est passé ton cours aujourd’hui ?']],
  ['他唱歌唱＿很好听。', ['得', '了', '过'], 'Il chante très bien.'])

// Phrases complexes
g(82, '先……再 ou 然后 : d’abord, ensuite',
  '先 annonce la première action, 再 ou 然后 la suivante.',
  [['我们先吃饭，然后去看电影。', 'On mange d’abord, ensuite on va voir un film.'],
   ['你先写作业，再玩手机。', 'Fais d’abord tes devoirs, ensuite tu joueras sur ton téléphone.']],
  ['我先去银行，＿去超市。', ['再', '又', '才'], 'Je vais d’abord à la banque, ensuite au supermarché.'])

g(83, '或者……或者…… : soit… soit…',
  '或者A，或者B veut dire « soit A, soit B ».',
  [['周末我或者看书，或者去公园。', 'Le week-end, soit je lis, soit je vais au parc.'],
   ['你或者今天来，或者明天来，都可以。', 'Tu peux venir soit aujourd’hui, soit demain.']],
  ['晚饭我们或者吃饺子，＿吃面条。', ['或者', '还是', '和'], 'Au dîner, on mange soit des raviolis, soit des nouilles.'])

g(84, '一会儿……一会儿…… : tantôt… tantôt…',
  '一会儿A，一会儿B : deux choses qui alternent vite, « tantôt A, tantôt B ».',
  [['天气一会儿冷，一会儿热。', 'Il fait tantôt froid, tantôt chaud.'],
   ['他一会儿看书，一会儿看电视。', 'Tantôt il lit, tantôt il regarde la télé.']],
  ['孩子一会儿哭，＿笑。', ['一会儿', '一边', '一起'], 'L’enfant pleure, puis rit, puis pleure encore.'])

g(85, '又……又…… : à la fois',
  '又A又B veut dire « à la fois A et B ». A et B sont des adjectifs ou des verbes.',
  [['这个苹果又大又甜。', 'Cette pomme est à la fois grosse et sucrée.'],
   ['她又聪明又努力。', 'Elle est à la fois intelligente et travailleuse.']],
  ['这家饭馆的菜又便宜＿好吃。', ['又', '也', '和'], 'Les plats de ce restaurant sont à la fois bon marché et délicieux.'])

g(86, '一边……一边…… : deux actions à la fois',
  '一边A，一边B relie deux actions faites en même temps par la même personne. Le sujet se place avant le premier 一边 ; après chaque 一边 vient un verbe avec son objet.',
  [['他一边工作，一边学习汉语。', 'Il apprend le chinois tout en travaillant.'],
   ['我们一边走，一边聊天。', 'Nous discutons en marchant.']],
  ['她＿做饭，一边听音乐。', ['一边', '又', '一起'], 'Elle écoute de la musique en faisant la cuisine.'])

g(87, '不但……而且…… : non seulement… mais aussi',
  '不但A，而且B veut dire « non seulement A, mais aussi B ». B va plus loin que A. Avec un seul sujet, 不但 vient après lui (他不但会说汉语) ; avec deux sujets différents, 不但 vient avant le premier (不但我喜欢，而且我妈妈也喜欢).',
  [['他不但会说汉语，而且说得很好。', 'Non seulement il parle chinois, mais il le parle très bien.'],
   ['不但我喜欢，而且我妈妈也喜欢。', 'Non seulement j’aime ça, mais ma mère aussi.']],
  ['这个房子不但很大，＿很便宜。', ['而且', '但是', '所以'], 'Cette maison est non seulement grande, mais aussi bon marché.'])

g(88, '虽然……可是…… : bien que',
  '虽然A，可是B veut dire « bien que A, B ». En chinois, on met souvent les deux mots, alors qu’en français on n’en met qu’un.',
  [['虽然下雨了，可是他还是来了。', 'Bien qu’il pleuve, il est quand même venu.'],
   ['房间虽然不大，可是很干净。', 'Bien que la chambre ne soit pas grande, elle est très propre.']],
  ['虽然汉语很难，＿我很喜欢。', ['可是', '所以', '而且'], 'Bien que le chinois soit difficile, je l’aime beaucoup.'])

g(89, '如果……就…… : si… alors',
  '如果A，就B veut dire « si A, alors B ». 就 se place devant le verbe de la seconde partie, après le sujet.',
  [['如果明天不下雨，我们就去爬山。', 'S’il ne pleut pas demain, on ira en montagne.'],
   ['如果你有问题，就问我。', 'Si tu as une question, demande-moi.']],
  ['如果你累了，＿休息一下吧。', ['就', '才', '都'], 'Si tu es fatigué, repose-toi un peu.'])

g(90, '……的话，就…… : si… alors',
  'A的话，就B veut dire « si A, alors B ». 的话 se place à la fin de la condition.',
  [['你喜欢的话，就送给你。', 'Si ça te plaît, je te l’offre.'],
   ['有时间的话，就来我家玩。', 'Si tu as le temps, viens chez moi.']],
  ['你不舒服的话，＿去看医生。', ['就', '才', '都'], 'Si tu ne te sens pas bien, va voir le médecin.'])

g(91, '只有……才…… : seulement si',
  '只有A，才B : A est la seule condition pour B. « Ce n’est qu’en faisant A que B ».',
  [['只有多练习，才能说好汉语。', 'Ce n’est qu’en pratiquant beaucoup qu’on parle bien chinois.'],
   ['只有你去，他才会来。', 'Il ne viendra que si tu y vas.']],
  ['只有努力学习，＿能考好。', ['才', '就', '都'], 'Ce n’est qu’en travaillant dur qu’on réussit l’examen.'])

g(92, '只要……就…… : du moment que',
  '只要A，就B : A suffit pour que B arrive. « Du moment que A, B ».',
  [['只要你想学，就一定能学会。', 'Du moment que tu veux apprendre, tu y arriveras.'],
   ['只要不下雨，我们就去。', 'Du moment qu’il ne pleut pas, on y va.']],
  ['只要你每天练习，＿能写好汉字。', ['就', '才', '也'], 'Du moment que tu t’entraînes tous les jours, tu sauras bien écrire les caractères.'])

g(93, '为了…… : pour, afin de',
  '为了A，B : on fait B dans le but de A. En général, la partie avec 为了 vient en premier (sinon on dit 是为了 : 我来中国是为了学汉语).',
  [['为了早点儿到，我们坐出租车去。', 'Pour arriver plus tôt, nous y allons en taxi.'],
   ['为了学好汉语，她来到了中国。', 'Pour bien apprendre le chinois, elle est venue en Chine.']],
  ['＿不迟到，我每天六点起床。', ['为了', '因为', '所以'], 'Pour ne pas être en retard, je me lève à six heures tous les jours.'])

g(94, 'Verbe + 了 + verbe : dès que',
  'Verbe 1 + 了 + objet, puis (就) verbe 2 : la seconde action suit juste après la première. 下了课就去, y aller dès la fin du cours.',
  [['我下了课就去找你。', 'Je viens te voir dès la fin du cours.'],
   ['他吃了药就睡了。', 'Dès qu’il a pris son médicament, il s’est couché.']],
  ['我吃＿饭就去学校。', ['了', '着', '得'], 'Dès que j’ai mangé, je vais à l’école.'])

// Nombres
g(95, '大概 : environ',
  '大概 devant un nombre veut dire « environ, à peu près ».',
  [['从这儿到学校大概要二十分钟。', 'D’ici à l’école, il faut environ vingt minutes.'],
   ['这件衣服大概三百块。', 'Ce vêtement coûte environ trois cents yuans.']],
  ['我们班＿有三十个学生。', ['大概', '必须', '马上'], 'Notre classe compte environ trente élèves.'])

g(96, 'Deux nombres qui se suivent : environ',
  'Deux nombres qui se suivent donnent une quantité approximative : 七八个 (sept ou huit), 十五六岁 (quinze ou seize ans).',
  [['教室里有七八个学生。', 'Il y a sept ou huit élèves dans la classe.'],
   ['她看起来十五六岁。', 'Elle a l’air d’avoir quinze ou seize ans.']],
  ['从我家到学校，走路要十五＿分钟。', ['六', '七', '多'], 'De chez moi à l’école, il faut quinze ou seize minutes à pied.'])

/** Les 244 points : niveaux 1 et 2 (Pékin), puis niveau 3 (Chengdu). */
export const GRAMMAIRE: PointGrammaire[] = [...POINTS_12, ...POINTS]
export const POINT_BY_N: Record<number, PointGrammaire> = Object.fromEntries(GRAMMAIRE.map((p) => [p.n, p]))
