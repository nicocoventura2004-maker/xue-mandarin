import { describe, expect, it } from 'vitest'
import { morceauxChinois, phrasePinyin } from '../lib/phrase'

describe('pinyin d’une phrase', () => {
  it.each([
    ['明天把它还给我就行。', 'Míng tiān bǎ tā huán gěi wǒ jiù xíng.'],
    ['那个孩子长得真可爱！', 'Nà ge hái zi zhǎng de zhēn kě ài !'],
    ['我们得马上开始干。', 'Wǒ men děi mǎ shàng kāi shǐ gàn.'],
    ['他得了第一。', 'Tā dé le dì yī.'],
    ['你记得吗？', 'Nǐ jì de ma ?'],
    ['一个一个地查字典。', 'Yí gè yí gè de chá zì diǎn.'],
    ['有三只大熊猫，只有三只。', 'Yǒu sān zhī dà xióng māo, zhǐ yǒu sān zhī.'],
    ['我们现在在地图上。', 'Wǒ men xiàn zài zài dì tú shàng.'],
    ['她教我们，我们在教室。', 'Tā jiāo wǒ men, wǒ men zài jiào shì.'],
    ['没收到，这个箱子放在哪儿？', 'Méi shōu dào, zhè ge xiāng zi fàng zài nǎr ?'],
    ['我去过中国，没吃过饺子。', 'Wǒ qù guo Zhōng guó, méi chī guo jiǎo zi.'],
    ['他走过来了。', 'Tā zǒu guò lái le.'],
    ['他睡了一个小时的觉，觉得很好。', 'Tā shuì le yí gè xiǎo shí de jiào, jué de hěn hǎo.'],
  ])('%s', (zh, py) => expect(phrasePinyin(zh)).toBe(py))
})

describe('chinois cité dans une explication', () => {
  it('donne le pinyin de chaque mot cité, sans majuscule', () => {
    expect(morceauxChinois('我 : je. 他是学生.')).toEqual([{ txt: '我', py: 'wǒ' }, { txt: ' : je. ' }, { txt: '他是学生', py: 'tā shì xué shēng' }, { txt: '.' }])
  })
  it('lit sans ton un petit mot de grammaire cité seul', () => {
    expect(morceauxChinois('了 et 过').map((m) => m.py)).toEqual(['le', undefined, 'guo'])
  })
  it('prend la lecture écrite entre accolades', () => {
    expect(morceauxChinois('得{děi} : devoir')).toEqual([{ txt: '得', py: 'děi' }, { txt: ' : devoir' }])
  })
})
