import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, SkipForward } from 'lucide-react'
import { SKY, Stars, polar } from '@/course/kit/svg'
import { GRAHAS, type GrahaId } from '@/course/data/grahas'
import { RASHIS } from '@/course/data/rashis'
import { useLang, useT } from '@/i18n/language'

const SUN = '#f5b83d'
const EARTH = '#3b82c4'

/** Interactive: Earth seen from above the North Pole, sunlight from the right. Turn it through a day. */
export function DayNight() {
  const t = useT()
  const [hour, setHour] = useState(6)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setHour(h => (h + 0.1) % 24), 40)
    return () => clearInterval(id)
  }, [playing])

  // Midnight faces away from the Sun (left); noon faces it (right). Earth turns anticlockwise.
  const [px, py] = polar(200, 200, 80, 180 + (hour / 24) * 360)
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60)
  const label =
    hour < 5 || hour >= 21 ? t('Night', 'रात') : hour < 7 ? t('Sunrise', 'सूर्योदय') : hour < 11 ? t('Morning', 'बिहान')
      : hour < 13 ? t('Noon', 'मध्याह्न') : hour < 17 ? t('Afternoon', 'दिउँसो') : hour < 19 ? t('Sunset', 'सूर्यास्त') : t('Evening', 'साँझ')

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md rounded-xl" role="img" aria-label={label}>
        <defs>
          <linearGradient id="dn-light" x1="1" x2="0">
            <stop offset="0" stopColor={SUN} stopOpacity="0.35" />
            <stop offset="1" stopColor={SUN} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill={SKY} />
        <rect x="200" y="100" width="200" height="200" fill="url(#dn-light)" />
        {[140, 180, 220, 260].map(y => <line key={y} x1="395" x2="300" y1={y} y2={y} stroke={SUN} strokeOpacity="0.6" />)}
        <text x="390" y="90" textAnchor="end" fill={SUN} fontSize="13">{t('Sunlight →', 'सूर्यको प्रकाश →')}</text>
        <circle cx="200" cy="200" r="80" fill={EARTH} />
        <path d="M200 120 A80 80 0 0 0 200 280 Z" fill="#000" opacity="0.55" />
        <circle cx="200" cy="200" r="4" fill="#fff" />
        <line x1="200" y1="200" x2={px} y2={py} stroke="#fff" strokeOpacity="0.4" />
        <circle cx={px} cy={py} r="9" fill="#ef4444" stroke="#fff" strokeWidth="2" />
        <text x="200" y="330" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="600">{label}</text>
        <text x="200" y="352" textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize="14">{String(hh).padStart(2, '0')}:{String(mm).padStart(2, '0')}</text>
      </svg>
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

// The seven visible grahas from slowest to fastest: the order the horas follow.
const CHALDEAN: GrahaId[] = ['sa', 'ju', 'ma', 'su', 've', 'me', 'mo']
const WEEKDAY: Record<string, { en: string; ne: string }> = {
  su: { en: 'Sunday', ne: 'आइतबार' }, mo: { en: 'Monday', ne: 'सोमबार' }, ma: { en: 'Tuesday', ne: 'मंगलबार' },
  me: { en: 'Wednesday', ne: 'बुधबार' }, ju: { en: 'Thursday', ne: 'बिहीबार' }, ve: { en: 'Friday', ne: 'शुक्रबार' }, sa: { en: 'Saturday', ne: 'शनिबार' },
}

/**
 * Interactive: why the week runs Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn.
 * Each of the 24 horas of a day is ruled by the next graha in order of speed;
 * the 25th hora, the first of the next day, lands three places on.
 */
export function WeekdayStar() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [dayIdx, setDayIdx] = useState(CHALDEAN.indexOf('su'))
  const [hora, setHora] = useState(0)
  const [running, setRunning] = useState(false)
  const [days, setDays] = useState<number[]>([CHALDEAN.indexOf('su')])

  useEffect(() => {
    if (!running) return
    if (hora >= 24) {
      const next = (dayIdx + 24) % 7
      setDayIdx(next)
      setDays(d => (d.length >= 8 ? [next] : [...d, next]))
      setHora(0)
      setRunning(false)
      return
    }
    const id = setTimeout(() => setHora(h => h + 1), reduce ? 0 : 70)
    return () => clearTimeout(id)
  }, [running, hora, dayIdx, reduce])

  const pt = (i: number) => polar(200, 195, 140, 90 - i * (360 / 7))
  const current = (dayIdx + hora) % 7

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" role="img"
        aria-label={t('The order of the weekdays', 'बारहरूको क्रम')}>
        <circle cx="200" cy="195" r="140" fill="none" stroke="hsl(var(--border))" strokeDasharray="3 5" />
        {days.slice(1).map((d, i) => {
          const [x1, y1] = pt(days[i]), [x2, y2] = pt(d)
          return <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(var(--primary))" strokeWidth="2.5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
        })}
        {CHALDEAN.map((id, i) => {
          const g = GRAHAS.find(x => x.id === id)!
          const [x, y] = pt(i)
          const isDay = i === dayIdx
          const isHora = running && i === current
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={isDay ? 30 : 25} fill={g.color} stroke={isHora ? 'hsl(var(--foreground))' : isDay ? 'hsl(var(--primary))' : 'none'} strokeWidth="4" />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#111">{g.name[lang].split(' (')[0]}</text>
            </g>
          )
        })}
        <text x="200" y="188" textAnchor="middle" fontSize="13" fill="hsl(var(--muted-foreground))">
          {running ? t(`Hora ${hora + 1} of 24`, `होरा ${hora + 1} / २४`) : t('Today is', 'आज')}
        </text>
        <text x="200" y="210" textAnchor="middle" fontSize="18" fontWeight="700" fill="hsl(var(--primary))">
          {WEEKDAY[CHALDEAN[dayIdx]][lang]}
        </text>
      </svg>
      <div className="mt-2 flex flex-col items-center gap-2">
        <button type="button" disabled={running} onClick={() => setRunning(true)}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground disabled:opacity-50">
          <SkipForward className="h-4 w-4" /> {t('Run through 24 horas', '२४ होरा चलाउनुहोस्')}
        </button>
        <p className="text-sm text-muted-foreground">
          {days.map(d => WEEKDAY[CHALDEAN[d]][lang]).join(' → ')}
        </p>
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
  const n = Math.min(30, Math.floor(elong / 12) + 1)
  const shukla = n <= 15
  const inPaksha = shukla ? n : n - 15
  const name = inPaksha === 15 ? (shukla ? t('Purnima (full moon)', 'पूर्णिमा') : t('Aunsi (new moon)', 'औंसी')) : TITHI[inPaksha - 1][lang]
  const [mx, my] = polar(110, 120, 75, elong)

  return (
    <div>
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg viewBox="0 0 220 240" className="w-full rounded-xl" aria-hidden>
          <rect width="220" height="240" fill={SKY} rx="12" />
          <circle cx="110" cy="120" r="75" fill="none" stroke="#fff" strokeOpacity="0.2" strokeDasharray="3 5" />
          <line x1="110" y1="120" x2="215" y2="120" stroke={SUN} strokeOpacity="0.6" strokeDasharray="4 4" />
          <text x="212" y="112" textAnchor="end" fill={SUN} fontSize="11">{t('to the Sun →', 'सूर्यतिर →')}</text>
          <line x1="110" y1="120" x2={mx} y2={my} stroke="#fff" strokeOpacity="0.3" />
          <circle cx="110" cy="120" r="12" fill={EARTH} />
          <circle cx={mx} cy={my} r="8" fill="#cfd3dc" />
          <text x="110" y="228" textAnchor="middle" fill="#fff" fontSize="12">
            {t(`Moon ${Math.round(elong)}° ahead of the Sun`, `चन्द्रमा सूर्यभन्दा ${Math.round(elong)}° अगाडि`)}
          </text>
        </svg>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 160 160" className="w-40" aria-hidden>
            <circle cx="80" cy="80" r="64" fill="#2a2b3d" />
            <path d={moonPath(80, 80, 64, elong)} fill="#f1efe6" />
          </svg>
          <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
            {shukla ? t('Shukla paksha (waxing)', 'शुक्ल पक्ष (बढ्दो)') : t('Krishna paksha (waning)', 'कृष्ण पक्ष (घट्दो)')}
          </p>
          <p className="font-serif text-2xl font-semibold text-primary">{name}</p>
          <p className="text-sm text-muted-foreground">{t(`Tithi ${n} of 30`, `तिथि ${n} / ३०`)}</p>
        </div>
      </div>
      <input type="range" min={0} max={359} value={elong} onChange={e => setElong(Number(e.target.value))}
        className="mt-4 w-full accent-[hsl(var(--primary))]" aria-label={t('Moon’s distance from the Sun', 'सूर्यबाट चन्द्रमाको दूरी')} />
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
  useEffect(() => {
    if (!playing || reduce) return
    const id = setInterval(() => setDeg(d => (d + 0.5) % 360), 30)
    return () => clearInterval(id)
  }, [playing, reduce])
  const i = Math.floor(deg / 30)
  const [sx, sy] = polar(200, 200, 140, 90 + deg)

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
        <circle cx="200" cy="200" r="26" fill={EARTH} />
        <circle cx={sx} cy={sy} r="11" fill={SUN} />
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

