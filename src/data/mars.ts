// Mars Explorer — bilingual content for William's solar-system site.
// Facts sourced from Wikipedia / NASA / ESA / CNSA / UAE / ISRO (see MARS_SOURCES).
// Statuses verified December 2026: five orbiters still working (Mars Express,
// MRO, ExoMars TGO, Hope, Tianwen-1 orbiter); MAVEN contact lost 6 Dec 2025 and
// NASA declared the mission over 3 June 2026; 2001 Mars Odyssey ended 7 Dec 2026
// after 25 years. Curiosity and Perseverance are the two working surface rovers;
// Curiosity became the longest-operating Mars surface mission on 23 Dec 2026.
import type { SpacecraftContent } from './spacecraftContent';

export type MarsView = 'info' | 'layers' | 'orbit' | 'surface' | 'spacecraft' | 'moons';
export type MarsCraftId =
  | 'mro'
  | 'mars-express'
  | 'tgo'
  | 'hope'
  | 'tianwen-1'
  | 'mars-odyssey'
  | 'maven'
  | 'mangalyaan'
  | 'mgs'
  | 'mariner-9'
  | 'mariner-4'
  | 'mariner-6'
  | 'mariner-7';
export type MarsLayerId = 'atmosphere' | 'crust' | 'mantle' | 'outer-core' | 'inner-core';
export type MarsLanderId =
  | 'viking-1'
  | 'viking-2'
  | 'pathfinder'
  | 'sojourner'
  | 'spirit'
  | 'opportunity'
  | 'phoenix'
  | 'curiosity'
  | 'insight'
  | 'perseverance'
  | 'ingenuity'
  | 'zhurong';

export interface LocalizedText {
  my: string;
  en: string;
}

const t = (my: string, en: string): LocalizedText => ({ my, en });

// ---------------------------------------------------------------- hub cards

export const MARS_HUB: { view: MarsView; title: LocalizedText; hint: LocalizedText }[] = [
  {
    view: 'info',
    title: t('အင်္ဂါဂြိုဟ် အချက်အလက်', 'Mars Facts'),
    hint: t(
      'အနီရောင်ဂြိုဟ်ရဲ့ မီးတောင်အကြီးဆုံး၊ ချောက်အနက်ဆုံးနဲ့ ရေဟောင်းသမိုင်း',
      'The red planet: biggest volcano, deepest canyon and ancient water',
    ),
  },
  {
    view: 'layers',
    title: t('မြေလွှာများ', 'Interior Layers'),
    hint: t(
      'ပါးလွှာတဲ့ လေထုကနေ အရည်သံအူတိုင်အထိ ခွဲခြမ်းကြည့်ပါ',
      'Slice Mars open, from thin air to its liquid iron core',
    ),
  },
  {
    view: 'orbit',
    title: t('အင်္ဂါဂြိုဟ် ပတ်လမ်း', 'Mars Orbit'),
    hint: t(
      'အခုထိ အလုပ်လုပ်နေတဲ့ ပတ်လမ်းယာဉ် ငါးစင်းနဲ့ ပြီးဆုံးသွားတဲ့ ယာဉ်များ',
      'The five orbiters still working, and the ones that have ended',
    ),
  },
  {
    view: 'surface',
    title: t('မျက်နှာပြင်ဆင်း စက်ရုပ်များ', 'Surface Robots'),
    hint: t(
      'Viking ကနေ Perseverance အထိ ဆင်းသက်ယာဉ်နဲ့ စက်ရုပ်ကားများ',
      'Landers and rovers from Viking to Perseverance',
    ),
  },
  {
    view: 'spacecraft',
    title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'),
    hint: t(
      'Mariner 4 ရဲ့ ပထမဆုံးဓာတ်ပုံကနေ ဒီနေ့ခေတ် ပတ်လမ်းယာဉ်များအထိ',
      'From Mariner 4 first photos to the orbiters of today',
    ),
  },
  {
    view: 'moons',
    title: t('လများ — Phobos နှင့် Deimos', 'Moons — Phobos and Deimos'),
    hint: t(
      'အာလူးပုံ လနှစ်စင်းနဲ့ Phobos ရဲ့ ကျဆုံးလာမယ့် အနာဂတ်',
      'Two potato-shaped moons and the coming fall of Phobos',
    ),
  },
];

// ------------------------------------------------------------- info sections

export const MARS_INFO: { id: string; title: LocalizedText; body: LocalizedText }[] = [
  {
    id: 'red-color',
    title: t('ဘာကြောင့် အနီရောင် ဖြစ်နေတာလဲ', 'Why Mars is red'),
    body: t(
      'အင်္ဂါဂြိုဟ်ရဲ့ အနီရောင်ဟာ သံချေးကြောင့် ဖြစ်ပါတယ်။ မြေပြင်က ကျောက်တွေထဲမှာ သံဓာတ် ပါဝင်ပြီး အဲဒီသံက အောက်ဆီဂျင်နဲ့ ပေါင်းပြီး သံအောက်ဆိုဒ် (iron oxide) ဖြစ်သွားပါတယ် — ကမ္ဘာပေါ်က သံချေးနဲ့ အတူတူပါပဲ။ နှစ်သန်းပေါင်းများစွာ ကြာလာတော့ ဒီသံချေးဖုန်တွေက ဂြိုဟ်တစ်ခုလုံးကို ဖုံးလွှမ်းသွားပြီး လေတိုက်တိုင်း ကောင်းကင်ကိုတောင် ပန်းရောင်၊ လိမ္မော်ရောင် ဖြစ်စေပါတယ်။\n\nအင်္ဂါဂြိုဟ်ဟာ ကမ္ဘာရဲ့ ထက်ဝက်ခန့်ပဲ ကြီးပြီး အချင်း ၆,၇၇၉ ကီလိုမီတာ ရှိပါတယ်။ ဒါပေမဲ့ ကုန်းမြေဧရိယာကတော့ ကမ္ဘာ့ကုန်းမြေအားလုံး ပေါင်းတာနဲ့ နီးပါး တူပါတယ် — သမုဒ္ဒရာ မရှိလို့ပါ။ ကောင်းကင်မှာ အနီရောင် တောက်ပနေတာကြောင့် ရှေးလူတွေက စစ်နတ်ဘုရားရဲ့ နာမည် Mars လို့ ပေးခဲ့ပါတယ်။',
      'Mars is red because of rust. Iron in its rocks has combined with oxygen to form iron oxide — the same rust that forms on Earth. Over billions of years this rusty dust has covered the whole planet, and when winds lift it, even the sky turns pink and orange.\n\nMars is only about half Earth size, 6,779 km across. But its land area is almost equal to all of Earth continents combined, because it has no oceans. Its blood-red glow in the sky led ancient peoples to name it Mars, after the god of war.',
    ),
  },
  {
    id: 'olympus-mons',
    title: t('Olympus Mons — အကြီးဆုံး မီးတောင်', 'Olympus Mons — the biggest volcano'),
    body: t(
      'Olympus Mons ဟာ နေအဖွဲ့အစည်းမှာ အကြီးဆုံး မီးတောင် ဖြစ်ပါတယ်။ အမြင့် ၂၁.၉ ကီလိုမီတာခန့် ရှိပြီး Everest တောင်ထက် နှစ်ဆခွဲခန့် မြင့်ပါတယ်။ အကျယ်က ၆၀၀ ကီလိုမီတာခန့် ရှိပြီး မြန်မာနိုင်ငံရဲ့ အကျယ်နဲ့ ဆင်တူပါတယ်။ တောင်စောင်းက အလွန်ပြေပြစ်တာကြောင့် တောင်ခြေမှာ ရပ်နေရင် တောင်ထိပ်ကို မြင်ရမှာ မဟုတ်ပါဘူး — ဂြိုဟ်ရဲ့ ကွေးကောက်မှုအောက်မှာ ပျောက်နေမှာပါ။\n\nဒီလောက် ကြီးလာရတာက အင်္ဂါဂြိုဟ်မှာ တိုက်ကြီးရွေ့လျားမှု (plate tectonics) မရှိလို့ပါ။ ကမ္ဘာမှာဆို တိုက်ကြီးတွေ ရွေ့သွားတာကြောင့် မီးတောင်တွေ တစ်ခုပြီး တစ်ခု ဖြစ်လာပေမဲ့ အင်္ဂါဂြိုဟ်မှာတော့ ချော်ရည်တွေက နေရာတစ်ခုတည်းမှာပဲ နှစ်သန်းပေါင်းများစွာ စုပုံလာခဲ့ပါတယ်။ မီးတောင်ပေါက်ကွဲမှု နောက်ဆုံးဖြစ်ခဲ့တာ နှစ်သန်း ၂၅ ခန့်ပဲ ရှိသေးတာကြောင့် အနာဂတ်မှာ ထပ်ပေါက်ကွဲနိုင်ပါသေးတယ်။',
      'Olympus Mons is the largest volcano in the Solar System. It stands about 21.9 km high, roughly two and a half times Mount Everest, and spreads about 600 km wide — about the size of France. Its slopes are so gentle that standing at its base you could not see the summit; it would be hidden by the curvature of the planet.\n\nIt grew so large because Mars has no plate tectonics. On Earth, moving plates carry volcanoes away from their magma source, forming chains. On Mars the lava piled up in one place for billions of years. Its last eruptions may have been only about 25 million years ago, so it could erupt again.',
    ),
  },
  {
    id: 'valles-marineris',
    title: t('Valles Marineris — ဧရာမ ချောက်ကြီး', 'Valles Marineris — the giant canyon'),
    body: t(
      'Valles Marineris ဟာ အရှည် ၄,၀၀၀ ကီလိုမီတာကျော်၊ အကျယ် ၂၀၀ ကီလိုမီတာအထိ၊ အနက် ၇ ကီလိုမီတာအထိ ရှိတဲ့ ချောက်စနစ်ကြီး ဖြစ်ပါတယ်။ အမေရိကန်ရဲ့ Grand Canyon နဲ့ နှိုင်းရင် အရှည် ၁၀ ဆ၊ အနက် ၄ ဆ ရှိပါတယ်။ ကမ္ဘာပေါ်မှာ ရှိရင် အမေရိကန်တစ်နိုင်ငံလုံးကို ဖြတ်သန်းနေမှာ ဖြစ်ပါတယ်။\n\nဒီချောက်ဟာ ရေတိုက်စားလို့ ဖြစ်လာတာ မဟုတ်ပါဘူး။ Tharsis မီးတောင်ဒေသကြီး ဖောင်းတက်လာတဲ့အခါ မြေခွံက ဆန့်ထွက်ပြီး ကွဲအက်သွားလို့ ဖြစ်ပေါ်လာတာပါ။ နောက်ပိုင်းမှာ ရေနဲ့ မြေပြိုမှုတွေက ချောက်နံရံတွေကို ပုံဖော်ခဲ့ပါတယ်။ ချောက်အောက်ခြေမှာ ရေခဲတွေ ရှိနိုင်တဲ့ လက္ခဏာတွေကို ExoMars TGO က တွေ့ရှိထားပါတယ်။',
      'Valles Marineris is a canyon system more than 4,000 km long, up to 200 km wide and up to 7 km deep. Compared with the Grand Canyon, it is about ten times longer and four times deeper. Placed on Earth, it would stretch across the entire United States.\n\nIt was not carved by water. When the huge Tharsis volcanic region bulged upward, the crust stretched and cracked open. Later, water and landslides shaped its walls. The ExoMars Trace Gas Orbiter has found signs that water ice may hide beneath its floor.',
    ),
  },
  {
    id: 'polar-caps',
    title: t('ဝင်ရိုးစွန်းက ရေခဲဦးထုပ်များ', 'Polar ice caps'),
    body: t(
      'အင်္ဂါဂြိုဟ်ရဲ့ ဝင်ရိုးစွန်းနှစ်ဖက်စလုံးမှာ ရေခဲဦးထုပ်ကြီးတွေ ရှိပါတယ်။ မြောက်ဘက်ဦးထုပ်က အကျယ် ၁,၀၀၀ ကီလိုမီတာခန့်၊ အထူ ၃ ကီလိုမီတာခန့် ရှိပြီး အများစုက ရေခဲ ဖြစ်ပါတယ်။ ဆောင်းရာသီမှာ ကာဗွန်ဒိုင်အောက်ဆိုဒ် နှင်းခဲ (dry ice) လွှာပါးလေး ထပ်ဖုံးပြီး နွေရာသီမှာ ပြန်အငွေ့ပျံသွားပါတယ်။ ဒါကြောင့် ဦးထုပ်အရွယ်က ရာသီအလိုက် ကြီးလိုက် သေးလိုက် ဖြစ်နေပါတယ်။\n\nဒီရေခဲတွေထဲမှာ ဖုန်လွှာတွေ အလွှာလိုက် ပါဝင်နေပြီး သစ်ပင်ရဲ့ အနှစ်ကွင်းတွေလိုပဲ အတိတ်က ရာသီဥတု မှတ်တမ်းကို သိမ်းထားပါတယ်။ တောင်ဘက်ဦးထုပ်အောက်မှာတော့ မြေအောက်ရေကန် ရှိနိုင်တဲ့ ရေဒါလက္ခဏာတွေ တွေ့ရပေမဲ့ အတည်မပြုရသေးပါဘူး။ ရေခဲပမာဏ အားလုံးပေါင်းရင် ဂြိုဟ်တစ်ခုလုံးကို မီတာ ၃၀ ခန့် နက်တဲ့ သမုဒ္ဒရာနဲ့ ဖုံးနိုင်ပါတယ်။',
      'Both poles of Mars wear caps of ice. The north cap is about 1,000 km wide and 3 km thick, mostly water ice. In winter a thin layer of frozen carbon dioxide — dry ice — forms on top, then evaporates in summer, so the caps grow and shrink with the seasons.\n\nLayers of dust trapped in the ice preserve a record of past climate, like tree rings. Radar hints of a salty lake beneath the south cap remain unconfirmed. Altogether, the polar ice could cover the whole planet in an ocean about 30 metres deep.',
    ),
  },
  {
    id: 'atmosphere-dust',
    title: t('ပါးလွှာတဲ့ လေထုနဲ့ ဖုန်မုန်တိုင်းများ', 'Thin air and dust storms'),
    body: t(
      'အင်္ဂါဂြိုဟ်လေထုက ကမ္ဘာ့လေထုရဲ့ ၁% ခန့်ပဲ ထူပြီး ၉၅% က ကာဗွန်ဒိုင်အောက်ဆိုဒ် ဖြစ်ပါတယ်။ ရှေးဟောင်းကာလမှာ လေထု ပိုထူထပ်ပြီး ရေအရည် တည်ရှိနိုင်ခဲ့ပေမဲ့ သံလိုက်စက်ကွင်း ပျောက်ဆုံးသွားတဲ့အခါ နေလေ (solar wind) က လေထုအများစုကို အာကာသထဲ ဆွဲထုတ်သွားခဲ့ပါတယ်။ MAVEN ယာဉ်က ဒီဖြစ်စဉ် အခုထိ ဆက်ဖြစ်နေတာကို တိုင်းတာခဲ့ပါတယ်။\n\nဖုန်မုန်တိုင်းတွေကတော့ အံ့ဩစရာ ကောင်းပါတယ်။ တစ်ခါတစ်ရံ မုန်တိုင်းတစ်ခုဟာ ကြီးထွားလာပြီး ဂြိုဟ်တစ်ခုလုံးကို လပေါင်းများစွာ ဖုံးအုပ်သွားပါတယ်။ ၂၀၁၈ ခုနှစ် မုန်တိုင်းကြီးမှာ Opportunity စက်ရုပ်ဟာ နေရောင်မရတော့ဘဲ အသက်ဆုံးရှုံးခဲ့ရပါတယ်။ လေက မြန်ပေမဲ့ လေထုပါးတာကြောင့် တွန်းအားက ကမ္ဘာပေါ်ကထက် အများကြီး နည်းပါတယ် — ရုပ်ရှင်တွေထဲကလို လူကို လွင့်ထွက်သွားစေမှာ မဟုတ်ပါဘူး။',
      'The Martian atmosphere is only about 1% as thick as Earth air, and 95% of it is carbon dioxide. Long ago it was thicker and liquid water could exist, but after Mars lost its magnetic field, the solar wind stripped most of the air away to space. The MAVEN spacecraft measured this escape still happening today.\n\nDust storms can be astonishing: sometimes one storm grows until it wraps the whole planet for months. In the great storm of 2018, the Opportunity rover lost sunlight and died. Winds are fast, but the air is so thin that its push is far weaker than on Earth — it would not blow a person away as in films.',
    ),
  },
  {
    id: 'past-water',
    title: t('ပျောက်ဆုံးသွားတဲ့ ရေနဲ့ ရေကန်များ', 'Lost water and ancient lakes'),
    body: t(
      'လွန်ခဲ့တဲ့ နှစ်သန်း ၃၅၀၀ ကျော်က အင်္ဂါဂြိုဟ်ဟာ ပိုနွေးပြီး စိုစွတ်ခဲ့ပါတယ်။ မြစ်ချောင်းတွေ စီးဆင်းခဲ့ပြီး ရေကန်တွေ၊ မြစ်ဝကျွန်းပေါ်ဒေသတွေနဲ့ မြောက်ဘက်လွင်ပြင်မှာ သမုဒ္ဒရာတောင် ရှိနိုင်ခဲ့ပါတယ်။ ဒီနေ့မြင်ရတဲ့ မြစ်ကြောင်းဟောင်းတွေ၊ ကမ်းခြေလက္ခဏာတွေနဲ့ ရေနဲ့ဖြစ်ပေါ်တဲ့ သတ္တုတွေက သက်သေ ဖြစ်ပါတယ်။\n\nCuriosity စက်ရုပ်က Gale ချိုင့်ဝှမ်းထဲမှာ ရှေးဟောင်းရေကန်တစ်ခု ရှိခဲ့ပြီး သက်ရှိအဏုဇီဝတွေ နေထိုင်နိုင်တဲ့ အခြေအနေမျိုး ရှိခဲ့ကြောင်း ပြသခဲ့ပါတယ်။ Perseverance ကတော့ Jezero ချိုင့်ဝှမ်းက မြစ်ဝကျွန်းပေါ်မှာ ကျောက်နမူနာတွေ စုဆောင်းထားပြီး အနာဂတ်မှာ ကမ္ဘာကို ပြန်သယ်လာဖို့ စောင့်နေပါတယ်။ အဲဒီနမူနာတွေထဲမှာ ရှေးဟောင်းသက်ရှိ လက္ခဏာတွေ ပါဝင်နိုင်ပါတယ်။',
      'More than 3.5 billion years ago Mars was warmer and wetter. Rivers flowed, lakes filled craters, deltas formed, and an ocean may have covered the northern plains. Dry river channels, shoreline features and water-formed minerals are the evidence left behind.\n\nThe Curiosity rover showed that Gale Crater once held a lake with conditions suitable for microbes. Perseverance has collected rock samples from the river delta in Jezero Crater, waiting for a future mission to bring them to Earth. Those samples may contain signs of ancient life.',
    ),
  },
  {
    id: 'seasons-tilt',
    title: t('ရာသီဥတုနဲ့ ဝင်ရိုးစောင်းမှု', 'Seasons and axial tilt'),
    body: t(
      'အင်္ဂါဂြိုဟ်ရဲ့ ဝင်ရိုးက ၂၅.၂ ဒီဂရီ စောင်းနေပြီး ကမ္ဘာရဲ့ ၂၃.၄ ဒီဂရီနဲ့ အလွန်ဆင်တူပါတယ်။ ဒါကြောင့် အင်္ဂါဂြိုဟ်မှာလည်း ရာသီလေးခု ရှိပါတယ်။ ဒါပေမဲ့ တစ်နှစ်က ၆၈၇ ကမ္ဘာရက် ကြာတာကြောင့် ရာသီတစ်ခုစီက ကမ္ဘာထက် နှစ်ဆနီးပါး ရှည်ပါတယ်။ တစ်ရက် (sol) ကတော့ ၂၄ နာရီ ၃၇ မိနစ် ဖြစ်ပြီး ကမ္ဘာနဲ့ အလွန်နီးစပ်ပါတယ်။\n\nပတ်လမ်းက ဘဲဥပုံ ပိုရှည်တာကြောင့် တောင်ဘက်နွေရာသီက ပိုတိုပြီး ပိုပူပါတယ်။ အဲဒီအချိန်မှာ ဖုန်မုန်တိုင်းကြီးတွေ အဖြစ်များပါတယ်။ ဝင်ရိုးစောင်းမှုကလည်း နှစ်သန်းချီ ကာလအတွင်း အများကြီး ပြောင်းလဲနိုင်တာကြောင့် ရာသီဥတု အစွန်းရောက်မှုတွေ ဖြစ်ပေါ်ခဲ့ပြီး ရေခဲတွေ နေရာရွေ့ပြောင်းခဲ့ပါတယ်။',
      'Mars axis is tilted by 25.2 degrees, very similar to Earth 23.4 degrees, so Mars has four seasons. But its year lasts 687 Earth days, so each season is nearly twice as long as ours. A Martian day, called a sol, is 24 hours 37 minutes — remarkably close to an Earth day.\n\nBecause the orbit is more elongated, southern summer is shorter and hotter, and that is when great dust storms tend to form. Over millions of years the tilt itself can swing widely, causing extreme climate changes that moved ice around the planet.',
    ),
  },
  {
    id: 'moons-preview',
    title: t('လနှစ်စင်း — Phobos နှင့် Deimos', 'Two moons — Phobos and Deimos'),
    body: t(
      'အင်္ဂါဂြိုဟ်မှာ လနှစ်စင်း ရှိပါတယ် — Phobos နဲ့ Deimos ပါ။ နှစ်စင်းစလုံးက အလွန်သေးငယ်ပြီး အာလူးပုံ မညီမညာ ဖြစ်နေပါတယ်။ Phobos က ၂၇ ကီလိုမီတာခန့်သာ ကျယ်ပြီး ဂြိုဟ်နဲ့ အလွန်နီးကပ်စွာ ပတ်နေပါတယ်။ တစ်ရက်မှာ သုံးကြိမ်နီးပါး ပတ်ပြီး အနောက်ဘက်က ထွက်ကာ အရှေ့ဘက်မှာ ဝင်ပါတယ်။\n\nဒီလတွေဟာ ဖမ်းယူခံထားရတဲ့ ဥက္ကာခဲတွေ ဖြစ်နိုင်သလို ဧရာမတိုက်မိမှုကြီးတစ်ခုရဲ့ အစအနတွေကနေ ဖြစ်ပေါ်လာတာလည်း ဖြစ်နိုင်ပါတယ်။ Phobos ဟာ တဖြည်းဖြည်း ဂြိုဟ်ဆီ နီးကပ်လာနေပြီး နှစ်သန်း ၃၀–၅၀ အတွင်း ကွဲအက်ပြီး လက်စွပ်ကွင်း ဖြစ်သွားမှာ ဖြစ်ပါတယ်။ အသေးစိတ်ကို လများ ကဏ္ဍမှာ ကြည့်နိုင်ပါတယ်။',
      'Mars has two moons, Phobos and Deimos. Both are tiny and lumpy like potatoes. Phobos is only about 27 km across and orbits very close to the planet, circling almost three times per day, rising in the west and setting in the east.\n\nThey may be captured asteroids, or debris from a giant impact. Phobos is slowly spiralling inward and within 30 to 50 million years will break apart into a ring. See the Moons section for the full story.',
    ),
  },
  {
    id: 'temperature',
    title: t('အပူချိန် — အေးစက်တဲ့ သဲကန္တာရ', 'Temperature — a freezing desert'),
    body: t(
      'အင်္ဂါဂြိုဟ်ရဲ့ ပျမ်းမျှ အပူချိန်က −၆၃ °C ခန့် ဖြစ်ပါတယ်။ အီကွေတာအနီး နွေရာသီ နေ့ခင်းမှာ ၂၀ °C အထိ နွေးနိုင်ပေမဲ့ ညဘက်မှာတော့ −၇၀ °C အောက် ထိုးဆင်းသွားပါတယ်။ ဝင်ရိုးစွန်းတွေမှာတော့ −၁၄၀ °C အထိ အေးနိုင်ပြီး ကာဗွန်ဒိုင်အောက်ဆိုဒ်တောင် ခဲသွားပါတယ်။\n\nလေထုပါးတာကြောင့် အပူကို မထိန်းနိုင်ဘဲ နေဝင်တာနဲ့ အပူချိန် ရုတ်တရက် ကျဆင်းသွားပါတယ်။ စက်ရုပ်တွေဟာ ညဘက်မှာ အပူပေးစနစ်တွေ သုံးပြီး အသက်ရှင်ရပါတယ်။ လူတစ်ယောက် အင်္ဂါဂြိုဟ်ပေါ် ရပ်နေရင် ခြေထောက်က အေးပြီး ခေါင်းက နွေးနေတဲ့ ထူးဆန်းတဲ့ ခံစားမှု ရနိုင်ပါတယ် — လေထုပါးတာကြောင့် အပူကူးပြောင်းမှု နည်းလို့ပါ။',
      'The average temperature on Mars is about −63 °C. Near the equator on a summer day it can reach 20 °C, but at night it plunges below −70 °C. At the poles it can fall to −140 °C, cold enough to freeze carbon dioxide out of the air.\n\nThe thin atmosphere cannot hold heat, so temperatures crash as soon as the Sun sets. Rovers use heaters to survive the night. A person standing on Mars might feel cold feet and a warm head at the same time, because the thin air carries so little heat.',
    ),
  },
  {
    id: 'human-future',
    title: t('လူသားတွေ သွားရောက်မယ့် အနာဂတ်', 'The human future on Mars'),
    body: t(
      'အင်္ဂါဂြိုဟ်ဟာ လူသားတွေ နောက်ထပ် သွားရောက်မယ့် ဂြိုဟ် ဖြစ်လာနိုင်ပါတယ်။ ခရီးက တစ်ကြောင်းကို ခုနစ်လခန့် ကြာပြီး ကမ္ဘာနဲ့ အင်္ဂါဂြိုဟ် နီးကပ်တဲ့ အချိန်ကို စောင့်ရတာကြောင့် မစ်ရှင်တစ်ခုဟာ နှစ်နှစ်ခွဲခန့် ကြာမှာ ဖြစ်ပါတယ်။ အကြီးမားဆုံး စိန်ခေါ်မှုတွေကတော့ ဓာတ်ရောင်ခြည်ဒဏ်၊ ဆွဲငင်အားနည်းမှုရဲ့ ကျန်းမာရေးအကျိုးသက်ရောက်မှုနဲ့ လေထုပါးပါးထဲ ဆင်းသက်ရခက်ခဲမှုတို့ ဖြစ်ပါတယ်။\n\nဒါပေမဲ့ အင်္ဂါဂြိုဟ်မှာ ရေခဲ ရှိပြီး လေထုကနေ အောက်ဆီဂျင်နဲ့ လောင်စာ ထုတ်လုပ်နိုင်ပါတယ်။ Perseverance ပေါ်က MOXIE ကိရိယာက လေထုထဲက ကာဗွန်ဒိုင်အောက်ဆိုဒ်ကနေ အောက်ဆီဂျင် ထုတ်ပြခဲ့ပြီးပါပြီ။ ဥရောပရဲ့ Rosalind Franklin စက်ရုပ်နဲ့ ဂျပန်ရဲ့ MMX လမစ်ရှင်တွေက နောက်ထပ် ခြေလှမ်းတွေ ဖြစ်ပြီး လူသားမစ်ရှင်တွေက ၂၀၃၀ ပြည့်လွန်နှစ်တွေမှာ ဖြစ်လာနိုင်ပါတယ်။',
      'Mars may be the next planet humans visit. The journey takes about seven months each way, and because crews must wait for the planets to line up again, a mission would last about two and a half years. The biggest challenges are radiation, the health effects of low gravity, and landing heavy craft through the thin air.\n\nBut Mars has water ice, and oxygen and fuel can be made from its atmosphere. The MOXIE experiment on Perseverance already made oxygen from Martian carbon dioxide. Europe Rosalind Franklin rover and Japan MMX moon mission are next steps, and human missions could come in the 2030s or later.',
    ),
  },
];

// --------------------------------------------------------------------- facts

export const MARS_FACTS: { label: LocalizedText; value: LocalizedText }[] = [
  { label: t('အချင်း', 'Diameter'), value: t('၆,၇၇၉ km (ကမ္ဘာရဲ့ ၅၃%)', '6,779 km (53% of Earth)') },
  { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာရဲ့ ၁၀.၇%', '10.7% of Earth') },
  { label: t('သိပ်သည်းဆ', 'Density'), value: t('၃.၉၃ g/cm³', '3.93 g/cm³') },
  { label: t('ဆွဲငင်အား', 'Gravity'), value: t('ကမ္ဘာရဲ့ ၃၈% (၃.၇ m/s²)', '38% of Earth (3.7 m/s²)') },
  { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('ပျမ်းမျှ ၂၂၈ သန်း km (၁.၅၂ AU)', '228 million km average (1.52 AU)') },
  { label: t('တစ်နှစ်', 'Year length'), value: t('၆၈၇ ကမ္ဘာရက်', '687 Earth days') },
  { label: t('တစ်ရက် (sol)', 'Day length (sol)'), value: t('၂၄ နာရီ ၃၇ မိနစ်', '24 hours 37 minutes') },
  { label: t('ဝင်ရိုးစောင်းမှု', 'Axial tilt'), value: t('၂၅.၂ ဒီဂရီ', '25.2 degrees') },
  { label: t('အပူချိန်', 'Temperature'), value: t('ပျမ်းမျှ −၆၃ °C၊ အများဆုံး ၂၀ °C ခန့်', 'Average −63 °C, up to about 20 °C') },
  { label: t('ဖိအား', 'Pressure'), value: t('ကမ္ဘာရဲ့ ~၀.၆%', 'About 0.6% of Earth') },
  { label: t('လေထု', 'Atmosphere'), value: t('CO₂ ၉၅%၊ နိုက်ထရိုဂျင် ၂.၇%', '95% CO₂, 2.7% nitrogen') },
  { label: t('လများ', 'Moons'), value: t('၂ စင်း — Phobos နှင့် Deimos', '2 — Phobos and Deimos') },
  { label: t('အကြီးဆုံး မီးတောင်', 'Largest volcano'), value: t('Olympus Mons — ၂၁.၉ km မြင့်', 'Olympus Mons — 21.9 km high') },
  { label: t('အကြီးဆုံး ချောက်', 'Largest canyon'), value: t('Valles Marineris — ၄,၀၀၀ km ရှည်', 'Valles Marineris — 4,000 km long') },
  { label: t('သံလိုက်စက်ကွင်း', 'Magnetic field'), value: t('ကမ္ဘာလုံး မရှိပါ (နေရာအလိုက် အကြွင်းများ)', 'No global field (local remnants)') },
  { label: t('အလုပ်လုပ်နေသော စက်ရုပ်', 'Working rovers'), value: t('Curiosity နှင့် Perseverance (၂၀၂၆)', 'Curiosity and Perseverance (2026)') },
];

// -------------------------------------------------------------------- layers
// radiusFrac = outer radius of the layer as a fraction of Mars radius.
// InSight seismology: crust 20-39 km, mantle to ~1,560 km depth, liquid core
// radius about 1,830 km (54% of the planet radius).

export const MARS_LAYERS: {
  id: MarsLayerId;
  name: LocalizedText;
  depth: LocalizedText;
  thickness: LocalizedText;
  composition: LocalizedText;
  temperature: LocalizedText;
  state: LocalizedText;
  body: LocalizedText;
  color: string;
  radiusFrac: number;
}[] = [
  {
    id: 'atmosphere',
    name: t('လေထု (Atmosphere)', 'Atmosphere'),
    depth: t('မျက်နှာပြင်အထက် ၀–~၁၀၀ km', '0 to ~100 km above the surface'),
    thickness: t('ကမ္ဘာလေထုရဲ့ ~၁% ခန့်သာ ထူ', 'Only about 1% as thick as Earth air'),
    composition: t('CO₂ ၉၅%၊ နိုက်ထရိုဂျင် ၂.၇%၊ အာဂွန် ၁.၆%', '95% CO₂, 2.7% nitrogen, 1.6% argon'),
    temperature: t('မြေပြင်နားမှာ −၆၀ °C ခန့်', 'About −60 °C near the ground'),
    state: t('ပါးလွှာသော ဓာတ်ငွေ့၊ ဖုန်မှုန်များ ပါဝင်', 'Thin gas carrying rusty dust'),
    body: t(
      'အင်္ဂါဂြိုဟ်လေထုဟာ အလွန်ပါးလွှာပါတယ်။ မြေပြင်ဖိအားက ကမ္ဘာရဲ့ ၀.၆% ခန့်ပဲ ရှိတာကြောင့် လူတစ်ယောက် အကာအကွယ်မပါဘဲ ရပ်နေရင် သွေးတွေ ပွက်လာမှာ ဖြစ်ပါတယ်။ ဒါပေမဲ့ လေထုရှိတာကြောင့် ကောင်းကင်က ပန်းရောင်သန်းပြီး နေဝင်ချိန်မှာတော့ နေပတ်လည်မှာ အပြာရောင် တောက်ပပါတယ် — ကမ္ဘာနဲ့ ပြောင်းပြန်ပါ။\n\nရှေးဟောင်းကာလမှာ လေထု အများကြီး ပိုထူထပ်ခဲ့ပါတယ်။ သံလိုက်စက်ကွင်း ပျောက်သွားတဲ့အခါ နေလေက လေထုကို တဖြည်းဖြည်း ခွာချသွားခဲ့ပြီး MAVEN ယာဉ်က ဒီဖြစ်စဉ် ဆက်ဖြစ်နေတာကို တိုင်းတာခဲ့ပါတယ်။ ဆောင်းရာသီမှာ လေထုရဲ့ လေးပုံတစ်ပုံခန့်က ဝင်ရိုးစွန်းတွေမှာ နှင်းခဲအဖြစ် အေးခဲသွားပါတယ်။',
      'The Martian atmosphere is extremely thin. Surface pressure is only about 0.6% of Earth, so an unprotected person would boil. Yet there is enough air to make the sky pink — and at sunset the glow around the Sun turns blue, the opposite of Earth.\n\nLong ago the air was far thicker. After the magnetic field died, the solar wind gradually stripped it away, a process MAVEN measured still continuing. Each winter, about a quarter of the atmosphere freezes onto the polar caps.',
    ),
    color: '#d98a5a',
    radiusFrac: 1.0,
  },
  {
    id: 'crust',
    name: t('အပေါ်ယံလွှာ (Crust)', 'Crust'),
    depth: t('၀–၂၀–၃၉ km', '0 to 20–39 km'),
    thickness: t('InSight တိုင်းတာမှုအရ ၂၀–၃၉ km', '20–39 km from InSight measurements'),
    composition: t('ဘေဆော့ (basalt) မီးတောင်ကျောက်၊ သံချေးဖုန် ဖုံးလွှမ်း', 'Basaltic volcanic rock under rusty dust'),
    temperature: t('မျက်နှာပြင်မှာ −၆၃ °C ပျမ်းမျှ', 'Average −63 °C at the surface'),
    state: t('အစိုင်အခဲ၊ တိုက်ကြီးတစ်ခုတည်း', 'Solid, one single plate'),
    body: t(
      'InSight စက်ရုပ်ရဲ့ ငလျင်တိုင်းကိရိယာက အပေါ်ယံလွှာဟာ ၂၀–၃၉ ကီလိုမီတာ ထူကြောင်း ပထမဆုံး တိုင်းတာပေးခဲ့ပါတယ်။ ကမ္ဘာလို တိုက်ကြီးတွေ ကွဲမနေဘဲ အခွံတစ်ခုတည်း ဖြစ်နေတာကြောင့် မီးတောင်တွေက နေရာတစ်ခုတည်းမှာ အလွန်ကြီးမားလာခဲ့ပါတယ်။\n\nမြေပြင်ဟာ ဘေဆော့ကျောက်တွေ အများစု ဖြစ်ပြီး သံချေးဖုန်လွှာ ဖုံးနေပါတယ်။ တောင်ဘက်ခြမ်းက ကုန်းမြင့်ပြီး မီးတောင်ပေါက်ခွက်တွေ များကာ မြောက်ဘက်ခြမ်းက နိမ့်ပြီး ချောမွေ့ပါတယ် — ဒီကွာခြားမှုကို dichotomy လို့ ခေါ်ပြီး ဧရာမတိုက်မိမှုကြောင့် ဖြစ်နိုင်ပါတယ်။',
      'The InSight lander seismometer measured the crust for the first time: 20 to 39 km thick. Unlike Earth, it is a single unbroken shell, which let volcanoes grow enormous in one place.\n\nThe ground is mostly basalt rock covered in rusty dust. The southern hemisphere is high and cratered while the northern plains are low and smooth — a contrast called the dichotomy, possibly caused by a giant impact.',
    ),
    color: '#b5532a',
    radiusFrac: 0.985,
  },
  {
    id: 'mantle',
    name: t('မန်တယ်လွှာ (Mantle)', 'Mantle'),
    depth: t('~၃၉–~၁,၅၆၀ km', '~39 to ~1,560 km'),
    thickness: t('~၁,၅၀၀ km ခန့်', 'About 1,500 km'),
    composition: t('ဆီလီကိတ်ကျောက်များ', 'Silicate rocks'),
    temperature: t('~၈၀၀ °C မှ ~၁,၆၀၀ °C ခန့်', 'About 800 °C to 1,600 °C'),
    state: t('အစိုင်အခဲ (ဖြည်းဖြည်းချင်း စီးဆင်း)', 'Solid, slowly flowing'),
    body: t(
      'InSight က ဖမ်းယူခဲ့တဲ့ Marsquakes ငလျင်လှိုင်းတွေက မန်တယ်လွှာရဲ့ ဖွဲ့စည်းပုံကို ဖော်ထုတ်ပေးခဲ့ပါတယ်။ အပေါ်ပိုင်း မန်တယ်မှာ ကျောက်အလွှာတစ်ခု ရှိပြီး အောက်ပိုင်းမှာတော့ အရည်ပျော်ကျောက် ပါဝင်နိုင်တဲ့ အလွှာ ရှိတယ်လို့ နောက်ပိုင်း လေ့လာမှုတွေက ပြသခဲ့ပါတယ်။\n\nမန်တယ်က အပူစီးဆင်းမှုက ရှေးဟောင်းမီးတောင်လှုပ်ရှားမှုတွေကို မောင်းနှင်ခဲ့ပြီး Tharsis ဒေသကြီးကို ဖောင်းတက်စေခဲ့ပါတယ်။ အခုတော့ ဂြိုဟ်က တဖြည်းဖြည်း အေးလာနေပြီး မီးတောင်လှုပ်ရှားမှုက အလွန်နည်းသွားပါပြီ။ ဒါပေမဲ့ Marsquake တွေက အတွင်းပိုင်း အခုထိ လှုပ်ရှားနေကြောင်း ပြသနေပါတယ်။',
      'Marsquakes recorded by InSight revealed the mantle structure. Later studies suggest a rocky upper mantle above a deeper layer that may contain molten rock.\n\nHeat flowing through the mantle drove ancient volcanism and raised the great Tharsis bulge. The planet is now slowly cooling and volcanism has nearly stopped, but marsquakes show the interior is still active.',
    ),
    color: '#8f3a1d',
    radiusFrac: 0.97,
  },
  {
    id: 'outer-core',
    name: t('အူတိုင် (Liquid Core)', 'Liquid Core'),
    depth: t('~၁,၅၆၀ km မှ ဗဟိုအထိ', '~1,560 km to the centre'),
    thickness: t('အချင်းဝက် ~၁,၈၃၀ km (InSight တိုင်းတာမှု)', 'Radius about 1,830 km (InSight)'),
    composition: t('အရည်ပျော် သံ-နီကယ်-ဆာလဖာ သတ္တုစပ်', 'Liquid iron-nickel-sulfur alloy'),
    temperature: t('~၁,၅၀၀–၁,၇၀၀ °C ခန့်', 'About 1,500–1,700 °C'),
    state: t('အရည် (InSight က အတည်ပြု)', 'Liquid (confirmed by InSight)'),
    body: t(
      'InSight ရဲ့ အကြီးမားဆုံး တွေ့ရှိမှုက အင်္ဂါဂြိုဟ်ရဲ့ အူတိုင်ဟာ အရည်ဖြစ်ပြီး အချင်းဝက် ၁,၈၃၀ ကီလိုမီတာခန့် ရှိကြောင်း အတည်ပြုခဲ့တာပါ — ဂြိုဟ်အချင်းဝက်ရဲ့ ထက်ဝက်ကျော် ဖြစ်ပါတယ်။ အူတိုင်မှာ ဆာလဖာနဲ့ အခြားပေါ့တဲ့ပစ္စည်းတွေ အများကြီး ရောနေတာကြောင့် အရည်ပျော်အမှတ် နိမ့်ပြီး အရည်အဖြစ် ဆက်ရှိနေပါတယ်။\n\nဒါပေမဲ့ အရည်အူတိုင် ရှိပေမဲ့ သံလိုက်စက်ကွင်း မရှိပါဘူး။ အကြောင်းရင်းက အူတိုင်အတွင်း အပူစီးဆင်းမှု အားနည်းပြီး လှုပ်ရှားမှု မလုံလောက်လို့ ဖြစ်နိုင်ပါတယ်။ ရှေးဟောင်းကာလမှာတော့ သံလိုက်စက်ကွင်း ရှိခဲ့ပြီး မြေပြင်ကျောက်တွေထဲမှာ သူ့ရဲ့ အမှတ်အသားတွေ ကျန်နေပါတယ်။',
      'InSight greatest discovery was confirming that Mars has a liquid core about 1,830 km in radius — more than half the planet radius. The core contains much sulfur and other light elements, which lower its melting point and keep it liquid.\n\nYet despite the liquid core, Mars has no magnetic field today, probably because heat flow inside the core is too weak to drive strong motion. Long ago a field did exist, and its fingerprints remain magnetised in the surface rocks.',
    ),
    color: '#e08a2e',
    radiusFrac: 0.54,
  },
  {
    id: 'inner-core',
    name: t('အူတိုင်အတွင်းလွှာ (Inner Core?)', 'Inner Core?'),
    depth: t('ဗဟိုအနီး', 'Near the centre'),
    thickness: t('ရှိမရှိ အတည်မပြုရသေး', 'Not confirmed to exist'),
    composition: t('အစိုင်အခဲ သံသတ္တုစပ် (ရှိခဲ့ရင်)', 'Solid iron alloy, if it exists'),
    temperature: t('~၁,၇၀၀ °C ကျော် (ခန့်မှန်း)', 'Over ~1,700 °C (estimated)'),
    state: t('မသိရသေး — အူတိုင်တစ်ခုလုံး အရည် ဖြစ်နိုင်', 'Unknown — the whole core may be liquid'),
    body: t(
      'ကမ္ဘာမှာတော့ အစိုင်အခဲ အတွင်းအူတိုင် ရှိပေမဲ့ အင်္ဂါဂြိုဟ်မှာတော့ ရှိမရှိ မသိရသေးပါဘူး။ InSight ရဲ့ အချက်အလက်တွေက အူတိုင်တစ်ခုလုံး အရည်ဖြစ်နေတာနဲ့ ကိုက်ညီပါတယ်။ အူတိုင် အေးလာတာနဲ့အမျှ အနာဂတ်မှာ အစိုင်အခဲ အတွင်းအူတိုင် စတင် ဖြစ်ပေါ်လာနိုင်ပါတယ်။\n\nဒီမေးခွန်းရဲ့ အဖြေက အင်္ဂါဂြိုဟ်ရဲ့ သံလိုက်စက်ကွင်း ဘာကြောင့် ပျောက်သွားလဲဆိုတာကို နားလည်ဖို့ အရေးကြီးပါတယ်။ အနာဂတ် ငလျင်တိုင်း မစ်ရှင်တွေက အဖြေရှာပေးမှာ ဖြစ်ပါတယ်။',
      'Earth has a solid inner core, but whether Mars has one is unknown. InSight data are consistent with a fully liquid core. As the core cools, a solid inner core may begin to form in the future.\n\nThe answer matters for understanding why the magnetic field died. Future seismology missions will search for it.',
    ),
    color: '#f5c542',
    radiusFrac: 0.25,
  },
];

// ------------------------------------------------------------------ hotspots

export const MARS_HOTSPOTS: { id: string; title: LocalizedText; body: LocalizedText }[] = [
  {
    id: 'dust',
    title: t('သံချေးဖုန်များ — အရာအားလုံးကို ဖုံးလွှမ်း', 'Rusty dust — covering everything'),
    body: t(
      'မြေပြင်တစ်ခုလုံးကို သံချေးဖုန် အလွှာပါးလေး ဖုံးထားပါတယ်။ ဒီဖုန်က အလွန်သေးငယ်ပြီး လျှပ်စစ်ဓာတ်ဆောင် ဖြစ်တာကြောင့် စက်ရုပ်တွေရဲ့ ဆိုလာပြားတွေပေါ် တက်ပြီး စွမ်းအင် လျော့နည်းစေပါတယ်။ Spirit နဲ့ Opportunity တို့ဟာ လေဝဲငယ်လေးတွေက ဖုန်တွေ မှုတ်ထုတ်ပေးလို့ မျှော်လင့်ထားတာထက် အများကြီး ကြာကြာ အသက်ရှင်နိုင်ခဲ့ပါတယ်။',
      'A thin layer of rusty dust covers everything. The grains are tiny and electrically charged, so they cling to solar panels and cut their power. Spirit and Opportunity survived far longer than planned partly because passing dust devils swept their panels clean.',
    ),
  },
  {
    id: 'sky',
    title: t('ပန်းရောင်ကောင်းကင်နဲ့ အပြာရောင်နေဝင်', 'Pink sky and blue sunset'),
    body: t(
      'လေထုထဲက ဖုန်မှုန်တွေကြောင့် နေ့ခင်းကောင်းကင်က ပန်းရောင်၊ လိမ္မော်ရောင် ဖြစ်နေပါတယ်။ နေဝင်ချိန်မှာတော့ နေပတ်လည်မှာ အပြာရောင် တောက်ပပြီး ကမ္ဘာရဲ့ အနီရောင်နေဝင်နဲ့ ပြောင်းပြန် ဖြစ်ပါတယ်။ Perseverance နဲ့ Curiosity တို့ရဲ့ ဓာတ်ပုံတွေမှာ ဒီမြင်ကွင်းကို မြင်နိုင်ပါတယ်။',
      'Dust in the air makes the daytime sky pink and orange. At sunset, the glow around the Sun turns blue — the opposite of Earth red sunsets. Photographs from Perseverance and Curiosity show this alien sky.',
    ),
  },
  {
    id: 'rocks',
    title: t('ကျောက်တုံးများနဲ့ ရှေးဟောင်းမြစ်ဝ', 'Rocks and an ancient delta'),
    body: t(
      'ဆင်းသက်ရာနေရာတွေမှာ ကျောက်တုံးတွေ ပြန့်ကျဲနေပါတယ်။ Jezero ချိုင့်ဝှမ်းမှာတော့ ရှေးဟောင်းမြစ်တစ်စင်းက ရေကန်ထဲ စီးဝင်ခဲ့တဲ့ မြစ်ဝကျွန်းပေါ် အနည်အနှစ်တွေကို မြင်ရပါတယ်။ Perseverance က အဲဒီကျောက်တွေကို တူးပြီး နမူနာပြွန်တွေထဲ ထည့်ထားပါတယ်။',
      'Rocks are scattered across the landing sites. In Jezero Crater, layered sediments mark where an ancient river flowed into a lake, building a delta. Perseverance has drilled those rocks and sealed samples in tubes.',
    ),
  },
  {
    id: 'cold',
    title: t('အေးစက်တဲ့ ညများ', 'Freezing nights'),
    body: t(
      'နေ့ခင်းမှာ နွေးနိုင်ပေမဲ့ ညဘက်မှာ −၇၀ °C အောက် ကျဆင်းသွားပါတယ်။ စက်ရုပ်တွေဟာ ရေဒီယိုသတ္တိကြွ အပူပေးစနစ်နဲ့ လျှပ်ကာပစ္စည်းတွေနဲ့ အသက်ရှင်ရပါတယ်။ InSight ကတော့ ဆိုလာပြားတွေပေါ် ဖုန်တက်လာတာကြောင့် စွမ်းအင် မလုံလောက်တော့ဘဲ ၂၀၂၂ မှာ အသက်ဆုံးရှုံးခဲ့ရပါတယ်။',
      'Days can be mild, but nights fall below −70 °C. Rovers survive with radioisotope heaters and insulation. InSight, powered only by solar panels, slowly starved as dust covered them and fell silent in 2022.',
    ),
  },
  {
    id: 'gravity',
    title: t('ဆွဲငင်အား — ကမ္ဘာရဲ့ ၃၈%', 'Gravity — 38% of Earth'),
    body: t(
      'အင်္ဂါဂြိုဟ်ပေါ်မှာ လူတစ်ယောက်ဟာ ကမ္ဘာပေါ်ကထက် အများကြီး ပေါ့ပါးစွာ ခုန်နိုင်မှာ ဖြစ်ပါတယ်။ ဒါပေမဲ့ ဆွဲငင်အားနည်းမှုက အရိုးနဲ့ ကြွက်သားတွေကို အားနည်းစေနိုင်တာကြောင့် လူသားမစ်ရှင်တွေအတွက် လေ့ကျင့်ခန်း အများကြီး လိုအပ်မှာ ဖြစ်ပါတယ်။ Ingenuity ရဟတ်ယာဉ်ကတော့ ဒီဆွဲငင်အားနည်းမှုကြောင့် ပျံသန်းရ ပိုလွယ်ခဲ့ပေမဲ့ လေထုပါးတာက စိန်ခေါ်မှု ဖြစ်ခဲ့ပါတယ်။',
      'A person on Mars could jump far higher than on Earth. But low gravity weakens bones and muscles, so human crews will need heavy exercise. For the Ingenuity helicopter, low gravity helped, while the thin air was the great challenge.',
    ),
  },
];

// --------------------------------------------------------------------- moons

export const MARS_MOONS: { title: LocalizedText; body: LocalizedText }[] = [
  {
    title: t('Phobos — ကြောက်ရွံ့ခြင်း', 'Phobos — Fear'),
    body: t(
      'Phobos ဟာ အင်္ဂါဂြိုဟ်ရဲ့ လကြီးဖြစ်ပြီး အကျယ် ၂၇ × ၂၂ × ၁၈ ကီလိုမီတာခန့် ရှိတဲ့ အာလူးပုံ ကျောက်တုံးကြီး ဖြစ်ပါတယ်။ မျက်နှာပြင်အထက် ၆,၀၀၀ ကီလိုမီတာခန့်မှာပဲ ပတ်နေတာကြောင့် နေအဖွဲ့အစည်းမှာ ဂြိုဟ်နဲ့ အနီးဆုံး လ ဖြစ်ပါတယ်။ ၇ နာရီ ၃၉ မိနစ်တိုင်း တစ်ပတ် ပတ်တာကြောင့် တစ်ရက်မှာ သုံးကြိမ်နီးပါး ထွက်ပြီး အနောက်ဘက်က ထွက်ကာ အရှေ့ဘက်မှာ ဝင်ပါတယ်။\n\nသူ့ရဲ့ မျက်နှာပြင်မှာ Stickney လို့ခေါ်တဲ့ အချင်း ၉ ကီလိုမီတာရှိတဲ့ ဧရာမ မီးတောင်ပေါက်ခွက်ကြီး ရှိပြီး လကို ကွဲအက်သွားစေလုနီးပါး ဖြစ်ခဲ့ပါတယ်။ မြောင်းကြောင်းရှည်တွေကလည်း ဂြိုဟ်ရဲ့ ဆွဲငင်အားက လကို ဆွဲဆန့်နေတဲ့ လက္ခဏာတွေ ဖြစ်နိုင်ပါတယ်။ Phobos ဟာ တစ်ရာစုကို ၁.၈ မီတာခန့် ဂြိုဟ်ဆီ နီးကပ်လာနေပါတယ်။',
      'Phobos is the larger moon, a potato-shaped rock about 27 x 22 x 18 km. It orbits only about 6,000 km above the surface — closer to its planet than any other moon in the Solar System. It circles every 7 hours 39 minutes, rising in the west and setting in the east almost three times a day.\n\nIts surface carries Stickney, a 9 km crater that nearly shattered it, and long grooves that may be cracks from the planet tidal stretching. Phobos drifts about 1.8 metres closer to Mars every century.',
    ),
  },
  {
    title: t('Deimos — ထိတ်လန့်ခြင်း', 'Deimos — Terror'),
    body: t(
      'Deimos ဟာ ပိုသေးငယ်တဲ့ လဖြစ်ပြီး အကျယ် ၁၅ × ၁၂ × ၁၁ ကီလိုမီတာခန့်ပဲ ရှိပါတယ်။ မျက်နှာပြင်အထက် ၂၀,၀၀၀ ကီလိုမီတာခန့်မှာ ပတ်ပြီး တစ်ပတ်ကို ၃၀ နာရီခန့် ကြာပါတယ်။ Phobos ထက် ပိုဝေးပြီး ပိုဖြည်းဖြည်း သွားပါတယ်။\n\nသူ့ရဲ့ မျက်နှာပြင်က ဖုန်အလွှာထူထူ ဖုံးနေတာကြောင့် မီးတောင်ပေါက်ခွက်တွေက နူးညံ့ပျော့ပျောင်းနေပုံ ရပါတယ်။ နာမည်နှစ်ခုစလုံးဟာ ဂရိစစ်နတ်ဘုရား Ares (Mars) ရဲ့ သားတွေဖြစ်တဲ့ ကြောက်ရွံ့ခြင်းနဲ့ ထိတ်လန့်ခြင်းတို့ကို အစွဲပြုပြီး ပေးထားတာ ဖြစ်ပါတယ်။ ၁၈၇၇ ခုနှစ်မှာ Asaph Hall က ရှာဖွေတွေ့ရှိခဲ့ပါတယ်။',
      'Deimos is the smaller moon, only about 15 x 12 x 11 km. It orbits about 20,000 km above the surface and takes about 30 hours per circuit — farther out and slower than Phobos.\n\nA thick blanket of dust softens its craters. Both names come from the sons of Ares, the Greek Mars: Fear and Terror. Asaph Hall discovered them in 1877.',
    ),
  },
  {
    title: t('ဘယ်က လာခဲ့ကြတာလဲ — မူလအစ ပဟေဠိ', 'Where did they come from?'),
    body: t(
      'လနှစ်စင်းရဲ့ မူလအစက အခုထိ ပဟေဠိ ဖြစ်နေဆဲပါ။ သီအိုရီတစ်ခုက ဥက္ကာခဲခါးပတ်ကနေ လာတဲ့ ဥက္ကာခဲတွေကို အင်္ဂါဂြိုဟ်က ဖမ်းယူထားတာလို့ ဆိုပါတယ် — သူတို့ရဲ့ အနက်ရောင်၊ ကာဗွန်ကြွယ်ဝတဲ့ မျက်နှာပြင်က ဒါကို ထောက်ခံနေပါတယ်။ ဒါပေမဲ့ သူတို့ရဲ့ ပတ်လမ်းတွေက အလွန်လုံးဝိုင်းပြီး အီကွေတာနဲ့ တည့်နေတာက ဖမ်းယူခံရတဲ့ ဥက္ကာခဲတွေအတွက် ထူးဆန်းပါတယ်။\n\nနောက်သီအိုရီတစ်ခုကတော့ ဧရာမတိုက်မိမှုကြီးတစ်ခုက အင်္ဂါဂြိုဟ်ကနေ အစအနတွေ လွင့်ထွက်စေပြီး အဲဒီအစအနတွေက လက်စွပ်ကွင်းဖြစ်ကာ လနှစ်စင်း စုစည်းဖြစ်ပေါ်လာတယ်လို့ ဆိုပါတယ်။ ဂျပန်ရဲ့ MMX မစ်ရှင်က Phobos ကနေ နမူနာ ပြန်သယ်လာပြီး ဒီမေးခွန်းကို အဖြေရှာမှာ ဖြစ်ပါတယ်။',
      'The origin of the moons is still a puzzle. One theory says they are asteroids captured from the asteroid belt — their dark, carbon-rich surfaces support this. But their orbits are almost perfectly circular and aligned with the equator, which is odd for captured asteroids.\n\nThe other theory says a giant impact blasted debris off Mars, forming a ring that gathered into two moons. Japan MMX mission will bring back a sample from Phobos to settle the question.',
    ),
  },
  {
    title: t('Phobos ရဲ့ ကျဆုံးမယ့် အနာဂတ်', 'The coming fall of Phobos'),
    body: t(
      'Phobos ဟာ တဖြည်းဖြည်း ဂြိုဟ်ဆီ နီးကပ်လာနေပါတယ်။ နောက်ထပ် နှစ်သန်း ၃၀–၅၀ အတွင်းမှာ ဂြိုဟ်ရဲ့ ဆွဲငင်အားက လကို ဆွဲဖြဲပြီး အစအနတွေက အင်္ဂါဂြိုဟ်ပတ်လည်မှာ လက်စွပ်ကွင်းတစ်ခု ဖြစ်သွားမှာ ဖြစ်ပါတယ် — စနေဂြိုဟ်ရဲ့ လက်စွပ်တွေလို သေးငယ်တဲ့ ပုံစံမျိုးပါ။\n\nလက်စွပ်ကွင်းဟာ နှစ်သန်းပေါင်းများစွာ တည်ရှိပြီးနောက် အစအနတွေက ဂြိုဟ်ပေါ် ကျရောက်သွားမှာ ဖြစ်ပါတယ်။ Deimos ကတော့ ဆန့်ကျင်ဘက်အနေနဲ့ တဖြည်းဖြည်း ဝေးကွာသွားနေပြီး အနာဂတ်မှာ လွတ်ထွက်သွားနိုင်ပါတယ်။ အင်္ဂါဂြိုဟ်ရဲ့ ကောင်းကင်ဟာ အနာဂတ်မှာ အလွန်ပြောင်းလဲသွားမှာ ဖြစ်ပါတယ်။',
      'Phobos is slowly spiralling toward Mars. Within 30 to 50 million years, the planet gravity will tear it apart and its debris will form a ring around Mars — a smaller cousin of Saturn rings.\n\nThe ring would last for millions of years before its debris rains onto the planet. Deimos, by contrast, is slowly drifting away and may one day escape. The Martian sky will look very different in the far future.',
    ),
  },
  {
    title: t('MMX — Phobos နမူနာ ပြန်သယ်မယ့် မစ်ရှင်', 'MMX — bringing Phobos home'),
    body: t(
      'ဂျပန် JAXA ရဲ့ Martian Moons eXploration (MMX) မစ်ရှင်ဟာ Phobos ပေါ် ဆင်းသက်ပြီး နမူနာ ၁၀ ဂရမ်ကျော် စုဆောင်းကာ ကမ္ဘာကို ပြန်သယ်လာဖို့ စီစဉ်ထားပါတယ်။ ဒါဟာ အခြားဂြိုဟ်ရဲ့ လတစ်ခုကနေ ပထမဆုံး နမူနာ ပြန်သယ်မှု ဖြစ်လာမှာ ဖြစ်ပါတယ်။\n\nနမူနာရဲ့ ဖွဲ့စည်းပုံက လနှစ်စင်း ဥက္ကာခဲတွေလား၊ အင်္ဂါဂြိုဟ်ရဲ့ အစအနတွေလားဆိုတာ ပြောပြပေးမှာ ဖြစ်ပါတယ်။ MMX ဟာ Deimos ကိုလည်း ဖြတ်ပျံလေ့လာပြီး အင်္ဂါဂြိုဟ်ရဲ့ ရာသီဥတုကိုပါ စောင့်ကြည့်မှာ ဖြစ်ပါတယ်။',
      'Japan JAXA Martian Moons eXploration (MMX) mission plans to land on Phobos, collect more than 10 grams of sample, and return it to Earth — the first sample return from another planet moon.\n\nThe sample composition will reveal whether the moons are captured asteroids or pieces of Mars itself. MMX will also fly by Deimos and monitor Martian weather.',
    ),
  },
];

// ----------------------------------------------------------------- spacecraft

export interface MarsCraft {
  id: MarsCraftId;
  name: LocalizedText;
  agency: LocalizedText;
  status: LocalizedText;
  orbitLabel: LocalizedText;
  altitude: LocalizedText;
  period: LocalizedText;
  overview: LocalizedText;
  history: LocalizedText;
  timeline: { date: string; title: LocalizedText; body: LocalizedText }[];
  instruments: { name: LocalizedText; body: LocalizedText }[];
  discoveries: LocalizedText[];
  facts: LocalizedText[];
  model: string | null;
  modelUrl: string;
  credit: LocalizedText;
  sources: { label: string; url: string }[];
}

interface MarsCraftSpec extends Omit<MarsCraft, 'model' | 'modelUrl' | 'credit'> {
  wiki: string;
}

// Real downloaded models (NASA public domain / Space Radar MIT).
// Craft absent here have no licence-clean model yet: labelled slot.
const MARS_MODEL_FILES: Partial<Record<MarsCraftId, string>> = {
  mro: '/models/mro.glb',
  'mars-express': '/models/mars-express.glb',
  tgo: '/models/exomars-tgo.glb',
  hope: '/models/hope.glb',
  'mars-odyssey': '/models/mars-odyssey.glb',
  maven: '/models/maven.glb',
  mgs: '/models/mars-global-surveyor.glb',
};

const craft = (spec: MarsCraftSpec): MarsCraft => {
  const { wiki, ...rest } = spec;
  return {
    ...rest,
    model: MARS_MODEL_FILES[spec.id] ?? null,
    modelUrl: MARS_MODEL_FILES[spec.id] ?? '',
    credit: MARS_MODEL_FILES[spec.id]
      ? ['mars-express', 'hope'].includes(spec.id)
        ? t('3D model by Space Radar (spaceradar.ai), MIT License', '3D model by Space Radar (spaceradar.ai), MIT License')
        : t('3D model: NASA (public domain)', '3D model: NASA (public domain)')
      : t(
          'အချက်အလက် — Wikipedia / အေဂျင်စီ · 3D model နေရာ — model လာမည်',
          'Information: Wikipedia / agency — 3D model slot, model coming',
        ),
    sources: [
      { label: `Wikipedia — ${spec.name.en.replace(/ \(.*\)/, '')}`, url: `https://en.wikipedia.org/wiki/${wiki}` },
      ...spec.sources,
    ],
  };
};

const NASA = t('NASA (အမေရိကန်)', 'NASA (United States)');
const ESA = t('ESA (ဥရောပ)', 'ESA (Europe)');

export const MARS_CRAFT: MarsCraft[] = [
  craft({
    id: 'mro',
    name: t('Mars Reconnaissance Orbiter (MRO)', 'Mars Reconnaissance Orbiter (MRO)'),
    agency: NASA,
    status: t('အလုပ်လုပ်နေဆဲ (၂၀၀၆ ကတည်းက ပတ်လမ်းထဲမှာ)', 'Operating (in orbit since 2006)'),
    orbitLabel: t('ဝင်ရိုးစွန်း နေညှိပတ်လမ်း', 'Polar sun-synchronous orbit'),
    altitude: t('၂၅၀ × ၃၁၆ km', '250 x 316 km'),
    period: t('၁၁၂ မိနစ် တစ်ပတ်', '112 minutes per orbit'),
    overview: t(
      'MRO ဟာ အင်္ဂါဂြိုဟ်ကို အသေးစိတ်ဆုံး ကြည့်ရှုပေးတဲ့ ယာဉ် ဖြစ်ပါတယ်။ သူ့ရဲ့ HiRISE ကင်မရာက မီတာအရွယ်အစား အရာဝတ္ထုတွေကိုတောင် မြင်နိုင်ပြီး စက်ရုပ်တွေရဲ့ ခြေရာတွေနဲ့ ဆင်းသက်ယာဉ်တွေကိုပါ ဓာတ်ပုံရိုက်ပြခဲ့ပါတယ်။ ၂၀၂၅ အောက်တိုဘာမှာ HiRISE ဓာတ်ပုံ ၁၀၀,၀၀၀ ကျော် ပြည့်ခဲ့ပါတယ်။\n\nMRO ဟာ မြေပြင်စက်ရုပ်တွေရဲ့ အချက်အလက်တွေကို ကမ္ဘာဆီ ပြန်ပို့ပေးတဲ့ အဓိက ဆက်သွယ်ရေးယာဉ်လည်း ဖြစ်ပါတယ်။ ၂၀၂၆ မှာ နှစ် ၂၀ ပြည့်ခဲ့ပြီး အခုထိ အလုပ်လုပ်နေဆဲ ဖြစ်ပါတယ်။',
      'MRO gives the sharpest views of Mars ever taken. Its HiRISE camera can see objects about a metre across and has photographed rover tracks and landers on the surface. In October 2025 HiRISE passed 100,000 images.\n\nMRO is also the main relay carrying data from surface robots back to Earth. It marked 20 years at Mars in 2026 and is still working.',
    ),
    history: t(
      'MRO ကို ၂၀၀၅ ဩဂုတ် ၁၂ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၀၆ မတ် ၁၀ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ လေထုပွတ်တိုက်မှု (aerobraking) နဲ့ ခြောက်လကြာ ပတ်လမ်းကို လျှော့ချခဲ့ပြီးနောက် သိပ္ပံလေ့လာမှု စတင်ခဲ့ပါတယ်။\n\nနှစ်ပေါင်းများစွာ အတွင်းမှာ ရေစီးကြောင်း လက္ခဏာတွေ၊ မြေအောက်ရေခဲတွေ၊ မီးတောင်ပေါက်ခွက်အသစ်တွေနဲ့ ဆင်းသက်ရာနေရာ အသေးစိတ်မြေပုံတွေကို ပေးခဲ့ပါတယ်။ Curiosity နဲ့ Perseverance ဆင်းသက်စဉ်မှာလည်း အပေါ်ကနေ ဓာတ်ပုံရိုက်ပေးခဲ့ပါတယ်။ အခုထိ အင်္ဂါဂြိုဟ် ဆက်သွယ်ရေးရဲ့ ကျောရိုး ဖြစ်နေဆဲပါ။',
      'MRO launched on 12 August 2005 and entered orbit on 10 March 2006. After six months of aerobraking to shrink its orbit, science began.\n\nOver the years it has revealed gullies, buried ice, fresh craters and detailed landing-site maps, and photographed Curiosity and Perseverance descending. It remains the backbone of Mars communications.',
    ),
    timeline: [
      { date: '2005-08-12', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V ဒုံးပျံနဲ့ လွှတ်တင်ပါတယ်။', 'Launched on an Atlas V.') },
      { date: '2006-03-10', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('အင်္ဂါဂြိုဟ် ပတ်လမ်းထဲ ဝင်ရောက်ပါတယ်။', 'Enters Mars orbit.') },
      { date: '2008-05-25', title: t('Phoenix ဆင်းသက်မှု ဓာတ်ပုံ', 'Phoenix descent photo'), body: t('လေထီးနဲ့ ဆင်းနေတဲ့ Phoenix ကို ရိုက်ကူးပါတယ်။', 'Photographs Phoenix descending under its parachute.') },
      { date: '2012-08-06', title: t('Curiosity ဆင်းသက်မှု ဓာတ်ပုံ', 'Curiosity descent photo'), body: t('Curiosity ဆင်းသက်နေတာကို အပေါ်က ရိုက်ပါတယ်။', 'Images Curiosity during landing.') },
      { date: '2021-02-18', title: t('Perseverance ဆင်းသက်မှု', 'Perseverance landing'), body: t('Perseverance ဆင်းသက်မှုကို မှတ်တမ်းတင်ပါတယ်။', 'Records the Perseverance landing.') },
      { date: '2025-10-01', title: t('HiRISE ပုံ ၁၀၀,၀၀၀', '100,000 HiRISE images'), body: t('HiRISE ဓာတ်ပုံအရေအတွက် ၁၀၀,၀၀၀ ကျော်သွားပါတယ်။', 'HiRISE passes 100,000 images.') },
    ],
    instruments: [
      { name: t('HiRISE ကင်မရာ', 'HiRISE camera'), body: t('မီတာအရွယ် အသေးစိတ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes metre-scale detailed images.') },
      { name: t('CRISM သတ္တုမြေပုံကိရိယာ', 'CRISM spectrometer'), body: t('ရေနဲ့ဖြစ်တဲ့ သတ္တုတွေကို မြေပုံဆွဲပါတယ်။', 'Maps water-formed minerals.') },
      { name: t('SHARAD ရေဒါ', 'SHARAD radar'), body: t('မြေအောက်ရေခဲလွှာတွေကို ရှာဖွေပါတယ်။', 'Probes buried ice layers.') },
      { name: t('MARCI ရာသီဥတုကင်မရာ', 'MARCI weather camera'), body: t('နေ့တိုင်း ဂြိုဟ်တစ်ခုလုံး ရာသီဥတု မြေပုံဆွဲပါတယ်။', 'Maps global weather daily.') },
    ],
    discoveries: [
      t('မြေအောက်မှာ ရေခဲလွှာကြီးတွေ ရှိကြောင်း ပြသခဲ့ပါတယ်။', 'Revealed vast buried ice deposits.'),
      t('တောင်စောင်းတွေမှာ ရေစီးကြောင်း လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found gullies and slope streaks suggesting flows.'),
      t('ဆင်းသက်ရာနေရာ ရွေးချယ်မှုအတွက် အသေးစိတ်မြေပုံတွေ ပေးခဲ့ပါတယ်။', 'Provided detailed maps for choosing landing sites.'),
      t('မီးတောင်ပေါက်ခွက်အသစ် ဖြစ်ပေါ်မှုတွေကို မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'Recorded fresh impact craters forming.') ,
    ],
    facts: [
      t('HiRISE က စက်ရုပ်တွေရဲ့ ခြေရာတွေကိုတောင် မြင်နိုင်ပါတယ်။', 'HiRISE can see rover tracks on the ground.'),
      t('အချက်အလက် ပို့ဆောင်မှုမှာ အခြားမစ်ရှင်အားလုံးထက် ပိုများပါတယ်။', 'It has returned more data than all other Mars missions combined.') ,
      t('၂၀၂၆ မှာ အင်္ဂါဂြိုဟ်မှာ နှစ် ၂၀ ပြည့်ခဲ့ပါတယ်။', 'It reached 20 years at Mars in 2026.') ,
    ],
    wiki: 'Mars_Reconnaissance_Orbiter',
    sources: [{ label: 'NASA — MRO', url: 'https://science.nasa.gov/mission/mars-reconnaissance-orbiter/' }],
  }),
  craft({
    id: 'mars-express',
    name: t('Mars Express (မားစ် အက်စ်ပရက်စ်)', 'Mars Express'),
    agency: ESA,
    status: t('အလုပ်လုပ်နေဆဲ (၂၀၀၃ ကတည်းက၊ ၂၀၂၆ မှာ သက်တမ်းတိုး)', 'Operating (since 2003, extended again in 2026)'),
    orbitLabel: t('ဝင်ရိုးစွန်း ဘဲဥပုံပတ်လမ်း', 'Polar elliptical orbit'),
    altitude: t('၂၉၈ × ၁၀,၁၀၇ km (အစပိုင်း)', '298 x 10,107 km (initial)'),
    period: t('၆.၇ နာရီ တစ်ပတ်', '6.7 hours per orbit'),
    overview: t(
      'Mars Express ဟာ ဥရောပရဲ့ ပထမဆုံး အင်္ဂါဂြိုဟ်ယာဉ် ဖြစ်ပြီး ၂၀၀၃ ခရစ္စမတ်နေ့မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ အခုထိ အလုပ်လုပ်နေပြီး ဥရောပရဲ့ အကြာဆုံး အင်္ဂါဂြိုဟ်ပတ်လမ်းယာဉ် ဖြစ်ပါတယ်။ လောင်စာက ၂၀၃၃ အထိ လုံလောက်နိုင်ပါတယ်။\n\nသူ့ရဲ့ MARSIS ရေဒါက မြေအောက် ကီလိုမီတာများစွာအထိ ထိုးဖောက်ကြည့်နိုင်ပြီး တောင်ဝင်ရိုးစွန်းအောက်မှာ ရေကန် ရှိနိုင်တဲ့ လက္ခဏာတွေ တွေ့ရှိခဲ့ပါတယ်။ Beagle 2 ဆင်းသက်ယာဉ်ကတော့ ဆင်းသက်စဉ် အဆက်အသွယ် ပြတ်တောက်သွားခဲ့ပါတယ်။',
      'Mars Express was Europe first Mars spacecraft, entering orbit on Christmas Day 2003. It is still working — Europe longest-serving Mars orbiter — with fuel possibly lasting to 2033.\n\nIts MARSIS radar sounds kilometres underground and found signs of a possible lake beneath the south pole. Its Beagle 2 lander was lost during landing.',
    ),
    history: t(
      'Mars Express ကို ၂၀၀၃ ဇွန် ၂ ရက်မှာ Baikonur ကနေ Soyuz ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ဒီဇင်ဘာ ၂၅ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပေမဲ့ Beagle 2 ကတော့ အဆက်အသွယ် မရခဲ့ပါဘူး။ ၂၀၁၅ မှာ MRO ဓာတ်ပုံတွေအရ Beagle 2 ဟာ ဆင်းသက်နိုင်ခဲ့ပေမဲ့ ဆိုလာပြားတွေ အပြည့်အဝ မပွင့်လို့ အလုပ်မလုပ်နိုင်ခဲ့တာ သိရှိရပါတယ်။\n\nနှစ်ပေါင်း ၂၀ ကျော် အတွင်းမှာ ရေခဲမြေပုံတွေ၊ မီသိန်းဓာတ်ငွေ့ လက္ခဏာတွေ၊ လေထုလွင့်ထွက်မှုနဲ့ Phobos ရဲ့ အနီးကပ်ဓာတ်ပုံတွေကို ပေးခဲ့ပါတယ်။ ၂၀၂၆ ဇွန်လမှာ ESA က သက်တမ်း ထပ်တိုးပေးခဲ့ပါတယ်။',
      'Mars Express launched on 2 June 2003 from Baikonur on a Soyuz rocket. It entered orbit on 25 December, but Beagle 2 never called home. MRO images in 2015 showed Beagle 2 had landed but its solar panels never fully opened.\n\nIn more than 20 years it has mapped ice, hinted at methane, measured atmospheric escape and flown close past Phobos. ESA extended the mission again in June 2026.',
    ),
    timeline: [
      { date: '2003-06-02', title: t('လွှတ်တင်', 'Launch'), body: t('Soyuz-Fregat နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Soyuz-Fregat.') },
      { date: '2003-12-25', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('ခရစ္စမတ်နေ့မှာ ပတ်လမ်းထဲ ဝင်ပါတယ်။', 'Enters orbit on Christmas Day.') },
      { date: '2004-01-23', title: t('တောင်ဝင်ရိုးစွန်း ရေခဲ', 'South polar ice'), body: t('ရေခဲ ပါဝင်ကြောင်း အတည်ပြုပါတယ်။', 'Confirms water ice at the south pole.') },
      { date: '2018-07-25', title: t('မြေအောက်ရေကန် လက္ခဏာ', 'Subsurface lake signs'), body: t('MARSIS က တောင်ဝင်ရိုးစွန်းအောက် ရေကန် လက္ခဏာ တွေ့ပါတယ်။', 'MARSIS finds signs of a lake under the south pole.') },
      { date: '2026-06-01', title: t('သက်တမ်းတိုး', 'Mission extended'), body: t('ESA က မစ်ရှင် သက်တမ်း ထပ်တိုးပါတယ်။', 'ESA extends the mission again.') },
    ],
    instruments: [
      { name: t('MARSIS ရေဒါ', 'MARSIS radar'), body: t('မြေအောက် ရေခဲနဲ့ ရေကို ရှာဖွေပါတယ်။', 'Sounds for underground ice and water.') },
      { name: t('HRSC ကင်မရာ', 'HRSC stereo camera'), body: t('သုံးဖက်မြင် မြေပြင်မြေပုံတွေ ဆွဲပါတယ်။', 'Makes 3D terrain maps.') },
      { name: t('OMEGA သတ္တုမြေပုံကိရိယာ', 'OMEGA spectrometer'), body: t('သတ္တုပါဝင်မှုတွေ မြေပုံဆွဲပါတယ်။', 'Maps mineral composition.') },
      { name: t('ASPERA ပလာစမာကိရိယာ', 'ASPERA plasma analyser'), body: t('လေထုလွင့်ထွက်မှုကို လေ့လာပါတယ်။', 'Studies atmospheric escape.') },
    ],
    discoveries: [
      t('တောင်ဝင်ရိုးစွန်းမှာ ရေခဲ ရှိကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed water ice at the south pole.'),
      t('မြေအောက်ရေကန် ရှိနိုင်တဲ့ လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found signs of a possible subsurface lake.'),
      t('မီသိန်းဓာတ်ငွေ့ လက္ခဏာတွေ တွေ့ရှိခဲ့ပါတယ်။', 'Detected hints of methane.') ,
      t('Phobos ရဲ့ ဆွဲငင်အားကို တိုင်းတာပြီး သိပ်သည်းဆ နည်းကြောင်း ပြသခဲ့ပါတယ်။', 'Measured Phobos gravity, showing low density.') ,
    ],
    facts: [
      t('Beagle 2 ဟာ ဆင်းသက်နိုင်ခဲ့ပေမဲ့ ဆိုလာပြား မပွင့်လို့ အသံတိတ်သွားပါတယ်။', 'Beagle 2 landed but stayed silent because its panels did not open.'),
      t('လောင်စာက ၂၀၃၃ အထိ လုံလောက်နိုင်ပါတယ်။', 'Its fuel may last until 2033.') ,
      t('Venus Express ဒီဇိုင်းရဲ့ မူလယာဉ် ဖြစ်ပါတယ်။', 'Venus Express reused its design.') ,
    ],
    wiki: 'Mars_Express',
    sources: [{ label: 'ESA — Mars Express', url: 'https://www.esa.int/Science_Exploration/Space_Science/Mars_Express' }],
  }),
  craft({
    id: 'tgo',
    name: t('ExoMars Trace Gas Orbiter (TGO)', 'ExoMars Trace Gas Orbiter (TGO)'),
    agency: t('ESA (ဥရောပ)', 'ESA (Europe)'),
    status: t('အလုပ်လုပ်နေဆဲ (၂၀၁၆ ကတည်းက ပတ်လမ်းထဲမှာ)', 'Operating (in orbit since 2016)'),
    orbitLabel: t('စက်ဝိုင်းနီးပါး ပတ်လမ်း', 'Near-circular orbit'),
    altitude: t('~၄၀၀ km', 'About 400 km'),
    period: t('၂ နာရီ တစ်ပတ်', '2 hours per orbit'),
    overview: t(
      'TGO ဟာ အင်္ဂါဂြိုဟ်လေထုထဲက မီသိန်းလို ရှားပါးဓာတ်ငွေ့တွေကို အလွန်တိကျစွာ တိုင်းတာတဲ့ ယာဉ် ဖြစ်ပါတယ်။ မီသိန်းဟာ သက်ရှိ ဒါမှမဟုတ် မြေအောက်ဓာတုဖြစ်စဉ်တွေကနေ ထွက်နိုင်တာကြောင့် အရေးကြီးပါတယ်။ TGO က မီသိန်း အလွန်နည်းကြောင်း ပြသခဲ့ပြီး ပဟေဠိ ပိုနက်ရှိုင်းသွားပါတယ်။\n\nTGO ဟာ NASA စက်ရုပ်တွေအတွက် အလုပ်အများဆုံး ဆက်သွယ်ရေးယာဉ်လည်း ဖြစ်ပြီး မြေအောက်ရေခဲ မြေပုံတွေကိုလည်း ဆွဲပေးပါတယ်။ Schiaparelli ဆင်းသက်ယာဉ်ကတော့ ၂၀၁၆ မှာ ပျက်ကျခဲ့ပါတယ်။',
      'TGO measures trace gases such as methane in the Martian atmosphere with extreme precision. Methane matters because it could come from life or underground chemistry. TGO showed methane is extremely scarce, deepening the puzzle.\n\nTGO is also the busiest data relay for NASA rovers and maps underground ice. Its Schiaparelli lander crashed in 2016.',
    ),
    history: t(
      'TGO ကို ၂၀၁၆ မတ် ၁၄ ရက်မှာ Proton ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပြီး အောက်တိုဘာ ၁၉ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ တစ်နှစ်ကြာ လေထုပွတ်တိုက်မှုနဲ့ ပတ်လမ်းကို ၄၀၀ ကီလိုမီတာ စက်ဝိုင်းဖြစ်အောင် လုပ်ခဲ့ပြီးနောက် ၂၀၁၈ မှာ သိပ္ပံလေ့လာမှု စတင်ခဲ့ပါတယ်။\n\nလေထုဓာတုဖွဲ့စည်းပုံ အသေးစိတ်၊ ရေလွင့်ထွက်မှုနဲ့ Valles Marineris အောက်က ရေခဲလက္ခဏာတွေကို တွေ့ရှိခဲ့ပါတယ်။ Rosalind Franklin စက်ရုပ် ရောက်လာတဲ့အခါ ဆက်သွယ်ရေးယာဉ်အဖြစ် ဆက်လက် အလုပ်လုပ်မှာ ဖြစ်ပါတယ်။',
      'TGO launched on 14 March 2016 on a Proton rocket and entered orbit on 19 October. After a year of aerobraking into a 400 km circular orbit, science began in 2018.\n\nIt has measured atmospheric chemistry in detail, water escape, and signs of ice beneath Valles Marineris. It will relay for the Rosalind Franklin rover when it arrives.',
    ),
    timeline: [
      { date: '2016-03-14', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-M နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Proton-M.') },
      { date: '2016-10-19', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('Schiaparelli ကတော့ ပျက်ကျခဲ့ပါတယ်။', 'Enters orbit; Schiaparelli crashes.') },
      { date: '2018-04-21', title: t('သိပ္ပံလေ့လာမှု စတင်', 'Science begins'), body: t('၄၀၀ km ပတ်လမ်းကနေ တိုင်းတာမှု စတင်ပါတယ်။', 'Measurements begin from the 400 km orbit.') },
      { date: '2019-04-10', title: t('မီသိန်း အလွန်နည်း', 'Methane extremely scarce'), body: t('မီသိန်း ကန့်သတ်ချက်အသစ် ထုတ်ပြန်ပါတယ်။', 'Sets strict new methane limits.') },
      { date: '2021-12-15', title: t('ချောက်အောက် ရေခဲ', 'Ice under the canyon'), body: t('Valles Marineris အောက်မှာ ရေခဲလက္ခဏာ တွေ့ပါတယ်။', 'Finds ice signs beneath Valles Marineris.') },
    ],
    instruments: [
      { name: t('NOMAD ဓာတ်ငွေ့တိုင်းကိရိယာ', 'NOMAD spectrometer'), body: t('ရှားပါးဓာတ်ငွေ့တွေကို တိကျစွာ တိုင်းတာပါတယ်။', 'Measures trace gases precisely.') },
      { name: t('ACS လေထုကိရိယာ', 'ACS atmosphere suite'), body: t('လေထုဖွဲ့စည်းပုံနဲ့ အပူချိန် တိုင်းတာပါတယ်။', 'Measures composition and temperature.') },
      { name: t('FREND နျူထရွန်တိုင်းကိရိယာ', 'FREND neutron detector'), body: t('မြေအောက်ရေခဲ မြေပုံဆွဲပါတယ်။', 'Maps underground ice.') },
      { name: t('CaSSIS ကင်မရာ', 'CaSSIS camera'), body: t('ရောင်စုံ မြေပြင်ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes colour surface images.') },
    ],
    discoveries: [
      t('မီသိန်း အလွန်နည်းကြောင်း ပြသပြီး ပဟေဠိကို နက်ရှိုင်းစေခဲ့ပါတယ်။', 'Showed methane is extremely scarce, deepening the puzzle.'),
      t('Valles Marineris အောက်မှာ ရေခဲ ရှိနိုင်ကြောင်း တွေ့ခဲ့ပါတယ်။', 'Found possible ice beneath Valles Marineris.'),
      t('လေထုကနေ ရေ လွင့်ထွက်ပုံ အသေးစိတ် တိုင်းတာခဲ့ပါတယ်။', 'Measured water escaping from the atmosphere.') ,
    ],
    facts: [
      t('NASA စက်ရုပ်တွေအတွက် အလုပ်အများဆုံး ဆက်သွယ်ရေးယာဉ် ဖြစ်ပါတယ်။', 'It is the busiest relay for NASA rovers.'),
      t('လေထုပွတ်တိုက်မှုနဲ့ တစ်နှစ်ကြာ ပတ်လမ်းလျှော့ခဲ့ပါတယ်။', 'It spent a year aerobraking.') ,
    ],
    wiki: 'ExoMars_Trace_Gas_Orbiter',
    sources: [{ label: 'ESA — ExoMars', url: 'https://www.esa.int/Science_Exploration/Space_Science/ExoMars' }],
  }),
  craft({
    id: 'hope',
    name: t('Hope / Al-Amal (မျှော်လင့်ချက်)', 'Hope / Al-Amal'),
    agency: t('UAE အာကာသအဖွဲ့ (ယူအေအီး)', 'UAE Space Agency'),
    status: t('အလုပ်လုပ်နေဆဲ (၂၀၂၈ အထိ သက်တမ်းတိုး)', 'Operating (extended to 2028)'),
    orbitLabel: t('မြင့်မားသော ဘဲဥပုံပတ်လမ်း', 'High elliptical orbit'),
    altitude: t('၂၀,၀၀၀ × ၄၃,၀၀၀ km', '20,000 x 43,000 km'),
    period: t('၅၅ နာရီ တစ်ပတ်', '55 hours per orbit'),
    overview: t(
      'Hope ဟာ အာရပ်ကမ္ဘာရဲ့ ပထမဆုံး ဂြိုဟ်ခရီးစဉ် ဖြစ်ပြီး ယူအေအီးက ၂၀၂၁ မှာ အင်္ဂါဂြိုဟ် ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ မြင့်မားတဲ့ ပတ်လမ်းကနေ ဂြိုဟ်တစ်ခုလုံးကို တစ်ပြိုင်နက် ကြည့်နိုင်ပြီး ရာသီဥတုနဲ့ လေထုအပေါ်လွှာကို နေ့အချိန်အားလုံးမှာ လေ့လာနိုင်ပါတယ်။\n\nဖုန်မုန်တိုင်းတွေ၊ လေထုလွင့်ထွက်မှုနဲ့ ထူးဆန်းတဲ့ လေထုလှိုင်းပုံစံတွေကို တွေ့ရှိခဲ့ပါတယ်။ ၂၀၂၆ ဖေဖော်ဝါရီမှာ မစ်ရှင်ကို ၂၀၂၈ အထိ သက်တမ်းတိုးခဲ့ပါတယ်။',
      'Hope was the Arab world first interplanetary mission, entering Mars orbit for the UAE in 2021. From its high orbit it sees the whole planet at once and studies weather and the upper atmosphere at all times of day.\n\nIt has tracked dust storms, atmospheric escape and strange wave patterns in the air. In February 2026 the mission was extended to 2028.',
    ),
    history: t(
      'Hope ကို ၂၀၂၀ ဇူလိုင် ၁၉ ရက်မှာ ဂျပန် Tanegashima ကနေ H-IIA ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပြီး ၂၀၂၁ ဖေဖော်ဝါရီ ၉ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ် — UAE တည်ထောင်ခြင်း နှစ် ၅၀ ပြည့်နဲ့ တိုက်ဆိုင်ခဲ့ပါတယ်။\n\nဂြိုဟ်တစ်ခုလုံး မြင်ကွင်းတွေက ရာသီဥတု ပုံစံအသစ်တွေကို ပြသခဲ့ပြီး Deimos ရဲ့ အနီးကပ်ဓာတ်ပုံတွေကိုလည်း ရိုက်ကူးခဲ့ပါတယ်။ အချက်အလက်တွေကို ကမ္ဘာတစ်ဝှမ်း သိပ္ပံပညာရှင်တွေအတွက် အခမဲ့ မျှဝေပေးပါတယ်။',
      'Hope launched on 19 July 2020 from Tanegashima, Japan, on an H-IIA rocket and entered orbit on 9 February 2021, near the UAE 50th anniversary.\n\nIts whole-planet views revealed new weather patterns, and it took close images of Deimos. Its data are shared freely with scientists worldwide.',
    ),
    timeline: [
      { date: '2020-07-19', title: t('လွှတ်တင်', 'Launch'), body: t('ဂျပန်ကနေ H-IIA နဲ့ လွှတ်တင်ပါတယ်။', 'Launched from Japan on H-IIA.') },
      { date: '2021-02-09', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('အာရပ်ကမ္ဘာရဲ့ ပထမဆုံး ဂြိုဟ်ပတ်လမ်းယာဉ် ဖြစ်လာပါတယ်။', 'First Arab interplanetary orbiter.') },
      { date: '2023-04-24', title: t('Deimos အနီးကပ်ဓာတ်ပုံ', 'Deimos close views'), body: t('Deimos ရဲ့ အသေးစိတ်ဆုံး ဓာတ်ပုံအချို့ ရိုက်ပါတယ်။', 'Takes some of the most detailed Deimos images.') },
      { date: '2026-02-17', title: t('၂၀၂၈ အထိ သက်တမ်းတိုး', 'Extended to 2028'), body: t('UAE က မစ်ရှင် သက်တမ်း သုံးနှစ် တိုးပါတယ်။', 'UAE extends the mission by three years.') },
    ],
    instruments: [
      { name: t('EXI ကင်မရာ', 'EXI imager'), body: t('ဂြိုဟ်တစ်ခုလုံး ရောင်စုံဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes whole-planet colour images.') },
      { name: t('EMIRS အနီအောက်ကိရိယာ', 'EMIRS infrared spectrometer'), body: t('အပူချိန်နဲ့ ဖုန်တွေ တိုင်းတာပါတယ်။', 'Measures temperature and dust.') },
      { name: t('EMUS ခရမ်းလွန်ကိရိယာ', 'EMUS ultraviolet spectrometer'), body: t('လေထုအပေါ်လွှာနဲ့ လွင့်ထွက်မှု လေ့လာပါတယ်။', 'Studies the upper atmosphere and escape.') },
    ],
    discoveries: [
      t('ရာသီဥတုနဲ့ ဖုန်မုန်တိုင်း ပုံစံအသစ်တွေ တွေ့ခဲ့ပါတယ်။', 'Found new weather and dust-storm patterns.'),
      t('လေထုအပေါ်လွှာမှာ ထူးဆန်းတဲ့ လှိုင်းပုံစံတွေ မြင်ခဲ့ပါတယ်။', 'Saw strange wave patterns in the upper atmosphere.'),
      t('Deimos ရဲ့ အသေးစိတ်ဓာတ်ပုံတွေ ပေးခဲ့ပါတယ်။', 'Returned detailed Deimos images.') ,
    ],
    facts: [
      t('Al-Amal ဆိုတာ အာရပ်ဘာသာနဲ့ မျှော်လင့်ချက်လို့ အဓိပ္ပာယ်ရပါတယ်။', 'Al-Amal means hope in Arabic.'),
      t('ဂြိုဟ်တစ်ခုလုံးကို တစ်ပြိုင်နက် မြင်နိုင်တဲ့ ပတ်လမ်း ဖြစ်ပါတယ်။', 'Its orbit sees the whole planet at once.') ,
    ],
    wiki: 'Emirates_Mars_Mission',
    sources: [{ label: 'UAE Space Agency — Hope', url: 'https://space.gov.ae/en/projects-and-initiatives/space-exploration/emirates-mars-mission' }],
  }),
  craft({
    id: 'tianwen-1',
    name: t('Tianwen-1 ပတ်လမ်းယာဉ် (ထျန်ဝမ်-၁)', 'Tianwen-1 Orbiter'),
    agency: t('CNSA (တရုတ်)', 'CNSA (China)'),
    status: t('အလုပ်လုပ်နေဆဲ (CNSA ၂၀၂၆ မေလ အတည်ပြု)', 'Operating (CNSA confirmed May 2026)'),
    orbitLabel: t('ဝင်ရိုးစွန်း ဆက်သွယ်ရေးပတ်လမ်း', 'Polar relay orbit'),
    altitude: t('၂၆၅ × ၁၀,၇၀၀ km ခန့်', 'About 265 x 10,700 km'),
    period: t('~၇.၈ နာရီ တစ်ပတ်', 'About 7.8 hours per orbit'),
    overview: t(
      'Tianwen-1 ဟာ တရုတ်ရဲ့ ပထမဆုံး အင်္ဂါဂြိုဟ်ခရီးစဉ် ဖြစ်ပြီး ပတ်လမ်းယာဉ်၊ ဆင်းသက်ယာဉ်နဲ့ Zhurong စက်ရုပ် သုံးမျိုးလုံး ပါဝင်ပါတယ်။ ၂၀၂၁ မေလမှာ Zhurong ကို အောင်မြင်စွာ ချပေးခဲ့ပြီး တရုတ်ဟာ ပထမဆုံးအကြိမ်မှာပဲ ပတ်လမ်းဝင်ခြင်းနဲ့ ဆင်းသက်ခြင်း နှစ်ခုလုံး အောင်မြင်တဲ့ နိုင်ငံ ဖြစ်လာပါတယ်။\n\nပတ်လမ်းယာဉ်က Zhurong ရဲ့ အချက်အလက်တွေ ပြန်ပို့ပေးခဲ့ပြီး အခုထိ မြေပြင်မြေပုံနဲ့ လေ့လာမှုတွေ ဆက်လုပ်နေပါတယ်။ ၂၀၂၆ မေလမှာ CNSA က ယာဉ် တည်ငြိမ်စွာ အလုပ်လုပ်နေကြောင်း အတည်ပြုခဲ့ပါတယ်။',
      'Tianwen-1 was China first Mars mission, combining an orbiter, lander and the Zhurong rover. It delivered Zhurong in May 2021, making China succeed at orbiting and landing on its first attempt.\n\nThe orbiter relayed Zhurong data and continues mapping and remote sensing. In May 2026 CNSA confirmed it is running stably and in good condition.',
    ),
    history: t(
      'Tianwen-1 ကို ၂၀၂၀ ဇူလိုင် ၂၃ ရက်မှာ Long March 5 ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပြီး ၂၀၂၁ ဖေဖော်ဝါရီ ၁၀ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ သုံးလကြာ ဆင်းသက်ရာနေရာ စစ်ဆေးပြီးနောက် မေ ၁၄ ရက်မှာ ဆင်းသက်ယာဉ်က Utopia Planitia မှာ ဆင်းသက်ခဲ့ပါတယ်။\n\nZhurong က တစ်နှစ်ခန့် အလုပ်လုပ်ခဲ့ပြီး ပတ်လမ်းယာဉ်က ဆက်သွယ်ရေးနဲ့ မြေပုံဆွဲမှု ဆက်လုပ်ခဲ့ပါတယ်။ ဂြိုဟ်တစ်ခုလုံး မြေပုံ၊ သတ္တုပါဝင်မှုနဲ့ လေထုလေ့လာမှုတွေကို ပေးခဲ့ပါတယ်။',
      'Tianwen-1 launched on 23 July 2020 on a Long March 5 and entered orbit on 10 February 2021. After three months scouting the landing site, the lander touched down in Utopia Planitia on 14 May.\n\nZhurong worked for about a year while the orbiter relayed data and mapped the planet, returning global maps, mineral data and atmosphere studies.',
    ),
    timeline: [
      { date: '2020-07-23', title: t('လွှတ်တင်', 'Launch'), body: t('Long March 5 နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Long March 5.') },
      { date: '2021-02-10', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('တရုတ်ရဲ့ ပထမဆုံး အင်္ဂါဂြိုဟ်ပတ်လမ်းယာဉ် ဖြစ်လာပါတယ်။', 'China first Mars orbiter.') },
      { date: '2021-05-14', title: t('Zhurong ဆင်းသက်', 'Zhurong landing'), body: t('ဆင်းသက်ယာဉ် Utopia Planitia မှာ ဆင်းပါတယ်။', 'Lander touches down in Utopia Planitia.') },
      { date: '2026-05-20', title: t('အလုပ်လုပ်နေဆဲ အတည်ပြု', 'Confirmed operating'), body: t('CNSA က ယာဉ် ကောင်းမွန်စွာ အလုပ်လုပ်နေကြောင်း ပြောပါတယ်။', 'CNSA says the orbiter is in good condition.') },
    ],
    instruments: [
      { name: t('အလယ်အလတ်/အသေးစိတ် ကင်မရာများ', 'Medium and high-resolution cameras'), body: t('မြေပြင်မြေပုံတွေ ဆွဲပါတယ်။', 'Map the surface.') },
      { name: t('မြေအောက်ရေဒါ', 'Subsurface radar'), body: t('မြေအောက်ရေခဲ ရှာဖွေပါတယ်။', 'Probes underground ice.') },
      { name: t('သတ္တုမြေပုံကိရိယာ', 'Mineral spectrometer'), body: t('သတ္တုပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures mineral composition.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်စက်ကွင်း အကြွင်းတွေ တိုင်းတာပါတယ်။', 'Measures magnetic remnants.') },
    ],
    discoveries: [
      t('ဂြိုဟ်တစ်ခုလုံး မြေပုံ အသေးစိတ် ပေးခဲ့ပါတယ်။', 'Returned detailed global maps.'),
      t('Utopia Planitia မှာ ရေလက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found water-related features in Utopia Planitia.'),
      t('Zhurong အတွက် ဆက်သွယ်ရေး အောင်မြင်စွာ လုပ်ပေးခဲ့ပါတယ်။', 'Relayed Zhurong data successfully.') ,
    ],
    facts: [
      t('Tianwen ဆိုတာ ကောင်းကင်ကို မေးခွန်းထုတ်ခြင်းလို့ အဓိပ္ပာယ်ရပါတယ်။', 'Tianwen means questions to heaven.'),
      t('ပထမဆုံးအကြိမ်မှာပဲ ပတ်လမ်းဝင်ခြင်းနဲ့ ဆင်းသက်ခြင်း အောင်မြင်ခဲ့ပါတယ်။', 'Orbit and landing succeeded on the first attempt.') ,
    ],
    wiki: 'Tianwen-1',
    sources: [{ label: 'CNSA — Tianwen-1', url: 'http://www.cnsa.gov.cn/english/' }],
  }),
  craft({
    id: 'mars-odyssey',
    name: t('2001 Mars Odyssey', '2001 Mars Odyssey'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၂၀၂၆ ဒီဇင်ဘာ ၇ ရက်၊ ၂၅ နှစ်အကြာ)', 'Mission ended 7 Dec 2026 after 25 years'),
    orbitLabel: t('ဝင်ရိုးစွန်း နေညှိပတ်လမ်း', 'Polar sun-synchronous orbit'),
    altitude: t('~၄၀၀ km', 'About 400 km'),
    period: t('၁ နာရီ ၅၈ မိနစ် တစ်ပတ်', '1 hour 58 minutes per orbit'),
    overview: t(
      'Mars Odyssey ဟာ အင်္ဂါဂြိုဟ်မှာ အကြာဆုံး အလုပ်လုပ်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ ၂၀၀၁ အောက်တိုဘာကနေ ၂၀၂၆ ဒီဇင်ဘာ ၇ ရက်အထိ ၂၅ နှစ်ကြာ ပတ်လမ်းထဲမှာ နေခဲ့ပြီး ပတ်လမ်းပေါင်း ၁၁၀,၀၀၀ ကျော် ပတ်ခဲ့ပါတယ်။ မြေအောက်ရေခဲ အများအပြား ရှိကြောင်း ပထမဆုံး ဖော်ထုတ်ခဲ့ပြီး စက်ရုပ်တွေအတွက် ဆက်သွယ်ရေးယာဉ်အဖြစ် နှစ်ပေါင်းများစွာ အလုပ်လုပ်ခဲ့ပါတယ်။\n\n၂၀၂၆ နိုဝင်ဘာမှာ ဦးတည်ချက်ထိန်းဘီး တစ်ခု ပျက်စီးပြီး လောင်စာ ကုန်လုနီးပါး ဖြစ်လာတာကြောင့် NASA က ဒီဇင်ဘာ ၇ ရက်မှာ မစ်ရှင်ကို အဆုံးသတ်ခဲ့ပါတယ်။',
      'Mars Odyssey was the longest-working spacecraft at Mars. It orbited from October 2001 until 7 December 2026 — 25 years and more than 110,000 orbits. It first revealed vast underground ice and relayed data for rovers for many years.\n\nIn November 2026 a reaction wheel failed and fuel was nearly gone, so NASA ended the mission on 7 December 2026.',
    ),
    history: t(
      'Odyssey ကို ၂၀၀၁ ဧပြီ ၇ ရက်မှာ လွှတ်တင်ခဲ့ပြီး အောက်တိုဘာ ၂၄ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ လေထုပွတ်တိုက်မှုနဲ့ ပတ်လမ်းလျှော့ချပြီးနောက် မြေပြင်ဓာတုဖွဲ့စည်းပုံနဲ့ ဟိုက်ဒရိုဂျင် (ရေခဲလက္ခဏာ) မြေပုံတွေ ဆွဲခဲ့ပါတယ်။\n\nSpirit၊ Opportunity၊ Phoenix၊ Curiosity နဲ့ Perseverance တို့အတွက် ဆက်သွယ်ရေးယာဉ်အဖြစ် အလုပ်လုပ်ခဲ့ပြီး ဆင်းသက်ရာနေရာ ရွေးချယ်မှုတွေမှာလည်း ကူညီခဲ့ပါတယ်။ ၂၀၂၆ ဒီဇင်ဘာမှာ မစ်ရှင် ပြီးဆုံးသွားပေမဲ့ သူ့ရဲ့ မှတ်တမ်းက အခြားဂြိုဟ်ပတ်လမ်းမှာ အကြာဆုံး ဆက်တိုက် အလုပ်လုပ်ခဲ့တဲ့ မှတ်တမ်း ဖြစ်ပါတယ်။',
      'Odyssey launched on 7 April 2001 and entered orbit on 24 October. After aerobraking, it mapped surface chemistry and hydrogen — the signature of water ice.\n\nIt relayed for Spirit, Opportunity, Phoenix, Curiosity and Perseverance and helped choose landing sites. When the mission ended in December 2026, it held the record for the longest continually active mission in orbit around another planet.',
    ),
    timeline: [
      { date: '2001-04-07', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Delta II.') },
      { date: '2001-10-24', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('အင်္ဂါဂြိုဟ် ပတ်လမ်းထဲ ဝင်ပါတယ်။', 'Enters Mars orbit.') },
      { date: '2002-05-28', title: t('မြေအောက်ရေခဲ တွေ့', 'Underground ice found'), body: t('ဟိုက်ဒရိုဂျင် အများအပြား တွေ့ရှိပါတယ်။', 'Finds abundant hydrogen, meaning ice.') },
      { date: '2010-12-15', title: t('အကြာဆုံး မစ်ရှင် မှတ်တမ်း', 'Longevity record'), body: t('အင်္ဂါဂြိုဟ်မှာ အကြာဆုံး အလုပ်လုပ်တဲ့ ယာဉ် ဖြစ်လာပါတယ်။', 'Becomes the longest-working Mars spacecraft.') },
      { date: '2026-12-07', title: t('မစ်ရှင် အဆုံးသတ်', 'Mission ends'), body: t('၂၅ နှစ်အကြာ NASA က မစ်ရှင် အဆုံးသတ်ပါတယ်။', 'NASA ends the mission after 25 years.') },
    ],
    instruments: [
      { name: t('THEMIS အနီအောက်ကင်မရာ', 'THEMIS infrared camera'), body: t('အပူချိန်နဲ့ သတ္တုမြေပုံတွေ ဆွဲပါတယ်။', 'Maps temperature and minerals.') },
      { name: t('GRS ဂမ်မာကိရိယာ', 'Gamma Ray Spectrometer'), body: t('မြေအောက်ရေခဲ လက္ခဏာ ရှာဖွေပါတယ်။', 'Detects underground ice signatures.') },
      { name: t('MARIE ဓာတ်ရောင်ခြည်ကိရိယာ', 'MARIE radiation detector'), body: t('ဓာတ်ရောင်ခြည် ပတ်ဝန်းကျင် တိုင်းတာပါတယ်။', 'Measured the radiation environment.') },
    ],
    discoveries: [
      t('မြေအောက်မှာ ရေခဲ အများအပြား ရှိကြောင်း ဖော်ထုတ်ခဲ့ပါတယ်။', 'Revealed vast underground water ice.'),
      t('ဆားဓာတ် ပါဝင်တဲ့ မြေပြင်ဒေသတွေ တွေ့ခဲ့ပါတယ်။', 'Found salt-rich surface regions.'),
      t('စက်ရုပ်ငါးစင်းအတွက် ဆက်သွယ်ရေး လုပ်ပေးခဲ့ပါတယ်။', 'Relayed data for five surface missions.') ,
    ],
    facts: [
      t('နာမည်ကို 2001: A Space Odyssey ရုပ်ရှင်ကို ဂုဏ်ပြုပေးထားတာပါ။', 'Named after the film 2001: A Space Odyssey.'),
      t('ပတ်လမ်းပေါင်း ၁၁၀,၀၀၀ ကျော် ပတ်ခဲ့ပါတယ်။', 'It completed more than 110,000 orbits.') ,
    ],
    wiki: '2001_Mars_Odyssey',
    sources: [{ label: 'NASA — Mars Odyssey', url: 'https://science.nasa.gov/mission/2001-mars-odyssey/' }],
  }),
  craft({
    id: 'maven',
    name: t('MAVEN (မေဗင်)', 'MAVEN'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၂၀၂၅ ဒီဇင်ဘာ အဆက်အသွယ်ပြတ်၊ ၂၀၂၆ ဇွန် တရားဝင် အဆုံးသတ်)', 'Mission ended (contact lost Dec 2025, declared over June 2026)'),
    orbitLabel: t('ဘဲဥပုံပတ်လမ်း', 'Elliptical orbit'),
    altitude: t('၁၅၀ × ၆,၂၂၀ km (အစပိုင်း)', '150 x 6,220 km (initial)'),
    period: t('၄.၅ နာရီ တစ်ပတ်', '4.5 hours per orbit'),
    overview: t(
      'MAVEN ဟာ အင်္ဂါဂြိုဟ် လေထုအပေါ်လွှာကို လေ့လာဖို့ သီးသန့် ပို့ခဲ့တဲ့ ပထမဆုံးယာဉ် ဖြစ်ပါတယ်။ ဂြိုဟ်က လေထုကို အာကာသထဲ ဘယ်လို ဆုံးရှုံးနေလဲဆိုတာ တိုင်းတာပြီး ရှေးဟောင်းကာလမှာ ရေ ဘာကြောင့် ပျောက်ဆုံးသွားလဲဆိုတာ ရှင်းပြပေးခဲ့ပါတယ်။\n\n၂၀၂၅ ဒီဇင်ဘာ ၆ ရက်မှာ ဂြိုဟ်နောက်ဘက် ဖြတ်သွားပြီးနောက် အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။ ယာဉ်ဟာ ထိန်းချုပ်မှုမဲ့ လည်ပတ်နေပြီး ဘက်ထရီ ကုန်သွားပုံ ရပါတယ်။ ၂၀၂၆ ဇွန် ၃ ရက်မှာ NASA က မစ်ရှင်ကို တရားဝင် အဆုံးသတ်ခဲ့ပါတယ်။ အသံတိတ်ယာဉ်က ပတ်လမ်းထဲမှာ ဆက်ရှိနေပါတယ်။',
      'MAVEN was the first spacecraft devoted to the Martian upper atmosphere. It measured how Mars loses air to space and explained how its ancient water was lost.\n\nOn 6 December 2025 it passed behind Mars and never called again; it appears to have spun out of control and drained its batteries. NASA declared the mission over on 3 June 2026. The silent craft remains in orbit.',
    ),
    history: t(
      'MAVEN ကို ၂၀၁၃ နိုဝင်ဘာ ၁၈ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၁၄ စက်တင်ဘာ ၂၁ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ လေထုအပေါ်လွှာထဲ နိမ့်နိမ့်ပျံပြီး နေလေက အမှုန်တွေကို ရိုက်ထုတ်ပုံ (sputtering) ကို ပထမဆုံး တိုက်ရိုက် သက်သေပြခဲ့ပါတယ်။\n\nဆယ်နှစ်ကျော် အလုပ်လုပ်ခဲ့ပြီး စက်ရုပ်တွေအတွက် ဆက်သွယ်ရေးလည်း လုပ်ပေးခဲ့ပါတယ်။ ၂၀၂၅ ဒီဇင်ဘာမှာ အဆက်အသွယ် ပြတ်တောက်သွားပြီး ပြန်ရအောင် ကြိုးစားမှုတွေ မအောင်မြင်ခဲ့တာကြောင့် ၂၀၂၆ ဇွန်မှာ မစ်ရှင် အဆုံးသတ်ခဲ့ပါတယ်။',
      'MAVEN launched on 18 November 2013 and entered orbit on 21 September 2014. Dipping into the upper atmosphere, it gave the first direct evidence of sputtering — solar wind particles knocking air away.\n\nIt worked for more than eleven years and also relayed rover data. After contact was lost in December 2025 and recovery failed, NASA ended the mission in June 2026.',
    ),
    timeline: [
      { date: '2013-11-18', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas V.') },
      { date: '2014-09-21', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('အင်္ဂါဂြိုဟ် ပတ်လမ်းထဲ ဝင်ပါတယ်။', 'Enters Mars orbit.') },
      { date: '2015-11-05', title: t('လေထုဆုံးရှုံးမှု ရလဒ်', 'Atmosphere loss results'), body: t('နေလေက လေထု ခွာချပုံ ပြသပါတယ်။', 'Shows solar wind stripping the atmosphere.') },
      { date: '2025-12-06', title: t('အဆက်အသွယ် ပြတ်', 'Contact lost'), body: t('ဂြိုဟ်နောက်ဘက်က ပြန်မထွက်လာတော့ပါဘူး။', 'Never reappears from behind Mars.') },
      { date: '2026-06-03', title: t('မစ်ရှင် အဆုံးသတ် ကြေညာ', 'Mission declared over'), body: t('NASA က ပြန်မရနိုင်ကြောင်း ကြေညာပါတယ်။', 'NASA declares it unrecoverable.') },
    ],
    instruments: [
      { name: t('NGIMS ဓာတ်ငွေ့တိုင်းကိရိယာ', 'NGIMS mass spectrometer'), body: t('လေထုအပေါ်လွှာ ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measures upper-atmosphere composition.') },
      { name: t('SWIA နေလေကိရိယာ', 'SWIA solar wind analyser'), body: t('နေလေ အမှုန်တွေ တိုင်းတာပါတယ်။', 'Measures solar wind particles.') },
      { name: t('IUVS ခရမ်းလွန်ကိရိယာ', 'IUVS ultraviolet spectrometer'), body: t('လွင့်ထွက်နေတဲ့ ဓာတ်ငွေ့တွေ ကြည့်ပါတယ်။', 'Watches escaping gases.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်စက်ကွင်း အကြွင်းတွေ တိုင်းတာပါတယ်။', 'Measures magnetic remnants.') },
    ],
    discoveries: [
      t('လေထု အာကာသထဲ လွင့်ထွက်နေတာ တိုက်ရိုက် တိုင်းတာခဲ့ပါတယ်။', 'Directly measured air escaping to space.'),
      t('နေမုန်တိုင်းတွေမှာ လွင့်ထွက်မှု အဆများစွာ တိုးကြောင်း ပြသခဲ့ပါတယ်။', 'Showed escape surges during solar storms.'),
      t('ရှေးဟောင်းရေ ပျောက်ဆုံးပုံကို ရှင်းပြပေးခဲ့ပါတယ်။', 'Explained how ancient water was lost.') ,
    ],
    facts: [
      t('MAVEN ဆိုတာ Mars Atmosphere and Volatile Evolution ရဲ့ အတိုကောက် ဖြစ်ပါတယ်။', 'MAVEN stands for Mars Atmosphere and Volatile Evolution.'),
      t('အသံတိတ်ယာဉ်က နှစ်ပေါင်း ၅၀–၁၀၀ ခန့် ပတ်လမ်းထဲ ဆက်ရှိနေမှာပါ။', 'The silent craft will stay in orbit for 50 to 100 years.') ,
    ],
    wiki: 'MAVEN',
    sources: [{ label: 'NASA — MAVEN', url: 'https://science.nasa.gov/mission/maven/' }],
  }),
  craft({
    id: 'mangalyaan',
    name: t('Mangalyaan / Mars Orbiter Mission', 'Mangalyaan / Mars Orbiter Mission'),
    agency: t('ISRO (အိန္ဒိယ)', 'ISRO (India)'),
    status: t('ခရီးစဉ်ပြီး (၂၀၂၂ အဆက်အသွယ် ပြတ်)', 'Mission ended (contact lost 2022)'),
    orbitLabel: t('မြင့်မားသော ဘဲဥပုံပတ်လမ်း', 'High elliptical orbit'),
    altitude: t('၃၆၆ × ၈၀,၄၇၃ km', '366 x 80,473 km'),
    period: t('၇၂.၉ နာရီ တစ်ပတ်', '72.9 hours per orbit'),
    overview: t(
      'Mangalyaan ဟာ အိန္ဒိယရဲ့ ပထမဆုံး အင်္ဂါဂြိုဟ်ယာဉ် ဖြစ်ပြီး ပထမဆုံးအကြိမ်မှာပဲ ပတ်လမ်းထဲ အောင်မြင်စွာ ဝင်ရောက်ခဲ့ပါတယ်။ ကုန်ကျစရိတ်က ဒေါ်လာ ၇၄ သန်းခန့်ပဲ ရှိပြီး အလွန်သက်သာတဲ့ မစ်ရှင်အဖြစ် နာမည်ကြီးပါတယ်။\n\n၂၀၁၄ ကနေ ၂၀၂၂ အထိ ရှစ်နှစ်ကြာ အလုပ်လုပ်ခဲ့ပြီး ဂြိုဟ်တစ်ခုလုံး ဓာတ်ပုံတွေနဲ့ လေထုလေ့လာမှုတွေ ပေးခဲ့ပါတယ်။ လောင်စာကုန်ပြီး ကြတ်ချိန်ရှည်ကြာမှုကြောင့် ၂၀၂၂ မှာ အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။',
      'Mangalyaan was India first Mars spacecraft and entered orbit on its first attempt. Costing only about 74 million dollars, it became famous as a remarkably economical mission.\n\nIt worked from 2014 to 2022, returning whole-planet images and atmosphere studies. Out of fuel and unable to survive a long eclipse, contact was lost in 2022.',
    ),
    history: t(
      'Mangalyaan ကို ၂၀၁၃ နိုဝင်ဘာ ၅ ရက်မှာ PSLV ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ကမ္ဘာပတ်လမ်းကနေ တဖြည်းဖြည်း အရှိန်တိုးပြီး အင်္ဂါဂြိုဟ်ဆီ ထွက်ခွာခဲ့တာ ဖြစ်ပါတယ်။ ၂၀၁၄ စက်တင်ဘာ ၂၄ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပြီး အိန္ဒိယဟာ အင်္ဂါဂြိုဟ်ကို ရောက်တဲ့ စတုတ္ထမြောက် အာကာသအဖွဲ့ ဖြစ်လာပါတယ်။\n\nစီစဉ်ထားတဲ့ ခြောက်လထက် အများကြီး ကျော်လွန်ပြီး ရှစ်နှစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ၂၀၂၂ ဧပြီလမှာ အဆက်အသွယ် ပြတ်တောက်သွားပြီး ISRO က မစ်ရှင် ပြီးဆုံးကြောင်း အတည်ပြုခဲ့ပါတယ်။',
      'Mangalyaan launched on 5 November 2013 on a PSLV rocket, gradually raising its Earth orbit before departing for Mars. It entered orbit on 24 September 2014, making India the fourth space agency to reach Mars.\n\nIt worked eight years, far beyond its six-month plan. Contact was lost in April 2022 and ISRO confirmed the mission had ended.',
    ),
    timeline: [
      { date: '2013-11-05', title: t('လွှတ်တင်', 'Launch'), body: t('PSLV နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on PSLV.') },
      { date: '2014-09-24', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('ပထမဆုံးအကြိမ်မှာပဲ အောင်မြင်ပါတယ်။', 'Succeeds on the first attempt.') },
      { date: '2016-09-24', title: t('နှစ်နှစ် ပြည့်', 'Two years at Mars'), body: t('စီစဉ်သက်တမ်းထက် ကျော်လွန်သွားပါတယ်။', 'Far beyond its planned life.') },
      { date: '2022-04-01', title: t('အဆက်အသွယ် ပြတ်', 'Contact lost'), body: t('လောင်စာကုန်ပြီး အသံတိတ်သွားပါတယ်။', 'Falls silent, out of fuel.') },
    ],
    instruments: [
      { name: t('Mars Colour Camera', 'Mars Colour Camera'), body: t('ဂြိုဟ်တစ်ခုလုံး ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes whole-planet images.') },
      { name: t('Methane Sensor', 'Methane Sensor'), body: t('မီသိန်းဓာတ်ငွေ့ ရှာဖွေပါတယ်။', 'Searches for methane.') },
      { name: t('TIS အနီအောက်ကိရိယာ', 'Thermal Infrared Spectrometer'), body: t('သတ္တုပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures mineral composition.') },
    ],
    discoveries: [
      t('ဂြိုဟ်တစ်ခုလုံး ဓာတ်ပုံအပြည့်အစုံတွေ ပေးခဲ့ပါတယ်။', 'Returned full-disc images of Mars.'),
      t('လေထုလွင့်ထွက်မှု လေ့လာမှုတွေ လုပ်ခဲ့ပါတယ်။', 'Studied atmospheric escape.') ,
      t('သက်သာတဲ့ ကုန်ကျစရိတ်နဲ့ ဂြိုဟ်ခရီး သွားနိုင်ကြောင်း ပြသခဲ့ပါတယ်။', 'Proved interplanetary flight can be economical.') ,
    ],
    facts: [
      t('ကုန်ကျစရိတ်က ဟောလိဝုဒ်ရုပ်ရှင် Gravity ထက်တောင် နည်းပါတယ်။', 'It cost less than the film Gravity.') ,
      t('Mangalyaan ဆိုတာ ဟိန္ဒီဘာသာနဲ့ အင်္ဂါဂြိုဟ်ယာဉ်လို့ အဓိပ္ပာယ်ရပါတယ်။', 'Mangalyaan means Mars craft in Hindi.') ,
    ],
    wiki: 'Mars_Orbiter_Mission',
    sources: [{ label: 'ISRO — Mars Orbiter Mission', url: 'https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html' }],
  }),
  craft({
    id: 'mgs',
    name: t('Mars Global Surveyor (MGS)', 'Mars Global Surveyor (MGS)'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၂၀၀၆ အဆက်အသွယ် ပြတ်)', 'Mission ended (contact lost 2006)'),
    orbitLabel: t('ဝင်ရိုးစွန်း နေညှိပတ်လမ်း', 'Polar sun-synchronous orbit'),
    altitude: t('~၃၇၈ km', 'About 378 km'),
    period: t('၁၁၇ မိနစ် တစ်ပတ်', '117 minutes per orbit'),
    overview: t(
      'Mars Global Surveyor ဟာ ၁၉၉၇ မှာ ပတ်လမ်းထဲ ဝင်ရောက်ပြီး အင်္ဂါဂြိုဟ်ကို တစ်ပတ်လုံး မြေပုံဆွဲပေးခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ လေထုပွတ်တိုက်မှုကို ပထမဆုံး အပြည့်အဝ အသုံးပြုခဲ့တဲ့ ယာဉ်လည်း ဖြစ်ပါတယ်။ သူ့ရဲ့ လေဆာအမြင့်တိုင်းကိရိယာက မြောက်ဘက်လွင်ပြင်တွေ အလွန်ချောမွေ့ကြောင်းနဲ့ ဝင်ရိုးစွန်းဦးထုပ်တွေ အရွယ်အစားကို တိုင်းတာပေးခဲ့ပါတယ်။\n\nသံလိုက်စက်ကွင်း အကြွင်းအကျန်တွေ မြေပြင်မှာ ကျန်နေကြောင်း တွေ့ရှိခဲ့ပြီး ရှေးဟောင်းကာလမှာ ကမ္ဘာလုံး သံလိုက်စက်ကွင်း ရှိခဲ့ကြောင်း သက်သေပြခဲ့ပါတယ်။ ၂၀၀၆ မှာ အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။',
      'Mars Global Surveyor entered orbit in 1997 and mapped the whole planet. It was the first craft to fully use aerobraking. Its laser altimeter measured the smoothness of the northern plains and the size of the polar caps.\n\nIt found magnetic remnants frozen in the crust, proving Mars once had a global magnetic field. Contact was lost in 2006.',
    ),
    history: t(
      'MGS ကို ၁၉၉၆ နိုဝင်ဘာ ၇ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၁၉၉၇ စက်တင်ဘာ ၁၂ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ ဆိုလာပြားတစ်ခု ပျက်စီးနေတာကြောင့် လေထုပွတ်တိုက်မှုကို ဖြည်းဖြည်းချင်း လုပ်ခဲ့ရပြီး မြေပုံဆွဲမှု ၁၉၉၉ မှ စတင်နိုင်ခဲ့ပါတယ်။\n\nကိုးနှစ်ကြာ အလုပ်လုပ်ခဲ့ပြီး ရေစီးကြောင်းတွေ၊ အလွှာကျောက်တွေ၊ မီးတောင်ပေါက်ခွက်အသစ်တွေကို တွေ့ရှိခဲ့ပါတယ်။ Spirit နဲ့ Opportunity အတွက် ဆက်သွယ်ရေးလည်း လုပ်ပေးခဲ့ပါတယ်။ ၂၀၀၆ နိုဝင်ဘာမှာ ဆော့ဖ်ဝဲအမှားကြောင့် အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။',
      'MGS launched on 7 November 1996 and entered orbit on 12 September 1997. A damaged solar panel forced slow, gentle aerobraking, and mapping began in 1999.\n\nOver nine years it found gullies, layered rocks and fresh craters, and relayed for Spirit and Opportunity. A software error ended contact in November 2006.',
    ),
    timeline: [
      { date: '1996-11-07', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Delta II.') },
      { date: '1997-09-12', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('ပတ်လမ်းထဲ ဝင်ရောက်ပါတယ်။', 'Enters orbit.') },
      { date: '1999-03-01', title: t('မြေပုံဆွဲမှု စတင်', 'Mapping begins'), body: t('တစ်ပတ်လုံး မြေပုံဆွဲမှု စတင်ပါတယ်။', 'Global mapping begins.') },
      { date: '2006-11-02', title: t('အဆက်အသွယ် ပြတ်', 'Contact lost'), body: t('ဆော့ဖ်ဝဲအမှားကြောင့် အသံတိတ်သွားပါတယ်။', 'A software error silences it.') },
    ],
    instruments: [
      { name: t('MOC ကင်မရာ', 'Mars Orbiter Camera'), body: t('အသေးစိတ် မြေပြင်ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes detailed surface images.') },
      { name: t('MOLA လေဆာအမြင့်တိုင်းကိရိယာ', 'MOLA laser altimeter'), body: t('မြေပြင်အမြင့် တိကျစွာ တိုင်းတာပါတယ်။', 'Measures terrain height precisely.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်အကြွင်းတွေ ရှာဖွေပါတယ်။', 'Finds magnetic remnants.') },
      { name: t('TES အနီအောက်ကိရိယာ', 'Thermal Emission Spectrometer'), body: t('သတ္တုပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures mineral composition.') },
    ],
    discoveries: [
      t('သံလိုက်စက်ကွင်း အကြွင်းတွေ တွေ့ရှိခဲ့ပါတယ်။', 'Found magnetic field remnants in the crust.'),
      t('ရေစီးကြောင်း လက္ခဏာတွေ ပထမဆုံး မြင်ခဲ့ပါတယ်။', 'First saw gullies suggesting recent flows.'),
      t('မြောက်ဘက်လွင်ပြင်တွေ အလွန်ချောမွေ့ကြောင်း တိုင်းတာခဲ့ပါတယ်။', 'Measured the remarkably smooth northern plains.') ,
    ],
    facts: [
      t('လေထုပွတ်တိုက်မှုကို ပထမဆုံး အပြည့်အဝ သုံးခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။', 'First craft to fully use aerobraking.') ,
      t('သူ့ရဲ့ မြေပုံတွေက နောက်မစ်ရှင်တွေအတွက် အခြေခံ ဖြစ်ခဲ့ပါတယ်။', 'Its maps guided later missions.') ,
    ],
    wiki: 'Mars_Global_Surveyor',
    sources: [{ label: 'NASA — Mars Global Surveyor', url: 'https://science.nasa.gov/mission/mars-global-surveyor/' }],
  }),
  craft({
    id: 'mariner-9',
    name: t('Mariner 9 (မာရီနာ ၉)', 'Mariner 9'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၁၉၇၂)', 'Mission ended 1972'),
    orbitLabel: t('ဘဲဥပုံပတ်လမ်း', 'Elliptical orbit'),
    altitude: t('၁,၃၉၈ × ၁၇,၉၁၆ km', '1,398 x 17,916 km'),
    period: t('၁၂ နာရီ ၃၄ မိနစ် တစ်ပတ်', '12 hours 34 minutes per orbit'),
    overview: t(
      'Mariner 9 ဟာ အခြားဂြိုဟ်တစ်လုံးကို ပတ်တဲ့ ပထမဆုံး အာကာသယာဉ် ဖြစ်ပါတယ်။ ၁၉၇၁ နိုဝင်ဘာ ၁၄ ရက်မှာ အင်္ဂါဂြိုဟ် ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပေမဲ့ ဂြိုဟ်တစ်ခုလုံး ဖုန်မုန်တိုင်းကြီး ဖုံးနေတာကြောင့် လပေါင်းများစွာ စောင့်ခဲ့ရပါတယ်။ မုန်တိုင်း ရှင်းသွားတဲ့အခါ Olympus Mons၊ Valles Marineris နဲ့ ရှေးဟောင်းမြစ်ကြောင်းတွေကို ပထမဆုံး မြင်တွေ့ခဲ့ရပါတယ်။\n\nဓာတ်ပုံပေါင်း ၇,၀၀၀ ကျော် ရိုက်ကူးပြီး မျက်နှာပြင်ရဲ့ ၈၅% ကို မြေပုံဆွဲပေးခဲ့ပါတယ်။ အင်္ဂါဂြိုဟ်အပေါ် လူတွေရဲ့ အမြင်ကို လုံးဝ ပြောင်းလဲပေးခဲ့တဲ့ မစ်ရှင် ဖြစ်ပါတယ်။',
      'Mariner 9 was the first spacecraft to orbit another planet. It arrived on 14 November 1971 to find Mars wrapped in a planet-wide dust storm and waited months for it to clear. When the dust settled, it revealed Olympus Mons, Valles Marineris and ancient river channels for the first time.\n\nIt took more than 7,000 photographs and mapped 85% of the surface, completely changing our view of Mars.',
    ),
    history: t(
      'Mariner 9 ကို ၁၉၇၁ မေ ၃၀ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ သူ့အမွှာ Mariner 8 ကတော့ လွှတ်တင်စဉ် ပျက်စီးသွားခဲ့ပါတယ်။ နိုဝင်ဘာ ၁၄ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပြီး ဆိုဗီယက် Mars 2 ထက် ရက်ပိုင်းစောပြီး ပထမဆုံး ပတ်လမ်းယာဉ် ဖြစ်လာပါတယ်။\n\nဖုန်မုန်တိုင်းကြောင့် ကင်မရာတွေကို ပိတ်ထားခဲ့ရပြီး ၁၉၇၂ ဇန်နဝါရီမှ မြေပြင်ကို မြင်ရပါတယ်။ မီးတောင်ကြီးတွေ၊ ချောက်ကြီးနဲ့ မြစ်ကြောင်းဟောင်းတွေက ရှေးဟောင်းကာလမှာ ရေ စီးဆင်းခဲ့ဖူးကြောင်း ပထမဆုံး သက်သေ ဖြစ်ခဲ့ပါတယ်။ ၁၉၇၂ အောက်တိုဘာမှာ လောင်စာကုန်ပြီး မစ်ရှင် ပြီးဆုံးခဲ့ပါတယ်။',
      'Mariner 9 launched on 30 May 1971; its twin Mariner 8 was lost at launch. It entered orbit on 14 November, days ahead of the Soviet Mars 2, becoming the first orbiter of another planet.\n\nDust forced its cameras off until January 1972. The giant volcanoes, great canyon and dry river channels were the first evidence that water once flowed. The mission ended in October 1972 when its fuel ran out.',
    ),
    timeline: [
      { date: '1971-05-30', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Centaur နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas-Centaur.') },
      { date: '1971-11-14', title: t('ပထမဆုံး ပတ်လမ်းယာဉ်', 'First orbiter'), body: t('အခြားဂြိုဟ်ကို ပတ်တဲ့ ပထမဆုံးယာဉ် ဖြစ်လာပါတယ်။', 'First spacecraft to orbit another planet.') },
      { date: '1972-01-02', title: t('ဖုန်မုန်တိုင်း ရှင်း', 'Dust clears'), body: t('မြေပြင်ကို စတင် မြင်ရပါတယ်။', 'The surface becomes visible.') },
      { date: '1972-10-27', title: t('မစ်ရှင် ပြီးဆုံး', 'Mission ends'), body: t('လောင်စာကုန်ပြီး အသံတိတ်သွားပါတယ်။', 'Fuel exhausted, it falls silent.') },
    ],
    instruments: [
      { name: t('တီဗီကင်မရာ နှစ်လုံး', 'Two television cameras'), body: t('မြေပြင်ဓာတ်ပုံ ၇,၀၀၀ ကျော် ရိုက်ပါတယ်။', 'Took more than 7,000 surface photos.') },
      { name: t('အနီအောက် ရေဒီယိုမီတာ', 'Infrared radiometer'), body: t('မြေပြင်အပူချိန် တိုင်းတာပါတယ်။', 'Measured surface temperatures.') },
      { name: t('ခရမ်းလွန်/အနီအောက် ကိရိယာများ', 'UV and IR spectrometers'), body: t('လေထုဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured atmospheric composition.') },
    ],
    discoveries: [
      t('Olympus Mons နဲ့ Valles Marineris ကို ပထမဆုံး မြင်ခဲ့ပါတယ်။', 'First saw Olympus Mons and Valles Marineris.'),
      t('ရှေးဟောင်းမြစ်ကြောင်းတွေ တွေ့ရှိခဲ့ပါတယ်။', 'Found ancient river channels.'),
      t('လနှစ်စင်းရဲ့ အနီးကပ်ဓာတ်ပုံတွေ ရိုက်ခဲ့ပါတယ်။', 'Photographed both moons up close.') ,
    ],
    facts: [
      t('Valles Marineris ကို ဒီယာဉ်ကို ဂုဏ်ပြုပြီး အမည်ပေးထားတာပါ။', 'Valles Marineris is named in its honour.') ,
      t('ဖုန်မုန်တိုင်းကြောင့် လပေါင်းများစွာ စောင့်ခဲ့ရပါတယ်။', 'It waited months for the dust storm to clear.') ,
    ],
    wiki: 'Mariner_9',
    sources: [{ label: 'NASA — Mariner 9', url: 'https://science.nasa.gov/mission/mariner-9/' }],
  }),
  craft({
    id: 'mariner-4',
    name: t('Mariner 4 (မာရီနာ ၄)', 'Mariner 4'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၁၉၆၅ ဖြတ်ပျံ)', 'Mission ended (1965 flyby)'),
    orbitLabel: t('ဖြတ်ပျံသန်းမှု (ပတ်လမ်းမဝင်)', 'Flyby (no orbit)'),
    altitude: t('အနီးဆုံး ၉,၈၄၆ km', 'Closest approach 9,846 km'),
    period: t('ဖြတ်ပျံ ၂၅ မိနစ် ခန့် ဓာတ်ပုံရိုက်', 'About 25 minutes of imaging'),
    overview: t(
      'Mariner 4 ဟာ အင်္ဂါဂြိုဟ်ရဲ့ အနီးကပ်ဓာတ်ပုံတွေကို ပထမဆုံး ရိုက်ကူးပေးခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ ၁၉၆၅ ဇူလိုင် ၁၅ ရက်မှာ ဖြတ်ပျံပြီး ဓာတ်ပုံ ၂၂ ပုံ ရိုက်ကူးခဲ့ပါတယ်။ ဓာတ်ပုံတွေမှာ လမျက်နှာပြင်လို မီးတောင်ပေါက်ခွက်တွေ ပြည့်နှက်နေတဲ့ မြေပြင်ကို မြင်ရပြီး တူးမြောင်းတွေ၊ သက်ရှိတွေ ရှိတယ်ဆိုတဲ့ မျှော်လင့်ချက်တွေ ပျောက်ကွယ်သွားခဲ့ပါတယ်။\n\nလေထုက ထင်ထားတာထက် အများကြီး ပါးကြောင်းနဲ့ သံလိုက်စက်ကွင်း မရှိကြောင်းလည်း တိုင်းတာခဲ့ပါတယ်။',
      'Mariner 4 took the first close-up photographs of Mars. Flying past on 15 July 1965, it captured 22 images showing a cratered, Moon-like surface. Hopes of canals and life faded.\n\nIt also measured an atmosphere far thinner than expected and no magnetic field.',
    ),
    history: t(
      'Mariner 4 ကို ၁၉၆၄ နိုဝင်ဘာ ၂၈ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ သူ့အမွှာ Mariner 3 ကတော့ အဖုံးမပွင့်လို့ ကျရှုံးသွားခဲ့ပါတယ်။ ခုနစ်လခွဲကြာ ခရီးအပြီး ၁၉၆၅ ဇူလိုင် ၁၅ ရက်မှာ ၉,၈၄၆ ကီလိုမီတာ အကွာကနေ ဖြတ်ပျံခဲ့ပါတယ်။\n\nဓာတ်ပုံတွေကို တိပ်ပေါ် မှတ်တမ်းတင်ပြီး နောက်ရက်တွေမှာ ဖြည်းဖြည်းချင်း ကမ္ဘာကို ပြန်ပို့ခဲ့ပါတယ် — တစ်ပုံကို ရှစ်နာရီခန့် ကြာပါတယ်။ အင်ဂျင်နီယာတွေက နံပါတ်တွေကို လက်နဲ့ အရောင်ခြယ်ပြီး ပထမဆုံး ပုံရိပ်ကို ဖန်တီးခဲ့ပါတယ်။',
      'Mariner 4 launched on 28 November 1964; its twin Mariner 3 failed when its cover stuck. After a seven-and-a-half-month cruise it flew past Mars on 15 July 1965 at 9,846 km.\n\nImages were recorded on tape and sent back slowly over the following days, about eight hours per picture. Engineers hand-coloured printouts of the numbers to create the first image.',
    ),
    timeline: [
      { date: '1964-11-28', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Agena နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas-Agena.') },
      { date: '1965-07-15', title: t('အင်္ဂါဂြိုဟ် ဖြတ်ပျံ', 'Mars flyby'), body: t('ပထမဆုံး အနီးကပ်ဓာတ်ပုံ ၂၂ ပုံ ရိုက်ပါတယ်။', 'Takes the first 22 close-up photos.') },
      { date: '1965-07-16', title: t('ဓာတ်ပုံများ ပြန်ပို့', 'Images sent home'), body: t('တိပ်ကနေ ဖြည်းဖြည်း ပြန်ပို့ပါတယ်။', 'Images replayed slowly from tape.') },
      { date: '1967-12-21', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('နေပတ်လမ်းထဲမှာ အသံတိတ်သွားပါတယ်။', 'Falls silent in solar orbit.') },
    ],
    instruments: [
      { name: t('တီဗီကင်မရာ', 'Television camera'), body: t('ဓာတ်ပုံ ၂၂ ပုံ ရိုက်ကူးပါတယ်။', 'Captured 22 photographs.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်စက်ကွင်း မရှိကြောင်း ပြသပါတယ်။', 'Showed no magnetic field.') },
      { name: t('ရေဒီယိုစမ်းသပ်မှု', 'Radio occultation'), body: t('လေထုပါးကြောင်း တိုင်းတာပါတယ်။', 'Measured the thin atmosphere.') },
    ],
    discoveries: [
      t('ပထမဆုံး အနီးကပ်ဓာတ်ပုံတွေမှာ မီးတောင်ပေါက်ခွက်တွေ မြင်ရပါတယ်။', 'First close-ups showed a cratered surface.'),
      t('လေထုက အလွန်ပါးကြောင်း တိုင်းတာခဲ့ပါတယ်။', 'Measured a very thin atmosphere.'),
      t('သံလိုက်စက်ကွင်း မရှိကြောင်း တွေ့ခဲ့ပါတယ်။', 'Found no magnetic field.') ,
    ],
    facts: [
      t('ဓာတ်ပုံတစ်ပုံ ပြန်ပို့ဖို့ ရှစ်နာရီခန့် ကြာပါတယ်။', 'Each picture took about eight hours to send.') ,
      t('ပထမဆုံးပုံကို လက်နဲ့ အရောင်ခြယ်ပြီး ဖန်တီးခဲ့ပါတယ်။', 'The first image was hand-coloured from numbers.') ,
    ],
    wiki: 'Mariner_4',
    sources: [{ label: 'NASA — Mariner 4', url: 'https://science.nasa.gov/mission/mariner-4/' }],
  }),
  craft({
    id: 'mariner-6',
    name: t('Mariner 6 (မာရီနာ ၆)', 'Mariner 6'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၁၉၆၉ ဖြတ်ပျံ)', 'Mission ended (1969 flyby)'),
    orbitLabel: t('ဖြတ်ပျံသန်းမှု', 'Flyby'),
    altitude: t('အနီးဆုံး ၃,၄၃၁ km', 'Closest approach 3,431 km'),
    period: t('ဖြတ်ပျံ ဓာတ်ပုံရိုက်', 'Flyby imaging'),
    overview: t(
      'Mariner 6 ဟာ ၁၉၆၉ ဇူလိုင် ၃၁ ရက်မှာ အင်္ဂါဂြိုဟ်ကို ဖြတ်ပျံပြီး အီကွေတာဒေသကို ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။ Mariner 7 နဲ့ အမွှာယာဉ် ဖြစ်ပြီး နှစ်စင်းပေါင်း ဓာတ်ပုံ ၂၀၀ ခန့် ရိုက်ကူးခဲ့ပါတယ်။ မီးတောင်ပေါက်ခွက်တွေအပြင် ရှုပ်ထွေးတဲ့ မြေပြင်ပုံစံတွေကိုပါ မြင်တွေ့ခဲ့ရပါတယ်။',
      'Mariner 6 flew past Mars on 31 July 1969, imaging the equatorial regions. With its twin Mariner 7 it returned about 200 photographs, showing craters and more varied, chaotic terrain.',
    ),
    history: t(
      'Mariner 6 ကို ၁၉၆၉ ဖေဖော်ဝါရီ ၂၄ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဇူလိုင် ၃၁ ရက်မှာ ၃,၄၃၁ ကီလိုမီတာ အကွာကနေ ဖြတ်ပျံပြီး အီကွေတာအနီး မြေပြင်ကို ရိုက်ကူးခဲ့ပါတယ်။\n\nလေထုဖွဲ့စည်းပုံနဲ့ အပူချိန်တွေကို တိုင်းတာခဲ့ပြီး မျက်နှာပြင်မှာ ရေအရည် တည်ရှိနိုင်တဲ့ အခြေအနေ မရှိကြောင်း ပြသခဲ့ပါတယ်။ သူ့ရဲ့ အချက်အလက်တွေက Viking ဆင်းသက်ရာနေရာ ရွေးချယ်မှုအတွက် အထောက်အကူ ဖြစ်ခဲ့ပါတယ်။',
      'Mariner 6 launched on 24 February 1969 and flew past Mars on 31 July at 3,431 km, imaging near the equator.\n\nIt measured atmospheric composition and temperatures, showing conditions unsuitable for liquid water on the surface. Its data helped plan the Viking landings.',
    ),
    timeline: [
      { date: '1969-02-24', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Centaur နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas-Centaur.') },
      { date: '1969-07-31', title: t('အင်္ဂါဂြိုဟ် ဖြတ်ပျံ', 'Mars flyby'), body: t('အီကွေတာဒေသကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Images the equatorial regions.') },
      { date: '1969-08-01', title: t('အချက်အလက် ပြန်ပို့', 'Data returned'), body: t('ဓာတ်ပုံနဲ့ တိုင်းတာမှုတွေ ပို့ပါတယ်။', 'Sends photos and measurements.') },
    ],
    instruments: [
      { name: t('တီဗီကင်မရာ နှစ်လုံး', 'Two television cameras'), body: t('မြေပြင်ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Take surface photographs.') },
      { name: t('အနီအောက် ကိရိယာများ', 'Infrared instruments'), body: t('အပူချိန်နဲ့ ဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measure temperature and composition.') },
      { name: t('ခရမ်းလွန် ကိရိယာ', 'Ultraviolet spectrometer'), body: t('လေထုအပေါ်လွှာ လေ့လာပါတယ်။', 'Studies the upper atmosphere.') },
    ],
    discoveries: [
      t('ရှုပ်ထွေးတဲ့ မြေပြင်ပုံစံတွေ မြင်တွေ့ခဲ့ပါတယ်။', 'Saw chaotic, varied terrain.'),
      t('လေထုက CO₂ အများစု ဖြစ်ကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed the CO₂ atmosphere.') ,
      t('တောင်ဝင်ရိုးစွန်းဦးထုပ်က CO₂ နှင်းခဲ ဖြစ်နိုင်ကြောင်း ပြသခဲ့ပါတယ်။', 'Suggested the south cap is CO₂ frost.') ,
    ],
    facts: [
      t('Mariner 7 နဲ့ ငါးရက်ခြားပြီး ဖြတ်ပျံခဲ့ပါတယ်။', 'It flew by five days before Mariner 7.') ,
      t('Apollo 11 လဆင်းသက်ပြီး ရက်ပိုင်းအကြာမှာ ဖြတ်ပျံခဲ့တာပါ။', 'Its flyby came days after Apollo 11 landed on the Moon.') ,
    ],
    wiki: 'Mariner_6_and_7',
    sources: [{ label: 'NASA — Mariner 6 and 7', url: 'https://science.nasa.gov/mission/mariner-6-and-7/' }],
  }),
  craft({
    id: 'mariner-7',
    name: t('Mariner 7 (မာရီနာ ၇)', 'Mariner 7'),
    agency: NASA,
    status: t('ခရီးစဉ်ပြီး (၁၉၆၉ ဖြတ်ပျံ)', 'Mission ended (1969 flyby)'),
    orbitLabel: t('ဖြတ်ပျံသန်းမှု', 'Flyby'),
    altitude: t('အနီးဆုံး ၃,၅၅၀ km', 'Closest approach 3,550 km'),
    period: t('ဖြတ်ပျံ ဓာတ်ပုံရိုက်', 'Flyby imaging'),
    overview: t(
      'Mariner 7 ဟာ ၁၉၆၉ ဩဂုတ် ၅ ရက်မှာ အင်္ဂါဂြိုဟ်ကို ဖြတ်ပျံပြီး တောင်ဘက်ခြမ်းနဲ့ တောင်ဝင်ရိုးစွန်းဦးထုပ်ကို ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။ Mariner 6 ရဲ့ အချက်အလက်တွေကို သုံးပြီး ရိုက်ကူးမယ့်နေရာတွေကို ပြန်ညှိခဲ့တာကြောင့် ပိုကောင်းတဲ့ ဓာတ်ပုံတွေ ရခဲ့ပါတယ်။',
      'Mariner 7 flew past Mars on 5 August 1969, imaging the southern hemisphere and south polar cap. Using Mariner 6 results to retarget its cameras, it returned even better pictures.',
    ),
    history: t(
      'Mariner 7 ကို ၁၉၆၉ မတ် ၂၇ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဩဂုတ် ၅ ရက်မှာ ၃,၅၅၀ ကီလိုမီတာ အကွာကနေ ဖြတ်ပျံခဲ့ပါတယ်။\n\nတောင်ဝင်ရိုးစွန်းဦးထုပ်ရဲ့ အပူချိန်ကို တိုင်းတာရာမှာ CO₂ နှင်းခဲ ဖြစ်ကြောင်း ပြသခဲ့ပါတယ်။ Mariner 6/7 နှစ်စင်းရဲ့ ဓာတ်ပုံတွေက မျက်နှာပြင်ရဲ့ ၂၀% ခန့်ကို ဖုံးလွှမ်းခဲ့ပြီး Viking မစ်ရှင်အတွက် လမ်းခင်းပေးခဲ့ပါတယ်။',
      'Mariner 7 launched on 27 March 1969 and flew past Mars on 5 August at 3,550 km.\n\nTemperature measurements showed the south polar cap is frozen CO₂. Together Mariner 6 and 7 imaged about 20% of the surface and paved the way for Viking.',
    ),
    timeline: [
      { date: '1969-03-27', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas-Centaur နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas-Centaur.') },
      { date: '1969-08-05', title: t('အင်္ဂါဂြိုဟ် ဖြတ်ပျံ', 'Mars flyby'), body: t('တောင်ဘက်ခြမ်းကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Images the southern hemisphere.') },
      { date: '1969-08-06', title: t('ဝင်ရိုးစွန်းဦးထုပ် တိုင်းတာ', 'Polar cap measured'), body: t('CO₂ နှင်းခဲ ဖြစ်ကြောင်း ပြသပါတယ်။', 'Shows the cap is CO₂ frost.') },
    ],
    instruments: [
      { name: t('တီဗီကင်မရာ နှစ်လုံး', 'Two television cameras'), body: t('မြေပြင်ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Take surface photographs.') },
      { name: t('အနီအောက် ကိရိယာများ', 'Infrared instruments'), body: t('အပူချိန် တိုင်းတာပါတယ်။', 'Measure temperatures.') },
      { name: t('ခရမ်းလွန် ကိရိယာ', 'Ultraviolet spectrometer'), body: t('လေထု လေ့လာပါတယ်။', 'Studies the atmosphere.') },
    ],
    discoveries: [
      t('တောင်ဝင်ရိုးစွန်းဦးထုပ်က CO₂ နှင်းခဲ ဖြစ်ကြောင်း ပြသခဲ့ပါတယ်။', 'Showed the south cap is CO₂ frost.'),
      t('မျက်နှာပြင် ၂၀% ခန့် ဓာတ်ပုံရိုက်နိုင်ခဲ့ပါတယ်။', 'Imaged about 20% of the surface with Mariner 6.') ,
    ],
    facts: [
      t('Mariner 6 ရဲ့ ရလဒ်နဲ့ ကင်မရာတွေကို ပြန်ညှိခဲ့ပါတယ်။', 'Its cameras were retargeted using Mariner 6 results.') ,
      t('Viking ဆင်းသက်မှုအတွက် လမ်းခင်းပေးခဲ့ပါတယ်။', 'It paved the way for the Viking landings.') ,
    ],
    wiki: 'Mariner_6_and_7',
    sources: [{ label: 'NASA — Mariner 6 and 7', url: 'https://science.nasa.gov/mission/mariner-6-and-7/' }],
  }),
];

export const MARS_CRAFT_BY_ID: Record<MarsCraftId, MarsCraft> = Object.fromEntries(
  MARS_CRAFT.map((c) => [c.id, c]),
) as Record<MarsCraftId, MarsCraft>;

// ------------------------------------------------------------- surface craft
// Placements mirror venusLanders.ts: spread across the surface terrain,
// spaced well apart. Models are prepared in parallel at /models/<id>.glb.

export interface MarsLanderPlacement {
  id: MarsLanderId;
  model: string;
  modelUrl: string;
  /** Position on the Mars surface terrain (metres). */
  position: [number, number, number];
  rotationY: number;
  /** Showcase framing scale (models are metre-scale, base at y=0). */
  showcaseScale: number;
  creditName: string;
}

export const MARS_LANDERS: MarsLanderPlacement[] = [
  { id: 'viking-1', model: '/models/viking-lander.glb', modelUrl: '/models/viking-lander.glb', position: [-21, 0.92, -10], rotationY: 0.6, showcaseScale: 0.5, creditName: 'Viking 1' },
  { id: 'viking-2', model: '/models/viking-lander.glb', modelUrl: '/models/viking-lander.glb', position: [-14, 0.92, -12], rotationY: -0.5, showcaseScale: 0.5, creditName: 'Viking 2' },
  { id: 'pathfinder', model: '/models/pathfinder.glb', modelUrl: '/models/pathfinder.glb', position: [-7, 0.92, -10], rotationY: 0.3, showcaseScale: 0.7, creditName: 'Mars Pathfinder' },
  { id: 'sojourner', model: '/models/pathfinder.glb', modelUrl: '/models/pathfinder.glb', position: [-3.5, 0.92, -8.5], rotationY: 1.0, showcaseScale: 1.4, creditName: 'Sojourner' },
  { id: 'spirit', model: '/models/spirit-william.glb', modelUrl: '/models/spirit-william.glb', position: [0, 0.92, -11], rotationY: -0.7, showcaseScale: 0.45, creditName: 'Spirit' },
  { id: 'opportunity', model: '/models/opportunity.glb', modelUrl: '/models/opportunity.glb', position: [7, 0.92, -10], rotationY: 0.8, showcaseScale: 0.8, creditName: 'Opportunity' },
  { id: 'phoenix', model: '/models/phoenix.glb', modelUrl: '/models/phoenix.glb', position: [14, 0.92, -12], rotationY: -0.3, showcaseScale: 0.6, creditName: 'Phoenix' },
  { id: 'curiosity', model: '/models/curiosity.glb', modelUrl: '/models/curiosity.glb', position: [21, 0.92, -10], rotationY: 0.5, showcaseScale: 0.55, creditName: 'Curiosity' },
  { id: 'insight', model: '/models/insight.glb', modelUrl: '/models/insight.glb', position: [-17.5, 0.92, -22], rotationY: -1.0, showcaseScale: 0.6, creditName: 'InSight' },
  { id: 'perseverance', model: '/models/perseverance.glb', modelUrl: '/models/perseverance.glb', position: [-7, 0.92, -24], rotationY: 0.4, showcaseScale: 0.55, creditName: 'Perseverance' },
  { id: 'ingenuity', model: '/models/ingenuity.glb', modelUrl: '/models/ingenuity.glb', position: [-2.5, 0.92, -21.5], rotationY: 1.2, showcaseScale: 1.0, creditName: 'Ingenuity' },
  { id: 'zhurong', model: '/models/zhurong.glb', modelUrl: '/models/zhurong.glb', position: [7, 0.92, -23], rotationY: -0.6, showcaseScale: 0.75, creditName: 'Zhurong' },
];

export const MARS_LANDER_IDS: MarsLanderId[] = MARS_LANDERS.map((l) => l.id);
export const isMarsLanderId = (id: string | null | undefined): boolean =>
  !!id && (MARS_LANDER_IDS as string[]).includes(id);

interface MarsLanderSpec {
  id: MarsLanderId;
  name: LocalizedText;
  agency: LocalizedText;
  launchDate: string;
  vehicle: LocalizedText;
  site: LocalizedText;
  landed: LocalizedText;
  status: SpacecraftContent['status'];
  statusDetail: LocalizedText;
  massKg: number;
  size: LocalizedText;
  power: LocalizedText;
  overview: LocalizedText;
  history: LocalizedText;
  timeline: SpacecraftContent['timeline'];
  instruments: SpacecraftContent['instruments'];
  discoveries: LocalizedText[];
  technology: LocalizedText;
  funFacts: LocalizedText[];
  wiki: string;
}

const CAPE = t('အမေရိကန် Cape Canaveral', 'Cape Canaveral, United States');
const ROVER_TECH = t(
  'စက်ရုပ်ကားဟာ ဘီးခြောက်လုံးနဲ့ rocker-bogie ဆိုင်းထိန်းစနစ် သုံးထားတာကြောင့် ကျောက်တုံးတွေပေါ် တက်နိုင်ပါတယ်။ ကင်မရာတွေနဲ့ မြေပြင်ကို ကြည့်ပြီး အတားအဆီးတွေကို ကိုယ်တိုင် ရှောင်ကွင်းနိုင်ပါတယ်။ ကမ္ဘာနဲ့ ဆက်သွယ်ရေးက ပတ်လမ်းယာဉ်တွေကတစ်ဆင့် ဖြစ်ပြီး အချက်ပြမှုက မိနစ် ၃–၂၂ ကြာတာကြောင့် တိုက်ရိုက် မောင်းနှင်လို့ မရပါဘူး။',
  'The rover uses six wheels on a rocker-bogie suspension to climb over rocks. Cameras let it spot and avoid hazards by itself. It talks to Earth through orbiters, and signals take 3 to 22 minutes, so it cannot be driven live.',
);
const LANDER_TECH = t(
  'ဆင်းသက်ယာဉ်ဟာ လေထုထဲ အရှိန်ပြင်းပြင်းနဲ့ ဝင်ရောက်ပြီး အပူခံအကာအကွယ်၊ လေထီးနဲ့ အင်ဂျင်တွေကို အဆင့်ဆင့် သုံးပြီး ဆင်းသက်ပါတယ်။ အင်္ဂါဂြိုဟ်လေထုက ပါးတာကြောင့် လေထီးတစ်ခုတည်းနဲ့ မလုံလောက်ပါဘူး — ဒါကို ခုနစ်မိနစ် ထိတ်လန့်မှု (seven minutes of terror) လို့ ခေါ်ကြပါတယ်။',
  'The lander enters the atmosphere at high speed and slows in stages: heat shield, parachute, then engines. The thin air makes a parachute alone useless — engineers call the sequence the seven minutes of terror.',
);

const LANDER_SPECS: MarsLanderSpec[] = [
  {
    id: 'viking-1',
    name: t('Viking 1 (ဗိုက်ကင်း ၁)', 'Viking 1'),
    agency: NASA,
    launchDate: '1975-08-20',
    vehicle: t('Titan IIIE-Centaur ဒုံးပျံ', 'Titan IIIE-Centaur rocket'),
    site: CAPE,
    landed: t('၁၉၇၆ ဇူလိုင် ၂၀ ရက် Chryse Planitia တွင် ဆင်းသက်', 'Landed 20 July 1976 in Chryse Planitia'),
    status: 'completed',
    statusDetail: t('၁၉၈၂ နိုဝင်ဘာအထိ ၆ နှစ်ကျော် အလုပ်လုပ်ခဲ့', 'Worked more than 6 years, until November 1982'),
    massKg: 572,
    size: t('အကျယ် ၃ မီတာခန့်၊ ခြေထောက်သုံးချောင်း', 'About 3 m across, three legs'),
    power: t('ရေဒီယိုသတ္တိကြွ ဂျင်နရေတာ (RTG)', 'Radioisotope generators (RTG)'),
    overview: t(
      'Viking 1 ဟာ အင်္ဂါဂြိုဟ်မျက်နှာပြင်ပေါ် ပထမဆုံး အောင်မြင်စွာ ဆင်းသက်ပြီး ကြာရှည် အလုပ်လုပ်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ ၁၉၇၆ ဇူလိုင် ၂၀ ရက်မှာ ဆင်းသက်ပြီး ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံတွေ ပို့ပေးခဲ့ပါတယ်။ မြေနမူနာတွေကို စမ်းသပ်ပြီး သက်ရှိလက္ခဏာ ရှာဖွေခဲ့ပေမဲ့ ရလဒ်တွေက မရှင်းလင်းခဲ့ပါဘူး။\n\nခြောက်နှစ်ကျော် အလုပ်လုပ်ခဲ့ပြီး ရာသီဥတု၊ မြေငလျင်နဲ့ မြေပြင်ပုံစံတွေကို မှတ်တမ်းတင်ခဲ့ပါတယ်။',
      'Viking 1 was the first spacecraft to land successfully on Mars and work there for years. It touched down on 20 July 1976 and sent the first surface photographs. It tested soil for signs of life, with puzzling, inconclusive results.\n\nIt worked for more than six years, recording weather, quakes and the landscape.',
    ),
    history: t(
      'Viking မစ်ရှင်နှစ်ခုကို ၁၉၇၅ မှာ လွှတ်တင်ခဲ့ပါတယ်။ ပတ်လမ်းယာဉ်တွေက ဆင်းသက်ရာနေရာတွေ ရှာဖွေပြီးနောက် Viking 1 ဟာ အမေရိကန် လဆင်းသက်မှု ခုနစ်နှစ်ပြည့် နေ့ဖြစ်တဲ့ ၁၉၇၆ ဇူလိုင် ၂၀ ရက်မှာ Chryse Planitia မှာ ဆင်းသက်ခဲ့ပါတယ်။\n\nမြေစမ်းသပ်မှု သုံးခုမှာ ထူးဆန်းတဲ့ ဓာတုတုံ့ပြန်မှုတွေ တွေ့ရပေမဲ့ အော်ဂဲနစ်ပစ္စည်း မတွေ့ခဲ့တာကြောင့် သက်ရှိမဟုတ်ဘဲ မြေဓာတုဗေဒကြောင့်လို့ ယူဆခဲ့ကြပါတယ်။ ဒီမေးခွန်းက ဒီနေ့အထိ ဆွေးနွေးနေဆဲ ဖြစ်ပါတယ်။ ၁၉၈၂ မှာ မှားယွင်းတဲ့ အမိန့်တစ်ခုကြောင့် အင်တင်နာ လမ်းလွဲသွားပြီး အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။',
      'The two Viking missions launched in 1975. After the orbiters scouted landing sites, Viking 1 landed in Chryse Planitia on 20 July 1976, seven years after the first Moon landing.\n\nThree soil experiments showed strange chemical reactions, but no organic material was found, so scientists blamed soil chemistry rather than life — a debate that continues today. In 1982 a faulty command mispointed its antenna and contact was lost.',
    ),
    timeline: [
      { date: '1975-08-20', title: t('လွှတ်တင်', 'Launch'), body: t('Titan IIIE နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Titan IIIE.') },
      { date: '1976-06-19', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('ပတ်လမ်းယာဉ် ဝင်ရောက်ပါတယ်။', 'Orbiter enters Mars orbit.') },
      { date: '1976-07-20', title: t('ပထမဆုံး ဆင်းသက်မှု', 'First landing'), body: t('Chryse Planitia မှာ ဆင်းပြီး ပထမဆုံးဓာတ်ပုံ ပို့ပါတယ်။', 'Lands in Chryse Planitia, sends first photo.') },
      { date: '1982-11-13', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('အင်တင်နာ လမ်းလွဲပြီး အသံတိတ်သွားပါတယ်။', 'Antenna mispointed, contact lost.') },
    ],
    instruments: [
      { name: t('သက်ရှိရှာဖွေစမ်းသပ်မှုများ', 'Biology experiments'), body: t('မြေထဲမှာ သက်ရှိလက္ခဏာ ရှာဖွေပါတယ်။', 'Searched soil for signs of life.') },
      { name: t('ကင်မရာများ', 'Cameras'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Took panoramic photographs.') },
      { name: t('ရာသီဥတုကိရိယာများ', 'Weather instruments'), body: t('အပူချိန်၊ လေတိုက်နှုန်း တိုင်းတာပါတယ်။', 'Measured temperature and wind.') },
      { name: t('မြေတူးလက်တံ', 'Sampling arm'), body: t('မြေနမူနာ တူးယူပါတယ်။', 'Dug soil samples.') },
    ],
    discoveries: [
      t('ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံတွေ ရရှိခဲ့ပါတယ်။', 'Returned the first surface photographs.'),
      t('မြေက ထူးဆန်းတဲ့ ဓာတုတုံ့ပြန်မှုတွေ ပြသခဲ့ပါတယ်။', 'Soil showed strange chemical reactions.'),
      t('ပန်းရောင်ကောင်းကင်ကို ပထမဆုံး မြင်ခဲ့ပါတယ်။', 'First saw the pink Martian sky.') ,
    ],
    technology: LANDER_TECH,
    funFacts: [
      t('လဆင်းသက်မှု ခုနစ်နှစ်ပြည့်နေ့မှာ ဆင်းသက်ခဲ့ပါတယ်။', 'It landed seven years to the day after Apollo 11.') ,
      t('မှားယွင်းတဲ့ အမိန့်တစ်ခုကြောင့် အဆက်အသွယ် ပြတ်သွားပါတယ်။', 'A single faulty command ended the mission.') ,
    ],
    wiki: 'Viking_1',
  },
  {
    id: 'viking-2',
    name: t('Viking 2 (ဗိုက်ကင်း ၂)', 'Viking 2'),
    agency: NASA,
    launchDate: '1975-09-09',
    vehicle: t('Titan IIIE-Centaur ဒုံးပျံ', 'Titan IIIE-Centaur rocket'),
    site: CAPE,
    landed: t('၁၉၇၆ စက်တင်ဘာ ၃ ရက် Utopia Planitia တွင် ဆင်းသက်', 'Landed 3 September 1976 in Utopia Planitia'),
    status: 'completed',
    statusDetail: t('၁၉၈၀ ဧပြီအထိ အလုပ်လုပ်ခဲ့', 'Worked until April 1980'),
    massKg: 572,
    size: t('အကျယ် ၃ မီတာခန့်၊ ခြေထောက်သုံးချောင်း', 'About 3 m across, three legs'),
    power: t('ရေဒီယိုသတ္တိကြွ ဂျင်နရေတာ (RTG)', 'Radioisotope generators (RTG)'),
    overview: t(
      'Viking 2 ဟာ Viking 1 ရဲ့ အမွှာယာဉ် ဖြစ်ပြီး Utopia Planitia မှာ ဆင်းသက်ခဲ့ပါတယ်။ ဆောင်းရာသီမှာ မြေပြင်ပေါ် နှင်းခဲပါးလေး ကျလာတာကို ဓာတ်ပုံရိုက်ပြခဲ့ပြီး ရေငွေ့နဲ့ နှင်းခဲ ဖြစ်စဉ်တွေကို ပြသခဲ့ပါတယ်။\n\nသူ့ရဲ့ ငလျင်တိုင်းကိရိယာကလည်း အလုပ်လုပ်ခဲ့ပြီး အင်္ဂါဂြိုဟ်ငလျင် ဖြစ်နိုင်တဲ့ ဖြစ်ရပ်တစ်ခုကို မှတ်တမ်းတင်နိုင်ခဲ့ပါတယ်။',
      'Viking 2, twin of Viking 1, landed in Utopia Planitia. It photographed a thin layer of frost forming on the ground in winter, showing water vapour at work.\n\nIts seismometer also worked and may have recorded a marsquake.',
    ),
    history: t(
      'Viking 2 ကို ၁၉၇၅ စက်တင်ဘာ ၉ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၁၉၇၆ စက်တင်ဘာ ၃ ရက်မှာ ဆင်းသက်ခဲ့ပါတယ်။ ကျောက်တုံးတွေ များတဲ့ မြေပြင်ပေါ် ဆင်းသက်ခဲ့ပြီး ခြေထောက်တစ်ချောင်းက ကျောက်တုံးပေါ် တင်နေခဲ့ပါတယ်။\n\nသုံးနှစ်ခွဲကြာ အလုပ်လုပ်ခဲ့ပြီး နှင်းခဲကျမှု၊ ရာသီဥတုနဲ့ မြေစမ်းသပ်မှုတွေကို လုပ်ဆောင်ခဲ့ပါတယ်။ ဘက်ထရီတွေ ပျက်စီးလာတာကြောင့် ၁၉၈၀ ဧပြီမှာ အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။ Zhurong စက်ရုပ်ကလည်း နောက်ပိုင်းမှာ Utopia Planitia မှာပဲ ဆင်းသက်ခဲ့ပါတယ်။',
      'Viking 2 launched on 9 September 1975 and landed on 3 September 1976 among many rocks, with one foot resting on a boulder.\n\nIt worked for three and a half years, watching frost form and running soil tests. Failing batteries ended contact in April 1980. Decades later, Zhurong also landed in Utopia Planitia.',
    ),
    timeline: [
      { date: '1975-09-09', title: t('လွှတ်တင်', 'Launch'), body: t('Titan IIIE နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Titan IIIE.') },
      { date: '1976-09-03', title: t('ဆင်းသက်', 'Landing'), body: t('Utopia Planitia မှာ ဆင်းပါတယ်။', 'Lands in Utopia Planitia.') },
      { date: '1979-05-01', title: t('နှင်းခဲ ဓာတ်ပုံ', 'Frost photographed'), body: t('မြေပြင်ပေါ် နှင်းခဲ ကျလာတာ မြင်ရပါတယ်။', 'Frost seen forming on the ground.') },
      { date: '1980-04-11', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('ဘက်ထရီ ပျက်စီးပြီး အသံတိတ်သွားပါတယ်။', 'Batteries fail, contact lost.') },
    ],
    instruments: [
      { name: t('သက်ရှိရှာဖွေစမ်းသပ်မှုများ', 'Biology experiments'), body: t('မြေထဲ သက်ရှိလက္ခဏာ ရှာပါတယ်။', 'Searched soil for life signs.') },
      { name: t('ငလျင်တိုင်းကိရိယာ', 'Seismometer'), body: t('မြေတုန်ခါမှု တိုင်းတာပါတယ်။', 'Measured ground shaking.') },
      { name: t('ကင်မရာများ', 'Cameras'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Took panoramas.') },
      { name: t('ရာသီဥတုကိရိယာများ', 'Weather instruments'), body: t('ရာသီဥတု မှတ်တမ်းတင်ပါတယ်။', 'Recorded the weather.') },
    ],
    discoveries: [
      t('မြေပြင်ပေါ် နှင်းခဲကျမှု ဓာတ်ပုံရိုက်ပြခဲ့ပါတယ်။', 'Photographed frost forming on the ground.'),
      t('အင်္ဂါဂြိုဟ်ငလျင် ဖြစ်နိုင်တဲ့ ဖြစ်ရပ် မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'May have recorded a marsquake.') ,
      t('မြေစမ်းသပ်ရလဒ်တွေ Viking 1 နဲ့ ဆင်တူကြောင်း ပြသခဲ့ပါတယ်။', 'Soil results matched Viking 1.') ,
    ],
    technology: LANDER_TECH,
    funFacts: [
      t('ခြေထောက်တစ်ချောင်းက ကျောက်တုံးပေါ် တင်နေခဲ့ပါတယ်။', 'One foot rested on a rock.') ,
      t('Zhurong ကလည်း ဒီလွင်ပြင်မှာပဲ ဆင်းသက်ခဲ့ပါတယ်။', 'Zhurong later landed on the same plain.') ,
    ],
    wiki: 'Viking_2',
  },
  {
    id: 'pathfinder',
    name: t('Mars Pathfinder', 'Mars Pathfinder'),
    agency: NASA,
    launchDate: '1996-12-04',
    vehicle: t('Delta II ဒုံးပျံ', 'Delta II rocket'),
    site: CAPE,
    landed: t('၁၉၉၇ ဇူလိုင် ၄ ရက် Ares Vallis တွင် ဆင်းသက်', 'Landed 4 July 1997 in Ares Vallis'),
    status: 'completed',
    statusDetail: t('၁၉၉၇ စက်တင်ဘာအထိ အလုပ်လုပ်ခဲ့', 'Worked until September 1997'),
    massKg: 360,
    size: t('ပန်းပွင့်ပုံ ဆိုလာပြားများ၊ အကျယ် ၃ မီတာခန့်', 'Petal solar panels, about 3 m across'),
    power: t('ဆိုလာပြားများ', 'Solar panels'),
    overview: t(
      'Mars Pathfinder ဟာ လေအိတ်တွေနဲ့ ခုန်ဆင်းသက်တဲ့ နည်းလမ်းအသစ်ကို စမ်းသပ်ခဲ့ပြီး Sojourner စက်ရုပ်ငယ်ကို သယ်ဆောင်လာခဲ့ပါတယ်။ ၁၉၉၇ ဇူလိုင် ၄ ရက် အမေရိကန် လွတ်လပ်ရေးနေ့မှာ Ares Vallis မှာ ဆင်းသက်ခဲ့ပါတယ်။\n\nဓာတ်ပုံပေါင်း ၁၆,၅၀၀ ကျော် ပို့ပေးခဲ့ပြီး ကျောက်တုံးတွေနဲ့ မြေပြင်ပုံစံတွေက ရှေးဟောင်းရေကြီးမှု လက္ခဏာတွေ ပြသခဲ့ပါတယ်။ ကုန်ကျစရိတ် သက်သာတဲ့ မစ်ရှင်ပုံစံအသစ်ကို ပြသခဲ့ပါတယ်။',
      'Mars Pathfinder tested a new way to land — bouncing on airbags — and carried the little Sojourner rover. It landed in Ares Vallis on 4 July 1997, American Independence Day.\n\nIt returned more than 16,500 images showing rocks shaped by ancient floods, and proved a low-cost mission style.',
    ),
    history: t(
      'Pathfinder ကို ၁၉၉၆ ဒီဇင်ဘာ ၄ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ဆင်းသက်စဉ်မှာ လေထီး၊ အင်ဂျင်နဲ့ လေအိတ်တွေကို သုံးပြီး မြေပြင်ပေါ် ခုန်ပေါက်ကာ ရပ်တန့်ခဲ့ပါတယ်။ ပန်းပွင့်ပုံ အကာတွေ ပွင့်လာပြီး Sojourner ဆင်းလာခဲ့ပါတယ်။\n\nစီစဉ်ထားတဲ့ တစ်လထက် ကျော်လွန်ပြီး သုံးလနီးပါး အလုပ်လုပ်ခဲ့ပါတယ်။ ၁၉၉၇ စက်တင်ဘာမှာ အဆက်အသွယ် ပြတ်တောက်သွားပြီး ဘက်ထရီကုန်သွားပုံ ရပါတယ်။ ဒီနည်းလမ်းကို Spirit နဲ့ Opportunity တို့မှာလည်း သုံးခဲ့ပါတယ်။',
      'Pathfinder launched on 4 December 1996. Landing used a parachute, rockets and airbags, bouncing across the surface before stopping. Petals opened and Sojourner rolled out.\n\nIt worked nearly three months, beyond its one-month plan. Contact was lost in September 1997, probably from battery failure. Spirit and Opportunity later used the same airbag method.',
    ),
    timeline: [
      { date: '1996-12-04', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Delta II.') },
      { date: '1997-07-04', title: t('လေအိတ်နဲ့ ဆင်းသက်', 'Airbag landing'), body: t('Ares Vallis မှာ ခုန်ဆင်းပါတယ်။', 'Bounces to a stop in Ares Vallis.') },
      { date: '1997-07-06', title: t('Sojourner ဆင်းလာ', 'Sojourner rolls out'), body: t('စက်ရုပ်ငယ် မြေပြင်ပေါ် ဆင်းလာပါတယ်။', 'The little rover reaches the ground.') },
      { date: '1997-09-27', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('အသံတိတ်သွားပါတယ်။', 'Falls silent.') },
    ],
    instruments: [
      { name: t('IMP ကင်မရာ', 'Imager for Mars Pathfinder'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Took panoramic images.') },
      { name: t('ရာသီဥတုကိရိယာများ', 'Weather station'), body: t('အပူချိန်၊ ဖိအား၊ လေတိုက်နှုန်း တိုင်းတာပါတယ်။', 'Measured temperature, pressure and wind.') },
      { name: t('လေအိတ်ဆင်းသက်စနစ်', 'Airbag landing system'), body: t('ခုန်ဆင်းသက်မှု နည်းလမ်းအသစ် စမ်းသပ်ပါတယ်။', 'Tested the bouncing landing method.') },
    ],
    discoveries: [
      t('ရှေးဟောင်းရေကြီးမှု လက္ခဏာတွေ ပြသခဲ့ပါတယ်။', 'Showed signs of ancient catastrophic floods.'),
      t('လေအိတ်ဆင်းသက်နည်း အလုပ်ဖြစ်ကြောင်း ပြသခဲ့ပါတယ်။', 'Proved airbag landing works.') ,
      t('ကျောက်တုံးအမျိုးမျိုး ပါဝင်မှုတွေ တိုင်းတာခဲ့ပါတယ်။', 'Measured varied rock compositions.') ,
    ],
    technology: LANDER_TECH,
    funFacts: [
      t('ဆင်းသက်ယာဉ်ကို Carl Sagan ကို ဂုဏ်ပြုပြီး အမည်ပေးထားပါတယ်။', 'The lander was renamed for Carl Sagan.') ,
      t('ဝက်ဘ်ဆိုက်မှာ ဓာတ်ပုံတွေ တင်ပေးလို့ လူသန်းချီ ကြည့်ခဲ့ကြပါတယ်။', 'Millions followed its photos on the early web.') ,
    ],
    wiki: 'Mars_Pathfinder',
  },
  {
    id: 'sojourner',
    name: t('Sojourner စက်ရုပ်ငယ်', 'Sojourner Rover'),
    agency: NASA,
    launchDate: '1996-12-04',
    vehicle: t('Delta II ဒုံးပျံ (Pathfinder နှင့်အတူ)', 'Delta II rocket (with Pathfinder)'),
    site: CAPE,
    landed: t('၁၉၉၇ ဇူလိုင် ၄ ရက် Ares Vallis တွင် ဆင်းသက်', 'Landed 4 July 1997 in Ares Vallis'),
    status: 'completed',
    statusDetail: t('၁၉၉၇ စက်တင်ဘာအထိ ၈၃ ရက် အလုပ်လုပ်ခဲ့', 'Worked 83 days, until September 1997'),
    massKg: 11,
    size: t('အရှည် ၆၅ စင်တီမီတာ၊ အမြင့် ၃၀ စင်တီမီတာ', '65 cm long, 30 cm tall'),
    power: t('ဆိုလာပြားနှင့် ဘက်ထရီ', 'Solar panel and battery'),
    overview: t(
      'Sojourner ဟာ အခြားဂြိုဟ်ပေါ်မှာ ပထမဆုံး မောင်းနှင်ခဲ့တဲ့ စက်ရုပ်ကား ဖြစ်ပါတယ်။ မိုက်ခရိုဝေ့ဖ်မီးဖိုအရွယ်ခန့်ပဲ ရှိပြီး အလေးချိန် ၁၁ ကီလိုဂရမ်ပဲ ရှိပါတယ်။ ကျောက်တုံးတွေဆီ သွားပြီး ဓာတုပါဝင်မှုတွေ တိုင်းတာခဲ့ပါတယ်။\n\nစီစဉ်ထားတဲ့ ခုနစ်ရက်ထက် ကျော်လွန်ပြီး ၈၃ ရက် အလုပ်လုပ်ခဲ့ပါတယ်။ နောက်ပိုင်း စက်ရုပ်အားလုံးရဲ့ ရှေ့ပြေး ဖြစ်ပါတယ်။',
      'Sojourner was the first rover to drive on another planet. About the size of a microwave oven and only 11 kg, it visited rocks and measured their chemistry.\n\nPlanned for seven days, it worked for 83. It was the ancestor of every rover that followed.',
    ),
    history: t(
      'Sojourner ကို Pathfinder နဲ့အတူ သယ်ဆောင်လာခဲ့ပြီး ၁၉၉၇ ဇူလိုင် ၆ ရက်မှာ မြေပြင်ပေါ် ဆင်းလာခဲ့ပါတယ်။ ကျောက်တုံးတွေကို Barnacle Bill၊ Yogi စတဲ့ ကာတွန်းနာမည်တွေ ပေးပြီး တစ်ခုချင်းစီကို သွားရောက် တိုင်းတာခဲ့ပါတယ်။\n\nစုစုပေါင်း မီတာ ၁၀၀ ကျော် မောင်းနှင်ခဲ့ပါတယ်။ Pathfinder အသံတိတ်သွားတဲ့အခါ Sojourner လည်း ဆက်သွယ်ရေး ပြတ်တောက်သွားပါတယ်။ သူ့ရဲ့ အောင်မြင်မှုက Spirit၊ Opportunity၊ Curiosity နဲ့ Perseverance တို့အတွက် လမ်းခင်းပေးခဲ့ပါတယ်။',
      'Carried by Pathfinder, Sojourner rolled onto the surface on 6 July 1997. It visited rocks nicknamed Barnacle Bill and Yogi, measuring each one.\n\nIt drove more than 100 metres in total. When Pathfinder fell silent, Sojourner lost its link too. Its success paved the way for Spirit, Opportunity, Curiosity and Perseverance.',
    ),
    timeline: [
      { date: '1997-07-04', title: t('ဆင်းသက်', 'Landing'), body: t('Pathfinder နဲ့အတူ ဆင်းပါတယ်။', 'Lands with Pathfinder.') },
      { date: '1997-07-06', title: t('ပထမဆုံး မောင်းနှင်', 'First drive'), body: t('အခြားဂြိုဟ်ပေါ် ပထမဆုံး စက်ရုပ်မောင်းနှင်မှု ဖြစ်ပါတယ်။', 'First rover drive on another planet.') },
      { date: '1997-09-27', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('Pathfinder နဲ့အတူ အသံတိတ်သွားပါတယ်။', 'Falls silent with Pathfinder.') },
    ],
    instruments: [
      { name: t('APXS ဓာတုတိုင်းကိရိယာ', 'APXS spectrometer'), body: t('ကျောက်ပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures rock composition.') },
      { name: t('ကင်မရာများ', 'Cameras'), body: t('လမ်းကြောင်း ကြည့်ဖို့ ဖြစ်ပါတယ်။', 'For navigation and views.') },
      { name: t('ဘီးခြောက်လုံး', 'Six wheels'), body: t('ကျောက်တုံးတွေ တက်နိုင်ပါတယ်။', 'Climb over rocks.') },
    ],
    discoveries: [
      t('ကျောက်တုံးတွေမှာ ကမ္ဘာ့ကျောက်တွေနဲ့ ဆင်တူတဲ့ ပါဝင်မှု တွေ့ခဲ့ပါတယ်။', 'Rocks resembled Earth volcanic rocks.'),
      t('စက်ရုပ်ကား မောင်းနှင်မှု အလုပ်ဖြစ်ကြောင်း ပြသခဲ့ပါတယ်။', 'Proved roving on Mars works.') ,
    ],
    technology: ROVER_TECH,
    funFacts: [
      t('နာမည်ကို Sojourner Truth ကို ဂုဏ်ပြုပေးထားပါတယ်။', 'Named for Sojourner Truth.') ,
      t('အရွယ်က မိုက်ခရိုဝေ့ဖ်မီးဖိုလောက်ပဲ ရှိပါတယ်။', 'It was microwave-oven sized.') ,
    ],
    wiki: 'Sojourner_(rover)',
  },
  {
    id: 'spirit',
    name: t('Spirit စက်ရုပ်', 'Spirit Rover'),
    agency: NASA,
    launchDate: '2003-06-10',
    vehicle: t('Delta II ဒုံးပျံ', 'Delta II rocket'),
    site: CAPE,
    landed: t('၂၀၀၄ ဇန်နဝါရီ ၄ ရက် Gusev ချိုင့်ဝှမ်းတွင် ဆင်းသက်', 'Landed 4 January 2004 in Gusev Crater'),
    status: 'completed',
    statusDetail: t('၂၀၁၀ မှာ သဲထဲ နစ်ပြီး အဆက်အသွယ် ပြတ်', 'Stuck in sand, contact lost 2010'),
    massKg: 185,
    size: t('အရှည် ၁.၆ မီတာ၊ အမြင့် ၁.၅ မီတာ', '1.6 m long, 1.5 m tall'),
    power: t('ဆိုလာပြားများ', 'Solar panels'),
    overview: t(
      'Spirit ဟာ Opportunity ရဲ့ အမွှာစက်ရုပ် ဖြစ်ပြီး Gusev ချိုင့်ဝှမ်းမှာ ဆင်းသက်ခဲ့ပါတယ်။ ရှေးဟောင်းရေကန် ဖြစ်နိုင်တဲ့ နေရာကို ရှာဖွေခဲ့ပြီး Columbia Hills တောင်ကုန်းတွေမှာ ရေနဲ့ပြောင်းလဲခဲ့တဲ့ ကျောက်တွေ တွေ့ရှိခဲ့ပါတယ်။\n\nစီစဉ်ထားတဲ့ ရက် ၉၀ ထက် အများကြီး ကျော်လွန်ပြီး ခြောက်နှစ်ကျော် အလုပ်လုပ်ခဲ့ပါတယ်။ နောက်ဆုံးမှာ သဲပျော့ထဲ နစ်ဝင်သွားပြီး ဆောင်းရာသီကို မကျော်လွှားနိုင်ခဲ့ပါဘူး။',
      'Spirit, twin of Opportunity, landed in Gusev Crater. Searching for an ancient lake, it found water-altered rocks in the Columbia Hills.\n\nPlanned for 90 days, it worked for more than six years. In the end it became stuck in soft sand and could not survive the winter.',
    ),
    history: t(
      'Spirit ကို ၂၀၀၃ ဇွန် ၁၀ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၀၄ ဇန်နဝါရီ ၄ ရက်မှာ လေအိတ်နဲ့ ဆင်းသက်ခဲ့ပါတယ်။ အစပိုင်းမှာ မှတ်ဉာဏ်ပြဿနာ ဖြစ်ခဲ့ပေမဲ့ ပြင်ဆင်နိုင်ခဲ့ပါတယ်။\n\nColumbia Hills ကို တက်ပြီး ရေနဲ့ ဆက်စပ်တဲ့ သတ္တုတွေ တွေ့ရှိခဲ့ပါတယ်။ ဘီးတစ်လုံး ပျက်စီးသွားတာကြောင့် နောက်ပြန်ဆွဲသွားရင်း မြေအောက်က ဆီလီကာကြွယ်ဝတဲ့ မြေဖြူတွေကို ဖော်ထုတ်ခဲ့ပါတယ် — ရေပူစမ်းတွေ ရှိခဲ့ဖူးတဲ့ လက္ခဏာပါ။ ၂၀၀၉ မှာ သဲထဲ နစ်ပြီး ၂၀၁၀ မတ်လမှာ နောက်ဆုံး အဆက်အသွယ် ရခဲ့ပါတယ်။',
      'Spirit launched on 10 June 2003 and landed by airbags on 4 January 2004. A memory fault early on was fixed from Earth.\n\nClimbing the Columbia Hills, it found water-related minerals. A failed wheel dragged behind, uncovering bright silica soil — a sign of ancient hot springs. Stuck in sand in 2009, it last called home in March 2010.',
    ),
    timeline: [
      { date: '2003-06-10', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Delta II.') },
      { date: '2004-01-04', title: t('ဆင်းသက်', 'Landing'), body: t('Gusev ချိုင့်ဝှမ်းမှာ ဆင်းပါတယ်။', 'Lands in Gusev Crater.') },
      { date: '2005-08-21', title: t('တောင်ထိပ် ရောက်', 'Summit reached'), body: t('Husband Hill ထိပ်ကို တက်နိုင်ပါတယ်။', 'Reaches the top of Husband Hill.') },
      { date: '2009-05-01', title: t('သဲထဲ နစ်', 'Stuck in sand'), body: t('သဲပျော့ထဲ နစ်ဝင်သွားပါတယ်။', 'Becomes stuck in soft sand.') },
      { date: '2010-03-22', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('ဆောင်းရာသီကို မကျော်လွှားနိုင်ခဲ့ပါဘူး။', 'Does not survive the winter.') },
    ],
    instruments: [
      { name: t('Panoramic Camera', 'Panoramic Camera'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes panoramic images.') },
      { name: t('APXS ဓာတုတိုင်းကိရိယာ', 'APXS spectrometer'), body: t('ကျောက်ပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures rock composition.') },
      { name: t('ကျောက်ကြိတ်ကိရိယာ', 'Rock abrasion tool'), body: t('ကျောက်မျက်နှာပြင် ကြိတ်ဖွင့်ပါတယ်။', 'Grinds into rocks.') },
      { name: t('အဏုကြည့်ကင်မရာ', 'Microscopic imager'), body: t('အနီးကပ် ပုံရိပ်တွေ ရိုက်ပါတယ်။', 'Takes close-up images.') },
    ],
    discoveries: [
      t('Columbia Hills မှာ ရေနဲ့ပြောင်းလဲတဲ့ ကျောက်တွေ တွေ့ခဲ့ပါတယ်။', 'Found water-altered rocks in Columbia Hills.'),
      t('ရေပူစမ်း လက္ခဏာ ဆီလီကာမြေဖြူ တွေ့ခဲ့ပါတယ်။', 'Found silica soil from ancient hot springs.') ,
      t('ဖုန်ဝဲငယ်တွေကို ဓာတ်ပုံရိုက်ပြခဲ့ပါတယ်။', 'Photographed dust devils.') ,
    ],
    technology: ROVER_TECH,
    funFacts: [
      t('ပျက်စီးနေတဲ့ ဘီးက မြေအောက်ပစ္စည်းတွေ ဖော်ထုတ်ပေးခဲ့ပါတယ်။', 'Its broken wheel uncovered hidden soil.') ,
      t('ရက် ၉၀ စီစဉ်ထားပေမဲ့ ခြောက်နှစ်ကျော် ခံခဲ့ပါတယ်။', 'Planned for 90 days, it lasted over six years.') ,
    ],
    wiki: 'Spirit_(rover)',
  },
  {
    id: 'opportunity',
    name: t('Opportunity စက်ရုပ်', 'Opportunity Rover'),
    agency: NASA,
    launchDate: '2003-07-07',
    vehicle: t('Delta II ဒုံးပျံ', 'Delta II rocket'),
    site: CAPE,
    landed: t('၂၀၀၄ ဇန်နဝါရီ ၂၅ ရက် Meridiani Planum တွင် ဆင်းသက်', 'Landed 25 January 2004 in Meridiani Planum'),
    status: 'completed',
    statusDetail: t('၂၀၁၈ ဖုန်မုန်တိုင်းကြီးအပြီး အဆက်အသွယ် ပြတ်', 'Contact lost after the 2018 dust storm'),
    massKg: 185,
    size: t('အရှည် ၁.၆ မီတာ၊ အမြင့် ၁.၅ မီတာ', '1.6 m long, 1.5 m tall'),
    power: t('ဆိုလာပြားများ', 'Solar panels'),
    overview: t(
      'Opportunity ဟာ အင်္ဂါဂြိုဟ်စက်ရုပ်တွေထဲမှာ အအောင်မြင်ဆုံးတွေထဲက တစ်စင်း ဖြစ်ပါတယ်။ Meridiani Planum မှာ ဆင်းသက်ပြီး ရှေးဟောင်းရေကန်နဲ့ မြေအောက်ရေ လက္ခဏာတွေကို တွေ့ရှိခဲ့ပါတယ်။ ကီလိုမီတာ ၄၅ ကျော် မောင်းနှင်ခဲ့ပြီး ၁၄ နှစ်ကျော် အလုပ်လုပ်ခဲ့ပါတယ်။\n\n၂၀၁၈ ခုနှစ် ဂြိုဟ်တစ်ခုလုံး ဖုန်မုန်တိုင်းကြီးမှာ နေရောင်မရတော့ဘဲ အသံတိတ်သွားခဲ့ပါတယ်။ သူ့ရဲ့ ၅,၁၁၁ sol မှတ်တမ်းကို ၂၀၂၆ ဒီဇင်ဘာမှာ Curiosity က ကျော်လွန်ခဲ့ပါတယ်။',
      'Opportunity was one of the most successful Mars rovers. Landing in Meridiani Planum, it found evidence of ancient lakes and groundwater, drove more than 45 km, and worked for over 14 years.\n\nIn the planet-wide dust storm of 2018 it lost sunlight and fell silent. Curiosity passed its record of 5,111 sols in December 2026.',
    ),
    history: t(
      'Opportunity ကို ၂၀၀၃ ဇူလိုင် ၇ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၀၄ ဇန်နဝါရီ ၂၅ ရက်မှာ သေးငယ်တဲ့ မီးတောင်ပေါက်ခွက်တစ်ခုထဲ တိုက်ရိုက် ဆင်းသက်ခဲ့ပါတယ် — ကံကောင်းတဲ့ ဂေါက်သီးကျင်းဝင်မှုလို့ ခေါ်ခဲ့ကြပါတယ်။ ချက်ချင်းပဲ ရေနဲ့ဖြစ်ပေါ်တဲ့ ကျောက်လွှာတွေ တွေ့ရှိခဲ့ပါတယ်။\n\nEndurance၊ Victoria နဲ့ Endeavour ချိုင့်ဝှမ်းတွေကို သွားရောက်ခဲ့ပြီး ကီလိုမီတာ ၄၅.၁၆ မောင်းနှင်ခဲ့ပါတယ်။ ၂၀၁၈ ဇွန်လမှာ ဖုန်မုန်တိုင်းကြီး စတင်ပြီး ဇွန် ၁၀ ရက်မှာ နောက်ဆုံး အချက်ပြမှု ရခဲ့ပါတယ်။ ၂၀၁၉ ဖေဖော်ဝါရီမှာ NASA က မစ်ရှင် ပြီးဆုံးကြောင်း ကြေညာခဲ့ပါတယ်။',
      'Opportunity launched on 7 July 2003 and on 25 January 2004 landed directly inside a small crater — a hole in one. It immediately found layered rocks formed in water.\n\nIt visited Endurance, Victoria and Endeavour craters and drove 45.16 km. The great dust storm began in June 2018; its last signal came on 10 June. NASA declared the mission over in February 2019.',
    ),
    timeline: [
      { date: '2003-07-07', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Delta II.') },
      { date: '2004-01-25', title: t('ဆင်းသက်', 'Landing'), body: t('မီးတောင်ပေါက်ခွက်ငယ်ထဲ ဆင်းပါတယ်။', 'Lands inside a small crater.') },
      { date: '2004-03-02', title: t('ရေလက္ခဏာ ကြေညာ', 'Water evidence announced'), body: t('ရှေးဟောင်းရေ ရှိခဲ့ကြောင်း ပြသပါတယ်။', 'Shows ancient water existed.') },
      { date: '2015-03-24', title: t('မာရသွန် အကွာအဝေး', 'Marathon distance'), body: t('၄၂.၂ km မောင်းနှင်ပြီးပါပြီ။', 'Passes marathon distance driven.') },
      { date: '2018-06-10', title: t('နောက်ဆုံး အချက်ပြမှု', 'Last signal'), body: t('ဖုန်မုန်တိုင်းကြီးထဲမှာ အသံတိတ်သွားပါတယ်။', 'Falls silent in the dust storm.') },
      { date: '2019-02-13', title: t('မစ်ရှင် ပြီးဆုံး ကြေညာ', 'Mission declared over'), body: t('NASA က တရားဝင် အဆုံးသတ်ပါတယ်။', 'NASA formally ends the mission.') },
    ],
    instruments: [
      { name: t('Panoramic Camera', 'Panoramic Camera'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes panoramic images.') },
      { name: t('APXS ဓာတုတိုင်းကိရိယာ', 'APXS spectrometer'), body: t('ကျောက်ပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures rock composition.') },
      { name: t('ကျောက်ကြိတ်ကိရိယာ', 'Rock abrasion tool'), body: t('ကျောက်တွေ ကြိတ်ဖွင့်ပါတယ်။', 'Grinds into rocks.') },
      { name: t('Mössbauer ကိရိယာ', 'Mössbauer spectrometer'), body: t('သံသတ္တုတွေ တိုင်းတာပါတယ်။', 'Measures iron minerals.') },
    ],
    discoveries: [
      t('ရှေးဟောင်းရေကန်နဲ့ မြေအောက်ရေ လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found ancient lake and groundwater evidence.'),
      t('ဘလူးဘယ်ရီလို သံလုံးငယ်တွေ တွေ့ရှိခဲ့ပါတယ်။', 'Found blueberry-like iron spheres.') ,
      t('ဥက္ကာခဲကျောက်တုံးတွေ ရှာတွေ့ခဲ့ပါတယ်။', 'Found meteorites on the surface.') ,
    ],
    technology: ROVER_TECH,
    funFacts: [
      t('ရက် ၉၀ စီစဉ်ထားပေမဲ့ ၁၄ နှစ်ကျော် ခံခဲ့ပါတယ်။', 'Planned for 90 days, it lasted over 14 years.') ,
      t('ဖုန်ဝဲတွေက ဆိုလာပြားတွေ သန့်ရှင်းပေးလို့ ကြာကြာ ခံခဲ့ပါတယ်။', 'Dust devils cleaned its panels, extending its life.') ,
    ],
    wiki: 'Opportunity_(rover)',
  },
  {
    id: 'phoenix',
    name: t('Phoenix ဆင်းသက်ယာဉ်', 'Phoenix Lander'),
    agency: NASA,
    launchDate: '2007-08-04',
    vehicle: t('Delta II ဒုံးပျံ', 'Delta II rocket'),
    site: CAPE,
    landed: t('၂၀၀၈ မေ ၂၅ ရက် မြောက်ဝင်ရိုးစွန်းဒေသတွင် ဆင်းသက်', 'Landed 25 May 2008 in the north polar region'),
    status: 'completed',
    statusDetail: t('၂၀၀၈ နိုဝင်ဘာအထိ အလုပ်လုပ်ခဲ့', 'Worked until November 2008'),
    massKg: 350,
    size: t('ဆိုလာပြားများ ဖြန့်ရင် အကျယ် ၅.၅ မီတာ', '5.5 m across with solar panels open'),
    power: t('ဆိုလာပြားများ', 'Solar panels'),
    overview: t(
      'Phoenix ဟာ မြောက်ဝင်ရိုးစွန်းအနီး ဆင်းသက်ပြီး မြေအောက်ရေခဲကို တူးဖော်အတည်ပြုခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ လက်တံနဲ့ မြေကို တူးရာမှာ အဖြူရောင် ရေခဲတွေ ပေါ်လာပြီး ရက်အနည်းငယ်အတွင်း အငွေ့ပျံသွားတာကို မြင်တွေ့ခဲ့ရပါတယ်။\n\nမြေထဲမှာ perchlorate ဆားတွေ တွေ့ရှိခဲ့ပြီး နှင်းကျတာကိုလည်း လေဆာနဲ့ တွေ့ရှိခဲ့ပါတယ်။ ဆောင်းရာသီ ရောက်လာတဲ့အခါ နေရောင်နည်းသွားပြီး အသံတိတ်သွားခဲ့ပါတယ်။',
      'Phoenix landed near the north pole and dug up and confirmed underground water ice. Its arm exposed bright ice that slowly vaporised over the following days.\n\nIt found perchlorate salts in the soil and detected snow falling with its laser. As winter came and sunlight faded, it fell silent.',
    ),
    history: t(
      'Phoenix ကို ၂၀၀၇ ဩဂုတ် ၄ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၀၈ မေ ၂၅ ရက်မှာ Vastitas Borealis လွင်ပြင်မှာ အင်ဂျင်နဲ့ ဆင်းသက်ခဲ့ပါတယ် — Viking နောက်ပိုင်း ပထမဆုံး အင်ဂျင်ဆင်းသက်မှု ဖြစ်ပါတယ်။\n\nလက်တံနဲ့ တူးပြီး မြေနမူနာတွေကို အပူပေးခွဲခြမ်းရာမှာ ရေခဲ အရည်ပျော်တာ တွေ့ရှိခဲ့ပါတယ်။ ငါးလကျော် အလုပ်လုပ်ခဲ့ပြီး ၂၀၀၈ နိုဝင်ဘာမှာ နောက်ဆုံး အဆက်အသွယ် ရခဲ့ပါတယ်။ နောက်ပိုင်း ဓာတ်ပုံတွေမှာ ဆိုလာပြားတွေ နှင်းခဲဒဏ်ကြောင့် ပျက်စီးနေတာ မြင်ရပါတယ်။',
      'Phoenix launched on 4 August 2007 and landed with engines on 25 May 2008 in Vastitas Borealis — the first powered landing since Viking.\n\nIts arm dug samples that released water when heated. It worked for more than five months, last calling home in November 2008. Later images showed its panels damaged by winter ice.',
    ),
    timeline: [
      { date: '2007-08-04', title: t('လွှတ်တင်', 'Launch'), body: t('Delta II နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Delta II.') },
      { date: '2008-05-25', title: t('ဆင်းသက်', 'Landing'), body: t('မြောက်ဝင်ရိုးစွန်းဒေသမှာ ဆင်းပါတယ်။', 'Lands in the north polar region.') },
      { date: '2008-06-19', title: t('ရေခဲ အတည်ပြု', 'Ice confirmed'), body: t('တူးဖော်ထားတဲ့ ရေခဲ အငွေ့ပျံသွားတာ မြင်ရပါတယ်။', 'Exposed ice vaporises, confirming water ice.') },
      { date: '2008-11-02', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('ဆောင်းရာသီမှာ အသံတိတ်သွားပါတယ်။', 'Falls silent as winter comes.') },
    ],
    instruments: [
      { name: t('လက်တံနဲ့ ကင်မရာ', 'Robotic arm and camera'), body: t('မြေတူးပြီး ရေခဲ ရှာဖွေပါတယ်။', 'Digs for ice.') },
      { name: t('TEGA အပူပေးခွဲခြမ်းကိရိယာ', 'TEGA analyser'), body: t('နမူနာ အပူပေးပြီး ဓာတ်ငွေ့ တိုင်းတာပါတယ်။', 'Heats samples and measures gases.') },
      { name: t('မြေဓာတုဓာတ်ခွဲခန်း', 'Wet chemistry lab'), body: t('မြေကို ရေနဲ့ ရောပြီး စမ်းသပ်ပါတယ်။', 'Tests soil mixed with water.') },
      { name: t('လေဆာရာသီဥတုကိရိယာ', 'Laser weather station'), body: t('နှင်းကျတာ တွေ့ရှိပါတယ်။', 'Detects falling snow.') },
    ],
    discoveries: [
      t('မြေအောက်ရေခဲကို တိုက်ရိုက် အတည်ပြုခဲ့ပါတယ်။', 'Directly confirmed underground water ice.'),
      t('မြေထဲမှာ perchlorate ဆားတွေ တွေ့ခဲ့ပါတယ်။', 'Found perchlorate salts in the soil.') ,
      t('နှင်းကျတာကို ပထမဆုံး တွေ့ရှိခဲ့ပါတယ်။', 'First detected snowfall on Mars.') ,
    ],
    technology: LANDER_TECH,
    funFacts: [
      t('နာမည်က မီးထဲက ပြန်ရှင်တဲ့ Phoenix ငှက်ကို အစွဲပြုပါတယ် — ပျက်စီးခဲ့တဲ့ မစ်ရှင်က ပစ္စည်းတွေ ပြန်သုံးထားလို့ပါ။', 'Named for the phoenix, reusing hardware from a cancelled mission.') ,
      t('စာကြည့်တိုက်ငယ်တစ်ခု DVD နဲ့ သယ်ဆောင်သွားခဲ့ပါတယ်။', 'It carried a small library on a DVD.') ,
    ],
    wiki: 'Phoenix_(spacecraft)',
  },
  {
    id: 'curiosity',
    name: t('Curiosity စက်ရုပ်', 'Curiosity Rover'),
    agency: NASA,
    launchDate: '2011-11-26',
    vehicle: t('Atlas V ဒုံးပျံ', 'Atlas V rocket'),
    site: CAPE,
    landed: t('၂၀၁၂ ဩဂုတ် ၆ ရက် Gale ချိုင့်ဝှမ်းတွင် ဆင်းသက်', 'Landed 6 August 2012 in Gale Crater'),
    status: 'active',
    statusDetail: t('အလုပ်လုပ်နေဆဲ — ၂၀၂၆ ဒီဇင်ဘာ ၂၃ ရက်မှာ အကြာဆုံး မျက်နှာပြင်မစ်ရှင် ဖြစ်လာ', 'Operating — became longest Mars surface mission on 23 Dec 2026'),
    massKg: 899,
    size: t('အရှည် ၃ မီတာ၊ အမြင့် ၂.၂ မီတာ (ကားငယ်အရွယ်)', '3 m long, 2.2 m tall (small car size)'),
    power: t('ရေဒီယိုသတ္တိကြွ ဂျင်နရေတာ (RTG)', 'Radioisotope generator (RTG)'),
    overview: t(
      'Curiosity ဟာ ကားငယ်အရွယ် စက်ရုပ်ဖြစ်ပြီး Gale ချိုင့်ဝှမ်းထဲက Mount Sharp တောင်ကို တက်နေပါတယ်။ ရှေးဟောင်းရေကန်တစ်ခု ရှိခဲ့ပြီး သက်ရှိအဏုဇီဝတွေ နေထိုင်နိုင်တဲ့ အခြေအနေမျိုး ရှိခဲ့ကြောင်း ပြသခဲ့ပါတယ်။ အော်ဂဲနစ်မော်လီကျူးတွေနဲ့ မီသိန်းဓာတ်ငွေ့ အပြောင်းအလဲတွေကိုလည်း တွေ့ရှိခဲ့ပါတယ်။\n\n၂၀၂၆ ဒီဇင်ဘာ ၂၃ ရက်မှာ sol ၅,၁၁၂ ရောက်ပြီး Opportunity ကို ကျော်လွန်ကာ အင်္ဂါဂြိုဟ်မျက်နှာပြင်ပေါ် အကြာဆုံး အလုပ်လုပ်တဲ့ မစ်ရှင် ဖြစ်လာပါတယ်။ အခုထိ တောင်ပေါ် ဆက်တက်နေဆဲ ဖြစ်ပါတယ်။',
      'Curiosity is a car-sized rover climbing Mount Sharp inside Gale Crater. It showed an ancient lake once offered conditions suitable for microbes, and found organic molecules and changing methane levels.\n\nOn 23 December 2026 it reached sol 5,112, passing Opportunity to become the longest-operating mission on the Martian surface. It is still climbing.',
    ),
    history: t(
      'Curiosity ကို ၂၀၁၁ နိုဝင်ဘာ ၂၆ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၁၂ ဩဂုတ် ၆ ရက်မှာ sky crane ကြိုးစနစ်နဲ့ ဆင်းသက်ခဲ့ပါတယ် — ကြိုးတွေနဲ့ စက်ရုပ်ကို ဖြည်းဖြည်း ချပေးတဲ့ နည်းလမ်းအသစ် ဖြစ်ပါတယ်။\n\nYellowknife Bay မှာ ရှေးဟောင်းရေကန်အနည်အနှစ်တွေ တွေ့ရှိခဲ့ပြီး နောက်ပိုင်းမှာ Mount Sharp ရဲ့ အလွှာတွေကို တစ်ခုပြီး တစ်ခု လေ့လာခဲ့ပါတယ်။ ဘီးတွေ ပျက်စီးမှုရှိပေမဲ့ ဆက်မောင်းနိုင်နေပြီး ၂၀၂၆ ဩဂုတ်မှာ အမြင့် ၁ ကီလိုမီတာ တက်ပြီးခဲ့ပါတယ်။ ကျောက်တူးပေါက် ၄၉ ပေါက်ကျော် တူးခဲ့ပြီး အခုထိ အလုပ်လုပ်နေဆဲ ဖြစ်ပါတယ်။',
      'Curiosity launched on 26 November 2011 and landed on 6 August 2012 using a sky crane that lowered it on cables — a daring new method.\n\nAt Yellowknife Bay it found ancient lake sediments, then studied Mount Sharp layers one by one. Despite wheel damage it keeps driving, passing 1 km of elevation gain in August 2026, with more than 49 drill holes and counting.',
    ),
    timeline: [
      { date: '2011-11-26', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas V.') },
      { date: '2012-08-06', title: t('sky crane နဲ့ ဆင်းသက်', 'Sky-crane landing'), body: t('Gale ချိုင့်ဝှမ်းမှာ ဆင်းပါတယ်။', 'Lands in Gale Crater.') },
      { date: '2013-03-12', title: t('သက်ရှိနေထိုင်နိုင်ခဲ့ကြောင်း ကြေညာ', 'Habitable conditions announced'), body: t('ရှေးဟောင်းရေကန် အခြေအနေ ပြသပါတယ်။', 'Shows an ancient habitable lake.') },
      { date: '2014-09-11', title: t('Mount Sharp ခြေရင်း ရောက်', 'Reaches Mount Sharp'), body: t('တောင်တက်ခြင်း စတင်ပါတယ်။', 'Begins climbing the mountain.') },
      { date: '2026-12-23', title: t('အကြာဆုံး မစ်ရှင် မှတ်တမ်း', 'Longevity record'), body: t('sol ၅,၁၁၂ မှာ Opportunity ကို ကျော်လွန်ပါတယ်။', 'Passes Opportunity at sol 5,112.') },
    ],
    instruments: [
      { name: t('ChemCam လေဆာကိရိယာ', 'ChemCam laser'), body: t('ကျောက်တွေကို လေဆာနဲ့ ပစ်ပြီး ပါဝင်မှု တိုင်းတာပါတယ်။', 'Zaps rocks to measure composition.') },
      { name: t('SAM ဓာတ်ခွဲခန်း', 'SAM laboratory'), body: t('အော်ဂဲနစ်မော်လီကျူးတွေ ရှာဖွေပါတယ်။', 'Searches for organic molecules.') },
      { name: t('CheMin X-ray ကိရိယာ', 'CheMin X-ray analyser'), body: t('သတ္တုပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures mineral composition.') },
      { name: t('Mastcam ကင်မရာ', 'Mastcam camera'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ပါတယ်။', 'Takes panoramic images.') },
      { name: t('ကျောက်တူးကိရိယာ', 'Drill'), body: t('ကျောက်မှုန့် နမူနာ ယူပါတယ်။', 'Collects powdered rock samples.') },
    ],
    discoveries: [
      t('ရှေးဟောင်းရေကန်မှာ သက်ရှိနေထိုင်နိုင်တဲ့ အခြေအနေ ရှိခဲ့ကြောင်း ပြသခဲ့ပါတယ်။', 'Showed an ancient lake was habitable.') ,
      t('အော်ဂဲနစ်မော်လီကျူးတွေ တွေ့ရှိခဲ့ပါတယ်။', 'Found organic molecules.') ,
      t('မီသိန်းဓာတ်ငွေ့ ရာသီအလိုက် ပြောင်းလဲနေတာ တိုင်းတာခဲ့ပါတယ်။', 'Measured seasonal methane changes.') ,
      t('ရှေးဟောင်းမြစ်ကြောင်း ကျောက်စရစ်တွေ တွေ့ခဲ့ပါတယ်။', 'Found ancient stream-bed pebbles.') ,
    ],
    technology: ROVER_TECH,
    funFacts: [
      t('sky crane နည်းလမ်းကို ပထမဆုံး သုံးခဲ့ပါတယ်။', 'First use of the sky-crane landing.') ,
      t('ဘီးတွေမှာ Morse code နဲ့ JPL လို့ ရေးထားတဲ့ အမှတ်အသားတွေ ရှိပါတယ်။', 'Its wheels stamp JPL in Morse code in the soil.') ,
      t('၂၀၂၆ မှာ အကြာဆုံး မျက်နှာပြင်မစ်ရှင် ဖြစ်လာပါတယ်။', 'In 2026 it became the longest surface mission.') ,
    ],
    wiki: 'Curiosity_(rover)',
  },
  {
    id: 'insight',
    name: t('InSight ဆင်းသက်ယာဉ်', 'InSight Lander'),
    agency: NASA,
    launchDate: '2018-05-05',
    vehicle: t('Atlas V ဒုံးပျံ', 'Atlas V rocket'),
    site: t('အမေရိကန် Vandenberg', 'Vandenberg, United States'),
    landed: t('၂၀၁၈ နိုဝင်ဘာ ၂၆ ရက် Elysium Planitia တွင် ဆင်းသက်', 'Landed 26 November 2018 in Elysium Planitia'),
    status: 'completed',
    statusDetail: t('၂၀၂၂ ဒီဇင်ဘာမှာ ဖုန်ကြောင့် စွမ်းအင်ကုန်ပြီး အသံတိတ်', 'Fell silent December 2022 as dust starved its panels'),
    massKg: 358,
    size: t('ဆိုလာပြားများ ဖြန့်ရင် အကျယ် ၆ မီတာ', '6 m across with solar panels open'),
    power: t('ဆိုလာပြားများ', 'Solar panels'),
    overview: t(
      'InSight ဟာ အင်္ဂါဂြိုဟ်ရဲ့ အတွင်းပိုင်းကို နားထောင်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ သူ့ရဲ့ ငလျင်တိုင်းကိရိယာက Marsquake ၁,၃၀၀ ကျော် မှတ်တမ်းတင်ခဲ့ပြီး အူတိုင်ဟာ အရည်ဖြစ်ပြီး အချင်းဝက် ၁,၈၃၀ ကီလိုမီတာခန့် ရှိကြောင်း အတည်ပြုခဲ့ပါတယ်။\n\nမြေအောက်အပူတိုင်းကိရိယာကတော့ မြေထဲ အပြည့်အဝ မဝင်နိုင်ခဲ့ပေမဲ့ ငလျင်အချက်အလက်တွေက ဂြိုဟ်အတွင်းပိုင်း မြေပုံကို ပထမဆုံး ပေးခဲ့ပါတယ်။ ဆိုလာပြားတွေပေါ် ဖုန်တက်လာတာကြောင့် ၂၀၂၂ ဒီဇင်ဘာမှာ အသံတိတ်သွားပါတယ်။',
      'InSight listened to the inside of Mars. Its seismometer recorded more than 1,300 marsquakes and confirmed a liquid core about 1,830 km in radius.\n\nIts heat probe never burrowed fully underground, but the quake data gave the first map of the interior. Dust covering its solar panels silenced it in December 2022.',
    ),
    history: t(
      'InSight ကို ၂၀၁၈ မေ ၅ ရက်မှာ လွှတ်တင်ခဲ့ပြီး နိုဝင်ဘာ ၂၆ ရက်မှာ Elysium Planitia မှာ ဆင်းသက်ခဲ့ပါတယ်။ လက်တံနဲ့ ငလျင်တိုင်းကိရိယာကို မြေပြင်ပေါ် ချပြီး လေကာအဖုံး ဖုံးပေးခဲ့ပါတယ်။\n\nMarsquake တွေက အပေါ်ယံလွှာ၊ မန်တယ်နဲ့ အူတိုင်အရွယ်တွေကို ဖော်ထုတ်ပေးခဲ့ပါတယ်။ ဥက္ကာခဲကျရောက်မှုတွေရဲ့ တုန်ခါမှုတွေကိုလည်း ဖမ်းယူနိုင်ခဲ့ပါတယ်။ ဖုန်တက်လာတာနဲ့အမျှ စွမ်းအင် လျော့နည်းလာပြီး ၂၀၂၂ ဒီဇင်ဘာ ၁၅ ရက်မှာ နောက်ဆုံး အဆက်အသွယ် ရခဲ့ပါတယ်။',
      'InSight launched on 5 May 2018 and landed on 26 November in Elysium Planitia. Its arm placed the seismometer on the ground under a wind shield.\n\nMarsquakes revealed the crust, mantle and core sizes, and impacts were detected too. As dust built up, power faded; last contact came on 15 December 2022.',
    ),
    timeline: [
      { date: '2018-05-05', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas V.') },
      { date: '2018-11-26', title: t('ဆင်းသက်', 'Landing'), body: t('Elysium Planitia မှာ ဆင်းပါတယ်။', 'Lands in Elysium Planitia.') },
      { date: '2019-04-06', title: t('ပထမဆုံး Marsquake', 'First marsquake'), body: t('ပထမဆုံး ငလျင်လှိုင်း မှတ်တမ်းတင်ပါတယ်။', 'Records the first marsquake.') },
      { date: '2021-07-22', title: t('အတွင်းပိုင်း မြေပုံ ထုတ်ပြန်', 'Interior map released'), body: t('အူတိုင်အရွယ် အတည်ပြုပါတယ်။', 'Core size confirmed.') },
      { date: '2022-12-15', title: t('နောက်ဆုံး အဆက်အသွယ်', 'Last contact'), body: t('ဖုန်ကြောင့် စွမ်းအင်ကုန်သွားပါတယ်။', 'Dust starves its power.') },
    ],
    instruments: [
      { name: t('SEIS ငလျင်တိုင်းကိရိယာ', 'SEIS seismometer'), body: t('Marsquake တွေ နားထောင်ပါတယ်။', 'Listens for marsquakes.') },
      { name: t('HP3 အပူတိုင်းကိရိယာ', 'HP3 heat probe'), body: t('မြေအောက်အပူ တိုင်းတာဖို့ ဖြစ်ပါတယ်။', 'Meant to measure underground heat.') },
      { name: t('RISE ရေဒီယိုစမ်းသပ်မှု', 'RISE radio experiment'), body: t('ဂြိုဟ်လည်ပတ်မှု အသေးစိတ် တိုင်းတာပါတယ်။', 'Tracks the planet wobble.') },
      { name: t('ရာသီဥတုကိရိယာများ', 'Weather sensors'), body: t('လေတိုက်နှုန်း၊ ဖိအား တိုင်းတာပါတယ်။', 'Measure wind and pressure.') },
    ],
    discoveries: [
      t('အူတိုင်ဟာ အရည်ဖြစ်ပြီး အချင်းဝက် ၁,၈၃၀ km ရှိကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed a liquid core of 1,830 km radius.') ,
      t('Marsquake ၁,၃၀၀ ကျော် မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'Recorded more than 1,300 marsquakes.') ,
      t('အပေါ်ယံလွှာ ၂၀–၃၉ km ထူကြောင်း တိုင်းတာခဲ့ပါတယ်။', 'Measured crust 20–39 km thick.') ,
    ],
    technology: LANDER_TECH,
    funFacts: [
      t('ငလျင်တိုင်းကိရိယာက လေတိုက်သံကိုတောင် ကြားနိုင်ပါတယ်။', 'Its seismometer could hear the wind.') ,
      t('လက်တံနဲ့ ဆိုလာပြားပေါ်က ဖုန်တွေ ခါချပေးခဲ့ဖူးပါတယ်။', 'Its arm once shook dust off a solar panel.') ,
    ],
    wiki: 'InSight',
  },
  {
    id: 'perseverance',
    name: t('Perseverance စက်ရုပ်', 'Perseverance Rover'),
    agency: NASA,
    launchDate: '2020-07-30',
    vehicle: t('Atlas V ဒုံးပျံ', 'Atlas V rocket'),
    site: CAPE,
    landed: t('၂၀၂၁ ဖေဖော်ဝါရီ ၁၈ ရက် Jezero ချိုင့်ဝှမ်းတွင် ဆင်းသက်', 'Landed 18 February 2021 in Jezero Crater'),
    status: 'active',
    statusDetail: t('အလုပ်လုပ်နေဆဲ — ၂၀၂၆ မှာ မောင်းနှင်အကွာအဝေး စံချိန်သစ် တင်', 'Operating — set a new driving distance record in 2026'),
    massKg: 1025,
    size: t('အရှည် ၃ မီတာ၊ အမြင့် ၂.၂ မီတာ', '3 m long, 2.2 m tall'),
    power: t('ရေဒီယိုသတ္တိကြွ ဂျင်နရေတာ (RTG)', 'Radioisotope generator (RTG)'),
    overview: t(
      'Perseverance ဟာ Jezero ချိုင့်ဝှမ်းက ရှေးဟောင်းမြစ်ဝကျွန်းပေါ်မှာ ကျောက်နမူနာတွေ စုဆောင်းနေတဲ့ စက်ရုပ် ဖြစ်ပါတယ်။ နမူနာပြွန် ၃၀ ကျော် ဖြည့်ထားပြီး အနာဂတ်မစ်ရှင်က ကမ္ဘာကို ပြန်သယ်လာဖို့ စောင့်နေပါတယ်။ Ingenuity ရဟတ်ယာဉ်ကိုလည်း သယ်ဆောင်လာခဲ့ပြီး MOXIE ကိရိယာနဲ့ အောက်ဆီဂျင် ထုတ်ပြခဲ့ပါတယ်။\n\n၂၀၂၆ မှာ ကီလိုမီတာ ၄၅.၂၂ မောင်းနှင်ပြီး Opportunity ရဲ့ စံချိန်ကို ကျော်လွန်ကာ အခြားကမ္ဘာပေါ်မှာ အဝေးဆုံး သွားခဲ့တဲ့ ယာဉ် ဖြစ်လာပါတယ်။ အခုထိ Jezero အပြင်ဘက်မှာ လေ့လာနေဆဲ ဖြစ်ပါတယ်။',
      'Perseverance is collecting rock samples from the ancient river delta in Jezero Crater. More than 30 sample tubes are filled, waiting for a future mission to bring them to Earth. It also carried the Ingenuity helicopter and made oxygen with MOXIE.\n\nIn 2026 it passed 45.22 km driven, overtaking Opportunity as the farthest-travelled vehicle on another world. It is still exploring beyond Jezero rim.',
    ),
    history: t(
      'Perseverance ကို ၂၀၂၀ ဇူလိုင် ၃၀ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၂၀၂၁ ဖေဖော်ဝါရီ ၁၈ ရက်မှာ sky crane နဲ့ Jezero ချိုင့်ဝှမ်းမှာ ဆင်းသက်ခဲ့ပါတယ်။ ဆင်းသက်မှု ဗီဒီယိုနဲ့ အသံတွေကို ပထမဆုံး မှတ်တမ်းတင်နိုင်ခဲ့ပါတယ်။\n\nချိုင့်ဝှမ်းကြမ်းပြင်၊ မြစ်ဝကျွန်းပေါ်နဲ့ အနားစွန်းတွေကို လေ့လာခဲ့ပြီး ရှေးဟောင်းသက်ရှိ လက္ခဏာ ဖြစ်နိုင်တဲ့ ကျောက်တွေ တွေ့ရှိခဲ့ပါတယ်။ ၂၀၂၆ အောက်တိုဘာ–ဒီဇင်ဘာမှာ ရေဒီယိုပြဿနာကြောင့် ခဏ ရပ်နားခဲ့ရပေမဲ့ ဒီဇင်ဘာ ၁ ရက်မှာ သိပ္ပံလုပ်ငန်း ပြန်စတင်နိုင်ခဲ့ပါတယ်။',
      'Perseverance launched on 30 July 2020 and landed by sky crane in Jezero Crater on 18 February 2021, recording video and sound of its own landing.\n\nIt has explored the crater floor, delta and rim, finding rocks with possible ancient life signatures. A radio fault paused science from October to December 2026, but work resumed on 1 December.',
    ),
    timeline: [
      { date: '2020-07-30', title: t('လွှတ်တင်', 'Launch'), body: t('Atlas V နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Atlas V.') },
      { date: '2021-02-18', title: t('ဆင်းသက်', 'Landing'), body: t('Jezero ချိုင့်ဝှမ်းမှာ ဆင်းပါတယ်။', 'Lands in Jezero Crater.') },
      { date: '2021-04-20', title: t('MOXIE အောက်ဆီဂျင် ထုတ်', 'MOXIE makes oxygen'), body: t('လေထုကနေ အောက်ဆီဂျင် ပထမဆုံး ထုတ်ပါတယ်။', 'First oxygen made from Martian air.') },
      { date: '2021-09-06', title: t('ပထမဆုံး နမူနာပြွန်', 'First sample tube'), body: t('ကျောက်နမူနာ ပထမဆုံး စုဆောင်းပါတယ်။', 'Collects its first rock sample.') },
      { date: '2024-12-12', title: t('ချိုင့်ဝှမ်းအနား တက်', 'Climbs the rim'), body: t('Jezero အနားစွန်းပေါ် တက်ရောက်ပါတယ်။', 'Reaches the top of Jezero rim.') },
      { date: '2026-10-11', title: t('အကွာအဝေး စံချိန်', 'Distance record'), body: t('၄၅.၂၂ km မောင်းနှင်ပြီး စံချိန်တင်ပါတယ်။', 'Passes 45.22 km driven, a record.') },
      { date: '2026-12-01', title: t('သိပ္ပံလုပ်ငန်း ပြန်စ', 'Science resumes'), body: t('ရေဒီယိုပြဿနာအပြီး ပြန်အလုပ်လုပ်ပါတယ်။', 'Resumes science after a radio fault.') },
    ],
    instruments: [
      { name: t('SuperCam လေဆာကိရိယာ', 'SuperCam laser'), body: t('ကျောက်ပါဝင်မှု အဝေးက တိုင်းတာပါတယ်။', 'Measures rock chemistry from afar.') },
      { name: t('SHERLOC ခရမ်းလွန်ကိရိယာ', 'SHERLOC ultraviolet instrument'), body: t('အော်ဂဲနစ်ပစ္စည်းတွေ ရှာဖွေပါတယ်။', 'Searches for organics.') },
      { name: t('PIXL X-ray ကိရိယာ', 'PIXL X-ray instrument'), body: t('ဓာတုမြေပုံ အသေးစိတ် ဆွဲပါတယ်။', 'Maps chemistry in fine detail.') },
      { name: t('MOXIE အောက်ဆီဂျင်ထုတ်ကိရိယာ', 'MOXIE oxygen experiment'), body: t('CO₂ ကနေ အောက်ဆီဂျင် ထုတ်ပါတယ်။', 'Makes oxygen from CO₂.') },
      { name: t('နမူနာပြွန်စနစ်', 'Sample tube system'), body: t('ကျောက်နမူနာတွေ ပိတ်သိမ်းပါတယ်။', 'Seals rock samples in tubes.') },
      { name: t('မိုက်ခရိုဖုန်းများ', 'Microphones'), body: t('လေတိုက်သံနဲ့ လေဆာသံ မှတ်တမ်းတင်ပါတယ်။', 'Record wind and laser sounds.') },
    ],
    discoveries: [
      t('ရှေးဟောင်းမြစ်ဝကျွန်းပေါ်နဲ့ ရေကန် သမိုင်းကို ဖော်ထုတ်ခဲ့ပါတယ်။', 'Revealed the ancient delta and lake history.') ,
      t('သက်ရှိ လက္ခဏာ ဖြစ်နိုင်တဲ့ ကျောက်တွေ တွေ့ရှိခဲ့ပါတယ်။', 'Found rocks with possible life signatures.') ,
      t('လေထုကနေ အောက်ဆီဂျင် ထုတ်ပြခဲ့ပါတယ်။', 'Made oxygen from the atmosphere.') ,
      t('နမူနာပြွန် ၃၀ ကျော် စုဆောင်းထားပါတယ်။', 'Cached more than 30 sample tubes.') ,
    ],
    technology: ROVER_TECH,
    funFacts: [
      t('ကိုယ်တိုင် မောင်းနှင်မှု ဆော့ဖ်ဝဲက အကွာအဝေး ၉၀% ကျော်ကို မောင်းခဲ့ပါတယ်။', 'Self-driving software drove over 90% of its distance.') ,
      t('ဆင်းသက်မှု ဗီဒီယိုကို ပထမဆုံး မှတ်တမ်းတင်နိုင်ခဲ့ပါတယ်။', 'It filmed its own landing.') ,
      t('၂၀၂၆ မှာ အဝေးဆုံး သွားခဲ့တဲ့ ယာဉ် ဖြစ်လာပါတယ်။', 'In 2026 it became the farthest-travelled vehicle on another world.') ,
    ],
    wiki: 'Perseverance_(rover)',
  },
  {
    id: 'ingenuity',
    name: t('Ingenuity ရဟတ်ယာဉ်', 'Ingenuity Helicopter'),
    agency: NASA,
    launchDate: '2020-07-30',
    vehicle: t('Atlas V ဒုံးပျံ (Perseverance နှင့်အတူ)', 'Atlas V rocket (with Perseverance)'),
    site: CAPE,
    landed: t('၂၀၂၁ ဖေဖော်ဝါရီ ၁၈ ရက် Jezero ချိုင့်ဝှမ်းတွင် ဆင်းသက်', 'Landed 18 February 2021 in Jezero Crater'),
    status: 'completed',
    statusDetail: t('၂၀၂၄ ဇန်နဝါရီမှာ ပျံသန်းမှု ၇၂ ကြိမ်အပြီး အဆုံးသတ်', 'Ended January 2024 after 72 flights'),
    massKg: 2,
    size: t('ကိုယ်ထည် ၁၄ စင်တီမီတာ၊ ဒလက် အကျယ် ၁.၂ မီတာ', 'Body 14 cm, rotors 1.2 m across'),
    power: t('ဆိုလာပြားနှင့် ဘက်ထရီ', 'Solar panel and battery'),
    overview: t(
      'Ingenuity ဟာ အခြားဂြိုဟ်ပေါ်မှာ ပထမဆုံး ပျံသန်းခဲ့တဲ့ လေယာဉ် ဖြစ်ပါတယ်။ အလေးချိန် ၁.၈ ကီလိုဂရမ်ပဲ ရှိပြီး ဒလက်တွေက တစ်မိနစ်ကို အပတ် ၂,၅၀၀ ခန့် လည်ပတ်ရပါတယ် — လေထုပါးတာကြောင့် ဖြစ်ပါတယ်။\n\nပျံသန်းမှု ငါးကြိမ်ပဲ စီစဉ်ထားပေမဲ့ ၇၂ ကြိမ် ပျံသန်းခဲ့ပြီး Perseverance အတွက် လမ်းကြောင်း ကင်းထောက်ပေးခဲ့ပါတယ်။ ၂၀၂၄ ဇန်နဝါရီမှာ ဒလက်ပျက်စီးပြီး မစ်ရှင် ပြီးဆုံးခဲ့ပါတယ်။',
      'Ingenuity was the first aircraft to fly on another planet. Weighing only 1.8 kg, its rotors spun about 2,500 times per minute to bite into the thin air.\n\nPlanned for five flights, it flew 72 times, scouting routes for Perseverance. Rotor damage ended the mission in January 2024.',
    ),
    history: t(
      'Ingenuity ကို Perseverance ရဲ့ ဝမ်းဗိုက်အောက်မှာ သယ်ဆောင်လာခဲ့ပြီး ၂၀၂၁ ဧပြီ ၃ ရက်မှာ မြေပြင်ပေါ် ချပေးခဲ့ပါတယ်။ ဧပြီ ၁၉ ရက်မှာ ပထမဆုံး ပျံသန်းမှုအဖြစ် ၃ မီတာ အမြင့်ကို ၃၉ စက္ကန့်ကြာ ပျံသန်းခဲ့ပါတယ်။\n\nစမ်းသပ်မှုအောင်မြင်ပြီးနောက် ကင်းထောက်ယာဉ်အဖြစ် ဆက်လက် အလုပ်လုပ်ခဲ့ပြီး စုစုပေါင်း ၁၇ ကီလိုမီတာကျော် ပျံသန်းခဲ့ပါတယ်။ ၇၂ ကြိမ်မြောက် ပျံသန်းမှုမှာ ဆင်းသက်စဉ် ဒလက်ပျက်စီးသွားပြီး ၂၀၂၄ ဇန်နဝါရီ ၂၅ ရက်မှာ NASA က မစ်ရှင် ပြီးဆုံးကြောင်း ကြေညာခဲ့ပါတယ်။',
      'Carried beneath Perseverance, Ingenuity was set down on 3 April 2021. On 19 April it made its first flight, hovering 3 metres up for 39 seconds.\n\nAfter the test phase it became a scout, flying more than 17 km in total. Rotor damage on its 72nd flight ended the mission, announced on 25 January 2024.',
    ),
    timeline: [
      { date: '2021-02-18', title: t('ဆင်းသက်', 'Landing'), body: t('Perseverance နဲ့အတူ ဆင်းပါတယ်။', 'Lands with Perseverance.') },
      { date: '2021-04-19', title: t('ပထမဆုံး ပျံသန်းမှု', 'First flight'), body: t('အခြားဂြိုဟ်ပေါ် ပထမဆုံး လေယာဉ်ပျံသန်းမှု ဖြစ်ပါတယ်။', 'First powered flight on another planet.') },
      { date: '2021-05-07', title: t('ကင်းထောက်အဖြစ် ပြောင်း', 'Becomes a scout'), body: t('Perseverance အတွက် လမ်းကင်းထောက်ပေးပါတယ်။', 'Scouts routes for Perseverance.') },
      { date: '2024-01-18', title: t('နောက်ဆုံး ပျံသန်းမှု', 'Final flight'), body: t('၇၂ ကြိမ်မြောက်မှာ ဒလက်ပျက်စီးပါတယ်။', 'Rotor damaged on flight 72.') },
      { date: '2024-01-25', title: t('မစ်ရှင် ပြီးဆုံး ကြေညာ', 'Mission declared over'), body: t('NASA က တရားဝင် အဆုံးသတ်ပါတယ်။', 'NASA formally ends the mission.') },
    ],
    instruments: [
      { name: t('ကင်မရာများ', 'Cameras'), body: t('လမ်းကြောင်းနဲ့ မြေပြင် ဓာတ်ပုံရိုက်ပါတယ်။', 'Image terrain and navigation.') },
      { name: t('ဒလက်နှစ်ထပ်', 'Twin rotors'), body: t('လေထုပါးထဲမှာ ပျံနိုင်အောင် မြန်မြန် လည်ပါတယ်။', 'Spin fast to fly in thin air.') },
      { name: t('ဆိုလာပြား', 'Solar panel'), body: t('ဘက်ထရီ အားသွင်းပါတယ်။', 'Charges the battery.') },
    ],
    discoveries: [
      t('အခြားဂြိုဟ်ပေါ် ပျံသန်းမှု ဖြစ်နိုင်ကြောင်း ပြသခဲ့ပါတယ်။', 'Proved flight on another planet is possible.') ,
      t('Perseverance အတွက် လမ်းကြောင်း ကင်းထောက်ပေးခဲ့ပါတယ်။', 'Scouted routes for Perseverance.') ,
    ],
    technology: t(
      'Ingenuity ရဲ့ ဒလက်တွေက ကမ္ဘာ့ရဟတ်ယာဉ်တွေထက် အများကြီး မြန်မြန် လည်ပတ်ရပါတယ် — လေထုက ကမ္ဘာရဲ့ ၁% ခန့်ပဲ ထူလို့ပါ။ ကိုယ်တိုင် ပျံသန်းမှု ထိန်းချုပ်စနစ်က ကင်မရာနဲ့ မြေပြင်ကို ကြည့်ပြီး တည်ငြိမ်အောင် ထိန်းပေးပါတယ်။ ညဘက်မှာ အပူပေးစနစ်နဲ့ အသက်ရှင်ရပါတယ်။',
      'Ingenuity rotors spun far faster than Earth helicopter rotors because the air is only about 1% as thick. Autonomous flight control used a camera to stay stable, and heaters kept it alive at night.',
    ),
    funFacts: [
      t('Wright ညီအစ်ကိုတွေရဲ့ လေယာဉ်က အထည်စလေး သယ်ဆောင်သွားခဲ့ပါတယ်။', 'It carried a piece of fabric from the Wright brothers plane.') ,
      t('ပျံသန်းမှု ငါးကြိမ်ပဲ စီစဉ်ထားပေမဲ့ ၇၂ ကြိမ် ပျံခဲ့ပါတယ်။', 'Planned for five flights, it flew 72.') ,
    ],
    wiki: 'Ingenuity_(helicopter)',
  },
  {
    id: 'zhurong',
    name: t('Zhurong စက်ရုပ် (ကျူးရုန်)', 'Zhurong Rover'),
    agency: t('CNSA (တရုတ်)', 'CNSA (China)'),
    launchDate: '2020-07-23',
    vehicle: t('Long March 5 ဒုံးပျံ (Tianwen-1 နှင့်အတူ)', 'Long March 5 rocket (with Tianwen-1)'),
    site: t('တရုတ် Wenchang', 'Wenchang, China'),
    landed: t('၂၀၂၁ မေ ၁၄ ရက် Utopia Planitia တွင် ဆင်းသက်', 'Landed 14 May 2021 in Utopia Planitia'),
    status: 'completed',
    statusDetail: t('၂၀၂၂ မေလကတည်းက ဆောင်းခိုပြီး ပြန်မနိုးလာ', 'In hibernation since May 2022, never woke'),
    massKg: 240,
    size: t('အရှည် ၂.၆ မီတာ၊ အမြင့် ၁.၈၅ မီတာ', '2.6 m long, 1.85 m tall'),
    power: t('ဆိုလာပြားများ (လိပ်ပြာတောင်ပံပုံ)', 'Solar panels (butterfly wings)'),
    overview: t(
      'Zhurong ဟာ တရုတ်ရဲ့ ပထမဆုံး အင်္ဂါဂြိုဟ်စက်ရုပ် ဖြစ်ပြီး Tianwen-1 မစ်ရှင်နဲ့အတူ Utopia Planitia မှာ ဆင်းသက်ခဲ့ပါတယ်။ လိပ်ပြာတောင်ပံလို ဆိုလာပြားတွေ ပါပြီး မြေအောက်ရေဒါနဲ့ ရေခဲ ရှာဖွေခဲ့ပါတယ်။\n\nတစ်နှစ်ခန့် အလုပ်လုပ်ပြီး ၁.၉ ကီလိုမီတာ မောင်းနှင်ခဲ့ပါတယ်။ ၂၀၂၂ မေလမှာ ဆောင်းရာသီအတွက် အိပ်စက်ခဲ့ပေမဲ့ ဖုန်တက်တာကြောင့် ပြန်မနိုးလာတော့ပါဘူး။',
      'Zhurong was China first Mars rover, landing in Utopia Planitia with Tianwen-1. With butterfly-like solar wings, it used ground-penetrating radar to search for ice.\n\nIt worked for about a year and drove 1.9 km. It entered winter hibernation in May 2022 but never woke, probably because dust covered its panels.',
    ),
    history: t(
      'Zhurong ကို Tianwen-1 နဲ့အတူ ၂၀၂၀ ဇူလိုင် ၂၃ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။ ၂၀၂၁ မေ ၁၄ ရက်မှာ ဆင်းသက်ယာဉ်က Utopia Planitia မှာ ဆင်းသက်ခဲ့ပြီး မေ ၂၂ ရက်မှာ Zhurong မြေပြင်ပေါ် ဆင်းလာခဲ့ပါတယ်။\n\nမြေအောက်ရေဒါက ရှေးဟောင်းရေကြီးမှုနဲ့ ရေခဲလွှာတွေ လက္ခဏာ တွေ့ရှိခဲ့ပါတယ်။ စီစဉ်ထားတဲ့ ရက် ၉၀ ထက် ကျော်လွန်ပြီး တစ်နှစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ဆောင်းခိုပြီးနောက် ပြန်မနိုးလာတာကြောင့် မစ်ရှင် ပြီးဆုံးသွားပုံ ရပါတယ်။',
      'Zhurong launched with Tianwen-1 on 23 July 2020. The lander touched down in Utopia Planitia on 14 May 2021 and Zhurong rolled out on 22 May.\n\nIts radar found signs of ancient floods and ice layers. It worked a year, beyond its 90-day plan, but never woke from winter hibernation.',
    ),
    timeline: [
      { date: '2020-07-23', title: t('လွှတ်တင်', 'Launch'), body: t('Long March 5 နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on Long March 5.') },
      { date: '2021-05-14', title: t('ဆင်းသက်', 'Landing'), body: t('Utopia Planitia မှာ ဆင်းပါတယ်။', 'Lands in Utopia Planitia.') },
      { date: '2021-05-22', title: t('မြေပြင်ပေါ် ဆင်း', 'Rolls onto surface'), body: t('စက်ရုပ် စတင် မောင်းနှင်ပါတယ်။', 'The rover begins driving.') },
      { date: '2022-05-18', title: t('ဆောင်းခို', 'Hibernation'), body: t('ဆောင်းရာသီအတွက် အိပ်စက်ပါတယ်။', 'Enters winter hibernation.') },
      { date: '2023-04-25', title: t('ပြန်မနိုးကြောင်း အတည်ပြု', 'Confirmed not waking'), body: t('ဖုန်ကြောင့် ပြန်မနိုးလာကြောင်း သိရပါတယ်။', 'Dust likely prevented waking.') },
    ],
    instruments: [
      { name: t('မြေအောက်ရေဒါ', 'Ground-penetrating radar'), body: t('မြေအောက်ရေခဲ ရှာဖွေပါတယ်။', 'Searches for underground ice.') },
      { name: t('သတ္တုမြေပုံကိရိယာ', 'Surface composition detector'), body: t('ကျောက်ပါဝင်မှု တိုင်းတာပါတယ်။', 'Measures rock composition.') },
      { name: t('ရာသီဥတုကိရိယာများ', 'Weather station'), body: t('အပူချိန်၊ လေတိုက်နှုန်း တိုင်းတာပါတယ်။', 'Measures temperature and wind.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်စက်ကွင်း တိုင်းတာပါတယ်။', 'Measures the magnetic field.') },
    ],
    discoveries: [
      t('မြေအောက်မှာ ရှေးဟောင်းရေကြီးမှု လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found signs of ancient floods underground.') ,
      t('ရေနဲ့ ဆက်စပ်တဲ့ သတ္တုတွေ တွေ့ရှိခဲ့ပါတယ်။', 'Found water-related minerals.') ,
      t('တရုတ်ရဲ့ ပထမဆုံး စက်ရုပ်မောင်းနှင်မှု အောင်မြင်ခဲ့ပါတယ်။', 'China first successful rover drive on Mars.') ,
    ],
    technology: ROVER_TECH,
    funFacts: [
      t('နာမည်က တရုတ်မီးနတ်ဘုရား Zhurong ကို အစွဲပြုပါတယ်။', 'Named for Zhurong, the Chinese god of fire.') ,
      t('ဆိုလာပြားတွေက လိပ်ပြာတောင်ပံပုံ ဖြစ်ပါတယ်။', 'Its solar panels look like butterfly wings.') ,
    ],
    wiki: 'Zhurong_(rover)',
  },
];

export const MARS_LANDER_CONTENT: SpacecraftContent[] = LANDER_SPECS.map((spec) => ({
  id: spec.id,
  name: spec.name,
  agency: spec.agency,
  launchDate: spec.launchDate,
  launchVehicle: spec.vehicle,
  launchSite: spec.site,
  missionType: t('အင်္ဂါဂြိုဟ် မျက်နှာပြင်ဆင်း စက်ရုပ်', 'Mars surface lander / rover'),
  destination: t(`အင်္ဂါဂြိုဟ် မျက်နှာပြင် — ${spec.landed.my}`, `Mars surface — ${spec.landed.en}`),
  status: spec.status,
  statusDetail: spec.statusDetail,
  massKg: spec.massKg,
  size: spec.size,
  power: spec.power,
  overview: spec.overview,
  history: spec.history,
  timeline: spec.timeline,
  instruments: spec.instruments,
  discoveries: spec.discoveries,
  technology: spec.technology,
  funFacts: spec.funFacts,
  sources: [
    { label: `Wikipedia — ${spec.name.en.replace(/ \(.*\)/, '')}`, url: `https://en.wikipedia.org/wiki/${spec.wiki}` },
    { label: 'NASA NSSDCA — Mars missions', url: 'https://nssdc.gsfc.nasa.gov/planetary/planets/marspage.html' },
  ],
}));

export const MARS_SOURCES: { label: string; url: string }[] = [
  { label: 'Wikipedia — Mars', url: 'https://en.wikipedia.org/wiki/Mars' },
  { label: 'NASA Science — Mars', url: 'https://science.nasa.gov/mars/' },
  { label: 'NASA NSSDC Mars Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html' },
  { label: 'NASA — MAVEN', url: 'https://science.nasa.gov/mission/maven/' },
  { label: 'NASA — Mars 2020 Perseverance', url: 'https://science.nasa.gov/mission/mars-2020-perseverance/' },
  { label: 'ESA — Mars Express', url: 'https://www.esa.int/Science_Exploration/Space_Science/Mars_Express' },
  { label: 'ESA — ExoMars', url: 'https://www.esa.int/Science_Exploration/Space_Science/ExoMars' },
  { label: 'JAXA — MMX', url: 'https://global.jaxa.jp/projects/sas/mmx/' },
];
