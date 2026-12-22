import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from './Reveal'
import { cn } from '@/lib/utils'

/** A grid of short titled points. */
export function Points({ items, cols = 2 }: { items: { Icon?: LucideIcon; title: ReactNode; body: ReactNode }[]; cols?: 2 | 3 }) {
  return (
    <div className={cn('grid gap-3', cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
      {items.map((it, i) => (
        <Reveal key={i} delay={i * 0.05}>
          <div className="h-full rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              {it.Icon && <it.Icon className="h-5 w-5 shrink-0 text-primary" />}
              <h4 className="font-semibold text-foreground">{it.title}</h4>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/** Small heading inside a topic. */
export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <h3 className="font-serif text-xl font-semibold text-foreground">{children}</h3>
    </Reveal>
  )
}

/** Two columns: what helps and what harms. */
export function TwoSides({ good, bad }: { good: { title: ReactNode; items: ReactNode[] }; bad: { title: ReactNode; items: ReactNode[] } }) {
  const Col = ({ side, tone }: { side: typeof good; tone: 'good' | 'bad' }) => (
    <div className={cn('rounded-xl border-t-4 bg-card p-4 shadow-sm', tone === 'good' ? 'border-green-600' : 'border-amber-600')}>
      <h4 className={cn('font-semibold', tone === 'good' ? 'text-green-700' : 'text-amber-700')}>{side.title}</h4>
      <ul className="mt-2 space-y-2.5">
        {side.items.map((it, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
            <span className={cn('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full', tone === 'good' ? 'bg-green-600' : 'bg-amber-600')} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <Reveal>
      <div className="grid gap-3 sm:grid-cols-2">
        <Col side={good} tone="good" />
        <Col side={bad} tone="bad" />
      </div>
    </Reveal>
  )
}

/** A Sanskrit verse with its meaning. */
export function Verse({ sanskrit, meaning }: { sanskrit: string; meaning: ReactNode }) {
  return (
    <Reveal>
      <blockquote className="rounded-xl bg-[#0f1024] px-6 py-5 text-center text-white">
        <p className="font-serif text-xl leading-relaxed text-[#f5d27a]">{sanskrit}</p>
        <p className="mt-2 text-sm text-white/75">{meaning}</p>
      </blockquote>
    </Reveal>
  )
}
