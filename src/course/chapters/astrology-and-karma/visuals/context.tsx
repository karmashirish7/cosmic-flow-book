import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Crown, XCircle } from 'lucide-react'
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

// ─── Cases: how a reading goes wrong without desh, kaal and patra ───────────

interface Case {
  title: Bi
  /** What the chart shows. */
  signal: Bi
  /** The reading made from the chart alone. */
  wrong: Bi
  /** Why it failed. */
  why: Bi
  /** The reading once the context is weighed. */
  right: Bi
}

interface Lens {
  id: 'desh' | 'kaal' | 'paristhiti' | 'patra' | 'purushartha'
  name: Bi
  gloss: Bi
  intro: Bi
  ask: Bi
  cases: Case[]
}

const LENSES: Lens[] = [
  {
    id: 'desh',
    name: { en: 'Desh', ne: 'देश' },
    gloss: { en: 'place', ne: 'स्थान' },
    intro: {
      en: 'The same planetary position can give different results in different places. The land a person is born in, the country and culture they grow up in, shape their way of life, their chances and their struggles, and so they shape how the planets show. Remedies too must be lawful and practical in the place.',
      ne: 'एउटै ग्रह स्थितिले फरक भौगोलिक स्थानमा फरक फल दिन सक्छ। व्यक्ति जन्मेको भूमि, हुर्केको देश र संस्कृतिले उसको जीवनशैली, अवसर र संघर्षलाई आकार दिन्छ, र त्यसैले ग्रह कसरी देखिन्छन् भन्ने पनि। उपाय पनि त्यस ठाउँमा कानुनी र व्यावहारिक हुनुपर्छ।',
    },
    ask: {
      en: 'Ask: Where was this person born and raised, and where do they live now? What is normal, accepted and legal there?',
      ne: 'सोध्नुहोस्: यो व्यक्ति कहाँ जन्मियो, हुर्कियो र अहिले कहाँ बस्छ? त्यहाँ के सामान्य, स्वीकार्य र कानुनी छ?',
    },
    cases: [
      {
        title: { en: 'Divorce and a second marriage', ne: 'सम्बन्धविच्छेद र दोस्रो विवाह' },
        signal: { en: 'Two women have the same yoga for separation and a second marriage: a troubled 7th house and its lord.', ne: 'दुई महिलाको कुण्डलीमा उही योग छ: पीडित ७औं भाव र भावेश, सम्बन्धविच्छेद र दोस्रो विवाहको संकेत।' },
        wrong: { en: 'Both are given the same reading in the same words: “divorce, then remarriage.” One lives in a town in Nepal; the other in the USA.', ne: 'दुवैलाई उही शब्दमा उही फलादेश दिइयो: “सम्बन्धविच्छेद, अनि पुनर्विवाह।” एक जना नेपालको एउटा सहरमा बस्छिन्; अर्की अमेरिकामा।' },
        why: { en: 'In Nepal and India a divorce or a second marriage is still a very big event: family honour, social pressure, property and the children’s future all come into it. In the USA divorce and remarriage are common and widely accepted. The same yoga does not weigh the same in both places.', ne: 'नेपाल र भारतमा सम्बन्धविच्छेद वा दोस्रो विवाह अझै धेरै ठूलो घटना हो: पारिवारिक इज्जत, सामाजिक दबाब, सम्पत्ति र बालबालिकाको भविष्य सबै जोडिन्छन्। अमेरिकामा सम्बन्धविच्छेद र पुनर्विवाह सामान्य र व्यापक रूपमा स्वीकार्य छन्। उही योगको भार दुवै ठाउँमा उस्तै हुँदैन।' },
        right: { en: 'In the USA the yoga may simply show as a divorce and a settled second marriage. In Nepal it may show as long strain or separation inside the marriage, and as a crisis for the whole family if it comes to divorce. The reading, and the care with which it is spoken, must fit the place.', ne: 'अमेरिकामा यो योग सजिलै सम्बन्धविच्छेद र स्थिर दोस्रो विवाहका रूपमा देखिन सक्छ। नेपालमा यो विवाहभित्रै लामो तनाव वा अलग बसाइका रूपमा, र सम्बन्धविच्छेदसम्म पुगे सारा परिवारको संकटका रूपमा देखिन सक्छ। फलादेश, र त्यो भन्ने सावधानी, ठाउँअनुसार हुनुपर्छ।' },
      },
      {
        title: { en: 'A remedy against the law', ne: 'कानुनविपरीत उपाय' },
        signal: { en: 'A weak, troubled Moon or Rahu. A common remedy in Nepal: let a coconut, rice, or other items flow away in a river (jal pravah).', ne: 'कमजोर, पीडित चन्द्रमा वा राहु। नेपालमा प्रचलित उपाय: नरिवल, चामल वा अन्य वस्तु नदीमा बगाउनु (जल प्रवाह)।' },
        wrong: { en: 'The same remedy is given to a client living in Australia (or the UK, or Japan). He drops the items in the river behind his house.', ne: 'अस्ट्रेलिया (वा बेलायत, जापान) मा बस्ने ग्राहकलाई पनि उही उपाय दिइयो। उनले घरपछाडिको नदीमा ती वस्तु खसाले।' },
        why: { en: 'In many countries throwing anything into a river is illegal: it is treated as pollution and fined. A remedy that breaks the law of the land brings trouble, not peace.', ne: 'धेरै देशमा नदीमा केही पनि फ्याँक्नु गैरकानुनी हो: प्रदूषण मानिन्छ र जरिवाना लाग्छ। देशको कानुन तोड्ने उपायले शान्ति होइन, झन् समस्या ल्याउँछ।' },
        right: { en: 'Give a remedy that fits the place: donate the same items (rice, milk, white cloth) to a food bank or a temple there, serve water or food to those in need, or keep the ritual at home without polluting. The intention of the remedy stays; its form follows the law of the desh.', ne: 'ठाउँसुहाउँदो उपाय दिनुहोस्: उही वस्तु (चामल, दूध, सेतो कपडा) त्यहीँको फुड बैंक वा मन्दिरमा दान, खाँचोमा परेकालाई पानी वा खाना, वा प्रदूषण नगरी घरमै विधि। उपायको भाव उही रहन्छ; रूप देशको कानुनअनुसार हुन्छ।' },
      },
    ],
  },
  {
    id: 'kaal',
    name: { en: 'Kaal', ne: 'काल' },
    gloss: { en: 'time', ne: 'समय' },
    intro: {
      en: 'Time changes the results of a dasha. Between ancient times and today, professions, education, technology and social values have changed a great deal. A yoga that meant one thing in the past can mean something else now. The times of the whole world matter too: in a pandemic, even a strong yoga waits. And remedies must suit the age we live in.',
      ne: 'समयले ग्रहदशाको फलमा ठूलो फरक ल्याउँछ। प्राचीन समय र आजको बीच पेशा, शिक्षा, प्रविधि र सामाजिक मूल्य-मान्यतामा ठूलो परिवर्तन आएको छ। विगतमा एउटा अर्थ दिने योगले आज अर्कै अर्थ दिन सक्छ। सारा संसारको समयले पनि फरक पार्छ: महामारीमा बलियो योग पनि पर्खन्छ। र उपाय पनि हामी बाँचेको युगसुहाउँदो हुनुपर्छ।',
    },
    ask: {
      en: 'Ask: What is the world going through right now? What did this yoga or remedy mean when the text was written, and what is its equivalent today?',
      ne: 'सोध्नुहोस्: अहिले संसार कस्तो समयबाट गुज्रिरहेको छ? ग्रन्थ लेखिँदा यो योग वा उपायको अर्थ के थियो, र आज त्यसको समान रूप के हो?',
    },
    cases: [
      {
        title: { en: 'Raja yoga in the year of corona', ne: 'कोरोनाको वर्षमा राजयोग' },
        signal: { en: 'A businessman enters the dasha of his Raja Yoga in early 2020: by the chart, the peak of his career, expansion and public recognition.', ne: 'एक व्यवसायी २०२० को सुरुमा आफ्नो राजयोगको दशामा प्रवेश गर्छन्: कुण्डलीअनुसार करियरको शिखर, विस्तार र सार्वजनिक पहिचान।' },
        wrong: { en: '“This is your golden time: open new branches, invest, expand.” He takes loans. Then lockdown closes everything for months.', ne: '“यो तपाईंको सुनौलो समय हो: नयाँ शाखा खोल्नुहोस्, लगानी गर्नुहोस्, विस्तार गर्नुहोस्।” उनले ऋण लिए। त्यसपछि लकडाउनले महिनौं सबै बन्द गरायो।' },
        why: { en: 'The kaal was against everyone. During the pandemic a personal Raja Yoga could not show in full, because the time itself did not allow it. A personal chart works inside the time the whole world is in.', ne: 'काल सबैका लागि प्रतिकूल थियो। महामारीको समयमा व्यक्तिगत राजयोग पूरा प्रकट हुन सकेन, किनकि समयले नै दिएन। व्यक्तिगत कुण्डली सारा संसार रहेको समयभित्रै फल्छ।' },
        right: { en: 'Read the times first. In that kaal the yoga showed differently: holding the business together, protecting staff, leading the community, and being ready to rise when the time opened again.', ne: 'पहिले समय पढ्नुहोस्। त्यो कालमा योग फरक रूपमा देखियो: व्यवसाय जोगाइराख्नु, कर्मचारीको रक्षा, समुदायको नेतृत्व, र समय खुलेपछि उठ्न तयार रहनु।' },
      },
      {
        title: { en: 'Old remedies in a new age', ne: 'नयाँ युगमा पुराना उपाय' },
        signal: { en: 'A troubled Saturn. The classical remedy, written for an age of kings and farmers: donate a black cow, land or an elephant, or hold a large yajna lasting many days.', ne: 'पीडित शनि। राजा र किसानको युगका लागि लेखिएको शास्त्रीय उपाय: कालो गाई, जग्गा वा हात्ती दान, वा धेरै दिन लामो ठूलो यज्ञ।' },
        wrong: { en: 'A young office worker in a rented flat in Kathmandu is told exactly that. He cannot do it, feels his problem has no solution, and loses hope.', ne: 'काठमाडौंको भाडाको फ्ल्याटमा बस्ने एक युवा कर्मचारीलाई ठ्याक्कै त्यही भनियो। उनी गर्न सक्दैनन्, समस्याको समाधान नै छैन भन्ने ठान्छन्, र आशा मार्छन्।' },
        why: { en: 'Remedies were written for their own time. We cannot hand over a completely old-style remedy unchanged in today’s life, any more than we can read old yogas word for word.', ne: 'उपाय आफ्नै समयका लागि लेखिएका थिए। आजको जीवनमा पूरै पुरानो शैलीको उपाय जस्ताको तस्तै दिन सकिँदैन, जसरी पुराना योग पनि शब्दशः पढ्न सकिँदैन।' },
        right: { en: 'Keep the spirit, change the form: regular help to a gaushala or an old-age home, sponsoring a worker’s child’s schooling, service on Saturdays, a short daily mantra. These suit today’s kaal and can be kept up.', ne: 'भाव राख्नुहोस्, रूप बदल्नुहोस्: गौशाला वा वृद्धाश्रममा नियमित सहयोग, कुनै श्रमिकको बच्चाको पढाइ खर्च, शनिबार सेवा, छोटो दैनिक मन्त्र। यी आजको कालसुहाउँदा छन् र निरन्तर गर्न सकिन्छ।' },
      },
    ],
  },
  {
    id: 'paristhiti',
    name: { en: 'Paristhiti', ne: 'परिस्थिति' },
    gloss: { en: 'circumstances', ne: 'वातावरण' },
    intro: {
      en: 'A person’s social, economic, family and educational circumstances have a great effect on their life. A child born into a rich family and one born into a poor family have different chances in education, health and lifestyle, so the planets work out differently. Remedies, too, must fit what the family can afford.',
      ne: 'व्यक्तिको सामाजिक, आर्थिक, पारिवारिक र शैक्षिक परिस्थितिले उसको जीवनमा ठूलो प्रभाव पार्छ। धनी परिवारमा जन्मेको र गरिब परिवारमा जन्मेको बच्चाको शिक्षा, स्वास्थ्य र जीवनशैलीका अवसर फरक हुन्छन्, त्यसैले ग्रहको फल पनि फरक पर्छ। उपाय पनि परिवारले धान्न सक्ने हुनुपर्छ।',
    },
    ask: {
      en: 'Ask: What family, money and schooling does this person have? What is happening in the world around them?',
      ne: 'सोध्नुहोस्: यो व्यक्तिको परिवार, आर्थिक अवस्था र पढाइ कस्तो छ? उसको वरपरको संसारमा के भइरहेको छ?',
    },
    cases: [
      {
        title: { en: 'Same yoga, rich and poor', ne: 'उही योग, धनी र गरिब' },
        signal: { en: 'Two children with the same strong yoga for higher education: a strong 5th house and Jupiter.', ne: 'उच्च शिक्षाको उही बलियो योग भएका दुई बच्चा: बलियो ५औं भाव र बृहस्पति।' },
        wrong: { en: 'Both families are told, “a famous university abroad is certain.” One family is wealthy; the other can barely pay school fees.', ne: 'दुवै परिवारलाई “विदेशको प्रसिद्ध विश्वविद्यालय निश्चित छ” भनियो। एउटा परिवार धनी छ; अर्कोले विद्यालयको शुल्क मुस्किलले तिर्छ।' },
        why: { en: 'The yoga gives the ability and the push. The family’s means decide the road it travels.', ne: 'योगले क्षमता र प्रेरणा दिन्छ। परिवारको आर्थिक अवस्थाले त्यो कुन बाटो हिँड्छ भन्ने तय गर्छ।' },
        right: { en: 'The wealthy child may well go abroad early. The poor child is likely to shine in the school that is there, win a scholarship, and reach high study later, with more struggle. Both fulfil the yoga, in different ways.', ne: 'धनी बच्चा चाँडै विदेश जान सक्छ। गरिब बच्चा भएकै विद्यालयमा चम्किने, छात्रवृत्ति पाउने, र बढी संघर्षपछि उच्च शिक्षामा पुग्ने सम्भावना छ। दुवैले योग पूरा गर्छन्, फरक तरिकाले।' },
      },
      {
        title: { en: 'A remedy the family cannot afford', ne: 'परिवारले धान्न नसक्ने उपाय' },
        signal: { en: 'A weak Saturn for a daily-wage worker’s son.', ne: 'दैनिक ज्यालादारी मजदुरको छोराको कुण्डलीमा कमजोर शनि।' },
        wrong: { en: '“Wear a blue sapphire (neelam) of at least five ratti and hold a big puja.” The family borrows money at high interest to do it.', ne: '“कम्तीमा पाँच रत्तीको नीलम लगाउनुहोस् र ठूलो पूजा गर्नुहोस्।” परिवारले चर्को ब्याजमा ऋण लिएर त्यसो गर्यो।' },
        why: { en: 'The remedy ignored the family’s situation. A remedy that sinks a family into debt adds a new burden of its own.', ne: 'उपायले परिवारको अवस्था बेवास्ता गर्यो। परिवारलाई ऋणमा डुबाउने उपायले आफैं नयाँ भार थप्छ।' },
        right: { en: 'Give what fits their means: a Saturday fast, lighting a mustard-oil lamp, a Saturn mantra, helping elders and fellow workers. The remedy should lighten the load, not add to it.', ne: 'उनीहरूको क्षमतासुहाउँदो दिनुहोस्: शनिबारको व्रत, तोरीको तेलको दियो, शनि मन्त्र, वृद्ध र सहकर्मीलाई सहयोग। उपायले भार घटाउनुपर्छ, थप्नु होइन।' },
      },
    ],
  },
  {
    id: 'patra',
    name: { en: 'Patra', ne: 'पात्र' },
    gloss: { en: 'the person', ne: 'व्यक्ति' },
    intro: {
      en: 'Every person has their own personality, body, state of mind, abilities and experience. The same planetary position shows differently in two people, because their character, samskaras and capacity to receive are different. The same is true of beliefs: a remedy must be one this person can truly do.',
      ne: 'हरेक व्यक्तिको आफ्नै व्यक्तित्व, शारीरिक बनावट, मानसिक अवस्था, क्षमता र अनुभव हुन्छ। एउटै ग्रह स्थिति दुई व्यक्तिमा फरक रूपमा प्रकट हुन्छ, किनभने तिनको चरित्र, संस्कार र ग्रहण गर्ने क्षमता फरक हुन्छ। आस्था पनि त्यस्तै हो: उपाय यो व्यक्तिले साँच्चै गर्न सक्ने हुनुपर्छ।',
    },
    ask: {
      en: 'Ask: Who is this person? What are their nature, interests, abilities and beliefs?',
      ne: 'सोध्नुहोस्: यो व्यक्ति को हो? उसको स्वभाव, रुचि, क्षमता र आस्था के हो?',
    },
    cases: [
      {
        title: { en: 'An artistic yoga', ne: 'कलात्मक योग' },
        signal: { en: 'Two people with the same artistic yoga: a strong Venus with the 5th house of creativity.', ne: 'उही कलात्मक योग भएका दुई जना: सिर्जनाको ५औं भावसँग बलियो शुक्र।' },
        wrong: { en: 'Both are told, “you will be a singer.” One loves music; the other has loved science since childhood.', ne: 'दुवैलाई “तपाईं गायक बन्नुहुन्छ” भनियो। एक जनालाई संगीत मन पर्छ; अर्कालाई सानैदेखि विज्ञान।' },
        why: { en: 'The yoga gives creativity; the person’s own interest gives it direction.', ne: 'योगले सिर्जनशीलता दिन्छ; व्यक्तिको आफ्नै रुचिले त्यसलाई दिशा दिन्छ।' },
        right: { en: 'For the music lover, the yoga works towards becoming a musician. For the science lover, it shows as creativity in science: an inventive researcher, designer or engineer.', ne: 'संगीत मन पराउनेका लागि योग संगीतकार बन्ने दिशामा काम गर्छ। विज्ञान मन पराउनेका लागि यो विज्ञानमा सिर्जनशीलताका रूपमा देखिन्छ: आविष्कारशील अनुसन्धाता, डिजाइनर वा इन्जिनियर।' },
      },
      {
        title: { en: 'A person who does not believe', ne: 'धर्ममा विश्वास नगर्ने व्यक्ति' },
        signal: { en: 'A troubled Moon: anxiety, restless sleep, mood swings. The usual remedy: visit a Shiva temple on Mondays, offer milk and water, keep a fast.', ne: 'पीडित चन्द्रमा: चिन्ता, निद्रा नलाग्नु, मन उतारचढाव। सामान्य उपाय: सोमबार शिवालय जानु, दूध-जल चढाउनु, व्रत बस्नु।' },
        wrong: { en: 'The remedy is given to a young engineer who does not believe in religion at all. He does not follow it, or follows it without faith, and nothing changes.', ne: 'धर्ममा पटक्कै विश्वास नगर्ने एक युवा इन्जिनियरलाई त्यही उपाय दिइयो। उनले गरेनन्, वा विश्वासबिना गरे, र केही फरक परेन।' },
        why: { en: 'A remedy works through the person who does it. For someone without faith in temples and rituals, they are empty acts. The patra needs an alternative.', ne: 'उपाय गर्ने व्यक्तिमार्फत नै काम गर्छ। मन्दिर र विधिमा विश्वास नभएकालाई ती खोक्रा कर्म हुन्। पात्रका लागि वैकल्पिक उपाय चाहिन्छ।' },
        right: { en: 'Give the Moon’s remedy in a form he accepts: regular sleep, meditation or breathing practice, time near water, caring for his mother, giving water or milk to those in need. The Moon’s nature is the same; the door into it is his.', ne: 'उनले स्वीकार्ने रूपमा चन्द्रमाको उपाय दिनुहोस्: नियमित निद्रा, ध्यान वा श्वास अभ्यास, पानीनजिक समय, आमाको सेवा, खाँचोमा परेकालाई पानी वा दूध। चन्द्रमाको स्वभाव उही; त्यहाँसम्म पुग्ने ढोका उनकै।' },
      },
    ],
  },
  {
    id: 'purushartha',
    name: { en: 'Purushartha', ne: 'पुरुषार्थ' },
    gloss: { en: 'effort', ne: 'प्रयत्न' },
    intro: {
      en: 'The most important factor of all. Jyotish only shows the possibilities of the future; what a person does, and how much effort they put in, largely decides the result. A good dasha gives little to someone who sits idle, and a hard dasha can be crossed with determination and hard work.',
      ne: 'सबैभन्दा महत्त्वपूर्ण पक्ष। ज्योतिषले भविष्यको सम्भावना मात्र देखाउँछ; व्यक्तिले के कर्म गर्छ र कति पुरुषार्थ गर्छ भन्ने कुराले फल धेरै हदसम्म तय गर्छ। निष्क्रिय बस्नेलाई राम्रो दशाले थोरै दिन्छ, र दृढ संकल्प र कडा मेहनतले कठिन दशा पार गर्न सकिन्छ।',
    },
    ask: {
      en: 'Ask: What is this person doing with the time they have been given?',
      ne: 'सोध्नुहोस्: यो व्यक्तिले पाएको समयमा के गरिरहेको छ?',
    },
    cases: [
      {
        title: { en: 'A good dasha, wasted', ne: 'खेर गएको राम्रो दशा' },
        signal: { en: 'Jupiter dasha begins: a classic time for a good job, income and respect.', ne: 'बृहस्पतिको दशा सुरु: राम्रो जागिर, आम्दानी र सम्मानको शास्त्रीय समय।' },
        wrong: { en: '“Your good time has come; everything will fall into place.” The young man stops studying and stops applying, and waits.', ne: '“तपाईंको राम्रो समय आयो; सबै आफैं मिल्छ।” युवाले पढ्न र आवेदन दिन छाडे, र पर्खेर बसे।' },
        why: { en: 'A dasha opens doors; it does not walk through them for you.', ne: 'दशाले ढोका खोल्छ; तपाईंको सट्टा भित्र पस्दैन।' },
        right: { en: 'Tell him this is the time to work hardest: exams, applications, new skills. Effort in a good dasha gives the fullest results.', ne: 'उनलाई भन्नुहोस्, यो सबैभन्दा बढी मेहनत गर्ने समय हो: परीक्षा, आवेदन, नयाँ सीप। राम्रो दशामा गरिएको प्रयत्नले पूरा फल दिन्छ।' },
      },
      {
        title: { en: 'A hard dasha, crossed', ne: 'पार गरिएको कठिन दशा' },
        signal: { en: 'Saturn’s sade sati and a difficult dasha: delays, pressure and heavy responsibility.', ne: 'शनिको साढेसाती र कठिन दशा: ढिलाइ, दबाब र भारी जिम्मेवारी।' },
        wrong: { en: '“Nothing will go right for seven and a half years.” The woman gives up the shop she was building.', ne: '“साढे सात वर्षसम्म केही ठिक हुँदैन।” महिलाले बनाउँदै गरेको पसल छाडिन्।' },
        why: { en: 'Saturn rewards patience, discipline and steady work. Its hardship is a test, not a sentence.', ne: 'शनिले धैर्य, अनुशासन र निरन्तर कर्मलाई पुरस्कृत गर्छ। यसको कठिनाइ परीक्षा हो, सजाय होइन।' },
        right: { en: 'With determination and hard work, she gets through the slow years, and the business comes out stronger and on firmer ground.', ne: 'दृढ संकल्प र कडा मेहनतले उनी ढिला वर्षहरू पार गर्छिन्, र व्यवसाय झन् बलियो र भरपर्दो जगमा उभिन्छ।' },
      },
    ],
  },
]

/** Interactive: case files where a chart-only reading went wrong, and how desh, kaal or patra fixes it. */
export function ContextCases() {
  const { lang } = useLang()
  const t = useT()
  const [lensIx, setLensIx] = useState(0)
  const lens = LENSES[lensIx]

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" role="tablist">
        {LENSES.map((l, i) => (
          <button key={l.id} role="tab" aria-selected={i === lensIx} onClick={() => setLensIx(i)}
            className={cn('rounded-xl border px-3 py-2.5 text-center transition-colors',
              i === lensIx ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40')}>
            <span className="block font-serif text-lg font-semibold">{l.name[lang]}</span>
            <span className={cn('block text-xs', i === lensIx ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{l.gloss[lang]}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${lens.id}${lang}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          <p className="mt-4 text-sm leading-relaxed text-foreground/85">{lens.intro[lang]}</p>
          <p className="mt-2 rounded-lg bg-secondary/60 px-3 py-2 text-sm font-medium text-primary">{lens.ask[lang]}</p>

          <div className="mt-4 space-y-3">
            {lens.cases.map((c, i) => {
              const key = `${lens.id}-${i}`
              return (
                <div key={key} className="overflow-hidden rounded-xl border bg-card">
                  <div className="border-b bg-secondary/40 px-4 py-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('Case', 'उदाहरण')} {lang === 'ne' ? ['१', '२', '३'][i] : i + 1}</p>
                    <p className="font-serif text-lg font-semibold">{c.title[lang]}</p>
                  </div>
                  <div className="space-y-3 p-4 text-sm leading-relaxed">
                    <p><span className="font-semibold">{t('The chart shows: ', 'कुण्डलीले देखाउँछ: ')}</span>{c.signal[lang]}</p>
                    <div className="rounded-lg border-l-4 border-red-500 bg-red-500/5 p-3">
                      <p className="flex items-center gap-1.5 font-semibold text-red-700"><XCircle className="h-4 w-4" />{t('Reading from the chart alone', 'कुण्डली मात्र हेरेर गरिएको फलादेश')}</p>
                      <p className="mt-1 text-foreground/85">{c.wrong[lang]}</p>
                    </div>
                    <div className="rounded-lg border-l-4 border-amber-500 bg-amber-500/5 p-3">
                      <p className="flex items-center gap-1.5 font-semibold text-amber-700"><AlertTriangle className="h-4 w-4" />{t('What was missed', 'के छुट्यो')}: {lens.name[lang]}</p>
                      <p className="mt-1 text-foreground/85">{c.why[lang]}</p>
                    </div>
                    <div className="rounded-lg border-l-4 border-green-600 bg-green-600/5 p-3">
                      <p className="flex items-center gap-1.5 font-semibold text-green-700"><CheckCircle2 className="h-4 w-4" />{t('Reading with the context', 'सन्दर्भसहितको फलादेश')}</p>
                      <p className="mt-1 text-foreground/85">{c.right[lang]}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
