import { useEffect, useId, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { SKY, Stars, polar } from '@/course/kit/svg'
import { RASHIS } from '@/course/data/rashis'
import { digits, useLang, useT } from '@/i18n/language'

const RAD = Math.PI / 180
const TILT = 23.44
const SUN = '#f5b83d'
const PRECESSION_YEARS = 25772

const MONTHS_NE = ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत']
const MONTHS_EN = ['Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadra', 'Ashoj', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra']

/** Runs `step(ms since last frame)` every frame while `on`. */
function useFrames(on: boolean, step: (dt: number) => void) {
  useEffect(() => {
    if (!on) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      step(Math.min(now - last, 50))
      last = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // step is a fresh closure each render, and only ever calls a state setter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on])
}

/**
 * The Earth going round the Sun with its axis tilted 23.4° and always pointing the same way.
 * In Asar the north pole leans towards the Sun; in Poush it leans away.
 */
export function EarthTilt() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [lam, setLam] = useState(99) // the Sun's tropical longitude; 99° is mid-Asar
  const [playing, setPlaying] = useState(!reduce)
  useFrames(playing, dt => setLam(l => (l + dt * 0.0225) % 360))

  // Earth's place on the orbit, seen from a little above: front of the picture is nearer to you.
  const th = (lam + 90) * RAD
  const ex = 320 + 235 * Math.cos(th)
  const ey = 178 + 74 * Math.sin(th)
  const behind = Math.sin(th) < 0
  const r = 30 + 4 * Math.sin(th)

  // Lit half: like a phase of the Moon, depending on where the Sun is from here.
  const dx = -Math.cos(th)
  const k = -Math.sin(th)
  const lit = `M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${(r * Math.abs(k)).toFixed(1)} ${r} 0 0 ${k > 0 ? 1 : 0} 0 ${-r} Z`

  const decl = TILT * Math.sin(lam * RAD)
  const month = Math.floor((((lam - 24) % 360) + 360) % 360 / 30)
  const north = Math.cos(lam * RAD) > 0
  const lean = decl > 8 ? t('leans towards the Sun', 'सूर्यतिर ढल्केको') : decl < -8 ? t('leans away from the Sun', 'सूर्यबाट पर ढल्केको') : t('side-on to the Sun', 'सूर्यतिर छेउ फर्केको')
  const d = Math.round(Math.abs(decl))
  const overhead = d === 0 ? t('the equator', 'भूमध्यरेखा') : decl > 0 ? t(`${d}° north`, `${digits(d, 'ne')}° उत्तर`) : t(`${d}° south`, `${digits(d, 'ne')}° दक्षिण`)

  const earth = (
    <g transform={`translate(${ex.toFixed(1)} ${ey.toFixed(1)})`}>
      <circle r={r} fill="#14203d" />
      <path d={lit} fill={`url(#${uid}-ocean)`} transform={dx < 0 ? 'scale(-1 1)' : undefined} />
      <g transform={`rotate(${TILT})`}>
        <ellipse rx={r} ry={r * 0.22} fill="none" stroke="#fff" strokeOpacity="0.45" />
        <line x1="0" y1={-r - 18} x2="0" y2={r + 18} stroke="#fff" strokeWidth="2" />
        <circle cy={-r - 18} r="2.5" fill="#fff" />
        <text y={-r - 24} fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">{t('N', 'उ')}</text>
      </g>
    </g>
  )

  return (
    <div>
      <svg viewBox="0 0 640 360" className="w-full rounded-xl" role="img"
        aria-label={t('The tilted Earth going round the Sun', 'झुकेको पृथ्वी सूर्यको परिक्रमा गर्दै')}>
        <defs>
          <radialGradient id={`${uid}-ocean`} cx="0.35" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#6fb3ee" />
            <stop offset="1" stopColor="#2563a8" />
          </radialGradient>
          <radialGradient id={`${uid}-sun`}>
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset="0.6" stopColor={SUN} />
            <stop offset="1" stopColor={SUN} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill={SKY} />
        <Stars opacity={0.35} />
        <ellipse cx="320" cy="178" rx="235" ry="74" fill="none" stroke="#fff" strokeOpacity="0.25" strokeDasharray="4 5" />
        {behind && earth}
        <circle cx="320" cy="178" r="60" fill={`url(#${uid}-sun)`} opacity="0.6" />
        <circle cx="320" cy="178" r="28" fill={SUN} />
        {!behind && earth}

        <g fontSize="10.5" fill="#cbd5e1" textAnchor="middle">
          <text x="62" y="140">{t('Asar · ~21 June', 'असार · ~२१ जुन')}</text>
          <text x="578" y="140">{t('Poush · ~21 Dec', 'पुस · ~२१ डिसेम्बर')}</text>
          <text x="320" y="282">{t('Equinox · ~20 March', 'विषुव · ~२० मार्च')}</text>
          <text x="320" y="92">{t('Equinox · ~23 Sept', 'विषुव · ~२३ सेप्टेम्बर')}</text>
        </g>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#fff">{t('The axis always points the same way in space', 'अक्ष अन्तरिक्षमा सधैं एकै दिशा देखाउँछ')}</text>
        <text x="16" y="342" fontSize="10" fill="#94a3b8">{t('Not to scale', 'नापअनुसार होइन')}</text>
      </svg>

      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-4">
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('Month', 'महिना')}</p>
          <p className="font-semibold">{lang === 'ne' ? MONTHS_NE[month] : MONTHS_EN[month]}</p>
        </div>
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('North pole', 'उत्तरी ध्रुव')}</p>
          <p className="font-semibold">{lean}</p>
        </div>
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('Sun overhead at', 'सूर्य ठीक टाउकोमाथि')}</p>
          <p className="font-semibold">{overhead}</p>
        </div>
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('The Sun is heading', 'सूर्य जाँदैछ')}</p>
          <p className="font-semibold">{north ? t('north ↑', 'उत्तरतिर ↑') : t('south ↓', 'दक्षिणतिर ↓')}</p>
        </div>
      </div>
      <button type="button" onClick={() => setPlaying(p => !p)}
        className="mt-3 flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {playing ? t('Pause', 'रोक्नुहोस्') : t('Play the year', 'वर्ष चलाउनुहोस्')}
      </button>
    </div>
  )
}

const POLE_STARS = [
  { year: -2800, en: 'Thuban', ne: 'थुबान' },
  { year: 2100, en: 'Polaris (Dhruva)', ne: 'ध्रुवतारा' },
  { year: 7500, en: 'Alderamin', ne: 'अल्डेरामिन' },
  { year: 13700, en: 'Vega (Abhijit)', ne: 'अभिजित् (भेगा)' },
]

/** Where the axis points in a given year: 0° is the right of the circle, where Polaris sits. */
function phiOf(year: number) {
  return -((year - 2100) / PRECESSION_YEARS) * 360
}

function yearText(y: number, lang: 'en' | 'ne') {
  const v = Math.round(y / 10) * 10
  if (v < 1) return lang === 'ne' ? `ई.पू. ${digits(1 - v, 'ne')}` : `${1 - v} BCE`
  return lang === 'ne' ? `ई. ${digits(v, 'ne')}` : `${v} CE`
}

/**
 * The slow wobble (precession) of the Earth's axis, about 25,800 years round. It changes the
 * pole star, and it slides the equinox backwards through the rashis: the ayanamsha.
 */
export function AxisWobble() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [year, setYear] = useState(2026)
  const [playing, setPlaying] = useState(false)
  useFrames(playing && !reduce, dt => setYear(y => (y + dt * 1.6 > 23000 ? -3000 : y + dt * 1.6)))

  // The Earth and its axis, sweeping out a cone like a spinning top.
  const cx = 160
  const cy = 222
  const L = 132
  const rx = L * Math.sin(TILT * RAD)
  const ry = rx * 0.32
  const topY = cy - L * Math.cos(TILT * RAD)
  const phi = phiOf(year) * RAD
  const px = cx + rx * Math.cos(phi)
  const py = topY + ry * Math.sin(phi)
  const star = (y: number) => {
    const p = phiOf(y) * RAD
    return { x: cx + rx * Math.cos(p), y: topY + ry * Math.sin(p) }
  }
  const near = POLE_STARS.find(s => Math.abs(s.year - year) < 1500)

  // The zodiac of fixed stars, nirayana Mesha 0° at the top; the spring equinox slides backwards.
  const zx = 478
  const zy = 186
  const aya = ((year - 285) / PRECESSION_YEARS) * 360
  const ayaShown = ((aya + 180) % 360 + 360) % 360 - 180
  const [eqx, eqy] = polar(zx, zy, 112, 90 - aya)
  const [a1x, a1y] = polar(zx, zy, 46, 90)
  const [a2x, a2y] = polar(zx, zy, 46, 90 - ayaShown)
  const days = Math.round(ayaShown * (365.25 / 360))
  const ayaRound = Math.round(Math.abs(ayaShown))

  return (
    <div>
      <svg viewBox="0 0 640 380" className="w-full rounded-xl" role="img"
        aria-label={t('The wobble of the Earth’s axis and the ayanamsha', 'पृथ्वीको अक्षको डगमगाइ र अयनांश')}>
        <defs>
          <radialGradient id={`${uid}-globe`} cx="0.35" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#6fb3ee" />
            <stop offset="1" stopColor="#1e4f8a" />
          </radialGradient>
        </defs>
        <rect width="640" height="380" fill={SKY} />
        <Stars opacity={0.3} />

        {/* Left: the spinning top */}
        <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill="none" stroke="#fff" strokeOpacity="0.4" strokeDasharray="3 4" />
        {POLE_STARS.map(s => {
          const p = star(s.year)
          const on = near === s
          return (
            <g key={s.year}>
              <circle cx={p.x} cy={p.y} r={on ? 4 : 2.5} fill={on ? '#fde68a' : '#fff'} />
              <text x={p.x} y={p.y - 9} fontSize="9.5" fill={on ? '#fde68a' : '#cbd5e1'} textAnchor="middle" fontWeight={on ? 700 : 400}>{s[lang]}</text>
            </g>
          )
        })}
        <line x1={cx} y1={topY - 10} x2={cx} y2={cy + 125} stroke="#fff" strokeOpacity="0.3" strokeDasharray="2 4" />
        <circle cx={cx} cy={cy} r="62" fill={`url(#${uid}-globe)`} />
        <ellipse cx={cx} cy={cy} rx="62" ry="13" fill="none" stroke="#fff" strokeOpacity="0.35" transform={`rotate(${(Math.atan2(px - cx, cy - py) / RAD).toFixed(1)} ${cx} ${cy})`} />
        <line x1={2 * cx - px} y1={2 * cy - py} x2={px} y2={py} stroke="#fff" strokeWidth="2.2" />
        <circle cx={px} cy={py} r="3" fill="#fde68a" />
        <text x={cx} y="370" fontSize="10" fill="#94a3b8" textAnchor="middle">{t('dashed: upright · solid: the axis, tilted 23.4°', 'टुक्रे: ठाडो · सिधा: अक्ष, २३.४° झुकेको')}</text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#fff">{t('The axis circles like a spinning top', 'अक्ष लट्टुझैं घुम्छ')}</text>

        {/* Right: the equinox among the rashis */}
        {RASHIS.map((ra, i) => {
          const [x1, y1] = polar(zx, zy, 84, 90 + i * 30)
          const [x2, y2] = polar(zx, zy, 112, 90 + i * 30)
          const [lx, ly] = polar(zx, zy, 98, 90 + i * 30 + 15)
          return (
            <g key={ra.name.en}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeOpacity="0.3" />
              <text x={lx} y={ly + 3} fontSize="8.5" fill="#e2e8f0" textAnchor="middle">{ra.name[lang]}</text>
            </g>
          )
        })}
        <circle cx={zx} cy={zy} r="112" fill="none" stroke="#fff" strokeOpacity="0.3" />
        <circle cx={zx} cy={zy} r="84" fill="none" stroke="#fff" strokeOpacity="0.3" />
        <line x1={zx} y1={zy} x2={zx} y2={zy - 122} stroke="#a5b4fc" strokeWidth="2" />
        <text x={zx} y={zy - 128} fontSize="9.5" fill="#c7d2fe" textAnchor="middle" fontWeight="700">{t('Mesha 0° by the stars (nirayana)', 'ताराअनुसार मेष ०° (निरयन)')}</text>
        <line x1={zx} y1={zy} x2={eqx} y2={eqy} stroke={SUN} strokeWidth="2" />
        <circle cx={eqx} cy={eqy} r="4.5" fill={SUN} />
        {ayaRound > 0 && (
          <path d={`M${a2x} ${a2y} A46 46 0 0 ${ayaShown > 0 ? 0 : 1} ${a1x} ${a1y}`} fill="none" stroke="#fde68a" strokeWidth="2" />
        )}
        <circle cx={zx} cy={zy} r="3" fill="#fff" />
        <text x={zx} y={zy + 22} fontSize="10" fill="#fde68a" textAnchor="middle" fontWeight="700">
          {t(`ayanamsha ${ayaRound}°`, `अयनांश ${digits(ayaRound, 'ne')}°`)}
        </text>
        <g fontSize="9.5" fill={SUN} fontWeight="700">
          <text x="350" y="350">{t('● Spring equinox (sayana Mesha 0°)', '● वसन्त विषुव (सायन मेष ०°)')}</text>
        </g>
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setPlaying(p => !p)}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? t('Pause', 'रोक्नुहोस्') : t('Play 26,000 years', '२६,००० वर्ष चलाउनुहोस्')}
        </button>
        <input type="range" min={-3000} max={23000} step={10} value={Math.round(year)}
          onChange={e => { setPlaying(false); setYear(Number(e.target.value)) }}
          aria-label={t('Year', 'वर्ष')} className="min-w-40 flex-1 accent-primary" />
        <button type="button" onClick={() => { setPlaying(false); setYear(2026) }}
          className="rounded-full border px-3 py-1.5 text-xs font-medium hover:bg-muted">{t('Today', 'आज')}</button>
      </div>
      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('Year', 'वर्ष')}</p>
          <p className="font-semibold tabular-nums">{yearText(year, lang)}</p>
        </div>
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('Pole star', 'ध्रुव तारा')}</p>
          <p className="font-semibold">{near ? near[lang] : t('No bright star at the pole', 'ध्रुवमा कुनै चम्किलो तारा छैन')}</p>
        </div>
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs text-muted-foreground">{t('Makar Sankranti falls', 'मकर संक्रान्ति पर्छ')}</p>
          <p className="font-semibold">
            {days === 0
              ? t('on the winter solstice', 'ठीक उत्तरायण-बिन्दुमै')
              : days > 0
                ? t(`${days} days after the winter solstice`, `उत्तरायण-बिन्दुभन्दा ${digits(days, 'ne')} दिन पछि`)
                : t(`${-days} days before the winter solstice`, `उत्तरायण-बिन्दुभन्दा ${digits(-days, 'ne')} दिन अघि`)}
          </p>
        </div>
      </div>
    </div>
  )
}
