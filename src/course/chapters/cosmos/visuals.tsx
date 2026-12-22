import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

const SKY = '#0f1024'
const SUN = '#f5b83d'
const EARTH = '#3b82c4'
const MOON = '#c9c6bd'

/** Rotates an SVG group around (cx, cy) forever, unless the reader prefers less motion. */
function Spin({ cx, cy, seconds, children }: { cx: number; cy: number; seconds: number; children: React.ReactNode }) {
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

/**
 * Scroll scene: step 0 Earth alone, step 1 the Moon around the Earth,
 * step 2 zoom out to the Earth (with Moon) around the Sun.
 */
export function SpaceScene({ step }: { step: number }) {
  const scene = Math.min(step, 2)
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full rounded-2xl" role="img" aria-label="Earth, Moon and Sun">
      <rect width="400" height="400" fill={SKY} />
      {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.5} />)}
      <AnimatePresence mode="wait">
        <motion.g
          key={scene}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.6 }}
          style={{ originX: '200px', originY: '200px' }}
        >
          {scene === 0 && (
            <>
              <circle cx="200" cy="200" r="70" fill={EARTH} />
              <text x="200" y="310" textAnchor="middle" fill="#fff" fontSize="16">Earth</text>
            </>
          )}
          {scene === 1 && (
            <>
              <circle cx="200" cy="200" r="120" fill="none" stroke="#fff" strokeOpacity="0.2" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="40" fill={EARTH} />
              <Spin cx={200} cy={200} seconds={8}>
                <circle cx="320" cy="200" r="12" fill={MOON} />
              </Spin>
              <text x="200" y="360" textAnchor="middle" fill="#fff" fontSize="14">The Moon goes around the Earth</text>
            </>
          )}
          {scene === 2 && (
            <>
              <circle cx="200" cy="200" r="140" fill="none" stroke="#fff" strokeOpacity="0.2" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="34" fill={SUN} />
              <circle cx="200" cy="200" r="46" fill={SUN} opacity="0.15" />
              <Spin cx={200} cy={200} seconds={20}>
                <circle cx="340" cy="200" r="12" fill={EARTH} />
                <Spin cx={340} cy={200} seconds={4}>
                  <circle cx="362" cy="200" r="4" fill={MOON} />
                </Spin>
              </Spin>
              <text x="200" y="385" textAnchor="middle" fill="#fff" fontSize="14">…and both go around the Sun</text>
            </>
          )}
        </motion.g>
      </AnimatePresence>
    </svg>
  )
}

const STARS: [number, number, number][] = Array.from({ length: 50 }, (_, i) => [
  (i * 97) % 400, (i * 151 + 37) % 400, i % 3 === 0 ? 1.4 : 0.8,
])

function timeLabel(h: number) {
  if (h < 5 || h >= 21) return 'Night'
  if (h < 7) return 'Sunrise'
  if (h < 11) return 'Morning'
  if (h < 13) return 'Noon'
  if (h < 17) return 'Afternoon'
  if (h < 19) return 'Sunset'
  return 'Evening'
}

/**
 * Interactive: Earth seen from above the North Pole, sunlight from the right.
 * Drag the slider (or press play) to turn the Earth and watch a place go from night to day.
 */
export function DayNight() {
  const [hour, setHour] = useState(6)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setHour(h => (h + 0.1) % 24), 40)
    return () => clearInterval(id)
  }, [playing])

  // Midnight faces away from the Sun (left); noon faces it (right). Earth turns anticlockwise.
  const theta = Math.PI + (hour / 24) * 2 * Math.PI
  const px = 200 + 80 * Math.cos(theta)
  const py = 200 - 80 * Math.sin(theta)
  const hh = Math.floor(hour)
  const mm = Math.floor((hour - hh) * 60)

  return (
    <div>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md rounded-xl" role="img" aria-label={`A place on Earth at ${hh}:${String(mm).padStart(2, '0')}`}>
        <defs>
          <linearGradient id="sunlight" x1="1" x2="0">
            <stop offset="0" stopColor={SUN} stopOpacity="0.35" />
            <stop offset="1" stopColor={SUN} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill={SKY} />
        <rect x="200" y="100" width="200" height="200" fill="url(#sunlight)" />
        {[130, 170, 210, 250].map(y => (
          <line key={y} x1="395" x2="300" y1={y + 10} y2={y + 10} stroke={SUN} strokeOpacity="0.6" />
        ))}
        <text x="390" y="90" textAnchor="end" fill={SUN} fontSize="13">Sunlight →</text>
        <circle cx="200" cy="200" r="80" fill={EARTH} />
        {/* Night side */}
        <path d="M200 120 A80 80 0 0 0 200 280 Z" fill="#000" opacity="0.55" />
        <circle cx="200" cy="200" r="4" fill="#fff" />
        <line x1="200" y1="200" x2={px} y2={py} stroke="#fff" strokeOpacity="0.4" />
        <circle cx={px} cy={py} r="9" fill="#ef4444" stroke="#fff" strokeWidth="2" />
        <text x="200" y="330" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="600">{timeLabel(hour)}</text>
        <text x="200" y="352" textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize="14">
          {String(hh).padStart(2, '0')}:{String(mm).padStart(2, '0')}
        </text>
      </svg>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPlaying(p => !p)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={23.99}
          step={0.05}
          value={hour}
          onChange={e => { setPlaying(false); setHour(Number(e.target.value)) }}
          className="w-full accent-[hsl(var(--primary))]"
          aria-label="Time of day"
        />
      </div>
    </div>
  )
}
