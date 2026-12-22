import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import CourseLayout from './CourseLayout'
import { CHAPTERS } from '@/lib/course'
import { cn } from '@/lib/utils'
import { useActiveIndex } from '@/course/kit'
import { useLang, useT } from '@/i18n/language'

interface TopicLink { id: string; title: string }

/** Finds the chapter's <Topic> sections and tracks which one is being read. */
function useTopics(root: React.RefObject<HTMLElement>, key: string) {
  const [topics, setTopics] = useState<TopicLink[]>([])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const scan = () => {
      const next = [...el.querySelectorAll<HTMLElement>('[data-topic]')].map(n => ({ id: n.id, title: n.dataset.topic! }))
      setTopics(prev => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    // The chapter loads lazily, so look again once its sections appear.
    const mo = new MutationObserver(scan)
    // …and when the language changes and topic titles are swapped.
    mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-topic'] })
    scan()
    return () => mo.disconnect()
  }, [root, key])

  const index = useActiveIndex(
    () => topics.map(t => document.getElementById(t.id)).filter(Boolean) as HTMLElement[],
    0.35,
    [topics],
  )
  return { topics, active: topics[index]?.id ?? null }
}

export default function Chapter() {
  const { chapter: slug } = useParams()
  const index = CHAPTERS.findIndex(c => c.slug === slug)
  const chapter = CHAPTERS[index]
  const body = useRef<HTMLDivElement>(null)
  const { lang } = useLang()
  const t = useT()
  const { topics, active } = useTopics(body, `${slug}:${lang}`)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  if (!chapter) {
    return (
      <CourseLayout title={t('Chapter not found', 'अध्याय भेटिएन')}>
        <p className="text-muted-foreground">{t("That chapter doesn't exist.", 'यो अध्याय छैन।')}</p>
        <Link to="/course/concepts" className="mt-4 inline-block text-primary underline">{t('All chapters', 'सबै अध्याय')}</Link>
      </CourseLayout>
    )
  }

  const Body = chapter.component
  const title = t(chapter.title.en, chapter.title.ne)
  const chapterN = (n: number) => t(`Chapter ${n}`, `अध्याय ${n}`)
  const prev = CHAPTERS[index - 1]
  const next = CHAPTERS[index + 1]

  return (
    <CourseLayout title={`${title} · ${chapterN(index + 1)}`} wide>
      {/* Reading progress */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-primary"
        style={{ scaleX: progress }}
      />

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <nav className="sticky top-32">
            <Link to="/course/concepts" className="text-sm text-muted-foreground hover:text-primary">← {t('All chapters', 'सबै अध्याय')}</Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {chapterN(index + 1)}
            </p>
            <p className="font-serif font-semibold text-foreground">{title}</p>
            <ol className="mt-4 space-y-1 border-l border-border">
              {topics.map(t => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className={cn(
                      '-ml-px block border-l-2 py-1 pl-3 text-sm transition-colors',
                      t.id === active
                        ? 'border-primary font-medium text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {t.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0">
          <header className="border-b border-border pb-10">
            <Link to="/course/concepts" className="text-sm text-muted-foreground hover:text-primary lg:hidden">← {t('All chapters', 'सबै अध्याय')}</Link>
            <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-primary lg:mt-0">{chapterN(index + 1)}</p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-gold">{title}</h1>
            <p className="mt-2 text-xl text-muted-foreground">{t(chapter.subtitle.en, chapter.subtitle.ne)}</p>
          </header>

          <div ref={body} key={chapter.slug}>
            <Suspense fallback={<p className="py-16 text-muted-foreground">{t('Loading chapter…', 'अध्याय लोड हुँदैछ…')}</p>}>
              <Body />
            </Suspense>
          </div>

          <nav className="mt-16 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
            {prev ? (
              <Link to={`/course/concepts/${prev.slug}`} className="rounded-xl border border-border p-4 hover:border-primary/60">
                <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft className="h-3 w-3" /> {chapterN(index)}</span>
                <span className="mt-1 block font-medium">{t(prev.title.en, prev.title.ne)}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/course/concepts/${next.slug}`} className="rounded-xl border border-border p-4 text-right hover:border-primary/60">
                <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">{chapterN(index + 2)} <ArrowRight className="h-3 w-3" /></span>
                <span className="mt-1 block font-medium">{t(next.title.en, next.title.ne)}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </CourseLayout>
  )
}
