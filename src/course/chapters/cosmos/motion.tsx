import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { SKY, polar } from '@/course/kit/svg'
import { Ball, EarthBall, MoonBall, StarField, SunDisc } from './bodies'
import { useTicker } from './anim'
import { GRAHAS, swatchOf, type GrahaId } from '@/course/data/grahas'
import { RASHIS } from '@/course/data/rashis'
import { AYANAMSHA_J2000, dateOf, helio, jdOf, marsFromEarth, type Vec3 } from './orbits'
import { digits, useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

/** Runs a clock in "days" while playing. */
function useDayClock(daysPerSecond: number, playing: boolean) {
  const [days, setDays] = useState(0)
  const last = useRef<number | null>(null)
  useEffect(() => {
    if (!playing) { last.current = null; return }
    let raf = 0
    const tick = (now: number) => {
      if (last.current != null) setDays(d => d + ((now - last.current!) / 1000) * daysPerSecond)
      last.current = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, daysPerSecond])
  return [days, setDays] as const
}

// Geocentric longitude (degrees) of each graha after `d` days, from an example start.
// The planets go round the Sun on circles at their real distances and periods, and we look from the Earth:
// that is what makes Mercury, Venus, Mars, Jupiter and Saturn sometimes appear to go backwards.
const HELIO: Partial<Record<GrahaId, { a: number; T: number; L0: number }>> = {
  me: { a: 0.387, T: 87.97, L0: 60 },
  ve: { a: 0.723, T: 224.7, L0: 200 },
  ma: { a: 1.524, T: 687, L0: 70 },
  ju: { a: 5.203, T: 4332.6, L0: 140 },
  sa: { a: 9.537, T: 10759, L0: 320 },
}
function longitude(id: GrahaId, d: number): number {
  const rad = Math.PI / 180
  const e = (190 + (360 * d) / 365.256) * rad // the Earth seen from the Sun
  let L: number
  if (id === 'su') L = 10 + (360 * d) / 365.256
  else if (id === 'mo') L = 200 + 13.176 * d
  else if (id === 'ra') L = 250 - 0.0529 * d
  else if (id === 'ke') L = 70 - 0.0529 * d
  else {
    const h = HELIO[id]!
    const p = (h.L0 + (360 * d) / h.T) * rad
    L = Math.atan2(h.a * Math.sin(p) - Math.sin(e), h.a * Math.cos(p) - Math.cos(e)) / rad
  }
  return ((L % 360) + 360) % 360
}

const RACE_SPEEDS = [
  { dps: 1, label: { en: '1 day / s', ne: '१ दिन / से.' } },
  { dps: 30, label: { en: '1 month / s', ne: '१ महिना / से.' } },
  { dps: 365, label: { en: '1 year / s', ne: '१ वर्ष / से.' } },
]

/** A graha's dot: shaded, with Ketu split black and white. */
function GrahaDot({ id, x, y, r }: { id: GrahaId; x: number; y: number; r: number }) {
  const g = GRAHAS.find(k => k.id === id)!
  if (id === 'ke') {
    return (
      <g>
        <circle cx={x} cy={y} r={r} fill="#f4f4f4" />
        <path d={`M${x - r * 0.707} ${y - r * 0.707} A${r} ${r} 0 0 0 ${x + r * 0.707} ${y + r * 0.707} Z`} fill="#111" />
        <circle cx={x} cy={y} r={r} fill="none" stroke="#888" strokeWidth="0.8" />
      </g>
    )
  }
  return <Ball cx={x} cy={y} r={r} color={g.color} light={135} night={0.4} />
}

/** Interactive: all nine grahas moving round the twelve rashis at their real average speeds. */
export function ZodiacRace() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [speed, setSpeed] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [days, setDays] = useDayClock(RACE_SPEEDS[speed].dps, playing)
  // Each graha on its own track, fastest inside.
  const tracks: GrahaId[] = ['sa', 'ju', 'ra', 'ke', 'ma', 've', 'me', 'su', 'mo']
  // The trail shows where each graha was over the last 0.8 seconds of animation.
  const span = RACE_SPEEDS[speed].dps * 0.8
  const motionOf = (id: GrahaId) => {
    let d = longitude(id, days + 0.5) - longitude(id, days - 0.5)
    if (d > 180) d -= 360
    if (d < -180) d += 360
    return d
  }

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-lg rounded-xl" role="img"
        aria-label={t('The nine grahas moving through the rashis', 'राशिहरूमा घुमिरहेका नवग्रह')}>
        <rect width="400" height="400" fill={SKY} />
        <StarField n={70} seed={5} />
        {RASHIS.map((r, i) => {
          const a0 = 90 + i * 30, a1 = a0 + 30
          const [x0, y0] = polar(200, 200, 192, a0), [x1, y1] = polar(200, 200, 192, a1)
          const [x2, y2] = polar(200, 200, 162, a1), [x3, y3] = polar(200, 200, 162, a0)
          const [lx, ly] = polar(200, 200, 177, a0 + 15)
          const [ix, iy] = polar(200, 200, 60, a0), [ox, oy] = polar(200, 200, 162, a0)
          return (
            <g key={i}>
              <path d={`M${x0} ${y0} A192 192 0 0 0 ${x1} ${y1} L${x2} ${y2} A162 162 0 0 1 ${x3} ${y3} Z`}
                fill={ELEMENT[i % 4]} fillOpacity="0.22" stroke="#fff" strokeOpacity="0.18" />
              <line x1={ix} y1={iy} x2={ox} y2={oy} stroke="#fff" strokeOpacity="0.08" />
              <text x={lx} y={ly + 4} textAnchor="middle" fill="#fff" fillOpacity="0.85" fontSize="10">{r.name[lang]}</text>
            </g>
          )
        })}
        {tracks.map((id, k) => {
          const g = GRAHAS.find(x => x.id === id)!
          const r = 66 + k * 11
          const lon = longitude(id, days)
          const [x, y] = polar(200, 200, r, 90 + lon)
          // Trail: sample back in time, unwrap, and cap it at 300° so fast grahas don't draw a full ring.
          const N = 16
          const pts: [number, number][] = []
          let prev = lon, acc = lon
          for (let j = 0; j <= N; j++) {
            const l = longitude(id, days - (span * j) / N)
            let dl = l - prev
            if (dl > 180) dl -= 360
            if (dl < -180) dl += 360
            acc += dl
            prev = l
            if (Math.abs(acc - lon) > 300) break
            pts.push(polar(200, 200, r, 90 + acc))
          }
          const vakri = id !== 'ra' && id !== 'ke' && motionOf(id) < 0
          return (
            <g key={id}>
              <circle cx="200" cy="200" r={r} fill="none" stroke={g.color} strokeOpacity="0.1" />
              {playing && !reduce && pts.slice(1).map((p, j) => (
                <line key={j} x1={pts[j][0]} y1={pts[j][1]} x2={p[0]} y2={p[1]} stroke={id === 'ke' ? '#ddd' : g.color}
                  strokeWidth="3.5" strokeLinecap="round" strokeOpacity={0.55 * (1 - j / N)} />
              ))}
              <GrahaDot id={id} x={x} y={y} r={6.5} />
              <text x={x} y={y + 2.6} textAnchor="middle" fontSize="6.5" fontWeight="700" fill={id === 'ke' || id === 'ra' ? '#fff' : '#111'}
                stroke={id === 'ke' ? '#000' : 'none'} strokeWidth="1.6" paintOrder="stroke">{g.abbr[lang]}</text>
              {vakri && (
                <g>
                  <circle cx={x + 7} cy={y - 7} r="4.5" fill="#d64545" />
                  <text x={x + 7} y={y - 5} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff">{t('R', 'व')}</text>
                </g>
              )}
            </g>
          )
        })}
        <EarthBall cx={200} cy={200} r={20} light={135} spinSeconds={4} />
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button type="button" onClick={() => setDays(0)} aria-label={t('Reset', 'सुरुमा फर्काउनुहोस्')}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground">
          <RotateCcw className="h-4 w-4" />
        </button>
        {RACE_SPEEDS.map((s, i) => (
          <button key={i} onClick={() => { setSpeed(i); setPlaying(true) }} aria-pressed={speed === i}
            className={cn('rounded-full border px-3 py-1 text-sm', speed === i ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground')}>
            {s.label[lang]}
          </button>
        ))}
        <span className="ml-2 text-sm tabular-nums text-muted-foreground">
          {t(`Day ${Math.floor(days)}`, `दिन ${digits(Math.floor(days), lang)}`)}
        </span>
      </div>

      <div className="mx-auto mt-4 grid max-w-lg grid-cols-3 gap-1.5 text-xs">
        {(['su', 'mo', 'ma', 'me', 'ju', 've', 'sa', 'ra', 'ke'] as GrahaId[]).map(id => {
          const g = GRAHAS.find(x => x.id === id)!
          const lon = longitude(id, days)
          const vakri = id !== 'ra' && id !== 'ke' && motionOf(id) < 0
          return (
            <div key={id} className="flex items-center gap-1.5 rounded-lg bg-secondary/50 px-2 py-1.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/15" style={{ background: swatchOf(g) }} />
              <span className="leading-tight">
                <span className="font-medium">{g.name[lang].split(' (')[0]}</span>{' '}
                <span className="text-muted-foreground">{RASHIS[Math.floor(lon / 30)].name[lang]} {digits(Math.floor(lon % 30), lang)}°</span>
                {vakri && <span className="ml-1 font-semibold text-red-600">{t('(R)', '(वक्री)')}</span>}
              </span>
            </div>
          )
        })}
      </div>
      <p className="mx-auto mt-2 max-w-lg text-center text-xs text-muted-foreground">
        {t('The coloured tail shows how far each graha moved in the last moment. A red R means it looks retrograde (vakri) right now.',
          'रंगीन पुच्छरले हरेक ग्रह भर्खरै कति सर्‍यो देखाउँछ। रातो "व" भनेको अहिले वक्री देखिएको हो।')}
      </p>
    </div>
  )
}

// Fire, earth, air, water: the rashis repeat this cycle from Mesha.
const ELEMENT = ['#e2553f', '#5f9a4a', '#e8c547', '#3b82c4']

// ─── Retrograde Mars, from real orbits ───────────────────────────────────────

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ne: ['जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर'],
}
// Three real retrogrades of Mars. Each draws a different shape in the sky.
const RETRO_RUNS = [
  { id: '2020', label: { en: '2020', ne: '२०२०' }, from: jdOf(2020, 5, 25), to: jdOf(2021, 1, 25) },
  { id: '2022', label: { en: '2022–23', ne: '२०२२–२३' }, from: jdOf(2022, 7, 20), to: jdOf(2023, 3, 25) },
  { id: '2024', label: { en: '2024–25', ne: '२०२४–२५' }, from: jdOf(2024, 8, 1), to: jdOf(2025, 4, 30) },
]
const SKY_W = 32 // degrees of sky across the right-hand panel
const TILT_X = 10 // the tilt of Mars' orbit is drawn this many times steeper on the left
const unwrap = (a: number, c: number) => ((a - c + 540) % 360) - 180
// A fixed scatter of background stars in sidereal longitude/latitude.
const SKY_STARS = Array.from({ length: 2600 }, (_, i) => {
  const h = (k: number) => { const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v) }
  const m = h(3.7)
  return { lon: h(12.9898) * 360, lat: (h(78.233) - 0.5) * 70, r: m > 0.97 ? 1.8 : m > 0.85 ? 1.2 : 0.7, o: 0.3 + h(5.1) * 0.6 }
})

/** Precomputed facts about one retrograde: where it happens, and when Mars stands still. */
function studyRun(from: number, to: number) {
  const days: { jd: number; lon: number; lat: number; rate: number }[] = []
  let prev = marsFromEarth(from - 1).lon
  for (let jd = from; jd <= to; jd += 1) {
    const p = marsFromEarth(jd)
    days.push({ jd, lon: p.lon, lat: p.lat, rate: unwrap(p.lon, prev) })
    prev = p.lon
  }
  const stations = days.filter((d, i) => i > 0 && Math.sign(d.rate) !== Math.sign(days[i - 1].rate))
  const retro = days.filter(d => d.rate < 0)
  const cLon = stations.length === 2 ? (stations[0].lon + unwrap(stations[1].lon, stations[0].lon) / 2) : retro[0].lon
  const cLat = retro.reduce((s, d) => s + d.lat, 0) / retro.length
  return { stations, cLon: (cLon + 360) % 360, cLat }
}

/**
 * Interactive: why Mars seems to go backwards. Left: the real orbits of the Earth and Mars, seen from a little above,
 * Mars' orbit tilted. Right: the same days as seen from the Earth against the stars. Earth overtakes Mars on the inside,
 * Mars stops, goes back, stops and goes on, and because its orbit is tilted the path opens into a loop or a zigzag.
 */
export function RetrogradeDemo() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [runIdx, setRunIdx] = useState(2)
  const run = RETRO_RUNS[runIdx]
  const study = useMemo(() => studyRun(run.from, run.to), [run])
  const [jd, setJd] = useState(run.from)
  const [playing, setPlaying] = useState(!reduce)

  const now = marsFromEarth(jd)
  const rate = unwrap(marsFromEarth(jd + 0.5).lon, marsFromEarth(jd - 0.5).lon)
  const still = Math.abs(rate) < 0.04
  const retro = rate < 0
  // Slow down while Mars is retrograde: the stretch between the two stops always plays for 10 seconds.
  const retroDays = study.stations.length === 2 ? study.stations[1].jd - study.stations[0].jd : 75
  const inRetro = study.stations.length === 2 && jd >= study.stations[0].jd && jd < study.stations[1].jd
  useTicker(playing && !reduce, dt => setJd(j => {
    const n = j + dt * (inRetro || still ? retroDays / 10 : 22)
    if (n >= run.to) { setPlaying(false); return run.to }
    return n
  }))
  const choose = (i: number) => { setRunIdx(i); setJd(RETRO_RUNS[i].from); setPlaying(true) }

  // ── Left: orbits, seen 50° above the plane of the Earth's orbit, turned so the Earth passes Mars on the right,
  // where the gap between the two orbits is seen at full width.
  const S = 108, ELEV = (50 * Math.PI) / 180
  const turn = ((study.cLon + AYANAMSHA_J2000) * Math.PI) / 180
  const view = (v: Vec3) => {
    const X = v.x * Math.cos(-turn) - v.y * Math.sin(-turn)
    const Y = v.x * Math.sin(-turn) + v.y * Math.cos(-turn)
    return { x: 200 + S * X, y: 196 - S * (Y * Math.sin(ELEV) + v.z * TILT_X * Math.cos(ELEV)), ground: 196 - S * Y * Math.sin(ELEV), back: Y > 0, z: v.z }
  }
  const orbitPts = (planet: 'earth' | 'mars', period: number) =>
    Array.from({ length: 97 }, (_, k) => view(helio(planet, jd + (k * period) / 96)))
  const eOrbit = orbitPts('earth', 365.256), mOrbit = orbitPts('mars', 686.98)
  const E = view(helio('earth', jd)), M = view(helio('mars', jd))
  const trailDays = Array.from({ length: 50 }, (_, k) => jd - k * 4).filter(d => d >= run.from)
  const sunAngle = (p: { x: number; y: number }) => (Math.atan2(-(196 - p.y), 200 - p.x) * 180) / Math.PI
  // Sight line from the Earth through Mars, carried on to the edge.
  const dx = M.x - E.x, dy = M.y - E.y, len = Math.hypot(dx, dy) || 1
  const far = { x: E.x + (dx / len) * 600, y: E.y + (dy / len) * 600 }

  // ── Right: the sky seen from the Earth. East (increasing longitude) is to the left, as when facing south.
  const K = 400 / SKY_W
  const sky = (lon: number, lat: number) => ({ x: 200 - unwrap(lon, study.cLon) * K, y: 200 - (lat - study.cLat) * K })
  const inSky = (p: { x: number; y: number }) => p.x > -10 && p.x < 410 && p.y > -10 && p.y < 410
  const trail = useMemo(() => {
    const pts: { x: number; y: number; retro: boolean; age: number }[] = []
    for (let d = run.from; d <= jd; d += 3) {
      const a = marsFromEarth(d), b = marsFromEarth(d + 1)
      pts.push({ ...sky(a.lon, a.lat), retro: unwrap(b.lon, a.lon) < 0, age: jd - d })
    }
    return pts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Math.floor(jd / 3), run])
  const marsSky = sky(now.lon, now.lat)
  const glow = Math.min(9, 3 + 2.6 / now.dist)
  const date = dateOf(jd)
  const dateText = lang === 'ne'
    ? `${digits(date.getUTCDate(), lang)} ${MONTHS.ne[date.getUTCMonth()]} ${digits(date.getUTCFullYear(), lang)}`
    : `${date.getUTCDate()} ${MONTHS.en[date.getUTCMonth()]} ${date.getUTCFullYear()}`
  const rashiAt = (lon: number) => RASHIS[Math.floor(lon / 30) % 12].name[lang]
  const reached = study.stations.filter(s => s.jd <= jd)
  const boundaries = [0, 1, 2].map(k => Math.round((study.cLon - 15) / 30) * 30 + (k - 1) * 30).filter(b => Math.abs(unwrap(b, study.cLon)) < SKY_W / 2)

  const status = still ? t('Mars stands still (stationary)', 'मंगल स्थिर (स्तम्भित)')
    : retro ? t('Mars is retrograde (vakri)', 'मंगल वक्री') : t('Mars moves forward (margi)', 'मंगल मार्गी')
  const statusColor = still ? '#ffd36e' : retro ? '#ff6b6b' : '#9fe0b0'

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
        {RETRO_RUNS.map((r, i) => (
          <button key={r.id} onClick={() => choose(i)} aria-pressed={runIdx === i}
            className={cn('rounded-full border px-3 py-1 text-sm', runIdx === i ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground')}>
            {t('Mars retrograde', 'मंगल वक्री')} {r.label[lang]}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* Left: the orbits */}
        <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={t('Earth overtaking Mars', 'पृथ्वीले मंगललाई उछिनेको')}>
          <defs><clipPath id="rd-clip"><rect width="400" height="400" rx="12" /></clipPath></defs>
          <g clipPath="url(#rd-clip)">
            <rect width="400" height="400" fill={SKY} />
            <StarField n={80} seed={7} />
            <ellipse cx="200" cy="196" rx={S * 1.85} ry={S * 1.85 * Math.sin(ELEV)} fill="#f5b83d" fillOpacity="0.04" stroke="#f5b83d" strokeOpacity="0.25" strokeDasharray="3 5" />
            <polyline points={eOrbit.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#5ea5e8" strokeOpacity="0.7" strokeWidth="1.5" />
            {mOrbit.slice(1).map((p, k) => (
              <line key={k} x1={mOrbit[k].x} y1={mOrbit[k].y} x2={p.x} y2={p.y} stroke="#e2553f" strokeWidth="1.8"
                strokeOpacity={p.z >= 0 ? 0.9 : 0.4} strokeDasharray={p.z >= 0 ? undefined : '4 4'} />
            ))}
            {/* stems from Mars' orbit down to the plane show the tilt */}
            {mOrbit.filter((_, k) => k % 8 === 0).map((p, k) => (
              <line key={k} x1={p.x} y1={p.y} x2={p.x} y2={p.ground} stroke="#e2553f" strokeOpacity="0.3" />
            ))}
            {trailDays.map((d, k) => {
              const e = view(helio('earth', d)), m = view(helio('mars', d))
              const r = unwrap(marsFromEarth(d + 1).lon, marsFromEarth(d).lon) < 0
              return (
                <g key={k} opacity={1 - k / 50}>
                  <circle cx={e.x} cy={e.y} r="1.6" fill="#9cc8f0" />
                  <circle cx={m.x} cy={m.y} r="1.8" fill={r ? '#ff6b6b' : '#ffb19f'} />
                </g>
              )
            })}
            <line x1={E.x} y1={E.y} x2={far.x} y2={far.y} stroke={statusColor} strokeOpacity="0.6" strokeWidth="1.3" />
            {M.back && <Ball cx={M.x} cy={M.y} r={6} color="#e2553f" light={sunAngle(M)} />}
            {E.back && <EarthBall cx={E.x} cy={E.y} r={7} light={sunAngle(E)} spinSeconds={2} />}
            <SunDisc cx={200} cy={196} r={14} />
            {!M.back && <Ball cx={M.x} cy={M.y} r={6} color="#e2553f" light={sunAngle(M)} />}
            {!E.back && <EarthBall cx={E.x} cy={E.y} r={7} light={sunAngle(E)} spinSeconds={2} />}
            <line x1={M.x} y1={M.y} x2={M.x} y2={M.ground} stroke="#ff9b8a" strokeDasharray="2 2" />
            <text x={E.x} y={E.y + 19} textAnchor="middle" fill="#9cc8f0" fontSize="10" stroke={SKY} strokeWidth="3" paintOrder="stroke">{t('Earth', 'पृथ्वी')}</text>
            <text x={M.x} y={M.y - 11} textAnchor="middle" fill="#ff9b8a" fontSize="10" stroke={SKY} strokeWidth="3" paintOrder="stroke">{t('Mars', 'मंगल')}</text>
            <text x="12" y="20" fill="#fff" fillOpacity="0.85" fontSize="11" fontWeight="600">{t('The orbits, from a little above', 'कक्षहरू, अलि माथिबाट')}</text>
            <text x="12" y="35" fill="#ff9b8a" fillOpacity="0.8" fontSize="9.5">{t(`Mars' orbit is tilted 1.85°, drawn ${TILT_X}× steeper`, `मंगलको कक्ष १.८५° झुकेको, ${digits(TILT_X, lang)} गुणा ठाडो देखाइएको`)}</text>
            <text x="12" y="48" fill="#fff" fillOpacity="0.5" fontSize="9.5">{t('solid: above the Earth’s plane · dashed: below', 'ठोस: पृथ्वीको समतलभन्दा माथि · धर्को: तल')}</text>
            <text x="200" y="388" textAnchor="middle" fill="#fff" fillOpacity="0.75" fontSize="10.5">
              {retro || still ? t('Earth is passing Mars on the inside lane', 'पृथ्वीले भित्री लेनबाट मंगललाई उछिन्दैछ') : t('Real orbits: both ellipses, true speeds', 'वास्तविक कक्ष: दुवै अण्डाकार, वास्तविक गति')}
            </text>
          </g>
        </svg>

        {/* Right: the sky from the Earth */}
        <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={t('Mars against the stars, seen from the Earth', 'पृथ्वीबाट ताराहरूबीच देखिने मंगल')}>
          <defs>
            <linearGradient id="rd-night" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#03041a" /><stop offset="0.6" stopColor="#0b1030" /><stop offset="1" stopColor="#1a1d45" />
            </linearGradient>
            <radialGradient id="rd-mars"><stop offset="0" stopColor="#ffd2b8" /><stop offset="0.35" stopColor="#ff7a4d" stopOpacity="0.8" /><stop offset="1" stopColor="#ff5a2e" stopOpacity="0" /></radialGradient>
            <clipPath id="rd-sky"><rect width="400" height="400" rx="12" /></clipPath>
          </defs>
          <g clipPath="url(#rd-sky)">
            <rect width="400" height="400" fill="url(#rd-night)" />
            {SKY_STARS.map((st, i) => {
              const p = sky(st.lon, st.lat)
              return inSky(p) ? <circle key={i} cx={p.x} cy={p.y} r={st.r} fill="#fff" opacity={st.o} /> : null
            })}
            {(() => { const y = sky(study.cLon, 0).y; return y > 0 && y < 400 ? (
              <g>
                <line x1="0" x2="400" y1={y} y2={y} stroke="#f5b83d" strokeOpacity="0.45" strokeDasharray="6 5" />
                <text x="8" y={y + 13} fill="#f5b83d" fillOpacity="0.8" fontSize="9.5">{t('ecliptic (Sun’s path)', 'क्रान्तिवृत्त (सूर्यको बाटो)')}</text>
              </g>) : null })()}
            {boundaries.map(b => {
              const x = sky(b, 0).x
              return (
                <g key={b}>
                  <line x1={x} x2={x} y1="0" y2="400" stroke="#fff" strokeOpacity="0.18" strokeDasharray="2 6" />
                  <text x={x + 6} y="384" fill="#fff" fillOpacity="0.6" fontSize="10">{rashiAt((b + 359) % 360)}</text>
                  <text x={x - 6} y="384" textAnchor="end" fill="#fff" fillOpacity="0.6" fontSize="10">{rashiAt(b % 360)}</text>
                </g>
              )
            })}
            {trail.map((p, i) => inSky(p) && (
              <circle key={i} cx={p.x} cy={p.y} r={p.retro ? 2.6 : 2.2} fill={p.retro ? '#ff6b6b' : '#ffb19f'} opacity={Math.max(0.35, 1 - p.age / 400)} />
            ))}
            {reached.map((s, i) => {
              const p = sky(s.lon, s.lat)
              return (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="6" fill="none" stroke="#ffd36e" strokeWidth="1.5" />
                  <text x={p.x} y={p.y + (i === 0 ? -11 : 19)} textAnchor="middle" fill="#ffd36e" fontSize="9.5" stroke="#03041a" strokeWidth="3" paintOrder="stroke">
                    {i === 0 ? t('stops, turns back', 'रोकिन्छ, फर्कन्छ') : t('stops, goes on', 'रोकिन्छ, अघि बढ्छ')}
                  </text>
                </g>
              )
            })}
            {inSky(marsSky) ? (
              <g>
                <circle cx={marsSky.x} cy={marsSky.y} r={glow * 2.4} fill="url(#rd-mars)" />
                <circle cx={marsSky.x} cy={marsSky.y} r={glow * 0.55} fill="#ffe0cc" />
              </g>
            ) : (
              <text x={marsSky.x < 0 ? 12 : 388} y="54" textAnchor={marsSky.x < 0 ? 'start' : 'end'} fill="#ff9b8a" fontSize="11">
                {marsSky.x < 0 ? t('← Mars has moved on east', '← मंगल पूर्वतिर अघि बढ्यो') : t('Mars is coming from the west →', 'मंगल पश्चिमबाट आउँदैछ →')}
              </text>
            )}
            <text x="12" y="20" fill="#fff" fillOpacity="0.85" fontSize="11" fontWeight="600">{t('The night sky from the Earth', 'पृथ्वीबाट रातको आकाश')}</text>
            <text x="12" y="35" fill="#fff" fillOpacity="0.55" fontSize="9.5">{t('← east', '← पूर्व')}</text>
            <text x="388" y="35" textAnchor="end" fill="#fff" fillOpacity="0.55" fontSize="9.5">{t('west →', 'पश्चिम →')}</text>
            <text x="388" y="20" textAnchor="end" fill="#fff" fillOpacity="0.85" fontSize="11">{dateText}</text>
            <text x="200" y="362" textAnchor="middle" fontSize="14" fontWeight="700" fill={statusColor} stroke="#03041a" strokeWidth="3" paintOrder="stroke">{status}</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
        <button type="button" onClick={() => (jd >= run.to ? choose(runIdx) : setPlaying(p => !p))}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-primary-foreground">
          {jd >= run.to ? <RotateCcw className="h-4 w-4" /> : playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {jd >= run.to ? t('Replay', 'फेरि हेर्नुहोस्') : playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
        </button>
        <span className="tabular-nums text-muted-foreground">
          {t('Mars in', 'मंगल')} <span className="font-medium text-foreground">{rashiAt(now.lon)} {digits(Math.floor(now.lon % 30), lang)}°</span>
          {' · '}{t(`${Math.round(now.dist * 149.6)} million km from Earth`, `पृथ्वीबाट ${digits((now.dist * 14.96).toFixed(1), lang)} करोड कि.मि.`)}
        </span>
      </div>
      <div className="mt-2 flex justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ffb19f]" />{t('margi days', 'मार्गी दिन')}</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />{t('vakri days', 'वक्री दिन')}</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full border border-[#ffd36e]" />{t('stationary points', 'स्थिर बिन्दु')}</span>
      </div>
    </div>
  )
}

// Classical combustion limits (degrees from the Sun), as given by Parashara.
const ASTA: { id: GrahaId; deg: number }[] = [
  { id: 'mo', deg: 12 }, { id: 'ma', deg: 17 }, { id: 'me', deg: 14 }, { id: 'ju', deg: 11 }, { id: 've', deg: 10 }, { id: 'sa', deg: 15 },
]

/** Interactive: move a graha towards the Sun and watch it disappear into the glare (asta). */
export function CombustionDemo() {
  const { lang } = useLang()
  const t = useT()
  const [gid, setGid] = useState<GrahaId>('ju')
  const [sep, setSep] = useState(25)
  const limit = ASTA.find(a => a.id === gid)!.deg
  const g = GRAHAS.find(x => x.id === gid)!
  const asta = sep <= limit
  const x = 200 + sep * 6

  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {ASTA.map(a => {
          const gg = GRAHAS.find(x => x.id === a.id)!
          return (
            <button key={a.id} onClick={() => setGid(a.id)} aria-pressed={gid === a.id}
              className={cn('flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs', gid === a.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border')}>
              <span className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15" style={{ background: swatchOf(gg) }} />{gg.name[lang].split(' (')[0]} · {a.deg}°
            </button>
          )
        })}
      </div>
      <svg viewBox="0 0 400 170" className="mt-3 w-full rounded-xl" aria-hidden>
        <defs>
          <radialGradient id="glare">
            <stop offset="0" stopColor="#fff6d6" />
            <stop offset="0.25" stopColor="#ffd36e" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a1c3a" /><stop offset="1" stopColor="#5a3a55" />
          </linearGradient>
        </defs>
        <rect width="400" height="170" fill="url(#dusk)" rx="12" />
        <circle cx="200" cy="120" r={limit * 6} fill="none" stroke="#ffd36e" strokeOpacity="0.5" strokeDasharray="4 4" />
        <circle cx="200" cy="120" r="80" fill="url(#glare)" />
        <circle cx="200" cy="120" r="16" fill="#fff3c4" />
        <motion.circle cx={x} cy={120} r="6" fill={g.color} animate={{ opacity: asta ? 0.15 : 1 }} />
        <text x="200" y="22" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">
          {asta ? t(`${g.name.en.split(' (')[0]} is asta (combust): lost in the Sun’s glare`, `${g.name.ne.split(' (')[0]} अस्त: सूर्यको तेजमा हराएको`)
            : t(`${g.name.en.split(' (')[0]} is visible`, `${g.name.ne.split(' (')[0]} देखिन्छ`)}
        </text>
      </svg>
      <label className="mt-3 block text-sm">
        <span className="flex justify-between"><span>{t('Distance from the Sun', 'सूर्यबाट दूरी')}</span><span className="font-medium tabular-nums text-primary">{sep}°</span></span>
        <input type="range" min={0} max={30} value={sep} onChange={e => setSep(Number(e.target.value))} className="mt-1 w-full accent-[hsl(var(--primary))]" />
      </label>
    </div>
  )
}
