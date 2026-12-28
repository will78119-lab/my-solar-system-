export type BodyId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export type PlanetId = Exclude<BodyId, 'sun'>;
export type ScaleMode = 'educational' | 'realistic';
export type TempKind = 'range' | 'mean' | 'oneBar';
export type RingKind = 'saturn' | 'jupiter' | 'uranus' | 'neptune';

export const AU_KM = 149_597_870.7;
export const KM_TO_MI = 0.621371192;
export const EARTH_RADIUS_KM = 6378.137;

export const BODY_ORDER: BodyId[] = [
  'sun',
  'mercury',
  'venus',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
];

export const PLANET_ORDER: PlanetId[] = [
  'mercury',
  'venus',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
];

export interface MoonDef {
  id: string;
  radiusKm: number;
  periodDays: number;
  /** Visual orbit radius, expressed in planet radii. */
  orbitFactor: number;
  /** Visual moon radius, expressed as a fraction of the planet radius. */
  sizeFactor: number;
  color: string;
  inclinationDeg: number;
  phaseDeg: number;
  retrograde?: boolean;
  seed: number;
}

export interface AtmosphereComponent {
  formula: string;
  /** Percentage by volume or mass. Undefined for trace species. */
  percent?: number;
}

export interface RingDef {
  kind: RingKind;
  inner: number;
  outer: number;
  opacity: number;
  color: string;
  seed: number;
}

export interface BodyData {
  id: BodyId;
  kind: 'star' | 'planet';
  index: number;
  radiusKm: number;
  polarRadiusKm: number;
  diameterKm: number;
  massKg: number;
  massEarth: number;
  gravity: number;
  gravityEarth: number;
  rotationHours: number;
  orbitalPeriodDays: number | null;
  distanceAu: number;
  distanceKm: number;
  eccentricity: number;
  inclinationDeg: number;
  axialTiltDeg: number;
  renderTiltDeg: number;
  tempMeanC: number;
  tempMinC?: number;
  tempMaxC?: number;
  tempKind: TempKind;
  moonCount: number;
  hasRings: boolean;
  ringDef?: RingDef;
  atmosphere: AtmosphereComponent[];
  atmosphereTrace?: boolean;
  moons: MoonDef[];
  accent: string;
  accentSoft: string;
  gradient: [string, string, string];
  atmosphereColor?: string;
  atmosphereStrength?: number;
  clouds?: boolean;
  visual: {
    eduRadius: number;
    realisticRadius: number;
    eduOrbit: number;
    realisticOrbit: number;
    startMeanAnomaly: number;
    meanMotion: number;
  };
}

/** Scene layout: planet radii in Realistic view are exact ratios of the NASA equatorial radii. */
const REALISTIC_EARTH_RADIUS = 0.16;
/** Orbit = offset + AU * step. The offset keeps Mercury clear of the (reduced) Sun. */
const REALISTIC_ORBIT_OFFSET = 2.5;
const REALISTIC_ORBIT_STEP = 2.62;

const realisticRadius = (radiusKm: number) =>
  (radiusKm / EARTH_RADIUS_KM) * REALISTIC_EARTH_RADIUS;
const realisticOrbit = (au: number) =>
  REALISTIC_ORBIT_OFFSET + au * REALISTIC_ORBIT_STEP;

const meanMotion = (periodDays: number | null) => {
  if (!periodDays) return 0;
  const years = periodDays / 365.256;
  return 0.055 / Math.pow(years, 0.43);
};

export const SUN_RADIUS = {
  educational: 4.7,
  realistic: 1.35,
} as const;

export const REALISTIC_OVERVIEW_MAX_ORBIT = realisticOrbit(30.18) + 1.2;
export const EDUCATIONAL_OVERVIEW_MAX_ORBIT = 46.8;

/** All physical values: NASA NSSDC Planetary Fact Sheets unless noted. */
export const BODIES: Record<BodyId, BodyData> = {
  sun: {
    id: 'sun',
    kind: 'star',
    index: 0,
    radiusKm: 695_700,
    polarRadiusKm: 695_700,
    diameterKm: 1_391_400,
    massKg: 1.9884e30,
    massEarth: 332_900,
    gravity: 274.0,
    gravityEarth: 28.0,
    rotationHours: 609.12,
    orbitalPeriodDays: null,
    distanceAu: 1.0,
    distanceKm: 149.598e6,
    eccentricity: 0,
    inclinationDeg: 0,
    axialTiltDeg: 7.25,
    renderTiltDeg: 7.25,
    tempMeanC: 5500,
    tempKind: 'mean',
    moonCount: 0,
    hasRings: false,
    atmosphere: [
      { formula: 'H', percent: 90.97 },
      { formula: 'He', percent: 8.89 },
      { formula: 'O', percent: 0.08 },
      { formula: 'C', percent: 0.03 },
      { formula: 'Other', percent: 0.03 },
    ],
    moons: [],
    accent: '#ffb347',
    accentSoft: '#ffe0a3',
    gradient: ['#3a1204', '#b84a12', '#ffb347'],
    atmosphereColor: '#ffb347',
    visual: {
      eduRadius: SUN_RADIUS.educational,
      realisticRadius: SUN_RADIUS.realistic,
      eduOrbit: 0,
      realisticOrbit: 0,
      startMeanAnomaly: 0,
      meanMotion: 0,
    },
  },
  mercury: {
    id: 'mercury',
    kind: 'planet',
    index: 1,
    radiusKm: 2440.5,
    polarRadiusKm: 2438.3,
    diameterKm: 4879,
    massKg: 3.301e23,
    massEarth: 0.0553,
    gravity: 3.7,
    gravityEarth: 0.38,
    rotationHours: 1407.6,
    orbitalPeriodDays: 87.969,
    distanceAu: 0.3871,
    distanceKm: 57.909e6,
    eccentricity: 0.2056,
    inclinationDeg: 7.004,
    axialTiltDeg: 0.034,
    renderTiltDeg: 0.034,
    tempMeanC: 167,
    tempMinC: -180,
    tempMaxC: 430,
    tempKind: 'range',
    moonCount: 0,
    hasRings: false,
    atmosphere: [
      { formula: 'O' },
      { formula: 'Na' },
      { formula: 'H' },
      { formula: 'He' },
      { formula: 'K' },
    ],
    atmosphereTrace: true,
    moons: [],
    accent: '#c7bfb3',
    accentSoft: '#e8e2d8',
    gradient: ['#1c1a18', '#6b655f', '#c7bfb3'],
    visual: {
      eduRadius: 0.62,
      realisticRadius: realisticRadius(2440.5),
      eduOrbit: 10.6,
      realisticOrbit: realisticOrbit(0.3871),
      startMeanAnomaly: 0.65,
      meanMotion: meanMotion(87.969),
    },
  },
  venus: {
    id: 'venus',
    kind: 'planet',
    index: 2,
    radiusKm: 6051.8,
    polarRadiusKm: 6051.8,
    diameterKm: 12_104,
    massKg: 4.8673e24,
    massEarth: 0.815,
    gravity: 8.87,
    gravityEarth: 0.9,
    rotationHours: -5832.6,
    orbitalPeriodDays: 224.701,
    distanceAu: 0.7233,
    distanceKm: 108.21e6,
    eccentricity: 0.0068,
    inclinationDeg: 3.395,
    axialTiltDeg: 177.36,
    renderTiltDeg: 2.64,
    tempMeanC: 464,
    tempKind: 'mean',
    moonCount: 0,
    hasRings: false,
    atmosphere: [
      { formula: 'CO₂', percent: 96.5 },
      { formula: 'N₂', percent: 3.5 },
    ],
    moons: [],
    accent: '#e8b765',
    accentSoft: '#ffe1a8',
    gradient: ['#3a230d', '#b47b32', '#f4d18d'],
    atmosphereColor: '#f2d49b',
    atmosphereStrength: 0.55,
    visual: {
      eduRadius: 0.9,
      realisticRadius: realisticRadius(6051.8),
      eduOrbit: 13.4,
      realisticOrbit: realisticOrbit(0.7233),
      startMeanAnomaly: 2.1,
      meanMotion: meanMotion(224.701),
    },
  },
  earth: {
    id: 'earth',
    kind: 'planet',
    index: 3,
    radiusKm: 6378.137,
    polarRadiusKm: 6356.752,
    diameterKm: 12_756,
    massKg: 5.9722e24,
    massEarth: 1,
    gravity: 9.82,
    gravityEarth: 1,
    rotationHours: 23.9345,
    orbitalPeriodDays: 365.256,
    distanceAu: 1.0,
    distanceKm: 149.598e6,
    eccentricity: 0.0167,
    inclinationDeg: 0,
    axialTiltDeg: 23.44,
    renderTiltDeg: 23.44,
    tempMeanC: 15,
    tempMinC: -89,
    tempMaxC: 57,
    tempKind: 'range',
    moonCount: 1,
    hasRings: false,
    atmosphere: [
      { formula: 'N₂', percent: 78.08 },
      { formula: 'O₂', percent: 20.95 },
      { formula: 'Ar', percent: 0.93 },
      { formula: 'CO₂', percent: 0.04 },
    ],
    moons: [
      {
        id: 'moon',
        radiusKm: 1737.4,
        periodDays: 27.322,
        orbitFactor: 2.75,
        sizeFactor: 0.16,
        color: '#cfc9bf',
        inclinationDeg: 5.1,
        phaseDeg: 35,
        seed: 11,
      },
    ],
    accent: '#58a6ff',
    accentSoft: '#a8d4ff',
    gradient: ['#061a3a', '#1558a6', '#6cc0ff'],
    atmosphereColor: '#5aa9ff',
    atmosphereStrength: 1.15,
    clouds: true,
    visual: {
      eduRadius: 0.95,
      realisticRadius: realisticRadius(6378.137),
      eduOrbit: 16.5,
      realisticOrbit: realisticOrbit(1.0),
      startMeanAnomaly: 4.15,
      meanMotion: meanMotion(365.256),
    },
  },
  mars: {
    id: 'mars',
    kind: 'planet',
    index: 4,
    radiusKm: 3396.2,
    polarRadiusKm: 3376.2,
    diameterKm: 6792,
    massKg: 6.4169e23,
    massEarth: 0.107,
    gravity: 3.73,
    gravityEarth: 0.38,
    rotationHours: 24.6229,
    orbitalPeriodDays: 686.98,
    distanceAu: 1.5237,
    distanceKm: 227.956e6,
    eccentricity: 0.0934,
    inclinationDeg: 1.848,
    axialTiltDeg: 25.19,
    renderTiltDeg: 25.19,
    tempMeanC: -65,
    tempMinC: -153,
    tempMaxC: 20,
    tempKind: 'range',
    moonCount: 2,
    hasRings: false,
    atmosphere: [
      { formula: 'CO₂', percent: 95.1 },
      { formula: 'N₂', percent: 2.59 },
      { formula: 'Ar', percent: 1.94 },
      { formula: 'O₂', percent: 0.16 },
      { formula: 'CO', percent: 0.06 },
    ],
    moons: [
      {
        id: 'phobos',
        radiusKm: 11.27,
        periodDays: 0.3189,
        orbitFactor: 1.95,
        sizeFactor: 0.055,
        color: '#9a8879',
        inclinationDeg: 1.1,
        phaseDeg: 20,
        seed: 21,
      },
      {
        id: 'deimos',
        radiusKm: 6.2,
        periodDays: 1.2624,
        orbitFactor: 2.75,
        sizeFactor: 0.045,
        color: '#a69786',
        inclinationDeg: 1.8,
        phaseDeg: 200,
        seed: 22,
      },
    ],
    accent: '#e3744d',
    accentSoft: '#ffb196',
    gradient: ['#361007', '#a33c20', '#f08a5f'],
    atmosphereColor: '#ff9a72',
    atmosphereStrength: 0.5,
    visual: {
      eduRadius: 0.76,
      realisticRadius: realisticRadius(3396.2),
      eduOrbit: 19.8,
      realisticOrbit: realisticOrbit(1.5237),
      startMeanAnomaly: 5.35,
      meanMotion: meanMotion(686.98),
    },
  },
  jupiter: {
    id: 'jupiter',
    kind: 'planet',
    index: 5,
    radiusKm: 71_492,
    polarRadiusKm: 66_854,
    diameterKm: 142_984,
    massKg: 1.89813e27,
    massEarth: 317.83,
    gravity: 25.92,
    gravityEarth: 2.64,
    rotationHours: 9.925,
    orbitalPeriodDays: 4332.589,
    distanceAu: 5.2038,
    distanceKm: 778.479e6,
    eccentricity: 0.0484,
    inclinationDeg: 1.304,
    axialTiltDeg: 3.13,
    renderTiltDeg: 3.13,
    tempMeanC: -110,
    tempKind: 'oneBar',
    moonCount: 115,
    hasRings: true,
    ringDef: {
      kind: 'jupiter',
      inner: 1.42,
      outer: 1.82,
      opacity: 0.42,
      color: '#b9a58f',
      seed: 31,
    },
    atmosphere: [
      { formula: 'H₂', percent: 89.8 },
      { formula: 'He', percent: 10.2 },
      { formula: 'CH₄', percent: 0.3 },
      { formula: 'NH₃', percent: 0.03 },
    ],
    moons: [
      {
        id: 'io',
        radiusKm: 1821.6,
        periodDays: 1.769,
        orbitFactor: 2.05,
        sizeFactor: 0.095,
        color: '#e3c24a',
        inclinationDeg: 0.5,
        phaseDeg: 15,
        seed: 41,
      },
      {
        id: 'europa',
        radiusKm: 1560.8,
        periodDays: 3.551,
        orbitFactor: 2.55,
        sizeFactor: 0.085,
        color: '#d9cbb0',
        inclinationDeg: 0.5,
        phaseDeg: 135,
        seed: 42,
      },
      {
        id: 'ganymede',
        radiusKm: 2634.1,
        periodDays: 7.155,
        orbitFactor: 3.1,
        sizeFactor: 0.13,
        color: '#a79786',
        inclinationDeg: 0.2,
        phaseDeg: 250,
        seed: 43,
      },
      {
        id: 'callisto',
        radiusKm: 2410.3,
        periodDays: 16.689,
        orbitFactor: 3.75,
        sizeFactor: 0.115,
        color: '#7d7064',
        inclinationDeg: 0.3,
        phaseDeg: 320,
        seed: 44,
      },
    ],
    accent: '#e0a36b',
    accentSoft: '#ffd0a6',
    gradient: ['#341708', '#9a5329', '#edb27d'],
    atmosphereColor: '#ffd5a0',
    atmosphereStrength: 0.55,
    visual: {
      eduRadius: 2.55,
      realisticRadius: realisticRadius(71_492),
      eduOrbit: 27.6,
      realisticOrbit: realisticOrbit(5.2038),
      startMeanAnomaly: 2.65,
      meanMotion: meanMotion(4332.589),
    },
  },
  saturn: {
    id: 'saturn',
    kind: 'planet',
    index: 6,
    radiusKm: 60_268,
    polarRadiusKm: 54_364,
    diameterKm: 120_536,
    massKg: 5.6832e26,
    massEarth: 95.16,
    gravity: 11.19,
    gravityEarth: 1.14,
    rotationHours: 10.656,
    orbitalPeriodDays: 10_755.699,
    distanceAu: 9.5727,
    distanceKm: 1432.041e6,
    eccentricity: 0.0542,
    inclinationDeg: 2.486,
    axialTiltDeg: 26.73,
    renderTiltDeg: 26.73,
    tempMeanC: -140,
    tempKind: 'oneBar',
    moonCount: 293,
    hasRings: true,
    ringDef: {
      kind: 'saturn',
      inner: 1.24,
      outer: 2.3,
      opacity: 1,
      color: '#e6d2a8',
      seed: 51,
    },
    atmosphere: [
      { formula: 'H₂', percent: 96.3 },
      { formula: 'He', percent: 3.25 },
      { formula: 'CH₄', percent: 0.45 },
      { formula: 'NH₃', percent: 0.0125 },
    ],
    moons: [
      {
        id: 'enceladus',
        radiusKm: 252.1,
        periodDays: 1.37,
        orbitFactor: 2.88,
        sizeFactor: 0.05,
        color: '#eef2f2',
        inclinationDeg: 0.02,
        phaseDeg: 70,
        seed: 61,
      },
      {
        id: 'rhea',
        radiusKm: 763.8,
        periodDays: 4.518,
        orbitFactor: 3.58,
        sizeFactor: 0.075,
        color: '#cbc4b8',
        inclinationDeg: 0.35,
        phaseDeg: 190,
        seed: 62,
      },
      {
        id: 'titan',
        radiusKm: 2574.7,
        periodDays: 15.945,
        orbitFactor: 4.75,
        sizeFactor: 0.15,
        color: '#d7a055',
        inclinationDeg: 0.33,
        phaseDeg: 310,
        seed: 63,
      },
    ],
    accent: '#e6c987',
    accentSoft: '#ffefc2',
    gradient: ['#32250d', '#96753a', '#f0d79a'],
    atmosphereColor: '#ffe2a8',
    atmosphereStrength: 0.5,
    visual: {
      eduRadius: 2.2,
      realisticRadius: realisticRadius(60_268),
      eduOrbit: 33.6,
      realisticOrbit: realisticOrbit(9.5727),
      startMeanAnomaly: 0.35,
      meanMotion: meanMotion(10_755.699),
    },
  },
  uranus: {
    id: 'uranus',
    kind: 'planet',
    index: 7,
    radiusKm: 25_559,
    polarRadiusKm: 24_973,
    diameterKm: 51_118,
    massKg: 8.6811e25,
    massEarth: 14.54,
    gravity: 9.01,
    gravityEarth: 0.92,
    rotationHours: -17.24,
    orbitalPeriodDays: 30_685.4,
    distanceAu: 19.165,
    distanceKm: 2867.043e6,
    eccentricity: 0.0472,
    inclinationDeg: 0.77,
    axialTiltDeg: 97.77,
    renderTiltDeg: 97.77,
    tempMeanC: -195,
    tempKind: 'oneBar',
    moonCount: 29,
    hasRings: true,
    ringDef: {
      kind: 'uranus',
      inner: 1.55,
      outer: 2.05,
      opacity: 0.62,
      color: '#c2d8dc',
      seed: 71,
    },
    atmosphere: [
      { formula: 'H₂', percent: 82.5 },
      { formula: 'He', percent: 15.2 },
      { formula: 'CH₄', percent: 2.3 },
    ],
    moons: [
      {
        id: 'titania',
        radiusKm: 788.4,
        periodDays: 8.706,
        orbitFactor: 2.7,
        sizeFactor: 0.09,
        color: '#b6a69b',
        inclinationDeg: 0.34,
        phaseDeg: 40,
        seed: 81,
      },
      {
        id: 'oberon',
        radiusKm: 761.4,
        periodDays: 13.463,
        orbitFactor: 3.35,
        sizeFactor: 0.085,
        color: '#9e9087',
        inclinationDeg: 0.06,
        phaseDeg: 215,
        seed: 82,
      },
    ],
    accent: '#92e3e6',
    accentSoft: '#c8f7f7',
    gradient: ['#082b32', '#2a8f9d', '#9beaeb'],
    atmosphereColor: '#8df2ee',
    atmosphereStrength: 0.9,
    visual: {
      eduRadius: 1.55,
      realisticRadius: realisticRadius(25_559),
      eduOrbit: 39.6,
      realisticOrbit: realisticOrbit(19.165),
      startMeanAnomaly: 4.65,
      meanMotion: meanMotion(30_685.4),
    },
  },
  neptune: {
    id: 'neptune',
    kind: 'planet',
    index: 8,
    radiusKm: 24_764,
    polarRadiusKm: 24_341,
    diameterKm: 49_528,
    massKg: 1.02409e26,
    massEarth: 17.15,
    gravity: 11.27,
    gravityEarth: 1.15,
    rotationHours: 16.11,
    orbitalPeriodDays: 60_189.018,
    distanceAu: 30.18,
    distanceKm: 4514.953e6,
    eccentricity: 0.0086,
    inclinationDeg: 1.77,
    axialTiltDeg: 28.32,
    renderTiltDeg: 28.32,
    tempMeanC: -200,
    tempKind: 'oneBar',
    moonCount: 16,
    hasRings: true,
    ringDef: {
      kind: 'neptune',
      inner: 1.68,
      outer: 2.15,
      opacity: 0.55,
      color: '#7d9ee8',
      seed: 91,
    },
    atmosphere: [
      { formula: 'H₂', percent: 80.0 },
      { formula: 'He', percent: 19.0 },
      { formula: 'CH₄', percent: 1.5 },
    ],
    moons: [
      {
        id: 'triton',
        radiusKm: 1353.4,
        periodDays: 5.877,
        orbitFactor: 2.7,
        sizeFactor: 0.13,
        color: '#d4c3b8',
        inclinationDeg: 22,
        phaseDeg: 155,
        retrograde: true,
        seed: 101,
      },
    ],
    accent: '#4f82ff',
    accentSoft: '#9dbbff',
    gradient: ['#07143f', '#1e48b8', '#6d9aff'],
    atmosphereColor: '#5f8dff',
    atmosphereStrength: 0.95,
    visual: {
      eduRadius: 1.5,
      realisticRadius: realisticRadius(24_764),
      eduOrbit: 45.4,
      realisticOrbit: realisticOrbit(30.18),
      startMeanAnomaly: 1.45,
      meanMotion: meanMotion(60_189.018),
    },
  },
};

export const TOTAL_CONFIRMED_MOONS = PLANET_ORDER.reduce(
  (sum, id) => sum + BODIES[id].moonCount,
  0,
);

export const formatUnitFactor = (mode: ScaleMode, id: BodyId) => {
  const body = BODIES[id];
  return mode === 'educational'
    ? { radius: body.visual.eduRadius, orbit: body.visual.eduOrbit }
    : { radius: body.visual.realisticRadius, orbit: body.visual.realisticOrbit };
};

export const getRadiusForMode = (id: BodyId, mode: ScaleMode) =>
  mode === 'educational' ? BODIES[id].visual.eduRadius : BODIES[id].visual.realisticRadius;

export const getOrbitForMode = (id: BodyId, mode: ScaleMode) =>
  mode === 'educational' ? BODIES[id].visual.eduOrbit : BODIES[id].visual.realisticOrbit;

export const getBodyNameKey = (id: BodyId) => `bodies.${id}.name`;
export const getBodyShortNameKey = (id: BodyId) => `bodies.${id}.shortName`;
