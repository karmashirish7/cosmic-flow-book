import type { Bi } from '@/lib/course'
import type { GrahaId } from './grahas'

// Physical facts are rounded values from standard astronomy references (NASA fact sheets).
// Jyotish figures are averages; real motion varies, especially near retrograde.

export interface BodyInfo {
  id: GrahaId | 'ea'
  name: Bi
  color: string
  /** Mean radius in km, for the size comparison. */
  radiusKm: number
  /** Orbit around the Sun in Earth days (the Moon: around the Earth). */
  orbitDays: number
  /** Distance from the Sun in AU (1 AU ≈ 150 million km); 0 for the Sun. */
  au: number
  stats: { label: Bi; value: Bi }[]
  facts: Bi[]
  jyotish: Bi[]
}

const L = {
  diameter: { en: 'Diameter', ne: 'व्यास' },
  distance: { en: 'Distance from the Sun', ne: 'सूर्यबाट दूरी' },
  year: { en: 'One orbit (year)', ne: 'एक परिक्रमा (वर्ष)' },
  day: { en: 'One day', ne: 'एक दिन' },
  gravity: { en: 'Gravity (Earth = 1)', ne: 'गुरुत्व (पृथ्वी = १)' },
  perSign: { en: 'Time in one rashi', ne: 'एक राशिमा बस्ने समय' },
}

export const BODIES: BodyInfo[] = [
  {
    id: 'su', name: { en: 'Sun', ne: 'सूर्य' }, color: '#f5a623', radiusKm: 696_000, orbitDays: 0, au: 0,
    stats: [
      { label: L.diameter, value: { en: '1.39 million km (109 Earths)', ne: '१३ लाख ९० हजार कि.मि. (१०९ पृथ्वी)' } },
      { label: { en: 'Mass', ne: 'पिण्ड' }, value: { en: '333,000 Earths', ne: '३ लाख ३३ हजार पृथ्वी' } },
      { label: { en: 'Surface', ne: 'सतहको तापक्रम' }, value: { en: 'about 5,500 °C', ne: 'करिब ५,५०० °C' } },
      { label: L.perSign, value: { en: 'about 1 month', ne: 'करिब १ महिना' } },
    ],
    facts: [
      { en: 'Holds 99.8% of all the mass in the solar system. Its gravity keeps every planet in its orbit.', ne: 'सौर्यमण्डलको कुल पिण्डको ९९.८% सूर्यमै छ। यसकै गुरुत्वले हरेक ग्रहलाई कक्षमा राख्छ।' },
      { en: 'Its light takes about 8 minutes 20 seconds to reach us.', ne: 'यसको प्रकाश हामीसम्म आइपुग्न करिब ८ मिनेट २० सेकेन्ड लाग्छ।' },
      { en: 'Astronomically it is a star, not a planet.', ne: 'खगोल विज्ञानमा यो ग्रह होइन, तारा हो।' },
    ],
    jyotish: [
      { en: 'Moves about 1° a day, so it spends roughly a month in each rashi and goes round the zodiac in a year.', ne: 'दिनमा करिब १° हिँड्छ, त्यसैले एक राशिमा करिब एक महिना बस्छ र वर्षभरिमा राशिचक्र पूरा गर्छ।' },
      { en: 'Each entry into a new rashi is a sankranti. In Nepal every solar month begins on one: Baisakh 1 is the Sun entering Mesha.', ne: 'नयाँ राशिमा प्रवेश गर्नु संक्रान्ति हो। नेपालमा हरेक सौर्य महिना संक्रान्तिबाटै सुरु हुन्छ: वैशाख १ भनेको सूर्य मेषमा प्रवेश गर्नु हो।' },
      { en: 'Never retrograde. Karaka of the soul, father, authority and vitality.', ne: 'कहिल्यै वक्री हुँदैन। आत्मा, पिता, अधिकार र जीवनशक्तिको कारक।' },
    ],
  },
  {
    id: 'mo', name: { en: 'Moon', ne: 'चन्द्रमा' }, color: '#cfd3dc', radiusKm: 1_737, orbitDays: 27.32, au: 1,
    stats: [
      { label: L.diameter, value: { en: '3,474 km (about ¼ of Earth)', ne: '३,४७४ कि.मि. (पृथ्वीको करिब ¼)' } },
      { label: { en: 'Distance from Earth', ne: 'पृथ्वीबाट दूरी' }, value: { en: '384,400 km', ne: '३ लाख ८४ हजार ४०० कि.मि.' } },
      { label: { en: 'One orbit / one cycle of phases', ne: 'एक परिक्रमा / एक कलाचक्र' }, value: { en: '27.3 days / 29.5 days', ne: '२७.३ दिन / २९.५ दिन' } },
      { label: L.perSign, value: { en: 'about 2¼ days', ne: 'करिब सवा २ दिन' } },
    ],
    facts: [
      { en: 'Earth’s only natural satellite. Gravity is about 1/6 of Earth’s.', ne: 'पृथ्वीको एक मात्र प्राकृतिक उपग्रह। गुरुत्व पृथ्वीको करिब १/६।' },
      { en: 'Always shows us the same face, because it turns once on its axis in exactly the time it takes to circle us.', ne: 'सधैं एउटै अनुहार देखाउँछ, किनभने आफ्नो अक्षमा घुम्न र हाम्रो परिक्रमा गर्न ठ्याक्कै उत्ति नै समय लाग्छ।' },
      { en: 'Its pull raises the ocean tides.', ne: 'यसको तानले समुद्रमा ज्वारभाटा ल्याउँछ।' },
    ],
    jyotish: [
      { en: 'The fastest graha: about 13° a day, one nakshatra a day, one rashi in about 2¼ days.', ne: 'सबैभन्दा छिटो ग्रह: दिनमा करिब १३°, दिनमा एक नक्षत्र, करिब सवा २ दिनमा एक राशि।' },
      { en: 'Its distance from the Sun makes the tithi, and its rashi at birth is your janma rashi.', ne: 'सूर्यबाटको यसको दूरीले तिथि बन्छ, र जन्मँदा यो बसेको राशि नै तपाईंको जन्मराशि हो।' },
      { en: 'Never retrograde. Karaka of the mind, mother and emotions.', ne: 'कहिल्यै वक्री हुँदैन। मन, आमा र भावनाको कारक।' },
    ],
  },
  {
    id: 'me', name: { en: 'Mercury', ne: 'बुध' }, color: '#4cae6e', radiusKm: 2_440, orbitDays: 88, au: 0.39,
    stats: [
      { label: L.diameter, value: { en: '4,879 km', ne: '४,८७९ कि.मि.' } },
      { label: L.distance, value: { en: '58 million km', ne: '५ करोड ८० लाख कि.मि.' } },
      { label: L.year, value: { en: '88 days', ne: '८८ दिन' } },
      { label: L.gravity, value: { en: '0.38', ne: '०.३८' } },
    ],
    facts: [
      { en: 'The smallest planet and the closest to the Sun. It races round the Sun faster than any other planet.', ne: 'सबैभन्दा सानो र सूर्यको सबैभन्दा नजिकको ग्रह। अरू कुनै ग्रहभन्दा छिटो सूर्यको परिक्रमा गर्छ।' },
      { en: 'Almost no atmosphere, so it swings from about −180 °C at night to 430 °C by day.', ne: 'वायुमण्डल लगभग छैन, त्यसैले राति करिब −१८० °C देखि दिउँसो ४३० °C सम्म पुग्छ।' },
    ],
    jyotish: [
      { en: 'Seen from Earth it never strays more than about 28° from the Sun, so it is always in the Sun’s rashi or one next to it.', ne: 'पृथ्वीबाट हेर्दा यो सूर्यबाट करिब २८° भन्दा टाढा जाँदैन, त्यसैले सधैं सूर्यकै राशि वा छेउको राशिमा हुन्छ।' },
      { en: 'Spends from 3 weeks to about 2 months in a rashi. Turns retrograde about three times a year, for roughly three weeks each time.', ne: 'एक राशिमा ३ हप्तादेखि करिब २ महिनासम्म बस्छ। वर्षमा करिब तीन पटक, हरेक पटक लगभग तीन हप्ता वक्री हुन्छ।' },
      { en: 'Karaka of speech, intellect, trade and learning.', ne: 'वाणी, बुद्धि, व्यापार र सिकाइको कारक।' },
    ],
  },
  {
    id: 've', name: { en: 'Venus', ne: 'शुक्र' }, color: '#e9a6cf', radiusKm: 6_052, orbitDays: 224.7, au: 0.72,
    stats: [
      { label: L.diameter, value: { en: '12,104 km (nearly Earth’s size)', ne: '१२,१०४ कि.मि. (लगभग पृथ्वी जत्रो)' } },
      { label: L.distance, value: { en: '108 million km', ne: '१० करोड ८० लाख कि.मि.' } },
      { label: L.year, value: { en: '225 days', ne: '२२५ दिन' } },
      { label: L.day, value: { en: '243 Earth days, longer than its year', ne: '२४३ पृथ्वी दिन, यसको वर्षभन्दा लामो' } },
    ],
    facts: [
      { en: 'The hottest planet, about 465 °C, hotter than Mercury, because its thick clouds trap heat.', ne: 'सबैभन्दा तातो ग्रह, करिब ४६५ °C, बुधभन्दा पनि तातो, किनभने बाक्लो बादलले ताप थुनेर राख्छ।' },
      { en: 'Its air presses down about 90 times harder than Earth’s: like standing 900 m under the sea.', ne: 'यसको हावाको चाप पृथ्वीको करिब ९० गुणा छ: समुद्रको ९०० मिटर गहिराइमा उभिए जस्तै।' },
      { en: 'Spins backwards compared with most planets. After the Moon, the brightest object in the night sky: the morning and evening star.', ne: 'धेरैजसो ग्रहको उल्टो दिशामा घुम्छ। चन्द्रमापछि रातको आकाशमा सबैभन्दा चम्किलो: बिहान र साँझको तारा।' },
    ],
    jyotish: [
      { en: 'Never more than about 47° from the Sun. Usually spends close to a month in a rashi.', ne: 'सूर्यबाट करिब ४७° भन्दा टाढा जाँदैन। प्रायः एक राशिमा झन्डै एक महिना बस्छ।' },
      { en: 'Turns retrograde about every 19 months, for around six weeks.', ne: 'करिब हरेक १९ महिनामा, लगभग छ हप्ता वक्री हुन्छ।' },
      { en: 'Karaka of love, marriage, beauty, art and comfort.', ne: 'प्रेम, विवाह, सौन्दर्य, कला र सुखसुविधाको कारक।' },
    ],
  },
  {
    id: 'ea', name: { en: 'Earth', ne: 'पृथ्वी' }, color: '#3b82c4', radiusKm: 6_371, orbitDays: 365.25, au: 1,
    stats: [
      { label: L.diameter, value: { en: '12,742 km', ne: '१२,७४२ कि.मि.' } },
      { label: L.distance, value: { en: '150 million km (1 AU)', ne: '१५ करोड कि.मि. (१ AU)' } },
      { label: L.year, value: { en: '365¼ days', ne: '३६५¼ दिन' } },
      { label: { en: 'Tilt of the axis', ne: 'अक्षको झुकाव' }, value: { en: '23.4°, which gives us seasons', ne: '२३.४°, जसले ऋतु ल्याउँछ' } },
    ],
    facts: [
      { en: 'The only place we know of with life. It sits in the "Goldilocks zone": not too hot, not too cold, so water stays liquid.', ne: 'जीवन भएको हामीले चिनेको एक मात्र ठाउँ। यो "गोल्डिलक्स क्षेत्र" मा छ: न धेरै तातो, न धेरै चिसो, त्यसैले पानी तरल रहन्छ।' },
      { en: 'About 71% of the surface is water, which is why it looks blue from space.', ne: 'सतहको करिब ७१% पानी हो, त्यसैले अन्तरिक्षबाट निलो देखिन्छ।' },
      { en: 'Molten iron turning in its core makes a magnetic field that shields us from the Sun’s harmful radiation.', ne: 'भित्री भागमा घुमिरहेको पग्लिएको फलामले चुम्बकीय क्षेत्र बनाउँछ, जसले सूर्यको हानिकारक विकिरणबाट जोगाउँछ।' },
    ],
    jyotish: [
      { en: 'Jyotish is geocentric: every graha is measured as seen from Earth, and from your exact place of birth.', ne: 'ज्योतिष भूकेन्द्रित छ: हरेक ग्रह पृथ्वीबाट, र तपाईंको ठ्याक्कै जन्मस्थानबाट देखिए अनुसार नापिन्छ।' },
      { en: 'The Earth’s daily turn makes a new rashi rise in the east about every two hours: that rising rashi is the lagna.', ne: 'पृथ्वीको दैनिक घुमाइले करिब हरेक दुई घण्टामा पूर्वमा नयाँ राशि उदाउँछ: उदाइरहेको त्यही राशि लग्न हो।' },
    ],
  },
  {
    id: 'ma', name: { en: 'Mars', ne: 'मंगल' }, color: '#e2553f', radiusKm: 3_390, orbitDays: 687, au: 1.52,
    stats: [
      { label: L.diameter, value: { en: '6,779 km (about half of Earth)', ne: '६,७७९ कि.मि. (पृथ्वीको करिब आधा)' } },
      { label: L.distance, value: { en: '228 million km', ne: '२२ करोड ८० लाख कि.मि.' } },
      { label: L.year, value: { en: '687 days (1.9 years)', ne: '६८७ दिन (१.९ वर्ष)' } },
      { label: L.day, value: { en: '24 h 37 min', ne: '२४ घण्टा ३७ मिनेट' } },
    ],
    facts: [
      { en: 'Red because its soil is full of iron oxide: rust.', ne: 'माटोमा फलामको अक्साइड (खिया) भएकाले रातो देखिन्छ।' },
      { en: 'Home to Olympus Mons, the tallest volcano in the solar system, about 2½ times the height of Everest, and Valles Marineris, a canyon as long as the USA is wide.', ne: 'यहाँ सौर्यमण्डलकै सबैभन्दा अग्लो ज्वालामुखी ओलम्पस मोन्स (सगरमाथाको करिब साढे दुई गुणा) र भ्यालेस मरिनेरिस खोंच छन्।' },
      { en: 'Has lost its global magnetic field, so its surface is open to the Sun’s radiation. Water exists as ice.', ne: 'आफ्नो चुम्बकीय कवच गुमाइसकेकाले सतहमा सूर्यको विकिरण सिधै पर्छ। पानी हिउँको रूपमा छ।' },
    ],
    jyotish: [
      { en: 'Spends about 45 days in a rashi on average, but when retrograde it can stay in one rashi for up to six months.', ne: 'औसतमा एक राशिमा करिब ४५ दिन बस्छ, तर वक्री हुँदा एउटै राशिमा छ महिनासम्म रहन सक्छ।' },
      { en: 'Retrograde about every 26 months, for roughly 2 to 2½ months.', ne: 'करिब हरेक २६ महिनामा, लगभग २ देखि साढे २ महिना वक्री हुन्छ।' },
      { en: 'Karaka of energy, courage, siblings and land.', ne: 'ऊर्जा, साहस, भाइबहिनी र जग्गाजमिनको कारक।' },
    ],
  },
  {
    id: 'ju', name: { en: 'Jupiter', ne: 'बृहस्पति' }, color: '#e8c547', radiusKm: 69_911, orbitDays: 4_333, au: 5.2,
    stats: [
      { label: L.diameter, value: { en: '139,820 km (11 Earths)', ne: '१,३९,८२० कि.मि. (११ पृथ्वी)' } },
      { label: L.distance, value: { en: '778 million km', ne: '७७ करोड ८० लाख कि.मि.' } },
      { label: L.year, value: { en: '11.9 years', ne: '११.९ वर्ष' } },
      { label: L.day, value: { en: 'under 10 hours, the fastest spin', ne: '१० घण्टाभन्दा कम, सबैभन्दा छिटो घुमाइ' } },
    ],
    facts: [
      { en: 'The largest planet: more than twice as heavy as all the other planets put together. A gas giant of hydrogen and helium, with no solid ground.', ne: 'सबैभन्दा ठूलो ग्रह: अरू सबै ग्रह जोड्दा भन्दा दोब्बरभन्दा बढी गह्रौं। हाइड्रोजन र हिलियमको ग्यास दानव, ठोस जमिन नै छैन।' },
      { en: 'Its Great Red Spot is a storm larger than Earth that has raged for centuries.', ne: 'यसको ग्रेट रेड स्पट पृथ्वीभन्दा ठूलो आँधी हो, जुन शताब्दियौंदेखि चलिरहेको छ।' },
      { en: 'Its huge gravity captures or deflects many comets and asteroids. In 1994 the comet Shoemaker–Levy 9 crashed into it.', ne: 'यसको विशाल गुरुत्वले धेरै धूमकेतु र क्षुद्रग्रह तान्छ वा मोड्छ। सन् १९९४ मा शुमेकर–लेभी ९ धूमकेतु यसैमा ठोक्कियो।' },
    ],
    jyotish: [
      { en: 'Takes about 12 years to go round the zodiac, so it spends about one year in each rashi. Its transit is watched closely each year.', ne: 'राशिचक्र घुम्न करिब १२ वर्ष लाग्छ, त्यसैले हरेक राशिमा करिब एक वर्ष बस्छ। हरेक वर्ष यसको गोचर ध्यानसाथ हेरिन्छ।' },
      { en: 'The great Kumbh Mela is timed by Jupiter’s place in the zodiac.', ne: 'महाकुम्भ मेलाको समय राशिचक्रमा बृहस्पतिको स्थानले तय हुन्छ।' },
      { en: 'Retrograde for about 4 months every year. Karaka of wisdom, teachers, children and good fortune.', ne: 'हरेक वर्ष करिब ४ महिना वक्री हुन्छ। ज्ञान, गुरु, सन्तान र सौभाग्यको कारक।' },
    ],
  },
  {
    id: 'sa', name: { en: 'Saturn', ne: 'शनि' }, color: '#6b7fd7', radiusKm: 58_232, orbitDays: 10_759, au: 9.54,
    stats: [
      { label: L.diameter, value: { en: '116,460 km (9 Earths)', ne: '१,१६,४६० कि.मि. (९ पृथ्वी)' } },
      { label: L.distance, value: { en: '1.43 billion km', ne: '१ अर्ब ४३ करोड कि.मि.' } },
      { label: L.year, value: { en: '29.5 years', ne: '२९.५ वर्ष' } },
      { label: L.day, value: { en: '10.7 hours', ne: '१०.७ घण्टा' } },
    ],
    facts: [
      { en: 'Its rings of ice and rock stretch about 280,000 km across, yet are mostly only tens of metres thick.', ne: 'बरफ र चट्टानका यसका घेरा करिब २ लाख ८० हजार कि.मि. फैलिएका छन्, तर धेरैजसो केही दसौं मिटर मात्र बाक्ला छन्।' },
      { en: 'Less dense than water: in a big enough bathtub, it would float. Winds reach 1,800 km/h.', ne: 'पानीभन्दा पनि हलुका: पर्याप्त ठूलो बाथटबमा तैरिन्थ्यो। हावाको गति १,८०० कि.मि./घण्टासम्म पुग्छ।' },
    ],
    jyotish: [
      { en: 'Named Shanaishchara, "the slow mover": about 2½ years in each rashi, 30 years round the zodiac. The slowest of the visible grahas.', ne: 'शनैश्चर, अर्थात् "बिस्तारै हिँड्ने": हरेक राशिमा करिब साढे २ वर्ष, राशिचक्र घुम्न ३० वर्ष। देखिने ग्रहमध्ये सबैभन्दा ढिलो।' },
      { en: 'Sade sati is Saturn’s 7½-year passage through the rashi before your Moon, your Moon’s rashi and the one after: 3 rashis × 2½ years.', ne: 'साढेसाती भनेको चन्द्रराशिभन्दा अघिल्लो, चन्द्रराशि र पछिल्लो राशिमा शनिको साढे ७ वर्षको यात्रा हो: ३ राशि × साढे २ वर्ष।' },
      { en: 'Retrograde about 4½ months every year. Karaka of discipline, hard work, delay and longevity.', ne: 'हरेक वर्ष करिब साढे ४ महिना वक्री। अनुशासन, परिश्रम, ढिलाइ र आयुको कारक।' },
    ],
  },
]

/** Outer planets: real, but too faint to see without a telescope, so classical Jyotish does not use them. */
export const OUTER: { name: Bi; au: number; orbitDays: number; radiusKm: number }[] = [
  { name: { en: 'Uranus', ne: 'अरुण (युरेनस)' }, au: 19.2, orbitDays: 30_687, radiusKm: 25_362 },
  { name: { en: 'Neptune', ne: 'वरुण (नेप्च्युन)' }, au: 30.1, orbitDays: 60_190, radiusKm: 24_622 },
]

/** Average time in one rashi, for the speed table. */
export const TIME_PER_RASHI: { id: GrahaId; time: Bi; retro: Bi }[] = [
  { id: 'mo', time: { en: '≈ 2¼ days', ne: '≈ सवा २ दिन' }, retro: { en: 'Never', ne: 'कहिल्यै होइन' } },
  { id: 'su', time: { en: '≈ 1 month', ne: '≈ १ महिना' }, retro: { en: 'Never', ne: 'कहिल्यै होइन' } },
  { id: 'me', time: { en: '3 weeks – 2 months', ne: '३ हप्ता – २ महिना' }, retro: { en: '3× a year, ~3 weeks', ne: 'वर्षमा ३ पटक, ~३ हप्ता' } },
  { id: 've', time: { en: '≈ 1 month', ne: '≈ १ महिना' }, retro: { en: 'Every ~19 months, ~6 weeks', ne: '~१९ महिनामा, ~६ हप्ता' } },
  { id: 'ma', time: { en: '≈ 1½ months', ne: '≈ डेढ महिना' }, retro: { en: 'Every ~26 months, ~2½ months', ne: '~२६ महिनामा, ~साढे २ महिना' } },
  { id: 'ju', time: { en: '≈ 1 year', ne: '≈ १ वर्ष' }, retro: { en: 'Every year, ~4 months', ne: 'हरेक वर्ष, ~४ महिना' } },
  { id: 'sa', time: { en: '≈ 2½ years', ne: '≈ साढे २ वर्ष' }, retro: { en: 'Every year, ~4½ months', ne: 'हरेक वर्ष, ~साढे ४ महिना' } },
  { id: 'ra', time: { en: '≈ 1½ years', ne: '≈ डेढ वर्ष' }, retro: { en: 'Always (moves backwards)', ne: 'सधैं (उल्टो हिँड्छ)' } },
  { id: 'ke', time: { en: '≈ 1½ years', ne: '≈ डेढ वर्ष' }, retro: { en: 'Always (moves backwards)', ne: 'सधैं (उल्टो हिँड्छ)' } },
]
