import { describe, expect, it } from 'vitest'
import { phrasePinyin } from '../lib/phrase'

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
  ])('%s', (zh, py) => expect(phrasePinyin(zh)).toBe(py))
})
