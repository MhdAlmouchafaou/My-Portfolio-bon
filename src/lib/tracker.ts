/**
 * MHD portfolio — privacy-friendly first-party analytics tracker.
 *
 * Sends page views + session info to your own Supabase (via the `track_event`
 * RPC). No cookies; a random session key is kept in localStorage. Geo is a
 * best-effort lookup from a free IP API. Safe no-op if env vars are missing.
 *
 * Usage (in main.tsx): import { initTracker } from '@/lib/tracker'; initTracker()
 */

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined

const SESSION_KEY_STORE = 'mhd_sess'
const SESSION_TTL = 30 * 60 * 1000 // 30 min inactivity = new session

type Geo = { country: string; country_code: string; city: string }

let geoCache: Geo | null = null
let currentPath = ''
let pageEnter = 0

/* ----------------------------- environment ------------------------------- */

function detectDevice(): 'mobile' | 'tablet' | 'desktop' {
  const ua = navigator.userAgent
  if (/iPad|Tablet|PlayBook|Silk/.test(ua)) return 'tablet'
  if (/Mobi|Android|iPhone|iPod/.test(ua)) return 'mobile'
  return 'desktop'
}

function detectOS(): string {
  const ua = navigator.userAgent
  if (/Windows/.test(ua)) return 'Windows'
  if (/Android/.test(ua)) return 'Android'
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS'
  if (/Mac OS X/.test(ua)) return 'macOS'
  if (/Linux/.test(ua)) return 'Linux'
  return 'Autre'
}

function detectBrowser(): string {
  const ua = navigator.userAgent
  if (/Edg\//.test(ua)) return 'Edge'
  if (/OPR\/|Opera/.test(ua)) return 'Opera'
  if (/Chrome\//.test(ua) && !/Edg/.test(ua)) return 'Chrome'
  if (/Firefox\//.test(ua)) return 'Firefox'
  if (/Safari\//.test(ua) && !/Chrome/.test(ua)) return 'Safari'
  return 'Autre'
}

function getSessionKey(): string {
  try {
    const raw = localStorage.getItem(SESSION_KEY_STORE)
    if (raw) {
      const { key, ts } = JSON.parse(raw)
      if (key && Date.now() - ts < SESSION_TTL) {
        localStorage.setItem(
          SESSION_KEY_STORE,
          JSON.stringify({ key, ts: Date.now() }),
        )
        return key
      }
    }
  } catch {
    /* ignore */
  }
  const key =
    'k_' + Math.random().toString(36).slice(2) + Date.now().toString(36)
  try {
    localStorage.setItem(SESSION_KEY_STORE, JSON.stringify({ key, ts: Date.now() }))
  } catch {
    /* ignore */
  }
  return key
}

async function getGeo(): Promise<Geo> {
  if (geoCache) return geoCache
  try {
    const res = await fetch('https://ipapi.co/json/')
    if (res.ok) {
      const j = await res.json()
      geoCache = {
        country: j.country_name ?? '',
        country_code: j.country_code ?? '',
        city: j.city ?? '',
      }
      return geoCache
    }
  } catch {
    /* ignore */
  }
  geoCache = { country: '', country_code: '', city: '' }
  return geoCache
}

function utm(name: string): string {
  return new URLSearchParams(window.location.search).get('utm_' + name) ?? ''
}

/* ------------------------------- sending --------------------------------- */

async function send(path: string, durationMs: number) {
  if (!SUPABASE_URL || !SUPABASE_ANON) return
  const geo = await getGeo()
  const referrer = document.referrer || ''
  let referrerHost = ''
  try {
    referrerHost = referrer ? new URL(referrer).hostname : '(direct)'
  } catch {
    referrerHost = '(direct)'
  }

  const payload = {
    session_key: getSessionKey(),
    path,
    title: document.title,
    referrer,
    referrer_host: referrerHost,
    device: detectDevice(),
    os: detectOS(),
    browser: detectBrowser(),
    screen: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language || '',
    country: geo.country,
    country_code: geo.country_code,
    city: geo.city,
    utm_source: utm('source'),
    utm_medium: utm('medium'),
    utm_campaign: utm('campaign'),
    duration_ms: Math.max(0, Math.round(durationMs)),
  }

  try {
    await fetch(`${SUPABASE_URL}/rest/v1/rpc/track_event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON,
        Authorization: `Bearer ${SUPABASE_ANON}`,
      },
      body: JSON.stringify({ payload }),
      keepalive: true,
    })
  } catch {
    /* network errors are non-fatal for analytics */
  }
}

/** Flush the time spent on the current page, then arm the next one. */
function flush(nextPath: string) {
  if (currentPath && pageEnter) {
    send(currentPath, Date.now() - pageEnter)
  }
  currentPath = nextPath
  pageEnter = Date.now()
}

/* ------------------------------- public API ------------------------------ */

export function initTracker() {
  if (typeof window === 'undefined') return
  // Don't track the admin or localhost previews of it.
  currentPath = location.pathname
  pageEnter = Date.now()

  // First page view (duration filled on the next navigation / unload).
  send(currentPath, 0)

  // SPA navigations: patch history + listen to popstate.
  const wrap = (type: 'pushState' | 'replaceState') => {
    const orig = history[type]
    return function (this: History, ...args: Parameters<History['pushState']>) {
      const ret = orig.apply(this, args)
      if (location.pathname !== currentPath) flush(location.pathname)
      return ret
    }
  }
  history.pushState = wrap('pushState')
  history.replaceState = wrap('replaceState')
  window.addEventListener('popstate', () => {
    if (location.pathname !== currentPath) flush(location.pathname)
  })

  // Final flush when leaving / hiding the tab.
  const onLeave = () => {
    if (currentPath && pageEnter) send(currentPath, Date.now() - pageEnter)
    pageEnter = Date.now()
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') onLeave()
  })
  window.addEventListener('pagehide', onLeave)
}
