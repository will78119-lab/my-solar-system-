// Venus surface landers (v2.2): the ten Soviet craft that landed on
// Venus and reported from the surface, 1970-1985. Deep bilingual
// history per lander, researched from Wikipedia / NASA NSSDCA.
// 3D models: Space Radar (MIT licence) — Venera 7 capsule design
// (also Venera 8), Venera 9 design (also Venera 10), Venera 13 design
// (Venera 11-14 family; 13/14 identical), Vega design (Vega 1/2).
import type { SpacecraftContent, LocalizedText } from './spacecraftContent';

const t = (my: string, en: string): LocalizedText => ({ my, en });

export interface VenusLanderPlacement {
  id: string;
  model: string;
  /** Position on William's Venus surface terrain (metres). */
  position: [number, number, number];
  rotationY: number;
  /** Showcase framing scale (models are metre-scale, base at y=0). */
  showcaseScale: number;
  creditName: string;
}

/** Spread across the duplicated/tiled terrain, spaced well apart. */
export const VENUS_LANDERS: VenusLanderPlacement[] = [
  { id: 'venera-7', model: '/models/venera-7.glb', position: [-19, 0.02, -11], rotationY: 0.7, showcaseScale: 0.72, creditName: 'Venera 7' },
  { id: 'venera-8', model: '/models/venera-7.glb', position: [-9.5, 0.04, -13], rotationY: -0.4, showcaseScale: 0.72, creditName: 'Venera 7 (same capsule design as Venera 8)' },
  { id: 'venera-9', model: '/models/venera-9.glb', position: [0, 0.03, -11], rotationY: 0.3, showcaseScale: 0.45, creditName: 'Venera 9' },
  { id: 'venera-10', model: '/models/venera-9.glb', position: [9.5, 0.02, -13], rotationY: -0.8, showcaseScale: 0.45, creditName: 'Venera 9 (twin design of Venera 10)' },
  { id: 'venera-11', model: '/models/venera-13.glb', position: [19, 0.03, -11], rotationY: 1.1, showcaseScale: 0.45, creditName: 'Venera 13 (Venera 11-14 family design)' },
  { id: 'venera-12', model: '/models/venera-13.glb', position: [-23, 0.1, -24], rotationY: -0.2, showcaseScale: 0.45, creditName: 'Venera 13 (Venera 11-14 family design)' },
  { id: 'venera-13', model: '/models/venera-13.glb', position: [-11.5, 0.08, -26], rotationY: 0.5, showcaseScale: 0.45, creditName: 'Venera 13' },
  { id: 'venera-14', model: '/models/venera-13.glb', position: [0, 0.06, -24], rotationY: -1.2, showcaseScale: 0.45, creditName: 'Venera 13 (identical twin of Venera 14)' },
  { id: 'vega-1', model: '/models/vega.glb', position: [11.5, 0.1, -26], rotationY: 0.9, showcaseScale: 0.45, creditName: 'Vega' },
  { id: 'vega-2', model: '/models/vega.glb', position: [23, 0.08, -24], rotationY: -0.6, showcaseScale: 0.45, creditName: 'Vega' },
];

export const VENUS_LANDER_IDS: string[] = VENUS_LANDERS.map((l) => l.id);
export const isVenusLanderId = (id: string | null | undefined): boolean =>
  !!id && VENUS_LANDER_IDS.includes(id);

const AGENCY = t('ဆိုဗီယက်ယူနီယံ (USSR)', 'Soviet Union (USSR)');
const SITE = t('ဆိုဗီယက် Baikonur Cosmodrome', 'Baikonur Cosmodrome, USSR');

const capsuleTech = t(
  'ဆင်းသက်ယာဉ်ဟာ လုံးဝိုင်းတဲ့ တိုင်တေနီယမ် ဖိအားခံကိုယ်ထည် ဖြစ်ပြီး ၉၀ bar ကျော် ဖိအားကို ခံနိုင်အောင် တည်ဆောက်ထားပါတယ်။ လေထုထဲ မဝင်ခင် အတွင်းပိုင်းကို အအေးခံထားတာကြောင့် အပူ ဝင်လာတာနဲ့အမျှ အီလက်ထရွန်းနစ်တွေက အချိန်အကန့်အသတ်နဲ့ အလုပ်လုပ်နိုင်ပါတယ်။ လေထီးက အစောပိုင်း ဆင်းသက်မှုကို နှေးစေပြီး သိပ်သည်းတဲ့ လေထုကပဲ နောက်ပိုင်း အရှိန်ကို ထိန်းပေးပါတယ်။',
  'The lander was a spherical titanium pressure hull built to withstand over 90 bar. Its interior was pre-cooled before entry, so the electronics could work for a limited time while heat soaked in. A parachute slowed the early descent, then the dense air itself braked the fall.',
);
const ringTech = t(
  'ယာဉ်ရဲ့ အောက်ခြေမှာ ကြေမွနိုင်တဲ့ ဆင်းသက်ကွင်း ရှိပြီး တိုက်မိတဲ့ အားကို စုပ်ယူပေးပါတယ်။ အပေါ်က ပန်းကန်ပြားကြီးက လေထုထဲ ဆင်းစဉ် အရှိန်လျှော့ပေးပြီး လုံးဝိုင်းကိုယ်ထည်အတွင်းက ကိရိယာတွေက ပိတ်ထားတဲ့ အပေါက်တွေကနေ အပြင်ကို တိုင်းတာပါတယ်။ အတွင်းကို အအေးခံထားတာကြောင့် ၄၆၅ °C အပူထဲမှာ မိနစ်ဆယ်ချီ အသက်ရှင်နိုင်ပါတယ်။',
  'A crushable landing ring under the craft absorbed the touchdown, while the wide drag plate above slowed the descent through the thick air. Instruments inside the spherical hull measured through sealed ports, and pre-cooling let it survive tens of minutes at 465 °C.',
);

interface LanderSpec {
  id: string;
  name: LocalizedText;
  launchDate: string;
  vehicle: string;
  landed: LocalizedText;
  survived: LocalizedText;
  massKg: number;
  size: LocalizedText;
  overview: LocalizedText;
  history: LocalizedText;
  timeline: SpacecraftContent['timeline'];
  instruments: SpacecraftContent['instruments'];
  discoveries: LocalizedText[];
  technology: LocalizedText;
  funFacts: LocalizedText[];
  wiki: string;
}

const SPECS: LanderSpec[] = [
  {
    id: 'venera-7',
    name: t('Venera 7 (ဗီနီရာ ၇)', 'Venera 7'),
    launchDate: '1970-08-17',
    vehicle: 'Molniya-M',
    landed: t('၁၉၇၀ ဒီဇင်ဘာ ၁၅ ရက် ဆင်းသက်', 'Landed 15 December 1970'),
    survived: t('မြေပြင်မှ ၂၃ မိနစ် အားနည်းသော အချက်ပြမှု', '23 minutes of faint signal from the surface'),
    massKg: 490,
    size: t('အချင်း ၁ မီတာ လုံးဝိုင်းဖိအားခံကိုယ်ထည်', 'Spherical pressure hull about 1 m across'),
    overview: t(
      'Venera 7 ဟာ အခြားဂြိုဟ်တစ်လုံးရဲ့ မျက်နှာပြင်ပေါ် ပထမဆုံး ဆင်းသက်ပြီး အချက်အလက် ပို့ပေးနိုင်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ လေထီး ပျက်စီးပြီး ပြင်းပြင်းထန်ထန် ကျရောက်ခဲ့ပေမဲ့ မြေပြင်ကနေ ၂၃ မိနစ်ကြာ အားနည်းတဲ့ အချက်ပြမှုကို ပို့ပေးနိုင်ခဲ့ပါတယ်။\n\nအဲဒီ အချက်ပြမှုကနေ မျက်နှာပြင် အပူချိန် ၄၇၅ °C ခန့် ရှိကြောင်း သိရှိခဲ့ရပါတယ်။ လူသားတွေ အခြားဂြိုဟ်ပေါ်ကနေ ပထမဆုံး ကြားရတဲ့ အသံ ဖြစ်ပါတယ်။',
      'Venera 7 was the first spacecraft to land on another planet and send back data. Its parachute failed and it hit hard, yet it transmitted a faint signal from the surface for 23 minutes.\n\nFrom that signal scientists read a surface temperature of about 475 °C. It was the first voice ever heard from the ground of another planet.',
    ),
    history: t(
      'ဆိုဗီယက်ယူနီယံဟာ Venera 4၊ 5၊ 6 တို့က လေထုထဲမှာပဲ ပျက်စီးသွားတာ တွေ့ပြီးနောက် ဖိအားအများကြီး ခံနိုင်တဲ့ လုံးဝိုင်းကိုယ်ထည်ကို ဒီဇိုင်းဆွဲခဲ့ပါတယ်။ Venera 7 ကို ၁၉၇၀ ဩဂုတ် ၁၇ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ဒီဇင်ဘာ ၁၂ ရက်မှာ သောကြာဂြိုဟ်ကို ရောက်ရှိခဲ့ပါတယ်။\n\nလေထုထဲ ဝင်ရောက်စဉ် လေထီး စောစော ပွင့်သွားပြီး နောက်ပိုင်းမှာ ပျက်စီးသွားတာကြောင့် ယာဉ်ဟာ အရှိန်ပြင်းပြင်းနဲ့ ကျရောက်ပြီး ဘေးတိုက် လဲကျသွားပုံ ရပါတယ်။ အင်တင်နာ မြေဘက် မျက်နှာမူနေတာကြောင့် အချက်ပြမှုက အလွန်အားနည်းခဲ့ပေမဲ့ ၂၃ မိနစ်ကြာ ဆက်တိုက် ရရှိခဲ့ပါတယ်။ နောက်ပိုင်း ခွဲခြမ်းစိတ်ဖြာမှုက အပူချိန် တိုင်းတာမှုကို ထုတ်ဖော်နိုင်ခဲ့ပါတယ်။',
      'After Venera 4, 5 and 6 were crushed in the atmosphere, Soviet engineers designed a spherical hull able to withstand far greater pressure. Venera 7 launched on 17 August 1970 and reached Venus that December.\n\nIts parachute deployed early and then failed, so the capsule fell fast, struck the ground and probably toppled onto its side. With the antenna pointing away from Earth the signal was extremely faint, yet it was received for 23 minutes, and later analysis recovered the temperature measurement.',
    ),
    timeline: [
      { date: '1970-08-17', title: t('လွှတ်တင်', 'Launch'), body: t('Molniya-M ဒုံးပျံနဲ့ Baikonur ကနေ လွှတ်တင်ပါတယ်။', 'Launched from Baikonur on a Molniya-M rocket.') },
      { date: '1970-12-12', title: t('သောကြာဂြိုဟ်အနီး ရောက်', 'Arrival at Venus'), body: t('ဆင်းသက်ယာဉ် ခွဲထွက်ပြီး လေထုဘက် ဦးတည်ပါတယ်။', 'The capsule separates and heads for the atmosphere.') },
      { date: '1970-12-15', title: t('ပထမဆုံး ဆင်းသက်မှု', 'First landing'), body: t('လေထီး ပျက်စီးပြီး ကျရောက်ခဲ့ပေမဲ့ မြေပြင်ကနေ အချက်ပြမှု ပို့ပေးပါတယ်။', 'Crashes after parachute failure but signals from the surface.') },
      { date: '1970-12-15', title: t('၂၃ မိနစ် အချက်ပြမှု', '23-minute signal'), body: t('အပူချိန် ၄၇၅ °C ခန့် ရှိကြောင်း သိရှိရပါတယ်။', 'Reveals a surface temperature near 475 °C.') },
    ],
    instruments: [
      { name: t('အပူချိန်တိုင်းကိရိယာ', 'Temperature sensor'), body: t('မျက်နှာပြင် အပူချိန်ကို တိုင်းတာခဲ့ပါတယ်။', 'Measured the surface temperature.') },
      { name: t('ဖိအားခံကိုယ်ထည်', 'Pressure hull'), body: t('၉၀ bar ကျော် ဖိအားကို ခံနိုင်အောင် တည်ဆောက်ထားပါတယ်။', 'Built to withstand over 90 bar of pressure.') },
      { name: t('လေထီးစနစ်', 'Parachute system'), body: t('ဆင်းသက်မှုကို နှေးစေဖို့ ဖြစ်ပေမဲ့ ပျက်စီးသွားခဲ့ပါတယ်။', 'Meant to slow the descent, but it failed.') },
    ],
    discoveries: [
      t('အခြားဂြိုဟ်မျက်နှာပြင်ကနေ ပထမဆုံး အချက်အလက် ရရှိခဲ့ပါတယ်။', 'Returned the first data from another planet\'s surface.'),
      t('မျက်နှာပြင် အပူချိန် ၄၇၅ °C ခန့် ရှိကြောင်း ပြသခဲ့ပါတယ်။', 'Showed the surface is about 475 °C.'),
      t('ခိုင်ခံ့တဲ့ လုံးဝိုင်းကိုယ်ထည် ဒီဇိုင်း အလုပ်ဖြစ်ကြောင်း သက်သေပြခဲ့ပါတယ်။', 'Proved the strong spherical-hull design could survive.') ,
    ],
    technology: capsuleTech,
    funFacts: [
      t('ယာဉ်ဟာ ဘေးတိုက် လဲကျနေပုံ ရတာကြောင့် အချက်ပြမှု အားနည်းခဲ့ပါတယ်။', 'It probably lay on its side, which made the signal faint.'),
      t('အချက်ပြမှုကို အစပိုင်းမှာ သတိမထားမိဘဲ နောက်မှ ပြန်ရှာတွေ့ခဲ့ပါတယ်။', 'The faint signal was only recognised in the recordings later.'),
    ],
    wiki: 'Venera_7',
  },
  {
    id: 'venera-8',
    name: t('Venera 8 (ဗီနီရာ ၈)', 'Venera 8'),
    launchDate: '1972-03-27',
    vehicle: 'Molniya-M',
    landed: t('၁၉၇၂ ဇူလိုင် ၂၂ ရက် နေ့ဘက်ခြမ်း ဆင်းသက်', 'Landed 22 July 1972 on the day side'),
    survived: t('မြေပြင်တွင် ၅၀ မိနစ် အလုပ်လုပ်', 'Worked 50 minutes on the surface'),
    massKg: 495,
    size: t('အချင်း ၁ မီတာ လုံးဝိုင်းဖိအားခံကိုယ်ထည်', 'Spherical pressure hull about 1 m across'),
    overview: t(
      'Venera 8 ဟာ သောကြာဂြိုဟ်ရဲ့ နေရောင်ထိတဲ့ ဘက်ခြမ်းမှာ ပထမဆုံး ဆင်းသက်ခဲ့တဲ့ ယာဉ် ဖြစ်ပြီး မြေပြင်မှာ ၅၀ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ မျက်နှာပြင်ပေါ် ရောက်တဲ့ နေရောင်ပမာဏကို တိုင်းတာပြီး တိမ်တွေအောက်မှာ မှောင်မိုက်မနေကြောင်း ပြသခဲ့ပါတယ်။\n\nမြေရဲ့ ဓာတ်ရောင်ခြည်သတ္တိကို တိုင်းတာရာမှာ ကမ္ဘာ့ဂရက်နိုက်ကျောက်နဲ့ ဆင်တူတဲ့ ပါဝင်မှုမျိုး တွေ့ရှိခဲ့ပါတယ်။',
      'Venera 8 was the first craft to land on the sunlit side of Venus, working on the surface for 50 minutes. It measured how much sunlight reaches the ground and showed the surface is not in darkness beneath the clouds.\n\nIts gamma-ray spectrometer found radioactive elements in the soil at levels resembling Earth granite.',
    ),
    history: t(
      'Venera 7 ရဲ့ အောင်မြင်မှုနောက်မှာ ဆိုဗီယက် အင်ဂျင်နီယာတွေဟာ ကိုယ်ထည်နံရံကို ပါးအောင် လုပ်ပြီး အင်တင်နာစနစ်ကို ပြင်ဆင်ကာ ပိုမို ကောင်းမွန်တဲ့ ယာဉ်ကို တည်ဆောက်ခဲ့ပါတယ်။ Venera 8 ကို ၁၉၇၂ မတ် ၂၇ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။\n\nဇူလိုင် ၂၂ ရက်မှာ နေ့ဘက်ခြမ်း Vasilisa Regio အနီးမှာ ဆင်းသက်ခဲ့ပြီး ၅၀ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ အပူချိန် ၄၇၀ °C နဲ့ ဖိအား ၉၀ bar ခန့် တိုင်းတာရပြီး လေတိုက်နှုန်း နှေးကွေးကြောင်းလည်း သိရှိခဲ့ပါတယ်။ နောက်ပိုင်း ဆင်းသက်ယာဉ်တွေအတွက် အလင်းရောင် လုံလောက်ကြောင်း သက်သေပြခဲ့လို့ ကင်မရာတွေ တပ်ဆင်ဖို့ လမ်းပွင့်သွားပါတယ်။',
      'After Venera 7, Soviet engineers thinned the hull wall, reworked the antenna and built an improved capsule. Venera 8 launched on 27 March 1972.\n\nIt landed on 22 July near Vasilisa Regio on the day side and worked for 50 minutes, measuring about 470 °C and 90 bar, with slow surface winds. By proving enough light reaches the ground, it opened the way for cameras on later landers.',
    ),
    timeline: [
      { date: '1972-03-27', title: t('လွှတ်တင်', 'Launch'), body: t('Molniya-M နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Molniya-M.') },
      { date: '1972-07-22', title: t('နေ့ဘက် ဆင်းသက်', 'Day-side landing'), body: t('Vasilisa Regio အနီးမှာ ဆင်းသက်ပါတယ်။', 'Lands near Vasilisa Regio.') },
      { date: '1972-07-22', title: t('၅၀ မိနစ် အလုပ်လုပ်', '50 minutes of work'), body: t('အပူချိန်၊ ဖိအားနဲ့ အလင်းရောင် တိုင်းတာပါတယ်။', 'Measures temperature, pressure and light.') },
    ],
    instruments: [
      { name: t('အလင်းတိုင်းကိရိယာ', 'Light sensor'), body: t('မျက်နှာပြင်ပေါ် ရောက်တဲ့ နေရောင်ကို တိုင်းတာခဲ့ပါတယ်။', 'Measured sunlight reaching the surface.') },
      { name: t('Gamma-ray spectrometer', 'Gamma-ray spectrometer'), body: t('မြေထဲက ဓာတ်ရောင်ခြည်သတ္တိ ပါဝင်မှုကို တိုင်းတာခဲ့ပါတယ်။', 'Measured radioactive elements in the soil.') },
      { name: t('အပူ/ဖိအားတိုင်းကိရိယာ', 'Temperature and pressure sensors'), body: t('၄၇၀ °C နဲ့ ၉၀ bar ခန့် မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'Recorded about 470 °C and 90 bar.') },
    ],
    discoveries: [
      t('တိမ်အောက်မှာ နေ့အလင်းရောင် ရှိကြောင်း ပြသခဲ့ပါတယ်။', 'Showed daylight exists beneath the clouds.'),
      t('မြေပါဝင်မှုက ဂရက်နိုက်နဲ့ ဆင်တူကြောင်း တွေ့ခဲ့ပါတယ်။', 'Soil composition resembled granite.') ,
      t('မြေပြင်လေတိုက်နှုန်း နှေးကွေးကြောင်း သိခဲ့ရပါတယ်။', 'Surface winds are slow.') ,
    ],
    technology: capsuleTech,
    funFacts: [
      t('ကင်မရာ တပ်ဆင်ဖို့ ဆုံးဖြတ်ချက်ကို ဒီယာဉ်ရဲ့ အလင်းတိုင်းတာမှုက ကူညီခဲ့ပါတယ်။', 'Its light measurement helped justify cameras on later landers.'),
      t('Venera 7 နဲ့ ဒီဇိုင်း အတူတူနီးပါး ဖြစ်ပါတယ်။', 'It shared almost the same capsule design as Venera 7.') ,
    ],
    wiki: 'Venera_8',
  },
  {
    id: 'venera-9',
    name: t('Venera 9 (ဗီနီရာ ၉)', 'Venera 9'),
    launchDate: '1975-06-08',
    vehicle: 'Proton-K',
    landed: t('၁၉၇၅ အောက်တိုဘာ ၂၂ ရက် ဆင်းသက်', 'Landed 22 October 1975'),
    survived: t('မြေပြင်တွင် ၅၃ မိနစ်', '53 minutes on the surface'),
    massKg: 1560,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်၊ ကွင်း အချင်း ၁.၈ မီတာ', 'Lander about 2 m tall, landing ring 1.8 m across'),
    overview: t(
      'Venera 9 ဟာ အခြားဂြိုဟ်မျက်နှာပြင်ရဲ့ ပထမဆုံး ဓာတ်ပုံကို ပို့ပေးခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ သူ့ရဲ့ အဖော်ယာဉ်ဟာလည်း သောကြာဂြိုဟ်ကို ပတ်တဲ့ ပထမဆုံး ပတ်လမ်းယာဉ် ဖြစ်ခဲ့ပါတယ်။\n\nဓာတ်ပုံထဲမှာ ကျောက်တုံးပြားတွေ ပြန့်ကျဲနေတဲ့ မြေပြင်ကို မြင်ရပြီး လူသားတွေ အခြားဂြိုဟ်မျက်နှာပြင်ကို ပထမဆုံး မြင်တွေ့ရခြင်း ဖြစ်ပါတယ်။',
      'Venera 9 sent the first photograph ever taken on the surface of another planet. Its carrier also became the first spacecraft to orbit Venus.\n\nThe picture showed a plain strewn with flat rock slabs — humanity\'s first look at the ground of another world.',
    ),
    history: t(
      'Proton ဒုံးပျံ အကြီးစားနဲ့ လွှတ်တင်နိုင်လာတာကြောင့် ဆိုဗီယက်တွေဟာ ပတ်လမ်းယာဉ်နဲ့ ဆင်းသက်ယာဉ် တွဲဖက်တဲ့ ဒီဇိုင်းအသစ်ကို တည်ဆောက်ခဲ့ပါတယ်။ Venera 9 ကို ၁၉၇၅ ဇွန် ၈ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။\n\nအောက်တိုဘာ ၂၂ ရက်မှာ ဆင်းသက်ယာဉ်ဟာ Beta Regio တောင်စောင်းမှာ ဆင်းပြီး ၅၃ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ကင်မရာတစ်လုံးရဲ့ အဖုံး မပွင့်ခဲ့ပေမဲ့ ကျန်တစ်လုံးက မြင်ကွင်းကျယ် ဓာတ်ပုံကို ပို့ပေးနိုင်ခဲ့ပါတယ်။ ပတ်လမ်းယာဉ်က အချက်အလက်တွေကို ကမ္ဘာဆီ ပြန်ပို့ပေးပြီး တိမ်တွေကိုလည်း လေ့လာခဲ့ပါတယ်။',
      'The heavy Proton rocket let Soviet engineers build a new design pairing an orbiter with a lander. Venera 9 launched on 8 June 1975.\n\nOn 22 October the lander touched down on the slope of Beta Regio and worked for 53 minutes. One camera cover failed to open, but the other sent a panoramic photograph. The orbiter relayed the data to Earth and studied the clouds.',
    ),
    timeline: [
      { date: '1975-06-08', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1975-10-20', title: t('ပထမဆုံး ပတ်လမ်းယာဉ်', 'First Venus orbiter'), body: t('အဖော်ယာဉ် ပတ်လမ်းထဲ ဝင်ရောက်ပါတယ်။', 'The carrier enters Venus orbit.') },
      { date: '1975-10-22', title: t('ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံ', 'First surface photo'), body: t('ကျောက်ပြားလွင်ပြင်ကို ဓာတ်ပုံရိုက်ပို့ပါတယ်။', 'Photographs a rock-slab plain.') },
    ],
    instruments: [
      { name: t('ကင်မရာ ၂ လုံး', 'Two cameras'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ဖို့ ဖြစ်ပါတယ်။', 'For panoramic surface photographs.') },
      { name: t('လေထုတိုင်းကိရိယာ', 'Atmosphere sensors'), body: t('ဆင်းစဉ် အပူနဲ့ ဖိအား တိုင်းတာပါတယ်။', 'Measured heat and pressure during descent.') },
      { name: t('Gamma-ray spectrometer', 'Gamma-ray spectrometer'), body: t('မြေပါဝင်မှုကို တိုင်းတာပါတယ်။', 'Measured soil composition.') },
    ],
    discoveries: [
      t('အခြားဂြိုဟ်မျက်နှာပြင်ရဲ့ ပထမဆုံး ဓာတ်ပုံ ရရှိခဲ့ပါတယ်။', 'First photograph from another planet\'s surface.') ,
      t('မြေပြင်ဟာ ကျောက်ပြားတွေ ပြန့်ကျဲနေကြောင်း မြင်ရပါတယ်။', 'The ground is strewn with rock slabs.') ,
      t('သောကြာဂြိုဟ် ပတ်လမ်းယာဉ် ပထမဆုံး ဖြစ်ခဲ့ပါတယ်။', 'First spacecraft to orbit Venus.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('ကင်မရာတစ်လုံး အဖုံး မပွင့်လို့ မြင်ကွင်း တစ်ဝက်ပဲ ရခဲ့ပါတယ်။', 'One camera cover stuck, so only half the panorama arrived.'),
      t('ဓာတ်ပုံထဲက ကျောက်တုံးတွေက အစွန်းတွေ ချွန်နေသေးလို့ တိုက်စားမှု နည်းကြောင်း ပြပါတယ်။', 'Sharp-edged rocks in the photo show little erosion.') ,
    ],
    wiki: 'Venera_9',
  },
  {
    id: 'venera-10',
    name: t('Venera 10 (ဗီနီရာ ၁၀)', 'Venera 10'),
    launchDate: '1975-06-14',
    vehicle: 'Proton-K',
    landed: t('၁၉၇၅ အောက်တိုဘာ ၂၅ ရက် ဆင်းသက်', 'Landed 25 October 1975'),
    survived: t('မြေပြင်တွင် ၆၅ မိနစ်', '65 minutes on the surface'),
    massKg: 1560,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်၊ ကွင်း အချင်း ၁.၈ မီတာ', 'Lander about 2 m tall, landing ring 1.8 m across'),
    overview: t(
      'Venera 10 ဟာ Venera 9 ရဲ့ အမွှာယာဉ် ဖြစ်ပြီး သုံးရက်အကြာမှာ ကီလိုမီတာ ၂,၂၀၀ ခန့် ဝေးတဲ့ နေရာမှာ ဆင်းသက်ခဲ့ပါတယ်။ ဒုတိယမြောက် မျက်နှာပြင်ဓာတ်ပုံကို ပို့ပေးခဲ့ပြီး မြေပြင်ပုံစံ ကွဲပြားတာကို ပြသခဲ့ပါတယ်။\n\nဒီနေရာမှာ ကျောက်ပြားတွေကြားမှာ မြေမှုန့်တွေ ပိုများပြီး ချော်ရည်လွင်ပြင်နဲ့ ဆင်တူပါတယ်။',
      'Venera 10 was Venera 9\'s twin, landing three days later about 2,200 km away. It sent the second surface photograph and showed the terrain differs from place to place.\n\nHere more soil and fines lay between the slabs, like a lava plain.',
    ),
    history: t(
      'Venera 9 နဲ့ 10 ကို အမွှာယာဉ်အဖြစ် ရက်ပိုင်းခြားပြီး လွှတ်တင်ခဲ့ပါတယ်။ Venera 10 ကို ၁၉၇၅ ဇွန် ၁၄ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။\n\nအောက်တိုဘာ ၂၅ ရက်မှာ Beta Regio ရဲ့ အရှေ့တောင်ဘက်မှာ ဆင်းပြီး ၆၅ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ဓာတ်ပုံမှာ မြေမှုန့်နဲ့ ကျောက်ပြားတွေ ရောနှောနေတာ မြင်ရပြီး နေရာနှစ်ခုရဲ့ မြေပြင် မတူကြောင်း သိရှိခဲ့ပါတယ်။ ပတ်လမ်းယာဉ်ကလည်း တိမ်လေ့လာမှုတွေ ဆက်လုပ်ခဲ့ပါတယ်။',
      'Venera 9 and 10 were launched days apart as twins. Venera 10 lifted off on 14 June 1975.\n\nIt landed on 25 October southeast of Beta Regio and worked for 65 minutes. Its photograph showed soil mixed with slabs, proving the surface varies between sites. Its orbiter continued cloud studies.',
    ),
    timeline: [
      { date: '1975-06-14', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1975-10-23', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('အဖော်ယာဉ် ပတ်လမ်းထဲ ဝင်ပါတယ်။', 'Carrier enters orbit.') },
      { date: '1975-10-25', title: t('ဒုတိယ မျက်နှာပြင်ဓာတ်ပုံ', 'Second surface photo'), body: t('မြေမှုန့်များတဲ့ မြေပြင်ကို ဓာတ်ပုံရိုက်ပါတယ်။', 'Photographs soil-rich terrain.') },
    ],
    instruments: [
      { name: t('ကင်မရာ ၂ လုံး', 'Two cameras'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံအတွက် ဖြစ်ပါတယ်။', 'For panoramic photographs.') },
      { name: t('လေထုတိုင်းကိရိယာ', 'Atmosphere sensors'), body: t('အပူနဲ့ ဖိအား တိုင်းတာပါတယ်။', 'Measured heat and pressure.') },
      { name: t('Gamma-ray spectrometer', 'Gamma-ray spectrometer'), body: t('မြေပါဝင်မှု တိုင်းတာပါတယ်။', 'Measured soil composition.') },
    ],
    discoveries: [
      t('ဒုတိယမြောက် မျက်နှာပြင်ဓာတ်ပုံ ရရှိခဲ့ပါတယ်။', 'Second surface photograph.') ,
      t('နေရာအလိုက် မြေပြင်ပုံစံ ကွဲပြားကြောင်း ပြသခဲ့ပါတယ်။', 'Terrain varies between landing sites.') ,
      t('ဘေဆော့ကျောက်နဲ့ ဆင်တူတဲ့ မြေပါဝင်မှု တွေ့ခဲ့ပါတယ်။', 'Soil resembled basalt.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('Venera 9 နဲ့ အမွှာယာဉ် ဖြစ်ပါတယ်။', 'Twin of Venera 9.') ,
      t('ဓာတ်ပုံထဲမှာ မြေမှုန့်တွေ ကျောက်ပြားကြား စုနေတာ မြင်ရပါတယ်။', 'Fines gather between slabs in its photo.') ,
    ],
    wiki: 'Venera_10',
  },
  {
    id: 'venera-11',
    name: t('Venera 11 (ဗီနီရာ ၁၁)', 'Venera 11'),
    launchDate: '1978-09-09',
    vehicle: 'Proton-K',
    landed: t('၁၉၇၈ ဒီဇင်ဘာ ၂၅ ရက် ဆင်းသက်', 'Landed 25 December 1978'),
    survived: t('မြေပြင်တွင် ၉၅ မိနစ်', '95 minutes on the surface'),
    massKg: 1645,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်', 'Lander about 2 m tall'),
    overview: t(
      'Venera 11 ဟာ မြေနမူနာ တူးဖော်ခွဲခြမ်းဖို့နဲ့ ရောင်စုံဓာတ်ပုံ ရိုက်ဖို့ ဒီဇိုင်းဆွဲထားတဲ့ ယာဉ်အသစ်မျိုး ဖြစ်ပါတယ်။ မြေပြင်မှာ ၉၅ မိနစ် အလုပ်လုပ်ခဲ့ပေမဲ့ ကင်မရာအဖုံးတွေ မပွင့်ခဲ့လို့ ဓာတ်ပုံ မရခဲ့ပါဘူး။\n\nဒါပေမဲ့ လေထုထဲမှာ မိုးကြိုးလျှပ်စီး လက္ခဏာတွေကို တွေ့ရှိခဲ့ပါတယ်။',
      'Venera 11 was a new design meant to drill soil samples and take colour pictures. It worked 95 minutes on the surface, but its camera covers never came off, so no photographs arrived.\n\nIt did detect signs of lightning in the atmosphere.',
    ),
    history: t(
      'Venera 11 နဲ့ 12 ကို ပိုမို တိုးတက်တဲ့ ဒီဇိုင်းနဲ့ တည်ဆောက်ခဲ့ပြီး မြေတူးကိရိယာ၊ ရောင်စုံကင်မရာနဲ့ လေထုခွဲခြမ်းကိရိယာတွေ ပါဝင်ပါတယ်။ Venera 11 ကို ၁၉၇၈ စက်တင်ဘာ ၉ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။\n\nဒီဇင်ဘာ ၂၅ ရက်မှာ ဆင်းသက်ခဲ့ပြီး ၉၅ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ကင်မရာအဖုံးတွေ မပွင့်ခဲ့သလို မြေတူးကိရိယာလည်း အလုပ်မလုပ်ခဲ့ပေမဲ့ လေထုတိုင်းတာမှုတွေနဲ့ မိုးကြိုးလက္ခဏာတွေကို ပို့ပေးနိုင်ခဲ့ပါတယ်။',
      'Venera 11 and 12 carried an improved design with a soil drill, colour cameras and atmosphere analysers. Venera 11 launched on 9 September 1978.\n\nIt landed on 25 December and worked for 95 minutes. The camera covers stayed shut and the drill failed, but it returned atmosphere measurements and signs of lightning.',
    ),
    timeline: [
      { date: '1978-09-09', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1978-12-25', title: t('ဆင်းသက်', 'Landing'), body: t('မြေပြင်မှာ ၉၅ မိနစ် အလုပ်လုပ်ပါတယ်။', 'Works 95 minutes on the surface.') },
      { date: '1978-12-25', title: t('မိုးကြိုးလက္ခဏာ', 'Lightning signs'), body: t('လေထုထဲ လျှပ်စီးလက္ခဏာတွေ တွေ့ပါတယ်။', 'Detects electrical activity in the air.') },
    ],
    instruments: [
      { name: t('ရောင်စုံကင်မရာ', 'Colour cameras'), body: t('အဖုံး မပွင့်လို့ ဓာတ်ပုံ မရခဲ့ပါဘူး။', 'Covers stuck, so no pictures.') },
      { name: t('မြေတူးကိရိယာ', 'Soil drill'), body: t('နမူနာ တူးဖို့ ဖြစ်ပေမဲ့ အလုပ်မလုပ်ခဲ့ပါဘူး။', 'Meant to sample soil, but failed.') },
      { name: t('လေထုခွဲခြမ်းကိရိယာ', 'Atmosphere analyser'), body: t('လေထုဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured atmospheric composition.') },
    ],
    discoveries: [
      t('မိုးကြိုးလျှပ်စီး လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Signs of lightning.') ,
      t('လေထုဖွဲ့စည်းပုံ အချက်အလက်တွေ ရခဲ့ပါတယ်။', 'Atmosphere composition data.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('ကင်မရာအဖုံး ပြဿနာက နောက်ယာဉ်တွေမှာ ဒီဇိုင်းပြောင်းစေခဲ့ပါတယ်။', 'The stuck covers led to redesigns.') ,
      t('ခရစ္စမတ်နေ့မှာ ဆင်းသက်ခဲ့ပါတယ်။', 'It landed on Christmas Day.') ,
    ],
    wiki: 'Venera_11',
  },
  {
    id: 'venera-12',
    name: t('Venera 12 (ဗီနီရာ ၁၂)', 'Venera 12'),
    launchDate: '1978-09-14',
    vehicle: 'Proton-K',
    landed: t('၁၉၇၈ ဒီဇင်ဘာ ၂၁ ရက် ဆင်းသက်', 'Landed 21 December 1978'),
    survived: t('မြေပြင်တွင် ၁၁၀ မိနစ်', '110 minutes on the surface'),
    massKg: 1645,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်', 'Lander about 2 m tall'),
    overview: t(
      'Venera 12 ဟာ Venera 11 ရဲ့ အမွှာယာဉ် ဖြစ်ပြီး မြေပြင်မှာ ၁၁၀ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ကင်မရာအဖုံးတွေ ဒီမှာလည်း မပွင့်ခဲ့ပေမဲ့ လေထုနဲ့ မိုးကြိုးဆိုင်ရာ အချက်အလက်တွေ အများကြီး ပို့ပေးခဲ့ပါတယ်။\n\nဆင်းသက်စဉ် လျှပ်စီးလှိုင်းတွေ မှတ်တမ်းတင်နိုင်ခဲ့တာက သောကြာဂြိုဟ်မှာ မိုးကြိုး ရှိနိုင်ကြောင်း အထောက်အထား ဖြစ်ပါတယ်။',
      'Venera 12 was Venera 11\'s twin and worked 110 minutes on the surface. Its camera covers also stayed shut, but it returned rich atmosphere and lightning data.\n\nElectrical discharges recorded during descent are evidence that Venus may have lightning.',
    ),
    history: t(
      'Venera 12 ကို ၁၉၇၈ စက်တင်ဘာ ၁၄ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ဒီဇင်ဘာ ၂၁ ရက်မှာ Phoebe Regio အနီးမှာ ဆင်းသက်ခဲ့ပါတယ်။\n\n၁၁၀ မိနစ် အလုပ်လုပ်ခဲ့ပြီး လေထုရဲ့ ဓာတုဖွဲ့စည်းပုံ၊ အပူချိန်နဲ့ ဖိအားတွေကို တိုင်းတာခဲ့ပါတယ်။ ကင်မရာအဖုံးတွေ မပွင့်ခဲ့တာက Venera 13/14 မှာ အဖုံးထုတ်စနစ်ကို ပြန်ဒီဇိုင်းဆွဲဖို့ အကြောင်းဖြစ်ခဲ့ပါတယ်။',
      'Venera 12 launched on 14 September 1978 and landed on 21 December near Phoebe Regio.\n\nIt worked for 110 minutes, measuring atmospheric chemistry, temperature and pressure. The stuck camera covers again forced a redesign of the cover-release system for Venera 13 and 14.',
    ),
    timeline: [
      { date: '1978-09-14', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1978-12-21', title: t('ဆင်းသက်', 'Landing'), body: t('၁၁၀ မိနစ် အလုပ်လုပ်ပါတယ်။', 'Works 110 minutes.') },
      { date: '1978-12-21', title: t('လျှပ်စီးလှိုင်း မှတ်တမ်း', 'Discharge recorded'), body: t('မိုးကြိုးဖြစ်နိုင်တဲ့ လျှပ်စီးလှိုင်းတွေ တွေ့ပါတယ်။', 'Records possible lightning discharges.') },
    ],
    instruments: [
      { name: t('ရောင်စုံကင်မရာ', 'Colour cameras'), body: t('အဖုံး မပွင့်ခဲ့ပါဘူး။', 'Covers stayed shut.') },
      { name: t('လေထုခွဲခြမ်းကိရိယာ', 'Atmosphere analyser'), body: t('ဓာတုဖွဲ့စည်းပုံ တိုင်းတာပါတယ်။', 'Measured chemistry.') },
      { name: t('လျှပ်စီးတိုင်းကိရိယာ', 'Discharge detector'), body: t('မိုးကြိုးလက္ခဏာတွေ ဖမ်းယူပါတယ်။', 'Caught lightning signs.') },
    ],
    discoveries: [
      t('မိုးကြိုး ရှိနိုင်ကြောင်း အထောက်အထား ရခဲ့ပါတယ်။', 'Evidence for lightning.') ,
      t('လေထုဓာတုဖွဲ့စည်းပုံ အသေးစိတ် ရခဲ့ပါတယ်။', 'Detailed atmosphere chemistry.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('Venera 11 ထက် လေးရက် စောပြီး ဆင်းသက်ခဲ့ပါတယ်။', 'It landed four days before its twin Venera 11.') ,
      t('အဖုံးပြဿနာကြောင့် နောက်ဒီဇိုင်း ပြောင်းခဲ့ရပါတယ်။', 'Its stuck covers changed the next design.') ,
    ],
    wiki: 'Venera_12',
  },
  {
    id: 'venera-13',
    name: t('Venera 13 (ဗီနီရာ ၁၃)', 'Venera 13'),
    launchDate: '1981-10-30',
    vehicle: 'Proton-K',
    landed: t('၁၉၈၂ မတ် ၁ ရက် ဆင်းသက်', 'Landed 1 March 1982'),
    survived: t('မြေပြင်တွင် ၁၂၇ မိနစ် (စံချိန်)', '127 minutes on the surface (record)'),
    massKg: 1645,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်၊ ကွင်း ၁.၈ မီတာ', 'Lander about 2 m tall, ring 1.8 m across'),
    overview: t(
      'Venera 13 ဟာ သောကြာဂြိုဟ်ပေါ်မှာ အအောင်မြင်ဆုံး ဆင်းသက်ယာဉ် ဖြစ်ပါတယ်။ ၁၂၇ မိနစ် အသက်ရှင်ပြီး ပထမဆုံး ရောင်စုံဓာတ်ပုံတွေ၊ မြေနမူနာ ခွဲခြမ်းမှုနဲ့ လေတိုက်သံ မှတ်တမ်းတွေကို ပို့ပေးခဲ့ပါတယ်။\n\nသူ့ရဲ့ ၁၂၇ မိနစ် စံချိန်ကို ယနေ့အထိ ဘယ်ယာဉ်မှ မချိုးနိုင်သေးပါဘူး။',
      'Venera 13 was the most successful Venus lander. It survived 127 minutes, sending the first colour photographs, a drilled soil analysis and recordings of the wind.\n\nIts 127-minute record still stands today.',
    ),
    history: t(
      'Venera 11/12 ရဲ့ အဖုံးပြဿနာနောက်မှာ အင်ဂျင်နီယာတွေဟာ အဖုံးထုတ်စနစ်ကို ပြန်ဒီဇိုင်းဆွဲခဲ့ပါတယ်။ Venera 13 ကို ၁၉၈၁ အောက်တိုဘာ ၃၀ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။\n\n၁၉၈၂ မတ် ၁ ရက်မှာ Phoebe Regio အရှေ့ဘက်မှာ ဆင်းသက်ခဲ့ပြီး ဒီဇိုင်းသက်တမ်း ၃၂ မိနစ်ထက် လေးဆနီးပါး ကြာအောင် ၁၂၇ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။ ရောင်စုံမြင်ကွင်းကျယ် ဓာတ်ပုံတွေ၊ မြေတူးနမူနာ ခွဲခြမ်းမှုမှာ ပိုတက်စီယမ်ကြွယ်တဲ့ ဘေဆော့ကျောက် တွေ့ရှိမှုနဲ့ လေတိုက်သံ မှတ်တမ်းတွေကို ပို့ပေးခဲ့ပါတယ်။',
      'After the stuck covers on Venera 11 and 12, engineers redesigned the release system. Venera 13 launched on 30 October 1981.\n\nIt landed east of Phoebe Regio on 1 March 1982 and worked 127 minutes — nearly four times its 32-minute design life. It sent colour panoramas, drilled soil rich in potassium basalt, and recorded the wind.',
    ),
    timeline: [
      { date: '1981-10-30', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1982-03-01', title: t('ဆင်းသက်', 'Landing'), body: t('Phoebe Regio အရှေ့ဘက်မှာ ဆင်းပါတယ်။', 'Lands east of Phoebe Regio.') },
      { date: '1982-03-01', title: t('ရောင်စုံဓာတ်ပုံနဲ့ အသံ', 'Colour photos and sound'), body: t('ပထမဆုံး ရောင်စုံမြင်ကွင်းနဲ့ လေတိုက်သံ ပို့ပါတယ်။', 'First colour panorama and wind recording.') },
      { date: '1982-03-01', title: t('၁၂၇ မိနစ် စံချိန်', '127-minute record'), body: t('အကြာဆုံး အသက်ရှင်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။', 'Longest-lived Venus lander.') },
    ],
    instruments: [
      { name: t('ရောင်စုံကင်မရာ', 'Colour cameras'), body: t('မြင်ကွင်းကျယ် ရောင်စုံဓာတ်ပုံတွေ ရိုက်ခဲ့ပါတယ်။', 'Took colour panoramas.') },
      { name: t('မြေတူးခွဲခြမ်းကိရိယာ', 'Soil drill and X-ray analyser'), body: t('နမူနာ တူးပြီး ခွဲခြမ်းခဲ့ပါတယ်။', 'Drilled and analysed a sample.') },
      { name: t('မိုက်ခရိုဖုန်း', 'Microphone'), body: t('လေတိုက်သံ မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'Recorded the wind.') },
      { name: t('မြေမာကျောမှု တိုင်းကိရိယာ', 'Penetrometer'), body: t('မြေရဲ့ မာကျောမှုကို တိုင်းတာခဲ့ပါတယ်။', 'Measured soil strength.') },
    ],
    discoveries: [
      t('ပထမဆုံး ရောင်စုံမျက်နှာပြင်ဓာတ်ပုံတွေ ရခဲ့ပါတယ်။', 'First colour surface photographs.') ,
      t('မြေဟာ ပိုတက်စီယမ်ကြွယ် ဘေဆော့ ဖြစ်ကြောင်း တွေ့ခဲ့ပါတယ်။', 'Soil is potassium-rich basalt.') ,
      t('အခြားဂြိုဟ်ပေါ်က ပထမဆုံး အသံတွေ မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'First sounds recorded on another planet.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('ဒီဇိုင်းသက်တမ်း ၃၂ မိနစ်ထက် လေးဆနီးပါး ကြာခဲ့ပါတယ်။', 'It lasted nearly four times its design life.') ,
      t('ဓာတ်ပုံထဲက အဖြူရောင် ကွေးနေတဲ့အရာက သူ့ရဲ့ ကင်မရာအဖုံး ဖြစ်ပါတယ်။', 'The white curled object in its photo is its lens cover.') ,
    ],
    wiki: 'Venera_13',
  },
  {
    id: 'venera-14',
    name: t('Venera 14 (ဗီနီရာ ၁၄)', 'Venera 14'),
    launchDate: '1981-11-04',
    vehicle: 'Proton-K',
    landed: t('၁၉၈၂ မတ် ၅ ရက် ဆင်းသက်', 'Landed 5 March 1982'),
    survived: t('မြေပြင်တွင် ၅၇ မိနစ်', '57 minutes on the surface'),
    massKg: 1645,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်', 'Lander about 2 m tall'),
    overview: t(
      'Venera 14 ဟာ Venera 13 ရဲ့ အမွှာယာဉ် ဖြစ်ပြီး ကီလိုမီတာ ၉၅၀ ခန့် ဝေးတဲ့ နေရာမှာ ဆင်းသက်ခဲ့ပါတယ်။ ရောင်စုံဓာတ်ပုံတွေနဲ့ မြေနမူနာ ခွဲခြမ်းမှုကို ပို့ပေးခဲ့ပြီး မြေဟာ သမုဒ္ဒရာကြမ်းပြင် ဘေဆော့နဲ့ ဆင်တူကြောင်း တွေ့ခဲ့ပါတယ်။\n\nကံမကောင်းတာက ကင်မရာအဖုံး ကျသွားတဲ့ နေရာဟာ မြေမာကျောမှု တိုင်းမယ့် လက်တံအောက် တည့်တည့် ဖြစ်နေလို့ အဖုံးကိုပဲ တိုင်းမိသွားပါတယ်။',
      'Venera 14 was Venera 13\'s twin, landing about 950 km away. It sent colour photographs and a soil analysis resembling ocean-floor basalt.\n\nBy bad luck, its ejected camera cover landed exactly under the soil-strength arm, which measured the cover instead of the ground.',
    ),
    history: t(
      'Venera 14 ကို ၁၉၈၁ နိုဝင်ဘာ ၄ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၁၉၈၂ မတ် ၅ ရက်မှာ ဆင်းသက်ခဲ့ပါတယ်။ ၅၇ မိနစ် အလုပ်လုပ်ခဲ့ပါတယ်။\n\nရောင်စုံဓာတ်ပုံတွေမှာ ကျောက်ပြားလွင်ပြင် မြင်ရပြီး မြေနမူနာက tholeiitic basalt ဖြစ်ကြောင်း တွေ့ခဲ့ပါတယ်။ အဖုံးကျတဲ့ နေရာ မှားယွင်းမှုက အာကာသသမိုင်းမှာ နာမည်ကြီး ကံဆိုးမှု တစ်ခု ဖြစ်ပါတယ်။',
      'Venera 14 launched on 4 November 1981 and landed on 5 March 1982, working for 57 minutes.\n\nIts colour photos showed slab plains and its soil proved to be tholeiitic basalt. The misplaced lens cover became a famous piece of bad luck in space history.',
    ),
    timeline: [
      { date: '1981-11-04', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1982-03-05', title: t('ဆင်းသက်', 'Landing'), body: t('၅၇ မိနစ် အလုပ်လုပ်ပါတယ်။', 'Works 57 minutes.') },
      { date: '1982-03-05', title: t('မြေနမူနာ ခွဲခြမ်း', 'Soil analysis'), body: t('သမုဒ္ဒရာကြမ်းပြင် ဘေဆော့နဲ့ ဆင်တူတာ တွေ့ပါတယ်။', 'Soil resembles ocean-floor basalt.') },
    ],
    instruments: [
      { name: t('ရောင်စုံကင်မရာ', 'Colour cameras'), body: t('မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ခဲ့ပါတယ်။', 'Took panoramas.') },
      { name: t('မြေတူးခွဲခြမ်းကိရိယာ', 'Soil drill and analyser'), body: t('နမူနာ ခွဲခြမ်းခဲ့ပါတယ်။', 'Analysed a sample.') },
      { name: t('မိုက်ခရိုဖုန်း', 'Microphone'), body: t('လေတိုက်သံ မှတ်တမ်းတင်ခဲ့ပါတယ်။', 'Recorded wind sounds.') },
    ],
    discoveries: [
      t('မြေဟာ tholeiitic basalt ဖြစ်ကြောင်း တွေ့ခဲ့ပါတယ်။', 'Soil is tholeiitic basalt.') ,
      t('ဒုတိယနေရာရဲ့ ရောင်စုံမြင်ကွင်း ရခဲ့ပါတယ်။', 'Colour view of a second site.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('ကင်မရာအဖုံးက တိုင်းတာမယ့် လက်တံအောက် ကျသွားခဲ့ပါတယ်။', 'Its lens cover fell under the measuring arm.') ,
      t('Venera 13 နဲ့ အမွှာယာဉ် ဖြစ်ပါတယ်။', 'Twin of Venera 13.') ,
    ],
    wiki: 'Venera_14',
  },
  {
    id: 'vega-1',
    name: t('Vega 1 (ဗီဂါ ၁)', 'Vega 1'),
    launchDate: '1984-12-15',
    vehicle: 'Proton-K',
    landed: t('၁၉၈၅ ဇွန် ၁၁ ရက် ဆင်းသက်၊ ပူဖောင်းလည်း လွှတ်', 'Landed 11 June 1985; also released a balloon'),
    survived: t('မြေပြင်အချက်အလက် အနည်းငယ်၊ ပူဖောင်း ၂ ရက်ခန့်', 'Brief surface data; balloon drifted about 2 days'),
    massKg: 1500,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်', 'Lander about 2 m tall'),
    overview: t(
      'Vega 1 ဟာ သောကြာဂြိုဟ်မှာ ဆင်းသက်ပြီး Halley ကြယ်တံခွန်ဆီ ဆက်သွားခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ တိမ်လွှာထဲမှာ ပူဖောင်းတစ်လုံးကိုလည်း လွှတ်တင်ခဲ့ပြီး လေတိုက်နှုန်းတွေကို တိုင်းတာခဲ့ပါတယ်။\n\nဆင်းသက်ယာဉ်ရဲ့ ကိရိယာတွေက စောစော ပွင့်သွားတာကြောင့် မြေပြင်အချက်အလက် အနည်းငယ်ပဲ ရခဲ့ပေမဲ့ ပူဖောင်းက အောင်မြင်ခဲ့ပါတယ်။',
      'Vega 1 landed on Venus on its way to Halley\'s Comet. It also released a balloon into the cloud layer to track the winds.\n\nThe lander\'s instruments switched on early, so surface data was brief, but the balloon was a success.',
    ),
    history: t(
      'Vega မစ်ရှင်တွေဟာ နိုင်ငံတကာ ပူးပေါင်းမှုနဲ့ သောကြာဂြိုဟ် ဆင်းသက်မှုရော Halley ကြယ်တံခွန် လေ့လာမှုပါ လုပ်ခဲ့ပါတယ်။ Vega 1 ကို ၁၉၈၄ ဒီဇင်ဘာ ၁၅ ရက်မှာ လွှတ်တင်ခဲ့ပါတယ်။\n\n၁၉၈၅ ဇွန် ၁၁ ရက်မှာ ဆင်းသက်ယာဉ် ဆင်းပြီး ပူဖောင်းကို တိမ်လွှာထဲ လွှတ်ခဲ့ပါတယ်။ ပူဖောင်းဟာ ကီလိုမီတာ ထောင်ချီ မျောပါသွားပြီး လေတိုက်နှုန်းနဲ့ တိမ်ရွေ့လျားမှုကို တိုင်းတာပေးခဲ့ပါတယ်။',
      'The Vega missions combined a Venus landing with a Halley\'s Comet flyby, with international cooperation. Vega 1 launched on 15 December 1984.\n\nOn 11 June 1985 the lander touched down and the balloon was released into the clouds, drifting thousands of kilometres while tracking winds and cloud motion.',
    ),
    timeline: [
      { date: '1984-12-15', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1985-06-11', title: t('ဆင်းသက်မှုနဲ့ ပူဖောင်း', 'Landing and balloon'), body: t('ဆင်းသက်ယာဉ် ဆင်းပြီး ပူဖောင်း လွှတ်ပါတယ်။', 'Lander touches down; balloon released.') },
      { date: '1986-03-06', title: t('Halley ကြယ်တံခွန် ဖြတ်ပျံ', 'Halley flyby'), body: t('အဖော်ယာဉ် ကြယ်တံခွန်ကို ဖြတ်ပျံပါတယ်။', 'Carrier flies past Halley\'s Comet.') },
    ],
    instruments: [
      { name: t('မြေတူးခွဲခြမ်းကိရိယာ', 'Soil sampler and analyser'), body: t('မြေနမူနာ ယူဖို့ ဖြစ်ပါတယ်။', 'To sample the soil.') },
      { name: t('တိမ်ပူဖောင်း', 'Cloud balloon'), body: t('တိမ်လွှာထဲ မျောပြီး လေတိုက်နှုန်း တိုင်းတာပါတယ်။', 'Drifted in the clouds measuring winds.') },
      { name: t('လေထုတိုင်းကိရိယာ', 'Atmosphere sensors'), body: t('ဆင်းစဉ် တိုင်းတာပါတယ်။', 'Measured during descent.') },
    ],
    discoveries: [
      t('တိမ်လွှာလေတိုက်နှုန်းတွေကို ပူဖောင်းနဲ့ တိုင်းတာနိုင်ခဲ့ပါတယ်။', 'Balloon tracked cloud-layer winds.') ,
      t('သောကြာဂြိုဟ်နဲ့ ကြယ်တံခွန် နှစ်ခုလုံး လေ့လာခဲ့ပါတယ်။', 'Studied both Venus and a comet.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('ပူဖောင်းဟာ အခြားဂြိုဟ်လေထုထဲ ပထမဆုံး ပျံသန်းတဲ့ ပူဖောင်း ဖြစ်ပါတယ်။', 'First balloon flight in another planet\'s atmosphere.') ,
      t('ကိရိယာတွေ စောပွင့်သွားလို့ မြေအချက်အလက် နည်းခဲ့ပါတယ်။', 'Instruments switched on early, limiting surface data.') ,
    ],
    wiki: 'Vega_1',
  },
  {
    id: 'vega-2',
    name: t('Vega 2 (ဗီဂါ ၂)', 'Vega 2'),
    launchDate: '1984-12-21',
    vehicle: 'Proton-K',
    landed: t('၁၉၈၅ ဇွန် ၁၅ ရက် ဆင်းသက် (နောက်ဆုံး ဆင်းသက်မှု)', 'Landed 15 June 1985 (last Venus landing)'),
    survived: t('မြေနမူနာ ခွဲခြမ်းမှုအပါ အလုပ်လုပ်', 'Worked including soil analysis'),
    massKg: 1500,
    size: t('ဆင်းသက်ယာဉ် အမြင့် ၂ မီတာခန့်', 'Lander about 2 m tall'),
    overview: t(
      'Vega 2 ဟာ သောကြာဂြိုဟ်ပေါ် နောက်ဆုံး ဆင်းသက်ခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ မြေနမူနာ တူးဖော်ခွဲခြမ်းမှုနဲ့ တိမ်ပူဖောင်း လွှတ်တင်မှုတွေ အောင်မြင်ခဲ့ပါတယ်။\n\n၁၉၈၅ နောက်ပိုင်း ယနေ့အထိ ဘယ်ယာဉ်မှ သောကြာဂြိုဟ် မျက်နှာပြင်ပေါ် မဆင်းတော့ပါဘူး။',
      'Vega 2 was the last spacecraft to land on Venus. It drilled and analysed soil and released a cloud balloon.\n\nNo craft has touched Venus\'s surface since 1985.',
    ),
    history: t(
      'Vega 2 ကို ၁၉၈၄ ဒီဇင်ဘာ ၂၁ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ၁၉၈၅ ဇွန် ၁၅ ရက်မှာ Rusalka Planitia မှာ ဆင်းသက်ခဲ့ပါတယ်။\n\nမြေနမူနာ ခွဲခြမ်းမှုက anorthosite-troctolite ဆိုတဲ့ ကျောက်အမျိုးအစား တွေ့ရှိခဲ့ပြီး ပူဖောင်းကလည်း တိမ်လွှာထဲမှာ နှစ်ရက်ခန့် မျောပါခဲ့ပါတယ်။ အဖော်ယာဉ်က Halley ကြယ်တံခွန်ဆီ ဆက်သွားခဲ့ပါတယ်။',
      'Vega 2 launched on 21 December 1984 and landed on 15 June 1985 in Rusalka Planitia.\n\nIts soil analysis found anorthosite-troctolite rock, and its balloon drifted in the clouds for about two days. The carrier continued to Halley\'s Comet.',
    ),
    timeline: [
      { date: '1984-12-21', title: t('လွှတ်တင်', 'Launch'), body: t('Proton-K နဲ့ လွှတ်တင်ပါတယ်။', 'Launched on a Proton-K.') },
      { date: '1985-06-15', title: t('နောက်ဆုံး ဆင်းသက်မှု', 'Last landing'), body: t('Rusalka Planitia မှာ ဆင်းပြီး မြေခွဲခြမ်းပါတယ်။', 'Lands in Rusalka Planitia and analyses soil.') },
      { date: '1986-03-09', title: t('Halley ဖြတ်ပျံ', 'Halley flyby'), body: t('အဖော်ယာဉ် ကြယ်တံခွန်ကို ဖြတ်ပျံပါတယ်။', 'Carrier flies past Halley.') },
    ],
    instruments: [
      { name: t('မြေတူးခွဲခြမ်းကိရိယာ', 'Soil drill and analyser'), body: t('နမူနာ ခွဲခြမ်းခဲ့ပါတယ်။', 'Analysed a sample.') },
      { name: t('တိမ်ပူဖောင်း', 'Cloud balloon'), body: t('လေတိုက်နှုန်း တိုင်းတာပါတယ်။', 'Tracked winds.') },
      { name: t('လေထုတိုင်းကိရိယာ', 'Atmosphere sensors'), body: t('ဆင်းစဉ် တိုင်းတာပါတယ်။', 'Measured during descent.') },
    ],
    discoveries: [
      t('မြေမှာ anorthosite-troctolite ကျောက် တွေ့ခဲ့ပါတယ်။', 'Found anorthosite-troctolite rock.') ,
      t('နောက်ဆုံး သောကြာဂြိုဟ် ဆင်းသက်မှု ဖြစ်ခဲ့ပါတယ်။', 'Last landing on Venus.') ,
    ],
    technology: ringTech,
    funFacts: [
      t('၁၉၈၅ နောက်ပိုင်း ဘယ်ယာဉ်မှ မဆင်းတော့ပါဘူး။', 'Nothing has landed there since 1985.') ,
      t('ပူဖောင်းနဲ့ ဆင်းသက်ယာဉ် နှစ်မျိုးလုံး ပါခဲ့ပါတယ်။', 'It carried both a lander and a balloon.') ,
    ],
    wiki: 'Vega_2',
  },
];

export const VENUS_LANDER_CONTENT: SpacecraftContent[] = SPECS.map((spec) => ({
  id: spec.id,
  name: spec.name,
  agency: AGENCY,
  launchDate: spec.launchDate,
  launchVehicle: t(`${spec.vehicle} ဒုံးပျံ`, `${spec.vehicle} rocket`),
  launchSite: SITE,
  missionType: t('သောကြာဂြိုဟ် ဆင်းသက်ယာဉ်', 'Venus surface lander'),
  destination: t(`သောကြာဂြိုဟ် မျက်နှာပြင် — ${spec.landed.my}`, `Venus surface — ${spec.landed.en}`),
  status: 'completed',
  statusDetail: spec.survived,
  massKg: spec.massKg,
  size: spec.size,
  power: t('ဘက်ထရီများ၊ အအေးခံထားပြီး မိနစ်ဆယ်ချီ ခံပါတယ်', 'Batteries, pre-cooled; tens of minutes of surface life'),
  overview: spec.overview,
  history: spec.history,
  timeline: spec.timeline,
  instruments: spec.instruments,
  discoveries: spec.discoveries,
  technology: spec.technology,
  funFacts: spec.funFacts,
  sources: [
    { label: `Wikipedia — ${spec.name.en.replace(/ \(.*\)/, '')}`, url: `https://en.wikipedia.org/wiki/${spec.wiki}` },
    { label: 'NASA NSSDCA — Venus missions', url: 'https://nssdc.gsfc.nasa.gov/planetary/planets/venuspage.html' },
  ],
}));
