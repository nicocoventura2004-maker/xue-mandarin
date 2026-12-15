// Fabrique les sons de l'app avec une voix Azure, un fichier mp3 par texte dans public/audio.
// La clé est lue dans azure.env (jamais versionné), voir azure.env.exemple.
//
// Usage : npm run voix              fait les sons qui manquent, supprime ceux qui ne servent plus
//         npm run voix -- --compter  compte les textes et les sons manquants, sans Azure
//         npm run voix -- --essai    une même phrase avec plusieurs voix, dans essais-voix/, pour choisir
//
// Reprendre après une coupure : relancer, seuls les sons manquants sont faits.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const DOSSIER = 'public/audio'
const FORMAT = 'audio-24khz-48kbitrate-mono-mp3'
const VOIX_ESSAI = ['zh-CN-XiaoxiaoNeural', 'zh-CN-XiaochenNeural', 'zh-CN-XiaoyiNeural', 'zh-CN-YunxiNeural', 'zh-CN-YunyangNeural', 'zh-CN-YunjianNeural']

const mode = process.argv[2] ?? ''
const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true } })
const { VOIX, VOIX_2, sonsAudio, fichierAudio } = await vite.ssrLoadModule('/src/lib/audio.ts')
const { WORD_BY_ID } = await vite.ssrLoadModule('/src/data/hsk3.ts')
const { ARRETS } = await vite.ssrLoadModule('/src/data/metro.ts')
await vite.close()

const sons = sonsAudio()
const fichier = (s) => fichierAudio(s.texte, s.voix)
const voulus = new Set(sons.map(fichier))
if (voulus.size !== sons.length) throw new Error('Deux textes ont le même nom de fichier : changer la fonction empreinte')
mkdirSync(DOSSIER, { recursive: true })
const presents = new Set(readdirSync(DOSSIER).filter((f) => f.endsWith('.mp3')))
const manquants = sons.filter((s) => !presents.has(fichier(s)))
const caracteres = (liste) => liste.reduce((n, s) => n + [...s.texte].length, 0)

console.log(`Voix ${VOIX} et ${VOIX_2} : ${sons.length} sons (${caracteres(sons)} caractères), ${manquants.length} à faire (${caracteres(manquants)} caractères).`)
if (mode === '--compter') process.exit(0)

if (existsSync('azure.env')) process.loadEnvFile('azure.env')
const { AZURE_SPEECH_KEY: cle, AZURE_SPEECH_REGION: region } = process.env
if (!cle || !region) {
  console.error('Clé Azure absente : copier azure.env.exemple en azure.env et le remplir.')
  process.exit(1)
}

const echapper = (s) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c])
const attendre = (ms) => new Promise((r) => setTimeout(r, ms))

/** Demande un son à Azure ; réessaie si Azure demande d'attendre (offre gratuite : 20 sons par minute). */
async function synthese(voix, ssmlInterieur) {
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-CN"><voice name="${voix}">${ssmlInterieur}</voice></speak>`
  for (let essai = 1; ; essai++) {
    const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: { 'Ocp-Apim-Subscription-Key': cle, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': FORMAT, 'User-Agent': 'xue-voix' },
      body: ssml,
    })
    if (r.ok) return Buffer.from(await r.arrayBuffer())
    if ((r.status === 429 || r.status >= 500) && essai < 20) {
      const pause = Number(r.headers.get('retry-after')) || 15
      process.stdout.write(`  Azure demande d'attendre ${pause} s…\n`)
      await attendre(pause * 1000)
      continue
    }
    throw new Error(`Azure a répondu ${r.status} ${r.statusText} : ${await r.text()}`)
  }
}

if (mode === '--essai') {
  mkdirSync('essais-voix', { recursive: true })
  const mot = WORD_BY_ID['冰箱']?.hanzi ?? '冰箱'
  const dialogue = ARRETS[0].dialogue.map((r) => echapper(r.zh)).join('<break time="700ms"/>')
  const ssml = `${echapper(mot)}<break time="900ms"/>${dialogue}`
  for (const voix of VOIX_ESSAI) {
    try {
      writeFileSync(`essais-voix/${voix}.mp3`, await synthese(voix, ssml))
      console.log(`essais-voix/${voix}.mp3`)
    } catch (e) {
      console.log(`${voix} : ${e.message}`)
    }
  }
  process.exit(0)
}

let faits = 0
for (const s of manquants) {
  writeFileSync(`${DOSSIER}/${fichier(s)}`, await synthese(s.voix, echapper(s.texte)))
  if (++faits % 25 === 0 || faits === manquants.length) console.log(`${faits} / ${manquants.length}`)
}
const inutiles = [...presents].filter((f) => !voulus.has(f))
for (const f of inutiles) rmSync(`${DOSSIER}/${f}`)
console.log(`Terminé : ${faits} sons faits, ${inutiles.length} sons supprimés.`)
