import { SPACECRAFT_CONTENT, type SpacecraftContent } from './spacecraftContent';
import { MERCURY_CRAFT, type MercuryCraftId } from './mercury';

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
  slotLabel?: { en: string; my: string };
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
    model: null,
    modelSlot: true,
    slotLabel: { en: 'BepiColombo Mio — model coming', my: 'BepiColombo Mio — model လာမည်' },
    modelScale: 1,
    extent: 0.48,
    height: 0.34,
    yaw: 0.4,
    accent: '#f472b6',
    credit: {
      en: 'Information: JAXA / ESA / Wikipedia — 3D model slot, model coming',
      my: 'အချက်အလက် — JAXA / ESA / Wikipedia · 3D model နေရာ — model လာမည်',
    },
  },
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

export const SPACECRAFT_BY_ID: Record<string, SpacecraftContent> = Object.fromEntries(
  [...SPACECRAFT_CONTENT, ...MERCURY_SPACECRAFT_CONTENT].map((craft) => [craft.id, craft]),
);

/** Gallery order = registry order, with content attached. */
export const SPACECRAFT_LIST: { def: SpacecraftDef; content: SpacecraftContent }[] =
  SPACECRAFT_DEFS.filter((def) => SPACECRAFT_BY_ID[def.id]).map((def) => ({
    def,
    content: SPACECRAFT_BY_ID[def.id],
  }));
