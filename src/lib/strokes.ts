// Tracés des caractères (Make Me a Hanzi) : un seul fichier local, lu une fois.
import { useEffect, useState } from 'react'

export type Strokes = { strokes: string[]; medians: number[][][]; radStrokes?: number[] }

const BASE = import.meta.env.BASE_URL
let all: Record<string, Strokes> | null = null
let pending: Promise<Record<string, Strokes>> | null = null

/** Si tout le caractère est sa propre clé, la colorer n'apprend rien : on l'ignore. */
function clean(s: Strokes): Strokes {
  return s.radStrokes && s.radStrokes.length >= s.strokes.length ? { ...s, radStrokes: undefined } : s
}

export function loadStrokes() {
  pending ??= fetch(`${BASE}strokes.json`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('local'))))
    .then((d: Record<string, Strokes>) => (all = Object.fromEntries(Object.entries(d).map(([c, s]) => [c, clean(s)]))))
    .catch((e) => {
      pending = null // on réessaiera au prochain caractère
      throw e
    })
  return pending
}

export async function loadChar(char: string): Promise<Strokes> {
  const local = await loadStrokes().catch(() => null)
  if (local?.[char]) return local[char]
  const r = await fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(char)}.json`)
  return clean(await r.json())
}

/** Tracés locaux : undefined pendant la lecture du fichier, null s'ils sont indisponibles. */
export function useStrokes(): Record<string, Strokes> | null | undefined {
  const [data, setData] = useState<Record<string, Strokes> | null | undefined>(all ?? undefined)
  useEffect(() => {
    if (data !== undefined) return
    let on = true
    loadStrokes().then(
      (d) => on && setData(d),
      () => on && setData(null),
    )
    return () => {
      on = false
    }
  }, [data])
  return data
}
