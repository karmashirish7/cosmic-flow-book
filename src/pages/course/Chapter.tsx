import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react'
import CourseLayout from './CourseLayout'
import { CHAPTERS } from '@/lib/course'
import { cn } from '@/lib/utils'
import { useActiveIndex } from '@/course/kit'
import { digits, useLang, useT } from '@/i18n/language'

interface TopicLink { id: string; title: string }

/** Finds the chapter's <Topic> sections and tracks which one is being read. */
function useTopics(root: React.RefObject<HTMLElement>, key: string) {
  const [topics, setTopics] = useState<TopicLink[]>([])

  useEffect(() => {
    const el = root.current
    if (!el) return
    // A link like /course/concepts/cosmos#week should land on that topic, but the chapter
    // loads after the page does, so jump there once the topic appears.
    let pendingHash = decodeURIComponent(window.location.hash.slice(1))
    const scan = () => {
      const next = [...el.querySelectorAll<HTMLElement>('[data-topic]')].map(n => ({ id: n.id, title: n.dataset.topic! }))
      setTopics(prev => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
      if (pendingHash && next.some(tp => tp.id === pendingHash)) {
        const target = document.getElementById(pendingHash)
        pendingHash = ''
        requestAnimationFrame(() => target?.scrollIntoView())
      }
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

/**
 * The chapter's table of contents, folded away behind a burger button.
 * The button stays on screen and shows the topic being read; the list slides in from the left.
 */
function TopicMenu({ chapterLabel, title, topics, active }: {
  chapterLabel: string; title: string; topics: TopicLink[]; active: string | null
}) {
  const [open, setOpen] = useState(false)
  const { lang } = useLang()
  const t = useT()
  const current = topics.findIndex(tp => tp.id === active)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = overflow }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="topic-menu"
        className="group fixed bottom-5 left-5 z-40 flex max-w-[calc(100vw-2.5rem)] items-center gap-3 rounded-full border border-border bg-card/90 py-2 pl-2 pr-4 shadow-[0_12px_30px_-12px_rgba(30,20,60,0.45)] backdrop-blur transition hover:border-primary/50 xl:bottom-auto xl:top-32 xl:pr-2"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition group-hover:scale-105">
          <Menu className="h-4 w-4" />
        </span>
        <span className="min-w-0 text-left leading-tight xl:hidden">
          <span className="block text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground">
            {t('Topics', 'विषयहरू')}{current >= 0 && ` · ${digits(current + 1, lang)}/${digits(topics.length, lang)}`}
          </span>
          <span className="block max-w-[14rem] truncate text-sm font-medium text-foreground">
            {current >= 0 ? topics[current].title : title}
          </span>
        </span>
        {/* Wide screens: just the round button in the margin, with the topic name on hover */}
        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg border border-border bg-card px-3 py-1.5 text-sm opacity-0 shadow-md transition-opacity group-hover:opacity-100 xl:block">
          {current >= 0 ? topics[current].title : t('Topics', 'विषयहरू')}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              key="panel"
              id="topic-menu"
              role="dialog"
              aria-modal="true"
              aria-label={t('Topics in this chapter', 'यो अध्यायका विषयहरू')}
              className="fixed inset-y-0 left-0 z-50 flex w-[min(22rem,88vw)] flex-col bg-card shadow-2xl"
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#14152e] via-[#1d1b3d] to-[#3a1d33] px-6 pb-6 pt-5 text-white">
                <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
                <div className="relative flex items-center justify-between">
                  <Link to="/course/concepts" onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-white">
                    ← {t('All chapters', 'सबै अध्याय')}
                  </Link>
                  <button type="button" onClick={() => setOpen(false)} aria-label={t('Close', 'बन्द गर्नुहोस्')}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="relative mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/90">{chapterLabel}</p>
                <p className="relative font-serif text-2xl font-semibold">{title}</p>
              </div>

              <ol className="flex-1 overflow-y-auto px-3 py-4">
                {topics.map((tp, i) => {
                  const on = tp.id === active
                  return (
                    <motion.li key={tp.id}
                      initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.03 }}>
                      <a
                        href={`#${tp.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={on ? 'location' : undefined}
                        className={cn(
                          'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                          on ? 'bg-primary/10 font-medium text-primary' : 'text-foreground/80 hover:bg-muted',
                        )}
                      >
                        <span className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums',
                          on ? 'border-primary bg-primary text-primary-foreground' : i < current ? 'border-primary/40 text-primary' : 'border-border text-muted-foreground',
                        )}>
                          {digits(i + 1, lang)}
                        </span>
                        {tp.title}
                      </a>
                    </motion.li>
                  )
                })}
              </ol>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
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

      <TopicMenu
        chapterLabel={chapterN(index + 1)}
        title={title}
        topics={topics}
        active={active}
      />

      <div className="mx-auto max-w-5xl">
        <div className="min-w-0">
          <header className="border-b border-border pb-10">
            <Link to="/course/concepts" className="text-sm text-muted-foreground hover:text-primary">← {t('All chapters', 'सबै अध्याय')}</Link>
            <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-primary">{chapterN(index + 1)}</p>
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
