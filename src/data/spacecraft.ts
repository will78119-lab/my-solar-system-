import { SPACECRAFT_CONTENT, type SpacecraftContent } from './spacecraftContent';

export type { SpacecraftContent } from './spacecraftContent';

/**
 * Spacecraft Explorer registry: model file + framing per craft.
 * Downloaded GLBs are normalized (bbox centred, longest dimension = 1),
 * except William's ISS (0.5-unit truss wingspan, untouched from v1.5).
 * extent/height are projected half-width / half-height in world units
 * after modelScale, used by CameraRig's anisotropic portrait fit.
 */
export interface SpacecraftDef {
  id: string;
  /** Public GLB path, or null to use the procedural model. */
  model: string | null;
  modelScale: number;
  extent: number;
  height: number;
  /** Showcase yaw: model starts near-horizontal, gently oscillating. */
  yaw: number;
  /** Authored-orientation correction (Euler XYZ) inside the yaw group. */
  tilt?: [number, number, number];
  accent: string;
  credit: { en: string; my: string };
}

const NASA_CREDIT = {
  en: '3D model: NASA (public domain)',
  my: '3D model: NASA (public domain)',
};

export const SPACECRAFT_DEFS: SpacecraftDef[] = [
  {
    id: 'iss',
    model: '/models/iss.glb',
    modelScale: 1.9,
    extent: 0.48,
    height: 0.36,
    yaw: 1.45,
    accent: '#fbbf24',
    credit: {
      en: "3D model: William's own ISS model",
      my: '3D model: William ကိုယ်တိုင် ပေးထားသော ISS model',
    },
  },
  {
    id: 'tiangong',
    model: '/models/tiangong.glb',
    modelScale: 0.95,
    extent: 0.48,
    height: 0.18,
    yaw: 1.35,
    accent: '#f59e0b',
    credit: {
      en: 'Tiangong (core module) 3D model by Space Radar (spaceradar.ai), MIT License',
      my: 'Tiangong (core module) 3D model by Space Radar (spaceradar.ai), MIT License',
    },
  },
  {
    id: 'hubble',
    model: '/models/hubble.glb',
    modelScale: 0.95,
    extent: 0.48,
    height: 0.32,
    yaw: 0,
    tilt: [0, 0, 1.25],
    accent: '#c4b5fd',
    credit: NASA_CREDIT,
  },
  {
    id: 'jwst',
    // v1.8.1: renamed file — the v1.8 jwst.glb had a corrupted GLB header
    // (an extra 4-byte word) so the loader rejected it and fell back to the
    // generic probe placeholder. This is the same optimized model, repaired.
    model: '/models/jwst-william.glb',
    modelScale: 0.8,
    extent: 0.48,
    height: 0.27,
    yaw: 0.35,
    tilt: [0.05, 0, 0],
    accent: '#facc15',
    credit: {
      en: "3D model: William's own JWST model",
      my: '3D model: William ပေးပို့သော model',
    },
  },
  {
    id: 'voyager-1',
    model: '/models/voyager.glb',
    modelScale: 1.35,
    extent: 0.4,
    height: 0.45,
    yaw: 0.6,
    tilt: [-0.45, 0, 0],
    accent: '#7dd3fc',
    credit: NASA_CREDIT,
  },
  {
    id: 'voyager-2',
    model: '/models/voyager.glb',
    modelScale: 1.35,
    extent: 0.4,
    height: 0.45,
    yaw: 0.6,
    tilt: [-0.45, 0, 0],
    accent: '#38bdf8',
    credit: NASA_CREDIT,
  },
  {
    id: 'parker',
    model: '/models/parker.glb',
    modelScale: 0.95,
    extent: 0.45,
    height: 0.39,
    yaw: 2.6,
    accent: '#fb923c',
    credit: NASA_CREDIT,
  },
  {
    id: 'cassini',
    model: '/models/cassini.glb',
    modelScale: 0.95,
    extent: 0.48,
    height: 0.37,
    yaw: 0.3,
    tilt: [0.45, 0, 0],
    accent: '#fda4af',
    credit: NASA_CREDIT,
  },
  {
    id: 'juno',
    model: '/models/juno.glb',
    modelScale: 0.95,
    extent: 0.47,
    height: 0.35,
    yaw: 0.4,
    tilt: [0.7, 0, 0],
    accent: '#a5b4fc',
    credit: NASA_CREDIT,
  },
  {
    id: 'new-horizons',
    model: '/models/new-horizons.glb',
    modelScale: 1.05,
    extent: 0.45,
    height: 0.4,
    yaw: 0.5,
    tilt: [0.5, 0, 0],
    accent: '#6ee7b7',
    credit: NASA_CREDIT,
  },
  {
    id: 'europa-clipper',
    model: '/models/europa-clipper.glb',
    modelScale: 0.95,
    extent: 0.48,
    height: 0.22,
    yaw: 0.25,
    tilt: [0.25, 0, 0],
    accent: '#93c5fd',
    credit: NASA_CREDIT,
  },
];

export const SPACECRAFT_IDS = SPACECRAFT_DEFS.map((def) => def.id);

export const SPACECRAFT_DEF_BY_ID: Record<string, SpacecraftDef> = Object.fromEntries(
  SPACECRAFT_DEFS.map((def) => [def.id, def]),
);

export const SPACECRAFT_BY_ID: Record<string, SpacecraftContent> = Object.fromEntries(
  SPACECRAFT_CONTENT.map((craft) => [craft.id, craft]),
);

/** Gallery order = registry order, with content attached. */
export const SPACECRAFT_LIST: { def: SpacecraftDef; content: SpacecraftContent }[] =
  SPACECRAFT_DEFS.filter((def) => SPACECRAFT_BY_ID[def.id]).map((def) => ({
    def,
    content: SPACECRAFT_BY_ID[def.id],
  }));
