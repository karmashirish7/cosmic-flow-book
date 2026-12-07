/**
 * Bookings → Astro Consult dashboard.
 *
 * The browser talks only to these two routes; this Worker adds the secret
 * API key (PLATFORM_API_KEY, set with `npx wrangler secret put`) and forwards
 * the request to the platform (PLATFORM_API_URL). The key never reaches the
 * browser.
 *
 *   GET  /api/booking/slots?service=<name>&date=YYYY-MM-DD → free times (Nepal time)
 *   POST /api/booking                                     → hold the slot in the dashboard
 *
 * If the platform isn't configured, both answer 503 and the site falls back
 * to its old behaviour (fixed time list, WhatsApp only).
 */

export interface BookingEnv {
  PLATFORM_API_URL?: string
  PLATFORM_API_KEY?: string
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

const DATE = /^\d{4}-\d{2}-\d{2}$/
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function platform(env: BookingEnv): { base: string; key: string } | null {
  const base = env.PLATFORM_API_URL?.trim().replace(/\/$/, '')
  const key = env.PLATFORM_API_KEY?.trim()
  return base && key ? { base, key } : null
}

async function forward(p: { base: string; key: string }, path: string, init: RequestInit, ip: string | null) {
  const headers = new Headers(init.headers)
  headers.set('Authorization', `Bearer ${p.key}`)
  if (ip) headers.set('X-Client-IP', ip)
  try {
    const res = await fetch(`${p.base}${path}`, { ...init, headers })
    const body = await res.json().catch(() => ({ error: { code: 'FAILED', message: 'Unexpected reply.' } }))
    return json(body, res.status)
  } catch {
    return json({ error: { code: 'UNREACHABLE', message: 'Booking calendar is unreachable.' } }, 503)
  }
}

export async function handleBooking(req: Request, env: BookingEnv, url: URL): Promise<Response> {
  const p = platform(env)
  if (!p) return json({ error: { code: 'NOT_CONFIGURED', message: 'Booking calendar is not connected.' } }, 503)
  const ip = req.headers.get('CF-Connecting-IP')

  if (url.pathname === '/api/booking/slots') {
    if (req.method !== 'GET') return json({ error: { code: 'METHOD', message: 'Use GET.' } }, 405)
    const service = str(url.searchParams.get('service'), 120)
    const date = url.searchParams.get('date') ?? ''
    if (!service || !DATE.test(date)) return json({ error: { code: 'INVALID_INPUT', message: 'Send service and date.' } }, 400)
    const qs = new URLSearchParams({ service, date })
    return forward(p, `/api/v1/slots?${qs}`, { method: 'GET' }, ip)
  }

  if (url.pathname === '/api/booking') {
    if (req.method !== 'POST') return json({ error: { code: 'METHOD', message: 'Use POST.' } }, 405)
    // Only our own pages may post here.
    const origin = req.headers.get('Origin')
    if (origin && origin !== url.origin) return json({ error: { code: 'FORBIDDEN', message: 'Not allowed.' } }, 403)
    if (Number(req.headers.get('Content-Length') ?? 0) > 20_000) return json({ error: { code: 'TOO_LARGE', message: 'Too large.' } }, 413)

    const b = (await req.json().catch(() => null)) as Record<string, unknown> | null
    if (!b || typeof b !== 'object') return json({ error: { code: 'INVALID_INPUT', message: 'Send JSON.' } }, 400)
    const date = str(b.date, 10)
    const time = str(b.time, 5)
    const birthTime = str(b.birthTime, 5)
    if (!DATE.test(date) || !TIME.test(time)) return json({ error: { code: 'INVALID_INPUT', message: 'Pick a date and time.' } }, 400)

    const region = b.region === 'international' ? 'international' : 'nepal'
    const notes = [
      'Booked on astrokarmaz.com',
      region === 'nepal' ? 'Client in Nepal' : 'Client outside Nepal',
      str(b.amountLabel, 40) ? `Price shown: ${str(b.amountLabel, 40)}` : '',
      b.accurateTime === 'no' ? 'Birth time is approximate' : '',
      str(b.notes, 1500) ? `Client notes: ${str(b.notes, 1500)}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const payload = {
      service: str(b.service, 120),
      date,
      time,
      client_name: str(b.name, 120),
      client_email: str(b.email, 200),
      client_phone: str(b.phone, 40),
      dob: str(b.dob, 10),
      birth_time: TIME.test(birthTime) ? birthTime : '',
      birth_place: str(b.birthPlace, 200),
      birth_timezone: str(b.birthTimezone, 64) || 'Asia/Kathmandu',
      notes,
      recording_consent: false,
    }
    return forward(
      p,
      '/api/v1/bookings',
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) },
      ip,
    )
  }

  return json({ error: { code: 'NOT_FOUND', message: 'Not found.' } }, 404)
}
