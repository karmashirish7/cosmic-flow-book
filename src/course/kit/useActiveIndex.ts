import { useEffect, useState } from 'react'

/**
 * Index of the last element whose top has passed `line` (a fraction of the screen
 * height, 0 = top). Recomputed on every scroll frame, so fast scrolling never skips one.
 */
export function useActiveIndex(getElements: () => HTMLElement[], line = 0.5, deps: unknown[] = []) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.innerHeight * line
      const els = getElements()
      let idx = 0
      els.forEach((el, i) => { if (el.getBoundingClientRect().top <= y) idx = i })
      setActive(idx)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return active
}
