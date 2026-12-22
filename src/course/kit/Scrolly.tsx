import { useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useActiveIndex } from './useActiveIndex'
import { cn } from '@/lib/utils'
import { digits, useLang, useT } from '@/i18n/language'

/**
 * Scroll-driven explanation: a visual stays pinned while text steps scroll past it.
 * The visual is told which step is on screen and redraws itself to match.
 *
 *   <Scrolly
 *     steps={[<p>First…</p>, <p>Then…</p>]}
 *     visual={step => <MyDiagram step={step} />}
 *   />
 */
export function Scrolly({ steps, visual }: { steps: ReactNode[]; visual: (step: number) => ReactNode }) {
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const { lang } = useLang()
  const t = useT()
  // A step's text box is centred in its block, so a step takes over once its block
  // reaches a little above the middle of the screen.
  const active = useActiveIndex(() => refs.current.filter(Boolean) as HTMLElement[], 0.3, [steps.length])
  const total = steps.length
  const goTo = (i: number) => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  return (
    <div className="relative my-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
      {/* Visual: pinned to the top on phones, to the right on wide screens. */}
      <div className="sticky top-28 z-10 lg:order-2 lg:h-[calc(100vh-9rem)] lg:flex lg:flex-col lg:justify-center">
        <div className="relative mx-auto w-full max-w-[min(100%,46vh)] lg:max-w-none">
          {/* Soft coloured halo behind the frame */}
          <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber-400/25 via-primary/20 to-indigo-500/25 blur-2xl" />
          <div className="relative rounded-[1.4rem] bg-gradient-to-br from-amber-300/70 via-primary/40 to-indigo-400/60 p-[1.5px] shadow-[0_30px_70px_-25px_rgba(30,20,60,0.6)]">
            <div className="aspect-square w-full overflow-hidden rounded-[1.3rem] bg-card">
              {visual(active)}
            </div>
          </div>

          {/* Which step we are on; tap a dot to jump to it */}
          {total > 1 && (
            <div className="relative mt-4 flex items-center justify-center gap-2">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={t(`Go to step ${i + 1}`, `चरण ${digits(i + 1, 'ne')} मा जानुहोस्`)}
                  aria-current={i === active ? 'step' : undefined}
                  className={cn(
                    'h-2 rounded-full transition-all duration-500',
                    i === active ? 'w-8 bg-primary' : 'w-2 bg-primary/25 hover:bg-primary/50',
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="relative z-20 lg:order-1">
        {/* A thread running through the steps */}
        <div aria-hidden className="absolute bottom-[25vh] left-[1.15rem] top-[15vh] hidden w-px bg-gradient-to-b from-transparent via-primary/25 to-transparent lg:block" />
        {steps.map((step, i) => {
          const on = i === active
          return (
            <div
              key={i}
              ref={el => (refs.current[i] = el)}
              data-step={i}
              className="flex min-h-[70vh] items-center first:mt-[10vh] last:mb-[20vh]"
            >
              <div className="flex w-full items-start gap-4">
                <span
                  className={cn(
                    'relative z-10 mt-5 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-all duration-500 lg:flex',
                    on ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_0_6px_hsl(var(--primary)/0.12)]' : 'border-border bg-background text-muted-foreground',
                  )}
                >
                  {digits(i + 1, lang)}
                </span>
                <motion.div
                  animate={{ opacity: on ? 1 : 0.35, x: on ? 0 : -6, scale: on ? 1 : 0.98 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'relative w-full overflow-hidden rounded-2xl border bg-card/95 p-6 backdrop-blur transition-shadow duration-500',
                    'text-[1.05rem] leading-relaxed [&_strong]:text-primary',
                    on ? 'border-primary/30 shadow-[0_18px_45px_-20px_hsl(var(--primary)/0.45)]' : 'border-border shadow-sm',
                  )}
                >
                  {/* Accent strip */}
                  <span aria-hidden className={cn(
                    'absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-400 via-primary to-indigo-500 transition-opacity duration-500',
                    on ? 'opacity-100' : 'opacity-0',
                  )} />
                  <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary/80">
                    {t('Step', 'चरण')} {digits(i + 1, lang)} <span className="text-muted-foreground">/ {digits(total, lang)}</span>
                  </p>
                  <div className="text-foreground/90">{step}</div>
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
