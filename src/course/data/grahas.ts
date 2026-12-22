import type { Bi } from '@/lib/course'

export type GrahaId = 'su' | 'mo' | 'ma' | 'me' | 'ju' | 've' | 'sa' | 'ra' | 'ke'

export interface Graha {
  id: GrahaId
  name: Bi
  /** Short label for charts. */
  abbr: Bi
  color: string
  /** CSS background for swatches when one flat colour is not enough (Ketu is black and white). */
  swatch?: string
  /** Role in the classical "planetary cabinet". */
  role: Bi
  signifies: Bi
}

export const GRAHAS: Graha[] = [
  {
    id: 'su', name: { en: 'Sun (Surya)', ne: 'सूर्य' }, abbr: { en: 'Su', ne: 'सू' }, color: '#f08c2e',
    role: { en: 'The king', ne: 'राजा' },
    signifies: { en: 'Soul, father, authority, government, vitality, confidence', ne: 'आत्मा, पिता, अधिकार, सरकार, जीवनशक्ति, आत्मविश्वास' },
  },
  {
    id: 'mo', name: { en: 'Moon (Chandra)', ne: 'चन्द्र' }, abbr: { en: 'Mo', ne: 'च' }, color: '#cfd3dc',
    role: { en: 'The queen', ne: 'रानी' },
    signifies: { en: 'Mind, mother, emotions, nourishment, the public', ne: 'मन, आमा, भावना, पोषण, जनता' },
  },
  {
    id: 'ma', name: { en: 'Mars (Mangal)', ne: 'मंगल' }, abbr: { en: 'Ma', ne: 'मं' }, color: '#e2553f',
    role: { en: 'The commander', ne: 'सेनापति' },
    signifies: { en: 'Energy, courage, siblings, land and property, conflict', ne: 'ऊर्जा, साहस, भाइबहिनी, जग्गाजमिन, द्वन्द्व' },
  },
  {
    id: 'me', name: { en: 'Mercury (Budha)', ne: 'बुध' }, abbr: { en: 'Me', ne: 'बु' }, color: '#4cae6e',
    role: { en: 'The prince', ne: 'राजकुमार' },
    signifies: { en: 'Intellect, speech, communication, trade, learning', ne: 'बुद्धि, वाणी, सञ्चार, व्यापार, सिकाइ' },
  },
  {
    id: 'ju', name: { en: 'Jupiter (Guru)', ne: 'बृहस्पति (गुरु)' }, abbr: { en: 'Ju', ne: 'गु' }, color: '#e8c547',
    role: { en: 'The minister and teacher', ne: 'मन्त्री र गुरु' },
    signifies: { en: 'Wisdom, teachers, children, dharma, wealth, good fortune', ne: 'ज्ञान, गुरु, सन्तान, धर्म, धन, सौभाग्य' },
  },
  {
    id: 've', name: { en: 'Venus (Shukra)', ne: 'शुक्र' }, abbr: { en: 'Ve', ne: 'शु' }, color: '#e9a6cf',
    role: { en: 'The minister', ne: 'मन्त्री' },
    signifies: { en: 'Love, marriage, beauty, art, comforts, vehicles', ne: 'प्रेम, विवाह, सौन्दर्य, कला, सुखसुविधा, सवारी' },
  },
  {
    id: 'sa', name: { en: 'Saturn (Shani)', ne: 'शनि' }, abbr: { en: 'Sa', ne: 'श' }, color: '#6b7fd7',
    role: { en: 'The servant', ne: 'सेवक' },
    signifies: { en: 'Discipline, hard work, delay, longevity, service, sorrow', ne: 'अनुशासन, परिश्रम, ढिलाइ, आयु, सेवा, दुःख' },
  },
  {
    id: 'ra', name: { en: 'Rahu', ne: 'राहु' }, abbr: { en: 'Ra', ne: 'रा' }, color: '#7b4a26',
    role: { en: 'The army (a shadow planet)', ne: 'सेना (छाया ग्रह)' },
    signifies: { en: 'Desire, obsession, foreign things, sudden events, illusion', ne: 'इच्छा, लालसा, विदेश, आकस्मिक घटना, भ्रम' },
  },
  {
    id: 'ke', name: { en: 'Ketu', ne: 'केतु' }, abbr: { en: 'Ke', ne: 'के' }, color: '#4a4a4a', swatch: 'linear-gradient(135deg, #111 0 50%, #f4f4f4 50% 100%)',
    role: { en: 'The army (a shadow planet)', ne: 'सेना (छाया ग्रह)' },
    signifies: { en: 'Detachment, spirituality, skills from past lives, liberation (moksha)', ne: 'वैराग्य, आध्यात्मिकता, पूर्वजन्मको सीप, मोक्ष' },
  },
]

/** The background to paint a graha's swatch with. */
export const swatchOf = (g: Pick<Graha, 'color' | 'swatch'>) => g.swatch ?? g.color
