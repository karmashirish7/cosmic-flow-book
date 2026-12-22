import { useRef, type ReactNode } from 'react'
import { useActiveIndex } from './useActiveIndex'
import { cn } from '@/lib/utils'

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
  // A step's text box is centred in its block, so a step takes over once its block
  // reaches a little above the middle of the screen.
  const active = useActiveIndex(() => refs.current.filter(Boolean) as HTMLElement[], 0.3, [steps.length])

  return (
    <div className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      {/* Visual: pinned to the top on phones, to the right on wide screens. */}
      <div className="sticky top-28 z-10 lg:order-2 lg:h-[calc(100vh-9rem)] lg:flex lg:items-center">
        <div className="mx-auto aspect-square w-full max-w-[min(100%,46vh)] rounded-2xl border border-border bg-card shadow-sm lg:max-w-none">
          {visual(active)}
        </div>
      </div>

      <div className="relative z-20 lg:order-1">
        {steps.map((step, i) => (
          <div
            key={i}
            ref={el => (refs.current[i] = el)}
            data-step={i}
            className="flex min-h-[70vh] items-center first:mt-[10vh] last:mb-[20vh]"
          >
            <div
              className={cn(
                'w-full rounded-xl border bg-card/95 p-5 shadow-sm backdrop-blur transition-all duration-500',
                i === active ? 'border-primary/50 opacity-100' : 'border-border opacity-40',
              )}
            >
              {step}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
