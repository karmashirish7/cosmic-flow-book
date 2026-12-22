// Planet positions from Keplerian orbital elements (JPL "Approximate Positions of the Planets",
// valid 1800–2050). Good to well under a degree, enough to draw retrograde loops as they really look.

export interface Vec3 { x: number; y: number; z: number }

type Elements = { a: number; e: number; I: number; L: number; w: number; O: number }
const ELEMENTS: Record<'earth' | 'mars', { base: Elements; rate: Elements }> = {
  earth: {
    base: { a: 1.00000261, e: 0.01671123, I: -0.00001531, L: 100.46457166, w: 102.93768193, O: 0 },
    rate: { a: 0.00000562, e: -0.00004392, I: -0.01294668, L: 35999.37244981, w: 0.32327364, O: 0 },
  },
  mars: {
    base: { a: 1.52371034, e: 0.0933941, I: 1.84969142, L: -4.55343205, w: -23.94362959, O: 49.55953891 },
    rate: { a: 0.00001847, e: 0.00007882, I: -0.00813131, L: 19140.30268499, w: 0.44441088, O: -0.29257343 },
  },
}

const RAD = Math.PI / 180

/** Heliocentric ecliptic position (AU) of a planet on a Julian day. */
export function helio(planet: 'earth' | 'mars', jd: number): Vec3 {
  const T = (jd - 2451545) / 36525
  const { base, rate } = ELEMENTS[planet]
  const el = (k: keyof Elements) => base[k] + rate[k] * T
  const a = el('a'), e = el('e'), I = el('I') * RAD, L = el('L'), w = el('w'), O = el('O')
  const omega = (w - O) * RAD, Om = O * RAD
  let M = (((L - w) % 360) + 540) % 360 - 180
  M *= RAD
  let E = M + e * Math.sin(M)
  for (let i = 0; i < 6; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E))
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E)
  const co = Math.cos(omega), so = Math.sin(omega), cO = Math.cos(Om), sO = Math.sin(Om), cI = Math.cos(I), sI = Math.sin(I)
  return {
    x: (co * cO - so * sO * cI) * xp + (-so * cO - co * sO * cI) * yp,
    y: (co * sO + so * cO * cI) * xp + (-so * sO + co * cO * cI) * yp,
    z: so * sI * xp + co * sI * yp,
  }
}

/** Lahiri ayanamsha against the J2000 ecliptic frame used above (degrees). */
export const AYANAMSHA_J2000 = 23.86

/** Mars as seen from the Earth: sidereal longitude and latitude in degrees, distance in AU. */
export function marsFromEarth(jd: number) {
  const m = helio('mars', jd), e = helio('earth', jd)
  const x = m.x - e.x, y = m.y - e.y, z = m.z - e.z
  const lon = ((Math.atan2(y, x) / RAD - AYANAMSHA_J2000) % 360 + 360) % 360
  const lat = Math.atan2(z, Math.hypot(x, y)) / RAD
  return { lon, lat, dist: Math.hypot(x, y, z) }
}

/** Julian day of a UTC calendar date. */
export const jdOf = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d) / 86400000 + 2440587.5
export const dateOf = (jd: number) => new Date((jd - 2440587.5) * 86400000)
