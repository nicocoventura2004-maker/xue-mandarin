// Prononciation notée par Azure (évaluation de prononciation, chinois) : on enregistre la voix,
// on la convertit en WAV 16 kHz, et Azure rend une note par caractère.
// La clé Azure n'est jamais dans l'app : un laissez-passer de 10 minutes vient du script Google
// (ou de azure.env en local). Sans réseau ou sans laissez-passer, les cartes gardent l'ancien mode.
import { JETON_URL } from '../config'

// ——— Laissez-passer ———

let jeton: { valeur: string; region: string; jusqua: number } | null = null
// Laissez-passer refusé (script pas à jour, clé absente) : on ne redemande pas avant 10 minutes
let refuse = 0

async function laissezPasser(): Promise<{ valeur: string; region: string }> {
  if (jeton && Date.now() < jeton.jusqua) return jeton
  const r = await fetch(JETON_URL, { redirect: 'follow' })
  const j = (await r.json().catch(() => ({ ok: false, error: 'réponse illisible' }))) as { ok: boolean; jeton?: string; region?: string; error?: string }
  if (!j.ok || !j.jeton) {
    refuse = Date.now()
    throw new Error(j.error ?? 'laissez-passer refusé')
  }
  // Le script peut rendre un laissez-passer déjà vieux de 5 minutes : on le garde 4 minutes
  jeton = { valeur: j.jeton, region: j.region || 'francecentral', jusqua: Date.now() + 4 * 60_000 }
  return jeton
}

/** Notation possible : adresse du laissez-passer, réseau, micro et son. */
export function peutNoter(): boolean {
  if (!JETON_URL || typeof window === 'undefined' || Date.now() - refuse < 10 * 60_000) return false
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false
  return !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined' && !!contexteAudio()
}

function contexteAudio(): typeof AudioContext | undefined {
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
}

// ——— Enregistrement, qui s'arrête seul après la phrase ———

export type Prise = { blob: Blob; url: string }
export type Enregistrement = { stop(): void; fini: Promise<Prise | null> }

const SILENCE_FIN = 1200 // ms de silence après la voix
const DUREE_MAX = 10_000
const ATTENTE_MAX = 7000 // sans aucune voix

const PRET_APRES = 200 // ms d'enregistrement avant « Parle ! » : le temps de mesurer le bruit de fond

/**
 * Démarre l'enregistrement. À appeler dans le toucher : sur iPhone, le son doit naître d'un geste.
 * L'iPhone met près d'une seconde à ouvrir le micro : `pret` est appelé quand l'enregistrement tourne
 * vraiment, pour dire « Parle ! » à ce moment-là et ne pas couper les premiers mots.
 * `fini` donne la prise quand on touche le micro, après un silence qui suit la voix, ou au bout de 10 s.
 */
export function enregistrer(pret?: () => void): Enregistrement {
  const Ctx = contexteAudio()!
  const ctx = new Ctx()
  void ctx.resume()
  // Avant que le micro soit prêt, toucher pour arrêter est noté et appliqué dès qu'il l'est
  let demande = false
  let arreter = () => {
    demande = true
  }
  const fini = (async (): Promise<Prise | null> => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const rec = new MediaRecorder(stream)
    const morceaux: Blob[] = []
    rec.ondataavailable = (e) => e.data.size && morceaux.push(e.data)
    const termine = new Promise<Prise | null>((resolve) => {
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        void ctx.close()
        if (!morceaux.length) return resolve(null)
        const blob = new Blob(morceaux, { type: rec.mimeType || morceaux[0].type })
        resolve({ blob, url: URL.createObjectURL(blob) })
      }
    })
    // Niveau du micro, pour s'arrêter seul quand la phrase est finie
    const analyse = ctx.createAnalyser()
    analyse.fftSize = 1024
    ctx.createMediaStreamSource(stream).connect(analyse)
    const buf = new Float32Array(analyse.fftSize)
    let debut = Date.now()
    let annonce = false
    let fond = Infinity
    let voix = 0 // dernier moment avec de la voix
    const minuteur = setInterval(() => {
      analyse.getFloatTimeDomainData(buf)
      let s = 0
      for (const x of buf) s += x * x
      const niveau = Math.sqrt(s / buf.length)
      const t = Date.now() - debut
      if (t < PRET_APRES) fond = Math.min(fond, niveau)
      else if (!annonce) {
        annonce = true
        pret?.()
      }
      // Seuil de voix : trois fois le bruit de fond, borné (si on parle trop tôt, le fond est faussé)
      if (niveau > Math.max(0.02, Math.min(0.05, (fond === Infinity ? 0 : fond) * 3))) voix = t
      if ((voix && t - voix > SILENCE_FIN) || t > DUREE_MAX || (!voix && t > ATTENTE_MAX)) arreter()
    }, 100)
    let fait = false
    arreter = () => {
      if (fait) return
      fait = true
      clearInterval(minuteur)
      try {
        rec.stop()
      } catch {
        stream.getTracks().forEach((t) => t.stop())
      }
    }
    rec.start()
    debut = Date.now()
    if (demande) arreter()
    return termine
  })()
  fini.catch(() => void ctx.close())
  return { stop: () => arreter(), fini }
}

// ——— Conversion en WAV 16 kHz mono, le format qu'Azure lit à coup sûr ———

export function encoderWav(echantillons: Float32Array, frequence: number): ArrayBuffer {
  const out = new ArrayBuffer(44 + echantillons.length * 2)
  const v = new DataView(out)
  const ecrire = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  ecrire(0, 'RIFF')
  v.setUint32(4, 36 + echantillons.length * 2, true)
  ecrire(8, 'WAVE')
  ecrire(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true) // PCM
  v.setUint16(22, 1, true) // mono
  v.setUint32(24, frequence, true)
  v.setUint32(28, frequence * 2, true)
  v.setUint16(32, 2, true)
  v.setUint16(34, 16, true)
  ecrire(36, 'data')
  v.setUint32(40, echantillons.length * 2, true)
  echantillons.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 0x7fff, true))
  return out
}

async function versWav(blob: Blob): Promise<ArrayBuffer> {
  const Ctx = contexteAudio()!
  const ctx = new Ctx()
  try {
    const donnees = await blob.arrayBuffer()
    const son = await new Promise<AudioBuffer>((ok, ko) => ctx.decodeAudioData(donnees, ok, ko))
    const Hors = window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext
    const hors = new Hors(1, Math.max(1, Math.ceil(son.duration * 16000)), 16000)
    const src = hors.createBufferSource()
    src.buffer = son
    src.connect(hors.destination)
    src.start()
    const rendu = await hors.startRendering()
    return encoderWav(rendu.getChannelData(0), 16000)
  } finally {
    void ctx.close()
  }
}

// ——— Notation ———

export type NoteCaractere = { zh: string; note: number; erreur: 'aucune' | 'mal dit' | 'oublié' }
export type Evaluation = {
  entendu: string
  note: number // note globale sur 100
  precision: number
  complet: number
  caracteres: NoteCaractere[]
}

const HAN = /\p{Script=Han}/u

type ReponseAzure = {
  RecognitionStatus?: string
  NBest?: {
    Display?: string
    AccuracyScore?: number
    CompletenessScore?: number
    PronScore?: number
    Words?: { Word: string; AccuracyScore?: number; ErrorType?: string; Syllables?: { Grapheme?: string; AccuracyScore?: number }[] }[]
  }[]
}

/** Lit la réponse d'Azure. null : rien entendu. Les notes sont rangées sous chaque caractère chinois de la phrase attendue. */
export function lireEvaluation(j: ReponseAzure, attendu: string): Evaluation | null {
  const n = j.NBest?.[0]
  if (j.RecognitionStatus !== 'Success' || !n) return null
  const notes: NoteCaractere[] = []
  for (const w of n.Words ?? []) {
    if (w.ErrorType === 'Insertion') continue
    const erreur = w.ErrorType === 'Omission' ? 'oublié' : w.ErrorType === 'Mispronunciation' ? 'mal dit' : 'aucune'
    const chars = [...w.Word].filter((c) => HAN.test(c))
    chars.forEach((zh, i) => {
      const syl = w.Syllables?.find((s) => s.Grapheme === zh) ?? w.Syllables?.[i]
      const note = erreur === 'oublié' ? 0 : Math.round(syl?.AccuracyScore ?? w.AccuracyScore ?? 0)
      notes.push({ zh, note, erreur: erreur === 'aucune' && note < 60 ? 'mal dit' : erreur })
    })
  }
  if (!notes.length || notes.every((c) => c.erreur === 'oublié')) return null
  // Une note par caractère de la phrase attendue, dans l'ordre
  const caracteres: NoteCaractere[] = []
  let k = 0
  for (const zh of [...attendu].filter((c) => HAN.test(c))) {
    const i = notes.findIndex((c, idx) => idx >= k && c.zh === zh)
    if (i < 0) caracteres.push({ zh, note: 0, erreur: 'oublié' })
    else {
      caracteres.push(notes[i])
      k = i + 1
    }
  }
  return {
    entendu: (n.Display ?? '').replace(/[。，！？、,.!?\s]/g, ''),
    note: Math.round(n.PronScore ?? 0),
    precision: Math.round(n.AccuracyScore ?? 0),
    complet: Math.round(n.CompletenessScore ?? 0),
    caracteres,
  }
}

export type VerdictOral = 'bien' | 'presque' | 'faux'

/** Bien dit : précis, complet, aucun caractère raté. Presque : plus de la moitié. */
export function verdictOral(e: Evaluation): VerdictOral {
  if (e.precision >= 80 && e.complet >= 80 && e.caracteres.every((c) => c.note >= 60)) return 'bien'
  if (e.note >= 55) return 'presque'
  return 'faux'
}

/**
 * Petit mot seul au ton neutre (吗, 呢, 了, 着…) : Azure le note mal, même dit par la voix modèle
 * (essai du 17 décembre : 吗 3/100, 呢 7/100). On juge alors sur le mot reconnu.
 */
export function tonNeutreSeul(syl: string[]): boolean {
  return syl.length === 1 && !/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(syl[0])
}

/** Couleur d'un caractère : vert, orange, rouge. */
export function niveauCaractere(c: NoteCaractere): 'bon' | 'moyen' | 'faible' {
  return c.erreur === 'oublié' || c.note < 60 ? 'faible' : c.note < 85 ? 'moyen' : 'bon'
}

/** Envoie la prise à Azure avec la phrase attendue. null : rien entendu. Lance une erreur sans réseau. */
export async function evaluer(prise: Prise, attendu: string): Promise<Evaluation | null> {
  // Prise illisible (touché deux fois très vite) : comme si rien n'avait été dit, Azure reste utilisable
  const wav = await versWav(prise.blob).catch(() => null)
  if (!wav || wav.byteLength < 44 + 16000 * 2 * 0.3) return null
  const pass = await laissezPasser()
  const reglages = { ReferenceText: attendu, GradingSystem: 'HundredMark', Granularity: 'Phoneme', Dimension: 'Comprehensive', EnableMiscue: true }
  const entete = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(reglages))))
  const r = await fetch(`https://${pass.region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=zh-CN&format=detailed`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${pass.valeur}`,
      'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000',
      'Pronunciation-Assessment': entete,
      Accept: 'application/json',
    },
    body: wav,
  })
  if (r.status === 401) jeton = null
  if (!r.ok) throw new Error(`Azure : ${r.status}`)
  return lireEvaluation((await r.json()) as ReponseAzure, attendu)
}
