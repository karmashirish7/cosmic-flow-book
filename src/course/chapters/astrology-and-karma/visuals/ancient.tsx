import { useId, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Crown, Sprout, Thermometer, WheatOff, type LucideIcon } from 'lucide-react'
import { useLang, useT } from '@/i18n/language'

// ─── Pieces of the scene ───────────────────────────────────────────────────────

type SkySign = 'eclipse' | 'jupiter' | 'comet' | 'saturn'

const SIGN_COLOR: Record<SkySign, string> = { eclipse: '#f08c2e', jupiter: '#d4a72c', comet: '#5aa9e6', saturn: '#6b7bd6' }

/** Small drawings of the four sky events, centred on (x, y). */
function SkyGlyph({ sign, x, y, s = 1 }: { sign: SkySign; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sign === 'eclipse' && (<>
        <circle r="8" fill="#f08c2e" />
        <circle cx="3" cy="-1" r="7.4" fill="#1d1b33" />
      </>)}
      {sign === 'jupiter' && (<>
        <circle r="7" fill="#e8c547" />
        <path d="M-6.5 -2H6.5M-7 1.5H7" stroke="#b8891c" strokeWidth="1.2" />
      </>)}
      {sign === 'comet' && (<>
        <path d="M2 -2L-12 6L-10 2L-13 1Z" fill="#9fd1f5" opacity="0.8" />
        <circle cx="3" cy="-3" r="3.6" fill="#e8f5ff" />
      </>)}
      {sign === 'saturn' && (<>
        <circle r="5.5" fill="#6b7bd6" />
        <ellipse rx="10" ry="3" fill="none" stroke="#a9b3ef" strokeWidth="1.4" transform="rotate(-18)" />
      </>)}
    </g>
  )
}

const EARTH: Record<SkySign, { Icon: LucideIcon; color: string; en: string; ne: string }> = {
  eclipse: { Icon: Crown, color: '#8b1e1e', en: 'The king falls', ne: 'राजा फेरियो' },
  jupiter: { Icon: Sprout, color: '#2f7d3a', en: 'Rich harvest', ne: 'राम्रो अन्नबाली' },
  comet: { Icon: Thermometer, color: '#b4492b', en: 'Sickness spreads', ne: 'रोग फैलियो' },
  saturn: { Icon: WheatOff, color: '#8a5a12', en: 'Famine', ne: 'अनिकाल' },
}

const SKY_NAME: Record<SkySign, { en: string; ne: string }> = {
  eclipse: { en: 'Eclipse', ne: 'ग्रहण' },
  jupiter: { en: 'Bright Jupiter', ne: 'बलियो गुरु' },
  comet: { en: 'A comet', ne: 'धूमकेतु' },
  saturn: { en: 'Saturn afflicted', ne: 'पीडित शनि' },
}

// What the record keepers wrote down, generation after generation.
const LEDGER: { year: number; sign: SkySign }[] = [
  { year: 12, sign: 'eclipse' }, { year: 47, sign: 'jupiter' }, { year: 83, sign: 'comet' }, { year: 130, sign: 'saturn' },
  { year: 176, sign: 'eclipse' }, { year: 219, sign: 'comet' }, { year: 265, sign: 'jupiter' }, { year: 311, sign: 'saturn' },
]
// Rows that share the same sky event, joined in the "pattern" step.
const PAIRS: [number, number][] = [[0, 4], [1, 6], [2, 5], [3, 7]]

const RULES: { sign: SkySign; en: string; ne: string }[] = [
  { sign: 'eclipse', en: 'danger to the ruler', ne: 'शासकलाई संकट' },
  { sign: 'jupiter', en: 'good rains, rich harvest', ne: 'राम्रो वर्षा, राम्रो बाली' },
  { sign: 'comet', en: 'sickness and unrest', ne: 'रोग र अशान्ति' },
  { sign: 'saturn', en: 'drought and famine', ne: 'खडेरी र अनिकाल' },
]

const STARS: [number, number, number, number][] = Array.from({ length: 170 }, (_, i) => [
  (i * 137.5 + 17) % 400, (i * 61.7 + 9) % 300, i % 11 === 0 ? 1.6 : i % 4 === 0 ? 1.05 : 0.6, 2 + (i % 6),
])

// A fixed star group, the same every night.
const PATTERN: [number, number][] = [[118, 92], [146, 78], [176, 96], [204, 84], [190, 124], [150, 128]]

const CAPTIONS = [
  { en: 'Before cities: a sky full of stars', ne: 'सहरभन्दा पहिले: ताराले भरिएको आकाश' },
  { en: 'Fixed stars, and lights that wander', ne: 'स्थिर तारा, र डुल्ने ज्योति' },
  { en: 'The Sun’s rising point swings through the year', ne: 'वर्षभरि सूर्योदयको ठाउँ सर्छ' },
  { en: 'Generations write down sky and Earth', ne: 'पुस्तौंले आकाश र धर्ती लेखे' },
  { en: 'The same sky, the same result', ne: 'उस्तै आकाश, उस्तै फल' },
  { en: 'Patterns become the rules of Samhita', ne: 'ढाँचा संहिताका नियम बने' },
]

/** Fades a layer in when `on`, out otherwise. */
function Layer({ on, children, delay = 0 }: { on: boolean; children: ReactNode; delay?: number }) {
  return (
    <motion.g initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.8, delay: on ? delay : 0 }}
      style={{ pointerEvents: on ? 'auto' : 'none' }}>
      {children}
    </motion.g>
  )
}

/**
 * Scroll scene for "The History of Jyotish": how sky-watching became Jyotish.
 * 0 stone-age people under a dark sky, 1 fixed stars and a wandering graha,
 * 2 the Sun's rising point swinging along the horizon, 3 a record of sky events and
 * events on Earth kept over generations, 4 the repeating pairs found, 5 the rules written down.
 */
export function AncientSky({ step }: { step: number }) {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const s = Math.min(step, 5)
  const starOpacity = [1, 0.9, 0.15, 0.3, 0.3, 0.3][s]

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img"
      aria-label={t('How sky-watching became Jyotish', 'आकाश हेराइबाट ज्योतिषसम्म')}>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05060f" />
          <stop offset="0.7" stopColor="#11122a" />
          <stop offset="1" stopColor="#1f1836" />
        </linearGradient>
        <linearGradient id={`${uid}-dawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c2a52" />
          <stop offset="0.55" stopColor="#5b4a7a" />
          <stop offset="0.8" stopColor="#e98a4f" />
          <stop offset="1" stopColor="#f7c06b" />
        </linearGradient>
        <radialGradient id={`${uid}-fire`}>
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ff7a18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-leaf`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd39a" />
          <stop offset="1" stopColor="#c9a35f" />
        </linearGradient>
        <filter id={`${uid}-blur`}><feGaussianBlur stdDeviation="9" /></filter>
        <filter id={`${uid}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>

      {/* Night sky, or the dawn sky in step 2 */}
      <rect width="400" height="400" fill={`url(#${uid}-sky)`} />
      <Layer on={s === 2}><rect width="400" height="400" fill={`url(#${uid}-dawn)`} /></Layer>

      {/* The Milky Way and thousands of stars: no city lights, no smoke */}
      <motion.g animate={{ opacity: starOpacity }} transition={{ duration: 0.8 }} aria-hidden>
        <ellipse cx="200" cy="120" rx="250" ry="42" transform="rotate(-24 200 120)" fill="#d8d4ff" opacity="0.16" filter={`url(#${uid}-blur)`} />
        {STARS.map(([x, y, r, dur], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity="0.7">
            {!reduce && <animate attributeName="opacity" values="0.2;0.9;0.2" dur={`${dur}s`} begin={`${(i % 13) * 0.3}s`} repeatCount="indefinite" />}
          </circle>
        ))}
      </motion.g>

      {/* Step 1: a fixed star group and a wandering graha */}
      <Layer on={s === 1}>
        <polyline points={PATTERN.map(p => p.join(',')).concat(PATTERN[0].join(',')).join(' ')} fill="none" stroke="#f5e6b8" strokeOpacity="0.55" strokeWidth="1" />
        {PATTERN.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill="#fff8e1" />)}
        <text x="162" y="62" textAnchor="middle" fontSize="10" fill="#f5e6b8">{t('Fixed stars: the same shape every night', 'स्थिर तारा: हरेक रात उही आकार')}</text>
        <path id={`${uid}-wander`} d="M40 230C100 214 150 202 196 196C236 191 252 176 236 172C220 168 222 190 252 188C296 185 330 172 372 160"
          fill="none" stroke="#e2553f" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="3 4" />
        <circle r="5.5" fill="#e2553f">
          {!reduce && <animateMotion dur="9s" repeatCount="indefinite"><mpath href={`#${uid}-wander`} /></animateMotion>}
        </circle>
        <circle r="11" fill="#e2553f" opacity="0.4" filter={`url(#${uid}-glow)`}>
          {!reduce && <animateMotion dur="9s" repeatCount="indefinite"><mpath href={`#${uid}-wander`} /></animateMotion>}
        </circle>
        <text x="300" y="215" textAnchor="middle" fontSize="10" fill="#ffb4a6">{t('A graha wanders,', 'ग्रह डुल्छ,')}</text>
        <text x="300" y="228" textAnchor="middle" fontSize="10" fill="#ffb4a6">{t('even loops back', 'कहिले पछाडि फर्कन्छ')}</text>
      </Layer>

      {/* Step 2: the sunrise point swings between the solstices; stones mark the turning points */}
      <Layer on={s === 2}>
        <path d="M20 246Q200 70 380 246" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="14" />
        <text x="200" y="128" textAnchor="middle" fontSize="10" fill="#fff" fillOpacity="0.85">{t('The Sun’s road among the stars: the ecliptic', 'ताराहरूबीच सूर्यको बाटो: क्रान्तिवृत्त')}</text>
        <circle cx="120" cy="178" r="5" fill="#e9eef5" />
        <circle cx="262" cy="166" r="3.5" fill="#e2553f" />
        <circle cx="318" cy="200" r="4" fill="#e8c547" />
        {([
          [110, t('Summer solstice', 'ग्रीष्म अयनान्त'), t('≈ 21 June · Asar', '≈ असार ७ (२१ जुन)')],
          [200, t('Equinox: due east', 'विषुव: ठीक पूर्व'), t('March & September', 'चैत र असोज')],
          [290, t('Winter solstice', 'शीत अयनान्त'), t('≈ 21 Dec · Poush', '≈ पुस ६ (२१ डिसेम्बर)')],
        ] as [number, string, string][]).map(([x, label, date]) => (
          <g key={x}>
            <line x1="200" y1="356" x2={x} y2="300" stroke="#fff" strokeOpacity="0.35" strokeDasharray="3 4" />
            <text x={x} y="270" textAnchor="middle" fontSize="9" fontWeight="600" fill="#fff">{label}</text>
            <text x={x} y="281" textAnchor="middle" fontSize="8" fill="#fff" fillOpacity="0.75">{date}</text>
          </g>
        ))}
        {/* Which half of the year it is: south first, then back north */}
        <g fontSize="12" fontWeight="700" textAnchor="middle">
          <text x="200" y="248" fill="#ffd36b" opacity={reduce ? 0 : 1}>
            {t('Dakshinayan: moving south →', 'दक्षिणायन: दक्षिणतिर →')}
            {!reduce && <animate attributeName="opacity" values="1;0" keyTimes="0;0.5" calcMode="discrete" dur="8s" repeatCount="indefinite" />}
          </text>
          <text x="200" y="248" fill="#bfe3ff" opacity="0">
            {t('← Uttarayan: moving north', '← उत्तरायण: उत्तरतिर')}
            {!reduce && <animate attributeName="opacity" values="0;1" keyTimes="0;0.5" calcMode="discrete" dur="8s" repeatCount="indefinite" />}
          </text>
        </g>
        <circle cy="304" r="14" fill="#ffd36b">
          {!reduce
            ? <animate attributeName="cx" values="110;200;290;200;110" keyTimes="0;0.25;0.5;0.75;1" dur="8s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
            : <set attributeName="cx" to="200" />}
        </circle>
        <text x="200" y="30" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#fff" fillOpacity="0.7">{t('FACING EAST · NORTH ←   → SOUTH', 'पूर्वतिर हेर्दा · उत्तर ←   → दक्षिण')}</text>
      </Layer>

      {/* Hills: the horizon */}
      <path d="M0 400V318Q50 300 105 312T215 304T320 314T400 306V400Z" fill="#0b0a1a" />

      {/* Standing stones that mark the Sun's turning points */}
      <Layer on={s === 2}>
        {[110, 200, 290].map(x => {
          const sx = 200 + (x - 200) * 0.45
          return <rect key={x} x={sx - 5} y="322" width="10" height="24" rx="3" fill="#2b2840" stroke="#4a4566" />
        })}
        <circle cx="200" cy="356" r="3" fill="#fff" fillOpacity="0.7" />
      </Layer>

      {/* Steps 0–1: people around a fire, looking up */}
      <Layer on={s <= 1}>
        <g transform="translate(-170 -192) scale(1.4)">
        <circle cx="300" cy="348" r="44" fill={`url(#${uid}-fire)`}>
          {!reduce && <animate attributeName="r" values="40;48;42;46;40" dur="1.6s" repeatCount="indefinite" />}
        </circle>
        <path d="M286 360L314 352M288 352L312 361" stroke="#5a3a1e" strokeWidth="4" strokeLinecap="round" />
        <g transform="translate(300 345)">
          <path d="M0 -11C-8 -1 -7 9 0 11C7 9 9 -1 0 -11Z" fill="#ff9f1c">
            {!reduce && <animateTransform attributeName="transform" type="scale" values="1 1;1.08 0.92;0.94 1.1;1 1" dur="0.9s" repeatCount="indefinite" />}
          </path>
          <path d="M0 -3C-3 3 -3 8 0 9C3 8 4 3 0 -3Z" fill="#ffe08a" />
        </g>
        {/* Three sitting figures, one pointing at the sky */}
        <g fill="#07060f">
          <circle cx="252" cy="330" r="6" /><path d="M243 362Q244 338 252 337Q261 338 262 362Z" />
          <path d="M255 341L236 312" stroke="#07060f" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="345" cy="333" r="6" /><path d="M336 362Q337 341 345 340Q354 341 355 362Z" />
          <circle cx="226" cy="338" r="5" /><path d="M218 364Q219 345 226 344Q234 345 235 364Z" />
        </g>
        </g>
      </Layer>

      {/* Steps 3–4: the record kept over generations */}
      <Layer on={s === 3 || s === 4}>
        <rect x="24" y="36" width="352" height="318" rx="14" fill="#f7efe0" stroke="#d9c49a" />
        <text x="200" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5b2a14">
          {t('Records kept over generations', 'पुस्तौंसम्म राखिएको अभिलेख')}
        </text>
        <g fontSize="9" letterSpacing="1" fill="#8a6a4a">
          <text x="48" y="88">{t('YEAR', 'वर्ष')}</text>
          <text x="90" y="88">{t('IN THE SKY', 'आकाशमा')}</text>
          <text x="205" y="88">{t('ON EARTH', 'धर्तीमा')}</text>
        </g>
        <line x1="40" y1="94" x2="360" y2="94" stroke="#d9c49a" />
        {LEDGER.map((row, i) => {
          const y = 112 + i * 29
          const ev = EARTH[row.sign]
          return (
            <motion.g key={i} initial={false}
              animate={{ opacity: s >= 3 ? 1 : 0, x: s >= 3 ? 0 : -8 }}
              transition={{ delay: s === 3 ? 0.3 + i * 0.18 : 0, duration: 0.4 }}>
              <motion.rect x="34" y={y - 13} width="300" height="25" rx="6" fill={SIGN_COLOR[row.sign]}
                initial={false} animate={{ opacity: s === 4 ? 0.16 : 0 }} transition={{ duration: 0.6, delay: s === 4 ? 0.2 + (i % 4) * 0.25 : 0 }} />
              <text x="48" y={y + 4} fontSize="10" fill="#6b4a2a">{lang === 'ne' ? `वर्ष ${row.year.toString().replace(/\d/g, d => '०१२३४५६७८९'[+d])}` : `Yr ${row.year}`}</text>
              <SkyGlyph sign={row.sign} x={100} y={y} s={0.85} />
              <text x="114" y={y + 4} fontSize="10" fill="#3b2a1a">{SKY_NAME[row.sign][lang]}</text>
              <ev.Icon x={203} y={y - 8} width={16} height={16} color={ev.color} />
              <text x="224" y={y + 4} fontSize="10" fill="#3b2a1a">{ev[lang]}</text>
            </motion.g>
          )
        })}
        {/* Step 4: lines join the years with the same sky, and the same result */}
        {PAIRS.map(([a, b], k) => {
          const ya = 112 + a * 29
          const yb = 112 + b * 29
          const x = 340 + k * 6
          return (
            <motion.path key={k} d={`M334 ${ya}H${x}V${yb}H334`} fill="none" stroke={SIGN_COLOR[LEDGER[a].sign]} strokeWidth="2"
              initial={false} animate={{ pathLength: s === 4 ? 1 : 0, opacity: s === 4 ? 1 : 0 }}
              transition={{ duration: 0.7, delay: s === 4 ? 0.3 + k * 0.25 : 0 }} />
          )
        })}
      </Layer>

      {/* Step 5: the rules, written on a palm leaf */}
      <Layer on={s === 5} delay={0.2}>
        <rect x="14" y="104" width="372" height="196" rx="44" fill={`url(#${uid}-leaf)`} stroke="#a7833f" />
        <path d="M40 128H360M40 276H360" stroke="#a7833f" strokeOpacity="0.5" />
        <circle cx="44" cy="202" r="6" fill="#11122a" /><circle cx="356" cy="202" r="6" fill="#11122a" />
        <text x="200" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5b2a14">
          {t('Rules of the Samhita (examples)', 'संहिताका नियम (उदाहरण)')}
        </text>
        {RULES.map((r, i) => {
          const y = 152 + i * 34
          const ev = EARTH[r.sign]
          return (
            <motion.g key={r.sign} initial={false} animate={{ opacity: s === 5 ? 1 : 0, y: s === 5 ? 0 : 6 }}
              transition={{ delay: s === 5 ? 0.5 + i * 0.25 : 0 }}>
              <SkyGlyph sign={r.sign} x={84} y={y} />
              <text x="104" y={y + 4} fontSize="11" fontWeight="700" fill="#3b2a1a">{SKY_NAME[r.sign][lang]}</text>
              <text x="196" y={y + 4} fontSize="12" fill="#5b2a14">→</text>
              <ev.Icon x={214} y={y - 8} width={16} height={16} color={ev.color} />
              <text x="236" y={y + 4} fontSize="10.5" fill="#3b2a1a">{r[lang]}</text>
            </motion.g>
          )
        })}
      </Layer>

      {/* Caption */}
      <motion.g key={s + lang} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <rect x="40" y="364" width="320" height="26" rx="13" fill="#000" fillOpacity="0.55" />
        <text x="200" y="381" textAnchor="middle" fill="#fff" fontSize="12">{CAPTIONS[s][lang]}</text>
      </motion.g>
    </svg>
  )
}
