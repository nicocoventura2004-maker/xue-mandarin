// Régénère sources.csv, le tableau de contrôle des sources (voir src/lib/sources.ts).
// Usage : npm run sources
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true } })
const { csvSources, lignesSources } = await vite.ssrLoadModule('/src/lib/sources.ts')
writeFileSync('sources.csv', csvSources())
const lignes = lignesSources()
const compte = {}
for (const l of lignes) compte[l[6]] = (compte[l[6]] ?? 0) + 1
console.log(`${lignes.length} lignes dans sources.csv (${Object.entries(compte).map(([k, v]) => `${v} ${k}`).join(', ')})`)
await vite.close()
