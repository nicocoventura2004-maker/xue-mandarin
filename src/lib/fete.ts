// Fête de fin de station ou de révision : animation du tigre tirée au sort, et petits sons fabriqués ici
// (aucun fichier : ça marche hors ligne). Les sons passent par le lecteur de speech.ts, coupé en mode silencieux.
import type { Fete } from '../components/Tiger'
import { jouerBruitage } from './speech'

export const FETES: Fete[] = ['danse', 'pirouette', 'kungfu', 'petards', 'lanternes']

let derniere: Fete | null = null

/** Une fête au hasard, jamais deux fois la même de suite. */
export function choisirFete(hasard = Math.random): Fete {
  const choix = FETES.filter((f) => f !== derniere)
  derniere = choix[Math.floor(hasard() * choix.length)] ?? choix[0]
  return derniere
}

/** Animations calmées (réglage « Réduire les animations » du téléphone). */
export function animationsReduites(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

type Note = { f: number; t: number; d: number; v?: number }

const NOTES: Record<'fin' | 'serie' | 'palier', Note[]> = {
  // do mi sol do, en arpège
  fin: [
    { f: 523.25, t: 0, d: 0.35 },
    { f: 659.25, t: 0.09, d: 0.35 },
    { f: 783.99, t: 0.18, d: 0.4 },
    { f: 1046.5, t: 0.27, d: 0.9 },
  ],
  // deux notes qui montent, avec une étincelle
  serie: [
    { f: 783.99, t: 0, d: 0.3 },
    { f: 1046.5, t: 0.12, d: 0.9 },
    { f: 2093, t: 0.12, d: 0.6, v: 0.25 },
  ],
  // petite fanfare, puis l'accord
  palier: [
    { f: 523.25, t: 0, d: 0.25 },
    { f: 659.25, t: 0.1, d: 0.25 },
    { f: 783.99, t: 0.2, d: 0.25 },
    { f: 523.25, t: 0.36, d: 1.3, v: 0.6 },
    { f: 659.25, t: 0.36, d: 1.3, v: 0.6 },
    { f: 783.99, t: 0.36, d: 1.3, v: 0.6 },
    { f: 1046.5, t: 0.36, d: 1.4 },
  ],
}

const urls: Partial<Record<keyof typeof NOTES, string>> = {}

/** Fichier WAV d'un petit son de cloche (16 bits, 22 050 Hz). */
function fabriquer(notes: Note[]): string {
  const sr = 22050
  const duree = Math.max(...notes.map((n) => n.t + n.d)) + 0.05
  const n = Math.floor(sr * duree)
  const s = new Float32Array(n)
  for (const note of notes) {
    const debut = Math.floor(note.t * sr)
    const len = Math.floor(note.d * sr)
    for (let i = 0; i < len && debut + i < n; i++) {
      const env = Math.min(1, i / (0.004 * sr)) * Math.exp((-4 * i) / len)
      const w = (2 * Math.PI * note.f * i) / sr
      s[debut + i] += (note.v ?? 1) * env * (0.6 * Math.sin(w) + 0.25 * Math.sin(2 * w) + 0.1 * Math.sin(3 * w))
    }
  }
  const max = Math.max(1, ...s.map(Math.abs))
  const v = new DataView(new ArrayBuffer(44 + n * 2))
  const ecrire = (o: number, x: string) => [...x].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  ecrire(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); ecrire(8, 'WAVEfmt '); v.setUint32(16, 16, true)
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true)
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); ecrire(36, 'data'); v.setUint32(40, n * 2, true)
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.round((s[i] / max) * 0.5 * 32767), true)
  return URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }))
}

export function sonFete(quoi: keyof typeof NOTES) {
  if (typeof URL === 'undefined' || typeof Blob === 'undefined') return
  urls[quoi] ??= fabriquer(NOTES[quoi])
  jouerBruitage(urls[quoi]!)
}
