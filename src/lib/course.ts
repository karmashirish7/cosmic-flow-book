import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** Text in both site languages. */
export interface Bi { en: string; ne: string }

export type SectionId = 'concepts' | 'video' | 'test' | 'appendix' | 'books'

export interface Section {
  id: SectionId
  title: Bi
  blurb: Bi
  ready: boolean
}

export const SECTIONS: Section[] = [
  {
    id: 'concepts',
    title: { en: 'Concepts & Theory', ne: 'अवधारणा र सिद्धान्त' },
    blurb: { en: 'The ideas behind Jyotish, explained step by step.', ne: 'ज्योतिषका आधारभूत कुराहरू, चरणबद्ध रूपमा।' },
    ready: true,
  },
  {
    id: 'video',
    title: { en: 'Video Course', ne: 'भिडियो कोर्स' },
    blurb: { en: 'Recorded lessons to watch alongside the theory.', ne: 'सिद्धान्तसँगै हेर्ने रेकर्ड गरिएका पाठहरू।' },
    ready: false,
  },
  {
    id: 'test',
    title: { en: 'Test', ne: 'परीक्षा' },
    blurb: { en: 'Check what you have learned.', ne: 'तपाईंले के सिक्नुभयो, जाँच्नुहोस्।' },
    ready: false,
  },
  {
    id: 'appendix',
    title: { en: 'Appendix', ne: 'परिशिष्ट' },
    blurb: { en: 'Tables, references and quick lookups.', ne: 'तालिका, सन्दर्भ र छिटो हेर्ने सामग्री।' },
    ready: false,
  },
  {
    id: 'books',
    title: { en: 'Books', ne: 'पुस्तकहरू' },
    blurb: { en: 'Classic texts rewritten in plain language.', ne: 'शास्त्रीय ग्रन्थहरू सरल भाषामा।' },
    ready: true,
  },
]

// ─── Books ───────────────────────────────────────────────────────────────────
// Each book is a standalone HTML page in public/books/. Those pages sit behind
// the password form in worker/index.ts; this list only links to them.

export interface Book {
  title: string
  original: string
  subtitle: string
  description: string
  href: string
}

export const BOOKS: Book[] = [
  {
    title: 'Laghu Parashari Made Plain',
    original: 'लघुपाराशरी · मध्यपाराशरी',
    subtitle: "Based on Pt. Sitaram Jha's commentary, Tattvārtha Prakāśikā",
    description:
      'A chapter-by-chapter plain-English rewrite of the Laghu and Madhya Parashari: good and bad lords, yogas, longevity and marakas, and how dashas give results. Each rule is restated, shown in an example, and worked through famous charts.',
    href: '/books/laghu-parashari.html',
  },
  {
    title: 'Navamsha Made Plain',
    original: 'नवांश · D9 · the chart of fortune',
    subtitle: 'Study notes from the Astro IITians “नवांशा” lecture series',
    description:
      'The D9 read one sign at a time, Aries to Pisces: core traits, every planet, all twelve houses and source signs, with remedies and worked examples. Includes a Navamsha calculator, the 108-pada map, and a tool that reads your own D9.',
    href: '/books/navamsha.html',
  },
]

// ─── Concepts & Theory chapters ──────────────────────────────────────────────
// Each chapter is one scrollable page: a React component in src/course/chapters/<slug>/.
// Add a chapter here and it appears on /course/concepts and at /course/concepts/<slug>.

export interface Chapter {
  slug: string
  title: Bi
  subtitle: Bi
  /** Shown on the chapter list. */
  summary: Bi
  /** Hidden on the live site; still shows in `npm run dev`. */
  draft?: boolean
  component: LazyExoticComponent<ComponentType>
}

// Chapters are numbered in the order they appear in this list.
const ALL_CHAPTERS: Chapter[] = [
  {
    slug: 'astrology-and-karma',
    title: { en: 'Astrology and Karma', ne: 'ज्योतिष र कर्म' },
    subtitle: { en: 'An introduction to Jyotish', ne: 'ज्योतिषको परिचय' },
    summary: {
      en: 'What astrology is, where it came from, how it relates to science, and how bhagya (fate) grows out of karma.',
      ne: 'ज्योतिष के हो, यसको इतिहास, विज्ञानसँगको सम्बन्ध, र भाग्य कसरी कर्मबाट बन्छ।',
    },
    component: lazy(() => import('@/course/chapters/astrology-and-karma/AstrologyAndKarma')),
  },
  {
    slug: 'cosmos',
    title: { en: 'Cosmos', ne: 'ब्रह्माण्ड' },
    subtitle: { en: 'Space and Time', ne: 'स्थान र समय' },
    summary: {
      en: 'Where the planets are, how we measure the sky, and how time is counted from it.',
      ne: 'ग्रहहरू कहाँ छन्, आकाश कसरी नापिन्छ, र त्यसबाट समय कसरी गनिन्छ।',
    },
    component: lazy(() => import('@/course/chapters/cosmos/Cosmos')),
  },
]

export const CHAPTERS = ALL_CHAPTERS.filter(c => import.meta.env.DEV || !c.draft)
