import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calculator, Globe2, UserRound } from 'lucide-react'
import { SKY, Stars, polar } from '@/course/kit/svg'
import { GRAHAS, type GrahaId } from '@/course/data/grahas'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

// An example sky: where each graha sits, in degrees along the zodiac (0° = start of Aries).
const EXAMPLE: Record<GrahaId, number> = { su: 245, mo: 20, ma: 300, me: 230, ju: 75, ve: 200, sa: 335, ra: 130, ke: 310 }
// Lagna (rising sign) of the example chart: Leo, the 5th sign.
const LAGNA_SIGN = 5

// North Indian chart drawn in the square 40–360: centre of each house (house 1 at the top,
// then anticlockwise).
const HOUSE_XY: [number, number][] = [
  [200, 120], [120, 70], [70, 120], [120, 200], [70, 280], [120, 334],
  [200, 280], [280, 334], [330, 280], [280, 200], [330, 120], [280, 70],
]

function signOf(deg: number) { return Math.floor(deg / 30) + 1 }

/**
 * Scroll scene for "What is astrology?":
 * 0 the planets scattered across the night sky, 1 the same planets placed on the
 * ring of twelve rashis, 2 that ring drawn as a birth chart (kundali).
 */
export function SkyToChart({ step }: { step: number }) {
  const { lang } = useLang()
  const t = useT()
  const scene = Math.min(step, 2)

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full rounded-2xl" role="img"
      aria-label={t('From the sky to a birth chart', 'आकाशदेखि जन्मकुण्डलीसम्म')}>
      <rect width="400" height="400" fill={SKY} />
      <Stars opacity={scene === 2 ? 0.15 : 0.5} />
      <AnimatePresence mode="wait">
        <motion.g key={scene} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          {scene === 0 && (
            <>
              {/* The planets' path across the sky */}
              <path d="M10 280 Q200 120 390 250" fill="none" stroke="#fff" strokeOpacity="0.15" strokeWidth="18" />
              {GRAHAS.filter(g => g.id !== 'ra' && g.id !== 'ke').map((g, i) => {
                const x = 40 + i * 48
                const y = 280 - Math.sin((x / 400) * Math.PI) * 120 + (x > 200 ? (x - 200) * 0.1 : 0)
                return (
                  <motion.g key={g.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <circle cx={x} cy={y} r={g.id === 'su' ? 13 : g.id === 'mo' ? 10 : 6} fill={g.color} />
                    <text x={x} y={y + 26} textAnchor="middle" fill="#fff" fillOpacity="0.8" fontSize="11">{g.name[lang].split(' ')[0]}</text>
                  </motion.g>
                )
              })}
              <rect x="0" y="330" width="400" height="70" fill="#090a18" />
              <text x="200" y="370" textAnchor="middle" fill="#fff" fontSize="14">{t('The sky at the moment of birth', 'जन्मको क्षणको आकाश')}</text>
            </>
          )}

          {scene === 1 && (
            <>
              {Array.from({ length: 12 }, (_, i) => {
                const [x1, y1] = polar(200, 200, 105, 90 + i * 30)
                const [x2, y2] = polar(200, 200, 165, 90 + i * 30)
                const [lx, ly] = polar(200, 200, 182, 90 + i * 30 + 15)
                return (
                  <g key={i}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeOpacity="0.25" />
                    <text x={lx} y={ly + 4} textAnchor="middle" fill="#fff" fillOpacity="0.6" fontSize="11">{i + 1}</text>
                  </g>
                )
              })}
              <circle cx="200" cy="200" r="165" fill="none" stroke="#fff" strokeOpacity="0.35" />
              <circle cx="200" cy="200" r="105" fill="none" stroke="#fff" strokeOpacity="0.35" />
              <circle cx="200" cy="200" r="22" fill="#3b82c4" />
              {GRAHAS.map((g, i) => {
                // Sign 1 (Aries) starts at the top and the signs run anticlockwise.
                const [x, y] = polar(200, 200, 135 + (i % 2) * 14, 90 + EXAMPLE[g.id])
                return (
                  <motion.g key={g.id} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.06 }} style={{ originX: `${x}px`, originY: `${y}px` }}>
                    <circle cx={x} cy={y} r="9" fill={g.color} />
                    <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#111">{g.abbr[lang]}</text>
                  </motion.g>
                )
              })}
              <text x="200" y="392" textAnchor="middle" fill="#fff" fontSize="13">{t('Twelve rashis around the Earth', 'पृथ्वी वरिपरि बाह्र राशि')}</text>
            </>
          )}

          {scene === 2 && <Kundali lang={lang} />}
        </motion.g>
      </AnimatePresence>
    </svg>
  )
}

function Kundali({ lang }: { lang: 'en' | 'ne' }) {
  const byHouse: Record<number, typeof GRAHAS> = {}
  for (const g of GRAHAS) {
    const house = ((signOf(EXAMPLE[g.id]) - LAGNA_SIGN + 12) % 12) + 1
    ;(byHouse[house] ??= []).push(g)
  }
  return (
    <g>
      <rect x="40" y="40" width="320" height="320" fill="#fffaf2" rx="4" />
      <g stroke="#8b1e1e" strokeWidth="1.5" fill="none">
        <rect x="40" y="40" width="320" height="320" />
        <line x1="40" y1="40" x2="360" y2="360" />
        <line x1="360" y1="40" x2="40" y2="360" />
        <polygon points="200,40 360,200 200,360 40,200" />
      </g>
      {HOUSE_XY.map(([x, y], i) => {
        const house = i + 1
        const sign = ((LAGNA_SIGN - 1 + i) % 12) + 1
        const planets = byHouse[house] ?? []
        const [cx, cy] = [x, y]
        return (
          <motion.g key={house} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <text x={cx} y={cy - 8} textAnchor="middle" fontSize="11" fill="#8b1e1e" fillOpacity="0.6">{sign}</text>
            {planets.map((g, j) => (
              <text key={g.id} x={cx + (j - (planets.length - 1) / 2) * 20} y={cy + 9} textAnchor="middle" fontSize="12" fontWeight="700" fill={g.id === 'mo' || g.id === 've' ? '#6b5f73' : g.color}>
                {g.abbr[lang]}
              </text>
            ))}
          </motion.g>
        )
      })}
      <text x="200" y="388" textAnchor="middle" fill="#fff" fontSize="13">
        {lang === 'ne' ? 'जन्मकुण्डली: आकाशको नक्सा' : 'The kundali: a map of that sky'}
      </text>
    </g>
  )
}

const BRANCHES = [
  {
    id: 'siddhanta', Icon: Calculator,
    name: { en: 'Siddhanta', ne: 'सिद्धान्त' },
    tag: { en: 'Astronomy and mathematics', ne: 'खगोल र गणित' },
    body: {
      en: 'Works out where every planet is, to the minute. From it come the panchang (calendar), the exact time of eclipses, the extra month (adhik maas), and when the Sun turns north or south.',
      ne: 'हरेक ग्रह कहाँ छ भनेर मिनेटसम्म गणना गर्छ। यसैबाट पञ्चाङ्ग (पात्रो), ग्रहणको ठ्याक्कै समय, अधिकमास र सूर्य उत्तरायण वा दक्षिणायन हुने समय निस्कन्छ।',
    },
    example: {
      en: 'Example: telling you, years ahead, that a solar eclipse will be visible from Kathmandu on a given morning.',
      ne: 'उदाहरण: वर्षौं अगाडि नै कुन बिहान काठमाडौंबाट सूर्यग्रहण देखिन्छ भनेर बताउनु।',
    },
  },
  {
    id: 'samhita', Icon: Globe2,
    name: { en: 'Samhita', ne: 'संहिता' },
    tag: { en: 'The world and society', ne: 'संसार र समाज' },
    body: {
      en: 'Mundane astrology: how the sky relates to whole countries and communities. Rainfall and drought, harvests, prices in the market, earthquakes, floods and epidemics.',
      ne: 'मेदिनी ज्योतिष: आकाशको स्थितिले देश र समुदायमा पार्ने सामूहिक प्रभाव। वर्षा र खडेरी, अन्नबाली, बजारको मूल्य, भूकम्प, बाढी र महामारी।',
    },
    example: {
      en: 'Example: reading the year’s chart to judge whether the monsoon will be generous or weak for farmers.',
      ne: 'उदाहरण: वर्षको कुण्डली हेरेर किसानका लागि यो वर्ष मनसुन राम्रो हुन्छ कि कमजोर भनेर अनुमान गर्नु।',
    },
  },
  {
    id: 'hora', Icon: UserRound,
    name: { en: 'Hora', ne: 'होरा' },
    tag: { en: 'The individual', ne: 'व्यक्ति' },
    body: {
      en: 'Also called jataka or phalit. A birth chart is made for one person and read for their nature, health, studies, work, marriage and the timing of events. This is the branch most people meet.',
      ne: 'जातक वा फलित पनि भनिन्छ। एक व्यक्तिको जन्मकुण्डली बनाएर उसको स्वभाव, स्वास्थ्य, पढाइ, काम, विवाह र घटनाको समय हेरिन्छ। धेरैजसो मानिसले चिनेको शाखा यही हो।',
    },
    example: {
      en: 'Example: seeing that a student’s chart favours technical subjects, and that the next two years suit focused study.',
      ne: 'उदाहरण: एक विद्यार्थीको कुण्डलीले प्राविधिक विषय रुचाउँछ र आउने दुई वर्ष ध्यान दिएर पढ्न राम्रो छ भनेर देख्नु।',
    },
  },
] as const

/** The three branches of Jyotish, one at a time. */
export function Branches() {
  const { lang } = useLang()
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
              i === active ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/50',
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
          className="mt-4 rounded-xl bg-secondary/50 p-5"
          role="tabpanel"
        >
          <p className="text-foreground/90">{b.body[lang]}</p>
          <p className="mt-3 text-sm italic text-muted-foreground">{b.example[lang]}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
