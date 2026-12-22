import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { useT } from '@/i18n/language'

/**
 * One topic of a chapter. Every Topic shows up in the chapter's side contents
 * (the page finds them by their data-topic attribute), so no separate list to keep.
 */
export function Topic({ id, title, eyebrow, children }: { id: string; title: string; eyebrow?: string; children: ReactNode }) {
  return (
    <section id={id} data-topic={title} className="scroll-mt-32 py-16 first:pt-4">
      <Reveal>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>}
        <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-foreground">{title}</h2>
      </Reveal>
      <div className="mt-6 space-y-8">{children}</div>
    </section>
  )
}

/** Body text with the course's reading styles. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <div className="prose prose-neutral max-w-none prose-headings:font-serif prose-strong:text-foreground prose-blockquote:border-primary">
        {children}
      </div>
    </Reveal>
  )
}

/** A key idea pulled out of the text. */
export function KeyIdea({ title, children }: { title?: string; children: ReactNode }) {
  const t = useT()
  return (
    <Reveal>
      <aside className="rounded-xl border-l-4 border-primary bg-secondary/60 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{title ?? t('Key idea', 'मुख्य कुरा')}</p>
        <div className="mt-2 text-foreground/90">{children}</div>
      </aside>
    </Reveal>
  )
}
