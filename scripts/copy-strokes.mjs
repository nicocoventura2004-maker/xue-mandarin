// Réunit dans public/strokes.json les données de tracé (hanzi-writer-data) des seuls
// caractères utilisés par le vocabulaire, pour que le tracé marche hors ligne.
// Un seul fichier : l'app s'installe en quelques secondes au lieu d'une minute.
import { readFileSync, mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(root, 'src/data/hsk3.ts'), 'utf8')
const raw = src.slice(src.indexOf('const RAW = `') + 13, src.indexOf('`\n\nexport type Word'))
// Caractères affichés au pinceau hors du vocabulaire (accueil, fin de session)
const chars = new Set('早晚上下午好太棒了到站加油')
for (const line of raw.split('\n')) {
  if (!line.trim() || line.startsWith('## ')) continue
  for (const c of line.split('|')[0]) if (/\p{Script=Han}/u.test(c)) chars.add(c)
}
mkdirSync(join(root, 'public'), { recursive: true })
rmSync(join(root, 'public/strokes'), { recursive: true, force: true }) // ancien format, un fichier par caractère
const all = {}
const missing = []
for (const c of chars) {
  const from = join(root, 'node_modules/hanzi-writer-data', `${c}.json`)
  if (existsSync(from)) all[c] = JSON.parse(readFileSync(from, 'utf8'))
  else missing.push(c)
}
writeFileSync(join(root, 'public/strokes.json'), JSON.stringify(all))
console.log(`strokes: ${chars.size - missing.length} caractères réunis` + (missing.length ? `, manquants : ${missing.join('')}` : ''))
