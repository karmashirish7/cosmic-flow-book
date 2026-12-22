import { useEffect, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ASTROKARMAZ } from '@/brand'
import { SECTIONS } from '@/lib/course'
import { cn } from '@/lib/utils'
import { LanguageSwitch, useT } from '@/i18n/language'

/** Shared frame for every /course page: logo, section tabs, page body. */
export default function CourseLayout({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  const t = useT()
  useEffect(() => {
    document.documentElement.classList.add('theme-astrokarmaz')
    // Kept out of search results while the course is being written.
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
    return () => {
      document.documentElement.classList.remove('theme-astrokarmaz')
      robots.remove()
    }
  }, [])

  useEffect(() => {
    document.title = `${title} · Astrokarmaz`
  }, [title])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur sticky top-0 z-40">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2">
          <Link to="/" aria-label="Astrokarmaz home">
            <img src={ASTROKARMAZ.logoPng} alt={ASTROKARMAZ.name} className="h-10 w-auto" />
          </Link>
          <Link to="/course" className="font-serif text-lg font-semibold text-gold">
            {t('Course', 'कोर्स')}
          </Link>
          <LanguageSwitch className="ml-auto" />
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4">
          {SECTIONS.map((s, i) => (
            <NavLink
              key={s.id}
              to={`/course/${s.id}`}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )
              }
            >
              {i + 1}. {t(s.title.en, s.title.ne)}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className={cn('mx-auto px-4 py-8 sm:py-12', wide ? 'max-w-6xl' : 'max-w-5xl')}>{children}</main>
    </div>
  )
}
