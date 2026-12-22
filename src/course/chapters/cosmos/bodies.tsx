import type { ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { polar } from '@/course/kit/svg'
import { mixHex, useSvgId } from './anim'

/**
 * A lit sphere. `light` is the direction the light comes from (degrees, 0 = right, anticlockwise).
 * `night` is how dark the far side is (0–1).
 */
export function Ball({ cx, cy, r, color, light = 0, night = 0.82, children }: {
  cx: number; cy: number; r: number; color: string; light?: number; night?: number; children?: ReactNode
}) {
  const id = useSvgId('ball')
  const [hx, hy] = polar(0.5, 0.5, 0.28, light)
  const [lx, ly] = polar(0.5, 0.5, 0.5, light)
  const [dx, dy] = polar(0.5, 0.5, 0.5, light + 180)
  return (
    <g>
      <defs>
        <radialGradient id={`${id}h`} cx={hx} cy={hy} r="0.75">
          <stop offset="0" stopColor={mixHex(color, '#ffffff', 0.45)} />
          <stop offset="0.5" stopColor={color} />
          <stop offset="1" stopColor={mixHex(color, '#000000', 0.35)} />
        </radialGradient>
        <linearGradient id={`${id}n`} x1={lx} y1={ly} x2={dx} y2={dy}>
          <stop offset="0" stopColor="#03040c" stopOpacity="0" />
          <stop offset="0.47" stopColor="#03040c" stopOpacity="0" />
          <stop offset="0.6" stopColor="#03040c" stopOpacity={night * 0.85} />
          <stop offset="1" stopColor="#03040c" stopOpacity={night} />
        </linearGradient>
        <clipPath id={`${id}c`}><circle cx={cx} cy={cy} r={r} /></clipPath>
        <radialGradient id={`${id}l`}>
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.5" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}h)`} />
      {children && <g clipPath={`url(#${id}c)`}>{children}</g>}
      {children && <circle cx={cx} cy={cy} r={r} fill={`url(#${id}l)`} />}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}n)`} />
    </g>
  )
}

/** Simple crater marks for the Moon, as fractions of its radius. */
const CRATERS: [number, number, number][] = [[-0.35, -0.3, 0.18], [0.25, -0.4, 0.12], [0.1, 0.15, 0.22], [-0.4, 0.35, 0.12], [0.45, 0.3, 0.1], [-0.1, -0.05, 0.08]]

export function MoonBall({ cx, cy, r, light = 0 }: { cx: number; cy: number; r: number; light?: number }) {
  return (
    <Ball cx={cx} cy={cy} r={r} color="#cfd0d4" light={light} night={0.9}>
      {r > 5 && CRATERS.map(([x, y, s], i) => (
        <circle key={i} cx={cx + x * r} cy={cy + y * r} r={s * r} fill="#8d8f97" opacity="0.45" />
      ))}
    </Ball>
  )
}

// Continents on a 200 × 100 strip that wraps round the globe.
const LAND = [
  'M20 22 q14 -10 30 -2 q8 10 -2 18 q-6 14 -16 10 q-12 -4 -12 -14 z', // North America
  'M38 52 q10 -2 12 10 q2 16 -6 26 q-6 -6 -8 -18 q-4 -10 2 -18 z', // South America
  'M92 20 q10 -6 18 0 q-2 8 -10 10 q-10 0 -8 -10 z', // Europe
  'M94 38 q14 -6 22 4 q4 16 -6 28 q-8 6 -12 -6 q-8 -14 -4 -26 z', // Africa
  'M116 16 q30 -10 52 2 q8 12 -6 20 q-6 10 -18 6 q-6 -2 -10 6 q-6 -2 -6 -10 q-12 0 -12 -24 z', // Asia
  'M162 62 q12 -4 18 4 q0 10 -10 10 q-10 -2 -8 -14 z', // Australia
]

/** The Earth: ocean, turning continents, a thin atmosphere, and its night side. */
export function EarthBall({ cx, cy, r, light = 0, spinSeconds = 24 }: { cx: number; cy: number; r: number; light?: number; spinSeconds?: number }) {
  const reduce = useReducedMotion()
  const s = r / 50 // strip is 200 wide = two globe widths
  const id = useSvgId('atm')
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0.82" stopColor="#7cc4ff" stopOpacity="0" />
          <stop offset="0.9" stopColor="#7cc4ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7cc4ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r * 1.14} fill={`url(#${id})`} />
      <Ball cx={cx} cy={cy} r={r} color="#2f78c4" light={light}>
        <g transform={`translate(${cx - r} ${cy - r}) scale(${s})`}>
          <g>
            {!reduce && spinSeconds > 0 && (
              <animateTransform attributeName="transform" type="translate" from="0 0" to="-200 0" dur={`${spinSeconds}s`} repeatCount="indefinite" />
            )}
            {[0, 200].map(off => (
              <g key={off} transform={`translate(${off} 0)`} fill="#3f9a5a">
                {LAND.map((d, i) => <path key={i} d={d} />)}
              </g>
            ))}
          </g>
        </g>
        <ellipse cx={cx} cy={cy - r * 0.98} rx={r * 0.62} ry={r * 0.2} fill="#eef4fa" opacity="0.9" />
        <ellipse cx={cx} cy={cy + r * 0.98} rx={r * 0.7} ry={r * 0.22} fill="#eef4fa" opacity="0.9" />
      </Ball>
    </g>
  )
}

/** The Sun: a hot core, a soft corona that breathes, and slowly turning rays. */
export function SunDisc({ cx, cy, r, rays = true }: { cx: number; cy: number; r: number; rays?: boolean }) {
  const reduce = useReducedMotion()
  const id = useSvgId('sun')
  return (
    <g>
      <defs>
        <radialGradient id={`${id}c`}>
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#ffb84a" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ff9a2e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}d`} cx="0.42" cy="0.4">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.45" stopColor="#ffd968" />
          <stop offset="0.85" stopColor="#f7a531" />
          <stop offset="1" stopColor="#e8822a" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r * 2.6} fill={`url(#${id}c)`}>
        {!reduce && <animate attributeName="r" values={`${r * 2.4};${r * 2.9};${r * 2.4}`} dur="4s" repeatCount="indefinite" />}
      </circle>
      {rays && (
        <g opacity="0.5">
          {!reduce && <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="60s" repeatCount="indefinite" />}
          {Array.from({ length: 16 }, (_, i) => {
            const [x1, y1] = polar(cx, cy, r * 1.15, i * 22.5)
            const [x2, y2] = polar(cx, cy, r * (i % 2 ? 1.6 : 1.95), i * 22.5)
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffd36e" strokeWidth={Math.max(1, r * 0.08)} strokeLinecap="round" />
          })}
        </g>
      )}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}d)`} />
    </g>
  )
}

/** Deeper star field with a few twinkling stars, for a W × H diagram. */
export function StarField({ w = 400, h = 400, n = 90, seed = 1 }: { w?: number; h?: number; n?: number; seed?: number }) {
  const reduce = useReducedMotion()
  const stars = Array.from({ length: n }, (_, i) => {
    const a = Math.sin((i + 1) * 12.9898 * seed) * 43758.5453
    const b = Math.sin((i + 1) * 78.233 * seed) * 12345.678
    const fx = a - Math.floor(a), fy = b - Math.floor(b)
    return { x: fx * w, y: fy * h, r: i % 9 === 0 ? 1.5 : i % 3 === 0 ? 1 : 0.6, o: 0.25 + ((i * 37) % 60) / 100 }
  })
  return (
    <g aria-hidden>
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o}>
          {!reduce && i % 7 === 0 && <animate attributeName="opacity" values={`${s.o};0.1;${s.o}`} dur={`${2 + (i % 5)}s`} repeatCount="indefinite" />}
        </circle>
      ))}
    </g>
  )
}
