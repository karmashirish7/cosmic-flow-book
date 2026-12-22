import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import CourseLayout from './CourseLayout'
import { CHAPTERS } from '@/lib/course'
import { useT } from '@/i18n/language'

export default function Concepts() {
  const t = useT()
  return (
    <CourseLayout title={t('Concepts & Theory', 'अवधारणा र सिद्धान्त')}>
      <h1 className="font-serif text-3xl font-semibold text-gold">{t('Concepts & Theory', 'अवधारणा र सिद्धान्त')}</h1>
      <p className="mt-2 text-muted-foreground">{t('Read the chapters in order. Each one builds on the last.', 'अध्यायहरू क्रमैसँग पढ्नुहोस्। हरेक अध्याय अघिल्लोमा आधारित छ।')}</p>

      <ol className="mt-8 space-y-4">
        {CHAPTERS.map((c, i) => (
          <li key={c.slug}>
            <Link
              to={`/course/concepts/${c.slug}`}
              className="group flex items-center gap-5 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
            >
              <span className="font-serif text-3xl font-semibold text-primary/70">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-xl font-semibold text-foreground group-hover:text-gold">
                  {t(c.title.en, c.title.ne)}
                  {c.draft && <span className="ml-2 rounded bg-muted px-1.5 py-0.5 align-middle font-sans text-[10px] uppercase text-muted-foreground">{t('draft', 'ड्राफ्ट')}</span>}
                </h2>
                <p className="text-sm text-gold-light">{t(c.subtitle.en, c.subtitle.ne)}</p>
                <p className="mt-2 text-sm text-muted-foreground">{t(c.summary.en, c.summary.ne)}</p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ol>
    </CourseLayout>
  )
}
