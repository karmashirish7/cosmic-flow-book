import type { ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Night-sky background colour used by the course's diagrams. */
export const SKY = '#0f1024'

/** A fixed scatter of stars for a 400×400 diagram. */
export function Stars({ opacity = 0.5 }: { opacity?: number }) {
  return (
    <g aria-hidden>
      {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={opacity} />)}
    </g>
  )
}

const STARS: [number, number, number][] = Array.from({ length: 50 }, (_, i) => [
  (i * 97) % 400, (i * 151 + 37) % 400, i % 3 === 0 ? 1.4 : 0.8,
])

/** Rotates an SVG group around (cx, cy) forever, unless the reader prefers less motion. */
export function Spin({ cx, cy, seconds, children }: { cx: number; cy: number; seconds: number; children: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <g>
      {!reduce && (
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur={`${seconds}s`} repeatCount="indefinite" />
      )}
      {children}
    </g>
  )
}

/** Point on a circle; angle in degrees, 0 = right, counted anticlockwise (screen y points down). */
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)]
}
