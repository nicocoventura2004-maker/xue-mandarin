import { beforeEach, describe, expect, it, vi } from 'vitest'

type Opts = { onRegisteredSW: (u: string, r: unknown) => void; onNeedReload: () => void }

let opts: Opts
let listeners: Record<string, () => void>
let doc: { visibilityState: string; addEventListener: (n: string, f: () => void) => void }
const reload = vi.fn()
const update = vi.fn(async () => {})

async function boot() {
  vi.resetModules()
  vi.doMock('virtual:pwa-register', () => ({ registerSW: (o: Opts) => void (opts = o) }))
  const m = await import('../lib/update')
  m.startUpdates()
  opts.onRegisteredSW('/sw.js', { update })
  return m
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(1_000_000)
  reload.mockClear()
  update.mockClear()
  listeners = {}
  const add = (n: string, f: () => void) => void (listeners[n] = f)
  doc = { visibilityState: 'visible', addEventListener: add }
  vi.stubGlobal('document', doc)
  vi.stubGlobal('window', { addEventListener: add, location: { reload } })
})

describe('mises à jour', () => {
  it('cherche une mise à jour au retour dans l’app, pas quand on la quitte', async () => {
    await boot()
    vi.advanceTimersByTime(60_000)
    doc.visibilityState = 'hidden'
    listeners.visibilitychange()
    expect(update).not.toHaveBeenCalled()
    doc.visibilityState = 'visible'
    listeners.visibilitychange()
    listeners.pageshow()
    expect(update).toHaveBeenCalledTimes(1)
  })

  it('s’applique tout de suite si rien n’est en cours', async () => {
    await boot()
    opts.onNeedReload()
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('attend la fin de la session', async () => {
    const m = await boot()
    m.setUpdateBusy(true)
    opts.onNeedReload()
    expect(reload).not.toHaveBeenCalled()
    m.setUpdateBusy(false)
    expect(reload).toHaveBeenCalledTimes(1)
  })
})
