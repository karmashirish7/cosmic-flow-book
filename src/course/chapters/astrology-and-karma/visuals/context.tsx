import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import { useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

type Bi = { en: string; ne: string }

interface Factor {
  id: string
  name: Bi
  gloss: Bi
  options: { label: Bi; reading: Bi }[]
}

const FACTORS: Factor[] = [
  {
    id: 'desh',
    name: { en: 'Desh', ne: 'देश' },
    gloss: { en: 'place', ne: 'स्थान' },
    options: [
      {
        label: { en: 'Hill village in Nepal', ne: 'नेपालको पहाडी गाउँ' },
        reading: { en: 'In a hill village, the yoga shows as standing in the community: the ward chair, the head of the school committee, the person everyone turns to.', ne: 'पहाडी गाउँमा यो योग समुदायमा प्रतिष्ठाका रूपमा देखिन्छ: वडाध्यक्ष, विद्यालय समितिको अध्यक्ष, सबैले सल्लाह लिने मान्छे।' },
      },
      {
        label: { en: 'Big city abroad', ne: 'विदेशको ठूलो सहर' },
        reading: { en: 'In a big city abroad, the same yoga may show as a senior post in a company or a public office, with a very different income and lifestyle.', ne: 'विदेशको ठूलो सहरमा उही योग कम्पनी वा सरकारी कार्यालयको उच्च पदका रूपमा देखिन सक्छ, बिल्कुलै फरक आम्दानी र जीवनशैलीसहित।' },
      },
    ],
  },
  {
    id: 'kaal',
    name: { en: 'Kaal', ne: 'काल' },
    gloss: { en: 'time, era', ne: 'समय, युग' },
    options: [
      {
        label: { en: 'The age of kings', ne: 'राजाहरूको युग' },
        reading: { en: 'In the age of kings, raja yoga meant a seat at the royal court, land grants and titles.', ne: 'राजाहरूको युगमा राजयोग भनेको दरबारमा स्थान, जग्गा बकस र पदवी थियो।' },
      },
      {
        label: { en: 'Today', ne: 'आजको समय' },
        reading: { en: 'Today, with no throne to sit on, it points to elected office, high administrative posts, or leading an organisation.', ne: 'आज, बस्ने सिंहासन नभएकाले, यसले निर्वाचित पद, उच्च प्रशासनिक पद वा संस्थाको नेतृत्व देखाउँछ।' },
      },
    ],
  },
  {
    id: 'paristhiti',
    name: { en: 'Paristhiti', ne: 'परिस्थिति' },
    gloss: { en: 'circumstances', ne: 'वातावरण' },
    options: [
      {
        label: { en: 'Stable family, good schooling', ne: 'स्थिर परिवार, राम्रो पढाइ' },
        reading: { en: 'With a stable family and good schooling, the yoga has the ground it needs and can show early.', ne: 'स्थिर परिवार र राम्रो पढाइ भएकाले योगलाई चाहिने जमिन पाइन्छ र चाँडै देखिन सक्छ।' },
      },
      {
        label: { en: 'Hardship, war or pandemic', ne: 'अभाव, युद्ध वा महामारी' },
        reading: { en: 'Born into hardship, or into a time of war or pandemic, the same yoga may show later, or on a smaller scale, after a long struggle.', ne: 'अभावमा, वा युद्ध वा महामारीको समयमा जन्मिँदा उही योग लामो संघर्षपछि ढिलो, वा सानो रूपमा देखिन सक्छ।' },
      },
    ],
  },
  {
    id: 'patra',
    name: { en: 'Patra', ne: 'पात्र' },
    gloss: { en: 'the person', ne: 'व्यक्ति' },
    options: [
      {
        label: { en: 'Quiet and studious', ne: 'शान्त र अध्ययनशील' },
        reading: { en: 'A quiet, studious person may express it as authority through knowledge: a respected professor, judge or expert.', ne: 'शान्त र पढ्ने स्वभावको व्यक्तिले यसलाई ज्ञानको अधिकारका रूपमा प्रकट गर्न सक्छ: सम्मानित प्राध्यापक, न्यायाधीश वा विज्ञ।' },
      },
      {
        label: { en: 'A natural organiser', ne: 'स्वाभाविक संगठक' },
        reading: { en: 'A natural organiser may express it through people: running a business, a party, or a large team.', ne: 'स्वाभाविक संगठकले यसलाई मानिसमार्फत प्रकट गर्छ: व्यवसाय, पार्टी वा ठूलो टोली चलाएर।' },
      },
    ],
  },
  {
    id: 'purushartha',
    name: { en: 'Purushartha', ne: 'पुरुषार्थ' },
    gloss: { en: 'effort', ne: 'प्रयत्न' },
    options: [
      {
        label: { en: 'Works hard', ne: 'मेहनत गर्छ' },
        reading: { en: 'With steady effort, every opening the yoga brings is taken and built on.', ne: 'निरन्तर मेहनतले योगले ल्याएको हरेक अवसर समातिन्छ र त्यसमाथि निर्माण हुन्छ।' },
      },
      {
        label: { en: 'Waits for luck', ne: 'भाग्य पर्खेर बस्छ' },
        reading: { en: 'Waiting for luck, the person watches chances arrive and slip away. A yoga promises; it does not deliver on its own.', ne: 'भाग्य पर्खेर बस्दा अवसर आउँछन् र हातबाट उम्किन्छन्। योगले सम्भावना दिन्छ; आफैं फल दिँदैन।' },
      },
    ],
  },
]

/** Interactive: one chart with a strong Raja Yoga, read under different desh, kaal, paristhiti, patra and purushartha. */
export function SameYogaDifferentLives() {
  const { lang } = useLang()
  const t = useT()
  const [choice, setChoice] = useState<number[]>(FACTORS.map(() => 0))

  return (
    <div>
      <div className="flex items-center gap-3 rounded-xl bg-[#0f1024] p-4 text-white">
        <Crown className="h-7 w-7 shrink-0 text-[#f5b83d]" />
        <div>
          <p className="text-xs uppercase tracking-wider text-white/60">{t('The chart', 'कुण्डली')}</p>
          <p className="font-medium">{t('A strong Raja Yoga: a promise of power, status and leadership.', 'बलियो राजयोग: शक्ति, प्रतिष्ठा र नेतृत्वको सम्भावना।')}</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {FACTORS.map((f, i) => (
          <div key={f.id} className="grid gap-2 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-start">
            <div>
              <p className="font-serif font-semibold text-primary">{f.name[lang]}</p>
              <p className="text-xs text-muted-foreground">{f.gloss[lang]}</p>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-2">
                {f.options.map((o, k) => (
                  <button key={k}
                    onClick={() => setChoice(c => c.map((v, j) => (j === i ? k : v)))}
                    aria-pressed={choice[i] === k}
                    className={cn('rounded-lg border px-3 py-2 text-left text-sm transition-colors',
                      choice[i] === k ? 'border-primary bg-primary/10 font-medium text-primary' : 'border-border text-muted-foreground hover:border-primary/40')}>
                    {o.label[lang]}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${f.id}${choice[i]}${lang}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden pt-2 text-sm text-foreground/85"
                >
                  {f.options[choice[i]].reading[lang]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
