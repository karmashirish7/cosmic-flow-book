import { useEffect, useId, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { BookOpen, Calculator, Globe2, HelpCircle, UserRound } from 'lucide-react'
import { SKY, polar } from '@/course/kit/svg'
import { GRAHAS, type GrahaId } from '@/course/data/grahas'
import { RASHIS } from '@/course/data/rashis'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

// ─── The example birth ─────────────────────────────────────────────────────────
// A birth at 5:42 AM, a little before sunrise. Each graha's place in degrees along
// the zodiac (0° = start of Mesha). The lagna, the point rising in the east, is at 228°:
// Vrishchika. The Sun (245°) is just below the eastern horizon, about to rise.
const EXAMPLE: Record<GrahaId, number> = { su: 245, mo: 60, ma: 150, me: 222, ju: 95, ve: 205, sa: 175, ra: 130, ke: 310 }
const LAGNA_DEG = 228
const LAGNA_SIGN = Math.floor(LAGNA_DEG / 30) + 1 // 8 = Vrishchika
// Half the zodiac is above the horizon: from the setting point (west) to the rising point (east).
const MID_DEG = LAGNA_DEG - 90
const aboveHorizon = (deg: number) => deg >= LAGNA_DEG - 180 && deg <= LAGNA_DEG

// North Indian chart: centre of each house (house 1 at the top, then anticlockwise),
// drawn in the square 40–360 and shrunk a little towards the middle.
const HOUSE_XY: [number, number][] = ([
  [200, 120], [120, 70], [70, 120], [120, 200], [70, 280], [120, 334],
  [200, 280], [280, 334], [330, 280], [280, 200], [330, 120], [280, 70],
] as [number, number][]).map(([x, y]) => [shrink(x), shrink(y)])
function shrink(v: number) { return 200 + (v - 200) * 0.9 }
const CHART_PATH = 'M56 56H344V344H56Z M56 56L344 344 M344 56L56 344 M200 56L344 200L200 344L56 200Z'

const signOf = (deg: number) => Math.floor(deg / 30) + 1
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** A ring-shaped slice between two angles (degrees, anticlockwise). */
function sector(cx: number, cy: number, r1: number, r2: number, a1: number, a2: number) {
  const [x1, y1] = polar(cx, cy, r2, a1)
  const [x2, y2] = polar(cx, cy, r2, a2)
  const [x3, y3] = polar(cx, cy, r1, a2)
  const [x4, y4] = polar(cx, cy, r1, a1)
  const large = a2 - a1 > 180 ? 1 : 0
  return `M${x1} ${y1}A${r2} ${r2} 0 ${large} 0 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 ${large} 1 ${x4} ${y4}Z`
}

const SKY_SIZE: Partial<Record<GrahaId, number>> = { su: 14, mo: 11 }

/** Where each graha goes in the kundali, side by side when a house holds more than one. */
const CHART_XY = (() => {
  const houseOf = (id: GrahaId) => ((signOf(EXAMPLE[id]) - LAGNA_SIGN + 12) % 12) + 1
  const byHouse: Record<number, GrahaId[]> = {}
  for (const g of GRAHAS) (byHouse[houseOf(g.id)] ??= []).push(g.id)
  return Object.fromEntries(GRAHAS.map(g => {
    const house = houseOf(g.id)
    const mates = byHouse[house]
    const [hx, hy] = HOUSE_XY[house - 1]
    return [g.id, [hx + (mates.indexOf(g.id) - (mates.length - 1) / 2) * 24, hy + 5]]
  })) as Record<GrahaId, [number, number]>
})()

// A small star pattern inside each rashi: [position along the 30° (0–1), across the belt (-1…1)].
const PATTERNS: [number, number][][] = RASHIS.map((_, i) => {
  const n = 3 + ((i * 7) % 3)
  return Array.from({ length: n }, (_, j) => [
    (j + 0.5) / n + Math.sin(i * 5.3 + j) * 0.08,
    Math.sin(i * 3.1 + j * 2.3) * 0.65,
  ] as [number, number])
})

const STAR_FIELD: [number, number, number, number][] = Array.from({ length: 90 }, (_, i) => [
  (i * 137.5) % 400, (i * 71.3 + 11) % 290, i % 7 === 0 ? 1.5 : i % 3 === 0 ? 1 : 0.6, 2 + (i % 5),
])

const CAPTIONS: { en: string; ne: string }[] = [
  { en: 'The sky at the moment of birth', ne: 'जन्मको क्षणको आकाश' },
  { en: 'The belt cut into twelve rashis', ne: 'पट्टी बाह्र राशिमा बाँडिएको' },
  { en: 'The rashi rising in the east is the lagna', ne: 'पूर्वमा उदाउँदो राशि नै लग्न' },
  { en: 'Twelve rashis around the Earth', ne: 'पृथ्वी वरिपरि बाह्र राशि' },
  { en: 'The kundali: a map of that sky', ne: 'जन्मकुण्डली: त्यो आकाशको नक्सा' },
]

/**
 * Scroll scene for "What is astrology?", one continuous animation driven by a single
 * progress number:
 * 0 the grahas along the zodiac belt in the dawn sky at the moment of birth,
 * 1 the belt is cut into twelve rashis, each with its own star group,
 * 2 the rashi on the eastern horizon lights up: the lagna,
 * 3 the belt closes into the ring of rashis round the Earth (half above the horizon, half below),
 * 4 the ring turns into the kundali and each graha drops into its house.
 */
export function SkyToChart({ step }: { step: number }) {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const scene = Math.min(step, 4)

  const progress = useMotionValue(scene)
  const [p, setP] = useState(scene)
  useMotionValueEvent(progress, 'change', setP)
  useEffect(() => {
    const c = animate(progress, scene, reduce ? { duration: 0 } : { duration: 1.7, ease: [0.65, 0, 0.35, 1] })
    return () => c.stop()
  }, [scene, reduce, progress])

  const d = clamp01(p)      // the belt is divided
  const h = clamp01(p - 1)  // the lagna lights up
  const a = clamp01(p - 2)  // sky → wheel
  const b = clamp01(p - 3)  // wheel → chart

  // The zodiac belt is one circle: an arch from the western to the eastern horizon,
  // then pulled out into the full ring round the Earth. East is on the left.
  const cy = lerp(412, 188, a)
  const ringR = lerp(212, 148, a)
  const bandW = lerp(34, 40, a)
  const k = lerp(116 / 180, 1, a) // degrees of screen per degree of zodiac
  const angleOf = (deg: number) => 90 + (deg - MID_DEG) * k
  const wheelFade = 1 - b
  const inner = ringR - bandW / 2
  const outer = ringR + bandW / 2

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img"
      aria-label={t('From the sky to a birth chart', 'आकाशदेखि जन्मकुण्डलीसम्म')}>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070817" />
          <stop offset="0.65" stopColor={SKY} />
          <stop offset="1" stopColor="#2a1d3d" />
        </linearGradient>
        <radialGradient id={`${uid}-dawn`} cx="0" cy="0.85" r="0.75">
          <stop offset="0" stopColor="#f08c2e" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#c2410c" stopOpacity="0.15" />
          <stop offset="1" stopColor="#f08c2e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-earth`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#6fb3ea" />
          <stop offset="1" stopColor="#1f5f9e" />
        </radialGradient>
        <filter id={`${uid}-glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-soft`}><feGaussianBlur stdDeviation="10" /></filter>
        <clipPath id={`${uid}-below`}>
          <rect x="0" y={cy} width="400" height="400" />
        </clipPath>
      </defs>

      {/* Sky, Milky Way and stars */}
      <rect width="400" height="400" fill={`url(#${uid}-sky)`} />
      <ellipse cx="210" cy="130" rx="260" ry="34" transform="rotate(-28 210 130)" fill="#c9c6ff"
        opacity={0.09 * (1 - a)} filter={`url(#${uid}-soft)`} />
      <g opacity={lerp(1, 0.3, b)} aria-hidden>
        {STAR_FIELD.map(([x, y, r, dur], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.6}>
            {!reduce && <animate attributeName="opacity" values="0.15;0.85;0.15" dur={`${dur}s`} begin={`${(i % 9) * 0.4}s`} repeatCount="indefinite" />}
          </circle>
        ))}
      </g>

      {/* The Earth rises into the middle of the wheel; the half of the ring below the horizon is shaded */}
      <g opacity={wheelFade}>
        <circle cx="200" cy={cy} r={outer} fill="#000" opacity={0.28 * a} clipPath={`url(#${uid}-below)`} />
        <circle cx="200" cy={cy} r={lerp(70, 24, a)} fill={`url(#${uid}-earth)`} />
        <circle cx="200" cy={cy} r={lerp(70, 24, a) + 6} fill="none" stroke="#6fb3ea" strokeOpacity="0.25" strokeWidth="3" />
      </g>

      {/* The zodiac belt / ring of rashis */}
      <g opacity={wheelFade}>
        <circle cx="200" cy={cy} r={ringR} fill="none" stroke="#c9c6ff" strokeOpacity={lerp(0.12, 0.07, a)} strokeWidth={bandW} />
        <circle cx="200" cy={cy} r={inner} fill="none" stroke="#e8c547" strokeOpacity={0.45 * d} />
        <circle cx="200" cy={cy} r={outer} fill="none" stroke="#e8c547" strokeOpacity={0.45 * d} />

        {/* The lagna's rashi lights up */}
        <path d={sector(200, cy, inner, outer, angleOf((LAGNA_SIGN - 1) * 30), angleOf(LAGNA_SIGN * 30))}
          fill="#e8c547" opacity={0.3 * h}>
          {!reduce && h > 0.99 && <animate attributeName="opacity" values="0.3;0.5;0.3" dur="2.4s" repeatCount="indefinite" />}
        </path>

        {RASHIS.map((r, i) => {
          const [x1, y1] = polar(200, cy, inner, angleOf(i * 30))
          const [x2, y2] = polar(200, cy, outer, angleOf(i * 30))
          const mid = angleOf(i * 30 + 15)
          const inSky = mid > 38 && mid < 142
          const [lx, ly] = polar(200, cy, lerp(outer + 10, ringR, a), mid)
          const isLagna = i + 1 === LAGNA_SIGN
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e8c547" strokeOpacity={0.5 * d} />
              {/* Its star group: bright in the sky, gone once the ring forms */}
              <g opacity={d * (1 - a)}>
                {PATTERNS[i].map(([u, v], j) => {
                  const [sx, sy] = polar(200, cy, ringR + v * bandW / 2, angleOf(i * 30 + u * 30))
                  const next = PATTERNS[i][j + 1]
                  const [nx, ny] = next ? polar(200, cy, ringR + next[1] * bandW / 2, angleOf(i * 30 + next[0] * 30)) : [sx, sy]
                  return (
                    <g key={j}>
                      {next && <line x1={sx} y1={sy} x2={nx} y2={ny} stroke="#f5e6b8" strokeOpacity="0.35" strokeWidth="0.8" />}
                      <circle cx={sx} cy={sy} r={j % 2 ? 1.3 : 1.8} fill="#fff8e1" />
                    </g>
                  )
                })}
              </g>
              <text x={lx} y={ly + 3} textAnchor="middle" fontSize={lang === 'ne' ? 10 : 8.5}
                fill={isLagna && h > 0.5 ? '#fde68a' : '#f5e6b8'} fontWeight={isLagna && h > 0.5 ? 700 : 400}
                opacity={d * (inSky ? 1 : a)}>
                {r.name[lang]}
              </text>
            </g>
          )
        })}

        {/* The horizon through the Earth, east on the left */}
        <g opacity={a}>
          <line x1={200 - outer - 4} y1={cy} x2={200 + outer + 4} y2={cy} stroke="#fff" strokeOpacity="0.5" strokeDasharray="4 4" />
          <text x={200 - outer - 3} y={cy + 12} textAnchor="end" fontSize="8" fontWeight="700" fill="#fde68a">{t('EAST', 'पूर्व')}</text>
          <text x={200 - outer - 3} y={cy + 22} textAnchor="end" fontSize="7.5" fill="#fde68a" fillOpacity="0.8">{t('lagna', 'लग्न')}</text>
          <text x={200 + outer + 3} y={cy - 4} fontSize="8" fill="#fff" fillOpacity="0.6">{t('WEST', 'पश्चिम')}</text>
        </g>
      </g>

      {/* Dawn glow in the east and the hills: the place of birth */}
      <g opacity={1 - a} transform={`translate(0 ${a * 110})`}>
        <rect y="150" width="400" height="250" fill={`url(#${uid}-dawn)`} />
        <path d="M0 400V308L38 300L66 314L104 284L128 298L156 276L186 294L226 268L258 290L288 282L326 300L360 292L400 304V400Z" fill="#1b1a33" />
        <path d="M0 400V346L58 330L122 350L192 326L262 346L330 322L400 342V400Z" fill="#0b0a1a" />
        <text x="16" y="26" fill="#fff" fillOpacity="0.55" fontSize="10" letterSpacing="1">
          {t('BIRTH · 5:42 AM', 'जन्म · बिहान ५:४२')}
        </text>
        {/* East and west, and the lagna callout */}
        <g opacity={h}>
          <text x="10" y="324" fontSize="9" letterSpacing="1.5" fill="#fff" fillOpacity="0.7">{t('← EAST', '← पूर्व')}</text>
          <text x="390" y="324" textAnchor="end" fontSize="9" letterSpacing="1.5" fill="#fff" fillOpacity="0.7">{t('WEST →', 'पश्चिम →')}</text>
          <text x="10" y="341" fontSize="11" fontWeight="700" fill="#fde68a">
            {t(`Lagna: ${RASHIS[LAGNA_SIGN - 1].name.en} rising`, `लग्न: ${RASHIS[LAGNA_SIGN - 1].name.ne} उदाउँदै`)}
          </text>
        </g>
      </g>

      {/* The kundali draws itself */}
      <g opacity={b}>
        <rect x="56" y="56" width="288" height="288" fill="#161735" />
        <path d={CHART_PATH} pathLength={1} fill="none" stroke="#e8c547" strokeWidth="1.6"
          strokeDasharray="1" strokeDashoffset={1 - b} />
        <path d="M200 56L272 128L200 200L128 128Z" fill="#e8c547" opacity={0.15 * clamp01(b * 2 - 1)} />
        {HOUSE_XY.map(([x, y], i) => (
          <text key={i} x={x} y={y - 12} textAnchor="middle" fontSize="10" fill="#f5e6b8" fillOpacity={0.55 * clamp01(b * 2 - 1)}>
            {((LAGNA_SIGN - 1 + i) % 12) + 1}
          </text>
        ))}
        <text x="200" y="166" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#e8c547" fillOpacity={clamp01(b * 2 - 1)}>
          {t('LAGNA', 'लग्न')}
        </text>
      </g>

      {/* The grahas: the same nine dots all the way through */}
      {GRAHAS.map(g => {
        const deg = EXAMPLE[g.id]
        const node = g.id === 'ra' || g.id === 'ke'
        // Rahu and Ketu are invisible points; grahas below the horizon are hidden by the hills.
        const hiddenInSky = node || !aboveHorizon(deg)
        const [wx, wy] = polar(200, cy, lerp(ringR, inner - (node ? 46 : 24), a), angleOf(deg))
        const [cxp, cyp] = CHART_XY[g.id]
        const x = lerp(wx, cxp, b)
        const y = lerp(wy, cyp, b)
        const skySize = SKY_SIZE[g.id] ?? 6.5
        const size = p < 3 ? lerp(skySize, 10, a) : lerp(10, 10.5, b)
        return (
          <g key={g.id} opacity={hiddenInSky ? a : 1}>
            {!node && <circle cx={x} cy={y} r={size * 1.9} fill={g.color} opacity={0.45} filter={`url(#${uid}-glow)`} />}
            <circle cx={x} cy={y} r={size}
              fill={node ? '#24254a' : g.color}
              stroke={node ? g.color : 'none'} strokeWidth={node ? 1.5 : 0} strokeDasharray={node ? '2 2' : undefined} />
            <text x={x} y={y + 3.3} textAnchor="middle" fontSize="8.5" fontWeight="700"
              fill={node ? '#e5e3f5' : '#111'} opacity={clamp01(a * 2 - 0.6)}>
              {g.abbr[lang]}
            </text>
            <text x={x} y={y - size - 6} textAnchor="middle" fill="#fff" fontSize="10.5" opacity={(1 - clamp01(a * 3)) * 0.9}>
              {g.name[lang].split(' ')[0]}
            </text>
          </g>
        )
      })}

      {/* Caption */}
      <AnimatePresence mode="wait">
        <motion.g key={scene + lang} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
          <rect x="60" y="364" width="280" height="26" rx="13" fill="#000" fillOpacity="0.5" />
          <text x="200" y="381" textAnchor="middle" fill="#fff" fontSize="12">{CAPTIONS[scene][lang]}</text>
        </motion.g>
      </AnimatePresence>
    </svg>
  )
}

// ─── The three branches ────────────────────────────────────────────────────────

const BRANCHES = [
  {
    id: 'siddhanta', Icon: Calculator,
    name: { en: 'Siddhanta', ne: 'सिद्धान्त' },
    tag: { en: 'Astronomy and mathematics', ne: 'खगोल र गणित' },
    body: {
      en: 'The foundation of everything else. Siddhanta works out, by calculation, exactly where the Sun, the Moon and every graha stand at any moment, past or future. It sets the units of time, from the breath (prana) to the great ages (yugas), fixes sunrise and the rising lagna, and builds the panchang: tithi, nakshatra, yoga, karana and weekday. Without Siddhanta no chart could be drawn and no prediction made.',
      ne: 'अरू सबैको जग। सिद्धान्तले गणनाद्वारा कुनै पनि क्षणमा, भूत होस् वा भविष्य, सूर्य, चन्द्र र हरेक ग्रह ठ्याक्कै कहाँ छन् भनेर निकाल्छ। यसले प्राणदेखि युगसम्मका समयका एकाइ तय गर्छ, सूर्योदय र उदाउँदो लग्न निकाल्छ, अनि तिथि, नक्षत्र, योग, करण र वार सहितको पञ्चाङ्ग बनाउँछ। सिद्धान्तबिना न कुण्डली बन्छ, न फलादेश।',
    },
    covers: {
      en: ['Planet positions', 'Panchang', 'Eclipses', 'Sunrise and lagna', 'Sankranti and adhik maas', 'Units of time'],
      ne: ['ग्रहको स्थिति', 'पञ्चाङ्ग', 'ग्रहण', 'सूर्योदय र लग्न', 'संक्रान्ति र अधिकमास', 'समयका एकाइ'],
    },
    questions: {
      en: [
        'Where exactly is Shani (Saturn) today, and when will it change rashi?',
        'At what time will next year’s solar eclipse begin and end in Kathmandu?',
        'Which tithi falls on the first day of Dashain this year?',
        'When does the Sun enter Makara, for Maghe Sankranti?',
        'Does this year have an adhik maas (extra month)?',
        'A baby was born at 5:42 AM: which lagna was rising?',
      ],
      ne: [
        'आज शनि ठ्याक्कै कहाँ छ, र कहिले राशि बदल्छ?',
        'अर्को वर्षको सूर्यग्रहण काठमाडौंमा कति बजे सुरु भई कति बजे सकिन्छ?',
        'यो वर्ष दशैंको पहिलो दिन कुन तिथि पर्छ?',
        'माघे संक्रान्तिका लागि सूर्य मकरमा कहिले प्रवेश गर्छ?',
        'यो वर्ष अधिकमास छ कि छैन?',
        'बिहान ५:४२ मा जन्मेको बच्चाको लग्न कुन थियो?',
      ],
    },
    texts: { en: 'Surya Siddhanta, Aryabhatiya, Siddhanta Shiromani', ne: 'सूर्य सिद्धान्त, आर्यभटीय, सिद्धान्त शिरोमणि' },
  },
  {
    id: 'samhita', Icon: Globe2,
    name: { en: 'Samhita', ne: 'संहिता' },
    tag: { en: 'The world and society', ne: 'संसार र समाज' },
    body: {
      en: 'Mundane astrology: the sky read for a whole country, city or community rather than one person. Samhita looks at rainfall and drought, harvests, prices in the market, earthquakes, floods and epidemics, and the fortunes of rulers and nations. It also takes in omens (shakuna), signs in nature, comets and eclipses, and vastu, the right placing of homes and temples.',
      ne: 'मेदिनी ज्योतिष: एक व्यक्तिको होइन, सिङ्गो देश, सहर वा समुदायका लागि आकाश पढ्ने शाखा। संहिताले वर्षा र खडेरी, अन्नबाली, बजारभाउ, भूकम्प, बाढी र महामारी, अनि शासक र राष्ट्रको भाग्य हेर्छ। यसमा शकुन, प्रकृतिका संकेत, धूमकेतु र ग्रहण, अनि घर र मन्दिर सही ठाउँमा बनाउने वास्तु पनि पर्छन्।',
    },
    covers: {
      en: ['Weather and monsoon', 'Harvests and prices', 'Natural disasters', 'Nations and leaders', 'Omens (shakuna)', 'Vastu'],
      ne: ['मौसम र मनसुन', 'अन्नबाली र भाउ', 'प्राकृतिक प्रकोप', 'राष्ट्र र नेता', 'शकुन', 'वास्तु'],
    },
    questions: {
      en: [
        'Will this year’s monsoon be generous or weak for rice farmers?',
        'What does the chart of the new year (Navavarsha) say for the country?',
        'How might the coming eclipse affect the nation and its leaders?',
        'Is the year favourable for trade, or will prices rise?',
        'Which way should the main door of a new house face?',
        'When is an auspicious time to lay the foundation of a public temple?',
      ],
      ne: [
        'यो वर्षको मनसुन धान किसानका लागि राम्रो हुन्छ कि कमजोर?',
        'नयाँ वर्षको कुण्डलीले देशका लागि के भन्छ?',
        'आउँदो ग्रहणले राष्ट्र र नेतालाई कस्तो असर गर्ला?',
        'यो वर्ष व्यापारका लागि राम्रो छ कि भाउ बढ्छ?',
        'नयाँ घरको मूल ढोका कतातिर फर्काउनुपर्छ?',
        'सार्वजनिक मन्दिरको शिलान्यास कहिले गर्दा शुभ हुन्छ?',
      ],
    },
    texts: { en: 'Brihat Samhita of Varahamihira', ne: 'वराहमिहिरको बृहत्संहिता' },
  },
  {
    id: 'hora', Icon: UserRound,
    name: { en: 'Hora', ne: 'होरा' },
    tag: { en: 'The individual', ne: 'व्यक्ति' },
    body: {
      en: 'Also called jataka or phalit, this is the branch most people meet. A birth chart is drawn for one person and read for their nature, health, studies, work, money, marriage and children. Hora also times events through the dashas (planetary periods) and transits (gochar), matches two charts for marriage (kundali milan), answers a question from the moment it is asked (prashna), and chooses good times to begin things (muhurta).',
      ne: 'जातक वा फलित पनि भनिने यो शाखासँग धेरैजसो मानिस परिचित छन्। एक व्यक्तिको जन्मकुण्डली बनाएर उसको स्वभाव, स्वास्थ्य, पढाइ, काम, धन, विवाह र सन्तान हेरिन्छ। होराले दशा र गोचरबाट घटनाको समय पनि निकाल्छ, विवाहका लागि दुई कुण्डली मिलाउँछ (कुण्डली मिलान), प्रश्न सोधेकै क्षणबाट उत्तर दिन्छ (प्रश्न), र काम सुरु गर्ने शुभ समय छान्छ (मुहूर्त)।',
    },
    covers: {
      en: ['Birth chart', 'Dashas and transits', 'Kundali milan', 'Prashna (horary)', 'Muhurta', 'Remedies'],
      ne: ['जन्मकुण्डली', 'दशा र गोचर', 'कुण्डली मिलान', 'प्रश्न ज्योतिष', 'मुहूर्त', 'उपाय'],
    },
    questions: {
      en: [
        'What kind of work suits my nature?',
        'Why does life feel heavy these days, and when will it ease?',
        'When is a good time for me to marry, and are we well matched?',
        'Which subjects will my child do well in?',
        'Is this a good year to start my own business or go abroad?',
        'Which parts of my health need extra care?',
      ],
      ne: [
        'मेरो स्वभावअनुसार कस्तो काम सुहाउँछ?',
        'आजकल जीवन किन भारी लागिरहेको छ, र कहिले सजिलो होला?',
        'मेरो विवाह कहिले गर्दा राम्रो हुन्छ, र हाम्रो मेल कस्तो छ?',
        'मेरो बच्चा कुन विषयमा राम्रो गर्छ?',
        'आफ्नै व्यवसाय सुरु गर्न वा विदेश जान यो वर्ष राम्रो छ?',
        'मेरो स्वास्थ्यको कुन पक्षमा बढी ध्यान दिनुपर्छ?',
      ],
    },
    texts: { en: 'Brihat Parashara Hora Shastra, Brihat Jataka, Phaladeepika', ne: 'बृहत् पाराशर होराशास्त्र, बृहज्जातक, फलदीपिका' },
  },
] as const

/** The three branches of Jyotish, one at a time, with the questions each one answers. */
export function Branches() {
  const { lang } = useLang()
  const t = useT()
  const [active, setActive] = useState(0)
  const b = BRANCHES[active]

  return (
    <div>
      <div role="tablist" className="grid grid-cols-3 gap-2">
        {BRANCHES.map((br, i) => (
          <button
            key={br.id}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              'flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition-colors',
              i === active ? 'border-primary bg-primary text-primary-foreground shadow-md' : 'border-border hover:border-primary/50',
            )}
          >
            <br.Icon className="h-6 w-6" />
            <span className="font-serif font-semibold">{br.name[lang]}</span>
            <span className={cn('text-xs', i === active ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{br.tag[lang]}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={b.id + lang}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-4 rounded-xl bg-secondary/50 p-5 sm:p-6"
          role="tabpanel"
        >
          <p className="text-foreground/90">{b.body[lang]}</p>

          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-primary">{t('What it covers', 'यसले समेट्ने विषय')}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {b.covers[lang].map(c => (
              <span key={c} className="rounded-full border border-primary/20 bg-card px-3 py-1 text-sm">{c}</span>
            ))}
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-primary">{t('Questions it answers', 'यसले उत्तर दिने प्रश्न')}</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {b.questions[lang].map((q, i) => (
              <motion.li
                key={q}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
                className="flex gap-2 rounded-lg bg-card p-3 text-sm shadow-sm"
              >
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{q}</span>
              </motion.li>
            ))}
          </ul>

          <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span><span className="font-medium text-foreground/80">{t('Classic texts:', 'प्रमुख ग्रन्थ:')}</span> {b.texts[lang]}</span>
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
