import { useEffect, useId, useRef } from 'react'

/** Mix two #rrggbb colours; k = 0 gives a, k = 1 gives b. */
export function mixHex(a: string, b: string, k: number): string {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
  const [x, y] = [p(a), p(b)]
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')
}

/** An id that is safe inside url(#…). */
export function useSvgId(prefix: string) {
  return prefix + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}

/**
 * A frame clock: calls back with the seconds since the last frame while `on`.
 * The first frame is skipped so the step is never negative.
 */
export function useTicker(on: boolean, cb: (dt: number) => void) {
  const ref = useRef(cb)
  ref.current = cb
  useEffect(() => {
    if (!on) return
    let raf = 0
    let last: number | null = null
    const tick = (now: number) => {
      if (last != null) ref.current(Math.min(0.1, Math.max(0, (now - last) / 1000)))
      last = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [on])
}
