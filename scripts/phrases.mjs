// Écrit toutes les phrases chinoises de l'app avec leur pinyin calculé et leur traduction,
// pour les relire après un changement de contenu ou de src/lib/phrase.ts.
// Usage : npm run phrases            (tout, dans phrases.txt, non versionné)
//         npm run phrases -- 得 还    (à l'écran, seulement les phrases qui contiennent 得 ou 还)
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true } })
const charger = (f) => vite.ssrLoadModule(f)
const { ARRETS } = await charger('/src/data/metro.ts')
const { WORDS } = await charger('/src/data/hsk3.ts')
const { GRAMMAIRE, TROU } = await charger('/src/data/grammaire.ts')
const { phrasePinyin } = await charger('/src/lib/phrase.ts')

const lignes = [
  ...ARRETS.flatMap((a) => a.dialogue.map((r) => [`station ${a.id}`, r.zh, r.fr])),
  ...GRAMMAIRE.flatMap((p) => [
    ...p.exemples.map((e) => [`grammaire ${p.n}`, e.zh, e.fr]),
    [`grammaire ${p.n} (exercice)`, p.exercice.phrase.replace(TROU, p.exercice.choix[0]), p.exercice.fr],
  ]),
  ...WORDS.map((w) => [`mot ${w.id}`, w.ex, w.exFr]),
]
const cherches = process.argv.slice(2)
const texte = lignes
  .filter(([, zh]) => !cherches.length || cherches.some((c) => zh.includes(c)))
  .map(([ou, zh, fr]) => `[${ou}]\n${zh}\n${phrasePinyin(zh)}\n${fr}\n`)
  .join('\n')
if (cherches.length) console.log(texte)
else {
  writeFileSync('phrases.txt', texte)
  console.log(`${lignes.length} phrases dans phrases.txt`)
}
await vite.close()
