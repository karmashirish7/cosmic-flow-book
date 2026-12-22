import { digits } from '@/i18n/language'

type Lang = 'en' | 'ne'

// ─── The Puranic / Surya Siddhanta time units, in human (solar) years ───────
export const DEVA_YEAR = 360
export const KALI = 432_000
export const DVAPARA = 2 * KALI
export const TRETA = 3 * KALI
export const SATYA = 4 * KALI
export const MAHAYUGA = 10 * KALI // 4,320,000
export const MANVANTARA = 71 * MAHAYUGA // 306,720,000
export const MANU_SANDHI = SATYA // 1,728,000
export const KALPA = 14 * MANVANTARA + 15 * MANU_SANDHI // 4,320,000,000
export const BRAHMA_DAY_NIGHT = 2 * KALPA
export const BRAHMA_YEAR = 360 * BRAHMA_DAY_NIGHT
export const BRAHMA_LIFE = 100 * BRAHMA_YEAR

// ─── Science ────────────────────────────────────────────────────────────────
export const PRECESSION = 25_772
export const UNIVERSE = 13.787e9
export const EARTH_AGE = 4.54e9

/** The Kali Yuga began in 3102 BCE, so in the year Y CE, 3101 + Y years have passed. */
export const KALI_EPOCH_OFFSET = 3101
export const THIS_YEAR = 2026
export const KALI_ELAPSED = KALI_EPOCH_OFFSET + THIS_YEAR // 5,127

// Where we stand, by the usual (Surya Siddhanta / Puranic) reckoning.
export const DONE_MANVANTARAS = 6 * MANVANTARA
export const DONE_SANDHIS = 7 * MANU_SANDHI
export const DONE_MAHAYUGAS = 27 * MAHAYUGA
export const DONE_THREE_YUGAS = SATYA + TRETA + DVAPARA // 3,888,000
export const KALPA_ELAPSED = DONE_MANVANTARAS + DONE_SANDHIS + DONE_MAHAYUGAS + DONE_THREE_YUGAS + KALI_ELAPSED
export const KALPA_REMAINING = KALPA - KALPA_ELAPSED
export const MANU_ELAPSED = DONE_MAHAYUGAS + DONE_THREE_YUGAS + KALI_ELAPSED
export const MAHAYUGA_ELAPSED = DONE_THREE_YUGAS + KALI_ELAPSED
export const BRAHMA_ELAPSED = 50 * BRAHMA_YEAR + KALPA_ELAPSED

/** A whole number with separators: 1,972,949,127 in English, १,९७,२९,४९,१२७ in Nepali. */
export function fmt(n: number, lang: Lang) {
  const r = Math.round(n)
  return lang === 'ne' ? digits(r.toLocaleString('en-IN'), 'ne') : r.toLocaleString('en-US')
}

/** A number with a few decimals: 71.59, ७१.५९. */
export function dec(n: number, places: number, lang: Lang) {
  const s = n.toLocaleString('en-US', { maximumFractionDigits: places, minimumFractionDigits: 0 })
  return lang === 'ne' ? digits(s, 'ne') : s
}

const keep = (x: number) => String(Number(x.toPrecision(5)))

/** A big number in words: 4.32 billion / ४.३२ अर्ब. */
export function big(n: number, lang: Lang) {
  if (lang === 'ne') {
    const units: [number, string][] = [[1e15, 'पद्म'], [1e13, 'नील'], [1e11, 'खर्ब'], [1e9, 'अर्ब'], [1e7, 'करोड'], [1e5, 'लाख']]
    for (const [v, w] of units) if (n >= v) return `${digits(keep(n / v), 'ne')} ${w}`
    return fmt(n, 'ne')
  }
  const units: [number, string][] = [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']]
  for (const [v, w] of units) if (n >= v) return `${keep(n / v)} ${w}`
  return fmt(n, 'en')
}

/** A year as CE / BCE (astronomical year 0 = 1 BCE). */
export function era(y: number, lang: Lang) {
  const v = Math.round(y)
  const f = (n: number) => (n < 10000 ? digits(n, lang) : fmt(n, lang))
  if (v < 1) return lang === 'ne' ? `ई.पू. ${f(1 - v)}` : `${f(1 - v)} BCE`
  return lang === 'ne' ? `ई. ${f(v)}` : `${f(v)} CE`
}

/** A ratio such as ×16.76, or 1/16.8 when it is under one. */
export function ratio(r: number, lang: Lang) {
  const s = r >= 1
    ? '×' + (r >= 1000 ? fmt(r, 'en') : r.toLocaleString('en-US', { maximumFractionDigits: 2 }))
    : '1/' + (1 / r >= 1000 ? fmt(1 / r, 'en') : (1 / r).toLocaleString('en-US', { maximumFractionDigits: 1 }))
  return lang === 'ne' ? digits(s, 'ne') : s
}

/** Degrees as 13°20′. */
export function dms(deg: number, lang: Lang) {
  const sign = deg < 0 ? '−' : ''
  const a = Math.abs(deg)
  let d = Math.floor(a)
  let m = Math.round((a - d) * 60)
  if (m === 60) { d += 1; m = 0 }
  const s = `${sign}${d}°${String(m).padStart(2, '0')}′`
  return lang === 'ne' ? digits(s, 'ne') : s
}
