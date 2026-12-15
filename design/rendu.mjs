// Assemble la maquette (tracés des caractères et police inclus) : node design/rendu.mjs <dossier des fichiers de Source Serif 4>
import { readFileSync, writeFileSync } from 'node:fs'
const dir = new URL('.', import.meta.url)
const hz = {}
for (const c of '下午好家我有四口人太棒了小虎') hz[c] = { strokes: JSON.parse(readFileSync(new URL(`../node_modules/hanzi-writer-data/${c}.json`, dir))).strokes }
const range = { latin: 'U+0000-00FF,U+2000-206F', 'latin-ext': 'U+0100-02BA' }
let font = ''
for (const st of ['normal', 'italic']) for (const sub of ['latin-ext', 'latin'])
  font += `@font-face{font-family:"Source Serif 4";font-style:${st};unicode-range:${range[sub]};src:url(data:font/woff2;base64,${readFileSync(`${process.argv[2]}/source-serif-4-${sub}-400-${st}.woff2`, 'base64')})}\n`
writeFileSync(new URL('maquette.html', dir), readFileSync(new URL('maquette.src.html', dir), 'utf8').replace('/*HZ*/', JSON.stringify(hz)).replace('/*FONT*/', font))
