// Tableau de contrôle des sources : une ligne par mot, phrase d'exemple, phrase de grammaire et réplique de dialogue,
// avec son pinyin, sa traduction, sa source et son statut. Écrit dans sources.csv par `npm run sources` ;
// un test vérifie qu'il est à jour. Séparateur « ; » et BOM pour qu'Excel l'ouvre bien en français.
import { GRAMMAIRE, TROU } from '../data/grammaire'
import { WORDS } from '../data/hsk3'
import { ARRETS } from '../data/metro'
import { phrasePinyin } from './phrase'
import { joinSyllables } from './pinyin'

export const COLONNES = ['type', 'où', 'chinois', 'pinyin', 'français', 'source', 'statut', 'niveau HSK']

const champ = (x: string) => (/[;"\n]/.test(x) ? `"${x.replace(/"/g, '""')}"` : x)

/** Source lisible : CFDICT, Tatoeba avec le numéro de la phrase, ou IA. */
function source(sources: string[], quoi: 'traduction' | 'exemple'): string {
  if (quoi === 'traduction') return sources.includes('cfdict') ? 'CFDICT' : 'IA'
  const t = sources.find((s) => s.startsWith('tatoeba:'))
  return t ? `Tatoeba ${t.slice(8)}` : 'IA'
}

export function lignesSources(): string[][] {
  const out: string[][] = []
  for (const w of WORDS) {
    out.push(['mot', w.id, w.hanzi, joinSyllables(w.syl), w.fr, source(w.sources, 'traduction'), w.status, w.level])
    out.push(['exemple', w.id, w.ex, phrasePinyin(w.ex), w.exFr, source(w.sources, 'exemple'), w.status, w.level])
  }
  for (const p of GRAMMAIRE) {
    const src = p.sources.map((s) => (s === 'ia' ? 'IA' : s)).join(', ')
    for (const e of p.exemples) out.push(['grammaire', `point ${p.n}`, e.zh, phrasePinyin(e.zh), e.fr, src, p.status, ''])
    const zh = p.exercice.phrase.replace(TROU, p.exercice.choix[0])
    out.push(['grammaire (exercice)', `point ${p.n}`, zh, phrasePinyin(zh), p.exercice.fr, src, p.status, ''])
  }
  // Dialogues : rédigés par IA puis relus par IA (voir l'en-tête de data/metro.ts)
  for (const a of ARRETS) for (const r of a.dialogue) out.push(['dialogue', `station ${a.id}`, r.zh, phrasePinyin(r.zh), r.fr, 'IA', 'relu', ''])
  return out
}

export function csvSources(): string {
  return '﻿' + [COLONNES, ...lignesSources()].map((l) => l.map(champ).join(';')).join('\r\n') + '\r\n'
}
