// Sons enregistrés à l'avance avec une voix Azure (script : scripts/voix.mjs).
// Un fichier par texte dans public/audio, nommé d'après la voix et le texte :
// changer de voix ou de texte change le nom, et le script refait le son.
import { GRAMMAIRE, TROU } from '../data/grammaire'
import { WORDS } from '../data/hsk3'
import { ARRETS, DEMO } from '../data/metro'

/** Voix Azure des sons : la première pour tout, la seconde pour la réponse dans les dialogues. */
export const VOIX = 'zh-CN-XiaoxiaoNeural'
export const VOIX_2 = 'zh-CN-XiaochenNeural'

/** Un texte à lire, avec sa voix. */
export type Son = { texte: string; voix: string }

/** Voix de la réplique n° i d'un dialogue : les deux personnes alternent. */
export const voixReplique = (i: number) => (i % 2 ? VOIX_2 : VOIX)

/** Phrase du bouton « Tester la voix » dans Réglages. */
export const PHRASE_ESSAI = '你好，我们一起学习中文吧！'

/** Cache du navigateur où sont gardés les sons, pour le hors ligne. */
export const CACHE_AUDIO = 'xue-audio'

/** Tous les textes que l'app lit à voix haute, chacun avec sa voix. */
export function sonsAudio(): Son[] {
  const avecVoix = (voix: string) => (texte: string) => ({ texte: texte.trim(), voix })
  const sons = [
    ...[PHRASE_ESSAI, ...WORDS.flatMap((w) => [w.tts ?? w.hanzi, w.ex])].map(avecVoix(VOIX)),
    ...[...ARRETS, DEMO].flatMap((a) => a.dialogue.map((r, i) => avecVoix(voixReplique(i))(r.zh))),
    ...GRAMMAIRE.flatMap((p) => [...p.exemples.map((e) => e.zh), p.exercice.phrase.replace(TROU, p.exercice.choix[0])]).map(avecVoix(VOIX)),
  ].filter((s) => s.texte)
  const vus = new Set<string>()
  return sons.filter((s) => !vus.has(s.voix + '|' + s.texte) && vus.add(s.voix + '|' + s.texte))
}

// Empreinte de 53 bits (cyrb53), assez pour quelques milliers de textes sans collision (testé).
function empreinte(s: string): string {
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 2654435761)
    h2 = Math.imul(h2 ^ c, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)
}

/** Nom du fichier son d'un texte dit par une voix, dans public/audio. */
export function fichierAudio(texte: string, voix = VOIX): string {
  return `${empreinte(voix + '|' + texte.trim())}.mp3`
}
