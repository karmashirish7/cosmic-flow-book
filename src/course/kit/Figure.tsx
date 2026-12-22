import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** A framed visual (interactive or animated) with an optional caption. */
export function Figure({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <Reveal>
      <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="p-4 sm:p-6">{children}</div>
        {caption && (
          <figcaption className="border-t border-border bg-secondary/40 px-4 py-3 text-sm text-muted-foreground sm:px-6">
            {caption}
          </figcaption>
        )}
      </figure>
    </Reveal>
  )
}
