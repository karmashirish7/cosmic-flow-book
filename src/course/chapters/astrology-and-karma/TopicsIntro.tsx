import { BookOpen, Landmark, ScrollText, Sun, Compass, HeartHandshake, Sparkles, CalendarHeart, Infinity as InSync, Footprints, Calculator, Telescope, Waves, Orbit } from 'lucide-react'
import { Topic, Prose, KeyIdea, Figure, Scrolly } from '@/course/kit'
import { Tr, useT } from '@/i18n/language'
import { Points, SubHeading, TwoSides } from '@/course/kit'
import { SkyToChart, Branches } from './visuals/sky'
import { HistoryTimeline } from './visuals/history'
import { AncientSky } from './visuals/ancient'
import { MoonTides } from './visuals/science'
import { GrahaSenses, RadioReceiver } from './visuals/grahas'
import { SameYogaDifferentLives } from './visuals/context'

// ─── 1. What is astrology? ───────────────────────────────────────────────────

export function WhatIsAstrology() {
  const t = useT()
  return (
    <Topic id="what-is-astrology" eyebrow={t('Topic 1', 'विषय १')} title={t('What is Astrology?', 'ज्योतिष के हो?')}>
      <Prose>
        <Tr
          en={<>
            <p>The Sanskrit word <strong>Jyotish</strong> joins two words: <em>jyoti</em>, light, and <em>isha</em>, the Lord. Jyotish is the light of the divine: knowledge that lights up the road of life before we walk it.</p>
            <p>Picture a night bus coming down a winding hill road. The driver cannot change the road: its bends, its potholes, the stretch where landslides fall. But with the headlights on, he sees each bend before he reaches it, slows down in time, and brings everyone home safely. Jyotish works like those headlights. It does not build the road. It lets you see it.</p>
            <p>More exactly, Jyotish studies the positions and movements of the Sun, the Moon, the planets and the stars, and how they relate to life on Earth. It rests on careful watching of the sky and on exact calculation.</p>
          </>}
          ne={<>
            <p>संस्कृत शब्द <strong>ज्योतिष</strong> दुई शब्द मिलेर बनेको हो: <em>ज्योति</em> अर्थात् प्रकाश, र <em>ईश</em> अर्थात् ईश्वर। ज्योतिष ईश्वरको प्रकाश हो: हामी हिँड्नुअघि नै जीवनको बाटो उज्यालो पार्ने ज्ञान।</p>
            <p>राति घुमाउरो पहाडी सडकमा ओर्लँदै गरेको बस सम्झनुहोस्। चालकले सडक बदल्न सक्दैन: त्यसका मोड, खाल्डा, पहिरो खस्ने ठाउँ। तर हेडलाइट बालेपछि उसले हरेक मोड पुग्नुअघि नै देख्छ, समयमै गति घटाउँछ र सबैलाई सकुशल घर पुर्‍याउँछ। ज्योतिषले त्यही हेडलाइटको काम गर्छ। यसले सडक बनाउँदैन, सडक देखाउँछ।</p>
            <p>अझ स्पष्ट भन्नुपर्दा, ज्योतिषले सूर्य, चन्द्रमा, ग्रह र ताराहरूको स्थिति र गति, अनि तिनको पृथ्वीको जीवनसँगको सम्बन्ध अध्ययन गर्छ। यो आकाशको ध्यानपूर्वक अवलोकन र ठ्याक्कै गणनामा आधारित छ।</p>
          </>}
        />
      </Prose>

      <Scrolly
        steps={[
          <Tr key="0"
            en={<p>At the moment you take your first breath, every graha stands somewhere in the sky. That exact sky will never come back in quite the same way.</p>}
            ne={<p>तपाईंले पहिलो सास फेर्ने क्षणमा हरेक ग्रह आकाशको कुनै ठाउँमा हुन्छ। ठ्याक्कै त्यस्तै आकाश फेरि कहिल्यै दोहोरिँदैन।</p>} />,
          <Tr key="1"
            en={<p>Look closer and the belt is not empty. Along it lie twelve groups of stars. Jyotish cuts the belt into <strong>twelve equal parts of 30°</strong>, the <strong>rashis</strong>, each named after the star group in it. So at any moment every graha is standing in one rashi or another.</p>}
            ne={<p>ध्यान दिएर हेर्दा यो पट्टी खाली छैन। यसमा ताराहरूका बाह्र समूह छन्। ज्योतिषले यो पट्टीलाई <strong>३०° का बाह्र बराबर भाग</strong>मा बाँड्छ, जसलाई <strong>राशि</strong> भनिन्छ, र हरेकलाई त्यसमा परेको तारासमूहकै नाम दिन्छ। त्यसैले कुनै पनि क्षणमा हरेक ग्रह कुनै न कुनै राशिमा हुन्छ।</p>} />,
          <Tr key="2"
            en={<p>As the Earth turns, the rashis rise one after another over the <strong>eastern horizon</strong>, a new one roughly every two hours. The rashi rising in the east at the moment of birth is the <strong>lagna</strong> (ascendant), the most personal point of the chart. Here it is Vrishchika, with the Sun still just below the horizon, about to rise.</p>}
            ne={<p>पृथ्वी घुम्दै जाँदा राशिहरू एकपछि अर्को गर्दै <strong>पूर्वी क्षितिज</strong>मा उदाउँछन्, लगभग हरेक दुई घण्टामा नयाँ राशि। जन्मको क्षणमा पूर्वमा उदाउँदै गरेको राशि नै <strong>लग्न</strong> हो, कुण्डलीको सबैभन्दा व्यक्तिगत बिन्दु। यहाँ लग्न वृश्चिक छ, र सूर्य अझै क्षितिजमुनि उदाउन लागेको छ।</p>} />,
          <Tr key="3"
            en={<p>Now step back and see the whole belt as a ring of <strong>twelve rashis</strong> around the Earth. Half of it is above the horizon and half below. Every graha, seen or unseen, sits somewhere on this ring.</p>}
            ne={<p>अब टाढाबाट हेर्नुहोस्: सिङ्गो पट्टी पृथ्वी वरिपरि <strong>बाह्र राशि</strong>को घेरा हो। यसको आधा भाग क्षितिजमाथि र आधा तल छ। देखिने वा नदेखिने, हरेक ग्रह यही घेरामा कतै हुन्छ।</p>} />,
          <Tr key="4"
            en={<p>Put the lagna in the first house and count the other rashis on from it, and the ring becomes your <strong>kundali</strong>, the birth chart: a map of the sky as it was when you were born. Vedic astrology reads a life from this map.</p>}
            ne={<p>लग्नलाई पहिलो भावमा राखेर बाँकी राशि त्यहीँबाट क्रमशः गन्दा त्यो घेरा तपाईंको <strong>कुण्डली</strong> बन्छ: जन्मँदाको आकाशको नक्सा। वैदिक ज्योतिषले यही नक्साबाट जीवन पढ्छ।</p>} />,
        ]}
        visual={step => <SkyToChart step={step} />}
      />

      <SubHeading>{t('The three branches', 'तीन शाखा')}</SubHeading>
      <Figure caption={t('Tap a branch to read about it.', 'शाखा थिचेर पढ्नुहोस्।')}>
        <Branches />
      </Figure>

      <SubHeading>{t('Why do we need Jyotish?', 'ज्योतिष किन चाहिन्छ?')}</SubHeading>
      <Points items={[
        {
          Icon: Compass,
          title: t('To prepare', 'पूर्वतयारीका लागि'),
          body: t('A trekking guide who knows when snow closes the pass tells you to carry warm clothes and leave early. Jyotish, in the same way, warns of difficult periods so you can prepare in mind and in practice.',
            'हिउँले भञ्ज्याङ कहिले बन्द हुन्छ भनेर थाहा भएको गाइडले न्यानो लुगा बोक्न र चाँडै हिँड्न भन्छ। त्यसैगरी ज्योतिषले कठिन समयको पूर्वसंकेत दिन्छ, ताकि मन र व्यवहार दुवैमा तयार हुन सकियोस्।'),
        },
        {
          Icon: Sparkles,
          title: t('To know yourself', 'आफूलाई चिन्न'),
          body: t('The chart shows strengths and weak spots: where you will flourish and where you will have to work harder. Knowing this, you can put your energy where it counts.',
            'कुण्डलीले सबल र दुर्बल पक्ष देखाउँछ: कहाँ फस्टाउनुहुन्छ र कहाँ बढी मेहनत चाहिन्छ। यो थाहा भएपछि ऊर्जा सही ठाउँमा लगाउन सकिन्छ।'),
        },
        {
          Icon: HeartHandshake,
          title: t('For hope and patience', 'आशा र धैर्यका लागि'),
          body: t('Life does not stay the same. When trouble surrounds someone, knowing that a hard period has an end gives them the strength to hold on.',
            'जीवन सधैं एकनास रहँदैन। दुःखले घेरिँदा कठिन समयको पनि अन्त्य हुन्छ भन्ने थाहा पाउनुले टिकिरहने बल दिन्छ।'),
        },
        {
          Icon: CalendarHeart,
          title: t('For culture and right timing', 'संस्कृति र सही साइतका लागि'),
          body: t('Weddings, bratabandha, laying a foundation stone or opening a shop: in our tradition these begin at a sait (muhurta) chosen with Jyotish.',
            'विवाह, व्रतबन्ध, घरको जग हाल्ने वा पसल खोल्ने काम: हाम्रो परम्परामा यी ज्योतिषले निकालेको साइत (मुहूर्त) मा सुरु हुन्छन्।'),
        },
        {
          Icon: InSync,
          title: t('To be in sync with the universe', 'ब्रह्माण्डसँग तालमेल मिलाउन'),
          body: t('A farmer does not argue with the monsoon; he plants when the rain comes. Everything in nature moves in cycles: days, seasons, the Moon, the grahas. Jyotish shows which season of life you are in, so you can push forward when the tide is with you, rest and build when it is not, and stop working against the current.',
            'किसानले मनसुनसँग झगडा गर्दैन; पानी परेपछि रोपाइँ गर्छ। प्रकृतिमा सबै कुरा चक्रमा चल्छन्: दिन, ऋतु, चन्द्रमा, ग्रह। ज्योतिषले तपाईं जीवनको कुन ऋतुमा हुनुहुन्छ भनेर देखाउँछ, ताकि समय साथ दिँदा अघि बढ्न, साथ नदिँदा आराम र तयारी गर्न सकियोस्, र धारविपरीत पौडिन छोडियोस्।'),
        },
        {
          Icon: Footprints,
          title: t('To stop leaning on bhagya', 'भाग्यको भर पर्न छोड्न'),
          body: t('"It is all in my bhagya" can become an excuse to sit still. Jyotish teaches the opposite: bhagya is only the fruit of past karma, and today\'s karma is in your own hands. Once you understand your chart, you stop waiting for luck and start acting, making the bhagya you will meet tomorrow.',
            '"सबै भाग्यमा लेखेको छ" भन्नु हात बाँधेर बस्ने बहाना बन्न सक्छ। ज्योतिषले उल्टो सिकाउँछ: भाग्य त विगतको कर्मको फल मात्र हो, र आजको कर्म तपाईंकै हातमा छ। आफ्नो कुण्डली बुझेपछि भाग्य कुरेर बस्न छोडेर कर्म गर्न थालिन्छ, र भोलि भेटिने भाग्य आफैं बनाइन्छ।'),
        },
      ]} />

      <SubHeading>{t('Use it wisely', 'बुद्धिमानीसाथ प्रयोग गर्नुहोस्')}</SubHeading>
      <TwoSides
        good={{
          title: t('What it gives', 'यसले दिने कुरा'),
          items: [
            t('A positive outlook: fresh hope when everything seems dark.', 'सकारात्मक सोच: सबै अँध्यारो लाग्दा नयाँ आशा।'),
            t('A sense of time: knowing which work suits which period, and spotting opportunities.', 'समयको बोध: कुन समय कुन कामका लागि उपयुक्त, र अवसर चिन्ने क्षमता।'),
            t('A bond with nature: we are a small part of a vast cosmos, and it shapes us.', 'प्रकृतिसँगको नाता: हामी विशाल ब्रह्माण्डको सानो अंश हौं, र यसले हामीलाई आकार दिन्छ।'),
            t('Ancient knowledge kept alive: the astronomy and mathematics our ancestors built.', 'प्राचीन ज्ञानको संरक्षण: पुर्खाले विकास गरेको खगोल र गणित।'),
          ],
        }}
        bad={{
          title: t('How it goes wrong', 'कहाँ बिग्रन्छ'),
          items: [
            t('Leaning on fate instead of effort. This is the biggest danger: "whatever is written will happen", and the person stops trying.', 'मेहनतको सट्टा भाग्यमा भर। यो सबैभन्दा ठूलो खतरा हो: "भाग्यमा जे छ त्यही हुन्छ" भनेर प्रयास नै छोडिन्छ।'),
            t('Needless fear: a "bad dasha" told carelessly can fill a person with dread.', 'अनावश्यक डर: लापरवाहीसाथ भनिएको "खराब दशा" ले मानिसलाई त्रासले भरिदिन सक्छ।'),
            t('Exploitation: frauds who sell costly pujas and stones by feeding on fear.', 'शोषण: डर देखाएर महँगो पूजा र पत्थर बेच्ने ठगहरू।'),
            t('No scientific proof: modern science does not accept astrology as a science, and many call it superstition.', 'वैज्ञानिक प्रमाणको अभाव: आधुनिक विज्ञानले ज्योतिषलाई विज्ञान मान्दैन, र धेरैले अन्धविश्वास भन्छन्।'),
          ],
        }}
      />

      <KeyIdea>
        {t('Use Jyotish as a lamp, not as a remote control. It lights the path; your own feet still have to walk it.',
          'ज्योतिषलाई बत्तीको रूपमा प्रयोग गर्नुहोस्, रिमोट कन्ट्रोलको रूपमा होइन। यसले बाटो उज्यालो पार्छ; हिँड्ने खुट्टा भने तपाईंकै हुन्।')}
      </KeyIdea>
    </Topic>
  )
}

// ─── 2. History ──────────────────────────────────────────────────────────────

export function History() {
  const t = useT()
  return (
    <Topic id="history" eyebrow={t('Topic 2', 'विषय २')} title={t('The History of Jyotish', 'ज्योतिषको इतिहास')}>
      <Prose>
        <Tr
          en={<>
            <p>Long before there were books, temples or even farms, there was the sky. Jyotish did not begin with a rule written down. It began with people <strong>looking up</strong>, night after night, for thousands of years, and slowly noticing that what happens above keeps time with what happens below.</p>
            <p>Follow that story step by step.</p>
          </>}
          ne={<>
            <p>किताब, मन्दिर, यहाँसम्म कि खेतीभन्दा पनि धेरै अघिदेखि आकाश थियो। ज्योतिष कुनै लेखिएको नियमबाट सुरु भएन। यो हजारौं वर्षसम्म रातपछि रात मानिसहरूले <strong>माथि हेरेर</strong>, माथि हुने कुरा र तल हुने कुरा एकै तालमा चल्छन् भन्ने बिस्तारै थाहा पाएर सुरु भयो।</p>
            <p>त्यो कथा चरणबद्ध रूपमा हेरौं।</p>
          </>}
        />
      </Prose>

      <Scrolly
        steps={[
          <Tr key="0"
            en={<p><strong>The Stone Age.</strong> No electric light, no smoke from cities, no dust from traffic. On a clear night our ancestors could see <strong>thousands of stars</strong> and the bright river of the Milky Way. Today, from the middle of a city, we see only a few dozen. For people who slept under the open sky, the night sky was the biggest thing in their world, and they knew it by heart.</p>}
            ne={<p><strong>ढुंगे युग।</strong> न बिजुलीको बत्ती, न सहरको धुवाँ, न गाडीको धुलो। सफा रातमा हाम्रा पुर्खाले <strong>हजारौं तारा</strong> र आकाशगंगाको चम्किलो धार देख्थे। आज सहरको बीचबाट हामी मुस्किलले केही दर्जन तारा देख्छौं। खुला आकाशमुनि सुत्ने मानिसका लागि रातको आकाश संसारकै सबैभन्दा ठूलो कुरा थियो, र उनीहरूलाई यो कण्ठ थियो।</p>} />,
          <Tr key="1"
            en={<p><strong>Fixed stars and wanderers.</strong> Watching long enough, they saw that almost every star keeps its place: the same shapes rise every night, in the same order, season after season. But a few bright lights do not. They drift slowly through the star groups, speed up, slow down, and sometimes even loop backwards. These moving lights, together with the Sun and the Moon, became the <strong>grahas</strong>, "those that seize" our attention, and later our lives.</p>}
            ne={<p><strong>स्थिर तारा र डुल्ने ज्योति।</strong> लामो समय हेर्दै जाँदा उनीहरूले देखे: लगभग हरेक तारा आफ्नै ठाउँमा रहन्छ, उही आकृति हरेक रात, उही क्रममा, ऋतुपछि ऋतु उदाउँछन्। तर केही चम्किला ज्योति त्यसो गर्दैनन्। तिनीहरू तारासमूहबीच बिस्तारै सर्छन्, कहिले छिटो, कहिले ढिलो, कहिले त पछाडि फर्केर घेरो नै बनाउँछन्। यिनै डुल्ने ज्योति, सूर्य र चन्द्रमासहित, <strong>ग्रह</strong> बने: हाम्रो ध्यान, र पछि जीवन "समात्ने"।</p>} />,
          <Tr key="2"
            en={<p><strong>The Sun’s path.</strong> They watched where the Sun came up. Through the year its rising point walks north along the horizon until mid-summer, stops, turns, and walks south until mid-winter. People set up stones to mark those turning points: the first calendars. Against the stars, too, the Sun follows one fixed road, the <strong>ecliptic</strong>, and the Moon and all the grahas travel along that same road. That belt of sky became the twelve rashis and twenty-seven nakshatras.</p>}
            ne={<p><strong>सूर्यको बाटो।</strong> उनीहरूले सूर्य कहाँबाट उदाउँछ भनेर हेरे। वर्षभरि सूर्योदयको ठाउँ क्षितिजमा उत्तरतिर सर्दै ग्रीष्मको बीचसम्म पुग्छ, रोकिन्छ, फर्कन्छ, र जाडोको बीचसम्म दक्षिणतिर सर्छ। ती मोड चिनाउन मानिसले ढुंगा गाडे: यिनै पहिला पात्रो थिए। ताराहरूबीच पनि सूर्य एउटै निश्चित बाटो, <strong>क्रान्तिवृत्त</strong>, हिँड्छ, र चन्द्रमा तथा सबै ग्रह त्यही बाटोमा हिँड्छन्। आकाशको त्यही पट्टी बाह्र राशि र सत्ताइस नक्षत्र बन्यो।</p>} />,
          <Tr key="3"
            en={<p><strong>Thousands of years of data.</strong> The watching did not stop with one lifetime. Teachers passed it to students, by memory and later in writing: what the sky looked like each year, and what happened on Earth that year. A great eclipse, and the king died. Jupiter bright at the start of the year, and the harvest was rich. A comet, and sickness spread. A harsh Saturn, and the rains failed. Generation after generation, the record grew.</p>}
            ne={<p><strong>हजारौं वर्षको तथ्याङ्क।</strong> यो हेराइ एक जीवनमै रोकिएन। गुरुले शिष्यलाई, पहिले कण्ठ र पछि लेखेर, सुम्पिए: हरेक वर्ष आकाश कस्तो थियो, र त्यो वर्ष धर्तीमा के भयो। ठूलो ग्रहण लाग्यो, राजा बिते। वर्षको सुरुमा गुरु बलियो थियो, बाली राम्रो भयो। धूमकेतु देखियो, रोग फैलियो। शनि कठोर थियो, वर्षा भएन। पुस्तौंपुस्तासम्म अभिलेख बढ्दै गयो।</p>} />,
          <Tr key="4"
            en={<p><strong>Finding the pattern.</strong> With a record that long, something appears that no single life could show: the same picture in the sky keeps coming back with the same kind of event on Earth. This is what today we would call <strong>data science</strong>: put enough observations side by side and look for what repeats. The rishis did it with patience instead of computers, across centuries.</p>}
            ne={<p><strong>ढाँचा पत्ता लगाउनु।</strong> यति लामो अभिलेख भएपछि एउटा जीवनले कहिल्यै देखाउन नसक्ने कुरा देखिन्छ: आकाशको उही दृश्य फेरि फेरि धर्तीमा उस्तै घटनासँगै आउँछ। आज हामी यसलाई <strong>डाटा साइन्स</strong> भन्छौं: पर्याप्त अवलोकन छेउछेउमा राख्नु र के दोहोरिन्छ हेर्नु। ऋषिहरूले कम्प्युटरको सट्टा धैर्यका साथ, शताब्दीऔंसम्म यही गरे।</p>} />,
          <Tr key="5"
            en={<p><strong>Patterns become shastra.</strong> What kept repeating was written down as rules: which sky foretells famine, disease, war or a change of king, good rains or a rich harvest. These rules for the world became the <strong>Samhita</strong> branch. The same careful method, applied to the sky at one person’s birth, grew into <strong>Hora</strong>, the reading of an individual chart.</p>}
            ne={<p><strong>ढाँचा शास्त्र बन्यो।</strong> बारम्बार दोहोरिने कुरा नियमका रूपमा लेखिए: कस्तो आकाशले अनिकाल, रोग, युद्ध वा राजा फेरिने, राम्रो वर्षा वा राम्रो बालीको संकेत दिन्छ। संसारका लागि यी नियम <strong>संहिता</strong> शाखा बने। उही सावधान विधि एक व्यक्तिको जन्मको आकाशमा लागू गर्दा <strong>होरा</strong>, अर्थात् व्यक्तिगत कुण्डली हेर्ने शाखा, विकसित भयो।</p>} />,
        ]}
        visual={step => <AncientSky step={step} />}
      />

      <SubHeading>{t('The same story all over the world', 'संसारभर उस्तै कथा')}</SubHeading>
      <Points items={[
        {
          Icon: Landmark,
          title: t('Mesopotamia', 'मेसोपोटामिया'),
          body: t('Babylonian priests pressed sky omens into clay tablets for centuries: eclipses, the paths of planets, and what followed for the king and the land. Many of these tablets survive today.',
            'बेबिलोनका पुजारीहरूले शताब्दीऔंसम्म आकाशका शकुन माटोका पाटीमा कुँदे: ग्रहण, ग्रहको बाटो, र त्यसपछि राजा र देशमा के भयो। तीमध्ये धेरै पाटी आज पनि सुरक्षित छन्।'),
        },
        {
          Icon: ScrollText,
          title: t('China', 'चीन'),
          body: t('Court astronomers kept an unbroken log of eclipses, comets and "guest stars" for over two thousand years, because the emperor’s rule was believed to depend on the sky.',
            'दरबारका खगोलविद्हरूले दुई हजार वर्षभन्दा बढी ग्रहण, धूमकेतु र "अतिथि तारा" को निरन्तर अभिलेख राखे, किनभने सम्राटको शासन आकाशमा भर पर्छ भन्ने विश्वास थियो।'),
        },
        {
          Icon: Sun,
          title: t('Stone monuments', 'ढुंगाका स्मारक'),
          body: t('From Stonehenge in Britain to stone circles in many lands, ancient people lined up great stones with the sunrise on the longest and shortest days of the year.',
            'बेलायतको स्टोनहेन्जदेखि धेरै देशका ढुंगे घेरासम्म, प्राचीन मानिसले वर्षको सबैभन्दा लामो र छोटो दिनको सूर्योदयसँग मिल्ने गरी ठूला ढुंगा ठड्याए।'),
        },
        {
          Icon: BookOpen,
          title: t('India', 'भारतवर्ष'),
          body: t('Here the watching was joined to deep reflection. The Vedas name the nakshatras and time their rituals by the sky, and the rishis shaped what they saw into a complete system: Jyotish.',
            'यहाँ अवलोकनलाई गहिरो चिन्तनसँग जोडियो। वेदले नक्षत्रको नाम लिन्छ र अनुष्ठानको समय आकाशबाट तय गर्छ, अनि ऋषिहरूले देखेका कुरालाई पूर्ण पद्धतिमा ढाले: ज्योतिष।'),
        },
      ]} />

      <KeyIdea>
        {t('Jyotish began as observation: the sky watched, the Earth recorded, and patterns drawn out over thousands of years. Only then did the rules come.',
          'ज्योतिष अवलोकनबाट सुरु भयो: आकाश हेरियो, धर्तीका घटना लेखिए, र हजारौं वर्षमा ढाँचा निकालियो। नियम त त्यसपछि मात्र आए।')}
      </KeyIdea>

      <SubHeading>{t('From the Vedas to today', 'वेददेखि आजसम्म')}</SubHeading>
      <Figure caption={t('Tap a point on the line, or use the arrows. Dates for the oldest periods are traditional or approximate.', 'रेखाको बिन्दु थिच्नुहोस् वा तीर प्रयोग गर्नुहोस्। सबैभन्दा पुराना कालका मिति परम्परागत वा अनुमानित हुन्।')}>
        <HistoryTimeline />
      </Figure>
    </Topic>
  )
}

// ─── 3. Science ──────────────────────────────────────────────────────────────

export function Science() {
  const t = useT()
  return (
    <Topic id="science" eyebrow={t('Topic 3', 'विषय ३')} title={t('Astrology and Science', 'ज्योतिष र विज्ञान')}>
      <Prose>
        <Tr
          en={<p>For most of history, astronomy and astrology were one subject. The same scholars who read birth charts also calculated eclipses, measured the year and made calendars. Here is where the two still meet.</p>}
          ne={<p>इतिहासको धेरैजसो समय खगोल र ज्योतिष एउटै विषय थिए। कुण्डली हेर्ने विद्वानहरूले नै ग्रहण गणना गर्थे, वर्ष नाप्थे र पात्रो बनाउँथे। यी दुई अझै कहाँ भेटिन्छन्, हेरौं।</p>}
        />
      </Prose>
      <Points items={[
        {
          Icon: Calculator,
          title: t('Exact mathematics', 'ठ्याक्कै गणित'),
          body: t('Texts like the Surya Siddhanta give methods to work out when, and from where, an eclipse will be seen. Panchang-makers in Nepal still predict eclipses to the minute.',
            'सूर्य सिद्धान्त जस्ता ग्रन्थले ग्रहण कहिले र कहाँबाट देखिन्छ भनेर निकाल्ने विधि दिन्छन्। नेपालका पञ्चाङ्गकारहरू आज पनि मिनेटसम्म ग्रहणको पूर्वानुमान गर्छन्।'),
        },
        {
          Icon: Telescope,
          title: t('Names that match measurement', 'नापसँग मिल्ने नाम'),
          body: t('Saturn was named Shanaishchara, "the one who moves slowly". Astronomy confirms it: Saturn takes about 29½ years to circle the Sun, the slowest of the planets we can see with the naked eye.',
            'शनिलाई शनैश्चर, अर्थात् "बिस्तारै हिँड्ने" नाम दिइएको थियो। खगोल विज्ञानले यसलाई पुष्टि गर्छ: शनिलाई सूर्यको एक फन्को लगाउन करिब साढे २९ वर्ष लाग्छ, नाङ्गो आँखाले देखिने ग्रहमध्ये सबैभन्दा ढिलो।'),
        },
        {
          Icon: Waves,
          title: t('The sky moves life on Earth', 'आकाशले पृथ्वीको जीवन चलाउँछ'),
          body: t('Science fully accepts that the Sun sets the seasons and our body clock, and that the Moon’s gravity raises the ocean tides. Many sea creatures, such as corals, time their spawning by the Moon.',
            'विज्ञानले पूर्ण रूपमा मान्छ कि सूर्यले ऋतु र शरीरको घडी तय गर्छ, र चन्द्रमाको गुरुत्वाकर्षणले समुद्रमा ज्वारभाटा ल्याउँछ। कोरल जस्ता धेरै समुद्री जीवले चन्द्रमा हेरेर प्रजनन गर्छन्।'),
        },
        {
          Icon: Orbit,
          title: t('As in the body, so in the cosmos', 'यथा पिण्डे तथा ब्रह्माण्डे'),
          body: t('Ancient thought holds that what exists in the universe exists in us. The body is made of the same five elements, earth, water, fire, air and space, and Jyotish links each element to the grahas.',
            'प्राचीन दर्शन भन्छ, जे ब्रह्माण्डमा छ, त्यही हामीमा छ। शरीर पनि उही पञ्चतत्व (पृथ्वी, जल, अग्नि, वायु, आकाश) ले बनेको छ, र ज्योतिषले हरेक तत्वलाई ग्रहसँग जोड्छ।'),
        },
      ]} />

      <Figure caption={t('The Moon raises a bulge of water on the side facing it, and another on the far side. Turn it all the way round and the beach gets two high tides.',
        'चन्द्रमाले आफूतिर फर्केको भागमा र ठीक उल्टो भागमा पानी उठाउँछ। पूरा एक फन्को घुमाउँदा किनारमा दुई पटक ज्वार आउँछ।')}>
        <MoonTides />
      </Figure>

      <Prose>
        <Tr
          en={<>
            <h3>Where the two part ways</h3>
            <p>Jyotish reasons that if the Moon can lift whole oceans, it can stir a body that is mostly water. Science has not confirmed this: the Moon’s pull on a single person is extremely small. So the best way to understand Jyotish is not as a force that pushes us, but as a set of <strong>signs</strong> that show, the way a clock shows the time without causing it.</p>
            <p>Think also of medicine. Fifty years ago doctors could not cure illnesses they cure easily today, and that did not make medicine false. A reading, likewise, is only as good as the astrologer’s learning. Half-trained astrologers, like half-trained doctors, do harm. That is why this course asks you to study properly, test what you learn on real charts, and stay humble.</p>
          </>}
          ne={<>
            <h3>दुई कहाँ छुट्टिन्छन्</h3>
            <p>ज्योतिषको तर्क छ: चन्द्रमाले पूरै समुद्र उचाल्न सक्छ भने धेरैजसो पानीले बनेको शरीरलाई पनि हल्लाउन सक्छ। विज्ञानले यो पुष्टि गरेको छैन: एक व्यक्तिमाथि चन्द्रमाको तान अत्यन्त सानो हुन्छ। त्यसैले ज्योतिषलाई हामीलाई धकेल्ने बलको रूपमा भन्दा <strong>संकेत</strong>को रूपमा बुझ्नु राम्रो हो, जसरी घडीले समय देखाउँछ तर समय बनाउँदैन।</p>
            <p>चिकित्सा विज्ञान पनि सम्झनुहोस्। पचास वर्षअघि डाक्टरहरूले आज सजिलै निको पार्ने रोग पनि निको पार्न सक्दैनथे, तर त्यसले चिकित्सा विज्ञान झुटो साबित भएन। फलादेश पनि ज्योतिषीको ज्ञान जति राम्रो, त्यति नै राम्रो हुन्छ। अधकल्चो डाक्टर जस्तै अधकल्चो ज्योतिषीले पनि हानि गर्छ। त्यसैले यो कोर्सले राम्ररी पढ्न, सिकेको कुरा वास्तविक कुण्डलीमा जाँच्न र विनम्र रहन सिकाउँछ।</p>
          </>}
        />
      </Prose>
    </Topic>
  )
}

// ─── 4. Planets and us ───────────────────────────────────────────────────────

export function PlanetsAndUs() {
  const t = useT()
  return (
    <Topic id="planets" eyebrow={t('Topic 4', 'विषय ४')} title={t('How the Grahas Touch Our Lives', 'ग्रहले हाम्रो जीवनलाई कसरी छुन्छन्')}>
      <Prose>
        <Tr
          en={<>
            <p><em>This is a first look. Each graha gets its own detailed chapter later in the course.</em></p>
            <p>The word <strong>graha</strong> comes from the Sanskrit root <em>grah</em>: to seize, to grasp, to take hold of. A graha is whatever, moving through the sky, takes hold of the minds and fortunes of beings on Earth. That is why Jyotish calls the Sun a graha even though it is a star, and the Moon a graha though it is a satellite: the word means "that which influences", not "planet".</p>
            <p>Jyotish uses nine: the Sun, the Moon, the five planets we can see with the naked eye, and <strong>Rahu</strong> and <strong>Ketu</strong>, the two points where the Moon’s path crosses the Sun’s, where eclipses happen. Rahu and Ketu always sit exactly opposite each other, 180° apart, yet they are not simply opposites: each works in its own way.</p>
            <p>The grahas do not hand out happiness or sorrow by their own wish. They show <strong>when and how</strong> the fruits of our past karma arrive. Saturn is called <em>karmaphala-data</em>, the giver of the fruits of karma: slow, but always just.</p>
            <p>Each graha also carries a <strong>guna</strong>. The Sun, Moon and Jupiter are sattvic, bringing clarity and calm. Mercury and Venus are rajasic, bringing desire and activity. Mars, Saturn, Rahu and Ketu are tamasic, and can bring heaviness, attachment and confusion. Whichever grahas are strong in a chart, their guna shows in the person’s nature.</p>
          </>}
          ne={<>
            <p><em>यो पहिलो झलक मात्र हो। हरेक ग्रहको विस्तृत अध्याय कोर्समा पछि आउँछ।</em></p>
            <p><strong>ग्रह</strong> शब्द संस्कृतको <em>ग्रह्</em> धातुबाट बनेको हो: पक्रनु, समात्नु, ग्रहण गर्नु। आकाशमा घुम्दै पृथ्वीका प्राणीको मन र भाग्यलाई आफ्नो प्रभावमा लिने जुन पिण्ड हो, त्यही ग्रह हो। त्यसैले तारा भए पनि सूर्यलाई र उपग्रह भए पनि चन्द्रमालाई ज्योतिषमा ग्रह भनिन्छ: यो शब्दको अर्थ "प्रभाव पार्ने" हो, "planet" होइन।</p>
            <p>ज्योतिषमा नौ ग्रह लिइन्छ: सूर्य, चन्द्रमा, नाङ्गो आँखाले देखिने पाँच ग्रह, र <strong>राहु</strong> र <strong>केतु</strong>, चन्द्रमाको बाटोले सूर्यको बाटो काट्ने ती दुई बिन्दु जहाँ ग्रहण लाग्छ। राहु र केतु सधैं ठीक १८० डिग्री उल्टो बस्छन्, तर एकअर्काका सीधा उल्टा होइनन्: दुवैको काम गर्ने आफ्नै तरिका छ।</p>
            <p>ग्रहहरू आफ्नै इच्छाले सुख वा दुःख बाँड्दैनन्। तिनले हाम्रो विगतको कर्मको फल <strong>कहिले र कसरी</strong> आउँछ भनेर देखाउँछन्। शनिलाई <em>कर्मफलदाता</em> भनिन्छ: ढिलो, तर सधैं न्यायपूर्ण।</p>
            <p>हरेक ग्रहको <strong>गुण</strong> पनि हुन्छ। सूर्य, चन्द्र र बृहस्पति सात्त्विक हुन्, जसले स्पष्टता र शान्ति दिन्छन्। बुध र शुक्र राजसिक हुन्, जसले इच्छा र क्रियाशीलता बढाउँछन्। मंगल, शनि, राहु र केतु तामसिक हुन्, जसले भारीपन, मोह र भ्रम ल्याउन सक्छन्। कुण्डलीमा जुन ग्रह बलियो हुन्छ, व्यक्तिको स्वभावमा त्यसैको गुण देखिन्छ।</p>
          </>}
        />
      </Prose>

      <SubHeading>{t('The grahas as the senses of the cosmos', 'ब्रह्माण्डका ज्ञानेन्द्रिय: ग्रह')}</SubHeading>
      <Prose>
        <Tr
          en={<p>Our five senses take in the outside world (form, sound, smell, taste and touch) and carry it inward to the mind. In the same way, the nine grahas take in the energy of the cosmos, and the store of our karma, and bring it out into our lives.</p>}
          ne={<p>हाम्रा पाँच ज्ञानेन्द्रियले बाहिरी संसार (रूप, शब्द, गन्ध, रस, स्पर्श) ग्रहण गरेर भित्र मनसम्म पुर्‍याउँछन्। त्यसैगरी नवग्रहले ब्रह्माण्डको ऊर्जा र हाम्रो कर्मको भण्डार ग्रहण गरेर जीवनमा प्रकट गराउँछन्।</p>}
        />
      </Prose>
      <Figure caption={t('Tap a graha.', 'ग्रह थिच्नुहोस्।')}>
        <GrahaSenses />
      </Figure>

      <SubHeading>{t('One broadcast, many receivers', 'एउटै प्रसारण, धेरै रिसिभर')}</SubHeading>
      <Prose>
        <Tr
          en={<p>Think of each graha as a radio station, always broadcasting its own frequency. Your body and mind are the radio set, and your birth chart, above all the Lagna and the Moon, decides how good that set is. Saturn sends the same signal of discipline to everyone. A strong receiver turns it into patience and steady work; a weak one hears only static, as stress and delay. The station is the same; the sound depends on the set.</p>}
          ne={<p>हरेक ग्रहलाई आफ्नै फ्रिक्वेन्सी सधैं प्रसारण गरिरहने रेडियो स्टेशन ठान्नुहोस्। तपाईंको शरीर र मन रेडियो सेट हो, र तपाईंको कुण्डली, विशेष गरी लग्न र चन्द्रमा, त्यो सेट कत्तिको राम्रो छ भनेर तय गर्छ। शनिले सबैलाई अनुशासनको उही संकेत पठाउँछ। बलियो रिसिभरले त्यसलाई धैर्य र निरन्तर मेहनतमा बदल्छ; कमजोरले खसखस मात्र सुन्छ, तनाव र ढिलाइका रूपमा। स्टेशन एउटै हो; आवाज सेटमा भर पर्छ।</p>}
        />
      </Prose>
      <Figure caption={t('Pick a station and move the slider.', 'स्टेशन छान्नुहोस् र स्लाइडर सार्नुहोस्।')}>
        <RadioReceiver />
      </Figure>
    </Topic>
  )
}

// ─── 5. Desh, kaal, patra ────────────────────────────────────────────────────

export function DeshKaalPatra() {
  const t = useT()
  return (
    <Topic id="desh-kaal-patra" eyebrow={t('Topic 5', 'विषय ५')} title={t('Desh, Kaal and Patra', 'देश, काल र पात्र')}>
      <Prose>
        <Tr
          en={<>
            <p>The classical teachers give one firm warning: <strong>never predict from the chart alone.</strong> Every reading must weigh five things.</p>
            <ul>
              <li><strong>Desh</strong> (place): the same planets give different results in different places. Someone raised in the desert and someone raised in the Himalaya face different chances and challenges, and their culture shapes what they can do.</li>
              <li><strong>Kaal</strong> (time): professions, technology and values change from age to age, so a yoga must be translated for its era. Old texts promise "many cattle" as a sign of wealth; in a farming age that was riches, today it may mean property, savings or a thriving business.</li>
              <li><strong>Paristhiti</strong> (circumstances): family, money, schooling and health shape how a chart unfolds. So do disasters, pandemics and wars, which can change everyone’s results at once.</li>
              <li><strong>Patra</strong> (the person): each person has their own temperament, body, mind and samskaras. A creative yoga may make a musician of one person and an inventive engineer of another, depending on where their interest lies.</li>
              <li><strong>Purushartha</strong> (effort): the most important of all. Jyotish shows possibilities; effort decides how much of them comes true. A good dasha wasted in idleness gives little; a hard dasha met with determination can be crossed.</li>
            </ul>
          </>}
          ne={<>
            <p>शास्त्रीय आचार्यहरूको एउटा कडा चेतावनी छ: <strong>कुण्डली मात्र हेरेर कहिल्यै फलादेश नगर्नु।</strong> हरेक फलादेशमा पाँच कुरा तौलिनुपर्छ।</p>
            <ul>
              <li><strong>देश</strong> (स्थान): उही ग्रहले फरक ठाउँमा फरक फल दिन्छ। मरुभूमिमा हुर्केको र हिमालमा हुर्केको व्यक्तिका अवसर र चुनौती फरक हुन्छन्, र संस्कृतिले उसले गर्न सक्ने कुरालाई आकार दिन्छ।</li>
              <li><strong>काल</strong> (समय): युगअनुसार पेशा, प्रविधि र मूल्यमान्यता बदलिन्छन्, त्यसैले योगलाई आफ्नो युगअनुसार अनुवाद गर्नुपर्छ। पुराना ग्रन्थमा धनको संकेत "धेरै गाईवस्तु" भनिएको छ; कृषि युगमा त्यो सम्पत्ति थियो, आज त्यसको अर्थ घरजग्गा, बचत वा फस्टाएको व्यवसाय हुन सक्छ।</li>
              <li><strong>परिस्थिति</strong> (वातावरण): परिवार, आर्थिक अवस्था, शिक्षा र स्वास्थ्यले कुण्डली कसरी फल्छ भन्ने तय गर्छन्। प्रकोप, महामारी र युद्धले पनि सबैको फल एकैचोटि बदल्न सक्छन्।</li>
              <li><strong>पात्र</strong> (व्यक्ति): हरेक व्यक्तिको आफ्नै स्वभाव, शरीर, मन र संस्कार हुन्छ। एउटै सिर्जनात्मक योगले रुचिअनुसार कसैलाई संगीतकार र कसैलाई आविष्कारक इन्जिनियर बनाउन सक्छ।</li>
              <li><strong>पुरुषार्थ</strong> (प्रयत्न): सबैभन्दा महत्त्वपूर्ण। ज्योतिषले सम्भावना देखाउँछ; त्यसमध्ये कति साकार हुन्छ भन्ने प्रयत्नले तय गर्छ। अल्छीमा खेर गएको राम्रो दशाले थोरै दिन्छ; दृढ संकल्पसाथ सामना गरिएको कठिन दशा पार गर्न सकिन्छ।</li>
            </ul>
          </>}
        />
      </Prose>

      <Figure caption={t('Change each factor and watch the same yoga turn into a different life.', 'हरेक पक्ष बदल्नुहोस् र एउटै योग फरक जीवनमा बदलिएको हेर्नुहोस्।')}>
        <SameYogaDifferentLives />
      </Figure>

      <KeyIdea>
        {t('Jyotish is a guide. Doing the work is the person’s own responsibility.', 'ज्योतिष मार्गदर्शक हो। कर्म गर्ने जिम्मा व्यक्ति स्वयम्‌को हो।')}
      </KeyIdea>
    </Topic>
  )
}
