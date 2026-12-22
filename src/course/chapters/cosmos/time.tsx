import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, SkipForward } from 'lucide-react'
import { SKY, polar } from '@/course/kit/svg'
import { Ball, EarthBall, MoonBall, StarField, SunDisc } from './bodies'
import { mixHex, useTicker } from './anim'
import { GRAHAS, type GrahaId } from '@/course/data/grahas'
import { RASHIS } from '@/course/data/rashis'
import { digits, useLang, useT } from '@/i18n/language'

const SUN = '#f5b83d'

// Land seen from above the North Pole, as rough blobs (angle in degrees, distance from the pole as a fraction).
const POLAR_LAND: [number, number][][] = [
  [[10, 0.45], [40, 0.4], [70, 0.55], [80, 0.9], [55, 1], [25, 0.95], [5, 0.75]],
  [[100, 0.5], [140, 0.45], [175, 0.6], [165, 0.95], [130, 1], [105, 0.85]],
  [[200, 0.55], [235, 0.5], [250, 0.75], [240, 1], [215, 0.95], [200, 0.8]],
  [[280, 0.45], [320, 0.5], [345, 0.65], [330, 0.95], [300, 1], [285, 0.75]],
]

/** Interactive: Earth seen from above the North Pole, sunlight from the right. Turn it through a day. */
export function DayNight() {
  const { lang } = useLang()
  const t = useT()
  const [hour, setHour] = useState(6)
  const [playing, setPlaying] = useState(false)
  useTicker(playing, dt => setHour(h => (h + dt * 2.4) % 24))

  // Midnight faces away from the Sun (left); noon faces it (right). Earth turns anticlockwise.
  const A = 180 + (hour / 24) * 360
  const [px, py] = polar(200, 200, 80, A)
  const east = A + 90
  const [hx1, hy1] = polar(px, py, 26, east), [hx2, hy2] = polar(px, py, 26, east + 180)
  const [ax, ay] = polar(px, py, 88, east)
  // The Sun is in Mesha, which sits towards the Sun (0°); rashis run anticlockwise.
  const lagna = Math.floor((((east + 15) % 360) + 360) % 360 / 30)
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60)
  const label =
    hour < 5 || hour >= 21 ? t('Night', 'रात') : hour < 7 ? t('Sunrise', 'सूर्योदय') : hour < 11 ? t('Morning', 'बिहान')
      : hour < 13 ? t('Noon', 'मध्याह्न') : hour < 17 ? t('Afternoon', 'दिउँसो') : hour < 19 ? t('Sunset', 'सूर्यास्त') : t('Evening', 'साँझ')

  // What the person at the red dot sees, facing south: east on the left, west on the right.
  const alt = 90 - Math.abs(((A % 360) + 540) % 360 - 180) // Sun's height above the horizon, degrees
  const dayK = Math.max(0, Math.min(1, (alt + 12) / 30))
  const skyTop = mixHex('#0b0c22', '#3f86d1', dayK), skyLow = mixHex('#1a1838', alt > -4 && alt < 12 ? '#f2a25c' : '#a9d3f5', dayK)
  const sunX = 200 - ((12 - hour) / 6) * 170
  const H = 318 // horizon line in the sky view
  const skyY = (a: number) => H - Math.sin((Math.max(-20, a) * Math.PI) / 180) * 262
  const sunY = skyY(alt)
  // The Sun's whole path across the day, as a dashed arc.
  const dayArc = Array.from({ length: 49 }, (_, k) => {
    const h = 6 + k * 0.25
    return `${(200 - ((12 - h) / 6) * 170).toFixed(1)},${skyY(90 - Math.abs(h - 12) * 15).toFixed(1)}`
  }).join(' ')

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <span className="font-semibold">{label} · <span className="tabular-nums">{digits(`${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, lang)}</span></span>
        <span className="text-muted-foreground">{t('Rising in the east (lagna):', 'पूर्वमा उदाउँदै (लग्न):')} <span className="font-semibold text-primary">{RASHIS[lagna].name[lang]}</span></span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
      <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={label}>
        <rect width="400" height="400" fill={SKY} />
        <StarField n={60} seed={11} />
        {RASHIS.map((r, k) => {
          const a0 = k * 30 - 15, a1 = a0 + 30
          const [x0, y0] = polar(200, 200, 196, a0), [x1, y1] = polar(200, 200, 196, a1)
          const [x2, y2] = polar(200, 200, 170, a1), [x3, y3] = polar(200, 200, 170, a0)
          const [lx, ly] = polar(200, 200, 183, k * 30)
          return (
            <g key={k}>
              <path d={`M${x0} ${y0} A196 196 0 0 0 ${x1} ${y1} L${x2} ${y2} A170 170 0 0 1 ${x3} ${y3} Z`}
                fill={k === lagna ? '#8b1e1e' : '#1b1d3a'} stroke="#3a3d6a" />
              <text x={lx} y={ly + 3.5} textAnchor="middle" fill="#fff" fillOpacity={k === lagna ? 1 : 0.7} fontSize="9.5" fontWeight={k === lagna ? 700 : 400}>{r.name[lang]}</text>
            </g>
          )
        })}
        {[150, 180, 220, 250].map(y => <line key={y} x1="330" x2="292" y1={y} y2={y} stroke={SUN} strokeOpacity="0.5" />)}
        <SunDisc cx={345} cy={200} r={11} rays={false} />
        <text x="345" y="226" textAnchor="middle" fill={SUN} fontSize="10">{t('Sun', 'सूर्य')}</text>
        <Ball cx={200} cy={200} r={80} color="#2f78c4" light={0} night={0.78}>
          <g transform={`rotate(${-hour * 15} 200 200)`}>
            {POLAR_LAND.map((blob, i) => (
              <path key={i} fill="#3f9a5a" d={blob.map(([a, f], j) => {
                const [x, y] = polar(200, 200, 80 * f, a)
                return `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
              }).join(' ') + ' Z'} strokeLinejoin="round" stroke="#3f9a5a" strokeWidth="6" />
            ))}
          </g>
          <circle cx="200" cy="200" r="22" fill="#eef4fa" opacity="0.85" />
        </Ball>
        <text x="200" y="204" textAnchor="middle" fontSize="9" fill="#33475b">{t('N. Pole', 'उ. ध्रुव')}</text>
        {/* the eastern horizon of the red dot, pointing at the rising rashi */}
        <line x1={hx1} y1={hy1} x2={hx2} y2={hy2} stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
        <line x1={px} y1={py} x2={ax} y2={ay} stroke="#ff9b9b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="" />
        <circle cx={ax} cy={ay} r="3" fill="#ff9b9b" />
        <circle cx={px} cy={py} r="8" fill="#ef4444" stroke="#fff" strokeWidth="2" />
      </svg>

      <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img"
        aria-label={t('The sky seen from the red dot', 'रातो थोप्लोबाट देखिने आकाश')}>
        <defs>
          <linearGradient id="dn-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={skyTop} /><stop offset="1" stopColor={skyLow} />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#dn-sky)" />
        <g opacity={1 - dayK}><StarField h={H} n={70} seed={13} /></g>
        <polyline points={dayArc} fill="none" stroke="#fff" strokeOpacity="0.35" strokeDasharray="3 5" />
        <text x="200" y={skyY(90) - 10} textAnchor="middle" fill="#fff" fillOpacity="0.6" fontSize="10">{t('noon', 'मध्याह्न')}</text>
        {alt > -10 && <SunDisc cx={sunX} cy={sunY} r={13} rays={alt > 0} />}
        <path d={`M0 ${H} L30 ${H - 8} L60 ${H - 4} L95 ${H - 16} L130 ${H - 6} L170 ${H - 12} L210 ${H - 4} L250 ${H - 14} L290 ${H - 5} L330 ${H - 11} L370 ${H - 4} L400 ${H - 9} L400 400 L0 400 Z`}
          fill={mixHex('#0d1418', '#2e5a3a', dayK)} />
        <path d={`M0 ${H + 30} L60 ${H + 22} L140 ${H + 32} L220 ${H + 24} L300 ${H + 34} L400 ${H + 26} L400 400 L0 400 Z`} fill={mixHex('#080d10', '#244a2f', dayK)} />
        <text x="12" y="22" fill="#fff" fontSize="12" fontWeight="600">{t('What the red dot sees, facing south', 'रातो थोप्लोबाट दक्षिणतिर हेर्दा')}</text>
        <text x="12" y="40" fill="#fff" fillOpacity="0.8" fontSize="11">
          {alt > 0 ? t(`Sun ${Math.round(alt)}° above the horizon`, `सूर्य क्षितिजभन्दा ${digits(Math.round(alt), lang)}° माथि`)
            : t('The Sun is below the horizon', 'सूर्य क्षितिजभन्दा तल छ')}
        </text>
        <text x="12" y="388" fill="#fff" fillOpacity="0.9" fontSize="11">← {t('east', 'पूर्व')}: <tspan fontWeight="700" fill="#ffb3b3">{RASHIS[lagna].name[lang]}</tspan></text>
        <text x="388" y="388" textAnchor="end" fill="#fff" fillOpacity="0.9" fontSize="11">{t('west', 'पश्चिम')} →</text>
      </svg>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <input type="range" min={0} max={23.99} step={0.05} value={hour}
          onChange={e => { setPlaying(false); setHour(Number(e.target.value)) }}
          className="w-full accent-[hsl(var(--primary))]" aria-label={t('Time of day', 'दिनको समय')} />
      </div>
    </div>
  )
}

const TITHI: { en: string; ne: string }[] = [
  { en: 'Pratipada', ne: 'प्रतिपदा' }, { en: 'Dwitiya', ne: 'द्वितीया' }, { en: 'Tritiya', ne: 'तृतीया' }, { en: 'Chaturthi', ne: 'चतुर्थी' },
  { en: 'Panchami', ne: 'पञ्चमी' }, { en: 'Shashthi', ne: 'षष्ठी' }, { en: 'Saptami', ne: 'सप्तमी' }, { en: 'Ashtami', ne: 'अष्टमी' },
  { en: 'Navami', ne: 'नवमी' }, { en: 'Dashami', ne: 'दशमी' }, { en: 'Ekadashi', ne: 'एकादशी' }, { en: 'Dwadashi', ne: 'द्वादशी' },
  { en: 'Trayodashi', ne: 'त्रयोदशी' }, { en: 'Chaturdashi', ne: 'चतुर्दशी' },
]

function moonPath(cx: number, cy: number, r: number, elong: number) {
  const th = ((elong % 360) + 360) % 360
  const rx = Math.abs(r * Math.cos((th * Math.PI) / 180))
  const top = `${cx} ${cy - r}`, bottom = `${cx} ${cy + r}`
  if (th <= 180) {
    // Waxing: lit on the right.
    return `M${top} A${r} ${r} 0 0 1 ${bottom} A${rx} ${r} 0 0 ${th < 90 ? 0 : 1} ${top} Z`
  }
  // Waning: lit on the left.
  return `M${top} A${r} ${r} 0 0 0 ${bottom} A${rx} ${r} 0 0 ${th > 270 ? 1 : 0} ${top} Z`
}

/** Interactive: the Moon's distance from the Sun makes its phase and the tithi. */
export function MoonPhaseTithi() {
  const { lang } = useLang()
  const t = useT()
  const [elong, setElong] = useState(60)
  const [playing, setPlaying] = useState(false)
  // One tithi (12°) per second.
  useTicker(playing, dt => setElong(e => (e + dt * 12) % 360))
  const n = Math.min(30, Math.floor(elong / 12) + 1)
  const shukla = n <= 15
  const inPaksha = shukla ? n : n - 15
  const name = inPaksha === 15 ? (shukla ? t('Purnima (full moon)', 'पूर्णिमा') : t('Aunsi (new moon)', 'औंसी')) : TITHI[inPaksha - 1][lang]
  const C = { x: 120, y: 130 }, R = 82
  const [mx, my] = polar(C.x, C.y, R, elong)
  const tithiInto = (elong % 12) / 12

  return (
    <div>
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 260 260" className="mx-auto w-full max-w-sm rounded-xl" aria-hidden>
          <rect width="260" height="260" fill={SKY} rx="12" />
          <StarField w={260} h={260} n={40} seed={17} />
          <SunDisc cx={262} cy={C.y} r={22} rays={false} />
          {[95, 115, 145, 165].map(y => <line key={y} x1="236" x2="214" y1={y} y2={y} stroke={SUN} strokeOpacity="0.5" />)}
          {/* the 30 tithis round the orbit: bright half and dark half */}
          {Array.from({ length: 30 }, (_, k) => {
            const a0 = k * 12, a1 = a0 + 12
            const [x0, y0] = polar(C.x, C.y, R + 10, a0), [x1, y1] = polar(C.x, C.y, R + 10, a1)
            const [x2, y2] = polar(C.x, C.y, R + 3, a1), [x3, y3] = polar(C.x, C.y, R + 3, a0)
            const cur = k === n - 1
            return (
              <path key={k} d={`M${x0} ${y0} A${R + 10} ${R + 10} 0 0 0 ${x1} ${y1} L${x2} ${y2} A${R + 3} ${R + 3} 0 0 1 ${x3} ${y3} Z`}
                fill={cur ? '#f5d27a' : k < 15 ? '#e8e2c8' : '#3a3d6a'} fillOpacity={cur ? 1 : k < 15 ? 0.35 : 0.8} stroke={SKY} strokeWidth="1" />
            )
          })}
          <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#fff" strokeOpacity="0.15" strokeDasharray="3 5" />
          <line x1={C.x} y1={C.y} x2={mx} y2={my} stroke="#fff" strokeOpacity="0.3" />
          <path d={`M${C.x + 26} ${C.y} A26 26 0 ${elong > 180 ? 1 : 0} 0 ${polar(C.x, C.y, 26, elong).join(' ')}`} fill="none" stroke="#f5d27a" strokeWidth="2" />
          <EarthBall cx={C.x} cy={C.y} r={14} light={0} spinSeconds={3} />
          <MoonBall cx={mx} cy={my} r={9} light={0} />
          <text x={C.x} y="250" textAnchor="middle" fill="#fff" fontSize="12">
            {t(`Moon ${Math.round(elong)}° ahead of the Sun`, `चन्द्रमा सूर्यभन्दा ${digits(Math.round(elong), lang)}° अगाडि`)}
          </text>
          <text x="10" y="18" fill="#e8e2c8" fontSize="9.5">{t('light: shukla paksha', 'उज्यालो: शुक्ल पक्ष')}</text>
          <text x="10" y="31" fill="#8f93c4" fontSize="9.5">{t('dark: krishna paksha', 'गाढा: कृष्ण पक्ष')}</text>
        </svg>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 160 160" className="w-40" aria-hidden>
            <defs>
              <clipPath id="mp-lit"><path d={moonPath(80, 80, 64, elong)} /></clipPath>
              <radialGradient id="mp-glow"><stop offset="0.75" stopColor="#f1efe6" stopOpacity="0.25" /><stop offset="1" stopColor="#f1efe6" stopOpacity="0" /></radialGradient>
            </defs>
            <circle cx="80" cy="80" r="78" fill="url(#mp-glow)" opacity={Math.sin((elong * Math.PI) / 360)} />
            <circle cx="80" cy="80" r="64" fill="#2a2b3d" />
            <path d={moonPath(80, 80, 64, elong)} fill="#f1efe6" />
            <g clipPath="url(#mp-lit)">
              {[[-0.35, -0.3, 0.16], [0.25, -0.4, 0.1], [0.1, 0.15, 0.2], [-0.4, 0.35, 0.1], [0.45, 0.3, 0.09]].map(([x, y, r], i) => (
                <circle key={i} cx={80 + x * 64} cy={80 + y * 64} r={r * 64} fill="#6e6f78" opacity="0.25" />
              ))}
            </g>
          </svg>
          <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
            {shukla ? t('Shukla paksha (waxing)', 'शुक्ल पक्ष (बढ्दो)') : t('Krishna paksha (waning)', 'कृष्ण पक्ष (घट्दो)')}
          </p>
          <p className="font-serif text-2xl font-semibold text-primary">{name}</p>
          <p className="text-sm text-muted-foreground">{t(`Tithi ${n} of 30`, `तिथि ${digits(n, lang)} / ३०`)}</p>
          <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-secondary">
            <div className="h-full bg-primary" style={{ width: `${tithiInto * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{t(`${Math.round(tithiInto * 12)}° of this tithi’s 12°`, `यस तिथिको १२° मध्ये ${digits(Math.round(tithiInto * 12), lang)}°`)}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <input type="range" min={0} max={359} value={Math.floor(elong)} onChange={e => { setPlaying(false); setElong(Number(e.target.value)) }}
          className="w-full accent-[hsl(var(--primary))]" aria-label={t('Moon’s distance from the Sun', 'सूर्यबाट चन्द्रमाको दूरी')} />
      </div>
    </div>
  )
}

const MONTH_DAYS = ['31', '31–32', '31–32', '31–32', '31', '30–31', '29–30', '29–30', '29–30', '29–30', '29–30', '30–31']
const MONTH_START = [
  { en: 'mid-April', ne: 'अप्रिलको मध्य' }, { en: 'mid-May', ne: 'मेको मध्य' }, { en: 'mid-June', ne: 'जुनको मध्य' },
  { en: 'mid-July', ne: 'जुलाईको मध्य' }, { en: 'mid-August', ne: 'अगस्टको मध्य' }, { en: 'mid-September', ne: 'सेप्टेम्बरको मध्य' },
  { en: 'mid-October', ne: 'अक्टोबरको मध्य' }, { en: 'mid-November', ne: 'नोभेम्बरको मध्य' }, { en: 'mid-December', ne: 'डिसेम्बरको मध्य' },
  { en: 'mid-January (Makar Sankranti)', ne: 'जनवरीको मध्य (माघे संक्रान्ति)' }, { en: 'mid-February', ne: 'फेब्रुअरीको मध्य' }, { en: 'mid-March', ne: 'मार्चको मध्य' },
]

/** Interactive: the Sun's year through the twelve rashis, and the Nepali month each one makes. */
export function SolarYear() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [deg, setDeg] = useState(5)
  const [playing, setPlaying] = useState(false)
  useTicker(playing && !reduce, dt => setDeg(d => (d + dt * 16) % 360))
  const i = Math.floor(deg / 30)
  const [sx, sy] = polar(200, 200, 86, 90 + deg)
  const sankranti = playing && deg % 30 < 4
  const trail = Array.from({ length: 10 }, (_, k) => polar(200, 200, 86, 90 + deg - k * 4))

  return (
    <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={RASHIS[i].nepaliMonth[lang]}>
        <rect width="400" height="400" fill={SKY} />
        {RASHIS.map((r, k) => {
          const a0 = 90 + k * 30, a1 = a0 + 30
          const [x0, y0] = polar(200, 200, 185, a0), [x1, y1] = polar(200, 200, 185, a1)
          const [x2, y2] = polar(200, 200, 110, a1), [x3, y3] = polar(200, 200, 110, a0)
          const [lx, ly] = polar(200, 200, 162, a0 + 15)
          const [mx2, my2] = polar(200, 200, 125, a0 + 15)
          return (
            <g key={k} onClick={() => { setPlaying(false); setDeg(k * 30 + 15) }} style={{ cursor: 'pointer' }}>
              <path d={`M${x0} ${y0} A185 185 0 0 0 ${x1} ${y1} L${x2} ${y2} A110 110 0 0 1 ${x3} ${y3} Z`}
                fill={k === i ? '#8b1e1e' : '#1b1d3a'} stroke="#3a3d6a" />
              <text x={lx} y={ly + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">{r.name[lang]}</text>
              <text x={mx2} y={my2 + 3} textAnchor="middle" fill="#f5d27a" fontSize="9">{r.nepaliMonth[lang]}</text>
            </g>
          )
        })}
        <circle cx="200" cy="200" r="86" fill="none" stroke={SUN} strokeOpacity="0.2" strokeDasharray="2 4" />
        {trail.slice(1).map(([x, y], k) => (
          <line key={k} x1={trail[k][0]} y1={trail[k][1]} x2={x} y2={y} stroke={SUN} strokeWidth="5" strokeLinecap="round" strokeOpacity={0.5 * (1 - k / 9)} />
        ))}
        <line x1="200" y1="200" x2={sx} y2={sy} stroke={SUN} strokeOpacity="0.25" strokeDasharray="3 4" />
        <EarthBall cx={200} cy={200} r={26} light={90 + deg} spinSeconds={4} />
        <SunDisc cx={sx} cy={sy} r={11} />
        {sankranti && (
          <g>
            <circle cx={sx} cy={sy} r="20" fill="none" stroke="#fff" strokeWidth="2" opacity={1 - (deg % 30) / 4} />
            <text x="200" y="246" textAnchor="middle" fill="#ffd36e" fontSize="13" fontWeight="700">{t('Sankranti!', 'संक्रान्ति!')}</text>
            <text x="200" y="260" textAnchor="middle" fill="#fff" fillOpacity="0.8" fontSize="10">{t(`${RASHIS[i].nepaliMonth.en} begins`, `${RASHIS[i].nepaliMonth.ne} सुरु`)}</text>
          </g>
        )}
      </svg>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{t('The Sun is in', 'सूर्य यस राशिमा')}</p>
        <p className="font-serif text-2xl font-semibold">{RASHIS[i].name[lang]} <span className="text-base font-normal text-muted-foreground">({RASHIS[i].western})</span></p>
        <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{t('Nepali month', 'नेपाली महिना')}</p>
        <p className="font-serif text-3xl font-semibold text-primary">{RASHIS[i].nepaliMonth[lang]}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(`Begins around ${MONTH_START[i].en} · ${MONTH_DAYS[i]} days`, `${MONTH_START[i].ne} तिर सुरु · ${MONTH_DAYS[i]} दिन`)}
        </p>
        <button type="button" onClick={() => setPlaying(p => !p)}
          className="mt-4 flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? t('Pause', 'रोक्नुहोस्') : t('Play the year', 'वर्ष चलाउनुहोस्')}
        </button>
        <p className="mt-2 text-xs text-muted-foreground">{t('Or tap a rashi.', 'वा कुनै राशि थिच्नुहोस्।')}</p>
      </div>
    </div>
  )
}

