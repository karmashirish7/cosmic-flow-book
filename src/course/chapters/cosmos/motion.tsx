import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { SKY, Stars, polar } from '@/course/kit/svg'
import { GRAHAS, type GrahaId } from '@/course/data/grahas'
import { RASHIS } from '@/course/data/rashis'
import { useLang, useT } from '@/i18n/language'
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

// Mean geocentric longitude (degrees) of each graha after `d` days, from an example start.
// Mercury and Venus swing around the Sun; Rahu and Ketu move backwards.
function longitude(id: GrahaId, d: number): number {
  const sun = 10 + 0.9856 * d
  const L: Record<GrahaId, number> = {
    su: sun,
    mo: 200 + 13.176 * d,
    me: sun + 22 * Math.sin((2 * Math.PI * d) / 115.9),
    ve: sun + 45 * Math.sin((2 * Math.PI * d) / 583.9 + 1),
    ma: 70 + 0.524 * d,
    ju: 140 + 0.0831 * d,
    sa: 320 + 0.0335 * d,
    ra: 250 - 0.0529 * d,
    ke: 70 - 0.0529 * d,
  }
  return ((L[id] % 360) + 360) % 360
}

const RACE_SPEEDS = [
  { dps: 1, label: { en: '1 day / s', ne: '१ दिन / से.' } },
  { dps: 30, label: { en: '1 month / s', ne: '१ महिना / से.' } },
  { dps: 365, label: { en: '1 year / s', ne: '१ वर्ष / से.' } },
]

/** Interactive: all nine grahas moving round the twelve rashis at their real average speeds. */
export function ZodiacRace() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [speed, setSpeed] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [days, setDays] = useDayClock(RACE_SPEEDS[speed].dps, playing)
  // Each graha on its own track, fastest outside.
  const tracks: GrahaId[] = ['sa', 'ju', 'ra', 'ke', 'ma', 've', 'me', 'su', 'mo']

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-lg rounded-xl" role="img"
        aria-label={t('The nine grahas moving through the rashis', 'राशिहरूमा घुमिरहेका नवग्रह')}>
        <rect width="400" height="400" fill={SKY} />
        <circle cx="200" cy="200" r="190" fill="none" stroke="#fff" strokeOpacity="0.3" />
        <circle cx="200" cy="200" r="162" fill="none" stroke="#fff" strokeOpacity="0.3" />
        {RASHIS.map((r, i) => {
          const [x1, y1] = polar(200, 200, 60, 90 + i * 30)
          const [x2, y2] = polar(200, 200, 190, 90 + i * 30)
          const [lx, ly] = polar(200, 200, 176, 90 + i * 30 + 15)
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeOpacity="0.12" />
              <text x={lx} y={ly + 4} textAnchor="middle" fill="#fff" fillOpacity="0.75" fontSize="10">{r.name[lang]}</text>
            </g>
          )
        })}
        {tracks.map((id, k) => {
          const g = GRAHAS.find(x => x.id === id)!
          const r = 66 + k * 11
          const [x, y] = polar(200, 200, r, 90 + longitude(id, days))
          return (
            <g key={id}>
              <circle cx="200" cy="200" r={r} fill="none" stroke={g.color} strokeOpacity="0.12" />
              <circle cx={x} cy={y} r="6.5" fill={g.color} />
              <text x={x} y={y + 3} textAnchor="middle" fontSize="7" fontWeight="700" fill="#111">{g.abbr[lang]}</text>
            </g>
          )
        })}
        <circle cx="200" cy="200" r="22" fill="#3b82c4" />
        <text x="200" y="204" textAnchor="middle" fill="#fff" fontSize="10">{t('Earth', 'पृथ्वी')}</text>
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
          {t(`Day ${Math.floor(days)}`, `दिन ${Math.floor(days)}`)}
        </span>
      </div>
    </div>
  )
}

/**
 * Interactive: why Mars seems to go backwards. Earth (inner) overtakes Mars (outer);
 * the line of sight from Earth to Mars swings back against the stars for a while.
 */
export function RetrogradeDemo() {
  const t = useT()
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(!reduce)
  const [days, setDays] = useDayClock(120, playing)

  const E = (d: number) => polar(200, 200, 70, 200 + (d / 365.25) * 360)
  const M = (d: number) => polar(200, 200, 112, 160 + (d / 687) * 360)
  const geo = (d: number) => {
    const [ex, ey] = E(d), [mx, my] = M(d)
    return (Math.atan2(-(my - ey), mx - ex) * 180) / Math.PI
  }

  // History of Mars' apparent longitude over the last ~2 years, unwrapped.
  const history = useMemo(() => {
    const pts: { d: number; lon: number; retro: boolean }[] = []
    let prev = geo(days - 800)
    let acc = prev
    for (let d = days - 800; d <= days; d += 4) {
      const g = geo(d)
      let delta = g - prev
      if (delta > 180) delta -= 360
      if (delta < -180) delta += 360
      acc += delta
      pts.push({ d, lon: acc, retro: delta < 0 })
      prev = g
    }
    return pts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Math.floor(days / 4)])

  const retroNow = history[history.length - 1]?.retro
  const [ex, ey] = E(days), [mx, my] = M(days)
  const dirDeg = geo(days)
  const [sx, sy] = polar(ex, ey, 400, dirDeg)
  const [px, py] = polar(200, 200, 182, ((): number => {
    // Where the sight line meets the sky circle (r = 182 around the Sun).
    const dx = Math.cos((dirDeg * Math.PI) / 180), dy = -Math.sin((dirDeg * Math.PI) / 180)
    const fx = ex - 200, fy = ey - 200
    const b = fx * dx + fy * dy
    const c = fx * fx + fy * fy - 182 * 182
    const s = -b + Math.sqrt(b * b - c)
    const hx = ex + dx * s - 200, hy = ey + dy * s - 200
    return (Math.atan2(-hy, hx) * 180) / Math.PI
  })())

  // Graph of apparent longitude against time.
  const minL = Math.min(...history.map(p => p.lon)), maxL = Math.max(...history.map(p => p.lon))
  const gx = (d: number) => ((d - (days - 800)) / 800) * 380 + 10
  const gy = (l: number) => 110 - ((l - minL) / Math.max(1, maxL - minL)) * 95

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md rounded-xl" role="img"
        aria-label={t('Earth overtaking Mars', 'पृथ्वीले मंगललाई उछिनेको')}>
        <defs><clipPath id="rd-clip"><rect width="400" height="400" /></clipPath></defs>
        <rect width="400" height="400" fill={SKY} />
        <circle cx="200" cy="200" r="182" fill="none" stroke="#fff" strokeOpacity="0.25" strokeDasharray="2 5" />
        <circle cx="200" cy="200" r="70" fill="none" stroke="#3b82c4" strokeOpacity="0.3" />
        <circle cx="200" cy="200" r="112" fill="none" stroke="#e2553f" strokeOpacity="0.3" />
        <circle cx="200" cy="200" r="14" fill="#f5b83d" />
        <g clipPath="url(#rd-clip)">
          <line x1={ex} y1={ey} x2={sx} y2={sy} stroke={retroNow ? '#f08d99' : '#fff'} strokeOpacity="0.5" />
        </g>
        <circle cx={ex} cy={ey} r="7" fill="#3b82c4" />
        <circle cx={mx} cy={my} r="6" fill="#e2553f" />
        <circle cx={px} cy={py} r="6" fill="#e2553f" stroke="#fff" strokeWidth="1.5" />
        <text x="12" y="22" fill="#fff" fillOpacity="0.7" fontSize="11">{t('Dotted ring = the stars behind', 'थोप्लाको घेरा = पछाडिका तारा')}</text>
        <text x="200" y="390" textAnchor="middle" fontSize="15" fontWeight="700" fill={retroNow ? '#f08d99' : '#9fe0b0'}>
          {retroNow ? t('Mars looks retrograde (vakri)', 'मंगल वक्री देखिन्छ') : t('Mars moves forward (margi)', 'मंगल सिधा (मार्गी) हिँड्छ')}
        </text>
      </svg>

      <svg viewBox="0 0 400 130" className="mx-auto mt-3 w-full max-w-md rounded-xl bg-secondary/50" aria-hidden>
        <text x="10" y="124" fontSize="10" fill="hsl(var(--muted-foreground))">{t('← two years ago', '← दुई वर्षअघि')}</text>
        <text x="390" y="124" textAnchor="end" fontSize="10" fill="hsl(var(--muted-foreground))">{t('now →', 'अहिले →')}</text>
        <text x="10" y="12" fontSize="10" fill="hsl(var(--muted-foreground))">{t('Where Mars appears among the stars', 'ताराहरूबीच मंगल देखिने ठाउँ')}</text>
        {history.slice(1).map((p, i) => (
          <line key={i} x1={gx(history[i].d)} y1={gy(history[i].lon)} x2={gx(p.d)} y2={gy(p.lon)}
            stroke={p.retro ? '#d64545' : 'hsl(var(--primary))'} strokeWidth="2.5" />
        ))}
      </svg>

      <div className="mt-3 flex justify-center">
        <button type="button" onClick={() => setPlaying(p => !p)}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
        </button>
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
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: gg.color }} />{gg.name[lang].split(' (')[0]} · {a.deg}°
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

/**
 * Animated: the Moon’s path is tilted about 5° to the Sun’s path. They cross at two points:
 * Rahu (where the Moon goes north) and Ketu (where it goes south).
 */
export function NodesScene() {
  const t = useT()
  const reduce = useReducedMotion()
  const [a, setA] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setA(x => (x + 1.5) % 360), 40)
    return () => clearInterval(id)
  }, [reduce])
  // Moon on a tilted ellipse.
  const tilt = (-12 * Math.PI) / 180
  const ex = 150 * Math.cos((a * Math.PI) / 180), ey = 45 * Math.sin((a * Math.PI) / 180)
  const mx = 200 + ex * Math.cos(tilt) - ey * Math.sin(tilt)
  const my = 170 + ex * Math.sin(tilt) + ey * Math.cos(tilt)
  const behind = Math.sin((a * Math.PI) / 180) < 0

  return (
    <svg viewBox="0 0 400 320" className="mx-auto w-full max-w-md rounded-xl" role="img"
      aria-label={t('Rahu and Ketu, where the Moon’s path crosses the Sun’s', 'राहु र केतु: चन्द्रमाको बाटोले सूर्यको बाटो काट्ने बिन्दु')}>
      <rect width="400" height="320" fill={SKY} />
      <Stars opacity={0.3} />
      <ellipse cx="200" cy="170" rx="150" ry="45" fill="none" stroke="#f5b83d" strokeWidth="2" />
      <ellipse cx="200" cy="170" rx="150" ry="45" fill="none" stroke="#cfd3dc" strokeWidth="2" strokeDasharray="5 4" transform="rotate(-12 200 170)" />
      {behind && <circle cx={mx} cy={my} r="7" fill="#cfd3dc" />}
      <circle cx="200" cy="170" r="20" fill="#3b82c4" />
      {!behind && <circle cx={mx} cy={my} r="7" fill="#cfd3dc" />}
      {/* The two crossing points */}
      <circle cx="51" cy="170" r="7" fill="none" stroke="#e8e8f0" strokeWidth="2" />
      <circle cx="349" cy="170" r="7" fill="none" stroke="#e8e8f0" strokeWidth="2" />
      <text x="51" y="200" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{t('Ketu', 'केतु')}</text>
      <text x="349" y="200" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{t('Rahu', 'राहु')}</text>
      <text x="20" y="34" fill="#f5b83d" fontSize="12">— {t('Sun’s path (ecliptic)', 'सूर्यको बाटो (क्रान्तिवृत्त)')}</text>
      <text x="20" y="54" fill="#cfd3dc" fontSize="12">- - {t('Moon’s path, tilted ~5°', 'चन्द्रमाको बाटो, ~५° झुकेको')}</text>
      <text x="200" y="300" textAnchor="middle" fill="#fff" fillOpacity="0.8" fontSize="12">{t('Eclipses happen only near these two points', 'ग्रहण यी दुई बिन्दु नजिक मात्र लाग्छ')}</text>
    </svg>
  )
}
