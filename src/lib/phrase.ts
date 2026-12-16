// Pinyin d'une phrase entière : calculé par pinyin-pro, corrigé par le pinyin vérifié de nos fiches.
import { customPinyin, pinyin } from 'pinyin-pro'
import { WORDS } from '../data/hsk3'

const AUTRES = {
  饺子: 'jiǎo zi', 位子: 'wèi zi', 意思: 'yì si', 谢谢: 'xiè xie', 看看: 'kàn kan', 觉得: 'jué de', 试试: 'shì shi', 照了相: 'zhào le xiàng',
  时候: 'shí hou', 东西: 'dōng xi', 春节: 'Chūn jié', 法国: 'Fǎ guó', 园子: 'yuán zi', 多重: 'duō zhòng', 朋友: 'péng you', 多少: 'duō shao', 哪个: 'nǎ ge', 洗个澡: 'xǐ ge zǎo',
  一个一个: 'yí gè yí gè', 一句一句: 'yí jù yí jù', 一步一步: 'yí bù yí bù',
  中国: 'Zhōng guó', 中文: 'Zhōng wén', 汉语: 'Hàn yǔ', 汉字: 'Hàn zì', 法语: 'Fǎ yǔ', 英语: 'Yīng yǔ', 北京: 'Běi jīng', 上海: 'Shàng hǎi',
  成都: 'Chéng dū', 小李: 'Xiǎo Lǐ', 小王: 'Xiǎo Wáng', 小明: 'Xiǎo Míng', 小红: 'Xiǎo Hóng', 星期一: 'xīng qī yī', 说说: 'shuō shuo', 问问: 'wèn wen', 找找: 'zhǎo zhao', 小高: 'Xiǎo Gāo', 高老师: 'Gāo lǎo shī', 姓高: 'xìng Gāo', 高小红: 'Gāo Xiǎo Hóng', 有空: 'yǒu kòng', 谁: 'shéi', 老王: 'Lǎo Wáng', 老李: 'Lǎo Lǐ', 老张: 'Lǎo Zhāng',
}
customPinyin({ ...Object.fromEntries(WORDS.filter((w) => w.hanzi.length > 1).map((w) => [w.hanzi, w.syl.join(' ')])), ...AUTRES })

/** Lecture des caractères à plusieurs prononciations, d'après ce qui les entoure. Rien si pinyin-pro suffit. */
function lecture(zh: string, i: number): string | undefined {
  const avant = zh.slice(0, i)
  const apres = zh.slice(i + 1)
  switch (zh[i]) {
    case '得':
      if (/[觉记认懂值]$/.test(avant) || /^[到分]/.test(apres)) return
      if (/^[了第]/.test(apres)) return 'dé'
      return /([我你他她您们]|今天|明天|也|都|就)$/.test(avant) ? 'děi' : 'de'
    case '地':
      return !/^[图方铁点上]/.test(apres) && /(一.+一.+|(.)\2|认真|高兴)$/.test(avant) ? 'de' : undefined
    case '还':
      return /^(给|你|我|书|钱|了)/.test(apres) && !/^(了解)/.test(apres) ? 'huán' : undefined
    case '长':
      return /^(得|大|高)/.test(apres) ? 'zhǎng' : undefined
    case '只':
      if (/^[有是能要想好]/.test(apres)) return 'zhǐ'
      return /([一二两三四五六七八九十几这那每])$/.test(avant) ? 'zhī' : 'zhǐ'
    case '干':
      return /^净/.test(apres) ? undefined : 'gàn'
    case '教':
      return /^[室师育练]/.test(apres) ? undefined : 'jiāo'
    case '觉':
      // 睡觉 coupé (睡了一个小时的觉) : jiào ; 觉得 : jué
      return /[的个一]$/.test(avant) && !/^得/.test(apres) ? 'jiào' : undefined
    case '种':
      return 'zhǒng'
    case '更':
      return 'gèng'
    case '没':
      return 'méi'
    case '过':
      // Après un verbe, l'expérience passée (去过, 吃过) se lit sans ton ; 过来, 过河 gardent guò.
      return /[看去吃见喝坐来养诉骑找学听用做住玩写读买试说问到]$/.test(avant) && !/^([来去河年节日]|马路)/.test(apres) ? 'guo' : undefined
  }
}

const PUNCT: Record<string, string> = { '，': ',', '。': '.', '！': ' !', '？': ' ?', '、': ',', '：': ' :', '；': ' ;' }

/** « 你好！ » → « Nǐ hǎo ! », syllabe par syllabe, en fusionnant l'erhua (哪儿 → nǎr, pas nǎ ér). */
export function phrasePinyin(zh: string, majuscules = true): string {
  const parts: string[] = []
  const all = pinyin(zh, { type: 'all' })
  for (let i = 0; i < all.length; i++) {
    const t = all[i]
    const prev = parts.length - 1
    if (t.origin === '儿' && prev >= 0 && /[哪这那点会玩边块条孩]/.test(all[i - 1]?.origin ?? '')) {
      parts[prev] += 'r'
    } else parts.push(lecture(zh, i) ?? (t.isZh ? t.pinyin : t.origin))
  }
  const s = parts
    .join(' ')
    .replace(/\s*([，。！？、：；])\s*/g, (_, p: string) => PUNCT[p] + ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!majuscules) return s
  return s.replace(/([.!?]\s+)(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase()).replace(/^./, (c) => c.toUpperCase())
}

// Un petit mot de grammaire cité seul se lit le plus souvent sans ton (了 le, 过 guo…).
const SEUL: Record<string, string> = { 了: 'le', 地: 'de', 得: 'de', 着: 'zhe', 过: 'guo', 子: 'zi' }

/**
 * Un texte français coupé en morceaux : le chinois qu'il cite, avec son pinyin, et le reste.
 * Une autre lecture s'écrit entre accolades juste après le chinois : 得{děi}, 过{guò}.
 */
export function morceauxChinois(texte: string): { txt: string; py?: string }[] {
  return texte
    .split(/(\p{Script=Han}(?:[\p{Script=Han}，、]*\p{Script=Han})?(?:\{[^}]*\})?)/u)
    .filter(Boolean)
    .map((m) => {
      const [, txt, lu] = /^(\p{Script=Han}.*?)(?:\{([^}]*)\})?$/u.exec(m) ?? []
      if (!txt) return { txt: m }
      return { txt, py: lu ?? SEUL[txt] ?? phrasePinyin(txt, false) }
    })
}
