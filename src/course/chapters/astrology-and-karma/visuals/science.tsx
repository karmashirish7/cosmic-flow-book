import { useEffect, useId, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Hand, Pause, Play } from 'lucide-react'
import { polar } from '@/course/kit/svg'
import { useT } from '@/i18n/language'

const E = 200 // Earth's centre
const R_EARTH = 56
const R_ORBIT = 158

// Continents, drawn around the Earth's centre (they are clipped to the globe).
const LAND = [
  'M-34 -40C-20 -50 -4 -46 2 -36C8 -24 -2 -16 -12 -12C-20 -8 -18 4 -26 8C-36 12 -46 0 -48 -14C-50 -26 -44 -34 -34 -40Z',
  'M14 -22C26 -28 40 -22 46 -10C52 2 44 14 36 22C30 28 30 40 20 44C12 46 8 36 10 26C12 16 4 8 6 -4C8 -12 8 -18 14 -22Z',
  'M-30 22C-20 18 -10 24 -10 34C-10 44 -22 50 -32 46C-40 42 -40 26 -30 22Z',
  'M30 -46C36 -50 46 -46 44 -40C42 -34 32 -36 30 -42Z',
]

const STARS: [number, number, number][] = Array.from({ length: 70 }, (_, i) => [
  (i * 137.5 + 11) % 400, (i * 89.3 + 7) % 400, i % 9 === 0 ? 1.4 : i % 3 === 0 ? 0.9 : 0.55,
])

const CRATERS: [number, number, number][] = [[-5, -4, 3.2], [5, 3, 2.2], [-2, 7, 1.8], [6, -6, 1.5], [-8, 4, 1.2]]

/**
 * Interactive: drag the Moon around the Earth. The oceans bulge towards it (and on the
 * far side), so a beach on Earth goes through high and low tide twice as the Moon passes.
 * Below, a side view of the beach shows the sea rising and falling.
 */
export function MoonTides() {
  const t = useT()
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [angle, setAngle] = useState(30)
  const [playing, setPlaying] = useState(false)
  const svg = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      setAngle(a => (a + (now - last) * 0.03) % 360)
      last = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const fromPointer = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 400 - E
    const y = ((e.clientY - r.top) / r.height) * 400 - E
    setAngle(((Math.atan2(-y, x) * 180) / Math.PI + 360) % 360)
  }

  const [mx, my] = polar(E, E, R_ORBIT, angle)
  // The beach sits at the top of the Earth (90°). Water is highest when the Moon is
  // straight above it or straight below it (the far-side bulge).
  const level = Math.abs(Math.cos(((angle - 90) * Math.PI) / 180)) // 0 = low, 1 = high
  const state = level > 0.8 ? t('High tide', 'ज्वार (पानी माथि)') : level < 0.3 ? t('Low tide', 'भाटा (पानी तल)') : level > 0.55 ? t('Tide coming in', 'पानी बढ्दै') : t('Tide going out', 'पानी घट्दै')
  const [bx, by] = polar(E, E, R_EARTH, 90)

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
      <svg
        ref={svg}
        viewBox="0 0 400 400"
        className="w-full touch-none select-none rounded-xl"
        role="img"
        aria-label={t('The Moon pulling the oceans', 'चन्द्रमाले समुद्र तानेको')}
        onPointerDown={e => { dragging.current = true; setPlaying(false); (e.target as Element).setPointerCapture?.(e.pointerId); fromPointer(e) }}
        onPointerMove={e => dragging.current && fromPointer(e)}
        onPointerUp={() => { dragging.current = false }}
      >
        <defs>
          <radialGradient id={`${uid}-space`} cx="0.3" cy="0.5" r="0.9">
            <stop offset="0" stopColor="#12153a" />
            <stop offset="1" stopColor="#05060f" />
          </radialGradient>
          <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${uid}-ocean`} cx="0.35" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#5fb4ea" />
            <stop offset="0.55" stopColor="#1f5fa6" />
            <stop offset="1" stopColor="#0c2a5c" />
          </radialGradient>
          <linearGradient id={`${uid}-land`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6aa84f" />
            <stop offset="0.6" stopColor="#3f7a3a" />
            <stop offset="1" stopColor="#8a7a4a" />
          </linearGradient>
          {/* Sunlight comes from the left: the right side of every body is in night */}
          <linearGradient id={`${uid}-night`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.45" stopColor="#000010" stopOpacity="0" />
            <stop offset="0.75" stopColor="#000010" stopOpacity="0.55" />
            <stop offset="1" stopColor="#000010" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id={`${uid}-moon`} cx="0.35" cy="0.4" r="0.75">
            <stop offset="0" stopColor="#f1f1f3" />
            <stop offset="0.7" stopColor="#b9bac2" />
            <stop offset="1" stopColor="#8b8c96" />
          </radialGradient>
          <radialGradient id={`${uid}-water`}>
            <stop offset="0.55" stopColor="#3d93dc" stopOpacity="0.85" />
            <stop offset="0.85" stopColor="#3d93dc" stopOpacity="0.6" />
            <stop offset="1" stopColor="#3d93dc" stopOpacity="0.15" />
          </radialGradient>
          <clipPath id={`${uid}-globe`}><circle cx={E} cy={E} r={R_EARTH} /></clipPath>
          <filter id={`${uid}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>

        {/* Space, stars and sunlight from the left */}
        <rect width="400" height="400" fill={`url(#${uid}-space)`} />
        {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.55} />)}
        <rect width="240" height="400" fill={`url(#${uid}-sun)`} />
        <g fill="#ffe2a0" fillOpacity="0.7" fontSize="9" letterSpacing="1.5">
          <text x="12" y="196">{t('SUNLIGHT', 'घाम')}</text>
          <path d="M14 204H44M38 200L44 204L38 208" stroke="#ffe2a0" strokeOpacity="0.7" fill="none" />
        </g>

        {/* The Moon's orbit (not to scale) */}
        <circle cx={E} cy={E} r={R_ORBIT} fill="none" stroke="#fff" strokeOpacity="0.14" strokeDasharray="3 6" />

        {/* The tidal bulge: water pulled out along the Earth–Moon line (greatly exaggerated) */}
        <g transform={`rotate(${-angle} ${E} ${E})`}>
          <ellipse cx={E} cy={E} rx="92" ry="63" fill={`url(#${uid}-water)`} filter={`url(#${uid}-blur)`}>
            {!reduce && <animate attributeName="rx" values="90;94;90" dur="3s" repeatCount="indefinite" />}
          </ellipse>
          <ellipse cx={E} cy={E} rx="90" ry="61" fill="none" stroke="#9fd6ff" strokeOpacity="0.35" strokeDasharray="2 3" />
        </g>

        {/* Labels on the two bulges */}
        {(() => {
          const [nx, ny] = polar(E, E, 100, angle)
          const [fx, fy] = polar(E, E, 100, angle + 180)
          return (
            <g fontSize="8.5" fill="#bfe3ff" textAnchor="middle">
              <text x={nx} y={ny + 3}>{t('bulge', 'उभार')}</text>
              <text x={fx} y={fy + 3}>{t('bulge', 'उभार')}</text>
            </g>
          )
        })()}

        {/* The Earth */}
        <circle cx={E} cy={E} r={R_EARTH + 5} fill="#7cc4ff" opacity="0.35" filter={`url(#${uid}-glow)`} />
        <g clipPath={`url(#${uid}-globe)`}>
          <circle cx={E} cy={E} r={R_EARTH} fill={`url(#${uid}-ocean)`} />
          <g transform={`translate(${E} ${E})`} fill={`url(#${uid}-land)`}>
            {LAND.map((d, i) => <path key={i} d={d} />)}
          </g>
          <g transform={`translate(${E} ${E})`} fill="#fff" opacity="0.2">
            <path d="M-50 -20C-36 -26 -20 -22 -8 -26" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M0 14C14 10 30 14 44 8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
          <circle cx={E} cy={E} r={R_EARTH} fill={`url(#${uid}-night)`} />
        </g>
        <circle cx={E} cy={E} r={R_EARTH} fill="none" stroke="#9fd6ff" strokeOpacity="0.5" strokeWidth="1.2" />

        {/* The beach on the Earth */}
        <g>
          <circle cx={bx} cy={by} r="5" fill="#f5d27a" stroke="#fff" strokeWidth="1.5" />
          <text x={bx + 9} y={by - 6} fontSize="10" fill="#f5d27a">{t('Beach', 'किनार')}</text>
        </g>

        {/* The pull: a faint line from the Moon to the Earth */}
        <line x1={E} y1={E} x2={mx} y2={my} stroke="#cfd3dc" strokeOpacity="0.18" strokeDasharray="2 4" />

        {/* The Moon: cratered, lit from the left */}
        <g style={{ cursor: 'grab' }}>
          <circle cx={mx} cy={my} r="26" fill="transparent" />
          <circle cx={mx} cy={my} r="20" fill="#cfd3dc" opacity="0.15" filter={`url(#${uid}-glow)`} />
          <circle cx={mx} cy={my} r="15" fill={`url(#${uid}-moon)`} />
          <g transform={`translate(${mx} ${my})`} fill="#7d7e88" opacity="0.55">
            {CRATERS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
          </g>
          <circle cx={mx} cy={my} r="15" fill={`url(#${uid}-night)`} />
        </g>

        <g fill="#fff" fillOpacity="0.75" fontSize="11">
          <text x="388" y="24" textAnchor="end">{t('Drag the Moon around', 'चन्द्रमालाई घुमाउनुहोस्')}</text>
        </g>
        <text x="200" y="388" textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="9">
          {t('Sizes, distance and bulge greatly exaggerated', 'आकार, दूरी र पानीको उभार धेरै बढाएर देखाइएको')}
        </text>
      </svg>

      <BeachView level={level} state={state} uid={uid} reduce={!!reduce} />
      </div>

      <div className="mt-3 flex items-center justify-center gap-3">
        <button type="button" onClick={() => setPlaying(p => !p)}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm"
          aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}>
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? t('Pause', 'रोक्नुहोस्') : t('Let the Moon orbit', 'चन्द्रमालाई घुम्न दिनुहोस्')}
        </button>
        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Hand className="h-3.5 w-3.5" /> {t('or drag it', 'वा तान्नुहोस्')}</span>
      </div>
    </div>
  )
}

/** Side view of the beach: the sea rises up the sand at high tide and pulls back at low tide. */
function BeachView({ level, state, uid, reduce }: { level: number; state: string; uid: string; reduce: boolean }) {
  const t = useT()
  // Water line: low tide at y=300, high tide at y=200.
  const HIGH = 200
  const LOW = 300
  const wy = LOW - level * (LOW - HIGH)
  // The sand is a straight slope from (110, 400) up to (400, 160).
  const sandX = (y: number) => 110 + ((400 - y) * 290) / 240
  const shoreX = sandX(wy)

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-hidden rounded-xl" role="img"
      aria-label={t('The beach seen from the side', 'छेउबाट हेर्दा किनार')}>
      <defs>
        <linearGradient id={`${uid}-day`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb6ea" />
          <stop offset="1" stopColor="#e6f3fb" />
        </linearGradient>
        <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f86c9" />
          <stop offset="1" stopColor="#0f3563" />
        </linearGradient>
        <linearGradient id={`${uid}-sand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d9a0" />
          <stop offset="1" stopColor="#d2aa62" />
        </linearGradient>
        <pattern id={`${uid}-waves`} width="48" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5Q12 0 24 5T48 5" fill="none" stroke="#e8f6ff" strokeWidth="2" strokeOpacity="0.85" />
          {!reduce && <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="48 0" dur="2.5s" repeatCount="indefinite" />}
        </pattern>
      </defs>

      <rect width="400" height="400" fill={`url(#${uid}-day)`} />
      <circle cx="64" cy="62" r="20" fill="#ffd36b" />
      <circle cx="64" cy="62" r="30" fill="#ffd36b" opacity="0.25" />
      <g fill="#fff" opacity="0.85">
        <ellipse cx="200" cy="70" rx="34" ry="10" /><ellipse cx="226" cy="62" rx="22" ry="10" />
        <ellipse cx="320" cy="104" rx="26" ry="8" />
      </g>
      <text x="388" y="28" textAnchor="end" fontSize="12" fontWeight="600" fill="#0f3563">{t('At the beach', 'किनारमा')}</text>

      {/* The sea, up to the current water line */}
      <rect x="0" y={wy} width="400" height={400 - wy} fill={`url(#${uid}-sea)`} />
      <rect x="0" y={wy - 5} width="400" height="10" fill={`url(#${uid}-waves)`} />

      {/* The beach, the wet band the sea has left, and foam at the water's edge */}
      <polygon points="110,400 400,160 400,400" fill={`url(#${uid}-sand)`} />
      {wy > HIGH + 2 && (
        <polygon points={`${sandX(HIGH)},${HIGH} ${shoreX},${wy} ${shoreX},${wy + 6} ${sandX(HIGH)},${HIGH + 6}`} fill="#a9824a" opacity="0.3" />
      )}
      <line x1={shoreX - 10} y1={wy} x2={shoreX + 4} y2={wy} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />

      {/* A tide post with the high and low marks */}
      <rect x="222" y="176" width="6" height="140" fill="#6b4a2a" />
      <line x1="228" y1={HIGH} x2="240" y2={HIGH} stroke="#6b4a2a" strokeWidth="2" />
      <line x1="228" y1={LOW} x2="240" y2={LOW} stroke="#6b4a2a" strokeWidth="2" />
      <text x="216" y={HIGH + 4} textAnchor="end" fontSize="11" fontWeight="700" fill={wy < HIGH + 8 ? '#e8f6ff' : '#0f3563'}>{t('high', 'ज्वार')}</text>
      <text x="216" y={LOW + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="#e8f6ff">{t('low', 'भाटा')}</text>

      {/* A palm on the dry sand */}
      <path d="M368 188Q362 150 372 118" stroke="#7a5a32" strokeWidth="5" fill="none" />
      <path d="M372 118Q350 106 334 120M372 118Q394 102 400 114M372 118Q364 96 350 92M372 118Q384 94 398 92" stroke="#3f8a3a" strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* A small boat bobbing on the water */}
      <g transform={`translate(80 ${wy - 9})`}>
        <g>
          {!reduce && <animateTransform attributeName="transform" type="rotate" values="-4 0 9;4 0 9;-4 0 9" dur="2.4s" repeatCount="indefinite" />}
          <path d="M-26 0H26L16 13H-16Z" fill="#8b1e1e" />
          <path d="M0 0V-30L20 -3Z" fill="#fff" />
          <line x1="0" y1="0" x2="0" y2="-30" stroke="#333" strokeWidth="1.5" />
        </g>
      </g>

      <rect x="16" y="356" width="170" height="28" rx="14" fill="#000" fillOpacity="0.4" />
      <text x="101" y="375" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{state}</text>
    </svg>
  )
}
