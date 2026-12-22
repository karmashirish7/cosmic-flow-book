import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { SKY, polar } from '@/course/kit/svg'
import { GRAHAS, type GrahaId } from '@/course/data/grahas'
import { StarField } from './bodies'
import { useTicker } from './anim'
import { digits, useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

type Bi = { en: string; ne: string }

// The seven visible grahas from slowest to fastest: the order the horas follow.
const ORDER: { id: GrahaId; round: Bi; rashi: Bi; period: number }[] = [
  { id: 'sa', period: 10759, round: { en: 'about 29½ years', ne: 'करिब साढे २९ वर्ष' }, rashi: { en: 'about 2½ years', ne: 'करिब साढे २ वर्ष' } },
  { id: 'ju', period: 4333, round: { en: 'about 12 years', ne: 'करिब १२ वर्ष' }, rashi: { en: 'about 1 year', ne: 'करिब १ वर्ष' } },
  { id: 'ma', period: 687, round: { en: '687 days (about 1 year 10 months)', ne: '६८७ दिन (करिब १ वर्ष १० महिना)' }, rashi: { en: 'about 1½ months', ne: 'करिब डेढ महिना' } },
  { id: 'su', period: 365.25, round: { en: '1 year', ne: '१ वर्ष' }, rashi: { en: 'about 1 month', ne: 'करिब १ महिना' } },
  { id: 've', period: 224.7, round: { en: '225 days (round the Sun)', ne: '२२५ दिन (सूर्यको वरिपरि)' }, rashi: { en: 'about 1 month', ne: 'करिब १ महिना' } },
  { id: 'me', period: 88, round: { en: '88 days (round the Sun)', ne: '८८ दिन (सूर्यको वरिपरि)' }, rashi: { en: 'about 1 month', ne: 'करिब १ महिना' } },
  { id: 'mo', period: 27.3, round: { en: '27⅓ days', ne: 'करिब २७ दिन' }, rashi: { en: 'about 2¼ days', ne: 'करिब सवा २ दिन' } },
]
const WEEKDAY: Record<string, Bi> = {
  su: { en: 'Sunday', ne: 'आइतबार' }, mo: { en: 'Monday', ne: 'सोमबार' }, ma: { en: 'Tuesday', ne: 'मंगलबार' },
  me: { en: 'Wednesday', ne: 'बुधबार' }, ju: { en: 'Thursday', ne: 'बिहीबार' }, ve: { en: 'Friday', ne: 'शुक्रबार' }, sa: { en: 'Saturday', ne: 'शनिबार' },
}
const graha = (id: GrahaId) => GRAHAS.find(g => g.id === id)!
const idx = (id: GrahaId) => ORDER.findIndex(o => o.id === id)
const lordOf = (day: number, hora: number) => ORDER[(day + hora) % 7].id

const STEPS: { len: number; title: Bi }[] = [
  { len: 9, title: { en: 'Order by speed', ne: 'गतिअनुसार क्रम' } },
  { len: 11, title: { en: 'Giving out the horas', ne: 'होरा बाँड्ने' } },
  { len: 17, title: { en: '24 horas from sunrise', ne: 'सूर्योदयदेखि २४ होरा' } },
  { len: 12, title: { en: 'The week', ne: 'हप्ता' } },
]
const HORA_S2 = 1.25 // seconds per hora in step 2
const HORA_S3 = 0.62 // seconds per hora in step 3
const DAY_S4 = 1.5 // seconds per day in step 4

const C = { x: 200, y: 200 }
const pt = (i: number, r = 132) => polar(C.x, C.y, r, 90 - (i * 360) / 7)
const time = (h: number) => `${String((6 + h) % 24).padStart(2, '0')}:00`

/**
 * Interactive: why the week runs Sunday, Monday, Tuesday… Line up the grahas by speed, give each hora of the day
 * to the next graha in that line, starting at sunrise with the lord of the day, and the 25th hora (the next sunrise)
 * lands three places on: that graha rules the next day.
 */
export function HoraStory() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [st, setSt] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [day, setDay] = useState(idx('su'))
  useTicker(playing && !reduce, dt => {
    if (st + dt <= STEPS[step].len) { setSt(st + dt); return }
    if (step < 3) { setStep(step + 1); setSt(0) } else setPlaying(false)
  })
  const goTo = (i: number) => { setStep(i); setSt(0); setPlaying(!reduce) }
  const tt = reduce ? 99 : st
  const name = (id: GrahaId) => graha(id).name[lang].split(' (')[0]

  // How far along each step is.
  const h2 = Math.min(7, Math.floor(tt / HORA_S2)) // step 2: horas 0..7 (the 8th returns to the start)
  const h3 = Math.min(24, Math.floor(tt / HORA_S3)) // step 3: horas 0..24 (24 = the next sunrise)
  const d4 = Math.min(7, Math.floor(tt / DAY_S4)) // step 4: days shown
  const hora = step === 1 ? h2 : step === 2 ? h3 : 0
  const active = step === 1 || step === 2 ? (day + hora) % 7 : step === 3 ? (day + 3 * Math.max(0, d4 - 1)) % 7 : -1

  // ── Left: the picture.
  const race = (
    <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={t('The seven grahas racing at their speeds', 'आफ्नै गतिमा दौडिरहेका सात ग्रह')}>
      <rect width="400" height="400" fill={SKY} />
      <StarField n={50} seed={21} />
      <text x="16" y="26" fill="#fff" fontSize="12" fontWeight="600">{t('Each graha goes round the zodiac', 'हरेक ग्रह राशिचक्र घुम्छ')}</text>
      <text x="16" y="42" fill="#fff" fillOpacity="0.55" fontSize="9.5">{t('speeds compressed so the slow ones still move', 'ढिला ग्रह पनि सरेको देखियोस् भनेर गति खुम्च्याइएको')}</text>
      {ORDER.map((o, i) => {
        const g = graha(o.id)
        const y = 78 + i * 46
        const lapS = 1.8 * Math.sqrt(o.period / 27.3) // seconds per lap, compressed
        const k = ((tt / lapS) % 1 + 1) % 1
        const x = 110 + k * 270
        const laps = Math.floor(tt / lapS)
        return (
          <g key={o.id}>
            <text x="16" y={y + 4} fill="#fff" fontSize="11" fontWeight="600">{name(o.id)}</text>
            <line x1="110" x2="380" y1={y} y2={y} stroke={g.color} strokeOpacity="0.3" strokeWidth="2" strokeDasharray="2 4" />
            <line x1="110" x2={x} y1={y} y2={y} stroke={g.color} strokeOpacity="0.6" strokeWidth="2.5" />
            <circle cx={x} cy={y} r="8" fill={g.color} />
            {laps > 0 && <text x="380" y={y - 10} textAnchor="end" fill="#fff" fillOpacity="0.6" fontSize="9">{t(`${laps} ${laps === 1 ? 'round' : 'rounds'}`, `${digits(laps, lang)} फन्को`)}</text>}
          </g>
        )
      })}
      <text x="16" y="392" fill="#ffd36e" fontSize="11">{t('↑ slowest   ·   fastest ↓', '↑ सबैभन्दा ढिलो   ·   सबैभन्दा छिटो ↓')}</text>
    </svg>
  )

  const wheel = (
    <svg viewBox="0 0 400 400" className="w-full rounded-xl" role="img" aria-label={t('The seven grahas in order of speed, in a circle', 'गतिको क्रममा घेरामा सात ग्रह')}>
      <defs>
        <marker id="hs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#ffd36e" />
        </marker>
      </defs>
      <rect width="400" height="400" fill={SKY} />
      <StarField n={50} seed={23} />
      <circle cx={C.x} cy={C.y} r="132" fill="none" stroke="#fff" strokeOpacity="0.15" strokeDasharray="3 5" />
      {/* step 2 and 3: an arrow from each hora's graha to the next */}
      {(step === 1 || step === 2) && Array.from({ length: hora }, (_, k) => {
        const a = (day + k) % 7, b = (day + k + 1) % 7
        const [x1, y1] = pt(a, 104), [x2, y2] = pt(b, 104)
        const recent = hora - k <= (step === 1 ? 7 : 3)
        if (!recent) return null
        return <path key={k} d={`M${x1} ${y1} A104 104 0 0 1 ${x2} ${y2}`} fill="none" stroke="#ffd36e" strokeWidth="2.5"
          strokeOpacity={k === hora - 1 ? 1 : 0.35} markerEnd={k === hora - 1 ? 'url(#hs-arrow)' : undefined} />
      })}
      {/* step 4: each new day jumps three places: the lines draw a seven-pointed star */}
      {step === 3 && Array.from({ length: Math.max(0, d4 - 1) }, (_, k) => {
        const [x1, y1] = pt((day + 3 * k) % 7, 112), [x2, y2] = pt((day + 3 * (k + 1)) % 7, 112)
        return <motion.line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffd36e" strokeWidth="2.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
      })}
      {ORDER.map((o, i) => {
        const g = graha(o.id)
        const [x, y] = pt(i)
        const on = i === active
        const isDay = (step === 1 || step === 2) && i === day
        return (
          <g key={o.id}>
            {on && (
              <circle cx={x} cy={y} r="36" fill="#ffd36e" opacity="0.25">
                {!reduce && <animate attributeName="r" values="32;40;32" dur="1.2s" repeatCount="indefinite" />}
              </circle>
            )}
            <circle cx={x} cy={y} r="27" fill={g.color} stroke={on ? '#ffd36e' : isDay ? '#fff' : 'none'} strokeWidth="3" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#111">{name(o.id)}</text>
            <text x={pt(i, 170)[0]} y={pt(i, 170)[1] + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fillOpacity="0.6">{digits(i + 1, lang)}</text>
          </g>
        )
      })}
      {/* the centre: what is happening now */}
      {step === 1 || step === 2 ? (
        hora < 24 ? (
          <g>
            <text x={C.x} y={C.y - 16} textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize="12">{t(`Hora ${hora + 1}`, `होरा ${digits(hora + 1, lang)}`)}</text>
            <text x={C.x} y={C.y + 4} textAnchor="middle" fill="#ffd36e" fontSize="17" fontWeight="700">{name(lordOf(day, hora))}</text>
            <text x={C.x} y={C.y + 22} textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize="11">{digits(time(hora), lang)}–{digits(time(hora + 1), lang)}</text>
          </g>
        ) : (
          <g>
            <text x={C.x} y={C.y - 18} textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize="11">{t('Hora 25 = next sunrise', 'होरा २५ = अर्को सूर्योदय')}</text>
            <text x={C.x} y={C.y + 4} textAnchor="middle" fill="#ffd36e" fontSize="17" fontWeight="700">{name(lordOf(day, 24))}</text>
            <text x={C.x} y={C.y + 22} textAnchor="middle" fill="#fff" fontSize="12">→ {WEEKDAY[lordOf(day, 24)][lang]}</text>
          </g>
        )
      ) : active >= 0 && (
        <g>
          <text x={C.x} y={C.y - 6} textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize="12">{t('Day', 'वार')} {digits(Math.max(1, d4), lang)}</text>
          <text x={C.x} y={C.y + 14} textAnchor="middle" fill="#ffd36e" fontSize="16" fontWeight="700">{WEEKDAY[ORDER[active].id][lang]}</text>
        </g>
      )}
      <text x="14" y="376" fill="#fff" fontSize="11" fontWeight="600">{t('The seven grahas, slowest to fastest', 'सात ग्रह, ढिलोदेखि छिटोसम्म')}</text>
      <text x="14" y="391" fill="#fff" fillOpacity="0.55" fontSize="9.5">{t('going round clockwise: 1 → 7, then back to 1', 'घडीको दिशामा: १ → ७, फेरि १')}</text>
    </svg>
  )

  // ── Right: the words, step by step.
  const words = (() => {
    if (step === 0) return (
      <div>
        <p className="text-sm leading-relaxed">{t('First put the seven visible grahas in a line by how long each takes to go once round the zodiac, from the slowest to the fastest. This is the old order of the planets, farthest to nearest.', 'पहिले देखिने सात ग्रहलाई राशिचक्र एक फन्को घुम्न लाग्ने समयअनुसार, सबैभन्दा ढिलोदेखि सबैभन्दा छिटोसम्म लाइनमा राख्नुहोस्। यही ग्रहहरूको पुरानो क्रम हो, टाढादेखि नजिकसम्म।')}</p>
        <table className="mt-3 w-full text-left text-xs">
          <thead className="text-muted-foreground"><tr><th className="py-1">#</th><th>{t('Graha', 'ग्रह')}</th><th>{t('One round', 'एक फन्को')}</th><th>{t('In one rashi', 'एक राशिमा')}</th></tr></thead>
          <tbody>
            {ORDER.map((o, i) => (
              <motion.tr key={o.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: tt > i * 0.9 ? 1 : 0.15, x: 0 }} className="border-t border-border">
                <td className="py-1.5 font-semibold">{digits(i + 1, lang)}</td>
                <td><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: graha(o.id).color }} />{name(o.id)}</td>
                <td>{o.round[lang]}</td>
                <td className="text-muted-foreground">{o.rashi[lang]}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-muted-foreground">{t('Rahu and Ketu are left out: they are points, not bodies you can see.', 'राहु र केतु यसमा पर्दैनन्: यी बिन्दु हुन्, देखिने पिण्ड होइनन्।')}</p>
      </div>
    )
    if (step === 1) return (
      <div>
        <p className="text-sm leading-relaxed">{t(`A day has 24 horas (hours), counted from sunrise. The first hora belongs to the lord of the day: on ${WEEKDAY[ORDER[day].id].en}, ${name(ORDER[day].id)}. Each next hora goes to the next graha in the line, and after Moon the line starts again at Saturn.`, `एक दिनमा सूर्योदयदेखि गनिने २४ होरा हुन्छन्। पहिलो होरा त्यस दिनको स्वामीको हुन्छ: ${WEEKDAY[ORDER[day].id].ne}मा ${name(ORDER[day].id)}। त्यसपछिको हरेक होरा लाइनको अर्को ग्रहलाई जान्छ, र चन्द्रपछि लाइन फेरि शनिबाट सुरु हुन्छ।`)}</p>
        <ol className="mt-3 space-y-1 text-sm">
          {Array.from({ length: h2 + 1 }, (_, k) => (
            <motion.li key={k} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className={cn('flex items-center gap-2', k === h2 && 'font-semibold text-primary')}>
              <span className="w-16 tabular-nums text-muted-foreground">{t(`Hora ${k + 1}`, `होरा ${digits(k + 1, lang)}`)}</span>
              <span className="w-24 tabular-nums text-muted-foreground">{digits(time(k), lang)}–{digits(time(k + 1), lang)}</span>
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: graha(lordOf(day, k)).color }} />
              {name(lordOf(day, k))}
              {k === 0 && <span className="text-xs text-muted-foreground">{t('(lord of the day)', '(वारको स्वामी)')}</span>}
              {k === 7 && <span className="text-xs text-muted-foreground">{t('(round again)', '(फेरि घुम्यो)')}</span>}
            </motion.li>
          ))}
        </ol>
      </div>
    )
    if (step === 2) return (
      <div>
        <p className="text-sm leading-relaxed">{t('Keep going through all 24 horas, sunrise to the next sunrise. The seven grahas go round three full times (21 horas) and three more horas are left over.', 'सूर्योदयदेखि अर्को सूर्योदयसम्म सबै २४ होरा गन्दै जानुहोस्। सात ग्रह तीन पटक पूरा घुम्छन् (२१ होरा) र अझै तीन होरा बाँकी रहन्छन्।')}</p>
        <div className="mt-3 grid grid-cols-2 gap-x-3 text-[11px]">
          {[0, 1].map(half => (
            <div key={half}>
              <p className="mb-1 font-semibold text-muted-foreground">{half === 0 ? t('☀ Day horas', '☀ दिनका होरा') : t('☾ Night horas', '☾ रातका होरा')}</p>
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: 12 }, (_, j) => {
                  const k = half * 12 + j
                  const shown = k <= h3 && k < 24
                  const g = graha(lordOf(day, k))
                  return (
                    <div key={k} className={cn('flex items-center gap-1 rounded px-1.5 py-1 transition-opacity', shown ? 'opacity-100' : 'opacity-20', k === h3 && 'ring-2 ring-primary')}
                      style={{ background: `${g.color}33` }}>
                      <span className="tabular-nums text-muted-foreground">{digits(time(k), lang)}</span>
                      <span className="truncate font-medium">{name(g.id)}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <AnimatePresence>
          {h3 >= 24 && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-900">
              {t(`The 25th hora is the next sunrise. It falls on ${name(lordOf(day, 24))}, so the next day is ${WEEKDAY[lordOf(day, 24)].en}.`, `२५औं होरा अर्को सूर्योदय हो। त्यो ${name(lordOf(day, 24))}मा पर्छ, त्यसैले अर्को दिन ${WEEKDAY[lordOf(day, 24)].ne} हो।`)}
            </motion.p>
          )}
        </AnimatePresence>
        <p className="mt-2 text-xs text-muted-foreground">{t('Here sunrise is taken as 06:00 and every hora as one hour. A real panchang divides daytime and night-time into 12 horas each, so their length changes with the season.', 'यहाँ सूर्योदय ०६:०० र हरेक होरा एक घण्टा मानिएको छ। वास्तविक पञ्चाङ्गमा दिन र रातलाई १२–१२ होरामा बाँडिन्छ, त्यसैले होराको लम्बाइ ऋतुअनुसार फरक हुन्छ।')}</p>
      </div>
    )
    return (
      <div>
        <p className="text-sm leading-relaxed">{t('So each new day starts three places further round the line (24 = 3 × 7 + 3). Jump three places seven times and you visit every graha once, drawing a seven-pointed star: that is the order of the week.', 'त्यसैले हरेक नयाँ दिन लाइनमा तीन ठाउँ अगाडिबाट सुरु हुन्छ (२४ = ३ × ७ + ३)। सात पटक तीन ठाउँ उफ्रिँदा हरेक ग्रह एक पटक आउँछ र सात कुने तारा बन्छ: यही हप्ताको क्रम हो।')}</p>
        <ol className="mt-3 space-y-1 text-sm">
          {Array.from({ length: Math.max(1, d4) }, (_, k) => {
            const id = ORDER[(day + 3 * k) % 7].id
            return (
              <motion.li key={k} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className={cn('flex items-center gap-2', k === d4 - 1 && 'font-semibold text-primary')}>
                <span className="w-6 text-muted-foreground">{digits(k + 1, lang)}.</span>
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: graha(id).color }} />
                <span className="w-24">{WEEKDAY[id][lang]}</span>
                <span className="text-xs text-muted-foreground">{t(`first hora: ${name(id)}`, `पहिलो होरा: ${name(id)}`)}{k > 0 && t(' · 3 places on', ' · ३ ठाउँ अगाडि')}</span>
              </motion.li>
            )
          })}
        </ol>
      </div>
    )
  })()

  return (
    <div>
      <div className="mb-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {STEPS.map((s, i) => (
          <button key={i} onClick={() => goTo(i)} aria-pressed={step === i}
            className={cn('relative overflow-hidden rounded-lg border px-2 py-1.5 text-left text-xs',
              step === i ? 'border-primary bg-primary/10 text-primary' : i < step ? 'border-border text-foreground' : 'border-border text-muted-foreground')}>
            <span className="font-semibold">{digits(i + 1, lang)}.</span> {s.title[lang]}
            {step === i && <span className="absolute bottom-0 left-0 h-0.5 bg-primary" style={{ width: `${Math.min(100, (st / s.len) * 100)}%` }} />}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-4 md:grid-cols-2">
        {step === 0 ? race : wheel}
        <AnimatePresence mode="wait">
          <motion.div key={step + lang} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {words}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => (step === 3 && !playing ? goTo(0) : setPlaying(p => !p))} aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        {step < 3 && (
          <button type="button" onClick={() => goTo(step + 1)} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground hover:border-primary/50">
            {t('Next step →', 'अर्को चरण →')}
          </button>
        )}
        <span className="ml-2 text-sm text-muted-foreground">{t('Start the day on:', 'दिन सुरु गर्नुहोस्:')}</span>
        <select value={day} onChange={e => { setDay(Number(e.target.value)); setSt(0); setPlaying(!reduce) }}
          className="rounded-md border border-border bg-card px-2 py-1 text-sm">
          {['su', 'mo', 'ma', 'me', 'ju', 've', 'sa'].map(id => (
            <option key={id} value={idx(id as GrahaId)}>{WEEKDAY[id][lang]}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
