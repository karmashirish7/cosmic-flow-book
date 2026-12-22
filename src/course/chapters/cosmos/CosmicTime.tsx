import type { ReactNode } from 'react'
import { Atom, Orbit, RotateCw, Telescope, BookOpen, ScrollText, Compass, Sigma, Scale } from 'lucide-react'
import { Topic, Prose, KeyIdea, Figure, Points, SubHeading, Verse, Reveal } from '@/course/kit'
import { Tr, digits, useLang, useT } from '@/i18n/language'
import { CosmicTimeline, PrecessionZodiac, YugaLadder, CalcSheet, TimeScales, YukteswarCycle } from './cosmic-time'
import { BRAHMA_ELAPSED, BRAHMA_LIFE, KALI_ELAPSED, KALPA, KALPA_ELAPSED, KALPA_REMAINING, MANU_ELAPSED, MANVANTARA, THIS_YEAR, fmt } from './cosmic-num'

const EYEBROW = { en: 'Part 3 · Cosmic Time', ne: 'भाग ३ · ब्रह्माण्डीय समय' }

/** Part 3 of the Cosmos chapter: the scientific, astronomical and Puranic time scales. */
export default function CosmicTime() {
  return (
    <>
      <UniverseClock />
      <PrecessionNumbers />
      <YugaClock />
      <WhereWeStand />
      <ThreeClocks />
    </>
  )
}

// ─── A label for the kind of statement ──────────────────────────────────────

type Kind = 'obs' | 'scr' | 'int' | 'spec'
const KIND: Record<Kind, { en: string; ne: string; cls: string }> = {
  obs: { en: 'Observation', ne: 'अवलोकन', cls: 'bg-blue-500/15 text-blue-700 dark:text-blue-300' },
  scr: { en: 'Scripture', ne: 'शास्त्र', cls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300' },
  int: { en: 'Interpretation', ne: 'व्याख्या', cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300' },
  spec: { en: 'Speculation', ne: 'अड्कल', cls: 'bg-zinc-500/15 text-zinc-700 dark:text-zinc-300' },
}

function Tag({ kind }: { kind: Kind }) {
  const { lang } = useLang()
  return <span className={`inline-block shrink-0 rounded px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide ${KIND[kind].cls}`}>{KIND[kind][lang]}</span>
}

function Claims({ items }: { items: { kind: Kind; title: ReactNode; body: ReactNode }[] }) {
  return (
    <Reveal>
      <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {items.map((c, i) => (
          <li key={i} className="flex flex-col gap-1 p-4 sm:flex-row sm:gap-3">
            <div className="sm:w-28 sm:pt-0.5"><Tag kind={c.kind} /></div>
            <div className="flex-1">
              <p className="font-semibold text-foreground">{c.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

// ─── 1. The universe's own clock ────────────────────────────────────────────

function UniverseClock() {
  const t = useT()
  const { lang } = useLang()
  return (
    <Topic id="universe-clock" eyebrow={EYEBROW[lang]} title={t('The Universe’s Own Clock', 'ब्रह्माण्डको आफ्नै घडी')}>
      <Prose>
        <Tr
          en={<>
            <p>So far we have measured time with the Sun, the Moon and the stars: days, months, years. This last part zooms out to the longest clocks there are. There are three of them, and they come from very different places: what <strong>science measures</strong>, what the <strong>sky slowly does</strong>, and what the <strong>scriptures teach</strong>. We will look at each on its own terms, then put them side by side, without forcing them to agree.</p>
            <p>Science first. By measuring the oldest light in the sky, and how fast the galaxies are moving apart, astronomers find that the universe began expanding from a hot, dense state about <strong>13.8 billion years ago</strong>: the Big Bang. Rocks and meteorites carry their own clocks too: radioactive atoms decay at fixed rates, so they show when the Sun’s family formed (4.567 billion years ago) and the Earth (4.54 billion).</p>
          </>}
          ne={<>
            <p>अहिलेसम्म हामीले सूर्य, चन्द्रमा र ताराबाट समय नाप्यौँ: दिन, महिना, वर्ष। यो अन्तिम भागले सबैभन्दा लामा घडीहरूसम्म हेर्छ। ती तीनवटा छन्, र फरक-फरक ठाउँबाट आउँछन्: <strong>विज्ञानले नापेको</strong>, <strong>आकाशले बिस्तारै गर्ने</strong>, र <strong>शास्त्रले सिकाएको</strong>। हामी प्रत्येकलाई आफ्नै आधारमा हेर्छौँ, अनि सँगसँगै राख्छौँ, जबर्जस्ती मिलाउन नखोजी।</p>
            <p>पहिले विज्ञान। आकाशको सबैभन्दा पुरानो प्रकाश र आकाशगंगाहरू एकअर्काबाट कति छिटो टाढिँदैछन् भन्ने नापेर खगोलशास्त्रीहरूले ब्रह्माण्ड करिब <strong>१३.८ अर्ब वर्षअघि</strong> तातो, खँदिलो अवस्थाबाट फैलिन थालेको पाएका छन्: महाविस्फोट। चट्टान र उल्कापिण्डमा पनि आफ्नै घडी हुन्छ: रेडियोधर्मी परमाणु निश्चित दरमा क्षय हुन्छन्, त्यसैले तिनले सूर्यको परिवार (४.५६७ अर्ब वर्षअघि) र पृथ्वी (४.५४ अर्ब) कहिले बने भनेर देखाउँछन्।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Switch between the whole story and the zoomed views. Early events crowd together at the left: the first stars lit up in the first 1% of the universe’s history.',
        'पूरा कथा र नजिकका दृश्यबीच फेर्नुहोस्। सुरुका घटना बायाँ खाँदिएका छन्: पहिलो ताराहरू ब्रह्माण्डको इतिहासको पहिलो १% भित्रै बले।')}>
        <CosmicTimeline />
      </Figure>
      <Points items={[
        { Icon: Telescope, title: t('The oldest light', 'सबैभन्दा पुरानो प्रकाश'),
          body: t('The Planck satellite mapped the cosmic microwave background, light released 380,000 years after the Big Bang. From it: an age of 13.787 ± 0.020 billion years.',
            'प्लाङ्क उपग्रहले कस्मिक माइक्रोवेभ ब्याकग्राउन्ड, महाविस्फोटको ३,८०,००० वर्षपछि छुटेको प्रकाश, को नक्सा बनायो। त्यसबाट: १३.७८७ ± ०.०२० अर्ब वर्षको उमेर।') },
        { Icon: Atom, title: t('Clocks inside rocks', 'चट्टानभित्रका घडी'),
          body: t('Uranium turns into lead at a fixed, known rate. Measuring both in the oldest meteorite grains gives 4.567 billion years for the Solar System, and about 4.54 billion for the Earth.',
            'युरेनियम निश्चित, थाहा भएको दरमा सिसामा बदलिन्छ। सबैभन्दा पुराना उल्का-कणमा दुवै नापेर सौर्यमण्डलका लागि ४.५६७ अर्ब र पृथ्वीका लागि करिब ४.५४ अर्ब वर्ष आउँछ।') },
      ]} />
      <KeyIdea>
        <Tr
          en={<p>Squeeze all 13.8 billion years into one calendar year, with the Big Bang at midnight on 1 January. The Sun and the Earth form in early September, dinosaurs vanish on 30 December, and all of human history, from the first farms until today, fits into the <strong>last 30 seconds</strong> before midnight on 31 December.</p>}
          ne={<p>पूरा १३.८ अर्ब वर्षलाई एउटा क्यालेन्डर वर्षमा खाँद्नुहोस्, महाविस्फोट १ जनवरीको मध्यरातमा। सूर्य र पृथ्वी सेप्टेम्बरको सुरुमा बन्छन्, डाइनोसर ३० डिसेम्बरमा हराउँछन्, र पहिलो खेतीदेखि आजसम्मको सम्पूर्ण मानव इतिहास ३१ डिसेम्बरको मध्यरातअघिको <strong>अन्तिम ३० सेकेन्ड</strong>मा अटाउँछ।</p>}
        />
      </KeyIdea>
    </Topic>
  )
}

// ─── 2. Precession in numbers ───────────────────────────────────────────────

function PrecessionNumbers() {
  const t = useT()
  const { lang } = useLang()
  return (
    <Topic id="precession" eyebrow={EYEBROW[lang]} title={t('Precession in Numbers', 'अङ्कमा प्रिसेसन')}>
      <Prose>
        <Tr
          en={<p>The Earth has three motions that matter for Jyotish, each a clock of its own. Two of them we feel every day and every year. The third is so slow that a person sees only about one degree of it in a lifetime.</p>}
          ne={<p>पृथ्वीका ज्योतिषका लागि महत्त्वपूर्ण तीन गति छन्, प्रत्येक आफैँमा एउटा घडी। दुईलाई हामी हरेक दिन र हरेक वर्ष अनुभव गर्छौँ। तेस्रो यति ढिलो छ कि एक जनाले जीवनभरिमा त्यसको करिब एक डिग्री मात्र देख्छ।</p>}
        />
      </Prose>
      <Points cols={3} items={[
        { Icon: RotateCw, title: t('1 · Rotation: the day', '१ · परिभ्रमण: दिन'),
          body: t('The Earth spins once on its axis in 23 h 56 min against the stars; 24 h from sunrise to sunrise.',
            'पृथ्वी ताराको तुलनामा २३ घण्टा ५६ मिनेटमा आफ्नो अक्षमा एक फन्को घुम्छ; सूर्योदयदेखि सूर्योदयसम्म २४ घण्टा।') },
        { Icon: Orbit, title: t('2 · Revolution: the year', '२ · परिक्रमा: वर्ष'),
          body: t('Once round the Sun: 365.256 days against the stars (sidereal year), 365.242 days from equinox to equinox (tropical year).',
            'सूर्यको एक परिक्रमा: ताराको तुलनामा ३६५.२५६ दिन (नाक्षत्र वर्ष), विषुवदेखि विषुवसम्म ३६५.२४२ दिन (सायन वर्ष)।') },
        { Icon: Compass, title: t('3 · Precession: the ages', '३ · प्रिसेसन: युगहरू'),
          body: t('The axis wobbles round once in about 25,772 years, about 50.3″ of arc a year. This is what slides the equinox back through the stars.',
            'अक्ष करिब २५,७७२ वर्षमा एक फन्को डगमगाउँछ, वर्षमा करिब ५०.३″ चाप। यसैले विषुवलाई ताराहरूबीच पछाडि सार्छ।') },
      ]} />
      <Prose>
        <Tr
          en={<>
            <p>Notice the two lengths of the year. They differ by about <strong>20 minutes</strong>, and that small gap <em>is</em> precession: the equinox comes back a little before the Earth has gone fully round against the stars. Over the centuries those 20 minutes pile up.</p>
            <p>This is why there are two zodiacs. The <strong>tropical</strong> (sayana) zodiac, used in Western astrology, starts Aries at the spring equinox, so it stays tied to the seasons and slowly slides against the stars. The <strong>sidereal</strong> (nirayana) zodiac of Jyotish starts Mesha at a fixed point among the stars, so it stays with the <strong>27 nakshatras</strong>, each 13°20′ wide. The gap between them is the ayanamsha. The two matched around 285 CE; today the gap is about 24°.</p>
          </>}
          ne={<>
            <p>वर्षका दुई लम्बाइ याद गर्नुहोस्। तिनमा करिब <strong>२० मिनेट</strong>को फरक छ, र त्यो सानो फरक नै प्रिसेसन <em>हो</em>: पृथ्वीले ताराको तुलनामा पूरा फन्को लगाउनुअघि नै विषुव फर्किन्छ। शताब्दीहरूमा ती २० मिनेट थुप्रिँदै जान्छन्।</p>
            <p>त्यसैले दुई राशिचक्र छन्। पश्चिमी ज्योतिषले प्रयोग गर्ने <strong>सायन</strong> राशिचक्रले मेष वसन्त विषुवबाट सुरु गर्छ, त्यसैले यो ऋतुसँग बाँधिएर ताराको तुलनामा बिस्तारै सर्छ। ज्योतिषको <strong>निरयन</strong> राशिचक्रले मेष ताराबीचको स्थिर बिन्दुबाट सुरु गर्छ, त्यसैले यो १३°२०′ का <strong>२७ नक्षत्र</strong>सँगै रहन्छ। दुवैबीचको फरक अयनांश हो। ई. २८५ तिर दुवै मिलेका थिए; आज फरक करिब २४° छ।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Tap a row of the table to watch the equinox sweep that arc, starting from 285 CE. Or drag the slider through 37,000 years. The gold arc is the ayanamsha.',
        'विषुवले त्यो चाप ई. २८५ बाट कसरी पार गर्छ हेर्न तालिकाको पङ्क्ति थिच्नुहोस्। वा स्लाइडर ३७,००० वर्षभरि तान्नुहोस्। सुनौलो चाप नै अयनांश हो।')}>
        <PrecessionZodiac />
      </Figure>

      <SubHeading>{t('Is precession hidden in the Yugas?', 'के युगभित्र प्रिसेसन लुकेको छ?')}</SubHeading>
      <Prose>
        <Tr
          en={<p>It is often said that the Yugas are “really” the precession cycle. We went back to the texts to check. The clearest classical statement about the moving equinox is in the <strong>Surya Siddhanta</strong> (3.9–12):</p>}
          ne={<p>युग “वास्तवमा” प्रिसेसनकै चक्र हो भनेर प्रायः भनिन्छ। हामीले ग्रन्थहरूमै फर्केर जाँच्यौँ। चलायमान विषुवबारे सबैभन्दा स्पष्ट शास्त्रीय कथन <strong>सूर्य सिद्धान्त</strong> (३.९–१२) मा छ:</p>}
        />
      </Prose>
      <Verse sanskrit="त्रिंशत्कृत्यो युगे भानां चक्रं प्राक् परिलम्बते"
        meaning={t('“In a Yuga, the circle of the stars swings eastward thirty times twenty.” Surya Siddhanta 3.9',
          '“एक युगमा नक्षत्रचक्र तीसको बीस गुणा पूर्वतिर झुल्छ।” सूर्य सिद्धान्त ३.९')} />
      <Claims items={[
        { kind: 'scr', title: t('What the Surya Siddhanta says', 'सूर्य सिद्धान्तले के भन्छ'),
          body: t('The equinox swings back and forth up to 27° either side, 600 times in a Mahayuga. That is 4,320,000 ÷ 600 = 7,200 years per swing, and 108° per swing, so 54″ a year. Here the Mahayuga is used as a unit to count the swings; the swing is not the Yuga.',
            'विषुव दुवैतिर २७° सम्म यता-उता झुल्छ, एक महायुगमा ६०० पटक। त्यो प्रति दोलन ४३,२०,००० ÷ ६०० = ७,२०० वर्ष, र प्रति दोलन १०८°, अर्थात् वर्षमा ५४″। यहाँ महायुगलाई दोलन गन्ने एकाइका रूपमा प्रयोग गरिएको छ; दोलन नै युग होइन।') },
        { kind: 'obs', title: t('What is measured today', 'आज के नापिन्छ'),
          body: t('A steady circle, not a swing, at about 50.3″ a year: one round in about 25,772 years. The Surya Siddhanta’s 54″ is a close rate for its time; its back-and-forth model is not what the sky does.',
            'दोलन होइन, लगातार घेरा, वर्षमा करिब ५०.३″: करिब २५,७७२ वर्षमा एक फन्को। सूर्य सिद्धान्तको ५४″ आफ्नो समयका लागि नजिकको दर हो; तर यसको यता-उता झुल्ने मोडेल आकाशले गर्ने काम होइन।') },
        { kind: 'scr', title: t('What the Puranas say', 'पुराणहरूले के भन्छन्'),
          body: t('The Vishnu and Bhagavata Puranas and the Manusmriti give the Yuga lengths in divine years. None of them links those lengths to the movement of the equinox.',
            'विष्णु र भागवत पुराण तथा मनुस्मृतिले युगका लम्बाइ दिव्य वर्षमा दिन्छन्। तीमध्ये कसैले पनि ती लम्बाइलाई विषुवको चलनसँग जोड्दैनन्।') },
        { kind: 'int', title: t('Where the link comes from', 'यो जोड कहाँबाट आयो'),
          body: t('The idea that the Yugas follow the equinox comes from Sri Yukteswar’s The Holy Science (1894). It is a modern interpretation, discussed below, not a classical teaching.',
            'युगहरू विषुवको चक्र पछ्याउँछन् भन्ने विचार श्री युक्तेश्वरको द होली साइन्स (१८९४) बाट आएको हो। यो आधुनिक व्याख्या हो, तल छलफल गरिएको छ, शास्त्रीय शिक्षा होइन।') },
        { kind: 'spec', title: t('The 25,920 and 72 numbers', '२५,९२० र ७२ का अङ्क'),
          body: t('Precession is often rounded to 72 years a degree, so 72 × 360 = 25,920 years, and 432,000 = 6,000 × 72. These are neat, but 432,000 ÷ 25,772 = 16.76, not a whole number. The match only appears after rounding.',
            'प्रिसेसनलाई प्रायः डिग्रीको ७२ वर्ष मानेर राउन्ड गरिन्छ, त्यसैले ७२ × ३६० = २५,९२० वर्ष, र ४,३२,००० = ६,००० × ७२। यी मिलेका देखिन्छन्, तर ४,३२,००० ÷ २५,७७२ = १६.७६, पूर्णाङ्क होइन। राउन्ड गरेपछि मात्र मेल देखिन्छ।') },
      ]} />
    </Topic>
  )
}

// ─── 3. The Yuga clock ──────────────────────────────────────────────────────

const YUGA_ROWS: { en: string; ne: string; k: number; legs: number }[] = [
  { en: 'Satya (Krita)', ne: 'सत्य (कृत)', k: 4, legs: 4 },
  { en: 'Treta', ne: 'त्रेता', k: 3, legs: 3 },
  { en: 'Dvapara', ne: 'द्वापर', k: 2, legs: 2 },
  { en: 'Kali', ne: 'कलि', k: 1, legs: 1 },
]

function YugaTable() {
  const { lang } = useLang()
  const t = useT()
  const n = (v: number) => fmt(v, lang)
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[36rem] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">{t('Yuga', 'युग')}</th>
              <th className="px-3 py-2 text-right font-medium">{t('Sandhya (dawn)', 'सन्ध्या')}</th>
              <th className="px-3 py-2 text-right font-medium">{t('Main part', 'मूल भाग')}</th>
              <th className="px-3 py-2 text-right font-medium">{t('Sandhyamsha (dusk)', 'सन्ध्यांश')}</th>
              <th className="px-3 py-2 text-right font-medium">{t('Total', 'जम्मा')}</th>
              <th className="px-3 py-2 text-center font-medium">{t('Dharma’s legs', 'धर्मका पाउ')}</th>
            </tr>
          </thead>
          <tbody>
            {YUGA_ROWS.map(r => (
              <tr key={r.en} className="border-b border-border/60 align-top">
                <td className="px-3 py-2 font-semibold">{lang === 'ne' ? r.ne : r.en}</td>
                <td className="px-3 py-2 text-right tabular-nums">{n(r.k * 36000)}<br /><span className="text-xs text-muted-foreground">{n(r.k * 100)} {t('divine', 'दिव्य')}</span></td>
                <td className="px-3 py-2 text-right tabular-nums">{n(r.k * 360000)}<br /><span className="text-xs text-muted-foreground">{n(r.k * 1000)} {t('divine', 'दिव्य')}</span></td>
                <td className="px-3 py-2 text-right tabular-nums">{n(r.k * 36000)}<br /><span className="text-xs text-muted-foreground">{n(r.k * 100)} {t('divine', 'दिव्य')}</span></td>
                <td className="px-3 py-2 text-right font-semibold tabular-nums">{n(r.k * 432000)}<br /><span className="text-xs font-normal text-muted-foreground">{n(r.k * 1200)} {t('divine', 'दिव्य')}</span></td>
                <td className="px-3 py-2 text-center tracking-widest">{'●'.repeat(r.legs)}<span className="opacity-25">{'●'.repeat(4 - r.legs)}</span></td>
              </tr>
            ))}
            <tr className="bg-primary/5">
              <td className="px-3 py-2 font-bold">{t('Mahayuga', 'महायुग')}</td>
              <td className="px-3 py-2 text-right tabular-nums">{n(360000)}</td>
              <td className="px-3 py-2 text-right tabular-nums">{n(3600000)}</td>
              <td className="px-3 py-2 text-right tabular-nums">{n(360000)}</td>
              <td className="px-3 py-2 text-right font-bold tabular-nums">{n(4320000)}<br /><span className="text-xs font-normal text-muted-foreground">{n(12000)} {t('divine', 'दिव्य')}</span></td>
              <td />
            </tr>
          </tbody>
        </table>
        <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">{t('Human (solar) years; below each, the same in divine years (× 360).', 'मानव (सौर) वर्षमा; प्रत्येकमुनि उही दिव्य वर्षमा (× ३६०)।')}</p>
      </div>
    </Reveal>
  )
}

function YugaClock() {
  const t = useT()
  const { lang } = useLang()
  return (
    <Topic id="yugas" eyebrow={EYEBROW[lang]} title={t('The Yuga Clock: From Kali to Brahma', 'युगको घडी: कलिदेखि ब्रह्मासम्म')}>
      <Prose>
        <Tr
          en={<>
            <p>The Puranic clock starts from a simple idea. One human year is <strong>one day and night of the devas</strong>: Uttarayan is their day, Dakshinayan their night (Manusmriti 1.67). So <strong>360 human years make one divine year</strong>. The Yugas are counted in these divine years.</p>
            <p>Manu describes the first age like this, and the rest follow the same pattern, each a quarter shorter:</p>
          </>}
          ne={<>
            <p>पुराणको घडी एउटा सरल विचारबाट सुरु हुन्छ। एक मानव वर्ष <strong>देवताको एक दिन-रात</strong> हो: उत्तरायण उनको दिन, दक्षिणायन उनको रात (मनुस्मृति १.६७)। त्यसैले <strong>३६० मानव वर्ष बराबर एक दिव्य वर्ष</strong>। युगहरू यिनै दिव्य वर्षमा गनिन्छन्।</p>
            <p>मनुले पहिलो युगलाई यसरी वर्णन गर्छन्, र बाँकी पनि यही ढाँचामा, प्रत्येक एक चौथाइ छोटो:</p>
          </>}
        />
      </Prose>
      <Verse sanskrit="चत्वार्याहुः सहस्राणि वर्षाणां तत्कृतं युगम्। तस्य तावच्छती सन्ध्या सन्ध्यांशश्च तथाविधः॥"
        meaning={t('“Four thousand years, they say, is the Krita age; its dawn has as many hundreds, and its dusk the same.” Manusmriti 1.69',
          '“चार हजार वर्षलाई कृत युग भनिन्छ; त्यसको सन्ध्या त्यति नै सय वर्षको, र सन्ध्यांश पनि त्यस्तै।” मनुस्मृति १.६९')} />
      <YugaTable />
      <Prose>
        <Tr
          en={<p>Then the units stack up. <strong>71 Mahayugas</strong> make a Manvantara, the reign of one Manu. <strong>14 Manvantaras</strong>, with a twilight (sandhi) as long as a Satya Yuga before the first and after each one, make a <strong>Kalpa</strong>: exactly 1,000 Mahayugas, one day of Brahma. His night is as long. 360 such days and nights make a Brahma year, and Brahma lives <strong>100 years</strong>. The Bhagavad Gita puts it in one line:</p>}
          ne={<p>अनि एकाइहरू थपिँदै जान्छन्। <strong>७१ महायुग</strong> बराबर एक मन्वन्तर, एक मनुको शासनकाल। <strong>१४ मन्वन्तर</strong>, पहिलोअघि र प्रत्येकपछि सत्ययुगजत्तिकै लामो सन्धिसहित, बराबर एक <strong>कल्प</strong>: ठ्याक्कै १,००० महायुग, ब्रह्माको एक दिन। उनको रात पनि त्यत्तिकै लामो। यस्ता ३६० दिन-रात बराबर एक ब्रह्म-वर्ष, र ब्रह्मा <strong>१०० वर्ष</strong> बाँच्छन्। भगवद्गीताले यसलाई एकै श्लोकमा भन्छ:</p>}
        />
      </Prose>
      <Verse sanskrit="सहस्रयुगपर्यन्तमहर्यद्ब्रह्मणो विदुः। रात्रिं युगसहस्रान्तां तेऽहोरात्रविदो जनाः॥"
        meaning={t('“Those who know that Brahma’s day lasts a thousand Yugas, and his night a thousand Yugas, truly know day and night.” Bhagavad Gita 8.17',
          '“ब्रह्माको दिन हजार युगसम्म र रात हजार युगसम्म रहन्छ भनी जान्नेहरू नै दिन र रात जान्ने हुन्।” भगवद्गीता ८.१७')} />
      <Figure caption={t('Each bar is the gold piece of the bar above it, blown up. Play to zoom from Brahma’s whole life down to the year we live in, or tap any level.',
        'हरेक पट्टी माथिको पट्टीको सुनौलो टुक्रालाई ठूलो पारेको हो। ब्रह्माको पूरा आयुदेखि हामी बाँचेको वर्षसम्म भित्र जान चलाउनुहोस्, वा कुनै पनि तहमा थिच्नुहोस्।')}>
        <YugaLadder />
      </Figure>

      <SubHeading>{t('The calculation sheet', 'हिसाब-पाना')}</SubHeading>
      <Prose>
        <Tr
          en={<p>Every number in this part can be worked out by hand. Here is each step, so you can check it yourself.</p>}
          ne={<p>यस भागका सबै अङ्क हातैले निकाल्न सकिन्छ। आफैँ जाँच्न सकियोस् भनेर यहाँ हरेक चरण छ।</p>}
        />
      </Prose>
      <Figure>
        <CalcSheet />
      </Figure>
      <Points items={[
        { Icon: BookOpen, title: t('Manusmriti 1.64–80', 'मनुस्मृति १.६४–८०'),
          body: t('Divine day and night (1.67), the four ages with their dawns and dusks (1.69–71), Brahma’s day of 1,000 such ages (1.72) and a Manvantara of 71 (1.79).',
            'दिव्य दिन-रात (१.६७), सन्ध्या र सन्ध्यांशसहित चार युग (१.६९–७१), हजार युगको ब्रह्माको दिन (१.७२) र ७१ युगको मन्वन्तर (१.७९)।') },
        { Icon: ScrollText, title: t('Surya Siddhanta 1.13–24', 'सूर्य सिद्धान्त १.१३–२४'),
          body: t('Gives the Mahayuga as 4,320,000 solar years outright, the Kalpa as 14 Manus with 15 sandhis, and how much of the Kalpa had passed.',
            'महायुगलाई सिधै ४३,२०,००० सौर वर्ष, कल्पलाई १५ सन्धिसहित १४ मनु, र कल्पको कति बितिसक्यो भनेर दिन्छ।') },
        { Icon: BookOpen, title: t('Vishnu Purana 1.3 · Bhagavata Purana 3.11', 'विष्णु पुराण १.३ · भागवत पुराण ३.११'),
          body: t('The same scheme from the smallest unit of time up to Brahma’s life of 100 years, and the two halves (parārdha) of that life.',
            'समयको सबैभन्दा सानो एकाइदेखि ब्रह्माको १०० वर्षको आयु र त्यस आयुका दुई परार्धसम्म उही प्रणाली।') },
        { Icon: Scale, title: t('Not every text agrees', 'सबै ग्रन्थ एकै मत छैनन्'),
          body: t('Aryabhata (499 CE) split the Mahayuga into four equal quarters of 1,080,000 years instead of 4 : 3 : 2 : 1. The numbers on this page follow the Puranas and the Surya Siddhanta.',
            'आर्यभट (ई. ४९९) ले महायुगलाई ४ : ३ : २ : १ को सट्टा १०,८०,००० वर्षका चार बराबर भागमा बाँडे। यस पानाका अङ्क पुराण र सूर्य सिद्धान्तअनुसार छन्।') },
      ]} />
    </Topic>
  )
}

// ─── 4. Where humanity stands ───────────────────────────────────────────────

function Meter({ label, pct, note, color }: { label: ReactNode; pct: number; note: ReactNode; color: string }) {
  const { lang } = useLang()
  const s = pct >= 10 ? pct.toFixed(2) : pct >= 0.1 ? pct.toFixed(2) : pct.toFixed(4)
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span className="text-foreground">{label}</span>
        <span className="font-semibold tabular-nums">{lang === 'ne' ? digits(s, 'ne') : s}%</span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full" style={{ width: `${Math.max(pct, 0.6)}%`, background: color }} />
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>
    </div>
  )
}

function WhereWeStand() {
  const t = useT()
  const { lang } = useLang()
  const n = (v: number) => fmt(v, lang)
  return (
    <Topic id="where-we-stand" eyebrow={EYEBROW[lang]} title={t('Where Humanity Stands', 'मानवता कहाँ उभिएको छ')}>
      <Prose>
        <Tr
          en={<p>Every time a priest begins a puja, the <em>sankalpa</em> states the date on this vast clock, before naming the place, the year, the month and the tithi:</p>}
          ne={<p>पुरोहितले पूजा सुरु गर्दा हरेकपटक <em>सङ्कल्प</em>ले ठाउँ, संवत्, महिना र तिथि भन्नुअघि यही विशाल घडीमा मिति बताउँछ:</p>}
        />
      </Prose>
      <Verse sanskrit="श्रीश्वेतवाराहकल्पे वैवस्वतमन्वन्तरे अष्टाविंशतितमे कलियुगे कलिप्रथमचरणे"
        meaning={t('“In the Shveta-Varaha Kalpa, in the Manvantara of Vaivasvata, in the Kali Yuga of the twenty-eighth (Mahayuga), in the first quarter of Kali…”',
          '“श्वेतवाराह कल्पमा, वैवस्वत मन्वन्तरमा, अठ्ठाइसौँ (महायुग) को कलियुगमा, कलिको पहिलो चरणमा…”')} />
      <Prose>
        <Tr
          en={<p>Read from the top down, that is: Brahma has lived <strong>50 years</strong> and is on the <strong>first day of his 51st year</strong>; that day is the Shveta-Varaha Kalpa; in it <strong>six Manus</strong> have passed and we live under the seventh, Vaivasvata; of his 71 Mahayugas, <strong>27 are over</strong>; and in the 28th, Satya, Treta and Dvapara are done, and Kali has run about <strong>{fmt(KALI_ELAPSED, 'en')} years</strong>. Adding it up (the sheet above has every step), <strong>{fmt(KALPA_ELAPSED, 'en')}</strong> years of this Kalpa have passed and <strong>{fmt(KALPA_REMAINING, 'en')}</strong> remain.</p>}
          ne={<p>माथिबाट तल पढ्दा: ब्रह्मा <strong>५० वर्ष</strong> बाँचिसके र <strong>५१औँ वर्षको पहिलो दिन</strong>मा छन्; त्यो दिन श्वेतवाराह कल्प हो; त्यसमा <strong>छ मनु</strong> बितिसके र हामी सातौँ, वैवस्वतको शासनमा छौँ; उनका ७१ महायुगमध्ये <strong>२७ सकिए</strong>; र २८औँमा सत्य, त्रेता र द्वापर सकिए, अनि कलिका करिब <strong>{fmt(KALI_ELAPSED, 'ne')} वर्ष</strong> बिते। जोड्दा (माथिको पानामा हरेक चरण छ), यस कल्पका <strong>{fmt(KALPA_ELAPSED, 'ne')}</strong> वर्ष बिते र <strong>{fmt(KALPA_REMAINING, 'ne')}</strong> बाँकी छन्।</p>}
        />
      </Prose>

      <Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-border bg-card p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><Tag kind="scr" /> {t('On the Puranic clock', 'पुराणको घडीमा')}</p>
            <Meter color="#d98a24" label={t('Brahma’s life', 'ब्रह्माको आयु')} pct={(BRAHMA_ELAPSED / BRAHMA_LIFE) * 100} note={t('just past halfway: the second parārdha has begun', 'आधा भर्खरै पार: दोस्रो परार्ध सुरु भयो')} />
            <Meter color="#d98a24" label={t('This Kalpa (Brahma’s day)', 'यो कल्प (ब्रह्माको दिन)')} pct={(KALPA_ELAPSED / KALPA) * 100} note={t(`${big9(KALPA_REMAINING, 'en')} years to go`, `${big9(KALPA_REMAINING, 'ne')} वर्ष बाँकी`)} />
            <Meter color="#d98a24" label={t('Vaivasvata Manvantara', 'वैवस्वत मन्वन्तर')} pct={(MANU_ELAPSED / MANVANTARA) * 100} note={t('7th of 14 Manus; 28th of 71 Mahayugas', '१४ मध्ये ७औँ मनु; ७१ मध्ये २८औँ महायुग')} />
            <Meter color="#d98a24" label={t('Kali Yuga', 'कलियुग')} pct={(KALI_ELAPSED / 432000) * 100} note={t(`${n(KALI_ELAPSED)} of 432,000 years: still in its dawn (sandhya)`, `४,३२,००० मध्ये ${n(KALI_ELAPSED)} वर्ष: अझै सन्ध्यामै`)} />
          </div>
          <div className="space-y-3 rounded-xl border border-border bg-card p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><Tag kind="obs" /> {t('On the scientific clock', 'विज्ञानको घडीमा')}</p>
            <Meter color="#4f8ae0" label={t('The Sun’s life as a normal star (~10 billion yrs)', 'सामान्य ताराका रूपमा सूर्यको आयु (~१० अर्ब वर्ष)')} pct={45.67} note={t('about 4.6 billion years in; it swells into a red giant in about 5 billion', 'करिब ४.६ अर्ब वर्ष बित्यो; करिब ५ अर्ब वर्षमा रातो दानव बन्छ')} />
            <Meter color="#4f8ae0" label={t('Earth’s time with liquid oceans (estimate)', 'तरल महासागरसहितको पृथ्वीको समय (अनुमान)')} pct={82} note={t('the brightening Sun may boil them in about 1 billion years', 'झन् चम्किलो हुँदै गएको सूर्यले करिब १ अर्ब वर्षमा तिनलाई उमाल्न सक्छ')} />
            <Meter color="#4f8ae0" label={t('Humans in Earth’s history', 'पृथ्वीको इतिहासमा मानिस')} pct={0.0066} note={t('300,000 of 4.54 billion years', '४.५४ अर्बमध्ये ३,००,००० वर्ष')} />
            <Meter color="#4f8ae0" label={t('One precession cycle since the zodiacs matched (285 CE)', 'राशिचक्र मिलेदेखि (ई. २८५) एक प्रिसेसन-चक्र')} pct={((THIS_YEAR - 285) / 25772) * 100} note={t('the ayanamsha is about 24° of 360°', 'अयनांश ३६० मध्ये करिब २४°')} />
          </div>
        </div>
      </Reveal>

      <SubHeading>{t('The assumptions behind these numbers', 'यी अङ्कका पछाडिका मान्यता')}</SubHeading>
      <Points items={[
        { Icon: Sigma, title: t('Kali began in 3102 BCE', 'कलि ई.पू. ३१०२ मा सुरु'),
          body: t('This epoch (18 February 3102 BCE) is used by the Surya Siddhanta and by Aryabhata, who wrote that 3,600 years of Kali had passed when he was 23 (499 CE). So Kali years = 3,101 + the CE year.',
            'यो आरम्भ (ई.पू. ३१०२ फेब्रुअरी १८) सूर्य सिद्धान्त र आर्यभटले प्रयोग गरेका हुन्; आर्यभटले आफू २३ वर्षको हुँदा (ई. ४९९) कलिका ३,६०० वर्ष बितेको लेखे। त्यसैले कलि वर्ष = ३,१०१ + ईस्वी वर्ष।') },
        { Icon: Sigma, title: t('A sandhi before the first Manu', 'पहिलो मनुअघि एक सन्धि'),
          body: t('The Surya Siddhanta puts a sandhi at the start of the Kalpa, so seven sandhis (not six) are over before the 7th Manu begins.',
            'सूर्य सिद्धान्तले कल्पको सुरुमै एक सन्धि राख्छ, त्यसैले सातौँ मनु सुरु हुनुअघि छ होइन, सात सन्धि सकिन्छन्।') },
        { Icon: Sigma, title: t('The three earlier Yugas count in full', 'अघिल्ला तीन युग पूरै गनिन्छन्'),
          body: t('The 3,888,000 years of Satya, Treta and Dvapara of this 28th Mahayuga must be added. Short summaries often skip this step and come out 3.9 million years too low.',
            'यस २८औँ महायुगका सत्य, त्रेता र द्वापरका ३८,८८,००० वर्ष जोड्नैपर्छ। छोटा सारांशले प्रायः यो चरण छुटाउँछन् र ३९ लाख वर्ष कम निकाल्छन्।') },
        { Icon: Sigma, title: t('The years are solar years', 'वर्षहरू सौर वर्ष हुन्'),
          body: t('All figures are in ordinary human (solar) years, using × 360 for divine years as the Surya Siddhanta does. Other traditions read the divine-year rule differently, as the next topic shows.',
            'सबै अङ्क साधारण मानव (सौर) वर्षमा छन्, सूर्य सिद्धान्तझैँ दिव्य वर्षका लागि × ३६० प्रयोग गरेर। अरू परम्पराले दिव्य वर्षको नियम फरक तरिकाले पढ्छन्, अर्को विषयमा देखिन्छ।') },
      ]} />
    </Topic>
  )
}

/** Remaining years in short words, for a meter note. */
function big9(v: number, lang: 'en' | 'ne') {
  return lang === 'ne' ? `${digits((v / 1e9).toFixed(2), 'ne')} अर्ब` : `${(v / 1e9).toFixed(2)} billion`
}

// ─── 5. Three clocks side by side ───────────────────────────────────────────

function ThreeClocks() {
  const t = useT()
  const { lang } = useLang()
  return (
    <Topic id="three-clocks" eyebrow={EYEBROW[lang]} title={t('Three Clocks Side by Side', 'तीन घडी सँगसँगै')}>
      <Prose>
        <Tr
          en={<p>These spans are too different to draw on an ordinary ruler: Brahma’s life is 12 billion times longer than one precession cycle. So the chart below uses a <strong>log scale</strong>: each step to the right is ten times longer than the one before. Switch between how long each span is, how long ago it began, and how long until it ends.</p>}
          ne={<p>यी अवधि साधारण रुलरमा कोर्न नसकिने गरी फरक छन्: ब्रह्माको आयु एक प्रिसेसन-चक्रभन्दा १२ अर्ब गुणा लामो छ। त्यसैले तलको चित्रले <strong>लग मापन</strong> प्रयोग गर्छ: दायाँतिरको हरेक खुड्किलो अघिल्लोभन्दा दस गुणा लामो। हरेक अवधि कति लामो छ, कति अघि सुरु भयो, र सकिन कति बाँकी छ भनेर फेर्नुहोस्।</p>}
        />
      </Prose>
      <Figure caption={t('Blue: measured by science. Amber: stated in scripture. Purple: a later interpretation. In “How long”, the last column divides each span by the one you choose.',
        'नीलो: विज्ञानले नापेको। पहेँलो: शास्त्रमा भनिएको। बैजनी: पछिको व्याख्या। “कति लामो” मा अन्तिम स्तम्भले हरेक अवधिलाई तपाईंले छानेकोले भाग गर्छ।')}>
        <TimeScales />
      </Figure>

      <SubHeading>{t('Sri Yukteswar’s 24,000-year cycle', 'श्री युक्तेश्वरको २४,००० वर्षे चक्र')}</SubHeading>
      <Prose>
        <Tr
          en={<p>In <em>The Holy Science</em> (1894), Sri Yukteswar Giri argued that the Yuga numbers had been misread. He took the 12,000 “divine years” of a Mahayuga as <strong>ordinary years</strong>, dropping the × 360, and set two such halves end to end: a descending arc from Satya down to Kali, then an ascending arc back up. He tied the cycle to the Sun’s motion and to the equinox, placed the lowest point at 499 CE, and held that the ascending Dvapara began in 1699. It is an influential reading, especially through Paramahansa Yogananda, but it is an <strong>interpretation</strong>: it is not what the Puranas or the Surya Siddhanta state, and their numbers cannot be turned into his without changing the rule for divine years.</p>}
          ne={<p><em>द होली साइन्स</em> (१८९४) मा श्री युक्तेश्वर गिरिले युगका अङ्क गलत पढिएको तर्क गरे। उनले महायुगका १२,००० “दिव्य वर्ष”लाई × ३६० हटाएर <strong>साधारण वर्ष</strong> माने, र त्यस्ता दुई आधा जोडे: सत्यदेखि कलिसम्म ओर्लने अवरोही चाप, अनि फेरि माथि उक्लने आरोही चाप। उनले यो चक्रलाई सूर्यको गति र विषुवसँग जोडे, सबैभन्दा तल्लो बिन्दु ई. ४९९ मा राखे, र आरोही द्वापर १६९९ मा सुरु भएको माने। विशेषगरी परमहंस योगानन्दमार्फत यो प्रभावशाली व्याख्या हो, तर यो <strong>व्याख्या</strong> नै हो: पुराण वा सूर्य सिद्धान्तले यो भन्दैनन्, र दिव्य वर्षको नियम नबदली तिनका अङ्क उनका अङ्कमा बदल्न सकिँदैन।</p>}
        />
      </Prose>
      <Figure caption={t('Top: Yukteswar’s cycle, with today marked. Bottom: one Puranic Mahayuga, on which the whole 24,000-year cycle is the thin purple sliver.',
        'माथि: आजको चिन्हसहित युक्तेश्वरको चक्र। तल: पुराणको एक महायुग, जसमा पूरा २४,००० वर्षे चक्र पातलो बैजनी धर्को मात्र हो।')}>
        <YukteswarCycle />
      </Figure>

      <SubHeading>{t('Numbers that look alike', 'उस्तै देखिने अङ्क')}</SubHeading>
      <Prose>
        <Tr
          en={<p>Put long lists of numbers next to each other and some will land close by chance. Here are the closest ones, with what each really is. None of them is evidence that one clock was built from the other.</p>}
          ne={<p>अङ्कका लामा सूची सँगसँगै राख्दा केही संयोगले नजिक पर्छन् नै। यहाँ सबैभन्दा नजिकका छन्, प्रत्येक वास्तवमा के हो भन्नेसहित। तीमध्ये कुनै पनि एउटा घडी अर्कोबाट बनाइएको प्रमाण होइन।</p>}
        />
      </Prose>
      <Claims items={[
        { kind: 'spec', title: t('Earth 4.54 billion · Kalpa 4.32 billion', 'पृथ्वी ४.५४ अर्ब · कल्प ४.३२ अर्ब'),
          body: t('Within 5% of each other. But a Kalpa is said to be the span of the worlds’ creation, while the universe itself is 13.8 billion years old, 3.2 Kalpas. And by the Puranic count this Kalpa began 1.97 billion years ago, when Earth was already 2.5 billion years old.',
            'एकअर्काको ५% भित्र। तर कल्पलाई लोक-सृष्टिको अवधि भनिन्छ, जबकि ब्रह्माण्ड आफैँ १३.८ अर्ब वर्ष, अर्थात् ३.२ कल्प, पुरानो छ। र पुराणको गन्तीअनुसार यो कल्प १.९७ अर्ब वर्षअघि सुरु भयो, जब पृथ्वी २.५ अर्ब वर्ष पुरानो भइसकेको थियो।') },
        { kind: 'spec', title: t('Kalpa 45.67% passed · the Sun about 46% through its life', 'कल्पको ४५.६७% बित्यो · सूर्यको आयुको करिब ४६%'),
          body: t('A striking coincidence, but the Sun’s 10-billion-year lifetime is itself a rounded model estimate. The two percentages measure unrelated things.',
            'अचम्मको संयोग, तर सूर्यको १० अर्ब वर्षे आयु आफैँ राउन्ड गरिएको मोडेलको अनुमान हो। दुवै प्रतिशतले असम्बन्धित कुरा नाप्छन्।') },
        { kind: 'obs', title: t('432,000 outside India', 'भारतबाहिर ४,३२,०००'),
          body: t('The Babylonian priest Berossus (3rd century BCE) gave 432,000 years for the kings before the flood: 120 periods of 3,600. This shows the number was shared across ancient cultures that counted in sixties; it says nothing about the sky.',
            'बेबिलोनी पुरोहित बेरोसस (ई.पू. तेस्रो शताब्दी) ले बाढीअघिका राजाहरूका लागि ४,३२,००० वर्ष दिए: ३,६०० का १२० अवधि। यसले साठीको गन्ती गर्ने प्राचीन संस्कृतिहरूमा यो अङ्क साझा थियो भन्ने देखाउँछ; आकाशबारे केही भन्दैन।') },
        { kind: 'spec', title: t('15 sandhis = 25,920,000 · the “Great Year” of 25,920', '१५ सन्धि = २,५९,२०,००० · २५,९२० को “महावर्ष”'),
          body: t('The same digits, a thousand times apart. 25,920 is precession rounded to 72 years a degree; the measured value is 25,772. The Puranas do not connect the sandhis with precession.',
            'उही अङ्क, हजार गुणाको फरक। २५,९२० भनेको डिग्रीको ७२ वर्षमा राउन्ड गरिएको प्रिसेसन हो; नापिएको मान २५,७७२ हो। पुराणले सन्धिलाई प्रिसेसनसँग जोड्दैनन्।') },
        { kind: 'spec', title: t('Brahma’s day and night 8.64 billion · 86,400 seconds in a day', 'ब्रह्माको दिन-रात ८.६४ अर्ब · दिनमा ८६,४०० सेकेन्ड'),
          body: t('Both come from multiplying by 60s, 12s and 360s, so they share digits. That is arithmetic, not astronomy.',
            'दुवै ६०, १२ र ३६० ले गुणन गरेर आउँछन्, त्यसैले अङ्क मिल्छन्। यो अङ्कगणित हो, खगोल होइन।') },
      ]} />
      <KeyIdea title={t('How to hold the three clocks', 'तीन घडीलाई कसरी बुझ्ने')}>
        <Tr
          en={<p>The <strong>scientific</strong> clock is measured and keeps being tested. The <strong>precession</strong> clock is real, it is the reason for the ayanamsha, and Jyotish has tracked it for centuries. The <strong>Yuga</strong> clock is a teaching about cosmic order and the slow rise and fall of dharma, kept with careful arithmetic. Each is meaningful on its own terms. They do not need to match each other to be valuable, and the course will not pretend that they do.</p>}
          ne={<p><strong>विज्ञान</strong>को घडी नापिएको हो र बारम्बार जाँचिन्छ। <strong>प्रिसेसन</strong>को घडी वास्तविक हो, अयनांशको कारण यही हो, र ज्योतिषले शताब्दीयौँदेखि यसको हिसाब राखेको छ। <strong>युग</strong>को घडी ब्रह्माण्डीय व्यवस्था र धर्मको बिस्तारै उकाली-ओरालीबारेको शिक्षा हो, सावधान अङ्कगणितसहित राखिएको। प्रत्येक आफ्नै आधारमा अर्थपूर्ण छ। मूल्यवान हुन तिनले एकअर्कासँग मिल्नैपर्दैन, र यो पाठ्यक्रमले मिल्छ भन्ने बहाना गर्दैन।</p>}
        />
      </KeyIdea>
      <Points items={[
        { Icon: Telescope, title: t('Science sources', 'विज्ञानका स्रोत'),
          body: t('Planck Collaboration 2018 (age 13.787 ± 0.020 Gyr); Connelly et al. 2012, Science (Solar System 4.567 Gyr); Dalrymple 2001 (Earth 4.54 ± 0.05 Gyr); IAU 2006 precession, Capitaine et al. 2003 (50.29″/yr); NASA Webb mission (early galaxies).',
            'प्लाङ्क सहकार्य २०१८ (उमेर १३.७८७ ± ०.०२० अर्ब वर्ष); कोनेली र अरू २०१२, साइन्स (सौर्यमण्डल ४.५६७ अर्ब); डाल्रिम्पल २००१ (पृथ्वी ४.५४ ± ०.०५ अर्ब); IAU २००६ प्रिसेसन, कापितेन र अरू २००३ (५०.२९″/वर्ष); NASA वेब मिसन (प्रारम्भिक आकाशगंगा)।') },
        { Icon: BookOpen, title: t('Textual sources', 'ग्रन्थ स्रोत'),
          body: t('Manusmriti 1.64–80; Surya Siddhanta 1.13–24 and 3.9–12; Vishnu Purana 1.3; Bhagavata Purana 3.11; Bhagavad Gita 8.17; Aryabhatiya 3.10; Sri Yukteswar, The Holy Science (1894).',
            'मनुस्मृति १.६४–८०; सूर्य सिद्धान्त १.१३–२४ र ३.९–१२; विष्णु पुराण १.३; भागवत पुराण ३.११; भगवद्गीता ८.१७; आर्यभटीय ३.१०; श्री युक्तेश्वर, द होली साइन्स (१८९४)।') },
      ]} />
    </Topic>
  )
}
