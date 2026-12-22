import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SKY, Stars, polar } from '@/course/kit/svg'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

type Bi = { en: string; ne: string }

// ─── Karma → bhagya cycle ────────────────────────────────────────────────────

const CYCLE: { name: Bi; sub: Bi; note: Bi }[] = [
  { name: { en: 'Karma', ne: 'कर्म' }, sub: { en: 'an action', ne: 'गरिएको काम' },
    note: { en: 'An action is done', ne: 'एउटा कर्म गरियो' } },
  { name: { en: 'Sanskara', ne: 'संस्कार' }, sub: { en: 'the seed it leaves', ne: 'छोडिएको बीउ' },
    note: { en: 'It leaves a seed in us', ne: 'यसले हामीमा बीउ छोड्छ' } },
  { name: { en: 'Time', ne: 'समय' }, sub: { en: 'the seed ripens', ne: 'बीउ पाक्छ' },
    note: { en: 'Time ripens the seed', ne: 'समयले बीउ पकाउँछ' } },
  { name: { en: 'Bhagya', ne: 'भाग्य' }, sub: { en: 'the fruit arrives', ne: 'फल आइपुग्छ' },
    note: { en: 'How you meet the fruit is the next karma', ne: 'फललाई कसरी भेट्नुहुन्छ, त्यही अर्को कर्म' } },
]

const C = 200
const R = 128
const NODE = 50
const SEG_MS = 2400
/** Station i sits at the top, right, bottom, left: clockwise from Karma. */
const stationDeg = (i: number) => 90 - 90 * i

/** What the travelling seed looks like on each leg of the journey. */
function Traveller({ leg }: { leg: number }) {
  if (leg === 0) {
    // a spark: the action
    return (
      <g>
        <circle r="9" fill="#fbbf24" opacity="0.35" />
        <path d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill="#f59e0b" />
      </g>
    )
  }
  if (leg === 1) {
    // a seed: the impression
    return <ellipse rx="5" ry="7.5" fill="#8a5a2b" stroke="#5c3a17" strokeWidth="1" transform="rotate(30)" />
  }
  if (leg === 2) {
    // a sprout: ripening
    return (
      <g>
        <path d="M0 6 L0 -4" stroke="#3f8f3a" strokeWidth="2" strokeLinecap="round" />
        <path d="M0 -2 C-6 -4 -8 -9 -6 -11 C-2 -10 0 -6 0 -2 Z" fill="#4caf50" />
        <path d="M0 -4 C5 -6 8 -10 7 -12 C3 -12 0 -8 0 -4 Z" fill="#66bb6a" />
        <ellipse cy="7" rx="5" ry="2.5" fill="#8a5a2b" />
      </g>
    )
  }
  // a fruit: bhagya
  return (
    <g>
      <circle r="8" fill="#e8552d" />
      <circle cx="-2.5" cy="-2.5" r="2.2" fill="#fff" opacity="0.45" />
      <path d="M0 -8 C1 -11 4 -12 6 -12 C5 -10 3 -8 0 -8 Z" fill="#4caf50" />
    </g>
  )
}

/** Animated cycle: action → seed → ripening → fruit → (your response) → action. */
export function KarmaCycle() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [p, setP] = useState(0.55)

  useEffect(() => {
    if (reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      setP((Math.max(0, now - start) / SEG_MS) % 4)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const leg = Math.min(3, Math.max(0, Math.floor(p)))
  const f = p - leg
  // The seed rests at a station for a moment, then travels along the ring to the next.
  const move = Math.min(1, Math.max(0, (f - 0.25) / 0.75))
  const ease = move < 0.5 ? 2 * move * move : 1 - (-2 * move + 2) ** 2 / 2
  const deg = stationDeg(leg) - 90 * ease
  const [sx, sy] = polar(C, C, R, deg)
  const [fx, fy] = polar(C, C, R, stationDeg(leg))
  const arrived = (leg + (move >= 1 ? 1 : 0)) % 4
  const pulse = f < 0.3 ? f / 0.3 : 1

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" role="img"
        aria-label={t('The cycle of karma and bhagya', 'कर्म र भाग्यको चक्र')}>
        <defs>
          <filter id="kc-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
          <marker id="kc-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="hsl(var(--primary))" opacity="0.5" />
          </marker>
        </defs>

        {/* The ring, with faint arrows between stations */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="2" />
        {CYCLE.map((_, i) => {
          const [x1, y1] = polar(C, C, R, stationDeg(i) - 27)
          const [x2, y2] = polar(C, C, R, stationDeg(i) - 63)
          return <path key={i} d={`M${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2}`} fill="none" stroke="hsl(var(--primary))" strokeOpacity="0.25" strokeWidth="2" markerEnd="url(#kc-arrow)" />
        })}

        {/* The glowing trail behind the travelling seed */}
        {ease > 0 && (
          <>
            <path d={`M${fx} ${fy} A${R} ${R} 0 0 1 ${sx} ${sy}`} fill="none" stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" opacity="0.35" filter="url(#kc-glow)" />
            <path d={`M${fx} ${fy} A${R} ${R} 0 0 1 ${sx} ${sy}`} fill="none" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {/* Stations */}
        {CYCLE.map((c, i) => {
          const [x, y] = polar(C, C, R, stationDeg(i))
          const on = arrived === i
          return (
            <g key={i}>
              {on && !reduce && (
                <circle cx={x} cy={y} r={NODE + 18 * pulse} fill="none" stroke="hsl(var(--primary))" strokeWidth="2" opacity={1 - pulse} />
              )}
              <circle cx={x} cy={y} r={NODE} fill={on ? 'hsl(var(--primary))' : 'hsl(var(--card))'} stroke="hsl(var(--primary))" strokeWidth="2"
                style={{ transition: 'fill 0.4s' }} />
              <text x={x} y={y - 1} textAnchor="middle" fontSize="15" fontWeight="700" fill={on ? '#fff' : 'hsl(var(--foreground))'}>{c.name[lang]}</text>
              <text x={x} y={y + 15} textAnchor="middle" fontSize="9.5" fill={on ? '#ffffffd9' : 'hsl(var(--muted-foreground))'}>{c.sub[lang]}</text>
            </g>
          )
        })}

        {/* The seed itself, changing as it goes */}
        {ease * 90 > 26 && ease * 90 < 64 && (
          <g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`}>
            <circle r="15" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeOpacity="0.4" />
            <Traveller leg={leg} />
          </g>
        )}

        {/* What is happening now, in the middle */}
        <AnimatePresence mode="wait">
          <motion.g key={`${arrived}${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <g transform={`translate(${C} ${C - 22})`}><Traveller leg={arrived} /></g>
            {wrap(CYCLE[arrived].note[lang], 24).map((line, k, all) => (
              <text key={k} x={C} y={C + 12 + k * 15 - (all.length - 1) * 4} textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))" fillOpacity="0.8">{line}</text>
            ))}
          </motion.g>
        </AnimatePresence>
      </svg>
    </div>
  )
}

/** Breaks a short phrase into lines of about `max` characters. */
function wrap(text: string, max: number) {
  const lines: string[] = []
  let cur = ''
  for (const w of text.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) {
      lines.push(cur)
      cur = w
    } else cur = cur ? `${cur} ${w}` : w
  }
  if (cur) lines.push(cur)
  return lines
}

// ─── Bhagya × effort ─────────────────────────────────────────────────────────

const OUTCOMES: Record<string, { text: Bi; path: string }> = {
  'good-strong': { text: { en: 'Success comes quickly, and in good measure.', ne: 'सफलता छिटो र राम्रै मात्रामा आउँछ।' }, path: 'M20 170 C120 160 160 60 380 30' },
  'bad-strong': { text: { en: 'Many struggles, but effort finds a way through. Success comes later, and it is earned.', ne: 'धेरै संघर्ष, तर मेहनतले बाटो खोलिन्छ। सफलता ढिलो आउँछ, तर कमाएर आउँछ।' }, path: 'M20 170 L70 150 L100 165 L150 120 L180 140 L240 95 L270 110 L330 60 L380 50' },
  'good-weak': { text: { en: 'Good chances arrive, then slip out of your hands.', ne: 'राम्रा अवसर आउँछन्, तर हातबाट उम्किन्छन्।' }, path: 'M20 170 C110 160 150 70 210 80 C270 90 300 150 380 160' },
  'bad-weak': { text: { en: 'Hardship deepens and life feels stuck.', ne: 'दुःख झन् गहिरिन्छ र जीवन अड्किएको जस्तो लाग्छ।' }, path: 'M20 160 C120 165 240 175 380 185' },
}

/** Interactive: favourable or difficult bhagya, strong or weak effort. */
export function FateAndEffort() {
  const { lang } = useLang()
  const t = useT()
  const [good, setGood] = useState(false)
  const [strong, setStrong] = useState(true)
  const key = `${good ? 'good' : 'bad'}-${strong ? 'strong' : 'weak'}`
  const o = OUTCOMES[key]

  const Toggle = ({ label, value, set, on, off }: { label: string; value: boolean; set: (v: boolean) => void; on: string; off: string }) => (
    <div>
      <p className="mb-1 text-sm font-medium">{label}</p>
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-secondary p-1 text-sm">
        {[true, false].map(v => (
          <button key={String(v)} onClick={() => set(v)} aria-pressed={value === v}
            className={cn('rounded-md px-2 py-1.5 transition-colors', value === v ? 'bg-card font-medium text-primary shadow-sm' : 'text-muted-foreground')}>
            {v ? on : off}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Toggle label={t('Bhagya (prarabdha)', 'भाग्य (प्रारब्ध)')} value={good} set={setGood} on={t('Favourable', 'अनुकूल')} off={t('Difficult', 'प्रतिकूल')} />
        <Toggle label={t('Karma (purushartha)', 'कर्म (पुरुषार्थ)')} value={strong} set={setStrong} on={t('Strong effort', 'बलियो मेहनत')} off={t('Little effort', 'कम मेहनत')} />
      </div>
      <svg viewBox="0 0 400 200" className="mt-4 w-full rounded-xl bg-secondary/40" aria-hidden>
        <line x1="20" y1="185" x2="385" y2="185" stroke="hsl(var(--border))" />
        <line x1="20" y1="15" x2="20" y2="185" stroke="hsl(var(--border))" />
        <text x="26" y="24" fontSize="11" fill="hsl(var(--muted-foreground))">{t('How life goes', 'जीवनको गति')}</text>
        <text x="380" y="198" fontSize="11" textAnchor="end" fill="hsl(var(--muted-foreground))">{t('Years', 'वर्षहरू')}</text>
        <motion.path key={key} d={o.path} fill="none" stroke="hsl(var(--primary))" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: 'easeInOut' }} />
      </svg>
      <AnimatePresence mode="wait">
        <motion.p key={key + lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-center font-medium">
          {o.text[lang]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

// ─── The archer: four kinds of karma ─────────────────────────────────────────

const ARCHER_LABELS: Bi[] = [
  { en: 'Sanchita: the full quiver', ne: 'सञ्चित: भरिएको ठोक्रो' },
  { en: 'Prarabdha: the arrow already flying', ne: 'प्रारब्ध: छुटिसकेको तीर' },
  { en: 'Kriyamana: the arrow in your hand', ne: 'क्रियमाण: हातमा रहेको तीर' },
  { en: 'Agami: where the new arrow will land', ne: 'आगामी: नयाँ तीर पुग्ने ठाउँ' },
]

/** Scroll scene: the quiver, the flying arrow, the arrow on the string, the target. */
export function ArcherScene({ step }: { step: number }) {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const s = Math.min(step, 3)
  const dim = (i: number) => (s === i ? 1 : 0.22)

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full rounded-2xl" role="img" aria-label={ARCHER_LABELS[s][lang]}>
      <rect width="400" height="400" fill={SKY} />
      <Stars opacity={0.3} />
      <rect y="330" width="400" height="70" fill="#141530" />

      {/* Sanchita: quiver full of arrows */}
      <motion.g animate={{ opacity: dim(0) }}>
        {[48, 56, 64, 72, 80].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="210" x2={x - 4 + i * 2} y2={140 + (i % 2) * 10} stroke="#e8d9b0" strokeWidth="2.5" />
            <path d={`M${x - 4 + i * 2} ${140 + (i % 2) * 10} l-5 -10 m5 10 l5 -10`} stroke="#e2553f" strokeWidth="2.5" />
          </g>
        ))}
        <rect x="40" y="200" width="48" height="125" rx="10" fill="#8b5a2b" />
        <rect x="40" y="200" width="48" height="16" rx="6" fill="#a8743f" />
      </motion.g>

      {/* Prarabdha: arrow in flight */}
      <motion.g
        animate={{ opacity: dim(1), x: reduce ? 0 : [0, 90, 0] }}
        transition={{ opacity: { duration: 0.4 }, x: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <line x1="180" y1="105" x2="250" y2="95" stroke="#e8d9b0" strokeWidth="3" />
        <path d="M250 95 l-10 -6 l2 10 z" fill="#e8d9b0" />
        <path d="M180 105 l-8 -7 m8 7 l-6 8" stroke="#e2553f" strokeWidth="2.5" />
      </motion.g>

      {/* Kriyamana: bow with an arrow drawn back */}
      <motion.g animate={{ opacity: dim(2) }}>
        <path d="M160 140 Q220 230 160 320" fill="none" stroke="#c98a3d" strokeWidth="6" strokeLinecap="round" />
        <path d="M160 140 L132 230 L160 320" fill="none" stroke="#ddd" strokeWidth="1.5" />
        <line x1="132" y1="230" x2="235" y2="230" stroke="#e8d9b0" strokeWidth="3" />
        <path d="M235 230 l-11 -6 v12 z" fill="#e8d9b0" />
        <circle cx="132" cy="230" r="7" fill="#e0b48a" />
      </motion.g>

      {/* Agami: the target, and the path back into the quiver */}
      <motion.g animate={{ opacity: dim(3) }}>
        <path d="M240 230 Q300 200 320 230" fill="none" stroke="#f5b83d" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="345" cy="232" r="34" fill="#f4efe4" />
        <circle cx="345" cy="232" r="23" fill="#e2553f" />
        <circle cx="345" cy="232" r="11" fill="#f4efe4" />
        {s === 3 && (
          <motion.path d="M345 275 Q220 380 70 330" fill="none" stroke="#f5b83d" strokeWidth="2" strokeDasharray="5 5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
        )}
      </motion.g>

      <text x="200" y="372" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">{ARCHER_LABELS[s][lang]}</text>
    </svg>
  )
}

// ─── Seed to fruit ───────────────────────────────────────────────────────────

const SEED_LABELS: Bi[] = [
  { en: 'Past life: an action plants a seed', ne: 'पूर्वजन्म: कर्मले बीउ रोप्छ' },
  { en: 'Time passes: the seed ripens unseen', ne: 'समय बित्छ: बीउ नदेखिने गरी पाक्छ' },
  { en: 'This life: the fruit is your bhagya', ne: 'यो जन्म: फल नै तपाईंको भाग्य' },
  { en: 'Your response plants the next seed', ne: 'तपाईंको प्रतिक्रियाले अर्को बीउ रोप्छ' },
]

/** Scroll scene: a seed sown in a past life grows into the fruit we call bhagya. */
export function SeedToFruit({ step }: { step: number }) {
  const { lang } = useLang()
  const s = Math.min(step, 3)
  const grow = { type: 'spring', stiffness: 60, damping: 14 } as const

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full rounded-2xl" role="img" aria-label={SEED_LABELS[s][lang]}>
      <defs>
        <linearGradient id="stf-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fdf1dc" />
          <stop offset="1" stopColor="#f6e2c4" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#stf-sky)" />
      <rect y="270" width="400" height="130" fill="#7a5233" />
      <rect y="270" width="400" height="8" fill="#5f8f3e" />

      {/* Seed */}
      <motion.ellipse cx="200" cy={s === 0 ? 255 : 300} rx="9" ry="6" fill="#4b2e1a"
        animate={{ cy: s === 0 ? [180, 300] : 300 }} transition={{ duration: 1.2 }} />

      {/* Roots and sprout */}
      <motion.g initial={false} animate={{ opacity: s >= 1 ? 1 : 0 }}>
        <path d="M200 300 q-14 20 -30 28 M200 300 q4 26 -4 44 M200 300 q16 18 34 22" stroke="#d8b48a" strokeWidth="2.5" fill="none" />
      </motion.g>

      {/* Tree */}
      <motion.g initial={false} animate={{ scaleY: s >= 2 ? 1 : s === 1 ? 0.18 : 0, opacity: s >= 1 ? 1 : 0 }} transition={grow}
        style={{ originX: '200px', originY: '272px' }}>
        <rect x="191" y="150" width="18" height="122" fill="#6b4226" rx="4" />
        <motion.g animate={{ scale: s >= 2 ? 1 : 0.2 }} transition={grow} style={{ originX: '200px', originY: '150px' }}>
          <circle cx="200" cy="120" r="62" fill="#4f8a3c" />
          <circle cx="152" cy="150" r="40" fill="#5d9b46" />
          <circle cx="248" cy="150" r="40" fill="#5d9b46" />
          {/* Sweet fruits (punya) and bitter fruits (unfinished lessons) */}
          {[[170, 110, '#f5b83d'], [222, 96, '#f5b83d'], [244, 150, '#7d5a8c'], [150, 160, '#f5b83d'], [200, 150, '#7d5a8c']].map(([x, y, c], i) => (
            <motion.circle key={i} cx={x as number} cy={y as number} r="10" fill={c as string}
              initial={false} animate={{ scale: s >= 2 ? 1 : 0 }} transition={{ delay: s >= 2 ? 0.4 + i * 0.1 : 0 }}
              style={{ originX: `${x}px`, originY: `${y}px` }} />
          ))}
        </motion.g>
      </motion.g>

      {/* Picked fruit and a new seed being planted */}
      <AnimatePresence>
        {s === 3 && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <circle cx="300" cy="255" r="10" fill="#f5b83d" />
            <motion.ellipse cx="330" rx="7" ry="5" fill="#2f6f45" initial={{ cy: 230 }} animate={{ cy: 296 }} transition={{ duration: 1, delay: 0.3 }} />
            <motion.circle cx="330" cy="296" r="16" fill="none" stroke="#2f6f45" strokeWidth="2"
              animate={{ r: [10, 22], opacity: [0.8, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: 1.3 }} />
          </motion.g>
        )}
      </AnimatePresence>

      <rect x="0" y="352" width="400" height="48" fill="#5c3c24" />
      <text x="200" y="382" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">{SEED_LABELS[s][lang]}</text>
    </svg>
  )
}

// ─── Choices: shaping the next bhagya ────────────────────────────────────────

interface Scenario {
  situation: Bi
  options: { choice: Bi; seed: Bi; good: boolean }[]
}

const SCENARIOS: Scenario[] = [
  {
    situation: { en: 'Your small shop loses money for a whole season, through no fault of yours.', ne: 'तपाईंको कुनै गल्ती बिना, तपाईंको सानो पसलले पूरै एक सिजन घाटा बेहोर्छ।' },
    options: [
      { choice: { en: 'Blame your stars and close the shutters.', ne: 'ग्रहलाई दोष दिएर सटर बन्द गर्ने।' }, seed: { en: 'A seed of helplessness. Next time trouble comes, giving up will feel natural.', ne: 'असहायपनको बीउ। अर्को पटक दुःख आउँदा हार मान्नु स्वाभाविक लाग्नेछ।' }, good: false },
      { choice: { en: 'Study what changed, cut costs, try something new.', ne: 'के बदलियो बुझ्ने, खर्च घटाउने, नयाँ प्रयास गर्ने।' }, seed: { en: 'A seed of resilience. The loss becomes experience, and the next opportunity finds you ready.', ne: 'धैर्य र लचिलोपनको बीउ। घाटा अनुभव बन्छ, र अर्को अवसरले तपाईंलाई तयार भेट्छ।' }, good: true },
    ],
  },
  {
    situation: { en: 'A neighbour spreads a false rumour about your family.', ne: 'एक छिमेकीले तपाईंको परिवारबारे झुटो हल्ला फैलाउँछ।' },
    options: [
      { choice: { en: 'Spread a worse rumour about them.', ne: 'उनीबारे झन् नराम्रो हल्ला फैलाउने।' }, seed: { en: 'A seed of conflict. The quarrel grows, and both families carry it for years.', ne: 'द्वन्द्वको बीउ। झगडा बढ्छ, र दुवै परिवारले वर्षौंसम्म बोक्छन्।' }, good: false },
      { choice: { en: 'Speak to them calmly, and keep your own conduct clean.', ne: 'शान्तसँग कुरा गर्ने, र आफ्नो आचरण सफा राख्ने।' }, seed: { en: 'A seed of trust. In time people see the truth, and your word carries weight.', ne: 'विश्वासको बीउ। समयसँगै मानिसले सत्य देख्छन्, र तपाईंको बोलीको मूल्य बढ्छ।' }, good: true },
    ],
  },
  {
    situation: { en: 'You win a prize you did not expect.', ne: 'तपाईंले अनपेक्षित पुरस्कार जित्नुहुन्छ।' },
    options: [
      { choice: { en: 'Spend it all on yourself, fast.', ne: 'सबै आफैंमाथि, छिटो खर्च गर्ने।' }, seed: { en: 'The good fortune is used up, and nothing new is planted.', ne: 'सौभाग्य खर्च भएर सकिन्छ, नयाँ केही रोपिँदैन।' }, good: false },
      { choice: { en: 'Save part, and share part with someone in need.', ne: 'केही बचत गर्ने, र केही खाँचोमा परेकालाई बाँड्ने।' }, seed: { en: 'Today’s luck becomes tomorrow’s security, and the giving plants new punya.', ne: 'आजको भाग्य भोलिको सुरक्षा बन्छ, र दानले नयाँ पुण्य रोप्छ।' }, good: true },
    ],
  },
]

/** Interactive: the same prarabdha, two responses, two different seeds for the future. */
export function ChoicesShapeBhagya() {
  const { lang } = useLang()
  const t = useT()
  const [sc, setSc] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const scenario = SCENARIOS[sc]

  return (
    <div>
      <div className="flex gap-2">
        {SCENARIOS.map((_, i) => (
          <button key={i} onClick={() => { setSc(i); setPick(null) }} aria-pressed={i === sc}
            className={cn('h-9 w-9 rounded-full border text-sm font-semibold', i === sc ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground')}>
            {i + 1}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-[#0f1024] p-4 text-white">
        <p className="text-xs uppercase tracking-wider text-white/60">{t('What life brings (prarabdha)', 'जीवनले ल्याएको (प्रारब्ध)')}</p>
        <p className="mt-1">{scenario.situation[lang]}</p>
      </div>

      <p className="mt-4 text-sm font-medium">{t('What do you do? (kriyamana)', 'तपाईं के गर्नुहुन्छ? (क्रियमाण)')}</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {scenario.options.map((o, i) => (
          <button key={i} onClick={() => setPick(i)} aria-pressed={pick === i}
            className={cn('rounded-xl border p-3 text-left text-sm transition-colors',
              pick === i ? (o.good ? 'border-green-600 bg-green-50' : 'border-amber-600 bg-amber-50') : 'border-border hover:border-primary/40')}>
            {o.choice[lang]}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {pick !== null && (
          <motion.div key={`${sc}${pick}${lang}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={cn('mt-4 rounded-xl border-l-4 p-4', scenario.options[pick].good ? 'border-green-600 bg-green-50' : 'border-amber-600 bg-amber-50')}>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('The seed for your future (agami)', 'भविष्यको बीउ (आगामी)')}</p>
            <p className="mt-1">{scenario.options[pick].seed[lang]}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
