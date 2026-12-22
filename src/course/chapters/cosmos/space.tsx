import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { SKY, polar } from '@/course/kit/svg'
import { Ball, EarthBall, MoonBall, StarField, SunDisc } from './bodies'
import { useTicker } from './anim'
import { BODIES, OUTER, type BodyInfo } from '@/course/data/planets'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

const SUN = '#f5b83d'
const EARTH = '#3b82c4'
const MOON = '#c9c6bd'

/** Travelling light: a bright pulse that crosses from (x1,y1) to (x2,y2) every `seconds`. */
function LightPulse({ x1, y1, x2, y2, t, seconds, pause = 1 }: { x1: number; y1: number; x2: number; y2: number; t: number; seconds: number; pause?: number }) {
  const k = (t % (seconds + pause)) / seconds
  if (k > 1) return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffe39a" strokeOpacity="0.15" strokeDasharray="2 4" />
  const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffe39a" strokeOpacity="0.15" strokeDasharray="2 4" />
      <line x1={x1} y1={y1} x2={x} y2={y} stroke="#ffe39a" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx={x} cy={y} r="7" fill="#ffe39a" opacity="0.25" />
      <circle cx={x} cy={y} r="3" fill="#fffbe6" />
    </g>
  )
}

/** Scroll scene: Earth alone → the Moon around it → both around the Sun. */
export function SpaceScene({ step }: { step: number }) {
  const t = useT()
  const reduce = useReducedMotion()
  const scene = Math.min(step, 2)
  const [time, setTime] = useState(0)
  useTicker(!reduce, dt => setTime(x => x + dt))

  // Scene 1: the Moon goes round once every 16 s.
  const moonA = 20 + time * 22.5
  const [m1x, m1y] = polar(200, 200, 130, moonA)
  const lightK = (time % 2.3) / 1.3
  // Scene 2: one year in 24 s, the Moon round the Earth every 2 s.
  const earthA = 200 + time * 15
  const [ex, ey] = polar(200, 200, 140, earthA)
  const [mx, my] = polar(ex, ey, 22, time * 180)

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full rounded-2xl" role="img" aria-label={t('Earth, Moon and Sun', 'पृथ्वी, चन्द्रमा र सूर्य')}>
      <rect width="400" height="400" fill={SKY} />
      <StarField />
      <AnimatePresence mode="wait">
        <motion.g key={scene} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.6 }} style={{ originX: '200px', originY: '200px' }}>
          {scene === 0 && (
            <>
              <text x="392" y="40" textAnchor="end" fill={SUN} fontSize="12">{t('sunlight →', 'सूर्यको प्रकाश →')}</text>
              <EarthBall cx={200} cy={190} r={86} light={10} spinSeconds={30} />
              <text x="200" y="318" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="600">{t('Earth', 'पृथ्वी')}</text>
              <text x="200" y="338" textAnchor="middle" fill="#fff" fillOpacity="0.65" fontSize="12">
                {t('12,742 km across · turns once a day', '१२,७४२ कि.मि. व्यास · दिनमा एक फन्को')}
              </text>
            </>
          )}
          {scene === 1 && (
            <>
              <circle cx="200" cy="200" r="130" fill="none" stroke="#fff" strokeOpacity="0.18" strokeDasharray="4 6" />
              <EarthBall cx={200} cy={200} r={36} light={0} spinSeconds={6} />
              <MoonBall cx={m1x} cy={m1y} r={10} light={0} />
              {!reduce && <LightPulse x1={200} y1={200} x2={m1x} y2={m1y} t={time} seconds={1.3} />}
              <text x="200" y="40" textAnchor="middle" fill="#ffe39a" fontSize="12">
                {lightK <= 1 && !reduce
                  ? t(`light on its way: ${(Math.min(1, lightK) * 1.3).toFixed(1)} s`, `प्रकाश बाटोमा: ${(Math.min(1, lightK) * 1.3).toFixed(1)} से.`)
                  : t('light has arrived: 1.3 s', 'प्रकाश पुग्यो: १.३ से.')}
              </text>
              <text x="200" y="372" textAnchor="middle" fill="#fff" fontSize="14">{t('384,400 km · light takes 1.3 seconds', '३,८४,४०० कि.मि. · प्रकाशलाई १.३ सेकेन्ड')}</text>
              <text x="200" y="390" textAnchor="middle" fill="#fff" fillOpacity="0.5" fontSize="10">{t('the pulse moves at the real speed of light', 'यो किरण प्रकाशकै वास्तविक गतिमा हिँड्छ')}</text>
            </>
          )}
          {scene === 2 && (
            <>
              <circle cx="200" cy="200" r="140" fill="none" stroke="#fff" strokeOpacity="0.18" strokeDasharray="4 6" />
              <SunDisc cx={200} cy={200} r={30} />
              {!reduce && <LightPulse x1={200} y1={200} x2={ex} y2={ey} t={time} seconds={2.5} pause={0.8} />}
              <circle cx={ex} cy={ey} r="22" fill="none" stroke="#fff" strokeOpacity="0.15" />
              <EarthBall cx={ex} cy={ey} r={11} light={earthA + 180} spinSeconds={3} />
              <MoonBall cx={mx} cy={my} r={4} light={earthA + 180} />
              <text x="200" y="372" textAnchor="middle" fill="#fff" fontSize="14">{t('150 million km · light takes 8 min 20 s', '१५ करोड कि.मि. · प्रकाशलाई ८ मिनेट २० सेकेन्ड')}</text>
              <text x="200" y="390" textAnchor="middle" fill="#fff" fillOpacity="0.5" fontSize="10">{t('the pulse here is sped up 200 times', 'यहाँ किरणलाई २०० गुणा छिटो देखाइएको छ')}</text>
            </>
          )}
        </motion.g>
      </AnimatePresence>
    </svg>
  )
}

/** The Sun and planets drawn to true relative size. */
export function SizeStrip() {
  const { lang } = useLang()
  // Scale: Jupiter's radius = 38 px.
  const k = 38 / 69_911
  const sunR = 696_000 * k
  const order = ['me', 've', 'ea', 'mo', 'ma', 'ju', 'sa'] as const
  const items = order.map(id => BODIES.find(b => b.id === id)!)
  const all = [...items, ...OUTER.map(o => ({ id: o.name.en, name: o.name, color: '#8fb8c9', radiusKm: o.radiusKm }))]
  let x = 95
  const placed = all.map(b => {
    const r = Math.max(b.radiusKm * k, 1)
    const cx = x + r
    x = cx + r + (r < 5 ? 34 : 24)
    return { ...b, r, cx }
  })
  return (
    <svg viewBox={`0 0 ${x + 10} 150`} className="w-full" role="img" aria-label="Sizes to scale">
      <rect width="100%" height="150" fill={SKY} rx="12" />
      <circle cx={70 - sunR} cy="70" r={sunR} fill={SUN} />
      <text x="40" y="140" textAnchor="middle" fill={SUN} fontSize="12">{lang === 'ne' ? 'सूर्य' : 'Sun'}</text>
      {placed.map(p => (
        <g key={p.id}>
          <circle cx={p.cx} cy="70" r={p.r} fill={p.color} />
          {p.id === 'sa' && <ellipse cx={p.cx} cy="70" rx={p.r * 2.1} ry={p.r * 0.45} fill="none" stroke="#c8b98a" strokeWidth="2" opacity="0.8" />}
          <text x={p.cx} y="140" textAnchor="middle" fill="#fff" fillOpacity="0.8" fontSize="11">{p.name[lang].split(' (')[0]}</text>
        </g>
      ))}
    </svg>
  )
}

// Orbit radius on screen: compressed with a square root so Saturn fits but Mercury is still visible.
const orbitR = (au: number) => 30 + 50 * Math.sqrt(au)
// Starting angles (degrees) so the planets don't begin in a line.
const START: Record<string, number> = { me: 40, ve: 160, ea: 260, ma: 20, ju: 120, sa: 300, mo: 0 }
const SPEEDS = [
  { days: 1, label: { en: '1 day / s', ne: '१ दिन / से.' } },
  { days: 30, label: { en: '1 month / s', ne: '१ महिना / से.' } },
  { days: 365, label: { en: '1 year / s', ne: '१ वर्ष / से.' } },
]

/** Interactive: the solar system from above. Planets orbit at their real relative speeds; tap one to read about it. */
export function SolarSystemExplorer() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [days, setDays] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [playing, setPlaying] = useState(!reduce)
  const [sel, setSel] = useState<BodyInfo['id']>('ea')
  const [tab, setTab] = useState<'science' | 'jyotish'>('science')
  const last = useRef<number | null>(null)

  useEffect(() => {
    if (!playing) { last.current = null; return }
    let raf = 0
    const tick = (now: number) => {
      if (last.current != null) setDays(d => d + ((now - last.current!) / 1000) * SPEEDS[speed].days)
      last.current = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, speed])

  const body = BODIES.find(b => b.id === sel)!
  const pos = (b: BodyInfo): [number, number] => polar(200, 200, orbitR(b.au), (START[b.id] ?? 0) + (days / b.orbitDays) * 360)
  const earth = BODIES.find(b => b.id === 'ea')!
  const [ex, ey] = pos(earth)
  const [mx, my] = polar(ex, ey, 13, (days / 27.32) * 360)

  const sizeOf = (id: BodyInfo['id']) => (id === 'ju' ? 9 : id === 'sa' ? 7.5 : id === 'ea' || id === 've' ? 5 : 4)
  const dot = ({ b, x, y, r, light }: { b: BodyInfo; x: number; y: number; r: number; light: number }) => (
    <g key={b.id} onClick={() => setSel(b.id)} style={{ cursor: 'pointer' }} role="button" aria-label={b.name[lang]}>
      <circle cx={x} cy={y} r={r + 9} fill="transparent" />
      {sel === b.id && (
        <circle cx={x} cy={y} r={r + 5} fill="none" stroke="#fff" strokeWidth="1.5">
          {!reduce && <animate attributeName="r" values={`${r + 4};${r + 8};${r + 4}`} dur="1.6s" repeatCount="indefinite" />}
          {!reduce && <animate attributeName="stroke-opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />}
        </circle>
      )}
      {b.id === 'ea' ? <EarthBall cx={x} cy={y} r={r} light={light} spinSeconds={2} />
        : b.id === 'mo' ? <MoonBall cx={x} cy={y} r={r} light={light} />
          : <Ball cx={x} cy={y} r={r} color={b.color} light={light} />}
    </g>
  )
  const planets = BODIES.filter(b => b.id !== 'su' && b.id !== 'mo')
  // Asteroid belt between Mars and Jupiter: about 2.2–3.2 AU, one lap in about 4.6 years.
  const belt = Array.from({ length: 140 }, (_, i) => {
    const h = (k: number) => { const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v) }
    const au = 2.2 + h(12.9898)
    const a = h(78.233) * 360 + (days / (365.25 * Math.pow(au, 1.5))) * 360
    return polar(200, 200, orbitR(au), a)
  })

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={t('The solar system from above', 'माथिबाट सौर्यमण्डल')}>
          <rect width="400" height="400" fill={SKY} />
          <StarField n={110} seed={3} />
          {planets.map(b => (
            <circle key={b.id} cx="200" cy="200" r={orbitR(b.au)} fill="none" stroke={sel === b.id ? b.color : '#fff'}
              strokeOpacity={sel === b.id ? 0.7 : 0.12} strokeWidth={sel === b.id ? 1.5 : 1} />
          ))}
          {belt.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 ? 0.6 : 1} fill="#b9a98f" opacity="0.55" />)}
          {/* A short fading trail behind each planet shows which way it travels. */}
          {planets.map(b => {
            const a = (START[b.id] ?? 0) + (days / b.orbitDays) * 360
            const R = orbitR(b.au)
            // As long as the distance covered in the last second, so slow planets have short tails.
            const tr = Math.min(60, Math.max(1, (SPEEDS[speed].days / b.orbitDays) * 360)) / 6
            return [0, 1, 2, 3, 4, 5].map(k => {
              const [x1, y1] = polar(200, 200, R, a - k * tr), [x2, y2] = polar(200, 200, R, a - (k + 1) * tr)
              return <line key={b.id + k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={b.color} strokeWidth="2" strokeLinecap="round" strokeOpacity={0.5 - k * 0.08} />
            })
          })}
          <g onClick={() => setSel('su')} style={{ cursor: 'pointer' }} role="button" aria-label={BODIES[0].name[lang]}>
            <SunDisc cx={200} cy={200} r={15} />
            {sel === 'su' && <circle cx="200" cy="200" r="21" fill="none" stroke="#fff" strokeWidth="1.5" />}
          </g>
          {planets.map(b => {
            const [x, y] = pos(b)
            const r = sizeOf(b.id)
            const toSun = (Math.atan2(-(200 - y), 200 - x) * 180) / Math.PI
            return (
              <g key={b.id}>
                {b.id === 'sa' && <ellipse cx={x} cy={y} rx="15" ry="4" fill="none" stroke="#d8c99a" strokeWidth="2" opacity="0.85" transform={`rotate(-18 ${x} ${y})`} />}
                {dot({ b, x, y, r, light: toSun })}
                {b.id === 'sa' && <path d={`M${x - 14} ${y + 1} A15 4 0 0 0 ${x + 14} ${y - 1}`} fill="none" stroke="#d8c99a" strokeWidth="2" opacity="0.85" transform={`rotate(-18 ${x} ${y})`} />}
                <text x={x} y={y + r + 11} textAnchor="middle" fill="#fff" fillOpacity={sel === b.id ? 0.95 : 0.5} fontSize="8.5">{b.name[lang].split(' (')[0]}</text>
              </g>
            )
          })}
          <circle cx={ex} cy={ey} r="13" fill="none" stroke="#fff" strokeOpacity="0.15" />
          {dot({ b: BODIES[1], x: mx, y: my, r: 2.5, light: (Math.atan2(-(200 - my), 200 - mx) * 180) / Math.PI })}
          <text x="10" y="390" fill="#fff" fillOpacity="0.6" fontSize="11">
            {t(`${Math.floor(days)} days · ${(days / 365.25).toFixed(1)} Earth years`, `${Math.floor(days)} दिन · ${(days / 365.25).toFixed(1)} पृथ्वी वर्ष`)}
          </text>
          <text x="390" y="390" textAnchor="end" fill="#fff" fillOpacity="0.4" fontSize="10">{t('Distances not to scale', 'दूरी स्केलमा छैन')}</text>
          <text x="10" y="18" fill="#b9a98f" fillOpacity="0.7" fontSize="9">{t('dots between Mars and Jupiter: the asteroid belt', 'मंगल र बृहस्पतिबीचका थोप्ला: क्षुद्रग्रह पेटी')}</text>
        </svg>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          {SPEEDS.map((s, i) => (
            <button key={i} onClick={() => { setSpeed(i); setPlaying(true) }} aria-pressed={speed === i}
              className={cn('rounded-full border px-3 py-1 text-sm', speed === i ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground')}>
              {s.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5">
          {BODIES.map(b => (
            <button key={b.id} onClick={() => setSel(b.id)} aria-pressed={sel === b.id}
              className={cn('flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs', sel === b.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/50')}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} />{b.name[lang]}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={sel + lang} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="mt-3 rounded-xl bg-secondary/50 p-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-6 rounded-full" style={{ background: body.color }} />
              <h3 className="font-serif text-2xl font-semibold">{body.name[lang]}</h3>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {body.stats.map((s, i) => (
                <div key={i}>
                  <dt className="text-xs text-muted-foreground">{s.label[lang]}</dt>
                  <dd className="font-medium">{s.value[lang]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 grid grid-cols-2 gap-1 rounded-lg bg-card p-1 text-sm">
              {(['science', 'jyotish'] as const).map(k => (
                <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k}
                  className={cn('rounded-md px-2 py-1', tab === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}>
                  {k === 'science' ? t('Science', 'विज्ञान') : t('In Jyotish', 'ज्योतिषमा')}
                </button>
              ))}
            </div>
            <ul className="mt-3 space-y-2">
              {(tab === 'science' ? body.facts : body.jyotish).map((f, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{f[lang]}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
