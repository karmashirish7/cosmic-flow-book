import { useEffect, useId, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { digits, useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

const RAD = Math.PI / 180
const LAT = 27.7 // Kathmandu

type Ayana = 'uttarayan' | 'dakshinayan'

// Each Nepali month with the Sun's declination near the middle of the month.
const MONTHS: { en: string; ne: string; decl: number; ayana: Ayana }[] = [
  { en: 'Baisakh', ne: 'वैशाख', decl: 14.6, ayana: 'uttarayan' },
  { en: 'Jestha', ne: 'जेठ', decl: 21.7, ayana: 'uttarayan' },
  { en: 'Asar', ne: 'असार', decl: 23.2, ayana: 'uttarayan' },
  { en: 'Shrawan', ne: 'साउन', decl: 18.2, ayana: 'dakshinayan' },
  { en: 'Bhadra', ne: 'भदौ', decl: 8.5, ayana: 'dakshinayan' },
  { en: 'Ashoj', ne: 'असोज', decl: -3.0, ayana: 'dakshinayan' },
  { en: 'Kartik', ne: 'कात्तिक', decl: -14.0, ayana: 'dakshinayan' },
  { en: 'Mangsir', ne: 'मंसिर', decl: -21.6, ayana: 'dakshinayan' },
  { en: 'Poush', ne: 'पुस', decl: -23.3, ayana: 'dakshinayan' },
  { en: 'Magh', ne: 'माघ', decl: -18.3, ayana: 'uttarayan' },
  { en: 'Falgun', ne: 'फागुन', decl: -8.8, ayana: 'uttarayan' },
  { en: 'Chaitra', ne: 'चैत', decl: 3.2, ayana: 'uttarayan' },
]

const COLOR: Record<Ayana, string> = { uttarayan: '#f59e0b', dakshinayan: '#6366f1' }

// What you see standing in Kathmandu, facing east: north on the left, south on the right.
// Azimuth (0 = north, 90 = east) runs across the picture, altitude up it, both to one scale.
const W = 640
const H = 360
const AZ0 = 22
const AZ1 = 158
const S = W / (AZ1 - AZ0)
const HORIZON = 268

/** Altitude and azimuth of the Sun for declination `decl` and hour angle `h` (degrees). */
function altAz(decl: number, h: number) {
  const d = decl * RAD
  const ha = h * RAD
  const p = LAT * RAD
  const east = -Math.cos(d) * Math.sin(ha)
  const north = Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(ha)
  const up = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(ha)
  return { alt: Math.asin(up) / RAD, az: Math.atan2(east, north) / RAD }
}

function toScreen(alt: number, az: number) {
  return { x: (az - AZ0) * S, y: HORIZON - alt * S }
}

function sunAt(decl: number, h: number) {
  const { alt, az } = altAz(decl, h)
  return { ...toScreen(alt, az), alt }
}

/** Half the length of daylight, as an hour angle in degrees. */
function halfDay(decl: number) {
  return Math.acos(-Math.tan(LAT * RAD) * Math.tan(decl * RAD)) / RAD
}

/** The morning half of the day's path, from sunrise until it leaves the picture. */
function risePath(decl: number) {
  const h0 = halfDay(decl)
  const pts: string[] = []
  for (let h = -h0; h <= 0; h += 1.5) {
    const { x, y } = sunAt(decl, h)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    if (x > W + 20 || y < -20) break
  }
  return pts.join(' ')
}

/** Sky colour at the top and the bottom, for a Sun at altitude `alt`. */
const SKY_KEYS: [number, string, string][] = [
  [-10, '#0b1330', '#1c2550'],
  [-4, '#1d2f63', '#c76a5a'],
  [0, '#2f5596', '#f6a55e'],
  [6, '#3f7cc9', '#fbd59a'],
  [18, '#3a86d6', '#c5e3f8'],
]
function mix(c1: string, c2: string, f: number) {
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16)
  const ch = (sh: number) => Math.round(((a >> sh) & 255) * (1 - f) + ((b >> sh) & 255) * f)
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`
}
function skyFor(alt: number): [string, string] {
  if (alt <= SKY_KEYS[0][0]) return [SKY_KEYS[0][1], SKY_KEYS[0][2]]
  for (let i = 1; i < SKY_KEYS.length; i++) {
    const [a1, t1, b1] = SKY_KEYS[i]
    const [a0, t0, b0] = SKY_KEYS[i - 1]
    if (alt <= a1) {
      const f = (alt - a0) / (a1 - a0)
      return [mix(t0, t1, f), mix(b0, b1, f)]
    }
  }
  const last = SKY_KEYS[SKY_KEYS.length - 1]
  return [last[1], last[2]]
}

const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 157.3) % W,
  y: (i * 61.7) % (HORIZON - 40),
  r: i % 5 === 0 ? 1.3 : 0.7,
}))

/**
 * The Sun's daily path across the sky of Kathmandu, month by month. In Uttarayan the
 * sunrise point moves north and the path climbs higher and longer; in Dakshinayan it
 * moves south and the path sinks lower and shorter.
 */
export function SunPaths() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [m, setM] = useState(2)
  const [playing, setPlaying] = useState(false)
  const [phase, setPhase] = useState(0.35)
  const month = MONTHS[m]
  const color = COLOR[month.ayana]

  // The Sun travels along today's path, sunrise to sunset.
  useEffect(() => {
    if (reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      setPhase((Math.max(0, now - start) / 7000) % 1)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setM(i => (i + 1) % 12), 2200)
    return () => clearInterval(id)
  }, [playing])

  const h0 = halfDay(month.decl)
  // From just before dawn to mid-morning, then round again.
  const sun = sunAt(month.decl, -h0 - 12 + 62 * phase)
  const rise = sunAt(month.decl, -h0)
  const [skyTop, skyLow] = skyFor(sun.alt)
  const night = Math.min(1, Math.max(0, -sun.alt / 8))
  const low = Math.min(1, Math.max(0, 1 - sun.alt / 12))
  const noonAlt = Math.round(90 - LAT + month.decl)
  const riseOffset = Math.round(Math.asin(Math.sin(month.decl * RAD) / Math.cos(LAT * RAD)) / RAD)
  const dayMins = Math.round(((2 * h0) / 15) * 60)

  const riseText = riseOffset === 0
    ? t('due east', 'ठीक पूर्व')
    : riseOffset > 0
      ? t(`${riseOffset}° north of east`, `पूर्वभन्दा ${digits(riseOffset, 'ne')}° उत्तर`)
      : t(`${-riseOffset}° south of east`, `पूर्वभन्दा ${digits(-riseOffset, 'ne')}° दक्षिण`)

  const refs = [23.2, 0, -23.3]
  const azX = (az: number) => (az - AZ0) * S

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-xl" role="img"
          aria-label={t('Facing east from Kathmandu: where the Sun rises and how it climbs, month by month', 'काठमाडौंबाट पूर्वतिर हेर्दा: महिनाअनुसार सूर्य कहाँ उदाउँछ र कसरी चढ्छ')}>
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={skyTop} />
              <stop offset="1" stopColor={skyLow} />
            </linearGradient>
            <radialGradient id={`${uid}-dawn`} cx="0.5" cy="1" r="0.6">
              <stop offset="0" stopColor="#ffb36b" stopOpacity="0.85" />
              <stop offset="1" stopColor="#ffb36b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-far`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5b6f93" />
              <stop offset="1" stopColor="#3c4d6c" />
            </linearGradient>
            <linearGradient id={`${uid}-near`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2f4a33" />
              <stop offset="1" stopColor="#1b2b1f" />
            </linearGradient>
            <filter id={`${uid}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8" /></filter>
            <clipPath id={`${uid}-above`}><rect width={W} height={HORIZON} /></clipPath>
          </defs>

          {/* Sky that brightens as the Sun comes up, with the last stars fading */}
          <rect width={W} height={H} fill={`url(#${uid}-sky)`} />
          <g opacity={night}>
            {STARS.map((st, i) => <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="#fff" />)}
          </g>
          <ellipse cx={rise.x} cy={HORIZON} rx="220" ry="120" fill={`url(#${uid}-dawn)`} opacity={0.25 + 0.75 * low} />

          {/* Paths of all twelve months, faint, and the three turning points */}
          <g clipPath={`url(#${uid}-above)`}>
            {MONTHS.map((mo, i) => (
              <polyline key={mo.en} points={risePath(mo.decl)} fill="none" stroke="#fff" strokeOpacity={i === m ? 0 : 0.18} strokeWidth="1" />
            ))}
            {refs.map(r => (
              <polyline key={r} points={risePath(r)} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="5 5" />
            ))}
            {/* This month: the Sun climbs at a slant, leaning towards the south */}
            <polyline points={risePath(month.decl)} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="6" strokeLinecap="round" />
            <polyline points={risePath(month.decl)} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx={sun.x} cy={sun.y} r="30" fill={low > 0.5 ? '#ff9a4d' : '#ffe08a'} opacity="0.75" filter={`url(#${uid}-glow)`} />
            <circle cx={sun.x} cy={sun.y} r="11" fill={mix('#ffe7a3', '#ff9b52', low * 0.8)} />
          </g>

          {/* The land: Himalaya far to the north (left), hills of the valley rim, and the near ground */}
          <path d={`M0 ${HORIZON - 30} L22 ${HORIZON - 44} L40 ${HORIZON - 34} L62 ${HORIZON - 58} L84 ${HORIZON - 38} L104 ${HORIZON - 50} L128 ${HORIZON - 22} L150 ${HORIZON - 8} L170 ${HORIZON} L0 ${HORIZON} Z`} fill="#8796b5" />
          <path d={`M22 ${HORIZON - 44} L30 ${HORIZON - 38} L40 ${HORIZON - 34} L34 ${HORIZON - 40} Z M62 ${HORIZON - 58} L72 ${HORIZON - 47} L66 ${HORIZON - 49} L58 ${HORIZON - 52} Z M104 ${HORIZON - 50} L113 ${HORIZON - 40} L104 ${HORIZON - 43} L98 ${HORIZON - 45} Z`} fill="#eef2f8" opacity={0.6 + 0.4 * (1 - night)} />
          <path d={`M0 ${HORIZON} Q60 ${HORIZON - 10} 130 ${HORIZON - 4} T260 ${HORIZON - 3} T400 ${HORIZON - 2} T520 ${HORIZON - 6} T${W} ${HORIZON - 2} L${W} ${HORIZON + 4} L0 ${HORIZON + 4} Z`} fill={`url(#${uid}-far)`} />
          <rect x="0" y={HORIZON} width={W} height={H - HORIZON} fill={`url(#${uid}-far)`} />
          <path d={`M0 ${HORIZON + 30} Q100 ${HORIZON + 14} 210 ${HORIZON + 26} T420 ${HORIZON + 22} T${W} ${HORIZON + 18} L${W} ${H} L0 ${H} Z`} fill={`url(#${uid}-near)`} />
          <rect x="0" y={HORIZON} width={W} height={H - HORIZON} fill="#0b1330" opacity={night * 0.5} />

          {/* A temple roof and you, watching */}
          <g transform={`translate(560 ${H})`} fill="#121c15">
            <rect x="-20" y="-40" width="40" height="40" />
            <path d="M-34 -40 L0 -58 L34 -40 Z M-26 -58 L0 -72 L26 -58 L18 -56 L-18 -56 Z M-3 -72 L0 -84 L3 -72 Z" />
          </g>
          <g transform={`translate(110 ${H})`} fill="#0e1611">
            <circle cx="0" cy="-58" r="8" />
            <path d="M-13 -48 Q0 -52 13 -48 L15 -18 L9 0 L-9 0 L-15 -18 Z" />
          </g>

          {/* Where the Sun comes up each month */}
          <line x1="0" y1={HORIZON} x2={W} y2={HORIZON} stroke="#fff" strokeOpacity="0.25" />
          {MONTHS.map((mo, i) => {
            const r = sunAt(mo.decl, -halfDay(mo.decl))
            return <circle key={mo.en} cx={r.x} cy={HORIZON} r={i === m ? 5 : 3} fill={COLOR[mo.ayana]} stroke="#fff" strokeWidth={i === m ? 1.6 : 0.8} />
          })}
          <text x={rise.x - 8} y={HORIZON - 7} fontSize="11" fontWeight="700" fill="#fff" textAnchor="end"
            stroke="#0b1330" strokeWidth="3" strokeOpacity="0.55" style={{ paintOrder: 'stroke' }}>{month[lang]}</text>

          {/* Directions along the horizon */}
          <g fontSize="11" fontWeight="700" fill="#fff" fillOpacity="0.85" textAnchor="middle">
            <text x={azX(45)} y={HORIZON + 18}>{t('NE', 'उपू')}</text>
            <text x={azX(90)} y={HORIZON + 18}>{t('E', 'पू')}</text>
            <text x={azX(135)} y={HORIZON + 18}>{t('SE', 'दपू')}</text>
          </g>
          <g fontSize="10" fill="#fff" fillOpacity="0.7">
            <text x="10" y={H - 8}>{t('← north', '← उत्तर')}</text>
            <text x={W - 10} y={H - 8} textAnchor="end">{t('south →', 'दक्षिण →')}</text>
          </g>

          <text x="12" y="20" fontSize="11" fill="#fff" fontWeight="700">{t('Facing east at dawn, Kathmandu', 'बिहान पूर्वतिर हेर्दै, काठमाडौं')}</text>
          <text x={W - 12} y="20" fontSize="11" fontWeight="700" textAnchor="end" fill={month.ayana === 'uttarayan' ? '#fcd34d' : '#c7d2fe'}>
            {month.ayana === 'uttarayan'
              ? t('Uttarayan: sunrise walks north ←', 'उत्तरायण: सूर्योदय उत्तरतिर सर्दै ←')
              : t('Dakshinayan: sunrise walks south →', 'दक्षिणायन: सूर्योदय दक्षिणतिर सर्दै →')}
          </text>
        </svg>

        {/* Month picker, coloured by ayana */}
        <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-12">
          {MONTHS.map((mo, i) => (
            <button key={mo.en} type="button" onClick={() => { setPlaying(false); setM(i) }}
              aria-pressed={i === m}
              className={cn(
                'rounded-lg border px-1 py-1.5 text-xs font-medium transition-colors',
                i === m ? 'text-white' : 'bg-card hover:bg-muted',
              )}
              style={i === m ? { background: COLOR[mo.ayana], borderColor: COLOR[mo.ayana] } : { borderColor: COLOR[mo.ayana] + '66' }}>
              {mo[lang]}
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: COLOR.uttarayan }} /> {t('Uttarayan (Magh–Asar)', 'उत्तरायण (माघ–असार)')}</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: COLOR.dakshinayan }} /> {t('Dakshinayan (Shrawan–Poush)', 'दक्षिणायन (साउन–पुस)')}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="rounded-xl border p-4" style={{ borderColor: color + '80', background: color + '14' }}>
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color }}>
            {month.ayana === 'uttarayan' ? t('Uttarayan · moving north ↑', 'उत्तरायण · उत्तरतिर ↑') : t('Dakshinayan · moving south ↓', 'दक्षिणायन · दक्षिणतिर ↓')}
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold">{month[lang]}</p>
        </div>
        <dl className="space-y-2 text-sm">
          <div className="rounded-lg bg-secondary/60 p-3">
            <dt className="text-xs text-muted-foreground">{t('Sun rises', 'सूर्य उदाउने ठाउँ')}</dt>
            <dd className="font-semibold">{riseText}</dd>
          </div>
          <div className="rounded-lg bg-secondary/60 p-3">
            <dt className="text-xs text-muted-foreground">{t('Height at noon', 'मध्याह्नको उचाइ')}</dt>
            <dd className="font-semibold">{digits(noonAlt, lang)}°</dd>
          </div>
          <div className="rounded-lg bg-secondary/60 p-3">
            <dt className="text-xs text-muted-foreground">{t('Length of day', 'दिनको लम्बाइ')}</dt>
            <dd className="font-semibold">
              {t(`${Math.floor(dayMins / 60)} h ${dayMins % 60} min`, `${digits(Math.floor(dayMins / 60), 'ne')} घण्टा ${digits(dayMins % 60, 'ne')} मिनेट`)}
            </dd>
          </div>
        </dl>
        <button type="button" onClick={() => setPlaying(p => !p)}
          className="flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? t('Pause', 'रोक्नुहोस्') : t('Play the year', 'वर्ष चलाउनुहोस्')}
        </button>
      </div>
    </div>
  )
}
