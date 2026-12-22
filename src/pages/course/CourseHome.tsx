import { Link } from 'react-router-dom'
import { BookOpen, PlayCircle, ClipboardCheck, Library, BookMarked, type LucideIcon } from 'lucide-react'
import CourseLayout from './CourseLayout'
import { SECTIONS, CHAPTERS, BOOKS, type SectionId } from '@/lib/course'
import { cn } from '@/lib/utils'
import { useT } from '@/i18n/language'

const ICONS: Record<SectionId, LucideIcon> = {
  concepts: BookOpen,
  video: PlayCircle,
  test: ClipboardCheck,
  appendix: Library,
  books: BookMarked,
}

export default function CourseHome() {
  const t = useT()
  return (
    <CourseLayout title={t('Course', 'कोर्स')}>
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-gold">{t('Astrokarmaz Course', 'एस्ट्रोकर्माज कोर्स')}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {t(
          'Learn Vedic astrology step by step: read the theory, watch the lessons, test yourself, keep the appendix close for reference, and go deeper with the books.',
          'वैदिक ज्योतिष चरणबद्ध रूपमा सिक्नुहोस्: सिद्धान्त पढ्नुहोस्, पाठ हेर्नुहोस्, आफूलाई जाँच्नुहोस्, सन्दर्भका लागि परिशिष्ट नजिकै राख्नुहोस्, र पुस्तकहरूबाट गहिराइमा जानुहोस्।',
        )}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s, i) => {
          const Icon = ICONS[s.id]
          const count = s.id === 'concepts' ? CHAPTERS.length : s.id === 'books' ? BOOKS.length : 0
          const unit =
            s.id === 'books'
              ? t(`${count} ${count === 1 ? 'book' : 'books'}`, `${count} पुस्तक`)
              : t(`${count} ${count === 1 ? 'chapter' : 'chapters'}`, `${count} अध्याय`)
          return (
            <Link
              key={s.id}
              to={`/course/${s.id}`}
              className={cn(
                'group rounded-xl border border-border bg-card p-6 transition-colors',
                s.ready ? 'hover:border-primary/60' : 'opacity-70',
              )}
            >
              <div className="flex items-start justify-between">
                <Icon className="h-7 w-7 text-primary" />
                <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold text-foreground group-hover:text-gold">
                {t(s.title.en, s.title.ne)}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{t(s.blurb.en, s.blurb.ne)}</p>
              <p className="mt-4 text-xs font-medium text-primary">
                {s.ready ? unit : t('Coming soon', 'छिट्टै आउँदैछ')}
              </p>
            </Link>
          )
        })}
      </div>
    </CourseLayout>
  )
}
