import { BookOpen, Sparkles } from 'lucide-react'
import { Reveal } from '@/course/kit/Reveal'
import { useLang, useT } from '@/i18n/language'

type Bi = { en: string; ne: string }

interface Era {
  when: Bi
  title: Bi
  body: Bi
  points: { en: string[]; ne: string[] }
  works?: Bi
  why: Bi
  verse?: { sanskrit: string; meaning: Bi }
}

// Dates for the oldest periods are traditional or approximate, and scholars still debate them.
const ERAS: Era[] = [
  {
    when: { en: 'c. 1500–500 BCE', ne: 'करिब ई.पू. १५००–५००' },
    title: { en: 'The Vedic age: the sky as sacred time', ne: 'वैदिक काल: पवित्र समयको रूपमा आकाश' },
    body: {
      en: 'The oldest layer of Jyotish lives in the Vedas themselves. Here the sky is not yet used to read a person’s life. It is used to know when: when the new Moon and full Moon fall, when the year turns, when each yajna must be performed for it to bear fruit.',
      ne: 'ज्योतिषको सबैभन्दा पुरानो तह वेदभित्रै छ। यहाँ आकाश व्यक्तिको जीवन पढ्न होइन, समय थाहा पाउन प्रयोग हुन्छ: औंसी र पूर्णिमा कहिले पर्छ, वर्ष कहिले फेरिन्छ, र हरेक यज्ञ फलदायी हुन कहिले गर्नुपर्छ।',
    },
    points: {
      en: [
        'The Rigveda speaks of a year of 12 months and 360 days, and knows of an extra 13th month to keep the Moon’s months in step with the Sun’s year: the seed of adhik maas.',
        'The Taittiriya Samhita and Atharvaveda list the nakshatras with their ruling deities, the Moon moving through them like a king visiting his queens.',
        'Rituals were tied to the lunar calendar: darsha (new Moon) and purnamasa (full Moon) offerings, and seasonal yajnas at the solstices.',
      ],
      ne: [
        'ऋग्वेदमा १२ महिना र ३६० दिनको वर्षको चर्चा छ, र चन्द्रमासलाई सौर्य वर्षसँग मिलाउन थपिने १३औं महिनाको पनि उल्लेख छ: अधिकमासको बीउ।',
        'तैत्तिरीय संहिता र अथर्ववेदमा नक्षत्र र तिनका अधिपति देवताको सूची छ; चन्द्रमा राजा आफ्ना रानीकहाँ जाएझैं नक्षत्रहरूमा घुम्छ।',
        'अनुष्ठान चन्द्र पात्रोसँग जोडिएका थिए: दर्श (औंसी) र पूर्णमास (पूर्णिमा) का आहुति, र अयनका समयका ऋतुयज्ञ।',
      ],
    },
    works: { en: 'Rigveda, Yajurveda (Taittiriya Samhita), Atharvaveda', ne: 'ऋग्वेद, यजुर्वेद (तैत्तिरीय संहिता), अथर्ववेद' },
    why: {
      en: 'The basic units of Jyotish, the lunar month, the solar year and the nakshatras, are already here.',
      ne: 'ज्योतिषका आधारभूत एकाइ, चन्द्रमास, सौर्य वर्ष र नक्षत्र, यहीँ देखिन्छन्।',
    },
  },
  {
    when: { en: 'c. 1200–400 BCE', ne: 'करिब ई.पू. १२००–४००' },
    title: { en: 'Vedanga Jyotisha: the eye of the Veda', ne: 'वेदाङ्ग ज्योतिष: वेदको आँखा' },
    body: {
      en: 'The Veda has six helping limbs, the Vedangas: Shiksha (pronunciation), Kalpa (ritual), Vyakarana (grammar), Nirukta (meaning of words), Chhanda (metre) and Jyotish (time). Jyotish is called the eye of the Veda, because without it no one can see the right moment. The oldest surviving manual is the Vedanga Jyotisha of Lagadha.',
      ne: 'वेदका छ सहायक अङ्ग छन्, वेदाङ्ग: शिक्षा (उच्चारण), कल्प (कर्मकाण्ड), व्याकरण, निरुक्त (शब्दको अर्थ), छन्द र ज्योतिष (समय)। ज्योतिषलाई वेदको आँखा भनिन्छ, किनभने यसबिना सही क्षण कसैले देख्न सक्दैन। उपलब्ध सबैभन्दा पुरानो ग्रन्थ लगधको वेदाङ्ग ज्योतिष हो।',
    },
    points: {
      en: [
        'It uses a cycle (yuga) of 5 years, with 62 lunar months in each, to keep the calendar right.',
        'It gives rules to work out the new and full Moons, the nakshatra of the day, and the turning of the Sun at the solstices.',
        'It is pure astronomy and timekeeping: there are no birth charts yet.',
      ],
      ne: [
        'पात्रो मिलाउन यसले ५ वर्षको युग प्रयोग गर्छ, जसमा ६२ चन्द्रमास हुन्छन्।',
        'औंसी र पूर्णिमा, दिनको नक्षत्र, र अयनमा सूर्य फर्कने समय निकाल्ने नियम यसमा छन्।',
        'यो शुद्ध खगोल र समय गणना हो: यसमा अझै जन्मकुण्डली छैन।',
      ],
    },
    works: { en: 'Vedanga Jyotisha (Rik and Yajus versions)', ne: 'वेदाङ्ग ज्योतिष (ऋक् र याजुष पाठ)' },
    why: {
      en: 'Jyotish is given its place inside the Vedic tradition, as the science of time.',
      ne: 'ज्योतिषले वैदिक परम्पराभित्र समयको विज्ञानका रूपमा आफ्नो स्थान पायो।',
    },
    verse: {
      sanskrit: 'यथा शिखा मयूराणां नागानां मणयो यथा। तद्वद् वेदाङ्गशास्त्राणां ज्योतिषं मूर्धनि स्थितम्॥',
      meaning: {
        en: 'As the crest on a peacock, as the jewel on a serpent’s head, so Jyotish stands at the head of the Vedanga sciences. (Vedanga Jyotisha)',
        ne: 'मयूरको शिखा र नागको मणिझैं वेदाङ्ग शास्त्रहरूमा ज्योतिष शिरमा रहेको छ। (वेदाङ्ग ज्योतिष)',
      },
    },
  },
  {
    when: { en: 'Epics and Puranas', ne: 'इतिहास र पुराण' },
    title: { en: 'The sky in the great stories', ne: 'महाकाव्यमा आकाश' },
    body: {
      en: 'In the Ramayana and the Mahabharata the sky is part of the story. Births are given with their nakshatra and lagna, and great events are announced by signs in the heavens. The Puranas describe the shape of the cosmos, the motion of the grahas and the vast cycles of yugas and kalpas.',
      ne: 'रामायण र महाभारतमा आकाश कथाकै अंग हो। जन्मलाई नक्षत्र र लग्नसहित वर्णन गरिन्छ, र ठूला घटनाको सूचना आकाशका संकेतले दिन्छ। पुराणहरूले ब्रह्माण्डको आकार, ग्रहको गति र युग तथा कल्पका विशाल चक्र वर्णन गर्छन्।',
    },
    points: {
      en: [
        'The Ramayana describes Shri Rama’s birth in Punarvasu nakshatra with Karka lagna, and several grahas in exaltation.',
        'Before the Kurukshetra war, the Mahabharata lists ill omens in the sky: eclipses close together, harsh grahas in difficult places.',
        'The idea that the sky foretells the fortune of kings and kingdoms is already firmly in place.',
      ],
      ne: [
        'रामायणमा श्रीरामको जन्म पुनर्वसु नक्षत्र र कर्कट लग्नमा, धेरै ग्रह उच्चमा रहेको वर्णन छ।',
        'कुरुक्षेत्र युद्धअघि महाभारतले आकाशका अपशकुन गनाउँछ: नजिकनजिकै ग्रहण, कठोर ग्रह कठिन स्थानमा।',
        'आकाशले राजा र राज्यको भाग्य बताउँछ भन्ने धारणा यतिबेलासम्म दरिलो भइसकेको थियो।',
      ],
    },
    works: { en: 'Ramayana, Mahabharata, Vishnu Purana, Bhagavata Purana', ne: 'रामायण, महाभारत, विष्णु पुराण, भागवत पुराण' },
    why: {
      en: 'Jyotish moves from the ritual hall into the life of kings and ordinary people.',
      ne: 'ज्योतिष यज्ञशालाबाट राजा र आम मानिसको जीवनसम्म पुग्यो।',
    },
  },
  {
    when: { en: 'The rishis (traditional)', ne: 'ऋषि परम्परा' },
    title: { en: 'Parashara, Jaimini and the eighteen acharyas', ne: 'पराशर, जैमिनी र अठार आचार्य' },
    body: {
      en: 'Tradition names eighteen founding teachers of Jyotish: Surya, Pitamaha, Vyasa, Vasishtha, Atri, Parashara, Kashyapa, Narada, Garga, Marichi, Manu, Angiras, Lomasha, Paulisha, Chyavana, Yavana, Bhrigu and Shaunaka. From this lineage comes Hora, the reading of an individual birth chart.',
      ne: 'परम्पराले ज्योतिषका अठार मूल आचार्यको नाम लिन्छ: सूर्य, पितामह, व्यास, वशिष्ठ, अत्रि, पराशर, कश्यप, नारद, गर्ग, मरीचि, मनु, अङ्गिरा, लोमश, पौलिश, च्यवन, यवन, भृगु र शौनक। यही परम्पराबाट होरा, अर्थात् व्यक्तिगत जन्मकुण्डली हेर्ने विद्या, आयो।',
    },
    points: {
      en: [
        'Maharishi Parashara, taught as the father of Vedic astrology, set out the twelve houses, the yogas, the divisional charts and the Vimshottari dasha in the Brihat Parashara Hora Shastra.',
        'Maharishi Jaimini gave a second system in the Jaimini Sutras, with chara karakas and aspects between whole rashis.',
        'Bhrigu’s name lives on in the Bhrigu Samhita, and Garga’s in the Garga Samhita.',
      ],
      ne: [
        'वैदिक ज्योतिषका पिता मानिने महर्षि पराशरले बृहत् पराशर होरा शास्त्रमा बाह्र भाव, योग, वर्ग कुण्डली र विंशोत्तरी दशा व्यवस्थित गर्नुभयो।',
        'महर्षि जैमिनीले जैमिनी सूत्रमा चर कारक र राशि दृष्टिसहितको अर्को पद्धति दिनुभयो।',
        'भृगुको नाम भृगु संहितामा र गर्गको नाम गर्ग संहितामा जीवित छ।',
      ],
    },
    works: { en: 'Brihat Parashara Hora Shastra, Jaimini Sutras', ne: 'बृहत् पराशर होरा शास्त्र, जैमिनी सूत्र' },
    why: {
      en: 'Almost every method used to read a kundali today goes back to this lineage.',
      ne: 'आज कुण्डली हेर्ने लगभग हरेक विधि यही परम्परासम्म पुग्छ।',
    },
  },
  {
    when: { en: '1st–3rd century CE', ne: 'पहिलो–तेस्रो शताब्दी' },
    title: { en: 'Meeting other traditions', ne: 'अरू परम्परासँगको भेट' },
    body: {
      en: 'Trade routes carried ideas as well as goods. Indian astronomers learned from and debated with Greek (Yavana) astronomy, and took what was useful into their own system. Varahamihira himself later wrote that the Yavanas, though foreigners, deserved respect like rishis for their knowledge of the sky.',
      ne: 'व्यापारिक बाटोले सामान मात्र होइन, विचार पनि बोके। भारतीय खगोलविद्हरूले ग्रीक (यवन) खगोलबाट सिके, बहस गरे, र उपयोगी कुरा आफ्नै पद्धतिमा समेटे। पछि वराहमिहिरले स्वयं लेखे कि आकाशको ज्ञानका कारण यवन विदेशी भए पनि ऋषिसरह सम्मानयोग्य छन्।',
    },
    points: {
      en: [
        'The Yavanajataka, rendered into Sanskrit verse by Sphujidhvaja (269 CE), is one of the oldest surviving texts on birth charts in Sanskrit.',
        'Later siddhantas named Paulisha and Romaka show this exchange in astronomy.',
        'The rashis, the houses and the planetary days took the shape in which we know them.',
      ],
      ne: [
        'स्फुजिध्वजले (सन् २६९) संस्कृत श्लोकमा ढालेको यवनजातक संस्कृतमा जन्मकुण्डलीसम्बन्धी उपलब्ध सबैभन्दा पुराना ग्रन्थमध्ये एक हो।',
        'पछिका पौलिश र रोमक सिद्धान्तले खगोलमा यो आदानप्रदान देखाउँछन्।',
        'राशि, भाव र वारहरूले हामीले चिनेको रूप लिए।',
      ],
    },
    works: { en: 'Yavanajataka, Paulisha and Romaka Siddhantas', ne: 'यवनजातक, पौलिश र रोमक सिद्धान्त' },
    why: {
      en: 'Jyotish grew by testing and absorbing knowledge, not by standing still.',
      ne: 'ज्योतिष स्थिर बसेर होइन, ज्ञान जाँचेर र आत्मसात् गरेर बढ्यो।',
    },
  },
  {
    when: { en: '499 CE', ne: 'सन् ४९९' },
    title: { en: 'Aryabhata: astronomy becomes mathematics', ne: 'आर्यभट्ट: खगोल गणित बन्यो' },
    body: {
      en: 'At just 23, Aryabhata of Kusumapura (near today’s Patna) wrote the Aryabhatiya in 121 compact verses. It turned the movement of the grahas into exact calculation, and some of its ideas were centuries ahead of their time.',
      ne: 'कुसुमपुर (आजको पटना नजिक) का आर्यभट्टले २३ वर्षकै उमेरमा १२१ श्लोकको आर्यभटीय लेखे। यसले ग्रहको गतिलाई ठ्याक्कै गणनामा बदल्यो, र यसका केही विचार शताब्दीऔं अघि थिए।',
    },
    points: {
      en: [
        'The Earth turns on its own axis; it is the Earth that moves, not the stars, like the shore seeming to move to someone in a boat.',
        'Eclipses are shadows: the Moon in the Earth’s shadow, or the Moon’s shadow on the Earth.',
        'He gave π as about 3.1416, a table of sines, and methods to calculate the true position of each graha.',
      ],
      ne: [
        'पृथ्वी आफ्नै अक्षमा घुम्छ; तारा होइन, पृथ्वी चल्छ, जसरी डुंगामा बस्नेलाई किनार चलेजस्तो लाग्छ।',
        'ग्रहण छाया हो: पृथ्वीको छायामा चन्द्रमा, वा पृथ्वीमा चन्द्रमाको छाया।',
        'उहाँले π लगभग ३.१४१६ हुन्छ भन्नुभयो, ज्या (साइन) तालिका दिनुभयो, र हरेक ग्रहको स्पष्ट स्थिति निकाल्ने विधि दिनुभयो।',
      ],
    },
    works: { en: 'Aryabhatiya', ne: 'आर्यभटीय' },
    why: {
      en: 'Siddhanta, the calculating branch, now stood on rigorous mathematics.',
      ne: 'गणना गर्ने शाखा, सिद्धान्त, अब कडा गणितमा उभियो।',
    },
  },
  {
    when: { en: 'c. 505–587 CE', ne: 'करिब सन् ५०५–५८७' },
    title: { en: 'Varahamihira: master of all three branches', ne: 'वराहमिहिर: तीनै शाखाका आचार्य' },
    body: {
      en: 'Varahamihira of Ujjain, remembered as one of the "nine gems" of King Vikramaditya’s court, is the only classical author who wrote a major work in each branch of Jyotish. His books are still the standard texts.',
      ne: 'राजा विक्रमादित्यको दरबारका "नवरत्न" मध्ये एक मानिने उज्जैनका वराहमिहिर ज्योतिषका हरेक शाखामा प्रमुख ग्रन्थ लेख्ने एक मात्र शास्त्रीय लेखक हुन्। उहाँका ग्रन्थ आज पनि मानक पाठ्यपुस्तक हुन्।',
    },
    points: {
      en: [
        'Siddhanta: the Pancha Siddhantika summarises the five astronomical systems known in his day.',
        'Samhita: the Brihat Samhita covers rainfall, harvests, prices, comets, earthquakes, omens, gems, and the building of houses and temples.',
        'Hora: the Brihat Jataka is a compact, complete manual of birth-chart reading, still memorised by students.',
      ],
      ne: [
        'सिद्धान्त: पञ्चसिद्धान्तिकाले उहाँको समयमा प्रचलित पाँच खगोल पद्धतिको सार दिन्छ।',
        'संहिता: बृहत्संहितामा वर्षा, बाली, भाउ, धूमकेतु, भूकम्प, शकुन, रत्न, र घर तथा मन्दिर निर्माणसम्मका विषय छन्।',
        'होरा: बृहज्जातक जन्मकुण्डली हेर्ने छोटो तर पूर्ण ग्रन्थ हो, जुन विद्यार्थी आज पनि कण्ठ गर्छन्।',
      ],
    },
    works: { en: 'Pancha Siddhantika, Brihat Samhita, Brihat Jataka, Laghu Jataka', ne: 'पञ्चसिद्धान्तिका, बृहत्संहिता, बृहज्जातक, लघुजातक' },
    why: {
      en: 'The three branches (Siddhanta, Samhita, Hora) were brought together in one body of work.',
      ne: 'तीन शाखा (सिद्धान्त, संहिता, होरा) एउटै रचना-संग्रहमा एकीकृत भए।',
    },
  },
  {
    when: { en: '7th–9th century CE', ne: 'सातौं–नवौं शताब्दी' },
    title: { en: 'Brahmagupta, Kalyanavarma and the commentators', ne: 'ब्रह्मगुप्त, कल्याणवर्मा र टीकाकार' },
    body: {
      en: 'The next generations sharpened both the mathematics and the reading. Calculations became more accurate, and the chart-reading rules scattered across older works were gathered into large, ordered manuals.',
      ne: 'पछिका पुस्ताले गणित र फलित दुवैलाई धारिलो बनाए। गणना अझ शुद्ध भयो, र पुराना ग्रन्थमा छरिएका फलित नियम ठूला, व्यवस्थित ग्रन्थमा संकलित भए।',
    },
    points: {
      en: [
        'Brahmagupta’s Brahmasphuta Siddhanta (628 CE) gave rules for working with zero and negative numbers, alongside planetary astronomy.',
        'Kalyanavarma’s Saravali (around 800 CE) became one of the largest and most quoted works on Hora.',
        'Bhattotpala wrote detailed commentaries on Varahamihira that teachers still rely on.',
      ],
      ne: [
        'ब्रह्मगुप्तको ब्राह्मस्फुट सिद्धान्त (सन् ६२८) ले ग्रह खगोलसँगै शून्य र ऋणात्मक संख्याका नियम दियो।',
        'कल्याणवर्माको सारावली (करिब सन् ८००) होराको सबैभन्दा ठूला र धेरै उद्धृत ग्रन्थमध्ये एक बन्यो।',
        'भट्टोत्पलले वराहमिहिरका ग्रन्थमा विस्तृत टीका लेखे, जसमा गुरुहरू आज पनि भर पर्छन्।',
      ],
    },
    works: { en: 'Brahmasphuta Siddhanta, Saravali, Bhattotpala’s commentaries', ne: 'ब्राह्मस्फुट सिद्धान्त, सारावली, भट्टोत्पलका टीका' },
    why: {
      en: 'Jyotish became a mature school with a growing library and a living teaching tradition.',
      ne: 'बढ्दो पुस्तकालय र जीवित गुरु-शिष्य परम्परासहित ज्योतिष परिपक्व शास्त्र बन्यो।',
    },
  },
  {
    when: { en: '1150 CE', ne: 'सन् ११५०' },
    title: { en: 'Bhaskaracharya’s Siddhanta Shiromani', ne: 'भास्कराचार्यको सिद्धान्त शिरोमणि' },
    body: {
      en: 'Bhaskaracharya (Bhaskara II) wrote the Siddhanta Shiromani at the age of 36. It became the leading astronomy textbook in Sanskrit schools for centuries, and is still taught in traditional pathshalas.',
      ne: 'भास्कराचार्य (द्वितीय भास्कर) ले ३६ वर्षको उमेरमा सिद्धान्त शिरोमणि लेखे। यो शताब्दीऔंसम्म संस्कृत पाठशालाको प्रमुख खगोल पाठ्यपुस्तक बन्यो, र परम्परागत पाठशालामा आज पनि पढाइन्छ।',
    },
    points: {
      en: [
        'It has four parts: Lilavati (arithmetic), Bijaganita (algebra), Grahaganita (planetary calculation) and Goladhyaya (the sphere).',
        'He described the pull of the Earth that makes things fall, and refined the calculation of planetary motion.',
        'Lilavati, named, by tradition, after his daughter, taught mathematics through charming puzzles.',
      ],
      ne: [
        'यसका चार भाग छन्: लीलावती (अंकगणित), बीजगणित, ग्रहगणित र गोलाध्याय।',
        'उहाँले वस्तु तल खस्ने पृथ्वीको आकर्षण शक्तिको वर्णन गर्नुभयो, र ग्रहगतिको गणना अझ परिष्कृत गर्नुभयो।',
        'परम्पराअनुसार छोरीको नाममा राखिएको लीलावतीले रमाइला पहेलीमार्फत गणित सिकायो।',
      ],
    },
    works: { en: 'Siddhanta Shiromani, Karana Kutuhala', ne: 'सिद्धान्त शिरोमणि, करण कुतूहल' },
    why: {
      en: 'The calculation behind every panchang and chart reached its classical peak.',
      ne: 'हरेक पञ्चाङ्ग र कुण्डलीपछाडिको गणना आफ्नो शास्त्रीय शिखरमा पुग्यो।',
    },
  },
  {
    when: { en: '13th–17th century CE', ne: 'तेह्रौं–सत्रौं शताब्दी' },
    title: { en: 'The great reading manuals', ne: 'फलितका महान् ग्रन्थ' },
    body: {
      en: 'In these centuries came the practical handbooks that most astrologers still keep on their desk. They condense the older teaching into clear rules for houses, yogas, dashas and transits. New branches grew too: Tajika for the yearly chart, and Prashna for answering questions.',
      ne: 'यी शताब्दीमा अधिकांश ज्योतिषीले आज पनि टेबलमा राख्ने व्यावहारिक ग्रन्थ आए। तिनले पुरानो शिक्षालाई भाव, योग, दशा र गोचरका स्पष्ट नियममा संक्षेप गरे। नयाँ शाखा पनि विकसित भए: वर्षफलका लागि ताजिक, र प्रश्नको उत्तरका लागि प्रश्न ज्योतिष।',
    },
    points: {
      en: [
        'Phaladeepika (Mantreshwara), Jataka Parijata (Vaidyanatha Dikshita) and Sarvartha Chintamani (Venkatesha) became standard references.',
        'Tajika Neelakanthi (Neelakantha, 1587) set out the annual chart (varshaphal), drawing on Persian methods.',
        'In Kerala, the Prashna Marga (1649) shaped horary astrology, while astronomers like Madhava of Sangamagrama found infinite series for π and sine, centuries before Europe.',
      ],
      ne: [
        'फलदीपिका (मन्त्रेश्वर), जातक पारिजात (वैद्यनाथ दीक्षित) र सर्वार्थ चिन्तामणि (वेङ्कटेश) मानक सन्दर्भ ग्रन्थ बने।',
        'ताजिक नीलकण्ठी (नीलकण्ठ, सन् १५८७) ले फारसी विधिबाट समेत लिएर वर्षफल व्यवस्थित गर्‍यो।',
        'केरलमा प्रश्नमार्ग (सन् १६४९) ले प्रश्न ज्योतिषलाई आकार दियो, र सङ्गमग्रामका माधव जस्ता खगोलविद्ले युरोपभन्दा शताब्दीऔं अघि π र साइनका अनन्त श्रेणी पत्ता लगाए।',
      ],
    },
    works: { en: 'Phaladeepika, Jataka Parijata, Sarvartha Chintamani, Tajika Neelakanthi, Prashna Marga', ne: 'फलदीपिका, जातक पारिजात, सर्वार्थ चिन्तामणि, ताजिक नीलकण्ठी, प्रश्नमार्ग' },
    why: {
      en: 'Jyotish as it is practised today, in consultations and in panchangs, took its working form.',
      ne: 'परामर्श र पञ्चाङ्गमा आज जसरी ज्योतिष प्रयोग हुन्छ, त्यसले आफ्नो व्यावहारिक रूप पायो।',
    },
  },
  {
    when: { en: '1724–1735 CE', ne: 'सन् १७२४–१७३५' },
    title: { en: 'Jantar Mantar: observatories in stone', ne: 'जन्तर मन्तर: ढुंगाका वेधशाला' },
    body: {
      en: 'Maharaja Sawai Jai Singh II of Jaipur, unhappy with errors in the tables of his day, built giant stone instruments to measure the sky afresh: in Jaipur, Delhi, Ujjain, Varanasi and Mathura.',
      ne: 'आफ्नो समयका तालिकामा त्रुटि देखेर असन्तुष्ट जयपुरका महाराजा सवाई जयसिंह द्वितीयले आकाश फेरि नाप्न ढुंगाका विशाल यन्त्र बनाए: जयपुर, दिल्ली, उज्जैन, वाराणसी र मथुरामा।',
    },
    points: {
      en: [
        'The Samrat Yantra in Jaipur, a sundial about 27 metres tall, tells local time to within a couple of seconds.',
        'Other instruments measured the position of the Sun, the Moon and stars, and the height of the pole star.',
        'The Jaipur observatory is now a UNESCO World Heritage Site.',
      ],
      ne: [
        'जयपुरको सम्राट यन्त्र, करिब २७ मिटर अग्लो सूर्यघडी, स्थानीय समय केही सेकेन्डसम्म ठ्याक्कै बताउँछ।',
        'अरू यन्त्रले सूर्य, चन्द्र र ताराको स्थिति, र ध्रुवताराको उचाइ नाप्थे।',
        'जयपुरको वेधशाला अहिले युनेस्को विश्व सम्पदा सूचीमा छ।',
      ],
    },
    why: {
      en: 'It shows the tradition’s habit of checking calculation against the real sky.',
      ne: 'गणनालाई वास्तविक आकाशसँग भिडाएर जाँच्ने परम्पराको बानी यसले देखाउँछ।',
    },
  },
  {
    when: { en: 'Nepal, past and present', ne: 'नेपाल: हिजो र आज' },
    title: { en: 'A living tradition in Nepal', ne: 'नेपालमा जीवित परम्परा' },
    body: {
      en: 'In Nepal, Jyotish has never been only in books. From the Licchavi inscriptions, dated by tithi and nakshatra, to the royal astrologer (rajjyotishi) who fixed the time of coronations, to the family astrologer who still writes a newborn’s cheena, it runs through public and private life alike.',
      ne: 'नेपालमा ज्योतिष कहिल्यै किताबमा मात्र सीमित रहेन। तिथि र नक्षत्र उल्लेख गरिएका लिच्छवि अभिलेखदेखि राज्याभिषेकको साइत निकाल्ने राजज्योतिषीसम्म, अनि आज पनि नवजात शिशुको चिना लेख्ने पुरोहितसम्म, यो सार्वजनिक र निजी जीवनमा उत्तिकै बग्छ।',
    },
    points: {
      en: [
        'The national calendar, Bikram Sambat, is a solar calendar: each month begins at a sankranti, when the Sun enters a new rashi.',
        'Dashain, Tihar, Teej and Chhath fall on dates worked out from the tithis. The Nepal Panchanga Nirnayak Bikas Samiti checks the panchangs every year so the country follows one calendar.',
        'Jyotish is taught to degree level at Nepal Sanskrit University and in traditional gurukuls, and computer software now calculates in seconds what once took days.',
      ],
      ne: [
        'राष्ट्रिय पात्रो, विक्रम संवत्, सौर्य पात्रो हो: हरेक महिना संक्रान्तिमा, सूर्य नयाँ राशिमा पस्दा सुरु हुन्छ।',
        'दशैं, तिहार, तीज र छठ तिथि गणनाबाट तय हुन्छन्। नेपाल पञ्चाङ्ग निर्णायक विकास समितिले देशभर एउटै पात्रो चलोस् भनेर हरेक वर्ष पात्रो रुजु गर्छ।',
        'नेपाल संस्कृत विश्वविद्यालय र परम्परागत गुरुकुलमा ज्योतिष उपाधि तहसम्म पढाइन्छ, र पहिले दिनौं लाग्ने गणना अहिले कम्प्युटरले सेकेन्डमै गर्छ।',
      ],
    },
    why: {
      en: 'Thousands of years after the first sky-watchers, the same knowledge still shapes the year for millions of people.',
      ne: 'पहिला आकाश हेर्नेहरूको हजारौं वर्षपछि पनि उही ज्ञानले लाखौं मानिसको वर्ष निर्धारण गर्छ।',
    },
  },
]

/** A vertical timeline: each period opens as you scroll, with its key points, books and significance. */
export function HistoryTimeline() {
  const { lang } = useLang()
  const t = useT()

  return (
    <ol className="relative ml-3 border-l-2 border-primary/20 sm:ml-4">
      {ERAS.map((era, i) => (
        <li key={i} className="relative pb-10 pl-7 last:pb-2 sm:pl-9">
          {/* Dot on the line */}
          <span aria-hidden className="absolute -left-[9px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{era.when[lang]}</p>
            <h4 className="mt-1 font-serif text-xl font-semibold text-foreground sm:text-2xl">{era.title[lang]}</h4>
            <p className="mt-3 leading-relaxed text-foreground/85">{era.body[lang]}</p>

            <ul className="mt-4 space-y-2">
              {era.points[lang].map((p, k) => (
                <li key={k} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            {era.verse && (
              <blockquote className="mt-4 rounded-xl bg-[#0f1024] px-5 py-4 text-center">
                <p className="font-serif text-lg leading-relaxed text-[#f5d27a]">{era.verse.sanskrit}</p>
                <p className="mt-2 text-sm text-white/75">{era.verse.meaning[lang]}</p>
              </blockquote>
            )}

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {era.works && (
                <div className="flex gap-2 rounded-lg bg-secondary/60 p-3 text-sm">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span><span className="font-semibold">{t('Key works: ', 'प्रमुख ग्रन्थ: ')}</span>{era.works[lang]}</span>
                </div>
              )}
              <div className={`flex gap-2 rounded-lg border border-primary/20 bg-card p-3 text-sm ${era.works ? '' : 'sm:col-span-2'}`}>
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span><span className="font-semibold">{t('Why it matters: ', 'किन महत्त्वपूर्ण: ')}</span>{era.why[lang]}</span>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
