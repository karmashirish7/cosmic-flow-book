import { Ear, EyeOff, Gem, HandHeart, Leaf, MessageCircleHeart, ScrollText, ShieldCheck, Sparkles, Sun, Users, Lock, ClipboardList, UserCheck, BookOpenCheck, HelpCircle } from 'lucide-react'
import { Topic, Prose, KeyIdea, Figure, Scrolly, Reveal } from '@/course/kit'
import { Tr, useT } from '@/i18n/language'
import { Points, SubHeading, TwoSides, Verse } from '@/course/kit'
import { KarmaCycle, FateAndEffort, ArcherScene, SeedToFruit, ChoicesShapeBhagya } from './visuals/karma'
import { SeatingDiagram, WhenToConsult } from './visuals/ethics'

// ─── 6. Bhagya vs karma ──────────────────────────────────────────────────────

export function BhagyaVsKarma() {
  const t = useT()
  return (
    <Topic id="bhagya-karma" eyebrow={t('Topic 6', 'विषय ६')} title={t('Bhagya and Karma', 'भाग्य र कर्म')}>
      <Prose>
        <Tr
          en={<>
            <p><strong>Karma</strong> comes from the root <em>kri</em>, to do. It means every action of body, speech and mind, and also the result each action brings. <strong>Bhagya</strong> is what comes to us without seeming to be chosen now: the family we are born into, our body, a sudden gain or a sudden loss.</p>
            <p>Many people think astrology is about fate. In truth Jyotish rests entirely on karma, and its law is simple: <em>as you sow, so you reap.</em> Bhagya and karma are not opposites. Bhagya is karma that has ripened.</p>
          </>}
          ne={<>
            <p><strong>कर्म</strong> शब्द <em>कृ</em> धातुबाट बनेको हो, जसको अर्थ गर्नु हो। यसले शरीर, वचन र मनले गरिने हरेक कामलाई, र त्यसले ल्याउने फललाई पनि जनाउँछ। <strong>भाग्य</strong> भनेको अहिले छानेको जस्तो नदेखिने गरी हामीकहाँ आउने कुरा हो: जन्मेको परिवार, शरीर, अचानकको लाभ वा अचानकको हानि।</p>
            <p>धेरैले ज्योतिषलाई भाग्य वा नियतिको विषय ठान्छन्। वास्तवमा ज्योतिष पूर्ण रूपमा कर्ममा आधारित छ, र यसको नियम सरल छ: <em>जस्तो रोप्यो, त्यस्तै फल्छ।</em> भाग्य र कर्म उल्टा होइनन्। भाग्य भनेको पाकेको कर्म हो।</p>
          </>}
        />
      </Prose>

      <Figure caption={t('Every action leaves a seed; time ripens it; the fruit arrives as bhagya; and how we meet that fruit is the next action.',
        'हरेक कर्मले बीउ छोड्छ; समयले पकाउँछ; फल भाग्य बनेर आउँछ; र त्यो फललाई हामी कसरी भेट्छौं, त्यही अर्को कर्म हो।')}>
        <KarmaCycle />
      </Figure>

      <SubHeading>{t('Bhagya and effort together', 'भाग्य र पुरुषार्थ सँगै')}</SubHeading>
      <Prose>
        <Tr
          en={<p>Jyotish never says fate alone decides. It teaches a balance between bhagya (prarabdha) and purushartha (present effort). Try the four combinations.</p>}
          ne={<p>ज्योतिषले भाग्यले मात्र सबै तय गर्छ भन्दैन। यसले भाग्य (प्रारब्ध) र पुरुषार्थ (वर्तमान प्रयत्न) बीचको सन्तुलन सिकाउँछ। चारै संयोजन चलाएर हेर्नुहोस्।</p>}
        />
      </Prose>
      <Figure>
        <FateAndEffort />
      </Figure>
    </Topic>
  )
}

// ─── 7. Types of karma ───────────────────────────────────────────────────────

export function TypesOfKarma() {
  const t = useT()
  return (
    <Topic id="types-of-karma" eyebrow={t('Topic 7', 'विषय ७')} title={t('The Kinds of Karma', 'कर्मका प्रकार')}>
      <Prose>
        <Tr
          en={<p>The tradition explains karma with the picture of an archer. Scroll to meet each kind.</p>}
          ne={<p>परम्पराले कर्मलाई एक धनुर्धारीको चित्रबाट बुझाउँछ। हरेक प्रकार चिन्न तल स्क्रोल गर्नुहोस्।</p>}
        />
      </Prose>

      <Scrolly
        steps={[
          <Tr key="0"
            en={<><h4 className="font-serif text-lg font-semibold text-primary">Sanchita karma</h4><p className="mt-1">The quiver holds every arrow the archer has ever made. Sanchita is the whole store of karma gathered over countless past lives, far more than one life could use. The birth chart does not show all of it.</p><p className="mt-2 text-sm text-muted-foreground">Like the photos on a phone built up over years: thousands are stored, but only a few are on the screen today.</p></>}
            ne={<><h4 className="font-serif text-lg font-semibold text-primary">सञ्चित कर्म</h4><p className="mt-1">ठोक्रोमा धनुर्धारीले बनाएका सबै तीर छन्। सञ्चित भनेको अनगिन्ती पूर्वजन्ममा जम्मा भएको कर्मको पूरै भण्डार हो, एक जन्मले प्रयोग गर्न सक्नेभन्दा धेरै। कुण्डलीले यो सबै देखाउँदैन।</p><p className="mt-2 text-sm text-muted-foreground">वर्षौंदेखि फोनमा जम्मा भएका फोटो जस्तै: हजारौं सुरक्षित छन्, तर आज स्क्रिनमा केही मात्र देखिन्छन्।</p></>} />,
          <Tr key="1"
            en={<><h4 className="font-serif text-lg font-semibold text-primary">Prarabdha karma</h4><p className="mt-1">An arrow already flying cannot be called back. Prarabdha is the part of sanchita that has ripened for this life. It is what we call bhagya, and it is what the birth chart shows.</p><p className="mt-2 text-sm text-muted-foreground">The family you were born into, your body, your mother tongue, a talent that showed in childhood, a sudden windfall or accident.</p></>}
            ne={<><h4 className="font-serif text-lg font-semibold text-primary">प्रारब्ध कर्म</h4><p className="mt-1">छुटिसकेको तीर फर्काउन सकिँदैन। प्रारब्ध भनेको सञ्चितको त्यो भाग हो जुन यो जन्ममा भोग्न पाकेर आएको छ। यसैलाई भाग्य भनिन्छ, र कुण्डलीले यही देखाउँछ।</p><p className="mt-2 text-sm text-muted-foreground">जन्मेको परिवार, शरीर, मातृभाषा, बाल्यकालमै देखिएको प्रतिभा, अचानकको लाभ वा दुर्घटना।</p></>} />,
          <Tr key="2"
            en={<><h4 className="font-serif text-lg font-semibold text-primary">Kriyamana karma</h4><p className="mt-1">The arrow in your hand is still yours to aim. Kriyamana is what you do now, by your own free will. If everything were fixed, Jyotish would have no remedies, and it has many.</p><p className="mt-2 text-sm text-muted-foreground">Today you choose to study or to scroll, to help or to hurt, to save or to waste.</p></>}
            ne={<><h4 className="font-serif text-lg font-semibold text-primary">क्रियमाण कर्म</h4><p className="mt-1">हातको तीर कता ताक्ने भन्ने अझै तपाईंकै हातमा छ। क्रियमाण भनेको आफ्नै स्वतन्त्र इच्छाले अहिले गरिने कर्म हो। सबै कुरा पहिल्यै तय भएको भए ज्योतिषमा उपाय नै हुँदैनथे, तर धेरै उपाय छन्।</p><p className="mt-2 text-sm text-muted-foreground">आज तपाईं पढ्ने कि मोबाइल चलाउने, सहयोग गर्ने कि चोट दिने, बचाउने कि खेर फाल्ने भनेर छान्नुहुन्छ।</p></>} />,
          <Tr key="3"
            en={<><h4 className="font-serif text-lg font-semibold text-primary">Agami karma</h4><p className="mt-1">Where that new arrow lands is agami: the future fruit of today’s actions. It goes back into the quiver and becomes the prarabdha of a later time, or a later life.</p><p className="mt-2 text-sm text-muted-foreground">A teenager practises the madal every evening for years. The skill, the stage and the respect that come later are agami.</p></>}
            ne={<><h4 className="font-serif text-lg font-semibold text-primary">आगामी कर्म</h4><p className="mt-1">त्यो नयाँ तीर जहाँ पुग्छ, त्यो आगामी हो: आजको कर्मको भविष्यको फल। यो फेरि ठोक्रोमै फर्किन्छ र पछिको समय वा अर्को जन्मको प्रारब्ध बन्छ।</p><p className="mt-2 text-sm text-muted-foreground">एक किशोरले वर्षौंसम्म हरेक साँझ मादल अभ्यास गर्छ। पछि आउने सीप, मञ्च र सम्मान आगामी हुन्।</p></>} />,
        ]}
        visual={step => <ArcherScene step={step} />}
      />

      <Reveal>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-secondary text-left">
              <tr>
                <th className="p-3">{t('Kind', 'प्रकार')}</th>
                <th className="p-3">{t('What it is', 'के हो')}</th>
                <th className="p-3">{t('In Jyotish', 'ज्योतिषमा')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr><td className="p-3 font-semibold">{t('Sanchita', 'सञ्चित')}</td><td className="p-3">{t('Everything stored from past lives', 'पूर्वजन्मदेखि जम्मा भएको सबै')}</td><td className="p-3 text-muted-foreground">{t('Not visible in the chart; the soul’s whole account', 'कुण्डलीमा देखिँदैन; आत्माको पूरै हिसाब')}</td></tr>
              <tr><td className="p-3 font-semibold">{t('Prarabdha', 'प्रारब्ध')}</td><td className="p-3">{t('The share ripened for this life', 'यो जन्मका लागि पाकेको भाग')}</td><td className="p-3 text-muted-foreground">{t('The birth chart itself: hard to change', 'जन्मकुण्डली नै: बदल्न गाह्रो')}</td></tr>
              <tr><td className="p-3 font-semibold">{t('Kriyamana', 'क्रियमाण')}</td><td className="p-3">{t('What you do now, freely', 'अहिले स्वतन्त्र रूपमा गरिने कर्म')}</td><td className="p-3 text-muted-foreground">{t('Effort and remedies', 'पुरुषार्थ र उपाय')}</td></tr>
              <tr><td className="p-3 font-semibold">{t('Agami', 'आगामी')}</td><td className="p-3">{t('The future fruit of today’s acts', 'आजको कर्मको भविष्यको फल')}</td><td className="p-3 text-muted-foreground">{t('Tomorrow’s bhagya, being written now', 'अहिले लेखिँदै गरेको भोलिको भाग्य')}</td></tr>
            </tbody>
          </table>
        </div>
      </Reveal>

      <KeyIdea>
        {t('What you do today goes into the store, and returns as the bhagya of tomorrow. That is why we say we are the makers of our own fate.',
          'आज गरेको कर्म भण्डारमा जान्छ, र भोलिको भाग्य बनेर फर्किन्छ। त्यसैले भनिन्छ: हामी आफ्नो भाग्यका निर्माता आफैं हौं।')}
      </KeyIdea>
    </Topic>
  )
}

// ─── 8. Bhagya is past karma ─────────────────────────────────────────────────

export function BhagyaIsPastKarma() {
  const t = useT()
  return (
    <Topic id="past-karma" eyebrow={t('Topic 8', 'विषय ८')} title={t('Your Bhagya is Your Past Karma', 'तपाईंको भाग्य तपाईंकै विगतको कर्म हो')}>
      <Prose>
        <Tr
          en={<>
            <p>Two babies are born in the same hospital on the same morning. One goes home to comfort, the other to hardship. Why? Jyotish answers: each arrives carrying a different prarabdha.</p>
            <p>The kundali is the <strong>blueprint of prarabdha</strong>. At the first breath, the grahas show the account carried over from past lives. Strong grahas and good yogas are the fruit of past good deeds (<em>punya</em>). Weak or afflicted grahas show past wrongs (<em>paap</em>), or lessons left unfinished.</p>
          </>}
          ne={<>
            <p>एउटै अस्पतालमा, एउटै बिहान दुई बच्चा जन्मिन्छन्। एउटा सुखमा घर फर्किन्छ, अर्को अभावमा। किन? ज्योतिषको उत्तर: दुवै फरक प्रारब्ध बोकेर आएका हुन्।</p>
            <p>कुण्डली <strong>प्रारब्धको खाका (ब्लुप्रिन्ट)</strong> हो। पहिलो सासमै ग्रहहरूले पूर्वजन्मबाट सरेर आएको हिसाब देखाउँछन्। बलिया ग्रह र राम्रा योग विगतका सत्कर्म (<em>पुण्य</em>) का फल हुन्। कमजोर वा पीडित ग्रहले विगतका दुष्कर्म (<em>पाप</em>) वा अधुरा पाठ देखाउँछन्।</p>
          </>}
        />
      </Prose>

      <Verse
        sanskrit="अवश्यमेव भोक्तव्यं कृतं कर्म शुभाशुभम्"
        meaning={t('“The karma we have done, good or bad, must surely be lived.” A well-known Sanskrit saying.', '“गरिएको शुभ वा अशुभ कर्मको फल अवश्य भोग्नुपर्छ।” प्रसिद्ध संस्कृत सूक्ति।')}
      />

      <Scrolly
        steps={[
          <Tr key="0"
            en={<p>In a past life, an action is done. Kind or cruel, honest or false, it leaves a seed.</p>}
            ne={<p>कुनै पूर्वजन्ममा एउटा कर्म गरिन्छ। दयालु वा क्रूर, इमानदार वा झुटो, त्यसले एउटा बीउ छोड्छ।</p>} />,
          <Tr key="1"
            en={<p>The seed lies underground through time, even across lifetimes. Nothing seems to happen, but it is ripening.</p>}
            ne={<p>बीउ समयसम्म, जन्मौंजन्मसम्म पनि, जमिनमुनि रहन्छ। केही भइरहेको जस्तो देखिँदैन, तर त्यो पाकिरहेको हुन्छ।</p>} />,
          <Tr key="2"
            en={<p>In this life the tree bears fruit: some sweet, some bitter. That fruit is what we call bhagya. The kundali shows which fruits are on the tree, and the dashas show when each one ripens.</p>}
            ne={<p>यो जन्ममा रूखमा फल लाग्छ: केही गुलिया, केही तीता। त्यही फललाई हामी भाग्य भन्छौं। कुण्डलीले रूखमा कस्ता फल छन् भनेर, र दशाले कुन फल कहिले पाक्छ भनेर देखाउँछ।</p>} />,
          <Tr key="3"
            en={<p>Every fruit holds new seeds. How you meet your bhagya, with patience or bitterness, generosity or greed, plants the next crop.</p>}
            ne={<p>हरेक फलभित्र नयाँ बीउ हुन्छ। आफ्नो भाग्यलाई धैर्य वा तीतोपन, उदारता वा लोभ, कसरी भेट्नुहुन्छ, त्यसैले अर्को बाली रोप्छ।</p>} />,
        ]}
        visual={step => <SeedToFruit step={step} />}
      />

      <SubHeading>{t('Light and heavy prarabdha', 'हलुका र भारी प्रारब्ध')}</SubHeading>
      <Points items={[
        {
          Icon: Leaf,
          title: t('Light prarabdha', 'हलुका प्रारब्ध'),
          body: t('If a graha is only a little weak, present karma (honest effort, mantra, charity) can clearly improve its results. Like a mild cough that rest and care can clear up.',
            'ग्रह अलिकति मात्र कमजोर छ भने वर्तमान कर्म (इमानदार मेहनत, मन्त्र, दान) ले त्यसको फल स्पष्ट रूपमा सुधार्न सक्छ। आराम र हेरचाहले निको हुने सामान्य खोकी जस्तै।'),
        },
        {
          Icon: ShieldCheck,
          title: t('Heavy prarabdha', 'भारी प्रारब्ध'),
          body: t('A severe affliction has to be lived through. Even then, present karma works like a well-built roof in the monsoon: the rain still falls, but the house stays dry.',
            'गम्भीर दोष भोगेरै सकाउनुपर्छ। तैपनि वर्तमान कर्मले मनसुनमा राम्ररी बनेको छाना जस्तो काम गर्छ: पानी त पर्छ, तर घर सुक्खा रहन्छ।'),
        },
      ]} />
    </Topic>
  )
}

// ─── 9. Creating future bhagya ───────────────────────────────────────────────

export function CreateYourBhagya() {
  const t = useT()
  return (
    <Topic id="create-bhagya" eyebrow={t('Topic 9', 'विषय ९')} title={t('Creating Your Future Bhagya', 'आफ्नो भविष्यको भाग्य आफैं बनाउनुहोस्')}>
      <Prose>
        <Tr
          en={<>
            <p>The kundali is a map, not a verdict. It shows the roads, the climbs and the potholes. Which road you take, how fast you go, and how you steer round a pothole depend on kriyamana karma: your free will, now.</p>
            <p>Remedies, too, are present karma. Puja, mantra, charity, fasting or wearing a stone do not erase the past; they add new good karma that softens it. Like warm clothes in winter: the cold is still there, but it no longer hurts you.</p>
          </>}
          ne={<>
            <p>कुण्डली नक्सा हो, फैसला होइन। यसले बाटो, उकालो र खाल्डा देखाउँछ। कुन बाटो लिने, कति छिटो हिँड्ने र खाल्डो कसरी छल्ने भन्ने कुरा क्रियमाण कर्ममा, अर्थात् अहिलेको तपाईंको स्वतन्त्र इच्छामा भर पर्छ।</p>
            <p>उपाय पनि वर्तमान कर्म नै हुन्। पूजा, मन्त्र, दान, व्रत वा रत्नले विगत मेटाउँदैनन्; नयाँ असल कर्म थपेर त्यसको असर नरम पार्छन्। जाडोमा न्यानो लुगा जस्तै: चिसो त रहन्छ, तर दुख्दैन।</p>
          </>}
        />
      </Prose>

      <Points cols={3} items={[
        { Icon: Sparkles, title: t('Honest effort', 'इमानदार मेहनत'), body: t('Purushartha is the most powerful remedy of all.', 'पुरुषार्थ सबैभन्दा शक्तिशाली उपाय हो।') },
        { Icon: HandHeart, title: t('Seva and daan', 'सेवा र दान'), body: t('Serving and giving plant punya that ripens later.', 'सेवा र दानले पछि फल्ने पुण्य रोप्छन्।') },
        { Icon: Sun, title: t('Sadhana', 'साधना'), body: t('Mantra, prayer and meditation steady the mind that receives the grahas.', 'मन्त्र, प्रार्थना र ध्यानले ग्रह ग्रहण गर्ने मनलाई स्थिर बनाउँछन्।') },
        { Icon: Users, title: t('Good company', 'सत्संग'), body: t('The people around you shape the choices you make.', 'वरिपरिका मानिसले तपाईंका छनोटलाई आकार दिन्छन्।') },
        { Icon: ShieldCheck, title: t('Avoiding harm', 'हानिबाट टाढा'), body: t('Each harm avoided is a bitter seed not sown.', 'टारिएको हरेक हानि नरोपिएको तीतो बीउ हो।') },
        { Icon: Leaf, title: t('Gratitude', 'कृतज्ञता'), body: t('Meeting good fortune with thanks keeps it from turning into pride.', 'सौभाग्यलाई कृतज्ञतासाथ भेट्दा त्यो घमण्डमा बदलिँदैन।') },
      ]} />

      <Figure caption={t('Pick a situation, then a response, and see the seed it plants.', 'एउटा परिस्थिति, त्यसपछि प्रतिक्रिया छान्नुहोस्, र त्यसले रोप्ने बीउ हेर्नुहोस्।')}>
        <ChoicesShapeBhagya />
      </Figure>

      <KeyIdea>
        {t('The chart shows the cards you were dealt. How you play them is yours.', 'कुण्डलीले तपाईंले पाएका पत्ता देखाउँछ। ती कसरी खेल्ने, त्यो तपाईंको हातमा छ।')}
      </KeyIdea>
    </Topic>
  )
}

// ─── 10. The astrologer's ethics ─────────────────────────────────────────────

export function AstrologerEthics() {
  const t = useT()
  return (
    <Topic id="ethics" eyebrow={t('Topic 10', 'विषय १०')} title={t('The Astrologer’s Ethics', 'ज्योतिषीको आचार संहिता')}>
      <Prose>
        <Tr
          en={<p>Jyotish is a vast and deep subject. Learning it takes determination, patience and daily practice, and practising it carries responsibility, because people come to an astrologer at their most anxious. The tradition sets out clear rules.</p>}
          ne={<p>ज्योतिष विशाल र गहिरो विषय हो। यो सिक्न दृढ इच्छाशक्ति, धैर्य र नियमित अभ्यास चाहिन्छ, र यसको अभ्यासमा जिम्मेवारी हुन्छ, किनभने मानिस सबैभन्दा चिन्तित बेलामा ज्योतिषीकहाँ आउँछन्। परम्पराले स्पष्ट नियम तोकेको छ।</p>}
        />
      </Prose>

      <SubHeading>{t('Character', 'चरित्र')}</SubHeading>
      <Points items={[
        { Icon: MessageCircleHeart, title: t('Truthful speech', 'सत्य वचन'), body: t('One who does not lie in daily life speaks predictions that come true more often. Truth in small things gives weight to the big ones.', 'दैनिक जीवनमा झुटो नबोल्नेको फलादेश बढी मिल्छ। साना कुरामा सत्यले ठूला कुरालाई वजन दिन्छ।') },
        { Icon: Leaf, title: t('A sattvic life', 'सात्त्विक जीवन'), body: t('Pure food, no alcohol, a clean body, and touching a chart only when clean.', 'शुद्ध भोजन, मदिराबाट टाढा, सफा शरीर, र सफा भएर मात्र कुण्डली छुने।') },
        { Icon: Sun, title: t('Daily sadhana', 'दैनिक साधना'), body: t('Gayatri mantra or the japa of one’s ishta devata, with meditation, keeps intuition sharp.', 'गायत्री मन्त्र वा इष्टदेवको जप र ध्यानले अन्तर्ज्ञान तीक्ष्ण राख्छ।') },
        { Icon: BookOpenCheck, title: t('Humility', 'विनम्रता'), body: t('No pride of "what I say will happen". The astrologer reads the signs; the fruit is given by the divine.', '"मैले भनेकै हुन्छ" भन्ने अहंकार नराख्ने। ज्योतिषीले संकेत मात्र पढ्ने हो; फल दिने ईश्वर हुन्।') },
      ]} />

      <SubHeading>{t('With the person who comes', 'जातकसँग')}</SubHeading>
      <TwoSides
        good={{
          title: t('Always', 'सधैं'),
          items: [
            t('Listen fully and calmly. An astrologer should be half doctor, half counsellor.', 'पूरा र शान्त भएर सुन्ने। ज्योतिषी आधा डाक्टर, आधा परामर्शदाता हुनुपर्छ।'),
            t('Tell the truth, but gently, and with a way forward.', 'सत्य भन्ने, तर नम्रतासाथ र समाधानसहित।'),
            t('In a hard dasha, build hope: "this period will pass, and it is making you stronger".', 'कठिन दशामा आशा जगाउने: "यो समय बित्छ, र यसले तपाईंलाई बलियो बनाउँदैछ"।'),
            t('Offer free, practical remedies: mantra, charity, planting trees, better habits.', 'निःशुल्क र व्यावहारिक उपाय सुझाउने: मन्त्र, दान, बिरुवा रोप्ने, बानी सुधार्ने।'),
          ],
        }}
        bad={{
          title: t('Never', 'कहिल्यै होइन'),
          items: [
            t('Frighten: no "you will die young" or "you will be ruined".', 'डर देखाउने: "तपाईंको अल्पायु छ" वा "तपाईं सडकमा आउनुहुन्छ" भन्ने होइन।'),
            t('Sell fear: "do this puja or there will be an accident".', 'डर बेच्ने: "यो पूजा नगरे दुर्घटना हुन्छ" भन्ने।'),
            t('Push costly stones or pujas worth lakhs on people who cannot afford them.', 'नसक्नेलाई महँगा रत्न वा लाखौंको पूजा थोपर्ने।'),
            t('Share what a chart reveals (private matters, weaknesses, secrets) with anyone else.', 'कुण्डलीबाट थाहा भएका निजी कुरा, कमजोरी वा गोप्य कुरा अरूलाई भन्ने।'),
          ],
        }}
      />

      <SubHeading>{t('Before opening a chart', 'कुण्डली खोल्नुअघि')}</SubHeading>
      <Prose>
        <Tr
          en={<p>The astrologer sits facing east or north, on a clean seat, ideally of wool or kusha grass. Before opening the chart they remember their ishta devata, Lord Ganesha and the nine grahas, with a short mantra such as <em>ॐ गं गणपतये नमः</em>. They also notice the omens (<em>shakuna</em>) of the moment: the client’s first words, what they wear, a sound nearby such as a bell, a bird or a sneeze. Tradition reads these as quick signs of how the reading will go.</p>}
          ne={<p>ज्योतिषी पूर्व वा उत्तर फर्केर, सफा आसनमा, सम्भव भए ऊन वा कुशको आसनमा बस्छन्। कुण्डली खोल्नुअघि इष्टदेव, भगवान गणेश र नवग्रहलाई <em>ॐ गं गणपतये नमः</em> जस्तो छोटो मन्त्रले सम्झन्छन्। त्यस क्षणका शकुन पनि ख्याल गर्छन्: जातकको पहिलो बोली, लगाएको लुगा, नजिकको आवाज (घण्टी, चरा वा हाच्छिउँ)। परम्परामा यिनलाई फलादेश कस्तो हुन्छ भन्ने तत्काल संकेत मानिन्छ।</p>}
        />
      </Prose>
      <Figure caption={t('Switch between the two seating plans.', 'दुई बसाइ व्यवस्था बदलेर हेर्नुहोस्।')}>
        <SeatingDiagram />
      </Figure>

      <SubHeading>{t('When to read a chart', 'कुण्डली कहिले हेर्ने')}</SubHeading>
      <Figure caption={t('Green is favoured, amber is traditionally avoided for a general reading.', 'हरियो शुभ, पहेँलो सामान्य फलादेशका लागि परम्परागत रूपमा टारिने।')}>
        <WhenToConsult />
      </Figure>

      <SubHeading>{t('Dakshina', 'दक्षिणा')}</SubHeading>
      <Prose>
        <Tr
          en={<p>Tradition holds that guidance taken empty-handed does not bear full fruit, so the seeker offers <strong>dakshina</strong> (guru-bhet) out of respect for the knowledge. The scriptures never fix an amount. Whatever a person can give with sincerity is true dakshina, and it need not be money: grain, cloth or fruit offered with respect is just as valid.</p>}
          ne={<p>परम्परा अनुसार खाली हात लिएको मार्गदर्शनले पूरा फल दिँदैन, त्यसैले ज्ञानको आदरस्वरूप <strong>दक्षिणा</strong> (गुरुभेट) चढाइन्छ। शास्त्रले कहिल्यै रकम तोक्दैन। आफ्नो गच्छेअनुसार श्रद्धासाथ जे सकिन्छ, त्यही वास्तविक दक्षिणा हो, र त्यो पैसा नै हुनुपर्छ भन्ने छैन: आदरसाथ दिइएको अन्न, वस्त्र वा फलफूल पनि उत्तिकै मान्य हुन्छ।</p>}
        />
      </Prose>

      <SubHeading>{t('When an astrologer should decline', 'ज्योतिषीले कहिले अस्वीकार गर्ने')}</SubHeading>
      <Points items={[
        { Icon: HelpCircle, title: t('Those who come to test or mock', 'जाँच्न वा खिल्ली उडाउन आउनेहरू'), body: t('With no respect for the shastra, only curiosity or ridicule, a reading bears no fruit.', 'शास्त्रप्रति आदर नभई जिज्ञासा वा उपहास मात्र भए फलादेश फल्दैन।') },
        { Icon: EyeOff, title: t('Those who mean harm', 'हानि गर्ने नियत भएकाहरू'), body: t('Someone who wants to use a chart against another person, or who lives by crime and deceit.', 'कुण्डली अरूविरुद्ध प्रयोग गर्न खोज्ने, वा अपराध र छलमा लागेका।') },
        { Icon: Ear, title: t('The very fragile', 'अत्यन्तै कमजोर मनका'), body: t('A person who may break down at difficult news must be read with great care, or not at all.', 'कठिन कुरा सुनेर टुट्न सक्ने व्यक्तिको कुण्डली निकै सावधानीसाथ हेर्ने, वा नहेर्ने।') },
        { Icon: ClipboardList, title: t('Unknown birth details', 'अज्ञात जन्म विवरण'), body: t('With a guessed date or time, the chart itself is wrong, and so will be the reading.', 'अनुमानको मिति वा समयले कुण्डली नै गलत हुन्छ, र फलादेश पनि।') },
      ]} />
    </Topic>
  )
}

// ─── 11. Consulting an astrologer ────────────────────────────────────────────

export function ConsultingWisely() {
  const t = useT()
  return (
    <Topic id="consulting" eyebrow={t('Topic 11', 'विषय ११')} title={t('Consulting an Astrologer', 'ज्योतिषीसँग परामर्श')}>
      <Prose>
        <Tr
          en={<p>The rules run both ways. Whoever comes for a reading has duties too.</p>}
          ne={<p>नियम दुवैतर्फ लागू हुन्छन्। कुण्डली हेराउन आउनेको पनि कर्तव्य हुन्छ।</p>}
        />
      </Prose>
      <Points items={[
        { Icon: ClipboardList, title: t('Bring exact birth details', 'ठ्याक्कै जन्म विवरण ल्याउनुहोस्'), body: t('Date, time to the minute, and place. A few minutes can change the lagna, and with it the whole chart.', 'मिति, मिनेटसम्मको समय र स्थान। केही मिनेटले लग्न, र त्यससँगै पूरै कुण्डली बदलिन सक्छ।') },
        { Icon: ScrollText, title: t('Know your questions', 'प्रश्न स्पष्ट राख्नुहोस्'), body: t('Think through, or write down, what you want to ask: career, marriage, health.', 'के सोध्ने हो (करियर, विवाह, स्वास्थ्य) पहिल्यै सोच्नुहोस् वा टिप्नुहोस्।') },
        { Icon: UserCheck, title: t('Choose a learned, honest astrologer', 'विद्वान र इमानदार ज्योतिषी छान्नुहोस्'), body: t('Calm, of good character, not greedy, and one who guides rather than frightens.', 'शान्त, सदाचारी, लोभ नभएको, र डर होइन मार्गदर्शन दिने।') },
        { Icon: Users, title: t('Stay with one', 'एकैजनासँग रहनुहोस्'), body: t('Showing the same chart to many astrologers one after another brings only conflicting opinions and confusion.', 'उही कुण्डली पालैपालो धेरै ज्योतिषीलाई देखाउँदा बाझिने मत र भ्रम मात्र आउँछ।') },
        { Icon: Lock, title: t('Keep your chart private', 'कुण्डली गोप्य राख्नुहोस्'), body: t('Do not hand out your birth details to everyone you meet, or show your palm at every roadside stall.', 'भेटेजति सबैलाई जन्म विवरण नदिनुहोस्, न त बाटोमा भेटिने जोसुकैलाई हात देखाउनुहोस्।') },
        { Icon: Gem, title: t('Beware of fear sellers', 'डर बेच्नेहरूदेखि सावधान'), body: t('Anyone who frightens you to sell a puja or a stone is not practising Jyotish.', 'पूजा वा रत्न बेच्न डर देखाउने जोकोही ज्योतिषको अभ्यास गरिरहेको हुँदैन।') },
      ]} />

      <KeyIdea title={t('In short', 'सारमा')}>
        {t('Jyotish is a lamp on the road. It shows the bends ahead. The steps forward are yours, and your karma is the strongest force in shaping your bhagya.',
          'ज्योतिष बाटोको बत्ती हो। यसले अगाडिका मोड देखाउँछ। अघि बढ्ने पाइला तपाईंका हुन्, र तपाईंको भाग्य बनाउने सबैभन्दा ठूलो शक्ति तपाईंकै कर्म हो।')}
      </KeyIdea>
    </Topic>
  )
}
