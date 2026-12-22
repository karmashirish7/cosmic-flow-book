import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { SKY, polar } from '@/course/kit/svg'
import { RASHIS } from '@/course/data/rashis'
import { digits, useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'
import { StarField } from './bodies'
import { useSvgId, useTicker } from './anim'
import {
  BRAHMA_DAY_NIGHT, BRAHMA_ELAPSED, BRAHMA_LIFE, BRAHMA_YEAR, DONE_MAHAYUGAS, DONE_MANVANTARAS, DONE_SANDHIS, DONE_THREE_YUGAS,
  DVAPARA, EARTH_AGE, KALI, KALI_ELAPSED, KALI_EPOCH_OFFSET, KALPA, KALPA_ELAPSED, KALPA_REMAINING, MAHAYUGA, MAHAYUGA_ELAPSED,
  MANU_ELAPSED, MANU_SANDHI, MANVANTARA, PRECESSION, SATYA, THIS_YEAR, TRETA, UNIVERSE, big, dec, dms, era, fmt, ratio,
} from './cosmic-num'

type Bi = { en: string; ne: string }
type Lang = 'en' | 'ne'

// Colours for where a figure comes from (checked for colour-blind separation on the night sky).
const OBS = '#5b9bf0' // measured by science
const SCR = '#d98a24' // stated in scripture
const INT = '#9a72e0' // a later interpretation
const GOLD = '#f5c35a'

// ═══════════════════════════════════════════════════════════════════════════
// 1. The scientific timeline: Big Bang to today
// ═══════════════════════════════════════════════════════════════════════════

const EVENTS: { id: string; ago: number; title: Bi; when: Bi; body: Bi }[] = [
  { id: 'bang', ago: UNIVERSE, title: { en: 'Big Bang', ne: 'महाविस्फोट' },
    when: { en: '13.787 ± 0.020 billion years ago', ne: '१३.७८७ ± ०.०२० अर्ब वर्षअघि' },
    body: { en: 'Space, time and matter start expanding from an extremely hot, dense state. The age comes from the Planck satellite’s map of the oldest light, together with how fast the universe expands.',
      ne: 'अत्यन्त तातो, खँदिलो अवस्थाबाट स्थान, समय र पदार्थ फैलिन थाल्छन्। यो उमेर प्लाङ्क उपग्रहले नापेको सबैभन्दा पुरानो प्रकाश र ब्रह्माण्ड फैलिने गतिबाट निकालिएको हो।' } },
  { id: 'atoms', ago: UNIVERSE - 380e3, title: { en: 'First atoms', ne: 'पहिलो परमाणु' },
    when: { en: 'about 380,000 years after the Big Bang', ne: 'महाविस्फोटको करिब ३,८०,००० वर्षपछि' },
    body: { en: 'The universe cools enough for electrons to join nuclei. Light can travel freely for the first time; we still see it as the cosmic microwave background.',
      ne: 'इलेक्ट्रोनहरू नाभिकसँग जोडिन सक्ने गरी ब्रह्माण्ड चिसो हुन्छ। प्रकाश पहिलोपटक खुला यात्रा गर्न सक्छ; त्यही प्रकाश आज पनि कस्मिक माइक्रोवेभ ब्याकग्राउन्डका रूपमा देखिन्छ।' } },
  { id: 'stars', ago: UNIVERSE - 150e6, title: { en: 'First stars', ne: 'पहिलो तारा' },
    when: { en: 'about 100–200 million years after the Big Bang (model estimate)', ne: 'महाविस्फोटको करिब १०–२० करोड वर्षपछि (मोडेलको अनुमान)' },
    body: { en: 'Gas clouds collapse and the first stars light up, ending the “dark ages”. No first-generation star has been seen directly yet; the date comes from models and indirect signals.',
      ne: 'ग्यासका बादल खुम्चिएर पहिलो ताराहरू बल्छन् र “अँध्यारो युग” सकिन्छ। पहिलो पुस्ताको तारा अहिलेसम्म सिधै देखिएको छैन; यो समय मोडेल र अप्रत्यक्ष सङ्केतबाट निकालिएको हो।' } },
  { id: 'galaxies', ago: UNIVERSE - 290e6, title: { en: 'Earliest galaxies seen', ne: 'देखिएका सबैभन्दा पुराना आकाशगंगा' },
    when: { en: 'about 300 million years after the Big Bang', ne: 'महाविस्फोटको करिब ३० करोड वर्षपछि' },
    body: { en: 'The James Webb Space Telescope has photographed galaxies whose light left them less than 300 million years after the Big Bang.',
      ne: 'जेम्स वेब अन्तरिक्ष टेलिस्कोपले महाविस्फोटको ३० करोड वर्षभित्रै प्रकाश छोडेका आकाशगंगाहरूको तस्बिर खिचेको छ।' } },
  { id: 'sun', ago: 4.567e9, title: { en: 'Solar System forms', ne: 'सौर्यमण्डल बन्छ' },
    when: { en: '4.567 billion years ago', ne: '४.५६७ अर्ब वर्षअघि' },
    body: { en: 'The Sun and the planets form from a collapsing cloud. The date comes from the oldest grains inside meteorites, dated by radioactive decay.',
      ne: 'खुम्चिँदै गरेको बादलबाट सूर्य र ग्रहहरू बन्छन्। यो मिति उल्कापिण्डभित्रका सबैभन्दा पुराना कणहरूलाई रेडियोधर्मी क्षयले नापेर निकालिएको हो।' } },
  { id: 'earth', ago: EARTH_AGE, title: { en: 'Earth forms', ne: 'पृथ्वी बन्छ' },
    when: { en: '4.54 ± 0.05 billion years ago', ne: '४.५४ ± ०.०५ अर्ब वर्षअघि' },
    body: { en: 'The Earth gathers within a few tens of millions of years; soon after, a giant impact throws out the material that becomes the Moon.',
      ne: 'केही करोड वर्षभित्रै पृथ्वी जम्मा हुन्छ; त्यसको केही समयपछि एउटा ठूलो ठक्करले चन्द्रमा बन्ने पदार्थ बाहिर फ्याँक्छ।' } },
  { id: 'life', ago: 3.5e9, title: { en: 'Earliest clear life', ne: 'जीवनको पहिलो स्पष्ट प्रमाण' },
    when: { en: 'at least 3.5 billion years ago', ne: 'कम्तीमा ३.५ अर्ब वर्षअघि' },
    body: { en: 'Fossil mats of microbes (stromatolites) show that life was already here. Some evidence points even earlier, but it is debated.',
      ne: 'सूक्ष्मजीवका जीवाश्म तह (स्ट्रोमाटोलाइट) ले त्यतिबेलै जीवन थियो भन्ने देखाउँछन्। केही प्रमाणले अझ पहिले देखाउँछ, तर त्यसमा बहस छ।' } },
  { id: 'oxygen', ago: 2.4e9, title: { en: 'Oxygen in the air', ne: 'हावामा अक्सिजन' },
    when: { en: 'about 2.4 billion years ago', ne: 'करिब २.४ अर्ब वर्षअघि' },
    body: { en: 'Microbes that make oxygen from sunlight change the atmosphere for ever.',
      ne: 'घामबाट अक्सिजन बनाउने सूक्ष्मजीवहरूले वायुमण्डल सधैँका लागि फेरिदिन्छन्।' } },
  { id: 'animals', ago: 538e6, title: { en: 'Animals spread', ne: 'जनावर फैलिन्छन्' },
    when: { en: 'about 538 million years ago', ne: 'करिब ५३.८ करोड वर्षअघि' },
    body: { en: 'The “Cambrian explosion”: most major animal groups appear in the fossil record.',
      ne: '“क्याम्ब्रियन विस्फोट”: जीवाश्ममा धेरैजसो मुख्य जनावर-समूह देखा पर्छन्।' } },
  { id: 'dinos', ago: 66e6, title: { en: 'Dinosaurs end', ne: 'डाइनोसरको अन्त्य' },
    when: { en: '66 million years ago', ne: '६.६ करोड वर्षअघि' },
    body: { en: 'An asteroid impact ends the age of the dinosaurs; mammals spread.',
      ne: 'एउटा क्षुद्रग्रहको ठक्करले डाइनोसरको युग अन्त्य गर्छ; स्तनधारीहरू फैलिन्छन्।' } },
  { id: 'humans', ago: 300e3, title: { en: 'Homo sapiens', ne: 'होमो सेपियन्स' },
    when: { en: 'about 300,000 years ago', ne: 'करिब ३,००,००० वर्षअघि' },
    body: { en: 'Our own species appears in Africa. Farming starts about 12,000 years ago; writing about 5,200 years ago.',
      ne: 'हाम्रो आफ्नै प्रजाति अफ्रिकामा देखा पर्छ। खेती करिब १२,००० वर्षअघि र लेखन करिब ५,२०० वर्षअघि सुरु हुन्छ।' } },
  { id: 'now', ago: 0, title: { en: 'Today', ne: 'आज' },
    when: { en: `${THIS_YEAR} CE`, ne: `ई. ${digits(THIS_YEAR, 'ne')}` },
    body: { en: 'The universe is about 13.8 billion years old, and still expanding, faster and faster.',
      ne: 'ब्रह्माण्ड करिब १३.८ अर्ब वर्ष पुरानो छ, र अझै झन्-झन् छिटो फैलिँदैछ।' } },
]

const TL_VIEWS: { id: string; a: number; b: number; label: Bi; after: boolean }[] = [
  { id: 'all', a: 0, b: UNIVERSE, after: false, label: { en: 'All 13.8 billion years', ne: 'पूरा १३.८ अर्ब वर्ष' } },
  { id: 'early', a: 0, b: 1e9, after: true, label: { en: 'The first billion years', ne: 'पहिलो एक अर्ब वर्ष' } },
  { id: 'recent', a: UNIVERSE - 600e6, b: UNIVERSE, after: false, label: { en: 'The last 600 million years', ne: 'पछिल्ला ६० करोड वर्ष' } },
]

function niceStep(span: number) {
  const raw = span / 6
  const p = 10 ** Math.floor(Math.log10(raw))
  const m = raw / p
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p
}

export function CosmicTimeline() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const id = useSvgId('tl')
  const [view, setView] = useState(0)
  const [dom, setDom] = useState({ c: UNIVERSE / 2, s: UNIVERSE })
  const [sel, setSel] = useState('bang')
  const target = TL_VIEWS[view]
  const tc = (target.a + target.b) / 2, ts = target.b - target.a
  const moving = Math.abs(dom.c - tc) > ts * 1e-4 || Math.abs(Math.log(dom.s / ts)) > 1e-4
  useTicker(moving, dt => {
    const k = reduce ? 1 : 1 - Math.exp(-dt * 5)
    setDom(d => ({ c: d.c + (tc - d.c) * k, s: Math.exp(Math.log(d.s) + (Math.log(ts) - Math.log(d.s)) * k) }))
  })

  const W = 720, H = 250, X0 = 34, X1 = 686, AY = 140
  const a = dom.c - dom.s / 2, b = dom.c + dom.s / 2
  const x = (tt: number) => X0 + ((tt - a) / (b - a)) * (X1 - X0)
  const step = niceStep(b - a)

  // Ticks, labelled as "years ago" or "years after the Big Bang".
  const ticks: { v: number; label: string }[] = []
  if (target.after) {
    for (let v = Math.ceil(a / step) * step; v <= b + 1; v += step) if (v >= 0) ticks.push({ v, label: big(v, lang) })
  } else {
    const agoA = UNIVERSE - b, agoB = UNIVERSE - a
    for (let g = Math.ceil(agoA / step) * step; g <= agoB + 1; g += step) if (g <= UNIVERSE) ticks.push({ v: UNIVERSE - g, label: g === 0 ? t('now', 'अहिले') : big(g, lang) })
  }

  // Labels on four lanes (two above, two below), placed so they do not overlap.
  const lanes = [AY - 36, AY + 50, AY - 66, AY + 80]
  const ends = lanes.map(() => -Infinity)
  const shown = EVENTS.map(e => ({ e, px: x(UNIVERSE - e.ago) })).filter(p => p.px >= X0 - 2 && p.px <= X1 + 2)
  const placed = shown.map(p => {
    const w = p.e.title[lang].length * (lang === 'ne' ? 6.4 : 6.2) + 8
    const lx = Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, p.px))
    let lane = lanes.findIndex((_, i) => ends[i] < lx - w / 2)
    if (lane < 0) lane = ends.indexOf(Math.min(...ends))
    ends[lane] = lx + w / 2
    return { ...p, lx, ly: lanes[lane], w }
  })
  const chosen = EVENTS.find(e => e.id === sel)!

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {TL_VIEWS.map((v, i) => (
          <button key={v.id} type="button" onClick={() => setView(i)} aria-pressed={view === i}
            className={cn('rounded-full border px-3 py-1 text-xs', view === i ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/50')}>
            {v.label[lang]}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-xl" role="img" aria-label={t('Timeline of the universe from the Big Bang to today', 'महाविस्फोटदेखि आजसम्म ब्रह्माण्डको समयरेखा')}>
        <defs>
          <linearGradient id={`${id}-band`} gradientUnits="userSpaceOnUse" x1={x(0)} x2={x(UNIVERSE)} y1="0" y2="0">
            <stop offset="0" stopColor="#fff6d0" />
            <stop offset="0.00003" stopColor="#ffb347" />
            <stop offset="0.004" stopColor="#5a2a5c" />
            <stop offset="0.012" stopColor="#231a4a" />
            <stop offset="0.025" stopColor="#3a4cb0" />
            <stop offset="0.67" stopColor="#3f73d6" />
            <stop offset="1" stopColor="#5fb0f0" />
          </linearGradient>
          <clipPath id={`${id}-clip`}><rect x={X0} y="0" width={X1 - X0} height={H} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={SKY} />
        <StarField w={W} h={H} n={70} seed={3} />
        <g clipPath={`url(#${id}-clip)`}>
          {ticks.map(tk => (
            <g key={tk.v}>
              <line x1={x(tk.v)} x2={x(tk.v)} y1={AY + 12} y2={AY + 18} stroke="#fff" strokeOpacity="0.35" />
            </g>
          ))}
          <rect x={x(0)} y={AY - 7} width={Math.max(0, x(UNIVERSE) - x(0))} height="14" rx="7" fill={`url(#${id}-band)`} />
        </g>
        {ticks.map(tk => {
          const tx = x(tk.v)
          if (tx < X0 - 1 || tx > X1 + 1) return null
          return <text key={tk.v} x={tx} y={AY + 30} fontSize="10" fill="#fff" fillOpacity="0.55" textAnchor="middle">{tk.label}</text>
        })}
        <text x={X1} y={AY + 106} fontSize="10" fill="#fff" fillOpacity="0.45" textAnchor="end">
          {target.after ? t('years after the Big Bang →', 'महाविस्फोटपछिका वर्ष →') : t('years ago (time runs left to right) →', 'वर्षअघि (समय बायाँबाट दायाँ) →')}
        </text>
        {placed.map(p => {
          const on = p.e.id === sel
          const up = p.ly < AY
          return (
            <g key={p.e.id} onClick={() => setSel(p.e.id)} style={{ cursor: 'pointer' }}>
              <line x1={p.px} y1={AY + (up ? -7 : 7)} x2={p.lx} y2={p.ly + (up ? 6 : -12)} stroke="#fff" strokeOpacity={on ? 0.8 : 0.3} />
              <circle cx={p.px} cy={AY} r={on ? 6 : 4.5} fill={on ? GOLD : '#fff'} stroke={SKY} strokeWidth="2" />
              <rect x={p.lx - p.w / 2} y={p.ly - 13} width={p.w} height="19" rx="9.5" fill={on ? GOLD : '#1d2046'} stroke={on ? GOLD : '#fff'} strokeOpacity={on ? 1 : 0.2} />
              <text x={p.lx} y={p.ly} fontSize="11" fontWeight={on ? 700 : 500} fill={on ? SKY : '#fff'} textAnchor="middle">{p.e.title[lang]}</text>
              <rect x={p.lx - p.w / 2 - 4} y={p.ly - 18} width={p.w + 8} height="28" fill="transparent" />
            </g>
          )
        })}
      </svg>
      <div className="mt-3 rounded-xl border border-border bg-secondary/40 p-4" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{chosen.when[lang]}</p>
        <p className="mt-0.5 font-semibold text-foreground">{chosen.title[lang]}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{chosen.body[lang]}</p>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">{t('Tap any label to read about it.', 'विवरण पढ्न कुनै पनि लेबलमा थिच्नुहोस्।')}</p>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. Precession against the rashis and nakshatras
// ═══════════════════════════════════════════════════════════════════════════

const NAKSHATRAS: Bi[] = [
  { en: 'Ashwini', ne: 'अश्विनी' }, { en: 'Bharani', ne: 'भरणी' }, { en: 'Krittika', ne: 'कृत्तिका' },
  { en: 'Rohini', ne: 'रोहिणी' }, { en: 'Mrigashira', ne: 'मृगशिरा' }, { en: 'Ardra', ne: 'आर्द्रा' },
  { en: 'Punarvasu', ne: 'पुनर्वसु' }, { en: 'Pushya', ne: 'पुष्य' }, { en: 'Ashlesha', ne: 'आश्लेषा' },
  { en: 'Magha', ne: 'मघा' }, { en: 'Purva Phalguni', ne: 'पूर्वफाल्गुनी' }, { en: 'Uttara Phalguni', ne: 'उत्तरफाल्गुनी' },
  { en: 'Hasta', ne: 'हस्त' }, { en: 'Chitra', ne: 'चित्रा' }, { en: 'Swati', ne: 'स्वाती' },
  { en: 'Vishakha', ne: 'विशाखा' }, { en: 'Anuradha', ne: 'अनुराधा' }, { en: 'Jyeshtha', ne: 'ज्येष्ठा' },
  { en: 'Mula', ne: 'मूल' }, { en: 'Purva Ashadha', ne: 'पूर्वाषाढा' }, { en: 'Uttara Ashadha', ne: 'उत्तराषाढा' },
  { en: 'Shravana', ne: 'श्रवण' }, { en: 'Dhanishtha', ne: 'धनिष्ठा' }, { en: 'Shatabhisha', ne: 'शतभिषा' },
  { en: 'Purva Bhadrapada', ne: 'पूर्वभाद्रपदा' }, { en: 'Uttara Bhadrapada', ne: 'उत्तरभाद्रपदा' }, { en: 'Revati', ne: 'रेवती' },
]
const WESTERN_NE = ['सायन मेष', 'सायन वृष', 'सायन मिथुन', 'सायन कर्कट', 'सायन सिंह', 'सायन कन्या', 'सायन तुला', 'सायन वृश्चिक', 'सायन धनु', 'सायन मकर', 'सायन कुम्भ', 'सायन मीन']

const MATCH_YEAR = 285 // the year the two zodiacs lined up (Lahiri)
const YPD = PRECESSION / 360 // years per degree

const ARCS: { deg: number; what: Bi }[] = [
  { deg: 1, what: { en: 'about one human lifetime', ne: 'करिब एक मानिसको आयु' } },
  { deg: 40 / 3, what: { en: 'one nakshatra (13°20′)', ne: 'एउटा नक्षत्र (१३°२०′)' } },
  { deg: 30, what: { en: 'one rashi: an astrological “age”', ne: 'एउटा राशि: ज्योतिषीय “युग”' } },
  { deg: 90, what: { en: 'a quarter: an equinox moves to a solstice', ne: 'एक चौथाइ: विषुव अयनबिन्दुमा पुग्छ' } },
  { deg: 180, what: { en: 'half: the seasons swap rashis', ne: 'आधा: ऋतुहरूले राशि साट्छन्' } },
  { deg: 360, what: { en: 'the full circle', ne: 'पूरा घेरा' } },
]

/** An arc such as 13°20′, or 30° when whole. */
function arcText(deg: number, lang: Lang) {
  const s = dms(deg, 'en').replace(/°00′$/, '°')
  return lang === 'ne' ? digits(s, 'ne') : s
}

/** Path of a ring sector between sidereal longitudes l0 < l1, Mesha 0° at the top, going anticlockwise. */
function sector(cx: number, cy: number, r0: number, r1: number, l0: number, l1: number) {
  const a0 = 90 + l0, a1 = 90 + l1
  const large = l1 - l0 > 180 ? 1 : 0
  const [x0, y0] = polar(cx, cy, r1, a0), [x1, y1] = polar(cx, cy, r1, a1)
  const [x2, y2] = polar(cx, cy, r0, a1), [x3, y3] = polar(cx, cy, r0, a0)
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r1} ${r1} 0 ${large} 0 ${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} A${r0} ${r0} 0 ${large} 1 ${x3.toFixed(1)} ${y3.toFixed(1)} Z`
}

/** Text that runs along the ring at sidereal longitude l, never upside down. */
function ringText(cx: number, cy: number, r: number, l: number) {
  const deg = 90 + l
  const [x, y] = polar(cx, cy, r, deg)
  let rot = 90 - deg
  rot = ((rot + 540) % 360) - 180
  if (rot > 90) rot -= 180
  if (rot < -90) rot += 180
  return { x, y, transform: `rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})` }
}

export function PrecessionZodiac() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const id = useSvgId('pz')
  const [year, setYear] = useState(THIS_YEAR)
  const [anim, setAnim] = useState<{ to: number; speed: number } | null>(null)
  const [arc, setArc] = useState<number | null>(null)
  useTicker(anim != null, dt => {
    if (!anim) return
    const next = year + Math.sign(anim.to - year) * anim.speed * dt
    if ((anim.to - year) * (anim.to - next) <= 0) { setYear(anim.to); setAnim(null) } else setYear(next)
  })
  const sweep = (deg: number) => {
    setArc(deg)
    const to = MATCH_YEAR + deg * YPD
    if (reduce) { setYear(to); return }
    setYear(MATCH_YEAR)
    setAnim({ to, speed: (to - MATCH_YEAR) / Math.min(6, 1.6 + deg / 60) })
  }

  const swept = (year - MATCH_YEAR) / YPD // degrees the equinox has slid back since 285 CE
  const eq = ((-swept % 360) + 360) % 360 // the equinox's sidereal longitude
  const ayan = ((swept + 180) % 360 + 360) % 360 - 180
  const nak = Math.floor(eq / (40 / 3)) % 27
  const rashi = Math.floor(eq / 30) % 12
  const cx = 220, cy = 240

  const [ex, ey] = polar(cx, cy, 214, 90 + eq)
  const [ex0, ey0] = polar(cx, cy, 84, 90 + eq)
  const [lx, ly] = polar(cx, cy, 232, 90 + eq)
  const sw = Math.max(-360, Math.min(360, swept))
  // Keep the equinox label inside the picture: beside the arrow at the sides and the bottom.
  const eqLabel: { x: number; y: number; textAnchor: 'start' | 'middle' | 'end' } = Math.abs(lx - cx) > 150
    ? { x: lx > cx ? 434 : 6, y: ey - 16, textAnchor: lx > cx ? 'end' : 'start' }
    : ly > cy + 150
      ? { x: ex + (ex >= cx ? 10 : -10), y: ey + 2, textAnchor: ex >= cx ? 'start' : 'end' }
      : { x: lx, y: ly, textAnchor: lx < cx - 20 ? 'end' : lx > cx + 20 ? 'start' : 'middle' }

  return (
    <div className="grid items-start gap-4 md:grid-cols-[1.1fr_1fr]">
      <div>
        <svg viewBox="0 0 440 500" className="w-full rounded-xl" role="img" aria-label={t('The equinox sliding back through the nakshatras and rashis', 'नक्षत्र र राशिहरूमा पछाडि सर्दै गरेको विषुव')}>
          <defs>
            <radialGradient id={`${id}-c`}><stop offset="0" stopColor="#262a5e" /><stop offset="1" stopColor="#14163a" /></radialGradient>
            <marker id={`${id}-ar`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={GOLD} />
            </marker>
          </defs>
          <rect width="440" height="500" fill={SKY} />
          <StarField w={440} h={500} n={60} seed={5} />

          {/* Nakshatras, fixed to the stars */}
          {NAKSHATRAS.map((n, i) => {
            const l0 = (i * 40) / 3
            const on = i === nak
            const tx = ringText(cx, cy, 182, l0 + 20 / 3)
            return (
              <g key={i}>
                <path d={sector(cx, cy, 166, 198, l0, l0 + 40 / 3)} fill={on ? GOLD : i % 2 ? '#22265a' : '#1b1e4a'} fillOpacity={on ? 0.85 : 1} stroke={SKY} strokeWidth="1.5">
                  <title>{n[lang]}</title>
                </path>
                <text {...tx} fontSize="10" fontWeight={on ? 700 : 400} fill={on ? SKY : '#fff'} fillOpacity={on ? 1 : 0.6} textAnchor="middle" dominantBaseline="middle">{digits(i + 1, lang)}</text>
              </g>
            )
          })}
          {/* Sidereal rashis (nirayana), fixed to the stars */}
          {RASHIS.map((r, i) => {
            const on = i === rashi
            const tx = ringText(cx, cy, 145, i * 30 + 15)
            return (
              <g key={i}>
                <path d={sector(cx, cy, 126, 164, i * 30, i * 30 + 30)} fill={on ? '#5a4520' : i % 2 ? '#2b2f6a' : '#24285e'} stroke={SKY} strokeWidth="1.5" />
                <text {...tx} fontSize="11.5" fontWeight="600" fill={on ? GOLD : '#fff'} fillOpacity={on ? 1 : 0.85} textAnchor="middle" dominantBaseline="middle">{r.name[lang]}</text>
              </g>
            )
          })}
          {/* Tropical signs (sayana), tied to the equinox: they turn */}
          {Array.from({ length: 12 }, (_, k) => {
            const l0 = eq + k * 30
            const tx = ringText(cx, cy, 106, l0 + 15)
            return (
              <g key={k}>
                <path d={sector(cx, cy, 88, 124, l0, l0 + 30)} fill={k === 0 ? '#2d4f8f' : k % 2 ? '#1c3260' : '#203a6e'} stroke={SKY} strokeWidth="1.5" />
                <text {...tx} fontSize="10" fill="#cfe0ff" fillOpacity="0.9" textAnchor="middle" dominantBaseline="middle">{lang === 'ne' ? WESTERN_NE[k] : RASHIS[k].western}</text>
              </g>
            )
          })}
          {/* The ayanamsha arc: from Mesha 0° of the stars back to the equinox */}
          {Math.abs(sw) > 0.05 && (
            sw >= 360
              ? <circle cx={cx} cy={cy} r="204" fill="none" stroke={GOLD} strokeWidth="5" strokeOpacity="0.8" />
              : <path d={sw > 0 ? sector(cx, cy, 201, 207, 360 - sw, 360) : sector(cx, cy, 201, 207, 0, -sw)} fill={GOLD} fillOpacity="0.85" />
          )}
          {/* Mesha 0° of the stars */}
          <line x1={cx} y1={cy - 126} x2={cx} y2={cy - 212} stroke="#fff" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x={cx} y={cy - 216} fontSize="10" fill="#fff" fillOpacity="0.8" textAnchor="middle">{t('Mesha 0° (stars)', 'मेष ०° (तारा)')}</text>
          {/* The spring equinox */}
          <line x1={ex0} y1={ey0} x2={ex} y2={ey} stroke={GOLD} strokeWidth="2.5" markerEnd={`url(#${id}-ar)`} />
          <text {...eqLabel} fontSize="11" fontWeight="700" fill={GOLD} dominantBaseline="middle">
            {t('Spring equinox', 'वसन्त विषुव')}
          </text>

          <circle cx={cx} cy={cy} r="84" fill={`url(#${id}-c)`} />
          <text x={cx} y={cy - 30} fontSize="10" fill="#fff" fillOpacity="0.6" textAnchor="middle">{t('year', 'वर्ष')}</text>
          <text x={cx} y={cy - 10} fontSize="19" fontWeight="700" fill="#fff" textAnchor="middle">{era(year, lang)}</text>
          <text x={cx} y={cy + 12} fontSize="10" fill="#fff" fillOpacity="0.6" textAnchor="middle">{t('ayanamsha', 'अयनांश')}</text>
          <text x={cx} y={cy + 30} fontSize="16" fontWeight="700" fill={GOLD} textAnchor="middle">{dms(ayan, lang)}</text>
          <text x={cx} y={cy + 50} fontSize="9.5" fill="#fff" fillOpacity="0.6" textAnchor="middle">{t('swept since 285 CE:', 'ई. २८५ यता सरेको:')} {dec(Math.abs(swept), 1, lang)}°</text>

          <g fontSize="10" fill="#fff" fillOpacity="0.75">
            <rect x="10" y="466" width="10" height="10" fill="#22265a" stroke="#fff" strokeOpacity="0.3" /><text x="25" y="475">{t('27 nakshatras (stars)', '२७ नक्षत्र (तारा)')}</text>
            <rect x="160" y="466" width="10" height="10" fill="#2b2f6a" stroke="#fff" strokeOpacity="0.3" /><text x="175" y="475">{t('rashis (nirayana)', 'राशि (निरयन)')}</text>
            <rect x="290" y="466" width="10" height="10" fill="#203a6e" stroke="#fff" strokeOpacity="0.3" /><text x="305" y="475">{t('signs (sayana)', 'राशि (सायन)')}</text>
            <text x="10" y="492" fillOpacity="0.55">{t('Outer rings stay with the stars; the inner blue ring moves with the equinox.', 'बाहिरी घेरा तारासँगै रहन्छन्; भित्री नीलो घेरा विषुवसँगै सर्छ।')}</text>
          </g>
        </svg>
        <input type="range" min={-11000} max={26000} step={10} value={Math.round(year)} aria-label={t('Year', 'वर्ष')}
          onChange={e => { setAnim(null); setArc(null); setYear(Number(e.target.value)) }} className="mt-3 w-full accent-[hsl(var(--primary))]" />
        <div className="flex justify-between text-[11px] text-muted-foreground">
          <span>{era(-11000, lang)}</span>
          <button type="button" className="underline" onClick={() => { setAnim(null); setArc(null); setYear(THIS_YEAR) }}>{t('today', 'आज')}</button>
          <span>{era(26000, lang)}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-xl border border-border bg-secondary/40 p-3 text-sm" aria-live="polite">
          <p><span className="text-muted-foreground">{t('Equinox among the stars:', 'ताराबीच विषुव:')}</span> <strong>{RASHIS[rashi].name[lang]} {dms(eq - rashi * 30, lang)}</strong></p>
          <p><span className="text-muted-foreground">{t('Nakshatra:', 'नक्षत्र:')}</span> <strong>{digits(nak + 1, lang)}. {NAKSHATRAS[nak][lang]}</strong></p>
          <p><span className="text-muted-foreground">{t('Makar Sankranti after the winter solstice:', 'उत्तरायण-बिन्दुपछि मकर संक्रान्ति:')}</span>{' '}
            <strong>{ayan >= 0 ? t(`about ${Math.round(ayan * 365.2422 / 360)} days later`, `करिब ${digits(Math.round(ayan * 365.2422 / 360), 'ne')} दिनपछि`) : t(`about ${Math.round(-ayan * 365.2422 / 360)} days earlier`, `करिब ${digits(Math.round(-ayan * 365.2422 / 360), 'ne')} दिनअघि`)}</strong>
          </p>
        </div>
        <table className="w-full text-sm">
          <caption className="mb-1 text-left text-xs font-semibold uppercase tracking-wider text-primary">{t('How long the equinox takes (tap a row)', 'विषुवलाई कति समय लाग्छ (पङ्क्ति थिच्नुहोस्)')}</caption>
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="py-1 pr-2 font-medium">{t('Arc', 'चाप')}</th>
              <th className="py-1 pr-2 text-right font-medium">{t('Years', 'वर्ष')}</th>
              <th className="py-1 font-medium">{t('What it is', 'के हो')}</th>
            </tr>
          </thead>
          <tbody>
            {ARCS.map(r => (
              <tr key={r.deg} onClick={() => sweep(r.deg)} className={cn('cursor-pointer border-b border-border/60 hover:bg-primary/5', arc === r.deg && 'bg-primary/10')}>
                <td className="py-1.5 pr-2 font-semibold tabular-nums">{arcText(r.deg, lang)}</td>
                <td className="py-1.5 pr-2 text-right tabular-nums">{r.deg === 360 ? fmt(PRECESSION, lang) : r.deg === 1 ? dec(YPD, 2, lang) : fmt(r.deg * YPD, lang)}</td>
                <td className="py-1.5 text-xs text-muted-foreground">{r.what[lang]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t(`Based on a full circle of ${fmt(PRECESSION, 'en')} years (about 50.3″ a year), counted from ${MATCH_YEAR} CE when the two zodiacs matched (Lahiri). The real rate changes slightly over millennia.`,
            `पूरा घेरा ${fmt(PRECESSION, 'ne')} वर्ष (वर्षमा करिब ५०.३″) मानेर, दुवै राशिचक्र मिलेको ई. २८५ (लाहिरी) देखि गनिएको। वास्तविक दर हजारौँ वर्षमा अलिअलि फेरिन्छ।`)}
        </p>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. The Yuga hierarchy, zooming down to today
// ═══════════════════════════════════════════════════════════════════════════

type SegState = 'done' | 'now' | 'todo' | 'night'
type Seg = { w: number; state: SegState; dusk?: boolean; ticks?: number; label?: string }
type Level = { name: Bi; total: number; elapsed: number; segs: Seg[]; win?: [number, number]; note: Bi; parts: Bi }

const SEG_FILL: Record<SegState, string> = { done: '#a8681c', now: GOLD, todo: 'rgba(255,255,255,0.13)', night: '#090a18' }

function pctText(p: number, lang: Lang) {
  const s = p >= 10 ? p.toFixed(4).replace(/0+$/, '').replace(/\.$/, '') : p >= 1 ? p.toFixed(3) : p.toPrecision(3)
  return (lang === 'ne' ? digits(s, 'ne') : s) + '%'
}

function useLevels(lang: Lang): Level[] {
  const n = (v: number) => fmt(v, lang)
  // Kalpa: sandhi, Manu, sandhi, Manu … sandhi (15 + 14). We are in the 7th Manu.
  const kalpaSegs: Seg[] = []
  for (let i = 0; i < 15; i++) {
    kalpaSegs.push({ w: MANU_SANDHI, state: i < 7 ? 'done' : 'todo', dusk: true })
    if (i < 14) kalpaSegs.push({ w: MANVANTARA, state: i < 6 ? 'done' : i === 6 ? 'now' : 'todo', label: digits(i + 1, lang) })
  }
  const m7 = 7 * MANU_SANDHI + 6 * MANVANTARA
  const yuga = (main: number, name: string, state: SegState): Seg[] => [
    { w: main / 12, state, dusk: true }, { w: (main * 10) / 12, state, label: name }, { w: main / 12, state, dusk: true },
  ]
  const nm = (en: string, ne: string) => (lang === 'ne' ? ne : en)
  return [
    { name: { en: 'Brahma’s life: 100 Brahma years', ne: 'ब्रह्माको आयु: १०० ब्रह्म-वर्ष' }, total: BRAHMA_LIFE, elapsed: BRAHMA_ELAPSED,
      segs: [{ w: 50, state: 'done', ticks: 50, label: nm('50 years done', '५० वर्ष बिते') }, { w: 1, state: 'now' }, { w: 49, state: 'todo', ticks: 49 }], win: [0.5, 0.51],
      parts: { en: 'two halves (parārdha) of 50 years', ne: '५०–५० वर्षका दुई परार्ध' },
      note: { en: 'Brahma has finished 50 of his 100 years: the first parārdha. We are on the first day of his 51st year, the start of the second half.',
        ne: 'ब्रह्माले आफ्नो १०० मध्ये ५० वर्ष (पहिलो परार्ध) पूरा गरिसके। हामी उनको ५१औँ वर्षको पहिलो दिनमा छौँ, दोस्रो परार्धको सुरुमा।' } },
    { name: { en: 'Brahma’s 51st year: 360 days and nights', ne: 'ब्रह्माको ५१औँ वर्ष: ३६० दिन-रात' }, total: BRAHMA_YEAR, elapsed: KALPA_ELAPSED,
      segs: [{ w: 1, state: 'now' }, { w: 359, state: 'todo', ticks: 359 }], win: [0, 1 / 360],
      parts: { en: `360 × ${n(BRAHMA_DAY_NIGHT)} years`, ne: `३६० × ${n(BRAHMA_DAY_NIGHT)} वर्ष` },
      note: { en: 'Brahma’s year has 360 days and nights, like the 360-day year of the old calendars. We are in day 1.',
        ne: 'ब्रह्माको वर्षमा पुराना पात्रोको ३६० दिने वर्षजस्तै ३६० दिन-रात हुन्छन्। हामी पहिलो दिनमा छौँ।' } },
    { name: { en: 'One day and night of Brahma', ne: 'ब्रह्माको एक दिन-रात' }, total: BRAHMA_DAY_NIGHT, elapsed: KALPA_ELAPSED,
      segs: [{ w: 1, state: 'now', label: nm('Day = Kalpa', 'दिन = कल्प') }, { w: 1, state: 'night', label: nm('Night (pralaya)', 'रात (प्रलय)') }], win: [0, 0.5],
      parts: { en: `day ${n(KALPA)} + night ${n(KALPA)}`, ne: `दिन ${n(KALPA)} + रात ${n(KALPA)}` },
      note: { en: 'His day is a Kalpa, when the worlds are made and run. His night, just as long, is pralaya, when they rest. This day is the Shveta-Varaha Kalpa.',
        ne: 'उनको दिन एक कल्प हो, जब लोकहरू बन्छन् र चल्छन्। त्यत्तिकै लामो रात प्रलय हो, जब ती विश्राम गर्छन्। यो दिन श्वेतवाराह कल्प हो।' } },
    { name: { en: 'The Kalpa (Shveta-Varaha): 14 Manus', ne: 'कल्प (श्वेतवाराह): १४ मनु' }, total: KALPA, elapsed: KALPA_ELAPSED, segs: kalpaSegs, win: [m7 / KALPA, (m7 + MANVANTARA) / KALPA],
      parts: { en: `14 Manvantaras + 15 sandhis of ${n(MANU_SANDHI)}`, ne: `१४ मन्वन्तर + ${n(MANU_SANDHI)} का १५ सन्धि` },
      note: { en: 'A Kalpa holds 14 Manvantaras, each ruled by a Manu, with a twilight (sandhi) as long as a Satya Yuga before the first and after each one. Six Manus have passed; we live in the 7th, of Vaivasvata Manu.',
        ne: 'एक कल्पमा १४ मन्वन्तर हुन्छन्, प्रत्येकमा एक मनुको शासन, र पहिलोअघि तथा प्रत्येकपछि सत्ययुगजत्तिकै लामो सन्धि। छ मनु बितिसके; हामी सातौँ, वैवस्वत मनुको, मन्वन्तरमा छौँ।' } },
    { name: { en: 'Vaivasvata Manvantara: 71 Mahayugas', ne: 'वैवस्वत मन्वन्तर: ७१ महायुग' }, total: MANVANTARA, elapsed: MANU_ELAPSED,
      segs: [{ w: 27, state: 'done', ticks: 27, label: nm('27 done', '२७ बिते') }, { w: 1, state: 'now' }, { w: 43, state: 'todo', ticks: 43 }], win: [27 / 71, 28 / 71],
      parts: { en: `71 × ${n(MAHAYUGA)} years`, ne: `७१ × ${n(MAHAYUGA)} वर्ष` },
      note: { en: '27 Mahayugas of this Manvantara are over. We are in the 28th.',
        ne: 'यस मन्वन्तरका २७ महायुग बितिसके। हामी २८औँमा छौँ।' } },
    { name: { en: 'The 28th Mahayuga: four Yugas', ne: '२८औँ महायुग: चार युग' }, total: MAHAYUGA, elapsed: MAHAYUGA_ELAPSED,
      segs: [...yuga(SATYA, nm('Satya', 'सत्य'), 'done'), ...yuga(TRETA, nm('Treta', 'त्रेता'), 'done'), ...yuga(DVAPARA, nm('Dvapara', 'द्वापर'), 'done'), ...yuga(KALI, nm('Kali', 'कलि'), 'now')],
      win: [DONE_THREE_YUGAS / MAHAYUGA, 1],
      parts: { en: 'Satya : Treta : Dvapara : Kali = 4 : 3 : 2 : 1', ne: 'सत्य : त्रेता : द्वापर : कलि = ४ : ३ : २ : १' },
      note: { en: 'Each Yuga has a dawn (sandhya) and a dusk (sandhyamsha), each a twelfth of the whole Yuga (striped). Satya, Treta and Dvapara of this Mahayuga are over; we are in Kali.',
        ne: 'हरेक युगको सुरुमा सन्ध्या र अन्त्यमा सन्ध्यांश हुन्छ, प्रत्येक पूरा युगको बाह्रौँ भाग (धर्को भएको भाग)। यस महायुगका सत्य, त्रेता र द्वापर बितिसके; हामी कलिमा छौँ।' } },
    { name: { en: 'Kali Yuga', ne: 'कलियुग' }, total: KALI, elapsed: KALI_ELAPSED,
      segs: [{ w: KALI_ELAPSED, state: 'done' }, { w: KALI / 12 - KALI_ELAPSED, state: 'todo', dusk: true, label: nm('sandhya', 'सन्ध्या') },
        { w: (KALI * 10) / 12, state: 'todo', label: nm('Kali proper', 'मूल कलि') }, { w: KALI / 12, state: 'todo', dusk: true, label: nm('sandhyamsha', 'सन्ध्यांश') }],
      parts: { en: `${n(36000)} + ${n(360000)} + ${n(36000)}`, ne: `${n(36000)} + ${n(360000)} + ${n(36000)}` },
      note: { en: `Kali began in 3102 BCE, so by ${THIS_YEAR} about ${n(KALI_ELAPSED)} years have passed: barely 1.2% of it. By this count we are still in Kali’s dawn, its first ${n(36000)} years.`,
        ne: `कलि ई.पू. ३१०२ मा सुरु भयो, त्यसैले ई. ${digits(THIS_YEAR, 'ne')} सम्म करिब ${n(KALI_ELAPSED)} वर्ष बिते: यसको मुस्किलले १.२%। यस हिसाबले हामी अझै कलिको सन्ध्या, यसको पहिलो ${n(36000)} वर्षमै छौँ।` } },
  ]
}

const DUSK = 'repeating-linear-gradient(135deg, rgba(0,0,0,0.45) 0 3px, transparent 3px 6px)'

function SegBar({ segs }: { segs: Seg[] }) {
  return (
    <div className="flex h-7 w-full gap-px overflow-hidden rounded-md">
      {segs.map((s, i) => {
        const tick = s.ticks ? `repeating-linear-gradient(90deg, transparent 0 calc(${100 / s.ticks}% - 1px), rgba(15,16,36,0.55) calc(${100 / s.ticks}% - 1px) ${100 / s.ticks}%)` : undefined
        const bg = [s.dusk ? DUSK : undefined, tick].filter(Boolean).join(', ')
        return (
          <div key={i} className={cn('relative flex items-center justify-center overflow-hidden', s.state === 'now' && 'shadow-[0_0_10px_2px_rgba(245,195,90,0.55)]')}
            style={{ flexGrow: s.w, flexBasis: 0, minWidth: s.state === 'now' ? 4 : s.w > 0 ? 1 : 0, backgroundColor: SEG_FILL[s.state], backgroundImage: bg || undefined }}>
            {s.label && <span className={cn('truncate px-1 text-[10px] font-semibold', s.state === 'now' ? 'text-[#0f1024]' : 'text-white/85')}>{s.label}</span>}
          </div>
        )
      })}
    </div>
  )
}

export function YugaLadder() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const levels = useLevels(lang)
  const [focus, setFocus] = useState(reduce ? levels.length - 1 : 0)
  const [playing, setPlaying] = useState(false)
  const [clock, setClock] = useState(0)
  // Start the zoom the first time the figure comes into view.
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (reduce || !box.current) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setPlaying(true); io.disconnect() }
    }, { threshold: 0.4 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [reduce])
  useTicker(playing, dt => {
    if (clock + dt < 3.2) { setClock(clock + dt); return }
    setClock(0)
    if (focus >= levels.length - 1) setPlaying(false)
    else setFocus(focus + 1)
  })
  const L = levels[focus]

  return (
    <div ref={box}>
      <div className="rounded-xl p-3 sm:p-4" style={{ background: SKY }}>
        {levels.map((lv, i) => (
          <div key={i}>
            <button type="button" onClick={() => { setFocus(i); setPlaying(false) }} aria-pressed={focus === i}
              className={cn('block w-full rounded-lg p-1.5 text-left transition', focus === i ? 'bg-white/10 ring-1 ring-[#f5c35a]/70' : i > focus ? 'opacity-55 hover:opacity-80' : 'opacity-85 hover:opacity-100')}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-white">
                <span className="text-xs font-semibold sm:text-sm">{digits(i + 1, lang)}. {lv.name[lang]}</span>
                <span className="text-[11px] tabular-nums text-white/65">
                  {big(lv.total, lang)} {t('yrs', 'वर्ष')} · <span style={{ color: GOLD }}>{pctText((lv.elapsed / lv.total) * 100, lang)}</span> {t('passed', 'बित्यो')}
                </span>
              </div>
              <SegBar segs={lv.segs} />
              {i === levels.length - 1 && (
                <div className="relative mt-0.5 h-4">
                  <span className="absolute left-0 whitespace-nowrap text-[10px] font-semibold" style={{ color: GOLD }}>
                    ▲ {t(`we are here: year ${fmt(KALI_ELAPSED, 'en')}`, `हामी यहाँ: वर्ष ${fmt(KALI_ELAPSED, 'ne')}`)}
                  </span>
                </div>
              )}
            </button>
            {lv.win && (
              <svg viewBox="0 0 100 14" preserveAspectRatio="none" className="block h-3.5 w-full px-1.5" aria-hidden>
                <polygon points={`${lv.win[0] * 100},0 ${Math.max(lv.win[1] * 100, lv.win[0] * 100 + 0.6)},0 100,14 0,14`} fill={GOLD} fillOpacity={i < focus ? 0.22 : 0.1} />
              </svg>
            )}
          </div>
        ))}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 pt-2 text-[11px] text-white/75">
          <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-sm" style={{ background: SEG_FILL.done }} />{t('passed', 'बितेको')}</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-sm" style={{ background: GOLD }} />{t('now', 'अहिले')}</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-sm" style={{ background: SEG_FILL.todo }} />{t('still to come', 'आउन बाँकी')}</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-sm" style={{ backgroundColor: SEG_FILL.done, backgroundImage: DUSK }} />{t('twilight (sandhi, sandhya, sandhyamsha)', 'सन्धि / सन्ध्या / सन्ध्यांश')}</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-sm border border-white/20" style={{ background: SEG_FILL.night }} />{t('Brahma’s night', 'ब्रह्माको रात')}</span>
        </div>
      </div>

      <div className="mt-3 grid items-start gap-3 sm:grid-cols-[1fr_auto]">
        <div className="rounded-xl border border-border bg-secondary/40 p-4" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{digits(focus + 1, lang)}. {L.name[lang]}</p>
          <p className="mt-1 text-sm tabular-nums text-foreground">
            <strong>{fmt(L.total, lang)}</strong> {t('years', 'वर्ष')} = {L.parts[lang]}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{L.note[lang]}</p>
        </div>
        <div className="flex items-center justify-center gap-2 sm:flex-col">
          <button type="button" aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
            onClick={() => { if (!playing && focus === levels.length - 1) setFocus(0); setClock(0); setPlaying(p => !p) }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          {focus < levels.length - 1 && (
            <button type="button" onClick={() => { setFocus(f => f + 1); setClock(0) }} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-primary/50">
              {t('Zoom in →', 'भित्र जानुहोस् →')}
            </button>
          )}
        </div>
      </div>
      {playing && <div className="mt-2 h-0.5 overflow-hidden rounded bg-border"><div className="h-full bg-primary" style={{ width: `${Math.min(100, (clock / 3.2) * 100)}%` }} /></div>}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. The calculation sheet
// ═══════════════════════════════════════════════════════════════════════════

type Row = { step: string; work: string; result: string; strong?: boolean; flag?: string }

export function CalcSheet() {
  const { lang } = useLang()
  const t = useT()
  const [tab, setTab] = useState(0)
  const n = (v: number) => fmt(v, lang)
  const tx = (en: string, ne: string) => (lang === 'ne' ? ne : en)

  const units: Row[] = [
    { step: tx('1 deva year', '१ दिव्य वर्ष'), work: tx('1 human year = 1 day + night of the devas; × 360', '१ मानव वर्ष = देवताको १ दिन-रात; × ३६०'), result: `${n(360)} ${tx('years', 'वर्ष')}` },
    ...([[tx('Satya', 'सत्य'), 4], [tx('Treta', 'त्रेता'), 3], [tx('Dvapara', 'द्वापर'), 2], [tx('Kali', 'कलि'), 1]] as [string, number][]).map(([nm, k]) => ({
      step: nm,
      work: `(${n(k * 100)} + ${n(k * 1000)} + ${n(k * 100)}) × 360 = ${n(k * 36000)} + ${n(k * 360000)} + ${n(k * 36000)}`,
      result: n(k * KALI),
    })),
    { step: tx('Mahayuga', 'महायुग'), work: `${n(SATYA)} + ${n(TRETA)} + ${n(DVAPARA)} + ${n(KALI)} = ${n(12000)} ${tx('deva yrs', 'दिव्य वर्ष')} × 360`, result: n(MAHAYUGA), strong: true },
    { step: tx('Manvantara', 'मन्वन्तर'), work: `71 × ${n(MAHAYUGA)}`, result: n(MANVANTARA) },
    { step: tx('Manvantara sandhi', 'मन्वन्तर सन्धि'), work: tx('= one Satya Yuga', '= एक सत्ययुग'), result: n(MANU_SANDHI) },
    { step: tx('14 Manvantaras', '१४ मन्वन्तर'), work: `14 × ${n(MANVANTARA)}`, result: n(14 * MANVANTARA) },
    { step: tx('15 sandhis', '१५ सन्धि'), work: `15 × ${n(MANU_SANDHI)}`, result: n(15 * MANU_SANDHI), flag: tx('25,920,000: see “similarities”', '२,५९,२०,०००: “समानता” हेर्नुहोस्') },
    { step: tx('Kalpa (Brahma’s day)', 'कल्प (ब्रह्माको दिन)'), work: `${n(14 * MANVANTARA)} + ${n(15 * MANU_SANDHI)} = 1,000 × ${n(MAHAYUGA)} ✓`, result: n(KALPA), strong: true },
    { step: tx('Brahma’s night', 'ब्रह्माको रात'), work: tx('same as the day', 'दिनजत्तिकै'), result: n(KALPA) },
    { step: tx('Day + night', 'दिन + रात'), work: `2 × ${n(KALPA)}`, result: n(BRAHMA_DAY_NIGHT) },
    { step: tx('Brahma year', 'ब्रह्म-वर्ष'), work: `360 × ${n(BRAHMA_DAY_NIGHT)}`, result: n(BRAHMA_YEAR) },
    { step: tx('50 Brahma years', '५० ब्रह्म-वर्ष'), work: `50 × ${n(BRAHMA_YEAR)}`, result: n(50 * BRAHMA_YEAR) },
    { step: tx('Brahma’s life (100 years)', 'ब्रह्माको आयु (१०० वर्ष)'), work: `100 × ${n(BRAHMA_YEAR)}`, result: n(BRAHMA_LIFE), strong: true },
  ]

  const where: Row[] = [
    { step: tx('6 Manvantaras done', '६ मन्वन्तर बिते'), work: `6 × ${n(MANVANTARA)}`, result: n(DONE_MANVANTARAS) },
    { step: tx('7 sandhis done', '७ सन्धि बिते'), work: tx(`the one before the 1st Manu + one after each of the 6: 7 × ${n(MANU_SANDHI)}`, `पहिलो मनुअघिको १ + ६ मनुपछिका ६: ७ × ${n(MANU_SANDHI)}`), result: n(DONE_SANDHIS) },
    { step: tx('27 Mahayugas done', '२७ महायुग बिते'), work: `27 × ${n(MAHAYUGA)}`, result: n(DONE_MAHAYUGAS) },
    { step: tx('Satya + Treta + Dvapara of the 28th', '२८औँको सत्य + त्रेता + द्वापर'), work: `${n(SATYA)} + ${n(TRETA)} + ${n(DVAPARA)}`, result: n(DONE_THREE_YUGAS), flag: tx('often left out by mistake', 'प्रायः भुलवश छुट्ने चरण') },
    { step: tx(`Kali passed by ${THIS_YEAR}`, `ई. ${digits(THIS_YEAR, 'ne')} सम्म बितेको कलि`), work: `${n(KALI_EPOCH_OFFSET)} + ${n(THIS_YEAR)}`, result: n(KALI_ELAPSED) },
    { step: tx('Passed in this Kalpa', 'यस कल्पमा बितेको'), work: tx('sum of the five lines above', 'माथिका पाँच पङ्क्तिको जोड'), result: n(KALPA_ELAPSED), strong: true },
    { step: tx('Left in this Kalpa', 'यस कल्पमा बाँकी'), work: `${n(KALPA)} − ${n(KALPA_ELAPSED)}`, result: n(KALPA_REMAINING), strong: true },
    { step: tx('Share of the Kalpa passed', 'कल्पको बितेको अंश'), work: `${n(KALPA_ELAPSED)} ÷ ${n(KALPA)}`, result: pctText((KALPA_ELAPSED / KALPA) * 100, lang) },
    { step: tx('Left in Kali', 'कलिमा बाँकी'), work: `${n(KALI)} − ${n(KALI_ELAPSED)}`, result: n(KALI - KALI_ELAPSED) },
    { step: tx('Left in this Manvantara', 'यस मन्वन्तरमा बाँकी'), work: `${n(MANVANTARA)} − ${n(MANU_ELAPSED)}`, result: n(MANVANTARA - MANU_ELAPSED) },
    { step: tx('Brahma’s age now', 'ब्रह्माको अहिलेको उमेर'), work: `${n(50 * BRAHMA_YEAR)} + ${n(KALPA_ELAPSED)}`, result: n(BRAHMA_ELAPSED) },
    { step: tx('Left in Brahma’s life', 'ब्रह्माको आयुमा बाँकी'), work: `${n(BRAHMA_LIFE)} − ${n(BRAHMA_ELAPSED)}`, result: n(BRAHMA_LIFE - BRAHMA_ELAPSED) },
  ]

  const prec: Row[] = [
    { step: tx('Rate (observed)', 'दर (नापिएको)'), work: tx('about 50.29″ of arc per year', 'वर्षमा करिब ५०.२९″ चाप'), result: '50.29″' },
    { step: tx('Full circle', 'पूरा घेरा'), work: `360 × 3600″ ÷ 50.29″`, result: `≈ ${n(PRECESSION)}` },
    ...ARCS.map(a => ({
      step: arcText(a.deg, lang),
      work: `${n(PRECESSION)} × ${a.deg === 40 / 3 ? '13.333' : dec(a.deg, 0, lang)} ÷ 360`,
      result: a.deg === 1 ? dec(YPD, 2, lang) : a.deg === 40 / 3 ? dec(YPD * a.deg, 1, lang) : n(a.deg * YPD),
    })),
    { step: tx('Ayanamsha today', 'आजको अयनांश'), work: `(${THIS_YEAR} − 285) × 360 ÷ ${n(PRECESSION)}`, result: dms(((THIS_YEAR - 285) * 360) / PRECESSION, lang) },
    { step: tx('Surya Siddhanta’s swing', 'सूर्य सिद्धान्तको दोलन'), work: tx(`${n(MAHAYUGA)} ÷ 600 swings; 4 × 27° = 108° per swing`, `${n(MAHAYUGA)} ÷ ६०० दोलन; प्रति दोलन ४ × २७° = १०८°`), result: tx('7,200 yrs; 54″/yr', '७,२०० वर्ष; ५४″/वर्ष') },
  ]

  const R = (a: number, b: number) => ratio(a / b, lang)
  const items: [string, number][] = [
    [tx('Kali Yuga', 'कलियुग'), KALI], [tx('Dvapara Yuga', 'द्वापरयुग'), DVAPARA], [tx('Treta Yuga', 'त्रेतायुग'), TRETA], [tx('Satya Yuga', 'सत्ययुग'), SATYA],
    [tx('Mahayuga', 'महायुग'), MAHAYUGA], [tx('Brahma’s day (Kalpa)', 'ब्रह्माको दिन (कल्प)'), KALPA], [tx('Age of the universe', 'ब्रह्माण्डको उमेर'), UNIVERSE],
    [tx('Brahma’s life', 'ब्रह्माको आयु'), BRAHMA_LIFE],
  ]
  const ratios: Row[] = items.map(([nm, v]) => ({ step: nm, work: `${R(v, PRECESSION)} ${tx('precession', 'प्रिसेसन')}`, result: `${R(v, KALI)} ${tx('Kali', 'कलि')}` }))

  const TABS: { label: string; rows: Row[]; head: [string, string, string] }[] = [
    { label: tx('Building the units', 'एकाइहरू बनाउने'), rows: units, head: [tx('Unit', 'एकाइ'), tx('Working', 'हिसाब'), tx('Human years', 'मानव वर्ष')] },
    { label: tx('Where we stand', 'हामी कहाँ छौँ'), rows: where, head: [tx('Step', 'चरण'), tx('Working', 'हिसाब'), tx('Years', 'वर्ष')] },
    { label: tx('Precession', 'प्रिसेसन'), rows: prec, head: [tx('Arc', 'चाप'), tx('Working', 'हिसाब'), tx('Years', 'वर्ष')] },
    { label: tx('Ratios', 'अनुपात'), rows: ratios, head: [tx('Span', 'अवधि'), tx('÷ precession (25,772)', '÷ प्रिसेसन (२५,७७२)'), tx('÷ Kali (432,000)', '÷ कलि (४,३२,०००)')] },
  ]
  const T = TABS[tab]

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-1.5" role="tablist">
        {TABS.map((tb, i) => (
          <button key={i} type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
            className={cn('rounded-full border px-3 py-1 text-xs', tab === i ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/50')}>
            {tb.label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="w-8 py-1.5 font-medium">#</th>
              <th className="py-1.5 pr-3 font-medium">{T.head[0]}</th>
              <th className="py-1.5 pr-3 font-medium">{T.head[1]}</th>
              <th className="py-1.5 text-right font-medium">{T.head[2]}</th>
            </tr>
          </thead>
          <tbody>
            {T.rows.map((r, i) => (
              <tr key={i} className={cn('border-b border-border/60 align-top', r.strong && 'bg-primary/5')}>
                <td className="py-1.5 text-xs text-muted-foreground tabular-nums">{digits(i + 1, lang)}</td>
                <td className={cn('py-1.5 pr-3', r.strong && 'font-semibold')}>{r.step}</td>
                <td className="py-1.5 pr-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  {r.work}
                  {r.flag && <span className="ml-1.5 inline-block rounded bg-amber-500/15 px-1.5 py-px font-sans text-[10px] font-semibold text-amber-700 dark:text-amber-400">{r.flag}</span>}
                </td>
                <td className={cn('py-1.5 text-right font-mono text-xs tabular-nums', r.strong && 'font-bold text-foreground')}>{r.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {tab === 1
          ? t(`Assumes: the Surya Siddhanta / Puranic Yuga lengths, a sandhi before the first Manu, and Kali beginning in 3102 BCE (Kali years in ${THIS_YEAR} = 3101 + ${THIS_YEAR}).`,
            `मान्यता: सूर्य सिद्धान्त / पुराणका युग-लम्बाइ, पहिलो मनुअघि एक सन्धि, र कलि ई.पू. ३१०२ मा सुरु (ई. ${digits(THIS_YEAR, 'ne')} मा कलि वर्ष = ३१०१ + ${digits(THIS_YEAR, 'ne')})।`)
          : tab === 3
            ? t('Ratios are plain divisions. Note how none of them comes out as a whole number: the Yugas are not built from the precession cycle.',
              'अनुपात सामान्य भाग मात्र हुन्। ध्यान दिनुहोस्, कुनै पनि पूर्णाङ्क आउँदैन: युगहरू प्रिसेसन-चक्रबाट बनेका होइनन्।')
            : t('Every number above follows from the line before it; nothing is rounded except the precession rate, which is measured.',
              'माथिका सबै अङ्क अघिल्लो पङ्क्तिबाट निस्कन्छन्; नापिएको प्रिसेसन-दरबाहेक केही पनि राउन्ड गरिएको छैन।')}
      </p>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. Three clocks on one log scale
// ═══════════════════════════════════════════════════════════════════════════

type Kind = 'obs' | 'scr' | 'int'
type Item = { label: Bi; v: number; kind: Kind; key?: string }
const KIND_COLOR: Record<Kind, string> = { obs: OBS, scr: SCR, int: INT }

const MODES: { id: 'long' | 'ago' | 'ahead'; label: Bi; items: Item[] }[] = [
  { id: 'long', label: { en: 'How long', ne: 'कति लामो' }, items: [
    { label: { en: 'Yukteswar’s Kali Yuga', ne: 'युक्तेश्वरको कलियुग' }, v: 1200, kind: 'int' },
    { label: { en: 'Yukteswar’s full cycle', ne: 'युक्तेश्वरको पूरा चक्र' }, v: 24000, kind: 'int' },
    { label: { en: 'Precession cycle', ne: 'प्रिसेसन चक्र' }, v: PRECESSION, kind: 'obs', key: 'prec' },
    { label: { en: 'Homo sapiens so far', ne: 'होमो सेपियन्स अहिलेसम्म' }, v: 300e3, kind: 'obs' },
    { label: { en: 'Kali Yuga', ne: 'कलियुग' }, v: KALI, kind: 'scr', key: 'kali' },
    { label: { en: 'Dvapara Yuga', ne: 'द्वापरयुग' }, v: DVAPARA, kind: 'scr' },
    { label: { en: 'Treta Yuga', ne: 'त्रेतायुग' }, v: TRETA, kind: 'scr' },
    { label: { en: 'Satya Yuga', ne: 'सत्ययुग' }, v: SATYA, kind: 'scr' },
    { label: { en: 'Mahayuga', ne: 'महायुग' }, v: MAHAYUGA, kind: 'scr' },
    { label: { en: 'Manvantara', ne: 'मन्वन्तर' }, v: MANVANTARA, kind: 'scr' },
    { label: { en: 'Brahma’s day (Kalpa)', ne: 'ब्रह्माको दिन (कल्प)' }, v: KALPA, kind: 'scr', key: 'kalpa' },
    { label: { en: 'Age of the Earth', ne: 'पृथ्वीको उमेर' }, v: EARTH_AGE, kind: 'obs' },
    { label: { en: 'Brahma’s day + night', ne: 'ब्रह्माको दिन + रात' }, v: BRAHMA_DAY_NIGHT, kind: 'scr' },
    { label: { en: 'The Sun’s life', ne: 'सूर्यको आयु' }, v: 10e9, kind: 'obs' },
    { label: { en: 'Age of the universe', ne: 'ब्रह्माण्डको उमेर' }, v: UNIVERSE, kind: 'obs', key: 'uni' },
    { label: { en: 'Brahma year', ne: 'ब्रह्म-वर्ष' }, v: BRAHMA_YEAR, kind: 'scr' },
    { label: { en: 'Brahma’s life', ne: 'ब्रह्माको आयु' }, v: BRAHMA_LIFE, kind: 'scr' },
  ] },
  { id: 'ago', label: { en: 'How long ago it began', ne: 'कति अघि सुरु भयो' }, items: [
    { label: { en: 'Yukteswar: Dvapara (1699)', ne: 'युक्तेश्वर: द्वापर (१६९९)' }, v: THIS_YEAR - 1699, kind: 'int' },
    { label: { en: 'Yukteswar: low point (499)', ne: 'युक्तेश्वर: न्यूनबिन्दु (४९९)' }, v: THIS_YEAR - 499, kind: 'int' },
    { label: { en: 'Kali Yuga began', ne: 'कलियुग सुरु' }, v: KALI_ELAPSED, kind: 'scr' },
    { label: { en: 'Writing invented', ne: 'लेखन सुरु' }, v: 5200, kind: 'obs' },
    { label: { en: 'Farming begins', ne: 'खेती सुरु' }, v: 12000, kind: 'obs' },
    { label: { en: 'Homo sapiens appears', ne: 'होमो सेपियन्स देखा पर्छ' }, v: 300e3, kind: 'obs' },
    { label: { en: 'This Mahayuga began', ne: 'यो महायुग सुरु' }, v: MAHAYUGA_ELAPSED, kind: 'scr' },
    { label: { en: 'Dinosaurs end', ne: 'डाइनोसरको अन्त्य' }, v: 66e6, kind: 'obs' },
    { label: { en: 'This Manvantara began', ne: 'यो मन्वन्तर सुरु' }, v: MANU_ELAPSED, kind: 'scr' },
    { label: { en: 'This Kalpa began', ne: 'यो कल्प सुरु' }, v: KALPA_ELAPSED, kind: 'scr' },
    { label: { en: 'First clear life', ne: 'जीवनको पहिलो स्पष्ट प्रमाण' }, v: 3.5e9, kind: 'obs' },
    { label: { en: 'Earth forms', ne: 'पृथ्वी बन्छ' }, v: EARTH_AGE, kind: 'obs' },
    { label: { en: 'Solar System forms', ne: 'सौर्यमण्डल बन्छ' }, v: 4.567e9, kind: 'obs' },
    { label: { en: 'Big Bang', ne: 'महाविस्फोट' }, v: UNIVERSE, kind: 'obs' },
    { label: { en: 'Brahma’s life began', ne: 'ब्रह्माको आयु सुरु' }, v: BRAHMA_ELAPSED, kind: 'scr' },
  ] },
  { id: 'ahead', label: { en: 'How long until it ends', ne: 'अन्त्य हुन कति बाँकी' }, items: [
    { label: { en: 'Yukteswar: Treta begins (4099)', ne: 'युक्तेश्वर: त्रेता सुरु (४०९९)' }, v: 4099 - THIS_YEAR, kind: 'int' },
    { label: { en: 'Vega near the pole', ne: 'अभिजित् (भेगा) ध्रुवनजिक' }, v: 12000, kind: 'obs' },
    { label: { en: 'Kali Yuga ends', ne: 'कलियुग सकिन्छ' }, v: KALI - KALI_ELAPSED, kind: 'scr' },
    { label: { en: 'This Manvantara ends', ne: 'यो मन्वन्तर सकिन्छ' }, v: MANVANTARA - MANU_ELAPSED, kind: 'scr' },
    { label: { en: 'Oceans boil away (est.)', ne: 'महासागर सुक्छन् (अनुमान)' }, v: 1e9, kind: 'obs' },
    { label: { en: 'This Kalpa ends', ne: 'यो कल्प सकिन्छ' }, v: KALPA_REMAINING, kind: 'scr' },
    { label: { en: 'Sun becomes a red giant', ne: 'सूर्य रातो दानव बन्छ' }, v: 5e9, kind: 'obs' },
    { label: { en: 'Brahma’s life ends', ne: 'ब्रह्माको आयु सकिन्छ' }, v: BRAHMA_LIFE - BRAHMA_ELAPSED, kind: 'scr' },
  ] },
]

const REFS: { key: string; label: Bi; v: number }[] = [
  { key: 'prec', label: { en: 'precession', ne: 'प्रिसेसन' }, v: PRECESSION },
  { key: 'kali', label: { en: 'Kali Yuga', ne: 'कलियुग' }, v: KALI },
  { key: 'kalpa', label: { en: 'Brahma’s day', ne: 'ब्रह्माको दिन' }, v: KALPA },
  { key: 'uni', label: { en: 'the universe', ne: 'ब्रह्माण्ड' }, v: UNIVERSE },
]

const LOG_LO = 2, LOG_HI = 15
const logX = (v: number) => ((Math.log10(v) - LOG_LO) / (LOG_HI - LOG_LO)) * 100

const TICK_LABELS: { p: number; en: string; ne: string }[] = [
  { p: 2, en: '100', ne: '१००' }, { p: 3, en: '1,000', ne: '१ हजार' }, { p: 6, en: '1 million', ne: '१० लाख' },
  { p: 9, en: '1 billion', ne: '१ अर्ब' }, { p: 12, en: '1 trillion', ne: '१० खर्ब' }, { p: 15, en: '1,000 trillion', ne: '१ पद्म' },
]

export function TimeScales() {
  const { lang } = useLang()
  const t = useT()
  const [mode, setMode] = useState(0)
  const [ref, setRef] = useState('kali')
  const [hover, setHover] = useState<number | null>(null)
  const M = MODES[mode]
  const items = [...M.items].sort((a, b) => a.v - b.v)
  const refItem = REFS.find(r => r.key === ref)!
  const showRatio = M.id === 'long'

  const grid = (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {Array.from({ length: LOG_HI - LOG_LO + 1 }, (_, i) => (
        <span key={i} className="absolute inset-y-0 w-px" style={{ left: `${(i / (LOG_HI - LOG_LO)) * 100}%`, background: (i + LOG_LO) % 3 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)' }} />
      ))}
    </div>
  )

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        {MODES.map((m, i) => (
          <button key={m.id} type="button" onClick={() => setMode(i)} aria-pressed={mode === i}
            className={cn('rounded-full border px-3 py-1 text-xs', mode === i ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/50')}>
            {m.label[lang]}
          </button>
        ))}
      </div>
      {showRatio && (
        <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <span>{t('Compare with:', 'तुलना गर्नुहोस्:')}</span>
          {REFS.map(r => (
            <button key={r.key} type="button" onClick={() => setRef(r.key)} aria-pressed={ref === r.key}
              className={cn('rounded-md border px-2 py-0.5', ref === r.key ? 'border-primary text-primary' : 'border-border hover:border-primary/50')}>
              {r.label[lang]}
            </button>
          ))}
        </div>
      )}

      <div className="rounded-xl p-3 text-white sm:p-4" style={{ background: SKY }}>
        <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/80">
          {([['obs', t('Measured (science)', 'नापिएको (विज्ञान)')], ['scr', t('Stated in scripture (Puranas, Surya Siddhanta)', 'शास्त्रमा भनिएको (पुराण, सूर्य सिद्धान्त)')], ['int', t('Later interpretation (Sri Yukteswar)', 'पछिको व्याख्या (श्री युक्तेश्वर)')]] as [Kind, string][]).map(([k, l]) => (
            <span key={k} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full ring-2 ring-[#0f1024]" style={{ background: KIND_COLOR[k] }} />{l}</span>
          ))}
        </div>
        {/* axis */}
        <div className={cn('grid items-end gap-x-2', showRatio ? 'grid-cols-[minmax(0,9.5rem)_1fr_4.5rem] sm:grid-cols-[minmax(0,16rem)_1fr_5.5rem]' : 'grid-cols-[minmax(0,9.5rem)_1fr] sm:grid-cols-[minmax(0,16rem)_1fr]')}>
          <span className="text-[10px] text-white/50">{t('years (each line ×10)', 'वर्ष (हरेक रेखा ×१०)')}</span>
          <div className="relative h-5">
            {TICK_LABELS.map(tk => (
              <span key={tk.p} className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap text-[9px] text-white/60 sm:text-[10px]"
                style={{ left: `${((tk.p - LOG_LO) / (LOG_HI - LOG_LO)) * 100}%`, transform: `translateX(${tk.p === LOG_LO ? '0' : tk.p === LOG_HI ? '-100%' : '-50%'})` }}>
                {tk[lang]}
              </span>
            ))}
          </div>
          {showRatio && <span className="text-right text-[10px] text-white/50">÷ {refItem.label[lang]}</span>}
        </div>
        <ul className="mt-1">
          {items.map((it, i) => {
            const on = hover === i
            return (
              <li key={it.label.en} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                className={cn('grid items-center gap-x-2 rounded py-[3px]', on && 'bg-white/5', showRatio ? 'grid-cols-[minmax(0,9.5rem)_1fr_4.5rem] sm:grid-cols-[minmax(0,16rem)_1fr_5.5rem]' : 'grid-cols-[minmax(0,9.5rem)_1fr] sm:grid-cols-[minmax(0,16rem)_1fr]')}
                title={`${it.label[lang]}: ${fmt(it.v, lang)} ${t('years', 'वर्ष')}`}>
                <span className="truncate text-[11px] leading-tight sm:text-xs">
                  {it.label[lang]} <span className="text-white/50 tabular-nums">· {big(it.v, lang)}</span>
                </span>
                <div className="relative h-4">
                  {grid}
                  <span className="absolute top-1/2 h-px bg-white/15" style={{ left: 0, width: `${logX(it.v)}%` }} />
                  <span className={cn('absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#0f1024] transition-all', on ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5')}
                    style={{ left: `${logX(it.v)}%`, background: KIND_COLOR[it.kind] }} />
                </div>
                {showRatio && <span className="text-right font-mono text-[10px] tabular-nums text-white/80 sm:text-[11px]">{ratio(it.v / refItem.v, lang)}</span>}
              </li>
            )
          })}
        </ul>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">
        {hover != null
          ? `${items[hover].label[lang]}: ${fmt(items[hover].v, lang)} ${t('years', 'वर्ष')}${showRatio ? ` = ${ratio(items[hover].v / refItem.v, lang)} ${refItem.label[lang]}` : ''}`
          : t('Each step to the right is ten times longer. Hover or tap a row for the exact number.', 'दायाँतिरको हरेक खुड्किलो दस गुणा लामो हो। ठ्याक्कै अङ्कका लागि पङ्क्तिमा कर्सर राख्नुहोस् वा थिच्नुहोस्।')}
      </p>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 6. Sri Yukteswar's 24,000-year cycle, beside the Puranic Mahayuga
// ═══════════════════════════════════════════════════════════════════════════

const Y_SEGS: { name: Bi; len: number; shade: number; up: boolean }[] = [
  { name: { en: 'Satya', ne: 'सत्य' }, len: 4800, shade: 4, up: false },
  { name: { en: 'Treta', ne: 'त्रेता' }, len: 3600, shade: 3, up: false },
  { name: { en: 'Dvapara', ne: 'द्वापर' }, len: 2400, shade: 2, up: false },
  { name: { en: 'Kali', ne: 'कलि' }, len: 1200, shade: 1, up: false },
  { name: { en: 'Kali', ne: 'कलि' }, len: 1200, shade: 1, up: true },
  { name: { en: 'Dvapara', ne: 'द्वापर' }, len: 2400, shade: 2, up: true },
  { name: { en: 'Treta', ne: 'त्रेता' }, len: 3600, shade: 3, up: true },
  { name: { en: 'Satya', ne: 'सत्य' }, len: 4800, shade: 4, up: true },
]
// One hue, light to dark: brighter ages are lighter.
const SHADE = ['', '#5a3a12', '#8a5a1c', '#c08330', '#ecc06a']
const Y_START = 499 - 12000 // the descending arc starts 11,501 BCE

function Stack({ title, sub, children }: { title: ReactNode; sub: ReactNode; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="text-sm font-semibold text-white">{title}</span>
        <span className="text-[11px] text-white/60">{sub}</span>
      </div>
      {children}
    </div>
  )
}

export function YukteswarCycle() {
  const { lang } = useLang()
  const t = useT()
  const nowFrac = (THIS_YEAR - Y_START) / 24000
  const mahayugaParts: [Bi, number, number][] = [
    [{ en: 'Satya', ne: 'सत्य' }, SATYA, 4], [{ en: 'Treta', ne: 'त्रेता' }, TRETA, 3], [{ en: 'Dvapara', ne: 'द्वापर' }, DVAPARA, 2], [{ en: 'Kali', ne: 'कलि' }, KALI, 1],
  ]
  return (
    <div className="space-y-5 rounded-xl p-4" style={{ background: SKY }}>
      <Stack title={t('Sri Yukteswar (1894): one cycle of 24,000 years', 'श्री युक्तेश्वर (१८९४): २४,००० वर्षको एक चक्र')}
        sub={<span style={{ color: INT }}>{t('interpretation', 'व्याख्या')}</span>}>
        <div className="relative pt-5">
          <span className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold" style={{ left: `${nowFrac * 100}%`, color: GOLD }}>▼ {era(THIS_YEAR, lang)}</span>
          <div className="flex h-8 gap-px overflow-hidden rounded-md">
            {Y_SEGS.map((s, i) => (
              <div key={i} className="flex items-center justify-center" style={{ flexGrow: s.len, flexBasis: 0, background: SHADE[s.shade] }}>
                <span className={cn('truncate px-0.5 text-[10px] font-semibold', s.shade >= 3 ? 'text-[#0f1024]' : 'text-white/90')}>{s.name[lang]}</span>
              </div>
            ))}
          </div>
          <span className="absolute bottom-0 top-5 w-0.5" style={{ left: `${nowFrac * 100}%`, background: GOLD }} />
        </div>
        <div className="relative mt-1 h-8 text-[10px] text-white/60">
          <span className="absolute left-0">{era(Y_START, lang)}<br />{t('↓ descending arc', '↓ अवरोही चाप')}</span>
          <span className="absolute left-1/2 -translate-x-1/2 text-center">{era(499, lang)}<br />{t('lowest point', 'सबैभन्दा तल')}</span>
          <span className="absolute right-0 text-right">{era(12499, lang)}<br />{t('ascending arc ↑', 'आरोही चाप ↑')}</span>
        </div>
        <p className="mt-1 text-xs text-white/70">
          {t(`Ages of 4,800 + 3,600 + 2,400 + 1,200 years (each including its sandhis), first falling, then rising. By this reading ascending Dvapara began in 1699 CE, so ${THIS_YEAR} is about ${THIS_YEAR - 1699} years into it.`,
            `४,८०० + ३,६०० + २,४०० + १,२०० वर्षका युग (सन्धिसहित), पहिले ओर्लँदै, अनि उक्लँदै। यस व्याख्याअनुसार आरोही द्वापर ई. १६९९ मा सुरु भयो, त्यसैले ई. ${digits(THIS_YEAR, 'ne')} त्यसको करिब ${digits(THIS_YEAR - 1699, 'ne')} वर्ष भित्र छ।`)}
        </p>
      </Stack>

      <Stack title={t('Puranas and Surya Siddhanta: one Mahayuga of 4,320,000 years', 'पुराण र सूर्य सिद्धान्त: ४३,२०,००० वर्षको एक महायुग')}
        sub={<span style={{ color: SCR }}>{t('scripture', 'शास्त्र')}</span>}>
        <div className="flex h-8 gap-px overflow-hidden rounded-md">
          {mahayugaParts.map(([nm, len, sh], i) => (
            <div key={i} className="relative flex items-center justify-center" style={{ flexGrow: len, flexBasis: 0, background: SHADE[sh] }}>
              <span className={cn('truncate px-0.5 text-[10px] font-semibold', sh >= 3 ? 'text-[#0f1024]' : 'text-white/90')}>{nm[lang]} · {big(len, lang)}</span>
              {i === 0 && <span className="absolute inset-y-0 left-0 border-r-2 border-dashed" style={{ width: `${(24000 / SATYA) * 100}%`, borderColor: INT, background: 'rgba(154,114,224,0.45)' }} />}
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-white/70">
          <span className="mr-1 inline-block h-2.5 w-2.5 align-middle" style={{ background: INT }} />
          {t('The purple sliver at the far left is the whole 24,000-year cycle drawn to the same scale: it fits 180 times into one Mahayuga. Kali alone (432,000) is 18 of Yukteswar’s full cycles.',
            'सबैभन्दा बायाँको सानो बैजनी धर्को उही मापमा कोरिएको पूरा २४,००० वर्षको चक्र हो: यो एक महायुगमा १८० पटक अटाउँछ। कलि मात्रै (४,३२,०००) युक्तेश्वरका १८ पूरा चक्र बराबर हो।')}
        </p>
      </Stack>
    </div>
  )
}
