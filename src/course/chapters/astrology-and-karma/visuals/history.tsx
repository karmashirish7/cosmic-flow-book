import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

interface Era {
  when: { en: string; ne: string }
  title: { en: string; ne: string }
  body: { en: string; ne: string }
}

// Dates for the oldest periods are traditional or approximate.
const ERAS: Era[] = [
  {
    when: { en: 'Vedic age', ne: 'वैदिक काल' },
    title: { en: 'The sky in the Vedas', ne: 'वेदमा आकाश' },
    body: {
      en: 'The Rigveda praises the Sun, the Moon and the stars. The Yajurveda ties yajnas to the right moment, and lists the nakshatras. The Atharvaveda speaks of eclipses and the influence of the grahas. Watching the sky was part of daily religious life.',
      ne: 'ऋग्वेदमा सूर्य, चन्द्रमा र ताराहरूको स्तुति छ। यजुर्वेदले यज्ञलाई सही समयसँग जोड्छ र नक्षत्रहरूको सूची दिन्छ। अथर्ववेदमा ग्रहण र ग्रहहरूको प्रभावको चर्चा छ। आकाश हेर्नु दैनिक धार्मिक जीवनकै अंग थियो।',
    },
  },
  {
    when: { en: 'Vedanga', ne: 'वेदाङ्ग' },
    title: { en: 'The eye of the Veda', ne: 'वेदको आँखा' },
    body: {
      en: 'The Veda has six limbs (Vedangas): Shiksha, Kalpa, Vyakarana, Nirukta, Chhanda and Jyotish. Jyotish is called the eye of the Veda, because without it you cannot see the right time for anything. Lagadha’s Vedanga Jyotisha is the oldest surviving text on it.',
      ne: 'वेदका छ अङ्ग (वेदाङ्ग) छन्: शिक्षा, कल्प, व्याकरण, निरुक्त, छन्द र ज्योतिष। ज्योतिषलाई वेदको आँखा भनिन्छ, किनभने यस बिना कुनै पनि कामको सही समय देख्न सकिँदैन। लगधको वेदाङ्ग ज्योतिष यस विषयको सबैभन्दा पुरानो उपलब्ध ग्रन्थ हो।',
    },
  },
  {
    when: { en: 'The rishis', ne: 'ऋषिहरू' },
    title: { en: 'Parashara and the eighteen acharyas', ne: 'पराशर र अठार आचार्य' },
    body: {
      en: 'Tradition names eighteen founding teachers, among them Surya, Vasishtha, Atri, Narada, Garga, Kashyapa, Bhrigu and Parashara. Maharishi Parashara’s Brihat Parashara Hora Shastra became the foundation of chart reading. Jaimini gave a second, parallel system.',
      ne: 'परम्पराले अठार मूल आचार्यको नाम लिन्छ, जसमा सूर्य, वशिष्ठ, अत्रि, नारद, गर्ग, कश्यप, भृगु र पराशर पर्छन्। महर्षि पराशरको बृहत् पराशर होरा शास्त्र कुण्डली हेर्ने मूल आधार बन्यो। जैमिनीले अर्को समानान्तर पद्धति दिनुभयो।',
    },
  },
  {
    when: { en: '499 CE', ne: 'सन् ४९९' },
    title: { en: 'Aryabhata', ne: 'आर्यभट्ट' },
    body: {
      en: 'In the Aryabhatiya, Aryabhata taught that the Earth spins on its axis, explained eclipses as shadows of the Earth and Moon, and gave methods to calculate planetary positions. Astronomy became exact mathematics.',
      ne: 'आर्यभटीयमा आर्यभट्टले पृथ्वी आफ्नो अक्षमा घुम्छ भन्नुभयो, ग्रहणलाई पृथ्वी र चन्द्रमाको छाया भनेर व्याख्या गर्नुभयो, र ग्रहको स्थिति निकाल्ने विधि दिनुभयो। खगोल शास्त्र ठ्याक्कै गणित बन्यो।',
    },
  },
  {
    when: { en: '6th century CE', ne: 'छैटौं शताब्दी' },
    title: { en: 'Varahamihira', ne: 'वराहमिहिर' },
    body: {
      en: 'Working in Ujjain, Varahamihira wrote on all three branches: the Pancha Siddhantika (astronomy), the Brihat Samhita (the world, weather and omens) and the Brihat Jataka (birth charts). His books are still studied today.',
      ne: 'उज्जैनमा बस्नुभएका वराहमिहिरले तीनै शाखामा लेख्नुभयो: पञ्चसिद्धान्तिका (खगोल), बृहत् संहिता (संसार, मौसम र शकुन) र बृहत् जातक (जन्मकुण्डली)। उहाँका ग्रन्थ आज पनि पढाइन्छन्।',
    },
  },
  {
    when: { en: '12th century CE', ne: 'बाह्रौं शताब्दी' },
    title: { en: 'Bhaskaracharya and the classics', ne: 'भास्कराचार्य र शास्त्रीय ग्रन्थ' },
    body: {
      en: 'Bhaskaracharya’s Siddhanta Shiromani refined the mathematics of the planets. Over the following centuries came the great reading manuals: Saravali, Jataka Parijata, Phaladeepika and others, which teachers still use.',
      ne: 'भास्कराचार्यको सिद्धान्त शिरोमणिले ग्रहगणितलाई अझ परिष्कृत बनायो। त्यसपछिका शताब्दीहरूमा सारावली, जातक पारिजात, फलदीपिका जस्ता फलित ग्रन्थ लेखिए, जुन गुरुहरूले आज पनि प्रयोग गर्छन्।',
    },
  },
  {
    when: { en: 'Nepal today', ne: 'आजको नेपाल' },
    title: { en: 'A living tradition', ne: 'जीवित परम्परा' },
    body: {
      en: 'In Nepal, Jyotish is part of everyday life. Dashain, Tihar and Chhath fall on dates worked out by Jyotish. Naming, bratabandha and weddings wait for a sait. Every year, the Nepal Panchanga Nirnayak Bikas Samiti checks the panchangs so the whole country follows one calendar.',
      ne: 'नेपालमा ज्योतिष दैनिक जीवनको अंग हो। दशैं, तिहार, छठको मिति ज्योतिषीय गणनाबाट तय हुन्छ। न्वारन, व्रतबन्ध र विवाह साइत हेरेर गरिन्छ। नेपाल पञ्चाङ्ग निर्णायक विकास समितिले हरेक वर्ष पात्रोहरू रुजु गरेर देशभर एउटै पात्रो चलाउँछ।',
    },
  },
]

/** Interactive timeline: tap a point (or use the arrows) to read that period. */
export function HistoryTimeline() {
  const { lang } = useLang()
  const t = useT()
  const [i, setI] = useState(0)
  const era = ERAS[i]

  return (
    <div>
      <div className="relative overflow-x-auto pb-2">
        <ol className="relative flex min-w-[640px] justify-between px-2 pt-2">
          <span aria-hidden className="absolute left-4 right-4 top-[22px] h-0.5 bg-border" />
          <motion.span
            aria-hidden
            className="absolute left-4 top-[22px] h-0.5 origin-left bg-primary"
            style={{ right: '1rem' }}
            animate={{ scaleX: i / (ERAS.length - 1) }}
            transition={{ duration: 0.4 }}
          />
          {ERAS.map((e, k) => (
            <li key={k} className="relative z-10 flex w-20 flex-col items-center text-center">
              <button
                onClick={() => setI(k)}
                aria-label={e.title[lang]}
                aria-current={k === i}
                className={cn(
                  'h-6 w-6 rounded-full border-2 transition-all',
                  k <= i ? 'border-primary bg-primary' : 'border-border bg-card',
                  k === i && 'scale-125 ring-4 ring-primary/20',
                )}
              />
              <span className={cn('mt-2 text-xs leading-tight', k === i ? 'font-semibold text-primary' : 'text-muted-foreground')}>
                {e.when[lang]}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i + lang}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="mt-4 min-h-[11rem] rounded-xl bg-secondary/50 p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{era.when[lang]}</p>
          <h3 className="mt-1 font-serif text-xl font-semibold">{era.title[lang]}</h3>
          <p className="mt-2 text-foreground/90">{era.body[lang]}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-3 flex justify-between">
        <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-primary disabled:opacity-30">
          <ChevronLeft className="h-4 w-4" /> {t('Earlier', 'पहिले')}
        </button>
        <span className="self-center text-xs text-muted-foreground">{i + 1} / {ERAS.length}</span>
        <button onClick={() => setI(Math.min(ERAS.length - 1, i + 1))} disabled={i === ERAS.length - 1}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-primary disabled:opacity-30">
          {t('Later', 'पछि')} <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
