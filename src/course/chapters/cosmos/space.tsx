import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { SKY, Stars, Spin, polar } from '@/course/kit/svg'
import { BODIES, OUTER, type BodyInfo } from '@/course/data/planets'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

const SUN = '#f5b83d'
const EARTH = '#3b82c4'
const MOON = '#c9c6bd'

/** Scroll scene: Earth alone → the Moon around it → both around the Sun. */
export function SpaceScene({ step }: { step: number }) {
  const t = useT()
  const scene = Math.min(step, 2)
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full rounded-2xl" role="img" aria-label={t('Earth, Moon and Sun', 'पृथ्वी, चन्द्रमा र सूर्य')}>
      <rect width="400" height="400" fill={SKY} />
      <Stars />
      <AnimatePresence mode="wait">
        <motion.g key={scene} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.6 }} style={{ originX: '200px', originY: '200px' }}>
          {scene === 0 && (
            <>
              <circle cx="200" cy="200" r="70" fill={EARTH} />
              <path d="M160 170 q20 -20 40 -5 q15 10 5 30 q-20 15 -35 0 z M215 215 q25 -5 30 15 q-10 20 -30 10 z" fill="#2f8f55" opacity="0.8" />
              <text x="200" y="310" textAnchor="middle" fill="#fff" fontSize="16">{t('Earth', 'पृथ्वी')}</text>
            </>
          )}
          {scene === 1 && (
            <>
              <circle cx="200" cy="200" r="120" fill="none" stroke="#fff" strokeOpacity="0.2" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="40" fill={EARTH} />
              <Spin cx={200} cy={200} seconds={8}><circle cx="320" cy="200" r="11" fill={MOON} /></Spin>
              <text x="200" y="352" textAnchor="middle" fill="#fff" fontSize="14">{t('384,400 km · light takes 1.3 seconds', '३,८४,४०० कि.मि. · प्रकाशलाई १.३ सेकेन्ड')}</text>
            </>
          )}
          {scene === 2 && (
            <>
              <circle cx="200" cy="200" r="140" fill="none" stroke="#fff" strokeOpacity="0.2" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="46" fill={SUN} opacity="0.15" />
              <circle cx="200" cy="200" r="34" fill={SUN} />
              <Spin cx={200} cy={200} seconds={20}>
                <circle cx="340" cy="200" r="11" fill={EARTH} />
                <Spin cx={340} cy={200} seconds={4}><circle cx="361" cy="200" r="4" fill={MOON} /></Spin>
              </Spin>
              <text x="200" y="385" textAnchor="middle" fill="#fff" fontSize="14">{t('150 million km · light takes 8 min 20 s', '१५ करोड कि.मि. · प्रकाशलाई ८ मिनेट २० सेकेन्ड')}</text>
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

  const Dot = ({ b, x, y, r }: { b: BodyInfo; x: number; y: number; r: number }) => (
    <g onClick={() => setSel(b.id)} style={{ cursor: 'pointer' }} role="button" aria-label={b.name[lang]}>
      <circle cx={x} cy={y} r={r + 8} fill="transparent" />
      {sel === b.id && <circle cx={x} cy={y} r={r + 5} fill="none" stroke="#fff" strokeWidth="1.5" />}
      <circle cx={x} cy={y} r={r} fill={b.color} />
    </g>
  )

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={t('The solar system from above', 'माथिबाट सौर्यमण्डल')}>
          <rect width="400" height="400" fill={SKY} />
          <Stars opacity={0.35} />
          {BODIES.filter(b => b.id !== 'su' && b.id !== 'mo').map(b => (
            <circle key={b.id} cx="200" cy="200" r={orbitR(b.au)} fill="none" stroke="#fff" strokeOpacity={sel === b.id ? 0.45 : 0.12} />
          ))}
          <circle cx="200" cy="200" r="22" fill={SUN} opacity="0.2" />
          <Dot b={BODIES[0]} x={200} y={200} r={14} />
          {BODIES.filter(b => b.id !== 'su' && b.id !== 'mo').map(b => {
            const [x, y] = pos(b)
            return (
              <g key={b.id}>
                {b.id === 'sa' && <ellipse cx={x} cy={y} rx="12" ry="3" fill="none" stroke="#c8b98a" strokeWidth="1.5" />}
                <Dot b={b} x={x} y={y} r={b.id === 'ju' ? 8 : b.id === 'sa' ? 7 : 4.5} />
              </g>
            )
          })}
          <Dot b={BODIES[1]} x={mx} y={my} r={2.5} />
          <text x="10" y="390" fill="#fff" fillOpacity="0.6" fontSize="11">
            {t(`${Math.floor(days)} days · ${(days / 365.25).toFixed(1)} Earth years`, `${Math.floor(days)} दिन · ${(days / 365.25).toFixed(1)} पृथ्वी वर्ष`)}
          </text>
          <text x="390" y="390" textAnchor="end" fill="#fff" fillOpacity="0.4" fontSize="10">{t('Distances not to scale', 'दूरी स्केलमा छैन')}</text>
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
