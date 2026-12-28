import { SPACECRAFT_CONTENT, type SpacecraftContent } from './spacecraftContent';
import { MERCURY_CRAFT, type MercuryCraftId } from './mercury';
import { VENUS_CRAFT, type VenusCraftId } from './venus';
import { VENUS_LANDERS, VENUS_LANDER_CONTENT } from './venusLanders';
import { MARS_CRAFT, MARS_LANDERS, MARS_LANDER_CONTENT } from './mars';
import { ALL_NEW_CRAFT, OUTER_BODIES, MOON_SURFACE, type OuterCraft } from './outer';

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
  /** Offset inside the scaled group that recentres an unnormalized GLB. */
  modelOffset?: [number, number, number];
  /** True when no real model exists yet: show a labelled model slot,
   *  never a procedural fake spacecraft (William's instruction). */
  modelSlot?: boolean;
  /** Venus surface lander: showcase rests on a ground plane, never floats. */
  lander?: boolean;
  slotLabel?: { en: string; my: string };
  accent: string;
  credit: { en: string; my: string };
}

const NASA_CREDIT = {
  en: '3D model: NASA (public domain)',
  my: '3D model: NASA (public domain)',
};


/** v4.0 real downloaded models (NASA 3D Resources, public domain,
 *  normalized longest-axis = 1). Absent ids = labelled model slots. */
const OUTER_MODEL_MAP: Record<string, string> = {
  'pioneer-10': '/models/pioneer-10.glb',
  'pioneer-11': '/models/pioneer-10.glb',
  galileo: '/models/galileo.glb',
  'galileo-probe': '/models/galileo-probe.glb',
  huygens: '/models/huygens.glb',
  ulysses: '/models/ulysses.glb',
  soho: '/models/soho.glb',
  stereo: '/models/stereo.glb',
  sdo: '/models/sdo.glb',
  hinode: '/models/hinode.glb',
  ace: '/models/ace.glb',
  ibex: '/models/ibex.glb',
  'apollo-11-lm': '/models/apollo-lunar-module.glb',
  lro: '/models/lro.glb',
  ladee: '/models/ladee.glb',
  clementine: '/models/clementine.glb',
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
  // --- Mercury craft (v1.9.1): same gallery/showcase as ISS/JWST. ---
  {
    id: 'mariner-10',
    model: null,
    modelSlot: true,
    slotLabel: { en: 'Mariner 10 — model coming', my: 'Mariner 10 — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#a78bfa',
    credit: {
      en: 'Information: NASA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — NASA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
  {
    id: 'messenger',
    // Real NASA GLB (not normalized: bbox 5.28 x 2.64 x 6.96, centre
    // x=-1.695), recentred via modelOffset and scaled to showcase size.
    model: '/models/messenger.glb',
    modelOffset: [1.695, -0.068, 0],
    modelScale: 0.118,
    extent: 0.52,
    height: 0.27,
    yaw: 0.6,
    tilt: [0.18, 0, 0.08],
    accent: '#fbbf24',
    credit: {
      en: '3D model: NASA 3D Resources (public domain)',
      my: '3D model — NASA 3D Resources (public domain)',
    },
  },
  {
    id: 'mpo',
    model: null,
    modelSlot: true,
    slotLabel: { en: 'BepiColombo MPO — model coming', my: 'BepiColombo MPO — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#38bdf8',
    credit: {
      en: 'Information: ESA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — ESA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
  {
    id: 'mio',
    // William-supplied GLB (11.8 x 2.6 x 9.7, centre y=0.615),
    // recentred via modelOffset and scaled to showcase size.
    model: '/models/mio-william.glb',
    modelOffset: [0, -0.615, 0],
    modelScale: 0.085,
    extent: 0.52,
    height: 0.2,
    yaw: 0.5,
    tilt: [0.45, 0, 0.08],
    accent: '#f472b6',
    credit: {
      en: '3D model supplied by William · Information: JAXA / ESA / Wikipedia',
      my: '3D model — William ပေးပို့သော model · အချက်အလက် — JAXA / ESA / Wikipedia',
    },
  },
  // --- Venus landers (v2.2): the ten Soviet craft that landed on Venus.
  // Real Space Radar GLBs (MIT licence), shared by design family:
  // Venera 7 capsule (7/8), Venera 9 design (9/10), Venera 13 design
  // (11-14; 13/14 identical twins), Vega design (Vega 1/2). Models are
  // metre-scale with the base at y=0, recentred via modelOffset.
  ...VENUS_LANDERS.map((lander): SpacecraftDef => {
    const capsule = lander.id === 'venera-7' || lander.id === 'venera-8';
    return {
      id: lander.id,
      model: lander.model,
      lander: true,
      modelOffset: [0, capsule ? -0.52 : -1.0, 0],
      modelScale: lander.showcaseScale,
      extent: capsule ? 0.44 : 0.54,
      height: capsule ? 0.38 : 0.46,
      yaw: lander.rotationY,
      accent: '#fb923c',
      credit: {
        en: `${lander.creditName} 3D model by Space Radar (spaceradar.ai), MIT License`,
        my: `${lander.creditName} 3D model by Space Radar (spaceradar.ai), MIT License`,
      },
    };
  }),
  {
    id: 'magellan',
    // Real NASA GLB (bounds x ±4.45, y -1.71..2.82, z ±1.85), recentred
    // via modelOffset and scaled to showcase size.
    model: '/models/magellan.glb',
    modelOffset: [0, -0.55, 0],
    modelScale: 0.107,
    extent: 0.5,
    height: 0.27,
    yaw: 0.5,
    tilt: [0.15, 0, 0.05],
    accent: '#fbbf24',
    credit: {
      en: '3D model: NASA 3D Resources (public domain)',
      my: '3D model — NASA 3D Resources (public domain)',
    },
  },
  {
    id: 'venus-express',
    model: null,
    modelSlot: true,
    slotLabel: { en: 'Venus Express — model coming', my: 'Venus Express — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#38bdf8',
    credit: {
      en: 'Information: ESA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — ESA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
  {
    id: 'akatsuki',
    model: null,
    modelSlot: true,
    slotLabel: { en: 'Akatsuki — model coming', my: 'Akatsuki — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#a78bfa',
    credit: {
      en: 'Information: JAXA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — JAXA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
  {
    id: 'pioneer-venus',
    model: null,
    modelSlot: true,
    slotLabel: { en: 'Pioneer Venus — model coming', my: 'Pioneer Venus — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#f472b6',
    credit: {
      en: 'Information: NASA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — NASA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
  {
    id: 'mariner-2',
    model: null,
    modelSlot: true,
    slotLabel: { en: 'Mariner 2 — model coming', my: 'Mariner 2 — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#7dd3fc',
    credit: {
      en: 'Information: NASA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — NASA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
  // --- Mars orbit/history craft (v3.1): real downloaded models where a
  // licence-clean file exists, labelled slots otherwise (never drawn).
  ...MARS_CRAFT.map((craft): SpacecraftDef => ({
    id: craft.id,
    model: craft.model,
    modelSlot: !craft.model,
    slotLabel: craft.model ? undefined : { en: `${craft.name.en} — model coming`, my: `${craft.name.en} — model လာမည်` },
    modelScale: 0.5,
    extent: 0.48,
    height: 0.32,
    yaw: 0.5,
    accent: '#fb923c',
    credit: craft.credit,
  })),
  // --- Mars surface craft (v3.1): studied on the Mars terrain itself.
  ...MARS_LANDERS.map((lander): SpacecraftDef => ({
    id: lander.id,
    model: lander.model,
    lander: true,
    modelScale: lander.showcaseScale,
    extent: 0.52,
    height: 0.42,
    yaw: lander.rotationY,
    accent: '#f97316',
    credit: lander.id === 'spirit'
      ? { en: 'Spirit 3D model supplied by William', my: 'Spirit 3D model — William ပေးပို့သော model' }
      : ['phoenix', 'pathfinder', 'sojourner', 'zhurong'].includes(lander.id)
      ? {
          en: `${lander.creditName} 3D model by Space Radar (spaceradar.ai), MIT License`,
          my: `${lander.creditName} 3D model by Space Radar (spaceradar.ai), MIT License`,
        }
      : {
          en: `${lander.creditName} 3D model: NASA (public domain)`,
          my: `${lander.creditName} 3D model: NASA (public domain)`,
        },
  })),

  // --- v4.0 outer planets / Sun / Titan / Moon craft: real NASA GLBs
  // where licence-clean files exist, labelled slots otherwise. ---
  ...ALL_NEW_CRAFT.map((craft): SpacecraftDef => {
    const model = OUTER_MODEL_MAP[craft.id] ?? null;
    const lander = (craft.bodies.includes('moon') && !['lro','ladee','clementine'].includes(craft.id)) || craft.id === 'huygens' || craft.id === 'dragonfly';
    return {
      id: craft.id,
      model,
      modelSlot: !model,
      slotLabel: model ? undefined : { en: `${craft.name.en} — model coming`, my: `${craft.name.en} — model လာမည်` },
      lander,
      modelScale: 0.95,
      extent: 0.48,
      height: 0.36,
      yaw: 0.5,
      tilt: craft.id === 'huygens' ? [0, 0, Math.PI / 2] : undefined,
      accent: '#fbbf24',
      credit: model
        ? { en: '3D model: NASA 3D Resources (public domain)', my: '3D model — NASA 3D Resources (public domain)' }
        : { en: 'Information: NASA / ESA / Wikipedia — 3D model slot, model coming', my: 'အချက်အလက် — NASA / ESA / Wikipedia · 3D model နေရာ — model လာမည်' },
    };
  }),
];

export const SPACECRAFT_IDS = SPACECRAFT_DEFS.map((def) => def.id);

export const SPACECRAFT_DEF_BY_ID: Record<string, SpacecraftDef> = Object.fromEntries(
  SPACECRAFT_DEFS.map((def) => [def.id, def]),
);

/**
 * Mercury craft content adapted from src/data/mercury.ts (deep bilingual
 * history already written for v1.9) into the spacecraft content structure,
 * so the gallery/showcase tabs work exactly like ISS/JWST.
 */
const MERCURY_SPECS: Record<
  MercuryCraftId,
  Pick<
    SpacecraftContent,
    | 'name'
    | 'launchDate'
    | 'launchVehicle'
    | 'launchSite'
    | 'missionType'
    | 'destination'
    | 'status'
    | 'massKg'
    | 'size'
    | 'power'
    | 'technology'
  >
> = {
  'mariner-10': {
    name: { en: 'Mariner 10', my: 'Mariner 10 (မာရီနာ ၁၀)' },
    launchDate: '1973-11-03',
    launchVehicle: { en: 'Atlas-Centaur', my: 'Atlas-Centaur ဒုံးပျံ' },
    launchSite: { en: 'Cape Canaveral, USA', my: 'အမေရိကန် Cape Canaveral' },
    missionType: { en: 'Venus and Mercury flyby probe', my: 'သောကြာနှင့် မာကျူရီ ဖြတ်ပျံလေ့လာရေးယာဉ်' },
    destination: { en: 'Mercury (three flybys, 1974-75)', my: 'မာကျူရီ (၁၉၇၄–၇၅ တွင် သုံးကြိမ် ဖြတ်ပျံ)' },
    status: 'completed',
    massKg: 503,
    size: { en: 'Octagonal bus 1.39 m across; solar panels span about 2.7 m', my: 'ရှစ်ထောင့်ကိုယ်ထည် အကျယ် ၁.၃၉ မီတာ၊ ဆိုလာပြားများ အကျယ် ၂.၇ မီတာခန့်' },
    power: { en: 'Two solar panels, about 500 W near Mercury', my: 'ဆိုလာပြား နှစ်ချပ်၊ မာကျူရီအနီးတွင် ၅၀၀ W ခန့်' },
    technology: {
      en: 'Mariner 10 was the first spacecraft to use a gravity assist, swinging past Venus to reach Mercury, and the first to visit two planets on one mission. A sunshade and white paint protected it from the fierce sunlight, and its orbit around the Sun was timed in a 2:1 ratio with Mercury so the two met again every 176 days.',
      my: 'Mariner 10 ဟာ သောကြာဂြိုဟ်ဆွဲအားကို သုံးပြီး လမ်းကြောင်းပြောင်းတဲ့ gravity assist နည်းလမ်းကို ပထမဆုံး သုံးခဲ့တဲ့ ယာဉ်ဖြစ်ပြီး ခရီးစဉ်တစ်ခုတည်းမှာ ဂြိုဟ်နှစ်လုံးကို သွားခဲ့တဲ့ ပထမဆုံးယာဉ်လည်း ဖြစ်ပါတယ်။ နေကာအမိုးနဲ့ အဖြူရောင်ဆေးက ပြင်းထန်တဲ့ နေရောင်ဒဏ်ကနေ ကာကွယ်ပေးခဲ့ပြီး နေပတ်လမ်းကို မာကျူရီနဲ့ ၂:၁ အချိုး ကိုက်အောင် စီစဉ်ထားတာကြောင့် ၁၇၆ ရက်တိုင်း ပြန်ဆုံခဲ့ပါတယ်။',
    },
  },
  messenger: {
    name: { en: 'MESSENGER', my: 'MESSENGER (မက်ဆင်ဂျာ)' },
    launchDate: '2004-08-03',
    launchVehicle: { en: 'Delta II 7925H', my: 'Delta II 7925H ဒုံးပျံ' },
    launchSite: { en: 'Cape Canaveral, USA', my: 'အမေရိကန် Cape Canaveral' },
    missionType: { en: 'Mercury orbiter', my: 'မာကျူရီ ပတ်လမ်းလေ့လာရေးယာဉ်' },
    destination: { en: 'Mercury orbit (2011-2015)', my: 'မာကျူရီပတ်လမ်း (၂၀၁၁–၂၀၁၅)' },
    status: 'completed',
    massKg: 1093,
    size: { en: 'Body about 1.4 x 1.85 x 1.27 m; two solar array wings', my: 'ကိုယ်ထည် ၁.၄ × ၁.၈၅ × ၁.၂၇ မီတာခန့်၊ ဆိုလာတောင်ပံ နှစ်ခု' },
    power: { en: 'Two solar arrays, about 450 W average', my: 'ဆိုလာပြားနှစ်စုံ၊ ပျမ်းမျှ ၄၅၀ W ခန့်' },
    technology: {
      en: 'A ceramic-cloth sunshade kept MESSENGER cool while one side faced sunlight seven times stronger than at Earth. It slowed down with six planetary flybys over six and a half years, then orbited in a highly elliptical polar orbit so it spent most of each loop far from the hot surface, dipping low only near the north pole.',
      my: 'ကြွေထည်နေကာအမိုးက ကမ္ဘာထက် ၇ ဆနီးပါး ပြင်းတဲ့ နေရောင်ကို ခံနေရချိန်မှာ ယာဉ်ကို အေးအောင် ထိန်းထားပေးခဲ့ပါတယ်။ ခြောက်နှစ်ခွဲကြာ ဂြိုဟ်ဖြတ်ပျံမှု ခြောက်ကြိမ်နဲ့ အရှိန်လျှော့ခဲ့ပြီး ဘဲဥပုံ ဝင်ရိုးစွန်းပတ်လမ်းမှာ ပတ်ခဲ့တာကြောင့် ပူပြင်းတဲ့ မျက်နှာပြင်နဲ့ ဝေးရာမှာ အချိန်အများစု နေနိုင်ခဲ့ပြီး မြောက်ဝင်ရိုးစွန်းအနီးမှာသာ နိမ့်ဆင်းခဲ့ပါတယ်။',
    },
  },
  mpo: {
    name: { en: 'BepiColombo MPO (Mercury Planetary Orbiter)', my: 'BepiColombo MPO (ESA မာကျူရီပတ်လမ်းယာဉ်)' },
    launchDate: '2018-10-20',
    launchVehicle: { en: 'Ariane 5 (with Mio, as BepiColombo)', my: 'Ariane 5 (Mio နှင့်အတူ BepiColombo အဖြစ်)' },
    launchSite: { en: 'Kourou, French Guiana', my: 'ပြင်သစ်ဂီယာနာ Kourou' },
    missionType: { en: 'Mercury surface and interior orbiter', my: 'မာကျူရီ မျက်နှာပြင်နှင့် အတွင်းပိုင်း လေ့လာရေးယာဉ်' },
    destination: { en: 'Mercury polar orbit (arrived Nov 2026)', my: 'မာကျူရီ ဝင်ရိုးစွန်းပတ်လမ်း (၂၀၂၆ နိုဝင်ဘာတွင် ရောက်ရှိ)' },
    status: 'active',
    massKg: 1140,
    size: { en: 'Body about 2.4 x 2.2 x 1.7 m; two long solar wings', my: 'ကိုယ်ထည် ၂.၄ × ၂.၂ × ၁.၇ မီတာခန့်၊ ရှည်လျားသော ဆိုလာတောင်ပံ နှစ်ခု' },
    power: { en: 'Two solar wings, about 1,500 W at Mercury', my: 'ဆိုလာတောင်ပံ နှစ်ခု၊ မာကျူရီတွင် ၁,၅၀၀ W ခန့်' },
    technology: {
      en: 'MPO travelled to Mercury as part of the BepiColombo stack, using electric (ion) propulsion from the Mercury Transfer Module plus nine gravity-assist flybys. Heat-resistant solar cells, a radiator facing away from the Sun and multi-layer insulation let it work in sunlight up to ten times stronger than at Earth. Its science orbit is a low polar ellipse, 480 x 1,500 km.',
      my: 'MPO ဟာ BepiColombo အစုအဝေးအဖြစ် Mercury Transfer Module ရဲ့ လျှပ်စစ်တွန်းအား (ion propulsion) နဲ့ ဖြတ်ပျံမှု ကိုးကြိမ်ကို သုံးပြီး မာကျူရီဆီ သွားခဲ့ပါတယ်။ အပူခံ ဆိုလာဆဲလ်များ၊ နေနဲ့ ဆန့်ကျင်ဘက် မျက်နှာမူထားတဲ့ အပူစွန့်ပြားနဲ့ အလွှာပေါင်းစုံ ကာကွယ်မှုတို့က ကမ္ဘာထက် ၁၀ ဆနီးပါး ပြင်းတဲ့ နေရောင်အောက်မှာ အလုပ်လုပ်နိုင်စေပါတယ်။ သိပ္ပံပတ်လမ်းက ၄၈၀ × ၁,၅၀၀ ကီလိုမီတာ ဝင်ရိုးစွန်းဘဲဥပုံ ပတ်လမ်း ဖြစ်ပါတယ်။',
    },
  },
  mio: {
    name: { en: 'BepiColombo Mio (Mercury Magnetospheric Orbiter)', my: 'BepiColombo Mio (JAXA သံလိုက်စက်ကွင်း လေ့လာရေးယာဉ်)' },
    launchDate: '2018-10-20',
    launchVehicle: { en: 'Ariane 5 (with MPO, as BepiColombo)', my: 'Ariane 5 (MPO နှင့်အတူ BepiColombo အဖြစ်)' },
    launchSite: { en: 'Kourou, French Guiana', my: 'ပြင်သစ်ဂီယာနာ Kourou' },
    missionType: { en: 'Mercury magnetosphere orbiter', my: 'မာကျူရီ သံလိုက်စက်ကွင်းနှင့် ပတ်ဝန်းကျင် လေ့လာရေးယာဉ်' },
    destination: { en: 'Mercury elliptical polar orbit (arrived Nov 2026)', my: 'မာကျူရီ ဘဲဥပုံ ဝင်ရိုးစွန်းပတ်လမ်း (၂၀၂၆ နိုဝင်ဘာတွင် ရောက်ရှိ)' },
    status: 'active',
    massKg: 255,
    size: { en: 'Octagonal prism 1.8 m across and 1.2 m tall, solar cells on its sides', my: 'ရှစ်ထောင့်ကိုယ်ထည် အကျယ် ၁.၈ မီတာ၊ အမြင့် ၁.၂ မီတာ၊ ဘေးပတ်လည်တွင် ဆိုလာဆဲလ်များ' },
    power: { en: 'Body-mounted solar cells, about 90 W', my: 'ကိုယ်ထည်ပေါ် ဆိုလာဆဲလ်များ၊ ၉၀ W ခန့်' },
    technology: {
      en: 'Mio is spin-stabilised, rotating once every 4 seconds so its magnetometer boom can sweep through Mercury\'s magnetic field. During the eight-year cruise it hid inside the MOSIF sunshield on top of the BepiColombo stack; after separating in December 2026 it generated its own power for the first time. Its 590 x 11,640 km orbit takes 9.3 hours.',
      my: 'Mio ဟာ ၄ စက္ကန့်တစ်ပတ် လည်ပတ်တည်ငြိမ်မှုနဲ့ သွားပြီး သံလိုက်တိုင်းတံက မာကျူရီရဲ့ သံလိုက်စက်ကွင်းကို ဖြတ်သန်းတိုင်းတာနိုင်ပါတယ်။ ရှစ်နှစ်ကြာ ခရီးစဉ်မှာ BepiColombo အစုအဝေးထိပ်က MOSIF နေကာအမိုးအောက် ပုန်းခိုခဲ့ပြီး ၂၀၂၆ ဒီဇင်ဘာမှာ ခွဲထွက်ပြီးနောက် ပထမဆုံးအကြိမ် ကိုယ့်စွမ်းအင် ကိုယ်ထုတ်နိုင်ခဲ့ပါတယ်။ ၅၉၀ × ၁၁,၆၄၀ ကီလိုမီတာ ပတ်လမ်းက ၉.၃ နာရီ ကြာပါတယ်။',
    },
  },
};

export const MERCURY_SPACECRAFT_CONTENT: SpacecraftContent[] = MERCURY_CRAFT.map((craft) => ({
  ...MERCURY_SPECS[craft.id],
  id: craft.id,
  agency: craft.agency,
  statusDetail: craft.status,
  overview: craft.overview,
  history: craft.history,
  timeline: craft.timeline,
  instruments: craft.instruments,
  discoveries: craft.discoveries,
  funFacts: craft.facts,
  sources: craft.sources,
}));


/**
 * Venus craft content adapted from src/data/venus.ts (deep bilingual
 * history written for v2.0) into the spacecraft content structure.
 */
const VENUS_SPECS: Record<
  VenusCraftId,
  Pick<
    SpacecraftContent,
    | 'name'
    | 'launchDate'
    | 'launchVehicle'
    | 'launchSite'
    | 'missionType'
    | 'destination'
    | 'status'
    | 'massKg'
    | 'size'
    | 'power'
    | 'technology'
  >
> = {
  venera: {
    name: { en: 'Venera Landers (7, 9, 13…)', my: 'Venera ဆင်းသက်ယာဉ်များ (၇၊ ၉၊ ၁၃…)' },
    launchDate: '1970-08-17',
    launchVehicle: { en: 'Molniya-M (Venera 7); Proton-K (Venera 9/13 series)', my: 'Molniya-M (Venera 7)၊ Proton-K (Venera 9/13 စီးရီး)' },
    launchSite: { en: 'Baikonur Cosmodrome, USSR', my: 'ဆိုဗီယက် Baikonur Cosmodrome' },
    missionType: { en: 'Venus landers (first surface data and photographs)', my: 'သောကြာဂြိုဟ် ဆင်းသက်ယာဉ်များ (ပထမဆုံး မျက်နှာပြင် အချက်အလက်နှင့် ဓာတ်ပုံများ)' },
    destination: { en: 'Venus surface (landings 1970-1982)', my: 'သောကြာဂြိုဟ် မျက်နှာပြင် (၁၉၇၀–၁၉၈၂ ဆင်းသက်မှုများ)' },
    status: 'completed',
    massKg: 4900,
    size: { en: 'Spherical pressure hull about 1 m across on a landing ring (Venera 9-14 type)', my: 'ဆင်းသက်ကွင်းပေါ်တွင် အချင်း ၁ မီတာခန့် လုံးဝိုင်းဖိအားခံကိုယ်ထည် (Venera 9–14 အမျိုးအစား)' },
    power: { en: 'Batteries, pre-cooled before entry; tens of minutes of surface life', my: 'ဘက်ထရီများ၊ မဝင်ခင် အအေးခံထားပြီး မျက်နှာပြင်တွင် မိနစ်ဆယ်ချီ ခံပါတယ်' },
    technology: {
      en: 'The landers were spherical titanium pressure hulls, cooled before entry so the electronics could survive 465 °C and 92 bar for as long as possible. A parachute slowed the early descent, then was cut away because the dense air alone braked the fall. A crushable landing ring absorbed touchdown, and instruments poked through sealed ports.',
      my: 'ဆင်းသက်ယာဉ်တွေဟာ လုံးဝိုင်းတဲ့ တိုင်တေနီယမ် ဖိအားခံကိုယ်ထည်တွေ ဖြစ်ပြီး အီလက်ထရွန်းနစ်တွေ ၄၆၅ °C နဲ့ ၉၂ bar ကို တတ်နိုင်သမျှ ကြာကြာ ခံနိုင်အောင် မဝင်ခင် အအေးခံထားပါတယ်။ လေထီးက အစောပိုင်း ဆင်းသက်မှုကို နှေးစေပြီး လေထုသိပ်သည်းဆကြောင့် နောက်ပိုင်းမှာ လေထီးကို ဖြုတ်ချခဲ့ပါတယ်။ ဆင်းသက်ကွင်းက တိုက်မိမှုကို စုပ်ယူပေးပြီး ကိရိယာတွေက ပိတ်ထားတဲ့ အပေါက်တွေကနေ ထွက်လာပါတယ်။',
    },
  },
  magellan: {
    name: { en: 'Magellan', my: 'Magellan (မက်ဂျယ်လန်)' },
    launchDate: '1989-05-04',
    launchVehicle: { en: 'Space Shuttle Atlantis (STS-30) with IUS booster', my: 'Space Shuttle Atlantis (STS-30) နှင့် IUS booster' },
    launchSite: { en: 'Kennedy Space Center, USA', my: 'အမေရိကန် Kennedy Space Center' },
    missionType: { en: 'Venus radar-mapping orbiter', my: 'သောကြာဂြိုဟ် ရေဒါမြေပုံဆွဲ ပတ်လမ်းယာဉ်' },
    destination: { en: 'Venus polar orbit (1990-1994)', my: 'သောကြာဂြိုဟ် ဝင်ရိုးစွန်းပတ်လမ်း (၁၉၉၀–၁၉၉၄)' },
    status: 'completed',
    massKg: 3445,
    size: { en: '3.7 m dish antenna; solar panels span about 9.2 m', my: 'ပန်းကန်အင်တင်နာ ၃.၇ မီတာ၊ ဆိုလာပြားများ အကျယ် ၉.၂ မီတာခန့်' },
    power: { en: 'Two solar panels, about 1,027 W', my: 'ဆိုလာပြား နှစ်ချပ်၊ ၁,၀၂၇ W ခန့်' },
    technology: {
      en: 'Magellan reused spare parts: its 3.7-metre dish came from Voyager and its bus from Galileo. The synthetic aperture radar imaged one strip of ground per orbit, then the craft turned to beam the data to Earth. Later it used aerobraking — dipping into the upper atmosphere — to circularise its orbit for gravity mapping, a first for a planetary mission.',
      my: 'Magellan က အပိုပစ္စည်းတွေ ပြန်သုံးထားပါတယ် — ၃.၇ မီတာ ပန်းကန်က Voyager က၊ ကိုယ်ထည်က Galileo က ဖြစ်ပါတယ်။ ရေဒါက ပတ်လမ်းတစ်ပတ်တိုင်းမှာ မြေပုံအမြှောင်းတစ်ခု ရိုက်ပြီး ယာဉ်က လှည့်ပြီး ကမ္ဘာကို ပို့ရပါတယ်။ နောက်ပိုင်းမှာ လေထုအပေါ်လွှာကို ပွတ်တိုက်ပြီး ပတ်လမ်းကို လုံးဝိုင်းအောင် လုပ်ခဲ့တာက ဂြိုဟ်ခရီးစဉ်မှာ ပထမဆုံး ဖြစ်ပါတယ်။',
    },
  },
  'venus-express': {
    name: { en: 'Venus Express', my: 'Venus Express (ဗီးနပ်စ် အက်စ်ပရက်စ်)' },
    launchDate: '2005-11-09',
    launchVehicle: { en: 'Soyuz-Fregat', my: 'Soyuz-Fregat ဒုံးပျံ' },
    launchSite: { en: 'Baikonur Cosmodrome, Kazakhstan', my: 'ကာဇက်စတန် Baikonur Cosmodrome' },
    missionType: { en: 'Venus atmosphere and cloud orbiter', my: 'သောကြာဂြိုဟ် လေထုနှင့် တိမ် လေ့လာရေး ပတ်လမ်းယာဉ်' },
    destination: { en: 'Venus polar orbit (2006-2014)', my: 'သောကြာဂြိုဟ် ဝင်ရိုးစွန်းပတ်လမ်း (၂၀၀၆–၂၀၁၄)' },
    status: 'completed',
    massKg: 1240,
    size: { en: 'Body about 1.5 x 1.8 x 1.4 m; solar wings span 8.7 m', my: 'ကိုယ်ထည် ၁.၅ × ၁.၈ × ၁.၄ မီတာခန့်၊ ဆိုလာတောင်ပံများ အကျယ် ၈.၇ မီတာ' },
    power: { en: 'Two solar wings, about 1,100 W at Venus', my: 'ဆိုလာတောင်ပံ နှစ်ခု၊ သောကြာဂြိုဟ်တွင် ၁,၁၀၀ W ခန့်' },
    technology: {
      en: 'Venus Express reused the Mars Express bus and spare instruments, but needed a stronger heat shield and radiators for sunlight twice as strong as at Mars. Its 24-hour polar ellipse dipped to 250 km over the north pole and swung out to 66,000 km over the south, giving both close-ups and whole-planet views.',
      my: 'Venus Express က Mars Express ရဲ့ ကိုယ်ထည်နဲ့ အပိုကိရိယာတွေ ပြန်သုံးထားပေမဲ့ အင်္ဂါဂြိုဟ်ထက် နှစ်ဆ ပြင်းတဲ့ နေရောင်အတွက် အပူကာနဲ့ အပူစွန့်ပြားတွေ ပိုခိုင်အောင် လုပ်ခဲ့ရပါတယ်။ ၂၄ နာရီ ဝင်ရိုးစွန်း ဘဲဥပုံပတ်လမ်းက မြောက်ဝင်ရိုးစွန်းအနီး ၂၅၀ ကီလိုမီတာအထိ နိမ့်ဆင်းပြီး တောင်ဘက်မှာ ၆၆,၀၀၀ ကီလိုမီတာအထိ ဝေးသွားတာကြောင့် အနီးကပ်မြင်ကွင်းရော ဂြိုဟ်တစ်ခုလုံး မြင်ကွင်းပါ ရခဲ့ပါတယ်။',
    },
  },
  akatsuki: {
    name: { en: 'Akatsuki (Venus Climate Orbiter)', my: 'Akatsuki (သောကြာဂြိုဟ် ရာသီဥတု ပတ်လမ်းယာဉ်)' },
    launchDate: '2010-05-20',
    launchVehicle: { en: 'H-IIA', my: 'H-IIA ဒုံးပျံ' },
    launchSite: { en: 'Tanegashima Space Center, Japan', my: 'ဂျပန် Tanegashima Space Center' },
    missionType: { en: 'Venus climate and cloud orbiter', my: 'သောကြာဂြိုဟ် ရာသီဥတုနှင့် တိမ် လေ့လာရေး ပတ်လမ်းယာဉ်' },
    destination: { en: 'Venus equatorial orbit (2015-2024 contact)', my: 'သောကြာဂြိုဟ် အီကွေတာပတ်လမ်း (၂၀၁၅–၂၀၂၄ အဆက်အသွယ်)' },
    status: 'completed',
    massKg: 517,
    size: { en: 'Body about 1.04 x 1.45 x 1.40 m; two solar paddles', my: 'ကိုယ်ထည် ၁.၀၄ × ၁.၄၅ × ၁.၄၀ မီတာခန့်၊ ဆိုလာပြား နှစ်ချပ်' },
    power: { en: 'Two solar paddles, about 1,200 W at Venus', my: 'ဆိုလာပြား နှစ်ချပ်၊ သောကြာဂြိုဟ်တွင် ၁,၂၀၀ W ခန့်' },
    technology: {
      en: 'After its main engine failed in 2010, Akatsuki survived five years in solar orbit, shedding fuel to lighten itself, then entered Venus orbit in 2015 using only its small attitude-control thrusters. Its wide equatorial orbit let its cameras watch the clouds continuously for long stretches, ideal for tracking the super-rotating winds.',
      my: '၂၀၁၀ မှာ အဓိကအင်ဂျင် ပျက်စီးပြီးနောက် Akatsuki ဟာ နေပတ်လမ်းထဲမှာ ငါးနှစ်ကြာ အသက်ရှင်ခဲ့ပြီး လောင်စာ စွန့်ထုတ်ကာ ကိုယ်အလေးချိန် လျှော့ခဲ့ပါတယ်။ ၂၀၁၅ မှာ သေးငယ်တဲ့ ထိန်းချုပ်အင်ဂျင်တွေနဲ့ပဲ ပတ်လမ်းထဲ ဝင်နိုင်ခဲ့ပါတယ်။ ကျယ်ပြန့်တဲ့ အီကွေတာပတ်လမ်းက ကင်မရာတွေကို တိမ်တွေကို ကြာကြာ ဆက်တိုက် ကြည့်နိုင်စေပြီး လေပြင်းတွေကို ခြေရာခံဖို့ အကောင်းဆုံး ဖြစ်ခဲ့ပါတယ်။',
    },
  },
  'pioneer-venus': {
    name: { en: 'Pioneer Venus Orbiter', my: 'Pioneer Venus ပတ်လမ်းယာဉ်' },
    launchDate: '1978-05-20',
    launchVehicle: { en: 'Atlas-Centaur', my: 'Atlas-Centaur ဒုံးပျံ' },
    launchSite: { en: 'Cape Canaveral, USA', my: 'အမေရိကန် Cape Canaveral' },
    missionType: { en: 'Venus orbiter plus atmosphere probes', my: 'သောကြာဂြိုဟ် ပတ်လမ်းယာဉ်နှင့် လေထုစူးစမ်းယာဉ်များ' },
    destination: { en: 'Venus orbit (1978-1992)', my: 'သောကြာဂြိုဟ်ပတ်လမ်း (၁၉၇၈–၁၉၉၂)' },
    status: 'completed',
    massKg: 582,
    size: { en: 'Cylinder 2.5 m across and 1.2 m tall, solar cells on its sides', my: 'အချင်း ၂.၅ မီတာ၊ အမြင့် ၁.၂ မီတာ ဆလင်ဒါ၊ ဘေးပတ်လည်တွင် ဆိုလာဆဲလ်များ' },
    power: { en: 'Body-mounted solar cells, about 312 W', my: 'ကိုယ်ထည်ပေါ် ဆိုလာဆဲလ်များ၊ ၃၁၂ W ခန့်' },
    technology: {
      en: 'The spin-stabilised orbiter carried a radar altimeter that mapped surface heights through the clouds, while its companion Multiprobe dropped four probes through the atmosphere at different places and times of day. Together they gave the first global picture of Venus\'s terrain and air.',
      my: 'လည်ပတ်တည်ငြိမ်မှုနဲ့ သွားတဲ့ ပတ်လမ်းယာဉ်မှာ တိမ်တွေကို ဖောက်ပြီး မျက်နှာပြင် အမြင့်တွေ မြေပုံဆွဲနိုင်တဲ့ ရေဒါအမြင့်တိုင်းကိရိယာ ပါပြီး အဖော် Multiprobe ယာဉ်က စူးစမ်းယာဉ် လေးစင်းကို နေရာအမျိုးမျိုးနဲ့ အချိန်အမျိုးမျိုးမှာ လေထုထဲ လွှတ်ချခဲ့ပါတယ်။ နှစ်စင်းပေါင်းပြီး သောကြာဂြိုဟ်ရဲ့ မြေပြင်နဲ့ လေထု ပုံရိပ်တစ်ခုလုံးကို ပထမဆုံး ပေးနိုင်ခဲ့ပါတယ်။',
    },
  },
  'mariner-2': {
    name: { en: 'Mariner 2', my: 'Mariner 2 (မာရီနာ ၂)' },
    launchDate: '1962-08-27',
    launchVehicle: { en: 'Atlas-Agena', my: 'Atlas-Agena ဒုံးပျံ' },
    launchSite: { en: 'Cape Canaveral, USA', my: 'အမေရိကန် Cape Canaveral' },
    missionType: { en: 'Venus flyby probe', my: 'သောကြာဂြိုဟ် ဖြတ်ပျံလေ့လာရေးယာဉ်' },
    destination: { en: 'Venus flyby (14 Dec 1962)', my: 'သောကြာဂြိုဟ် ဖြတ်ပျံ (၁၉၆၂ ဒီဇင်ဘာ ၁၄)' },
    status: 'completed',
    massKg: 203,
    size: { en: '3.66 m tall; solar panels span about 5.05 m', my: 'အမြင့် ၃.၆၆ မီတာ၊ ဆိုလာပြားများ အကျယ် ၅.၀၅ မီတာခန့်' },
    power: { en: 'Two solar panels, about 220 W', my: 'ဆိုလာပြား နှစ်ချပ်၊ ၂၂၀ W ခန့်' },
    technology: {
      en: 'Mariner 2 was adapted from the Ranger lunar probes in a hurry after its twin was lost. It carried no camera — microwave and infrared radiometers measured the heat beneath the clouds during a 42-minute flyby, and a magnetometer searched for a magnetic field. It was the first successful interplanetary mission.',
      my: 'Mariner 2 ကို အမွှာယာဉ် ပျက်စီးပြီးနောက် Ranger လေ့လာရေးယာဉ်တွေကနေ အမြန် ပြင်ဆင်တည်ဆောက်ခဲ့တာပါ။ ကင်မရာ မပါဘဲ မိုက်ခရိုဝေ့ဖ်နဲ့ အနီအောက် ရေဒီယိုမီတာတွေက ၄၂ မိနစ် ဖြတ်ပျံမှုမှာ တိမ်အောက်က အပူကို တိုင်းတာခဲ့ပြီး သံလိုက်တိုင်းကိရိယာက သံလိုက်စက်ကွင်း ရှာခဲ့ပါတယ်။ ပထမဆုံး အောင်မြင်တဲ့ ဂြိုဟ်ခရီးစဉ် ဖြစ်ပါတယ်။',
    },
  },
};

export const VENUS_SPACECRAFT_CONTENT: SpacecraftContent[] = VENUS_CRAFT.map((craft) => ({
  ...VENUS_SPECS[craft.id],
  id: craft.id,
  agency: craft.agency,
  statusDetail: craft.status,
  overview: craft.overview,
  history: craft.history,
  timeline: craft.timeline,
  instruments: craft.instruments,
  discoveries: craft.discoveries,
  funFacts: craft.facts,
  sources: craft.sources,
}));

export const MARS_SPACECRAFT_CONTENT: SpacecraftContent[] = MARS_CRAFT.map((craft) => ({
  id: craft.id,
  name: craft.name,
  agency: craft.agency,
  launchDate: craft.timeline[0]?.date ?? '',
  launchVehicle: { en: 'See timeline', my: 'အချိန်ဇယားမှာ ကြည့်ပါ' },
  launchSite: { en: 'See timeline', my: 'အချိန်ဇယားမှာ ကြည့်ပါ' },
  missionType: craft.orbitLabel,
  destination: { en: 'Mars', my: 'အင်္ဂါဂြိုဟ်' },
  status: /operating|working/i.test(craft.status.en) ? 'active' : 'completed',
  statusDetail: craft.status,
  massKg: 0,
  size: { en: `Orbit: ${craft.altitude.en}`, my: `ပတ်လမ်း — ${craft.altitude.my}` },
  power: { en: `Period: ${craft.period.en}`, my: `တစ်ပတ်ကြာချိန် — ${craft.period.my}` },
  overview: craft.overview,
  history: craft.history,
  timeline: craft.timeline,
  instruments: craft.instruments,
  discoveries: craft.discoveries,
  technology: craft.overview,
  funFacts: craft.facts,
  sources: craft.sources,
}));


/** v4.0 outer/Sun/Titan/Moon craft content adapted to SpacecraftContent. */
export const OUTER_SPACECRAFT_CONTENT: SpacecraftContent[] = ALL_NEW_CRAFT.map((craft: OuterCraft) => ({
  id: craft.id,
  name: craft.name,
  agency: craft.agency,
  launchDate: craft.launchDate,
  launchVehicle: { en: 'See timeline', my: 'အချိန်ဇယားမှာ ကြည့်ပါ' },
  launchSite: { en: 'See timeline', my: 'အချိန်ဇယားမှာ ကြည့်ပါ' },
  missionType: { en: craft.bodies.join(' / '), my: craft.bodies.join(' / ') },
  destination: { en: craft.bodies.join(' / '), my: craft.bodies.join(' / ') },
  status: craft.status === 'planned' || craft.status === 'concept' ? 'en-route' : craft.status,
  statusDetail: craft.statusDetail,
  massKg: 0,
  size: { en: 'See history', my: 'သမိုင်းမှာ ကြည့်ပါ' },
  power: { en: 'See history', my: 'သမိုင်းမှာ ကြည့်ပါ' },
  overview: craft.overview,
  history: craft.history,
  timeline: craft.timeline,
  instruments: craft.instruments,
  discoveries: craft.discoveries,
  technology: craft.overview,
  funFacts: craft.facts,
  sources: craft.sources,
}));

export const SPACECRAFT_BY_ID: Record<string, SpacecraftContent> = Object.fromEntries(
  [...SPACECRAFT_CONTENT, ...MERCURY_SPACECRAFT_CONTENT, ...VENUS_SPACECRAFT_CONTENT, ...VENUS_LANDER_CONTENT, ...MARS_SPACECRAFT_CONTENT, ...MARS_LANDER_CONTENT, ...OUTER_SPACECRAFT_CONTENT].map((craft) => [craft.id, craft]),
);

/** Gallery order = registry order, with content attached. */
export const SPACECRAFT_LIST: { def: SpacecraftDef; content: SpacecraftContent }[] =
  SPACECRAFT_DEFS.filter((def) => SPACECRAFT_BY_ID[def.id]).map((def) => ({
    def,
    content: SPACECRAFT_BY_ID[def.id],
  }));

/** Planet context for spacecraft browsing (v2.4): inside a planet hub only
 *  that planet's craft are listed; the top gallery/search stay global. */
export type SpacecraftPlanetScope = 'earth' | 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'sun' | 'moon';

export const PLANET_SPACECRAFT_IDS: Record<SpacecraftPlanetScope, string[]> = {
  earth: ['iss', 'tiangong', 'hubble'],
  mercury: MERCURY_CRAFT.map((craft) => craft.id),
  venus: [
    ...VENUS_CRAFT.filter((craft) => craft.id !== 'venera').map((craft) => craft.id),
    ...VENUS_LANDERS.map((lander) => lander.id),
  ],
  mars: [
    ...MARS_CRAFT.map((craft) => craft.id),
    ...MARS_LANDERS.map((lander) => lander.id),
  ],
  jupiter: OUTER_BODIES.jupiter.craftIds,
  saturn: OUTER_BODIES.saturn.craftIds,
  uranus: OUTER_BODIES.uranus.craftIds,
  neptune: OUTER_BODIES.neptune.craftIds,
  sun: OUTER_BODIES.sun.craftIds,
  moon: [...MOON_SURFACE.craftIds, 'lro', 'ladee', 'clementine'],
};

export function spacecraftListForScope(scope: SpacecraftPlanetScope | null) {
  if (!scope) return SPACECRAFT_LIST;
  const ids = new Set(PLANET_SPACECRAFT_IDS[scope]);
  return SPACECRAFT_LIST.filter(({ def }) => ids.has(def.id));
}

/** Titan/Moon surface craft studied on the surface itself (v4.0). */
export const TITAN_LANDER_IDS = ['huygens', 'dragonfly'];
export const MOON_LANDER_IDS = MOON_SURFACE.craftIds;
export const isTitanLanderId = (id: string | null): id is string => Boolean(id && TITAN_LANDER_IDS.includes(id));
export const isMoonLanderId = (id: string | null): id is string => Boolean(id && MOON_LANDER_IDS.includes(id));
