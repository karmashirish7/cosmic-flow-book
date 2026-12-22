import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { GRAHAS, swatchOf, type GrahaId } from '@/course/data/grahas'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

type Bi = { en: string; ne: string }

const GUNA: Record<GrahaId, 'sattva' | 'rajas' | 'tamas'> = {
  su: 'sattva', mo: 'sattva', ju: 'sattva', me: 'rajas', ve: 'rajas', ma: 'tamas', sa: 'tamas', ra: 'tamas', ke: 'tamas',
}
const GUNA_LABEL: Record<string, Bi> = {
  sattva: { en: 'Sattva: clarity and calm', ne: 'सत्त्व: स्पष्टता र शान्ति' },
  rajas: { en: 'Rajas: desire and activity', ne: 'रजस्: इच्छा र क्रियाशीलता' },
  tamas: { en: 'Tamas: heaviness, attachment, inertia', ne: 'तमस्: भारीपन, मोह, जडता' },
}

// The grahas as the senses of the cosmos: each one "takes in" a part of life for us.
const SENSE: Record<GrahaId, Bi> = {
  su: { en: 'Like the eyes. As the eyes show us the world, the Sun shows who we are: the strength and identity of the soul.', ne: 'आँखा जस्तै। आँखाले संसार देखाए जस्तै, सूर्यले हामी को हौं भनेर देखाउँछ: आत्माको बल र पहिचान।' },
  mo: { en: 'Like the skin. The skin feels every touch; the Moon feels every mood. It is the mind that receives.', ne: 'छाला जस्तै। छालाले हरेक स्पर्श महसुस गर्छ; चन्द्रमाले हरेक भावना। यो ग्रहण गर्ने मन हो।' },
  ma: { en: 'Like the muscles. Mars is the power to act: physical strength, courage, and the drive to push through.', ne: 'मांसपेशी जस्तै। मंगल काम गर्ने शक्ति हो: शारीरिक बल, साहस र अघि बढ्ने जोश।' },
  me: { en: 'Like the tongue. The tongue speaks and tastes; Mercury gives speech, reasoning and the ability to tell things apart.', ne: 'जिब्रो जस्तै। जिब्रोले बोल्छ र स्वाद छुट्याउँछ; बुधले वाणी, तर्क र छुट्याउने क्षमता दिन्छ।' },
  ju: { en: 'Like the ears. We learn by listening; Jupiter is the ability to receive wisdom, good counsel and dharma.', ne: 'कान जस्तै। हामी सुनेर सिक्छौं; बृहस्पति ज्ञान, असल सल्लाह र धर्म ग्रहण गर्ने क्षमता हो।' },
  ve: { en: 'Like the nose. The nose is drawn to fragrance; Venus is attraction itself: love, beauty, pleasure and comfort.', ne: 'नाक जस्तै। नाक सुगन्धतर्फ तानिन्छ; शुक्र आकर्षण नै हो: प्रेम, सौन्दर्य, भोग र सुविधा।' },
  sa: { en: 'The deep sense that feels hardship. Saturn makes us taste life’s bitter truths, and through them teaches patience, discipline and detachment.', ne: 'दुःख महसुस गर्ने गहिरो चेतना। शनिले जीवनको तीतो सत्य चखाउँछ, र त्यसैबाट धैर्य, अनुशासन र वैराग्य सिकाउँछ।' },
  ra: { en: 'The senses turned up too loud. Rahu is a head without a body: sharp intellect and endless desire, chasing the world through the senses. Used wisely it builds; unchecked it brings restlessness and illusion.', ne: 'अति चर्को बनाइएका इन्द्रिय। राहु शरीर बिनाको टाउको हो: तीक्ष्ण बुद्धि र नसकिने इच्छा, इन्द्रियमार्फत संसार पछ्याउने। बुद्धिमानीसाथ चलाए निर्माण गर्छ; नियन्त्रण नभए बेचैनी र भ्रम ल्याउँछ।' },
  ke: { en: 'The sixth sense. Ketu is a body without a head: it works beyond logic, sharpening intuition. It brings back unfinished business from past lives and pushes us to see through the material world.', ne: 'छैटौं इन्द्रिय। केतु टाउको बिनाको शरीर हो: तर्कभन्दा पर काम गर्छ र अन्तर्ज्ञान तीक्ष्ण बनाउँछ। पूर्वजन्मका अधुरा काम फर्काएर ल्याउँछ र भौतिक संसारको सत्य हेर्न बाध्य बनाउँछ।' },
}

/** The nine grahas: tap one to see its sense, guna and what it signifies. */
export function GrahaSenses() {
  const { lang } = useLang()
  const t = useT()
  const [sel, setSel] = useState<GrahaId>('su')
  const g = GRAHAS.find(x => x.id === sel)!

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="grid grid-cols-3 gap-2">
        {GRAHAS.map(x => (
          <button
            key={x.id}
            onClick={() => setSel(x.id)}
            aria-pressed={x.id === sel}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all',
              x.id === sel ? 'border-primary bg-secondary shadow-sm' : 'border-border hover:border-primary/40',
            )}
          >
            <motion.span
              className="block h-8 w-8 rounded-full ring-1 ring-black/15"
              style={{ background: swatchOf(x), boxShadow: x.id === sel ? `0 0 18px ${x.color}` : 'none' }}
              animate={{ scale: x.id === sel ? 1.15 : 1 }}
            />
            <span className="text-xs font-medium leading-tight">{x.name[lang].split(' (')[0]}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={sel + lang}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl bg-secondary/50 p-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-5 w-5 rounded-full ring-1 ring-black/15" style={{ background: swatchOf(g) }} />
            <h3 className="font-serif text-xl font-semibold">{g.name[lang]}</h3>
          </div>
          <p className="mt-3 text-foreground/90">{SENSE[sel][lang]}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div><dt className="inline font-semibold">{t('Guna', 'गुण')}: </dt><dd className="inline text-muted-foreground">{GUNA_LABEL[GUNA[sel]][lang]}</dd></div>
            <div><dt className="inline font-semibold">{t('Signifies', 'कारक')}: </dt><dd className="inline text-muted-foreground">{g.signifies[lang]}</dd></div>
          </dl>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const STATIONS: { id: GrahaId; strong: Bi; weak: Bi; freq: number }[] = [
  {
    id: 'sa', freq: 2,
    strong: { en: 'Patience, steady effort, maturity. Slow results that last.', ne: 'धैर्य, निरन्तर मेहनत, परिपक्वता। ढिलो तर टिकाउ नतिजा।' },
    weak: { en: 'Stress, delays, a feeling of being weighed down.', ne: 'तनाव, ढिलासुस्ती, बोझ बोकेको अनुभूति।' },
  },
  {
    id: 'ma', freq: 4,
    strong: { en: 'Courage, energy, the drive to protect and build.', ne: 'साहस, ऊर्जा, रक्षा र निर्माण गर्ने जोश।' },
    weak: { en: 'Anger, haste, quarrels and careless injuries.', ne: 'रिस, हतार, झगडा र लापरवाहीले लाग्ने चोट।' },
  },
  {
    id: 'ju', freq: 3,
    strong: { en: 'Good judgement, optimism, wise guidance.', ne: 'असल विवेक, आशावाद, बुद्धिमानी मार्गदर्शन।' },
    weak: { en: 'Over-confidence, poor advice, waste.', ne: 'अति आत्मविश्वास, गलत सल्लाह, फजुल खर्च।' },
  },
]

function wavePath(freq: number, strength: number, phase: number) {
  let d = 'M0 60'
  for (let x = 0; x <= 400; x += 4) {
    const clean = Math.sin((x / 400) * Math.PI * 2 * freq + phase) * 32
    // Deterministic "static" that grows as the receiver gets weaker.
    const noise = (Math.sin(x * 12.9898 + phase * 7.1) * 43758.5453) % 1
    const y = 60 + clean * (0.35 + strength * 0.65) + noise * 34 * (1 - strength)
    d += ` L${x} ${y.toFixed(1)}`
  }
  return d
}

/**
 * Interactive: the grahas as radio stations, the birth chart as the receiver.
 * Same broadcast, different sound depending on how strong the receiver is.
 */
export function RadioReceiver() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [station, setStation] = useState(0)
  const [strength, setStrength] = useState(0.8)
  const [phase, setPhase] = useState(0)
  const s = STATIONS[station]
  const g = GRAHAS.find(x => x.id === s.id)!

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setPhase(p => p + 0.15), 50)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">{t('Station:', 'स्टेशन:')}</span>
        {STATIONS.map((st, i) => {
          const gg = GRAHAS.find(x => x.id === st.id)!
          return (
            <button key={st.id} onClick={() => setStation(i)} aria-pressed={i === station}
              className={cn('flex items-center gap-2 rounded-full border px-3 py-1 text-sm',
                i === station ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/50')}>
              <span className="h-3 w-3 rounded-full ring-1 ring-black/15" style={{ background: swatchOf(gg) }} />
              {gg.name[lang].split(' (')[0]}
            </button>
          )
        })}
      </div>

      <div className="mt-4 rounded-xl bg-[#0f1024] p-4">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>{t('Broadcast', 'प्रसारण')}: {g.name[lang].split(' (')[0]}</span>
          <span>{t('What you hear', 'तपाईंले सुन्ने')}</span>
        </div>
        <svg viewBox="0 0 400 120" className="mt-2 w-full" aria-hidden>
          <path d={wavePath(s.freq, strength, phase)} fill="none" stroke={g.color} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>

      <label className="mt-4 block">
        <span className="flex justify-between text-sm">
          <span>{t('Receiver (strength of your Lagna and Moon)', 'रिसिभर (तपाईंको लग्न र चन्द्रमाको बल)')}</span>
          <span className="font-medium text-primary">{strength > 0.6 ? t('Strong', 'बलियो') : strength > 0.35 ? t('Average', 'मध्यम') : t('Weak', 'कमजोर')}</span>
        </span>
        <input type="range" min={0} max={1} step={0.01} value={strength} onChange={e => setStrength(Number(e.target.value))}
          className="mt-2 w-full accent-[hsl(var(--primary))]" />
      </label>

      <AnimatePresence mode="wait">
        <motion.p
          key={`${station}${strength > 0.5}${lang}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="mt-3 rounded-lg bg-secondary/60 p-3 text-sm"
        >
          {strength > 0.5 ? s.strong[lang] : s.weak[lang]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
