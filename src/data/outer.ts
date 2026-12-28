// Outer-system + Sun explorer content for v4.0 (Jupiter, Saturn, Uranus,
// Neptune, Sun), plus Titan surface content and Moon surface craft.
// Bilingual (Burmese first, English second), following src/data/mars.ts.
// Facts checked December 2026 against NASA / ESA / ISRO / CNSA / JAXA pages
// and Wikipedia. Moon counts move whenever the IAU recognises a new batch:
// the widely cited NASA fact-sheet tally (March 2025) is Jupiter 95,
// Saturn 274, Uranus 28, Neptune 16; Uranus gained a 29th moon (S/2025 U1,
// found in Webb images from February 2025, announced August 2025), and
// further 2026 announcements have raised the announced Jupiter and Saturn
// totals again. Counts below are therefore written as "at least" with dates.
//
// Craft id reuse: voyager-1, voyager-2, juno, europa-clipper, new-horizons,
// cassini and parker already have deep content in spacecraftContent.ts
// (SPACECRAFT_CONTENT) and real GLB models, so they are referenced by id in
// each body craftIds list and NOT duplicated here. Every other craft entry
// in OUTER_CRAFT / MOON_CRAFT is a new unique id. Pioneer 11 visited both
// Jupiter and Saturn, so its single entry is referenced by both bodies.
// Lucy never flies close past Jupiter itself: it visits the Trojan asteroid
// swarms that share Jupiter orbit, and is listed under Jupiter for that.
// Parker Solar Probe is the existing 'parker' id (PSP = same craft).
//
// Adapter note: OuterCraft mirrors SpacecraftContent fields (id, name,
// agency, launchDate, overview, history, timeline, instruments,
// discoveries, sources) with two extensions — status may also be 'planned'
// or 'concept' (map to 'en-route' for SpacecraftContent), and 'facts' maps
// to SpacecraftContent.funFacts. statusDetail maps across unchanged.
import type { LocalizedText } from './spacecraftContent';

export type { LocalizedText };

export type OuterBodyId = 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'sun';
// 'surface' is only meaningful for Saturn (Titan). Other bodies omit it
// from their hub cards; the Sun also omits 'moons'.
export type OuterView = 'info' | 'layers' | 'orbit' | 'surface' | 'spacecraft' | 'moons';

const t = (my: string, en: string): LocalizedText => ({ my, en });

export interface OuterSection {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface OuterLayer {
  id: string;
  name: LocalizedText;
  /** Depth below the visible surface (cloud tops / photosphere). */
  depth: LocalizedText;
  thickness: LocalizedText;
  composition: LocalizedText;
  temperature: LocalizedText;
  state: LocalizedText;
  body: LocalizedText;
  color: string;
  /** Outer radius of the layer as a fraction of the body radius.
   *  Can exceed 1 for the Sun corona / chromosphere. Interior values for
   *  the giant planets are model estimates, not measured boundaries. */
  radiusFrac: number;
}

export interface OuterBody {
  id: OuterBodyId;
  name: LocalizedText;
  accent: string;
  hub: { view: OuterView; title: LocalizedText; hint: LocalizedText }[];
  info: OuterSection[];
  facts: { label: LocalizedText; value: LocalizedText }[];
  layers: OuterLayer[];
  moons: OuterSection[];
  /** Craft ids for this body, including reused ids from spacecraftContent. */
  craftIds: string[];
  sources: { label: string; url: string }[];
}

export type OuterCraftStatus = 'active' | 'completed' | 'en-route' | 'planned' | 'concept';

export interface OuterCraft {
  id: string;
  name: LocalizedText;
  agency: LocalizedText;
  launchDate: string;
  status: OuterCraftStatus;
  statusDetail: LocalizedText;
  /** Which explorer(s) this craft belongs to. */
  bodies: (OuterBodyId | 'titan' | 'moon')[];
  overview: LocalizedText;
  history: LocalizedText;
  timeline: { date: string; title: LocalizedText; body: LocalizedText }[];
  instruments: { name: LocalizedText; body: LocalizedText }[];
  discoveries: LocalizedText[];
  facts: LocalizedText[];
  sources: { label: string; url: string }[];
}

interface OuterCraftSpec extends Omit<OuterCraft, 'sources'> {
  wiki: string;
  sources?: { label: string; url: string }[];
}

const craft = (spec: OuterCraftSpec): OuterCraft => {
  const { wiki, sources, ...rest } = spec;
  return {
    ...rest,
    sources: [
      { label: `Wikipedia — ${spec.name.en.replace(/ \(.*\)/, '')}`, url: `https://en.wikipedia.org/wiki/${wiki}` },
      ...(sources ?? []),
    ],
  };
};

const NASA = t('NASA (အမေရိကန်)', 'NASA (United States)');
const ESA = t('ESA (ဥရောပ)', 'ESA (Europe)');

/** Ids whose deep content already lives in SPACECRAFT_CONTENT — do not duplicate. */
export const OUTER_REUSED_CRAFT_IDS = [
  'voyager-1',
  'voyager-2',
  'juno',
  'europa-clipper',
  'new-horizons',
  'cassini',
  'parker',
] as const;

/** Real GLB models that already exist in public/models; null = labelled
 *  model slot (never a procedural fake, per William instruction). */
export const OUTER_MODEL_FILES: Record<string, string | null> = {
  'voyager-1': '/models/voyager.glb',
  'voyager-2': '/models/voyager.glb',
  juno: '/models/juno.glb',
  'europa-clipper': '/models/europa-clipper.glb',
  'new-horizons': '/models/new-horizons.glb',
  cassini: '/models/cassini.glb',
  parker: '/models/parker.glb',
};

// ===================================================================== JUPITER

const JUPITER: OuterBody = {
  id: 'jupiter',
  name: t('ကြာသပတေးဂြိုဟ် (Jupiter)', 'Jupiter'),
  accent: '#e0a458',
  hub: [
    { view: 'info', title: t('ကြာသပတေးဂြိုဟ် အချက်အလက်', 'Jupiter Facts'), hint: t('အကြီးဆုံးဂြိုဟ်၊ မုန်တိုင်းဧရာမနဲ့ သံလိုက်စက်ကွင်း အင်အားအကြီးဆုံး', 'The biggest planet, a giant storm and the strongest magnetic field') },
    { view: 'layers', title: t('အတွင်းလွှာများ', 'Interior Layers'), hint: t('တိမ်တွေကနေ သတ္တုဟိုက်ဒရိုဂျင်နဲ့ ပျံ့နှံ့နေတဲ့ အူတိုင်အထိ', 'From the clouds through metallic hydrogen to a fuzzy core') },
    { view: 'orbit', title: t('ပတ်လမ်းထဲက ယာဉ်များ', 'In Orbit Now'), hint: t('Juno အလုပ်လုပ်နေဆဲ၊ Europa Clipper နဲ့ JUICE လာနေဆဲ', 'Juno still working; Europa Clipper and JUICE on their way') },
    { view: 'spacecraft', title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'), hint: t('Pioneer ကနေ Galileo၊ Voyager နဲ့ အနာဂတ် မစ်ရှင်များအထိ', 'From Pioneer and Voyager to Galileo and the missions coming next') },
    { view: 'moons', title: t('လများ — Galileo လလေးစင်း', 'Moons — the Galilean Four'), hint: t('မီးတောင်လ Io၊ သမုဒ္ဒရာလ Europa နဲ့ အကြီးဆုံး Ganymede', 'Volcanic Io, ocean Europa and giant Ganymede') },
  ],
  info: [
    {
      id: 'biggest',
      title: t('နေအဖွဲ့အစည်းရဲ့ ဘုရင်', 'King of the Solar System'),
      body: t(
        'ကြာသပတေးဂြိုဟ်ဟာ အခြားဂြိုဟ်အားလုံး ပေါင်းတာထက် နှစ်ဆခွဲခန့် ပိုလေးပါတယ်။ အချင်း ၁၄၂,၉၈၄ ကီလိုမီတာ ရှိပြီး ကမ္ဘာ ၁,၃၀၀ ကျော် ထည့်လို့ရတဲ့ ထုထည် ရှိပါတယ်။ ဒါပေမဲ့ အများစုက ဟိုက်ဒရိုဂျင်နဲ့ ဟီလီယမ် ဓာတ်ငွေ့တွေ ဖြစ်တာကြောင့် မျက်နှာပြင် အစိုင်အခဲ မရှိပါဘူး — ဆင်းသက်စရာ မြေပြင် မရှိတဲ့ ဂြိုဟ် ဖြစ်ပါတယ်။\n\nဂြိုဟ်ဟာ ၉ နာရီ ၅၆ မိနစ်နဲ့ တစ်ပတ် လည်ပတ်ပြီး ဂြိုဟ်တွေထဲမှာ အမြန်ဆုံး ဖြစ်ပါတယ်။ ဒီအမြန်နှုန်းကြောင့် အီကွေတာမှာ ဖောင်းထွက်ပြီး ဝင်ရိုးစွန်းတွေမှာ ပြားသွားပါတယ်။ တစ်နှစ်ကတော့ ကမ္ဘာနှစ် ၁၁.၉ နှစ် ကြာပါတယ်။ အရွယ်အစား အနည်းငယ် ပိုကြီးခဲ့ရင် အတွင်းပိုင်းမှာ နျူကလီးယား ပေါင်းစပ်မှု စတင်ပြီး ကြယ်တစ်စင်း ဖြစ်လာနိုင်ခဲ့ပေမဲ့ အခုထုထည်က အဲဒီအဆင့်ရဲ့ အပုံရှစ်ဆယ်ပုံတစ်ပုံခန့်ပဲ ရှိပါတယ်။',
        'Jupiter is about two and a half times as massive as all the other planets combined. It is 142,984 km across, with room for more than 1,300 Earths inside. Yet most of it is hydrogen and helium gas, so it has no solid surface — there is nowhere to land.\n\nIt spins once every 9 hours 56 minutes, the fastest of any planet, which bulges its equator and flattens its poles. A year lasts 11.9 Earth years. Had it grown far larger, fusion could have lit it as a star, but its mass is only about one eightieth of what that would need.',
      ),
    },
    {
      id: 'great-red-spot',
      title: t('Great Red Spot — နှစ်ရာချီ မုန်တိုင်း', 'The Great Red Spot — a centuries-old storm'),
      body: t(
        'Great Red Spot ဟာ ကမ္ဘာတစ်လုံးစာခန့် ကြီးမားတဲ့ မုန်တိုင်းကြီး ဖြစ်ပြီး အနည်းဆုံး နှစ်ပေါင်း ၁၉၀ ကျော် တည်ရှိနေခဲ့ပါတယ်။ အကျယ် ၁၆,၀၀၀ ကီလိုမီတာခန့် ရှိပြီး လေတိုက်နှုန်းက တစ်နာရီကို ၄၀၀ ကီလိုမီတာကျော် ရှိပါတယ်။ အနီရောင်ရဲ့ အကြောင်းရင်းကို အတိအကျ မသိရသေးပေမဲ့ နေရောင်ခြည်က တိမ်အပေါ်လွှာထဲက ဓာတုပစ္စည်းတွေကို ပြောင်းလဲပေးလို့ ဖြစ်နိုင်ပါတယ်။\n\nဒီမုန်တိုင်းဟာ တဖြည်းဖြည်း သေးငယ်လာနေပါတယ်။ ၁၈၀၀ ပြည့်နှစ်တွေမှာ အကျယ် ၄၀,၀၀၀ ကီလိုမီတာခန့် ရှိခဲ့ရာကနေ အခု ထက်ဝက်ကျော် လျော့နည်းသွားပါပြီ။ တစ်ချိန်မှာ ပျောက်ကွယ်သွားမလားဆိုတာ မသိရသေးပါဘူး။ Juno ယာဉ်က ဒီမုန်တိုင်းရဲ့ အမြစ်တွေဟာ တိမ်အောက် ကီလိုမီတာ ၃၀၀ ကျော်အထိ နက်ကြောင်း တိုင်းတာခဲ့ပါတယ်။',
        'The Great Red Spot is a storm about the size of Earth that has lasted at least 190 years. It is roughly 16,000 km wide, with winds above 400 km/h. Its red colour is not fully explained, but sunlight probably alters chemicals high in the clouds.\n\nThe storm is slowly shrinking: it spanned about 40,000 km in the 1800s and has lost more than half its width. Whether it will one day vanish is unknown. The Juno spacecraft measured its roots reaching more than 300 km below the cloud tops.',
      ),
    },
    {
      id: 'bands',
      title: t('အစင်းကြောင်းများနဲ့ လေပြင်းများ', 'Bands and jet streams'),
      body: t(
        'ကြာသပတေးဂြိုဟ်ရဲ့ အစင်းကြောင်းတွေဟာ ဆန့်ကျင်ဘက် ဦးတည်ချက်တွေကို စီးဆင်းနေတဲ့ လေပြင်းခါးပတ်တွေ ဖြစ်ပါတယ်။ အလင်းရောင် ဇုန်တွေမှာ အမိုးနီးယား ရေခဲတိမ်တွေ မြင့်တက်နေပြီး အမှောင်ခါးပတ်တွေမှာတော့ လေက အောက်ကို ဆင်းနေလို့ ပိုနက်တဲ့ အလွှာတွေကို မြင်ရပါတယ်။ အီကွေတာလေပြင်းက တစ်နာရီ ၅၀၀ ကီလိုမီတာကျော် တိုက်ခတ်ပါတယ်။\n\nJuno ရဲ့ တိုင်းတာမှုတွေအရ ဒီလေပြင်းတွေဟာ မျက်နှာပြင်အနီးမှာပဲ မဟုတ်ဘဲ ကီလိုမီတာ ၃,၀၀၀ ခန့် နက်တဲ့အထိ ဆက်ရှိနေပြီး ဂြိုဟ်ရဲ့ ဆွဲငင်အားကိုတောင် အနည်းငယ် ပြောင်းလဲစေပါတယ်။ ဝင်ရိုးစွန်းတွေမှာတော့ ပိုထူးဆန်းပါတယ် — မြောက်ဝင်ရိုးစွန်းမှာ ဆိုင်ကလုန်း ရှစ်လုံး၊ တောင်ဝင်ရိုးစွန်းမှာ ငါးလုံး ပုံမှန် ပုံသဏ္ဍာန်နဲ့ လည်ပတ်နေပြီး နှစ်ပေါင်းများစွာ တည်ရှိနေပါတယ်။',
        'The stripes of Jupiter are jet streams flowing in opposite directions. In the pale zones, ammonia ice clouds rise high; in the dark belts, air sinks and we see deeper, warmer layers. The equatorial jet blows faster than 500 km/h.\n\nJuno showed these winds are not skin-deep: they continue about 3,000 km down and even tug measurably on the gravity field. The poles are stranger still — eight cyclones ring the north pole and five ring the south in neat geometric patterns that have lasted for years.',
      ),
    },
    {
      id: 'magnetosphere',
      title: t('ဧရာမ သံလိုက်စက်ကွင်းနဲ့ ဓာတ်ရောင်ခြည်', 'A giant magnetosphere and deadly radiation'),
      body: t(
        'ကြာသပတေးဂြိုဟ်ရဲ့ သံလိုက်စက်ကွင်းဟာ ကမ္ဘာထက် အဆ ၂၀,၀၀၀ ခန့် အားကောင်းပြီး နေအဖွဲ့အစည်းမှာ အကြီးဆုံး အဆောက်အအုံ ဖြစ်ပါတယ်။ နေဘက်မှာ ကီလိုမီတာ သန်းပေါင်းများစွာ ဆန့်ထွက်နေပြီး အမြီးကတော့ စနေဂြိုဟ်ပတ်လမ်းကို ကျော်လွန်သွားပါတယ်။ မျက်စိနဲ့ မြင်နိုင်ရင် လပြည့်ထက် ပိုကြီးနေမှာ ဖြစ်ပါတယ်။\n\nဒီစက်ကွင်းက အားသွင်းအမှုန်တွေကို ဖမ်းယူပြီး ပြင်းထန်တဲ့ ဓာတ်ရောင်ခြည် ခါးပတ်တွေ ဖန်တီးထားပါတယ်။ အနီးကပ် ပတ်လမ်းထဲက လူတစ်ယောက်ဟာ ရက်ပိုင်းအတွင်း အသက်အန္တရာယ်ရှိတဲ့ ဓာတ်ရောင်ခြည် ရရှိမှာ ဖြစ်ပါတယ်။ ဒါကြောင့် Juno နဲ့ Europa Clipper တို့ဟာ ဓာတ်ရောင်ခြည်ကို ရှောင်ဖို့ ရှည်လျားတဲ့ ဘဲဥပုံပတ်လမ်းတွေနဲ့ ပျံသန်းရပြီး အီလက်ထရွန်းနစ်တွေကို တိုင်တေနီယမ် သေတ္တာထဲမှာ ကာကွယ်ထားရပါတယ်။ ဝင်ရိုးစွန်းတွေမှာတော့ အားကောင်းတဲ့ အော်ရိုရာအလင်းတွေ အမြဲတမ်း တောက်ပနေပြီး Io လရဲ့ မီးတောင်တွေက ထွက်တဲ့ ဆာလဖာနဲ့ အောက်ဆီဂျင်အမှုန်တွေက အားဖြည့်ပေးနေပါတယ်။',
        'The magnetic field of Jupiter is about 20,000 times stronger than Earth field, and its magnetosphere is the largest structure in the Solar System. It stretches millions of kilometres toward the Sun and its tail reaches beyond the orbit of Saturn. If we could see it, it would appear larger than the full Moon.\n\nThe field traps charged particles into fierce radiation belts. A person in a close orbit would receive a lethal dose within days, so Juno and Europa Clipper fly long elliptical orbits and shield their electronics in titanium vaults. Powerful auroras glow permanently at the poles, fed by sulfur and oxygen spewed from the volcanoes of Io.',
      ),
    },
    {
      id: 'interior',
      title: t('အတွင်းပိုင်း — သတ္တုဟိုက်ဒရိုဂျင် ပင်လယ်', 'Inside — an ocean of metallic hydrogen'),
      body: t(
        'တိမ်အောက်ကို ဆင်းသွားရင် ဖိအားက ကြီးမားလာပြီး ဟိုက်ဒရိုဂျင်ဟာ အရည်ဖြစ်လာပါတယ်။ ပိုနက်သွားတဲ့အခါ ဖိအားက ကမ္ဘာလေထုဖိအားရဲ့ အဆ သန်းပေါင်းများစွာ ရှိလာပြီး ဟိုက်ဒရိုဂျင်ဟာ လျှပ်စစ်စီးနိုင်တဲ့ သတ္တုအဖြစ် ပြောင်းလဲသွားပါတယ်။ ဒီသတ္တုဟိုက်ဒရိုဂျင် လှုပ်ရှားမှုကပဲ ဧရာမ သံလိုက်စက်ကွင်းကို ဖန်တီးပေးနေတာ ဖြစ်ပါတယ်။\n\nJuno ရဲ့ အကြီးမားဆုံး အံ့ဩစရာတစ်ခုကတော့ အူတိုင်ဟာ သေးငယ်ပြီး သိပ်သည်းတဲ့ ကျောက်လုံး မဟုတ်ဘဲ ဂြိုဟ်အချင်းဝက်ရဲ့ ထက်ဝက်ခန့်အထိ ပျံ့နှံ့နေတဲ့ "မှုန်ဝါးတဲ့ အူတိုင်" ဖြစ်နေတာပါ။ ရှေးဟောင်းတိုက်မိမှုကြီးတစ်ခုက မူလအူတိုင်ကို ဖျက်ဆီးပစ်ခဲ့တာ ဖြစ်နိုင်ပါတယ်။ အတွင်းပိုင်းအပူချိန်က ၂၀,၀၀၀ °C ကျော် ရှိတယ်လို့ ခန့်မှန်းရပါတယ် — နေမျက်နှာပြင်ထက် ပိုပူပါတယ်။',
        'Descending below the clouds, pressure grows until hydrogen becomes a liquid, then, deeper still, at millions of times Earth air pressure, it turns into an electrically conducting metal. Motion in this metallic hydrogen generates the enormous magnetic field.\n\nOne of Juno biggest surprises was the core: not a small dense ball, but a dilute, fuzzy core spread through roughly half the planet radius. An ancient giant impact may have shattered the original core. The deep interior is estimated above 20,000 °C — hotter than the surface of the Sun.',
      ),
    },
    {
      id: 'rings',
      title: t('ပါးလွှာတဲ့ လက်စွပ်ကွင်းများ', 'Faint rings'),
      body: t(
        'ကြာသပတေးဂြိုဟ်မှာလည်း လက်စွပ်ကွင်းတွေ ရှိပေမဲ့ စနေဂြိုဟ်နဲ့ မတူဘဲ အလွန်မှောင်ပြီး ပါးလွှာပါတယ်။ ၁၉၇၉ ခုနှစ်မှာ Voyager 1 က ရှာဖွေတွေ့ရှိခဲ့ပြီး အဓိကအားဖြင့် ဖုန်မှုန်တွေနဲ့ ဖွဲ့စည်းထားပါတယ်။ ဒီဖုန်တွေဟာ အနီးက လငယ်လေးတွေကို ဥက္ကာခဲတွေ တိုက်မိရာကနေ လွင့်ထွက်လာတာ ဖြစ်ပါတယ်။\n\nလက်စွပ်စနစ်မှာ အတွင်းဆုံး halo ကွင်း၊ အဓိကကွင်းနဲ့ ပါးလွှာတဲ့ gossamer ကွင်းတွေ ပါဝင်ပါတယ်။ Galileo နဲ့ Juno တို့က လက်စွပ်တွေရဲ့ အသေးစိတ်ကို လေ့လာခဲ့ပြီး ၂၀၂၆ ခုနှစ်မှာ Juno က လက်စွပ်နဲ့ လငယ်တွေကို အနီးကပ် လေ့လာတဲ့ အဆင့်ကို ဆက်လက် လုပ်ဆောင်နေပါတယ်။',
        'Jupiter has rings too, but unlike Saturn they are dark and dusty. Voyager 1 discovered them in 1979. They are made mostly of dust knocked off small inner moons by meteoroid impacts.\n\nThe system has an inner halo ring, a main ring and faint gossamer rings. Galileo and Juno studied them in detail, and in 2026 Juno continued its close study of the rings and small inner moons.',
      ),
    },
    {
      id: 'formation',
      title: t('ဘယ်လို ဖြစ်ပေါ်လာခဲ့တာလဲ', 'How Jupiter formed'),
      body: t(
        'ကြာသပတေးဂြိုဟ်ဟာ ဂြိုဟ်တွေထဲမှာ ပထမဆုံး ဖြစ်ပေါ်လာခဲ့ပြီး နေပတ်လည် ဓာတ်ငွေ့ခွေထဲက ပစ္စည်းအများစုကို စုယူခဲ့ပါတယ်။ အူတိုင်က ကမ္ဘာထုထည် ၁၀ ဆကျော် ကြီးလာတဲ့အခါ ပတ်ဝန်းကျင်က ဟိုက်ဒရိုဂျင်နဲ့ ဟီလီယမ်တွေကို ဆွဲယူနိုင်ခဲ့ပါတယ်။ နေက ဓာတ်ငွေ့တွေကို မှုတ်ထုတ်ပစ်ခင် အချိန်မီ ကြီးထွားနိုင်ခဲ့တာ ဖြစ်ပါတယ်။\n\n"Grand Tack" သီအိုရီအရ ကြာသပတေးဂြိုဟ်ဟာ နေဆီ အတွင်းဘက်ကို ရွေ့သွားပြီး ပြန်ထွက်လာခဲ့တာ ဖြစ်နိုင်ပါတယ်။ ဒီရွေ့လျားမှုက အတွင်းဂြိုဟ်တွေရဲ့ ပစ္စည်းတွေကို ရောနှောပေးခဲ့ပြီး ကမ္ဘာဆီ ရေ ရောက်ရှိလာဖို့ ကူညီခဲ့တာ ဖြစ်နိုင်ပါတယ်။ ဒါဟာ သီအိုရီတစ်ခုသာ ဖြစ်ပြီး အတည်မပြုရသေးပါဘူး။ ကြာသပတေးဂြိုဟ်ရဲ့ ဆွဲငင်အားက ဥက္ကာခဲအချို့ကို ကမ္ဘာဆီ မရောက်အောင် ကာကွယ်ပေးသလို အချို့ကိုတော့ အတွင်းဘက်ဆီ ပစ်လွှတ်ပေးတာလည်း ရှိပါတယ်။',
        'Jupiter formed first among the planets, gathering much of the material in the disc around the young Sun. Once its core grew beyond about ten Earth masses, it could pull in hydrogen and helium gas before the Sun blew the disc away.\n\nThe Grand Tack hypothesis suggests Jupiter migrated inward toward the Sun and then back out, stirring the material that built the inner planets and possibly helping deliver water to Earth. It remains a hypothesis, not proven fact. Jupiter gravity both shields Earth from some comets and flings others inward.',
      ),
    },
    {
      id: 'now',
      title: t('၂၀၂၆ ခုနှစ် — Juno နဲ့ လာမယ့် ယာဉ်နှစ်စင်း', '2026 — Juno and two missions on the way'),
      body: t(
        '၂၀၂၆ ဒီဇင်ဘာအထိ Juno ယာဉ်ဟာ ကြာသပတေးဂြိုဟ်ပတ်လမ်းထဲမှာ အလုပ်လုပ်နေဆဲ ဖြစ်ပါတယ်။ မူလတိုးချဲ့မစ်ရှင်က ၂၀၂၅ စက်တင်ဘာအထိ ဖြစ်ခဲ့ပေမဲ့ ယာဉ်က ဆက်လက် အချက်အလက်တွေ ပို့နေပြီး ၂၀၂၆ မေလမှာ လငယ် Thebe ကို အနီးကပ် ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။ နောက်ထပ် တိုးချဲ့မှုအတွက် တရားဝင် ကြေညာချက် ရှင်းရှင်းလင်းလင်း မရှိသေးတာကြောင့် အခြေအနေကို သတိထားပြီး ဖော်ပြရမှာ ဖြစ်ပါတယ်။\n\nယာဉ်နှစ်စင်း လာနေပါတယ်။ NASA ရဲ့ Europa Clipper က ၂၀၂၆ ဒီဇင်ဘာ ၃ ရက်မှာ ကမ္ဘာကို ဖြတ်ပျံပြီး ဆွဲငင်အားအကူအညီ ယူခဲ့ပြီး ၂၀၃၀ ဧပြီမှာ ကြာသပတေးဂြိုဟ်ဆီ ရောက်ရှိမှာ ဖြစ်ပါတယ်။ ESA ရဲ့ JUICE ကတော့ ၂၀၃၁ ဇူလိုင်မှာ ရောက်ရှိပြီး ၂၀၃၄ မှာ Ganymede လပတ်လမ်းထဲ ဝင်ရောက်မှာ ဖြစ်ပါတယ် — အခြားဂြိုဟ်ရဲ့ လကို ပတ်တဲ့ ပထမဆုံး ယာဉ် ဖြစ်လာမှာ ဖြစ်ပါတယ်။',
        'As of December 2026 Juno is still working in orbit around Jupiter. Its formal extended mission ran to September 2025, yet the spacecraft kept returning data, imaging the small moon Thebe up close in May 2026. No clear formal announcement of a further extension had been made, so its status should be stated carefully.\n\nTwo more craft are coming. NASA Europa Clipper flew past Earth for a gravity assist on 3 December 2026 and reaches Jupiter in April 2030. ESA JUICE arrives in July 2031 and in 2034 will enter orbit around Ganymede — the first spacecraft ever to orbit another planet moon.',
      ),
    },
  ],
  facts: [
    { label: t('အချင်း (အီကွေတာ)', 'Diameter (equator)'), value: t('၁၄၂,၉၈၄ km (ကမ္ဘာ ၁၁ ဆ)', '142,984 km (11 Earths)') },
    { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာ ၃၁၈ ဆ', '318 Earth masses') },
    { label: t('သိပ်သည်းဆ', 'Density'), value: t('၁.၃၃ g/cm³', '1.33 g/cm³') },
    { label: t('ဆွဲငင်အား (တိမ်ထိပ်)', 'Gravity (cloud tops)'), value: t('ကမ္ဘာရဲ့ ၂.၅ ဆ (၂၄.၈ m/s²)', '2.5x Earth (24.8 m/s²)') },
    { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('ပျမ်းမျှ ၇၇၈ သန်း km (၅.၂ AU)', '778 million km average (5.2 AU)') },
    { label: t('တစ်နှစ်', 'Year length'), value: t('ကမ္ဘာနှစ် ၁၁.၉ နှစ်', '11.9 Earth years') },
    { label: t('တစ်ရက်', 'Day length'), value: t('၉ နာရီ ၅၆ မိနစ် (အမြန်ဆုံး)', '9 hours 56 minutes (fastest)') },
    { label: t('ဝင်ရိုးစောင်းမှု', 'Axial tilt'), value: t('၃.၁ ဒီဂရီ', '3.1 degrees') },
    { label: t('အပူချိန် (တိမ်ထိပ်)', 'Temperature (cloud tops)'), value: t('−၁၁၀ °C ခန့်', 'About −110 °C') },
    { label: t('လေထု', 'Atmosphere'), value: t('ဟိုက်ဒရိုဂျင် ~၉၀%၊ ဟီလီယမ် ~၁၀%', 'About 90% hydrogen, 10% helium') },
    { label: t('လများ', 'Moons'), value: t('အနည်းဆုံး ၉၅ စင်း (၂၀၂၅ မတ် NASA စာရင်း)၊ ၂၀၂၆ မှာ ထပ်တိုးကြေညာမှုများ ရှိ', 'At least 95 (NASA list, Mar 2025); more announced in 2026') },
    { label: t('အကြီးဆုံး လ', 'Largest moon'), value: t('Ganymede — မာကျူရီဂြိုဟ်ထက် ကြီး', 'Ganymede — larger than Mercury') },
    { label: t('Great Red Spot', 'Great Red Spot'), value: t('အကျယ် ~၁၆,၀၀၀ km၊ နှစ်ပေါင်း ၁၉၀ ကျော်', 'About 16,000 km wide, over 190 years old') },
    { label: t('သံလိုက်စက်ကွင်း', 'Magnetic field'), value: t('ကမ္ဘာထက် အဆ ~၂၀,၀၀၀ အားကောင်း', 'About 20,000x stronger than Earth') },
  ],
  layers: [
    {
      id: 'atmosphere', name: t('လေထုနဲ့ တိမ်များ (Atmosphere & Clouds)', 'Atmosphere & Clouds'),
      depth: t('တိမ်ထိပ်မှ ~၁၀၀ km အောက်', 'Cloud tops to ~100 km down'), thickness: t('မြင်ရတဲ့ တိမ်လွှာများ ~၅၀ km', 'Visible cloud decks about 50 km'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ အမိုးနီးယား တိမ်များ', 'Hydrogen, helium, ammonia clouds'),
      temperature: t('တိမ်ထိပ်မှာ −၁၁၀ °C ခန့်', 'About −110 °C at cloud tops'), state: t('ဓာတ်ငွေ့နဲ့ တိမ်များ', 'Gas and clouds'),
      body: t(
        'အပေါ်ဆုံးတိမ်တွေဟာ အမိုးနီးယား ရေခဲတွေ ဖြစ်ပြီး အောက်မှာတော့ အမိုးနီးယား-ရေ ရောနှောတိမ်တွေနဲ့ ရေတိမ်တွေ ရှိနိုင်ပါတယ်။ Galileo ရဲ့ လေထုစူးစမ်းယာဉ်က ၁၉၉၅ ခုနှစ်မှာ ဒီအလွှာထဲ ဆင်းသက်ပြီး လေတိုက်နှုန်း တစ်နာရီ ၇၂၀ ကီလိုမီတာအထိ တိုင်းတာခဲ့ပါတယ်။ လျှပ်စီးတွေကလည်း ကမ္ဘာထက် အဆများစွာ အားကောင်းပါတယ်။',
        'The top clouds are ammonia ice, with ammonium hydrosulfide and water clouds likely below. The Galileo probe descended through this layer in 1995 and measured winds up to 720 km/h. Lightning here can be far more powerful than on Earth.',
      ),
      color: '#e8c39a', radiusFrac: 1.0,
    },
    {
      id: 'molecular', name: t('မော်လီကျူး ဟိုက်ဒရိုဂျင် အလွှာ', 'Molecular Hydrogen Envelope'),
      depth: t('~၁၀၀–~၁၄,၀၀၀ km', '~100 to ~14,000 km'), thickness: t('~၁၄,၀၀၀ km ခန့် (မော်ဒယ် ခန့်မှန်း)', 'About 14,000 km (model estimate)'),
      composition: t('အရည်/ဓာတ်ငွေ့ ဟိုက်ဒရိုဂျင်-ဟီလီယမ် ရောနှော', 'Liquid/gas hydrogen-helium mix'),
      temperature: t('ထောင်ချီ °C အထိ တက်လာ', 'Rising to thousands of °C'), state: t('အလွန်ဖိအားများသော အရည်နီးပါး', 'Highly compressed fluid'),
      body: t(
        'နက်လာတာနဲ့အမျှ ဓာတ်ငွေ့နဲ့ အရည်ကြား ခြားနားမှု ပျောက်သွားပြီး ဟိုက်ဒရိုဂျင်ဟာ အလွန်သိပ်သည်းတဲ့ အရည်ပျော်သလို ဖြစ်လာပါတယ်။ Juno ပြသခဲ့တဲ့ လေပြင်းတွေဟာ ဒီအလွှာရဲ့ အပေါ်ပိုင်း ကီလိုမီတာ ၃,၀၀၀ ခန့်အထိ ဆက်ရှိနေပါတယ်။ ဟီလီယမ်မိုး ရွာသွန်းမှုကလည်း ဒီဒေသမှာ စတင်နိုင်ပါတယ်။',
        'With depth the boundary between gas and liquid disappears and hydrogen becomes a dense fluid. The jet streams Juno found extend about 3,000 km into this layer. Helium rain may also begin in this region.',
      ),
      color: '#d99a5b', radiusFrac: 0.85,
    },
    {
      id: 'metallic', name: t('သတ္တုဟိုက်ဒရိုဂျင် (Metallic Hydrogen)', 'Metallic Hydrogen'),
      depth: t('~၁၄,၀၀၀–~၄၀,၀၀၀ km', '~14,000 to ~40,000 km'), thickness: t('ဂြိုဟ်ထုထည်ရဲ့ အများစု', 'Most of the planet mass'),
      composition: t('လျှပ်စစ်စီးနိုင်သော သတ္တုဟိုက်ဒရိုဂျင်', 'Electrically conducting metallic hydrogen'),
      temperature: t('~၁၀,၀၀၀ °C ခန့်', 'About 10,000 °C'), state: t('သတ္တုအရည်', 'Liquid metal'),
      body: t(
        'ဖိအားက ကမ္ဘာလေထုရဲ့ အဆ သန်းပေါင်းများစွာ ရှိလာတဲ့အခါ ဟိုက်ဒရိုဂျင် အက်တမ်တွေက အီလက်ထရွန်တွေ မျှဝေပြီး သတ္တုလို ပြုမူလာပါတယ်။ ဒီအလွှာရဲ့ လှုပ်ရှားမှုက ဒိုင်နမိုတစ်ခုလို အလုပ်လုပ်ပြီး ဧရာမ သံလိုက်စက်ကွင်းကို ဖန်တီးပေးပါတယ်။ ကမ္ဘာပေါ်မှာ ဒီအခြေအနေကို ဓာတ်ခွဲခန်းမှာ အချိန်တိုလေးပဲ ဖန်တီးနိုင်ပါသေးတယ်။',
        'At millions of times Earth air pressure, hydrogen atoms share electrons and behave like a metal. Motion in this layer works as a dynamo, generating the huge magnetic field. On Earth, laboratories can create this state only for instants.',
      ),
      color: '#b06a2e', radiusFrac: 0.6,
    },
    {
      id: 'dilute-core', name: t('ပျံ့နှံ့နေသော အူတိုင် (Dilute Core)', 'Dilute (Fuzzy) Core'),
      depth: t('ဗဟိုမှ အချင်းဝက် ထက်ဝက်ခန့်အထိ', 'From centre to about half the radius'), thickness: t('အချင်းဝက် ~၃၅,၀၀၀ km အထိ ပျံ့နှံ့ (မော်ဒယ်)', 'Spread to ~35,000 km radius (model)'),
      composition: t('ကျောက်/ရေခဲ ပစ္စည်းများ ဟိုက်ဒရိုဂျင်နဲ့ ရောနှော', 'Rock and ice material mixed into hydrogen'),
      temperature: t('၂၀,၀၀၀ °C ကျော် (ခန့်မှန်း)', 'Over 20,000 °C (estimated)'), state: t('အလွန်ပူပြီး သိပ်သည်းသော ရောနှော', 'Extremely hot dense mixture'),
      body: t(
        'Juno ရဲ့ ဆွဲငင်အားတိုင်းတာမှုတွေအရ ကြေးမုံအူတိုင် မရှိဘဲ လေးလံတဲ့ ပစ္စည်းတွေဟာ အတွင်းပိုင်းမှာ ပျံ့နှံ့နေပါတယ်။ ရှေးဟောင်း တိုက်မိမှုကြီးက မူလအူတိုင်ကို ဖျက်ဆီးခဲ့တာ ဒါမှမဟုတ် ဖြစ်ပေါ်လာစဉ်ကတည်းက ဒီလိုပဲ ဖြစ်ခဲ့တာလားဆိုတာ ဆွေးနွေးနေဆဲ ဖြစ်ပါတယ်။',
        'Juno gravity measurements show heavy material spread through the deep interior rather than gathered in a compact core. Whether an ancient impact disrupted the original core, or it formed this way, is still debated.',
      ),
      color: '#7a3f16', radiusFrac: 0.5,
    },
    {
      id: 'inner-core', name: t('အတွင်းဆုံး အူတိုင် (Inner Core?)', 'Innermost Core?'),
      depth: t('ဗဟိုအနီး', 'Near the centre'), thickness: t('ရှိမရှိ မသေချာ', 'Existence uncertain'),
      composition: t('ကျောက်နဲ့ သံ ရောနှော (ရှိခဲ့ရင်)', 'Rock and iron mix, if present'),
      temperature: t('~၂၀,၀၀၀–၃၀,၀၀၀ °C (ခန့်မှန်း)', 'About 20,000–30,000 °C (estimated)'), state: t('အလွန်ဖိအားများသော အရည်/အစိုင်အခဲ မသေချာ', 'Uncertain under extreme pressure'),
      body: t(
        'အတွင်းဆုံးမှာ သိပ်သည်းတဲ့ အူတိုင်သေးသေး ရှိနိုင်ပေမဲ့ Juno အချက်အလက်တွေက အတည်မပြုနိုင်သေးပါဘူး။ ဒီမသေချာမှုကို ဖော်ပြထားတာက အရေးကြီးပါတယ် — ကြာသပတေးဂြိုဟ်ရဲ့ အတွင်းပိုင်းကို တိုက်ရိုက် မြင်ဖူးသူ မရှိပါဘူး။',
        'A small dense innermost core may exist, but Juno data cannot confirm it. Stating that uncertainty matters: nobody has seen inside Jupiter directly.',
      ),
      color: '#f5c542', radiusFrac: 0.15,
    },
  ],
  moons: [
    {
      id: 'io', title: t('Io — မီးတောင်လ', 'Io — the volcanic moon'),
      body: t(
        'Io ဟာ နေအဖွဲ့အစည်းမှာ မီးတောင်အလှုပ်ရှားဆုံး ကိုယ်ထည် ဖြစ်ပြီး မီးတောင်ပေါင်း ၄၀၀ ကျော် ရှိပါတယ်။ ကြာသပတေးဂြိုဟ်ရဲ့ ဆွဲငင်အားက လကို အဆက်မပြတ် ညှစ်ထုတ်နေတာကြောင့် အတွင်းပိုင်း ပူပြီး ဆာလဖာ မီးတောင်တွေ ပေါက်ကွဲနေပါတယ်။ မျက်နှာပြင်ဟာ အဝါ၊ လိမ္မော်၊ အနီ အရောင်တွေနဲ့ ပီဇာတစ်ချပ်လို ဖြစ်နေပါတယ်။\n\nVoyager 1 က ၁၉၇၉ ခုနှစ်မှာ မီးတောင်ပေါက်ကွဲနေတာကို ပထမဆုံး တွေ့ရှိခဲ့ပါတယ်။ Juno က ၂၀၂၃–၂၀၂၄ မှာ Io ကို အနီးကပ် ဖြတ်ပျံခဲ့ပြီး ၂၀၂၆ မှာ မျက်နှာပြင်အောက် အပူချိန် တိုင်းတာမှုအသစ်တွေ ထုတ်ပြန်ခဲ့ပါတယ်။',
        'Io is the most volcanically active body in the Solar System, with more than 400 volcanoes. Jupiter gravity constantly squeezes the moon, heating its interior and driving sulfur eruptions. Its yellow, orange and red surface looks like a pizza.\n\nVoyager 1 first saw an eruption in progress in 1979. Juno flew close past Io in 2023–2024, and new measurements of temperatures below its surface were published in 2026.',
      ),
    },
    {
      id: 'europa', title: t('Europa — ရေခဲအောက်က သမုဒ္ဒရာ', 'Europa — an ocean under ice'),
      body: t(
        'Europa ရဲ့ ရေခဲမျက်နှာပြင်အောက်မှာ ဆားငန်ရေသမုဒ္ဒရာ ရှိနေပြီး ရေပမာဏက ကမ္ဘာသမုဒ္ဒရာအားလုံးထက် နှစ်ဆ များနိုင်ပါတယ်။ မျက်နှာပြင်က အလွန်ချောမွေ့ပြီး အနီရောင် အက်ကြောင်းတွေက ရေခဲလွှာ ကွဲအက်နေတာကို ပြသနေပါတယ်။ ဒါဟာ သက်ရှိ ရှာဖွေဖို့ အလားအလာအရှိဆုံး နေရာတွေထဲက တစ်ခု ဖြစ်ပါတယ်။\n\nGalileo က သမုဒ္ဒရာ ရှိကြောင်း သက်သေတွေ တွေ့ခဲ့ပြီး Hubble က ရေငွေ့ ပန်းထွက်မှုတွေ ရှိနိုင်ကြောင်း ပြသခဲ့ပါတယ်။ Europa Clipper က ၂၀၃၀ ကစပြီး အကြိမ်ပေါင်းများစွာ ဖြတ်ပျံလေ့လာမှာ ဖြစ်ပြီး JUICE ကလည်း ဖြတ်ပျံလေ့လာမှာ ဖြစ်ပါတယ်။',
        'Beneath the ice shell of Europa lies a salty ocean that may hold twice as much water as all Earth oceans. The surface is remarkably smooth, crossed by red cracks where the ice has split. It is one of the most promising places to search for life.\n\nGalileo found the evidence for the ocean, and Hubble has hinted at water vapour plumes. From 2030 Europa Clipper will fly past many times, and JUICE will also make flybys.',
      ),
    },
    {
      id: 'ganymede', title: t('Ganymede — အကြီးဆုံး လ', 'Ganymede — the largest moon'),
      body: t(
        'Ganymede ဟာ အချင်း ၅,၂၆၈ ကီလိုမီတာ ရှိပြီး မာကျူရီဂြိုဟ်ထက် ကြီးပါတယ်။ ကိုယ်ပိုင် သံလိုက်စက်ကွင်း ရှိတဲ့ တစ်ခုတည်းသော လ ဖြစ်ပြီး ရေခဲလွှာအောက်မှာ သမုဒ္ဒရာလည်း ရှိနိုင်ပါတယ်။ မျက်နှာပြင်မှာ ရှေးဟောင်း မီးတောင်ပေါက်ခွက်ဒေသတွေနဲ့ ပိုငယ်တဲ့ မြောင်းကြောင်းဒေသတွေ ရောနှောနေပါတယ်။\n\nJUICE ယာဉ်က ၂၀၃၄ ခုနှစ်မှာ Ganymede ပတ်လမ်းထဲ ဝင်ရောက်မှာ ဖြစ်ပြီး အခြားဂြိုဟ်ရဲ့ လကို ပတ်တဲ့ ပထမဆုံး ယာဉ် ဖြစ်လာမှာ ဖြစ်ပါတယ်။',
        'Ganymede is 5,268 km across, larger than the planet Mercury. It is the only moon with its own magnetic field, and it may also hide an ocean under its ice. Its surface mixes ancient cratered terrain with younger grooved terrain.\n\nIn 2034 the JUICE spacecraft will enter orbit around Ganymede, becoming the first craft to orbit another planet moon.',
      ),
    },
    {
      id: 'callisto', title: t('Callisto — ရှေးဟောင်း မှတ်တမ်း', 'Callisto — an ancient record'),
      body: t(
        'Callisto ဟာ မီးတောင်ပေါက်ခွက်တွေ အများဆုံး ဖုံးလွှမ်းနေတဲ့ ကိုယ်ထည် ဖြစ်ပြီး မျက်နှာပြင်က နှစ်သန်း ၄၀၀၀ ကျော် သက်တမ်း ရှိပါတယ်။ ဘူမိဗေဒ လှုပ်ရှားမှု နည်းပါးတာကြောင့် ရှေးဟောင်းကာလက မှတ်တမ်းကို သိမ်းထားသလို ဖြစ်နေပါတယ်။ ရေခဲလွှာအောက်မှာ သမုဒ္ဒရာလည်း ရှိနိုင်ပါတယ်။\n\nကြာသပတေးဂြိုဟ်နဲ့ ပိုဝေးတာကြောင့် ဓာတ်ရောင်ခြည် နည်းပြီး အနာဂတ် လူသားစခန်းအတွက် အလားအလာရှိတဲ့ နေရာအဖြစ် ဆွေးနွေးကြပါတယ်။ JUICE က Callisto ကို အကြိမ်ပေါင်းများစွာ ဖြတ်ပျံလေ့လာမှာ ဖြစ်ပါတယ်။',
        'Callisto is the most heavily cratered body known, with a surface more than 4 billion years old. With little geological activity, it preserves a record of the early Solar System. It too may hide an ocean under ice.\n\nFarther from Jupiter, it receives less radiation, so it is discussed as a possible future human base. JUICE will fly past Callisto many times.',
      ),
    },
    {
      id: 'small-moons', title: t('လငယ်များနဲ့ အရေအတွက်', 'Small moons and the changing count'),
      body: t(
        'Galileo လလေးစင်းအပြင် Amalthea လို အတွင်းလငယ်တွေနဲ့ ဝေးကွာပြီး ပုံမှန်မဟုတ်တဲ့ ပတ်လမ်းတွေနဲ့ ပတ်နေတဲ့ လငယ်ပေါင်းများစွာ ရှိပါတယ်။ အများစုဟာ ဖမ်းယူခံထားရတဲ့ ဥက္ကာခဲတွေ ဒါမှမဟုတ် တိုက်မိမှုတွေရဲ့ အစအနတွေ ဖြစ်နိုင်ပါတယ်။\n\nအရေအတွက်က ပြောင်းလဲနေပါတယ်။ ၂၀၂၅ မတ်လ NASA စာရင်းမှာ ၉၅ စင်း ဖြစ်ပြီး ၂၀၂၆ ခုနှစ်မှာ နောက်ထပ် ကြေညာမှုတွေ ရှိလာတာကြောင့် အရေအတွက်ကို ရက်စွဲနဲ့တကွ ဖော်ပြရမှာ ဖြစ်ပါတယ်။',
        'Beyond the Galilean four there are small inner moons such as Amalthea and many distant moons on irregular orbits. Most are probably captured asteroids or fragments from collisions.\n\nThe count keeps changing. The NASA list of March 2025 gave 95, and further announcements followed in 2026, so any total should carry its date.',
      ),
    },
    {
      id: 'trojans', title: t('Trojan ဥက္ကာခဲများ — လများ မဟုတ်ပါ', 'Trojan asteroids — not moons'),
      body: t(
        'ကြာသပတေးဂြိုဟ်ရဲ့ ပတ်လမ်းကိုပဲ မျှဝေပြီး ရှေ့နဲ့ နောက်မှာ စုနေတဲ့ ဥက္ကာခဲ အုပ်စုနှစ်စု ရှိပါတယ်။ ဒါတွေကို Trojan လို့ ခေါ်ပြီး လများ မဟုတ်ပါဘူး။ နေအဖွဲ့အစည်း အစောပိုင်းကာလက ကျန်ရစ်တဲ့ ပစ္စည်းတွေ ဖြစ်နိုင်ပါတယ်။\n\nNASA ရဲ့ Lucy ယာဉ်က ဒီ Trojan တွေကို လေ့လာနေပြီး ပထမဆုံး Trojan ဖြတ်ပျံမှုကို ၂၀၂၇ ဩဂုတ်မှာ လုပ်ဆောင်မှာ ဖြစ်ပါတယ်။',
        'Two swarms of asteroids share the orbit of Jupiter, gathered ahead of and behind the planet. These Trojans are not moons. They may be leftovers from the early Solar System.\n\nNASA Lucy spacecraft is studying them, with its first Trojan flyby due in August 2027.',
      ),
    },
  ],
  craftIds: ['pioneer-10', 'pioneer-11', 'voyager-1', 'voyager-2', 'galileo', 'galileo-probe', 'new-horizons', 'juno', 'lucy', 'europa-clipper', 'juice'],
  sources: [
    { label: 'NASA — Jupiter', url: 'https://science.nasa.gov/jupiter/' },
    { label: 'NASA — Juno', url: 'https://science.nasa.gov/mission/juno/' },
    { label: 'ESA — JUICE', url: 'https://www.esa.int/Science_Exploration/Space_Science/Juice' },
  ],
};

// ====================================================================== SATURN

const SATURN: OuterBody = {
  id: 'saturn',
  name: t('စနေဂြိုဟ် (Saturn)', 'Saturn'),
  accent: '#e3c878',
  hub: [
    { view: 'info', title: t('စနေဂြိုဟ် အချက်အလက်', 'Saturn Facts'), hint: t('လက်စွပ်ကွင်းများ၊ ရေပေါ် ပေါ်နိုင်တဲ့ သိပ်သည်းဆနဲ့ ခြောက်ထောင့်မုန်တိုင်း', 'The rings, a density that would float, and a hexagonal storm') },
    { view: 'layers', title: t('အတွင်းလွှာများ', 'Interior Layers'), hint: t('ဟီလီယမ်မိုးနဲ့ ပျံ့နှံ့နေတဲ့ အူတိုင်', 'Helium rain and a diffuse core') },
    { view: 'orbit', title: t('ပတ်လမ်းထဲက ယာဉ်များ', 'In Orbit'), hint: t('Cassini ရဲ့ အမွေနဲ့ လက်ရှိ ပတ်လမ်းယာဉ် မရှိတော့ခြင်း', 'The legacy of Cassini — no orbiter there now') },
    { view: 'surface', title: t('Titan မျက်နှာပြင်', 'Titan Surface'), hint: t('Huygens ဆင်းသက်ခဲ့တဲ့ မီသိန်းကန်များနဲ့ Dragonfly အနာဂတ်', 'Methane lakes where Huygens landed, and the coming Dragonfly') },
    { view: 'spacecraft', title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'), hint: t('Pioneer 11 ကနေ Cassini-Huygens အထိ', 'From Pioneer 11 to Cassini-Huygens') },
    { view: 'moons', title: t('လများ — Titan နှင့် Enceladus', 'Moons — Titan and Enceladus'), hint: t('လေထုရှိတဲ့ လနဲ့ ရေပန်းထွက်တဲ့ လ', 'A moon with air, and a moon that sprays water') },
  ],
  info: [
    {
      id: 'rings',
      title: t('လက်စွပ်ကွင်းများ — ရေခဲအမှုန် ဘီလီယံချီ', 'The rings — billions of ice particles'),
      body: t(
        'စနေဂြိုဟ်ရဲ့ လက်စွပ်ကွင်းတွေဟာ အကျယ် ၂၈၀,၀၀၀ ကီလိုမီတာခန့် ရှိပေမဲ့ အထူက မီတာ ၁၀ ခန့်သာ ရှိတဲ့ နေရာတွေ များပါတယ်။ စက္ကူတစ်ရွက်ကို ဘောလုံးကွင်းအကျယ် ဖြန့်ထားသလို ပါးလွှာပါတယ်။ အမှုန်တွေဟာ သဲစေ့အရွယ်ကနေ အိမ်အရွယ်အထိ ရှိပြီး ၉၉% ကျော်က ရေခဲ ဖြစ်တာကြောင့် တောက်ပနေပါတယ်။\n\nအဓိကကွင်းတွေကို A၊ B၊ C လို့ ခွဲထားပြီး B နဲ့ A ကြားမှာ Cassini ကွာဟချက် ရှိပါတယ်။ လက်စွပ်တွေရဲ့ အသက်ကို ဆွေးနွေးနေဆဲ ဖြစ်ပါတယ် — နှစ်သန်း ၁၀၀ ခန့်သာ ရှိသေးတဲ့ ငယ်ရွယ်တဲ့ စနစ် ဖြစ်နိုင်သလို ပိုရှေးကျနိုင်ပါတယ်။ Cassini က လက်စွပ်ပစ္စည်းတွေဟာ "လက်စွပ်မိုး" အဖြစ် ဂြိုဟ်ပေါ် ကျဆင်းနေတာကို တိုင်းတာခဲ့ပါတယ်။',
        'The rings of Saturn span about 280,000 km, yet in places they are only about 10 metres thick — like a sheet of paper spread across a stadium. The particles range from grains of sand to the size of houses and are more than 99% water ice, which is why they shine.\n\nThe main rings are labelled A, B and C, with the Cassini Division between B and A. Their age is debated: they may be only about 100 million years old, or far older. Cassini measured ring material raining down onto the planet.',
      ),
    },
    {
      id: 'floats',
      title: t('ရေပေါ် ပေါ်နိုင်တဲ့ ဂြိုဟ်', 'The planet that would float'),
      body: t(
        'စနေဂြိုဟ်ဟာ အချင်း ၁၂၀,၅၃၆ ကီလိုမီတာ ရှိပြီး ကမ္ဘာ ၇၆၀ ကျော် ထည့်လို့ရပေမဲ့ ထုထည်က ကမ္ဘာ ၉၅ ဆ သာ ရှိပါတယ်။ သိပ်သည်းဆက ၀.၆၉ g/cm³ ဖြစ်ပြီး ရေထက် နည်းတာကြောင့် လုံလောက်တဲ့ သမုဒ္ဒရာကြီး ရှိခဲ့ရင် ပေါ်နေမှာ ဖြစ်ပါတယ်။ ဒါဟာ ဂြိုဟ်တွေထဲမှာ သိပ်သည်းဆ အနည်းဆုံး ဖြစ်ပါတယ်။\n\nတစ်ရက်က ၁၀ နာရီ ၃၃ မိနစ်ခန့် ကြာပြီး တစ်နှစ်က ကမ္ဘာနှစ် ၂၉.၄ နှစ် ဖြစ်ပါတယ်။ ဝင်ရိုးက ၂၆.၇ ဒီဂရီ စောင်းနေတာကြောင့် လက်စွပ်ကွင်းတွေရဲ့ မြင်ကွင်းက နှစ်တွေအလိုက် ပြောင်းလဲနေပြီး ၂၀၂၅ ခုနှစ်မှာ လက်စွပ်တွေဟာ ကမ္ဘာကနေ ကြည့်ရင် အစွန်းတိုက် ဖြစ်နေခဲ့ပါတယ်။',
        'Saturn is 120,536 km across, with room for more than 760 Earths, yet it weighs only 95 Earth masses. Its density is 0.69 g/cm³, less than water, so in a big enough ocean it would float. It is the least dense planet.\n\nA day lasts about 10 hours 33 minutes and a year 29.4 Earth years. The axis tilts 26.7 degrees, so our view of the rings changes over the years; in 2025 the rings were nearly edge-on as seen from Earth.',
      ),
    },
    {
      id: 'hexagon',
      title: t('ခြောက်ထောင့်ပုံ မုန်တိုင်း (Hexagon)', 'The hexagon storm'),
      body: t(
        'စနေဂြိုဟ်ရဲ့ မြောက်ဝင်ရိုးစွန်းပတ်လည်မှာ ခြောက်ထောင့်ပုံ လေပြင်းကြောင်း တစ်ခု ရှိနေပြီး အကျယ် ၃၀,၀၀၀ ကီလိုမီတာခန့် ရှိပါတယ် — ကမ္ဘာနှစ်လုံးစာ ထည့်လို့ရပါတယ်။ Voyager က ၁၉၈၁ ခုနှစ်မှာ ပထမဆုံး တွေ့ရှိခဲ့ပြီး ဆယ်စုနှစ်များစွာ တည်ရှိနေပါတယ်။ အလယ်မှာတော့ ဆိုင်ကလုန်းမုန်တိုင်း တစ်ခု လည်ပတ်နေပါတယ်။\n\nဓာတ်ခွဲခန်း စမ်းသပ်မှုတွေအရ မတူညီတဲ့ အမြန်နှုန်းနဲ့ စီးဆင်းတဲ့ အရည်အလွှာတွေက ဒီလိုပုံသဏ္ဍာန်တွေ ဖန်တီးနိုင်ကြောင်း ပြသထားပါတယ်။ ရာသီအလိုက် အရောင် ပြောင်းလဲတတ်ပြီး နွေရာသီမှာ ရွှေရောင် ပိုတောက်လာပါတယ်။',
        'Around the north pole of Saturn flows a hexagonal jet stream about 30,000 km wide — two Earths would fit inside. Voyager first saw it in 1981 and it has persisted for decades, with a cyclone spinning at its centre.\n\nLaboratory experiments show that fluid layers moving at different speeds can form such shapes. Its colour shifts with the seasons, turning more golden in summer.',
      ),
    },
    {
      id: 'storms',
      title: t('မုန်တိုင်းကြီးများနဲ့ လျှပ်စီး', 'Great storms and lightning'),
      body: t(
        'စနေဂြိုဟ်မှာ နှစ်ပေါင်း ၂၀–၃၀ တိုင်းမှာ "Great White Spot" လို့ခေါ်တဲ့ ဧရာမ မုန်တိုင်းဖြူကြီးတွေ ပေါ်ပေါက်တတ်ပါတယ်။ ၂၀၁၀–၂၀၁၁ မုန်တိုင်းဟာ ဂြိုဟ်ကို ပတ်ပြီး လပေါင်းများစွာ ကြာခဲ့ပြီး လျှပ်စီးတွေက ကမ္ဘာထက် အဆ ၁၀,၀၀၀ ကျော် အားကောင်းပါတယ်။ Cassini က ရေဒီယိုအသံတွေကနေ လျှပ်စီးတွေကို "နားထောင်" ခဲ့ပါတယ်။\n\nလေတိုက်နှုန်းက အီကွေတာမှာ တစ်နာရီ ၁,၈၀၀ ကီလိုမီတာအထိ ရောက်နိုင်ပြီး ကြာသပတေးဂြိုဟ်ထက်တောင် မြန်ပါတယ်။ ဒါပေမဲ့ အစင်းကြောင်းတွေက ပိုနူးညံ့ပြီး အဝါရွှေရောင် တိမ်တွေအောက်မှာ ဖုံးကွယ်နေတတ်ပါတယ်။',
        'Every 20 to 30 years a huge white storm, a Great White Spot, erupts on Saturn. The 2010–2011 storm wrapped around the planet, lasted for months, and produced lightning more than 10,000 times stronger than on Earth. Cassini listened to it through its radio emissions.\n\nEquatorial winds can reach 1,800 km/h, faster than on Jupiter. Yet the bands look softer, hidden beneath golden haze.',
      ),
    },
    {
      id: 'heat-helium',
      title: t('အတွင်းအပူနဲ့ ဟီလီယမ်မိုး', 'Inner heat and helium rain'),
      body: t(
        'စနေဂြိုဟ်ဟာ နေကနေ ရရှိတာထက် အပူ နှစ်ဆကျော် ထုတ်လွှတ်နေပါတယ်။ အကြောင်းရင်းတစ်ခုကတော့ "ဟီလီယမ်မိုး" ဖြစ်နိုင်ပါတယ် — အတွင်းပိုင်းမှာ ဟီလီယမ်ဟာ ဟိုက်ဒရိုဂျင်နဲ့ မရောတော့ဘဲ အစက်အပြောက်တွေအဖြစ် နစ်ဆင်းသွားပြီး ပွတ်တိုက်မှုက အပူ ထုတ်ပေးပါတယ်။ ဒါကြောင့် လေထုထဲမှာ ဟီလီယမ် နည်းနေတာ ဖြစ်ပါတယ်။\n\nCassini ရဲ့ နောက်ဆုံးပတ်လမ်းတွေမှာ လက်စွပ်တွေရဲ့ ဆွဲငင်အားလှိုင်းတွေကို တိုင်းတာပြီး အူတိုင်ဟာ သိပ်သည်းတဲ့ လုံးမဟုတ်ဘဲ ဂြိုဟ်အချင်းဝက်ရဲ့ ၆၀% ခန့်အထိ ပျံ့နှံ့နေကြောင်း တွေ့ရှိခဲ့ပါတယ်။ ဒီနည်းပညာကို "လက်စွပ်ငလျင်တိုင်းတာမှု" လို့ ခေါ်ပါတယ်။',
        'Saturn radiates more than twice as much heat as it receives from the Sun. One reason may be helium rain: deep inside, helium stops mixing with hydrogen and sinks as droplets, and the friction releases heat. This also explains why the atmosphere is short of helium.\n\nDuring its final orbits Cassini measured waves in the rings driven by the planet interior, showing the core is diffuse, spread through about 60% of the radius. The technique is called ring seismology.',
      ),
    },
    {
      id: 'moons-count',
      title: t('လအရေအတွက် — အများဆုံး', 'The most moons of any planet'),
      body: t(
        'စနေဂြိုဟ်မှာ လအရေအတွက် အများဆုံး ရှိပါတယ်။ ၂၀၂၅ မတ်လမှာ လအသစ် ၁၂၈ စင်းကို တစ်ပြိုင်နက် အသိအမှတ်ပြုလိုက်တာကြောင့် စုစုပေါင်း ၂၇၄ စင်း ဖြစ်သွားပါတယ်။ ၂၀၂၆ ခုနှစ်မှာ နောက်ထပ် ကြေညာမှုတွေ ရှိလာတာကြောင့် အရေအတွက်က ဆက်တိုး နေပါတယ်။ အများစုဟာ ကီလိုမီတာအနည်းငယ်သာ ကြီးတဲ့ မမှန်ပတ်လမ်း လငယ်တွေ ဖြစ်ပြီး ရှေးဟောင်းတိုက်မိမှုတွေရဲ့ အစအနတွေ ဖြစ်နိုင်ပါတယ်။\n\nအကြီးဆုံး လတွေကတော့ Titan၊ Rhea၊ Iapetus၊ Dione၊ Tethys၊ Enceladus နဲ့ Mimas တို့ ဖြစ်ပါတယ်။ ဒီလတွေထဲက နှစ်စင်းဖြစ်တဲ့ Titan နဲ့ Enceladus တို့မှာ သမုဒ္ဒရာတွေ ရှိနေပြီး သက်ရှိ ရှာဖွေရေးအတွက် အရေးကြီးပါတယ်။',
        'Saturn has the most moons of any planet. In March 2025, 128 new moons were recognised at once, bringing the total to 274, and further announcements in 2026 pushed it higher still. Most are small irregular moons only a few kilometres across, probably fragments of ancient collisions.\n\nThe large moons are Titan, Rhea, Iapetus, Dione, Tethys, Enceladus and Mimas. Two of them, Titan and Enceladus, hide oceans and matter greatly for the search for life.',
      ),
    },
    {
      id: 'cassini-end',
      title: t('Cassini ရဲ့ အဆုံးသတ်နဲ့ လက်ရှိအခြေအနေ', 'The end of Cassini and Saturn today'),
      body: t(
        'Cassini ယာဉ်ဟာ ၂၀၀၄ ခုနှစ်ကနေ ၂၀၁၇ ခုနှစ်အထိ ၁၃ နှစ်ကြာ စနေဂြိုဟ်ကို ပတ်ခဲ့ပါတယ်။ လောင်စာ ကုန်ခါနီးမှာ Enceladus နဲ့ Titan တို့ကို မညစ်ညမ်းစေဖို့ ၂၀၁၇ စက်တင်ဘာ ၁၅ ရက်မှာ ဂြိုဟ်လေထုထဲ ထိန်းချုပ်ပြီး ပျက်ကျစေခဲ့ပါတယ်။ နောက်ဆုံးအချက်အလက်တွေကို ပျက်ကျခါနီးအထိ ပို့နေခဲ့ပါတယ်။\n\n၂၀၂၆ ဒီဇင်ဘာအထိ စနေဂြိုဟ်ပတ်လမ်းထဲမှာ ယာဉ် မရှိတော့ပါဘူး။ နောက်ထပ် ရောက်လာမယ့်ယာဉ်က Dragonfly ဖြစ်ပြီး ၂၀၂၈ မှာ လွှတ်တင်ကာ ၂၀၃၄ မှာ Titan ပေါ် ဆင်းသက်မှာ ဖြစ်ပါတယ်။',
        'Cassini orbited Saturn for 13 years, from 2004 to 2017. Running out of fuel, it was deliberately plunged into the atmosphere on 15 September 2017 so it could never contaminate Enceladus or Titan, sending data until the end.\n\nAs of December 2026 no spacecraft orbits Saturn. The next arrival will be Dragonfly, launching in 2028 and landing on Titan in 2034.',
      ),
    },
    {
      id: 'tilt-seasons',
      title: t('စောင်းနေတဲ့ ဝင်ရိုးနဲ့ ရာသီများ', 'Tilt and long seasons'),
      body: t(
        'ဝင်ရိုး ၂၆.၇ ဒီဂရီ စောင်းနေတာကြောင့် စနေဂြိုဟ်မှာ ရာသီတစ်ခုစီက ကမ္ဘာနှစ် ခုနစ်နှစ်ခန့် ကြာပါတယ်။ လက်စွပ်ကွင်းတွေက တစ်ခြမ်းကို အရိပ်ချပေးတာကြောင့် ရာသီဥတုက ပိုရှုပ်ထွေးပါတယ်။ Cassini က ရောက်ရှိစဉ်မှာ တောင်ခြမ်း နွေရာသီ ဖြစ်ပြီး နောက်ပိုင်းမှာ မြောက်ခြမ်း နွေရာသီ ဖြစ်လာတာကို စောင့်ကြည့်ခဲ့ပါတယ်။\n\n၂၀၂၅ ခုနှစ်မှာ လက်စွပ်တွေဟာ ကမ္ဘာကနေ ကြည့်ရင် အစွန်းတိုက် ဖြစ်သွားပြီး ခဏတာ ပျောက်ကွယ်သွားသလို ဖြစ်ခဲ့ပါတယ်။ ဒါဟာ နှစ် ၁၅ နှစ်ခန့်တိုင်းမှာ ဖြစ်ပေါ်ပါတယ်။',
        'With its axis tilted 26.7 degrees, each season on Saturn lasts about seven Earth years. The rings shadow one hemisphere, complicating the climate. Cassini watched southern summer give way to northern summer during its mission.\n\nIn 2025 the rings turned edge-on as seen from Earth and nearly vanished from view, something that happens roughly every 15 years.',
      ),
    },
  ],
  facts: [
    { label: t('အချင်း (အီကွေတာ)', 'Diameter (equator)'), value: t('၁၂၀,၅၃၆ km (ကမ္ဘာ ၉.၅ ဆ)', '120,536 km (9.5 Earths)') },
    { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာ ၉၅ ဆ', '95 Earth masses') },
    { label: t('သိပ်သည်းဆ', 'Density'), value: t('၀.၆၉ g/cm³ (ရေထက် နည်း)', '0.69 g/cm³ (less than water)') },
    { label: t('ဆွဲငင်အား (တိမ်ထိပ်)', 'Gravity (cloud tops)'), value: t('ကမ္ဘာရဲ့ ~၁.၁ ဆ (၁၀.၄ m/s²)', 'About 1.1x Earth (10.4 m/s²)') },
    { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('ပျမ်းမျှ ၁.၄၃ ဘီလီယံ km (၉.၅ AU)', '1.43 billion km average (9.5 AU)') },
    { label: t('တစ်နှစ်', 'Year length'), value: t('ကမ္ဘာနှစ် ၂၉.၄ နှစ်', '29.4 Earth years') },
    { label: t('တစ်ရက်', 'Day length'), value: t('၁၀ နာရီ ၃၃ မိနစ်ခန့်', 'About 10 hours 33 minutes') },
    { label: t('ဝင်ရိုးစောင်းမှု', 'Axial tilt'), value: t('၂၆.၇ ဒီဂရီ', '26.7 degrees') },
    { label: t('အပူချိန် (တိမ်ထိပ်)', 'Temperature (cloud tops)'), value: t('−၁၄၀ °C ခန့်', 'About −140 °C') },
    { label: t('လေထု', 'Atmosphere'), value: t('ဟိုက်ဒရိုဂျင် ~၉၆%၊ ဟီလီယမ် ~၃%', 'About 96% hydrogen, 3% helium') },
    { label: t('လများ', 'Moons'), value: t('အနည်းဆုံး ၂၇၄ စင်း (၂၀၂၅ မတ်)၊ ၂၀၂၆ မှာ ထပ်တိုး', 'At least 274 (Mar 2025); more announced in 2026') },
    { label: t('လက်စွပ်အကျယ်', 'Ring span'), value: t('~၂၈၀,၀၀၀ km၊ အထူ မီတာ ၁၀ ခန့်သာ ရှိတဲ့နေရာ များ', 'About 280,000 km; only ~10 m thick in places') },
    { label: t('အကြီးဆုံး လ', 'Largest moon'), value: t('Titan — လေထုထူထပ်ပြီး မီသိန်းကန်များ ရှိ', 'Titan — thick air and methane lakes') },
    { label: t('ပတ်လမ်းယာဉ် (၂၀၂၆)', 'Orbiter (2026)'), value: t('မရှိပါ — Cassini ၂၀၁၇ မှာ ပြီးဆုံး', 'None — Cassini ended in 2017') },
  ],
  layers: [
    {
      id: 'atmosphere', name: t('လေထုနဲ့ တိမ်များ (Atmosphere & Clouds)', 'Atmosphere & Clouds'),
      depth: t('တိမ်ထိပ်မှ ~၁၀၀ km အောက်', 'Cloud tops to ~100 km down'), thickness: t('ရွှေရောင်မြူလွှာအောက်မှာ တိမ်များ', 'Clouds beneath golden haze'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ အမိုးနီးယား တိမ်များ', 'Hydrogen, helium, ammonia clouds'),
      temperature: t('တိမ်ထိပ်မှာ −၁၄၀ °C ခန့်', 'About −140 °C at cloud tops'), state: t('ဓာတ်ငွေ့နဲ့ တိမ်များ', 'Gas and clouds'),
      body: t(
        'အပေါ်က မြူလွှာကြောင့် စနေဂြိုဟ်ရဲ့ အစင်းကြောင်းတွေက ကြာသပတေးဂြိုဟ်ထက် ပိုနူးညံ့နေပါတယ်။ လေပြင်းတွေက အလွန်မြန်ပြီး အီကွေတာမှာ တစ်နာရီ ၁,၈၀၀ ကီလိုမီတာအထိ တိုက်ခတ်ပါတယ်။ မြောက်ဝင်ရိုးစွန်းမှာ ခြောက်ထောင့်ပုံ လေပြင်းကြောင်း ရှိနေပါတယ်။',
        'A layer of haze softens the bands of Saturn compared with Jupiter. The jets are extremely fast, reaching 1,800 km/h at the equator, and the north pole is ringed by the hexagonal jet stream.',
      ),
      color: '#ecd9a8', radiusFrac: 1.0,
    },
    {
      id: 'molecular', name: t('မော်လီကျူး ဟိုက်ဒရိုဂျင် အလွှာ', 'Molecular Hydrogen Envelope'),
      depth: t('~၁၀၀–~၁၅,၀၀၀ km', '~100 to ~15,000 km'), thickness: t('~၁၅,၀၀၀ km ခန့် (မော်ဒယ်)', 'About 15,000 km (model)'),
      composition: t('အရည် ဟိုက်ဒရိုဂျင်-ဟီလီယမ် ရောနှော', 'Liquid hydrogen-helium mix'),
      temperature: t('ထောင်ချီ °C အထိ တက်လာ', 'Rising to thousands of °C'), state: t('အလွန်ဖိအားများသော အရည်', 'Highly compressed fluid'),
      body: t(
        'ကြာသပတေးဂြိုဟ်ထက် သေးငယ်တာကြောင့် ဖိအားက ပိုဖြည်းဖြည်း တက်လာပြီး သတ္တုဟိုက်ဒရိုဂျင် အလွှာက ပိုသေးငယ်ပါတယ်။ ဟီလီယမ်မိုး စတင်နိုင်တဲ့ ဒေသလည်း ဒီအလွှာရဲ့ အောက်ပိုင်းမှာ ရှိပါတယ်။',
        'Being smaller than Jupiter, pressure builds more slowly and the metallic hydrogen region is smaller. The zone where helium rain may begin also lies in the lower part of this layer.',
      ),
      color: '#dbb96e', radiusFrac: 0.75,
    },
    {
      id: 'metallic', name: t('သတ္တုဟိုက်ဒရိုဂျင် (Metallic Hydrogen)', 'Metallic Hydrogen'),
      depth: t('~၁၅,၀၀၀–~၃၀,၀၀၀ km', '~15,000 to ~30,000 km'), thickness: t('ကြာသပတေးထက် ပိုပါး (မော်ဒယ်)', 'Thinner than in Jupiter (model)'),
      composition: t('သတ္တုဟိုက်ဒရိုဂျင်၊ ဟီလီယမ် မိုးရွာသွန်းနေ', 'Metallic hydrogen with raining helium'),
      temperature: t('~၈,၀၀၀ °C ခန့်', 'About 8,000 °C'), state: t('သတ္တုအရည်', 'Liquid metal'),
      body: t(
        'ဒီအလွှာရဲ့ လှုပ်ရှားမှုက သံလိုက်စက်ကွင်းကို ဖန်တီးပေးပြီး စက်ကွင်းက အံ့ဩစရာကောင်းအောင် ဝင်ရိုးနဲ့ တည့်မတ်နေပါတယ်။ ဒါဟာ ဒိုင်နမို သီအိုရီအတွက် ပဟေဠိတစ်ခု ဖြစ်နေဆဲ ဖြစ်ပါတယ်။ ဟီလီယမ်အစက်တွေ နစ်ဆင်းမှုက အပူ ထုတ်ပေးပါတယ်။',
        'Motion here generates the magnetic field, which is puzzlingly well aligned with the rotation axis — a long-standing problem for dynamo theory. Sinking helium droplets release heat.',
      ),
      color: '#b98a3a', radiusFrac: 0.55,
    },
    {
      id: 'dilute-core', name: t('ပျံ့နှံ့နေသော အူတိုင် (Diffuse Core)', 'Diffuse Core'),
      depth: t('ဗဟိုမှ အချင်းဝက် ၆၀% ခန့်အထိ', 'Centre to about 60% of the radius'), thickness: t('အချင်းဝက် ~၃၆,၀၀၀ km အထိ ပျံ့နှံ့', 'Spread to ~36,000 km radius'),
      composition: t('ကျောက်/ရေခဲ ပစ္စည်းများ ရောနှော', 'Rock and ice material mixed in'),
      temperature: t('~၁၀,၀၀၀ °C ကျော် (ခန့်မှန်း)', 'Over about 10,000 °C (estimated)'), state: t('ပူပြီး သိပ်သည်းသော ရောနှော', 'Hot dense mixture'),
      body: t(
        'Cassini ရဲ့ လက်စွပ်ငလျင်တိုင်းတာမှုအရ အူတိုင်ဟာ ထက်မြက်တဲ့ နယ်နိမိတ် မရှိဘဲ တဖြည်းဖြည်း ပျံ့နှံ့နေပြီး ကမ္ဘာထုထည် ၁၇ ဆကျော် လေးနိုင်ပါတယ်။ ဒါဟာ ကြာသပတေးဂြိုဟ်ရဲ့ မှုန်ဝါးအူတိုင်နဲ့ ဆင်တူပါတယ်။',
        'Ring seismology from Cassini shows a core with no sharp boundary, gradually diffusing outward and possibly weighing more than 17 Earth masses — similar to the fuzzy core of Jupiter.',
      ),
      color: '#8a5f22', radiusFrac: 0.6,
    },
    {
      id: 'inner-core', name: t('အတွင်းဆုံး အူတိုင် (Inner Core?)', 'Innermost Core?'),
      depth: t('ဗဟိုအနီး', 'Near the centre'), thickness: t('မသေချာ', 'Uncertain'),
      composition: t('ကျောက်နဲ့ သံ (ရှိခဲ့ရင်)', 'Rock and iron, if present'),
      temperature: t('~၁၀,၀၀၀–၁၅,၀၀၀ °C (ခန့်မှန်း)', 'About 10,000–15,000 °C (estimated)'), state: t('မသေချာ', 'Uncertain'),
      body: t(
        'အတွင်းဆုံးမှာ သိပ်သည်းတဲ့ အစိတ်အပိုင်း ရှိနိုင်ပေမဲ့ တိုင်းတာမှုတွေက အတည်မပြုနိုင်သေးပါဘူး။ စနေဂြိုဟ်ရဲ့ အတွင်းပိုင်း ပုံစံက မော်ဒယ်တွေပေါ်မှာ အများကြီး မှီခိုနေဆဲ ဖြစ်ပါတယ်။',
        'A denser innermost region may exist, but measurements cannot confirm it yet. Models of the Saturn interior still carry large uncertainties.',
      ),
      color: '#f5c542', radiusFrac: 0.2,
    },
  ],
  moons: [
    {
      id: 'titan', title: t('Titan — လေထုရှိတဲ့ လ', 'Titan — the moon with air'),
      body: t(
        'Titan ဟာ အချင်း ၅,၁၅၀ ကီလိုမီတာ ရှိပြီး မာကျူရီဂြိုဟ်ထက် ကြီးပါတယ်။ နိုက်ထရိုဂျင် လေထုက ကမ္ဘာထက် ၁.၅ ဆ ဖိအားများပြီး လိမ္မော်ရောင် မြူတွေက မျက်နှာပြင်ကို ဖုံးကွယ်ထားပါတယ်။ မျက်နှာပြင်မှာ မီသိန်းနဲ့ အီသိန်း အရည်ကန်တွေ၊ မြစ်ချောင်းတွေနဲ့ သဲခုံတွေ ရှိပြီး ကမ္ဘာနဲ့ အဆင်တူဆုံး ရှုခင်းမျိုး ဖြစ်ပါတယ် — ဒါပေမဲ့ အပူချိန်က −၁၇၉ °C ဖြစ်ပါတယ်။\n\nHuygens ယာဉ်က ၂၀၀၅ ခုနှစ်မှာ ဆင်းသက်ခဲ့ပြီး Dragonfly က ၂၀၃၄ မှာ ပျံသန်းစူးစမ်းမှာ ဖြစ်ပါတယ်။ ရေခဲလွှာအောက်မှာ ဆားငန်သမုဒ္ဒရာလည်း ရှိနေပါတယ်။ အသေးစိတ်ကို Titan မျက်နှာပြင် ကဏ္ဍမှာ ကြည့်နိုင်ပါတယ်။',
        'Titan is 5,150 km across, larger than Mercury. Its nitrogen atmosphere has 1.5 times Earth surface pressure, and orange haze hides the ground. The surface has lakes and rivers of liquid methane and ethane and fields of dunes — the most Earth-like landscape known, at −179 °C.\n\nHuygens landed there in 2005, and Dragonfly will explore by flying in 2034. A salty ocean also hides beneath the ice. See the Titan Surface section for more.',
      ),
    },
    {
      id: 'enceladus', title: t('Enceladus — ရေပန်းထွက်တဲ့ လ', 'Enceladus — the spraying moon'),
      body: t(
        'Enceladus ဟာ အချင်း ၅၀၀ ကီလိုမီတာသာ ရှိပေမဲ့ တောင်ဝင်ရိုးစွန်းက အက်ကြောင်းတွေကနေ ရေငွေ့နဲ့ ရေခဲမှုန်တွေ အာကာသထဲ ပန်းထွက်နေပါတယ်။ Cassini က ဒီပန်းထွက်မှုကို ဖြတ်ပျံပြီး ဆား၊ အော်ဂဲနစ် မော်လီကျူးတွေနဲ့ ဟိုက်ဒရိုဂျင်ကို တွေ့ရှိခဲ့ပါတယ် — ရေခဲအောက်မှာ ပူနွေးတဲ့ သမုဒ္ဒရာ ရှိကြောင်း သက်သေ ဖြစ်ပါတယ်။\n\nဒီပန်းထွက်မှုတွေက E လက်စွပ်ကွင်းကို ဖန်တီးပေးနေပါတယ်။ Enceladus ဟာ သက်ရှိ ရှာဖွေရေးအတွက် အလားအလာအရှိဆုံး နေရာတွေထဲက တစ်ခု ဖြစ်ပြီး အနာဂတ် မစ်ရှင်အတွက် အဓိက ပစ်မှတ် ဖြစ်ပါတယ်။',
        'Enceladus is only about 500 km across, yet cracks at its south pole spray water vapour and ice grains into space. Cassini flew through the plume and found salts, organic molecules and hydrogen — evidence of a warm ocean under the ice.\n\nThe spray feeds the E ring. Enceladus is one of the most promising places to search for life and a prime target for a future mission.',
      ),
    },
    {
      id: 'mimas', title: t('Mimas — Death Star လ', 'Mimas — the Death Star moon'),
      body: t(
        'Mimas မှာ Herschel လို့ခေါ်တဲ့ ဧရာမ မီးတောင်ပေါက်ခွက်ကြီး ရှိတာကြောင့် Star Wars ရုပ်ရှင်ထဲက Death Star နဲ့ တူနေပါတယ်။ ပေါက်ခွက်က လကို ကွဲအက်သွားစေလုနီးပါး ဖြစ်ခဲ့ပါတယ်။\n\n၂၀၂၄ ခုနှစ် လေ့လာမှုတစ်ခုအရ Mimas ရဲ့ ရေခဲလွှာအောက်မှာ ငယ်ရွယ်တဲ့ သမုဒ္ဒရာ ရှိနိုင်ကြောင်း ပြသခဲ့ပေမဲ့ အတည်မပြုရသေးပါဘူး။',
        'Mimas carries the huge Herschel crater, making it look like the Death Star from Star Wars. The impact nearly shattered the moon.\n\nA 2024 study suggested a young ocean may hide beneath its ice, but this is not yet confirmed.',
      ),
    },
    {
      id: 'iapetus', title: t('Iapetus — နှစ်ရောင်လ', 'Iapetus — the two-tone moon'),
      body: t(
        'Iapetus ရဲ့ တစ်ခြမ်းက နှင်းလို ဖြူပြီး အခြားတစ်ခြမ်းက ကျောက်မီးသွေးလို မည်းနေပါတယ်။ အမှောင်ပစ္စည်းတွေက အပြင်ဘက်က လငယ် Phoebe ကနေ လာတာ ဖြစ်နိုင်ပါတယ်။ အီကွေတာတစ်လျှောက်မှာ အမြင့် ၁၃ ကီလိုမီတာခန့်ရှိတဲ့ တောင်တန်းကြီးလည်း ရှိနေပြီး မူလအစကို မသိရသေးပါဘူး။',
        'One hemisphere of Iapetus is bright as snow and the other dark as coal. The dark material may come from the outer moon Phoebe. A mountain ridge about 13 km high runs along its equator, and its origin is still unexplained.',
      ),
    },
    {
      id: 'rhea-dione-tethys', title: t('Rhea၊ Dione နှင့် Tethys', 'Rhea, Dione and Tethys'),
      body: t(
        'Rhea ဟာ စနေဂြိုဟ်ရဲ့ ဒုတိယအကြီးဆုံး လဖြစ်ပြီး ရေခဲနဲ့ ကျောက် ရောနှောထားပါတယ်။ Dione မှာ ရေခဲချောက်ကမ်းပါးတွေ ရှိပြီး သမုဒ္ဒရာ ရှိနိုင်တဲ့ လက္ခဏာတွေ ရှိပါတယ်။ Tethys မှာတော့ Ithaca Chasma လို့ခေါ်တဲ့ လကို သုံးပုံတစ်ပုံ ပတ်နေတဲ့ ဧရာမ ချောက်ကြီး ရှိပါတယ်။',
        'Rhea is the second-largest moon of Saturn, a mix of ice and rock. Dione has bright ice cliffs and hints of an ocean. Tethys carries Ithaca Chasma, a giant canyon stretching a third of the way around the moon.',
      ),
    },
    {
      id: 'shepherds', title: t('လက်စွပ်ထိန်း လငယ်များ', 'Shepherd moons'),
      body: t(
        'Pan နဲ့ Daphnis လို လငယ်လေးတွေဟာ လက်စွပ်ကွင်းတွေထဲက ကွာဟချက်တွေထဲမှာ ပတ်နေပြီး ဆွဲငင်အားနဲ့ ကွာဟချက်တွေကို ထိန်းသိမ်းပေးနေပါတယ်။ Pan ဟာ ဖက်ထုပ်ပုံ ဖြစ်နေပြီး လက်စွပ်ပစ္စည်းတွေ စုပုံနေတဲ့ အစွန်းကြောင်း ရှိပါတယ်။',
        'Small moons such as Pan and Daphnis orbit inside gaps in the rings, using their gravity to keep the gaps clear. Pan is shaped like a dumpling, with a ridge of ring material piled around its equator.',
      ),
    },
  ],
  craftIds: ['pioneer-11', 'voyager-1', 'voyager-2', 'cassini', 'huygens', 'dragonfly'],
  sources: [
    { label: 'NASA — Saturn', url: 'https://science.nasa.gov/saturn/' },
    { label: 'NASA — Cassini', url: 'https://science.nasa.gov/mission/cassini/' },
    { label: 'NASA — Dragonfly', url: 'https://www.nasa.gov/dragonfly/' },
  ],
};

// ------------------------------------------------------------- Titan surface

export const TITAN_SURFACE: {
  title: LocalizedText;
  intro: LocalizedText;
  sections: OuterSection[];
  facts: { label: LocalizedText; value: LocalizedText }[];
  craftIds: string[];
} = {
  title: t('Titan မျက်နှာပြင်', 'Surface of Titan'),
  intro: t(
    'Titan ဟာ ကမ္ဘာကလွဲရင် မျက်နှာပြင်မှာ အရည်ကန်တွေ ရှိတဲ့ တစ်ခုတည်းသော ကိုယ်ထည် ဖြစ်ပါတယ် — ဒါပေမဲ့ အရည်က ရေ မဟုတ်ဘဲ မီသိန်းနဲ့ အီသိန်း ဖြစ်ပါတယ်။ Huygens က ၂၀၀၅ ခုနှစ်မှာ ဆင်းသက်ခဲ့ပြီး Dragonfly က ၂၀၃၄ မှာ ပျံသန်းစူးစမ်းမှာ ဖြစ်ပါတယ်။',
    'Titan is the only body besides Earth with liquid lakes on its surface — but the liquid is methane and ethane, not water. Huygens landed in 2005, and Dragonfly will explore by flying in 2034.',
  ),
  sections: [
    {
      id: 'lakes',
      title: t('မီသိန်းကန်များနဲ့ ပင်လယ်များ', 'Methane lakes and seas'),
      body: t(
        'Titan ရဲ့ မြောက်ဝင်ရိုးစွန်းအနီးမှာ Kraken Mare လို့ခေါ်တဲ့ ပင်လယ်ကြီး ရှိပြီး အရွယ်အစားက ကတ်စပီယံပင်လယ်နဲ့ ဆင်တူပါတယ်။ ကန်တွေဟာ မီသိန်းနဲ့ အီသိန်း အရည်တွေ ဖြစ်ပြီး ကမ်းခြေတွေက ရေခဲနဲ့ အော်ဂဲနစ် ပစ္စည်းတွေ ဖြစ်ပါတယ်။ Cassini ရဲ့ ရေဒါက မြူတွေကို ဖောက်ပြီး ဒီကန်တွေကို မြေပုံဆွဲခဲ့ပါတယ်။\n\nမီသိန်းဟာ ကမ္ဘာပေါ်က ရေလိုပဲ မိုးရွာပြီး မြစ်တွေ စီးဆင်းကာ ကန်တွေထဲ စုပုံပါတယ်။ ဒါပေမဲ့ Titan မှာ တစ်နှစ်က ကမ္ဘာနှစ် ၂၉.၄ နှစ် ကြာတာကြောင့် ရာသီတွေက အလွန်ရှည်လျားပါတယ်။',
        'Near the north pole lies Kraken Mare, a sea comparable in size to the Caspian Sea. The lakes are liquid methane and ethane, with shores of ice and organic material. Cassini radar pierced the haze to map them.\n\nMethane behaves like water on Earth: it rains, flows in rivers and gathers in lakes. But a Titan year lasts 29.4 Earth years, so the seasons are very long.',
      ),
    },
    {
      id: 'dunes',
      title: t('သဲခုံများနဲ့ လွင်ပြင်များ', 'Dunes and plains'),
      body: t(
        'အီကွေတာဒေသမှာ အရှည် ကီလိုမီတာ ရာချီရှိတဲ့ သဲခုံတန်းတွေ ရှိပါတယ်။ သဲတွေက ကျောက်သဲ မဟုတ်ဘဲ လေထုထဲက ကျဆင်းလာတဲ့ အော်ဂဲနစ် အမှုန်တွေ ဖြစ်နိုင်ပါတယ်။ Huygens ဆင်းသက်ခဲ့တဲ့ နေရာမှာ ရေခဲကျောက်ခဲလေးတွေကို မြင်ရပြီး မြစ်ချောင်းတွေက တိုက်စားထားတဲ့ လက္ခဏာတွေ ရှိပါတယ်။\n\nDragonfly က Shangri-La သဲခုံဒေသမှာ ဆင်းသက်ပြီး Selk မီးတောင်ပေါက်ခွက်ဆီ ပျံသွားဖို့ စီစဉ်ထားပါတယ်။ ပေါက်ခွက်မှာ ရေခဲနဲ့ အော်ဂဲနစ်တွေ ရောနှောခဲ့ဖူးတာကြောင့် သက်ရှိဖြစ်ပေါ်မှု ဓာတုဗေဒအတွက် အရေးကြီးပါတယ်။',
        'Around the equator stretch dune fields hundreds of kilometres long. The sand is probably not rock but organic grains that fall from the atmosphere. Where Huygens landed, rounded pebbles of water ice showed signs of being washed by flowing liquid.\n\nDragonfly plans to land in the Shangri-La dune fields and fly toward Selk crater, where ice and organics once mixed — important chemistry for the origins of life.',
      ),
    },
    {
      id: 'atmosphere',
      title: t('ထူထပ်တဲ့ လေထု', 'A thick atmosphere'),
      body: t(
        'Titan ရဲ့ လေထုက နိုက်ထရိုဂျင် ၉၅% ခန့် ဖြစ်ပြီး ဖိအားက ကမ္ဘာထက် ၁.၅ ဆ များပါတယ်။ အပူချိန်က −၁၇၉ °C ဖြစ်ပြီး လေထုအပေါ်လွှာမှာ နေရောင်ခြည်က မီသိန်းကို ဖြိုခွဲပြီး လိမ္မော်ရောင် မြူတွေ ဖန်တီးနေပါတယ်။ ဒီမြူတွေကြောင့် မျက်နှာပြင်ကို အလင်းရောင်နဲ့ တိုက်ရိုက် မြင်ရခက်ပါတယ်။\n\nလေထုထူပြီး ဆွဲငင်အားနည်းတာကြောင့် ပျံသန်းရ အလွန်လွယ်ပါတယ်။ လူတစ်ယောက်ဟာ လက်မောင်းမှာ အတောင်ပံတပ်ပြီး ပျံနိုင်လောက်အောင် ဖြစ်ပါတယ် — ဒါပေမဲ့ အအေးဒဏ်နဲ့ အောက်ဆီဂျင် မရှိတာကြောင့် အာကာသဝတ်စုံ လိုအပ်မှာ ဖြစ်ပါတယ်။',
        'The atmosphere of Titan is about 95% nitrogen with 1.5 times Earth surface pressure. The temperature is −179 °C, and sunlight breaking apart methane high above creates the orange haze that hides the surface in visible light.\n\nThick air and low gravity make flying easy: a person with wings strapped to their arms could fly, though the cold and lack of oxygen would still demand a spacesuit.',
      ),
    },
    {
      id: 'ocean',
      title: t('ရေခဲအောက်က သမုဒ္ဒရာ', 'An ocean under the ice'),
      body: t(
        'Titan ရဲ့ ရေခဲလွှာအောက် ကီလိုမီတာ ၅၀–၁၀၀ ခန့်မှာ ဆားငန်ရေသမုဒ္ဒရာ ရှိနေတယ်လို့ Cassini ရဲ့ ဆွဲငင်အားတိုင်းတာမှုတွေက ပြသပါတယ်။ ဒီသမုဒ္ဒရာဟာ ကမ္ဘာသမုဒ္ဒရာထက် ဆားပိုငန်နိုင်ပြီး အမိုးနီးယား ပါဝင်နိုင်ပါတယ်။\n\nမျက်နှာပြင်က အော်ဂဲနစ်ပစ္စည်းတွေနဲ့ အောက်က ရေတို့ တစ်ချိန်ချိန်မှာ ရောနှောခဲ့ရင် သက်ရှိ ဖြစ်ပေါ်ဖို့ အခြေအနေတွေ ရှိလာနိုင်ပါတယ်။ ဒါကြောင့် Titan ဟာ သက်ရှိရှာဖွေရေးအတွက် အရေးကြီးတဲ့ ပစ်မှတ် ဖြစ်ပါတယ်။',
        'Gravity measurements from Cassini show a salty ocean 50 to 100 km beneath the ice shell of Titan. It may be saltier than Earth oceans and may contain ammonia.\n\nIf surface organics and the water below have ever mixed, conditions for life could arise. That makes Titan an important target in the search for life.',
      ),
    },
    {
      id: 'huygens-landing',
      title: t('Huygens ဆင်းသက်ခဲ့တဲ့ နေရာ', 'Where Huygens landed'),
      body: t(
        '၂၀၀၅ ဇန်နဝါရီ ၁၄ ရက်မှာ Huygens ဟာ မြူတွေကို ဖောက်ဆင်းပြီး Adiri ဒေသအနီးက လွင်ပြင်မှာ ဆင်းသက်ခဲ့ပါတယ်။ ဆင်းသက်စဉ်မှာ မြစ်ချောင်းကွန်ရက်တွေနဲ့ ကမ်းခြေလို နေရာတွေကို ဓာတ်ပုံရိုက်ခဲ့ပြီး မြေပြင်မှာ ရေခဲကျောက်ခဲလေးတွေ မြင်ရပါတယ်။ ဒါဟာ အဝေးဆုံး ဆင်းသက်မှု မှတ်တမ်း ဖြစ်နေဆဲ ဖြစ်ပါတယ်။\n\nယာဉ်ဟာ မြေပြင်မှာ တစ်နာရီကျော် အချက်အလက်တွေ ပို့နေခဲ့ပြီး စုစုပေါင်း လေးနာရီခွဲခန့် အချက်အလက်တွေ ရရှိခဲ့ပါတယ်။ ဆက်သွယ်ရေးချန်နယ် တစ်ခုရဲ့ အမှားကြောင့် ဓာတ်ပုံတစ်ဝက်ခန့် ဆုံးရှုံးခဲ့ပါတယ်။',
        'On 14 January 2005 Huygens descended through the haze and landed on a plain near the bright region Adiri. During descent it photographed river channels and shoreline-like features, and on the ground it saw rounded pebbles of water ice. It remains the most distant landing ever made.\n\nIt transmitted from the surface for over an hour, with about four and a half hours of data in total. A communications channel fault cost about half the images.',
      ),
    },
  ],
  facts: [
    { label: t('အချင်း', 'Diameter'), value: t('၅,၁၅၀ km (မာကျူရီထက် ကြီး)', '5,150 km (larger than Mercury)') },
    { label: t('အပူချိန်', 'Temperature'), value: t('−၁၇၉ °C', '−179 °C') },
    { label: t('ဖိအား', 'Pressure'), value: t('ကမ္ဘာရဲ့ ၁.၅ ဆ', '1.5x Earth') },
    { label: t('လေထု', 'Atmosphere'), value: t('နိုက်ထရိုဂျင် ~၉၅%၊ မီသိန်း ~၅%', 'About 95% nitrogen, 5% methane') },
    { label: t('ဆွဲငင်အား', 'Gravity'), value: t('ကမ္ဘာရဲ့ ၁၄% (လထက် အနည်းငယ် နည်း)', '14% of Earth (slightly less than the Moon)') },
    { label: t('တစ်ရက် / ပတ်လမ်း', 'Day / orbit'), value: t('၁၆ ကမ္ဘာရက် (စနေဂြိုဟ်ကို မျက်နှာတစ်ဖက်တည်း ပြထား)', '16 Earth days (tidally locked to Saturn)') },
    { label: t('အရည်ကန်များ', 'Liquid lakes'), value: t('မီသိန်း/အီသိန်း — မြောက်ဝင်ရိုးစွန်းမှာ အများဆုံး', 'Methane/ethane — mostly near the north pole') },
    { label: t('ပထမဆုံး ဆင်းသက်မှု', 'First landing'), value: t('Huygens — ၂၀၀၅ ဇန်နဝါရီ ၁၄', 'Huygens — 14 January 2005') },
    { label: t('နောက်ထပ် ယာဉ်', 'Next visitor'), value: t('Dragonfly — ၂၀၂၈ လွှတ်တင်၊ ၂၀၃၄ ဆင်းသက် (အစီအစဉ်)', 'Dragonfly — launch 2028, land 2034 (planned)') },
  ],
  craftIds: ['huygens', 'dragonfly'],
};

// ====================================================================== URANUS

const URANUS: OuterBody = {
  id: 'uranus',
  name: t('ယူရေးနပ်စ်ဂြိုဟ် (Uranus)', 'Uranus'),
  accent: '#7fd4d9',
  hub: [
    { view: 'info', title: t('ယူရေးနပ်စ်ဂြိုဟ် အချက်အလက်', 'Uranus Facts'), hint: t('ဘေးတိုက် လည်ပတ်နေတဲ့ ရေခဲဧရာမဂြိုဟ်', 'The ice giant that rolls on its side') },
    { view: 'layers', title: t('အတွင်းလွှာများ', 'Interior Layers'), hint: t('ရေခဲ၊ အမိုးနီးယားနဲ့ စိန်မိုး ဖြစ်နိုင်ခြေ', 'Ices, ammonia and possible diamond rain') },
    { view: 'orbit', title: t('ပတ်လမ်းထဲက ယာဉ်များ', 'In Orbit'), hint: t('ယာဉ် မရှိသေးပါ — အနာဂတ် မစ်ရှင် အဆိုပြုချက်', 'No orbiter yet — a proposed future mission') },
    { view: 'spacecraft', title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'), hint: t('Voyager 2 ရဲ့ တစ်ကြိမ်တည်းသော လာရောက်မှု', 'The single visit by Voyager 2') },
    { view: 'moons', title: t('လများ — Miranda နှင့် အဖော်များ', 'Moons — Miranda and companions'), hint: t('ချောက်ကမ်းပါးအမြင့်ဆုံး လနဲ့ Shakespeare နာမည်များ', 'The tallest cliff and Shakespearean names') },
  ],
  info: [
    {
      id: 'sideways',
      title: t('ဘေးတိုက် လည်ပတ်နေတဲ့ ဂြိုဟ်', 'The planet that rolls on its side'),
      body: t(
        'ယူရေးနပ်စ်ရဲ့ ဝင်ရိုးက ၉၇.၈ ဒီဂရီ စောင်းနေတာကြောင့် ဂြိုဟ်ဟာ ဘေးတိုက် လှိမ့်သွားသလို ပတ်လမ်းကို သွားနေပါတယ်။ လက်စွပ်ကွင်းတွေနဲ့ လတွေကလည်း ဒီစောင်းနေတဲ့ အပြားထဲမှာပဲ ပတ်နေပါတယ်။ ဒါဟာ ရှေးဟောင်းကာလမှာ ကမ္ဘာအရွယ်အစား ကိုယ်ထည်တစ်ခုနဲ့ တိုက်မိခဲ့လို့ ဖြစ်နိုင်ပါတယ်။\n\nဒါကြောင့် ရာသီတွေက အစွန်းရောက်ပါတယ်။ ဝင်ရိုးစွန်းတစ်ခုဟာ နှစ်ပေါင်း ၂၁ နှစ်ကြာ နေရောင် ဆက်တိုက် ရနေပြီး နောက်တစ်ခြမ်းက အမှောင်ထဲမှာ ရှိနေပါတယ်။ တစ်နှစ်က ကမ္ဘာနှစ် ၈၄ နှစ် ကြာပြီး တစ်ရက်က ၁၇ နာရီ ၁၄ မိနစ်ခန့် ဖြစ်ပါတယ်။ ၂၀၂၅ ခုနှစ်မှာ Hubble တိုင်းတာမှုက လည်ပတ်ကာလကို ၁၇ နာရီ ၁၄ မိနစ် ၅၂ စက္ကန့်အဖြစ် ပိုတိကျအောင် ပြင်ဆင်ခဲ့ပါတယ်။',
        'The axis of Uranus tilts 97.8 degrees, so the planet rolls around its orbit on its side, with its rings and moons circling in the same tilted plane. A collision with an Earth-sized body long ago probably knocked it over.\n\nThe seasons are extreme: one pole basks in sunlight for 21 years while the other sits in darkness. A year lasts 84 Earth years and a day about 17 hours 14 minutes. In 2025 Hubble refined the rotation period to 17 hours 14 minutes 52 seconds.',
      ),
    },
    {
      id: 'ice-giant',
      title: t('ရေခဲဧရာမ — ဓာတ်ငွေ့ဧရာမ မဟုတ်ပါ', 'An ice giant, not a gas giant'),
      body: t(
        'ယူရေးနပ်စ်နဲ့ နက်ပကျွန်းကို "ရေခဲဧရာမ" လို့ ခေါ်ပါတယ်။ ကြာသပတေးနဲ့ စနေလို ဟိုက်ဒရိုဂျင် အများစု မဟုတ်ဘဲ ရေ၊ အမိုးနီးယားနဲ့ မီသိန်း "ရေခဲ" တွေက ထုထည်အများစု ဖြစ်ပါတယ်။ ဒီပစ္စည်းတွေဟာ အတွင်းပိုင်းမှာ အလွန်ပူပြီး ဖိအားများတဲ့ အရည်ပျော်သလို ဖြစ်နေပါတယ်။\n\nအချင်းက ၅၁,၁၁၈ ကီလိုမီတာ ရှိပြီး ကမ္ဘာ ၁၄.၅ ဆ လေးပါတယ်။ အပြာစိမ်းရောင်က လေထုထဲက မီသိန်းက အနီရောင် အလင်းကို စုပ်ယူလို့ ဖြစ်ပါတယ်။ မီသိန်းမြူလွှာကြောင့် ဂြိုဟ်က အလွန်နူးညံ့ပြီး အစင်းကြောင်းတွေ သိပ်မမြင်ရပါဘူး။',
        'Uranus and Neptune are called ice giants. Unlike Jupiter and Saturn, they are not mostly hydrogen: water, ammonia and methane ices make up most of their mass, existing deep inside as hot, dense fluids.\n\nUranus is 51,118 km across and 14.5 times the mass of Earth. Its blue-green colour comes from methane absorbing red light, and a methane haze makes it look almost featureless.',
      ),
    },
    {
      id: 'coldest',
      title: t('အအေးဆုံး လေထု', 'The coldest atmosphere'),
      body: t(
        'ယူရေးနပ်စ်ရဲ့ လေထုအပူချိန်က −၂၂၄ °C အထိ ကျဆင်းခဲ့ပြီး ဂြိုဟ်တွေထဲမှာ တိုင်းတာဖူးသမျှ အအေးဆုံး ဖြစ်ပါတယ်။ ကြာသပတေး၊ စနေနဲ့ နက်ပကျွန်းတို့လို အတွင်းအပူ အများကြီး ထုတ်လွှတ်ခြင်း မရှိသလောက် ဖြစ်နေတာက ပဟေဠိတစ်ခု ဖြစ်ပါတယ်။ တိုက်မိမှုကြီးက အတွင်းအပူကို လွတ်ထွက်စေခဲ့တာ ဖြစ်နိုင်ပါတယ်။\n\nဒါပေမဲ့ လေပြင်းတွေက တစ်နာရီ ၉၀၀ ကီလိုမီတာအထိ တိုက်ခတ်နိုင်ပြီး တောက်ပတဲ့ တိမ်ဖြူတွေ တစ်ခါတစ်ရံ ပေါ်ပေါက်တတ်ပါတယ်။ နွေရာသီ ဝင်ရိုးစွန်းမှာ တိမ်လှုပ်ရှားမှုတွေ ပိုများလာတာကို Hubble က စောင့်ကြည့်ခဲ့ပါတယ်။',
        'The atmosphere of Uranus has been measured at −224 °C, the coldest of any planet. Unlike Jupiter, Saturn and Neptune, it radiates almost no internal heat, which is a puzzle — the ancient impact may have let the heat escape.\n\nYet winds can reach 900 km/h, and bright white clouds sometimes appear. Hubble has watched activity increase over the summer pole.',
      ),
    },
    {
      id: 'magnetic',
      title: t('ထူးဆန်းတဲ့ သံလိုက်စက်ကွင်း', 'A lopsided magnetic field'),
      body: t(
        'Voyager 2 က ယူရေးနပ်စ်ရဲ့ သံလိုက်စက်ကွင်းဟာ လည်ပတ်ဝင်ရိုးကနေ ၅၉ ဒီဂရီ စောင်းနေပြီး ဂြိုဟ်ဗဟိုကနေ သုံးပုံတစ်ပုံခန့် ရွေ့နေကြောင်း တွေ့ရှိခဲ့ပါတယ်။ ဒါကြောင့် သံလိုက်စက်ကွင်းဟာ နေ့တိုင်း လှုပ်ခါပြီး ဖွင့်လိုက်ပိတ်လိုက် ဖြစ်နေပါတယ်။\n\nဒီစက်ကွင်းဟာ အတွင်းပိုင်း နက်နက်က မဟုတ်ဘဲ ရေခဲအလွှာရဲ့ အပေါ်ပိုင်း လျှပ်စစ်စီးနိုင်တဲ့ အရည်လွှာကနေ ဖြစ်ပေါ်လာတာ ဖြစ်နိုင်ပါတယ်။ အော်ရိုရာအလင်းတွေကလည်း ဝင်ရိုးစွန်းတွေမှာ မဟုတ်ဘဲ အလယ်လတ္တီတွဒ်တွေမှာ ပေါ်ပေါက်တတ်ပါတယ်။',
        'Voyager 2 found the magnetic field of Uranus tilted 59 degrees from the rotation axis and offset by about a third of the radius from the centre. As the planet spins, the field wobbles and switches on and off each day.\n\nThe field probably arises not deep in the core but in a conducting fluid layer near the top of the icy mantle. Auroras appear at mid-latitudes rather than at the poles.',
      ),
    },
    {
      id: 'rings',
      title: t('ကျဉ်းမြောင်းတဲ့ လက်စွပ်ကွင်းများ', 'Narrow dark rings'),
      body: t(
        'ယူရေးနပ်စ်မှာ လက်စွပ်ကွင်း ၁၃ ကွင်းခန့် ရှိပြီး အများစုက ကျဉ်းမြောင်းပြီး မှောင်ပါတယ်။ ၁၉၇၇ ခုနှစ်မှာ ကြယ်တစ်စင်းရဲ့ အလင်း မှိတ်တုတ်မှိတ်တုတ် ဖြစ်တာကို ကြည့်ပြီး ရှာဖွေတွေ့ရှိခဲ့ပါတယ် — ဒါဟာ စနေဂြိုဟ်ကလွဲရင် လက်စွပ်ကွင်း ရှာဖွေတွေ့ရှိမှု ပထမဆုံး ဖြစ်ပါတယ်။\n\nအပြင်ဘက်ဆုံး လက်စွပ်နှစ်ကွင်းက အပြာနဲ့ အနီ အရောင် ရှိပါတယ်။ James Webb တယ်လီစကုပ်က ၂၀၂၃ ခုနှစ်မှာ လက်စွပ်တွေနဲ့ ဝင်ရိုးစွန်း တိမ်ဦးထုပ်ကို အသေးစိတ် ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။',
        'Uranus has about 13 rings, most of them narrow and dark. They were discovered in 1977 when astronomers watched a star blink as the rings passed in front of it — the first ring system found beyond Saturn.\n\nThe two outermost rings are blue and red. In 2023 the James Webb Space Telescope imaged the rings and the polar cap in detail.',
      ),
    },
    {
      id: 'discovery',
      title: t('၁၇၈၁ — တယ်လီစကုပ်နဲ့ ရှာဖွေတွေ့ရှိမှု', '1781 — found with a telescope'),
      body: t(
        'William Herschel က ၁၇၈၁ ခုနှစ် မတ် ၁၃ ရက်မှာ ယူရေးနပ်စ်ကို ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။ ဒါဟာ သမိုင်းမှာ ပထမဆုံး ရှာဖွေတွေ့ရှိတဲ့ ဂြိုဟ်အသစ် ဖြစ်ပြီး ရှေးဟောင်းကာလကတည်းက သိခဲ့တဲ့ ဂြိုဟ်ငါးလုံးအပြင် ပထမဆုံး ထပ်တိုးလာတာ ဖြစ်ပါတယ်။ အစပိုင်းမှာ ကြယ်တံခွန်လို့ ထင်ခဲ့ပါတယ်။\n\nနာမည်က ဂရိကောင်းကင်နတ်ဘုရား Ouranos ကို အစွဲပြုထားပြီး အခြားဂြိုဟ်တွေလို ရောမနာမည် မဟုတ်ဘဲ ဂရိနာမည် ဖြစ်နေတာ ထူးခြားပါတယ်။ ယူရေးနပ်စ်ရဲ့ ပတ်လမ်း လွဲချော်မှုတွေကပဲ နက်ပကျွန်းကို ရှာဖွေတွေ့ရှိဖို့ လမ်းပြခဲ့ပါတယ်။',
        'William Herschel discovered Uranus on 13 March 1781. It was the first new planet found in history, doubling the known Solar System beyond the five planets of antiquity. At first he thought it was a comet.\n\nIts name comes from Ouranos, the Greek sky god — uniquely Greek among the planets. Wobbles in its orbit later pointed astronomers to Neptune.',
      ),
    },
    {
      id: 'one-visit',
      title: t('တစ်ကြိမ်တည်းသော လာရောက်မှု', 'Visited only once'),
      body: t(
        'ယူရေးနပ်စ်ဆီ ရောက်ဖူးတဲ့ ယာဉ်က Voyager 2 တစ်စင်းတည်းသာ ရှိပြီး ၁၉၈၆ ဇန်နဝါရီ ၂၄ ရက်မှာ ဖြတ်ပျံခဲ့ပါတယ်။ အဲဒီအချိန်က တောင်ဝင်ရိုးစွန်းက နေဘက်ကို မျက်နှာမူနေပြီး ဂြိုဟ်က အလွန်နူးညံ့တဲ့ အပြာစိမ်းရောင် လုံးလုံးအဖြစ် မြင်ရပါတယ်။ လအသစ် ၁၀ စင်းနဲ့ လက်စွပ်ကွင်းအသစ် နှစ်ကွင်းကို ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။\n\nအဲဒီနောက်ပိုင်း နှစ်ပေါင်း ၄၀ ကျော် ကြာတဲ့အထိ ယာဉ်တစ်စင်းမှ ပြန်မရောက်သေးပါဘူး။ ၂၀၂၂ ခုနှစ် အမေရိကန် ဆယ်နှစ်စီမံကိန်းက Uranus Orbiter and Probe ကို အဦးစားပေး အကြီးဆုံး မစ်ရှင်အဖြစ် အကြံပြုခဲ့ပေမဲ့ ၂၀၂၆ ဒီဇင်ဘာအထိ တရားဝင် အတည်ပြုပြီး လွှတ်တင်ရက် သတ်မှတ်ထားခြင်း မရှိသေးပါဘူး။',
        'Only one spacecraft has ever been to Uranus: Voyager 2, which flew past on 24 January 1986. The south pole faced the Sun and the planet looked like a smooth blue-green ball. It discovered ten new moons and two new rings.\n\nNo craft has returned in the more than 40 years since. The 2022 US decadal survey recommended a Uranus Orbiter and Probe as the top flagship priority, but as of December 2026 it has no formal approval or launch date.',
      ),
    },
    {
      id: 'diamond-rain',
      title: t('စိန်မိုး ရွာသွန်းနိုင်ခြေ', 'Possible diamond rain'),
      body: t(
        'ယူရေးနပ်စ်နဲ့ နက်ပကျွန်းရဲ့ အတွင်းပိုင်းမှာ ဖိအားနဲ့ အပူချိန် အလွန်များတာကြောင့် မီသိန်း မော်လီကျူးတွေက ကွဲထွက်ပြီး ကာဗွန်အက်တမ်တွေက စိန်ပုံဆောင်ခဲတွေ ဖြစ်လာကာ အောက်ကို နစ်ဆင်းသွားနိုင်ပါတယ်။ ဒါကို "စိန်မိုး" လို့ ခေါ်ကြပါတယ်။\n\nဓာတ်ခွဲခန်းမှာ လေဆာနဲ့ အလွန်မြင့်တဲ့ ဖိအားဖန်တီးပြီး ဒီဖြစ်စဉ်ကို စမ်းသပ်ပြခဲ့ပေမဲ့ ဂြိုဟ်အတွင်းမှာ တကယ် ဖြစ်နေလားဆိုတာ အတည်မပြုရသေးပါဘူး။ စိန်မိုးက အတွင်းအပူကို သယ်ဆောင်ပေးနိုင်ပါတယ်။',
        'Deep inside Uranus and Neptune, pressure and temperature may be so extreme that methane molecules break apart and carbon atoms form diamond crystals that sink downward — so-called diamond rain.\n\nLaboratory experiments with lasers have reproduced the process, but whether it truly happens inside the planet is unconfirmed. Diamond rain could help carry internal heat outward.',
      ),
    },
  ],
  facts: [
    { label: t('အချင်း (အီကွေတာ)', 'Diameter (equator)'), value: t('၅၁,၁၁၈ km (ကမ္ဘာ ၄ ဆ)', '51,118 km (4 Earths)') },
    { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာ ၁၄.၅ ဆ', '14.5 Earth masses') },
    { label: t('သိပ်သည်းဆ', 'Density'), value: t('၁.၂၇ g/cm³', '1.27 g/cm³') },
    { label: t('ဆွဲငင်အား (တိမ်ထိပ်)', 'Gravity (cloud tops)'), value: t('ကမ္ဘာရဲ့ ၉၁% (၈.၉ m/s²)', '91% of Earth (8.9 m/s²)') },
    { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('ပျမ်းမျှ ၂.၉ ဘီလီယံ km (၁၉.၂ AU)', '2.9 billion km average (19.2 AU)') },
    { label: t('တစ်နှစ်', 'Year length'), value: t('ကမ္ဘာနှစ် ၈၄ နှစ်', '84 Earth years') },
    { label: t('တစ်ရက်', 'Day length'), value: t('၁၇ နာရီ ၁၄ မိနစ် ၅၂ စက္ကန့် (၂၀၂၅ တိုင်းတာမှု)', '17 h 14 min 52 s (2025 measurement)') },
    { label: t('ဝင်ရိုးစောင်းမှု', 'Axial tilt'), value: t('၉၇.၈ ဒီဂရီ (ဘေးတိုက်)', '97.8 degrees (on its side)') },
    { label: t('အပူချိန်', 'Temperature'), value: t('အနိမ့်ဆုံး −၂၂၄ °C (ဂြိုဟ်တွေထဲ အအေးဆုံး)', 'Minimum −224 °C (coldest planet)') },
    { label: t('လေထု', 'Atmosphere'), value: t('ဟိုက်ဒရိုဂျင် ~၈၃%၊ ဟီလီယမ် ~၁၅%၊ မီသိန်း ~၂%', 'About 83% hydrogen, 15% helium, 2% methane') },
    { label: t('လများ', 'Moons'), value: t('၂၉ စင်း (၂၀၂၅ ဩဂုတ် ကြေညာချက် အပါအဝင်)', '29 (including the Aug 2025 announcement)') },
    { label: t('လက်စွပ်ကွင်းများ', 'Rings'), value: t('၁၃ ကွင်းခန့်၊ ကျဉ်းပြီး မှောင်', 'About 13, narrow and dark') },
    { label: t('ရှာဖွေတွေ့ရှိမှု', 'Discovered'), value: t('၁၇၈၁ — William Herschel', '1781 — William Herschel') },
    { label: t('လာရောက်ဖူးသော ယာဉ်', 'Spacecraft visits'), value: t('Voyager 2 တစ်စင်းတည်း (၁၉၈၆)', 'Voyager 2 only (1986)') },
  ],
  layers: [
    {
      id: 'atmosphere', name: t('လေထု (Atmosphere)', 'Atmosphere'),
      depth: t('တိမ်ထိပ်မှ ~၁၀၀ km အောက်', 'Cloud tops to ~100 km down'), thickness: t('မီသိန်းမြူလွှာ အပါအဝင်', 'Including the methane haze'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ မီသိန်း', 'Hydrogen, helium, methane'),
      temperature: t('−၂၂၄ °C အထိ အေး', 'As cold as −224 °C'), state: t('ဓာတ်ငွေ့နဲ့ မြူများ', 'Gas and haze'),
      body: t(
        'မီသိန်းက အနီရောင်အလင်းကို စုပ်ယူပြီး အပြာစိမ်းရောင် ပေးပါတယ်။ အပေါ်လွှာမှာ မီသိန်းက အေးခဲပြီး မြူအဖြစ် ကျဆင်းနေပါတယ်။ လေပြင်းတွေက တစ်နာရီ ၉၀၀ ကီလိုမီတာအထိ တိုက်ခတ်နိုင်ပါတယ်။',
        'Methane absorbs red light and gives the blue-green colour. High up, methane freezes and falls as haze. Winds can reach 900 km/h.',
      ),
      color: '#a8e6e8', radiusFrac: 1.0,
    },
    {
      id: 'envelope', name: t('ဟိုက်ဒရိုဂျင်-ဟီလီယမ် အခွံ', 'Hydrogen-Helium Envelope'),
      depth: t('~၁၀၀–~၅,၀၀၀ km', '~100 to ~5,000 km'), thickness: t('အချင်းဝက်ရဲ့ ~၂၀% (မော်ဒယ်)', 'About 20% of the radius (model)'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ မီသိန်း အနည်းငယ်', 'Hydrogen, helium, some methane'),
      temperature: t('ထောင်ချီ °C အထိ တက်လာ', 'Rising to thousands of °C'), state: t('ဖိအားများသော အရည်', 'Compressed fluid'),
      body: t(
        'ကြာသပတေးဂြိုဟ်နဲ့ မတူဘဲ ဒီအခွံက ပါးလွှာပါတယ်။ အောက်ကို ဆင်းသွားရင် ရေ၊ အမိုးနီးယားနဲ့ မီသိန်းတွေ ပိုများလာပြီး ရေခဲအလွှာထဲ တဖြည်းဖြည်း ပြောင်းသွားပါတယ်။ နယ်နိမိတ်က ထက်မြက်ခြင်း မရှိပါဘူး။',
        'Unlike Jupiter, this envelope is thin. Going deeper, water, ammonia and methane become more abundant and it gradually turns into the icy mantle. There is no sharp boundary.',
      ),
      color: '#6fc3c9', radiusFrac: 0.8,
    },
    {
      id: 'ionic', name: t('အိုင်းယွန်း သမုဒ္ဒရာ အလွှာ', 'Ionic Ocean Layer'),
      depth: t('~၅,၀၀၀–~၁၀,၀၀၀ km', '~5,000 to ~10,000 km'), thickness: t('မော်ဒယ် ခန့်မှန်း', 'Model estimate'),
      composition: t('ရေ-အမိုးနီးယား အရည်၊ လျှပ်စစ်စီးနိုင်', 'Water-ammonia fluid, electrically conducting'),
      temperature: t('~၂,၀၀၀–၄,၀၀၀ °C (ခန့်မှန်း)', 'About 2,000–4,000 °C (estimated)'), state: t('အလွန်ပူသော အရည်', 'Superhot fluid'),
      body: t(
        'ဒီအလွှာမှာ ရေမော်လီကျူးတွေက အိုင်းယွန်းတွေ ကွဲထွက်ပြီး လျှပ်စစ် စီးနိုင်လာပါတယ်။ ထူးဆန်းတဲ့ သံလိုက်စက်ကွင်းဟာ ဒီပါးလွှာတဲ့ အလွှာကနေ ဖြစ်ပေါ်လာတာ ဖြစ်နိုင်ပါတယ်။',
        'Here water molecules split into ions and the fluid conducts electricity. The strange magnetic field may be generated in this relatively thin shell.',
      ),
      color: '#3d8fa8', radiusFrac: 0.65,
    },
    {
      id: 'mantle', name: t('ရေခဲအလွှာ (Icy Mantle)', 'Icy Mantle'),
      depth: t('~၁၀,၀၀၀–~၂၀,၀၀၀ km', '~10,000 to ~20,000 km'), thickness: t('ထုထည်အများစု', 'Most of the mass'),
      composition: t('ရေ၊ အမိုးနီးယား၊ မီသိန်း "ရေခဲ" များ', 'Water, ammonia and methane ices'),
      temperature: t('~၅,၀၀၀ °C ခန့် (ခန့်မှန်း)', 'About 5,000 °C (estimated)'), state: t('အလွန်ပူ၊ ဖိအားများသော အရည်ပျော်', 'Hot dense fluid'),
      body: t(
        '"ရေခဲ" ဆိုပေမဲ့ တကယ်တော့ အလွန်ပူပြီး သိပ်သည်းတဲ့ အရည်ပျော်သလို ဖြစ်နေပါတယ်။ မီသိန်းကနေ စိန်မိုး ဖြစ်ပေါ်နိုင်တဲ့ ဒေသလည်း ဒီမှာ ဖြစ်ပါတယ်။ ဒီအလွှာရဲ့ အသေးစိတ် ဖွဲ့စည်းပုံကို မသိရသေးပါဘူး။',
        'Despite the name ice, this material is a hot, dense fluid. This is also where diamond rain from methane could occur. Its detailed structure is still unknown.',
      ),
      color: '#256b87', radiusFrac: 0.45,
    },
    {
      id: 'core', name: t('ကျောက်အူတိုင် (Rocky Core)', 'Rocky Core'),
      depth: t('ဗဟိုအနီး', 'Near the centre'), thickness: t('ကမ္ဘာထုထည် ~၀.၅–၁ ဆ (ခန့်မှန်း)', 'About 0.5–1 Earth mass (estimated)'),
      composition: t('ကျောက်နဲ့ သံ ရောနှော', 'Rock and iron mix'),
      temperature: t('~၅,၀၀၀–၇,၀၀၀ °C (ခန့်မှန်း)', 'About 5,000–7,000 °C (estimated)'), state: t('မသေချာ', 'Uncertain'),
      body: t(
        'အူတိုင်က သေးငယ်တယ်လို့ ယူဆရပေမဲ့ အရွယ်အစားနဲ့ ဖွဲ့စည်းပုံကို တိုက်ရိုက် တိုင်းတာထားခြင်း မရှိပါဘူး။ အနာဂတ် ပတ်လမ်းယာဉ်ရဲ့ ဆွဲငင်အားတိုင်းတာမှုတွေက အဖြေပေးနိုင်မှာ ဖြစ်ပါတယ်။',
        'The core is thought to be small, but its size and composition have never been measured directly. Gravity measurements from a future orbiter could answer this.',
      ),
      color: '#f5c542', radiusFrac: 0.2,
    },
  ],
  moons: [
    {
      id: 'miranda', title: t('Miranda — ချောက်ကမ်းပါးအမြင့်ဆုံး လ', 'Miranda — the tallest cliff'),
      body: t(
        'Miranda ဟာ အချင်း ၄၇၀ ကီလိုမီတာသာ ရှိပေမဲ့ မျက်နှာပြင်က အလွန်ရှုပ်ထွေးပါတယ်။ Verona Rupes လို့ခေါ်တဲ့ ချောက်ကမ်းပါးက အမြင့် ၂၀ ကီလိုမီတာခန့် ရှိပြီး နေအဖွဲ့အစည်းမှာ အမြင့်ဆုံး ဖြစ်နိုင်ပါတယ်။ ဆွဲငင်အားနည်းတာကြောင့် ကျဆင်းရင် မိနစ် ၁၂ မိနစ်ခန့် ကြာမှာ ဖြစ်ပါတယ်။\n\nမျက်နှာပြင်ရဲ့ မတူညီတဲ့ ဒေသတွေက လကို တစ်ချိန်က ကွဲအက်ပြီး ပြန်စုစည်းခဲ့သလို ဖြစ်နေပါတယ်။ ဒါပေမဲ့ အတွင်းအပူကြောင့် ဖြစ်တာလည်း ဖြစ်နိုင်ပါတယ်။',
        'Miranda is only about 470 km across, yet its surface is bizarrely complex. The Verona Rupes cliff is about 20 km high, possibly the tallest in the Solar System; in the weak gravity, falling from it would take about 12 minutes.\n\nIts patchwork terrain looks as if the moon once broke apart and reassembled, though internal heating may explain it instead.',
      ),
    },
    {
      id: 'ariel', title: t('Ariel — တောက်ပတဲ့ လ', 'Ariel — the bright moon'),
      body: t(
        'Ariel ဟာ ယူရေးနပ်စ်ရဲ့ လတွေထဲမှာ အတောက်ပဆုံး ဖြစ်ပြီး ချောက်တွေ၊ မြောင်းတွေနဲ့ ချောမွေ့တဲ့ လွင်ပြင်တွေ ရှိပါတယ်။ မျက်နှာပြင်က အတော်ငယ်ရွယ်ပုံ ရပြီး အတွင်းပိုင်းမှာ သမုဒ္ဒရာ ရှိနိုင်တဲ့ လက္ခဏာတွေ ရှိပါတယ်။',
        'Ariel is the brightest of the Uranian moons, with canyons, grooves and smooth plains. Its surface looks relatively young, and there are hints it may hide an ocean inside.',
      ),
    },
    {
      id: 'umbriel', title: t('Umbriel — မှောင်တဲ့ လ', 'Umbriel — the dark moon'),
      body: t(
        'Umbriel ဟာ အမှောင်ဆုံး လဖြစ်ပြီး မီးတောင်ပေါက်ခွက်တွေ များပါတယ်။ Wunda လို့ခေါ်တဲ့ ပေါက်ခွက်တစ်ခုရဲ့ အောက်ခြေမှာ တောက်ပတဲ့ လက်စွပ်ကွင်း ရှိနေပြီး ရေခဲနှင်းခဲ ဖြစ်နိုင်ပါတယ်။',
        'Umbriel is the darkest moon, heavily cratered. One crater, Wunda, has a bright ring on its floor, possibly frost.',
      ),
    },
    {
      id: 'titania-oberon', title: t('Titania နှင့် Oberon', 'Titania and Oberon'),
      body: t(
        'Titania ဟာ အချင်း ၁,၅၇၈ ကီလိုမီတာ ရှိပြီး ယူရေးနပ်စ်ရဲ့ အကြီးဆုံး လ ဖြစ်ပါတယ်။ ချောက်ကြီးတွေနဲ့ မီးတောင်ပေါက်ခွက်တွေ ရှိပြီး သမုဒ္ဒရာ ရှိနိုင်ပါတယ်။ Oberon ကတော့ အပြင်ဘက်ဆုံး အကြီးလ ဖြစ်ပြီး ရှေးဟောင်း မီးတောင်ပေါက်ခွက်တွေ ဖုံးလွှမ်းနေပါတယ်။\n\nလအားလုံးရဲ့ နာမည်တွေဟာ Shakespeare နဲ့ Alexander Pope တို့ရဲ့ စာပေထဲက ဇာတ်ကောင်တွေကို အစွဲပြုထားပါတယ် — အခြားဂြိုဟ်တွေရဲ့ လတွေလို ဒဏ္ဍာရီ နာမည်တွေ မဟုတ်ပါဘူး။',
        'Titania, 1,578 km across, is the largest Uranian moon, with great canyons and craters and a possible ocean. Oberon is the outermost large moon, covered in ancient craters.\n\nAll the moons are named after characters from Shakespeare and Alexander Pope, not mythology as with other planets.',
      ),
    },
    {
      id: 'count', title: t('လအရေအတွက် — ၂၉ စင်း', '29 moons and counting'),
      body: t(
        'ယူရေးနပ်စ်မှာ လ ၂၉ စင်း သိရှိထားပါတယ်။ အသစ်ဆုံးလဖြစ်တဲ့ S/2025 U1 ကို James Webb တယ်လီစကုပ်ရဲ့ ၂၀၂၅ ဖေဖော်ဝါရီ ဓာတ်ပုံတွေထဲမှာ တွေ့ရှိပြီး ၂၀၂၅ ဩဂုတ်မှာ ကြေညာခဲ့ပါတယ်။ အကျယ် ၁၀ ကီလိုမီတာခန့်သာ ရှိပါတယ်။\n\nအတွင်းလငယ်တွေဟာ လက်စွပ်ကွင်းတွေနဲ့ အပြန်အလှန် သက်ရောက်နေပြီး တစ်ချိန်မှာ တိုက်မိနိုင်ပါတယ်။ အပြင်ဘက် မမှန်လတွေကတော့ ဖမ်းယူခံထားရတာတွေ ဖြစ်နိုင်ပါတယ်။',
        'Uranus has 29 known moons. The newest, S/2025 U1, was found in James Webb images from February 2025 and announced in August 2025; it is only about 10 km across.\n\nThe small inner moons interact with the rings and may one day collide. The outer irregular moons were probably captured.',
      ),
    },
  ],
  craftIds: ['voyager-2', 'uranus-orbiter-probe'],
  sources: [
    { label: 'NASA — Uranus', url: 'https://science.nasa.gov/uranus/' },
    { label: 'NASA — Voyager', url: 'https://science.nasa.gov/mission/voyager/' },
  ],
};

// ===================================================================== NEPTUNE

const NEPTUNE: OuterBody = {
  id: 'neptune',
  name: t('နက်ပကျွန်းဂြိုဟ် (Neptune)', 'Neptune'),
  accent: '#4f7dd9',
  hub: [
    { view: 'info', title: t('နက်ပကျွန်းဂြိုဟ် အချက်အလက်', 'Neptune Facts'), hint: t('အဝေးဆုံးဂြိုဟ်၊ လေအမြန်ဆုံးနဲ့ သင်္ချာနဲ့ ရှာတွေ့ခဲ့တဲ့ ဂြိုဟ်', 'The farthest planet, fastest winds, found by mathematics') },
    { view: 'layers', title: t('အတွင်းလွှာများ', 'Interior Layers'), hint: t('ရေခဲအလွှာနဲ့ အတွင်းအပူ', 'Icy mantle and internal heat') },
    { view: 'orbit', title: t('ပတ်လမ်းထဲက ယာဉ်များ', 'In Orbit'), hint: t('ယာဉ် မရှိသေးပါ — Voyager 2 တစ်ကြိမ်သာ', 'No orbiter — Voyager 2 passed once') },
    { view: 'spacecraft', title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'), hint: t('Voyager 2 ရဲ့ ၁၉၈၉ ဖြတ်ပျံမှု', 'The 1989 flyby of Voyager 2') },
    { view: 'moons', title: t('လများ — Triton', 'Moons — Triton'), hint: t('ပြောင်းပြန် ပတ်နေတဲ့ ဖမ်းယူခံလ', 'The captured moon that orbits backwards') },
  ],
  info: [
    {
      id: 'farthest',
      title: t('အဝေးဆုံး ဂြိုဟ်', 'The farthest planet'),
      body: t(
        'နက်ပကျွန်းဟာ နေကနေ ပျမ်းမျှ ၄.၅ ဘီလီယံ ကီလိုမီတာ (၃၀ AU) ဝေးပြီး နေရောင်ခြည်က ကမ္ဘာထက် အဆ ၉၀၀ ခန့် အားနည်းပါတယ်။ အချင်း ၄၉,၅၂၈ ကီလိုမီတာ ရှိပြီး ကမ္ဘာ ၁၇ ဆ လေးပါတယ်။ တစ်နှစ်က ကမ္ဘာနှစ် ၁၆၄.၈ နှစ် ကြာတာကြောင့် ၁၈၄၆ မှာ ရှာတွေ့ပြီးနောက် ၂၀၁၁ မှာမှ ပထမဆုံး တစ်ပတ် ပြည့်ခဲ့ပါတယ်။\n\nတစ်ရက်က ၁၆ နာရီ ၆ မိနစ်ခန့် ဖြစ်ပါတယ်။ အပြာရင့်ရောင်က မီသိန်းက အနီရောင်အလင်း စုပ်ယူလို့ ဖြစ်ပြီး ယူရေးနပ်စ်ထက် ပိုရင့်တဲ့ အပြာရောင် ဖြစ်နေတာက လေထုမှာ မြူနည်းလို့ ဖြစ်နိုင်ပါတယ်။',
        'Neptune orbits on average 4.5 billion km from the Sun (30 AU), where sunlight is about 900 times weaker than on Earth. It is 49,528 km across and 17 times the mass of Earth. A year lasts 164.8 Earth years, so it completed its first orbit since discovery only in 2011.\n\nA day lasts about 16 hours 6 minutes. Methane absorbs red light to give the deep blue colour, richer than Uranus perhaps because there is less haze.',
      ),
    },
    {
      id: 'winds',
      title: t('လေအမြန်ဆုံး ဂြိုဟ်', 'The fastest winds'),
      body: t(
        'နက်ပကျွန်းရဲ့ လေပြင်းတွေက တစ်နာရီ ၂,၁၀၀ ကီလိုမီတာအထိ တိုက်ခတ်ပြီး နေအဖွဲ့အစည်းမှာ အမြန်ဆုံး ဖြစ်ပါတယ် — အသံထက် မြန်ပါတယ်။ နေကနေ အဝေးဆုံးဖြစ်ပေမဲ့ ဒီလောက် အားကောင်းတဲ့ လေတွေ ရှိနေတာက အတွင်းအပူကြောင့် ဖြစ်ပါတယ်။\n\nအမှောင်မုန်တိုင်းကြီးတွေကလည်း ပေါ်လာလိုက် ပျောက်သွားလိုက် ဖြစ်နေပါတယ်။ Voyager 2 က ၁၉၈၉ မှာ Great Dark Spot ကို တွေ့ခဲ့ပေမဲ့ ၁၉၉၄ မှာ Hubble က ကြည့်တော့ ပျောက်ကွယ်သွားပါပြီ။ မုန်တိုင်းအသစ်တွေ နှစ်အနည်းငယ်တိုင်း ပေါ်ပေါက်တတ်ပါတယ်။ တောက်ပတဲ့ မီသိန်းတိမ်ဖြူတွေကတော့ မြင့်မားတဲ့နေရာမှာ ရှိနေပါတယ်။',
        'Winds on Neptune reach 2,100 km/h, the fastest in the Solar System — supersonic. Despite being farthest from the Sun, internal heat drives this violent weather.\n\nDark storms come and go. Voyager 2 saw the Great Dark Spot in 1989, but by 1994 Hubble found it gone. New storms appear every few years, alongside bright high methane clouds.',
      ),
    },
    {
      id: 'heat',
      title: t('အတွင်းအပူ — နေထက် ပိုထုတ်လွှတ်', 'Internal heat'),
      body: t(
        'နက်ပကျွန်းဟာ နေကနေ ရရှိတာထက် အပူ ၂.၆ ဆ ထုတ်လွှတ်နေပါတယ်။ ဒီအပူဟာ ဂြိုဟ်ဖြစ်ပေါ်လာစဉ်က ကျန်ရစ်တဲ့ အပူနဲ့ အတွင်းပိုင်းမှာ ပစ္စည်းတွေ နစ်ဆင်းရာက ထွက်တဲ့ အပူတို့ ဖြစ်နိုင်ပါတယ်။ ယူရေးနပ်စ်နဲ့ ကွာခြားချက်က ပဟေဠိတစ်ခု ဖြစ်နေဆဲ ဖြစ်ပါတယ်။\n\nဒီအပူကြောင့် လေထုက ယူရေးနပ်စ်ထက် ပိုလှုပ်ရှားနေပြီး တိမ်တွေ၊ မုန်တိုင်းတွေနဲ့ လေပြင်းတွေ အားကောင်းနေပါတယ်။ စိန်မိုး နစ်ဆင်းမှုကလည်း အပူကို သယ်ဆောင်ပေးနိုင်ပါတယ်။',
        'Neptune radiates 2.6 times as much heat as it receives from the Sun. The heat is probably left over from formation, plus energy from material sinking inside. Why Uranus behaves so differently remains a puzzle.\n\nThis heat makes the atmosphere far more active than that of Uranus, with strong storms and jets. Sinking diamond rain could also carry heat outward.',
      ),
    },
    {
      id: 'discovery',
      title: t('သင်္ချာနဲ့ ရှာဖွေတွေ့ရှိခဲ့တဲ့ ဂြိုဟ်', 'Found by mathematics'),
      body: t(
        'ယူရေးနပ်စ်ရဲ့ ပတ်လမ်းက ခန့်မှန်းထားတာနဲ့ လွဲနေတာကို သတိပြုမိပြီး Urbain Le Verrier နဲ့ John Couch Adams တို့က မမြင်ရသေးတဲ့ ဂြိုဟ်တစ်လုံး ဆွဲငင်နေတာ ဖြစ်ရမယ်လို့ တွက်ချက်ခဲ့ပါတယ်။ ၁၈၄၆ စက်တင်ဘာ ၂၃ ရက်မှာ Johann Galle က Le Verrier ရဲ့ တွက်ချက်မှုအတိုင်း တယ်လီစကုပ်ကို ညွှန်ပြီး နက်ပကျွန်းကို တစ်ညတည်းနဲ့ ရှာတွေ့ခဲ့ပါတယ်။\n\nဒါဟာ နယူတန်ရဲ့ ဆွဲငင်အားသီအိုရီရဲ့ အောင်ပွဲကြီး ဖြစ်ခဲ့ပါတယ်။ Galileo က ၁၆၁၂ ခုနှစ်မှာ နက်ပကျွန်းကို မြင်ခဲ့ဖူးပေမဲ့ ကြယ်လို့ပဲ ထင်ခဲ့ပါတယ်။',
        'Noticing that Uranus strayed from its predicted orbit, Urbain Le Verrier and John Couch Adams calculated that an unseen planet must be pulling on it. On 23 September 1846 Johann Galle pointed his telescope where Le Verrier said and found Neptune in a single night.\n\nIt was a triumph for Newton theory of gravity. Galileo had actually seen Neptune in 1612 but took it for a star.',
      ),
    },
    {
      id: 'rings',
      title: t('လက်စွပ်ကွင်းများနဲ့ အခုံးများ', 'Rings and arcs'),
      body: t(
        'နက်ပကျွန်းမှာ ပါးလွှာမှောင်တဲ့ လက်စွပ်ကွင်း ငါးကွင်းခန့် ရှိပါတယ်။ အထူးခြားဆုံးက Adams လက်စွပ်ထဲက တောက်ပတဲ့ အခုံးတွေ ဖြစ်ပါတယ် — လက်စွပ်ပစ္စည်းတွေက တစ်ပတ်လုံး မပြန့်ဘဲ အခုံးပုံစံတွေအဖြစ် စုနေပါတယ်။ လငယ် Galatea ရဲ့ ဆွဲငင်အားက ဒီအခုံးတွေကို ထိန်းထားတာ ဖြစ်နိုင်ပါတယ်။\n\nJames Webb တယ်လီစကုပ်က ၂၀၂၂ ခုနှစ်မှာ လက်စွပ်တွေကို အသေးစိတ် ဓာတ်ပုံရိုက်ခဲ့ပြီး ဆယ်စုနှစ်များစွာအတွင်း အရှင်းဆုံး မြင်ကွင်း ရခဲ့ပါတယ်။',
        'Neptune has about five faint, dark rings. Strangest are the bright arcs in the Adams ring, where material clumps into arcs instead of spreading all the way around. The gravity of the small moon Galatea may confine them.\n\nIn 2022 the James Webb Space Telescope imaged the rings in the clearest view in decades.',
      ),
    },
    {
      id: 'magnetic',
      title: t('စောင်းနေတဲ့ သံလိုက်စက်ကွင်း', 'A tilted magnetic field'),
      body: t(
        'ယူရေးနပ်စ်လိုပဲ နက်ပကျွန်းရဲ့ သံလိုက်စက်ကွင်းကလည်း လည်ပတ်ဝင်ရိုးကနေ ၄၇ ဒီဂရီ စောင်းနေပြီး ဗဟိုကနေ ရွေ့နေပါတယ်။ ဒီဆင်တူမှုက ရေခဲဧရာမတွေရဲ့ သံလိုက်စက်ကွင်းဟာ အတွင်းနက်နက်က မဟုတ်ဘဲ ပါးလွှာတဲ့ လျှပ်စစ်စီးအလွှာကနေ ဖြစ်ပေါ်လာကြောင်း ညွှန်ပြနေပါတယ်။\n\nဒီစက်ကွင်းက နေလေနဲ့ အပြန်အလှန် သက်ရောက်ပြီး အော်ရိုရာတွေ ဖန်တီးပါတယ်။ ၂၀၂၅ ခုနှစ်မှာ James Webb က နက်ပကျွန်းရဲ့ အော်ရိုရာကို ပထမဆုံး ဓာတ်ပုံရိုက်နိုင်ခဲ့ပါတယ်။',
        'Like Uranus, the magnetic field of Neptune is tilted, by 47 degrees, and offset from the centre. The similarity suggests ice-giant fields are generated in a thin conducting shell rather than deep in the core.\n\nThe field interacts with the solar wind to make auroras. In 2025 the James Webb Space Telescope captured the aurora of Neptune for the first time.',
      ),
    },
    {
      id: 'one-visit',
      title: t('တစ်ကြိမ်တည်းသော လာရောက်မှုနဲ့ အနာဂတ်', 'One visit, and the future'),
      body: t(
        'Voyager 2 က ၁၉၈၉ ဩဂုတ် ၂၅ ရက်မှာ နက်ပကျွန်းကို ဖြတ်ပျံခဲ့ပြီး ဒါဟာ တစ်ခုတည်းသော လာရောက်မှု ဖြစ်နေဆဲ ဖြစ်ပါတယ်။ အဲဒီဖြတ်ပျံမှုက Triton လရဲ့ ရေပန်းထွက်မှုတွေ၊ လက်စွပ်အခုံးတွေနဲ့ လေပြင်းတွေကို ဖော်ထုတ်ပေးခဲ့ပါတယ်။ ပြီးနောက် Voyager 2 ဟာ ကြယ်တွေကြား အာကာသဆီ ထွက်ခွာသွားခဲ့ပါတယ်။\n\nနက်ပကျွန်းပတ်လမ်းယာဉ် အဆိုပြုချက်တွေ ရှိခဲ့ပေမဲ့ ၂၀၂၆ ဒီဇင်ဘာအထိ အတည်ပြုထားတဲ့ မစ်ရှင် မရှိသေးပါဘူး။ ယူရေးနပ်စ် မစ်ရှင်ကို ဦးစားပေးရွေးချယ်ထားတာကြောင့် နက်ပကျွန်းဆီ ပြန်ရောက်ဖို့ ဆယ်စုနှစ်များစွာ ကြာနိုင်ပါတယ်။',
        'Voyager 2 flew past Neptune on 25 August 1989, still the only visit. It revealed the geysers of Triton, the ring arcs and the supersonic winds, then headed for interstellar space.\n\nNeptune orbiter concepts have been proposed, but as of December 2026 none is approved. With a Uranus mission given priority, a return to Neptune may be decades away.',
      ),
    },
    {
      id: 'seasons',
      title: t('ရာသီများနဲ့ ပြောင်းလဲနေတဲ့ တိမ်များ', 'Seasons and changing clouds'),
      body: t(
        'ဝင်ရိုး ၂၈.၃ ဒီဂရီ စောင်းနေပြီး တစ်နှစ်က ၁၆၅ နှစ် ကြာတာကြောင့် ရာသီတစ်ခုစီက နှစ် ၄၀ ကျော် ကြာပါတယ်။ Hubble စောင့်ကြည့်မှုတွေအရ တိမ်လှုပ်ရှားမှုက ရာသီအလိုက် ပြောင်းလဲနေပြီး ၂၀၁၉–၂၀၂၀ မှာ တိမ်တွေ လျော့နည်းသွားခဲ့ပါတယ်။\n\nဒီပြောင်းလဲမှုတွေက နေရဲ့ လှုပ်ရှားမှုစက်ဝန်းနဲ့လည်း ဆက်စပ်နိုင်ပါတယ်။ အဝေးဆုံးဂြိုဟ်ဖြစ်ပေမဲ့ နက်ပကျွန်းဟာ အသက်ဝင်လှုပ်ရှားနေတဲ့ ကမ္ဘာတစ်ခု ဖြစ်ပါတယ်။',
        'With a tilt of 28.3 degrees and a 165-year orbit, each season lasts more than 40 years. Hubble observations show cloud activity changing with the seasons, with clouds fading in 2019–2020.\n\nThe changes may also link to the solar activity cycle. Even the farthest planet is a living, changing world.',
      ),
    },
  ],
  facts: [
    { label: t('အချင်း (အီကွေတာ)', 'Diameter (equator)'), value: t('၄၉,၅၂၈ km (ကမ္ဘာ ၃.၉ ဆ)', '49,528 km (3.9 Earths)') },
    { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာ ၁၇ ဆ', '17 Earth masses') },
    { label: t('သိပ်သည်းဆ', 'Density'), value: t('၁.၆၄ g/cm³', '1.64 g/cm³') },
    { label: t('ဆွဲငင်အား (တိမ်ထိပ်)', 'Gravity (cloud tops)'), value: t('ကမ္ဘာရဲ့ ၁.၁၄ ဆ (၁၁.၂ m/s²)', '1.14x Earth (11.2 m/s²)') },
    { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('ပျမ်းမျှ ၄.၅ ဘီလီယံ km (၃၀ AU)', '4.5 billion km average (30 AU)') },
    { label: t('တစ်နှစ်', 'Year length'), value: t('ကမ္ဘာနှစ် ၁၆၄.၈ နှစ်', '164.8 Earth years') },
    { label: t('တစ်ရက်', 'Day length'), value: t('၁၆ နာရီ ၆ မိနစ်ခန့်', 'About 16 hours 6 minutes') },
    { label: t('ဝင်ရိုးစောင်းမှု', 'Axial tilt'), value: t('၂၈.၃ ဒီဂရီ', '28.3 degrees') },
    { label: t('အပူချိန် (တိမ်ထိပ်)', 'Temperature (cloud tops)'), value: t('−၂၀၀ °C ခန့်', 'About −200 °C') },
    { label: t('လေထု', 'Atmosphere'), value: t('ဟိုက်ဒရိုဂျင် ~၈၀%၊ ဟီလီယမ် ~၁၉%၊ မီသိန်း ~၁%', 'About 80% hydrogen, 19% helium, 1% methane') },
    { label: t('လများ', 'Moons'), value: t('၁၆ စင်း', '16') },
    { label: t('လေတိုက်နှုန်း', 'Wind speed'), value: t('တစ်နာရီ ၂,၁၀၀ km အထိ (အမြန်ဆုံး)', 'Up to 2,100 km/h (fastest)') },
    { label: t('ရှာဖွေတွေ့ရှိမှု', 'Discovered'), value: t('၁၈၄၆ — သင်္ချာတွက်ချက်မှုဖြင့်', '1846 — by mathematical prediction') },
    { label: t('လာရောက်ဖူးသော ယာဉ်', 'Spacecraft visits'), value: t('Voyager 2 တစ်စင်းတည်း (၁၉၈၉)', 'Voyager 2 only (1989)') },
  ],
  layers: [
    {
      id: 'atmosphere', name: t('လေထု (Atmosphere)', 'Atmosphere'),
      depth: t('တိမ်ထိပ်မှ ~၁၀၀ km အောက်', 'Cloud tops to ~100 km down'), thickness: t('မီသိန်းတိမ်ဖြူများ အပါအဝင်', 'Including bright methane clouds'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ မီသိန်း', 'Hydrogen, helium, methane'),
      temperature: t('−၂၀၀ °C ခန့်', 'About −200 °C'), state: t('ဓာတ်ငွေ့နဲ့ တိမ်များ', 'Gas and clouds'),
      body: t(
        'အပြာရင့်ရောင်က မီသိန်းကြောင့် ဖြစ်ပြီး တိမ်ဖြူတွေက မီသိန်းရေခဲ ပုံဆောင်ခဲတွေ ဖြစ်ပါတယ်။ လေပြင်းတွေက အသံထက် မြန်ပြီး အမှောင်မုန်တိုင်းတွေ ပေါ်လာလိုက် ပျောက်သွားလိုက် ဖြစ်နေပါတယ်။',
        'Methane gives the deep blue colour, and the bright clouds are methane ice crystals. Winds are supersonic and dark storms come and go.',
      ),
      color: '#7fa8e8', radiusFrac: 1.0,
    },
    {
      id: 'envelope', name: t('ဟိုက်ဒရိုဂျင်-ဟီလီယမ် အခွံ', 'Hydrogen-Helium Envelope'),
      depth: t('~၁၀၀–~၅,၀၀၀ km', '~100 to ~5,000 km'), thickness: t('အချင်းဝက်ရဲ့ ~၂၀% (မော်ဒယ်)', 'About 20% of the radius (model)'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ မီသိန်း', 'Hydrogen, helium, methane'),
      temperature: t('ထောင်ချီ °C အထိ တက်လာ', 'Rising to thousands of °C'), state: t('ဖိအားများသော အရည်', 'Compressed fluid'),
      body: t(
        'ယူရေးနပ်စ်လိုပဲ ဒီအခွံက ပါးလွှာပြီး အောက်ကို ဆင်းသွားရင် ရေခဲပစ္စည်းတွေ ပိုများလာပါတယ်။ အတွင်းအပူက ဒီအလွှာကို ဖြတ်ပြီး အပေါ်တက်လာကာ လေပြင်းတွေကို မောင်းနှင်နေပါတယ်။',
        'As with Uranus, this envelope is thin and grows richer in ices with depth. Internal heat rising through it drives the violent winds.',
      ),
      color: '#4f7dd9', radiusFrac: 0.8,
    },
    {
      id: 'ionic', name: t('အိုင်းယွန်း သမုဒ္ဒရာ အလွှာ', 'Ionic Ocean Layer'),
      depth: t('~၅,၀၀၀–~၁၀,၀၀၀ km', '~5,000 to ~10,000 km'), thickness: t('မော်ဒယ် ခန့်မှန်း', 'Model estimate'),
      composition: t('ရေ-အမိုးနီးယား အရည်၊ လျှပ်စစ်စီးနိုင်', 'Water-ammonia fluid, electrically conducting'),
      temperature: t('~၂,၀၀၀–၄,၀၀၀ °C (ခန့်မှန်း)', 'About 2,000–4,000 °C (estimated)'), state: t('အလွန်ပူသော အရည်', 'Superhot fluid'),
      body: t(
        'ဒီလျှပ်စစ်စီးနိုင်တဲ့ အလွှာက စောင်းနေတဲ့ သံလိုက်စက်ကွင်းကို ဖန်တီးပေးတာ ဖြစ်နိုင်ပါတယ်။ ယူရေးနပ်စ်နဲ့ ဆင်တူမှုက ရေခဲဧရာမတွေရဲ့ ဘုံလက္ခဏာ ဖြစ်နိုင်ပါတယ်။',
        'This conducting layer probably generates the tilted magnetic field. Its similarity to Uranus suggests a common feature of ice giants.',
      ),
      color: '#33549e', radiusFrac: 0.65,
    },
    {
      id: 'mantle', name: t('ရေခဲအလွှာ (Icy Mantle)', 'Icy Mantle'),
      depth: t('~၁၀,၀၀၀–~၁၈,၀၀၀ km', '~10,000 to ~18,000 km'), thickness: t('ထုထည်အများစု', 'Most of the mass'),
      composition: t('ရေ၊ အမိုးနီးယား၊ မီသိန်း "ရေခဲ" များ', 'Water, ammonia and methane ices'),
      temperature: t('~၅,၀၀၀ °C ခန့် (ခန့်မှန်း)', 'About 5,000 °C (estimated)'), state: t('အလွန်ပူ၊ ဖိအားများသော အရည်ပျော်', 'Hot dense fluid'),
      body: t(
        'စိန်မိုး ဖြစ်ပေါ်နိုင်တဲ့ ဒေသ ဖြစ်ပြီး စိန်တွေ နစ်ဆင်းမှုက အတွင်းအပူ ထုတ်လွှတ်မှုကို ကူညီနိုင်ပါတယ်။ အသေးစိတ် ဖွဲ့စည်းပုံကို မသိရသေးပါဘူး။',
        'This is where diamond rain could form, and sinking diamonds could help release internal heat. The detailed structure is unknown.',
      ),
      color: '#22386b', radiusFrac: 0.45,
    },
    {
      id: 'core', name: t('ကျောက်အူတိုင် (Rocky Core)', 'Rocky Core'),
      depth: t('ဗဟိုအနီး', 'Near the centre'), thickness: t('ကမ္ဘာထုထည် ~၁ ဆ (ခန့်မှန်း)', 'About 1 Earth mass (estimated)'),
      composition: t('ကျောက်နဲ့ သံ ရောနှော', 'Rock and iron mix'),
      temperature: t('~၅,၀၀၀–၇,၀၀၀ °C (ခန့်မှန်း)', 'About 5,000–7,000 °C (estimated)'), state: t('မသေချာ', 'Uncertain'),
      body: t(
        'အူတိုင်အရွယ်အစားကို တိုက်ရိုက် တိုင်းတာထားခြင်း မရှိပါဘူး။ အနာဂတ် ပတ်လမ်းယာဉ်တစ်ခုကသာ ဆွဲငင်အားတိုင်းတာမှုနဲ့ အဖြေပေးနိုင်မှာ ဖြစ်ပါတယ်။',
        'The core size has never been measured directly. Only a future orbiter, through gravity measurements, could settle it.',
      ),
      color: '#f5c542', radiusFrac: 0.2,
    },
  ],
  moons: [
    {
      id: 'triton', title: t('Triton — ပြောင်းပြန် ပတ်နေတဲ့ လ', 'Triton — the backwards moon'),
      body: t(
        'Triton ဟာ အချင်း ၂,၇၀၇ ကီလိုမီတာ ရှိပြီး နက်ပကျွန်းရဲ့ လည်ပတ်မှုနဲ့ ဆန့်ကျင်ဘက် ပြောင်းပြန် ပတ်နေပါတယ်။ ဒါဟာ Kuiper ခါးပတ်ကနေ ဖမ်းယူခံထားရတဲ့ ကိုယ်ထည် ဖြစ်ကြောင်း သက်သေ ဖြစ်ပါတယ် — ပလူတိုနဲ့ ဆင်တူတဲ့ ကမ္ဘာတစ်ခု ဖြစ်ပါတယ်။\n\nမျက်နှာပြင်က နိုက်ထရိုဂျင်ရေခဲ ဖြစ်ပြီး အပူချိန်က −၂၃၅ °C ဖြစ်ပါတယ်။ Voyager 2 က နိုက်ထရိုဂျင်ဓာတ်ငွေ့ ပန်းထွက်မှုတွေ တွေ့ရှိခဲ့ပြီး အမြင့် ၈ ကီလိုမီတာအထိ တက်သွားပါတယ်။ ရေခဲအောက်မှာ သမုဒ္ဒရာ ရှိနိုင်ပါတယ်။ Triton ဟာ တဖြည်းဖြည်း နက်ပကျွန်းဆီ နီးကပ်လာနေပြီး နှစ်သန်း ၃,၆၀၀ ခန့်အတွင်း ကွဲအက်ပြီး လက်စွပ်ကွင်း ဖြစ်သွားမှာ ဖြစ်ပါတယ်။',
        'Triton is 2,707 km across and orbits backwards, against the rotation of Neptune. This proves it was captured from the Kuiper Belt — a world like Pluto.\n\nIts surface is nitrogen ice at −235 °C. Voyager 2 saw nitrogen geysers rising 8 km high. An ocean may hide beneath the ice. Triton is slowly spiralling inward and in about 3.6 billion years will break apart into a ring.',
      ),
    },
    {
      id: 'proteus', title: t('Proteus — ပုံမမှန်တဲ့ လ', 'Proteus — the lumpy moon'),
      body: t(
        'Proteus ဟာ အချင်း ၄၂၀ ကီလိုမီတာခန့် ရှိပြီး လုံးဝိုင်းဖို့ ဆွဲငင်အား မလုံလောက်လုနီးပါး အရွယ်အစား ဖြစ်ပါတယ်။ မီးတောင်ပေါက်ခွက်တွေ များပြီး ပုံသဏ္ဍာန်က မညီမညာ ဖြစ်နေပါတယ်။',
        'Proteus is about 420 km across, close to the largest size a body can be without gravity pulling it round. It is heavily cratered and irregular.',
      ),
    },
    {
      id: 'nereid', title: t('Nereid — ရှည်လျားတဲ့ ပတ်လမ်း', 'Nereid — the stretched orbit'),
      body: t(
        'Nereid ရဲ့ ပတ်လမ်းက အလွန်ရှည်လျားပြီး အနီးဆုံးအကွာအဝေးနဲ့ အဝေးဆုံးအကွာအဝေးက ၇ ဆ ကွာပါတယ်။ ဒါဟာ Triton ဖမ်းယူခံရစဉ်က လွင့်ထွက်သွားခဲ့တာ ဖြစ်နိုင်ပါတယ်။',
        'The orbit of Nereid is extremely stretched: its farthest point is seven times farther than its closest. It may have been flung outward when Triton was captured.',
      ),
    },
    {
      id: 'small-moons', title: t('လငယ်များ — ၁၆ စင်း', '16 moons in total'),
      body: t(
        'နက်ပကျွန်းမှာ လ ၁၆ စင်း သိရှိထားပါတယ်။ အတွင်းလငယ်တွေဖြစ်တဲ့ Naiad၊ Thalassa၊ Despina၊ Galatea နဲ့ Larissa တို့ဟာ လက်စွပ်ကွင်းတွေနဲ့ အပြန်အလှန် သက်ရောက်နေပါတယ်။ Hippocamp လို့ခေါ်တဲ့ လငယ်ကို Hubble ဓာတ်ပုံတွေထဲမှာ ၂၀၁၃ ခုနှစ်မှာ ရှာတွေ့ခဲ့ပါတယ်။\n\nTriton က လအားလုံးရဲ့ ထုထည် ၉၉.၅% ကျော် ရှိတာကြောင့် ကျန်လတွေက အလွန်သေးငယ်ပါတယ်။',
        'Neptune has 16 known moons. The small inner moons Naiad, Thalassa, Despina, Galatea and Larissa interact with the rings. A tiny moon, Hippocamp, was found in Hubble images in 2013.\n\nTriton holds more than 99.5% of the mass of all the moons, so the rest are tiny by comparison.',
      ),
    },
  ],
  craftIds: ['voyager-2'],
  sources: [
    { label: 'NASA — Neptune', url: 'https://science.nasa.gov/neptune/' },
    { label: 'NASA — Voyager', url: 'https://science.nasa.gov/mission/voyager/' },
  ],
};

// ========================================================================= SUN

const SUN: OuterBody = {
  id: 'sun',
  name: t('နေ (Sun)', 'Sun'),
  accent: '#ffb347',
  hub: [
    { view: 'info', title: t('နေ အချက်အလက်', 'Sun Facts'), hint: t('ကြယ်တစ်စင်း၊ နျူကလီးယား ပေါင်းစပ်မှုနဲ့ နေမုန်တိုင်းများ', 'A star, nuclear fusion and solar storms') },
    { view: 'layers', title: t('အတွင်းလွှာများ', 'Interior Layers'), hint: t('အူတိုင်ကနေ ကိုရိုနာအထိ', 'From the core to the corona') },
    { view: 'orbit', title: t('နေကို စောင့်ကြည့်နေသော ယာဉ်များ', 'Watching the Sun'), hint: t('Parker၊ Solar Orbiter၊ SOHO နဲ့ Aditya-L1', 'Parker, Solar Orbiter, SOHO and Aditya-L1') },
    { view: 'spacecraft', title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'), hint: t('Ulysses ကနေ Parker Solar Probe အထိ', 'From Ulysses to Parker Solar Probe') },
  ],
  info: [
    {
      id: 'star',
      title: t('နေ — ကျွန်ုပ်တို့ရဲ့ ကြယ်', 'The Sun — our star'),
      body: t(
        'နေဟာ G အမျိုးအစား ကြယ်တစ်စင်း ဖြစ်ပြီး နေအဖွဲ့အစည်း ထုထည်ရဲ့ ၉၉.၈၆% ကို ပိုင်ဆိုင်ထားပါတယ်။ အချင်း ၁.၃၉ သန်း ကီလိုမီတာ ရှိပြီး ကမ္ဘာ ၁၀၉ လုံး တန်းစီထည့်လို့ရပါတယ်။ အသက်က နှစ်သန်း ၄,၆၀၀ ခန့် ရှိပြီး အလယ်အလတ် သက်တမ်းမှာ ရှိနေပါတယ်။\n\nနေဟာ ဟိုက်ဒရိုဂျင် ၇၃% ခန့်၊ ဟီလီယမ် ၂၅% ခန့် ပါဝင်ပြီး ကျန်တာက အောက်ဆီဂျင်၊ ကာဗွန်နဲ့ အခြားပစ္စည်းတွေ ဖြစ်ပါတယ်။ နေရဲ့ စွမ်းအင်က ကမ္ဘာပေါ်က သက်ရှိအားလုံးနီးပါးအတွက် အခြေခံ ဖြစ်ပါတယ်။',
        'The Sun is a G-type star holding 99.86% of the mass of the Solar System. It is 1.39 million km across — 109 Earths in a row. It is about 4.6 billion years old, in middle age.\n\nIt is about 73% hydrogen and 25% helium, with oxygen, carbon and other elements making up the rest. Its energy underpins almost all life on Earth.',
      ),
    },
    {
      id: 'fusion',
      title: t('အူတိုင်ထဲက နျူကလီးယား ပေါင်းစပ်မှု', 'Fusion in the core'),
      body: t(
        'နေရဲ့ အူတိုင်မှာ အပူချိန်က ၁၅ သန်း °C ရှိပြီး ဖိအားက ကမ္ဘာလေထုရဲ့ အဆ ဘီလီယံ ၂၅၀ ကျော် ရှိပါတယ်။ ဒီအခြေအနေမှာ ဟိုက်ဒရိုဂျင် နျူကလိယတွေက ပေါင်းစပ်ပြီး ဟီလီယမ် ဖြစ်လာကာ စွမ်းအင် ထုတ်လွှတ်ပါတယ်။ တစ်စက္ကန့်တိုင်းမှာ ဟိုက်ဒရိုဂျင် တန်သန်း ၆၀၀ ကျော် ဟီလီယမ် ဖြစ်သွားပါတယ်။\n\nအူတိုင်က ထွက်လာတဲ့ အလင်းအမှုန် (photon) တစ်ခုဟာ မျက်နှာပြင်ဆီ ရောက်ဖို့ နှစ်ပေါင်း သောင်းချီ ကြာနိုင်ပါတယ် — လမ်းမှာ အကြိမ်ပေါင်း မရေမတွက်နိုင်အောင် တိုက်မိနေလို့ပါ။ ဒါပေမဲ့ မျက်နှာပြင်ကနေ ကမ္ဘာဆီကိုတော့ ၈ မိနစ် ၂၀ စက္ကန့်သာ ကြာပါတယ်။ နျူထရီနိုတွေကတော့ အူတိုင်ကနေ တိုက်ရိုက် လွတ်ထွက်လာပြီး ပေါင်းစပ်မှု ဖြစ်နေကြောင်း သက်သေပြပါတယ်။',
        'In the core the temperature is 15 million °C and pressure exceeds 250 billion times Earth air pressure. Hydrogen nuclei fuse into helium, releasing energy: every second more than 600 million tonnes of hydrogen become helium.\n\nA photon born in the core may take tens of thousands of years to reach the surface, bouncing countless times, yet sunlight then takes only 8 minutes 20 seconds to reach Earth. Neutrinos escape straight from the core and prove fusion is happening.',
      ),
    },
    {
      id: 'surface',
      title: t('မျက်နှာပြင် — အစက်အပြောက်များနဲ့ အစေ့များ', 'The surface — spots and granules'),
      body: t(
        'နေရဲ့ မြင်ရတဲ့ မျက်နှာပြင် (photosphere) က အပူချိန် ၅,၅၀၅ °C ခန့် ရှိပါတယ်။ မျက်နှာပြင်တစ်ခုလုံးက ပွက်ပွက်ဆူနေတဲ့ အစေ့ (granule) တွေနဲ့ ဖုံးနေပြီး တစ်ခုစီက အကျယ် ၁,၀၀၀ ကီလိုမီတာခန့် ရှိပါတယ် — ပူတဲ့ ဓာတ်ငွေ့ တက်လာပြီး အေးသွားတဲ့အခါ ပြန်ဆင်းသွားပါတယ်။\n\nနေအစက်အပြောက် (sunspot) တွေက သံလိုက်စက်ကွင်း အားကောင်းတဲ့ နေရာတွေ ဖြစ်ပြီး ပတ်ဝန်းကျင်ထက် အေးတာကြောင့် မှောင်နေပါတယ်။ ကမ္ဘာထက် ကြီးတဲ့ အစက်အပြောက်တွေ ရှိနိုင်ပါတယ်။ နေဟာ အီကွေတာမှာ ၂၅ ရက်ခန့်၊ ဝင်ရိုးစွန်းတွေမှာ ၃၅ ရက်ခန့်နဲ့ လည်ပတ်တာကြောင့် သံလိုက်စက်ကွင်းက လိမ်ကောက်သွားပါတယ်။',
        'The visible surface, the photosphere, is about 5,505 °C. It is covered in boiling granules, each about 1,000 km wide, where hot gas rises and cooler gas sinks.\n\nSunspots are regions of strong magnetic field, cooler and darker than their surroundings; some are larger than Earth. The Sun rotates in about 25 days at the equator and 35 days near the poles, winding up its magnetic field.',
      ),
    },
    {
      id: 'corona',
      title: t('ကိုရိုနာ — မျက်နှာပြင်ထက် ပိုပူတဲ့ လေထု', 'The corona — hotter than the surface'),
      body: t(
        'နေရဲ့ အပြင်ဘက်ဆုံး လေထု ကိုရိုနာက အပူချိန် ၁ သန်းကနေ ၃ သန်း °C အထိ ရှိပြီး မျက်နှာပြင်ထက် အဆ ၂၀၀ ကျော် ပိုပူပါတယ်။ ဒါဟာ နေရူပဗေဒရဲ့ အကြီးမားဆုံး ပဟေဠိတွေထဲက တစ်ခု ဖြစ်ပါတယ်။ သံလိုက်လှိုင်းတွေနဲ့ သေးငယ်တဲ့ ပေါက်ကွဲမှုငယ်တွေ (nanoflare) က အပူပေးတာ ဖြစ်နိုင်ပါတယ်။\n\nကိုရိုနာကို နေကြတ်ချိန်မှာ မျက်စိနဲ့ မြင်နိုင်ပြီး ပုလဲရောင် အလင်းတန်းတွေ ဖြစ်နေပါတယ်။ Parker Solar Probe က ကိုရိုနာထဲကို ပျံသန်းဝင်ရောက်ခဲ့တဲ့ ပထမဆုံး ယာဉ် ဖြစ်ပြီး ဒီပဟေဠိကို ဖြေရှင်းဖို့ အချက်အလက်တွေ စုဆောင်းနေပါတယ်။',
        'The outermost atmosphere, the corona, reaches 1 to 3 million °C — more than 200 times hotter than the surface. This is one of the great puzzles of solar physics; magnetic waves and tiny explosions called nanoflares may provide the heat.\n\nThe corona is visible to the eye during a total eclipse as pearly streamers. Parker Solar Probe is the first craft to fly through it, gathering data to solve the puzzle.',
      ),
    },
    {
      id: 'wind',
      title: t('နေလေ (Solar Wind)', 'The solar wind'),
      body: t(
        'နေကနေ အားသွင်းအမှုန်တွေ အဆက်မပြတ် လွင့်ထွက်နေပြီး ဒါကို နေလေ လို့ ခေါ်ပါတယ်။ အမြန်နှုန်းက တစ်စက္ကန့်ကို ၃၀၀–၈၀၀ ကီလိုမီတာ ရှိပါတယ်။ ဒီအမှုန်တွေက ဂြိုဟ်အားလုံးကို ဖြတ်သန်းပြီး နေအဖွဲ့အစည်းပတ်လည်မှာ heliosphere လို့ခေါ်တဲ့ ပူဖောင်းကြီး ဖန်တီးထားပါတယ်။\n\nကမ္ဘာရဲ့ သံလိုက်စက်ကွင်းက နေလေအများစုကို ကာကွယ်ပေးပြီး ဝင်ရိုးစွန်းတွေမှာ အော်ရိုရာအလင်းတွေ ဖြစ်ပေါ်စေပါတယ်။ Voyager ယာဉ်နှစ်စင်းစလုံးက heliosphere ရဲ့ အစွန်းကို ဖြတ်ပြီး ကြယ်တွေကြား အာကာသထဲ ဝင်ရောက်ခဲ့ပြီးပါပြီ။',
        'Charged particles stream constantly from the Sun as the solar wind, at 300 to 800 km per second. They sweep past all the planets and inflate a bubble around the Solar System called the heliosphere.\n\nEarth magnetic field deflects most of the wind and funnels some to the poles as auroras. Both Voyager spacecraft have crossed the edge of the heliosphere into interstellar space.',
      ),
    },
    {
      id: 'cycle',
      title: t('၁၁ နှစ် စက်ဝန်းနဲ့ နေမုန်တိုင်းများ', 'The 11-year cycle and solar storms'),
      body: t(
        'နေရဲ့ လှုပ်ရှားမှုက ၁၁ နှစ်ခန့် စက်ဝန်းနဲ့ အတက်အကျ ဖြစ်နေပါတယ်။ အစက်အပြောက် အများဆုံးအချိန်မှာ မီးတောက်ပေါက်ကွဲမှု (flare) တွေနဲ့ ကိုရိုနာထုထည် လွင့်ထွက်မှု (CME) တွေ ပိုများပါတယ်။ လက်ရှိ Cycle 25 က ၂၀၂၄ ခုနှစ်မှာ အမြင့်ဆုံး အဆင့်ကို ရောက်ခဲ့ပါတယ်။\n\nအားကောင်းတဲ့ နေမုန်တိုင်းတွေက ဂြိုဟ်တုတွေ၊ GPS နဲ့ လျှပ်စစ်ဓာတ်အားလိုင်းတွေကို ထိခိုက်စေနိုင်ပါတယ်။ ၁၈၅၉ ခုနှစ် Carrington မုန်တိုင်းက ကြေးနန်းလိုင်းတွေကို မီးလောင်စေခဲ့ပါတယ်။ ဒီနေ့ခေတ်မှာ အဲဒီလို မုန်တိုင်းမျိုး ဖြစ်ရင် ပျက်စီးမှု အလွန်များနိုင်တာကြောင့် SOHO၊ Aditya-L1 လို ယာဉ်တွေက စောင့်ကြည့်သတိပေးနေပါတယ်။',
        'Solar activity rises and falls in a cycle of about 11 years. At maximum, sunspots, flares and coronal mass ejections (CMEs) are most frequent. The current Cycle 25 reached its maximum in 2024.\n\nStrong solar storms can damage satellites, GPS and power grids. The Carrington storm of 1859 set telegraph lines sparking; a similar storm today could cause enormous damage, so craft such as SOHO and Aditya-L1 keep watch.',
      ),
    },
    {
      id: 'future',
      title: t('နေရဲ့ အနာဂတ်', 'The future of the Sun'),
      body: t(
        'နောက်ထပ် နှစ်သန်း ၅,၀၀၀ ခန့်အတွင်း နေရဲ့ အူတိုင်မှာ ဟိုက်ဒရိုဂျင် ကုန်သွားပြီး နေဟာ နီရဲဧရာမ (red giant) အဖြစ် ဖောင်းတက်လာမှာ ဖြစ်ပါတယ်။ ကမ္ဘာရဲ့ ပတ်လမ်းအထိ ကြီးမားလာနိုင်ပြီး ကမ္ဘာကို မျိုချပစ်နိုင်ပါတယ်။\n\nအဲဒီနောက်မှာတော့ အပြင်လွှာတွေကို လွှတ်ထုတ်ပြီး အဖြူရောင်ပုလဲ (white dwarf) အဖြစ် ကျန်ရစ်မှာ ဖြစ်ပါတယ် — ကမ္ဘာအရွယ်အစားခန့်သာ ရှိပြီး တဖြည်းဖြည်း အေးလာမှာ ဖြစ်ပါတယ်။ ဒါပေမဲ့ ဒါဟာ အလွန်ဝေးကွာတဲ့ အနာဂတ် ဖြစ်ပါတယ်။',
        'In about 5 billion years the core will run out of hydrogen and the Sun will swell into a red giant, possibly reaching the orbit of Earth and engulfing it.\n\nAfterwards it will shed its outer layers and remain as a white dwarf about the size of Earth, slowly cooling. But that future is extremely distant.',
      ),
    },
    {
      id: 'watching',
      title: t('၂၀၂၆ — နေကို စောင့်ကြည့်နေသော ယာဉ်များ', '2026 — the fleet watching the Sun'),
      body: t(
        '၂၀၂၆ ဒီဇင်ဘာအထိ နေကို စောင့်ကြည့်နေတဲ့ ယာဉ်အများအပြား ရှိပါတယ်။ Parker Solar Probe က ၂၀၂၆ ဒီဇင်ဘာ ၁ ရက်မှာ ၃၀ ကြိမ်မြောက် အနီးကပ်ဖြတ်ပျံမှုကို ပြီးဆုံးခဲ့ပြီး မစ်ရှင်ကို ၂၀၂၉ အထိ တိုးချဲ့ထားပါတယ်။ Solar Orbiter က ဝင်ရိုးစွန်းတွေကို ပိုမြင်နိုင်ဖို့ ပတ်လမ်းကို စောင်းနေပါတယ်။\n\nSOHO က ၁၉၉၅ ကတည်းက L1 အမှတ်ကနေ စောင့်ကြည့်နေပြီး ၂၀၂၅ ဒီဇင်ဘာမှာ နှစ် ၃၀ ပြည့်ခဲ့ပါတယ်။ အိန္ဒိယရဲ့ Aditya-L1 ကလည်း L1 ကနေ စောင့်ကြည့်နေပြီး STEREO-A က ဘေးဘက်ကနေ မြင်ကွင်း ပေးနေပါတယ်။',
        'As of December 2026 a fleet watches the Sun. Parker Solar Probe completed its 30th close approach on 1 December 2026, with the mission extended into 2029. Solar Orbiter is tilting its orbit to see the poles.\n\nSOHO has watched from the L1 point since 1995 and marked 30 years in December 2025. India Aditya-L1 also observes from L1, and STEREO-A provides a side view.',
      ),
    },
  ],
  facts: [
    { label: t('အမျိုးအစား', 'Type'), value: t('G2V ကြယ် (အဝါရောင်ပုလဲ)', 'G2V star (yellow dwarf)') },
    { label: t('အချင်း', 'Diameter'), value: t('၁.၃၉ သန်း km (ကမ္ဘာ ၁၀၉ ဆ)', '1.39 million km (109 Earths)') },
    { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာ ၃၃၃,၀၀၀ ဆ (နေအဖွဲ့အစည်း ၉၉.၈၆%)', '333,000 Earths (99.86% of the Solar System)') },
    { label: t('အသက်', 'Age'), value: t('နှစ်သန်း ၄,၆၀၀ ခန့်', 'About 4.6 billion years') },
    { label: t('မျက်နှာပြင် အပူချိန်', 'Surface temperature'), value: t('၅,၅၀၅ °C ခန့်', 'About 5,505 °C') },
    { label: t('အူတိုင် အပူချိန်', 'Core temperature'), value: t('၁၅ သန်း °C', '15 million °C') },
    { label: t('ကိုရိုနာ အပူချိန်', 'Corona temperature'), value: t('၁–၃ သန်း °C', '1–3 million °C') },
    { label: t('လည်ပတ်ကာလ', 'Rotation'), value: t('အီကွေတာမှာ ~၂၅ ရက်၊ ဝင်ရိုးစွန်းမှာ ~၃၅ ရက်', 'About 25 days at equator, 35 at poles') },
    { label: t('ကမ္ဘာမှ အကွာအဝေး', 'Distance from Earth'), value: t('၁၄၉.၆ သန်း km (အလင်းဖြင့် ၈ မိနစ် ၂၀ စက္ကန့်)', '149.6 million km (8 min 20 s by light)') },
    { label: t('ဖွဲ့စည်းပုံ', 'Composition'), value: t('ဟိုက်ဒရိုဂျင် ~၇၃%၊ ဟီလီယမ် ~၂၅%', 'About 73% hydrogen, 25% helium') },
    { label: t('လှုပ်ရှားမှု စက်ဝန်း', 'Activity cycle'), value: t('~၁၁ နှစ် (Cycle 25 အမြင့်ဆုံး ၂၀၂၄)', 'About 11 years (Cycle 25 maximum 2024)') },
    { label: t('နေလေ အမြန်နှုန်း', 'Solar wind speed'), value: t('တစ်စက္ကန့်ကို ၃၀၀–၈၀၀ km', '300–800 km per second') },
    { label: t('အနီးဆုံး ယာဉ်', 'Closest spacecraft'), value: t('Parker Solar Probe — မျက်နှာပြင်အထက် ၆.၁ သန်း km', 'Parker Solar Probe — 6.1 million km above the surface') },
  ],
  layers: [
    {
      id: 'corona', name: t('ကိုရိုနာ (Corona)', 'Corona'),
      depth: t('မျက်နှာပြင်အထက် သန်းပေါင်းများစွာ km', 'Millions of km above the surface'), thickness: t('နေအဖွဲ့အစည်းတစ်ခုလုံးဆီ ဆန့်ထွက်', 'Extends through the Solar System'),
      composition: t('အိုင်းယွန်း ဓာတ်ငွေ့ (ပလာစမာ)', 'Ionised gas (plasma)'),
      temperature: t('၁–၃ သန်း °C', '1–3 million °C'), state: t('ပါးလွှာသော ပလာစမာ', 'Thin plasma'),
      body: t(
        'ကိုရိုနာဟာ မျက်နှာပြင်ထက် အဆများစွာ ပိုပူပြီး အကြောင်းရင်းကို အပြည့်အဝ မသိရသေးပါဘူး။ ဒီကနေ နေလေ လွင့်ထွက်သွားပါတယ်။ Parker Solar Probe က ဒီအလွှာထဲ ပျံသန်းဝင်ရောက်နေပါတယ်။',
        'The corona is far hotter than the surface for reasons not fully understood. The solar wind escapes from here, and Parker Solar Probe flies through this layer.',
      ),
      color: '#ffd9a0', radiusFrac: 1.5,
    },
    {
      id: 'chromosphere', name: t('ခရိုမိုစဖီးယား (Chromosphere)', 'Chromosphere'),
      depth: t('မျက်နှာပြင်အထက် ~၂,၀၀၀ km', 'About 2,000 km above the surface'), thickness: t('~၂,၀၀၀ km', 'About 2,000 km'),
      composition: t('ဟိုက်ဒရိုဂျင် ပလာစမာ', 'Hydrogen plasma'),
      temperature: t('~၁၀,၀၀၀–၂၀,၀၀၀ °C', 'About 10,000–20,000 °C'), state: t('ပလာစမာ', 'Plasma'),
      body: t(
        'နေကြတ်ချိန်မှာ ပန်းရောင် အလွှာအဖြစ် ခဏတာ မြင်ရပါတယ်။ မီးလျှံပုံစံ spicule တွေ အဆက်မပြတ် တက်လာနေပြီး အမြင့် ကီလိုမီတာ ထောင်ချီ ရှိပါတယ်။',
        'Seen briefly as a pink layer during eclipses. Flame-like spicules constantly shoot up thousands of kilometres.',
      ),
      color: '#ff9a5c', radiusFrac: 1.02,
    },
    {
      id: 'photosphere', name: t('ဖိုတိုစဖီးယား (Photosphere)', 'Photosphere'),
      depth: t('မြင်ရတဲ့ မျက်နှာပြင်', 'The visible surface'), thickness: t('~၅၀၀ km', 'About 500 km'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်', 'Hydrogen and helium'),
      temperature: t('၅,၅၀၅ °C ခန့်', 'About 5,505 °C'), state: t('ပလာစမာ', 'Plasma'),
      body: t(
        'ကျွန်ုပ်တို့ မြင်ရတဲ့ အလင်းအများစုက ဒီအလွှာက ထွက်လာတာပါ။ အစေ့တွေ၊ အစက်အပြောက်တွေနဲ့ တောက်ပတဲ့ ဒေသတွေ ရှိပါတယ်။ အစိုင်အခဲ မျက်နှာပြင် မဟုတ်ပါဘူး — ဓာတ်ငွေ့က မြင်နိုင်လောက်အောင် သိပ်သည်းလာတဲ့ အလွှာ ဖြစ်ပါတယ်။',
        'Most of the light we see comes from this layer, with granules, sunspots and bright regions. It is not a solid surface, just where the gas becomes opaque.',
      ),
      color: '#ffb347', radiusFrac: 1.0,
    },
    {
      id: 'convective', name: t('စီးဆင်းအလွှာ (Convective Zone)', 'Convective Zone'),
      depth: t('မျက်နှာပြင်အောက် ၀–၂၀၀,၀၀၀ km', '0 to 200,000 km below the surface'), thickness: t('အချင်းဝက်ရဲ့ အပြင် ၃၀%', 'Outer 30% of the radius'),
      composition: t('ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ် ပလာစမာ', 'Hydrogen-helium plasma'),
      temperature: t('၅,၅၀၅ °C မှ ၂ သန်း °C အထိ', '5,505 °C to 2 million °C'), state: t('ပွက်ပွက်ဆူနေသော ပလာစမာ', 'Boiling plasma'),
      body: t(
        'ပူတဲ့ ပလာစမာ တက်လာပြီး အေးသွားတဲ့အခါ ပြန်ဆင်းသွားတဲ့ စီးဆင်းမှုနဲ့ စွမ်းအင် သယ်ဆောင်ပါတယ်။ မျက်နှာပြင်က အစေ့တွေဟာ ဒီစီးဆင်းမှုရဲ့ ထိပ်ပိုင်းတွေ ဖြစ်ပါတယ်။',
        'Energy is carried by rising hot plasma and sinking cooler plasma. The granules on the surface are the tops of these convection cells.',
      ),
      color: '#f28c28', radiusFrac: 0.99,
    },
    {
      id: 'radiative', name: t('ရောင်ခြည်အလွှာ (Radiative Zone)', 'Radiative Zone'),
      depth: t('မျက်နှာပြင်အောက် ၂၀၀,၀၀၀–၅၀၀,၀၀၀ km', '200,000 to 500,000 km below the surface'), thickness: t('အချင်းဝက်ရဲ့ ၂၅%–၇၀%', '25% to 70% of the radius'),
      composition: t('သိပ်သည်းသော ပလာစမာ', 'Dense plasma'),
      temperature: t('၂–၇ သန်း °C', '2–7 million °C'), state: t('အလွန်သိပ်သည်းသော ပလာစမာ', 'Extremely dense plasma'),
      body: t(
        'ဒီအလွှာမှာ စွမ်းအင်က အလင်းအမှုန်တွေ အကြိမ်ပေါင်းများစွာ တိုက်မိပြီး ဖြည်းဖြည်းချင်း အပြင်ကို ရွေ့သွားပါတယ်။ အူတိုင်က စွမ်းအင် မျက်နှာပြင်ရောက်ဖို့ နှစ်ပေါင်း သောင်းချီ ကြာနိုင်ပါတယ်။',
        'Energy moves outward slowly as photons bounce countless times. Energy from the core can take tens of thousands of years to reach the surface.',
      ),
      color: '#d96c1e', radiusFrac: 0.7,
    },
    {
      id: 'core', name: t('အူတိုင် (Core)', 'Core'),
      depth: t('ဗဟိုမှ အချင်းဝက် ၂၅% အထိ', 'Centre to 25% of the radius'), thickness: t('အချင်းဝက် ~၁၇၄,၀၀၀ km', 'Radius about 174,000 km'),
      composition: t('ဟိုက်ဒရိုဂျင် ဟီလီယမ် ဖြစ်သွားနေ', 'Hydrogen fusing into helium'),
      temperature: t('၁၅ သန်း °C', '15 million °C'), state: t('အလွန်သိပ်သည်းသော ပလာစမာ', 'Extremely dense plasma'),
      body: t(
        'နျူကလီးယား ပေါင်းစပ်မှု ဖြစ်ပေါ်နေတဲ့ နေရာ ဖြစ်ပါတယ်။ တစ်စက္ကန့်တိုင်းမှာ ဟိုက်ဒရိုဂျင် တန်သန်း ၆၀၀ ကျော် ဟီလီယမ် ဖြစ်သွားပြီး စွမ်းအင် ထုတ်လွှတ်ပါတယ်။ နေရဲ့ စွမ်းအင်အားလုံးက ဒီကနေ လာပါတယ်။',
        'Where nuclear fusion happens. Every second over 600 million tonnes of hydrogen become helium, releasing the energy that powers the whole Sun.',
      ),
      color: '#fff3b0', radiusFrac: 0.25,
    },
  ],
  moons: [],
  craftIds: ['ulysses', 'soho', 'ace', 'genesis', 'stereo', 'hinode', 'sdo', 'ibex', 'parker', 'solar-orbiter', 'aditya-l1'],
  sources: [
    { label: 'NASA — Sun', url: 'https://science.nasa.gov/sun/' },
    { label: 'NASA — Parker Solar Probe', url: 'https://science.nasa.gov/mission/parker-solar-probe/' },
    { label: 'ESA — Solar Orbiter', url: 'https://www.esa.int/Science_Exploration/Space_Science/Solar_Orbiter' },
  ],
};

export const OUTER_BODIES: Record<OuterBodyId, OuterBody> = {
  jupiter: JUPITER,
  saturn: SATURN,
  uranus: URANUS,
  neptune: NEPTUNE,
  sun: SUN,
};

export const OUTER_BODY_LIST: OuterBody[] = [JUPITER, SATURN, URANUS, NEPTUNE, SUN];

// ============================================================ OUTER CRAFT
// New entries only. Reused ids (voyager-1/2, juno, europa-clipper,
// new-horizons, cassini, parker) live in spacecraftContent.ts.

export const OUTER_CRAFT: OuterCraft[] = [
  craft({
    id: 'pioneer-10',
    name: t('Pioneer ၁၀', 'Pioneer 10'),
    agency: NASA,
    launchDate: '1972-03-03',
    status: 'completed',
    statusDetail: t('နောက်ဆုံးအချက်ပြမှု ၂၀၀၃ ဇန်နဝါရီ ၂၃ — ယခု Aldebaran ကြယ်ဘက်သို့ သွားနေသည်', 'Last signal 23 January 2003 — now heading toward Aldebaran'),
    bodies: ['jupiter'],
    overview: t(
      'Pioneer ၁၀ ဟာ ဥက္ကာခဲခါးပတ်ကို ဖြတ်ပြီး ကြာသပတေးဂြိုဟ်ဆီ ရောက်ခဲ့တဲ့ ပထမဆုံး ယာဉ် ဖြစ်ပါတယ်။ ၁၉၇၃ ဒီဇင်ဘာမှာ ဂြိုဟ်ကို ဖြတ်ပျံပြီး အနီးကပ် ဓာတ်ပုံတွေ ပထမဆုံး ရိုက်ခဲ့ပါတယ်။ နေအဖွဲ့အစည်းကနေ လွတ်ထွက်ဖို့ လုံလောက်တဲ့ အမြန်နှုန်း ရခဲ့တဲ့ ပထမဆုံး လူလုပ်ပစ္စည်းလည်း ဖြစ်ပါတယ်။\n\nယာဉ်ပေါ်မှာ လူသားပုံနဲ့ ကမ္ဘာတည်နေရာကို ပြသထားတဲ့ ရွှေပြားတစ်ခု ပါသွားပါတယ်။ အခြားသက်ရှိတွေက တွေ့ခဲ့ရင် ကျွန်ုပ်တို့အကြောင်း သိနိုင်ဖို့ ဖြစ်ပါတယ်။',
      'Pioneer 10 was the first spacecraft to cross the asteroid belt and reach Jupiter, flying past in December 1973 and taking the first close-up images. It was also the first human-made object to gain enough speed to escape the Solar System.\n\nIt carries a gold plaque showing human figures and the location of Earth, in case another civilisation ever finds it.',
    ),
    history: t(
      'Pioneer ၁၀ ကို ၁၉၇၂ မတ် ၃ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဥက္ကာခဲခါးပတ်ကို ဖြတ်စဉ်မှာ တိုက်မိမှုအန္တရာယ်ကို စိုးရိမ်ခဲ့ကြပေမဲ့ ယာဉ်က ဘေးကင်းစွာ ဖြတ်နိုင်ခဲ့ပါတယ်။ ၁၉၇၃ ဒီဇင်ဘာ ၄ ရက်မှာ ကြာသပတေးဂြိုဟ်မျက်နှာပြင်အထက် ၁၃၂,၀၀၀ ကီလိုမီတာအထိ နီးကပ်ဖြတ်ပျံခဲ့ပြီး ဓာတ်ရောင်ခြည်က မျှော်လင့်ထားတာထက် ပြင်းထန်ကြောင်း တွေ့ရှိခဲ့ပါတယ်။\n\nနောက်ပိုင်းမှာ နေအဖွဲ့အစည်း အပြင်ဘက်ဆီ ဆက်သွားပြီး နေလေကို တိုင်းတာခဲ့ပါတယ်။ ၂၀၀၃ ခုနှစ်မှာ နောက်ဆုံးအချက်ပြမှု ရခဲ့ပြီး အကွာအဝေးက ကမ္ဘာကနေ ၁၂ ဘီလီယံ ကီလိုမီတာကျော် ဝေးနေပါပြီ။ နှစ်သန်း ၂ သန်းခန့်အတွင်း Aldebaran ကြယ်အနီးကို ရောက်နိုင်ပါတယ်။',
      'Pioneer 10 launched on 3 March 1972. Crossing the asteroid belt was feared dangerous, but it passed safely. On 4 December 1973 it flew within 132,000 km of the cloud tops of Jupiter and found the radiation fiercer than expected.\n\nIt then headed out of the Solar System, measuring the solar wind. The last signal came in 2003, from more than 12 billion km away. In about 2 million years it may pass near the star Aldebaran.',
    ),
    timeline: [
      { date: '1972-03-03', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Centaur ဒုံးပျံနဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas-Centaur.') },
      { date: '1972-07-15', title: t('ဥက္ကာခဲခါးပတ်ထဲ ဝင်', 'Enters asteroid belt'), body: t('ပထမဆုံး ယာဉ်အဖြစ် ဖြတ်သန်းပါတယ်။', 'First spacecraft to cross the belt.') },
      { date: '1973-12-04', title: t('ကြာသပတေးဂြိုဟ် ဖြတ်ပျံ', 'Jupiter flyby'), body: t('အနီးကပ် ဓာတ်ပုံတွေ ပထမဆုံး ရိုက်ပါတယ်။', 'Takes the first close-up images of Jupiter.') },
      { date: '1983-06-13', title: t('နက်ပကျွန်းပတ်လမ်း ကျော်', 'Beyond Neptune orbit'), body: t('ဂြိုဟ်အားလုံးရဲ့ ပတ်လမ်းကို ကျော်လွန်ပါတယ်။', 'Passes beyond the orbit of the outermost planet.') },
      { date: '2003-01-23', title: t('နောက်ဆုံးအချက်ပြမှု', 'Last signal'), body: t('အချက်ပြမှု အားနည်းလွန်းလို့ ဆက်သွယ်မှု ပြတ်တောက်ပါတယ်။', 'The signal becomes too faint to detect.') },
    ],
    instruments: [
      { name: t('ဓာတ်ပုံကင်မရာ (Imaging Photopolarimeter)', 'Imaging photopolarimeter'), body: t('ကြာသပတေးဂြိုဟ်နဲ့ လတွေရဲ့ ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Imaged Jupiter and its moons.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်စက်ကွင်းကို တိုင်းတာပါတယ်။', 'Measured the magnetic field.') },
      { name: t('အားသွင်းအမှုန် ဖမ်းကိရိယာများ', 'Charged-particle detectors'), body: t('ဓာတ်ရောင်ခြည်ခါးပတ်တွေကို လေ့လာပါတယ်။', 'Studied the radiation belts.') },
      { name: t('ဥက္ကာခဲမှုန် ဖမ်းကိရိယာ', 'Meteoroid detector'), body: t('ဥက္ကာခဲခါးပတ်ထဲက ဖုန်မှုန်တွေကို တိုင်းတာပါတယ်။', 'Measured dust in the asteroid belt.') },
    ],
    discoveries: [
      t('ဥက္ကာခဲခါးပတ်ကို ဘေးကင်းစွာ ဖြတ်နိုင်ကြောင်း သက်သေပြခဲ့ပါတယ်။', 'Proved the asteroid belt could be crossed safely.'),
      t('ကြာသပတေးဂြိုဟ်ရဲ့ ဓာတ်ရောင်ခြည်က မျှော်လင့်ထားတာထက် ပြင်းထန်ကြောင်း တွေ့ခဲ့ပါတယ်။', 'Found Jupiter radiation fiercer than expected.'),
      t('Great Red Spot နဲ့ တိမ်တွေရဲ့ အနီးကပ် ဓာတ်ပုံတွေ ပထမဆုံး ရခဲ့ပါတယ်။', 'Returned the first close-up images of the Great Red Spot and clouds.'),
      t('ကြာသပတေးဂြိုဟ်ဟာ နေကနေ ရတာထက် အပူ ပိုထုတ်လွှတ်ကြောင်း ပြသခဲ့ပါတယ်။', 'Showed Jupiter radiates more heat than it receives from the Sun.'),
    ],
    facts: [
      t('ရွှေပြားပေါ်မှာ လူသားပုံနဲ့ ကမ္ဘာတည်နေရာ ပါဝင်ပါတယ်။', 'Its gold plaque shows human figures and Earth location.'),
      t('ဆိုလာပြား မသုံးဘဲ နျူကလီးယား ဘက်ထရီ (RTG) သုံးခဲ့ပါတယ်။', 'It used nuclear batteries (RTGs), not solar panels.'),
      t('အလေးချိန်က ၂၅၈ ကီလိုဂရမ်သာ ရှိပါတယ်။', 'It weighed only 258 kg.'),
    ],
    wiki: 'Pioneer_10',
    sources: [{ label: 'NASA — Pioneer 10', url: 'https://science.nasa.gov/mission/pioneer-10/' }],
  }),
  craft({
    id: 'pioneer-11',
    name: t('Pioneer ၁၁', 'Pioneer 11'),
    agency: NASA,
    launchDate: '1973-04-06',
    status: 'completed',
    statusDetail: t('နောက်ဆုံးဆက်သွယ်မှု ၁၉၉၅ — ကြာသပတေးနှင့် စနေဂြိုဟ် နှစ်ခုစလုံးကို ဖြတ်ပျံခဲ့သည်', 'Last contact 1995 — visited both Jupiter and Saturn'),
    bodies: ['jupiter', 'saturn'],
    overview: t(
      'Pioneer ၁၁ ဟာ ကြာသပတေးဂြိုဟ်ကို ဖြတ်ပျံပြီး စနေဂြိုဟ်ဆီ ပထမဆုံး ရောက်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ ၁၉၇၄ မှာ ကြာသပတေးဂြိုဟ်ရဲ့ ဝင်ရိုးစွန်းဒေသကို ပထမဆုံး ဓာတ်ပုံရိုက်ခဲ့ပြီး ၁၉၇၉ မှာ စနေဂြိုဟ်ရဲ့ လက်စွပ်ကွင်းတွေကို အနီးကပ် လေ့လာခဲ့ပါတယ်။\n\nဒီယာဉ်ရဲ့ လမ်းကြောင်းက နောက်ပိုင်း Voyager ယာဉ်တွေအတွက် လမ်းခင်းပေးခဲ့ပါတယ်။ လက်စွပ်ကွင်းအပြားကို ဖြတ်သန်းရတာ ဘေးကင်းကြောင်း သက်သေပြခဲ့လို့ ဖြစ်ပါတယ်။',
      'Pioneer 11 flew past Jupiter and became the first spacecraft to reach Saturn. In 1974 it took the first images of the polar regions of Jupiter, and in 1979 it studied the rings of Saturn up close.\n\nIts path paved the way for the Voyager spacecraft by proving that crossing the ring plane was survivable.',
    ),
    history: t(
      'Pioneer ၁၁ ကို ၁၉၇၃ ဧပြီ ၆ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ၁၉၇၄ ဒီဇင်ဘာမှာ ကြာသပတေးဂြိုဟ်ရဲ့ ဆွဲငင်အားကို သုံးပြီး လမ်းကြောင်း ပြောင်းကာ စနေဂြိုဟ်ဘက်ဆီ ဦးတည်ခဲ့ပါတယ်။ ဒါဟာ ဆွဲငင်အားအကူအညီ နည်းပညာရဲ့ အစောပိုင်း အောင်မြင်မှုတစ်ခု ဖြစ်ပါတယ်။\n\n၁၉၇၉ စက်တင်ဘာ ၁ ရက်မှာ စနေဂြိုဟ်မျက်နှာပြင်အထက် ၂၀,၉၀၀ ကီလိုမီတာအထိ နီးကပ်ဖြတ်ပျံခဲ့ပြီး လက်စွပ်ကွင်းအသစ်နဲ့ လအသစ်ကို ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။ နောက်ပိုင်းမှာ နေအဖွဲ့အစည်း အပြင်ဘက်ဆီ သွားပြီး ၁၉၉၅ မှာ နောက်ဆုံးဆက်သွယ်မှု ရခဲ့ပါတယ်။',
      'Pioneer 11 launched on 6 April 1973. In December 1974 it used the gravity of Jupiter to bend its path toward Saturn, an early triumph of gravity-assist navigation.\n\nOn 1 September 1979 it flew within 20,900 km of the cloud tops of Saturn, discovering a new ring and a new moon. It then headed out of the Solar System, with last contact in 1995.',
    ),
    timeline: [
      { date: '1973-04-06', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Centaur နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas-Centaur.') },
      { date: '1974-12-02', title: t('ကြာသပတေးဂြိုဟ် ဖြတ်ပျံ', 'Jupiter flyby'), body: t('ဝင်ရိုးစွန်းဒေသကို ပထမဆုံး ဓာတ်ပုံရိုက်ပါတယ်။', 'First images of the polar regions.') },
      { date: '1979-09-01', title: t('စနေဂြိုဟ် ဖြတ်ပျံ', 'Saturn flyby'), body: t('စနေဂြိုဟ်ဆီ ပထမဆုံး ရောက်ရှိပါတယ်။', 'First spacecraft to reach Saturn.') },
      { date: '1995-11-24', title: t('နောက်ဆုံးဆက်သွယ်မှု', 'Last contact'), body: t('အချက်ပြမှု ဆုံးရှုံးသွားပါတယ်။', 'Contact is lost.') },
    ],
    instruments: [
      { name: t('ဓာတ်ပုံကင်မရာ', 'Imaging photopolarimeter'), body: t('ဂြိုဟ်နှစ်လုံးနဲ့ လတွေကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Imaged both planets and their moons.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('စနေဂြိုဟ်ရဲ့ သံလိုက်စက်ကွင်းကို ပထမဆုံး တိုင်းတာပါတယ်။', 'First measurement of Saturn magnetic field.') },
      { name: t('အမှုန်ဖမ်းကိရိယာများ', 'Particle detectors'), body: t('ဓာတ်ရောင်ခြည်နဲ့ နေလေကို လေ့လာပါတယ်။', 'Studied radiation and the solar wind.') },
    ],
    discoveries: [
      t('စနေဂြိုဟ်ရဲ့ F လက်စွပ်ကွင်းအသစ်ကို ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။', 'Discovered the F ring of Saturn.'),
      t('ကြာသပတေးဂြိုဟ်ရဲ့ ဝင်ရိုးစွန်းဒေသကို ပထမဆုံး မြင်တွေ့ခဲ့ပါတယ်။', 'First view of the polar regions of Jupiter.'),
      t('စနေဂြိုဟ်ရဲ့ သံလိုက်စက်ကွင်းကို ပထမဆုံး တိုင်းတာခဲ့ပါတယ်။', 'First measurement of the magnetic field of Saturn.'),
      t('Titan လရဲ့ အပူချိန်က သက်ရှိအတွက် အလွန်အေးကြောင်း ပြသခဲ့ပါတယ်။', 'Showed Titan is far too cold for liquid water on its surface.'),
    ],
    facts: [
      t('Pioneer ၁၀ လိုပဲ ရွှေပြား ပါသွားပါတယ်။', 'It carries a gold plaque like Pioneer 10.'),
      t('Voyager ယာဉ်တွေအတွက် လက်စွပ်ကွင်း ဖြတ်သန်းမှု ဘေးကင်းကြောင်း စမ်းသပ်ပေးခဲ့ပါတယ်။', 'It tested ring-plane crossing safety for Voyager.'),
      t('Aquila ကြယ်စုဘက်သို့ သွားနေပါတယ်။', 'It is heading toward the constellation Aquila.'),
    ],
    wiki: 'Pioneer_11',
    sources: [{ label: 'NASA — Pioneer 11', url: 'https://science.nasa.gov/mission/pioneer-11/' }],
  }),
  craft({
    id: 'galileo',
    name: t('Galileo (ဂယ်လီလီယို)', 'Galileo'),
    agency: NASA,
    launchDate: '1989-10-18',
    status: 'completed',
    statusDetail: t('၂၀၀၃ စက်တင်ဘာ ၂၁ တွင် ကြာသပတေးဂြိုဟ်လေထုထဲ ထိန်းချုပ်ပျက်ကျစေခဲ့သည်', 'Deliberately plunged into Jupiter on 21 September 2003'),
    bodies: ['jupiter'],
    overview: t(
      'Galileo ဟာ ကြာသပတေးဂြိုဟ်ကို ပတ်ခဲ့တဲ့ ပထမဆုံး ယာဉ် ဖြစ်ပြီး လေထုထဲ စူးစမ်းယာဉ်ငယ်တစ်စင်း လွှတ်ချခဲ့ပါတယ်။ Europa လအောက်မှာ သမုဒ္ဒရာ ရှိကြောင်း သက်သေတွေ တွေ့ခဲ့ပြီး Ganymede ရဲ့ သံလိုက်စက်ကွင်းကို ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။\n\nအဓိက အင်တင်နာ မပွင့်ခဲ့တာကြောင့် အချက်အလက် ပို့နှုန်း အလွန်နှေးသွားခဲ့ပေမဲ့ အင်ဂျင်နီယာတွေက နည်းလမ်းအသစ်တွေနဲ့ မစ်ရှင်ကို အောင်မြင်အောင် လုပ်နိုင်ခဲ့ပါတယ်။',
      'Galileo was the first spacecraft to orbit Jupiter, and it dropped a probe into the atmosphere. It found evidence for an ocean under Europa and discovered the magnetic field of Ganymede.\n\nIts main antenna failed to open, slowing data return drastically, yet engineers found workarounds that saved the mission.',
    ),
    history: t(
      'Galileo ကို ၁၉၈၉ အောက်တိုဘာ ၁၈ ရက်မှာ Space Shuttle Atlantis ကနေ လွှတ်တင်ခဲ့ပါတယ်။ သောကြာဂြိုဟ်နဲ့ ကမ္ဘာကို ဖြတ်ပျံပြီး ဆွဲငင်အားအကူအညီ ယူခဲ့ရပါတယ်။ လမ်းမှာ Gaspra နဲ့ Ida ဥက္ကာခဲတွေကို ဖြတ်ပျံခဲ့ပြီး Ida မှာ လငယ် Dactyl ကို ရှာတွေ့ခဲ့ပါတယ် — ဥက္ကာခဲလတစ်စင်းကို ပထမဆုံး ရှာတွေ့မှု ဖြစ်ပါတယ်။ ၁၉၉၄ မှာ Shoemaker-Levy 9 ကြယ်တံခွန် ကြာသပတေးဂြိုဟ်ကို တိုက်မိတာကို စောင့်ကြည့်ခဲ့ပါတယ်။\n\n၁၉၉၅ ဒီဇင်ဘာ ၇ ရက်မှာ စူးစမ်းယာဉ်က လေထုထဲ ဆင်းသက်ပြီး ၅၇ မိနစ်ကြာ အချက်အလက်တွေ ပို့ခဲ့ပါတယ်။ ပတ်လမ်းယာဉ်က ၈ နှစ်ကြာ လတွေကို အကြိမ်ပေါင်းများစွာ ဖြတ်ပျံလေ့လာခဲ့ပြီး ၂၀၀၃ မှာ Europa ကို မညစ်ညမ်းစေဖို့ ဂြိုဟ်ထဲ ပျက်ကျစေခဲ့ပါတယ်။',
      'Galileo was launched from Space Shuttle Atlantis on 18 October 1989. It needed gravity assists from Venus and Earth. On the way it flew past asteroids Gaspra and Ida, discovering Ida moon Dactyl — the first asteroid moon ever found. In 1994 it watched comet Shoemaker-Levy 9 crash into Jupiter.\n\nOn 7 December 1995 its probe descended into the atmosphere, transmitting for 57 minutes. The orbiter toured the moons for eight years before being plunged into Jupiter in 2003 to protect Europa from contamination.',
    ),
    timeline: [
      { date: '1989-10-18', title: t('လွှတ်တင်', 'Launch'), body: t('Space Shuttle Atlantis ကနေ လွှတ်တင်ပါတယ်။', 'Deployed from Space Shuttle Atlantis.') },
      { date: '1991-10-29', title: t('Gaspra ဖြတ်ပျံ', 'Gaspra flyby'), body: t('ဥက္ကာခဲတစ်ခုကို ပထမဆုံး အနီးကပ် ဖြတ်ပျံပါတယ်။', 'First close flyby of an asteroid.') },
      { date: '1994-07-16', title: t('ကြယ်တံခွန် တိုက်မိမှု', 'Comet impact'), body: t('Shoemaker-Levy 9 တိုက်မိတာကို စောင့်ကြည့်ပါတယ်။', 'Watches Shoemaker-Levy 9 strike Jupiter.') },
      { date: '1995-12-07', title: t('ပတ်လမ်းဝင် + စူးစမ်းယာဉ် ဆင်း', 'Orbit insertion and probe entry'), body: t('လေထုစူးစမ်းယာဉ်က ၅၇ မိနစ် အချက်အလက် ပို့ပါတယ်။', 'The probe transmits for 57 minutes.') },
      { date: '2003-09-21', title: t('မစ်ရှင် အဆုံးသတ်', 'Mission end'), body: t('ကြာသပတေးဂြိုဟ်ထဲ ထိန်းချုပ်ပျက်ကျစေပါတယ်။', 'Deliberate plunge into Jupiter.') },
    ],
    instruments: [
      { name: t('ကင်မရာ (SSI)', 'Solid-State Imager'), body: t('ဂြိုဟ်နဲ့ လတွေရဲ့ ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Imaged the planet and moons.') },
      { name: t('အနီအောက် မြေပုံကိရိယာ (NIMS)', 'Near-Infrared Mapping Spectrometer'), body: t('မျက်နှာပြင် ဖွဲ့စည်းပုံတွေကို မြေပုံဆွဲပါတယ်။', 'Mapped surface composition.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('Ganymede ရဲ့ သံလိုက်စက်ကွင်းကို ရှာတွေ့ပါတယ်။', 'Discovered the magnetic field of Ganymede.') },
      { name: t('လေထုစူးစမ်းယာဉ်', 'Atmospheric probe'), body: t('လေထုထဲ ဆင်းပြီး အပူချိန်၊ ဖိအားနဲ့ ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured temperature, pressure and composition during descent.') },
    ],
    discoveries: [
      t('Europa အောက်မှာ သမုဒ္ဒရာ ရှိကြောင်း သက်သေတွေ တွေ့ခဲ့ပါတယ်။', 'Found evidence for an ocean beneath Europa.'),
      t('Ganymede မှာ ကိုယ်ပိုင် သံလိုက်စက်ကွင်း ရှိကြောင်း ရှာတွေ့ခဲ့ပါတယ်။', 'Discovered the intrinsic magnetic field of Ganymede.'),
      t('Io ရဲ့ မီးတောင်လှုပ်ရှားမှုတွေကို အသေးစိတ် လေ့လာခဲ့ပါတယ်။', 'Studied the volcanism of Io in detail.'),
      t('ဥက္ကာခဲလ Dactyl ကို ပထမဆုံး ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။', 'Discovered Dactyl, the first asteroid moon.') ,
    ],
    facts: [
      t('အဓိကအင်တင်နာ မပွင့်လို့ အချက်အလက်တွေကို နှေးကွေးစွာ ပို့ခဲ့ရပါတယ်။', 'Its stuck main antenna forced very slow data return.'),
      t('စူးစမ်းယာဉ်က တစ်နာရီ ၁၇၀,၀၀၀ ကီလိုမီတာ အမြန်နှုန်းနဲ့ လေထုထဲ ဝင်ခဲ့ပါတယ်။', 'The probe entered the atmosphere at 170,000 km/h.'),
      t('Galileo Galilei ကို ဂုဏ်ပြုပြီး နာမည်ပေးထားပါတယ်။', 'Named in honour of Galileo Galilei.'),
    ],
    wiki: 'Galileo_(spacecraft)',
    sources: [{ label: 'NASA — Galileo', url: 'https://science.nasa.gov/mission/galileo/' }],
  }),
  craft({
    id: 'juice',
    name: t('JUICE (ဂျူးစ်)', 'JUICE (Jupiter Icy Moons Explorer)'),
    agency: ESA,
    launchDate: '2023-04-14',
    status: 'en-route',
    statusDetail: t('ကြာသပတေးဂြိုဟ်ဆီ သွားနေဆဲ — ၂၀၃၁ ဇူလိုင်မှာ ရောက်ရှိမည်', 'Cruising to Jupiter — arrival July 2031'),
    bodies: ['jupiter'],
    overview: t(
      'JUICE ဟာ ဥရောပရဲ့ ကြာသပတေးဂြိုဟ် မစ်ရှင် ဖြစ်ပြီး Ganymede၊ Callisto နဲ့ Europa လတွေကို လေ့လာမှာ ဖြစ်ပါတယ်။ ၂၀၃၄ ခုနှစ်မှာ Ganymede ပတ်လမ်းထဲ ဝင်ရောက်ပြီး အခြားဂြိုဟ်ရဲ့ လကို ပတ်တဲ့ ပထမဆုံး ယာဉ် ဖြစ်လာမှာ ဖြစ်ပါတယ်။\n\nယာဉ်မှာ ဆိုလာပြား အကျယ် ၂၇ မီတာ ရှိပြီး ကြာသပတေးဂြိုဟ်အနီးက အားနည်းတဲ့ နေရောင်နဲ့ အလုပ်လုပ်နိုင်အောင် ဒီဇိုင်းထုတ်ထားပါတယ်။',
      'JUICE is Europe mission to Jupiter, studying Ganymede, Callisto and Europa. In 2034 it will enter orbit around Ganymede, the first spacecraft to orbit another planet moon.\n\nIts solar wings span 27 metres, designed to work in the faint sunlight at Jupiter.',
    ),
    history: t(
      'JUICE ကို ၂၀၂၃ ဧပြီ ၁၄ ရက်မှာ Ariane 5 ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ၂၀၂၄ ဩဂုတ်မှာ လရော ကမ္ဘာကိုပါ ဖြတ်ပျံပြီး ဆွဲငင်အားအကူအညီ ယူခဲ့တာက သမိုင်းမှာ ပထမဆုံး ဖြစ်ပါတယ်။ ၂၀၂၅ ဩဂုတ်မှာ သောကြာဂြိုဟ်ကို ဖြတ်ပျံခဲ့ပြီး ၂၀၂၆ စက်တင်ဘာမှာ ကမ္ဘာကို ထပ်ဖြတ်ပျံခဲ့ပါတယ်။ နောက်ထပ် ကမ္ဘာဖြတ်ပျံမှုတစ်ခုကို ၂၀၂၉ ဇန်နဝါရီမှာ လုပ်ဆောင်မှာ ဖြစ်ပါတယ်။\n\n၂၀၃၁ ဇူလိုင်မှာ ကြာသပတေးဂြိုဟ်ပတ်လမ်းထဲ ဝင်ရောက်ပြီး လတွေကို အကြိမ်ပေါင်းများစွာ ဖြတ်ပျံလေ့လာမှာ ဖြစ်ပါတယ်။ ၂၀၃၄ ဒီဇင်ဘာမှာ Ganymede ပတ်လမ်းထဲ ဝင်ရောက်မှာ ဖြစ်ပါတယ်။',
      'JUICE launched on 14 April 2023 on an Ariane 5. In August 2024 it performed the first ever lunar-Earth gravity assist, flying past the Moon and then Earth. It flew past Venus in August 2025 and Earth again in September 2026, with another Earth flyby in January 2029.\n\nIt enters orbit around Jupiter in July 2031, tours the moons with many flybys, and enters Ganymede orbit in December 2034.',
    ),
    timeline: [
      { date: '2023-04-14', title: t('လွှတ်တင်', 'Launch'), body: t('Ariane 5 နဲ့ Kourou ကနေ လွှတ်တင်ပါတယ်။', 'Launched on Ariane 5 from Kourou.') },
      { date: '2024-08-20', title: t('လ-ကမ္ဘာ ဖြတ်ပျံ', 'Lunar-Earth flyby'), body: t('သမိုင်းမှာ ပထမဆုံး လ-ကမ္ဘာ ဆွဲငင်အားအကူအညီ ဖြစ်ပါတယ်။', 'First ever lunar-Earth gravity assist.') },
      { date: '2025-08-31', title: t('သောကြာဂြိုဟ် ဖြတ်ပျံ', 'Venus flyby'), body: t('ဆွဲငင်အားအကူအညီ ယူပါတယ်။', 'Gravity assist at Venus.') },
      { date: '2026-09-28', title: t('ကမ္ဘာ ဖြတ်ပျံ', 'Earth flyby'), body: t('ကမ္ဘာကို ဖြတ်ပျံပြီး လမ်းကြောင်း ပြင်ပါတယ်။', 'Earth gravity assist.') },
      { date: '2031-07-01', title: t('ကြာသပတေးဂြိုဟ် ရောက်ရှိ', 'Jupiter arrival'), body: t('ပတ်လမ်းထဲ ဝင်ရောက်မှာ ဖြစ်ပါတယ်။ (အစီအစဉ်)', 'Orbit insertion planned.') },
      { date: '2034-12-01', title: t('Ganymede ပတ်လမ်းဝင်', 'Ganymede orbit'), body: t('အခြားဂြိုဟ်လပတ်လမ်းထဲ ပထမဆုံး ဝင်ရောက်မှာ ဖြစ်ပါတယ်။ (အစီအစဉ်)', 'First orbit of another planet moon, planned.') },
    ],
    instruments: [
      { name: t('JANUS ကင်မရာ', 'JANUS camera'), body: t('လတွေရဲ့ မျက်နှာပြင် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Images the moon surfaces.') },
      { name: t('RIME ရေဒါ', 'RIME ice-penetrating radar'), body: t('ရေခဲလွှာအောက် ၉ ကီလိုမီတာအထိ ထိုးဖောက်ကြည့်ပါတယ်။', 'Sounds up to 9 km beneath the ice.') },
      { name: t('GALA လေဆာအမြင့်တိုင်းကိရိယာ', 'GALA laser altimeter'), body: t('Ganymede ရဲ့ ဒီရေဖောင်းတက်မှုကို တိုင်းတာပါတယ်။', 'Measures tidal flexing of Ganymede.') },
      { name: t('MAJIS အနီအောက်ကိရိယာ', 'MAJIS spectrometer'), body: t('မျက်နှာပြင် ဖွဲ့စည်းပုံတွေကို မြေပုံဆွဲပါတယ်။', 'Maps surface composition.') },
      { name: t('J-MAG သံလိုက်တိုင်းကိရိယာ', 'J-MAG magnetometer'), body: t('Ganymede ရဲ့ သံလိုက်စက်ကွင်းကို လေ့လာပါတယ်။', 'Studies the magnetic field of Ganymede.') },
    ],
    discoveries: [
      t('လမ်းခရီးမှာ ကမ္ဘာနဲ့ လရဲ့ ဓာတ်ပုံတွေနဲ့ ကိရိယာ စမ်းသပ်မှုတွေ လုပ်ဆောင်ခဲ့ပါတယ်။', 'Calibrated instruments on Earth and the Moon during cruise flybys.'),
      t('Ganymede သမုဒ္ဒရာနဲ့ သံလိုက်စက်ကွင်းကို အသေးစိတ် လေ့လာမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Will characterise the Ganymede ocean and magnetic field.'),
      t('Europa နဲ့ Callisto တို့ကိုလည်း ဖြတ်ပျံလေ့လာမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Will also fly by Europa and Callisto.'),
    ],
    facts: [
      t('ဆိုလာပြားအကျယ် ၂၇ မီတာ ရှိပါတယ်။', 'Its solar wings span 27 metres.'),
      t('လရော ကမ္ဘာကိုပါ ဖြတ်ပျံတဲ့ ပထမဆုံး ယာဉ် ဖြစ်ပါတယ်။', 'First craft to use a lunar-Earth gravity assist.'),
      t('ခရီးစဉ်က ၈ နှစ်ကြာ ကြာပါတယ်။', 'The cruise lasts eight years.'),
    ],
    wiki: 'Jupiter_Icy_Moons_Explorer',
    sources: [{ label: 'ESA — JUICE', url: 'https://www.esa.int/Science_Exploration/Space_Science/Juice' }],
  }),
  craft({
    id: 'lucy',
    name: t('Lucy (လူစီ)', 'Lucy'),
    agency: NASA,
    launchDate: '2021-10-16',
    status: 'en-route',
    statusDetail: t('Trojan ဥက္ကာခဲများဆီ သွားနေဆဲ — ပထမဆုံး Trojan ဖြတ်ပျံမှု ၂၀၂၇ ဩဂုတ်', 'Heading for the Trojan asteroids — first Trojan flyby August 2027'),
    bodies: ['jupiter'],
    overview: t(
      'Lucy ဟာ ကြာသပတေးဂြိုဟ်ရဲ့ ပတ်လမ်းကို မျှဝေနေတဲ့ Trojan ဥက္ကာခဲတွေကို လေ့လာတဲ့ ပထမဆုံး မစ်ရှင် ဖြစ်ပါတယ်။ ဒီဥက္ကာခဲတွေဟာ ဂြိုဟ်တွေ ဖြစ်ပေါ်လာစဉ်က ကျန်ရစ်တဲ့ ပစ္စည်းတွေ ဖြစ်နိုင်တာကြောင့် "ရုပ်ကြွင်း" တွေလို အရေးကြီးပါတယ်။ နာမည်ကတော့ လူသားမျိုးနွယ် ရုပ်ကြွင်း Lucy ကို အစွဲပြုထားပါတယ်။\n\nသတိပြုရန် — Lucy က ကြာသပတေးဂြိုဟ်ကိုယ်တိုင်ကို အနီးကပ် ဖြတ်ပျံမှာ မဟုတ်ပါဘူး။ Trojan အုပ်စုတွေဆီပဲ သွားမှာ ဖြစ်ပါတယ်။',
      'Lucy is the first mission to the Trojan asteroids that share the orbit of Jupiter. These may be leftover material from planet formation, like fossils, and the mission is named after the Lucy human ancestor fossil.\n\nNote: Lucy does not fly close past Jupiter itself; it visits the Trojan swarms.',
    ),
    history: t(
      'Lucy ကို ၂၀၂၁ အောက်တိုဘာ ၁၆ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဆိုလာပြားတစ်ဖက် အပြည့်အဝ မပွင့်ခဲ့ပေမဲ့ မစ်ရှင်ကို ဆက်လုပ်နိုင်ခဲ့ပါတယ်။ ၂၀၂၃ နိုဝင်ဘာမှာ Dinkinesh ဥက္ကာခဲကို ဖြတ်ပျံပြီး လငယ် Selam ကို ရှာတွေ့ခဲ့ပါတယ်။ ၂၀၂၅ ဧပြီမှာ Donaldjohanson ကို ဖြတ်ပျံခဲ့ပါတယ်။\n\n၂၀၂၇ ဩဂုတ်မှာ ပထမဆုံး Trojan ဖြစ်တဲ့ Eurybates ကို ဖြတ်ပျံမှာ ဖြစ်ပြီး နောက်ပိုင်းမှာ Polymele၊ Leucus၊ Orus နဲ့ Patroclus-Menoetius အတွဲကို လေ့လာမှာ ဖြစ်ပါတယ်။ စုစုပေါင်း ဥက္ကာခဲ ၁၁ လုံးကို ဖြတ်ပျံမှာ ဖြစ်ပြီး စံချိန်တင် ဖြစ်ပါတယ်။',
      'Lucy launched on 16 October 2021. One solar array did not fully latch, but the mission continued. In November 2023 it flew past asteroid Dinkinesh and discovered its small moon Selam. In April 2025 it flew past Donaldjohanson.\n\nIn August 2027 it will fly past its first Trojan, Eurybates, followed by Polymele, Leucus, Orus and the Patroclus-Menoetius pair — eleven asteroids in total, a record.',
    ),
    timeline: [
      { date: '2021-10-16', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas V.') },
      { date: '2023-11-01', title: t('Dinkinesh ဖြတ်ပျံ', 'Dinkinesh flyby'), body: t('လငယ် Selam ကို ရှာတွေ့ပါတယ်။', 'Discovers the small moon Selam.') },
      { date: '2025-04-20', title: t('Donaldjohanson ဖြတ်ပျံ', 'Donaldjohanson flyby'), body: t('ပင်မခါးပတ် ဥက္ကာခဲကို ဖြတ်ပျံပါတယ်။', 'Flies past a main-belt asteroid.') },
      { date: '2027-08-12', title: t('Eurybates ဖြတ်ပျံ', 'Eurybates flyby'), body: t('ပထမဆုံး Trojan ဖြတ်ပျံမှု ဖြစ်မှာ ဖြစ်ပါတယ်။ (အစီအစဉ်)', 'First Trojan flyby, planned.') },
      { date: '2033-03-02', title: t('Patroclus ဖြတ်ပျံ', 'Patroclus flyby'), body: t('Trojan အတွဲကို လေ့လာမှာ ဖြစ်ပါတယ်။ (အစီအစဉ်)', 'Visit to the Trojan pair, planned.') },
    ],
    instruments: [
      { name: t('LORRI ကင်မရာ', 'LORRI camera'), body: t('အသေးစိတ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes detailed images.') },
      { name: t('Ralph အရောင်နဲ့ အနီအောက်ကိရိယာ', 'Ralph imager/spectrometer'), body: t('မျက်နှာပြင် ဖွဲ့စည်းပုံကို လေ့လာပါတယ်။', 'Studies surface composition.') },
      { name: t('TES အပူချိန်တိုင်းကိရိယာ', 'TES thermal spectrometer'), body: t('မျက်နှာပြင် အပူချိန်နဲ့ ဂုဏ်သတ္တိတွေ တိုင်းတာပါတယ်။', 'Measures surface temperature and properties.') },
    ],
    discoveries: [
      t('Dinkinesh ရဲ့ လငယ် Selam ကို ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။', 'Discovered Selam, the small moon of Dinkinesh.'),
      t('Trojan ဥက္ကာခဲတွေရဲ့ ဖွဲ့စည်းပုံကို ပထမဆုံး အနီးကပ် လေ့လာမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Will give the first close look at Trojan composition.'),
    ],
    facts: [
      t('ဆိုလာပြားတွေက အကျယ် ၇.၃ မီတာစီ ရှိပါတယ်။', 'Each solar array is 7.3 metres across.'),
      t('ယာဉ်ပေါ်မှာ Beatles သီချင်းစာသားတွေ ပါတဲ့ ပြားတစ်ခု ပါသွားပါတယ်။', 'It carries a plaque with Beatles lyrics and messages.'),
      t('ဥက္ကာခဲ ၁၁ လုံးကို ဖြတ်ပျံမှာ ဖြစ်ပြီး စံချိန်တင် ဖြစ်ပါတယ်။', 'It will visit eleven asteroids, a record.'),
    ],
    wiki: 'Lucy_(spacecraft)',
    sources: [{ label: 'NASA — Lucy', url: 'https://science.nasa.gov/mission/lucy/' }],
  }),
  craft({
    id: 'huygens',
    name: t('Huygens (ဟိုင်ဂင်စ်)', 'Huygens'),
    agency: ESA,
    launchDate: '1997-10-15',
    status: 'completed',
    statusDetail: t('၂၀၀၅ ဇန်နဝါရီ ၁၄ တွင် Titan ပေါ် ဆင်းသက်ခဲ့သည် — အဝေးဆုံး ဆင်းသက်မှု', 'Landed on Titan on 14 January 2005 — the most distant landing ever'),
    bodies: ['saturn', 'titan'],
    overview: t(
      'Huygens ဟာ ဥရောပရဲ့ ဆင်းသက်ယာဉ် ဖြစ်ပြီး Cassini နဲ့အတူ သွားကာ Titan လပေါ် ဆင်းသက်ခဲ့ပါတယ်။ ဒါဟာ ကမ္ဘာကနေ အဝေးဆုံး ဆင်းသက်မှု ဖြစ်နေဆဲ ဖြစ်ပါတယ်။ ဆင်းသက်စဉ်မှာ မြစ်ချောင်းတွေ၊ ကမ်းခြေတွေနဲ့ ရေခဲကျောက်ခဲတွေကို ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။\n\nယာဉ်ဟာ လေထီးနဲ့ ၂ နာရီ ၂၇ မိနစ် ကြာ ဆင်းသက်ခဲ့ပြီး မြေပြင်မှာ တစ်နာရီကျော် အချက်အလက်တွေ ပို့နေခဲ့ပါတယ်။',
      'Huygens was the European lander that rode with Cassini and landed on Titan, still the most distant landing ever made. During descent it photographed river channels, shorelines and pebbles of water ice.\n\nIt descended by parachute for 2 hours 27 minutes and transmitted from the surface for over an hour.',
    ),
    history: t(
      'Huygens ကို Cassini နဲ့အတူ ၁၉၉၇ အောက်တိုဘာ ၁၅ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ခုနစ်နှစ်ကြာ ခရီးအပြီး ၂၀၀၄ ဒီဇင်ဘာ ၂၅ ရက်မှာ Cassini ကနေ ခွဲထွက်ပြီး ၂၀၀၅ ဇန်နဝါရီ ၁၄ ရက်မှာ Titan လေထုထဲ ဝင်ရောက်ခဲ့ပါတယ်။ အပူကာက ၁၈,၀၀၀ °C ခန့်အထိ ပူလာခဲ့ပါတယ်။\n\nလေထီးတွေ အဆင့်ဆင့် ပွင့်ပြီး ဖြည်းဖြည်းချင်း ဆင်းသက်ခဲ့ပါတယ်။ မြေပြင်က ပျော့ပျောင်းစိုစွတ်တဲ့ သဲလို ဖြစ်နေပြီး ရေခဲကျောက်ခဲလေးတွေ ပြန့်ကျဲနေပါတယ်။ ဆက်သွယ်ရေးချန်နယ် တစ်ခုရဲ့ အမှားကြောင့် ဓာတ်ပုံတစ်ဝက်ခန့် ဆုံးရှုံးခဲ့ပေမဲ့ မစ်ရှင်က အောင်မြင်ခဲ့ပါတယ်။',
      'Huygens launched with Cassini on 15 October 1997. After a seven-year cruise it separated on 25 December 2004 and entered the atmosphere of Titan on 14 January 2005, its heat shield reaching about 18,000 °C.\n\nParachutes opened in sequence for a slow descent. The ground was soft and damp, like wet sand, scattered with ice pebbles. A channel fault lost about half the images, but the mission succeeded.',
    ),
    timeline: [
      { date: '1997-10-15', title: t('လွှတ်တင်', 'Launch'), body: t('Cassini နဲ့အတူ Titan IV နဲ့ လွှတ်တင်ပါတယ်။', 'Launched with Cassini on a Titan IV.') },
      { date: '2004-12-25', title: t('ခွဲထွက်', 'Separation'), body: t('Cassini ကနေ ခွဲထွက်ပြီး Titan ဆီ သွားပါတယ်။', 'Separates from Cassini toward Titan.') },
      { date: '2005-01-14', title: t('Titan ပေါ် ဆင်းသက်', 'Landing on Titan'), body: t('လေထီးနဲ့ ဆင်းသက်ပြီး ဓာတ်ပုံတွေ ပို့ပါတယ်။', 'Parachute descent and landing; images returned.') },
    ],
    instruments: [
      { name: t('DISR ကင်မရာစနစ်', 'DISR imager'), body: t('ဆင်းသက်စဉ်နဲ့ မြေပြင် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Imaged the descent and surface.') },
      { name: t('GCMS ဓာတ်ငွေ့ခွဲခြမ်းကိရိယာ', 'GCMS gas analyser'), body: t('လေထု ဖွဲ့စည်းပုံကို တိုင်းတာပါတယ်။', 'Measured atmospheric composition.') },
      { name: t('HASI လေထုကိရိယာ', 'HASI atmosphere package'), body: t('အပူချိန်၊ ဖိအားနဲ့ လျှပ်စစ်ဂုဏ်သတ္တိတွေ တိုင်းတာပါတယ်။', 'Measured temperature, pressure and electrical properties.') },
      { name: t('SSP မျက်နှာပြင်ကိရိယာ', 'SSP surface package'), body: t('မြေပြင် မာကျောမှုနဲ့ ဂုဏ်သတ္တိတွေ တိုင်းတာပါတယ်။', 'Measured surface hardness and properties.') },
    ],
    discoveries: [
      t('Titan မျက်နှာပြင်မှာ မြစ်ချောင်းတွေနဲ့ ရေခဲကျောက်ခဲတွေ ရှိတာ ပထမဆုံး မြင်တွေ့ခဲ့ပါတယ်။', 'First view of river channels and ice pebbles on Titan.'),
      t('လေထုအပေါ်လွှာမှာ မီသိန်း ရှိကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed methane in the upper atmosphere.'),
      t('မျက်နှာပြင်က စိုစွတ်ပျော့ပျောင်းပြီး မီသိန်းမိုး ရွာနိုင်ကြောင်း ပြသခဲ့ပါတယ်။', 'Showed a damp surface where methane rain may fall.'),
    ],
    facts: [
      t('Christiaan Huygens ကို ဂုဏ်ပြုပြီး နာမည်ပေးထားပါတယ် — Titan ကို ရှာတွေ့သူ ဖြစ်ပါတယ်။', 'Named for Christiaan Huygens, discoverer of Titan.'),
      t('ဆင်းသက်မှုက ကမ္ဘာကနေ ၁.၂ ဘီလီယံ ကီလိုမီတာကျော် ဝေးပါတယ်။', 'The landing was over 1.2 billion km from Earth.'),
      t('ဘက်ထရီနဲ့ပဲ အလုပ်လုပ်ပြီး နာရီအနည်းငယ်သာ ခံပါတယ်။', 'It ran on batteries for only a few hours.'),
    ],
    wiki: 'Huygens_(spacecraft)',
    sources: [{ label: 'ESA — Huygens', url: 'https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens' }],
  }),
  craft({
    id: 'dragonfly',
    name: t('Dragonfly (ဒရက်ဂွန်ဖလိုင်း)', 'Dragonfly'),
    agency: NASA,
    launchDate: '2028-07-01',
    status: 'planned',
    statusDetail: t('အစီအစဉ် — ၂၀၂၈ ဇူလိုင် လွှတ်တင်၊ ၂၀၃၄ နှောင်းပိုင်း Titan ပေါ် ဆင်းသက်', 'Planned — launch July 2028, land on Titan in late 2034'),
    bodies: ['saturn', 'titan'],
    overview: t(
      'Dragonfly ဟာ Titan ပေါ်မှာ ပျံသန်းစူးစမ်းမယ့် ရဟတ်ယာဉ် စက်ရုပ် ဖြစ်ပါတယ်။ ကားတစ်စီးအရွယ်အစား ရှိပြီး ရဟတ် ၈ ခု ပါပါတယ်။ Titan ရဲ့ ထူထပ်တဲ့ လေထုနဲ့ ဆွဲငင်အားနည်းမှုကြောင့် ပျံသန်းရ အလွန်လွယ်ပါတယ်။\n\nနေရာတစ်ခုမှာ ဆင်းသက်ပြီး နမူနာတွေ လေ့လာပြီးနောက် နောက်နေရာတစ်ခုဆီ ပျံသွားမှာ ဖြစ်ပါတယ်။ သက်ရှိ ဖြစ်ပေါ်မှုနဲ့ ဆိုင်တဲ့ ဓာတုပစ္စည်းတွေကို ရှာဖွေမှာ ဖြစ်ပါတယ်။',
      'Dragonfly is a rotorcraft that will explore Titan by flying. It is the size of a car with eight rotors. The thick air and low gravity of Titan make flying easy.\n\nIt will land, sample the surface, then fly to a new site, searching for chemistry relevant to the origins of life.',
    ),
    history: t(
      'Dragonfly ကို ၂၀၁၉ ခုနှစ်မှာ NASA ရဲ့ New Frontiers မစ်ရှင်အဖြစ် ရွေးချယ်ခဲ့ပါတယ်။ ကုန်ကျစရိတ်နဲ့ အချိန်ဇယား တိုးလာတာကြောင့် လွှတ်တင်ရက်က ၂၀၂၆ ကနေ ၂၀၂၈ ဇူလိုင်အထိ ရွေ့သွားခဲ့ပါတယ်။ ၂၀၂၄ ဧပြီမှာ မစ်ရှင်ကို အတည်ပြုခဲ့ပြီး ၂၀၂၆ မှာ ယာဉ်ကို တပ်ဆင်စမ်းသပ်နေပါတယ်။\n\nFalcon Heavy ဒုံးပျံနဲ့ လွှတ်တင်ပြီး ခြောက်နှစ်ကြာ ခရီးအပြီး ၂၀၃၄ နှောင်းပိုင်းမှာ Shangri-La သဲခုံဒေသမှာ ဆင်းသက်မှာ ဖြစ်ပါတယ်။ နောက်ပိုင်းမှာ Selk မီးတောင်ပေါက်ခွက်ဆီ ပျံသွားဖို့ စီစဉ်ထားပါတယ်။ ဒါဟာ အစီအစဉ်ဖြစ်ပြီး ရက်စွဲတွေ ပြောင်းလဲနိုင်ပါတယ်။',
      'Dragonfly was selected in 2019 as a NASA New Frontiers mission. Cost and schedule growth moved launch from 2026 to July 2028. The mission was confirmed in April 2024, and in 2026 the craft is being assembled and tested.\n\nIt will launch on a Falcon Heavy and, after a six-year cruise, land in the Shangri-La dune fields in late 2034, later flying toward Selk crater. These are plans and dates may change.',
    ),
    timeline: [
      { date: '2019-06-27', title: t('မစ်ရှင် ရွေးချယ်', 'Mission selected'), body: t('NASA က Dragonfly ကို ရွေးချယ်ပါတယ်။', 'NASA selects Dragonfly.') },
      { date: '2024-04-16', title: t('မစ်ရှင် အတည်ပြု', 'Mission confirmed'), body: t('လွှတ်တင်ရက် ၂၀၂၈ ဇူလိုင် သတ်မှတ်ပါတယ်။', 'Confirmed with July 2028 launch.') },
      { date: '2026-03-01', title: t('တပ်ဆင်မှု စတင်', 'Assembly begins'), body: t('Johns Hopkins APL မှာ တပ်ဆင်စမ်းသပ်မှု စတင်ပါတယ်။', 'Assembly and testing begin at Johns Hopkins APL.') },
      { date: '2028-07-05', title: t('လွှတ်တင် (အစီအစဉ်)', 'Launch (planned)'), body: t('Falcon Heavy နဲ့ လွှတ်တင်မှာ ဖြစ်ပါတယ်။', 'Planned Falcon Heavy launch.') },
      { date: '2034-12-01', title: t('Titan ဆင်းသက် (အစီအစဉ်)', 'Titan landing (planned)'), body: t('Shangri-La ဒေသမှာ ဆင်းသက်မှာ ဖြစ်ပါတယ်။', 'Planned landing in Shangri-La.') },
    ],
    instruments: [
      { name: t('DraMS နမူနာခွဲခြမ်းကိရိယာ', 'DraMS mass spectrometer'), body: t('မျက်နှာပြင် နမူနာတွေရဲ့ ဓာတုဖွဲ့စည်းပုံကို လေ့လာပါတယ်။', 'Analyses surface sample chemistry.') },
      { name: t('DraGNS ဂမ်မာနဲ့ နျူထရွန်ကိရိယာ', 'DraGNS gamma-ray/neutron spectrometer'), body: t('မြေပြင်အောက် ဖွဲ့စည်းပုံကို တိုင်းတာပါတယ်။', 'Measures subsurface composition.') },
      { name: t('DragonCam ကင်မရာများ', 'DragonCam cameras'), body: t('ရှုခင်းနဲ့ ဆင်းသက်ရာနေရာ ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Images terrain and landing sites.') },
      { name: t('DraMET ရာသီဥတုကိရိယာ', 'DraMET meteorology package'), body: t('လေထုအခြေအနေတွေ တိုင်းတာပါတယ်။', 'Measures atmospheric conditions.') },
    ],
    discoveries: [
      t('Titan ရဲ့ အော်ဂဲနစ်ဓာတုဗေဒကို နေရာအမျိုးမျိုးမှာ လေ့လာမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Will study Titan organic chemistry at many sites.'),
      t('သက်ရှိ ဖြစ်ပေါ်မှုအတွက် အခြေအနေတွေ ရှိ/မရှိ စစ်ဆေးမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Will test whether conditions for life exist.'),
      t('Selk ပေါက်ခွက်မှာ ရေနဲ့ အော်ဂဲနစ် ရောနှောခဲ့တဲ့ သက်သေတွေ ရှာမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Will search Selk crater for past water-organic mixing.'),
    ],
    facts: [
      t('နျူကလီးယား ဘက်ထရီ (MMRTG) နဲ့ စွမ်းအင် ရယူမှာ ဖြစ်ပါတယ်။', 'Powered by a nuclear battery (MMRTG).'),
      t('တစ်ကြိမ်ပျံရင် ကီလိုမီတာ ဒါဇင်များစွာ သွားနိုင်ပါတယ်။', 'Each flight can cover tens of kilometres.'),
      t('Titan မှာ ပျံသန်းရတာ ကမ္ဘာထက် အများကြီး လွယ်ပါတယ်။', 'Flying on Titan is far easier than on Earth.'),
    ],
    wiki: 'Dragonfly_(Titan_space_probe)',
    sources: [{ label: 'NASA — Dragonfly', url: 'https://www.nasa.gov/dragonfly/' }],
  }),
  craft({
    id: 'uranus-orbiter-probe',
    name: t('Uranus Orbiter and Probe (အဆိုပြု မစ်ရှင်)', 'Uranus Orbiter and Probe (concept)'),
    agency: NASA,
    launchDate: '',
    status: 'concept',
    statusDetail: t('အဆိုပြုအဆင့်သာ — ၂၀၂၆ ဒီဇင်ဘာအထိ အတည်ပြုထားခြင်း မရှိသေး၊ လွှတ်တင်ရက် မသတ်မှတ်ရသေး', 'Concept only — not approved as of Dec 2026, no launch date set'),
    bodies: ['uranus'],
    overview: t(
      'Uranus Orbiter and Probe ဟာ ယူရေးနပ်စ်ကို ပတ်ပြီး လေထုထဲ စူးစမ်းယာဉ်ငယ် လွှတ်ချမယ့် အဆိုပြု မစ်ရှင် ဖြစ်ပါတယ်။ ၂၀၂၂ ခုနှစ် အမေရိကန် ဆယ်နှစ်စီမံကိန်းက အဦးစားပေး အကြီးဆုံး မစ်ရှင်အဖြစ် အကြံပြုခဲ့ပါတယ်။\n\nဒါပေမဲ့ အကြံပြုချက်ဟာ အတည်ပြုချက် မဟုတ်ပါဘူး။ ၂၀၂၆ ဒီဇင်ဘာအထိ တရားဝင် စတင်ခွင့်၊ ဘတ်ဂျက်အပြည့်အစုံနဲ့ လွှတ်တင်ရက် မရှိသေးပါဘူး။ ဒီနေရာဟာ အနာဂတ် မစ်ရှင်အတွက် နေရာလွတ် (slot) အဖြစ် ထားရှိတာ ဖြစ်ပါတယ်။',
      'The Uranus Orbiter and Probe is a proposed mission to orbit Uranus and drop a probe into its atmosphere. The 2022 US decadal survey recommended it as the top flagship priority.\n\nA recommendation is not approval. As of December 2026 there is no formal start, full budget or launch date. This entry is a slot for a future mission.',
    ),
    history: t(
      'ယူရေးနပ်စ်ဆီ Voyager 2 တစ်ကြိမ်သာ ရောက်ဖူးပြီး ၁၉၈၆ ကတည်းက ဖြစ်ပါတယ်။ သိပ္ပံပညာရှင်တွေက ရေခဲဧရာမတွေကို နားလည်ဖို့ ပတ်လမ်းယာဉ် လိုအပ်ကြောင်း ကြာမြင့်စွာ တောင်းဆိုခဲ့ကြပါတယ်။ ၂၀၂၂ ဆယ်နှစ်စီမံကိန်းက ဒီမစ်ရှင်ကို ပထမဦးစားပေး သတ်မှတ်ခဲ့ပါတယ်။\n\nမူလအစီအစဉ်မှာ ၂၀၃၁–၂၀၃၂ မှာ လွှတ်တင်ပြီး ကြာသပတေးဂြိုဟ် ဆွဲငင်အားအကူအညီနဲ့ ၁၃ နှစ်ကြာ သွားဖို့ ဖြစ်ခဲ့ပေမဲ့ ပလူတိုနီယမ် ထုတ်လုပ်မှုနဲ့ ဘတ်ဂျက်ကြောင့် ၂၀၃၀ ပြည့်လွန်နှစ် နှောင်းပိုင်းမှာ လွှတ်တင်ရတာ ပိုဖြစ်နိုင်ပါတယ်။ ရောက်ရှိချိန်က ၂၀၄၀ ပြည့်လွန်နှစ်တွေမှာ ဖြစ်နိုင်ပါတယ်။ ဒါတွေအားလုံးက မသေချာသေးပါဘူး။',
      'Uranus has been visited only once, by Voyager 2 in 1986. Scientists have long argued that understanding ice giants needs an orbiter. The 2022 decadal survey ranked this mission first.\n\nThe original concept launched in 2031–2032 with a Jupiter gravity assist and a 13-year cruise, but plutonium production and budgets make a late-2030s launch more likely, arriving in the 2040s. All of this remains uncertain.',
    ),
    timeline: [
      { date: '1986-01-24', title: t('Voyager ၂ ဖြတ်ပျံ', 'Voyager 2 flyby'), body: t('ယူရေးနပ်စ်ဆီ တစ်ခုတည်းသော လာရောက်မှု ဖြစ်ပါတယ်။', 'The only visit to Uranus so far.') },
      { date: '2022-04-19', title: t('ဆယ်နှစ်စီမံကိန်း အကြံပြု', 'Decadal recommendation'), body: t('အဦးစားပေး အကြီးဆုံး မစ်ရှင်အဖြစ် အကြံပြုပါတယ်။', 'Recommended as top flagship priority.') },
      { date: '2026-12-01', title: t('အတည်မပြုရသေး', 'Not yet approved'), body: t('လွှတ်တင်ရက် မသတ်မှတ်ရသေးပါဘူး။', 'No launch date set.') },
    ],
    instruments: [
      { name: t('ကင်မရာနဲ့ အနီအောက်ကိရိယာများ (အဆိုပြု)', 'Cameras and spectrometers (proposed)'), body: t('ဂြိုဟ်၊ လက်စွပ်နဲ့ လတွေကို လေ့လာမှာ ဖြစ်ပါတယ်။', 'Would study the planet, rings and moons.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ (အဆိုပြု)', 'Magnetometer (proposed)'), body: t('ထူးဆန်းတဲ့ သံလိုက်စက်ကွင်းကို လေ့လာမှာ ဖြစ်ပါတယ်။', 'Would study the strange magnetic field.') },
      { name: t('လေထုစူးစမ်းယာဉ် (အဆိုပြု)', 'Atmospheric probe (proposed)'), body: t('လေထုထဲ ဆင်းပြီး ဖွဲ့စည်းပုံ တိုင်းတာမှာ ဖြစ်ပါတယ်။', 'Would measure atmospheric composition during descent.') },
    ],
    discoveries: [
      t('ရေခဲဧရာမ ဖြစ်ပေါ်လာပုံကို နားလည်စေမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Would reveal how ice giants form.'),
      t('Miranda နဲ့ အခြားလတွေမှာ သမုဒ္ဒရာ ရှိ/မရှိ စစ်ဆေးမှာ ဖြစ်ပါတယ်။ (အနာဂတ်)', 'Would test for oceans in Miranda and other moons.'),
    ],
    facts: [
      t('နျူကလီးယား ဘက်ထရီတွေ လိုအပ်မှာ ဖြစ်ပါတယ် — နေရောင်က အလွန်အားနည်းလို့ပါ။', 'It would need nuclear batteries; sunlight is too faint.'),
      t('ခရီးစဉ်က ၁၃ နှစ်ခန့် ကြာနိုင်ပါတယ်။', 'The cruise could take about 13 years.'),
      t('ဒါဟာ အဆိုပြုချက်သာ ဖြစ်ပြီး တည်ဆောက်နေဆဲ မဟုတ်ပါဘူး။', 'This is a proposal, not a craft being built.'),
    ],
    wiki: 'Uranus_Orbiter_and_Probe',
    sources: [{ label: 'National Academies — Decadal Survey', url: 'https://www.nationalacademies.org/our-work/planetary-science-and-astrobiology-decadal-survey-2023-2032' }],
  }),
  craft({
    id: 'solar-orbiter',
    name: t('Solar Orbiter (ဆိုလာ အော်ဘစ်တာ)', 'Solar Orbiter'),
    agency: t('ESA (ဥရောပ) နှင့် NASA', 'ESA (Europe) with NASA'),
    launchDate: '2020-02-10',
    status: 'active',
    statusDetail: t('အလုပ်လုပ်နေဆဲ — ဝင်ရိုးစွန်းမြင်ကွင်း ရဖို့ ပတ်လမ်း စောင်းနေသည်', 'Operating — tilting its orbit to view the poles'),
    bodies: ['sun'],
    overview: t(
      'Solar Orbiter ဟာ နေရဲ့ ဝင်ရိုးစွန်းတွေကို ပထမဆုံး အနီးကပ် ဓာတ်ပုံရိုက်ဖို့ ဒီဇိုင်းထုတ်ထားတဲ့ ဥရောပယာဉ် ဖြစ်ပါတယ်။ သောကြာဂြိုဟ်ကို အကြိမ်ကြိမ် ဖြတ်ပျံပြီး ပတ်လမ်းကို တဖြည်းဖြည်း စောင်းသွားစေပါတယ်။\n\n၂၀၂၅ ခုနှစ်မှာ နေရဲ့ တောင်ဝင်ရိုးစွန်းကို ပထမဆုံး ဓာတ်ပုံတွေ ရရှိခဲ့ပါတယ်။ နေအနီးဆုံး အကွာအဝေးက မာကျူရီဂြိုဟ်ပတ်လမ်းအတွင်းမှာ ရှိပြီး အပူကာအမိုးနဲ့ ကာကွယ်ထားပါတယ်။',
      'Solar Orbiter is the European spacecraft designed to take the first close-up images of the poles of the Sun. Repeated Venus flybys gradually tilt its orbit.\n\nIn 2025 it returned the first images of the south pole of the Sun. Its closest approach is inside the orbit of Mercury, protected by a heat shield.',
    ),
    history: t(
      'Solar Orbiter ကို ၂၀၂၀ ဖေဖော်ဝါရီ ၁၀ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ကမ္ဘာနဲ့ သောကြာဂြိုဟ် ဖြတ်ပျံမှုတွေနဲ့ ပတ်လမ်းကို ပြင်ဆင်ပြီး ၂၀၂၂ မှာ သိပ္ပံလေ့လာမှု အပြည့်အဝ စတင်ခဲ့ပါတယ်။ နေရဲ့ အနီးဆုံး ဓာတ်ပုံတွေ၊ ကိုရိုနာ အသေးစိတ်တွေနဲ့ နေလေ တိုင်းတာမှုတွေ ရရှိခဲ့ပါတယ်။\n\n၂၀၂၅ မတ်လမှာ ပတ်လမ်းစောင်းမှုကြောင့် တောင်ဝင်ရိုးစွန်းကို မြင်နိုင်ခဲ့ပြီး ဓာတ်ပုံတွေကို ၂၀၂၅ ဇွန်လမှာ ထုတ်ပြန်ခဲ့ပါတယ်။ ၂၀၂၆ ဒီဇင်ဘာ ၂၄ ရက်မှာ သောကြာဂြိုဟ်ကို ထပ်ဖြတ်ပျံပြီး ပတ်လမ်းကို ပိုစောင်းစေဖို့ စီစဉ်ထားပါတယ်။',
      'Solar Orbiter launched on 10 February 2020. Earth and Venus flybys shaped its orbit, and full science began in 2022, returning the closest images of the Sun, coronal detail and solar wind measurements.\n\nIn March 2025 its tilted orbit revealed the south pole, with images released in June 2025. A further Venus flyby on 24 December 2026 was planned to tilt the orbit more.',
    ),
    timeline: [
      { date: '2020-02-10', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas V.') },
      { date: '2022-03-26', title: t('နေအနီးဆုံး ဖြတ်ပျံ', 'First close perihelion'), body: t('မာကျူရီပတ်လမ်းအတွင်းကနေ ဓာတ်ပုံရိုက်ပါတယ်။', 'Images from inside Mercury orbit.') },
      { date: '2025-03-01', title: t('တောင်ဝင်ရိုးစွန်း မြင်ကွင်း', 'South pole view'), body: t('နေဝင်ရိုးစွန်းကို ပထမဆုံး ဓာတ်ပုံရိုက်ပါတယ်။', 'First images of a solar pole.') },
      { date: '2026-12-24', title: t('သောကြာဂြိုဟ် ဖြတ်ပျံ', 'Venus flyby'), body: t('ပတ်လမ်းကို ပိုစောင်းစေဖို့ ဖြတ်ပျံပါတယ်။', 'Flyby to tilt the orbit further.') },
    ],
    instruments: [
      { name: t('PHI သံလိုက်မြေပုံကိရိယာ', 'PHI magnetograph'), body: t('မျက်နှာပြင် သံလိုက်စက်ကွင်းကို မြေပုံဆွဲပါတယ်။', 'Maps the surface magnetic field.') },
      { name: t('EUI အလွန်ခရမ်းလွန်ကင်မရာ', 'EUI extreme-ultraviolet imager'), body: t('ကိုရိုနာအသေးစိတ်ကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Images coronal detail.') },
      { name: t('Metis ကိုရိုနာဂရပ်', 'Metis coronagraph'), body: t('ကိုရိုနာကို စောင့်ကြည့်ပါတယ်။', 'Observes the corona.') },
      { name: t('SWA နေလေခွဲခြမ်းကိရိယာ', 'SWA solar wind analyser'), body: t('နေလေ အမှုန်တွေကို တိုင်းတာပါတယ်။', 'Measures solar wind particles.') },
      { name: t('MAG သံလိုက်တိုင်းကိရိယာ', 'MAG magnetometer'), body: t('ပတ်ဝန်းကျင် သံလိုက်စက်ကွင်းကို တိုင်းတာပါတယ်။', 'Measures the ambient magnetic field.') },
    ],
    discoveries: [
      t('နေဝင်ရိုးစွန်းရဲ့ ပထမဆုံး ဓာတ်ပုံတွေ ရရှိခဲ့ပါတယ်။', 'Returned the first images of a solar pole.'),
      t('ကိုရိုနာထဲမှာ သေးငယ်တဲ့ မီးတောက်ငယ်တွေ (campfire) တွေ့ခဲ့ပါတယ်။', 'Found tiny campfire flares in the corona.'),
      t('နေလေ အရင်းအမြစ်ဒေသတွေကို ပိုနားလည်စေခဲ့ပါတယ်။', 'Improved understanding of solar wind sources.'),
    ],
    facts: [
      t('အပူကာအမိုးက ၅၀၀ °C ကျော် အပူကို ခံနိုင်ပါတယ်။', 'Its heat shield withstands over 500 °C.'),
      t('Parker Solar Probe နဲ့ အတူ နေကို လေ့လာနေပါတယ်။', 'It studies the Sun alongside Parker Solar Probe.'),
      t('ပတ်လမ်းစောင်းမှုက ၃၃ ဒီဂရီအထိ ရောက်မှာ ဖြစ်ပါတယ်။', 'Its orbit will tilt up to 33 degrees.'),
    ],
    wiki: 'Solar_Orbiter',
    sources: [{ label: 'ESA — Solar Orbiter', url: 'https://www.esa.int/Science_Exploration/Space_Science/Solar_Orbiter' }],
  }),
  craft({
    id: 'soho',
    name: t('SOHO (ဆိုဟို)', 'SOHO (Solar and Heliospheric Observatory)'),
    agency: t('ESA (ဥရောပ) နှင့် NASA', 'ESA (Europe) with NASA'),
    launchDate: '1995-12-02',
    status: 'active',
    statusDetail: t('အလုပ်လုပ်နေဆဲ — ၂၀၂၅ ဒီဇင်ဘာမှာ နှစ် ၃၀ ပြည့်ခဲ့သည်', 'Operating — marked 30 years in December 2025'),
    bodies: ['sun'],
    overview: t(
      'SOHO ဟာ ကမ္ဘာနဲ့ နေကြား L1 အမှတ်ကနေ နေကို မပြတ် စောင့်ကြည့်နေတဲ့ ယာဉ် ဖြစ်ပါတယ်။ ၁၉၉၅ ကတည်းက အလုပ်လုပ်နေပြီး နေမုန်တိုင်း သတိပေးချက်တွေအတွက် အဓိက အရင်းအမြစ် ဖြစ်ပါတယ်။\n\nသူ့ရဲ့ LASCO ကိရိယာက ကြယ်တံခွန် ၅,၀၀၀ ကျော်ကို ရှာဖွေတွေ့ရှိခဲ့ပြီး သမိုင်းမှာ ကြယ်တံခွန် အများဆုံး ရှာတွေ့တဲ့ ကိရိယာ ဖြစ်ပါတယ်။',
      'SOHO watches the Sun without interruption from the L1 point between Earth and the Sun. Operating since 1995, it is a main source of space-weather warnings.\n\nIts LASCO instrument has discovered more than 5,000 comets, more than any other instrument in history.',
    ),
    history: t(
      'SOHO ကို ၁၉၉၅ ဒီဇင်ဘာ ၂ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၁၉၉၆ မှာ L1 အမှတ်ဆီ ရောက်ရှိခဲ့ပါတယ်။ ၁၉၉၈ မှာ ဆက်သွယ်မှု ပြတ်တောက်ပြီး ပျောက်ဆုံးသွားခဲ့ပေမဲ့ လအနည်းငယ်အကြာမှာ ပြန်ရှာတွေ့ပြီး ပြန်လည်အသက်သွင်းနိုင်ခဲ့ပါတယ် — အာကာသသမိုင်းမှာ အံ့ဩစရာ ကယ်ဆယ်မှုတစ်ခု ဖြစ်ပါတယ်။\n\nနှစ်ပေါင်း ၃၀ ကြာ နေရဲ့ အတွင်းပိုင်း၊ ကိုရိုနာနဲ့ နေလေကို လေ့လာခဲ့ပြီး နေမုန်တိုင်းတွေကို နာရီပေါင်းများစွာ ကြိုတင် သတိပေးနိုင်ပါတယ်။ ၂၀၂၆ ဒီဇင်ဘာအထိ အလုပ်လုပ်နေဆဲ ဖြစ်ပါတယ်။',
      'SOHO launched on 2 December 1995 and reached L1 in 1996. In 1998 contact was lost and the craft was given up, but months later it was found and revived — a remarkable rescue in space history.\n\nFor 30 years it has studied the solar interior, corona and wind, giving hours of warning of solar storms. It was still operating in December 2026.',
    ),
    timeline: [
      { date: '1995-12-02', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas II.') },
      { date: '1996-02-14', title: t('L1 ရောက်ရှိ', 'Arrives at L1'), body: t('နေကို မပြတ် စောင့်ကြည့်မှု စတင်ပါတယ်။', 'Begins continuous Sun watching.') },
      { date: '1998-06-24', title: t('ဆက်သွယ်မှု ပြတ်တောက်', 'Contact lost'), body: t('ယာဉ် ပျောက်ဆုံးသွားပါတယ်။', 'The spacecraft is lost.') },
      { date: '1998-09-16', title: t('ပြန်လည် အသက်သွင်း', 'Recovered'), body: t('ပြန်ရှာတွေ့ပြီး အလုပ်ပြန်လုပ်နိုင်ပါတယ်။', 'Found and brought back to life.') },
      { date: '2025-12-02', title: t('နှစ် ၃၀ ပြည့်', '30 years'), body: t('နှစ်ပေါင်း ၃၀ ကြာ လည်ပတ်မှု ပြည့်ပါတယ်။', 'Marks 30 years of operations.') },
    ],
    instruments: [
      { name: t('LASCO ကိုရိုနာဂရပ်', 'LASCO coronagraph'), body: t('ကိုရိုနာနဲ့ ကြယ်တံခွန်တွေကို စောင့်ကြည့်ပါတယ်။', 'Watches the corona and comets.') },
      { name: t('MDI တုန်ခါမှုတိုင်းကိရိယာ', 'MDI helioseismology instrument'), body: t('နေရဲ့ အတွင်းပိုင်းကို တုန်ခါမှုတွေကနေ လေ့လာပါတယ်။', 'Probes the solar interior through oscillations.') },
      { name: t('EIT အလွန်ခရမ်းလွန်ကင်မရာ', 'EIT ultraviolet imager'), body: t('ကိုရိုနာလှုပ်ရှားမှုတွေကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Images coronal activity.') },
      { name: t('CELIAS နေလေကိရိယာ', 'CELIAS solar wind instrument'), body: t('နေလေ ဖွဲ့စည်းပုံကို တိုင်းတာပါတယ်။', 'Measures solar wind composition.') },
    ],
    discoveries: [
      t('ကြယ်တံခွန် ၅,၀၀၀ ကျော် ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။', 'Discovered more than 5,000 comets.'),
      t('နေရဲ့ အတွင်းပိုင်း လည်ပတ်မှုကို မြေပုံဆွဲခဲ့ပါတယ်။', 'Mapped the internal rotation of the Sun.'),
      t('ကိုရိုနာထုထည် လွင့်ထွက်မှုတွေကို ပုံမှန် စောင့်ကြည့်ပေးပါတယ်။', 'Routinely tracks coronal mass ejections.'),
    ],
    facts: [
      t('၁၉၉၈ မှာ ပျောက်ဆုံးပြီး ပြန်ရှာတွေ့ခဲ့ပါတယ်။', 'It was lost in 1998 and recovered.'),
      t('L1 အမှတ်က ကမ္ဘာကနေ ၁.၅ သန်း ကီလိုမီတာ ဝေးပါတယ်။', 'L1 is 1.5 million km from Earth.'),
      t('ဒီဇိုင်းသက်တမ်း ၂ နှစ်သာ ဖြစ်ခဲ့ပါတယ်။', 'It was designed for only two years.'),
    ],
    wiki: 'Solar_and_Heliospheric_Observatory',
    sources: [{ label: 'NASA — SOHO', url: 'https://science.nasa.gov/mission/soho/' }],
  }),
  craft({
    id: 'ulysses',
    name: t('Ulysses (ယူလစ်ဆီး)', 'Ulysses'),
    agency: t('ESA (ဥရောပ) နှင့် NASA', 'ESA (Europe) with NASA'),
    launchDate: '1990-10-06',
    status: 'completed',
    statusDetail: t('မစ်ရှင် ၂၀၀၉ ဇွန် ၃၀ တွင် ပြီးဆုံးခဲ့သည်', 'Mission ended 30 June 2009'),
    bodies: ['sun'],
    overview: t(
      'Ulysses ဟာ နေရဲ့ ဝင်ရိုးစွန်းတွေအပေါ်ကနေ ပျံသန်းခဲ့တဲ့ ပထမဆုံး ယာဉ် ဖြစ်ပါတယ်။ ကြာသပတေးဂြိုဟ်ရဲ့ ဆွဲငင်အားကို သုံးပြီး ဂြိုဟ်တွေရဲ့ အပြားကနေ ထွက်ကာ ဝင်ရိုးစွန်းပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။\n\nကင်မရာ မပါပေမဲ့ နေလေ၊ သံလိုက်စက်ကွင်းနဲ့ အမှုန်တွေကို တိုင်းတာပြီး နေပတ်ဝန်းကျင် သုံးဖက်မြင်ပုံကို ပထမဆုံး ပေးခဲ့ပါတယ်။',
      'Ulysses was the first spacecraft to fly over the poles of the Sun. Using the gravity of Jupiter, it left the plane of the planets and entered a polar orbit.\n\nIt carried no camera, but measured the solar wind, magnetic field and particles, giving the first three-dimensional picture of the Sun environment.',
    ),
    history: t(
      'Ulysses ကို ၁၉၉၀ အောက်တိုဘာ ၆ ရက်မှာ Space Shuttle Discovery ကနေ လွှတ်တင်ခဲ့ပါတယ်။ ၁၉၉၂ ဖေဖော်ဝါရီမှာ ကြာသပတေးဂြိုဟ်ကို ဖြတ်ပျံပြီး လမ်းကြောင်း ပြောင်းခဲ့ပါတယ်။ ၁၉၉၄–၁၉၉၅ မှာ တောင်နဲ့ မြောက် ဝင်ရိုးစွန်းတွေအပေါ်က ပထမဆုံး ဖြတ်ပျံခဲ့ပါတယ်။\n\nနောက်ထပ် ဝင်ရိုးစွန်း ဖြတ်ပျံမှုတွေကို ၂၀၀၀–၂၀၀၁ နဲ့ ၂၀၀၇–၂၀၀၈ မှာ လုပ်ဆောင်ခဲ့ပါတယ်။ နေလေက ဝင်ရိုးစွန်းတွေမှာ ပိုမြန်ကြောင်း၊ သံလိုက်စက်ကွင်းက မျှော်လင့်ထားတာထက် ရှုပ်ထွေးကြောင်း တွေ့ရှိခဲ့ပါတယ်။ ၂၀၀၉ မှာ စွမ်းအင် မလုံလောက်တော့လို့ မစ်ရှင် ပြီးဆုံးခဲ့ပါတယ်။',
      'Ulysses was launched from Space Shuttle Discovery on 6 October 1990. A Jupiter flyby in February 1992 bent its path out of the ecliptic. In 1994–1995 it passed over the south and north poles for the first time.\n\nFurther polar passes followed in 2000–2001 and 2007–2008. It found faster wind over the poles and a more complex magnetic field than expected. The mission ended in 2009 as power faded.',
    ),
    timeline: [
      { date: '1990-10-06', title: t('လွှတ်တင်', 'Launch'), body: t('Space Shuttle Discovery ကနေ လွှတ်တင်ပါတယ်။', 'Deployed from Space Shuttle Discovery.') },
      { date: '1992-02-08', title: t('ကြာသပတေးဂြိုဟ် ဖြတ်ပျံ', 'Jupiter flyby'), body: t('ဝင်ရိုးစွန်းပတ်လမ်းဆီ လမ်းကြောင်း ပြောင်းပါတယ်။', 'Gravity assist into polar orbit.') },
      { date: '1994-09-13', title: t('တောင်ဝင်ရိုးစွန်း ဖြတ်ပျံ', 'South pole pass'), body: t('နေဝင်ရိုးစွန်းအပေါ် ပထမဆုံး ဖြတ်ပျံပါတယ်။', 'First pass over a solar pole.') },
      { date: '2009-06-30', title: t('မစ်ရှင် ပြီးဆုံး', 'Mission end'), body: t('စွမ်းအင် ကုန်ခမ်းလာလို့ ရပ်ဆိုင်းပါတယ်။', 'Operations end as power fades.') },
    ],
    instruments: [
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('နေပတ်ဝန်းကျင် သံလိုက်စက်ကွင်းကို တိုင်းတာပါတယ်။', 'Measured the heliospheric magnetic field.') },
      { name: t('နေလေခွဲခြမ်းကိရိယာ', 'Solar wind plasma instrument'), body: t('နေလေ အမြန်နှုန်းနဲ့ ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured wind speed and composition.') },
      { name: t('အမှုန်ဖမ်းကိရိယာများ', 'Particle detectors'), body: t('စွမ်းအင်မြင့် အမှုန်တွေနဲ့ ဖုန်မှုန်တွေ လေ့လာပါတယ်။', 'Studied energetic particles and dust.') },
    ],
    discoveries: [
      t('ဝင်ရိုးစွန်းတွေမှာ နေလေ ပိုမြန်ကြောင်း တွေ့ခဲ့ပါတယ်။', 'Found faster solar wind over the poles.'),
      t('နေရဲ့ သံလိုက်စက်ကွင်း ပြောင်းပြန်လှန်မှုကို စောင့်ကြည့်ခဲ့ပါတယ်။', 'Watched the solar magnetic field reverse.') ,
      t('ကြယ်တွေကြားက ဖုန်မှုန်တွေ နေအဖွဲ့အစည်းထဲ ဝင်လာတာကို တိုင်းတာခဲ့ပါတယ်။', 'Measured interstellar dust flowing through the Solar System.') ,
    ],
    facts: [
      t('ကင်မရာ မပါတဲ့ ယာဉ် ဖြစ်ပါတယ်။', 'It carried no camera.'),
      t('နှစ် ၁၈ နှစ်ကျော် အလုပ်လုပ်ခဲ့ပါတယ်။', 'It worked for more than 18 years.'),
      t('နာမည်က ဂရိဒဏ္ဍာရီက Ulysses ကို အစွဲပြုထားပါတယ်။', 'Named after Ulysses of Greek legend.'),
    ],
    wiki: 'Ulysses_(spacecraft)',
    sources: [{ label: 'ESA — Ulysses', url: 'https://www.esa.int/Science_Exploration/Space_Science/Ulysses' }],
  }),
  craft({
    id: 'genesis',
    name: t('Genesis (ဂျနက်ဆစ်)', 'Genesis'),
    agency: NASA,
    launchDate: '2001-08-08',
    status: 'completed',
    statusDetail: t('နမူနာများ ၂၀၀၄ စက်တင်ဘာ ၈ တွင် ပြန်ရောက်ခဲ့သည် (ပျက်ကျသော်လည်း နမူနာအများစု ကယ်ဆယ်နိုင်ခဲ့)', 'Samples returned 8 September 2004 (crashed, but most samples salvaged)'),
    bodies: ['sun'],
    overview: t(
      'Genesis ဟာ နေလေအမှုန်တွေကို စုဆောင်းပြီး ကမ္ဘာကို ပြန်သယ်လာတဲ့ မစ်ရှင် ဖြစ်ပါတယ်။ နေရဲ့ ဖွဲ့စည်းပုံကို တိုင်းတာခြင်းဖြင့် နေအဖွဲ့အစည်း ဖြစ်ပေါ်လာပုံကို နားလည်ဖို့ ရည်ရွယ်ခဲ့ပါတယ်။\n\nပြန်လာစဉ်မှာ လေထီး မပွင့်လို့ သဲကန္တာရထဲ ပျက်ကျခဲ့ပေမဲ့ နမူနာအများစုကို ကယ်ဆယ်နိုင်ခဲ့ပြီး သိပ္ပံရလဒ်တွေ ရရှိခဲ့ပါတယ်။',
      'Genesis collected particles of the solar wind and brought them back to Earth, aiming to measure the composition of the Sun and so understand how the Solar System formed.\n\nOn return its parachute failed and it crashed in the desert, but most samples were salvaged and the science succeeded.',
    ),
    history: t(
      'Genesis ကို ၂၀၀၁ ဩဂုတ် ၈ ရက်မှာ လွှတ်တင်ခဲ့ပြီး L1 အမှတ်မှာ နှစ်နှစ်ကျော် နေလေအမှုန်တွေကို သန့်ရှင်းတဲ့ ပြားတွေပေါ် စုဆောင်းခဲ့ပါတယ်။ အမှုန်ပမာဏက သဲစေ့အနည်းငယ်စာသာ ရှိပေမဲ့ အလွန်တိကျစွာ တိုင်းတာနိုင်ပါတယ်။\n\n၂၀၀၄ စက်တင်ဘာ ၈ ရက်မှာ ပြန်ဝင်လာစဉ် လေထီး မပွင့်လို့ Utah သဲကန္တာရထဲ ပျက်ကျခဲ့ပါတယ်။ နမူနာပြားတွေ ကွဲအက်သွားပေမဲ့ ပညာရှင်တွေက အပိုင်းအစတွေကနေ တိုင်းတာမှုတွေ လုပ်နိုင်ခဲ့ပါတယ်။ အောက်ဆီဂျင် အိုင်ဆိုတုပ် အချိုးက ကမ္ဘာနဲ့ နေကြား ကွာခြားကြောင်း တွေ့ရှိခဲ့ပါတယ်။',
      'Genesis launched on 8 August 2001 and spent over two years at L1 collecting solar wind particles on ultra-clean wafers. The total amount was only a few grains of sand, but measurable with great precision.\n\nOn 8 September 2004 the parachute failed during return and the capsule crashed in the Utah desert. The wafers shattered, yet scientists recovered measurements from the fragments, finding oxygen isotope ratios different between Earth and the Sun.',
    ),
    timeline: [
      { date: '2001-08-08', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Delta II.') },
      { date: '2001-12-03', title: t('နမူနာစုဆောင်း စတင်', 'Collection begins'), body: t('L1 မှာ နေလေအမှုန်တွေ စုဆောင်းပါတယ်။', 'Begins collecting solar wind at L1.') },
      { date: '2004-09-08', title: t('ပြန်ရောက် / ပျက်ကျ', 'Return and crash'), body: t('လေထီး မပွင့်လို့ သဲကန္တာရထဲ ပျက်ကျပါတယ်။', 'Parachute fails; capsule crashes in Utah.') },
    ],
    instruments: [
      { name: t('နမူနာစုဆောင်း ပြားများ', 'Collector wafers'), body: t('နေလေအမှုန်တွေကို ဖမ်းယူစုဆောင်းပါတယ်။', 'Captured solar wind particles.') },
      { name: t('အိုင်းယွန်း စောင့်ကြည့်ကိရိယာများ', 'Ion monitors'), body: t('နေလေ အခြေအနေတွေကို တိုင်းတာပါတယ်။', 'Measured solar wind conditions.') },
    ],
    discoveries: [
      t('နေရဲ့ အောက်ဆီဂျင် အိုင်ဆိုတုပ် အချိုးက ကမ္ဘာနဲ့ ကွာခြားကြောင်း တွေ့ခဲ့ပါတယ်။', 'Found solar oxygen isotope ratios differ from Earth.'),
      t('နေရဲ့ နိုက်ထရိုဂျင် ဖွဲ့စည်းပုံကို တိုင်းတာခဲ့ပါတယ်။', 'Measured the nitrogen composition of the Sun.'),
      t('နေအဖွဲ့အစည်း ဖြစ်ပေါ်လာပုံ မော်ဒယ်တွေကို ပြင်ဆင်စေခဲ့ပါတယ်။', 'Forced revisions to Solar System formation models.'),
    ],
    facts: [
      t('ရဟတ်ယာဉ်နဲ့ လေထဲက ဖမ်းယူဖို့ စီစဉ်ခဲ့ပေမဲ့ လေထီး မပွင့်ခဲ့ပါဘူး။', 'A helicopter was to catch it mid-air, but the parachute never opened.'),
      t('နမူနာပမာဏက သဲစေ့အနည်းငယ်စာသာ ရှိပါတယ်။', 'The sample was only a few grains of sand.'),
      t('ပျက်ကျခဲ့ပေမဲ့ သိပ္ပံရည်မှန်းချက်အများစု အောင်မြင်ခဲ့ပါတယ်။', 'Despite the crash, most science goals were met.'),
    ],
    wiki: 'Genesis_(spacecraft)',
    sources: [{ label: 'NASA — Genesis', url: 'https://science.nasa.gov/mission/genesis/' }],
  }),
  craft({
    id: 'stereo',
    name: t('STEREO (စတီရီယို)', 'STEREO'),
    agency: NASA,
    launchDate: '2006-10-26',
    status: 'active',
    statusDetail: t('STEREO-A အလုပ်လုပ်နေဆဲ (၂၀၂၆ ဒီဇင်ဘာ) — STEREO-B ၂၀၁၄ ကတည်းက ဆက်သွယ်မှု ပြတ်တောက်', 'STEREO-A operating (Dec 2026) — STEREO-B lost since 2014'),
    bodies: ['sun'],
    overview: t(
      'STEREO ဟာ ယာဉ်နှစ်စင်းနဲ့ နေကို ဘေးဘက်နှစ်ဖက်ကနေ ကြည့်ပြီး သုံးဖက်မြင် ပုံရိပ်တွေ ဖန်တီးတဲ့ မစ်ရှင် ဖြစ်ပါတယ်။ တစ်စင်းက ကမ္ဘာရှေ့မှာ၊ နောက်တစ်စင်းက ကမ္ဘာနောက်မှာ ပတ်နေပါတယ်။\n\nဒီမြင်ကွင်းတွေက နေမုန်တိုင်းတွေ ကမ္ဘာဆီ လာနေလား ဆိုတာ ပိုတိကျစွာ ခန့်မှန်းနိုင်စေပါတယ်။',
      'STEREO used two spacecraft viewing the Sun from opposite sides to build three-dimensional images. One orbits ahead of Earth, the other behind.\n\nThese views help predict whether solar storms are heading for Earth.',
    ),
    history: t(
      'STEREO ယာဉ်နှစ်စင်းကို ၂၀၀၆ အောက်တိုဘာ ၂၆ ရက်မှာ အတူတူ လွှတ်တင်ခဲ့ပါတယ်။ လရဲ့ ဆွဲငင်အားကို သုံးပြီး တစ်ခုက ရှေ့ပတ်လမ်း၊ နောက်တစ်ခုက နောက်ပတ်လမ်းဆီ ပို့ခဲ့ပါတယ်။ ၂၀၁၁ မှာ နေရဲ့ မျက်နှာပြင်တစ်ခုလုံးကို ပထမဆုံး တစ်ပြိုင်နက် မြင်နိုင်ခဲ့ပါတယ်။\n\nSTEREO-B က ၂၀၁၄ မှာ ဆက်သွယ်မှု ပြတ်တောက်သွားပြီး ပြန်မရခဲ့ပါဘူး။ STEREO-A ကတော့ ၂၀၂၆ ဒီဇင်ဘာအထိ အလုပ်လုပ်နေဆဲ ဖြစ်ပြီး နေမုန်တိုင်း စောင့်ကြည့်မှုမှာ အရေးပါတဲ့ ဘေးမြင်ကွင်း ပေးနေပါတယ်။',
      'The twin STEREO craft launched together on 26 October 2006. Lunar gravity assists sent one ahead of Earth and one behind. In 2011 they saw the entire surface of the Sun at once for the first time.\n\nSTEREO-B was lost in 2014 and never recovered. STEREO-A was still operating in December 2026, providing a vital side view for storm watching.',
    ),
    timeline: [
      { date: '2006-10-26', title: t('လွှတ်တင်', 'Launch'), body: t('ယာဉ်နှစ်စင်း အတူတူ လွှတ်တင်ပါတယ်။', 'Twin craft launched together.') },
      { date: '2011-02-06', title: t('နေတစ်ခုလုံး မြင်ကွင်း', 'Whole Sun view'), body: t('နေမျက်နှာပြင်တစ်ခုလုံးကို ပထမဆုံး မြင်ရပါတယ်။', 'First view of the entire solar surface.') },
      { date: '2014-10-01', title: t('STEREO-B ဆက်သွယ်မှု ပြတ်', 'STEREO-B lost'), body: t('နောက်ယာဉ်နဲ့ ဆက်သွယ်မှု ပြတ်တောက်ပါတယ်။', 'Contact with the Behind craft is lost.') },
      { date: '2026-12-01', title: t('STEREO-A အလုပ်လုပ်နေဆဲ', 'STEREO-A operating'), body: t('ရှေ့ယာဉ် ဆက်လက် အလုပ်လုပ်နေပါတယ်။', 'The Ahead craft continues working.') },
    ],
    instruments: [
      { name: t('SECCHI ကင်မရာစနစ်', 'SECCHI telescope suite'), body: t('ကိုရိုနာနဲ့ မုန်တိုင်းတွေကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Images the corona and storms.') },
      { name: t('IMPACT အမှုန်ကိရိယာ', 'IMPACT particle package'), body: t('အားသွင်းအမှုန်တွေနဲ့ သံလိုက်စက်ကွင်း တိုင်းတာပါတယ်။', 'Measures particles and magnetic field.') },
      { name: t('PLASTIC နေလေကိရိယာ', 'PLASTIC solar wind instrument'), body: t('နေလေ ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measures solar wind composition.') },
    ],
    discoveries: [
      t('ကိုရိုနာထုထည် လွင့်ထွက်မှုတွေရဲ့ သုံးဖက်မြင် ပုံရိပ်တွေ ပထမဆုံး ရခဲ့ပါတယ်။', 'First 3D images of coronal mass ejections.'),
      t('နေမျက်နှာပြင်တစ်ခုလုံးကို ပထမဆုံး တစ်ပြိုင်နက် မြင်ခဲ့ပါတယ်။', 'First simultaneous view of the whole solar surface.'),
      t('နေမုန်တိုင်း ခန့်မှန်းမှုတွေကို တိုးတက်စေခဲ့ပါတယ်။', 'Improved solar storm forecasting.'),
    ],
    facts: [
      t('ယာဉ်နှစ်စင်းက ကမ္ဘာရှေ့နဲ့ နောက်မှာ ပတ်နေပါတယ်။', 'The twins orbit ahead of and behind Earth.'),
      t('STEREO-B ကို ပြန်ရှာဖို့ ကြိုးစားခဲ့ပေမဲ့ မအောင်မြင်ခဲ့ပါဘူး။', 'Attempts to recover STEREO-B failed.'),
      t('ကြယ်တံခွန်တွေကိုလည်း ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။', 'It has also discovered comets.'),
    ],
    wiki: 'STEREO',
    sources: [{ label: 'NASA — STEREO', url: 'https://science.nasa.gov/mission/stereo/' }],
  }),
  craft({
    id: 'aditya-l1',
    name: t('Aditya-L1 (အာဒိတျ-L၁)', 'Aditya-L1'),
    agency: t('ISRO (အိန္ဒိယ)', 'ISRO (India)'),
    launchDate: '2023-09-02',
    status: 'active',
    statusDetail: t('အလုပ်လုပ်နေဆဲ — L1 အမှတ်ကနေ နေကို စောင့်ကြည့်နေသည်', 'Operating — observing the Sun from L1'),
    bodies: ['sun'],
    overview: t(
      'Aditya-L1 ဟာ အိန္ဒိယရဲ့ ပထမဆုံး နေလေ့လာရေး ယာဉ် ဖြစ်ပါတယ်။ ကမ္ဘာနဲ့ နေကြား L1 အမှတ်ပတ်လည်မှာ ပတ်နေပြီး နေကို မပြတ် စောင့်ကြည့်နိုင်ပါတယ်။\n\nကိုရိုနာ၊ နေမီးတောက်ပေါက်ကွဲမှုတွေနဲ့ နေလေကို လေ့လာပြီး နေမုန်တိုင်း သတိပေးချက်တွေမှာ ကူညီပေးပါတယ်။',
      'Aditya-L1 is India first solar observatory. It orbits around the L1 point between Earth and the Sun, watching the Sun without interruption.\n\nIt studies the corona, flares and the solar wind, helping with space-weather warnings.',
    ),
    history: t(
      'Aditya-L1 ကို ၂၀၂၃ စက်တင်ဘာ ၂ ရက်မှာ PSLV ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ကမ္ဘာပတ်လမ်းကို အဆင့်ဆင့် မြှင့်တင်ပြီး ၂၀၂၄ ဇန်နဝါရီ ၆ ရက်မှာ L1 ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။\n\nကိရိယာ ခုနစ်ခု ပါဝင်ပြီး ကိုရိုနာကို အမြဲစောင့်ကြည့်တဲ့ VELC နဲ့ နေမျက်နှာပြင်ကို ကြည့်တဲ့ SUIT တို့ ပါဝင်ပါတယ်။ ၂၀၂၆ ဒီဇင်ဘာအထိ အလုပ်လုပ်နေဆဲ ဖြစ်ပါတယ်။',
      'Aditya-L1 launched on 2 September 2023 on a PSLV rocket. After raising its Earth orbit in steps, it entered its L1 halo orbit on 6 January 2024.\n\nIt carries seven instruments, including VELC watching the corona and SUIT imaging the solar disc. It was still operating in December 2026.',
    ),
    timeline: [
      { date: '2023-09-02', title: t('လွှတ်တင်', 'Launch'), body: t('PSLV နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a PSLV.') },
      { date: '2024-01-06', title: t('L1 ပတ်လမ်းဝင်', 'L1 orbit insertion'), body: t('L1 halo ပတ်လမ်းထဲ ဝင်ရောက်ပါတယ်။', 'Enters halo orbit around L1.') },
      { date: '2026-12-01', title: t('အလုပ်လုပ်နေဆဲ', 'Operating'), body: t('နေကို ဆက်လက် စောင့်ကြည့်နေပါတယ်။', 'Continues observing the Sun.') },
    ],
    instruments: [
      { name: t('VELC ကိုရိုနာဂရပ်', 'VELC coronagraph'), body: t('ကိုရိုနာကို အမြဲစောင့်ကြည့်ပါတယ်။', 'Continuously observes the corona.') },
      { name: t('SUIT ခရမ်းလွန်ကင်မရာ', 'SUIT ultraviolet imager'), body: t('နေမျက်နှာပြင်ကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Images the solar disc.') },
      { name: t('SoLEXS နဲ့ HEL1OS X-ray ကိရိယာများ', 'SoLEXS and HEL1OS X-ray spectrometers'), body: t('နေမီးတောက်ပေါက်ကွဲမှုတွေ တိုင်းတာပါတယ်။', 'Measure solar flares.') },
      { name: t('ASPEX နဲ့ PAPA အမှုန်ကိရိယာများ', 'ASPEX and PAPA particle instruments'), body: t('နေလေအမှုန်တွေ တိုင်းတာပါတယ်။', 'Measure solar wind particles.') },
    ],
    discoveries: [
      t('ကိုရိုနာထုထည် လွင့်ထွက်မှုတွေကို အသေးစိတ် စောင့်ကြည့်ခဲ့ပါတယ်။', 'Tracked coronal mass ejections in detail.'),
      t('နေမီးတောက်ပေါက်ကွဲမှုတွေရဲ့ စွမ်းအင်ဖြန့်ဖြူးမှုကို တိုင်းတာခဲ့ပါတယ်။', 'Measured flare energy distribution.'),
      t('အိန္ဒိယရဲ့ ပထမဆုံး နေလေ့လာမှု အချက်အလက်တွေ ပေးခဲ့ပါတယ်။', 'Provided India first dedicated solar data set.'),
    ],
    facts: [
      t('Aditya ဆိုတာ သက္ကတဘာသာမှာ "နေ" လို့ အဓိပ္ပာယ်ရပါတယ်။', 'Aditya means Sun in Sanskrit.'),
      t('L1 က ကမ္ဘာကနေ ၁.၅ သန်း ကီလိုမီတာ ဝေးပါတယ်။', 'L1 is 1.5 million km from Earth.'),
      t('ကိရိယာ ခုနစ်ခု ပါဝင်ပါတယ်။', 'It carries seven instruments.'),
    ],
    wiki: 'Aditya-L1',
    sources: [{ label: 'ISRO — Aditya-L1', url: 'https://www.isro.gov.in/Aditya_L1.html' }],
  }),
];

export const OUTER_CRAFT_BY_ID: Record<string, OuterCraft> = Object.fromEntries(
  OUTER_CRAFT.map((c) => [c.id, c]),
);

export const OUTER_NEW_CRAFT_IDS: string[] = OUTER_CRAFT.map((c) => c.id);

// ============================================================== MOON SURFACE

export const MOON_SURFACE: {
  title: LocalizedText;
  intro: LocalizedText;
  sections: OuterSection[];
  facts: { label: LocalizedText; value: LocalizedText }[];
  craftIds: string[];
} = {
  title: t('လမျက်နှာပြင်', 'Surface of the Moon'),
  intro: t(
    'လဟာ လူသားတွေ ဆင်းသက်ဖူးတဲ့ တစ်ခုတည်းသော အခြားကိုယ်ထည် ဖြစ်ပါတယ်။ စက်ရုပ်ယာဉ်တွေကတော့ ၁၉၆၆ ကတည်းက ဆင်းသက်နေပြီး အခုထိ နိုင်ငံအများအပြားက ဆင်းသက်နေဆဲ ဖြစ်ပါတယ်။',
    'The Moon is the only other body humans have landed on. Robotic craft have been landing since 1966, and several countries are landing there today.',
  ),
  sections: [
    {
      id: 'regolith',
      title: t('လဖုန်မှုန်များ (Regolith)', 'Lunar dust (regolith)'),
      body: t(
        'လမျက်နှာပြင်ကို regolith လို့ခေါ်တဲ့ ဖုန်မှုန်နဲ့ ကျောက်စအလွှာက ဖုံးထားပါတယ်။ ဥက္ကာခဲတွေ နှစ်သန်း ၄၀၀၀ ကျော် တိုက်မိရာက ဖြစ်ပေါ်လာပြီး လေနဲ့ ရေ မရှိတာကြောင့် အမှုန်တွေက ထက်မြက်နေပါတယ်။ အာကာသယာဉ်မှူးတွေရဲ့ ခြေရာတွေဟာ နှစ်သန်းပေါင်းများစွာ ကျန်ရစ်နေမှာ ဖြစ်ပါတယ်။\n\nဒီဖုန်ဟာ အာကာသဝတ်စုံတွေကို ပွန်းပဲ့စေပြီး အဆုတ်အတွက် အန္တရာယ် ရှိနိုင်ပါတယ်။ အနာဂတ် စခန်းတွေအတွက် အရေးကြီးတဲ့ စိန်ခေါ်မှုတစ်ခု ဖြစ်ပါတယ်။',
        'The surface is covered in regolith, a layer of dust and rock fragments ground up by more than 4 billion years of impacts. With no wind or water, the grains stay sharp. Astronaut footprints will remain for millions of years.\n\nThe dust abrades spacesuits and may harm lungs, a serious challenge for future bases.',
      ),
    },
    {
      id: 'maria-highlands',
      title: t('ပင်လယ်လွင်ပြင်များနဲ့ ကုန်းမြင့်များ', 'Maria and highlands'),
      body: t(
        'လရဲ့ မှောင်တဲ့ ဒေသတွေကို maria (ပင်လယ်များ) လို့ ခေါ်ပေမဲ့ တကယ်တော့ ရှေးဟောင်း မီးတောင်ချော်ရည်လွင်ပြင်တွေ ဖြစ်ပါတယ်။ တောက်ပတဲ့ ကုန်းမြင့်တွေက ပိုရှေးကျပြီး မီးတောင်ပေါက်ခွက်တွေ ပိုများပါတယ်။\n\nကမ္ဘာဘက်ခြမ်းမှာ maria များပြီး အဝေးဘက်ခြမ်းမှာတော့ နည်းပါတယ်။ ဒါကြောင့် အဝေးဘက်ခြမ်းက ပိုကြမ်းတမ်းပြီး မီးတောင်ပေါက်ခွက်တွေ ပြည့်နေပါတယ်။ Chang\'e ၄ နဲ့ Chang\'e ၆ တို့ဟာ အဝေးဘက်ခြမ်းမှာ ဆင်းသက်ခဲ့ပါတယ်။',
        'The dark regions are called maria, seas, but they are ancient lava plains. The bright highlands are older and more cratered.\n\nThe near side has many maria while the far side has few, so the far side is rougher and crowded with craters. Chang\'e 4 and Chang\'e 6 landed on the far side.',
      ),
    },
    {
      id: 'water-ice',
      title: t('ဝင်ရိုးစွန်းက ရေခဲ', 'Polar water ice'),
      body: t(
        'လရဲ့ ဝင်ရိုးစွန်းမီးတောင်ပေါက်ခွက်တွေထဲမှာ နေရောင် ဘယ်တော့မှ မရောက်တဲ့ နေရာတွေ ရှိပြီး အပူချိန်က −၂၃၀ °C အောက် ရှိနိုင်ပါတယ်။ ဒီနေရာတွေမှာ ရေခဲ စုပုံနေကြောင်း သက်သေတွေ ရှိပါတယ်။\n\nဒီရေခဲကို သောက်ရေ၊ အောက်ဆီဂျင်နဲ့ ဒုံးလောင်စာအဖြစ် သုံးနိုင်တာကြောင့် တောင်ဝင်ရိုးစွန်းဒေသဟာ အနာဂတ် စခန်းတွေအတွက် အဓိက ပစ်မှတ် ဖြစ်ပါတယ်။ Chandrayaan-၃ က တောင်ဝင်ရိုးစွန်းအနီးမှာ ပထမဆုံး ဆင်းသက်ခဲ့ပါတယ်။',
        'Some polar craters never receive sunlight and can be colder than −230 °C. Evidence shows water ice gathered in these cold traps.\n\nThat ice could provide drinking water, oxygen and rocket fuel, making the south polar region the prime target for future bases. Chandrayaan-3 was the first to land near the south pole.',
      ),
    },
    {
      id: 'conditions',
      title: t('မျက်နှာပြင် အခြေအနေများ', 'Surface conditions'),
      body: t(
        'လမှာ လေထု လုံးဝနီးပါး မရှိပါဘူး။ နေ့ခင်းမှာ ၁၂၇ °C အထိ ပူပြီး ညဘက်မှာ −၁၇၃ °C အထိ အေးပါတယ်။ တစ်ရက် (နေ့+ည) က ကမ္ဘာရက် ၂၉.၅ ရက် ကြာတာကြောင့် ညက နှစ်ပတ်ခန့် ကြာပါတယ်။ စက်ရုပ်အများစုဟာ ဒီရှည်လျားတဲ့ ညကို မခံနိုင်ဘဲ ရပ်ဆိုင်းသွားကြပါတယ်။\n\nဆွဲငင်အားက ကမ္ဘာရဲ့ ၁၆.၆% သာ ရှိပါတယ်။ ဓာတ်ရောင်ခြည်ကလည်း ကမ္ဘာထက် ပိုများတာကြောင့် လူသားစခန်းတွေအတွက် ကာကွယ်မှု လိုအပ်ပါတယ်။',
        'The Moon has almost no atmosphere. Days reach 127 °C and nights fall to −173 °C. A full day-night cycle lasts 29.5 Earth days, so night lasts about two weeks; most robots cannot survive it.\n\nGravity is 16.6% of Earth, and radiation is higher, so human bases will need shielding.',
      ),
    },
  ],
  facts: [
    { label: t('အချင်း', 'Diameter'), value: t('၃,၄၇၄ km (ကမ္ဘာရဲ့ ၂၇%)', '3,474 km (27% of Earth)') },
    { label: t('ကမ္ဘာမှ အကွာအဝေး', 'Distance from Earth'), value: t('ပျမ်းမျှ ၃၈၄,၄၀၀ km', '384,400 km average') },
    { label: t('ဆွဲငင်အား', 'Gravity'), value: t('ကမ္ဘာရဲ့ ၁၆.၆% (၁.၆ m/s²)', '16.6% of Earth (1.6 m/s²)') },
    { label: t('အပူချိန်', 'Temperature'), value: t('နေ့ခင်း ၁၂၇ °C၊ ည −၁၇၃ °C', 'Day 127 °C, night −173 °C') },
    { label: t('လေထု', 'Atmosphere'), value: t('လုံးဝနီးပါး မရှိပါ', 'Almost none') },
    { label: t('တစ်ရက် (နေ့+ည)', 'Day-night cycle'), value: t('၂၉.၅ ကမ္ဘာရက်', '29.5 Earth days') },
    { label: t('ပထမဆုံး နူးညံ့ဆင်းသက်မှု', 'First soft landing'), value: t('Luna ၉ — ၁၉၆၆', 'Luna 9 — 1966') },
    { label: t('ပထမဆုံး လူဆင်းသက်မှု', 'First human landing'), value: t('Apollo ၁၁ — ၁၉၆၉', 'Apollo 11 — 1969') },
    { label: t('အဝေးဘက်ခြမ်း ပထမဆုံး ဆင်းသက်မှု', 'First far-side landing'), value: t('Chang\'e ၄ — ၂၀၁၉', 'Chang\'e 4 — 2019') },
    { label: t('တောင်ဝင်ရိုးစွန်း ပထမဆုံး ဆင်းသက်မှု', 'First south polar landing'), value: t('Chandrayaan-၃ — ၂၀၂၃', 'Chandrayaan-3 — 2023') },
  ],
  craftIds: [
    'luna-9', 'surveyor-1', 'apollo-11-lm', 'lunokhod-1', 'lunar-rover',
    'change-3', 'change-4', 'change-5', 'chandrayaan-3', 'slim',
    'odysseus', 'change-6', 'blue-ghost',
  ],
};

const MOON_AGENCY_USSR = t('ဆိုဗီယက်ယူနီယံ', 'Soviet Union');
const MOON_AGENCY_CNSA = t('CNSA (တရုတ်)', 'CNSA (China)');

export const MOON_CRAFT: OuterCraft[] = [
  craft({
    id: 'luna-9',
    name: t('Luna ၉', 'Luna 9'),
    agency: MOON_AGENCY_USSR,
    launchDate: '1966-01-31',
    status: 'completed',
    statusDetail: t('၁၉၆၆ ဖေဖော်ဝါရီ ၃ တွင် ပထမဆုံး နူးညံ့ဆင်းသက်မှု', 'First soft landing, 3 February 1966'),
    bodies: ['moon'],
    overview: t(
      'Luna ၉ ဟာ လပေါ်မှာ ပထမဆုံး နူးညံ့စွာ ဆင်းသက်ခဲ့တဲ့ ယာဉ် ဖြစ်ပြီး လမျက်နှာပြင် ဓာတ်ပုံတွေ ပထမဆုံး ပို့ခဲ့ပါတယ်။ လမျက်နှာပြင်က ဖုန်ထူထူထဲ နစ်မြုပ်သွားမှာ မဟုတ်ကြောင်း သက်သေပြခဲ့ပါတယ်။',
      'Luna 9 was the first spacecraft to soft-land on the Moon and send back surface photographs. It proved the surface would not swallow a lander in deep dust.',
    ),
    history: t(
      'ဆိုဗီယက်ယူနီယံရဲ့ ကြိုးပမ်းမှုများစွာ ပျက်စီးပြီးနောက် Luna ၉ ကို ၁၉၆၆ ဇန်နဝါရီ ၃၁ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဖေဖော်ဝါရီ ၃ ရက်မှာ လေအိတ်တွေနဲ့ ကာကွယ်ပြီး Oceanus Procellarum မှာ ဆင်းသက်ခဲ့ပါတယ်။\n\nပန်းပွင့်လို ပွင့်လာတဲ့ အဖုံးတွေကနေ ကင်မရာက ပတ်ဝန်းကျင် ဓာတ်ပုံတွေ ရိုက်ခဲ့ပါတယ်။ ဘက်ထရီ ကုန်သွားတဲ့အထိ သုံးရက်ကြာ အချက်အလက်တွေ ပို့ခဲ့ပါတယ်။',
      'After many failed Soviet attempts, Luna 9 launched on 31 January 1966. On 3 February it landed in Oceanus Procellarum, cushioned by airbags.\n\nPetals opened and its camera photographed the surroundings. It transmitted for three days until its batteries died.',
    ),
    timeline: [
      { date: '1966-01-31', title: t('လွှတ်တင်', 'Launch'), body: t('Molniya ဒုံးပျံနဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Molniya rocket.') },
      { date: '1966-02-03', title: t('ဆင်းသက်', 'Landing'), body: t('ပထမဆုံး နူးညံ့ဆင်းသက်မှု အောင်မြင်ပါတယ်။', 'First successful soft landing.') },
    ],
    instruments: [
      { name: t('ပတ်လည်မြင် ကင်မရာ', 'Panoramic camera'), body: t('မျက်နှာပြင် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Photographed the surface.') },
      { name: t('ဓာတ်ရောင်ခြည် တိုင်းကိရိယာ', 'Radiation detector'), body: t('မျက်နှာပြင် ဓာတ်ရောင်ခြည် တိုင်းတာပါတယ်။', 'Measured surface radiation.') },
    ],
    discoveries: [
      t('လမျက်နှာပြင်က မာကျောပြီး ဆင်းသက်လို့ ရကြောင်း သက်သေပြခဲ့ပါတယ်။', 'Proved the surface is firm enough to land on.'),
      t('လမျက်နှာပြင် ဓာတ်ပုံတွေ ပထမဆုံး ရခဲ့ပါတယ်။', 'Returned the first surface photographs.'),
    ],
    facts: [
      t('ဆင်းသက်ယာဉ်က ၉၉ ကီလိုဂရမ်သာ လေးပါတယ်။', 'The lander weighed only 99 kg.'),
      t('လေအိတ်တွေနဲ့ ကာကွယ်ပြီး ဆင်းသက်ခဲ့ပါတယ်။', 'It landed cushioned by airbags.'),
    ],
    wiki: 'Luna_9',
  }),
  craft({
    id: 'surveyor-1',
    name: t('Surveyor ၁ (Surveyor အစီအစဉ်)', 'Surveyor 1 (Surveyor programme)'),
    agency: NASA,
    launchDate: '1966-05-30',
    status: 'completed',
    statusDetail: t('၁၉၆၆ ဇွန် ၂ တွင် ဆင်းသက် — Apollo အတွက် လမ်းခင်းခဲ့သည်', 'Landed 2 June 1966 — paved the way for Apollo'),
    bodies: ['moon'],
    overview: t(
      'Surveyor ၁ ဟာ အမေရိကန်ရဲ့ ပထမဆုံး လဆင်းသက်ယာဉ် ဖြစ်ပါတယ်။ Surveyor အစီအစဉ်မှာ ယာဉ် ခုနစ်စင်း ပါဝင်ပြီး ငါးစင်း အောင်မြင်ခဲ့ပါတယ်။ Apollo လူဆင်းသက်မှုအတွက် မျက်နှာပြင် ဘေးကင်းကြောင်း စစ်ဆေးပေးခဲ့ပါတယ်။',
      'Surveyor 1 was the first American lunar lander. Of seven Surveyor craft, five succeeded. They checked that the surface was safe for Apollo human landings.',
    ),
    history: t(
      'Surveyor ၁ ကို ၁၉၆၆ မေ ၃၀ ရက်မှာ လွှတ်တင်ပြီး ဇွန် ၂ ရက်မှာ Oceanus Procellarum မှာ ဆင်းသက်ခဲ့ပါတယ်။ ဓာတ်ပုံ ၁၁,၀၀၀ ကျော် ပို့ခဲ့ပါတယ်။\n\nနောက်ပိုင်း Surveyor ယာဉ်တွေမှာ မြေတူးလက်တံတွေ ပါဝင်ပြီး မြေသား ဂုဏ်သတ္တိတွေ တိုင်းတာခဲ့ပါတယ်။ Surveyor ၃ ကို Apollo ၁၂ အမှုထမ်းတွေက ၁၉၆၉ မှာ သွားရောက်ကြည့်ရှုခဲ့ပြီး အစိတ်အပိုင်းတွေ ပြန်သယ်လာခဲ့ပါတယ်။',
      'Surveyor 1 launched on 30 May 1966 and landed in Oceanus Procellarum on 2 June, sending more than 11,000 images.\n\nLater Surveyors carried digging arms to test the soil. In 1969 the Apollo 12 crew visited Surveyor 3 and brought parts back to Earth.',
    ),
    timeline: [
      { date: '1966-05-30', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Centaur နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas-Centaur.') },
      { date: '1966-06-02', title: t('ဆင်းသက်', 'Landing'), body: t('အမေရိကန် ပထမဆုံး လဆင်းသက်မှု ဖြစ်ပါတယ်။', 'First American lunar landing.') },
      { date: '1969-11-19', title: t('Apollo ၁၂ က Surveyor ၃ ဆီ သွား', 'Apollo 12 visits Surveyor 3'), body: t('အမှုထမ်းတွေက ယာဉ်ဟောင်းဆီ လမ်းလျှောက်သွားပါတယ်။', 'Astronauts walk to the old lander.') },
    ],
    instruments: [
      { name: t('ရုပ်မြင်ကင်မရာ', 'Television camera'), body: t('မျက်နှာပြင် ဓာတ်ပုံ ထောင်ချီ ရိုက်ပါတယ်။', 'Took thousands of surface images.') },
      { name: t('မြေတူးလက်တံ (နောက်ယာဉ်များ)', 'Digging arm (later craft)'), body: t('မြေသား မာကျောမှု စမ်းသပ်ပါတယ်။', 'Tested soil strength.') },
    ],
    discoveries: [
      t('လမြေသားက လူဆင်းသက်မှုအတွက် လုံလောက်စွာ မာကျောကြောင်း ပြသခဲ့ပါတယ်။', 'Showed the soil is firm enough for human landings.'),
      t('မျက်နှာပြင် အသေးစိတ် ဓာတ်ပုံတွေ ပေးခဲ့ပါတယ်။', 'Provided detailed surface imagery.'),
    ],
    facts: [
      t('Surveyor ခုနစ်စင်းထဲက ငါးစင်း အောင်မြင်ခဲ့ပါတယ်။', 'Five of seven Surveyors succeeded.'),
      t('Surveyor ၃ ရဲ့ အစိတ်အပိုင်းတွေ ကမ္ဘာကို ပြန်ရောက်ခဲ့ပါတယ်။', 'Parts of Surveyor 3 returned to Earth.'),
    ],
    wiki: 'Surveyor_1',
  }),
  craft({
    id: 'apollo-11-lm',
    name: t('Apollo ၁၁ Lunar Module (Eagle)', 'Apollo 11 Lunar Module (Eagle)'),
    agency: NASA,
    launchDate: '1969-07-16',
    status: 'completed',
    statusDetail: t('၁၉၆၉ ဇူလိုင် ၂၀ တွင် လူသားပထမဆုံး လဆင်းသက်မှု', 'First human landing, 20 July 1969'),
    bodies: ['moon'],
    overview: t(
      'Eagle လို့ခေါ်တဲ့ Apollo ၁၁ Lunar Module ဟာ Neil Armstrong နဲ့ Buzz Aldrin တို့ကို လပေါ် ပထမဆုံး ပို့ဆောင်ပေးခဲ့ပါတယ်။ Michael Collins ကတော့ ပတ်လမ်းထဲမှာ စောင့်နေခဲ့ပါတယ်။\n\nဆင်းသက်စဉ်မှာ ကွန်ပျူတာ သတိပေးချက်တွေ ပေါ်လာပြီး လောင်စာ နည်းလာခဲ့ပေမဲ့ Armstrong က ကိုယ်တိုင် မောင်းနှင်ပြီး ဘေးကင်းစွာ ဆင်းသက်နိုင်ခဲ့ပါတယ်။',
      'The Apollo 11 Lunar Module, Eagle, carried Neil Armstrong and Buzz Aldrin to the first human landing on the Moon, while Michael Collins waited in orbit.\n\nDuring descent, computer alarms sounded and fuel ran low, but Armstrong flew manually to a safe landing.',
    ),
    history: t(
      'Apollo ၁၁ ကို ၁၉၆၉ ဇူလိုင် ၁၆ ရက်မှာ Saturn V ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ဇူလိုင် ၂၀ ရက်မှာ Eagle က Sea of Tranquility မှာ ဆင်းသက်ခဲ့ပါတယ်။ Armstrong က "လူသားတစ်ဦးအတွက် ခြေလှမ်းသေးသေး၊ လူသားမျိုးနွယ်အတွက် ခုန်ပျံမှုကြီး" လို့ ပြောပြီး ဆင်းခဲ့ပါတယ်။\n\nအမှုထမ်းနှစ်ဦးဟာ မျက်နှာပြင်မှာ ၂ နာရီခွဲခန့် လမ်းလျှောက်ပြီး ကျောက်နမူနာ ၂၁.၅ ကီလိုဂရမ် စုဆောင်းခဲ့ပါတယ်။ စုစုပေါင်း ၂၁ နာရီခွဲကြာ နေထိုင်ပြီး အပေါ်ပိုင်းနဲ့ ပတ်လမ်းထဲ ပြန်တက်ခဲ့ပါတယ်။ အောက်ပိုင်းကတော့ လပေါ်မှာ ကျန်ရစ်နေဆဲ ဖြစ်ပါတယ်။',
      'Apollo 11 launched on a Saturn V on 16 July 1969. On 20 July Eagle landed in the Sea of Tranquility. Armstrong stepped down with the words about one small step and one giant leap.\n\nThe two astronauts walked for about two and a half hours, collecting 21.5 kg of rocks. After 21 and a half hours on the surface they lifted off in the ascent stage; the descent stage remains on the Moon.',
    ),
    timeline: [
      { date: '1969-07-16', title: t('လွှတ်တင်', 'Launch'), body: t('Saturn V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Saturn V.') },
      { date: '1969-07-20', title: t('လဆင်းသက်', 'Landing'), body: t('Eagle က Sea of Tranquility မှာ ဆင်းသက်ပါတယ်။', 'Eagle lands in the Sea of Tranquility.') },
      { date: '1969-07-21', title: t('ပတ်လမ်းထဲ ပြန်တက်', 'Lift-off'), body: t('အပေါ်ပိုင်းနဲ့ ပြန်တက်ပြီး Collins နဲ့ ဆုံပါတယ်။', 'Ascent stage rejoins Collins in orbit.') },
      { date: '1969-07-24', title: t('ကမ္ဘာ ပြန်ရောက်', 'Splashdown'), body: t('ပစိဖိတ်သမုဒ္ဒရာထဲ ဆင်းသက်ပါတယ်။', 'Splashdown in the Pacific Ocean.') },
    ],
    instruments: [
      { name: t('ငလျင်တိုင်းကိရိယာ', 'Seismometer'), body: t('လငလျင်တွေ တိုင်းတာပါတယ်။', 'Measured moonquakes.') },
      { name: t('လေဆာရောင်ပြန်ပြား', 'Laser retroreflector'), body: t('ကမ္ဘာကနေ လေဆာနဲ့ အကွာအဝေး တိုင်းတာနိုင်ပါတယ်။', 'Lets Earth measure the distance by laser.') },
      { name: t('နေလေစုဆောင်းပြား', 'Solar wind collector'), body: t('နေလေအမှုန်တွေ စုဆောင်းပါတယ်။', 'Collected solar wind particles.') },
    ],
    discoveries: [
      t('လကျောက်နမူနာတွေက လရဲ့ သက်တမ်းနဲ့ မူလအစကို နားလည်စေခဲ့ပါတယ်။', 'Moon rocks revealed the age and origin of the Moon.'),
      t('လငလျင်တွေ ရှိကြောင်း ပထမဆုံး တိုင်းတာခဲ့ပါတယ်။', 'First measurements of moonquakes.'),
      t('လက ကမ္ဘာကနေ တစ်နှစ်ကို ၃.၈ စင်တီမီတာ ဝေးသွားနေကြောင်း လေဆာတိုင်းတာမှုက ပြသပါတယ်။', 'Laser ranging shows the Moon drifting 3.8 cm farther away each year.'),
    ],
    facts: [
      t('ဆင်းသက်စဉ်မှာ လောင်စာ ၂၅ စက္ကန့်စာခန့်သာ ကျန်ခဲ့ပါတယ်။', 'Only about 25 seconds of fuel remained at landing.'),
      t('Eagle ရဲ့ အောက်ပိုင်းက လပေါ်မှာ ကျန်ရစ်နေဆဲ ဖြစ်ပါတယ်။', 'The descent stage of Eagle remains on the Moon.'),
      t('လူသား ၁၂ ဦး လပေါ် လမ်းလျှောက်ခဲ့ဖူးပါတယ် (Apollo ၁၁–၁၇)။', 'Twelve people have walked on the Moon (Apollo 11–17).'),
    ],
    wiki: 'Apollo_11',
    sources: [{ label: 'NASA — Apollo 11', url: 'https://www.nasa.gov/mission/apollo-11/' }],
  }),
  craft({
    id: 'lunokhod-1',
    name: t('Lunokhod ၁ (Luna ၁၇)', 'Lunokhod 1 (Luna 17)'),
    agency: MOON_AGENCY_USSR,
    launchDate: '1970-11-10',
    status: 'completed',
    statusDetail: t('၁၉၇၀ နိုဝင်ဘာ ၁၇ တွင် ဆင်းသက် — အခြားကိုယ်ထည်ပေါ်က ပထမဆုံး စက်ရုပ်ကား', 'Landed 17 November 1970 — first rover on another world'),
    bodies: ['moon'],
    overview: t(
      'Lunokhod ၁ ဟာ လပေါ်မှာ မောင်းနှင်ခဲ့တဲ့ ပထမဆုံး စက်ရုပ်ကား ဖြစ်ပါတယ်။ ကမ္ဘာကနေ အဝေးထိန်းနဲ့ မောင်းနှင်ခဲ့ပြီး ၁၀ လခွဲကြာ အလုပ်လုပ်ခဲ့ပါတယ်။',
      'Lunokhod 1 was the first rover to drive on the Moon, remote-controlled from Earth. It worked for ten and a half months.',
    ),
    history: t(
      'Luna ၁၇ ယာဉ်က Lunokhod ၁ ကို ၁၉၇၀ နိုဝင်ဘာ ၁၇ ရက်မှာ Mare Imbrium မှာ ဆင်းသက်စေခဲ့ပါတယ်။ ဘီး ၈ ဘီးပါတဲ့ စက်ရုပ်ကားက ကမ္ဘာက အဖွဲ့ရဲ့ ထိန်းချုပ်မှုနဲ့ ၁၀.၅ ကီလိုမီတာ မောင်းနှင်ခဲ့ပါတယ်။\n\nညဘက်မှာ အဖုံးပိတ်ပြီး ရေဒီယိုသတ္တိကြွ အပူပေးစနစ်နဲ့ အသက်ရှင်ခဲ့ပါတယ်။ ဓာတ်ပုံ ၂၀,၀၀၀ ကျော် ပို့ခဲ့ပြီး မြေသား စမ်းသပ်မှု ၅၀၀ ကျော် လုပ်ခဲ့ပါတယ်။',
      'Luna 17 delivered Lunokhod 1 to Mare Imbrium on 17 November 1970. The eight-wheeled rover drove 10.5 km under control of a team on Earth.\n\nAt night it closed its lid and survived on radioisotope heating. It sent more than 20,000 images and performed over 500 soil tests.',
    ),
    timeline: [
      { date: '1970-11-10', title: t('လွှတ်တင်', 'Launch'), body: t('Proton ဒုံးပျံနဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton rocket.') },
      { date: '1970-11-17', title: t('ဆင်းသက်', 'Landing'), body: t('စက်ရုပ်ကား လပေါ် ဆင်းလာပါတယ်။', 'The rover rolls onto the surface.') },
      { date: '1971-09-14', title: t('နောက်ဆုံးဆက်သွယ်မှု', 'Last contact'), body: t('၁၀ လခွဲကြာပြီး ရပ်ဆိုင်းသွားပါတယ်။', 'Ends after ten and a half months.') },
    ],
    instruments: [
      { name: t('ကင်မရာများ', 'Cameras'), body: t('မောင်းနှင်မှုနဲ့ သိပ္ပံအတွက် ဓာတ်ပုံရိုက်ပါတယ်။', 'Imaged for driving and science.') },
      { name: t('X-ray ဖွဲ့စည်းပုံကိရိယာ', 'X-ray spectrometer'), body: t('မြေသား ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured soil composition.') },
      { name: t('လေဆာရောင်ပြန်ပြား', 'Laser retroreflector'), body: t('အကွာအဝေး တိုင်းတာဖို့ သုံးပါတယ်။', 'Used for laser ranging.') },
    ],
    discoveries: [
      t('လမျက်နှာပြင် အသေးစိတ်မြေပုံ ပထမဆုံး ဆွဲနိုင်ခဲ့ပါတယ်။', 'First detailed surface survey by a rover.'),
      t('မြေသား ဂုဏ်သတ္တိတွေကို နေရာအမျိုးမျိုးမှာ တိုင်းတာခဲ့ပါတယ်။', 'Measured soil properties at many sites.'),
    ],
    facts: [
      t('ဘီး ၈ ဘီး ပါဝင်ပါတယ်။', 'It had eight wheels.'),
      t('ကမ္ဘာကနေ အဝေးထိန်းနဲ့ မောင်းနှင်ခဲ့ပါတယ် — အချက်ပြမှု နောက်ကျမှုက စက္ကန့်အနည်းငယ် ရှိပါတယ်။', 'Driven from Earth despite seconds of signal delay.'),
      t('ဒီဇိုင်းသက်တမ်း ၃ လသာ ဖြစ်ခဲ့ပေမဲ့ ၁၀ လခွဲ ခံခဲ့ပါတယ်။', 'Designed for three months, it lasted ten and a half.'),
    ],
    wiki: 'Lunokhod_1',
  }),
  craft({
    id: 'lunar-rover',
    name: t('Lunar Roving Vehicle (Apollo စက်ရုပ်ကား)', 'Lunar Roving Vehicle (Apollo rover)'),
    agency: NASA,
    launchDate: '1971-07-26',
    status: 'completed',
    statusDetail: t('Apollo ၁၅၊ ၁၆၊ ၁၇ တို့တွင် သုံးခဲ့သည် (၁၉၇၁–၁၉၇၂)', 'Used on Apollo 15, 16 and 17 (1971–1972)'),
    bodies: ['moon'],
    overview: t(
      'Lunar Roving Vehicle ဟာ အာကာသယာဉ်မှူးတွေ လပေါ်မှာ မောင်းနှင်ခဲ့တဲ့ လျှပ်စစ်ကား ဖြစ်ပါတယ်။ Apollo ၁၅၊ ၁၆ နဲ့ ၁၇ တို့မှာ သုံးခဲ့ပြီး စူးစမ်းနိုင်တဲ့ အကွာအဝေးကို အများကြီး တိုးချဲ့ပေးခဲ့ပါတယ်။',
      'The Lunar Roving Vehicle was the electric car astronauts drove on the Moon, used on Apollo 15, 16 and 17. It greatly expanded how far they could explore.',
    ),
    history: t(
      'စက်ရုပ်ကားကို ခေါက်ထားပြီး Lunar Module ရဲ့ ဘေးမှာ သယ်ဆောင်သွားခဲ့ပါတယ်။ Apollo ၁၅ မှာ ပထမဆုံး သုံးခဲ့ပြီး ၂၇.၉ ကီလိုမီတာ မောင်းနှင်ခဲ့ပါတယ်။ Apollo ၁၇ မှာတော့ ၃၅.၉ ကီလိုမီတာ မောင်းနှင်ခဲ့ပါတယ်။\n\nApollo ၁၇ ရဲ့ နောက်ဆုံးမောင်းနှင်မှုမှာ ကင်မရာက Lunar Module တက်သွားတာကို ရိုက်ကူးခဲ့ပါတယ်။ စက်ရုပ်ကားသုံးစင်းစလုံး လပေါ်မှာ ကျန်ရစ်နေပါတယ်။',
      'The rover folded up and rode on the side of the Lunar Module. First used on Apollo 15, it drove 27.9 km; on Apollo 17 it covered 35.9 km.\n\nOn Apollo 17 its camera filmed the Lunar Module lifting off. All three rovers remain on the Moon.',
    ),
    timeline: [
      { date: '1971-07-31', title: t('Apollo ၁၅ ပထမဆုံး မောင်းနှင်', 'Apollo 15 first drive'), body: t('လပေါ်မှာ ပထမဆုံး ကားမောင်းနှင်မှု ဖြစ်ပါတယ်။', 'First drive on the Moon.') },
      { date: '1972-04-21', title: t('Apollo ၁၆', 'Apollo 16'), body: t('Descartes ကုန်းမြင့်မှာ မောင်းနှင်ပါတယ်။', 'Drives in the Descartes highlands.') },
      { date: '1972-12-11', title: t('Apollo ၁၇', 'Apollo 17'), body: t('နောက်ဆုံး Apollo ဆင်းသက်မှု ဖြစ်ပါတယ်။', 'Final Apollo landing.') },
    ],
    instruments: [
      { name: t('ရုပ်မြင်ကင်မရာ', 'Television camera'), body: t('ကမ္ဘာကနေ ထိန်းချုပ်ပြီး ဓာတ်ပုံရိုက်ပါတယ်။', 'Controlled from Earth for live views.') },
      { name: t('လမ်းညွှန်စနစ်', 'Navigation system'), body: t('ဆင်းသက်ယာဉ်ဆီ ပြန်လမ်းကို ပြသပါတယ်။', 'Showed the way back to the lander.') },
    ],
    discoveries: [
      t('အာကာသယာဉ်မှူးတွေကို ဝေးကွာတဲ့ ဘူမိဗေဒနေရာတွေဆီ ပို့ဆောင်ပေးခဲ့ပါတယ်။', 'Carried astronauts to distant geology sites.'),
      t('Genesis Rock လို ရှေးဟောင်းကျောက်တွေ စုဆောင်းနိုင်ခဲ့ပါတယ်။', 'Enabled collection of ancient rocks such as the Genesis Rock.'),
    ],
    facts: [
      t('အလေးချိန် ၂၁၀ ကီလိုဂရမ် ရှိပြီး လပေါ်မှာ ၃၅ ကီလိုဂရမ်သာ လေးသလို ခံစားရပါတယ်။', 'It weighed 210 kg, feeling like 35 kg on the Moon.'),
      t('အမြန်နှုန်း တစ်နာရီ ၁၈ ကီလိုမီတာအထိ ရောက်ခဲ့ပါတယ်။', 'It reached speeds of 18 km/h downhill.'),
      t('ဘီးတွေက သံဇကာနဲ့ လုပ်ထားပါတယ်။', 'Its wheels were made of wire mesh.'),
    ],
    wiki: 'Lunar_Roving_Vehicle',
  }),
  craft({
    id: 'change-3',
    name: t('Chang\'e ၃ (Yutu စက်ရုပ်ကား)', 'Chang\'e 3 (Yutu rover)'),
    agency: MOON_AGENCY_CNSA,
    launchDate: '2013-12-01',
    status: 'completed',
    statusDetail: t('၂၀၁၃ ဒီဇင်ဘာ ၁၄ တွင် ဆင်းသက် — တရုတ်ရဲ့ ပထမဆုံး လဆင်းသက်မှု', 'Landed 14 December 2013 — China first lunar landing'),
    bodies: ['moon'],
    overview: t(
      'Chang\'e ၃ ဟာ တရုတ်ရဲ့ ပထမဆုံး လဆင်းသက်ယာဉ် ဖြစ်ပြီး Yutu (ကျောက်စိမ်းယုန်) စက်ရုပ်ကား ပါဝင်ပါတယ်။ ၁၉၇၆ နောက်ပိုင်း ပထမဆုံး နူးညံ့ဆင်းသက်မှု ဖြစ်ခဲ့ပါတယ်။',
      'Chang\'e 3 was China first lunar lander, carrying the Yutu (Jade Rabbit) rover. It was the first soft landing on the Moon since 1976.',
    ),
    history: t(
      'Chang\'e ၃ ကို ၂၀၁၃ ဒီဇင်ဘာ ၁ ရက်မှာ လွှတ်တင်ပြီး ဒီဇင်ဘာ ၁၄ ရက်မှာ Mare Imbrium မှာ ဆင်းသက်ခဲ့ပါတယ်။ Yutu စက်ရုပ်ကားက ဆင်းလာပြီး ပတ်ဝန်းကျင်ကို စူးစမ်းခဲ့ပါတယ်။\n\nစက်ရုပ်ကားက လည်ပတ်မှုပြဿနာကြောင့် ရွေ့လျားမှု ရပ်သွားခဲ့ပေမဲ့ ကိရိယာတွေက ကြာကြာ အလုပ်လုပ်ခဲ့ပါတယ်။ ဆင်းသက်ယာဉ်ရဲ့ တယ်လီစကုပ်က ခရမ်းလွန်ရောင်ခြည်နဲ့ ကြယ်တွေကို စောင့်ကြည့်ခဲ့ပါတယ်။',
      'Chang\'e 3 launched on 1 December 2013 and landed in Mare Imbrium on 14 December. The Yutu rover rolled down and explored the surroundings.\n\nA drive problem stopped the rover moving, but its instruments worked for a long time. The lander telescope observed stars in ultraviolet light.',
    ),
    timeline: [
      { date: '2013-12-01', title: t('လွှတ်တင်', 'Launch'), body: t('Long March 3B နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Long March 3B.') },
      { date: '2013-12-14', title: t('ဆင်းသက်', 'Landing'), body: t('တရုတ် ပထမဆုံး လဆင်းသက်မှု ဖြစ်ပါတယ်။', 'China first lunar landing.') },
    ],
    instruments: [
      { name: t('Yutu စက်ရုပ်ကား', 'Yutu rover'), body: t('မြေပြင်ကို စူးစမ်းပြီး မြေအောက် ရေဒါနဲ့ ကြည့်ပါတယ်။', 'Explored with ground-penetrating radar.') },
      { name: t('ခရမ်းလွန် တယ်လီစကုပ်', 'Ultraviolet telescope'), body: t('လပေါ်ကနေ ကြယ်တွေကို စောင့်ကြည့်ပါတယ်။', 'Observed stars from the lunar surface.') },
    ],
    discoveries: [
      t('ဆင်းသက်ရာနေရာအောက်မှာ ချော်ရည်အလွှာများစွာ ရှိကြောင်း ရေဒါက ပြသခဲ့ပါတယ်။', 'Radar revealed multiple lava layers below the site.'),
      t('မြေသား ဖွဲ့စည်းပုံ အသစ်တွေ တိုင်းတာခဲ့ပါတယ်။', 'Measured new soil composition data.'),
    ],
    facts: [
      t('Yutu ဆိုတာ တရုတ်ဒဏ္ဍာရီက ကျောက်စိမ်းယုန် ဖြစ်ပါတယ်။', 'Yutu is the Jade Rabbit of Chinese legend.'),
      t('၁၉၇၆ နောက်ပိုင်း ပထမဆုံး နူးညံ့ဆင်းသက်မှု ဖြစ်ပါတယ်။', 'First soft landing since 1976.'),
    ],
    wiki: 'Chang%27e_3',
  }),
  craft({
    id: 'change-4',
    name: t('Chang\'e ၄ (Yutu-၂)', 'Chang\'e 4 (Yutu-2)'),
    agency: MOON_AGENCY_CNSA,
    launchDate: '2018-12-07',
    status: 'active',
    statusDetail: t('၂၀၁၉ ဇန်နဝါရီ ၃ တွင် အဝေးဘက်ခြမ်း ပထမဆုံး ဆင်းသက်မှု — Yutu-၂ အသက်အရှည်ဆုံး စက်ရုပ်ကား', 'First far-side landing 3 Jan 2019 — Yutu-2 is the longest-lived lunar rover'),
    bodies: ['moon'],
    overview: t(
      'Chang\'e ၄ ဟာ လရဲ့ အဝေးဘက်ခြမ်းမှာ ပထမဆုံး ဆင်းသက်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ အဝေးဘက်ခြမ်းက ကမ္ဘာနဲ့ တိုက်ရိုက် ဆက်သွယ်လို့ မရတာကြောင့် Queqiao ဆက်သွယ်ရေးဂြိုဟ်တုကို သုံးခဲ့ပါတယ်။\n\nYutu-၂ စက်ရုပ်ကားဟာ လပေါ်မှာ အသက်အရှည်ဆုံး စက်ရုပ်ကား ဖြစ်လာခဲ့ပါတယ်။',
      'Chang\'e 4 was the first spacecraft to land on the far side of the Moon. Because the far side cannot talk to Earth directly, it used the Queqiao relay satellite.\n\nIts Yutu-2 rover became the longest-lived lunar rover.',
    ),
    history: t(
      'Chang\'e ၄ ကို ၂၀၁၈ ဒီဇင်ဘာ ၇ ရက်မှာ လွှတ်တင်ပြီး ၂၀၁၉ ဇန်နဝါရီ ၃ ရက်မှာ Von Kármán မီးတောင်ပေါက်ခွက်ထဲ ဆင်းသက်ခဲ့ပါတယ်။ ဒီနေရာဟာ South Pole-Aitken ချိုင့်ဝှမ်းကြီးထဲမှာ ရှိပြီး ရှေးဟောင်း တိုက်မိမှုကြီးရဲ့ အမှတ်အသား ဖြစ်ပါတယ်။\n\nYutu-၂ က နှစ်ပေါင်းများစွာ မောင်းနှင်ပြီး မြေအောက် အလွှာတွေကို ရေဒါနဲ့ လေ့လာခဲ့ပါတယ်။ ဆင်းသက်ယာဉ်ထဲမှာ အပင်မျိုးစေ့တွေ စမ်းသပ်စိုက်ပျိုးခဲ့ပြီး ဝါပင်လေး ပေါက်ခဲ့ပါတယ် — လပေါ်မှာ ပထမဆုံး အပင်ပေါက်မှု ဖြစ်ပါတယ်။',
      'Chang\'e 4 launched on 7 December 2018 and landed in Von Kármán crater on 3 January 2019, inside the great South Pole-Aitken basin, scar of an ancient impact.\n\nYutu-2 drove for years, studying subsurface layers by radar. Seeds inside the lander sprouted a cotton plant — the first plant to grow on the Moon.',
    ),
    timeline: [
      { date: '2018-12-07', title: t('လွှတ်တင်', 'Launch'), body: t('Long March 3B နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Long March 3B.') },
      { date: '2019-01-03', title: t('အဝေးဘက်ခြမ်း ဆင်းသက်', 'Far-side landing'), body: t('သမိုင်းမှာ ပထမဆုံး ဖြစ်ပါတယ်။', 'First landing on the far side.') },
    ],
    instruments: [
      { name: t('Yutu-၂ စက်ရုပ်ကား', 'Yutu-2 rover'), body: t('မြေအောက် ရေဒါနဲ့ ကင်မရာတွေ ပါဝင်ပါတယ်။', 'Carries radar and cameras.') },
      { name: t('ရေဒီယို တယ်လီစကုပ် (NCLE)', 'Radio telescope (NCLE)'), body: t('အဝေးဘက်ခြမ်းရဲ့ တိတ်ဆိတ်မှုကို သုံးပြီး စကြဝဠာကို နားထောင်ပါတယ်။', 'Uses far-side quiet to listen to the universe.') },
      { name: t('ဇီဝစမ်းသပ်ခန်း', 'Biosphere experiment'), body: t('မျိုးစေ့တွေ စိုက်ပျိုးစမ်းသပ်ပါတယ်။', 'Grew seeds in a sealed container.') },
    ],
    discoveries: [
      t('အဝေးဘက်ခြမ်း မြေအောက်အလွှာတွေကို ပထမဆုံး လေ့လာခဲ့ပါတယ်။', 'First study of far-side subsurface layers.'),
      t('လပေါ်မှာ ပထမဆုံး အပင် ပေါက်ခဲ့ပါတယ်။', 'First plant sprouted on the Moon.'),
      t('South Pole-Aitken ချိုင့်ဝှမ်း ပစ္စည်းတွေကို လေ့လာခဲ့ပါတယ်။', 'Studied material from the South Pole-Aitken basin.'),
    ],
    facts: [
      t('Queqiao ဆက်သွယ်ရေးဂြိုဟ်တု လိုအပ်ခဲ့ပါတယ်။', 'It needed the Queqiao relay satellite.'),
      t('Yutu-၂ က အသက်အရှည်ဆုံး လစက်ရုပ်ကား ဖြစ်ပါတယ်။', 'Yutu-2 is the longest-lived lunar rover.'),
    ],
    wiki: 'Chang%27e_4',
  }),
  craft({
    id: 'change-5',
    name: t('Chang\'e ၅', 'Chang\'e 5'),
    agency: MOON_AGENCY_CNSA,
    launchDate: '2020-11-23',
    status: 'completed',
    statusDetail: t('နမူနာ ၁.၇ ကီလိုဂရမ် ၂၀၂၀ ဒီဇင်ဘာ ၁၆ တွင် ကမ္ဘာပြန်ရောက်', 'Returned 1.7 kg of samples on 16 December 2020'),
    bodies: ['moon'],
    overview: t(
      'Chang\'e ၅ ဟာ လမြေသား နမူနာတွေကို ကမ္ဘာကို ပြန်သယ်လာတဲ့ တရုတ်မစ်ရှင် ဖြစ်ပါတယ်။ ၁၉၇၆ နောက်ပိုင်း ပထမဆုံး လနမူနာ ပြန်သယ်မှု ဖြစ်ခဲ့ပါတယ်။',
      'Chang\'e 5 was the Chinese mission that brought lunar samples back to Earth, the first sample return since 1976.',
    ),
    history: t(
      'Chang\'e ၅ ကို ၂၀၂၀ နိုဝင်ဘာ ၂၃ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဆင်းသက်ယာဉ်က Oceanus Procellarum မှာ ဆင်းသက်ပြီး မြေတူးကာ နမူနာ စုဆောင်းခဲ့ပါတယ်။ အပေါ်တက်ယာဉ်က ပတ်လမ်းထဲ ပြန်တက်ပြီး ပြန်ဝင်ယာဉ်နဲ့ ဆုံခဲ့ပါတယ် — လပတ်လမ်းထဲမှာ ပထမဆုံး အလိုအလျောက် ဆုံတွေ့မှု ဖြစ်ပါတယ်။\n\nနမူနာ ၁.၇၃၁ ကီလိုဂရမ် ကမ္ဘာကို ပြန်ရောက်ခဲ့ပြီး ကျောက်တွေရဲ့ သက်တမ်းက နှစ်သန်း ၂,၀၀၀ ခန့် ဖြစ်ကြောင်း တွေ့ရှိခဲ့ပါတယ် — Apollo နမူနာတွေထက် ပိုငယ်ပါတယ်။',
      'Chang\'e 5 launched on 23 November 2020. The lander touched down in Oceanus Procellarum, drilled and scooped samples. The ascent vehicle rose and docked in lunar orbit — the first automated rendezvous there.\n\nIt returned 1.731 kg of samples. The rocks proved about 2 billion years old, younger than Apollo samples.',
    ),
    timeline: [
      { date: '2020-11-23', title: t('လွှတ်တင်', 'Launch'), body: t('Long March 5 နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Long March 5.') },
      { date: '2020-12-01', title: t('ဆင်းသက်', 'Landing'), body: t('နမူနာ စုဆောင်းမှု စတင်ပါတယ်။', 'Begins collecting samples.') },
      { date: '2020-12-16', title: t('ကမ္ဘာ ပြန်ရောက်', 'Earth return'), body: t('နမူနာတွေ မွန်ဂိုလီးယားမှာ ဆင်းသက်ပါတယ်။', 'Samples land in Inner Mongolia.') },
    ],
    instruments: [
      { name: t('မြေတူးစက်နဲ့ လက်တံ', 'Drill and scoop arm'), body: t('မြေအောက် ၂ မီတာအထိ တူးပြီး နမူနာ စုဆောင်းပါတယ်။', 'Drilled up to 2 m and scooped samples.') },
      { name: t('ကင်မရာများနဲ့ မြေပုံကိရိယာ', 'Cameras and spectrometer'), body: t('ဆင်းသက်ရာနေရာကို လေ့လာပါတယ်။', 'Studied the landing site.') },
    ],
    discoveries: [
      t('လမီးတောင်လှုပ်ရှားမှုက နှစ်သန်း ၂,၀၀၀ အထိ ဆက်ရှိခဲ့ကြောင်း ပြသခဲ့ပါတယ်။', 'Showed lunar volcanism lasted until 2 billion years ago.'),
      t('နမူနာတွေမှာ ရေမော်လီကျူး လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found signs of water molecules in samples.'),
    ],
    facts: [
      t('လပတ်လမ်းထဲမှာ အလိုအလျောက် ဆုံတွေ့မှု ပထမဆုံး လုပ်ခဲ့ပါတယ်။', 'First automated rendezvous in lunar orbit.'),
      t('နမူနာ ၁.၇၃၁ ကီလိုဂရမ် ပြန်သယ်လာခဲ့ပါတယ်။', 'Returned 1.731 kg of samples.'),
    ],
    wiki: 'Chang%27e_5',
  }),
  craft({
    id: 'change-6',
    name: t('Chang\'e ၆', 'Chang\'e 6'),
    agency: MOON_AGENCY_CNSA,
    launchDate: '2024-05-03',
    status: 'completed',
    statusDetail: t('အဝေးဘက်ခြမ်း နမူနာများ ၂၀၂၄ ဇွန် ၂၅ တွင် ကမ္ဘာပြန်ရောက်', 'Far-side samples returned 25 June 2024'),
    bodies: ['moon'],
    overview: t(
      'Chang\'e ၆ ဟာ လရဲ့ အဝေးဘက်ခြမ်းက နမူနာတွေကို ပထမဆုံး ပြန်သယ်လာတဲ့ မစ်ရှင် ဖြစ်ပါတယ်။ South Pole-Aitken ချိုင့်ဝှမ်းထဲက Apollo မီးတောင်ပေါက်ခွက်မှာ ဆင်းသက်ခဲ့ပါတယ်။',
      'Chang\'e 6 was the first mission to return samples from the far side of the Moon, landing in Apollo crater inside the South Pole-Aitken basin.',
    ),
    history: t(
      'Chang\'e ၆ ကို ၂၀၂၄ မေ ၃ ရက်မှာ လွှတ်တင်ပြီး ဇွန် ၁ ရက်မှာ အဝေးဘက်ခြမ်းမှာ ဆင်းသက်ခဲ့ပါတယ်။ Queqiao-၂ ဆက်သွယ်ရေးဂြိုဟ်တုကို သုံးခဲ့ပါတယ်။ နမူနာ ၁.၉၃၅ ကီလိုဂရမ် စုဆောင်းပြီး ဇွန် ၂၅ ရက်မှာ ကမ္ဘာကို ပြန်ရောက်ခဲ့ပါတယ်။\n\nဒီနမူနာတွေက လရဲ့ နှစ်ခြမ်း ဘာကြောင့် ကွာခြားလဲဆိုတာနဲ့ ရှေးဟောင်း တိုက်မိမှုကြီးအကြောင်း နားလည်ဖို့ ကူညီပေးမှာ ဖြစ်ပါတယ်။',
      'Chang\'e 6 launched on 3 May 2024 and landed on the far side on 1 June, using the Queqiao-2 relay satellite. It collected 1.935 kg of samples, returned to Earth on 25 June.\n\nThe samples should help explain why the two sides of the Moon differ and what the ancient giant impact did.',
    ),
    timeline: [
      { date: '2024-05-03', title: t('လွှတ်တင်', 'Launch'), body: t('Long March 5 နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Long March 5.') },
      { date: '2024-06-01', title: t('အဝေးဘက်ခြမ်း ဆင်းသက်', 'Far-side landing'), body: t('နမူနာ စုဆောင်းပါတယ်။', 'Collects samples.') },
      { date: '2024-06-25', title: t('ကမ္ဘာ ပြန်ရောက်', 'Earth return'), body: t('အဝေးဘက်ခြမ်း နမူနာတွေ ပထမဆုံး ရောက်ရှိပါတယ်။', 'First far-side samples reach Earth.') },
    ],
    instruments: [
      { name: t('မြေတူးစက်နဲ့ လက်တံ', 'Drill and scoop arm'), body: t('နမူနာ စုဆောင်းပါတယ်။', 'Collected samples.') },
      { name: t('နိုင်ငံတကာ ကိရိယာများ', 'International payloads'), body: t('ပြင်သစ်၊ အီတလီ၊ ဆွီဒင်နဲ့ ပါကစ္စတန် ကိရိယာတွေ ပါဝင်ပါတယ်။', 'Payloads from France, Italy, Sweden and Pakistan.') },
    ],
    discoveries: [
      t('အဝေးဘက်ခြမ်း နမူနာတွေ ပထမဆုံး ရရှိခဲ့ပါတယ်။', 'First samples from the far side.') ,
      t('South Pole-Aitken ချိုင့်ဝှမ်း သက်တမ်းကို တိုင်းတာနိုင်မှာ ဖြစ်ပါတယ်။', 'Samples can date the South Pole-Aitken basin.') ,
    ],
    facts: [
      t('နမူနာ ၁.၉၃၅ ကီလိုဂရမ် ပြန်သယ်လာခဲ့ပါတယ်။', 'Returned 1.935 kg of samples.'),
      t('Queqiao-၂ ဆက်သွယ်ရေးဂြိုဟ်တု သုံးခဲ့ပါတယ်။', 'Used the Queqiao-2 relay satellite.'),
    ],
    wiki: 'Chang%27e_6',
  }),
  craft({
    id: 'chandrayaan-3',
    name: t('Chandrayaan-၃ (Vikram နှင့် Pragyan)', 'Chandrayaan-3 (Vikram and Pragyan)'),
    agency: t('ISRO (အိန္ဒိယ)', 'ISRO (India)'),
    launchDate: '2023-07-14',
    status: 'completed',
    statusDetail: t('၂၀၂၃ ဩဂုတ် ၂၃ တွင် တောင်ဝင်ရိုးစွန်းဒေသ ပထမဆုံး ဆင်းသက်မှု', 'First south polar landing, 23 August 2023'),
    bodies: ['moon'],
    overview: t(
      'Chandrayaan-၃ ဟာ လရဲ့ တောင်ဝင်ရိုးစွန်းဒေသမှာ ပထမဆုံး ဆင်းသက်ခဲ့တဲ့ မစ်ရှင် ဖြစ်ပြီး အိန္ဒိယကို လပေါ် နူးညံ့စွာ ဆင်းသက်နိုင်တဲ့ စတုတ္ထမြောက် နိုင်ငံ ဖြစ်စေခဲ့ပါတယ်။ Vikram ဆင်းသက်ယာဉ်နဲ့ Pragyan စက်ရုပ်ကား ပါဝင်ပါတယ်။',
      'Chandrayaan-3 was the first mission to land in the south polar region of the Moon, making India the fourth country to soft-land there. It carried the Vikram lander and Pragyan rover.',
    ),
    history: t(
      'Chandrayaan-၂ ရဲ့ ဆင်းသက်ယာဉ် ပျက်ကျခဲ့ပြီးနောက် အိန္ဒိယက ဒီဇိုင်းကို ပြင်ဆင်ပြီး Chandrayaan-၃ ကို ၂၀၂၃ ဇူလိုင် ၁၄ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဩဂုတ် ၂၃ ရက်မှာ တောင်ဝင်ရိုးစွန်းကနေ ၆၀၀ ကီလိုမီတာခန့်အကွာမှာ ဆင်းသက်ခဲ့ပါတယ်။ ဆင်းသက်ရာနေရာကို Shiv Shakti လို့ နာမည်ပေးခဲ့ပါတယ်။\n\nPragyan စက်ရုပ်ကားက မြေသား ဖွဲ့စည်းပုံ တိုင်းတာပြီး ဆာလဖာ ရှိကြောင်း အတည်ပြုခဲ့ပါတယ်။ Vikram က ခုန်တက်စမ်းသပ်မှုတစ်ခုလည်း လုပ်ခဲ့ပါတယ်။ နှစ်စင်းစလုံးက လညကို မခံနိုင်ဘဲ ရပ်ဆိုင်းသွားခဲ့ပါတယ်။',
      'After the Chandrayaan-2 lander crashed, India redesigned and launched Chandrayaan-3 on 14 July 2023. On 23 August it landed about 600 km from the south pole, at a site named Shiv Shakti.\n\nThe Pragyan rover measured soil composition and confirmed sulfur. Vikram also performed a hop test. Neither survived the lunar night.',
    ),
    timeline: [
      { date: '2023-07-14', title: t('လွှတ်တင်', 'Launch'), body: t('LVM3 ဒုံးပျံနဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an LVM3 rocket.') },
      { date: '2023-08-23', title: t('တောင်ဝင်ရိုးစွန်းဒေသ ဆင်းသက်', 'South polar landing'), body: t('ပထမဆုံး တောင်ဝင်ရိုးစွန်းဒေသ ဆင်းသက်မှု ဖြစ်ပါတယ်။', 'First landing in the south polar region.') },
      { date: '2023-09-03', title: t('ခုန်တက် စမ်းသပ်မှု', 'Hop test'), body: t('Vikram က အင်ဂျင်ပြန်ဖွင့်ပြီး ခုန်တက်ပါတယ်။', 'Vikram fires its engines and hops.') },
    ],
    instruments: [
      { name: t('Pragyan စက်ရုပ်ကား', 'Pragyan rover'), body: t('မြေသား ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured soil composition.') },
      { name: t('ChaSTE အပူချိန်ကိရိယာ', 'ChaSTE thermal probe'), body: t('မြေအောက် အပူချိန် တိုင်းတာပါတယ်။', 'Measured subsurface temperature.') },
      { name: t('ILSA ငလျင်တိုင်းကိရိယာ', 'ILSA seismometer'), body: t('လငလျင်တွေ နားထောင်ပါတယ်။', 'Listened for moonquakes.') },
    ],
    discoveries: [
      t('တောင်ဝင်ရိုးစွန်းဒေသ မြေသားမှာ ဆာလဖာ ရှိကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed sulfur in south polar soil.'),
      t('မြေအောက် အပူချိန် ပရိုဖိုင်ကို ပထမဆုံး တိုင်းတာခဲ့ပါတယ်။', 'First subsurface temperature profile there.'),
    ],
    facts: [
      t('ဆင်းသက်ရာနေရာကို Shiv Shakti လို့ နာမည်ပေးထားပါတယ်။', 'The landing site is named Shiv Shakti.'),
      t('အိန္ဒိယဟာ လပေါ် နူးညံ့စွာ ဆင်းသက်နိုင်တဲ့ စတုတ္ထမြောက် နိုင်ငံ ဖြစ်ပါတယ်။', 'India became the fourth country to soft-land on the Moon.'),
    ],
    wiki: 'Chandrayaan-3',
    sources: [{ label: 'ISRO — Chandrayaan-3', url: 'https://www.isro.gov.in/Chandrayaan3.html' }],
  }),
  craft({
    id: 'slim',
    name: t('SLIM (ဂျပန်)', 'SLIM (Japan)'),
    agency: t('JAXA (ဂျပန်)', 'JAXA (Japan)'),
    launchDate: '2023-09-06',
    status: 'completed',
    statusDetail: t('၂၀၂၄ ဇန်နဝါရီ ၁၉ တွင် ပစ်မှတ်အနီး တိကျစွာ ဆင်းသက်', 'Pinpoint landing 19 January 2024'),
    bodies: ['moon'],
    overview: t(
      'SLIM ဟာ ဂျပန်ရဲ့ ပထမဆုံး လဆင်းသက်ယာဉ် ဖြစ်ပြီး ပစ်မှတ်နေရာကနေ မီတာ ၁၀၀ အတွင်း တိကျစွာ ဆင်းသက်ဖို့ ဒီဇိုင်းထုတ်ထားပါတယ်။ တကယ်တမ်းမှာ ပစ်မှတ်ကနေ ၅၅ မီတာခန့်အကွာမှာ ဆင်းသက်နိုင်ခဲ့ပါတယ်။',
      'SLIM was Japan first lunar lander, designed to land within 100 metres of its target. It touched down about 55 metres from the aim point.',
    ),
    history: t(
      'SLIM ကို ၂၀၂၃ စက်တင်ဘာ ၆ ရက်မှာ လွှတ်တင်ပြီး ၂၀၂၄ ဇန်နဝါရီ ၁၉ ရက်မှာ Shioli မီးတောင်ပေါက်ခွက်အနီး ဆင်းသက်ခဲ့ပါတယ်။ အင်ဂျင်တစ်ခု ပျက်စီးသွားတာကြောင့် ယာဉ်က ဇောက်ထိုး ဖြစ်သွားပြီး ဆိုလာပြားတွေက နေဘက် မလှည့်နိုင်ခဲ့ပါဘူး။\n\nဒါပေမဲ့ နေရောင်ခြည် ဦးတည်ချက် ပြောင်းလာတဲ့အခါ ပြန်အသက်ဝင်လာပြီး လည သုံးကြိမ်အထိ ခံနိုင်ခဲ့ပါတယ် — ဒီဇိုင်းထက် အများကြီး ပိုခံခဲ့ပါတယ်။ စက်ရုပ်ငယ်နှစ်စင်းကိုလည်း လွှတ်ချခဲ့ပါတယ်။',
      'SLIM launched on 6 September 2023 and landed near Shioli crater on 19 January 2024. A damaged engine left it upside down with solar panels facing away from the Sun.\n\nYet as sunlight shifted it revived, surviving three lunar nights — far beyond its design. It also released two small rovers.',
    ),
    timeline: [
      { date: '2023-09-06', title: t('လွှတ်တင်', 'Launch'), body: t('H-IIA နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an H-IIA.') },
      { date: '2024-01-19', title: t('ဆင်းသက်', 'Landing'), body: t('ပစ်မှတ်ကနေ ၅၅ မီတာခန့်အကွာမှာ ဆင်းသက်ပါတယ်။', 'Lands about 55 m from target.') },
      { date: '2024-04-01', title: t('လည သုံးကြိမ် ခံ', 'Survives three nights'), body: t('မျှော်လင့်ထားတာထက် ကြာကြာ အသက်ရှင်ပါတယ်။', 'Outlives expectations through three nights.') },
    ],
    instruments: [
      { name: t('MBC အနီအောက်ကင်မရာ', 'MBC spectral camera'), body: t('ကျောက်တွေ ဖွဲ့စည်းပုံ လေ့လာပါတယ်။', 'Studied rock composition.') },
      { name: t('LEV စက်ရုပ်ငယ်များ', 'LEV mini rovers'), body: t('ဆင်းသက်ရာနေရာကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Photographed the landing site.') },
    ],
    discoveries: [
      t('တိကျတဲ့ ဆင်းသက်မှု နည်းပညာကို သက်သေပြခဲ့ပါတယ်။', 'Demonstrated pinpoint landing technology.'),
      t('လအတွင်းပိုင်းက လာနိုင်တဲ့ ကျောက်တွေ လေ့လာခဲ့ပါတယ်။', 'Studied rocks possibly from the lunar interior.'),
    ],
    facts: [
      t('ယာဉ်က ဇောက်ထိုး ဆင်းသက်ခဲ့ပါတယ်။', 'It landed upside down.'),
      t('ဂျပန်ဟာ လပေါ် နူးညံ့စွာ ဆင်းသက်နိုင်တဲ့ ပဉ္စမမြောက် နိုင်ငံ ဖြစ်ပါတယ်။', 'Japan became the fifth country to soft-land on the Moon.'),
    ],
    wiki: 'Smart_Lander_for_Investigating_Moon',
  }),
  craft({
    id: 'odysseus',
    name: t('Odysseus (IM-၁)', 'Odysseus (IM-1)'),
    agency: t('Intuitive Machines (အမေရိကန် ကုမ္ပဏီ) / NASA CLPS', 'Intuitive Machines (US company) / NASA CLPS'),
    launchDate: '2024-02-15',
    status: 'completed',
    statusDetail: t('၂၀၂၄ ဖေဖော်ဝါရီ ၂၂ တွင် ဆင်းသက် — ပထမဆုံး စီးပွားဖြစ် လဆင်းသက်မှု', 'Landed 22 February 2024 — first commercial lunar landing'),
    bodies: ['moon'],
    overview: t(
      'Odysseus ဟာ ပုဂ္ဂလိကကုမ္ပဏီတစ်ခုက တည်ဆောက်ပြီး လပေါ် ဆင်းသက်ခဲ့တဲ့ ပထမဆုံး ယာဉ် ဖြစ်ပါတယ်။ Apollo ၁၇ နောက်ပိုင်း အမေရိကန် ယာဉ်တစ်စင်း ပထမဆုံး လဆင်းသက်မှုလည်း ဖြစ်ပါတယ်။\n\nဆင်းသက်စဉ်မှာ ခြေထောက်တစ်ချောင်း ကျိုးပြီး ယာဉ်က ဘေးတိုက် လဲသွားခဲ့ပေမဲ့ အချက်အလက်တွေ ပို့နိုင်ခဲ့ပါတယ်။',
      'Odysseus was the first privately built spacecraft to land on the Moon, and the first American landing since Apollo 17.\n\nA landing leg broke and it tipped onto its side, yet it still returned data.',
    ),
    history: t(
      'Odysseus ကို Intuitive Machines ကုမ္ပဏီက NASA ရဲ့ CLPS အစီအစဉ်အောက်မှာ တည်ဆောက်ခဲ့ပြီး ၂၀၂၄ ဖေဖော်ဝါရီ ၁၅ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဖေဖော်ဝါရီ ၂၂ ရက်မှာ တောင်ဝင်ရိုးစွန်းအနီး Malapert A မီးတောင်ပေါက်ခွက်အနီး ဆင်းသက်ခဲ့ပါတယ်။\n\nအမြင့်တိုင်းကိရိယာ ပြဿနာကြောင့် ဆင်းသက်မှု ကြမ်းတမ်းခဲ့ပြီး ယာဉ်က လဲသွားခဲ့ပါတယ်။ ဒါပေမဲ့ ခြောက်ရက်ကြာ အချက်အလက်တွေ ပို့နိုင်ခဲ့ပါတယ်။',
      'Odysseus was built by Intuitive Machines under NASA CLPS programme and launched on 15 February 2024. On 22 February it landed near Malapert A crater near the south pole.\n\nAn altimeter problem made the landing hard and it tipped over, but it transmitted for six days.',
    ),
    timeline: [
      { date: '2024-02-15', title: t('လွှတ်တင်', 'Launch'), body: t('Falcon 9 နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Falcon 9.') },
      { date: '2024-02-22', title: t('ဆင်းသက်', 'Landing'), body: t('ပထမဆုံး စီးပွားဖြစ် လဆင်းသက်မှု ဖြစ်ပါတယ်။', 'First commercial lunar landing.') },
    ],
    instruments: [
      { name: t('NASA ကိရိယာများ', 'NASA payloads'), body: t('လမ်းညွှန်မှုနဲ့ မျက်နှာပြင် လေ့လာရေး ကိရိယာတွေ ပါဝင်ပါတယ်။', 'Navigation and surface science payloads.') },
      { name: t('EagleCam ကင်မရာ', 'EagleCam'), body: t('ဆင်းသက်မှုကို ဓာတ်ပုံရိုက်ဖို့ ရည်ရွယ်ခဲ့ပါတယ်။', 'Intended to image the landing.') },
    ],
    discoveries: [
      t('စီးပွားဖြစ် လဆင်းသက်မှု ဖြစ်နိုင်ကြောင်း သက်သေပြခဲ့ပါတယ်။', 'Proved commercial lunar landing is possible.'),
      t('တောင်ဝင်ရိုးစွန်းဒေသ အချက်အလက်တွေ ရရှိခဲ့ပါတယ်။', 'Returned south polar region data.'),
    ],
    facts: [
      t('ယာဉ်က ဘေးတိုက် လဲပြီး အလုပ်လုပ်ခဲ့ပါတယ်။', 'It worked while lying on its side.'),
      t('Apollo ၁၇ နောက်ပိုင်း ပထမဆုံး အမေရိကန် လဆင်းသက်မှု ဖြစ်ပါတယ်။', 'First American landing since Apollo 17.'),
    ],
    wiki: 'Intuitive_Machines_Nova-C',
  }),
  craft({
    id: 'blue-ghost',
    name: t('Blue Ghost (ဘလူး ဂို့စ်)', 'Blue Ghost Mission 1'),
    agency: t('Firefly Aerospace (အမေရိကန် ကုမ္ပဏီ) / NASA CLPS', 'Firefly Aerospace (US company) / NASA CLPS'),
    launchDate: '2025-01-15',
    status: 'completed',
    statusDetail: t('၂၀၂၅ မတ် ၂ တွင် Mare Crisium မှာ တည့်မတ်စွာ ဆင်းသက်', 'Upright landing in Mare Crisium, 2 March 2025'),
    bodies: ['moon'],
    overview: t(
      'Blue Ghost ဟာ Firefly Aerospace ရဲ့ လဆင်းသက်ယာဉ် ဖြစ်ပြီး NASA ကိရိယာ ၁၀ ခု သယ်ဆောင်သွားခဲ့ပါတယ်။ Mare Crisium မှာ တည့်မတ်စွာ ဆင်းသက်ပြီး လတစ်ရက် အပြည့် (ကမ္ဘာရက် ၁၄ ရက်ခန့်) အလုပ်လုပ်ခဲ့ပါတယ်။',
      'Blue Ghost was Firefly Aerospace lunar lander carrying ten NASA payloads. It landed upright in Mare Crisium and worked for a full lunar day, about 14 Earth days.',
    ),
    history: t(
      'Blue Ghost ကို ၂၀၂၅ ဇန်နဝါရီ ၁၅ ရက်မှာ လွှတ်တင်ပြီး မတ် ၂ ရက်မှာ Mons Latreille အနီး ဆင်းသက်ခဲ့ပါတယ်။ မြေတူးစမ်းသပ်မှု၊ ဖုန်မှုန် လေ့လာမှုနဲ့ လမ်းညွှန်မှု စမ်းသပ်မှုတွေ လုပ်ဆောင်ခဲ့ပါတယ်။\n\nနေဝင်ချိန်မှာ မျက်နှာပြင်အနီး ဖုန်မှုန်တွေ လွင့်နေတာကို ဓာတ်ပုံရိုက်ခဲ့ပြီး လည ဝင်လာတဲ့အခါ ရပ်ဆိုင်းသွားခဲ့ပါတယ်။ ဒါဟာ စီးပွားဖြစ် ဆင်းသက်မှုတွေထဲမှာ အအောင်မြင်ဆုံး တစ်ခုအဖြစ် သတ်မှတ်ကြပါတယ်။',
      'Blue Ghost launched on 15 January 2025 and landed near Mons Latreille on 2 March. It drilled into the surface, studied dust and tested navigation.\n\nAt sunset it imaged dust levitating near the surface, then shut down as lunar night fell. It is regarded as one of the most successful commercial landings.',
    ),
    timeline: [
      { date: '2025-01-15', title: t('လွှတ်တင်', 'Launch'), body: t('Falcon 9 နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Falcon 9.') },
      { date: '2025-03-02', title: t('ဆင်းသက်', 'Landing'), body: t('Mare Crisium မှာ တည့်မတ်စွာ ဆင်းသက်ပါတယ်။', 'Upright landing in Mare Crisium.') },
      { date: '2025-03-16', title: t('နေဝင် / ရပ်ဆိုင်း', 'Sunset shutdown'), body: t('လတစ်ရက် ပြည့်ပြီး ရပ်ဆိုင်းပါတယ်။', 'Ends after a full lunar day.') },
    ],
    instruments: [
      { name: t('မြေတူးကိရိယာ (LISTER)', 'LISTER drill'), body: t('မြေအောက် အပူစီးဆင်းမှု တိုင်းတာပါတယ်။', 'Measured subsurface heat flow.') },
      { name: t('ဖုန်မှုန် ကိရိယာ (LEXI / EDS)', 'Dust instruments (LEXI / EDS)'), body: t('လဖုန်မှုန် အပြုအမူ လေ့လာပါတယ်။', 'Studied lunar dust behaviour.') },
      { name: t('လမ်းညွှန်မှု စမ်းသပ်ကိရိယာ (LuGRE)', 'LuGRE navigation experiment'), body: t('ကမ္ဘာဂြိုဟ်တု အချက်ပြမှုတွေကို လပေါ်မှာ သုံးနိုင်လား စမ်းသပ်ပါတယ်။', 'Tested using Earth satellite signals at the Moon.') },
    ],
    discoveries: [
      t('မြေအောက် အပူစီးဆင်းမှုကို တိုင်းတာခဲ့ပါတယ်။', 'Measured subsurface heat flow.'),
      t('နေဝင်ချိန် ဖုန်မှုန် လွင့်မှုကို ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။', 'Imaged dust levitation at sunset.'),
      t('GPS အချက်ပြမှုတွေကို လအကွာအဝေးမှာ ဖမ်းယူနိုင်ကြောင်း ပြသခဲ့ပါတယ်။', 'Showed GPS signals can be tracked at lunar distance.'),
    ],
    facts: [
      t('NASA ကိရိယာ ၁၀ ခု သယ်ဆောင်သွားခဲ့ပါတယ်။', 'It carried ten NASA payloads.'),
      t('လတစ်ရက် အပြည့် အလုပ်လုပ်ခဲ့ပါတယ်။', 'It operated for a full lunar day.'),
    ],
    wiki: 'Blue_Ghost_Mission_1',
  }),
];

export const MOON_CRAFT_BY_ID: Record<string, OuterCraft> = Object.fromEntries(
  MOON_CRAFT.map((c) => [c.id, c]),
);

export const MOON_CRAFT_IDS: string[] = MOON_CRAFT.map((c) => c.id);

/** All new craft content in this file (outer bodies + Moon surface). */

// Extra NASA-model craft added at integration (real GLBs downloaded v4.0).
const extraCraft = (
  id: string, nameEn: string, nameMy: string, launchDate: string,
  status: OuterCraftStatus, bodies: OuterCraft['bodies'],
  overviewEn: string, overviewMy: string, historyEn: string, historyMy: string,
  wiki: string,
): OuterCraft => craft({
  id, name: t(nameMy, nameEn), agency: NASA, launchDate, status,
  statusDetail: t(overviewMy.split('.')[0] + '။', overviewEn.split('.')[0] + '.'),
  bodies,
  overview: t(overviewMy, overviewEn),
  history: t(historyMy, historyEn),
  timeline: [{ date: launchDate, title: t('လွှတ်တင်ခြင်း', 'Launch'), body: t(overviewMy, overviewEn) }],
  instruments: [{ name: t('သိပ္ပံကိရိယာများ', 'Science instruments'), body: t(historyMy, historyEn) }],
  discoveries: [t(overviewMy, overviewEn)],
  facts: [t(historyMy, historyEn)],
  wiki,
});

export const EXTRA_CRAFT: OuterCraft[] = [
  extraCraft('galileo-probe', 'Galileo Probe', 'Galileo စူးစမ်းယာဉ်', '1989-10-18', 'completed', ['jupiter'],
    'The Galileo probe plunged into Jupiter on 7 December 1995, the first craft to sample a giant planet atmosphere directly. It fell for 58 minutes through winds of 500 km/h before heat and pressure destroyed it.',
    'Galileo စူးစမ်းယာဉ်ဟာ ၁၉၉၅ ဒီဇင်ဘာ ၇ တွင် ကြာသပတေးဂြိုဟ်လေထုထဲ ဆင်းသက်ပြီး ဧရာမဂြိုဟ်လေထုကို ပထမဆုံး တိုက်ရိုက် တိုင်းတာခဲ့ပါတယ်။ တစ်နာရီ ၅၀၀ ကီလိုမီတာ လေပြင်းတွေထဲမှာ ၅၈ မိနစ် ကျဆင်းပြီးနောက် အပူနဲ့ ဖိအားကြောင့် ပျက်စီးသွားခဲ့ပါတယ်။',
    'It found far less water and far stronger winds than expected, showing Jupiter weather is driven from deep inside. Its heat shield endured temperatures hotter than the surface of the Sun.',
    'မျှော်လင့်ထားတာထက် ရေပမာဏ နည်းပြီး လေပြင်း ပိုအားကောင်းတာကို တွေ့ခဲ့တာကြောင့် ကြာသပတေးဂြိုဟ်ရဲ့ ရာသီဥတုဟာ အတွင်းပိုင်းနက်နက်က မောင်းနှင်နေကြောင်း ပြသခဲ့ပါတယ်။ အပူကာအမိုးဟာ နေမျက်နှာပြင်ထက် ပူတဲ့ အပူချိန်ကို ခံခဲ့ရပါတယ်။',
    'Galileo_Probe'),
  extraCraft('sdo', 'Solar Dynamics Observatory (SDO)', 'နေဒိုင်းနမစ် စောင့်ကြည့်ယာဉ် (SDO)', '2010-02-11', 'active', ['sun'],
    'SDO watches the Sun continuously from geosynchronous orbit, imaging its surface and atmosphere every 12 seconds in many wavelengths. It has transformed space-weather forecasting since 2010.',
    'SDO ဟာ ကမ္ဘာနဲ့ အတူလှည့်ပတ်လမ်းကနေ နေကို မပြတ် စောင့်ကြည့်ပြီး ၁၂ စက္ကန့်တိုင်း လှိုင်းအလျားမျိုးစုံနဲ့ ဓာတ်ပုံရိုက်နေပါတယ်။ ၂၀၁၀ ကတည်းက အာကာသရာသီဥတု ခန့်မှန်းချက်ကို ပြောင်းလဲပေးခဲ့ပါတယ်။',
    'Its AIA and HMI instruments track sunspots, flares and the magnetic field beneath the surface, sending down about 1.5 terabytes of data every day.',
    'AIA နဲ့ HMI ကိရိယာတွေက နေအစက်များ၊ မီးတောက်ပေါက်ကွဲမှုများနဲ့ မျက်နှာပြင်အောက် သံလိုက်စက်ကွင်းကို ခြေရာခံပြီး နေ့တိုင်း အချက်အလက် ၁.၅ တယ်ရာဘိုက် ခန့် ပို့နေပါတယ်။',
    'Solar_Dynamics_Observatory'),
  extraCraft('hinode', 'Hinode (Solar-B)', 'Hinode နေလေ့လာယာဉ်', '2006-09-22', 'active', ['sun'],
    'Hinode is a JAXA-led solar observatory with NASA and UK instruments, studying how the Sun magnetic field creates its hot corona and drives eruptions.',
    'Hinode ဟာ JAXA ဦးဆောင်ပြီး NASA နဲ့ ဗြိတိန် ကိရိယာတွေ ပါဝင်တဲ့ နေစောင့်ကြည့်ယာဉ် ဖြစ်ပြီး နေရဲ့ သံလိုက်စက်ကွင်းက ပူပြင်းတဲ့ ကိုရိုနာကို ဘယ်လို ဖန်တီးပြီး ပေါက်ကွဲမှုတွေ မောင်းနှင်သလဲ လေ့လာနေပါတယ်။',
    'Its Solar Optical Telescope resolves magnetic features only a few hundred kilometres across, revealing waves and jets that may heat the corona to millions of degrees.',
    'နေအလင်းတယ်လီစကုပ်က ကီလိုမီတာ ရာဂဏန်းသာ ကျယ်တဲ့ သံလိုက်အင်္ဂါရပ်တွေကို မြင်နိုင်ပြီး ကိုရိုနာကို ဒီဂရီ သန်းချီ ပူစေနိုင်တဲ့ လှိုင်းတွေနဲ့ ဂျက်တွေကို ဖော်ထုတ်ခဲ့ပါတယ်။',
    'Hinode'),
  extraCraft('ace', 'Advanced Composition Explorer (ACE)', 'ACE အမှုန်ဖွဲ့စည်းပုံ လေ့လာယာဉ်', '1997-08-25', 'active', ['sun'],
    'ACE sits at the Sun-Earth L1 point sampling the solar wind and cosmic rays, giving about an hour of warning before solar storms reach Earth.',
    'ACE ဟာ နေ-ကမ္ဘာ L1 နေရာမှာ နေလေနဲ့ စကြဝဠာရောင်ခြည်တွေကို နမူနာယူနေပြီး နေမုန်တိုင်းတွေ ကမ္ဘာဆီ မရောက်ခင် တစ်နာရီခန့် ကြိုတင် သတိပေးနိုင်ပါတယ်။',
    'Launched in 1997 for a five-year mission, it has worked for nearly three decades and measured the composition of solar, interplanetary and galactic particles.',
    '၁၉၉၇ မှာ ငါးနှစ်မစ်ရှင်အဖြစ် လွှတ်တင်ခဲ့ပေမဲ့ ဆယ်စုနှစ် သုံးခုနီးပါး အလုပ်လုပ်နေပြီး နေ၊ ဂြိုဟ်ကြားနဲ့ ဂလက်ဆီ အမှုန်တွေရဲ့ ဖွဲ့စည်းပုံကို တိုင်းတာခဲ့ပါတယ်။',
    'Advanced_Composition_Explorer'),
  extraCraft('ibex', 'Interstellar Boundary Explorer (IBEX)', 'IBEX ကြယ်ကြားနယ်နိမိတ် လေ့လာယာဉ်', '2008-10-19', 'active', ['sun'],
    'IBEX maps the edge of the heliosphere — the bubble the solar wind blows around the Solar System — by detecting energetic neutral atoms flying in from the boundary.',
    'IBEX ဟာ နေလေက နေအဖွဲ့အစည်းပတ်လည်မှာ ဖောင်းထားတဲ့ ပူဖောင်းရဲ့ အစွန်းကို မြေပုံဆွဲနေပြီး နယ်နိမိတ်ကနေ ပျံဝင်လာတဲ့ စွမ်းအင်မြင့် ကြားနေအက်တမ်တွေကို ဖမ်းယူတိုင်းတာပါတယ်။',
    'In 2009 it discovered a mysterious bright ribbon across the sky, a structure no model had predicted, still being explained today.',
    '၂၀၀၉ မှာ ကောင်းကင်တစ်ခွင် တောက်ပတဲ့ ဖဲကြိုးပုံစံကို ရှာဖွေတွေ့ရှိခဲ့ပြီး ဘယ်ပုံစံကမှ ကြိုမခန့်မှန်းခဲ့တဲ့ ဒီဖွဲ့စည်းပုံကို ဒီနေ့ထိ ရှင်းပြနေဆဲ ဖြစ်ပါတယ်။',
    'Interstellar_Boundary_Explorer'),
  extraCraft('lro', 'Lunar Reconnaissance Orbiter (LRO)', 'လပတ်လမ်း စောင့်ကြည့်ယာဉ် (LRO)', '2009-06-18', 'active', ['moon'],
    'LRO has mapped the Moon in extraordinary detail since 2009, imaging polar craters where water ice hides and photographing the Apollo landing sites from orbit.',
    'LRO ဟာ ၂၀၀၉ ကတည်းက လကို အလွန်အသေးစိတ် မြေပုံဆွဲနေပြီး ရေခဲ ပုန်းခိုနေတဲ့ ဝင်ရိုးစွန်း မီးတောင်ပေါက်ခွက်တွေနဲ့ Apollo ဆင်းသက်ရာနေရာတွေကို ပတ်လမ်းကနေ ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။',
    'Its laser altimeter built the most precise lunar elevation map ever made, guiding every recent lander to safer ground.',
    'လေဆာအမြင့်တိုင်းကိရိယာက အတိကျဆုံး လ အမြင့်မြေပုံကို တည်ဆောက်ခဲ့ပြီး မကြာသေးခင် ဆင်းသက်ယာဉ်တိုင်းကို ဘေးကင်းတဲ့ မြေပြင်ဆီ လမ်းညွှန်ပေးခဲ့ပါတယ်။',
    'Lunar_Reconnaissance_Orbiter'),
  extraCraft('ladee', 'LADEE', 'LADEE လလေထု လေ့လာယာဉ်', '2013-09-07', 'completed', ['moon'],
    'LADEE studied the Moon extremely thin atmosphere and dust levitating above its surface in 2013-2014, then was deliberately crashed into the far side.',
    'LADEE ဟာ ၂၀၁၃–၂၀၁၄ မှာ လရဲ့ အလွန်ပါးလွှာတဲ့ လေထုနဲ့ မျက်နှာပြင်အထက် လွင့်မျောနေတဲ့ ဖုန်တွေကို လေ့လာခဲ့ပြီး အဝေးဘက်ခြမ်းမှာ ရည်ရွယ်ချက်ရှိရှိ တိုက်ချခဲ့ပါတယ်။',
    'It proved the lunar atmosphere is mostly argon, helium and neon, and tested laser communications at record speeds.',
    'လလေထုမှာ အာဂွန်၊ ဟီလီယမ်နဲ့ နီယွန် အများဆုံး ပါဝင်ကြောင်း သက်သေပြခဲ့ပြီး စံချိန်တင် အမြန်နှုန်းနဲ့ လေဆာဆက်သွယ်ရေးကိုလည်း စမ်းသပ်ခဲ့ပါတယ်။',
    'LADEE'),
  extraCraft('clementine', 'Clementine', 'Clementine လလေ့လာယာဉ်', '1994-01-25', 'completed', ['moon'],
    'Clementine mapped the whole Moon in 1994 and found the first strong evidence of water ice in permanently shadowed polar craters.',
    'Clementine ဟာ ၁၉၉၄ မှာ လတစ်ခုလုံးကို မြေပုံဆွဲခဲ့ပြီး အမြဲမှောင်နေတဲ့ ဝင်ရိုးစွန်း မီးတောင်ပေါက်ခွက်တွေထဲမှာ ရေခဲရှိကြောင်း ပထမဆုံး ခိုင်မာတဲ့ သက်သေကို တွေ့ခဲ့ပါတယ်။',
    'A joint NASA and defence-technology mission, it tested lightweight sensors while returning nearly two million images of the Moon.',
    'NASA နဲ့ ကာကွယ်ရေးနည်းပညာ ပူးတွဲမစ်ရှင် ဖြစ်ပြီး ပေါ့ပါးတဲ့ အာရုံခံကိရိယာတွေ စမ်းသပ်ရင်း လဓာတ်ပုံ နှစ်သန်းနီးပါး ပြန်ပို့ခဲ့ပါတယ်။',
    'Clementine_(spacecraft)'),
];

export const ALL_NEW_CRAFT: OuterCraft[] = [...OUTER_CRAFT, ...MOON_CRAFT, ...EXTRA_CRAFT];
