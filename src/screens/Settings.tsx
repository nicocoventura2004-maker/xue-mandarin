import { useEffect, useRef, useState } from 'react'
import { PHRASE_ESSAI } from '../lib/audio'
import { canRecognize, canSpeak, speak } from '../lib/speech'
import { peutNoter } from '../lib/prononciation'
import { buildReport, REPORT_THRESHOLD, sinceReport, unsent, useFeedback, VERSION } from '../lib/feedback'
import { canSend, sendReport } from '../lib/feedbackSend'
import { bilanNiveau } from '../lib/niveau'
import { etatHorsLigne, type EtatHorsLigne } from '../lib/update'
import { appliquerSauvegarde, chercherSauvegarde, codeLisible, peutSauvegarder, sauvegarderEnLigne, useEnLigne } from '../lib/enLigne'
import { exportState, FACET_INFO, FACETS, importState, resetState, setState, useAppState, type Settings as S } from '../lib/store'

export function Settings({ onNiveau }: { onNiveau: () => void }) {
  const s = useAppState()
  const niveau = bilanNiveau(s)
  const set = (patch: Partial<S>) => setState((st) => ({ ...st, settings: { ...st.settings, ...patch } }))
  const file = useRef<HTMLInputElement>(null)
  const [note, setNote] = useState('')
  const standalone = typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone)

  function download() {
    const blob = new Blob([exportState()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `xue-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }

  return (
    <div className="screen settings">
      <h1 className="screen-title">Réglages</h1>

      <section className="panel">
        <h2>Niveaux 1 et 2</h2>
        <p className="muted small">
          {niveau
            ? `Test fait. ${niveau.connus} mots présumés connus, dont ${niveau.verifies} vérifiés ; ${niveau.stations} stations de Pékin sur ${niveau.total} marquées connues.`
            : 'Un test de 5 minutes : les stations de Pékin que tu connais déjà sont marquées connues, le trajet les saute.'}
        </p>
        <button className="btn btn-ghost btn-block" onClick={onNiveau}>
          {niveau ? 'Refaire le test de niveau' : 'Faire le test de niveau'}
        </button>
      </section>

      <section className="panel">
        <h2>Session quotidienne</h2>
        <div className="setting">
          <span>Durée</span>
          <div className="seg big">
            {[5, 10, 15, 20].map((m) => (
              <button key={m} className={s.settings.minutes === m ? 'on' : ''} onClick={() => set({ minutes: m })}>
                {m} min
              </button>
            ))}
          </div>
        </div>
        <p className="muted small">Les révisions d’abord, puis une station de métro : 6 ou 7 mots, moins si tu en connais déjà.</p>
      </section>

      <section className="panel">
        <h2>Exercices</h2>
        {FACETS.map((f) => (
          <label key={f} className="toggle-row">
            <span className="dot" style={{ background: FACET_INFO[f].color }} />
            <span className="tr-text">
              <b>{FACET_INFO[f].label}</b>
              <span className="muted small">{FACET_INFO[f].hint}</span>
            </span>
            <input
              type="checkbox"
              className="switch"
              checked={s.settings.facets[f]}
              onChange={(e) => {
                const facets = { ...s.settings.facets, [f]: e.target.checked }
                if (!Object.values(facets).some(Boolean)) return
                set({ facets })
              }}
            />
          </label>
        ))}
      </section>

      <HorsLigne />

      <section className="panel">
        <h2>Audio</h2>
        <label className="toggle-row">
          <span className="tr-text">
            <b>Mode silencieux</b>
            <span className="muted small">Aucun son automatique, pas d’exercice oral</span>
          </span>
          <input type="checkbox" className="switch" checked={s.settings.silent} onChange={(e) => set({ silent: e.target.checked })} />
        </label>
        <label className="toggle-row">
          <span className="tr-text">
            <b>Lecture automatique</b>
            <span className="muted small">Prononcer le mot quand la réponse s'affiche</span>
          </span>
          <input type="checkbox" className="switch" checked={s.settings.autoAudio} onChange={(e) => set({ autoAudio: e.target.checked })} />
        </label>
        <div className="setting col">
          <span>
            Vitesse de la voix : <b>{Math.round(s.settings.rate * 100)}%</b>
          </span>
          <input
            type="range"
            min={0.5}
            max={1.1}
            step={0.05}
            value={s.settings.rate}
            onChange={(e) => set({ rate: Number(e.target.value) })}
          />
        </div>
        <button className="btn btn-ghost btn-block" onClick={() => speak(PHRASE_ESSAI)}>
          Tester la voix
        </button>
        <p className="muted small">
          Voix chinoise : {canSpeak() ? 'disponible' : 'indisponible'} · Prononciation :{' '}
          {peutNoter() ? 'notée par Azure (Microsoft), qui reçoit l’enregistrement' : canRecognize() ? 'reconnaissance du téléphone (sans réseau)' : 'auto-évaluation'}
        </p>
      </section>

      {!standalone && (
        <section className="panel install">
          <h2>Installer sur iPhone</h2>
          <ol>
            <li>Ouvre cette page dans Safari.</li>
            <li>
              Touche le bouton <b>Partager</b> (carré avec une flèche).
            </li>
            <li>
              Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.
            </li>
          </ol>
          <p className="muted small">L'app s'ouvre alors en plein écran, marche hors ligne, et iOS garde tes données.</p>
        </section>
      )}

      <FeedbackPanelSettings />

      <section className="panel">
        <h2>Sauvegarde</h2>
        <p className="muted small">Tes progrès sont stockés sur ce téléphone.</p>
        {peutSauvegarder() && <SauvegardeEnLigne />}
        <p className="muted small">Ou dans un fichier, à garder où tu veux :</p>
        <div className="row-btns">
          <button className="btn btn-ghost" onClick={download}>
            Exporter
          </button>
          <button className="btn btn-ghost" onClick={() => file.current?.click()}>
            Importer
          </button>
        </div>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0]
            if (!f) return
            try {
              importState(await f.text())
              setNote('Sauvegarde importée.')
            } catch {
              setNote('Ce fichier n’est pas une sauvegarde valide.')
            }
            e.target.value = ''
          }}
        />
        {note && <p className="small center">{note}</p>}
        <button
          className="btn btn-danger btn-block"
          onClick={() => {
            if (confirm('Effacer toute ta progression ? Cette action est définitive.')) resetState()
          }}
        >
          Tout réinitialiser
        </button>
      </section>

      <p className="muted small center credits">
        Traductions : CFDICT, chine-informations.com (CC BY-SA 3.0) · Phrases : Tatoeba, tatoeba.org (CC BY 2.0 FR) · Liste
        de mots : programme officiel HSK 3.0 (novembre 2025) · Données de tracé : Make Me a Hanzi (Arphic Public License) ·
        Répétition espacée : FSRS · Police : Source Serif 4 (SIL Open Font License)
      </p>
      <p className="muted small center">Version {VERSION.split('+').pop()}</p>
    </div>
  )
}

/** Il y a combien de temps, en mots simples. */
function ilYa(iso: string): string {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (!(min >= 0)) return ''
  if (min < 1) return 'à l’instant'
  if (min < 60) return `il y a ${min} min`
  const h = Math.round(min / 60)
  if (h < 24) return `il y a ${h} h`
  const j = Math.round(h / 24)
  return `il y a ${j} jour${j > 1 ? 's' : ''}`
}

function SauvegardeEnLigne() {
  const e = useEnLigne()
  const [ouvert, setOuvert] = useState(false)
  const [tape, setTape] = useState('')
  const [cherche, setCherche] = useState(false)
  const [note, setNote] = useState('')

  const etat = e.envoi
    ? 'Sauvegarde en cours…'
    : e.erreur
      ? `Sauvegarde en ligne ${e.erreur.startsWith('pas encore') ? e.erreur : 'impossible pour l’instant'}.${e.date ? ` Dernière : ${ilYa(e.date)}.` : ''}`
      : e.date
        ? `Sauvegardé en ligne ${ilYa(e.date)}.`
        : 'Pas encore sauvegardé en ligne.'

  async function recuperer() {
    setNote('')
    setCherche(true)
    try {
      const t = await chercherSauvegarde(tape)
      const date = t.date ? new Date(t.date).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }) : 'date inconnue'
      const ok = confirm(
        `Sauvegarde du ${date} : ${t.mots} mots vus, ${t.stations} stations faites, ${t.jours} jours de pratique.\n\n` +
          'Elle va remplacer la progression de ce téléphone. Continuer ?',
      )
      if (ok) {
        appliquerSauvegarde(tape, t)
        setOuvert(false)
        setTape('')
        setNote('Progression récupérée.')
      }
    } catch (err) {
      setNote((err as Error).message)
    }
    setCherche(false)
  }

  return (
    <div className="enligne">
      <p className="small">
        Une copie part en ligne après chaque station et chaque révision, quand il y a du réseau.
      </p>
      <div className="enligne-code">
        <span className="muted small">Code de ce téléphone</span>
        <b>{codeLisible(e.code)}</b>
      </div>
      <p className="muted small">Note-le ou fais une capture : il sert à tout retrouver sur un autre téléphone.</p>
      <p className="small">{etat}</p>
      <div className="row-btns">
        <button className="btn btn-ghost" disabled={e.envoi} onClick={() => void sauvegarderEnLigne(true)}>
          Sauvegarder
        </button>
        <button className="btn btn-ghost" onClick={() => setOuvert(!ouvert)}>
          Récupérer
        </button>
      </div>
      {ouvert && (
        <div className="enligne-recup">
          <p className="muted small">Code de l’ancien téléphone :</p>
          <div className="search">
            <input
              value={tape}
              onChange={(ev) => setTape(ev.target.value)}
              placeholder="ABCD 2345"
              autoCapitalize="characters"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="go"
              onKeyDown={(ev) => {
                if (ev.key === 'Enter' && tape.trim() && !cherche) void recuperer()
              }}
            />
          </div>
          <button className="btn btn-primary btn-block" disabled={!tape.trim() || cherche} onClick={() => void recuperer()}>
            {cherche ? 'Recherche…' : 'Récupérer la progression'}
          </button>
        </div>
      )}
      {note && <p className="small center">{note}</p>}
    </div>
  )
}

function FeedbackPanelSettings() {
  const fb = useFeedback()
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const fresh = sinceReport(fb).length
  const waiting = unsent().length

  async function report() {
    setBusy(true)
    const r = await sendReport()
    setBusy(false)
    setNote(
      r === 'email'
        ? 'Rapport envoyé par e-mail.'
        : r === 'partage'
          ? 'Rapport partagé.'
          : r === 'copie'
            ? 'Rapport copié : colle-le dans un message.'
            : 'Rapport non envoyé.',
    )
  }

  return (
    <section className="panel">
      <h2>Feedback</h2>
      <p className="muted small">
        Touche la bulle en haut à droite de chaque page pour signaler un bug, du chinois faux ou une idée.
      </p>
      <div className="fb-count">
        <div>
          <b>{fb.items.length}</b>
          <span>au total</span>
        </div>
        <div>
          <b>{fresh}</b>
          <span>depuis le dernier rapport</span>
        </div>
        {canSend() && (
          <div>
            <b>{waiting}</b>
            <span>en attente d’envoi</span>
          </div>
        )}
      </div>
      {fresh >= REPORT_THRESHOLD && <p className="small fb-nudge">{fresh} feedbacks en attente : c’est le moment d’envoyer le rapport.</p>}
      <button className={'btn btn-block ' + (fresh >= REPORT_THRESHOLD ? 'btn-primary' : 'btn-ghost')} disabled={busy || !fb.items.length} onClick={report}>
        {busy ? 'Envoi…' : 'Envoyer le rapport'}
      </button>
      {note && <p className="small center">{note}</p>}
      {fb.items.length > 0 && (
        <details className="fb-preview">
          <summary className="muted small">Voir le rapport</summary>
          <pre>{buildReport(fresh ? sinceReport(fb) : fb.items)}</pre>
        </details>
      )}
    </section>
  )
}

/** Ce qui est prêt pour le mode avion : utile pour comprendre un souci sur l'iPhone. */
function HorsLigne() {
  const [e, setE] = useState<EtatHorsLigne | null>(null)
  const lire = () => void etatHorsLigne().then(setE)
  useEffect(lire, [])
  if (!e) return null
  const pret = e.module === 'actif' && e.controle && e.fichiers > 0
  const resume = pret
    ? 'L’app s’ouvre en mode avion.'
    : e.module === 'impossible'
      ? 'Ce navigateur ne peut pas garder l’app hors ligne.'
      : e.module === 'actif'
        ? 'Presque prête : ferme l’app complètement, puis rouvre-la avec du réseau.'
        : 'Pas encore prête : garde l’app ouverte quelques secondes avec du réseau.'
  return (
    <section className="panel">
      <h2>Hors ligne</h2>
      <p className={pret ? '' : 'hl-alerte'}>{resume}</p>
      <ul className="hl-liste muted small">
        <li>Module hors ligne : {{ actif: 'actif', installation: 'en installation', absent: 'absent', impossible: 'impossible' }[e.module]}{e.controle ? ', page prise en charge' : ', page non prise en charge'}</li>
        <li>Fichiers de l’app gardés : {e.fichiers}</li>
        <li>
          Sons gardés : {e.sons} / {e.sonsTotal}
          {e.sons < e.sonsTotal ? ' (les autres viennent avec le réseau)' : ''}
        </li>
        {e.mo !== null && <li>Place utilisée : {e.mo} Mo{e.persistant ? ', protégée' : ''}</li>}
        {e.erreur && <li>Erreur : {e.erreur}</li>}
      </ul>
      <button className="btn btn-ghost btn-block" onClick={lire}>
        Actualiser
      </button>
    </section>
  )
}
