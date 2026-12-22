import { BookOpen } from 'lucide-react'
import CourseLayout from './CourseLayout'
import { BOOKS } from '@/lib/course'
import { useT } from '@/i18n/language'

export default function Books() {
  const t = useT()
  return (
    <CourseLayout title={t('Books', 'पुस्तकहरू')}>
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-gold">{t('Books', 'पुस्तकहरू')}</h1>
      <p className="mt-2 text-muted-foreground">
        {t('Classic texts rewritten in plain language.', 'शास्त्रीय ग्रन्थहरू सरल भाषामा।')}
      </p>

      <ol className="mt-8 space-y-4">
        {BOOKS.map((book, i) => (
          <li key={book.href}>
            {/* Plain <a>: books are standalone, password-protected HTML pages, not app routes. */}
            <a
              href={book.href}
              className="group flex gap-4 rounded-xl border border-border/50 bg-card/60 p-5 transition-colors hover:border-primary/60"
            >
              <span className="mt-1 font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-xl font-semibold text-foreground group-hover:text-gold">{book.title}</h2>
                <p className="mt-0.5 text-sm text-gold-light">{book.original}</p>
                <p className="mt-1 text-xs text-muted-foreground">{book.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{book.description}</p>
              </div>
              <BookOpen className="mt-1 h-5 w-5 shrink-0 text-muted-foreground group-hover:text-gold" />
            </a>
          </li>
        ))}
      </ol>
    </CourseLayout>
  )
}
