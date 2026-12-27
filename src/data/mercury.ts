// Mercury Explorer (v1.9) — bilingual content for William's solar-system site.
// Facts sourced from Wikipedia / NASA / ESA (see MERCURY_SOURCES).
// BepiColombo status verified December 2026: Mercury orbit insertion
// 21 Nov 2026 18:24 UTC, MPO + Mio separated 9 Dec 2026, MOSIF sunshield
// still attached per ESA 18 Dec 2026, science phase from April 2027,
// MPO science orbit 480 x 1500 km due March 2027.

export type MercuryView = 'info' | 'layers' | 'orbit' | 'surface' | 'spacecraft' | 'moons';
export type MercuryCraftId = 'mariner-10' | 'messenger' | 'mpo' | 'mio';
export type MercuryLayerId = 'regolith' | 'crust' | 'mantle' | 'outer-core' | 'inner-core';

export interface LocalizedText {
  my: string;
  en: string;
}

const t = (my: string, en: string): LocalizedText => ({ my, en });

// ---------------------------------------------------------------- hub cards

export const MERCURY_HUB: { view: MercuryView; title: LocalizedText; hint: LocalizedText }[] = [
  {
    view: 'info',
    title: t('မာကျူရီအချက်အလက်', 'Mercury Facts'),
    hint: t(
      'နေနဲ့ အနီးဆုံးဂြိုဟ်ရဲ့ အပူချိန်၊ လည်ပတ်ပုံနဲ့ လျှို့ဝှက်ချက်များ',
      'Temperature, spin and secrets of the planet closest to the Sun',
    ),
  },
  {
    view: 'layers',
    title: t('မြေလွှာများ', 'Interior Layers'),
    hint: t(
      'အပေါ်ယံမြေမှုန်ကနေ ဧရာမသံအူတိုင်ကြီးအထိ ခွဲခြမ်းကြည့်ပါ',
      'Slice Mercury open, from dusty surface to its giant iron core',
    ),
  },
  {
    view: 'orbit',
    title: t('မာကျူရီပတ်လမ်း', 'Mercury Orbit'),
    hint: t(
      'MPO နဲ့ Mio ယာဉ်နှစ်စင်း မာကျူရီကို ဘယ်လို ပတ်နေကြသလဲ',
      'How the MPO and Mio spacecraft circle Mercury',
    ),
  },
  {
    view: 'surface',
    title: t('မျက်နှာပြင်ဆင်း စက်ရုပ်', 'Surface Lander'),
    hint: t(
      'အနာဂတ် စက်ရုပ်တစ်စင်း မာကျူရီပေါ် ဆင်းရင် ဘာတွေ ကြုံရမလဲ (စိတ်ကူးယဉ်)',
      'What a future robot would face landing on Mercury (hypothetical)',
    ),
  },
  {
    view: 'spacecraft',
    title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'),
    hint: t(
      'Mariner 10 ကနေ BepiColombo အထိ ခရီးစဉ် လေးခု',
      'Four missions, from Mariner 10 to BepiColombo',
    ),
  },
  {
    view: 'moons',
    title: t('လများ (မရှိ)', 'Moons (None)'),
    hint: t(
      'မာကျူရီမှာ လ ဘာကြောင့် တစ်ခုမှ မရှိတာလဲ',
      'Why Mercury has no moon at all',
    ),
  },
];

// ------------------------------------------------------------- info sections

export const MERCURY_INFO: { id: string; title: LocalizedText; body: LocalizedText }[] = [
  {
    id: 'overview',
    title: t('နေနဲ့ အနီးဆုံး၊ အသေးဆုံးဂြိုဟ်', 'Closest to the Sun, smallest planet'),
    body: t(
      'မာကျူရီဟာ နေအဖွဲ့အစည်းရဲ့ ဂြိုဟ်ရှစ်လုံးထဲမှာ အသေးဆုံးဖြစ်ပြီး နေနဲ့လည်း အနီးဆုံးပါ။ အချင်း ၄,၈၇၉ ကီလိုမီတာသာ ရှိတာကြောင့် ကမ္ဘာ့လထက် နည်းနည်းပဲ ကြီးပြီး ဂျူပီတာရဲ့ လတစ်စင်းဖြစ်တဲ့ Ganymede နဲ့ စနေရဲ့ Titan ထက်တောင် သေးပါတယ်။ ဒါပေမဲ့ သံအူတိုင် ဧရာမကြီး ပါဝင်တာကြောင့် ထုထည်နဲ့ နှိုင်းရင် အရမ်းလေးပြီး သိပ်သည်းဆက ကမ္ဘာပြီးရင် ဒုတိယအများဆုံးပါ။\n\nမျက်နှာပြင်က လမျက်နှာပြင်လို မီးတောင်ပေါက်ခွက် (crater) တွေ ပြည့်နှက်နေပေမဲ့ အတွင်းပိုင်းကတော့ လုံးဝ ကွာခြားပါတယ်။ လေထု သိသိသာသာ မရှိသလောက် ဖြစ်တာကြောင့် ကောင်းကင်က နေ့ခင်းမှာတောင် အနက်ရောင် ဖြစ်နေပြီး ကြယ်တွေ မြင်ရနိုင်ပါတယ်။ ၂၀၂၆ ခုနှစ် နိုဝင်ဘာလမှာတော့ ESA နဲ့ JAXA ရဲ့ BepiColombo ယာဉ်ဟာ မာကျူရီပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပြီး အခုဆို ယာဉ်နှစ်စင်း တစ်ပြိုင်နက် ပတ်နေတဲ့ ပထမဆုံးဂြိုဟ် ဖြစ်လာပါပြီ။',
      'Mercury is the smallest of the eight planets and the closest to the Sun. At 4,879 km across it is only a little larger than Earth\'s Moon — smaller even than Jupiter\'s moon Ganymede and Saturn\'s Titan. Yet because of its enormous iron core it is very heavy for its size, with the second-highest density of any planet after Earth.\n\nIts surface is covered in craters like the Moon\'s, but inside it is completely different. With almost no atmosphere, the sky stays black even in daytime and stars would be visible. In November 2026 ESA and JAXA\'s BepiColombo entered orbit, making Mercury the first planet circled by two spacecraft at the same time.',
    ),
  },
  {
    id: 'temperature',
    title: t('အပူချိန် အစွန်းနှစ်ဖက်', 'Extreme hot and cold'),
    body: t(
      'နေနဲ့ နီးတယ်ဆိုပြီး မာကျူရီ တစ်ခုလုံး ပူနေတာ မဟုတ်ပါဘူး။ နေ့ခင်းဘက်မှာ အပူချိန်က ၄၂၇ °C အထိ တက်သွားနိုင်ပေမဲ့ ညဘက်မှာတော့ −၁၇၃ °C အထိ ထိုးဆင်းသွားပါတယ်။ တစ်နေရာတည်းမှာပဲ အပူချိန် ကွာခြားမှုက ၆၀၀ °C ကျော် ရှိတာဟာ နေအဖွဲ့အစည်းမှာ အများဆုံးပါပဲ။\n\nအကြောင်းရင်းက လေထု မရှိသလောက် ဖြစ်လို့ပါ။ ကမ္ဘာမှာဆို လေထုက အပူကို ထိန်းထားပြီး လေတိုက်ပြီး ဖြန့်ဝေပေးပါတယ်။ မာကျူရီမှာတော့ နေရောင်ထိတဲ့နေရာ ပူပြီး အရိပ်ကျသွားတာနဲ့ အပူက အာကာသထဲ တန်းထွက်သွားပါတယ်။ ဒါကြောင့် ဝင်ရိုးစွန်းက နေရောင်မထိတဲ့ မီးတောင်ပေါက်ခွက်တွေထဲမှာ ရေခဲတောင် ရှိနေနိုင်တာပါ။',
      'Being close to the Sun does not make all of Mercury hot. Daytime temperatures can reach 427 °C, yet at night they plunge to −173 °C. A swing of more than 600 °C in one place is the largest of any planet in the Solar System.\n\nThe reason is the almost complete lack of atmosphere. On Earth, air stores heat and winds spread it around. On Mercury, sunlit ground heats up, and as soon as shadow falls the heat radiates straight back into space. That is why water ice can survive inside permanently shadowed polar craters.',
    ),
  },
  {
    id: 'resonance',
    title: t('၃:၂ လည်ပတ်ပုံနဲ့ ၁၇၆ ရက်ကြာ တစ်နေ့', 'The 3:2 spin and the 176-day day'),
    body: t(
      'မာကျူရီဟာ ကိုယ့်ဝင်ရိုးပေါ် တစ်ပတ်လည်ဖို့ ၅၈.၆ ရက် ကြာပြီး နေကို တစ်ပတ်ပတ်ဖို့ ၈၈ ရက် ကြာပါတယ်။ အချိုးက တိတိကျကျ ၃:၂ ဖြစ်နေတာကြောင့် နေကို နှစ်ပတ်ပတ်တိုင်း ကိုယ့်ဝင်ရိုးပေါ် သုံးပတ် လည်ပြီးသား ဖြစ်နေပါတယ်။ ဒီလိုဖြစ်ရတာက နေရဲ့ ဆွဲငင်အားက နှစ်သန်းပေါင်းများစွာ ကြာအောင် ဘရိတ်အုပ်သလို ဆွဲထားခဲ့လို့ပါ။\n\nထူးခြားတာက မာကျူရီပေါ်က တစ်နေ့ (နေထွက်ကနေ နောက်တစ်ခါ နေထွက်အထိ) ဟာ ၁၇၆ ကမ္ဘာရက် ကြာပါတယ် — တစ်နှစ် (၈၈ ရက်) ရဲ့ နှစ်ဆပါ။ ဆိုလိုတာက မာကျူရီမှာ တစ်နေ့ကုန်ဖို့ နှစ်နှစ် ကြာပါတယ်။ ပြီးတော့ ပတ်လမ်း ဘဲဥပုံ အရမ်းရှည်တာကြောင့် နေနဲ့ အနီးဆုံးအချိန်မှာ နေက ကောင်းကင်မှာ နောက်ပြန်ရွေ့သလို ထင်ရပြီး နေနှစ်ခါ ထွက်သလို မြင်ရနိုင်ပါတယ်။',
      'Mercury takes 58.6 Earth days to spin once and 88 days to orbit the Sun — an exact 3:2 ratio, so it rotates three times for every two orbits. The Sun\'s gravity acted like a brake over billions of years to lock it into this rhythm.\n\nStranger still, one solar day on Mercury (sunrise to sunrise) lasts 176 Earth days — twice as long as its year. A single day takes two years. And because its orbit is so elongated, near its closest approach to the Sun the Sun can appear to move backwards in the sky, giving a double sunrise.',
    ),
  },
  {
    id: 'exosphere',
    title: t('လေထုမဟုတ်တဲ့ exosphere နဲ့ ဆိုဒီယမ်အမြီး', 'An exosphere and a sodium tail'),
    body: t(
      'မာကျူရီမှာ ကမ္ဘာလို လေထု မရှိပါဘူး။ ရှိတာက exosphere လို့ခေါ်တဲ့ အလွန်ပါးလွှာတဲ့ အက်တမ်အလွှာလေးပါ — အက်တမ်တွေက အချင်းချင်း တိုက်မိတာထက် မြေပြင်နဲ့ တိုက်ပြီး လွင့်ထွက်သွားတာက ပိုများပါတယ်။ အောက်ဆီဂျင်၊ ဆိုဒီယမ်၊ ဟိုက်ဒရိုဂျင်၊ ဟီလီယမ်၊ ပိုတက်စီယမ်တို့ ပါဝင်ပြီး နေလေ (solar wind) က မြေပြင်က အက်တမ်တွေကို ရိုက်ထုတ်တာ၊ ဥက္ကာခဲသေးသေးလေးတွေ ကျပြီး အငွေ့ပျံတာတွေကနေ အမြဲတမ်း အသစ်ဖြစ်ပေါ်နေပါတယ်။\n\nအံ့ဩစရာက ဆိုဒီယမ်အက်တမ်တွေဟာ နေရောင်ဖိအားကြောင့် ဂြိုဟ်ရဲ့ နောက်ဘက်ကို မျောပါသွားပြီး ကြယ်တံခွန်အမြီးလို ရှည်လျားတဲ့ အမြီးကြီး ဖြစ်နေပါတယ်။ ဒီအမြီးဟာ ကီလိုမီတာ သန်းပေါင်းများစွာ — အများဆုံး ၂၄ သန်းခန့်အထိ — ရှည်နိုင်ပါတယ်။ မာကျူရီက ကြယ်တံခွန်လို အမြီးနဲ့ နေကို ပတ်နေတာပါ။',
      'Mercury has no real atmosphere. Instead it has an exosphere — an extremely thin layer of atoms so sparse that they bounce off the surface more often than they collide with each other. It contains oxygen, sodium, hydrogen, helium and potassium, constantly replenished as the solar wind knocks atoms off the ground and tiny meteoroids vaporise rock on impact.\n\nMost surprising, sodium atoms are pushed away from the Sun by sunlight pressure, forming a long comet-like tail streaming behind the planet. This tail can stretch for millions of kilometres — up to about 24 million km. Mercury orbits the Sun with a comet\'s tail.',
    ),
  },
  {
    id: 'magnetic-field',
    title: t('သေးငယ်ပေမဲ့ ရှိနေတဲ့ သံလိုက်စက်ကွင်း', 'A small but real magnetic field'),
    body: t(
      'မာကျူရီဟာ ကျောက်သားဂြိုဟ်တွေထဲမှာ ကမ္ဘာပြီးရင် ကိုယ်ပိုင် သံလိုက်စက်ကွင်း ရှိတဲ့ တစ်ခုတည်းသော ဂြိုဟ်ပါ။ အားက ကမ္ဘာ့သံလိုက်စက်ကွင်းရဲ့ ၁% ခန့်ပဲ ရှိပေမဲ့ နေလေကို အတိုင်းအတာတစ်ခုအထိ လမ်းလွှဲပေးနိုင်ပါတယ်။ ဒီစက်ကွင်းဟာ အရည်ဖြစ်နေတဲ့ သံအူတိုင်အပြင်လွှာ လှုပ်ရှားမှုကနေ ဖြစ်ပေါ်လာတာဖြစ်ပြီး အူတိုင် အနည်းဆုံး တစ်စိတ်တစ်ပိုင်း အရည်ပျော်နေသေးတယ်ဆိုတဲ့ သက်သေပါပဲ။\n\nထူးခြားချက်တစ်ခုက သံလိုက်စက်ကွင်းရဲ့ ဗဟိုဟာ ဂြိုဟ်ဗဟိုကနေ မြောက်ဘက်ကို အချင်းရဲ့ ၂၀% ခန့် ရွေ့နေတာပါ။ ဒါကြောင့် တောင်ဝင်ရိုးစွန်းဘက်က နေလေဒဏ်ကို ပိုခံရပါတယ်။ စက်ကွင်းက သေးတာကြောင့် နေလေက တစ်ခါတစ်ရံ မြေပြင်အထိ တိုက်ရိုက်ရောက်ပြီး သံလိုက်မုန်တိုင်းသေးသေးလေးတွေ (magnetic tornadoes) တောင် ဖြစ်ပေါ်စေပါတယ်။',
      'Mercury is the only rocky planet besides Earth with its own global magnetic field. It is only about 1% as strong as Earth\'s, yet it still deflects the solar wind to some extent. The field is generated by movement in the liquid outer core — proof that at least part of the core is still molten.\n\nOddly, the centre of the field is shifted northwards by about 20% of the planet\'s radius, leaving the south polar region more exposed to the solar wind. Because the field is so small, the solar wind sometimes reaches the surface directly, even spawning brief magnetic tornadoes.',
    ),
  },
  {
    id: 'shrinking',
    title: t('ကျုံ့လာနေတဲ့ ဂြိုဟ်နဲ့ ကျောက်လှေကားများ', 'A shrinking planet and its great scarps'),
    body: t(
      'မာကျူရီဟာ အတွင်းပိုင်း တဖြည်းဖြည်း အေးလာတာနဲ့အမျှ ကျုံ့လာနေပါတယ်။ အူတိုင်ကြီးက အေးပြီး ကျုံ့တဲ့အခါ အပေါ်က ကျောက်ခွံတစ်ခုလုံးက လိုက်ကျုံ့ရတာကြောင့် မျက်နှာပြင်မှာ အရေးအကြောင်းတွေလို ကျောက်လှေကား (lobate scarps) တွေ ဖြစ်ပေါ်လာပါတယ်။ အချို့က ကီလိုမီတာ ရာပေါင်းများစွာ ရှည်ပြီး ၁ ကီလိုမီတာကျော် မြင့်ပါတယ်။\n\nMESSENGER ယာဉ်ရဲ့ တိုင်းတာမှုတွေအရ မာကျူရီရဲ့ အချင်းဟာ နှစ်သန်းပေါင်း ၄၀၀၀ အတွင်း ၁၄ ကီလိုမီတာအထိ ကျုံ့သွားခဲ့ပြီး အခုထိလည်း ကျုံ့နေဆဲ ဖြစ်နိုင်ပါတယ်။ ပန်းသီးတစ်လုံး ခြောက်သွားရင် အခွံတွန့်လာသလိုပါပဲ — ဒါပေမဲ့ ဂြိုဟ်တစ်လုံးစာ အရွယ်နဲ့ပါ။',
      'As Mercury\'s interior slowly cools, the whole planet shrinks. When the huge core cools and contracts, the rocky shell above must crumple to fit, raising cliff-like ridges called lobate scarps across the surface. Some run for hundreds of kilometres and stand more than a kilometre high.\n\nMeasurements from the MESSENGER spacecraft show Mercury\'s diameter may have shrunk by up to 14 km over 4 billion years — and it may still be shrinking today. It is like the skin of a drying apple wrinkling, but on a planetary scale.',
    ),
  },
  {
    id: 'polar-ice',
    title: t('နေပူထဲက ရေခဲများ', 'Water ice in the heat'),
    body: t(
      'နေနဲ့ အနီးဆုံးဂြိုဟ်မှာ ရေခဲ ရှိတယ်ဆိုတာ ထူးဆန်းပေမဲ့ အမှန်ပါပဲ။ ဝင်ရိုးတန်း အနည်းငယ်ပဲ စောင်းတာကြောင့် ဝင်ရိုးစွန်းအနီးက မီးတောင်ပေါက်ခွက်အချို့ရဲ့ အောက်ခြေဟာ နေရောင် လုံးဝမထိဘဲ ထာဝရ အရိပ်ကျနေပါတယ်။ အဲဒီနေရာတွေမှာ အပူချိန်က −၁၇၀ °C အောက် အမြဲရှိနေပြီး ရေခဲတွေ နှစ်သန်းပေါင်းများစွာ တည်ရှိနိုင်ပါတယ်။\n\n၁၉၉၀ ပြည့်လွန်နှစ်တွေမှာ ကမ္ဘာက ရေဒါနဲ့ ရှာတွေ့ခဲ့ပြီး ၂၀၁၂ ခုနှစ်မှာ MESSENGER ယာဉ်က ရေခဲဖြစ်ကြောင်း အတည်ပြုခဲ့ပါတယ်။ ရေခဲပမာဏက တန်ချိန် ဘီလီယံပေါင်းများစွာ ရှိနိုင်ပြီး အပေါ်မှာ အော်ဂဲနစ်ပစ္စည်း ကြွယ်ဝတဲ့ အနက်ရောင်အလွှာပါးလေး ဖုံးနေပါတယ်။ ဒီရေဟာ ကြယ်တံခွန်နဲ့ ဥက္ကာခဲတွေက သယ်လာပေးခဲ့တာ ဖြစ်နိုင်ပါတယ်။',
      'Water ice on the planet closest to the Sun sounds impossible, but it is real. Mercury\'s axis is almost perfectly upright, so the floors of some polar craters never see sunlight at all. There the temperature stays below −170 °C forever, and ice can survive for billions of years.\n\nRadar from Earth first hinted at it in the 1990s, and in 2012 the MESSENGER spacecraft confirmed it is water ice. There may be billions of tonnes of it, covered by a thin dark layer rich in organic material. The water was probably delivered by comets and asteroids.',
    ),
  },
  {
    id: 'caloris',
    title: t('Caloris ချိုင့်ဝှမ်းနဲ့ မီးတောင်ပေါက်ခွက်များ', 'Caloris Basin and the cratered surface'),
    body: t(
      'မာကျူရီမျက်နှာပြင်မှာ အကြီးမားဆုံး အမှတ်အသားက Caloris Basin ပါ — အချင်း ၁,၅၅၀ ကီလိုမီတာရှိတဲ့ ဧရာမ တိုက်မိမှုချိုင့်ဝှမ်းကြီးဖြစ်ပြီး လွန်ခဲ့တဲ့ နှစ်သန်း ၃၈၀၀ ခန့်က ဥက္ကာခဲကြီးတစ်ခု ကျရောက်ခဲ့လို့ ဖြစ်ပေါ်လာတာပါ။ တိုက်မိမှုရဲ့ တုန်ခါမှုလှိုင်းတွေက ဂြိုဟ်ရဲ့ တစ်ဖက်ခြမ်း (အတိအကျ ဆန့်ကျင်ဘက်) မှာ ကျောက်တောင်တွေ ရှုပ်ထွေးစွာ ကွဲအက်နေတဲ့ ထူးဆန်းမြေပြင် (weird terrain) ကို ဖြစ်ပေါ်စေခဲ့ပါတယ်။\n\nမျက်နှာပြင်တစ်ခုလုံးနီးပါးက မီးတောင်ပေါက်ခွက်တွေ ဖုံးလွှမ်းနေပေမဲ့ နေရာအတော်များများမှာ ရှေးဟောင်းမီးတောင်ချော်ရည်တွေ ပြန့်ကျဲပြီး ချောမွေ့တဲ့ လွင်ပြင်တွေ ဖြစ်နေပါတယ်။ ချော်ရည်တွေက အရမ်းအရည်ပျော်လွယ်ပြီး ဝေးဝေးအထိ စီးဆင်းခဲ့တာကြောင့် မီးတောင်တောင်တန်းတွေ မဖြစ်ဘဲ လွင်ပြင်တွေပဲ ဖြစ်ခဲ့တာပါ။',
      'The biggest scar on Mercury is the Caloris Basin — a giant impact basin 1,550 km wide, blasted out about 3.8 billion years ago. Shock waves from the impact travelled through the planet and shattered the ground on the exact opposite side, creating a jumbled landscape scientists call the weird terrain.\n\nCraters cover almost the whole surface, yet in many places ancient lava floods spread out into smooth plains. The lava was so runny that it flowed far and flat instead of building volcano mountains.',
    ),
  },
  {
    id: 'orbit',
    title: t('ဘဲဥပုံပတ်လမ်းနဲ့ အိုင်းစတိုင်း', 'An egg-shaped orbit and Einstein'),
    body: t(
      'မာကျူရီရဲ့ ပတ်လမ်းဟာ ဂြိုဟ်တွေထဲမှာ ဘဲဥပုံ အရှည်ဆုံးပါ။ နေနဲ့ အနီးဆုံး ၄၆ သန်းကီလိုမီတာ၊ အဝေးဆုံး ၇၀ သန်းကီလိုမီတာ ရှိတာကြောင့် နေရောင်ပြင်းအားက ပတ်လမ်းတစ်လျှောက် နှစ်ဆကျော် ကွာခြားပါတယ်။ အမြန်ဆုံးအချိန်မှာ တစ်စက္ကန့်ကို ၅၉ ကီလိုမီတာနီးပါး သွားပါတယ် — ဂြိုဟ်တွေထဲမှာ အမြန်ဆုံးပါ။\n\nဒီပတ်လမ်းဟာ သမိုင်းမှာလည်း အရေးပါခဲ့ပါတယ်။ မာကျူရီပတ်လမ်း ဖြည်းဖြည်းချင်း လည်နေတဲ့နှုန်းက နယူတန်ရဲ့ ဆွဲငင်အားသီအိုရီနဲ့ နည်းနည်းလွဲနေတာကို နှစ်ပေါင်းများစွာ ရှင်းမရခဲ့ပါဘူး။ ၁၉၁၅ ခုနှစ်မှာ အိုင်းစတိုင်းရဲ့ အထွေထွေ နှိုင်းရသီအိုရီ (general relativity) က ဒီလွဲချော်မှုကို အတိအကျ ရှင်းပြနိုင်ခဲ့ပြီး ဒါဟာ သီအိုရီရဲ့ ပထမဆုံး အောင်ပွဲတွေထဲက တစ်ခုပါ။',
      'Mercury has the most elongated orbit of any planet. It comes within 46 million km of the Sun and swings out to 70 million km, so the strength of sunlight varies by more than a factor of two along the way. At its fastest it travels at nearly 59 km per second — the fastest planet of all.\n\nThis orbit also made history. The slow turning of Mercury\'s orbit did not quite match Newton\'s theory of gravity, and nobody could explain why for decades. In 1915 Einstein\'s general relativity explained the discrepancy exactly — one of the theory\'s first great triumphs.',
    ),
  },
  {
    id: 'volcanism',
    title: t('မီးတောင်လှုပ်ရှားမှုနဲ့ တွင်းငယ်များ', 'Volcanoes and strange hollows'),
    body: t(
      'ရှေးဟောင်းမာကျူရီမှာ မီးတောင်လှုပ်ရှားမှု အလွန်ပြင်းထန်ခဲ့ပါတယ်။ မျက်နှာပြင်ရဲ့ ၂၇% ခန့်က ချော်ရည်လွင်ပြင်တွေ ဖြစ်ပြီး မီးတောင်ပေါက်ကွဲမှုတွေကနေ ပြာတွေ ပျံ့နှံ့ခဲ့တဲ့ အမှတ်အသားတွေလည်း ရှိပါတယ်။ အံ့ဩစရာက ဒီချော်ရည်တွေမှာ ဆာလဖာ အလွန်ကြွယ်ဝပြီး သံကတော့ အလွန်နည်းပါတယ် — အူတိုင်ကြီးက သံတွေ အကုန်နီးပါး စုပ်ယူထားလို့ပါ။\n\nMESSENGER ရှာတွေ့ခဲ့တဲ့ အထူးဆန်းဆုံးအရာကတော့ hollows လို့ခေါ်တဲ့ တောက်ပတဲ့ တွင်းငယ်လေးတွေပါ။ မြေပြင်ထဲက အငွေ့ပျံလွယ်တဲ့ ပစ္စည်းတွေ နေရောင်ကြောင့် ပျောက်ကွယ်သွားပြီး တွင်းတွေ ကျန်ခဲ့တာ ဖြစ်နိုင်ပြီး အခုထိ ဆက်ဖြစ်နေဆဲလို့ ယူဆရပါတယ်။ မာကျူရီဟာ သေဆုံးနေတဲ့ ဂြိုဟ်မဟုတ်ဘဲ ဖြည်းဖြည်းချင်း ပြောင်းလဲနေဆဲပါ။',
      'Ancient Mercury was volcanically very active. About 27% of its surface is lava plains, with bright deposits from explosive eruptions scattered around. Strangely, this lava is rich in sulfur but very poor in iron — the giant core has swallowed almost all the iron.\n\nMESSENGER\'s strangest find was the hollows: bright, shallow pits thought to form as volatile material escapes from the ground under the fierce sunlight. They may still be forming today. Mercury is not a dead world; it is still slowly changing.',
    ),
  },
];

// --------------------------------------------------------------------- facts

export const MERCURY_FACTS: { label: LocalizedText; value: LocalizedText }[] = [
  { label: t('အချင်း', 'Diameter'), value: t('၄,၈၇၉ km (ကမ္ဘာရဲ့ ၃၈%)', '4,879 km (38% of Earth)') },
  { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာရဲ့ ၅.၅%', '5.5% of Earth') },
  { label: t('သိပ်သည်းဆ', 'Density'), value: t('၅.၄၃ g/cm³ (ကမ္ဘာပြီးရင် ဒုတိယ)', '5.43 g/cm³ (second only to Earth)') },
  { label: t('ဆွဲငင်အား', 'Gravity'), value: t('ကမ္ဘာရဲ့ ၃၈% (၃.၇ m/s²)', '38% of Earth (3.7 m/s²)') },
  { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('ပျမ်းမျှ ၅၇.၉ သန်း km (၀.၃၉ AU)', '57.9 million km average (0.39 AU)') },
  { label: t('တစ်နှစ်', 'Year length'), value: t('၈၈ ကမ္ဘာရက်', '88 Earth days') },
  { label: t('တစ်ပတ်လည်ချိန်', 'Rotation'), value: t('၅၈.၆ ကမ္ဘာရက်', '58.6 Earth days') },
  { label: t('တစ်နေ့ (နေထွက်မှ နေထွက်)', 'Solar day'), value: t('၁၇၆ ကမ္ဘာရက်', '176 Earth days') },
  { label: t('အပူချိန်', 'Temperature'), value: t('−၁၇၃ °C မှ ၄၂၇ °C', '−173 °C to 427 °C') },
  { label: t('လေထု', 'Atmosphere'), value: t('မရှိသလောက် — exosphere ပါးပါးလေးသာ', 'Almost none — only a thin exosphere') },
  { label: t('လများ', 'Moons'), value: t('မရှိပါ', 'None') },
  { label: t('အူတိုင်အရွယ်', 'Core size'), value: t('အချင်းဝက်ရဲ့ ~၈၅% (သံ)', '~85% of the radius (iron)') },
  { label: t('သံလိုက်စက်ကွင်း', 'Magnetic field'), value: t('ကမ္ဘာရဲ့ ~၁%', '~1% of Earth\'s') },
  { label: t('နေအရွယ် (ကောင်းကင်မှာ)', 'Sun in its sky'), value: t('ကမ္ဘာကမြင်ရတာထက် ၃ ဆနီးပါး ကြီး', 'Nearly 3x wider than from Earth') },
];

// -------------------------------------------------------------------- layers
// radiusFrac = outer radius of the layer as a fraction of Mercury's radius.
// Mercury's iron core reaches ~85% of the radius — by far the largest
// relative core of any planet; the whole rocky shell is only ~400 km thick.

export const MERCURY_LAYERS: {
  id: MercuryLayerId;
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
    id: 'regolith',
    name: t('မြေမှုန်လွှာ (Regolith)', 'Regolith'),
    depth: t('မျက်နှာပြင် ၀–~၁၀ m', 'Surface, 0 to ~10 m'),
    thickness: t('မီတာအနည်းငယ်မှ ဆယ်မီတာခန့်', 'A few metres to a few tens of metres'),
    composition: t('ကြေမွနေသော ကျောက်မှုန်၊ ကာဗွန် (ဂရပ်ဖိုက်) ပါဝင်မှုများ', 'Crushed rock dust, rich in carbon (graphite)'),
    temperature: t('−၁၇၃ °C မှ ၄၂၇ °C (နေရောင်အလိုက်)', '−173 °C to 427 °C depending on sunlight'),
    state: t('မှုန်ညက်နေသော အစိုင်အခဲ', 'Loose powdery solid'),
    body: t(
      'နှစ်သန်းပေါင်းများစွာ ဥက္ကာခဲသေးသေးလေးတွေ ကျရောက်ပြီး ကျောက်တွေကို ကြေမွစေခဲ့လို့ မျက်နှာပြင်တစ်ခုလုံး မြေမှုန်လွှာ ဖုံးနေပါတယ်။ လေနဲ့ ရေမရှိတာကြောင့် ခြေရာချရင် ထာဝရ ကျန်နေမှာပါ။\n\nဒီမြေမှုန်က ထူးခြားစွာ အနက်ရောင် ဖြစ်နေပါတယ်။ ကာဗွန် (ဂရပ်ဖိုက်) ကြွယ်ဝလို့ဖြစ်ပြီး ရှေးဟောင်းမာကျူရီမှာ ကာဗွန်အခွံ ရှိခဲ့ဖူးတယ်လို့ သိပ္ပံပညာရှင်တွေ ယူဆကြပါတယ်။ နေလေနဲ့ ဥက္ကာခဲတွေကလည်း မြေပြင်ကို တဖြည်းဖြည်း ပိုမှောင်လာအောင် လုပ်နေပါတယ်။',
      'Billions of years of tiny meteoroid impacts have ground the surface rock into a layer of dust covering the whole planet. With no wind or water, a footprint here would last forever.\n\nThis dust is unusually dark because it is rich in carbon (graphite) — scientists think ancient Mercury may once have had a carbon crust. The solar wind and meteoroids also keep darkening the surface over time.',
    ),
    color: '#8a7f72',
    radiusFrac: 1.0,
  },
  {
    id: 'crust',
    name: t('အပေါ်ယံလွှာ (Crust)', 'Crust'),
    depth: t('၀–~၃၅ km', '0 to ~35 km'),
    thickness: t('ပျမ်းမျှ ~၃၅ km', 'About 35 km on average'),
    composition: t('ဆာလဖာကြွယ်ဝပြီး သံနည်းသော ဆီလီကိတ်ကျောက်', 'Silicate rock rich in sulfur, poor in iron'),
    temperature: t('မျက်နှာပြင်မှ အောက်ခြေတွင် ~၄၀၀ °C ကျော်', 'Surface heat to over ~400 °C at its base'),
    state: t('အစိုင်အခဲ', 'Solid'),
    body: t(
      'မာကျူရီရဲ့ အပေါ်ယံလွှာဟာ ကမ္ဘာ့ကျောက်တွေနဲ့ မတူပါဘူး။ ဆာလဖာ အလွန်ကြွယ်ဝပြီး သံကတော့ အံ့ဩစရာကောင်းအောင် နည်းပါတယ်။ ဒါက မာကျူရီဟာ အောက်ဆီဂျင်နည်းတဲ့ ပတ်ဝန်းကျင်မှာ ဖြစ်ပေါ်လာခဲ့တယ်ဆိုတာ ပြသနေပါတယ်။\n\nဒီအလွှာမှာပဲ Caloris လို ဧရာမချိုင့်ဝှမ်းတွေ၊ မီးတောင်ချော်ရည်လွင်ပြင်တွေနဲ့ ဂြိုဟ်ကျုံ့လို့ ဖြစ်ပေါ်လာတဲ့ ကျောက်လှေကားတွေ ရှိနေပါတယ်။ ဝင်ရိုးစွန်းက ရေခဲတွေလည်း ဒီအလွှာရဲ့ မီးတောင်ပေါက်ခွက်တွေထဲမှာ ပုန်းနေပါတယ်။',
      'Mercury\'s crust is unlike Earth\'s rocks: very rich in sulfur and surprisingly poor in iron. That tells us Mercury formed in an environment with very little oxygen.\n\nThis layer holds the giant Caloris Basin, the ancient lava plains, and the great scarps raised as the planet shrank. The polar water ice also hides inside craters in this layer.',
    ),
    color: '#b08d5f',
    radiusFrac: 0.985,
  },
  {
    id: 'mantle',
    name: t('မန်တယ်လွှာ (Mantle)', 'Mantle'),
    depth: t('~၃၅–~၄၂၀ km', '~35 to ~420 km'),
    thickness: t('~၄၀၀ km ခန့်သာ (ကမ္ဘာထက် အများကြီး ပါး)', 'Only ~400 km (far thinner than Earth\'s)'),
    composition: t('ဆီလီကိတ်ကျောက်များ', 'Silicate rocks'),
    temperature: t('~၄၀၀ °C မှ ~၁,၅၀၀ °C ခန့်', '~400 °C to about 1,500 °C'),
    state: t('အစိုင်အခဲ (အပူချိန်မြင့်ပေမဲ့ မာကျော)', 'Solid (hot but rigid)'),
    body: t(
      'ကမ္ဘာမှာ မန်တယ်လွှာက ၂,၉၀၀ ကီလိုမီတာ ထူပေမဲ့ မာကျူရီမှာတော့ အပေါ်ယံလွှာနဲ့ ပေါင်းမှ ၄၂၀ ကီလိုမီတာခန့်သာ ရှိပါတယ်။ ကျန်တာအားလုံးက သံအူတိုင်ကြီးပါ။ ဒါကြောင့် မာကျူရီကို သံလုံးကြီးပေါ် ကျောက်အခွံပါးပါးလေး အုပ်ထားတာလို့ ပြောလို့ရပါတယ်။\n\nဒီလောက် ပါးတဲ့အတွက် အတွင်းအပူက မြန်မြန် ထွက်သွားပြီး မီးတောင်လှုပ်ရှားမှု စောစော ရပ်တန့်သွားခဲ့ပါတယ်။ အူတိုင်ကျုံ့တာကိုလည်း ဒီအလွှာကပဲ လိုက်ကျုံ့ရင်း မျက်နှာပြင်မှာ အရေးအကြောင်းတွေ ဖြစ်ပေါ်စေခဲ့တာပါ။',
      'Earth\'s mantle is 2,900 km thick, but on Mercury the crust and mantle together are only about 420 km. Everything below is iron core. Mercury is almost a ball of iron wearing a thin rocky shell.\n\nBecause the shell is so thin, internal heat escaped quickly and volcanism stopped early. This layer also had to crumple as the core shrank, wrinkling the surface into scarps.',
    ),
    color: '#c2692e',
    radiusFrac: 0.9,
  },
  {
    id: 'outer-core',
    name: t('အူတိုင်အပြင်လွှာ (Outer Core)', 'Outer Core'),
    depth: t('~၄၂၀–~၁,၃၄၀ km', '~420 to ~1,340 km'),
    thickness: t('~၉၀၀ km ခန့်', 'About 900 km'),
    composition: t('အရည်ပျော် သံ-နီကယ် သတ္တုစပ် (ဆာလဖာ/ဆီလီကွန် ပါ)', 'Liquid iron-nickel alloy with sulfur and silicon'),
    temperature: t('~၁,၅၀၀–၂,၀၀၀ °C ခန့်', 'About 1,500–2,000 °C'),
    state: t('အရည်', 'Liquid'),
    body: t(
      'ဒါက မာကျူရီရဲ့ အထူးခြားဆုံးအပိုင်းပါ။ သံအူတိုင်တစ်ခုလုံးရဲ့ အချင်းဝက်က ဂြိုဟ်အချင်းဝက်ရဲ့ ၈၅% ခန့် ရှိပြီး ထုထည်အားဖြင့် ဂြိုဟ်ရဲ့ ၆၀% ခန့်၊ ထုထည်အလေးချိန်အားဖြင့် ၇၀% ခန့် ရှိပါတယ်။ ဘယ်ဂြိုဟ်မှာမှ ဒီလောက် အချိုးကြီးတဲ့ အူတိုင် မရှိပါဘူး။\n\nအပြင်လွှာက အရည်ဖြစ်နေသေးပြီး လှုပ်ရှားနေတာကြောင့် သံလိုက်စက်ကွင်း ဖြစ်ပေါ်နေတာပါ။ ဆာလဖာနဲ့ ဆီလီကွန်လို ပေါ့တဲ့ပစ္စည်းတွေ ရောနေတာက အရည်ပျော်အမှတ်ကို လျှော့ချပေးပြီး အူတိုင်ကို အခုထိ အရည်အဖြစ် ထိန်းထားပေးပါတယ်။ မာကျူရီ ဘာကြောင့် ဒီလောက် သံများရသလဲဆိုတာ အခုထိ ပဟေဠိတစ်ခုပါ — ရှေးဟောင်း တိုက်မိမှုကြီးတစ်ခုက ကျောက်အခွံအများစုကို ခွာချခဲ့တာ ဖြစ်နိုင်ပါတယ်။',
      'This is Mercury\'s most remarkable feature. The whole iron core reaches about 85% of the planet\'s radius — roughly 60% of its volume and 70% of its mass. No other planet has a core anywhere near this large in proportion.\n\nThe outer part is still liquid and moving, which generates the magnetic field. Light elements such as sulfur and silicon mixed into the iron lower its melting point and keep it liquid today. Why Mercury has so much iron is still a puzzle — an ancient giant impact may have stripped away most of its rocky shell.',
    ),
    color: '#e08a2e',
    radiusFrac: 0.85,
  },
  {
    id: 'inner-core',
    name: t('အူတိုင်အတွင်းလွှာ (Inner Core)', 'Inner Core'),
    depth: t('~၁,၃၄၀ km မှ ဗဟိုအထိ', '~1,340 km to the centre'),
    thickness: t('အချင်းဝက် ~၁,၁၀၀ km ခန့်', 'Radius about 1,100 km'),
    composition: t('အစိုင်အခဲ သံ-နီကယ် သတ္တုစပ်', 'Solid iron-nickel alloy'),
    temperature: t('~၂,၀၀၀ °C ခန့်', 'About 2,000 °C'),
    state: t('အစိုင်အခဲ (ဖိအားကြောင့် မာကျော)', 'Solid (squeezed solid by pressure)'),
    body: t(
      'ဗဟိုမှာ ဖိအား အလွန်မြင့်တာကြောင့် အပူချိန် ၂,၀၀၀ °C ခန့် ရှိပေမဲ့ သံက အစိုင်အခဲအဖြစ် ရှိနေပါတယ်။ ဒီအတွင်းအူတိုင်က အရွယ်အားဖြင့် လတစ်စင်းလောက် ရှိပြီး အူတိုင်တစ်ခုလုံးရဲ့ ထက်ဝက်ခန့်အထိ ကြီးနိုင်တယ်လို့ MESSENGER ရဲ့ တိုင်းတာမှုတွေက ပြသခဲ့ပါတယ်။\n\nအတွင်းအူတိုင် တဖြည်းဖြည်း ကြီးလာတာနဲ့အမျှ အရည်အလွှာ ပါးလာပြီး တစ်နေ့မှာ သံလိုက်စက်ကွင်း ပျောက်ကွယ်သွားမှာပါ။ ဒါပေမဲ့ အဲဒါက နောက်ထပ် နှစ်သန်းပေါင်းများစွာ ကြာဦးမှာပါ။',
      'At the centre, pressure is so high that iron stays solid despite temperatures around 2,000 °C. This inner core is about the size of a moon, and MESSENGER measurements suggest it may fill roughly half the whole core.\n\nAs the inner core slowly grows, the liquid layer thins, and one day the magnetic field will fade away — but that is still billions of years in the future.',
    ),
    color: '#f5c542',
    radiusFrac: 0.45,
  },
];

// ------------------------------------------------------------------ hotspots

export const MERCURY_HOTSPOTS: { id: string; title: LocalizedText; body: LocalizedText }[] = [
  {
    id: 'temperature',
    title: t('အပူချိန် — နေ့ပူ ညအေး', 'Temperature — hot days, freezing nights'),
    body: t(
      'နေ့ခင်းမှာ ၄၂၇ °C အထိ ပူပြီး ညမှာ −၁၇၃ °C အထိ အေးပါတယ်။ စက်ရုပ်တစ်စင်းဟာ ဒီအပူချိန် အပြောင်းအလဲကြီးကို ခံနိုင်ရည်ရှိရပါမယ်။ အရိပ်ထဲမှာတော့ အပူချိန်က ရုတ်တရက် ထိုးဆင်းသွားတာကြောင့် အရိပ်နဲ့ နေရောင် နယ်နိမိတ်မှာတင် အပူချိန် ရာပေါင်းများစွာ ကွာခြားနိုင်ပါတယ်။',
      'Days reach 427 °C and nights fall to −173 °C. A robot here must survive that enormous swing. In shadow the temperature drops suddenly, so hundreds of degrees can separate sunlight from shade just metres apart.',
    ),
  },
  {
    id: 'regolith',
    title: t('မြေမှုန် — နူးညံ့ပြီး အနက်ရောင်', 'Regolith — soft, dark dust'),
    body: t(
      'မျက်နှာပြင်ကို ကာဗွန်ကြွယ်ဝတဲ့ မြေမှုန်လွှာ ဖုံးထားပါတယ်။ ဘီးနဲ့ ခြေထောက်တွေအတွက် နစ်ဝင်နိုင်တဲ့ အန္တရာယ် ရှိသလို ဖုန်မှုန်တွေက စက်ပစ္စည်းတွေထဲ ဝင်ပြီး ပျက်စီးစေနိုင်ပါတယ်။ ဒါပေမဲ့ ဒီမြေမှုန်အောက်မှာတော့ အပူချိန် ပိုတည်ငြိမ်တာကြောင့် မြေအောက်မှာ ပုန်းခိုတာက အပူဒဏ်ကနေ ကာကွယ်နည်းတစ်ခု ဖြစ်နိုင်ပါတယ်။',
      'Carbon-rich dust covers the surface. Wheels and feet could sink into it, and the fine grains could work into machinery and damage it. But temperatures are steadier underground, so sheltering beneath the dust could be a way to escape the heat.',
    ),
  },
  {
    id: 'polar-ice',
    title: t('ဝင်ရိုးစွန်းရေခဲ — အကောင်းဆုံး ဆင်းသက်ရာနေရာ?', 'Polar ice — the best landing spot?'),
    body: t(
      'ဝင်ရိုးစွန်းအနီးက ထာဝရအရိပ်ကျ မီးတောင်ပေါက်ခွက်တွေထဲမှာ ရေခဲ ရှိပါတယ်။ အနာဂတ် စက်ရုပ်အတွက် ဒီနေရာက အကောင်းဆုံး ဖြစ်နိုင်ပါတယ် — ရေကို သောက်ရေ၊ အောက်ဆီဂျင်နဲ့ လောင်စာအဖြစ် ပြောင်းလဲနိုင်ပြီး အပူချိန်ကလည်း တည်ငြိမ်စွာ အေးနေပါတယ်။ ဒါပေမဲ့ နေရောင်မရှိတာကြောင့် ဆိုလာစွမ်းအင် မရနိုင်ဘဲ နျူကလီးယားဘက်ထရီ လိုအပ်ပါလိမ့်မယ်။',
      'Water ice hides in permanently shadowed polar craters. For a future robot this could be the best spot: the ice could become drinking water, oxygen and fuel, and the temperature stays steadily cold. But with no sunlight there is no solar power, so a nuclear battery would be needed.',
    ),
  },
  {
    id: 'sun-size',
    title: t('ကောင်းကင်က နေကြီး', 'The huge Sun in the sky'),
    body: t(
      'မာကျူရီကနေ ကြည့်ရင် နေဟာ ကမ္ဘာကမြင်ရတာထက် သုံးဆနီးပါး ကြီးပြီး ၇ ဆနီးပါး ပိုတောက်ပပါတယ်။ ကောင်းကင်က အနက်ရောင် ဖြစ်နေပေမဲ့ မြေပြင်က ပြန်ဟပ်တဲ့ အလင်းကလည်း အလွန်ပြင်းထန်ပါတယ်။ စက်ရုပ်ရဲ့ ကင်မရာနဲ့ ဆိုလာပြားတွေဟာ ဒီပြင်းထန်တဲ့ အလင်းနဲ့ အပူကို ခံနိုင်ရပါမယ်။',
      'From Mercury the Sun looks nearly three times wider than from Earth and shines about seven times brighter. The sky is black, yet light bouncing off the ground is fierce. A robot\'s cameras and solar panels would have to withstand that intense light and heat.',
    ),
  },
  {
    id: 'landing-difficulty',
    title: t('ဆင်းသက်ရခက်ခဲမှု', 'Why landing is so hard'),
    body: t(
      'မာကျူရီပေါ် ဆင်းဖို့က အလွန်ခက်ပါတယ်။ လေထုမရှိတာကြောင့် လေထီးနဲ့ အရှိန်လျှော့လို့ မရဘဲ အင်ဂျင်နဲ့ပဲ ဘရိတ်အုပ်ရပါမယ်။ ပြီးတော့ မာကျူရီဟာ နေကို အရမ်းမြန်မြန် ပတ်နေတာကြောင့် ယာဉ်က အဲဒီအမြန်နှုန်းကို လိုက်မီအောင် လောင်စာ အများကြီး သုံးရပါတယ်။ ဒါကြောင့် အခုထိ ဘယ်ယာဉ်မှ မာကျူရီပေါ် မဆင်းဖူးသေးပါဘူး — MESSENGER ကတော့ ၂၀၁၅ မှာ တမင် တိုက်ချခဲ့တာပါ။ ဒီနေရာက စက်ရုပ်ကတော့ အနာဂတ်အတွက် စိတ်ကူးယဉ်ထားတာပါ။',
      'Landing on Mercury is extremely hard. With no atmosphere, parachutes are useless and engines must do all the braking. Mercury also races around the Sun so fast that a spacecraft needs huge amounts of fuel just to match its speed. That is why nothing has ever landed there — MESSENGER was deliberately crashed in 2015. The robot shown here is an imagined future lander.',
    ),
  },
];

// --------------------------------------------------------------------- moons

export const MERCURY_MOONS: { title: LocalizedText; body: LocalizedText }[] = [
  {
    title: t('လ လုံးဝ မရှိပါ', 'No moon at all'),
    body: t(
      'မာကျူရီမှာ သဘာဝလ တစ်ခုမှ မရှိပါဘူး။ ဂြိုဟ်ရှစ်လုံးထဲမှာ မာကျူရီနဲ့ သောကြာဂြိုဟ် (Venus) နှစ်လုံးပဲ လ မရှိတာပါ။ ဒါပေမဲ့ အခု ၂၀၂၆ ခုနှစ် ဒီဇင်ဘာလကစပြီး လူလုပ်ယာဉ် နှစ်စင်း — MPO နဲ့ Mio — က မာကျူရီကို ပတ်နေကြပါပြီ။ လအစား စက်ရုပ်လလေးတွေ ရလာတာပေါ့။',
      'Mercury has no natural moon. Of the eight planets, only Mercury and Venus have none. But since December 2026 two human-made spacecraft — MPO and Mio — have been orbiting Mercury, so it finally has little robot moons.',
    ),
  },
  {
    title: t('နေက အရမ်းနီးလို့', 'The Sun is too close'),
    body: t(
      'နေရဲ့ ဆွဲငင်အားက အရမ်းပြင်းတာကြောင့် မာကျူရီက လကို ကိုင်ထားနိုင်တဲ့ နယ်မြေ (Hill sphere) က အလွန်သေးပါတယ် — ကီလိုမီတာ ၁၈၀,၀၀၀ ခန့်သာ ရှိပါတယ်။ လတစ်စင်း ရှိခဲ့ရင်တောင် နေရဲ့ ဆွဲအားကြောင့် လမ်းကြောင်း မတည်ငြိမ်ဘဲ ခွာထွက်သွားတာ ဒါမှမဟုတ် ဂြိုဟ်ပေါ် ကျသွားတာ ဖြစ်နိုင်ပါတယ်။',
      'The Sun\'s gravity is so strong here that the region where Mercury can hold on to a moon (its Hill sphere) is tiny — only about 180,000 km across. Even if a moon had formed, the Sun\'s pull would likely have destabilised its orbit until it escaped or crashed.',
    ),
  },
  {
    title: t('ဖမ်းယူဖို့လည်း ခက်တယ်', 'Capturing one is hard too'),
    body: t(
      'အခြားဂြိုဟ်တွေက ဥက္ကာခဲကြီးတွေကို လ အဖြစ် ဖမ်းယူနိုင်ပေမဲ့ မာကျူရီအနီးမှာ အရာဝတ္ထုတွေက အလွန်မြန်မြန် ရွေ့နေတာကြောင့် ဖမ်းယူဖို့ အလွန်ခက်ပါတယ်။ ကမ္ဘာ့လလို တိုက်မိမှုကနေ ဖြစ်ပေါ်ဖို့ကလည်း မာကျူရီက သေးပြီး နေနဲ့နီးတာကြောင့် အခွင့်အလမ်း နည်းခဲ့ပါတယ်။',
      'Other planets can capture passing asteroids as moons, but objects near Mercury move so fast that capture is very difficult. Forming a moon from a giant impact, as Earth did, was also unlikely for a planet so small and so close to the Sun.',
    ),
  },
  {
    title: t('ရှိခဲ့ဖူးသလား မသိရသေး', 'Maybe it once had one — nobody knows'),
    body: t(
      'ရှေးဟောင်းကာလမှာ မာကျူရီမှာ လ ရှိခဲ့ပြီး နောက်ပိုင်း ဆုံးရှုံးသွားတာ ဖြစ်နိုင်တယ်လို့ အချို့က ယူဆကြပေမဲ့ သက်သေ မရှိသေးပါဘူး။ BepiColombo ရဲ့ တိုင်းတာမှုတွေက မာကျူရီရဲ့ အတိတ်ကို ပိုနားလည်လာစေမှာ ဖြစ်ပြီး ဒီမေးခွန်းအတွက်လည်း အဖြေတစ်စိတ်တစ်ပိုင်း ရလာနိုင်ပါတယ်။',
      'Some scientists wonder whether Mercury once had a moon and lost it, but there is no evidence yet. BepiColombo\'s measurements will reveal more about Mercury\'s past and may partly answer this question.',
    ),
  },
];

// ----------------------------------------------------------------- spacecraft

export interface MercuryCraft {
  id: MercuryCraftId;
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
  credit: LocalizedText;
  sources: { label: string; url: string }[];
}

export const MERCURY_CRAFT: MercuryCraft[] = [
  {
    id: 'mariner-10',
    name: t('Mariner 10', 'Mariner 10'),
    agency: t('NASA (အမေရိကန်)', 'NASA (United States)'),
    status: t('ခရီးစဉ်ပြီးဆုံး (၁၉၇၅) — နေကို ပတ်နေဆဲ', 'Mission ended 1975 — still orbiting the Sun'),
    orbitLabel: t('ပျံသန်းဖြတ်ကျော် (flyby) ၃ ကြိမ်', 'Three flybys, never orbited'),
    altitude: t('အနီးဆုံး ၃၂၇ km အထိ ဖြတ်ပျံ', 'Closest pass 327 km'),
    period: t('နေကို ၁၇၆ ရက်တစ်ပတ် (မာကျူရီနဲ့ ၂:၁ အချိုး)', '176 days around the Sun (2:1 with Mercury)'),
    overview: t(
      'Mariner 10 ဟာ မာကျူရီကို ပထမဆုံး ရောက်ရှိခဲ့တဲ့ အာကာသယာဉ်ပါ။ ၁၉၇၄–၇၅ ခုနှစ်မှာ သုံးကြိမ် ဖြတ်ပျံပြီး မျက်နှာပြင်ရဲ့ ၄၅% ခန့်ကို ဓာတ်ပုံရိုက်ခဲ့ပါတယ်။ အဲဒီမတိုင်ခင်က မာကျူရီမျက်နှာပြင် ဘယ်လိုပုံစံလဲဆိုတာ ဘယ်သူမှ မသိခဲ့ပါဘူး — ကမ္ဘာကနေ ကြည့်ရင် နေရောင်ကြောင့် အမြဲ မှုန်ဝါးနေလို့ပါ။\n\nဒီယာဉ်ဟာ ဂြိုဟ်တစ်လုံးရဲ့ ဆွဲငင်အားကို သုံးပြီး နောက်ဂြိုဟ်ဆီ သွားတဲ့ gravity assist နည်းလမ်းကို ပထမဆုံး သုံးခဲ့တဲ့ ယာဉ်လည်း ဖြစ်ပါတယ်။ သောကြာဂြိုဟ်ကို ဖြတ်ပျံပြီး လမ်းကြောင်း ကွေးကာ မာကျူရီဆီ ရောက်ခဲ့တာပါ။ ဒီနည်းလမ်းကို အီတလီ သိပ္ပံပညာရှင် Giuseppe "Bepi" Colombo က အကြံပြုခဲ့တာဖြစ်ပြီး နောက်ပိုင်း BepiColombo ယာဉ်ကို သူ့နာမည်နဲ့ မှည့်ခဲ့ပါတယ်။',
      'Mariner 10 was the first spacecraft to reach Mercury. In 1974–75 it flew past three times and photographed about 45% of the surface. Before that, nobody knew what Mercury looked like — from Earth it is always lost in the Sun\'s glare.\n\nIt was also the first spacecraft to use a gravity assist, swinging past Venus to bend its path towards Mercury. The idea came from Italian scientist Giuseppe "Bepi" Colombo, after whom the BepiColombo mission was later named.',
    ),
    history: t(
      '၁၉၇၃ ခုနှစ် နိုဝင်ဘာ ၃ ရက်မှာ Atlas-Centaur ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ၁၉၇၄ ဖေဖော်ဝါရီ ၅ ရက်မှာ သောကြာဂြိုဟ်ကို ဖြတ်ပျံပြီး သောကြာဂြိုဟ်ရဲ့ ဓာတ်ပုံ အနီးကပ်တွေကို ပထမဆုံး ရိုက်ခဲ့သလို လမ်းကြောင်းလည်း ပြောင်းခဲ့ပါတယ်။ ၁၉၇၄ မတ် ၂၉ ရက်မှာ မာကျူရီကို ပထမဆုံး ဖြတ်ပျံတော့ လလို မီးတောင်ပေါက်ခွက်တွေ ပြည့်နေတဲ့ မျက်နှာပြင်ကို မြင်တွေ့ခဲ့ရပါတယ်။\n\nယာဉ်ရဲ့ ပတ်လမ်းက မာကျူရီရဲ့ ပတ်လမ်းနဲ့ ၂:၁ အချိုး ကိုက်နေတာကြောင့် ၁၇၆ ရက်တိုင်း မာကျူရီနဲ့ ပြန်ဆုံပါတယ်။ ဒါကြောင့် ဒုတိယအကြိမ် (၁၉၇၄ စက်တင်ဘာ) နဲ့ တတိယအကြိမ် (၁၉၇၅ မတ်၊ မျက်နှာပြင်က ၃၂၇ km အထိ နီး) ဖြတ်ပျံနိုင်ခဲ့ပေမဲ့ ဂြိုဟ်ရဲ့ တစ်ဖက်တည်းကိုပဲ အလင်းရနေချိန်နဲ့ ကြုံနေတာကြောင့် ကျန်တစ်ဖက်ကို မမြင်ခဲ့ရပါဘူး။\n\n၁၉၇၅ မတ် ၂၄ ရက်မှာ လောင်စာ ကုန်သွားလို့ ယာဉ်ကို ပိတ်လိုက်ရပါတယ်။ Mariner 10 ဟာ အခုထိ နေကို ပတ်နေဆဲ ဖြစ်နိုင်ပြီး တစ်ခါတစ်ရံ မာကျူရီအနီး ဖြတ်သွားနေဆဲပါ။',
      'Mariner 10 launched on 3 November 1973 on an Atlas-Centaur rocket. On 5 February 1974 it flew past Venus, taking the first close-up photos of that planet while bending its trajectory. On 29 March 1974 it swept past Mercury and revealed a Moon-like surface covered in craters.\n\nIts orbit around the Sun was in a 2:1 ratio with Mercury\'s, so the two met again every 176 days. That allowed a second flyby in September 1974 and a third in March 1975, passing just 327 km above the surface — but the same sunlit face was always turned towards it, so the other side stayed unseen.\n\nOn 24 March 1975, out of fuel, the spacecraft was switched off. Mariner 10 is probably still orbiting the Sun today, passing near Mercury from time to time.',
    ),
    timeline: [
      {
        date: '1973-11-03',
        title: t('လွှတ်တင်ခြင်း', 'Launch'),
        body: t('Atlas-Centaur ဒုံးပျံဖြင့် Cape Canaveral မှ လွှတ်တင်ခဲ့သည်။', 'Launched from Cape Canaveral on an Atlas-Centaur rocket.'),
      },
      {
        date: '1974-02-05',
        title: t('သောကြာဂြိုဟ် ဖြတ်ပျံခြင်း', 'Venus flyby'),
        body: t('ပထမဆုံး gravity assist — သောကြာဂြိုဟ်ဆွဲအားဖြင့် လမ်းကြောင်းပြောင်းကာ မာကျူရီဆီ ဦးတည်ခဲ့သည်။', 'The first gravity assist — Venus bent its path towards Mercury.'),
      },
      {
        date: '1974-03-29',
        title: t('မာကျူရီ ပထမအကြိမ် ဖြတ်ပျံ', 'First Mercury flyby'),
        body: t('မျက်နှာပြင်မှ ၇၀၄ km အကွာမှ ဖြတ်ပျံကာ မီးတောင်ပေါက်ခွက်များ ပြည့်နေသော မျက်နှာပြင်ကို ပထမဆုံး မြင်တွေ့ခဲ့သည်။', 'Passed 704 km above the surface and saw its cratered face for the first time.'),
      },
      {
        date: '1974-09-21',
        title: t('ဒုတိယအကြိမ် ဖြတ်ပျံ', 'Second flyby'),
        body: t('တောင်ဝင်ရိုးစွန်းအထက်မှ ဖြတ်ပျံကာ ဝင်ရိုးစွန်းဒေသကို ဓာတ်ပုံရိုက်ခဲ့သည်။', 'Flew over the south pole and photographed the polar regions.'),
      },
      {
        date: '1975-03-16',
        title: t('တတိယအကြိမ် အနီးဆုံး ဖြတ်ပျံ', 'Third and closest flyby'),
        body: t('မျက်နှာပြင်မှ ၃၂၇ km သာ ကွာပြီး သံလိုက်စက်ကွင်းကို အတည်ပြုနိုင်ခဲ့သည်။', 'Passed just 327 km up and confirmed the magnetic field.'),
      },
      {
        date: '1975-03-24',
        title: t('ခရီးစဉ် ပြီးဆုံး', 'Mission ends'),
        body: t('လောင်စာ ကုန်သွားသဖြင့် ယာဉ်ကို ပိတ်လိုက်ရသည်။', 'Out of fuel, the spacecraft was switched off.'),
      },
      {
        date: '1975',
        title: t('ရလဒ်များ ထုတ်ပြန်', 'Results published'),
        body: t('မျက်နှာပြင် ၄၅% မြေပုံ၊ သံလိုက်စက်ကွင်း၊ ပါးလွှာသော exosphere တို့ကို တွေ့ရှိခဲ့ကြောင်း ကြေညာခဲ့သည်။', 'Announced maps of 45% of the surface, a magnetic field and a thin exosphere.'),
      },
    ],
    instruments: [
      {
        name: t('တီဗီကင်မရာများ', 'Television cameras'),
        body: t('ဓာတ်ပုံ ၂,၈၀၀ ကျော် ရိုက်ကာ မျက်နှာပြင် ၄၅% ကို မြေပုံဆွဲခဲ့သည်။', 'Took over 2,800 images, mapping 45% of the surface.'),
      },
      {
        name: t('Magnetometer (သံလိုက်တိုင်းကိရိယာ)', 'Magnetometers'),
        body: t('မာကျူရီတွင် ကိုယ်ပိုင်သံလိုက်စက်ကွင်း ရှိကြောင်း အံ့ဩဖွယ် တွေ့ရှိခဲ့သည်။', 'Made the surprise discovery that Mercury has its own magnetic field.'),
      },
      {
        name: t('အနီအောက်ရောင်ခြည် တိုင်းကိရိယာ', 'Infrared radiometer'),
        body: t('နေ့ဘက်နှင့် ညဘက် အပူချိန်များကို တိုင်းတာခဲ့သည်။', 'Measured daytime and night-time surface temperatures.'),
      },
      {
        name: t('ခရမ်းလွန်ရောင်ခြည် စပက်ထရိုမီတာ', 'Ultraviolet spectrometer'),
        body: t('ပါးလွှာသော exosphere တွင် ဟီလီယမ်နှင့် ဟိုက်ဒရိုဂျင် ရှိကြောင်း တွေ့ရှိခဲ့သည်။', 'Detected helium and hydrogen in the thin exosphere.'),
      },
      {
        name: t('Plasma နှင့် အမှုန်တိုင်းကိရိယာများ', 'Plasma and particle detectors'),
        body: t('နေလေနှင့် မာကျူရီ သံလိုက်စက်ကွင်းတို့၏ အပြန်အလှန် သက်ရောက်မှုကို တိုင်းတာခဲ့သည်။', 'Measured how the solar wind interacts with Mercury\'s magnetic field.'),
      },
    ],
    discoveries: [
      t('မာကျူရီမျက်နှာပြင်ဟာ လလိုပဲ မီးတောင်ပေါက်ခွက်တွေ ပြည့်နေပြီး Caloris ချိုင့်ဝှမ်းကြီးကို တွေ့ရှိခဲ့သည်။', 'Mercury\'s surface is cratered like the Moon, including the giant Caloris Basin.'),
      t('ကျောက်သားဂြိုဟ်ငယ်လေးမှာ သံလိုက်စက်ကွင်း ရှိနေတာကို အံ့ဩဖွယ် တွေ့ရှိခဲ့သည်။', 'The surprise discovery of a magnetic field around such a small rocky planet.'),
      t('လေထုအစား ပါးလွှာတဲ့ exosphere သာ ရှိတာကို တွေ့ရှိခဲ့သည်။', 'Only a thin exosphere instead of a real atmosphere.'),
      t('ဂြိုဟ်ကျုံ့လို့ ဖြစ်ပေါ်လာတဲ့ ကျောက်လှေကားကြီးတွေကို ပထမဆုံး မြင်တွေ့ခဲ့သည်။', 'First sight of the great scarps raised as the planet shrank.'),
      t('နေ့ည အပူချိန် ကွာခြားမှု အလွန်ကြီးမားတာကို တိုင်းတာနိုင်ခဲ့သည်။', 'Measured the enormous day-night temperature swing.'),
    ],
    facts: [
      t('ဂြိုဟ်နှစ်လုံးကို တစ်ခရီးတည်းမှာ သွားခဲ့တဲ့ ပထမဆုံး ယာဉ်ပါ — သောကြာနဲ့ မာကျူရီ။', 'The first spacecraft to visit two planets on one mission — Venus and Mercury.'),
      t('အပူဒဏ်ခံနိုင်ဖို့ နေကာအမိုး (sunshade) တပ်ထားပြီး အစိတ်အပိုင်းအချို့ကို အဖြူရောင် သုတ်ထားရပါတယ်။', 'It carried a sunshade and white paint to survive the fierce heat near the Sun.'),
      t('ယာဉ်ဟာ အခုထိ နေကို ပတ်နေဆဲ ဖြစ်နိုင်ပြီး ဘယ်တော့မှ ပြန်မလာတော့ပါဘူး။', 'It is probably still orbiting the Sun and will never come back.'),
    ],
    model: null,
    credit: t('အချက်အလက် — NASA / Wikipedia', 'Information — NASA / Wikipedia'),
    sources: [
      { label: 'Wikipedia — Mariner 10', url: 'https://en.wikipedia.org/wiki/Mariner_10' },
      { label: 'NASA — Mariner 10', url: 'https://science.nasa.gov/mission/mariner-10/' },
    ],
  },
  {
    id: 'messenger',
    name: t('MESSENGER', 'MESSENGER'),
    agency: t('NASA (အမေရိကန်)', 'NASA (United States)'),
    status: t('ခရီးစဉ်ပြီးဆုံး — ၂၀၁၅ ဧပြီ ၃၀ မှာ မာကျူရီပေါ် တိုက်ချခဲ့', 'Mission ended — crashed into Mercury 30 Apr 2015'),
    orbitLabel: t('မာကျူရီကို ပတ်ခဲ့တဲ့ ပထမဆုံးယာဉ်', 'First spacecraft to orbit Mercury'),
    altitude: t('အနီးဆုံး ~၂၀၀ km (နောက်ပိုင်း ပိုနိမ့်)', 'As low as ~200 km (lower later)'),
    period: t('၁၂ နာရီ (နောက်ပိုင်း ၈ နာရီ)', '12 hours (later 8 hours)'),
    overview: t(
      'MESSENGER ဟာ မာကျူရီကို ပတ်လမ်းထဲကနေ လေ့လာခဲ့တဲ့ ပထမဆုံးယာဉ်ပါ။ ၂၀၁၁ ကနေ ၂၀၁၅ အထိ လေးနှစ်ကျော် ပတ်ပြီး မျက်နှာပြင်တစ်ခုလုံးကို မြေပုံဆွဲ၊ ဝင်ရိုးစွန်းရေခဲကို အတည်ပြု၊ အူတိုင်အရွယ်ကို တိုင်းတာခဲ့ပါတယ်။ Mariner 10 မမြင်ခဲ့ရတဲ့ တစ်ဖက်ခြမ်းကိုလည်း ပထမဆုံး မြင်တွေ့ခဲ့ပါတယ်။\n\nနာမည်က "MErcury Surface, Space ENvironment, GEochemistry and Ranging" ရဲ့ အတိုကောက်ဖြစ်ပြီး ရောမနတ်ဘုရား မာကျူရီက နတ်ဘုရားတွေရဲ့ စေတမန် (messenger) ဖြစ်တာနဲ့လည်း ကိုက်ညီအောင် ရွေးထားတာပါ။',
      'MESSENGER was the first spacecraft to orbit Mercury. From 2011 to 2015 it circled the planet for over four years, mapping the entire surface, confirming polar water ice and measuring the size of the core. It also saw for the first time the hemisphere Mariner 10 never reached.\n\nIts name stands for "MErcury Surface, Space ENvironment, GEochemistry and Ranging" — fittingly, the Roman god Mercury was the messenger of the gods.',
    ),
    history: t(
      '၂၀၀၄ ဩဂုတ် ၃ ရက်မှာ Delta II ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ မာကျူရီဆီ တိုက်ရိုက်သွားဖို့ အမြန်နှုန်း အရမ်းများတာကြောင့် ကမ္ဘာတစ်ကြိမ်၊ သောကြာနှစ်ကြိမ်၊ မာကျူရီသုံးကြိမ် ဖြတ်ပျံပြီး ခြောက်နှစ်ခွဲကြာ ခရီးသွားခဲ့ရပါတယ်။ ဖြတ်ပျံတိုင်းမှာ မျက်နှာပြင်အသစ်တွေကို မြင်တွေ့ခဲ့ရပါတယ်။\n\n၂၀၁၁ မတ် ၁၈ ရက်မှာ အင်ဂျင်ကို ၁၅ မိနစ် မောင်းပြီး ပတ်လမ်းထဲ ဝင်ခဲ့ပါတယ်။ မူလက တစ်နှစ်သာ စီစဉ်ထားပေမဲ့ ယာဉ်က ကောင်းနေသေးတာကြောင့် နှစ်ကြိမ် သက်တမ်းတိုးပြီး နောက်ဆုံးမှာ မျက်နှာပြင်နဲ့ ကီလိုမီတာ အနည်းငယ်အထိ နိမ့်ဆင်းပျံသန်းကာ အနီးကပ် တိုင်းတာမှုတွေ လုပ်ခဲ့ပါတယ်။\n\n၂၀၁၅ ဧပြီ ၃၀ ရက်မှာ လောင်စာ ကုန်သွားပြီး ယာဉ်ဟာ တစ်စက္ကန့်ကို ၃.၉ ကီလိုမီတာနှုန်းနဲ့ မာကျူရီမျက်နှာပြင်ပေါ် တိုက်မိကာ အချင်း ၁၆ မီတာခန့် မီးတောင်ပေါက်ခွက်အသစ်တစ်ခု ဖြစ်ပေါ်စေခဲ့ပါတယ်။',
      'MESSENGER launched on 3 August 2004 on a Delta II rocket. Because Mercury moves so fast, it took a six-and-a-half-year journey with one Earth flyby, two Venus flybys and three Mercury flybys to slow down enough. Each flyby revealed new terrain.\n\nOn 18 March 2011 a 15-minute engine burn put it into orbit. The mission was planned for one year, but the healthy spacecraft won two extensions, ending with daring low passes just kilometres above the surface.\n\nOn 30 April 2015, out of fuel, it struck Mercury at 3.9 km per second, blasting a new crater about 16 metres wide.',
    ),
    timeline: [
      {
        date: '2004-08-03',
        title: t('လွှတ်တင်ခြင်း', 'Launch'),
        body: t('Delta II ဒုံးပျံဖြင့် လွှတ်တင်ခဲ့သည်။', 'Launched on a Delta II rocket.'),
      },
      {
        date: '2005-2007',
        title: t('ကမ္ဘာနှင့် သောကြာ ဖြတ်ပျံမှုများ', 'Earth and Venus flybys'),
        body: t('ကမ္ဘာတစ်ကြိမ်၊ သောကြာနှစ်ကြိမ် ဖြတ်ပျံကာ အရှိန်လျှော့ခဲ့သည်။', 'One Earth and two Venus flybys slowed it down.'),
      },
      {
        date: '2008-01-14',
        title: t('မာကျူရီ ပထမအကြိမ် ဖြတ်ပျံ', 'First Mercury flyby'),
        body: t('Mariner 10 မမြင်ခဲ့ရသော တစ်ဖက်ခြမ်းကို ပထမဆုံး မြင်တွေ့ခဲ့သည်။', 'Saw the hemisphere Mariner 10 never reached, for the first time.'),
      },
      {
        date: '2008-2009',
        title: t('ဒုတိယနှင့် တတိယ ဖြတ်ပျံမှု', 'Second and third flybys'),
        body: t('၂၀၀၈ အောက်တိုဘာနှင့် ၂၀၀၉ စက်တင်ဘာတွင် ထပ်မံ ဖြတ်ပျံခဲ့သည်။', 'Further flybys in October 2008 and September 2009.'),
      },
      {
        date: '2011-03-18',
        title: t('ပတ်လမ်းထဲ ဝင်ခြင်း', 'Orbit insertion'),
        body: t('မာကျူရီကို ပတ်သော ပထမဆုံး ယာဉ် ဖြစ်လာခဲ့သည်။', 'Became the first spacecraft ever to orbit Mercury.'),
      },
      {
        date: '2012-11-29',
        title: t('ဝင်ရိုးစွန်းရေခဲ အတည်ပြု', 'Polar ice confirmed'),
        body: t('အရိပ်ကျ မီးတောင်ပေါက်ခွက်များထဲတွင် ရေခဲ ရှိကြောင်း အတည်ပြုခဲ့သည်။', 'Confirmed water ice inside shadowed polar craters.'),
      },
      {
        date: '2015-04-30',
        title: t('မျက်နှာပြင်ပေါ် တိုက်ချခြင်း', 'Impact on Mercury'),
        body: t('လောင်စာကုန်၍ မျက်နှာပြင်ပေါ် တိုက်မိကာ ခရီးစဉ် ပြီးဆုံးခဲ့သည်။', 'Out of fuel, it crashed into the surface, ending the mission.'),
      },
    ],
    instruments: [
      {
        name: t('MDIS ကင်မရာစနစ်', 'MDIS camera system'),
        body: t('မျက်နှာပြင်တစ်ခုလုံးကို အရောင်စုံဖြင့် မြေပုံဆွဲခဲ့သည်။', 'Mapped the entire surface in colour.'),
      },
      {
        name: t('MLA လေဆာအမြင့်တိုင်းကိရိယာ', 'MLA laser altimeter'),
        body: t('မြေပြင်အမြင့်များကို တိုင်းတာကာ မြောက်ဘက်ခြမ်း မြေပုံ ရေးဆွဲခဲ့သည်။', 'Measured surface heights, mapping northern topography.'),
      },
      {
        name: t('GRNS (ဂမ်မာနှင့် နျူထရွန်တိုင်းကိရိယာ)', 'GRNS gamma-ray and neutron spectrometer'),
        body: t('မြေပြင်ဓာတုဖွဲ့စည်းမှုနှင့် ဝင်ရိုးစွန်းရေခဲကို ရှာဖွေခဲ့သည်။', 'Measured surface chemistry and found the polar ice.'),
      },
      {
        name: t('XRS (X-ray တိုင်းကိရိယာ)', 'XRS X-ray spectrometer'),
        body: t('နေရောင်ကြောင့် တောက်ပလာသော X-ray များမှ ဒြပ်စင်များကို ခွဲခြားခဲ့သည်။', 'Identified elements from X-rays fluoresced by sunlight.'),
      },
      {
        name: t('MAG သံလိုက်တိုင်းကိရိယာ', 'MAG magnetometer'),
        body: t('သံလိုက်စက်ကွင်း မြောက်ဘက်သို့ ရွေ့နေတာကို တွေ့ရှိခဲ့သည်။', 'Found the magnetic field shifted northwards.'),
      },
      {
        name: t('MASCS (ခရမ်းလွန်နှင့် အနီအောက်တိုင်းကိရိယာ)', 'MASCS spectrometer'),
        body: t('exosphere နှင့် မြေပြင်သတ္တုများကို လေ့လာခဲ့သည်။', 'Studied the exosphere and surface minerals.'),
      },
      {
        name: t('EPPS အမှုန်တိုင်းကိရိယာ', 'EPPS particle spectrometer'),
        body: t('သံလိုက်စက်ကွင်းထဲက စွမ်းအင်မြင့် အမှုန်များကို တိုင်းတာခဲ့သည်။', 'Measured energetic particles in the magnetosphere.'),
      },
    ],
    discoveries: [
      t('ဝင်ရိုးစွန်းက အရိပ်ကျ မီးတောင်ပေါက်ခွက်တွေထဲမှာ ရေခဲ အများအပြား ရှိကြောင်း အတည်ပြုခဲ့သည်။', 'Confirmed abundant water ice in shadowed polar craters.'),
      t('သံအူတိုင်ဟာ အချင်းဝက်ရဲ့ ၈၅% ခန့်အထိ ကြီးမားပြီး အပြင်လွှာ အရည်ဖြစ်နေတာကို တိုင်းတာခဲ့သည်။', 'Measured the iron core at ~85% of the radius, with a liquid outer layer.'),
      t('ရှေးဟောင်း မီးတောင်လှုပ်ရှားမှုက မျက်နှာပြင် ၂၇% ကို ချော်ရည်လွင်ပြင်အဖြစ် ဖုံးလွှမ်းခဲ့တာကို တွေ့ရှိခဲ့သည်။', 'Found ancient volcanism had flooded 27% of the surface with lava plains.'),
      t('မြေပြင်မှာ ဆာလဖာ၊ ပိုတက်စီယမ်လို အငွေ့ပျံလွယ်တဲ့ ပစ္စည်းတွေ အံ့ဩဖွယ် ကြွယ်ဝနေတာကို တွေ့ရှိခဲ့သည်။', 'Found the surface surprisingly rich in volatile elements like sulfur and potassium.'),
      t('hollows လို့ခေါ်တဲ့ တောက်ပတဲ့ တွင်းငယ်တွေကို ရှာဖွေတွေ့ရှိခဲ့သည်။', 'Discovered the bright shallow pits called hollows.'),
      t('ဂြိုဟ်ကျုံ့မှုက ထင်ထားတာထက် ပိုများကြောင်း ပြသခဲ့သည်။', 'Showed the planet has shrunk more than previously thought.'),
    ],
    facts: [
      t('အပူဒဏ်ကာကွယ်ဖို့ ကြွေထည်နေကာအမိုးကြီး တပ်ထားပြီး အမြဲ နေဘက်ကို လှည့်ထားရပါတယ်။', 'A ceramic sunshade always faced the Sun to protect the spacecraft from the heat.'),
      t('ခရီးသွားချိန် ၆ နှစ်ခွဲ ကြာပြီး ကီလိုမီတာ ၇.၉ ဘီလီယံ ခရီးနှင်ခဲ့ပါတယ်။', 'Its journey took 6.5 years and covered 7.9 billion km.'),
      t('တိုက်ချလိုက်တဲ့နေရာမှာ အချင်း ၁၆ မီတာခန့် မီးတောင်ပေါက်ခွက်အသစ် ကျန်ရစ်ခဲ့ပါတယ်။', 'Its crash left a new crater about 16 metres wide.'),
    ],
    model: '/models/messenger.glb',
    credit: t('3D မော်ဒယ် — NASA 3D Resources (public domain)', '3D model — NASA 3D Resources (public domain)'),
    sources: [
      { label: 'Wikipedia — MESSENGER', url: 'https://en.wikipedia.org/wiki/MESSENGER' },
      { label: 'NASA — MESSENGER', url: 'https://science.nasa.gov/mission/messenger/' },
    ],
  },
  {
    id: 'mpo',
    name: t('MPO (Mercury Planetary Orbiter)', 'MPO (Mercury Planetary Orbiter)'),
    agency: t('ESA (ဥရောပ) — BepiColombo ခရီးစဉ်', 'ESA (Europe) — BepiColombo mission'),
    status: t(
      'မာကျူရီပတ်လမ်းထဲမှာ ရှိနေ (၂၀၂၆ ဒီဇင်ဘာ) — သိပ္ပံလုပ်ငန်း ၂၀၂၇ ဧပြီတွင် စတင်မည်',
      'In Mercury orbit (Dec 2026) — science begins April 2027',
    ),
    orbitLabel: t('ဝင်ရိုးစွန်းပတ်လမ်း (သိပ္ပံပတ်လမ်းဆီ ဆင်းနေဆဲ)', 'Polar orbit (descending to science orbit)'),
    altitude: t('သိပ္ပံပတ်လမ်း ၄၈၀ × ၁,၅၀၀ km (၂၀၂၇ မတ်)', 'Science orbit 480 x 1,500 km (Mar 2027)'),
    period: t('သိပ္ပံပတ်လမ်းတွင် ၂.၃ နာရီ', '2.3 hours in science orbit'),
    overview: t(
      'MPO ဟာ ESA ရဲ့ မာကျူရီမြေပုံဆွဲ ယာဉ်ဖြစ်ပြီး BepiColombo ခရီးစဉ်ရဲ့ အဓိကအပိုင်းပါ။ ဂျပန် JAXA ရဲ့ Mio နဲ့အတူ ၂၀၂၆ နိုဝင်ဘာ ၂၁ ရက်မှာ မာကျူရီပတ်လမ်းထဲ ဝင်ခဲ့ပြီး ဒီဇင်ဘာ ၉ ရက်မှာ နှစ်စင်း ခွဲထွက်ကာ သီးခြား ပတ်နေကြပါပြီ။ ဒါဟာ ဂြိုဟ်တစ်လုံးကို ယာဉ်နှစ်စင်း တစ်ပြိုင်နက် ပတ်တဲ့ ပထမဆုံးအကြိမ်ပါ။\n\nMPO က မျက်နှာပြင်နဲ့ အတွင်းပိုင်းကို အသေးစိတ် လေ့လာမှာပါ — မြေပုံဆွဲခြင်း၊ ဓာတုဖွဲ့စည်းမှု တိုင်းတာခြင်း၊ အူတိုင်အရွယ် အတိအကျ ရှာခြင်းတွေ ပါဝင်ပါတယ်။ သိပ္ပံလုပ်ငန်းကို ၂၀၂၇ ဧပြီလမှာ စတင်ဖို့ စီစဉ်ထားပြီး အနည်းဆုံး ကမ္ဘာတစ်နှစ် (မာကျူရီ လေးနှစ်) ကြာမှာပါ။',
      'MPO is ESA\'s Mercury-mapping orbiter and the main spacecraft of the BepiColombo mission. Together with JAXA\'s Mio it entered Mercury orbit on 21 November 2026, and on 9 December the two separated to fly independently — the first time two spacecraft have orbited a planet at once.\n\nMPO will study the surface and interior in detail: mapping, measuring chemical composition, and pinning down the size of the core. Science is planned to begin in April 2027 and last at least one Earth year — four Mercury years.',
    ),
    history: t(
      'BepiColombo ကို ၂၀၁၈ အောက်တိုဘာ ၂၀ ရက်မှာ Ariane 5 ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ယာဉ်အစုအဝေးမှာ MPO၊ Mio၊ Mio ကို ကာကွယ်ပေးတဲ့ MOSIF နေကာအမိုးနဲ့ လျှပ်စစ်တွန်းအားသုံး Mercury Transfer Module (MTM) တို့ ပါဝင်ပါတယ်။ ကမ္ဘာတစ်ကြိမ်၊ သောကြာနှစ်ကြိမ်၊ မာကျူရီခြောက်ကြိမ် — စုစုပေါင်း ကိုးကြိမ် ဖြတ်ပျံပြီး အရှိန်လျှော့ခဲ့ရပါတယ်။\n\n၂၀၂၄ ခုနှစ်မှာ MTM ရဲ့ လျှပ်စစ်တွန်းအားစနစ်မှာ ချို့ယွင်းချက်ဖြစ်လို့ တွန်းအား လျော့နည်းသွားပြီး ရောက်ရှိချိန်က တစ်နှစ်ခန့် နောက်ကျသွားခဲ့ပါတယ်။ ၂၀၂၆ စက်တင်ဘာ ၃ ရက်မှာ MTM ကို ခွဲထုတ်လိုက်ပြီး MPO ရဲ့ ကိုယ်ပိုင်အင်ဂျင်တွေနဲ့ ဆက်သွားခဲ့ပါတယ်။ ၂၀၂၆ နိုဝင်ဘာ ၂၁ ရက် ၁၈:၂၄ UTC မှာ ပတ်လမ်းဝင်အင်ဂျင် စမောင်းခဲ့ပေမဲ့ ဆော့ဖ်ဝဲချို့ယွင်းချက်ကြောင့် စောစော ရပ်သွားပြီး စီစဉ်ထားတဲ့ ၅၈ နာရီပတ်လမ်းအစား ၇၅ နာရီပတ်လမ်းထဲ ရောက်သွားခဲ့ပါတယ်။ ဒါပေမဲ့ မာကျူရီက ဖမ်းထားနိုင်ခဲ့ပြီး ခရီးစဉ် ဆက်လက်လုပ်ဆောင်နိုင်ခဲ့ပါတယ်။\n\n၂၀၂၆ ဒီဇင်ဘာ ၉ ရက်မှာ MPO နဲ့ Mio ခွဲထွက်ခဲ့ပါတယ်။ ဒီဇင်ဘာ ၁၆ ရက်မှာ MOSIF နေကာအမိုးကို ခွဲထုတ်ဖို့ စီစဉ်ထားပေမဲ့ ဒီဇင်ဘာ ၁၈ ရက်မှာ ESA က အမိုးဟာ ကပ်နေဆဲဖြစ်ကြောင်း ကြေညာခဲ့ပါတယ် — ယာဉ်ကတော့ ဘေးကင်းနေပြီး ၂၀၂၇ ဇန်နဝါရီလယ်မှာ နောက်ထပ် သတင်းထုတ်ပြန်မယ်လို့ ဆိုပါတယ်။ MPO ဟာ ၂၀၂၇ မတ်လမှာ ၄၈၀ × ၁,၅၀၀ ကီလိုမီတာ သိပ္ပံပတ်လမ်းဆီ ဆင်းသက်ပြီး ဧပြီလမှာ သိပ္ပံလုပ်ငန်း စတင်ဖို့ စီစဉ်ထားပါတယ်။',
      'BepiColombo launched on 20 October 2018 on an Ariane 5 rocket. The stack combined MPO, Mio, the MOSIF sunshield protecting Mio, and the Mercury Transfer Module (MTM) with its electric propulsion. Nine gravity-assist flybys — one of Earth, two of Venus and six of Mercury — were needed to slow down.\n\nIn 2024 a fault reduced the MTM\'s electric thrust, delaying arrival by about a year. On 3 September 2026 the MTM was jettisoned and MPO continued on its own thrusters. Orbit insertion began at 18:24 UTC on 21 November 2026, but a software glitch stopped the burn early, leaving the spacecraft in a 75-hour orbit instead of the planned 58 hours. Mercury had still captured it, and the mission continued.\n\nMPO and Mio separated on 9 December 2026. The MOSIF sunshield was due to be ejected on 16 December, but on 18 December ESA announced it is still attached — the spacecraft is safe, with an update promised by mid-January 2027. MPO is due to descend to its 480 x 1,500 km science orbit in March 2027, with science starting in April 2027.',
    ),
    timeline: [
      {
        date: '2018-10-20',
        title: t('လွှတ်တင်ခြင်း', 'Launch'),
        body: t('Ariane 5 ဒုံးပျံဖြင့် ပြင်သစ်ဂီယာနာမှ လွှတ်တင်ခဲ့သည်။', 'Launched from French Guiana on an Ariane 5.'),
      },
      {
        date: '2020-04-10',
        title: t('ကမ္ဘာ ဖြတ်ပျံခြင်း', 'Earth flyby'),
        body: t('ကမ္ဘာကို ဖြတ်ပျံကာ ပထမဆုံး gravity assist လုပ်ခဲ့သည်။', 'First gravity assist, swinging past Earth.'),
      },
      {
        date: '2020-2021',
        title: t('သောကြာ ဖြတ်ပျံမှု နှစ်ကြိမ်', 'Two Venus flybys'),
        body: t('၂၀၂၀ အောက်တိုဘာနှင့် ၂၀၂၁ ဩဂုတ်တွင် သောကြာဂြိုဟ်ကို ဖြတ်ပျံခဲ့သည်။', 'Venus flybys in October 2020 and August 2021.'),
      },
      {
        date: '2021-2025',
        title: t('မာကျူရီ ဖြတ်ပျံမှု ခြောက်ကြိမ်', 'Six Mercury flybys'),
        body: t('၂၀၂၁ မှ ၂၀၂၅ အထိ ခြောက်ကြိမ် ဖြတ်ပျံရင်း ဓာတ်ပုံများလည်း ရိုက်ခဲ့သည်။', 'Six flybys from 2021 to 2025, returning images each time.'),
      },
      {
        date: '2024-04',
        title: t('တွန်းအားစနစ် ချို့ယွင်းမှု', 'Propulsion fault'),
        body: t('MTM လျှပ်စစ်တွန်းအား လျော့နည်းသွားပြီး ရောက်ရှိချိန် တစ်နှစ်ခန့် နောက်ကျခဲ့သည်။', 'Reduced electric thrust delayed arrival by about a year.'),
      },
      {
        date: '2026-09-03',
        title: t('MTM ခွဲထုတ်ခြင်း', 'Transfer module jettisoned'),
        body: t('Mercury Transfer Module ကို ခွဲထုတ်လိုက်ပြီး MPO အင်ဂျင်များဖြင့် ဆက်သွားခဲ့သည်။', 'The Mercury Transfer Module was released; MPO continued on its own thrusters.'),
      },
      {
        date: '2026-11-21',
        title: t('မာကျူရီပတ်လမ်းထဲ ဝင်ခြင်း', 'Mercury orbit insertion'),
        body: t('၁၈:၂၄ UTC တွင် စတင်ခဲ့ပြီး အင်ဂျင်စောရပ်သွားသော်လည်း ၇၅ နာရီပတ်လမ်းထဲ ဝင်ရောက်ခဲ့သည်။', 'Began 18:24 UTC; the burn stopped early but capture into a 75-hour orbit succeeded.'),
      },
      {
        date: '2026-12-09',
        title: t('Mio နှင့် ခွဲထွက်ခြင်း', 'Separation from Mio'),
        body: t('ယာဉ်နှစ်စင်း ခွဲထွက်ကာ သီးခြားစီ ပတ်နေကြပြီ ဖြစ်သည်။', 'The two orbiters separated to fly independently.'),
      },
      {
        date: '2026-12-18',
        title: t('MOSIF အမိုး ကပ်နေဆဲ', 'MOSIF sunshield still attached'),
        body: t('ESA က နေကာအမိုး မခွဲထွက်သေးကြောင်း၊ ယာဉ်ဘေးကင်းကြောင်း ကြေညာခဲ့သည်။', 'ESA announced the sunshield had not separated; the spacecraft is safe.'),
      },
      {
        date: '2027-04',
        title: t('သိပ္ပံလုပ်ငန်း စတင်မည် (စီစဉ်ထား)', 'Science phase begins (planned)'),
        body: t('၄၈၀ × ၁,၅၀၀ km ပတ်လမ်းမှ အနည်းဆုံး တစ်နှစ် လေ့လာမည်။', 'At least one year of science from the 480 x 1,500 km orbit.'),
      },
    ],
    instruments: [
      {
        name: t('BELA လေဆာအမြင့်တိုင်းကိရိယာ', 'BELA laser altimeter'),
        body: t('မျက်နှာပြင်အမြင့်များကို အတိအကျ တိုင်းတာမည်။', 'Will measure surface heights precisely.'),
      },
      {
        name: t('MERTIS အနီအောက်ရောင်ခြည် တိုင်းကိရိယာ', 'MERTIS thermal infrared spectrometer'),
        body: t('မြေပြင်သတ္တုဖွဲ့စည်းမှုနှင့် အပူချိန်ကို လေ့လာမည်။', 'Will study surface minerals and temperature.'),
      },
      {
        name: t('SIMBIO-SYS ကင်မရာစနစ်', 'SIMBIO-SYS camera suite'),
        body: t('အရောင်စုံ၊ 3D နှင့် အလွန်အသေးစိတ် ဓာတ်ပုံများ ရိုက်မည်။', 'Will take colour, stereo and high-resolution images.'),
      },
      {
        name: t('MIXS X-ray တိုင်းကိရိယာ', 'MIXS X-ray spectrometer'),
        body: t('မျက်နှာပြင်ဒြပ်စင်များကို မြေပုံဆွဲမည်။', 'Will map the elements on the surface.'),
      },
      {
        name: t('MGNS ဂမ်မာနှင့် နျူထရွန်တိုင်းကိရိယာ', 'MGNS gamma-ray and neutron spectrometer'),
        body: t('မြေအောက်ဒြပ်စင်များနှင့် ရေခဲကို ရှာဖွေမည်။', 'Will probe subsurface elements and ice.'),
      },
      {
        name: t('SERENA အမှုန်တိုင်းကိရိယာ', 'SERENA particle analyser'),
        body: t('exosphere နှင့် မျက်နှာပြင်မှ လွင့်ထွက်လာသော အမှုန်များကို တိုင်းတာမည်။', 'Will measure the exosphere and particles escaping the surface.'),
      },
      {
        name: t('PHEBUS ခရမ်းလွန်တိုင်းကိရိယာ', 'PHEBUS ultraviolet spectrometer'),
        body: t('exosphere ၏ ဓာတုဖွဲ့စည်းမှုကို လေ့လာမည်။', 'Will study the composition of the exosphere.'),
      },
      {
        name: t('SIXS နေရောင် X-ray တိုင်းကိရိယာ', 'SIXS solar X-ray monitor'),
        body: t('နေမှ X-ray များကို တိုင်းတာပြီး MIXS ကို ကူညီမည်။', 'Will monitor solar X-rays to support MIXS.'),
      },
      {
        name: t('ISA အရှိန်တိုင်းကိရိယာ', 'ISA accelerometer'),
        body: t('ဆွဲငင်အားကွင်းနှင့် အတွင်းပိုင်းဖွဲ့စည်းမှုကို တိုင်းတာမည်။', 'Will measure the gravity field and interior structure.'),
      },
      {
        name: t('MORE ရေဒီယိုသိပ္ပံ', 'MORE radio science'),
        body: t('ရေဒီယိုအချက်ပြမှုများဖြင့် အူတိုင်အရွယ်နှင့် ဂြိုဟ်လည်ပတ်ပုံကို တိုင်းတာမည်။', 'Will use radio signals to measure the core and rotation.'),
      },
      {
        name: t('MPO-MAG သံလိုက်တိုင်းကိရိယာ', 'MPO-MAG magnetometer'),
        body: t('သံလိုက်စက်ကွင်းကို အသေးစိတ် တိုင်းတာမည်။', 'Will map the magnetic field in detail.'),
      },
    ],
    discoveries: [
      t('သိပ္ပံလုပ်ငန်း မစတင်သေးပါ — ၂၀၂၇ ဧပြီတွင် စတင်ရန် စီစဉ်ထားသည်။', 'Science has not begun yet — it is planned to start in April 2027.'),
      t('ရှာဖွေမည့်အရာ — အူတိုင်အရွယ်နှင့် အတွင်းပိုင်းဖွဲ့စည်းမှု အတိအကျ။', 'To discover: the exact size of the core and the interior structure.'),
      t('ရှာဖွေမည့်အရာ — ဝင်ရိုးစွန်းရေခဲ၏ ပမာဏနှင့် ဖွဲ့စည်းမှု။', 'To discover: how much polar ice there is and what it contains.'),
      t('ရှာဖွေမည့်အရာ — မျက်နှာပြင် ဓာတုဖွဲ့စည်းမှုနှင့် မီးတောင်သမိုင်း။', 'To discover: surface chemistry and the history of volcanism.'),
      t('ရှာဖွေမည့်အရာ — မာကျူရီ ဘာကြောင့် သံဒီလောက်များရသလဲ ဆိုသည့် ပဟေဠိ၏ အဖြေ။', 'To discover: why Mercury has so much iron.'),
    ],
    facts: [
      t('BepiColombo နာမည်က gravity assist နည်းလမ်းကို အကြံပြုခဲ့တဲ့ အီတလီပညာရှင် Giuseppe "Bepi" Colombo ကို ဂုဏ်ပြုထားတာပါ။', 'BepiColombo honours Giuseppe "Bepi" Colombo, who proposed the gravity-assist route.'),
      t('ယာဉ်အစုအဝေးတစ်ခုလုံး အလေးချိန်က ၄,၁၀၀ ကီလိုဂရမ်ခန့် ရှိပြီး နေကာအမိုးတွေနဲ့ အပူဒဏ် ကာကွယ်ထားပါတယ်။', 'The whole stack weighed about 4,100 kg, wrapped in sunshields against the heat.'),
      t('ပတ်လမ်းဝင်အင်ဂျင် စောရပ်သွားပေမဲ့ ခရီးစဉ် ဆက်လုပ်နိုင်ခဲ့တာ အင်ဂျင်နီယာတွေရဲ့ အောင်မြင်မှုပါ။', 'Even though the insertion burn stopped early, engineers kept the mission on track.'),
    ],
    model: null,
    credit: t('အချက်အလက် — ESA / Wikipedia (3D မော်ဒယ် မကြာမီ)', 'Information — ESA / Wikipedia (3D model coming soon)'),
    sources: [
      { label: 'Wikipedia — BepiColombo', url: 'https://en.wikipedia.org/wiki/BepiColombo' },
      { label: 'Wikipedia — Mercury Planetary Orbiter', url: 'https://en.wikipedia.org/wiki/Mercury_Planetary_Orbiter' },
      { label: 'ESA — BepiColombo', url: 'https://www.esa.int/Science_Exploration/Space_Science/BepiColombo' },
    ],
  },
  {
    id: 'mio',
    name: t('Mio (Mercury Magnetospheric Orbiter)', 'Mio (Mercury Magnetospheric Orbiter)'),
    agency: t('JAXA (ဂျပန်) — BepiColombo ခရီးစဉ်', 'JAXA (Japan) — BepiColombo mission'),
    status: t(
      'မာကျူရီပတ်လမ်းထဲမှာ ရှိနေ (၂၀၂၆ ဒီဇင်ဘာ) — သိပ္ပံလုပ်ငန်း ၂၀၂၇ ဧပြီတွင် စတင်မည်',
      'In Mercury orbit (Dec 2026) — science begins April 2027',
    ),
    orbitLabel: t('ဘဲဥပုံ ဝင်ရိုးစွန်းပတ်လမ်း', 'Elliptical polar orbit'),
    altitude: t('၅၉၀ × ၁၁,၆၄၀ km', '590 x 11,640 km'),
    period: t('၉.၃ နာရီ', '9.3 hours'),
    overview: t(
      'Mio ဟာ ဂျပန် JAXA ရဲ့ ယာဉ်ဖြစ်ပြီး မာကျူရီရဲ့ သံလိုက်စက်ကွင်းနဲ့ ပတ်ဝန်းကျင် အာကာသကို လေ့လာဖို့ ဒီဇိုင်းဆွဲထားပါတယ်။ "Mio" ဆိုတာ ဂျပန်လို ရေကြောင်းလမ်းကြောင်း (waterway) လို့ အဓိပ္ပာယ်ရပြီး ခရီးသွားတွေ လမ်းမပျောက်အောင် ကူညီပေးတဲ့ အမှတ်အသားလို့ တင်စားထားတာပါ။\n\nMPO က မြေပြင်ကို ကြည့်နေချိန်မှာ Mio က ဂြိုဟ်ပတ်ဝန်းကျင်က သံလိုက်စက်ကွင်းနဲ့ အမှုန်တွေကို တိုင်းတာမှာပါ။ ယာဉ်နှစ်စင်း တစ်ပြိုင်နက် တိုင်းတာနိုင်တာကြောင့် နေလေက မာကျူရီကို ဘယ်လို သက်ရောက်သလဲဆိုတာ ပထမဆုံး အပြည့်အဝ နားလည်လာမှာ ဖြစ်ပါတယ်။',
      'Mio is JAXA\'s spacecraft, built to study Mercury\'s magnetic field and the space around the planet. "Mio" is Japanese for a waterway — a guiding channel that helps travellers find their way.\n\nWhile MPO looks at the surface, Mio will measure the magnetic field and particles around the planet. With two spacecraft measuring at once, we will finally understand how the solar wind affects Mercury.',
    ),
    history: t(
      'Mio ဟာ BepiColombo အစုအဝေးရဲ့ ထိပ်ဆုံးမှာ MOSIF နေကာအမိုးအောက် ကာကွယ်ခံပြီး ရှစ်နှစ်ကြာ ခရီးသွားခဲ့ပါတယ်။ ကိုယ့်ဝင်ရိုးပေါ် လည်နေတာမဟုတ်ဘဲ MPO နဲ့ တွဲထားတာကြောင့် နေရောင်က တစ်ဖက်တည်းကို အမြဲထိနေမှာမို့ အမိုးက ကာကွယ်ပေးခဲ့တာပါ။ ကိုးကြိမ် ဖြတ်ပျံမှုနဲ့ ၂၀၂၄ တွန်းအားချို့ယွင်းမှုကြောင့် နောက်ကျမှုတွေကိုလည်း အတူတူ ကြုံခဲ့ရပါတယ်။\n\n၂၀၂၆ နိုဝင်ဘာ ၂၁ ရက်မှာ MPO နဲ့အတူ မာကျူရီပတ်လမ်းထဲ ဝင်ခဲ့ပြီး ဒီဇင်ဘာ ၉ ရက် ၂၂:၄၇ UTC မှာ စပရင်တစ်ခုနဲ့ တွန်းထုတ်ကာ ခွဲထွက်ခဲ့ပါတယ်။ ခွဲထွက်ပြီးတာနဲ့ Mio ဟာ ပထမဆုံးအကြိမ် ကိုယ့်ဆိုလာပြားတွေနဲ့ လျှပ်စစ် ထုတ်လုပ်နိုင်ခဲ့ပြီး လည်ပတ်တည်ငြိမ်မှု (spin-stabilised) စတင်ကာ တစ်ပတ်ကို ၄ စက္ကန့်နှုန်း လည်နေပါတယ်။\n\nMio ရဲ့ ပတ်လမ်းက ၅၉၀ × ၁၁,၆၄၀ ကီလိုမီတာ ဘဲဥပုံဖြစ်ပြီး ၉.၃ နာရီ တစ်ပတ် ကြာပါတယ်။ သိပ္ပံလုပ်ငန်းကို ၂၀၂၇ ဧပြီမှာ MPO နဲ့အတူ စတင်ဖို့ စီစဉ်ထားပါတယ်။',
      'Mio rode at the top of the BepiColombo stack for eight years, sheltered inside the MOSIF sunshield. Because it was fixed to MPO and could not spin, sunlight would have baked one side, so the shield protected it. It shared all nine flybys and the 2024 propulsion delay.\n\nIt entered Mercury orbit with MPO on 21 November 2026, then separated on 9 December at 22:47 UTC, pushed away by a spring. For the first time Mio generated its own power from the solar cells covering its sides and began spinning for stability, once every 4 seconds.\n\nMio\'s orbit is an ellipse of 590 x 11,640 km with a period of 9.3 hours. Science is planned to begin alongside MPO in April 2027.',
    ),
    timeline: [
      {
        date: '2018-10-20',
        title: t('လွှတ်တင်ခြင်း', 'Launch'),
        body: t('BepiColombo အစုအဝေးနှင့်အတူ Ariane 5 ဖြင့် လွှတ်တင်ခဲ့သည်။', 'Launched with the BepiColombo stack on an Ariane 5.'),
      },
      {
        date: '2020-2021',
        title: t('ကမ္ဘာနှင့် သောကြာ ဖြတ်ပျံမှုများ', 'Earth and Venus flybys'),
        body: t('MOSIF အမိုးအောက်မှ ကမ္ဘာတစ်ကြိမ်၊ သောကြာနှစ်ကြိမ် ဖြတ်ပျံခဲ့သည်။', 'One Earth and two Venus flybys, sheltered in the MOSIF shield.'),
      },
      {
        date: '2021-2025',
        title: t('မာကျူရီ ဖြတ်ပျံမှု ခြောက်ကြိမ်', 'Six Mercury flybys'),
        body: t('ပတ်လမ်းမဝင်မီ မာကျူရီကို ခြောက်ကြိမ် ဖြတ်ပျံခဲ့သည်။', 'Six Mercury flybys before orbit insertion.'),
      },
      {
        date: '2026-09-03',
        title: t('MTM ခွဲထုတ်ခြင်း', 'Transfer module jettisoned'),
        body: t('Mercury Transfer Module ခွဲထွက်သွားပြီး MPO+Mio ဆက်သွားခဲ့သည်။', 'The transfer module departed; MPO and Mio continued together.'),
      },
      {
        date: '2026-11-21',
        title: t('မာကျူရီပတ်လမ်းထဲ ဝင်ခြင်း', 'Mercury orbit insertion'),
        body: t('MPO နှင့်အတူ ၁၈:၂၄ UTC တွင် စတင်ကာ ပတ်လမ်းထဲ ဝင်ခဲ့သည်။', 'Entered orbit with MPO, insertion beginning 18:24 UTC.'),
      },
      {
        date: '2026-12-09',
        title: t('MPO မှ ခွဲထွက်ခြင်း', 'Separation from MPO'),
        body: t('၂၂:၄၇ UTC တွင် စပရင်ဖြင့် တွန်းထုတ်ကာ ကိုယ်ပိုင်ဆိုလာစွမ်းအင် စတင်ရရှိခဲ့သည်။', 'Pushed away by a spring at 22:47 UTC and began generating its own solar power.'),
      },
      {
        date: '2026-12-10',
        title: t('ခွဲထွက်မှု အတည်ပြု', 'Separation confirmed'),
        body: t('ဂျပန် Usuda စခန်းမှ Mio ၏ အချက်ပြမှုကို လက်ခံရရှိခဲ့သည်။', 'JAXA received Mio\'s signal at its Usuda station.'),
      },
      {
        date: '2027-04',
        title: t('သိပ္ပံလုပ်ငန်း စတင်မည် (စီစဉ်ထား)', 'Science phase begins (planned)'),
        body: t('သံလိုက်စက်ကွင်းနှင့် ပတ်ဝန်းကျင်အာကာသကို အနည်းဆုံး တစ်နှစ် လေ့လာမည်။', 'At least one year studying the magnetic field and space environment.'),
      },
    ],
    instruments: [
      {
        name: t('MPPE အမှုန်တိုင်းကိရိယာအစု', 'MPPE plasma particle experiment'),
        body: t('ပတ်ဝန်းကျင်က အိုင်းယွန်းနှင့် အီလက်ထရွန်များကို တိုင်းတာမည်။', 'Will measure ions and electrons around Mercury.'),
      },
      {
        name: t('MGF သံလိုက်တိုင်းကိရိယာ', 'MGF magnetometer'),
        body: t('သံလိုက်စက်ကွင်းကို တိုင်းတာမည် — ကြိုးရှည်ထိပ်တွင် တပ်ထားသည်။', 'Will measure the magnetic field, mounted on a long boom.'),
      },
      {
        name: t('PWI လှိုင်းတိုင်းကိရိယာ', 'PWI plasma wave instrument'),
        body: t('ပလာစမာလှိုင်းနှင့် ရေဒီယိုလှိုင်းများကို နားထောင်မည်။', 'Will listen to plasma and radio waves.'),
      },
      {
        name: t('MSASI ဆိုဒီယမ်ကင်မရာ', 'MSASI sodium imager'),
        body: t('ဆိုဒီယမ်အမြီးကြီးကို ဓာတ်ပုံရိုက်ကာ လေ့လာမည်။', 'Will image the great sodium tail.'),
      },
      {
        name: t('MDM ဖုန်မှုန်တိုင်းကိရိယာ', 'MDM dust monitor'),
        body: t('မာကျူရီပတ်ဝန်းကျင်က ဖုန်မှုန်များကို တိုင်းတာမည်။', 'Will measure dust around Mercury.'),
      },
    ],
    discoveries: [
      t('သိပ္ပံလုပ်ငန်း မစတင်သေးပါ — ၂၀၂၇ ဧပြီတွင် စတင်ရန် စီစဉ်ထားသည်။', 'Science has not begun yet — it is planned to start in April 2027.'),
      t('ရှာဖွေမည့်အရာ — သံလိုက်စက်ကွင်း ဘယ်လိုဖြစ်ပေါ်ပြီး ဘယ်လိုပြောင်းလဲနေသလဲ။', 'To discover: how the magnetic field is generated and how it changes.'),
      t('ရှာဖွေမည့်အရာ — နေလေက မျက်နှာပြင်ကို ဘယ်လို တိုက်စားနေသလဲ။', 'To discover: how the solar wind erodes the surface.'),
      t('ရှာဖွေမည့်အရာ — ဆိုဒီယမ်အမြီး ဘယ်လိုဖြစ်ပေါ်သလဲ။', 'To discover: how the sodium tail forms and behaves.'),
      t('ရှာဖွေမည့်အရာ — MPO နှင့်အတူ တိုင်းတာပြီး သံလိုက်မုန်တိုင်းငယ်များ၏ သဘောသဘာဝ။', 'To discover: the nature of magnetic tornadoes, measured together with MPO.'),
    ],
    facts: [
      t('"Mio" ဆိုတာ ဂျပန်လို ရေကြောင်းလမ်းကြောင်းလို့ အဓိပ္ပာယ်ရပါတယ်။', '"Mio" means a waterway or channel in Japanese.'),
      t('ယာဉ်က တစ်ပတ်ကို ၄ စက္ကန့်နှုန်း လည်နေပြီး အပူကို မျှတအောင် ဖြန့်ပေးပါတယ်။', 'It spins once every 4 seconds, spreading the heat evenly.'),
      t('ရှစ်နှစ်လုံး နေကာအမိုးအောက်မှာ ပုန်းနေခဲ့ရပြီး ၂၀၂၆ ဒီဇင်ဘာမှ ကိုယ့်ဆိုလာပြားနဲ့ လျှပ်စစ် စထုတ်နိုင်ခဲ့တာပါ။', 'After eight years inside a sunshield, it only began making its own power in December 2026.'),
    ],
    model: null,
    credit: t('အချက်အလက် — JAXA / ESA / Wikipedia', 'Information — JAXA / ESA / Wikipedia'),
    sources: [
      { label: 'Wikipedia — Mio (spacecraft)', url: 'https://en.wikipedia.org/wiki/Mio_(spacecraft)' },
      { label: 'Wikipedia — BepiColombo', url: 'https://en.wikipedia.org/wiki/BepiColombo' },
      { label: 'ESA — BepiColombo', url: 'https://www.esa.int/Science_Exploration/Space_Science/BepiColombo' },
    ],
  },
];

export const MERCURY_CRAFT_BY_ID: Record<MercuryCraftId, MercuryCraft> = {
  'mariner-10': MERCURY_CRAFT[0],
  messenger: MERCURY_CRAFT[1],
  mpo: MERCURY_CRAFT[2],
  mio: MERCURY_CRAFT[3],
};

// ------------------------------------------------------------------- sources

export const MERCURY_SOURCES: { label: string; url: string }[] = [
  { label: 'Wikipedia — Mercury (planet)', url: 'https://en.wikipedia.org/wiki/Mercury_(planet)' },
  { label: 'NASA — Mercury', url: 'https://science.nasa.gov/mercury/' },
  { label: 'Wikipedia — Mariner 10', url: 'https://en.wikipedia.org/wiki/Mariner_10' },
  { label: 'Wikipedia — MESSENGER', url: 'https://en.wikipedia.org/wiki/MESSENGER' },
  { label: 'Wikipedia — BepiColombo', url: 'https://en.wikipedia.org/wiki/BepiColombo' },
  { label: 'ESA — BepiColombo', url: 'https://www.esa.int/Science_Exploration/Space_Science/BepiColombo' },
  { label: 'NASA 3D Resources', url: 'https://science.nasa.gov/3d-resources/' },
];
