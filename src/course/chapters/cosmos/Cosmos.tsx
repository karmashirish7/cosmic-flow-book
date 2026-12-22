import { Droplets, Shield, Thermometer, Globe2, Rabbit, Turtle, Repeat, Hourglass, Eye, Sparkles, Star, MoveLeft, ScrollText } from 'lucide-react'
import { Topic, Prose, KeyIdea, Figure, Scrolly, Reveal, Points, SubHeading } from '@/course/kit'
import { GRAHAS, swatchOf } from '@/course/data/grahas'
import { TIME_PER_RASHI } from '@/course/data/planets'
import { Tr, useLang, useT } from '@/i18n/language'
import { SpaceScene, SizeStrip, SolarSystemExplorer } from './space'
import { ZodiacRace, RetrogradeDemo, CombustionDemo } from './motion'
import { NodesScene } from './nodes'
import { DayNight, MoonPhaseTithi, SolarYear } from './time'
import { HoraStory } from './hora'
import { EarthTilt, AxisWobble } from './axis'
import CosmicTime from './CosmicTime'

// Chapter 2: Cosmos (Space and Time). Facts are rounded; Jyotish figures are averages.
export default function Cosmos() {
  return (
    <>
      <OurPlace />
      <SolarSystem />
      <Speed />
      <Retrograde />
      <RahuKetu />
      <Day />
      <Week />
      <Month />
      <Year />
      <Axis />
      <CosmicTime />
    </>
  )
}

// ─── Space ───────────────────────────────────────────────────────────────────

function OurPlace() {
  const t = useT()
  return (
    <Topic id="our-place" eyebrow={t('Part 1 · Space', 'भाग १ · स्थान')} title={t('Our Place in Space', 'अन्तरिक्षमा हाम्रो ठाउँ')}>
      <Prose>
        <Tr
          en={<p>Before we can read the grahas, we need a feel for where they are and how big the stage is. Scroll to zoom out from the Earth.</p>}
          ne={<p>ग्रह पढ्नुअघि ती कहाँ छन् र यो रंगमञ्च कति ठूलो छ भन्ने बोध चाहिन्छ। पृथ्वीबाट बाहिरतिर जान तल स्क्रोल गर्नुहोस्।</p>}
        />
      </Prose>
      <Scrolly
        steps={[
          <Tr key="0"
            en={<p>Our home: the Earth, 12,742 km across, turning once a day and carrying us round the Sun once a year.</p>}
            ne={<p>हाम्रो घर: १२,७४२ कि.मि. व्यासको पृथ्वी, जुन दिनमा एक पटक घुम्छ र वर्षमा एक पटक हामीलाई सूर्यको परिक्रमा गराउँछ।</p>} />,
          <Tr key="1"
            en={<p>The Moon circles us about 384,400 km away. Light from it reaches us in just over a second. It is the closest graha, and the fastest across our sky.</p>}
            ne={<p>चन्द्रमा करिब ३,८४,४०० कि.मि. टाढाबाट हाम्रो परिक्रमा गर्छ। यसको प्रकाश एक सेकेन्डभन्दा अलि बढीमा आइपुग्छ। यो सबैभन्दा नजिकको, र हाम्रो आकाशमा सबैभन्दा छिटो हिँड्ने ग्रह हो।</p>} />,
          <Tr key="2"
            en={<p>Both of us circle the Sun, 150 million km away. Its light, leaving now, arrives in about 8 minutes 20 seconds. Everything in the solar system moves to its gravity.</p>}
            ne={<p>हामी दुवै १५ करोड कि.मि. टाढाको सूर्य परिक्रमा गर्छौं। अहिले छुटेको यसको प्रकाश करिब ८ मिनेट २० सेकेन्डमा आइपुग्छ। सौर्यमण्डलका सबै कुरा यसकै गुरुत्वमा घुम्छन्।</p>} />,
        ]}
        visual={step => <SpaceScene step={step} />}
      />
      <SubHeading>{t('Sizes, to true scale', 'आकार, वास्तविक अनुपातमा')}</SubHeading>
      <Figure caption={t('The Sun’s edge on the left, then each planet at its real size compared with the others. Earth is the small blue dot; the Moon is beside it.',
        'बायाँ सूर्यको किनारा, त्यसपछि हरेक ग्रह अरूको तुलनामा वास्तविक आकारमा। पृथ्वी सानो निलो थोप्लो हो; छेउमा चन्द्रमा।')}>
        <div className="overflow-x-auto"><div className="min-w-[640px]"><SizeStrip /></div></div>
      </Figure>
    </Topic>
  )
}

function SolarSystem() {
  const t = useT()
  return (
    <Topic id="solar-system" eyebrow={t('Part 1 · Space', 'भाग १ · स्थान')} title={t('The Solar System', 'सौर्यमण्डल')}>
      <Prose>
        <Tr
          en={<>
            <p>The solar system is the Sun’s family: everything its gravity holds, planets, moons, dwarf planets, asteroids and comets. The Sun alone is 99.8% of its mass, about 333,000 times heavier than the Earth, and that pull keeps every planet on its path. Without it, the planets would fly off in straight lines into the dark.</p>
            <p>Below, the planets circle at their <strong>real relative speeds</strong>. Speed it up and watch Mercury race while Saturn barely moves. Tap any body for its facts, and switch to <em>In Jyotish</em> to see how astrologers use it.</p>
          </>}
          ne={<>
            <p>सौर्यमण्डल सूर्यको परिवार हो: यसको गुरुत्वले बाँधेर राखेका सबै, ग्रह, उपग्रह, बौना ग्रह, क्षुद्रग्रह र धूमकेतु। सौर्यमण्डलको ९९.८% पिण्ड सूर्य एक्लैको हो, पृथ्वीभन्दा करिब ३ लाख ३३ हजार गुणा गह्रौं, र त्यही तानले हरेक ग्रहलाई आफ्नो बाटोमा राख्छ। यो नभए ग्रहहरू सिधा रेखामा अँध्यारो अन्तरिक्षतिर उछिट्टिन्थे।</p>
            <p>तल ग्रहहरू आफ्नो <strong>वास्तविक तुलनात्मक गति</strong>मा घुम्छन्। गति बढाउनुहोस् र बुध दौडिँदा शनि मुस्किलले सरेको हेर्नुहोस्। कुनै पनि पिण्ड थिचेर तथ्य पढ्नुहोस्, र ज्योतिषीले त्यसलाई कसरी प्रयोग गर्छन् भनेर <em>ज्योतिषमा</em> थिच्नुहोस्।</p>
          </>}
        />
      </Prose>
      <Figure>
        <SolarSystemExplorer />
      </Figure>

      <SubHeading>{t('Why Earth can hold life', 'पृथ्वीमा जीवन किन सम्भव छ')}</SubHeading>
      <Points items={[
        { Icon: Thermometer, title: t('The right distance', 'ठिक्क दूरी'), body: t('Not too close to the Sun, not too far: the "Goldilocks zone", where water stays liquid.', 'सूर्यबाट न धेरै नजिक, न धेरै टाढा: "गोल्डिलक्स क्षेत्र", जहाँ पानी तरल रहन्छ।') },
        { Icon: Droplets, title: t('Water', 'पानी'), body: t('About 71% of the surface is ocean. Water is the basis of all life we know.', 'सतहको करिब ७१% समुद्र हो। हामीले चिनेको सबै जीवनको आधार पानी हो।') },
        { Icon: Globe2, title: t('Air to breathe', 'सास फेर्ने हावा'), body: t('An atmosphere of nitrogen and oxygen, which also evens out the heat of day and the cold of night.', 'नाइट्रोजन र अक्सिजनको वायुमण्डल, जसले दिनको गर्मी र रातको चिसो पनि सन्तुलन गर्छ।') },
        { Icon: Shield, title: t('A magnetic shield', 'चुम्बकीय कवच'), body: t('Molten iron moving in the core makes a magnetic field that turns away the Sun’s harmful particles.', 'भित्री भागमा चलिरहेको पग्लिएको फलामले चुम्बकीय क्षेत्र बनाउँछ, जसले सूर्यका हानिकारक कण फर्काइदिन्छ।') },
      ]} />

      <Prose>
        <Tr
          en={<>
            <h3>Why only nine grahas?</h3>
            <p>Classical Jyotish was built from what the rishis could see: the Sun, the Moon and five planets, Mercury, Venus, Mars, Jupiter and Saturn. To these it adds Rahu and Ketu, the two eclipse points. Uranus (found in 1781) and Neptune (1846) are real planets, but far too faint to see without a telescope, so the classical texts do not use them. Some modern astrologers do. And Jyotish is <strong>geocentric</strong>: it measures every graha as seen from the Earth, because that is where we live and are born.</p>
          </>}
          ne={<>
            <h3>किन नौ ग्रह मात्र?</h3>
            <p>शास्त्रीय ज्योतिष ऋषिहरूले देख्न सक्ने कुरामा आधारित छ: सूर्य, चन्द्रमा र पाँच ग्रह, बुध, शुक्र, मंगल, बृहस्पति र शनि। यसमा ग्रहणका दुई बिन्दु राहु र केतु थपिन्छन्। अरुण (सन् १७८१ मा पत्ता लागेको) र वरुण (१८४६) वास्तविक ग्रह हुन्, तर दूरबीन बिना देखिँदैनन्, त्यसैले शास्त्रीय ग्रन्थले प्रयोग गर्दैनन्। केही आधुनिक ज्योतिषीले भने गर्छन्। अनि ज्योतिष <strong>भूकेन्द्रित</strong> छ: हरेक ग्रह पृथ्वीबाट देखिएझैं नापिन्छ, किनभने हामी यहीँ बस्छौं र जन्मिन्छौं।</p>
          </>}
        />
      </Prose>
    </Topic>
  )
}

function Speed() {
  const t = useT()
  const { lang } = useLang()
  return (
    <Topic id="speed" eyebrow={t('Part 1 · Space', 'भाग १ · स्थान')} title={t('How Fast the Grahas Move', 'ग्रहहरूको गति')}>
      <Prose>
        <Tr
          en={<p>Seen from Earth, every graha travels round the same belt of twelve rashis, but at very different speeds. The Moon laps the zodiac every 27 days; Saturn takes almost 30 years. Here they are together, at their real average speeds.</p>}
          ne={<p>पृथ्वीबाट हेर्दा हरेक ग्रह उही बाह्र राशिको पट्टीमा घुम्छ, तर निकै फरक गतिमा। चन्द्रमाले २७ दिनमा राशिचक्र पूरा गर्छ; शनिलाई झन्डै ३० वर्ष लाग्छ। यहाँ सबै सँगै, आफ्नो वास्तविक औसत गतिमा।</p>}
        />
      </Prose>
      <Figure caption={t('Each graha has its own track; the rashis are round the outside. Try 1 day per second first, then 1 year per second.',
        'हरेक ग्रहको आफ्नै ट्र्याक छ; राशिहरू बाहिरी घेरामा छन्। पहिले १ दिन प्रति सेकेन्ड, त्यसपछि १ वर्ष प्रति सेकेन्ड चलाउनुहोस्।')}>
        <ZodiacRace />
      </Figure>

      <Reveal>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[520px] text-sm">
            <thead className="bg-secondary text-left">
              <tr>
                <th className="p-3">{t('Graha', 'ग्रह')}</th>
                <th className="p-3">{t('Time in one rashi', 'एक राशिमा बस्ने समय')}</th>
                <th className="p-3">{t('Retrograde', 'वक्री')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TIME_PER_RASHI.map(r => {
                const g = GRAHAS.find(x => x.id === r.id)!
                return (
                  <tr key={r.id}>
                    <td className="p-3"><span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: swatchOf(g) }} />{g.name[lang]}</td>
                    <td className="p-3 font-medium">{r.time[lang]}</td>
                    <td className="p-3 text-muted-foreground">{r.retro[lang]}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Reveal>

      <SubHeading>{t('How Jyotish uses speed', 'ज्योतिषमा गतिको प्रयोग')}</SubHeading>
      <Points items={[
        { Icon: Rabbit, title: t('Fast grahas: the day-to-day', 'छिटा ग्रह: दैनिक कुरा'), body: t('The Moon changes nakshatra daily and rashi every two days, so it rules daily matters: the panchang, muhurta and how a day feels.', 'चन्द्रमा दिनैपिच्छे नक्षत्र र दुई दिनमा राशि फेर्छ, त्यसैले दैनिक कुरा हेर्छ: पञ्चाङ्ग, मुहूर्त र दिनको अनुभूति।') },
        { Icon: Turtle, title: t('Slow grahas: the long chapters', 'ढिला ग्रह: जीवनका लामा अध्याय'), body: t('Jupiter (a year per rashi) and Saturn (2½ years) mark the long seasons of life. Their transits (gochar) are read for years at a time.', 'बृहस्पति (एक राशिमा एक वर्ष) र शनि (साढे २ वर्ष) ले जीवनका लामा मौसम देखाउँछन्। तिनको गोचर वर्षौंको लागि पढिन्छ।') },
        { Icon: Repeat, title: t('Returns', 'फर्काइ'), body: t('Jupiter comes back to the rashi it held at your birth about every 12 years (ages 12, 24, 36…); Saturn about every 30 years, around ages 29–30 and 58–60.', 'बृहस्पति करिब हरेक १२ वर्षमा जन्मकालको राशिमा फर्किन्छ (१२, २४, ३६ वर्ष…); शनि करिब ३० वर्षमा, २९–३० र ५८–६० वर्षतिर।') },
        { Icon: Hourglass, title: t('Sade sati', 'साढेसाती'), body: t('Saturn’s 7½ years across three rashis, the one before your Moon, your Moon’s and the one after, is famous precisely because Saturn is so slow.', 'चन्द्रराशिभन्दा अघिल्लो, चन्द्रराशि र पछिल्लो, तीन राशिमा शनिको साढे ७ वर्षको यात्रा शनि यति ढिलो भएकैले प्रसिद्ध छ।') },
      ]} />
    </Topic>
  )
}

function Retrograde() {
  const t = useT()
  return (
    <Topic id="retrograde" eyebrow={t('Part 1 · Space', 'भाग १ · स्थान')} title={t('Retrograde and Combust Grahas', 'वक्री र अस्त ग्रह')}>
      <Prose>
        <Tr
          en={<>
            <h3>Vakri: moving backwards</h3>
            <p>No planet really reverses. But when the faster Earth overtakes an outer planet like Mars, the line of sight from Earth swings backwards against the stars for a while, the way a slower car seems to slide backwards as you pass it on the highway. Mercury and Venus look retrograde for the opposite reason: they overtake us on their inner tracks.</p>
          </>}
          ne={<>
            <h3>वक्री: उल्टो हिँडाइ</h3>
            <p>कुनै पनि ग्रह साँच्चै उल्टो फर्किँदैन। तर छिटो चल्ने पृथ्वीले मंगल जस्तो बाहिरी ग्रहलाई उछिन्दा, पृथ्वीबाट हेर्ने रेखा केही समय ताराहरूको तुलनामा पछाडितिर सर्छ, जसरी राजमार्गमा ढिलो गाडी उछिन्दा त्यो पछाडि सरेजस्तो देखिन्छ। बुध र शुक्र भने उल्टो कारणले वक्री देखिन्छन्: तिनले भित्री ट्र्याकमा हामीलाई उछिन्छन्।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Real positions of the Earth and Mars, day by day. Left: the orbits. Right: the same days in the night sky, one dot every three days; red dots are the vakri days. Try each year: the tilt of Mars’ orbit makes a loop one time and a zigzag another.', 'पृथ्वी र मंगलको दिनदिनैको वास्तविक स्थिति। बायाँ: कक्षहरू। दायाँ: तिनै दिन रातको आकाशमा, हरेक तीन दिनमा एक थोप्लो; राता थोप्ला वक्री दिन हुन्। हरेक वर्ष हेर्नुहोस्: मंगलको कक्षको झुकावले कहिले फन्दा, कहिले टेढोमेढो बाटो बनाउँछ।')}>
        <RetrogradeDemo />
      </Figure>
      <Points items={[
        { Icon: Sparkles, title: t('Strong, not weak', 'कमजोर होइन, बलियो'), body: t('A retrograde graha is closest to Earth and brightest, so Jyotish counts it as strong in motion (chesta bala).', 'वक्री ग्रह पृथ्वीको सबैभन्दा नजिक र चम्किलो हुन्छ, त्यसैले ज्योतिषले यसलाई चेष्टा बलमा बलियो मान्छ।') },
        { Icon: Repeat, title: t('Going over old ground', 'पुरानै कुरा दोहोरिनु'), body: t('Its matters often return: plans revisited, old people and unfinished work coming back to be completed.', 'यसका विषय प्रायः फर्किन्छन्: योजना फेरि हेरिन्छ, पुराना मानिस र अधुरा काम पूरा गर्न फर्किन्छन्।') },
        { Icon: Eye, title: t('Who goes retrograde', 'को वक्री हुन्छ'), body: t('Mars, Mercury, Jupiter, Venus and Saturn. The Sun and Moon never; Rahu and Ketu always move backwards.', 'मंगल, बुध, बृहस्पति, शुक्र र शनि। सूर्य र चन्द्रमा कहिल्यै होइन; राहु र केतु सधैं उल्टो हिँड्छन्।') },
      ]} />

      <Prose>
        <Tr
          en={<>
            <h3>Asta: lost in the Sun’s light</h3>
            <p>When a graha comes too close to the Sun, it disappears in the glare: it is <strong>asta</strong>, or combust. Jyotish holds that a combust graha has trouble giving its own results, like a minister standing too close to the king, overshadowed. Each graha has its own limit; try them below.</p>
          </>}
          ne={<>
            <h3>अस्त: सूर्यको प्रकाशमा हराउनु</h3>
            <p>ग्रह सूर्यको धेरै नजिक आउँदा त्यसको तेजमा हराउँछ: त्यो <strong>अस्त</strong> हुन्छ। ज्योतिषअनुसार अस्त ग्रहलाई आफ्नो फल दिन गाह्रो हुन्छ, राजाको धेरै नजिक उभिएर ओझेलमा परेको मन्त्रीजस्तै। हरेक ग्रहको आफ्नै सीमा छ; तल चलाएर हेर्नुहोस्।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Limits as given by Parashara. Mercury and Venus have slightly smaller limits when retrograde.', 'पराशरले दिएको सीमा। वक्री हुँदा बुध र शुक्रको सीमा अलि सानो हुन्छ।')}>
        <CombustionDemo />
      </Figure>
    </Topic>
  )
}

function RahuKetu() {
  const t = useT()
  return (
    <Topic id="rahu-ketu" eyebrow={t('Part 1 · Space', 'भाग १ · स्थान')} title={t('Rahu and Ketu: The Shadow Grahas', 'राहु र केतु: छाया ग्रह')}>
      <Prose>
        <Tr
          en={<>
            <p>Rahu and Ketu are not bodies you can see. The Moon’s orbit is tilted about 5° to the Sun’s path, so the two paths cross at two points. Where the Moon crosses going north is <strong>Rahu</strong>; going south, <strong>Ketu</strong>. They are always exactly opposite each other.</p>
            <p>An eclipse can only happen when a new or full Moon falls near one of these points, which is why the Puranas tell of Rahu swallowing the Sun or Moon. In the story of the churning of the ocean, the asura Svarbhanu drank the nectar in disguise; Vishnu’s discus cut him in two, and the head became Rahu and the body Ketu.</p>
          </>}
          ne={<>
            <p>राहु र केतु देख्न सकिने पिण्ड होइनन्। चन्द्रमाको कक्ष सूर्यको बाटोसँग करिब ५° झुकेको छ, त्यसैले दुई बाटो दुई ठाउँमा काटिन्छन्। चन्द्रमा उत्तरतिर काट्ने बिन्दु <strong>राहु</strong> हो; दक्षिणतिर काट्ने <strong>केतु</strong>। यी सधैं ठ्याक्कै एकअर्काको उल्टो हुन्छन्।</p>
            <p>औंसी वा पूर्णिमा यिनै बिन्दु नजिक पर्दा मात्र ग्रहण लाग्छ, त्यसैले पुराणमा राहुले सूर्य वा चन्द्रमा निलेको कथा छ। समुद्रमन्थनको कथामा स्वर्भानु नामक असुरले भेष बदलेर अमृत पिए; विष्णुको सुदर्शन चक्रले उनलाई दुई टुक्रा पार्‍यो, टाउको राहु र शरीर केतु बन्यो।</p>
          </>}
        />
      </Prose>
      <Figure>
        <NodesScene />
      </Figure>
      <KeyIdea>
        {t('The nodes slide backwards through the zodiac about 19° a year: roughly 18 months in each rashi, and a full circle in 18.6 years.',
          'यी बिन्दु वर्षमा करिब १९° उल्टो सर्छन्: हरेक राशिमा झन्डै १८ महिना, र पूरा चक्र १८.६ वर्षमा।')}
      </KeyIdea>
    </Topic>
  )
}

// ─── Time ────────────────────────────────────────────────────────────────────

function Day() {
  const t = useT()
  return (
    <Topic id="day" eyebrow={t('Part 2 · Time', 'भाग २ · समय')} title={t('The Day', 'दिन')}>
      <Prose>
        <Tr
          en={<>
            <p>All our units of time come from the sky. The first is the day: one turn of the Earth on its axis. In Jyotish a day (<em>vaar</em>) runs from <strong>sunrise to sunrise</strong>, not midnight to midnight.</p>
            <p>As the Earth turns, the whole circle of rashis seems to rise in the east and set in the west once a day, so a new rashi comes up over the eastern horizon about every two hours. The rashi rising at the moment of birth is the <strong>lagna</strong>: that is why birth time matters to the minute.</p>
          </>}
          ne={<>
            <p>समयका हाम्रा सबै एकाइ आकाशबाटै आएका हुन्। पहिलो हो दिन: पृथ्वीको आफ्नो अक्षमा एक फन्को। ज्योतिषमा दिन (<em>वार</em>) मध्यरातदेखि मध्यरातसम्म होइन, <strong>सूर्योदयदेखि सूर्योदयसम्म</strong> हुन्छ।</p>
            <p>पृथ्वी घुम्दा पूरै राशिचक्र दिनमा एक पटक पूर्वमा उदाएर पश्चिममा अस्ताएजस्तो देखिन्छ, त्यसैले करिब हरेक दुई घण्टामा पूर्वी क्षितिजमा नयाँ राशि उदाउँछ। जन्मको क्षणमा उदाइरहेको राशि नै <strong>लग्न</strong> हो: त्यसैले जन्मसमय मिनेटसम्म महत्त्वपूर्ण हुन्छ।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Drag the slider or press play to turn the Earth. The red dot is one place on Earth.', 'पृथ्वी घुमाउन स्लाइडर तान्नुहोस् वा प्ले थिच्नुहोस्। रातो थोप्लो पृथ्वीको एउटा ठाउँ हो।')}>
        <DayNight />
      </Figure>
    </Topic>
  )
}

function Week() {
  const t = useT()
  return (
    <Topic id="week" eyebrow={t('Part 2 · Time', 'भाग २ · समय')} title={t('The Week', 'हप्ता')}>
      <Prose>
        <Tr
          en={<>
            <p>Why does Sunday come before Monday, and Monday before Tuesday? The answer is hidden in the speeds of the grahas.</p>
            <p>Line up the seven visible grahas from slowest to fastest: Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon. Each day has 24 <strong>horas</strong> (hours). The first hora belongs to the lord of the day, and each following hora passes to the next graha in that line. After 24 horas, the first hora of the next day lands three places further on, and its graha becomes the next day’s lord. Run it and watch the week draw a seven-pointed star.</p>
          </>}
          ne={<>
            <p>आइतबार किन सोमबारभन्दा अगाडि, र सोमबार किन मंगलबारभन्दा अगाडि आउँछ? उत्तर ग्रहहरूको गतिमा लुकेको छ।</p>
            <p>देखिने सात ग्रहलाई ढिलोदेखि छिटोसम्म लाइन लगाउनुहोस्: शनि, बृहस्पति, मंगल, सूर्य, शुक्र, बुध, चन्द्र। हरेक दिनमा २४ <strong>होरा</strong> (घण्टा) हुन्छन्। पहिलो होरा त्यस दिनको स्वामीको हुन्छ, र त्यसपछिका होरा लाइनको अर्को ग्रहलाई सर्छन्। २४ होरापछि अर्को दिनको पहिलो होरा तीन ठाउँ अगाडि पर्छ, र त्यही ग्रह अर्को दिनको स्वामी बन्छ। चलाएर हप्ताले सात कुने तारा कोरेको हेर्नुहोस्।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Four steps: the grahas by speed, the horas given out in that order, the 24 horas from sunrise, and the week they make. Pick any day to start from.', 'चार चरण: गतिअनुसार ग्रह, त्यही क्रममा बाँडिएका होरा, सूर्योदयदेखिका २४ होरा, र तिनले बनाउने हप्ता। सुरु गर्ने कुनै पनि दिन छान्नुहोस्।')}>
        <HoraStory />
      </Figure>
    </Topic>
  )
}

function Month() {
  const t = useT()
  return (
    <Topic id="month" eyebrow={t('Part 2 · Time', 'भाग २ · समय')} title={t('The Month', 'महिना')}>
      <Prose>
        <Tr
          en={<p>The Moon goes round the Earth in 27.3 days, but because the Earth is also moving round the Sun, it takes 29.5 days to get back to the same phase. That is the lunar month. Every time the Moon pulls another <strong>12°</strong> ahead of the Sun, one <strong>tithi</strong> is complete: 30 tithis in a month, 15 in the bright half (shukla paksha) and 15 in the dark half (krishna paksha). Festivals like Dashain and Tihar follow tithis, not calendar dates. The full method belongs to the panchang chapter.</p>}
          ne={<p>चन्द्रमाले २७.३ दिनमा पृथ्वीको परिक्रमा गर्छ, तर पृथ्वी पनि सूर्यवरिपरि सरिरहेकाले उही कलामा फर्कन २९.५ दिन लाग्छ। त्यही चान्द्र महिना हो। चन्द्रमा सूर्यभन्दा अर्को <strong>१२°</strong> अगाडि पुग्दा एक <strong>तिथि</strong> पूरा हुन्छ: महिनामा ३० तिथि, १५ शुक्ल पक्षमा र १५ कृष्ण पक्षमा। दशैं, तिहार जस्ता चाड गते होइन, तिथि हेरेर मनाइन्छ। पूरा विधि पञ्चाङ्गको अध्यायमा आउँछ।</p>}
        />
      </Prose>
      <Figure caption={t('Move the slider to carry the Moon round its orbit.', 'चन्द्रमालाई कक्षमा घुमाउन स्लाइडर सार्नुहोस्।')}>
        <MoonPhaseTithi />
      </Figure>
    </Topic>
  )
}

function Year() {
  const t = useT()
  return (
    <Topic id="year" eyebrow={t('Part 2 · Time', 'भाग २ · समय')} title={t('The Year', 'वर्ष')}>
      <Prose>
        <Tr
          en={<>
            <p>As the Earth circles the Sun, the Sun seems to move through the twelve rashis, one a month. The Nepali (Bikram Sambat) calendar follows it exactly: each month begins at a <strong>sankranti</strong>, when the Sun enters a new rashi. Baisakh begins as the Sun enters Mesha; Magh begins on Makar Sankranti.</p>
            <p>Nepali months are not all the same length. The Earth is closest to the Sun in early January and moves fastest then, so the Sun crosses Dhanu and Makar quickly and Poush and Magh are short (29–30 days). In early July the Earth is farthest away and slowest, so Asar can run to 32 days.</p>
          </>}
          ne={<>
            <p>पृथ्वीले सूर्यको परिक्रमा गर्दा सूर्य महिनामा एक राशि गर्दै बाह्र राशिमा हिँडेजस्तो देखिन्छ। नेपाली (विक्रम संवत्) पात्रोले यसलाई ठ्याक्कै पछ्याउँछ: हरेक महिना <strong>संक्रान्ति</strong>मा, अर्थात् सूर्य नयाँ राशिमा पस्दा सुरु हुन्छ। सूर्य मेषमा पस्दा वैशाख सुरु हुन्छ; माघ मकर संक्रान्तिमा।</p>
            <p>नेपाली महिना सबै बराबर हुँदैनन्। जनवरीको सुरुमा पृथ्वी सूर्यको सबैभन्दा नजिक र छिटो हुन्छ, त्यसैले सूर्यले धनु र मकर छिटो पार गर्छ र पुस, माघ छोटा (२९–३० दिन) हुन्छन्। जुलाईको सुरुमा पृथ्वी सबैभन्दा टाढा र ढिलो हुन्छ, त्यसैले असार ३२ दिनसम्म हुन सक्छ।</p>
          </>}
        />
      </Prose>
      <Figure>
        <SolarYear />
      </Figure>
      <Prose>
        <Tr
          en={<p>The solar year is 365¼ days, so the Gregorian calendar adds a leap day every four years. Twelve lunar months make only about 354 days, 11 days short of the solar year. To keep festivals in their seasons, Jyotish adds a whole extra lunar month, <strong>adhik maas</strong> (also called mal maas), roughly every two and a half to three years.</p>}
          ne={<p>सौर्य वर्ष ३६५¼ दिनको हुन्छ, त्यसैले अंग्रेजी पात्रोमा हरेक चार वर्षमा एक दिन थपिन्छ (लिप वर्ष)। बाह्र चान्द्र महिना जम्मा करिब ३५४ दिनका हुन्छन्, सौर्य वर्षभन्दा ११ दिन छोटो। चाडपर्वलाई आफ्नै ऋतुमा राख्न ज्योतिषले करिब हरेक अढाई–तीन वर्षमा एउटा पूरै थप चान्द्र महिना, <strong>अधिकमास</strong> (मलमास) थप्छ।</p>}
        />
      </Prose>
    </Topic>
  )
}

function Axis() {
  const t = useT()
  return (
    <Topic id="axis" eyebrow={t('Part 2 · Time', 'भाग २ · समय')} title={t('The Tilt and the Wobble of the Earth', 'पृथ्वीको झुकाव र डगमगाइ')}>
      <Prose>
        <Tr
          en={<>
            <p>The Earth spins on an axis, an imaginary line through the North and South Poles. That axis is not upright: it is <strong>tilted about 23.4°</strong> from the plane of the Earth’s orbit. And through the whole year it keeps pointing the same way in space, towards Dhruva, the pole star.</p>
            <p>So as the Earth goes round the Sun, the northern half leans <strong>towards</strong> the Sun for part of the year and <strong>away</strong> from it for the other part. In Asar the north leans in: the Sun stands overhead 23.4° north of the equator, climbs high over Nepal and gives long, hot days. In Poush the north leans away: the Sun is overhead 23.4° south, stays low over Nepal and the days are short and cold. The Sun’s walk from one turning point to the other is exactly <strong>Uttarayan</strong> and <strong>Dakshinayan</strong>.</p>
            <p>Seasons do not come from the distance to the Sun. The Earth is actually <em>closest</em> to the Sun in early January, in the middle of our winter.</p>
          </>}
          ne={<>
            <p>पृथ्वी एउटा अक्षमा घुम्छ, उत्तरी र दक्षिणी ध्रुव छेड्ने काल्पनिक रेखा। यो अक्ष ठाडो छैन: पृथ्वीको परिक्रमा-तलबाट <strong>करिब २३.४° झुकेको</strong> छ। र वर्षभरि यसले अन्तरिक्षमा एउटै दिशा, ध्रुवतारातिर, देखाइरहन्छ।</p>
            <p>त्यसैले पृथ्वीले सूर्यको परिक्रमा गर्दा वर्षको केही समय उत्तरी भाग सूर्य<strong>तिर</strong> ढल्कन्छ र बाँकी समय सूर्य<strong>बाट पर</strong>। असारमा उत्तर सूर्यतिर ढल्कन्छ: सूर्य भूमध्यरेखाभन्दा २३.४° उत्तरमा ठीक टाउकोमाथि हुन्छ, नेपालमाथि अग्लो चढ्छ र लामा, गर्मी दिन दिन्छ। पुसमा उत्तर टाढा ढल्कन्छ: सूर्य २३.४° दक्षिणमा टाउकोमाथि हुन्छ, नेपालमाथि होचो रहन्छ र दिन छोटा र चिसा हुन्छन्। एउटा मोडबाट अर्को मोडसम्म सूर्यको यही यात्रा नै <strong>उत्तरायण</strong> र <strong>दक्षिणायन</strong> हो।</p>
            <p>ऋतु सूर्यसँगको दूरीले आउने होइन। पृथ्वी त जनवरीको सुरुमा, हाम्रो जाडोको बीचमा, सूर्यको <em>सबैभन्दा नजिक</em> हुन्छ।</p>
          </>}
        />
      </Prose>
      <Figure caption={t('Play the year. The axis never turns: it is the Earth’s place around the Sun that changes which pole leans in.',
        'वर्ष चलाउनुहोस्। अक्ष कहिल्यै फर्कँदैन: सूर्यको वरिपरि पृथ्वीको ठाउँ फेरिँदा कुन ध्रुव सूर्यतिर ढल्कन्छ भन्ने फेरिन्छ।')}>
        <EarthTilt />
      </Figure>
      <Prose>
        <Tr
          en={<p>The two lines where the Sun turns back are the <strong>Tropic of Cancer</strong> (Karka rekha, 23.4° N, just south of Nepal) and the <strong>Tropic of Capricorn</strong> (Makar rekha, 23.4° S). They were named about two thousand years ago, when the Sun turned back in Karkata and Makara. Today it turns back in Mithuna and Dhanu. The reason is the wobble.</p>}
          ne={<p>सूर्य फर्किने दुई रेखा <strong>कर्क रेखा</strong> (२३.४° उत्तर, नेपालभन्दा अलि दक्षिण) र <strong>मकर रेखा</strong> (२३.४° दक्षिण) हुन्। करिब दुई हजार वर्षअघि, जब सूर्य कर्कट र मकरमा फर्किन्थ्यो, यी नाम राखिए। आज यो मिथुन र धनुमै फर्किन्छ। कारण हो डगमगाइ।</p>}
        />
      </Prose>

      <SubHeading>{t('The slow wobble: ayana chalana', 'बिस्तारै डगमगाइ: अयन चलन')}</SubHeading>
      <Prose>
        <Tr
          en={<p>The Earth is not a perfect ball: it bulges a little at the equator. The Sun and the Moon pull on that bulge, trying to stand the axis upright. The spinning Earth does not give in; instead, like a <strong>spinning top</strong> that is slowing down, its axis slowly traces a circle in the sky. One full circle takes about <strong>25,800 years</strong>. Astronomers call it <em>precession</em>; Jyotish calls it <em>ayana chalana</em>, the moving of the ayanas.</p>}
          ne={<p>पृथ्वी पूरै गोलो छैन: भूमध्यरेखामा अलिकति फुकेको छ। सूर्य र चन्द्रमाले त्यो फुकेको भागलाई तानेर अक्षलाई ठाडो पार्न खोज्छन्। घुमिरहेको पृथ्वी झुक्दैन; बरु ढिलो हुँदै गएको <strong>लट्टु</strong>जस्तै यसको अक्ष आकाशमा बिस्तारै एउटा घेरा कोर्छ। एउटा पूरा घेरा करिब <strong>२५,८०० वर्ष</strong> लाग्छ। खगोलशास्त्रीहरू यसलाई <em>प्रिसेसन</em> भन्छन्; ज्योतिषमा यो <em>अयन चलन</em> हो, अयनको सराइ।</p>}
        />
      </Prose>
      <Figure caption={t('Drag through the ages or play the full circle. On the left the axis turns, and the pole star changes. On the right the spring equinox slides backwards through the rashis; the gap from Mesha 0° is the ayanamsha.',
        'युगहरूमा तान्नुहोस् वा पूरा घेरा चलाउनुहोस्। बायाँ अक्ष घुम्छ र ध्रुवतारा फेरिन्छ। दायाँ वसन्त विषुव राशिहरूमा पछाडितिर सर्छ; मेष ०° बाटको त्यो फरक नै अयनांश हो।')}>
        <AxisWobble />
      </Figure>
      <Points items={[
        { Icon: Star, title: t('The pole star changes', 'ध्रुवतारा फेरिन्छ'),
          body: t('About 4,800 years ago the axis pointed near Thuban. Today it points near Polaris (Dhruva), closest around 2100. In about 12,000 years bright Vega (Abhijit) will be near the pole.',
            'करिब ४,८०० वर्षअघि अक्ष थुबानतिर थियो। आज ध्रुवतारातिर छ, सन् २१०० तिर सबैभन्दा नजिक हुन्छ। करिब १२,००० वर्षपछि चम्किलो अभिजित् (भेगा) ध्रुवनजिक हुनेछ।') },
        { Icon: MoveLeft, title: t('The equinox slides back', 'विषुव पछाडि सर्छ'),
          body: t('Against the fixed stars, the equinox moves backwards about 1° every 72 years. That gap is the ayanamsha, about 24° today. Western astrology counts rashis from the equinox (sayana); Jyotish counts them from the stars (nirayana).',
            'स्थिर ताराहरूको तुलनामा विषुव हरेक ७२ वर्षमा करिब १° पछाडि सर्छ। त्यो फरक अयनांश हो, आज करिब २४°। पश्चिमी ज्योतिषले राशि विषुवबाट गन्छ (सायन); हाम्रो ज्योतिषले ताराबाट (निरयन)।') },
        { Icon: Hourglass, title: t('The sankrantis drift', 'संक्रान्ति सर्दै जान्छ'),
          body: t('Around 285 CE the two zodiacs matched, and Makar Sankranti fell on the winter solstice. Now it falls about 24 days later, on 14–15 January, and it keeps moving about one day every 72 years.',
            'करिब ई. २८५ मा दुवै राशिचक्र मिल्थे र मकर संक्रान्ति ठीक उत्तरायण-बिन्दुमा पर्थ्यो। अहिले यो करिब २४ दिनपछि, जनवरी १४–१५ मा पर्छ, र हरेक ७२ वर्षमा करिब एक दिन सर्दै जान्छ।') },
        { Icon: ScrollText, title: t('Known to the tradition', 'परम्पराले चिनेको'),
          body: t('The Surya Siddhanta describes the movement of the equinoxes, though as a swing back and forth of 27° rather than a full circle. Vedic texts place the equinox among the Krittika stars, and some scholars use that to estimate how old those texts are.',
            'सूर्य सिद्धान्तले विषुवको चलनको वर्णन गर्छ, यद्यपि पूरा घेराको सट्टा २७° सम्म यता-उता हल्लिने रूपमा। वैदिक ग्रन्थहरूले विषुवलाई कृत्तिका ताराबीच राख्छन्, र केही विद्वानहरू त्यसैबाट ती ग्रन्थ कति पुराना हुन् भन्ने अनुमान गर्छन्।') },
      ]} />
      <Prose>
        <Tr
          en={<p>There is a smaller nod too. The tilt itself rocks between about 22.1° and 24.5° over some 41,000 years, and the axis trembles slightly (<em>nutation</em>) every <strong>18.6 years</strong>. That is the same 18.6-year cycle as Rahu and Ketu, because the tilted orbit of the Moon is what causes it.</p>}
          ne={<p>अझ सानो हल्लाइ पनि छ। झुकाव आफैं करिब ४१,००० वर्षमा २२.१° देखि २४.५° बीच हल्लिन्छ, र अक्ष हरेक <strong>१८.६ वर्ष</strong>मा अलिकति काँप्छ (<em>न्युटेसन</em>)। यो राहु–केतुकै १८.६ वर्षको चक्र हो, किनभने चन्द्रमाको झुकेको कक्षाले नै यसो गराउँछ।</p>}
        />
      </Prose>
      <KeyIdea>
        <Tr
          en={<p>One axis, two clocks. Its <strong>tilt</strong> makes the year: Uttarayan and Dakshinayan, summer and winter. Its <strong>wobble</strong> makes the ages: it slides the seasons against the stars, and Jyotish keeps account of it as the ayanamsha.</p>}
          ne={<p>एउटै अक्ष, दुई घडी। यसको <strong>झुकाव</strong>ले वर्ष बनाउँछ: उत्तरायण र दक्षिणायन, गर्मी र जाडो। यसको <strong>डगमगाइ</strong>ले युग बनाउँछ: ऋतुलाई ताराहरूको तुलनामा सार्छ, र ज्योतिषले त्यसको हिसाब अयनांशका रूपमा राख्छ।</p>}
        />
      </KeyIdea>
    </Topic>
  )
}
