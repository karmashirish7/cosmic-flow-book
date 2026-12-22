import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { SKY, Stars, polar } from '@/course/kit/svg'
import { useT } from '@/i18n/language'

/**
 * Interactive: drag the Moon around the Earth. The oceans bulge towards it (and on the
 * far side), so a beach on Earth goes through high and low tide twice as the Moon passes.
 */
export function MoonTides() {
  const t = useT()
  const [angle, setAngle] = useState(30)
  const [playing, setPlaying] = useState(false)
  const svg = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setAngle(a => (a + 1) % 360), 30)
    return () => clearInterval(id)
  }, [playing])

  const fromPointer = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 400 - 200
    const y = ((e.clientY - r.top) / r.height) * 400 - 200
    setAngle(((Math.atan2(-y, x) * 180) / Math.PI + 360) % 360)
  }

  const [mx, my] = polar(200, 200, 160, angle)
  // The beach sits at the top of the Earth (90°). Water is highest when the Moon is
  // straight above or straight below it.
  const level = Math.abs(Math.cos(((angle - 90) * Math.PI) / 180)) // 0 = low, 1 = high
  const state = level > 0.8 ? t('High tide', 'ज्वार (पानी माथि)') : level < 0.3 ? t('Low tide', 'भाटा (पानी तल)') : t('Between tides', 'ज्वार र भाटाको बीच')
  const [bx, by] = polar(200, 200, 52, 90)

  return (
    <div>
      <svg
        ref={svg}
        viewBox="0 0 400 400"
        className="mx-auto w-full max-w-md touch-none select-none rounded-xl"
        role="img"
        aria-label={t('The Moon pulling the oceans', 'चन्द्रमाले समुद्र तानेको')}
        onPointerDown={e => { dragging.current = true; setPlaying(false); (e.target as Element).setPointerCapture?.(e.pointerId); fromPointer(e) }}
        onPointerMove={e => dragging.current && fromPointer(e)}
        onPointerUp={() => { dragging.current = false }}
      >
        <rect width="400" height="400" fill={SKY} />
        <Stars />
        <circle cx="200" cy="200" r="160" fill="none" stroke="#fff" strokeOpacity="0.15" strokeDasharray="4 6" />
        {/* Ocean bulge, stretched along the Earth–Moon line */}
        <ellipse cx="200" cy="200" rx="80" ry="60" fill="#3b82c4" opacity="0.45" transform={`rotate(${-angle} 200 200)`} />
        <circle cx="200" cy="200" r="52" fill="#2f6f45" />
        <circle cx="200" cy="200" r="52" fill="none" stroke="#3b82c4" strokeWidth="3" />
        {/* The beach */}
        <circle cx={bx} cy={by} r="6" fill="#f5d27a" stroke="#fff" strokeWidth="1.5" />
        <line x1="200" y1="200" x2={mx} y2={my} stroke="#fff" strokeOpacity="0.12" />
        <g style={{ cursor: 'grab' }}>
          <circle cx={mx} cy={my} r="22" fill="transparent" />
          <circle cx={mx} cy={my} r="14" fill="#cfd3dc" />
        </g>
        <text x="200" y="30" textAnchor="middle" fill="#fff" fontSize="14">{t('Drag the Moon', 'चन्द्रमालाई तान्नुहोस्')}</text>
        <text x="200" y="372" textAnchor="middle" fill="#f5d27a" fontSize="16" fontWeight="600">{state}</text>
        <text x="200" y="390" textAnchor="middle" fill="#fff" fillOpacity="0.6" fontSize="11">{t('at the yellow beach', 'पहेँलो किनारमा')}</text>
      </svg>

      <div className="mt-4 flex items-center gap-3">
        <button type="button" onClick={() => setPlaying(p => !p)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
          aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}>
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t('Low', 'भाटा')}</span><span>{t('Water level at the beach', 'किनारमा पानीको सतह')}</span><span>{t('High', 'ज्वार')}</span>
          </div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-[#3b82c4] transition-[width] duration-150" style={{ width: `${10 + level * 90}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
