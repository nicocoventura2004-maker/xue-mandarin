import { describe, expect, it } from 'vitest'
import { encoderWav, lireEvaluation, niveauCaractere, tonNeutreSeul, verdictOral } from '../lib/prononciation'

// Réponses d'Azure tirées d'un vrai essai (voix Azure qui lit la phrase)
const mot = (Word: string, note: number, ErrorType = 'None') => ({ Word, AccuracyScore: note, ErrorType, Syllables: ErrorType === 'Omission' ? undefined : [...Word].map((g) => ({ Grapheme: g, AccuracyScore: note })) })
const reponse = (mots: ReturnType<typeof mot>[], scores: { p: number; a: number; c: number }, Display = '') => ({
  RecognitionStatus: 'Success',
  NBest: [{ Display, PronScore: scores.p, AccuracyScore: scores.a, CompletenessScore: scores.c, Words: mots }],
})

describe('prononciation (Azure)', () => {
  it('bien dit : une note par caractère, tout en vert', () => {
    const e = lireEvaluation(reponse([mot('他', 100), mot('是', 92), mot('小', 100), mot('明', 100)], { p: 98, a: 97, c: 100 }, '他是小明。'), '他是小明。')!
    expect(e.entendu).toBe('他是小明')
    expect(e.caracteres.map((c) => c.zh).join('')).toBe('他是小明')
    expect(verdictOral(e)).toBe('bien')
    expect(e.caracteres.every((c) => niveauCaractere(c) === 'bon')).toBe(true)
  })

  it('une syllabe mal dite (是 dit « si ») : presque, et 是 en rouge', () => {
    const e = lireEvaluation(reponse([mot('他', 82), mot('是', 21, 'Mispronunciation'), mot('小', 100), mot('明', 100)], { p: 77, a: 76, c: 100 }), '他是小明。')!
    expect(verdictOral(e)).toBe('presque')
    expect(niveauCaractere(e.caracteres[1])).toBe('faible')
    expect(e.caracteres[1].erreur).toBe('mal dit')
  })

  it('mots composés : chaque caractère a sa note, les oubliés comptent zéro', () => {
    const e = lireEvaluation(reponse([mot('今天', 90), mot('天气', 0, 'Omission'), mot('很', 70), mot('啊', 50, 'Insertion')], { p: 50, a: 80, c: 60 }), '今天天气很好！')!
    expect(e.caracteres.map((c) => `${c.zh}${c.note}`).join(' ')).toBe('今90 天90 天0 气0 很70 好0')
    expect(e.caracteres.filter((c) => c.erreur === 'oublié').map((c) => c.zh).join('')).toBe('天气好')
    expect(verdictOral(e)).toBe('faux')
  })

  it('rien entendu : pas de note', () => {
    expect(lireEvaluation({ RecognitionStatus: 'InitialSilenceTimeout' }, '你好')).toBeNull()
    expect(lireEvaluation({ RecognitionStatus: 'NoMatch' }, '你好')).toBeNull()
    expect(lireEvaluation(reponse([mot('你', 0, 'Omission'), mot('好', 0, 'Omission')], { p: 0, a: 0, c: 0 }), '你好')).toBeNull()
  })

  it('petits mots seuls au ton neutre : jugés sur le mot reconnu', () => {
    expect(tonNeutreSeul(['ma'])).toBe(true)
    expect(tonNeutreSeul(['le'])).toBe(true)
    expect(tonNeutreSeul(['hǎo'])).toBe(false)
    expect(tonNeutreSeul(['péng', 'you'])).toBe(false)
  })

  it('WAV 16 kHz mono valide', () => {
    const wav = new DataView(encoderWav(new Float32Array([0, 1, -1, 0.5]), 16000))
    const texte = (o: number) => String.fromCharCode(...[0, 1, 2, 3].map((i) => wav.getUint8(o + i)))
    expect(texte(0) + texte(8) + texte(36)).toBe('RIFFWAVEdata')
    expect(wav.getUint32(24, true)).toBe(16000)
    expect(wav.getUint16(22, true)).toBe(1)
    expect(wav.byteLength).toBe(44 + 8)
    expect(wav.getInt16(46, true)).toBe(32767)
    expect(wav.getInt16(48, true)).toBe(-32767)
  })
})
