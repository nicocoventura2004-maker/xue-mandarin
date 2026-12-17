// Contrôle avant publication, dans un vrai Chrome sans fenêtre, à la taille d'un iPhone :
//   1. la version en ligne se met à jour vers la version locale sans perdre la progression ;
//   2. sans réseau, l'app s'ouvre et une station se fait en entier ;
//   3. aucun écran ne déborde à 320 px.
// Usage : npm run verif            (ancienne version : origin/main)
//         npm run verif -- 9083490 (ancienne version : un commit précis)
// Chrome ailleurs que d'habitude : variable d'environnement CHROME.
import { execSync, spawn } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import http from 'node:http'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const racine = join(dirname(fileURLToPath(import.meta.url)), '..')
const ref = process.argv[2] ?? 'origin/main'
const CHROME = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((c) => c && existsSync(c))
if (!CHROME) throw new Error('Chrome introuvable : indiquer son chemin dans la variable CHROME')

const tmp = mkdtempSync(join(tmpdir(), 'xue-'))
const run = (cmd, cwd = racine) => execSync(cmd, { cwd, stdio: 'pipe', env: { ...process.env, BASE_PATH: '/xue-mandarin/' } })
const pause = (ms) => new Promise((r) => setTimeout(r, ms))
let echecs = 0
function controle(nom, ok, detail = '') {
  if (!ok) echecs++
  console.log(`${ok ? 'OK   ' : 'ÉCHEC'} ${nom}${detail === '' ? '' : ` (${detail})`}`)
}

// Les deux versions, construites comme sur GitHub
console.log(`Construction de ${ref} et de la version locale…`)
const copie = join(tmp, 'copie')
run(`git worktree add --detach "${copie}" ${ref}`)
try {
  symlinkSync(join(racine, 'node_modules'), join(copie, 'node_modules'), 'junction')
  run('npm run build', copie)
  cpSync(join(copie, 'dist'), join(tmp, 'ancienne'), { recursive: true })
} finally {
  // Le lien d'abord : sinon la suppression de la copie viderait le vrai node_modules
  try {
    unlinkSync(join(copie, 'node_modules'))
  } catch {
    rmSync(join(copie, 'node_modules')) // jamais recursive
  }
  run(`git worktree remove --force "${copie}"`)
}
run('npm run build')
cpSync(join(racine, 'dist'), join(tmp, 'nouvelle'), { recursive: true })

const TYPES = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' }
let dossier = join(tmp, 'ancienne')
const serveur = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split('?')[0]).replace('/xue-mandarin/', '/')
  if (f.endsWith('/')) f += 'index.html'
  const p = join(dossier, f)
  if (!existsSync(p)) return r.writeHead(404).end()
  r.writeHead(200, { 'content-type': TYPES[p.split('.').pop()] ?? 'application/octet-stream' }).end(readFileSync(p))
})
await new Promise((r) => serveur.listen(0, r))
const URL_APP = `http://localhost:${serveur.address().port}/xue-mandarin/`
const script = (d) => readFileSync(join(tmp, d, 'index.html'), 'utf8').match(/assets\/index-[\w-]+\.js/)[0]

const PORT = 9379
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(tmp, 'profil')}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
try {
  let page
  for (let i = 0; i < 40 && !page; i++) {
    await pause(400)
    page = await fetch(`http://127.0.0.1:${PORT}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page'), () => null)
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((r) => (ws.onopen = r))
  let n = 0
  const attente = {}
  const erreurs = []
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (m.id) attente[m.id]?.(m)
    else if (m.method === 'Runtime.exceptionThrown') erreurs.push(m.params.exceptionDetails.exception?.description?.slice(0, 200))
  }
  const envoyer = (method, params = {}) => new Promise((r) => ((attente[++n] = r), ws.send(JSON.stringify({ id: n, method, params }))))
  const js = async (expression) => {
    const { result } = await envoyer('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description)
    return result.result.value
  }
  const taille = (width, height) => envoyer('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true })
  const ouvrir = async () => (await envoyer('Page.navigate', { url: URL_APP }), await pause(1200))
  const jusqua = async (expression) => {
    for (let i = 0; i < 150; i++) {
      if (await js(expression).catch(() => false)) return true
      await pause(150)
    }
    return false
  }
  const installee = () => jusqua('navigator.serviceWorker.getRegistration().then((r) => !!r?.active && !r.installing && !r.waiting)')
  const onglet = (i) => js(`document.querySelectorAll('.tabbar button')[${i}].click()`).then(() => pause(500))
  const photo = async (nom) => writeFileSync(join(tmp, `${nom}.png`), Buffer.from((await envoyer('Page.captureScreenshot')).result.data, 'base64'))

  await envoyer('Page.enable')
  await envoyer('Runtime.enable')
  // Rien vers le vrai script Google (sauvegardes, feedbacks, laissez-passer) : ce n'est qu'un essai
  await envoyer('Network.enable')
  await envoyer('Network.setBlockedURLs', { urls: ['*script.google.com*', '*script.googleusercontent.com*'] })
  await taille(375, 667)

  // 1. Une progression réaliste dans l'ancienne version, puis la mise à jour
  await ouvrir()
  await installee()
  const carte = { due: Date.now() + 9e8, stability: 5, difficulty: 5, scheduled_days: 5, learning_steps: 0, reps: 3, lapses: 1, state: 2, last_review: Date.now() - 9e7 }
  const mots = ['阿姨', '叔叔', '只1']
  const sauvegarde = {
    version: 2,
    cards: Object.fromEntries(mots.flatMap((m) => ['read', 'pinyin', 'trace', 'speak'].map((f) => [`${m}:${f}`, carte]))),
    introduced: Object.fromEntries(mots.map((m) => [m, '2026-12-01'])),
    days: { '2026-12-01': { reviews: 12, correct: 9, ms: 300000, newWords: 3 } },
    settings: { minutes: 15, newPerDay: 5, facets: { read: true, pinyin: true, trace: true, speak: true }, rate: 0.8, autoAudio: false, silent: false },
    stations: { matin: { at: Date.now() - 9e7, good: 4, total: 6 } },
    lesson: { station: 'famille', steps: ['sens:叔叔', 'sens:阿姨'], done: 9, good: 2, asked: 3, learned: ['叔叔'], ms: 60000 },
  }
  await js(`localStorage.setItem('xue:v2', ${JSON.stringify(JSON.stringify(sauvegarde))})`)
  await ouvrir()
  controle('ancienne version ouverte', await jusqua(`!!document.querySelector('script[src*="${script('ancienne')}"]') && !!document.querySelector('.tabbar')`))
  dossier = join(tmp, 'nouvelle')
  await ouvrir()
  controle('mise à jour appliquée', await jusqua(`!!document.querySelector('script[src*="${script('nouvelle')}"]') && !!document.querySelector('.tabbar')`))
  await pause(800)
  await installee()
  // Passer par un réglage oblige l'app à réécrire la sauvegarde
  await js(`document.querySelector('[aria-label="Passer en mode silencieux"]').click()`)
  const apres = JSON.parse(await js(`localStorage.getItem('xue:v2')`))
  for (const cle of ['cards', 'introduced', 'days', 'stations', 'lesson']) controle(`progression gardée : ${cle}`, JSON.stringify(apres[cle]) === JSON.stringify(sauvegarde[cle]))
  controle('réglages gardés', apres.settings.minutes === 15 && apres.settings.silent === true)

  // 2. Sans réseau
  await envoyer('Network.enable')
  await envoyer('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 })
  serveur.close()
  serveur.closeAllConnections()
  await ouvrir()
  controle('hors ligne : accueil et tigre', await jusqua(`!!document.querySelector('.tabbar') && !!document.querySelector('.tiger')`))
  await js(`(() => { const s = JSON.parse(localStorage['xue:v2']); s.lesson = null; localStorage['xue:v2'] = JSON.stringify(s) })()`)
  await ouvrir()
  await onglet(1)
  await photo('metro')
  await js(`document.querySelector('.quai-btn').click()`)
  await pause(800)
  await photo('apercu')
  // L'aperçu de la station, puis la scène
  await js(`[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Commencer').click()`)
  await pause(800)
  controle('hors ligne : caractères au pinceau', (await js(`document.querySelectorAll('.station .brush path').length`)) > 0)
  await photo('station')
  // Les étapes « Écrire » demandent un vrai tracé au doigt : on les retire, puis on reprend la station
  await js(`(() => { const s = JSON.parse(localStorage['xue:v2']); s.lesson.steps = s.lesson.steps.filter((e) => !e.startsWith('ecrire:')); localStorage['xue:v2'] = JSON.stringify(s) })()`)
  await ouvrir()
  await onglet(1)
  await js(`document.querySelector('.quai-btn').click()`)
  await pause(800)
  const bilan = await js(`(async () => {
    const pause = (ms) => new Promise((r) => setTimeout(r, ms))
    const clic = (t) => { const b = [...document.querySelectorAll('button')].find((b) => b.textContent.includes(t)); b?.click(); return !!b }
    let i = 0
    for (; i < 80 && document.querySelector('.session-main'); i++) {
      const m = document.querySelector('.session-main')
      if (m.querySelector('.intro-actions')) clic('on pratique')
      else if (m.querySelector('.ordre-bloc')) {
        for (const b of m.querySelectorAll('.ordre-bloc:not(:disabled)')) b.click()
        await pause(100)
        clic('Vérifier')
        await pause(300)
        document.querySelector('.result .btn-primary')?.click()
      }
      else if (m.querySelector('.station')) clic('Commencer') || clic('Découvrir') || clic('compris') || clic('Continuer')
      else if (m.querySelector('.gram')) clic('toi')
      else if (m.querySelector('.speak-ex')) clic('ne peux pas parler') || clic('Continuer')
      else { m.querySelector('.choice')?.click(); clic('Je ne sais pas'); clic('Montre-moi'); await pause(300); document.querySelector('.result .btn-primary')?.click() }
      await pause(450)
    }
    return { etapes: i, fini: !document.querySelector('.session-main'), stations: Object.keys(JSON.parse(localStorage['xue:v2']).stations) }
  })()`)
  controle('hors ligne : station faite en entier', bilan.fini && bilan.stations.length === 2, `${bilan.etapes} étapes`)
  await pause(1500)
  await photo('arrivee')

  // 3. Très petit écran
  await taille(320, 568)
  await js(`[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Terminer').click()`)
  await pause(2500)
  // première station du jour : l'écran « Série du jour gagnée » s'affiche avant l'accueil
  const serie = await js(`!!document.querySelector('.serie')`)
  controle('écran de série après la station', serie)
  if (serie) {
    await photo('serie')
    controle('320 px : écran de série sans défiler', (await js('document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth === 320')) === true)
    await js(`document.querySelector('.serie-continuer').click()`)
    await pause(500)
  }
  const largeur = async (nom) => controle(`320 px : ${nom}`, (await js('document.documentElement.scrollWidth')) === 320)
  for (const [i, nom] of ['accueil', 'métro', 'lexique', 'progrès'].entries()) (await onglet(i), await largeur(nom))
  await onglet(0)
  await js(`document.querySelector('[aria-label="Réglages"]').click()`)
  await pause(500)
  await largeur('réglages')
  controle('aucune erreur JavaScript', erreurs.length === 0, erreurs.join(' | '))
  await envoyer('Browser.close')
} finally {
  await pause(800)
  chrome.kill()
  serveur.close()
}
console.log(`\n${echecs ? `${echecs} contrôle(s) en échec` : 'Tout est bon'}. Captures : ${tmp}`)
process.exit(echecs ? 1 : 0)
