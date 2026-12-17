// Audio : voix modèle (sons enregistrés, sinon voix du téléphone), reconnaissance vocale et enregistrement.
import { pinyin } from 'pinyin-pro'
import { CACHE_AUDIO, fichierAudio, sonsAudio, VOIX, type Son } from './audio'
import { addFeedback } from './feedback'
import { stripTones } from './pinyin'
import { getState } from './store'

// ——— Sons enregistrés ———

let connus: Set<string> | null = null
const estConnu = (texte: string, voix: string) => (connus ??= new Set(sonsAudio().map((s) => fichierAudio(s.texte, s.voix)))).has(fichierAudio(texte, voix))
const urlAudio = (texte: string, voix: string) => `${import.meta.env.BASE_URL}audio/${fichierAudio(texte, voix)}`

// Un seul lecteur pour toute l'app : sur iPhone, une fois débloqué par un toucher, il peut jouer seul ensuite.
let lecteur: HTMLAudioElement | null = null
let urlEnCours: string | null = null
// Chaque lecture prend un numéro : une lecture plus récente, ou stopSpeaking, interrompt les précédentes.
let jeton = 0

function getLecteur() {
  if (!lecteur && typeof Audio !== 'undefined') lecteur = new Audio()
  return lecteur
}

// Son vide de 50 ms, joué au premier toucher pour débloquer le lecteur (exigence de Safari sur iPhone).
function silence(): string {
  const n = 400
  const v = new DataView(new ArrayBuffer(44 + n))
  const ecrire = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  ecrire(0, 'RIFF'); v.setUint32(4, 36 + n, true); ecrire(8, 'WAVEfmt '); v.setUint32(16, 16, true)
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true)
  v.setUint16(32, 1, true); v.setUint16(34, 8, true); ecrire(36, 'data'); v.setUint32(40, n, true)
  for (let i = 0; i < n; i++) v.setUint8(44 + i, 128)
  return URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }))
}

if (typeof window !== 'undefined') {
  const debloquer = () => {
    const l = getLecteur()
    if (!l || l.src) return
    l.src = silence()
    l.play().catch(() => {})
  }
  window.addEventListener('pointerdown', debloquer, { once: true, capture: true })
}

// Termine la lecture en cours (la promesse de speak se résout).
let finEnCours: ((ok: boolean) => void) | null = null
function arreterEnregistre() {
  finEnCours?.(true)
  lecteur?.pause()
}

/**
 * Le son d'un texte, depuis le cache s'il y est, sinon depuis le réseau (et il est gardé).
 * « absent » : le serveur n'a pas ce son ; null : pas de réseau ou autre souci passager.
 */
async function sonDe(texte: string, voix: string): Promise<Blob | 'absent' | null> {
  const url = urlAudio(texte, voix)
  try {
    const cache = 'caches' in window ? await caches.open(CACHE_AUDIO) : null
    const garde = await cache?.match(url)
    if (garde) return await garde.blob()
    const r = await fetch(url)
    // Un fichier absent donne une erreur 404, ou la page de l'app en mode dev.
    if (r.status === 404 || (r.ok && !(r.headers.get('content-type') ?? '').includes('audio'))) return 'absent'
    if (!r.ok) return null
    await cache?.put(url, r.clone())
    return await r.blob()
  } catch {
    return null
  }
}

// Texte lu avec la voix du téléphone faute de son Azure : noté une fois en feedback,
// pour fabriquer le son (npm run voix) à la prochaine mise à jour.
const CLE_MANQUANTS = 'xue:sons-manquants'
function noterSonManquant(texte: string, voix: string) {
  try {
    const notes: string[] = JSON.parse(localStorage.getItem(CLE_MANQUANTS) ?? '[]')
    const id = fichierAudio(texte, voix)
    if (notes.includes(id)) return
    localStorage.setItem(CLE_MANQUANTS, JSON.stringify([...notes, id].slice(-200)))
    addFeedback('bug', `Son manquant, lu avec la voix du téléphone : « ${texte.trim()} » (voix ${voix}). À faire avec npm run voix.`)
  } catch {
    /* stockage indisponible : tant pis pour la note */
  }
}

// Les sons Azure finissent par 0,55 s de blanc au moins (mesuré), et commencent par environ 0,18 s. Dans un dialogue, on coupe ce blanc
// pour que la réplique suivante arrive aussitôt, comme dans une vraie conversation.
const BLANC_FIN = 0.5
const PAUSE_REPLIQUES = 0

/** Joue le son enregistré ; renvoie false s'il n'existe pas ou ne peut pas être lu. */
async function jouerEnregistre(texte: string, voix: string, n: number, rate: number, coupeFin = 0): Promise<boolean> {
  const l = getLecteur()
  if (!l) return false
  if (!estConnu(texte, voix)) {
    noterSonManquant(texte, voix)
    return false
  }
  const son = await sonDe(texte, voix)
  if (son === 'absent') noterSonManquant(texte, voix)
  if (!son || son === 'absent') return false
  if (n !== jeton) return true
  if (urlEnCours) URL.revokeObjectURL(urlEnCours)
  urlEnCours = URL.createObjectURL(son)
  return new Promise((resolve) => {
    let suivi: ReturnType<typeof setInterval> | undefined
    const fin = (ok: boolean) => {
      if (finEnCours !== fin) return
      finEnCours = null
      clearInterval(suivi)
      l.onended = l.onerror = null
      resolve(ok)
    }
    finEnCours = fin
    l.onended = () => fin(true)
    // Fin du son sans son blanc : on passe à la suite dès que la voix s'arrête.
    if (coupeFin)
      suivi = setInterval(() => {
        if (l.duration > coupeFin && !l.paused && l.duration - l.currentTime <= coupeFin) fin(true)
      }, 20)
    l.onerror = () => fin(false)
    l.src = urlEnCours!
    // Safari remet la vitesse à zéro à chaque changement de source : la régler après.
    l.defaultPlaybackRate = l.playbackRate = rate
    // Lecture refusée (pas encore de toucher) : la voix du téléphone le serait aussi, on n'insiste pas.
    l.play().catch((e: DOMException) => fin(e?.name === 'NotAllowedError' || e?.name === 'AbortError'))
  })
}

/** Télécharge en arrière-plan les sons pas encore gardés, pour qu'ils marchent hors ligne. */
export async function startAudioPrefetch() {
  if (typeof window === 'undefined' || !('caches' in window)) return
  await new Promise((r) => setTimeout(r, 4000))
  try {
    const cache = await caches.open(CACHE_AUDIO)
    const voulus = new Set(sonsAudio().map((s) => new URL(urlAudio(s.texte, s.voix), location.href).href))
    const gardes = new Set((await cache.keys()).map((r) => r.url))
    // Sons d'une ancienne voix ou d'un texte retiré : ils ne servent plus.
    for (const u of gardes) if (!voulus.has(u)) await cache.delete(u)
    const aFaire = [...voulus].filter((u) => !gardes.has(u))
    const suivant = async (): Promise<void> => {
      const u = aFaire.shift()
      if (!u || !navigator.onLine) return
      try {
        const r = await fetch(u)
        if (r.ok && (r.headers.get('content-type') ?? '').includes('audio')) await cache.put(u, r)
      } catch {
        /* réessayé au prochain lancement */
      }
      return suivant()
    }
    await Promise.all([suivant(), suivant(), suivant()])
  } catch {
    /* pas de cache disponible : les sons viendront du réseau */
  }
}

// ——— Voix du téléphone, en secours ———

let zhVoice: SpeechSynthesisVoice | null = null

function pickVoice() {
  if (!('speechSynthesis' in window)) return
  const voices = speechSynthesis.getVoices()
  const zh = voices.filter((v) => /^zh[-_](CN|Hans)/i.test(v.lang) || v.lang === 'zh')
  const preferred = ['Tingting', 'Ting-Ting', 'Lili', 'Yu-shu', 'Google 普通话', 'Xiaoxiao', 'Yunxi']
  zhVoice = zh.find((v) => preferred.some((p) => v.name.includes(p))) ?? zh[0] ?? null
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickVoice()
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
}

export function canSpeak() {
  return typeof window !== 'undefined' && ('speechSynthesis' in window || typeof Audio !== 'undefined')
}

function parler(text: string, rate: number): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'zh-CN'
    if (!zhVoice) pickVoice()
    if (zhVoice) u.voice = zhVoice
    u.rate = rate
    u.onend = () => resolve()
    u.onerror = () => resolve()
    speechSynthesis.speak(u)
  })
}

// ——— Lecture ———

/** Lit un texte : le son enregistré s'il existe, sinon la voix du téléphone. Interrompt la lecture précédente. */
export function speak(text: string, voix = VOIX, coupeFin = 0): Promise<void> {
  stopSpeaking()
  const n = jeton
  const vitesse = getState().settings.rate
  return jouerEnregistre(text, voix, n, vitesse, coupeFin).then((ok) => (ok || n !== jeton ? undefined : parler(text, vitesse)))
}

/** Lit plusieurs textes à la suite, avec une courte pause (dialogue d'une station). */
export async function speakAll(textes: (string | Son)[]) {
  for (const [i, t] of textes.entries()) {
    if (i) {
      const n = jeton
      await new Promise((r) => setTimeout(r, PAUSE_REPLIQUES))
      if (n !== jeton) return
    }
    const n = jeton + 1
    const coupe = i < textes.length - 1 ? BLANC_FIN : 0
    await (typeof t === 'string' ? speak(t, VOIX, coupe) : speak(t.texte, t.voix, coupe))
    if (n !== jeton) return
  }
}

export function stopSpeaking() {
  jeton++
  arreterEnregistre()
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) speechSynthesis.cancel()
}

/** Petit bruitage (fête de fin, série) : le même lecteur, débloqué au premier toucher. Jamais en mode silencieux. */
export function jouerBruitage(url: string) {
  const l = getLecteur()
  if (!l || getState().settings.silent) return
  stopSpeaking()
  l.onended = l.onerror = null
  l.src = url
  l.defaultPlaybackRate = l.playbackRate = 1
  l.play().catch(() => {})
}

/** Son joué sans que l'utilisateur le demande : jamais en mode silencieux. */
export function autoSpeak(text: string | Son[]) {
  const { autoAudio, silent } = getState().settings
  if (autoAudio && !silent) speakAll(typeof text === 'string' ? [text] : text)
}

// ——— Reconnaissance vocale ———

type SR = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  start(): void
  stop(): void
  abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}

function SRClass(): (new () => SR) | null {
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

/**
 * Écoutes de suite sans aucun résultat. Au bout de deux, la reconnaissance est jugée muette pour cette
 * ouverture de l'app (cela arrive sur iPhone, surtout depuis l'icône d'accueil) : on s'enregistre et on compare.
 */
let muettes = 0
export const MUETTE_APRES = 2

export function canRecognize() {
  return typeof window !== 'undefined' && !!SRClass() && muettes < MUETTE_APRES
}

export type Listening = { stop(): void; result: Promise<string[]> }

/** Après la dernière syllabe entendue, on attend ce temps puis on juge. */
const FIN_SILENCE = 1300
/** Au-delà, l'écoute s'arrête d'elle-même. */
const ECOUTE_MAX = 9000

/**
 * Écoute l'utilisateur ; renvoie les transcriptions candidates.
 * À appeler directement dans le toucher (sans attendre avant) : sinon l'iPhone refuse ou n'écoute pas.
 * Les résultats provisoires sont gardés : Safari sur iPhone ne donne pas toujours de résultat final.
 */
export function listen(): Listening {
  const Cls = SRClass()
  if (!Cls) return { stop() {}, result: Promise.reject(new Error('unsupported')) }
  const rec = new Cls()
  rec.lang = 'zh-CN'
  rec.interimResults = true
  rec.maxAlternatives = 5
  rec.continuous = false
  let alts: string[] = []
  let fini = false
  let silence: ReturnType<typeof setTimeout> | undefined
  let limite: ReturnType<typeof setTimeout> | undefined
  let terminer: () => void = () => {}
  let echec: (e: Error) => void = () => {}
  const result = new Promise<string[]>((resolve, reject) => {
    echec = reject
    terminer = () => {
      if (fini) return
      fini = true
      clearTimeout(silence)
      clearTimeout(limite)
      muettes = alts.length ? 0 : muettes + 1
      try {
        rec.abort()
      } catch {
        /* déjà arrêtée */
      }
      resolve(alts)
    }
    rec.onresult = (e) => {
      // Toute la phrase : le meilleur de chaque morceau, et les variantes du dernier
      const res = Array.from(e.results)
      const debut = res.slice(0, -1).map((r) => r[0]?.transcript ?? '').join('')
      const dernier = res[res.length - 1]
      const out = dernier ? Array.from(dernier).map((a) => (debut + a.transcript).trim()) : []
      if (out.some(Boolean)) alts = out.filter(Boolean)
      clearTimeout(silence)
      silence = setTimeout(terminer, res.every((r) => r.isFinal) ? 0 : FIN_SILENCE)
    }
    rec.onerror = (e) => {
      if (fini) return
      // Rien dit, ou écoute coupée : on juge ce qu'on a
      if (e.error === 'no-speech' || e.error === 'aborted') return terminer()
      fini = true
      clearTimeout(silence)
      clearTimeout(limite)
      reject(new Error(e.error))
    }
    // Fin de l'écoute : on laisse un instant au dernier résultat
    rec.onend = () => {
      clearTimeout(silence)
      silence = setTimeout(terminer, 300)
    }
  })
  limite = setTimeout(() => terminer(), ECOUTE_MAX)
  try {
    rec.start()
  } catch (e) {
    fini = true
    clearTimeout(limite)
    echec(new Error((e as Error).name || 'start'))
  }
  return {
    // Toucher le micro pendant l'écoute : on juge ce qui a été entendu
    stop: () => {
      try {
        rec.stop()
      } catch {
        /* déjà arrêtée */
      }
      clearTimeout(silence)
      silence = setTimeout(terminer, 600)
    },
    result,
  }
}

export type SpeechVerdict = {
  status: 'correct' | 'tone' | 'wrong' | 'silence'
  heard: string
  heardPinyin: string
}

const PUNCT = /[\s，。！？、,.!?]/g

/** Compare ce que la reconnaissance a entendu au mot attendu. */
export function judgeSpeech(alternatives: string[], hanzi: string, syl: string[]): SpeechVerdict {
  if (!alternatives.length) return { status: 'silence', heard: '', heardPinyin: '' }
  const target = syl.join(' ').toLowerCase()
  const targetBare = stripTones(target).replace(/ü/g, 'v')
  let best: SpeechVerdict | null = null
  for (const alt of alternatives) {
    const text = alt.replace(PUNCT, '')
    const py = pinyin(text, { type: 'array' }).join(' ').toLowerCase()
    if (text.includes(hanzi) || py === target || (' ' + py + ' ').includes(' ' + target + ' ')) {
      return { status: 'correct', heard: text, heardPinyin: py }
    }
    const bare = stripTones(py).replace(/ü/g, 'v')
    if (bare === targetBare || (' ' + bare + ' ').includes(' ' + targetBare + ' ')) {
      best ??= { status: 'tone', heard: text, heardPinyin: py }
    }
  }
  if (best) return best
  const first = alternatives[0].replace(PUNCT, '')
  return { status: 'wrong', heard: first, heardPinyin: pinyin(first) }
}

/** Longueur de la plus longue suite commune (dans l'ordre, avec des trous). */
function communs<T>(a: T[], b: T[]): number {
  const row = new Array(b.length + 1).fill(0)
  for (const x of a) {
    let diag = 0
    for (let j = 1; j <= b.length; j++) {
      const up = row[j]
      row[j] = x === b[j - 1] ? diag + 1 : Math.max(row[j], row[j - 1])
      diag = up
    }
  }
  return row[b.length]
}

/**
 * Compare une phrase dite à la réplique attendue. Une phrase entière est rarement transcrite mot pour mot :
 * on compte les syllabes retrouvées dans l'ordre, sans les tons (un caractère homophone compte),
 * puis avec les tons. 80 % : bien dit ; 50 % : presque.
 */
export function judgePhrase(alternatives: string[], zh: string): SpeechVerdict & { part: number } {
  if (!alternatives.length) return { status: 'silence', heard: '', heardPinyin: '', part: 0 }
  const syl = (texte: string) => pinyin(texte.replace(PUNCT, ''), { type: 'array', toneType: 'num' }).map((s) => s.toLowerCase())
  const cible = syl(zh)
  const sansTon = (l: string[]) => l.map((s) => s.replace(/\d/g, ''))
  let best: SpeechVerdict & { part: number } = { status: 'wrong', heard: '', heardPinyin: '', part: -1 }
  for (const alt of alternatives) {
    const text = alt.replace(PUNCT, '')
    const s = syl(text)
    const part = communs(sansTon(cible), sansTon(s)) / Math.max(cible.length, s.length)
    const tons = communs(cible, s) / Math.max(cible.length, s.length)
    const status = part >= 0.8 ? (tons >= 0.7 ? 'correct' : 'tone') : 'wrong'
    if (part > best.part) best = { status, heard: text, heardPinyin: pinyin(text), part }
  }
  if (best.status === 'wrong' && best.part >= 0.5) best.status = 'tone'
  return best
}

// ——— Enregistrement pour se réécouter ———

export type Recording = { stop(): Promise<string | null> }

export async function startRecording(): Promise<Recording | null> {
  try {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return null
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const rec = new MediaRecorder(stream)
    const chunks: Blob[] = []
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data)
    rec.start()
    return {
      stop: () =>
        new Promise((resolve) => {
          rec.onstop = () => {
            stream.getTracks().forEach((t) => t.stop())
            resolve(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })) : null)
          }
          try {
            rec.stop()
          } catch {
            resolve(null)
          }
        }),
    }
  } catch {
    return null
  }
}
