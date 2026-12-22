import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { SKY } from '@/course/kit/svg'
import { EarthBall, MoonBall, StarField, SunDisc } from './bodies'
import { useTicker } from './anim'
import { digits, useLang, useT } from '@/i18n/language'
import { cn } from '@/lib/utils'

// ─── Geometry of the 3D view: seen from 20° above the plane of the Sun's path ───
const VIEW = (20 * Math.PI) / 180
const NC = { x: 200, y: 180 }
const R_MOON = 112, R_SUN = 172
const SHOW_TILT = (13 * Math.PI) / 180 // the Moon's tilt, drawn steeper than the real 5.1° so it can be seen
const REAL_TILT = (5.14 * Math.PI) / 180
const RAD = Math.PI / 180
const project = (X: number, Y: number, Z: number) => ({ x: NC.x + X, y: NC.y - Y * Math.cos(VIEW) - Z * Math.sin(VIEW), z: Z })
const norm = (a: number) => ((a % 360) + 360) % 360
const unwrap = (a: number, c: number) => ((a - c + 540) % 360) - 180
const ease = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c) }
const mix = (a: number, b: number, k: number) => a + (b - a) * k

/** A point on the Moon's orbit, `u` degrees past Rahu, with Rahu at longitude `node`. */
function moonPoint(node: number, u: number, r = R_MOON) {
  const O = node * RAD, U = u * RAD
  const X = r * (Math.cos(O) * Math.cos(U) - Math.sin(O) * Math.sin(U) * Math.cos(SHOW_TILT))
  const Z = r * (Math.sin(O) * Math.cos(U) + Math.cos(O) * Math.sin(U) * Math.cos(SHOW_TILT))
  const Y = r * Math.sin(U) * Math.sin(SHOW_TILT)
  return { ...project(X, Y, Z), ground: project(X, 0, Z), Y }
}
const onEcliptic = (lon: number, r: number) => project(r * Math.cos(lon * RAD), 0, r * Math.sin(lon * RAD))
/** The Moon's real height above the ecliptic (degrees), `u` degrees past Rahu. */
const moonLat = (u: number) => Math.asin(Math.sin(u * RAD) * Math.sin(REAL_TILT)) / RAD

// A fixed scatter of stars in longitude/latitude for the sky view.
const SKY_STARS = Array.from({ length: 1400 }, (_, i) => {
  const h = (k: number) => { const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v) }
  const m = h(3.7)
  return { lon: h(12.9898) * 360, lat: (h(78.233) - 0.5) * 50, r: m > 0.97 ? 1.6 : m > 0.85 ? 1.1 : 0.6, o: 0.3 + h(5.1) * 0.6 }
})

type Bi = { en: string; ne: string }
const STAGES: { len: number; title: Bi; text: Bi }[] = [
  {
    len: 7, title: { en: 'The Sun’s path', ne: 'सूर्यको बाटो' },
    text: {
      en: 'Seen from the Earth, the Sun goes once round the sky in a year. The line it draws among the stars is the ecliptic (kranti vritta), the middle line of the zodiac.',
      ne: 'पृथ्वीबाट हेर्दा सूर्य वर्षमा एक पटक आकाश घुम्छ। ताराहरूबीच यसले कोर्ने रेखा क्रान्तिवृत्त हो, राशिचक्रको बीचको रेखा।',
    },
  },
  {
    len: 7, title: { en: 'The Moon’s path', ne: 'चन्द्रमाको बाटो' },
    text: {
      en: 'The Moon goes round in about 27 days, but its path is tilted about 5° to the Sun’s. For half the month it is north of the ecliptic, for the other half south.',
      ne: 'चन्द्रमा करिब २७ दिनमा घुम्छ, तर यसको बाटो सूर्यको बाटोसँग करिब ५° झुकेको छ। आधा महिना यो क्रान्तिवृत्तभन्दा उत्तर हुन्छ, बाँकी आधा दक्षिण।',
    },
  },
  {
    len: 8, title: { en: 'Where they cross', ne: 'काटिने बिन्दु' },
    text: {
      en: 'Two tilted circles cross at two points. Where the Moon crosses the ecliptic going north is Rahu; where it crosses going south is Ketu. They are always exactly opposite each other.',
      ne: 'दुई झुकेका घेरा दुई ठाउँमा काटिन्छन्। चन्द्रमा उत्तरतिर जाँदा क्रान्तिवृत्त काट्ने बिन्दु राहु हो; दक्षिणतिर जाँदा काट्ने बिन्दु केतु। यी सधैं ठ्याक्कै एकअर्काको उल्टो हुन्छन्।',
    },
  },
  {
    len: 16, title: { en: 'The eclipse', ne: 'ग्रहण' },
    text: {
      en: 'When a new moon falls right at a node, the Moon passes exactly in front of the Sun: a solar eclipse. When a full moon falls at a node, the Moon passes through the Earth’s shadow and turns red: a lunar eclipse.',
      ne: 'औंसी ठ्याक्कै पात बिन्दुमा पर्दा चन्द्रमा सूर्यको ठीक अगाडिबाट जान्छ: सूर्यग्रहण। पूर्णिमा पात बिन्दुमा पर्दा चन्द्रमा पृथ्वीको छायाबाट जान्छ र रातो हुन्छ: चन्द्रग्रहण।',
    },
  },
  {
    len: 23.5, title: { en: 'Why not every month?', ne: 'हरेक महिना किन होइन?' },
    text: {
      en: 'The Moon catches up with the Sun every month at the new moon (aunsi). But its path is tilted, so it usually passes above or below the Sun and nothing happens. Only when a new moon falls near Rahu or Ketu do they line up exactly. Here are five new moons in a row as the Sun moves towards Rahu.',
      ne: 'चन्द्रमाले हरेक महिना औंसीमा सूर्यलाई भेट्छ। तर यसको बाटो झुकेकाले प्रायः सूर्यभन्दा माथि वा तलबाट जान्छ र केही हुँदैन। औंसी राहु वा केतु नजिक परेमा मात्र दुवै ठ्याक्कै मिल्छन्। सूर्य राहुतिर सर्दै गर्दा लगातार पाँच औंसी हेर्नुहोस्।',
    },
  },
]

const NODE0 = 250 // Rahu's longitude in the story
// Step 5: five new moons in a row. Where the Sun is, measured from Rahu, at each one (it moves about 29° a month).
const NEW_MOONS = [-87, -58, -29, 0, 29]
const MONTH_S = 4.5 // seconds for each month

/**
 * The story of Rahu, Ketu and eclipses in five steps, in two views side by side:
 * the Earth, Moon and Sun seen from outside, and the sky as seen from the Earth.
 */
export function NodesScene() {
  const { lang } = useLang()
  const t = useT()
  const reduce = useReducedMotion()
  const [stage, setStage] = useState(0)
  const [st, setSt] = useState(0)
  const [playing, setPlaying] = useState(!reduce)

  useTicker(playing && !reduce, dt => {
    if (st + dt <= STAGES[stage].len) { setSt(st + dt); return }
    if (stage < 4) { setStage(stage + 1); setSt(0) } else setPlaying(false)
  })
  const goTo = (i: number) => {
    setStage(i); setSt(0); setPlaying(!reduce)
  }

  // With reduced motion, show the end of each step instead of animating it.
  const time = reduce ? (stage === 3 ? 6 : stage === 4 ? 22 : 30) : st

  // ── What is where, at this moment of the story.
  const node = NODE0
  let sunLon = 10, u = 0
  let sunTrace = 360, moonFrom = 0, moonTrace = 360
  let showMoon = true
  const showNodes = stage >= 2
  let eclipse: null | 'solar' | 'lunar' = null, align = 0
  let povU = 0 // the Moon's place for the sky view, degrees past Rahu
  let month = 0, monthProg = 0
  if (stage === 0) {
    sunTrace = Math.min(360, time * 60); sunLon = 10 + sunTrace; showMoon = false; moonTrace = 0
  } else if (stage === 1) {
    moonFrom = -160; moonTrace = Math.min(360, time * 60); u = moonFrom + moonTrace; sunLon = 10 + time * 3
  } else if (stage === 2) {
    u = -40 + time * 10; sunLon = 31 + time * 2
  } else if (stage === 3) {
    const solar = time < 8
    eclipse = solar ? 'solar' : 'lunar'
    align = ease((solar ? time : time - 8) / 5)
    u = -70 * (1 - align); povU = -5 * (1 - align)
    sunLon = solar ? NODE0 : NODE0 + 180
  } else {
    month = Math.min(NEW_MOONS.length - 1, Math.floor(time / MONTH_S))
    monthProg = ease((time - month * MONTH_S) / 3.5)
    const off = NEW_MOONS[month]
    sunLon = NODE0 + off
    u = off - 150 * (1 - monthProg) // the Moon comes round to meet the Sun
    povU = u
    if (off === 0) { eclipse = 'solar'; align = monthProg }
  }
  // In the zoomed sky the Moon crosses slowly, passing Rahu in the middle of the step.
  if (stage < 2) povU = u
  if (stage === 2) povU = -12 + time * 3
  const moonLon = norm(node + u)
  const povMoonLon = norm(node + povU), povMoonLatDeg = moonLat(povU)

  // ── Left: the view from outside.
  const sunP = onEcliptic(sunLon, R_SUN)
  const moon = moonPoint(node, u)
  const rahu = onEcliptic(node, R_MOON), ketu = onEcliptic(node + 180, R_MOON)
  const camL = (s: number) => (s === 2 ? { k: 2.3, x: onEcliptic(NODE0, R_MOON).x, y: onEcliptic(NODE0, R_MOON).y } : { k: 1, x: NC.x, y: NC.y })
  const blend = stage === 0 ? 1 : ease(time / 1.4)
  const fromL = camL(stage - 1), toL = camL(stage)
  const kL = mix(fromL.k, toL.k, blend), fxL = mix(fromL.x, toL.x, blend), fyL = mix(fromL.y, toL.y, blend)
  const lightTo = (x: number, y: number) => (Math.atan2(-(sunP.y - y), sunP.x - x) * 180) / Math.PI

  const eclSegs = Array.from({ length: Math.ceil(sunTrace / 4) }, (_, k) => {
    const a = 10 + k * 4, b = Math.min(10 + sunTrace, a + 4)
    return [onEcliptic(a, R_SUN), onEcliptic(b, R_SUN)]
  })
  const moonSegs = Array.from({ length: Math.ceil(moonTrace / 4) }, (_, k) => {
    const a = moonFrom + k * 4, b = Math.min(moonFrom + moonTrace, a + 4)
    return [moonPoint(node, a), moonPoint(node, b)]
  })
  const drawSegs = (front: boolean) => (
    <>
      {eclSegs.filter(([p, q]) => (p.z + q.z < 0) === front).map(([p, q], k) => (
        <line key={'e' + k} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#f5b83d" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
      ))}
      {moonSegs.filter(([p, q]) => (p.z + q.z < 0) === front).map(([p, q], k) => (
        <line key={'m' + k} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#d6dae4" strokeWidth="2" strokeLinecap="round"
          strokeOpacity={p.Y >= 0 ? 0.9 : 0.4} strokeDasharray={p.Y >= 0 ? undefined : '4 4'} />
      ))}
    </>
  )

  // Step 5: how far the Moon passes from the Sun at each new moon (degrees; + is north).
  const missBy = (j: number) => moonLat(NEW_MOONS[j])
  const doneMonths = NEW_MOONS.map((_, j) => j).filter(j => j < month || (j === month && monthProg >= 1))
  // A bright line when the three stand in a row.
  const lineUp = eclipse && align > 0.85

  const sunEl = <SunDisc cx={sunP.x} cy={sunP.y} r={13} rays={false} />
  const redMoon = eclipse === 'lunar' ? align : 0
  const moonEl = showMoon && (
    <g>
      <line x1={moon.x} y1={moon.y} x2={moon.ground.x} y2={moon.ground.y} stroke={moon.Y >= 0 ? '#9fe0b0' : '#f08d99'} strokeWidth="1.5" strokeDasharray="2 2" />
      <MoonBall cx={moon.x} cy={moon.y} r={8} light={lightTo(moon.x, moon.y)} />
      {redMoon > 0 && <circle cx={moon.x} cy={moon.y} r="8" fill="#b5482d" opacity={0.85 * redMoon} />}
    </g>
  )
  const nodeMark = (p: { x: number; y: number }, id: 'ra' | 'ke') => {
    const hot = (stage >= 2 && id === 'ra')
    return (
      <g key={id}>
        {hot && (
          <circle cx={p.x} cy={p.y} r="14" fill="#ffd36e" opacity="0.25">
            {!reduce && <animate attributeName="r" values="10;18;10" dur="1.4s" repeatCount="indefinite" />}
          </circle>
        )}
        {id === 'ke' ? (
          <g>
            <circle cx={p.x} cy={p.y} r="6" fill="#f4f4f4" />
            <path d={`M${p.x - 4.24} ${p.y - 4.24} A6 6 0 0 0 ${p.x + 4.24} ${p.y + 4.24} Z`} fill="#111" />
          </g>
        ) : <circle cx={p.x} cy={p.y} r="6" fill="#7b4a26" stroke="#c9986a" strokeWidth="1.5" />}
      </g>
    )
  }
  // Shadows at an eclipse: the Moon's shadow on the Earth, or the Earth's shadow on the Moon.
  const shadow = (() => {
    if (!eclipse || align < 0.85) return null
    const o = (align - 0.85) / 0.15
    if (eclipse === 'solar') {
      const dx = NC.x - moon.x, dy = NC.y - moon.y, l = Math.hypot(dx, dy), px = -dy / l, py = dx / l
      return <polygon points={`${moon.x + px * 8},${moon.y + py * 8} ${moon.x - px * 8},${moon.y - py * 8} ${NC.x - dx / l * 14},${NC.y - dy / l * 14}`} fill="#000" opacity={0.55 * o} />
    }
    const dx = moon.x - NC.x, dy = moon.y - NC.y, l = Math.hypot(dx, dy), px = -dy / l, py = dx / l
    return <polygon points={`${NC.x + px * 20},${NC.y + py * 20} ${NC.x - px * 20},${NC.y - py * 20} ${moon.x + dx / l * 30},${moon.y + dy / l * 30}`} fill="#000" opacity={0.5 * o} />
  })()

  // ── Right: the sky seen from the Earth. East (increasing longitude) is to the left.
  type Cam = { c: number; w: number; vex: number; lat: number }
  const camP = (s: number): Cam => {
    if (s <= 1) return { c: 160, w: 360, vex: 6, lat: 0 }
    if (s === 2) return { c: NODE0, w: 24, vex: 1, lat: 0 }
    if (s === 3) return { c: NODE0, w: 5, vex: 1, lat: -0.15 }
    return { c: sunLon, w: 16, vex: 1, lat: -1 }
  }
  const fromP = camP(stage - 1), toP = camP(stage)
  const cam: Cam = {
    c: norm(fromP.c + unwrap(toP.c, fromP.c) * blend),
    w: Math.exp(mix(Math.log(fromP.w), Math.log(toP.w), blend)),
    vex: mix(fromP.vex, toP.vex, blend),
    lat: mix(fromP.lat, toP.lat, blend),
  }
  const K = 400 / cam.w
  const skyXY = (lon: number, lat: number) => ({ x: 200 - unwrap(lon, cam.c) * K, y: 180 - (lat - cam.lat) * K * cam.vex })
  const curve = (from: number, to: number, latOf: (lon: number) => number) => {
    const step = Math.max(0.02, cam.w / 160)
    let d = '', lastX: number | null = null
    for (let lon = from; lon <= to + 1e-6; lon += step) {
      const p = skyXY(lon, latOf(lon))
      const jump = lastX != null && Math.abs(p.x - lastX) > 200
      d += `${d && !jump ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)} `
      lastX = p.x
    }
    return d
  }
  const winA = cam.c - cam.w / 2 - 2, winB = cam.c + cam.w / 2 + 2
  const eclPath = stage === 0 ? curve(10, 10 + sunTrace, () => 0) : curve(winA, winB, () => 0)
  const moonPathD = stage === 0 || stage === 4 ? '' : stage === 1
    ? curve(node + moonFrom, node + moonFrom + moonTrace, lon => moonLat(lon - node))
    : curve(winA, winB, lon => moonLat(lon - node))
  const sunSky = skyXY(sunLon, 0)
  const zoomed = stage >= 2
  const moonSky = skyXY(zoomed ? povMoonLon : moonLon, zoomed ? povMoonLatDeg : moonLat(u))
  const sunR = Math.max(7, 0.267 * K), moonR = Math.max(7, 0.275 * K)
  // Solar eclipse in the sky: how much of the Sun is covered, and how dark it gets.
  const cover = eclipse === 'solar' ? Math.max(0, 1 - Math.hypot(moonSky.x - sunSky.x, moonSky.y - sunSky.y) / (sunR + moonR)) : 0
  const dark = ease((cover - 0.6) / 0.4)
  // Lunar eclipse: the Earth's shadow sits opposite the Sun.
  const shadowC = skyXY(norm(sunLon + 180), 0)
  const inUmbra = eclipse === 'lunar' ? ease((0.7 + 0.27 - Math.hypot(unwrap(povMoonLon, sunLon + 180), povMoonLatDeg)) / 0.54) : 0
  const newMoonish = Math.abs(unwrap(moonLon, sunLon)) < 25 || eclipse === 'solar'
  const rahuSky = skyXY(node, 0), ketuSky = skyXY(node + 180, 0)
  const onScreen = (p: { x: number; y: number }) => p.x > -30 && p.x < 430

  const povNote = (() => {
    if (stage === 3 && eclipse === 'solar') return cover > 0.95 ? t('Total solar eclipse: the Moon covers the Sun', 'पूर्ण सूर्यग्रहण: चन्द्रमाले सूर्य ढाक्यो') : t('New moon at Rahu: the Moon moves onto the Sun', 'राहुमा औंसी: चन्द्रमा सूर्यतिर सर्दै')
    if (stage === 3) return inUmbra > 0.9 ? t('Total lunar eclipse: the Moon turns red in the Earth’s shadow', 'पूर्ण चन्द्रग्रहण: पृथ्वीको छायामा चन्द्रमा रातो') : t('Full moon at Rahu: the Moon moves into the Earth’s shadow', 'राहुमा पूर्णिमा: चन्द्रमा पृथ्वीको छायातिर')
    if (stage === 2) return t('The real angle: about 5°', 'वास्तविक कोण: करिब ५°')
    if (stage <= 1) return t(`whole sky, heights drawn ${6}× taller`, `पूरै आकाश, उचाइ ${digits(6, lang)} गुणा बढाइएको`)
    if (monthProg < 1) return t('New moon: the Moon comes round to the Sun…', 'औंसी: चन्द्रमा सूर्यतिर आउँदै…')
    const b = missBy(month)
    return Math.abs(b) < 1.5 ? t('This time they line up: solar eclipse!', 'यस पटक मिले: सूर्यग्रहण!')
      : t(`Missed: the Moon passes ${Math.abs(b).toFixed(1)}° ${b > 0 ? 'above' : 'below'} the Sun`, `छुट्यो: चन्द्रमा सूर्यभन्दा ${digits(Math.abs(b).toFixed(1), lang)}° ${b > 0 ? 'माथि' : 'तल'}बाट गयो`)
  })()


  return (
    <div>
      {/* the five steps */}
      <div className="mb-3 grid grid-cols-5 gap-1.5">
        {STAGES.map((s, i) => (
          <button key={i} onClick={() => goTo(i)} aria-pressed={stage === i}
            className={cn('relative overflow-hidden rounded-lg border px-1.5 py-1.5 text-left text-[11px] leading-tight sm:text-xs',
              stage === i ? 'border-primary bg-primary/10 text-primary' : i < stage ? 'border-border text-foreground' : 'border-border text-muted-foreground')}>
            <span className="font-semibold">{digits(i + 1, lang)}.</span> {s.title[lang]}
            {stage === i && i < 4 && <span className="absolute bottom-0 left-0 h-0.5 bg-primary" style={{ width: `${Math.min(100, (st / s.len) * 100)}%` }} />}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* Left: from outside */}
        <svg viewBox="0 0 400 360" className="w-full rounded-xl" role="img"
          aria-label={t('Rahu and Ketu, where the Moon’s path crosses the Sun’s', 'राहु र केतु: चन्द्रमाको बाटोले सूर्यको बाटो काट्ने बिन्दु')}>
          <defs><clipPath id="nd-l"><rect width="400" height="360" rx="12" /></clipPath></defs>
          <g clipPath="url(#nd-l)">
            <rect width="400" height="360" fill={SKY} />
            <StarField h={360} n={70} seed={9} />
            <g transform={`translate(${NC.x} ${NC.y}) scale(${kL}) translate(${-fxL} ${-fyL})`}>
              {sunTrace >= 360 && (
                <>
                  <ellipse cx={NC.x} cy={NC.y} rx={R_SUN} ry={R_SUN * Math.sin(VIEW)} fill="#f5b83d" fillOpacity="0.05" />
                  <ellipse cx={NC.x} cy={NC.y} rx={R_MOON} ry={R_MOON * Math.sin(VIEW)} fill="none" stroke="#f5b83d"
                    strokeOpacity={stage >= 2 ? 0.75 : 0.3} strokeWidth={stage >= 2 ? 1.4 : 1} strokeDasharray={stage >= 2 ? undefined : '3 4'} />
                </>
              )}
              {showNodes && <line x1={rahu.x} y1={rahu.y} x2={ketu.x} y2={ketu.y} stroke="#fff" strokeOpacity="0.35" strokeDasharray="5 4" />}
              {sunP.z >= 0 && sunEl}
              {drawSegs(false)}
              {moon.z >= 0 && moonEl}
              {showNodes && [rahu.z >= 0 && nodeMark(rahu, 'ra'), ketu.z >= 0 && nodeMark(ketu, 'ke')]}
              {eclipse === 'lunar' && shadow}
              {stage === 4 && NEW_MOONS.slice(0, month).map((off, j) => {
                const p = onEcliptic(NODE0 + off, R_SUN)
                return (
                  <g key={j}>
                    <circle cx={p.x} cy={p.y} r="5" fill="#f5b83d" opacity="0.35" />
                    <text x={p.x} y={p.y - 8} textAnchor="middle" fill="#f5b83d" fillOpacity="0.8" fontSize="9">{digits(j + 1, lang)}</text>
                  </g>
                )
              })}
              {stage === 4 && <line x1={NC.x} y1={NC.y} x2={sunP.x} y2={sunP.y} stroke="#f5b83d" strokeOpacity="0.35" strokeDasharray="3 4" />}
              <EarthBall cx={NC.x} cy={NC.y} r={20} light={lightTo(NC.x, NC.y)} spinSeconds={2} />
              {eclipse === 'solar' && shadow}
              {drawSegs(true)}
              {showNodes && [rahu.z < 0 && nodeMark(rahu, 'ra'), ketu.z < 0 && nodeMark(ketu, 'ke')]}
              {moon.z < 0 && moonEl}
              {sunP.z < 0 && sunEl}
              {lineUp && (
                <polyline points={eclipse === 'solar' ? `${sunP.x},${sunP.y} ${moon.x},${moon.y} ${NC.x},${NC.y}` : `${sunP.x},${sunP.y} ${NC.x},${NC.y} ${moon.x},${moon.y}`}
                  fill="none" stroke="#ffd36e" strokeWidth={1.5 / kL} strokeOpacity={(align - 0.85) / 0.15} />
              )}
              {showNodes && ([[rahu, 'ra'], [ketu, 'ke']] as const).map(([p, id]) => (
                <text key={id} x={p.x} y={p.y + 20} textAnchor="middle" fill="#fff" fontSize={12 / Math.sqrt(kL)} fontWeight="700"
                  stroke={SKY} strokeWidth="3" paintOrder="stroke">{id === 'ra' ? t('Rahu', 'राहु') : t('Ketu', 'केतु')}</text>
              ))}
              {stage === 2 && (() => {
                const n = moonPoint(NODE0, 22), e = onEcliptic(NODE0 - 16, R_MOON)
                return (
                  <g opacity={ease((time - 1.4) / 1)}>
                    <text x={n.x} y={n.y - 7} textAnchor="middle" fill="#9fe0b0" fontSize="6.5" stroke={SKY} strokeWidth="2" paintOrder="stroke">{t('Moon’s path, going north ↑', 'चन्द्रमाको बाटो, उत्तरतिर ↑')}</text>
                    <text x={e.x} y={e.y + 10} textAnchor="middle" fill="#f5b83d" fontSize="6.5" stroke={SKY} strokeWidth="2" paintOrder="stroke">{t('the Sun’s path (its plane)', 'सूर्यको बाटो (यसको समतल)')}</text>
                  </g>
                )
              })()}
            </g>
            <rect x="6" y="6" width="232" height={stage >= 1 ? 62 : 36} rx="8" fill={SKY} fillOpacity="0.75" />
            <text x="12" y="20" fill="#fff" fillOpacity="0.85" fontSize="11" fontWeight="600">{t('From outside', 'बाहिरबाट')}</text>
            <text x="12" y="35" fill="#f5b83d" fontSize="10">— {t('Sun’s path (ecliptic)', 'सूर्यको बाटो (क्रान्तिवृत्त)')}</text>
            {stage >= 1 && <text x="12" y="49" fill="#d6dae4" fontSize="10">— {t('Moon’s path: north half', 'चन्द्रमाको बाटो: उत्तरी आधा')} - - {t('south half', 'दक्षिणी आधा')}</text>}
            {stage >= 1 && <text x="12" y="62" fill="#fff" fillOpacity="0.45" fontSize="9">{t('tilt drawn steeper than the real 5°', 'झुकाव वास्तविक ५° भन्दा ठाडो देखाइएको')}</text>}
            {stage === 4 && (
              <text x="388" y="20" textAnchor="end" fill="#ffd36e" fontSize="11" fontWeight="700">
                {t(`New moon ${month + 1} of ${NEW_MOONS.length}`, `औंसी ${digits(month + 1, lang)} / ${digits(NEW_MOONS.length, lang)}`)}
              </text>
            )}
          </g>
        </svg>

        {/* Right: the sky from the Earth */}
        <svg viewBox="0 0 400 360" className="w-full rounded-xl" role="img" aria-label={t('The same moment in the sky, seen from the Earth', 'त्यही क्षण पृथ्वीबाट देखिने आकाश')}>
          <defs>
            <linearGradient id="nd-night" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#03041a" /><stop offset="0.6" stopColor="#0b1030" /><stop offset="1" stopColor="#1a1d45" />
            </linearGradient>
            <radialGradient id="nd-corona">
              <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.45" stopColor="#dfe9ff" stopOpacity="0.55" /><stop offset="1" stopColor="#9fb7ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="nd-shadow">
              <stop offset="0" stopColor="#000" stopOpacity="0.55" /><stop offset="0.56" stopColor="#000" stopOpacity="0.45" /><stop offset="0.6" stopColor="#000" stopOpacity="0.2" /><stop offset="1" stopColor="#000" stopOpacity="0" />
            </radialGradient>
            <clipPath id="nd-r"><rect width="400" height="360" rx="12" /></clipPath>
          </defs>
          <g clipPath="url(#nd-r)">
            <rect width="400" height="360" fill="url(#nd-night)" />
            {SKY_STARS.map((s, i) => {
              const p = skyXY(s.lon, s.lat)
              return p.x > -5 && p.x < 405 && p.y > -5 && p.y < 365 ? <circle key={i} cx={p.x} cy={p.y} r={s.r} fill="#fff" opacity={s.o} /> : null
            })}
            <path d={eclPath} fill="none" stroke="#f5b83d" strokeWidth="2" strokeOpacity="0.8" />
            {moonPathD && <path d={moonPathD} fill="none" stroke="#d6dae4" strokeWidth="1.6" strokeOpacity="0.75" strokeDasharray={stage >= 2 ? undefined : '5 4'} />}
            {showNodes && stage !== 3 && ([[rahuSky, 'ra'], [ketuSky, 'ke']] as const).map(([p, id]) => onScreen(p) && (
              <g key={id}>
                <circle cx={p.x} cy={p.y} r="5" fill={id === 'ra' ? '#7b4a26' : '#f4f4f4'} stroke={id === 'ra' ? '#c9986a' : '#111'} strokeWidth="1.5" />
                <text x={p.x} y={p.y + 20} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" stroke="#03041a" strokeWidth="3" paintOrder="stroke">
                  {id === 'ra' ? t('Rahu', 'राहु') : t('Ketu', 'केतु')}
                </text>
              </g>
            ))}
            {stage === 4 && NEW_MOONS.map((off, j) => {
              if (j > month) return null
              const cur = j === month
              const pts = Array.from({ length: 41 }, (_, k) => {
                const dl = -9 + k * 0.45
                return `${(200 - dl * K).toFixed(1)},${(180 - (moonLat(off + dl) - cam.lat) * K).toFixed(1)}`
              }).join(' ')
              const y0 = 180 - (missBy(j) - cam.lat) * K
              const shown = !cur || monthProg >= 1
              const hit = Math.abs(missBy(j)) < 1.5
              return (
                <g key={j} opacity={cur ? 1 : 0.55}>
                  <polyline points={pts} fill="none" stroke="#d6dae4" strokeWidth={cur ? 1.6 : 1.1} strokeDasharray={cur ? undefined : '4 4'} />
                  {shown && !hit && (
                    <g>
                      <line x1="200" x2="200" y1={180 - (0 - cam.lat) * K} y2={y0} stroke="#ffd36e" strokeOpacity="0.5" strokeDasharray="2 3" />
                      <circle cx="200" cy={y0} r="2.5" fill="#d6dae4" />
                      <text x={208 + (cur ? moonR : 0)} y={y0 + 4} fill="#fff" fontSize="10" stroke="#03041a" strokeWidth="3" paintOrder="stroke">
                        {t(`${j + 1}: ${Math.abs(missBy(j)).toFixed(1)}° ${missBy(j) > 0 ? 'above' : 'below'}`, `${digits(j + 1, lang)}: ${digits(Math.abs(missBy(j)).toFixed(1), lang)}° ${missBy(j) > 0 ? 'माथि' : 'तल'}`)}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}
            {eclipse === 'lunar' && <circle cx={shadowC.x} cy={shadowC.y} r={1.25 * K} fill="url(#nd-shadow)" />}
            {eclipse === 'lunar' && <circle cx={shadowC.x} cy={shadowC.y} r={0.7 * K} fill="none" stroke="#fff" strokeOpacity="0.2" strokeDasharray="3 4" />}
            {dark > 0 && <rect width="400" height="360" fill="#000" opacity={0.7 * dark} />}
            {onScreen(sunSky) && eclipse !== 'lunar' && (
              <g>
                {dark > 0 && <circle cx={sunSky.x} cy={sunSky.y} r={sunR * 3.2} fill="url(#nd-corona)" opacity={dark} />}
                <SunDisc cx={sunSky.x} cy={sunSky.y} r={sunR} rays={false} />
              </g>
            )}
            {showMoon && onScreen(moonSky) && (
              newMoonish && eclipse !== 'lunar'
                ? <circle cx={moonSky.x} cy={moonSky.y} r={moonR} fill="#0c0d16" stroke="#2a2c40" strokeWidth="0.8" />
                : (
                  <g>
                    <circle cx={moonSky.x} cy={moonSky.y} r={moonR * 2.2} fill="#e8ecf5" opacity="0.12" />
                    <MoonBall cx={moonSky.x} cy={moonSky.y} r={moonR} light={sunSky.x > moonSky.x ? 0 : 180} />
                    {inUmbra > 0 && <circle cx={moonSky.x} cy={moonSky.y} r={moonR} fill="#a33a20" opacity={0.85 * inUmbra} />}
                  </g>
                )
            )}
            {eclipse === 'lunar' && (
              <text x={shadowC.x} y={shadowC.y - 0.7 * K - 6} textAnchor="middle" fill="#fff" fillOpacity="0.6" fontSize="10">{t('the Earth’s shadow', 'पृथ्वीको छाया')}</text>
            )}
            <text x="12" y="20" fill="#fff" fillOpacity="0.85" fontSize="11" fontWeight="600">{t('From the Earth: the night sky', 'पृथ्वीबाट: रातको आकाश')}</text>
            <text x="12" y="35" fill="#fff" fillOpacity="0.5" fontSize="9.5">{t('← east', '← पूर्व')}</text>
            <text x="388" y="35" textAnchor="end" fill="#fff" fillOpacity="0.5" fontSize="9.5">{t('west →', 'पश्चिम →')}</text>
            <text x="200" y="345" textAnchor="middle" fill={stage === 3 ? '#ffd36e' : '#fff'} fillOpacity={stage === 3 ? 1 : 0.6} fontSize={stage === 3 ? 12.5 : 10}
              fontWeight={stage === 3 ? 700 : 400} stroke="#03041a" strokeWidth="3" paintOrder="stroke">{povNote}</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? t('Pause', 'रोक्नुहोस्') : t('Play', 'चलाउनुहोस्')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        {stage < 4 && (
          <button type="button" onClick={() => goTo(stage + 1)} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground hover:border-primary/50">
            {t('Next step →', 'अर्को चरण →')}
          </button>
        )}
        {stage === 4 && !playing && st >= STAGES[4].len && (
          <button type="button" onClick={() => goTo(4)} className="rounded-full border border-primary px-3 py-1 text-sm text-primary">
            {t('Watch again', 'फेरि हेर्नुहोस्')}
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={stage + lang} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">{STAGES[stage].title[lang]}{STAGES[stage].title[lang].endsWith('?') ? ' ' : ': '}</span>{STAGES[stage].text[lang]}
        </motion.p>
      </AnimatePresence>

      {stage === 4 && doneMonths.length > 0 && (
        <div className="mx-auto mt-3 grid max-w-2xl gap-1.5 text-xs sm:grid-cols-5">
          {doneMonths.map(j => {
            const b = missBy(j), hit = Math.abs(b) < 1.5
            return (
              <div key={j} className={cn('rounded-lg px-2 py-1.5', hit ? 'bg-amber-100 text-amber-900' : 'bg-secondary/60 text-muted-foreground')}>
                <p className="font-semibold text-foreground">{t(`New moon ${j + 1}`, `औंसी ${digits(j + 1, lang)}`)}</p>
                <p>{hit ? t('Right at Rahu: eclipse!', 'ठ्याक्कै राहुमा: ग्रहण!')
                  : t(`${Math.abs(b).toFixed(1)}° ${b > 0 ? 'above' : 'below'} the Sun: no eclipse`, `सूर्यभन्दा ${digits(Math.abs(b).toFixed(1), lang)}° ${b > 0 ? 'माथि' : 'तल'}: ग्रहण छैन`)}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
