import { afterEach, describe, expect, it, vi } from 'vitest'
import { judgePhrase } from '../lib/speech'

describe('oral : réplique dite à voix haute', () => {
  const statut = (entendu: string[]) => judgePhrase(entendu, '我是小明。').status
  it('accepte la phrase, même écrite avec un caractère homophone', () => {
    expect(statut(['我是小明'])).toBe('correct')
    expect(statut(['我是小名'])).toBe('correct')
    expect(statut(['我是小明。'])).toBe('correct')
  })
  it('dit « presque » quand un ton ou une syllabe manque', () => {
    expect(statut(['我四小明'])).toBe('tone')
    expect(statut(['是小明'])).toBe('tone')
  })
  it('refuse une autre phrase, et repère le silence', () => {
    expect(statut(['今天天气'])).toBe('wrong')
    expect(statut([])).toBe('silence')
  })
  it('garde la meilleure des transcriptions proposées', () => {
    expect(judgePhrase(['今天', '我是小明'], '我是小明。')).toMatchObject({ status: 'correct', heard: '我是小明' })
  })
})

// Reconnaissance vocale imitée : `script` dit quoi renvoyer, et quand
type Faux = { onresult: ((e: unknown) => void) | null; onend: (() => void) | null; onerror: ((e: unknown) => void) | null }
function installer(script: (r: Faux) => void) {
  class SR {
    lang = ''
    interimResults = false
    maxAlternatives = 1
    continuous = false
    onresult = null
    onend = null
    onerror = null
    start() {
      script(this as unknown as Faux)
    }
    stop() {}
    abort() {}
  }
  vi.stubGlobal('window', { webkitSpeechRecognition: SR, addEventListener() {}, removeEventListener() {} })
}
const resultat = (texte: string, isFinal = false) => ({ results: [Object.assign([{ transcript: texte }], { isFinal })] })

describe('oral : écoute (Safari sur iPhone)', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })
  const charger = async () => {
    vi.resetModules()
    return import('../lib/speech')
  }

  it('juge sur les résultats provisoires quand aucun résultat final ne vient', async () => {
    vi.useFakeTimers()
    installer((r) => setTimeout(() => r.onresult?.(resultat('他是小明')), 500))
    const { listen } = await charger()
    const l = listen()
    await vi.advanceTimersByTimeAsync(3000)
    expect(await l.result).toEqual(['他是小明'])
  })

  it('s’arrête seul au bout de quelques secondes, même sans rien entendre', async () => {
    vi.useFakeTimers()
    installer(() => {})
    const { listen } = await charger()
    const l = listen()
    await vi.advanceTimersByTimeAsync(10_000)
    expect(await l.result).toEqual([])
  })

  it('toucher le micro pendant l’écoute juge ce qui a déjà été entendu', async () => {
    vi.useFakeTimers()
    installer((r) => setTimeout(() => r.onresult?.(resultat('你好')), 200))
    const { listen } = await charger()
    const l = listen()
    await vi.advanceTimersByTimeAsync(300)
    l.stop()
    await vi.advanceTimersByTimeAsync(700)
    expect(await l.result).toEqual(['你好'])
  })

  it('après deux écoutes sans aucun résultat, passe à l’enregistrement', async () => {
    vi.useFakeTimers()
    installer((r) => setTimeout(() => r.onend?.(), 100))
    const { listen, canRecognize, MUETTE_APRES } = await charger()
    expect(canRecognize()).toBe(true)
    for (let i = 0; i < MUETTE_APRES; i++) {
      const l = listen()
      await vi.advanceTimersByTimeAsync(1000)
      expect(await l.result).toEqual([])
    }
    expect(canRecognize()).toBe(false)
  })

  it('un refus du micro remonte comme une erreur', async () => {
    installer((r) => r.onerror?.({ error: 'not-allowed' }))
    const { listen } = await charger()
    await expect(listen().result).rejects.toThrow('not-allowed')
  })
})
