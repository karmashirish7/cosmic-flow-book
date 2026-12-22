import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

type Bi = { en: string; ne: string }

/** A seated person seen from above, facing `deg` (0 = north/up, 90 = east/right). */
function Person({ x, y, deg, color, label }: { x: number; y: number; deg: number; color: string; label: string }) {
  return (
    <motion.g initial={false} animate={{ x, y }} transition={{ type: 'spring', stiffness: 80, damping: 15 }}>
      <motion.g initial={false} animate={{ rotate: deg }} transition={{ type: 'spring', stiffness: 80, damping: 15 }}>
        <circle r="22" fill={color} />
        <path d="M-9 -18 L0 -34 L9 -18 z" fill={color} />
      </motion.g>
      <text y="44" textAnchor="middle" fontSize="13" fontWeight="600" fill="hsl(var(--foreground))">{label}</text>
    </motion.g>
  )
}

/** Interactive: where the astrologer and the client sit, face to face or in an L. */
export function SeatingDiagram() {
  const t = useT()
  const [layout, setLayout] = useState<'face' | 'l'>('face')
  // Astrologer always sits west of the table, facing east.
  const client = layout === 'face' ? { x: 290, y: 200, deg: 270 } : { x: 200, y: 290, deg: 0 }

  return (
    <div>
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-secondary p-1 text-sm">
        {(['face', 'l'] as const).map(v => (
          <button key={v} onClick={() => setLayout(v)} aria-pressed={layout === v}
            className={cn('rounded-md px-2 py-1.5', layout === v ? 'bg-card font-medium text-primary shadow-sm' : 'text-muted-foreground')}>
            {v === 'face' ? t('Face to face', 'आमनेसामने') : t('L-shape', 'L आकार')}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 400 400" className="mx-auto mt-4 w-full max-w-sm" role="img"
        aria-label={t('Seating plan for a consultation', 'परामर्शमा बस्ने व्यवस्था')}>
        {/* Compass */}
        <g fontSize="13" fontWeight="700" fill="hsl(var(--primary))" textAnchor="middle">
          <text x="200" y="24">{t('N', 'उ')}</text>
          <text x="200" y="392">{t('S', 'द')}</text>
          <text x="388" y="205">{t('E', 'पू')}</text>
          <text x="14" y="205">{t('W', 'प')}</text>
        </g>
        <circle cx="200" cy="200" r="168" fill="none" stroke="hsl(var(--border))" strokeDasharray="3 6" />
        <rect x="160" y="160" width="80" height="80" rx="8" fill="#e9dcc6" stroke="#b79a6c" />
        <rect x="180" y="185" width="40" height="30" rx="2" fill="#fffaf2" stroke="#8b1e1e" />
        <Person x={110} y={200} deg={90} color="#8b1e1e" label={t('Astrologer', 'ज्योतिषी')} />
        <Person x={client.x} y={client.y} deg={client.deg} color="#3b82c4" label={t('Client', 'सेवाग्राही')} />
      </svg>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {layout === 'face'
          ? t('The astrologer faces east; the client, across the table, faces west.', 'ज्योतिषी पूर्व फर्किन्छन्; टेबलपारि सेवाग्राही पश्चिम फर्किन्छन्।')
          : t('The astrologer faces east; the client sits at their right and faces north. Both face an auspicious direction.', 'ज्योतिषी पूर्व फर्किन्छन्; सेवाग्राही उनको दाहिनेपट्टि उत्तर फर्केर बस्छन्। दुवै शुभ दिशातिर फर्किन्छन्।')}
      </p>
    </div>
  )
}

const DAYS: { name: Bi; kind: 'good' | 'ok' | 'avoid' }[] = [
  { name: { en: 'Sun', ne: 'आइत' }, kind: 'good' },
  { name: { en: 'Mon', ne: 'सोम' }, kind: 'ok' },
  { name: { en: 'Tue', ne: 'मंगल' }, kind: 'avoid' },
  { name: { en: 'Wed', ne: 'बुध' }, kind: 'ok' },
  { name: { en: 'Thu', ne: 'बिही' }, kind: 'good' },
  { name: { en: 'Fri', ne: 'शुक्र' }, kind: 'good' },
  { name: { en: 'Sat', ne: 'शनि' }, kind: 'avoid' },
]

const TIMES: { name: Bi; kind: 'good' | 'ok' | 'avoid' }[] = [
  { name: { en: 'Sunrise to noon', ne: 'सूर्योदयदेखि मध्याह्न' }, kind: 'good' },
  { name: { en: 'Afternoon', ne: 'दिउँसो' }, kind: 'ok' },
  { name: { en: 'Dusk (sandhya)', ne: 'सन्ध्याकाल' }, kind: 'avoid' },
  { name: { en: 'Night', ne: 'राति' }, kind: 'avoid' },
]

const KIND_STYLE = {
  good: 'border-green-600 bg-green-50 text-green-800',
  ok: 'border-border bg-card text-foreground',
  avoid: 'border-amber-600 bg-amber-50 text-amber-800',
}

/** Interactive: pick a day and a time to see the traditional guidance. */
export function WhenToConsult() {
  const { lang } = useLang()
  const t = useT()
  const [day, setDay] = useState(4)
  const [time, setTime] = useState(0)
  const d = DAYS[day]
  const tm = TIMES[time]
  const verdict =
    d.kind === 'avoid' || tm.kind === 'avoid'
      ? t('Traditionally avoided for a general reading. Keep these for remedies or urgent problems.', 'सामान्य फलादेशका लागि परम्परागत रूपमा टारिन्छ। ग्रहशान्ति वा तत्काल समस्याका लागि मात्र।')
      : d.kind === 'good' && tm.kind === 'good'
        ? t('The best combination: a benefic day and a calm, sattvic morning.', 'सबैभन्दा उत्तम संयोग: शुभ बार र शान्त, सात्त्विक बिहान।')
        : t('Acceptable. A morning on Sunday, Thursday or Friday is better still.', 'ठिकै छ। आइत, बिही वा शुक्रबारको बिहान झन् राम्रो।')

  return (
    <div>
      <p className="text-sm font-medium">{t('Day', 'बार')}</p>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {DAYS.map((x, i) => (
          <button key={i} onClick={() => setDay(i)} aria-pressed={i === day}
            className={cn('rounded-lg border py-2 text-xs font-medium transition-all', KIND_STYLE[x.kind], i === day && 'ring-2 ring-primary ring-offset-1')}>
            {x.name[lang]}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm font-medium">{t('Time', 'समय')}</p>
      <div className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-4">
        {TIMES.map((x, i) => (
          <button key={i} onClick={() => setTime(i)} aria-pressed={i === time}
            className={cn('rounded-lg border px-2 py-2 text-xs font-medium transition-all', KIND_STYLE[x.kind], i === time && 'ring-2 ring-primary ring-offset-1')}>
            {x.name[lang]}
          </button>
        ))}
      </div>
      <motion.p key={`${day}${time}${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="mt-4 rounded-lg bg-secondary/60 p-3 text-sm">
        {verdict}
      </motion.p>
      <p className="mt-2 text-xs text-muted-foreground">
        {t('Also avoided: eclipses, the days around Aunsi, a household in sutak, and any time the astrologer or the client is angry, unwell or upset.',
          'यस्तै टारिने: ग्रहण, औंसी आसपासका दिन, सुतक परेको घर, र ज्योतिषी वा सेवाग्राही रिसाएको, बिरामी वा अशान्त भएको समय।')}
      </p>
    </div>
  )
}
