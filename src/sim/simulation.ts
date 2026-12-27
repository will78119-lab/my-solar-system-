import type { PlanetId } from '../data/solarSystem';

/**
 * Simulation clock shared between the UI and the 3D scene.
 * A single mutable object lives in a ref in App; the scene advances `ms`
 * every frame and every body derives its position from it, so pausing,
 * changing speed, or jumping to a date stays consistent everywhere.
 */
export interface SimClock {
  /** Current simulation instant, milliseconds since the Unix epoch. */
  ms: number;
  /** Simulation days advanced per real second. */
  speedDaysPerSec: number;
  playing: boolean;
}

export type SpeedId =
  | 'realtime'
  | 'tenMinutes'
  | 'hour'
  | 'sixHours'
  | 'day'
  | 'month'
  | 'year';

export const SPEED_PRESETS: { id: SpeedId; daysPerSec: number }[] = [
  { id: 'realtime', daysPerSec: 1 / 86_400 },
  { id: 'tenMinutes', daysPerSec: 10 / 1_440 },
  { id: 'hour', daysPerSec: 1 / 24 },
  { id: 'sixHours', daysPerSec: 6 / 24 },
  { id: 'day', daysPerSec: 1 },
  { id: 'month', daysPerSec: 30.44 },
  { id: 'year', daysPerSec: 365.25 },
];

/**
 * Gentle default: 6 simulation hours per real second. The previous
 * 1 day/sec default made planets visibly blur (Earth spun once a second).
 */
export const DEFAULT_SPEED: SpeedId = 'sixHours';

export function speedDaysPerSec(id: SpeedId): number {
  return SPEED_PRESETS.find((preset) => preset.id === id)?.daysPerSec ?? 1;
}

const DAY_MS = 86_400_000;
/** J2000.0 epoch: 2000-01-01 12:00 TT (close enough to UTC for this view). */
const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const TWO_PI = Math.PI * 2;
const DEG = Math.PI / 180;

export function daysSinceJ2000(ms: number): number {
  return (ms - J2000_MS) / DAY_MS;
}

/**
 * Approximate Keplerian elements at J2000 (JPL mean elements):
 * mean longitude L and longitude of perihelion ϖ, in degrees.
 * Positions derived from these are approximate — good for education,
 * not for navigation.
 */
const ORBIT_ELEMENTS: Record<
  PlanetId,
  { meanLongitudeDeg: number; perihelionDeg: number }
> = {
  mercury: { meanLongitudeDeg: 252.251, perihelionDeg: 77.456 },
  venus: { meanLongitudeDeg: 181.98, perihelionDeg: 131.564 },
  earth: { meanLongitudeDeg: 100.464, perihelionDeg: 102.937 },
  mars: { meanLongitudeDeg: 355.447, perihelionDeg: 336.06 },
  jupiter: { meanLongitudeDeg: 34.396, perihelionDeg: 14.728 },
  saturn: { meanLongitudeDeg: 49.954, perihelionDeg: 92.599 },
  uranus: { meanLongitudeDeg: 313.238, perihelionDeg: 170.964 },
  neptune: { meanLongitudeDeg: 304.88, perihelionDeg: 44.964 },
};

export function perihelionRad(id: PlanetId): number {
  return ORBIT_ELEMENTS[id].perihelionDeg * DEG;
}

/** Mean anomaly (radians, normalized to [-π, π]) for a date. */
export function meanAnomalyAt(id: PlanetId, periodDays: number, ms: number): number {
  const elements = ORBIT_ELEMENTS[id];
  const meanAnomalyJ2000 = (elements.meanLongitudeDeg - elements.perihelionDeg) * DEG;
  const angle = meanAnomalyJ2000 + (TWO_PI * daysSinceJ2000(ms)) / periodDays;
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

/**
 * Deterministic spin angle from the simulation date, so rotation also
 * pauses and jumps with the clock. Negative rotationHours (Venus, Uranus)
 * spin the other way.
 */
export function spinAngleAt(rotationHours: number, ms: number): number {
  const rotations = (daysSinceJ2000(ms) * 24) / rotationHours;
  return (rotations - Math.floor(rotations)) * TWO_PI;
}

/** Deterministic moon orbit angle from the simulation date. */
export function moonAngleAt(phaseDeg: number, periodDays: number, retrograde: boolean, ms: number): number {
  const direction = retrograde ? -1 : 1;
  const revolutions = daysSinceJ2000(ms) / Math.max(0.05, periodDays);
  const fraction = revolutions - Math.floor(revolutions);
  return phaseDeg * DEG + direction * fraction * TWO_PI;
}

/**
 * Visual-motion dampening.
 *
 * Orbital positions stay fully date-driven and correct for the displayed
 * simulation date. Self-rotation, cloud drift, moon orbits, and the
 * asteroid belt, however, would blur into a strobe at high time speeds
 * (at 1 day/sec Earth would spin once per real second), so their *visual*
 * rate is soft-capped: slow motion passes through almost unchanged, fast
 * motion eases toward one revolution per MIN_VISUAL_PERIOD_SEC real
 * seconds. Direction (including retrograde Venus/Uranus and retrograde
 * moons) is preserved. Components accumulate these rates frame by frame
 * while the clock is playing, seeded from the date-derived angle above.
 */
const MIN_VISUAL_PERIOD_SEC = 12;

function dampenedRate(trueRadPerSec: number): number {
  const cap = TWO_PI / MIN_VISUAL_PERIOD_SEC;
  return cap * Math.tanh(trueRadPerSec / cap);
}

/** Visually dampened self-rotation rate (rad per real second). */
export function visualSpinRate(rotationHours: number, clock: SimClock): number {
  if (!clock.playing) return 0;
  const trueRate = (TWO_PI * clock.speedDaysPerSec * 24) / rotationHours;
  return dampenedRate(trueRate);
}

/** Visually dampened moon-orbit rate (rad per real second). */
export function visualMoonRate(
  periodDays: number,
  retrograde: boolean,
  clock: SimClock,
): number {
  if (!clock.playing) return 0;
  const direction = retrograde ? -1 : 1;
  const trueRate =
    (direction * TWO_PI * clock.speedDaysPerSec) / Math.max(0.05, periodDays);
  return dampenedRate(trueRate);
}

/** Visually dampened group-rotation rate for a period given in days. */
export function visualPeriodRate(periodDays: number, clock: SimClock): number {
  if (!clock.playing) return 0;
  return dampenedRate((TWO_PI * clock.speedDaysPerSec) / periodDays);
}

/**
 * Earth-orbit view rate for a satellite whose real period is `periodDays`.
 * Tied to the simulation speed (pause and speed presets work), but soft-
 * capped so craft stay calm and readable: at the 6-hours/sec default the
 * ISS (93 min) would otherwise circle Earth four times a second. The cap
 * period grows with the real period, so relative speeds stay visible —
 * ISS fastest, then Earth-observation, GPS, and GEO slowest.
 */
export function visualOrbitRate(periodDays: number, clock: SimClock): number {
  if (!clock.playing) return 0;
  const capPeriodSec = 50 * Math.sqrt(Math.max(0.02, periodDays) / 0.0646);
  const cap = TWO_PI / capPeriodSec;
  const trueRate = (TWO_PI * clock.speedDaysPerSec) / Math.max(0.02, periodDays);
  return cap * Math.tanh(trueRate / cap);
}

/** Parse a YYYY-MM-DD date-picker value into local noon of that day. */
export function dateInputToMs(value: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date.getTime();
}

/** Format a simulation instant as a YYYY-MM-DD date-picker value (local). */
export function msToDateInput(ms: number): string {
  const date = new Date(ms);
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
