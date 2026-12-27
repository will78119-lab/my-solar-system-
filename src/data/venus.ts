// Venus Explorer (v2.0) — bilingual content for William's solar-system site.
// Facts sourced from Wikipedia / NASA / ESA / JAXA (see VENUS_SOURCES).
// Akatsuki status verified December 2026: contact lost late April 2024,
// JAXA formally ended the mission 18 September 2025; the silent spacecraft
// is thought to still be in orbit around Venus. There is currently no
// working spacecraft at Venus.

export type VenusView = 'info' | 'layers' | 'orbit' | 'surface' | 'spacecraft' | 'moons';
export type VenusCraftId =
  | 'venera'
  | 'magellan'
  | 'venus-express'
  | 'akatsuki'
  | 'pioneer-venus'
  | 'mariner-2';
export type VenusLayerId = 'clouds' | 'crust' | 'mantle' | 'outer-core' | 'inner-core';

export interface LocalizedText {
  my: string;
  en: string;
}

const t = (my: string, en: string): LocalizedText => ({ my, en });

// ---------------------------------------------------------------- hub cards

export const VENUS_HUB: { view: VenusView; title: LocalizedText; hint: LocalizedText }[] = [
  {
    view: 'info',
    title: t('သောကြာဂြိုဟ် အချက်အလက်', 'Venus Facts'),
    hint: t(
      'ကမ္ဘာ့အမွှာဂြိုဟ်ရဲ့ ၄၆၅ °C အပူ၊ နောက်ပြန်လည်ပတ်ပုံနဲ့ လျှို့ဝှက်ချက်များ',
      "Earth's twin: 465 °C heat, backwards spin and other secrets",
    ),
  },
  {
    view: 'layers',
    title: t('မြေလွှာများ', 'Interior Layers'),
    hint: t(
      'ဆာလဖျူရစ်အက်ဆစ် တိမ်တွေကနေ သံအူတိုင်အထိ ခွဲခြမ်းကြည့်ပါ',
      'Slice Venus open, from acid clouds to its iron core',
    ),
  },
  {
    view: 'orbit',
    title: t('သောကြာဂြိုဟ် ပတ်လမ်း', 'Venus Orbit'),
    hint: t(
      'Akatsuki၊ Magellan နဲ့ Venus Express တို့ ဘယ်လို ပတ်ခဲ့ကြသလဲ',
      'How Akatsuki, Magellan and Venus Express circled Venus',
    ),
  },
  {
    view: 'surface',
    title: t('မျက်နှာပြင်ဆင်း စက်ရုပ်', 'Surface Lander'),
    hint: t(
      'တိမ်တွေကို ဖြတ်ဆင်းပြီး လိမ္မော်ရောင် ကျောက်ပြားမြေပြင်ပေါ် Venera စက်ရုပ်',
      'Down through the clouds to the orange cracked plains and a Venera lander',
    ),
  },
  {
    view: 'spacecraft',
    title: t('အာကာသယာဉ်သမိုင်း', 'Spacecraft History'),
    hint: t(
      'Mariner 2 ကနေ Akatsuki အထိ သောကြာဂြိုဟ်ခရီးစဉ်များ',
      'Missions to Venus, from Mariner 2 to Akatsuki',
    ),
  },
  {
    view: 'moons',
    title: t('လများ (မရှိ)', 'Moons (None)'),
    hint: t(
      'သောကြာဂြိုဟ်မှာ လ ဘာကြောင့် တစ်ခုမှ မရှိတာလဲ',
      'Why Venus has no moon at all',
    ),
  },
];

// ------------------------------------------------------------- info sections

export const VENUS_INFO: { id: string; title: LocalizedText; body: LocalizedText }[] = [
  {
    id: 'overview',
    title: t('ကမ္ဘာ့အမွှာ၊ ဒါပေမဲ့ ငရဲလို ပူပြင်း', "Earth's twin, but a furnace"),
    body: t(
      'သောကြာဂြိုဟ်ဟာ အရွယ်အစား၊ ထုထည်နဲ့ ဖွဲ့စည်းပုံမှာ ကမ္ဘာနဲ့ အတူဆုံးဂြိုဟ်ဖြစ်လို့ "ကမ္ဘာ့အမွှာဂြိုဟ်" လို့ ခေါ်ကြပါတယ်။ အချင်း ၁၂,၁၀၄ ကီလိုမီတာ ရှိပြီး ကမ္ဘာရဲ့ ၉၅% ခန့် ကြီးပါတယ်။ ဒါပေမဲ့ အခြေအနေကတော့ လုံးဝ ကွာခြားပါတယ် — မျက်နှာပြင် အပူချိန်က ၄၆၅ °C ခန့် အမြဲရှိနေပြီး ခဲ (lead) ကိုတောင် အရည်ပျော်စေနိုင်ပါတယ်။ နေနဲ့ ပိုနီးတဲ့ မာကျူရီထက်တောင် ပိုပူတာကြောင့် နေအဖွဲ့အစည်းမှာ အပူဆုံးဂြိုဟ် ဖြစ်ပါတယ်။\n\nကောင်းကင်မှာ နေနဲ့ လပြီးရင် အတောက်ပဆုံး အရာဝတ္ထုဖြစ်ပြီး မနက်ခင်း ဒါမှမဟုတ် ညနေခင်းမှာ "မိုးသောက်ကြယ်"၊ "ညနေကြယ်" အဖြစ် မြင်ရပါတယ်။ ဒီလောက် တောက်ပရတာက ဆာလဖျူရစ်အက်ဆစ် တိမ်ထူထပ်ကြီးက နေရောင်ကို ပြန်ဟပ်ပေးလို့ပါ။ အဲဒီတိမ်တွေအောက်မှာ ဘာရှိလဲဆိုတာ လူသားတွေဟာ ရေဒါနဲ့ ဆင်းသက်ယာဉ်တွေနဲ့သာ သိလာခဲ့ရတာပါ။',
      'Venus is the planet most similar to Earth in size, mass and composition, so it is often called Earth\'s twin. It is 12,104 km across, about 95% of Earth\'s diameter. But conditions could hardly be more different: the surface stays at about 465 °C, hot enough to melt lead. That makes Venus the hottest planet in the Solar System — hotter even than Mercury, which is closer to the Sun.\n\nIt is the brightest object in our sky after the Sun and Moon, shining as the "morning star" or "evening star". The glare comes from a thick deck of sulfuric-acid clouds reflecting sunlight. What lies beneath those clouds was only revealed by radar and by landers that survived there briefly.',
    ),
  },
  {
    id: 'greenhouse',
    title: t('ဖန်လုံအိမ်အကျိုးသက်ရောက်မှု အလွန်အမင်း', 'A runaway greenhouse'),
    body: t(
      'သောကြာဂြိုဟ် ဒီလောက် ပူရတဲ့ အကြောင်းရင်းက လေထုပါ။ လေထုရဲ့ ၉၆.၅% က ကာဗွန်ဒိုင်အောက်ဆိုဒ် ဖြစ်ပြီး အလွန်ထူထပ်တာကြောင့် မျက်နှာပြင် ဖိအားက ကမ္ဘာထက် ၉၂ ဆ ရှိပါတယ် — သမုဒ္ဒရာ မီတာ ၉၀၀ အနက်က ရေဖိအားနဲ့ တူပါတယ်။ နေရောင်က တိမ်တွေကို ဖြတ်ပြီး မြေပြင်ကို အပူပေးပေမဲ့ အပူက ပြန်ထွက်မရဘဲ ပိတ်မိနေတာကြောင့် ဖန်လုံအိမ်အကျိုးသက်ရောက်မှုက ထိန်းမနိုင်သိမ်းမရ ဖြစ်သွားခဲ့ပါတယ်။\n\nရှေးဟောင်းကာလမှာ သောကြာဂြိုဟ်မှာ သမုဒ္ဒရာတွေ ရှိခဲ့ဖူးနိုင်ပါတယ်။ နေက တဖြည်းဖြည်း ပိုပူလာတာနဲ့အမျှ ရေတွေ အငွေ့ပျံပြီး ရေငွေ့က ဖန်လုံအိမ်အကျိုးကို ပိုအားကောင်းစေခဲ့ပါတယ်။ နောက်ဆုံးမှာ ဟိုက်ဒရိုဂျင်က အာကာသထဲ လွင့်ထွက်သွားပြီး ကျန်ရစ်တာက ဒီနေ့မြင်ရတဲ့ ခြောက်သွေ့ပူပြင်းတဲ့ ကမ္ဘာကြီးပါ။ ကမ္ဘာအတွက် သတိပေးချက်တစ်ခုလည်း ဖြစ်ပါတယ်။',
      'The reason Venus is so hot is its atmosphere. It is 96.5% carbon dioxide and so dense that surface pressure is 92 times Earth\'s — like the water pressure 900 metres down in an ocean. Sunlight filters through the clouds and heats the ground, but the heat cannot escape back to space, so the greenhouse effect ran away out of control.\n\nAncient Venus may once have had oceans. As the Sun slowly brightened, water evaporated, and the water vapour strengthened the greenhouse effect further. Eventually the hydrogen escaped to space, leaving the dry, baking world we see today. It is also a warning for Earth.',
    ),
  },
  {
    id: 'retrograde',
    title: t('နောက်ပြန်လည်ပြီး တစ်နှစ်ထက် ရှည်တဲ့ တစ်ရက်', 'Spinning backwards, a day longer than a year'),
    body: t(
      'သောကြာဂြိုဟ်ဟာ အခြားဂြိုဟ်အများစုနဲ့ ဆန့်ကျင်ဘက် နောက်ပြန် လည်ပတ်ပါတယ်။ ကိုယ့်ဝင်ရိုးပေါ် တစ်ပတ်လည်ဖို့ ၂၄၃ ကမ္ဘာရက် ကြာပေမဲ့ နေကို တစ်ပတ်ပတ်ဖို့က ၂၂၅ ရက်ပဲ ကြာတာကြောင့် တစ်ရက်က တစ်နှစ်ထက် ပိုရှည်ပါတယ်။ သောကြာဂြိုဟ်ပေါ်မှာ နေက အနောက်ဘက်က ထွက်ပြီး အရှေ့ဘက်မှာ ဝင်ပါတယ်။ နေထွက်ကနေ နောက်တစ်ခါ နေထွက်အထိကတော့ ၁၁၇ ကမ္ဘာရက် ကြာပါတယ်။\n\nဘာကြောင့် နောက်ပြန်လည်နေတာလဲဆိုတာ အတိအကျ မသိရသေးပါဘူး။ ရှေးဟောင်းကာလမှာ ဧရာမတိုက်မိမှုကြီးတစ်ခုက ဂြိုဟ်ကို မှောက်လှန်ခဲ့တာ ဖြစ်နိုင်သလို နေရဲ့ ဆွဲငင်အားနဲ့ လေထုရဲ့ ပွတ်တိုက်မှုက နှစ်သန်းပေါင်းများစွာ ကြာအောင် လည်ပတ်ပုံကို ပြောင်းလဲခဲ့တာလည်း ဖြစ်နိုင်ပါတယ်။ ဝင်ရိုးကလည်း ၁၇၇ ဒီဂရီ စောင်းနေတာကြောင့် ရာသီဥတု အပြောင်းအလဲ လုံးဝနီးပါး မရှိပါဘူး။',
      'Venus rotates backwards compared with most planets. One spin takes 243 Earth days, yet one orbit of the Sun takes only 225 days — so a single day lasts longer than a year. On Venus the Sun rises in the west and sets in the east. From one sunrise to the next takes about 117 Earth days.\n\nNobody knows for certain why it spins backwards. An ancient giant impact may have flipped the planet over, or the Sun\'s gravity and friction from the thick atmosphere may have reshaped its spin over billions of years. Its axis is tilted by 177 degrees, so there are almost no seasons at all.',
    ),
  },
  {
    id: 'clouds',
    title: t('အက်ဆစ်တိမ်များနဲ့ ၄ ရက်တစ်ပတ် လေပြင်းများ', 'Acid clouds and 4-day winds'),
    body: t(
      'မျက်နှာပြင်အထက် ၄၅–၇၀ ကီလိုမီတာမှာ ဆာလဖျူရစ်အက်ဆစ် အစက်အမှုန်တွေနဲ့ ဖွဲ့စည်းထားတဲ့ တိမ်လွှာထူထပ်ကြီး ဂြိုဟ်တစ်ခုလုံးကို ဖုံးအုပ်ထားပါတယ်။ ဒီတိမ်တွေထဲမှာ အက်ဆစ်မိုး ရွာပေမဲ့ မြေပြင်ကို မရောက်ခင် ပူပြင်းတဲ့ လေထုထဲမှာ ပြန်အငွေ့ပျံသွားပါတယ်။ တိမ်တွေက နေရောင်ရဲ့ ၇၆% ခန့်ကို ပြန်ဟပ်တာကြောင့် မြေပြင်ကို ရောက်တဲ့ အလင်းက မှုန်ဝါးတဲ့ လိမ္မော်ရောင် အလင်းရောင်သာ ဖြစ်ပါတယ်။\n\nအံ့ဩစရာက တိမ်ထိပ်က လေတွေဟာ တစ်နာရီကို ၃၆၀ ကီလိုမီတာအထိ တိုက်ခတ်ပြီး ဂြိုဟ်ကို ၄ ရက်တည်းနဲ့ တစ်ပတ် ပတ်နိုင်ပါတယ် — ဂြိုဟ်ကိုယ်တိုင် လည်တာထက် အဆ ၆၀ ကျော် မြန်ပါတယ်။ ဒါကို super-rotation လို့ ခေါ်ပြီး ဘာကြောင့် ဒီလောက် မြန်နေတာလဲဆိုတာ အခုထိ ပဟေဠိတစ်ခု ဖြစ်နေဆဲပါ။ Akatsuki ယာဉ်က ဒီလေတွေကို နှစ်ပေါင်းများစွာ လေ့လာခဲ့ပါတယ်။',
      'Between 45 and 70 km above the surface, a thick deck of sulfuric-acid droplets wraps the whole planet. Acid rain falls from these clouds but evaporates in the hot air before reaching the ground. The clouds reflect about 76% of sunlight, so the light reaching the surface is a dim orange glow.\n\nMost surprising, winds at the cloud tops race at up to 360 km per hour and circle the planet in only about 4 days — more than 60 times faster than the planet itself spins. This super-rotation is still not fully explained. Japan\'s Akatsuki spacecraft studied these winds for years.',
    ),
  },
  {
    id: 'surface',
    title: t('လိမ္မော်ရောင် ကျောက်ပြားမြေပြင်နဲ့ မီးတောင်များ', 'Orange cracked plains and volcanoes'),
    body: t(
      'တိမ်တွေအောက်က မြေပြင်ကို Venera ဆင်းသက်ယာဉ်တွေရဲ့ ဓာတ်ပုံတွေနဲ့ Magellan ရဲ့ ရေဒါမြေပုံတွေကနေ သိရပါတယ်။ မြေပြင်အများစုက လိမ္မော်ရောင် ကျောက်ပြားတွေ ကွဲအက်နေတဲ့ လွင်ပြင်တွေ ဖြစ်ပြီး မျက်နှာပြင်ရဲ့ ၈၅% ခန့်က မီးတောင်ချော်ရည်လွင်ပြင်တွေ ဖြစ်ပါတယ်။ မီးတောင်ပေါင်း ၈၅,၀၀၀ ကျော် ရှိပြီး အချို့က ကီလိုမီတာ ရာပေါင်းများစွာ ကျယ်ဝန်းပါတယ်။\n\nမီးတောင်ပေါက်ခွက် (crater) ကတော့ ၁,၀၀၀ ခန့်ပဲ ရှိတာကြောင့် မြေပြင်က ငယ်ရွယ်တယ်လို့ သိနိုင်ပါတယ် — လွန်ခဲ့တဲ့ နှစ်သန်း ၃၀၀–၆၀၀ အတွင်း ချော်ရည်တွေက ဂြိုဟ်တစ်ခုလုံးကို ပြန်ခင်းခဲ့တာ ဖြစ်နိုင်ပါတယ်။ ၂၀၂၃–၂၀၂၄ ခုနှစ်တွေမှာ Magellan ရဲ့ ရေဒါပုံဟောင်းတွေကို ပြန်လေ့လာရာက မီးတောင်ပေါက်ကွဲမှုအသစ်တွေ ဖြစ်နေဆဲဆိုတဲ့ သက်သေတွေ တွေ့ခဲ့ရတာကြောင့် သောကြာဂြိုဟ်မှာ မီးတောင်တွေ အခုထိ လှုပ်ရှားနေနိုင်ပါတယ်။',
      'We know the ground beneath the clouds from Venera lander photographs and Magellan\'s radar maps. Much of it is plains of cracked orange rock slabs, and about 85% of the surface is volcanic lava plains. There are more than 85,000 volcanoes, some hundreds of kilometres wide.\n\nWith only about 1,000 impact craters, the surface must be young — lava may have repaved the whole planet 300 to 600 million years ago. In 2023–2024, re-examining old Magellan radar images revealed signs of fresh eruptions, so Venus may still be volcanically active today.',
    ),
  },
  {
    id: 'pressure',
    title: t('ဖိအား ၉၂ ဆ — လေထုက သမုဒ္ဒရာလို', '92 times the pressure — air like an ocean'),
    body: t(
      'သောကြာဂြိုဟ် မျက်နှာပြင်မှာ လေထုဖိအားက ၉၂ bar ရှိပြီး လေထုသိပ်သည်းဆက ကမ္ဘာထက် အဆ ၅၀ ကျော် များပါတယ်။ လေက ဖြည်းဖြည်းပဲ တိုက်ပေမဲ့ ဒီလောက်သိပ်သည်းတဲ့ လေရဲ့ တွန်းအားက ကျောက်တုံးသေးသေးလေးတွေကို ရွေ့လျားစေနိုင်ပြီး မြေပြင်မှာ သဲသောင်တွေတောင် ဖြစ်ပေါ်စေပါတယ်။ လူတစ်ယောက် ရပ်နေရင် ရေအောက်အနက်မှာ ရှိနေသလို ခံစားရမှာ ဖြစ်ပြီး အသက်ရှူဖို့လည်း မဖြစ်နိုင်ပါဘူး — လေထုက ကာဗွန်ဒိုင်အောက်ဆိုဒ် အများစု ဖြစ်လို့ပါ။\n\nဒီလို ပြင်းထန်တဲ့ အခြေအနေကြောင့် ဆင်းသက်ယာဉ်တွေဟာ မိနစ်ပိုင်းကနေ နှစ်နာရီခန့်အထိပဲ အသက်ရှင်နိုင်ခဲ့ပါတယ်။ အကြာဆုံး ခံခဲ့တာက Venera 13 ဖြစ်ပြီး ၁၂၇ မိနစ် ကြာခဲ့ပါတယ်။ ဒါပေမဲ့ အဲဒီအချိန်တိုအတွင်းမှာ ရောင်စုံဓာတ်ပုံတွေ၊ မြေနမူနာ ခွဲခြမ်းစိတ်ဖြာမှုနဲ့ အခြားဂြိုဟ်ပေါ်က ပထမဆုံး အသံမှတ်တမ်းတွေကို ပို့ပေးနိုင်ခဲ့ပါတယ်။',
      'Surface pressure on Venus is 92 bar, and the air is more than 50 times denser than Earth\'s. Winds near the ground are slow, but air that dense pushes hard enough to move small rocks and build dunes. Standing there would feel like being deep underwater — and breathing would be impossible, since the air is mostly carbon dioxide.\n\nBecause conditions are so brutal, landers survived only minutes to about two hours. The longest-lived was Venera 13, at 127 minutes. Yet in that short time they sent colour photographs, soil analyses and the first sound recordings from another planet.',
    ),
  },
  {
    id: 'magnetic',
    title: t('သံလိုက်စက်ကွင်း မရှိတဲ့ ဂြိုဟ်', 'A planet with no magnetic field'),
    body: t(
      'ကမ္ဘာနဲ့ အရွယ်တူပေမဲ့ သောကြာဂြိုဟ်မှာ ကိုယ်ပိုင် သံလိုက်စက်ကွင်း မရှိပါဘူး။ အကြောင်းရင်းက လည်ပတ်မှု အလွန်နှေးတာနဲ့ အူတိုင်အတွင်းမှာ အပူစီးဆင်းမှု အားနည်းတာတို့ ဖြစ်နိုင်ပါတယ်။ သံလိုက်စက်ကွင်း မရှိတာကြောင့် နေလေ (solar wind) က လေထုအပေါ်လွှာနဲ့ တိုက်ရိုက် ထိတွေ့ပြီး လေထုအမှုန်တွေကို အာကာသထဲ ဆွဲထုတ်သွားပါတယ်။\n\nဒါပေမဲ့ လေထုက အလွန်ထူထပ်နေသေးတာကြောင့် မြေပြင်ကတော့ ကာကွယ်ခံထားရပါတယ်။ လေထုအပေါ်လွှာမှာ နေလေနဲ့ တိုက်မိပြီး ဖြစ်ပေါ်လာတဲ့ အားနည်းတဲ့ induced သံလိုက်စက်ကွင်းလေးတော့ ရှိပြီး ကြယ်တံခွန်အမြီးလို ရှည်လျားတဲ့ အမြီးပုံစံ ဖြစ်နေပါတယ်။ သောကြာဂြိုဟ်ရဲ့ လေထု ဘယ်လို ပျောက်ဆုံးသွားလဲဆိုတာ နားလည်ဖို့ Venus Express နဲ့ Akatsuki တို့က လေ့လာခဲ့ကြပါတယ်။',
      'Despite being Earth-sized, Venus has no magnetic field of its own. Its very slow spin and weak heat flow inside the core may be the reasons. Without a magnetic shield, the solar wind strikes the upper atmosphere directly and drags atmospheric particles away into space.\n\nThe atmosphere is so thick that the surface is still protected. Where the solar wind piles up there is a weak induced magnetic field, stretched into a long comet-like tail. Venus Express and Akatsuki studied how Venus loses its air to space.',
    ),
  },
  {
    id: 'highlands',
    title: t('တောင်တန်းများနဲ့ ထူးဆန်းမြေပြင်များ', 'Mountains and strange terrain'),
    body: t(
      'သောကြာဂြိုဟ်မှာ ကမ္ဘာလို တိုက်ကြီးတွေ မရှိပေမဲ့ ကုန်းမြင့်ဒေသကြီးတွေ ရှိပါတယ်။ မြောက်ဘက်က Ishtar Terra မှာ Maxwell Montes တောင်တန်းဟာ ပတ်ဝန်းကျင်လွင်ပြင်ထက် ၁၁ ကီလိုမီတာခန့် မြင့်ပြီး သောကြာဂြိုဟ်ရဲ့ အမြင့်ဆုံးနေရာ ဖြစ်ပါတယ်။ အဲဒီအမြင့်မှာ အပူချိန်က ၃၈၀ °C ခန့်အထိ ကျဆင်းပြီး ဖိအားလည်း လျော့နည်းပါတယ်။ တောင်ထိပ်တွေမှာ သတ္တုနှင်းခဲ (metallic frost) လို့ ယူဆရတဲ့ တောက်ပတဲ့ အလွှာတွေ ဖုံးနေပါတယ်။\n\nအခြားထူးဆန်းတဲ့ မြေပြင်တွေကတော့ tesserae လို့ခေါ်တဲ့ ကွဲအက်ရှုပ်ထွေးနေတဲ့ ကုန်းမြင့်တွေ၊ coronae လို့ခေါ်တဲ့ စက်ဝိုင်းပုံ မီးတောင်ဖွဲ့စည်းမှုတွေနဲ့ pancake dome လို့ခေါ်တဲ့ ပြားချပ်ချပ် မီးတောင်တောင်ကုန်းတွေ ဖြစ်ပါတယ်။ ဒါတွေက ကမ္ဘာပေါ်မှာ မရှိတဲ့ မြေပြင်ပုံစံတွေ ဖြစ်ပြီး သောကြာဂြိုဟ်ရဲ့ အတွင်းပိုင်း လှုပ်ရှားမှုကို ဖော်ပြနေပါတယ်။',
      'Venus has no Earth-like continents, but it does have great highland regions. In northern Ishtar Terra, Maxwell Montes rises about 11 km above the surrounding plains — the highest place on Venus. Up there the temperature drops to about 380 °C and pressure is lower. The peaks are coated with a bright layer thought to be metallic frost.\n\nOther strange terrains include tesserae, jumbled cracked highlands; coronae, circular volcanic structures; and pancake domes, flat-topped volcanic hills. These landforms have no real equivalent on Earth and reveal how Venus\'s interior moves.',
    ),
  },
  {
    id: 'phosphine',
    title: t('ဖော့စဖင်း ပဟေဠိနဲ့ တိမ်ထဲက သက်ရှိ?', 'The phosphine puzzle and life in the clouds?'),
    body: t(
      '၂၀၂၀ ပြည့်နှစ်မှာ သိပ္ပံပညာရှင်တွေက သောကြာဂြိုဟ် တိမ်တွေထဲမှာ ဖော့စဖင်း (phosphine) ဓာတ်ငွေ့ တွေ့ရှိကြောင်း ကြေညာခဲ့ပါတယ်။ ကမ္ဘာမှာတော့ ဖော့စဖင်းကို သက်ရှိတွေက အဓိက ထုတ်လုပ်တာကြောင့် တိမ်ထဲမှာ အဏုဇီဝသက်ရှိတွေ ရှိနေနိုင်လားဆိုတဲ့ မေးခွန်း ပေါ်လာခဲ့ပါတယ်။ ဒါပေမဲ့ နောက်ပိုင်း လေ့လာမှုတွေက ဒီတွေ့ရှိမှုကို အတည်မပြုနိုင်ခဲ့ဘဲ ဓာတ်ငွေ့က အခြားဓာတ်ငွေ့တစ်ခုနဲ့ မှားယွင်းနိုင်တယ်လို့ ပြသခဲ့ပါတယ်။\n\nစိတ်ဝင်စားစရာက တိမ်လွှာရဲ့ အလယ်ပိုင်း (အမြင့် ၅၀ ကီလိုမီတာခန့်) မှာ အပူချိန်နဲ့ ဖိအားက ကမ္ဘာမျက်နှာပြင်နဲ့ ဆင်တူပါတယ်။ အက်ဆစ်တိမ်တွေကတော့ အလွန်ပြင်းထန်ပေမဲ့ အနာဂတ် မစ်ရှင်တွေ — NASA ရဲ့ DAVINCI၊ VERITAS နဲ့ ESA ရဲ့ EnVision — က ဒီမေးခွန်းတွေကို အဖြေရှာပေးမှာ ဖြစ်ပါတယ်။',
      'In 2020 scientists announced phosphine gas in Venus\'s clouds. On Earth phosphine is mainly produced by living things, raising the question of microbes floating in the clouds. Later studies could not confirm the detection, and the signal may have been a different gas mistaken for phosphine.\n\nIntriguingly, in the middle cloud layer, about 50 km up, temperature and pressure resemble Earth\'s surface. The acid clouds are still harsh, but future missions — NASA\'s DAVINCI and VERITAS and ESA\'s EnVision — will hunt for answers.',
    ),
  },
  {
    id: 'exploration',
    title: t('အများဆုံး သွားရောက်ခဲ့တဲ့ ဂြိုဟ်', 'The most visited planet'),
    body: t(
      'သောကြာဂြိုဟ်ဟာ အာကာသယာဉ် အများဆုံး သွားရောက်ခဲ့တဲ့ ဂြိုဟ်တွေထဲက တစ်လုံး ဖြစ်ပါတယ်။ ၁၉၆၂ ခုနှစ်မှာ Mariner 2 က အခြားဂြိုဟ်တစ်လုံးကို ပထမဆုံး အောင်မြင်စွာ ဖြတ်ပျံခဲ့ပြီး ဆိုဗီယက် Venera ယာဉ်တွေက ပထမဆုံး ဆင်းသက်မှုနဲ့ ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံတွေကို ရယူခဲ့ပါတယ်။ Magellan က ရေဒါနဲ့ မျက်နှာပြင်တစ်ခုလုံးကို မြေပုံဆွဲခဲ့ပြီး Venus Express နဲ့ Akatsuki က လေထုကို နှစ်ပေါင်းများစွာ လေ့လာခဲ့ပါတယ်။\n\n၂၀၂၄ ခုနှစ် ဧပြီလမှာ Akatsuki နဲ့ အဆက်အသွယ် ပြတ်တောက်သွားပြီး ၂၀၂၅ စက်တင်ဘာမှာ JAXA က မစ်ရှင်ကို တရားဝင် အဆုံးသတ်ခဲ့တာကြောင့် အခု ၂၀၂၆ ဒီဇင်ဘာအထိ သောကြာဂြိုဟ်မှာ အလုပ်လုပ်နေတဲ့ ယာဉ် တစ်စင်းမှ မရှိတော့ပါဘူး။ ဒါပေမဲ့ အိန္ဒိယ၊ အမေရိကန်နဲ့ ဥရောပ မစ်ရှင်အသစ်တွေ လာဖို့ ရှိပါတယ်။',
      'Venus is one of the most visited planets. In 1962 Mariner 2 made the first successful flyby of another planet, and Soviet Venera craft achieved the first landing and first surface photographs. Magellan mapped the whole surface with radar, and Venus Express and Akatsuki studied the atmosphere for years.\n\nContact with Akatsuki was lost in April 2024 and JAXA formally ended the mission in September 2025, so as of December 2026 no working spacecraft remains at Venus. New missions from India, the United States and Europe are on the way.',
    ),
  },
];

// --------------------------------------------------------------------- facts

export const VENUS_FACTS: { label: LocalizedText; value: LocalizedText }[] = [
  { label: t('အချင်း', 'Diameter'), value: t('၁၂,၁၀၄ km (ကမ္ဘာရဲ့ ၉၅%)', '12,104 km (95% of Earth)') },
  { label: t('ထုထည်', 'Mass'), value: t('ကမ္ဘာရဲ့ ၈၁.၅%', '81.5% of Earth') },
  { label: t('သိပ်သည်းဆ', 'Density'), value: t('၅.၂၄ g/cm³', '5.24 g/cm³') },
  { label: t('ဆွဲငင်အား', 'Gravity'), value: t('ကမ္ဘာရဲ့ ၉၀% (၈.၉ m/s²)', '90% of Earth (8.9 m/s²)') },
  { label: t('နေမှ အကွာအဝေး', 'Distance from Sun'), value: t('၁၀၈.၂ သန်း km (၀.၇၂ AU)', '108.2 million km (0.72 AU)') },
  { label: t('တစ်နှစ်', 'Year length'), value: t('၂၂၄.၇ ကမ္ဘာရက်', '224.7 Earth days') },
  { label: t('တစ်ပတ်လည်ချိန်', 'Rotation'), value: t('၂၄၃ ကမ္ဘာရက် (နောက်ပြန်)', '243 Earth days (retrograde)') },
  { label: t('တစ်နေ့ (နေထွက်မှ နေထွက်)', 'Solar day'), value: t('၁၁၇ ကမ္ဘာရက်', '117 Earth days') },
  { label: t('အပူချိန်', 'Temperature'), value: t('၄၆၅ °C ခန့် (နေ့ရောညပါ)', 'About 465 °C, day and night') },
  { label: t('ဖိအား', 'Pressure'), value: t('၉၂ bar (ကမ္ဘာထက် ၉၂ ဆ)', '92 bar (92x Earth)') },
  { label: t('လေထု', 'Atmosphere'), value: t('CO₂ ၉၆.၅%၊ ဆာလဖျူရစ်အက်ဆစ် တိမ်များ', '96.5% CO₂, sulfuric-acid clouds') },
  { label: t('တိမ်လေအမြန်နှုန်း', 'Cloud-top winds'), value: t('၃၆၀ km/h — ၄ ရက်တစ်ပတ်', '360 km/h — around in 4 days') },
  { label: t('လများ', 'Moons'), value: t('မရှိပါ', 'None') },
  { label: t('သံလိုက်စက်ကွင်း', 'Magnetic field'), value: t('ကိုယ်ပိုင် မရှိပါ', 'No intrinsic field') },
  { label: t('မီးတောင်များ', 'Volcanoes'), value: t('၈၅,၀၀၀ ကျော်', 'More than 85,000') },
  { label: t('တောက်ပမှု', 'Brightness'), value: t('နေနဲ့ လပြီးရင် အတောက်ပဆုံး', 'Brightest after Sun and Moon') },
];

// -------------------------------------------------------------------- layers
// radiusFrac = outer radius of the layer as a fraction of Venus's radius.
// Crust/mantle boundary is exaggerated for visibility (real crust is only
// ~20-50 km); the core reaches ~53% of the radius, similar to Earth.

export const VENUS_LAYERS: {
  id: VenusLayerId;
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
    id: 'clouds',
    name: t('အက်ဆစ်တိမ်လွှာ (Clouds)', 'Acid Cloud Deck'),
    depth: t('မျက်နှာပြင်အထက် ၄၅–၇၀ km', '45 to 70 km above the surface'),
    thickness: t('~၂၅ km ခန့် တိမ်ထူထပ်ကြီး', 'About 25 km of dense cloud'),
    composition: t('ဆာလဖျူရစ်အက်ဆစ် အစက်အမှုန်များ၊ CO₂ လေထု', 'Sulfuric-acid droplets in a CO₂ atmosphere'),
    temperature: t('တိမ်ထိပ်မှာ −၄၅ °C ခန့်၊ အောက်ခြေမှာ ၁၀၀ °C ကျော်', 'About −45 °C at cloud tops, over 100 °C at the base'),
    state: t('အက်ဆစ်အစက်အမှုန်များ ပျံ့နှံ့နေသော တိမ်', 'Cloud of suspended acid droplets'),
    body: t(
      'ဒီတိမ်လွှာက သောကြာဂြိုဟ်ကို ကာကွယ်ထားတဲ့ အကာအရံလို ဖြစ်နေပါတယ်။ နေရောင်ရဲ့ ၇၆% ခန့်ကို ပြန်ဟပ်တာကြောင့် ဂြိုဟ်က ဒီလောက် တောက်ပနေတာပါ။ တိမ်တွေထဲမှာ အက်ဆစ်မိုး ရွာပေမဲ့ မြေပြင်မရောက်ခင် အငွေ့ပြန်ပျံသွားပါတယ်။\n\nတိမ်ထိပ်က လေတွေဟာ ၄ ရက်တည်းနဲ့ ဂြိုဟ်ကို တစ်ပတ် ပတ်နိုင်ပြီး super-rotation လို့ ခေါ်ပါတယ်။ တိမ်လွှာအလယ်ပိုင်းမှာတော့ အပူချိန်နဲ့ ဖိအားက ကမ္ဘာနဲ့ ဆင်တူတာကြောင့် အဏုဇီဝသက်ရှိတွေ ရှိနိုင်လားဆိုတဲ့ မေးခွန်းကို သိပ္ပံပညာရှင်တွေ စိတ်ဝင်စားနေကြပါတယ်။',
      'This cloud deck is like a shield around Venus. It reflects about 76% of sunlight, which is why the planet shines so brightly. Acid rain falls inside the clouds but evaporates before reaching the ground.\n\nCloud-top winds circle the planet in only 4 days — the super-rotation. In the middle of the cloud layer, temperature and pressure resemble Earth\'s, which is why scientists wonder whether microbes could survive there.',
    ),
    color: '#e8c476',
    radiusFrac: 1.0,
  },
  {
    id: 'crust',
    name: t('အပေါ်ယံလွှာ (Crust)', 'Crust'),
    depth: t('၀–~၃၀ km', '0 to ~30 km'),
    thickness: t('၂၀–၅၀ km ခန့် (ခန့်မှန်း)', 'About 20–50 km (estimated)'),
    composition: t('ဘေဆော့ (basalt) မီးတောင်ကျောက်များ', 'Basaltic volcanic rock'),
    temperature: t('မျက်နှာပြင်မှာ ၄၆၅ °C', '465 °C at the surface'),
    state: t('အစိုင်အခဲ (ဒါပေမဲ့ အပူကြောင့် ပျော့ပျောင်း)', 'Solid, but softened by heat'),
    body: t(
      'Venera ဆင်းသက်ယာဉ်တွေက မြေပြင်ဟာ ဘေဆော့ကျောက်တွေ ဖြစ်ကြောင်း တိုင်းတာခဲ့ပါတယ် — ကမ္ဘာ့သမုဒ္ဒရာအောက်ခြေ ကျောက်တွေနဲ့ ဆင်တူပါတယ်။ မြေပြင်အများစုက လိမ္မော်ရောင် ကျောက်ပြားတွေ ကွဲအက်နေပြီး ချော်ရည်လွင်ပြင်တွေ ပြန့်ကျဲနေပါတယ်။\n\nကမ္ဘာလို တိုက်ကြီးတွေ ရွေ့လျားမှု (plate tectonics) မရှိတာကြောင့် အတွင်းအပူက ထွက်ပေါက်ရှာရင်း မီးတောင်တွေကနေ ထွက်ပါတယ်။ လွန်ခဲ့တဲ့ နှစ်သန်း ၃၀၀–၆၀၀ အတွင်း ချော်ရည်တွေက မျက်နှာပြင်တစ်ခုလုံးကို ပြန်ခင်းခဲ့တယ်လို့ ယူဆရပြီး အဲဒါကြောင့် မီးတောင်ပေါက်ခွက်တွေ နည်းနေတာပါ။',
      'Venera landers measured the ground as basalt rock, similar to the rock beneath Earth\'s oceans. Much of the surface is cracked orange slabs and sprawling lava plains.\n\nWith no plate tectonics like Earth\'s, internal heat escapes through volcanoes instead. Lava may have repaved the entire surface 300 to 600 million years ago, which is why so few impact craters remain.',
    ),
    color: '#c2692e',
    radiusFrac: 0.985,
  },
  {
    id: 'mantle',
    name: t('မန်တယ်လွှာ (Mantle)', 'Mantle'),
    depth: t('~၃၀–~၂,၈၅၀ km', '~30 to ~2,850 km'),
    thickness: t('~၂,၈၀၀ km ခန့်', 'About 2,800 km'),
    composition: t('ဆီလီကိတ်ကျောက်များ (ကမ္ဘာ့မန်တယ်နှင့် ဆင်တူ)', 'Silicate rocks, similar to Earth\'s mantle'),
    temperature: t('~၁,၀၀၀ °C မှ ~၂,၅၀၀ °C ခန့်', 'About 1,000 °C to 2,500 °C'),
    state: t('အစိုင်အခဲ (ဖြည်းဖြည်းချင်း စီးဆင်းနိုင်)', 'Solid, slowly flowing'),
    body: t(
      'သောကြာဂြိုဟ်ရဲ့ မန်တယ်လွှာဟာ ကမ္ဘာ့မန်တယ်နဲ့ အရွယ်ရော ဖွဲ့စည်းပုံပါ ဆင်တူပါတယ်။ အပူကြောင့် ကျောက်တွေက ဖြည်းဖြည်းချင်း စီးဆင်းပြီး အပေါ်ကို တက်လာတဲ့နေရာတွေမှာ coronae နဲ့ မီးတောင်တွေ ဖြစ်ပေါ်လာပါတယ်။\n\nဒါပေမဲ့ ကမ္ဘာလို တိုက်ကြီးရွေ့လျားမှု မရှိတာကြောင့် အပူထွက်ပုံက ကွာခြားပါတယ်။ အပူက အတွင်းမှာ စုပုံလာပြီး တစ်ခါတစ်ရံ မျက်နှာပြင်တစ်ခုလုံးကို ချော်ရည်နဲ့ ပြန်ခင်းတဲ့ ဖြစ်ရပ်ကြီးတွေ ဖြစ်ပေါ်နိုင်တယ်လို့ ယူဆရပါတယ်။',
      'Venus\'s mantle is similar in size and composition to Earth\'s. Heat makes the rock flow slowly, and where hot material rises, coronae and volcanoes form above.\n\nBut without plate tectonics, heat escapes differently. Heat may build up inside until episodes of planet-wide lava repaving release it.',
    ),
    color: '#a8431f',
    radiusFrac: 0.97,
  },
  {
    id: 'outer-core',
    name: t('အူတိုင်အပြင်လွှာ (Outer Core)', 'Outer Core'),
    depth: t('~၂,၈၅၀ km မှ ဗဟိုအနီးအထိ', '~2,850 km toward the centre'),
    thickness: t('အချင်းဝက် ~၃,၂၀၀ km ခန့် အူတိုင်တစ်ခုလုံး', 'Whole core radius about 3,200 km'),
    composition: t('သံ-နီကယ် သတ္တုစပ် (အနည်းဆုံး တစ်စိတ်တစ်ပိုင်း အရည်)', 'Iron-nickel alloy, at least partly liquid'),
    temperature: t('~၃,၀၀၀–၄,၀၀၀ °C ခန့် (ခန့်မှန်း)', 'About 3,000–4,000 °C (estimated)'),
    state: t('အရည် ဖြစ်နိုင်ခြေများ (အတည်မပြုရသေး)', 'Probably liquid (not confirmed)'),
    body: t(
      'သောကြာဂြိုဟ်ရဲ့ အူတိုင်ဟာ အချင်းဝက် ၃,၂၀၀ ကီလိုမီတာခန့် ရှိပြီး ကမ္ဘာ့အူတိုင်နဲ့ အရွယ်ဆင်တူပါတယ်။ အနည်းဆုံး တစ်စိတ်တစ်ပိုင်း အရည်ပျော်နေတယ်လို့ ယူဆရပေမဲ့ တိုက်ရိုက် တိုင်းတာမှု မရှိသေးပါဘူး။\n\nကမ္ဘာမှာတော့ အရည်အူတိုင် လှုပ်ရှားမှုက သံလိုက်စက်ကွင်း ဖြစ်ပေါ်စေပါတယ်။ သောကြာဂြိုဟ်မှာ သံလိုက်စက်ကွင်း မရှိတာက လည်ပတ်မှု အလွန်နှေးတာကြောင့် ဖြစ်နိုင်သလို အူတိုင်အတွင်း အပူစီးဆင်းမှု အားနည်းတာကြောင့်လည်း ဖြစ်နိုင်ပါတယ်။ EnVision နဲ့ VERITAS မစ်ရှင်တွေက ဒါကို လေ့လာမှာ ဖြစ်ပါတယ်။',
      'Venus\'s core has a radius of about 3,200 km, similar to Earth\'s. It is thought to be at least partly liquid, but this has never been measured directly.\n\nOn Earth, movement in the liquid core generates the magnetic field. Venus has none, perhaps because it spins so slowly, or because heat flow inside its core is too weak. The EnVision and VERITAS missions will investigate.',
    ),
    color: '#e08a2e',
    radiusFrac: 0.53,
  },
  {
    id: 'inner-core',
    name: t('အူတိုင်အတွင်းလွှာ (Inner Core)', 'Inner Core'),
    depth: t('ဗဟိုအနီး', 'Near the centre'),
    thickness: t('ရှိမရှိ မသိရသေး', 'Unknown whether it exists'),
    composition: t('အစိုင်အခဲ သံ-နီကယ် (ရှိခဲ့ရင်)', 'Solid iron-nickel, if it exists'),
    temperature: t('~၄,၀၀၀ °C ကျော် (ခန့်မှန်း)', 'Over ~4,000 °C (estimated)'),
    state: t('မသိရသေး — ကမ္ဘာလို အစိုင်အခဲ ရှိနိုင်', 'Unknown — may be solid like Earth\'s'),
    body: t(
      'သောကြာဂြိုဟ်ရဲ့ ဗဟိုမှာ ကမ္ဘာလို အစိုင်အခဲ အတွင်းအူတိုင် ရှိမရှိ ဘယ်သူမှ မသိသေးပါဘူး။ ငလျင်လှိုင်းတွေ တိုင်းတာနိုင်တဲ့ ယာဉ် တစ်စင်းမှ မဆင်းဖူးသေးလို့ပါ။ အူတိုင်တစ်ခုလုံး အရည်ဖြစ်နေရင် သံလိုက်စက်ကွင်း မရှိရတဲ့ အကြောင်းရင်းကို ရှင်းပြနိုင်ပါတယ်။\n\nအနာဂတ် မစ်ရှင်တွေက ဂြိုဟ်ရဲ့ ဆွဲငင်အားနဲ့ လည်ပတ်မှုအသေးစိတ်ကို တိုင်းတာပြီး အတွင်းပိုင်းဖွဲ့စည်းပုံကို ဖော်ထုတ်ဖို့ ကြိုးစားမှာ ဖြစ်ပါတယ်။ သောကြာဂြိုဟ်ရဲ့ အတွင်းပိုင်းဟာ နေအဖွဲ့အစည်းရဲ့ အကြီးမားဆုံး ပဟေဠိတွေထဲက တစ်ခု ဖြစ်နေဆဲပါ။',
      'Nobody knows whether Venus has a solid inner core like Earth\'s, because no seismometer has ever landed there. If the whole core is liquid, that could help explain the missing magnetic field.\n\nFuture missions will measure the planet\'s gravity and spin in detail to reveal its interior. The inside of Venus remains one of the Solar System\'s great puzzles.',
    ),
    color: '#f5c542',
    radiusFrac: 0.28,
  },
];

// ------------------------------------------------------------------ hotspots

export const VENUS_HOTSPOTS: { id: string; title: LocalizedText; body: LocalizedText }[] = [
  {
    id: 'temperature',
    title: t('အပူချိန် ၄၆၅ °C — ခဲအရည်ပျော်စေတဲ့ အပူ', '465 °C — hot enough to melt lead'),
    body: t(
      'မျက်နှာပြင် အပူချိန်က နေ့ရောညပါ ၄၆၅ °C ခန့် အမြဲရှိနေပါတယ်။ စက်ရုပ်ရဲ့ အီလက်ထရွန်းနစ်ပစ္စည်းတွေဟာ ဒီအပူမှာ မြန်မြန် ပျက်စီးတာကြောင့် Venera ယာဉ်တွေကို ဖိအားခံ တိုင်တေနီယမ်ကိုယ်ထည်ထဲမှာ အအေးခံပြီး ထည့်ထားခဲ့ရပါတယ်။ အနာဂတ် ယာဉ်တွေအတွက် အပူခံ ဆီလီကွန်ကာဗိုက် (silicon carbide) အီလက်ထရွန်းနစ်တွေ စမ်းသပ်နေကြပါတယ်။',
      'The surface stays at about 465 °C day and night. Electronics fail quickly in such heat, so Venera craft carried their instruments inside cooled, pressure-proof titanium hulls. Heat-proof silicon-carbide electronics are being tested for future landers.',
    ),
  },
  {
    id: 'pressure',
    title: t('ဖိအား ၉၂ bar — နက်ရှိုင်းတဲ့ သမုဒ္ဒရာအောက်', '92 bar — like the deep ocean'),
    body: t(
      'လေထုဖိအားက ကမ္ဘာထက် ၉၂ ဆ ရှိပြီး သမုဒ္ဒရာ မီတာ ၉၀၀ အနက်နဲ့ တူပါတယ်။ Venera ယာဉ်တွေကို ရေငုပ်သင်္ဘောလို လုံးဝိုင်းတဲ့ ဖိအားခံကိုယ်ထည်နဲ့ တည်ဆောက်ခဲ့ရပါတယ်။ လေထုက ဒီလောက်သိပ်သည်းတာကြောင့် ဆင်းသက်ယာဉ်က လေထီးမပါဘဲတောင် ဖြည်းဖြည်းချင်း ဆင်းနိုင်ပြီး နောက်ဆုံးအဆင့်မှာ လေထီးကို ဖြုတ်ချခဲ့ပါတယ်။',
      'Air pressure is 92 times Earth\'s, like 900 metres under the ocean. Venera landers were built like spherical diving bells to withstand it. The air is so dense that landers could descend slowly even without a parachute, and the parachute was cut away for the final drop.',
    ),
  },
  {
    id: 'acid',
    title: t('အက်ဆစ်တိမ်တွေကို ဖြတ်ဆင်းခြင်း', 'Descending through acid clouds'),
    body: t(
      'ဆင်းသက်ယာဉ်ဟာ ဆာလဖျူရစ်အက်ဆစ် တိမ်လွှာကို ဖြတ်သန်းရပါတယ်။ တိမ်တွေအောက်မှာ အပူချိန်က တဖြည်းဖြည်း တက်လာပြီး မြေပြင်နားမှာ လိမ္မော်ရောင် မှုန်ဝါးတဲ့ အလင်းရောင်သာ ရှိပါတယ်။ Venera 13 ရဲ့ ရောင်စုံဓာတ်ပုံတွေမှာ လိမ္မော်ရောင် ကောင်းကင်နဲ့ လိမ္မော်ရောင် ကျောက်ပြားမြေပြင်ကို မြင်ရပါတယ် — ဒီမြင်ကွင်းက အဲဒီဓာတ်ပုံတွေရဲ့ ပုံစံကို အခြေခံထားတာပါ။',
      'A lander must fall through the sulfuric-acid cloud deck. Below the clouds the temperature climbs steadily, and near the ground the light is a dim orange. Venera 13\'s colour photographs showed an orange sky over orange cracked rock — this scene is styled after those photographs.',
    ),
  },
  {
    id: 'rocks',
    title: t('ကျောက်ပြားမြေပြင် — Venera မြင်ခဲ့တဲ့အတိုင်း', 'Cracked rock slabs — as Venera saw them'),
    body: t(
      'Venera 9 က ပို့ပေးတဲ့ ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံမှာ ပြားချပ်ပြီး ထက်မြက်တဲ့ ကျောက်တုံးတွေ မြင်ရပါတယ်။ Venera 13 နဲ့ 14 ကတော့ ကွဲအက်နေတဲ့ ကျောက်ပြားလွင်ပြင်တွေကို ရောင်စုံ မြင်ခဲ့ရပါတယ်။ မြေနမူနာ ခွဲခြမ်းစိတ်ဖြာမှုအရ ဘေဆော့ကျောက်တွေ ဖြစ်ကြောင်း သိရပါတယ်။\n\nဒီနေရာက စက်ရုပ်ကတော့ Venera ဆင်းသက်ယာဉ်တွေရဲ့ နေရာကို အမှတ်အသားပြုထားတာပါ။ တကယ့် Venera ယာဉ်တွေဟာ ၁၉၇၀–၁၉၈၂ ခုနှစ်တွေမှာ ဆင်းသက်ခဲ့ပြီး အကြာဆုံး ၁၂၇ မိနစ် အသက်ရှင်ခဲ့ပါတယ်။',
      'Venera 9\'s first surface photograph showed flat, sharp-edged rocks. Venera 13 and 14 saw cracked rock-slab plains in colour. Soil analysis showed basalt rock.\n\nThe robot marker here stands for the Venera landers, which touched down between 1970 and 1982 and survived at most 127 minutes.',
    ),
  },
  {
    id: 'wind',
    title: t('မြေပြင်လေ — ဖြည်းပေမဲ့ အားပြင်း', 'Surface wind — slow but strong'),
    body: t(
      'မြေပြင်နားမှာ လေက တစ်စက္ကန့်ကို ၁ မီတာခန့်ပဲ တိုက်ပေမဲ့ လေထုသိပ်သည်းဆကြောင့် တွန်းအားက ပြင်းထန်ပါတယ်။ Venera ယာဉ်တွေက လေတိုက်သံကို မှတ်တမ်းတင်နိုင်ခဲ့ပြီး အခြားဂြိုဟ်ပေါ်က ပထမဆုံး အသံတွေ ဖြစ်ပါတယ်။ ဒီလေက ဖုန်မှုန်တွေကို သယ်ဆောင်ပြီး သဲသောင်တွေ ဖြစ်ပေါ်စေပါတယ်။',
      'Near the ground the wind blows at only about 1 metre per second, but the dense air pushes hard. Venera craft recorded the sound of this wind — the first sounds from another planet. The wind carries dust and builds dunes.',
    ),
  },
];

// --------------------------------------------------------------------- moons

export const VENUS_MOONS: { title: LocalizedText; body: LocalizedText }[] = [
  {
    title: t('လ လုံးဝ မရှိပါ', 'No moon at all'),
    body: t(
      'သောကြာဂြိုဟ်မှာ သဘာဝလ တစ်ခုမှ မရှိပါဘူး။ ဂြိုဟ်ရှစ်လုံးထဲမှာ မာကျူရီနဲ့ သောကြာဂြိုဟ် နှစ်လုံးပဲ လ မရှိတာပါ။ ဒါပေမဲ့ အတိတ်မှာ လူလုပ်ယာဉ်တွေကတော့ သောကြာဂြိုဟ်ကို ပတ်ခဲ့ကြပါတယ် — Venera 9 က ပထမဆုံးအဖြစ် ၁၉၇၅ ခုနှစ်မှာ ပတ်လမ်းထဲ ဝင်ခဲ့ပြီး Akatsuki က နောက်ဆုံးအဖြစ် ၂၀၂၄ ခုနှစ်အထိ အလုပ်လုပ်ခဲ့ပါတယ်။',
      'Venus has no natural moon. Of the eight planets, only Mercury and Venus have none. Human-made craft have orbited it, though — Venera 9 was first in 1975, and Akatsuki was the most recent, working until 2024.',
    ),
  },
  {
    title: t('ရှိခဲ့ဖူးပြီး ဆုံးရှုံးခဲ့သလား', 'Did it once have one and lose it?'),
    body: t(
      'အချို့ သိပ္ပံပညာရှင်တွေက ရှေးဟောင်းကာလမှာ တိုက်မိမှုကြီးတစ်ခုကနေ လ ဖြစ်ပေါ်လာခဲ့ပြီး နောက်ပိုင်း ဂြိုဟ်ပေါ် ပြန်ကျသွားတာ ဒါမှမဟုတ် နောက်ပြန်လည်ပတ်မှုကြောင့် လမ်းကြောင်း ပျက်သွားတာ ဖြစ်နိုင်တယ်လို့ ယူဆကြပါတယ်။ နောက်ပြန်လည်နေတဲ့ ဂြိုဟ်မှာ လက တည်ငြိမ်စွာ ပတ်ဖို့ ခက်ခဲပါတယ်။\n\nသက်သေ အတိအကျ မရှိသေးပေမဲ့ သောကြာဂြိုဟ်ရဲ့ နောက်ပြန်လည်ပတ်မှုနဲ့ လ မရှိခြင်းဟာ ဆက်စပ်နေနိုင်ပါတယ်။ အနာဂတ် မစ်ရှင်တွေက ဂြိုဟ်ရဲ့ အတိတ်ကို ပိုမို ဖော်ထုတ်ပေးမှာ ဖြစ်ပါတယ်။',
      'Some scientists think a giant ancient impact may have created a moon that later crashed back into Venus, or that the backwards spin made a stable moon orbit impossible.\n\nThere is no firm evidence yet, but Venus\'s retrograde spin and its missing moon may be connected. Future missions will reveal more of the planet\'s past.',
    ),
  },
  {
    title: t('Quasi-satellite Zoozve', 'The quasi-satellite Zoozve'),
    body: t(
      'သောကြာဂြိုဟ်မှာ လ မရှိပေမဲ့ 2002 VE68 လို့ခေါ်တဲ့ ဥက္ကာခဲသေးသေးလေးတစ်ခု ရှိပါတယ်။ သူက သောကြာဂြိုဟ်ကို တိုက်ရိုက် မပတ်ဘဲ နေကို ပတ်ရင်း သောကြာဂြိုဟ်အနီးမှာ အတူတူ ရွေ့လျားနေတာကြောင့် quasi-satellite လို့ ခေါ်ပါတယ်။ ၂၀၂၄ ခုနှစ်မှာ သူ့ကို "Zoozve" လို့ တရားဝင် အမည်ပေးခဲ့ပါတယ်။\n\nအချင်း မီတာ ၂၃၆ ခန့်ပဲ ရှိပြီး နောက်ထပ် နှစ်ပေါင်း ၅၀၀ ခန့် ဒီလိုပဲ အတူသွားနေဦးမှာ ဖြစ်ပါတယ်။ လအစစ် မဟုတ်ပေမဲ့ သောကြာဂြိုဟ်ရဲ့ အဖော်လေးတစ်ခု ဖြစ်ပါတယ်။',
      'Venus has no moon, but a small asteroid called 2002 VE68 travels along with it. It orbits the Sun, not Venus, while staying near the planet — a quasi-satellite. In 2024 it was officially named Zoozve.\n\nIt is only about 236 metres across and will keep Venus company for roughly another 500 years. Not a true moon, but a little companion.',
    ),
  },
];

// ----------------------------------------------------------------- spacecraft

export interface VenusCraft {
  id: VenusCraftId;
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

export const VENUS_CRAFT: VenusCraft[] = [
  {
    id: 'venera',
    name: t('Venera ဆင်းသက်ယာဉ်များ (၇၊ ၉၊ ၁၃…)', 'Venera Landers (7, 9, 13…)'),
    agency: t('ဆိုဗီယက်ယူနီယံ (USSR)', 'Soviet Union (USSR)'),
    status: t('ခရီးစဉ်များ ပြီးဆုံး (၁၉၇၀–၁၉၈၂ ဆင်းသက်မှုများ)', 'Missions ended (landings 1970–1982)'),
    orbitLabel: t('မျက်နှာပြင်ပေါ် ဆင်းသက် (Venera 9/10 ပတ်လမ်းယာဉ်လည်း ပါ)', 'Surface landers (Venera 9/10 also carried orbiters)'),
    altitude: t('မျက်နှာပြင် ၀ km', 'Surface, 0 km'),
    period: t('အကြာဆုံး ၁၂၇ မိနစ် အသက်ရှင် (Venera 13)', 'Longest survival 127 minutes (Venera 13)'),
    overview: t(
      'Venera ယာဉ်တွေဟာ အခြားဂြိုဟ်တစ်လုံးရဲ့ မျက်နှာပြင်ပေါ် ပထမဆုံး ဆင်းသက်ပြီး အချက်အလက် ပို့ပေးနိုင်ခဲ့တဲ့ ယာဉ်တွေ ဖြစ်ပါတယ်။ ၁၉၇၀ ခုနှစ်မှာ Venera 7 က ပထမဆုံး အချက်ပြမှု ပို့ခဲ့ပြီး ၁၉၇၅ မှာ Venera 9 က ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံ၊ ၁၉၈၂ မှာ Venera 13 က ပထမဆုံး ရောင်စုံဓာတ်ပုံနဲ့ မြေနမူနာ ခွဲခြမ်းစိတ်ဖြာမှုကို ပို့ပေးခဲ့ပါတယ်။\n\nဒီယာဉ်တွေဟာ ၄၆၅ °C အပူနဲ့ ၉၂ bar ဖိအားကို ခံနိုင်အောင် ရေငုပ်သင်္ဘောလို လုံးဝိုင်းတဲ့ တိုင်တေနီယမ်ကိုယ်ထည်နဲ့ တည်ဆောက်ထားပြီး အတွင်းမှာ အအေးခံထားပါတယ်။ ဆယ်စင်းသော ဆင်းသက်ယာဉ်တွေ မြေပြင်ကနေ အချက်အလက် ပို့ပေးနိုင်ခဲ့ပြီး ယနေ့အထိ သောကြာဂြိုဟ်မျက်နှာပြင်ရဲ့ တစ်ခုတည်းသော တိုက်ရိုက်ဓာတ်ပုံတွေ ဖြစ်နေဆဲပါ။',
      'The Venera craft were the first to land on another planet and send back data. Venera 7 sent the first signal from the surface in 1970, Venera 9 the first surface photograph in 1975, and Venera 13 the first colour photographs and soil analysis in 1982.\n\nThey were built like diving bells — spherical titanium hulls, cooled inside — to withstand 465 °C heat and 92 bar pressure. Ten landers reported from the surface, and their pictures remain the only direct photographs of Venus\'s ground.',
    ),
    history: t(
      'ဆိုဗီယက်ယူနီယံဟာ ၁၉၆၁ ခုနှစ်ကနေ ၁၉၈၃ အထိ Venera ယာဉ် ၁၆ စင်း လွှတ်တင်ခဲ့ပါတယ်။ အစပိုင်းမှာ ကျရှုံးမှုတွေ များခဲ့ပေမဲ့ ၁၉၆၇ မှာ Venera 4 က အခြားဂြိုဟ်ရဲ့ လေထုထဲကနေ ပထမဆုံး တိုင်းတာမှုတွေ ပို့ပေးနိုင်ခဲ့ပါတယ်။ အဲဒီအချိန်ကစပြီး လေထုက ထင်ထားတာထက် အများကြီး ထူထပ်ပြီး ပူပြင်းကြောင်း သိလာခဲ့ရတာကြောင့် ယာဉ်တွေကို ပိုမို ခိုင်ခံ့အောင် ပြန်ဒီဇိုင်းဆွဲခဲ့ရပါတယ်။\n\n၁၉၇၀ ဒီဇင်ဘာ ၁၅ ရက်မှာ Venera 7 က လေထီး ပျက်စီးပြီး ကျရောက်ခဲ့ပေမဲ့ မြေပြင်ကနေ ၂၃ မိနစ်ကြာ အားနည်းတဲ့ အချက်ပြမှု ပို့ပေးနိုင်ခဲ့ပါတယ် — အခြားဂြိုဟ်ပေါ်က ပထမဆုံး အချက်အလက်ပါ။ ၁၉၇၅ မှာ Venera 9 နဲ့ 10 က ပတ်လမ်းယာဉ်နဲ့ ဆင်းသက်ယာဉ် တွဲဖက်ပြီး ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံတွေ ပို့ပေးခဲ့ပါတယ်။ ကျောက်တုံးပြားတွေ မြင်ရတဲ့ အဖြူအမည်း ဓာတ်ပုံတွေက လူသားတွေရဲ့ ပထမဆုံး အခြားဂြိုဟ်မျက်နှာပြင် မြင်ကွင်း ဖြစ်ပါတယ်။\n\n၁၉၈၂ မှာ Venera 13 က အအောင်မြင်ဆုံး ဖြစ်ခဲ့ပါတယ်။ ၁၂၇ မိနစ် အသက်ရှင်ပြီး ရောင်စုံဓာတ်ပုံ ၁၄ ပုံ၊ မြေနမူနာ တူးဖော်ခွဲခြမ်းမှုနဲ့ လေတိုက်သံ မှတ်တမ်းတွေကို ပို့ပေးခဲ့ပါတယ်။ ဒီနေ့အထိ ဘယ်ယာဉ်မှ Venera 13 ထက် ကြာကြာ မခံခဲ့သေးပါဘူး။',
      'The Soviet Union launched sixteen Venera probes between 1961 and 1983. After early failures, Venera 4 sent the first measurements from inside another planet\'s atmosphere in 1967. The air proved far denser and hotter than expected, forcing stronger designs.\n\nOn 15 December 1970 Venera 7 crashed after its parachute failed, yet sent a faint signal from the surface for 23 minutes — the first data from another planet\'s ground. In 1975 Venera 9 and 10 combined orbiters with landers and returned the first surface photographs: black-and-white views of flat rock slabs, humanity\'s first look at another planet\'s surface.\n\nVenera 13 in 1982 was the most successful: it survived 127 minutes, sending 14 colour images, drilling and analysing soil, and recording the wind. No craft has lasted longer on Venus since.',
    ),
    timeline: [
      { date: '1961-02-12', title: t('Venera 1 လွှတ်တင်', 'Venera 1 launched'), body: t('အခြားဂြိုဟ်ဆီ ပထမဆုံး ပို့ခဲ့တဲ့ ယာဉ်၊ လမ်းမှာ အဆက်အသွယ် ပြတ်သွားပါတယ်။', 'First probe sent toward another planet; contact was lost on the way.') },
      { date: '1967-10-18', title: t('Venera 4 လေထုထဲ ဝင်', 'Venera 4 enters the atmosphere'), body: t('အခြားဂြိုဟ်ရဲ့ လေထုထဲကနေ ပထမဆုံး တိုင်းတာမှုတွေ ပို့ပေးပါတယ်။', 'First measurements sent from inside another planet\'s atmosphere.') },
      { date: '1970-12-15', title: t('Venera 7 ပထမဆုံး ဆင်းသက်', 'Venera 7 first landing'), body: t('အခြားဂြိုဟ်မျက်နှာပြင်ကနေ ပထမဆုံး အချက်ပြမှု၊ ၄၇၅ °C ခန့် တိုင်းတာရပါတယ်။', 'First signal from another planet\'s surface, measuring about 475 °C.') },
      { date: '1972-07-22', title: t('Venera 8 နေ့ဘက် ဆင်း', 'Venera 8 day-side landing'), body: t('နေရောင်ထိတဲ့ ဘက်မှာ ပထမဆုံး ဆင်းပြီး ၅၀ မိနစ် အလုပ်လုပ်ပါတယ်။', 'First landing on the sunlit side, working for 50 minutes.') },
      { date: '1975-10-22', title: t('Venera 9 ပထမဆုံး ဓာတ်ပုံ', 'Venera 9 first photograph'), body: t('အခြားဂြိုဟ်မျက်နှာပြင်ရဲ့ ပထမဆုံး ဓာတ်ပုံ၊ ပတ်လမ်းယာဉ်ကလည်း ပထမဆုံး သောကြာပတ်လမ်းယာဉ် ဖြစ်ပါတယ်။', 'First photograph from another planet\'s surface; its carrier was the first Venus orbiter.') },
      { date: '1978-12-25', title: t('Venera 11/12 မိုးကြိုး တွေ့', 'Venera 11/12 detect lightning'), body: t('လေထုထဲမှာ မိုးကြိုးလျှပ်စီး လက္ခဏာတွေ တွေ့ရှိပါတယ်။', 'Signs of lightning detected in the atmosphere.') },
      { date: '1982-03-01', title: t('Venera 13 ရောင်စုံနဲ့ အသံ', 'Venera 13 colour and sound'), body: t('ပထမဆုံး ရောင်စုံဓာတ်ပုံ၊ မြေတူးခွဲခြမ်းမှုနဲ့ အသံမှတ်တမ်း၊ ၁၂၇ မိနစ် ခံပါတယ်။', 'First colour pictures, drilled soil analysis and sound recording; survived 127 minutes.') },
      { date: '1983-10-14', title: t('Venera 15/16 ရေဒါမြေပုံ', 'Venera 15/16 radar mapping'), body: t('မြောက်ဘက်ခြမ်းကို ရေဒါနဲ့ မြေပုံဆွဲပြီး Magellan အတွက် လမ်းခင်းပေးပါတယ်။', 'Radar-mapped the northern hemisphere, paving the way for Magellan.') },
    ],
    instruments: [
      { name: t('ဖိအားခံကိုယ်ထည်', 'Pressure hull'), body: t('တိုင်တေနီယမ် လုံးဝိုင်းကိုယ်ထည်က ၉၂ bar ဖိအားနဲ့ အပူကို ခံပြီး အတွင်းပစ္စည်းတွေကို အအေးခံထားပါတယ်။', 'A spherical titanium hull withstood 92 bar and the heat, keeping instruments cool inside.') },
      { name: t('ကင်မရာများ', 'Cameras'), body: t('Venera 9/10 က အဖြူအမည်း၊ Venera 13/14 က ရောင်စုံ မြင်ကွင်းကျယ် ဓာတ်ပုံတွေ ရိုက်ခဲ့ပါတယ်။', 'Venera 9/10 took black-and-white panoramas; Venera 13/14 took colour ones.') },
      { name: t('မြေတူးခွဲခြမ်းကိရိယာ', 'Soil drill and analyser'), body: t('Venera 13/14 က မြေနမူနာ တူးယူပြီး X-ray နဲ့ ခွဲခြမ်းကာ ဘေဆော့ကျောက် ဖြစ်ကြောင်း ပြသခဲ့ပါတယ်။', 'Venera 13/14 drilled soil samples and analysed them by X-ray, showing basalt rock.') },
      { name: t('မိုက်ခရိုဖုန်း', 'Microphone'), body: t('Venera 13/14 က လေတိုက်သံကို မှတ်တမ်းတင်ခဲ့ပြီး အခြားဂြိုဟ်ပေါ်က ပထမဆုံး အသံတွေ ဖြစ်ပါတယ်။', 'Venera 13/14 recorded the wind — the first sounds from another planet.') },
      { name: t('လေထုတိုင်းကိရိယာများ', 'Atmosphere sensors'), body: t('ဆင်းသက်စဉ် အပူချိန်၊ ဖိအားနဲ့ လေထုဖွဲ့စည်းပုံကို တိုင်းတာခဲ့ပါတယ်။', 'Measured temperature, pressure and composition during descent.') },
    ],
    discoveries: [
      t('မျက်နှာပြင် အပူချိန် ၄၆၅ °C ခန့်နဲ့ ဖိအား ၉၀ bar ကျော် ရှိကြောင်း တိုက်ရိုက် တိုင်းတာခဲ့ပါတယ်။', 'Directly measured surface temperatures near 465 °C and pressures over 90 bar.'),
      t('ပထမဆုံး မျက်နှာပြင်ဓာတ်ပုံတွေမှာ လိမ္မော်ရောင် ကောင်းကင်အောက်က ကျောက်ပြားလွင်ပြင်တွေ မြင်ရပါတယ်။', 'First surface photos showed rock-slab plains under an orange sky.'),
      t('မြေဟာ ဘေဆော့ မီးတောင်ကျောက် ဖြစ်ကြောင်း ခွဲခြမ်းစိတ်ဖြာမှု ပြသခဲ့ပါတယ်။', 'Soil analysis showed basaltic volcanic rock.'),
      t('လေထုထဲမှာ မိုးကြိုးလျှပ်စီး ရှိနိုင်ကြောင်း လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found signs of lightning in the atmosphere.'),
      t('မြေပြင်လေတိုက်သံကို မှတ်တမ်းတင်နိုင်ခဲ့ပါတယ်။', 'Recorded the sound of wind at the surface.'),
    ],
    facts: [
      t('Venera 13 ရဲ့ ၁၂၇ မိနစ် မှတ်တမ်းကို ယနေ့အထိ ဘယ်ယာဉ်မှ မချိုးနိုင်သေးပါဘူး။', 'Venera 13\'s 127-minute record still stands today.'),
      t('ဆင်းသက်ယာဉ် ၁၀ စင်း မြေပြင်ကနေ အချက်အလက် ပို့ပေးနိုင်ခဲ့ပါတယ်။', 'Ten landers reported from the surface.'),
      t('Venera 13 ရဲ့ ဓာတ်ပုံထဲမှာ ကင်မရာအဖုံး ကျသွားတာ မြင်ရပြီး အဖြူရောင် ကွေးနေတဲ့ အရာက အဲဒီအဖုံး ဖြစ်ပါတယ်။', 'In Venera 13\'s photo a white curled object is its own ejected lens cover.'),
      t('လေထုသိပ်သည်းဆကြောင့် လေထီးမပါဘဲတောင် ဖြည်းဖြည်း ဆင်းနိုင်ပါတယ်။', 'The air is so dense landers could descend slowly even without a parachute.'),
    ],
    model: null,
    credit: t('အချက်အလက် — Wikipedia / NASA · 3D model နေရာ — model လာမည်', 'Information: Wikipedia / NASA — 3D model slot, model coming'),
    sources: [
      { label: 'Wikipedia — Venera', url: 'https://en.wikipedia.org/wiki/Venera' },
      { label: 'Wikipedia — Venera 13', url: 'https://en.wikipedia.org/wiki/Venera_13' },
    ],
  },
  {
    id: 'magellan',
    name: t('Magellan (မက်ဂျယ်လန်)', 'Magellan'),
    agency: t('NASA (အမေရိကန်)', 'NASA (United States)'),
    status: t('ခရီးစဉ်ပြီးဆုံး (၁၉၉၄ လေထုထဲ ဝင်ရောက် ပျက်စီး)', 'Mission ended 1994 (burned up in the atmosphere)'),
    orbitLabel: t('ဝင်ရိုးစွန်းနီးပါး ပတ်လမ်း (ရေဒါမြေပုံဆွဲ)', 'Near-polar orbit (radar mapping)'),
    altitude: t('၂၉၅ × ၇,၇၆၂ km', '295 x 7,762 km'),
    period: t('၃ နာရီ ၉ မိနစ် တစ်ပတ်', '3 hours 9 minutes per orbit'),
    overview: t(
      'Magellan ဟာ တိမ်တွေကို ဖောက်ထွင်းနိုင်တဲ့ ရေဒါနဲ့ သောကြာဂြိုဟ် မျက်နှာပြင်ရဲ့ ၉၈% ကို မြေပုံဆွဲပေးခဲ့တဲ့ ယာဉ် ဖြစ်ပါတယ်။ ၁၉၉၀ ကနေ ၁၉၉၄ အထိ ပတ်လမ်းထဲမှာ နေပြီး မီးတောင်တွေ၊ တောင်တန်းတွေ၊ ချော်ရည်လွင်ပြင်တွေနဲ့ ထူးဆန်းတဲ့ မြေပြင်ပုံစံတွေကို အသေးစိတ် ပြသခဲ့ပါတယ်။ ယနေ့အထိ သောကြာဂြိုဟ် မြေပုံအများစုက Magellan ရဲ့ အချက်အလက်တွေပေါ် အခြေခံထားပါတယ်။\n\nဒီယာဉ်မှာ အချင်း ၃.၇ မီတာရှိတဲ့ ဧရာမ ပန်းကန်အင်တင်နာကြီး ပါပြီး အဲဒီကနေပဲ ရေဒါလှိုင်းတွေ ပို့ပြီး ပြန်လာတဲ့ ပဲ့တင်သံကို ဖမ်းယူခဲ့ပါတယ်။ နောက်ဆုံးမှာ လေထုထဲကို တမင် ဝင်ရောက်ပြီး ပျက်စီးသွားခဲ့ပါတယ်။',
      'Magellan mapped 98% of Venus\'s surface with cloud-piercing radar. Orbiting from 1990 to 1994, it revealed volcanoes, mountains, lava plains and strange landforms in detail. Most Venus maps today still rest on Magellan data.\n\nIts huge 3.7-metre dish antenna both sent the radar pulses and caught the echoes. At the end it was deliberately plunged into the atmosphere and burned up.',
    ),
    history: t(
      'Magellan ကို ၁၉၈၉ မေလ ၄ ရက်မှာ Space Shuttle Atlantis ကနေ လွှတ်တင်ခဲ့ပါတယ် — Shuttle ကနေ လွှတ်တင်တဲ့ ပထမဆုံး ဂြိုဟ်ခရီးယာဉ် ဖြစ်ပါတယ်။ ၁၉၉၀ ဩဂုတ် ၁၀ ရက်မှာ သောကြာဂြိုဟ် ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပြီး စက်တင်ဘာလမှာ မြေပုံဆွဲခြင်း စတင်ခဲ့ပါတယ်။\n\nမြေပုံဆွဲစက်ဝန်း သုံးကြိမ်မှာ မျက်နှာပြင်ရဲ့ ၉၈% ကို မီတာ ၁၀၀ ခန့် အသေးစိတ်နဲ့ ရိုက်ကူးနိုင်ခဲ့ပါတယ်။ မီးတောင်ပေါင်း သောင်းချီ၊ coronae၊ pancake dome တွေနဲ့ ကွဲအက်နေတဲ့ tesserae ကုန်းမြင့်တွေကို တွေ့ခဲ့ရပါတယ်။ မီးတောင်ပေါက်ခွက် နည်းပါးတာက မြေပြင် ငယ်ရွယ်ကြောင်း ပြသခဲ့ပါတယ်။ နောက်ပိုင်းမှာ လေထုပွတ်တိုက်မှုနဲ့ ပတ်လမ်းကို လုံးဝိုင်းအောင် လုပ်ပြီး ဆွဲငင်အားမြေပုံ ဆွဲခဲ့ပါတယ်။\n\n၁၉၉၄ အောက်တိုဘာမှာ လေထုထဲကို ထိန်းချုပ်ဝင်ရောက်ပြီး ပျက်စီးသွားခဲ့ပါတယ်။ ဆယ်စုနှစ်တွေကြာပြီးနောက် ၂၀၂၃–၂၀၂၄ မှာ သူ့ရဲ့ ရေဒါပုံဟောင်းတွေကို ပြန်လေ့လာရာက မီးတောင်ပေါက်ကွဲမှုအသစ် သက်သေတွေ တွေ့ခဲ့ရတာကြောင့် Magellan ရဲ့ အချက်အလက်တွေက အခုထိ အသစ်တွေ ပေးနေဆဲ ဖြစ်ပါတယ်။',
      'Magellan was launched on 4 May 1989 from Space Shuttle Atlantis — the first planetary probe deployed from a Shuttle. It entered Venus orbit on 10 August 1990 and began mapping that September.\n\nThree mapping cycles imaged 98% of the surface at about 100-metre detail, revealing tens of thousands of volcanoes, coronae, pancake domes and cracked tessera highlands. The scarcity of craters showed the surface is young. Later, aerobraking circularised its orbit for gravity mapping.\n\nIn October 1994 it was steered into the atmosphere and destroyed. Decades later, in 2023–2024, re-examining its old radar images found evidence of fresh eruptions — Magellan data is still yielding discoveries.',
    ),
    timeline: [
      { date: '1989-05-04', title: t('Atlantis ကနေ လွှတ်တင်', 'Launched from Atlantis'), body: t('Space Shuttle ကနေ လွှတ်တင်တဲ့ ပထမဆုံး ဂြိုဟ်ခရီးယာဉ် ဖြစ်ပါတယ်။', 'First planetary probe deployed from a Space Shuttle.') },
      { date: '1990-08-10', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('သောကြာဂြိုဟ် ပတ်လမ်းထဲ အောင်မြင်စွာ ဝင်ရောက်ပါတယ်။', 'Successfully entered orbit around Venus.') },
      { date: '1990-09-15', title: t('မြေပုံဆွဲခြင်း စတင်', 'Mapping begins'), body: t('ရေဒါနဲ့ မျက်နှာပြင်ကို စတင် ရိုက်ကူးပါတယ်။', 'Radar imaging of the surface begins.') },
      { date: '1991-05-15', title: t('ပထမစက်ဝန်း ပြီးဆုံး', 'First mapping cycle complete'), body: t('မျက်နှာပြင်ရဲ့ ၈၄% ကို မြေပုံဆွဲပြီးပါပြီ။', '84% of the surface mapped.') },
      { date: '1992-09-14', title: t('၉၈% မြေပုံ ပြီးဆုံး', '98% mapped'), body: t('စက်ဝန်း သုံးကြိမ်အပြီး မျက်နှာပြင် ၉၈% ကို ရိုက်ကူးပြီးပါပြီ။', 'After three cycles, 98% of the surface imaged.') },
      { date: '1993-08-10', title: t('လေထုပွတ်တိုက် ပတ်လမ်းပြင်', 'Aerobraking'), body: t('လေထုကို ပွတ်တိုက်ပြီး ပတ်လမ်းကို လုံးဝိုင်းအောင် လုပ်ပါတယ်။', 'Used atmospheric drag to circularise the orbit.') },
      { date: '1994-10-13', title: t('လေထုထဲ ဝင်ရောက် ပျက်စီး', 'Plunges into the atmosphere'), body: t('နောက်ဆုံး စမ်းသပ်မှုအပြီး လေထုထဲမှာ ပျက်စီးသွားပါတယ်။', 'After a final experiment, it burned up in the atmosphere.') },
      { date: '2023-03-15', title: t('မီးတောင်အသစ် သက်သေ', 'Evidence of new eruptions'), body: t('ရေဒါပုံဟောင်းတွေမှာ Maat Mons မီးတောင် ပြောင်းလဲနေတာ တွေ့ရပါတယ်။', 'Old radar images show a changing vent on Maat Mons volcano.') },
    ],
    instruments: [
      { name: t('Synthetic Aperture Radar (SAR)', 'Synthetic Aperture Radar (SAR)'), body: t('တိမ်တွေကို ဖောက်ပြီး မျက်နှာပြင်ကို မီတာ ၁၀၀ ခန့် အသေးစိတ်နဲ့ ရိုက်ကူးခဲ့ပါတယ်။', 'Pierced the clouds to image the surface at about 100-metre detail.') },
      { name: t('ရေဒါအမြင့်တိုင်းကိရိယာ', 'Radar altimeter'), body: t('တောင်တန်းတွေနဲ့ ချိုင့်ဝှမ်းတွေရဲ့ အမြင့်ကို တိုင်းတာခဲ့ပါတယ်။', 'Measured the heights of mountains and valleys.') },
      { name: t('ဆွဲငင်အားတိုင်းတာမှု', 'Gravity tracking'), body: t('ယာဉ်ရဲ့ အမြန်နှုန်း အပြောင်းအလဲကနေ အတွင်းပိုင်း ဖွဲ့စည်းပုံကို ခန့်မှန်းခဲ့ပါတယ်။', 'Tracked the craft\'s speed changes to probe the interior structure.') },
      { name: t('ပန်းကန်အင်တင်နာ ၃.၇ m', '3.7 m dish antenna'), body: t('Voyager အပိုပစ္စည်းကနေ ယူသုံးထားတဲ့ ဧရာမ ပန်းကန်က ရေဒါရော ဆက်သွယ်ရေးပါ လုပ်ခဲ့ပါတယ်။', 'The huge dish, a Voyager spare, served both radar and communications.') },
    ],
    discoveries: [
      t('မျက်နှာပြင် ၉၈% ရဲ့ အသေးစိတ် မြေပုံကို ပထမဆုံး ရယူခဲ့ပါတယ်။', 'Produced the first detailed map of 98% of the surface.'),
      t('မီးတောင် ၈၅,၀၀၀ ကျော်နဲ့ ချော်ရည်လွင်ပြင်တွေ ဂြိုဟ်ကို ဖုံးလွှမ်းနေတာ တွေ့ခဲ့ပါတယ်။', 'Found more than 85,000 volcanoes and lava plains covering the planet.'),
      t('မီးတောင်ပေါက်ခွက် နည်းတာက မြေပြင် နှစ်သန်း ၃၀၀–၆၀၀ ခန့်ပဲ ရှိသေးကြောင်း ပြသခဲ့ပါတယ်။', 'Few craters showed the surface is only 300–600 million years old.'),
      t('Coronae နဲ့ pancake dome စတဲ့ ထူးဆန်းမြေပြင်တွေကို ဖော်ထုတ်ခဲ့ပါတယ်။', 'Revealed coronae, pancake domes and other strange landforms.'),
      t('ဆယ်စုနှစ်တွေအကြာမှာ သူ့ပုံတွေက မီးတောင်အသစ် ပေါက်ကွဲနေတဲ့ သက်သေ ပေးခဲ့ပါတယ်။', 'Decades later its images gave evidence of ongoing eruptions.'),
    ],
    facts: [
      t('Magellan ရဲ့ ပန်းကန်အင်တင်နာက Voyager ယာဉ်ရဲ့ အပိုပစ္စည်း ဖြစ်ပါတယ်။', 'Magellan\'s dish antenna was a Voyager spare part.'),
      t('အချက်အလက် ပမာဏက အဲဒီအချိန်က ဂြိုဟ်ခရီးစဉ်အားလုံး ပေါင်းတာထက် ပိုများခဲ့ပါတယ်။', 'It returned more data than all previous planetary missions combined.') ,
      t('ပတ်လမ်းတစ်ပတ်တိုင်းမှာ မြေပုံအမြှောင်းတစ်ခု ရိုက်ပြီး ကမ္ဘာကို ပို့ရပါတယ်။', 'Each orbit it imaged one strip, then turned to send it to Earth.'),
      t('နာမည်ကို ကမ္ဘာပတ်ခရီးသွား Ferdinand Magellan ကို ဂုဏ်ပြုပြီး ပေးထားတာပါ။', 'Named for the explorer Ferdinand Magellan, who mapped Earth\'s oceans.'),
    ],
    model: '/models/magellan.glb',
    credit: t('3D model — NASA 3D Resources (public domain)', '3D model: NASA 3D Resources (public domain)'),
    sources: [
      { label: 'Wikipedia — Magellan (spacecraft)', url: 'https://en.wikipedia.org/wiki/Magellan_(spacecraft)' },
      { label: 'NASA 3D Resources — Magellan', url: 'https://science.nasa.gov/3d-resources/magellan/' },
    ],
  },
  {
    id: 'venus-express',
    name: t('Venus Express (ဗီးနပ်စ် အက်စ်ပရက်စ်)', 'Venus Express'),
    agency: t('ESA (ဥရောပ)', 'ESA (Europe)'),
    status: t('ခရီးစဉ်ပြီးဆုံး (၂၀၁၄ လေထုထဲ ဝင် ပျက်စီး)', 'Mission ended 2014 (burned up in the atmosphere)'),
    orbitLabel: t('ဝင်ရိုးစွန်း ဘဲဥပုံပတ်လမ်း', 'Polar elliptical orbit'),
    altitude: t('၂၅၀ × ၆၆,၀၀၀ km', '250 x 66,000 km'),
    period: t('၂၄ နာရီ တစ်ပတ်', '24 hours per orbit'),
    overview: t(
      'Venus Express ဟာ ဥရောပရဲ့ ပထမဆုံး သောကြာဂြိုဟ်ယာဉ် ဖြစ်ပြီး ၂၀၀၆ ကနေ ၂၀၁၄ အထိ ရှစ်နှစ်ကြာ လေထုနဲ့ တိမ်တွေကို လေ့လာခဲ့ပါတယ်။ Mars Express ရဲ့ ဒီဇိုင်းကို ပြန်သုံးထားလို့ "Express" လို့ ခေါ်ပြီး မြန်မြန်ဆန်ဆန် တည်ဆောက်နိုင်ခဲ့ပါတယ်။\n\nတိမ်လေတွေ အရှိန်တိုးလာတာ၊ တောင်ဝင်ရိုးစွန်းမှာ လေဝဲစုပ်ကြီး နှစ်ခု ရှိတာ၊ မီးတောင်ချော်ရည် အသစ်တွေ ရှိနိုင်တာနဲ့ ရေတွေ အာကာသထဲ လွင့်ထွက်နေတာတွေကို တွေ့ရှိခဲ့ပါတယ်။',
      'Venus Express was Europe\'s first Venus spacecraft, studying the atmosphere and clouds for eight years from 2006 to 2014. It reused the Mars Express design — hence "Express" — so it could be built quickly.\n\nIt found cloud winds speeding up, a double vortex over the south pole, signs of fresh lava, and water escaping into space.',
    ),
    history: t(
      'Venus Express ကို ၂၀၀၅ နိုဝင်ဘာ ၉ ရက်မှာ Baikonur ကနေ Soyuz ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပြီး ၂၀၀၆ ဧပြီ ၁၁ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ ၂၄ နာရီကြာ ဝင်ရိုးစွန်း ဘဲဥပုံပတ်လမ်းကနေ မြောက်ဝင်ရိုးစွန်းအနီး နိမ့်နိမ့်ပျံပြီး တောင်ဘက်မှာ ဝေးဝေးကနေ ဂြိုဟ်တစ်ခုလုံးကို ကြည့်နိုင်ခဲ့ပါတယ်။\n\nရှစ်နှစ်ကြာ လေ့လာမှုမှာ တိမ်ထိပ်လေတွေ အရှိန်တိုးလာတာ၊ တောင်ဝင်ရိုးစွန်း လေဝဲစုပ်က ပုံစံ အမြဲပြောင်းနေတာ၊ လေထုအပေါ်လွှာမှာ အိုဇုန်းလွှာပါးလေး ရှိတာ၊ ချော်ရည်အသစ်တွေ စီးဆင်းခဲ့တဲ့ နေရာတွေ ပူနေသေးတာတွေကို တွေ့ခဲ့ပါတယ်။ ရေခိုးရေငွေ့က ဟိုက်ဒရိုဂျင်နဲ့ အောက်ဆီဂျင်အဖြစ် ကွဲပြီး အာကာသထဲ လွင့်ထွက်နေတာကိုလည်း တိုင်းတာခဲ့ပြီး ရှေးဟောင်းသမုဒ္ဒရာ ပျောက်ဆုံးသွားပုံကို နားလည်စေခဲ့ပါတယ်။\n\n၂၀၁၄ မှာ လောင်စာ ကုန်လာတာနဲ့အမျှ လေထုထဲကို ထိန်းချုပ်ဝင်ရောက်တဲ့ စမ်းသပ်မှုတွေ လုပ်ခဲ့ပြီး ဒီဇင်ဘာလမှာ အဆက်အသွယ် ပြတ်တောက်ကာ လေထုထဲမှာ ပျက်စီးသွားခဲ့ပါတယ်။',
      'Venus Express launched on 9 November 2005 from Baikonur on a Soyuz rocket and entered orbit on 11 April 2006. Its 24-hour polar ellipse dipped low near the north pole and swung far out over the south, viewing the whole planet.\n\nOver eight years it found cloud-top winds speeding up, a constantly changing double vortex over the south pole, a thin ozone layer, and hot spots where lava may have flowed recently. It also measured hydrogen and oxygen escaping to space, showing how an ancient ocean could have been lost.\n\nIn 2014, as fuel ran low, it made controlled dips into the atmosphere; contact was lost that December and it burned up.',
    ),
    timeline: [
      { date: '2005-11-09', title: t('Baikonur ကနေ လွှတ်တင်', 'Launched from Baikonur'), body: t('Soyuz-Fregat ဒုံးပျံနဲ့ သောကြာဂြိုဟ်ဆီ ထွက်ခွာပါတယ်။', 'Departed for Venus on a Soyuz-Fregat rocket.') },
      { date: '2006-04-11', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('ဥရောပရဲ့ ပထမဆုံး သောကြာဂြိုဟ် ပတ်လမ်းယာဉ် ဖြစ်လာပါတယ်။', 'Became Europe\'s first Venus orbiter.') },
      { date: '2007-11-27', title: t('တောင်ဝင်ရိုးစွန်း လေဝဲစုပ်', 'South polar vortex'), body: t('လေဝဲစုပ်ကြီး နှစ်ခု တွဲရှိနေတာကို အသေးစိတ် မြင်ရပါတယ်။', 'Detailed views of the double vortex over the south pole.') },
      { date: '2010-04-08', title: t('ချော်ရည်အသစ် လက္ခဏာ', 'Signs of fresh lava'), body: t('မီးတောင်ဒေသတွေမှာ အပူချိန် မြင့်နေတဲ့ နေရာတွေ တွေ့ရပါတယ်။', 'Hot spots found in volcanic regions, suggesting recent lava.') },
      { date: '2011-10-06', title: t('အိုဇုန်းလွှာ တွေ့', 'Ozone layer found'), body: t('လေထုအပေါ်လွှာမှာ အိုဇုန်းလွှာပါးလေး တွေ့ရှိပါတယ်။', 'A thin ozone layer detected high in the atmosphere.') },
      { date: '2013-06-18', title: t('လေတွေ အရှိန်တိုး', 'Winds speeding up'), body: t('တိမ်လေတွေ ခြောက်နှစ်အတွင်း အရှိန်တိုးလာတာ တိုင်းတာရပါတယ်။', 'Cloud winds measured speeding up over six years.') },
      { date: '2014-06-18', title: t('လေထုထဲ ထိန်းချုပ်ဝင်', 'Controlled atmosphere dips'), body: t('လေထုသိပ်သည်းဆကို တိုင်းတာဖို့ နိမ့်နိမ့် ပျံသန်းပါတယ်။', 'Dipped low into the atmosphere to measure its density.') },
      { date: '2014-12-16', title: t('အဆက်အသွယ် ပြတ်', 'Contact lost'), body: t('လောင်စာကုန်ပြီး လေထုထဲမှာ ပျက်စီးသွားပါတယ်။', 'Out of fuel, it burned up in the atmosphere.') },
    ],
    instruments: [
      { name: t('VIRTIS ပုံရိပ်ဖော်ကိရိယာ', 'VIRTIS imaging spectrometer'), body: t('အနီအောက်ရောင်ခြည်နဲ့ တိမ်တွေနဲ့ မျက်နှာပြင် အပူချိန်ကို မြေပုံဆွဲခဲ့ပါတယ်။', 'Mapped clouds and surface temperature in infrared light.') },
      { name: t('SPICAV လေထုခွဲခြမ်းကိရိယာ', 'SPICAV atmosphere analyser'), body: t('လေထုဖွဲ့စည်းပုံနဲ့ ရေလွင့်ထွက်မှုကို တိုင်းတာခဲ့ပါတယ်။', 'Measured atmospheric composition and escaping water.') },
      { name: t('ASPERA ပလာစမာကိရိယာ', 'ASPERA plasma analyser'), body: t('နေလေနဲ့ လေထု တိုက်မိပြီး အမှုန်တွေ လွင့်ထွက်ပုံကို လေ့လာခဲ့ပါတယ်။', 'Studied how the solar wind strips particles from the atmosphere.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('induced သံလိုက်စက်ကွင်းနဲ့ အမြီးပုံစံကို တိုင်းတာခဲ့ပါတယ်။', 'Measured the induced magnetic field and its comet-like tail.') },
      { name: t('ရေဒီယိုသိပ္ပံ', 'Radio science'), body: t('ရေဒီယိုလှိုင်းတွေ လေထုကို ဖြတ်သန်းပုံကနေ အပူချိန်နဲ့ ဖိအားကို တိုင်းတာခဲ့ပါတယ်။', 'Used radio signals passing through the atmosphere to measure temperature and pressure.') },
    ],
    discoveries: [
      t('တိမ်ထိပ်လေတွေ အရှိန်တိုးလာနေတာကို ပထမဆုံး တိုင်းတာခဲ့ပါတယ်။', 'First measured the cloud-top winds speeding up.'),
      t('တောင်ဝင်ရိုးစွန်းမှာ လေဝဲစုပ်ကြီး နှစ်ခု တွဲရှိနေတာ တွေ့ခဲ့ပါတယ်။', 'Found a double vortex over the south pole.'),
      t('မီးတောင်ဒေသတွေမှာ ချော်ရည်အသစ် လက္ခဏာတွေ တွေ့ခဲ့ပါတယ်။', 'Found signs of fresh lava in volcanic regions.'),
      t('လေထုအပေါ်လွှာမှာ အိုဇုန်းလွှာပါးလေး ရှိတာ တွေ့ခဲ့ပါတယ်။', 'Detected a thin ozone layer high in the atmosphere.'),
      t('ရေက ဟိုက်ဒရိုဂျင်အဖြစ် အာကာသထဲ လွင့်ထွက်နေတာ တိုင်းတာခဲ့ပါတယ်။', 'Measured water escaping to space as hydrogen.'),
    ],
    facts: [
      t('Mars Express ရဲ့ ဒီဇိုင်းကို ပြန်သုံးထားလို့ လေးနှစ်တည်းနဲ့ တည်ဆောက်နိုင်ခဲ့ပါတယ်။', 'Reusing the Mars Express design let it be built in about four years.'),
      t('စီစဉ်ထားတဲ့ သက်တမ်းထက် လေးဆ ကြာကြာ အလုပ်လုပ်ခဲ့ပါတယ်။', 'It worked about four times longer than planned.'),
      t('နောက်ဆုံးလတွေမှာ လေထုထဲကို တမင် နိမ့်နိမ့်ပျံပြီး စမ်းသပ်မှုတွေ လုပ်ခဲ့ပါတယ်။', 'In its final months it deliberately surfed the upper atmosphere.') ,
      t('သောကြာဂြိုဟ်ရဲ့ ညအခြမ်းမှာ တိမ်တွေကြားက မျက်နှာပြင် အပူကို မြင်နိုင်ခဲ့ပါတယ်။', 'On the night side it could see surface heat glowing through the clouds.'),
    ],
    model: null,
    credit: t('အချက်အလက် — ESA / Wikipedia · 3D model နေရာ — model လာမည်', 'Information: ESA / Wikipedia — 3D model slot, model coming'),
    sources: [
      { label: 'Wikipedia — Venus Express', url: 'https://en.wikipedia.org/wiki/Venus_Express' },
      { label: 'ESA — Venus Express', url: 'https://www.esa.int/Science_Exploration/Space_Science/Venus_Express' },
    ],
  },
  {
    id: 'akatsuki',
    name: t('Akatsuki (အကာဆူကီ)', 'Akatsuki'),
    agency: t('JAXA (ဂျပန်)', 'JAXA (Japan)'),
    status: t('ခရီးစဉ်ပြီး (၂၀၂၄ အဆက်အသွယ် ပြတ်၊ ၂၀၂၅ စက်တင်ဘာ တရားဝင် အဆုံးသတ်)', 'Mission ended (contact lost 2024, formally ended Sep 2025)'),
    orbitLabel: t('အီကွေတာနီးပါး ဘဲဥပုံပတ်လမ်း', 'Near-equatorial elliptical orbit'),
    altitude: t('~၄၀၀ × ၄၄၀,၀၀၀ km (အစောပိုင်း)', '~400 x 440,000 km (initial)'),
    period: t('~၁၀–၁၃ ရက် တစ်ပတ်', 'About 10–13 days per orbit'),
    overview: t(
      'Akatsuki ဟာ ဂျပန်ရဲ့ သောကြာဂြိုဟ် ရာသီဥတု လေ့လာရေးယာဉ် ဖြစ်ပါတယ်။ ၂၀၁၀ မှာ ပတ်လမ်းဝင်ဖို့ ကြိုးစားစဉ် အင်ဂျင်အဓိက ပျက်စီးသွားပြီး နေပတ်လမ်းထဲမှာ ငါးနှစ်ကြာ လည်နေခဲ့ရပါတယ်။ ၂၀၁၅ မှာ သေးငယ်တဲ့ ထိန်းချုပ်အင်ဂျင်လေးတွေနဲ့ ပတ်လမ်းထဲ ဝင်နိုင်ခဲ့ပြီး ရှစ်နှစ်ကျော်ကြာ တိမ်တွေနဲ့ လေပြင်းတွေကို လေ့လာခဲ့ပါတယ်။\n\n၂၀၂၄ ဧပြီလမှာ အဆက်အသွယ် ပြတ်တောက်သွားပြီး ၂၀၂၅ စက်တင်ဘာ ၁၈ ရက်မှာ JAXA က မစ်ရှင်ကို တရားဝင် အဆုံးသတ်ခဲ့ပါတယ်။ အသံတိတ်သွားတဲ့ ယာဉ်ဟာ သောကြာဂြိုဟ်ကို ဆက်ပြီး ပတ်နေဆဲလို့ ယူဆရပါတယ်။',
      'Akatsuki was Japan\'s Venus climate orbiter. Its main engine failed during orbit insertion in 2010, leaving it circling the Sun for five years. In 2015 it entered orbit using small steering thrusters and studied the clouds and winds for more than eight years.\n\nContact was lost in April 2024, and JAXA formally ended the mission on 18 September 2025. The silent spacecraft is thought to still be orbiting Venus.',
    ),
    history: t(
      'Akatsuki ကို ၂၀၁၀ မေလ ၂၀ ရက်မှာ Tanegashima ကနေ H-IIA ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ ဒီဇင်ဘာ ၇ ရက်မှာ ပတ်လမ်းဝင်ဖို့ အင်ဂျင်ဖွင့်စဉ် အင်ဂျင် ပျက်စီးသွားပြီး ယာဉ်က သောကြာဂြိုဟ်ကို ကျော်လွန်သွားခဲ့ပါတယ်။ ပုံမှန်အားဖြင့် မစ်ရှင် ပြီးဆုံးသွားပြီလို့ ယူဆရပေမဲ့ အင်ဂျင်နီယာတွေက ငါးနှစ်အကြာမှာ ယာဉ်နဲ့ သောကြာဂြိုဟ် ပြန်ဆုံမယ့် အခွင့်အရေးကို စောင့်ခဲ့ပါတယ်။\n\n၂၀၁၅ ဒီဇင်ဘာ ၇ ရက် — အတိအကျ ငါးနှစ်အကြာ — မှာ သေးငယ်တဲ့ ထိန်းချုပ်အင်ဂျင်တွေကို ၂၀ မိနစ်ကြာ ဖွင့်ပြီး ပတ်လမ်းထဲ ဝင်နိုင်ခဲ့ပါတယ်။ ပတ်လမ်းက စီစဉ်ထားတာထက် ပိုကျယ်ပေမဲ့ တိမ်တွေကို ဆက်တိုက် ကြည့်နိုင်ခဲ့ပါတယ်။ ခရမ်းလွန်ရောင်ခြည်နဲ့ အနီအောက်ရောင်ခြည် ကင်မရာတွေက တိမ်လေပြင်းတွေ၊ ဧရာမ လေလှိုင်းကြီးနဲ့ တောင်တန်းတွေပေါ်မှာ ရပ်တန့်နေတဲ့ လေလှိုင်းတွေကို ဖော်ထုတ်ခဲ့ပါတယ်။\n\n၂၀၂၄ ဧပြီလမှာ ဦးတည်ချက်ထိန်းချုပ်မှု ပြဿနာကြောင့် အဆက်အသွယ် ပြတ်တောက်သွားပါတယ်။ တစ်နှစ်ကျော် ပြန်ရအောင် ကြိုးစားပြီးနောက် ၂၀၂၅ စက်တင်ဘာ ၁၈ ရက်မှာ JAXA က မစ်ရှင်ကို တရားဝင် အဆုံးသတ်ခဲ့ပါတယ်။ Akatsuki ဟာ ဂျပန်ရဲ့ အခြားဂြိုဟ်ကို ပတ်နိုင်ခဲ့တဲ့ ပထမဆုံးယာဉ် ဖြစ်ပါတယ်။',
      'Akatsuki launched on 20 May 2010 from Tanegashima on an H-IIA rocket. During orbit insertion on 7 December its main engine failed and it sailed past Venus. Engineers waited five years for the spacecraft and Venus to meet again.\n\nOn 7 December 2015 — exactly five years later — small steering thrusters fired for 20 minutes and captured it into orbit. The orbit was wider than planned but allowed long, continuous views of the clouds. Its ultraviolet and infrared cameras revealed the super-rotating winds, a giant stationary wave over the mountains, and changing cloud patterns.\n\nIn April 2024 an attitude-control problem broke contact. After more than a year of recovery attempts, JAXA formally ended the mission on 18 September 2025. Akatsuki was Japan\'s first spacecraft to orbit another planet.',
    ),
    timeline: [
      { date: '2010-05-20', title: t('Tanegashima ကနေ လွှတ်တင်', 'Launched from Tanegashima'), body: t('H-IIA ဒုံးပျံနဲ့ သောကြာဂြိုဟ်ဆီ ထွက်ခွာပါတယ်။', 'Departed for Venus on an H-IIA rocket.') },
      { date: '2010-12-07', title: t('အင်ဂျင်ပျက်၊ ပတ်လမ်းလွဲ', 'Engine fails, orbit missed'), body: t('အဓိကအင်ဂျင် ပျက်စီးပြီး သောကြာဂြိုဟ်ကို ကျော်လွန်သွားပါတယ်။', 'Main engine failed and it sailed past Venus.') },
      { date: '2015-12-07', title: t('ဒုတိယအကြိမ် ပတ်လမ်းဝင်', 'Second-chance orbit insertion'), body: t('ငါးနှစ်အကြာမှာ ထိန်းချုပ်အင်ဂျင်လေးတွေနဲ့ ပတ်လမ်းထဲ ဝင်နိုင်ပါတယ်။', 'Five years later, steering thrusters captured it into orbit.') },
      { date: '2016-12-09', title: t('ဧရာမ လေလှိုင်းကြီး တွေ့', 'Giant stationary wave found'), body: t('တောင်တန်းတွေပေါ်မှာ ရပ်တန့်နေတဲ့ ၁၀,၀၀၀ km ရှည် လေလှိုင်းကို တွေ့ရပါတယ်။', 'A 10,000 km stationary wave found over the mountains.') },
      { date: '2018-04-01', title: t('ပုံမှန် လေ့လာမှုအဆင့်', 'Routine science phase'), body: t('တိမ်လေပြင်းတွေကို ဆက်တိုက် လေ့လာနေပါတယ်။', 'Continuous study of the super-rotating winds.') },
      { date: '2024-04-30', title: t('အဆက်အသွယ် ပြတ်', 'Contact lost'), body: t('ဦးတည်ချက်ထိန်းချုပ်မှု ပြဿနာကြောင့် ဆက်သွယ်မှု ပြတ်တောက်ပါတယ်။', 'An attitude-control problem broke communication.') },
      { date: '2025-09-18', title: t('မစ်ရှင် တရားဝင် အဆုံးသတ်', 'Mission formally ended'), body: t('JAXA က မစ်ရှင်ကို အဆုံးသတ်ကြောင်း ကြေညာပါတယ်။ ယာဉ်က ပတ်နေဆဲလို့ ယူဆရပါတယ်။', 'JAXA ended the mission; the silent craft is thought to still be in orbit.') },
    ],
    instruments: [
      { name: t('UVI ခရမ်းလွန်ကင်မရာ', 'UVI ultraviolet camera'), body: t('တိမ်ထိပ်က လေပြင်းတွေရဲ့ ရွေ့လျားပုံကို ခြေရာခံခဲ့ပါတယ်။', 'Tracked the motion of cloud-top winds.') },
      { name: t('IR1/IR2 အနီအောက်ကင်မရာများ', 'IR1/IR2 infrared cameras'), body: t('တိမ်အောက်လွှာတွေနဲ့ ညအခြမ်း အပူပုံရိပ်တွေကို ရိုက်ခဲ့ပါတယ်။', 'Imaged lower cloud layers and night-side heat.') },
      { name: t('LIR အပူကင်မရာ', 'LIR thermal camera'), body: t('တိမ်ထိပ် အပူချိန်မြေပုံ ဆွဲပြီး လေလှိုင်းတွေ ဖော်ထုတ်ခဲ့ပါတယ်။', 'Mapped cloud-top temperatures and revealed atmospheric waves.') },
      { name: t('LAC မိုးကြိုးကင်မရာ', 'LAC lightning camera'), body: t('မိုးကြိုးလျှပ်စီးကို ရှာဖွေခဲ့ပေမဲ့ အတည်ပြုနိုင်တဲ့ လျှပ်စီး မတွေ့ခဲ့ပါဘူး။', 'Searched for lightning, without a confirmed detection.') },
      { name: t('ရေဒီယိုသိပ္ပံ', 'Radio science'), body: t('လေထုအပူချိန်နဲ့ ဆာလဖျူရစ်အက်ဆစ် ပမာဏကို တိုင်းတာခဲ့ပါတယ်။', 'Measured atmospheric temperature and sulfuric-acid vapour.') },
    ],
    discoveries: [
      t('တောင်တန်းတွေပေါ်မှာ ရပ်တန့်နေတဲ့ ဧရာမ လေလှိုင်းကြီးကို ဖော်ထုတ်ခဲ့ပါတယ်။', 'Revealed a giant stationary wave over the mountains.') ,
      t('တိမ်လေပြင်းတွေရဲ့ အသေးစိတ် ရွေ့လျားပုံနဲ့ ပြောင်းလဲပုံကို မြေပုံဆွဲခဲ့ပါတယ်။', 'Mapped the detailed motion and changes of the super-rotating winds.') ,
      t('တိမ်ပုံစံတွေက နှစ်အလိုက် ပြောင်းလဲနေတာကို ပြသခဲ့ပါတယ်။', 'Showed cloud patterns changing from year to year.') ,
      t('မိုးကြိုးလျှပ်စီး အတည်ပြုနိုင်တာ မတွေ့ခဲ့တာက လျှပ်စီး ရှားပါးကြောင်း ပြသခဲ့ပါတယ်။', 'No confirmed lightning, suggesting it is rare or absent.') ,
    ],
    facts: [
      t('"Akatsuki" ဆိုတာ ဂျပန်လို "အာရုဏ်ဦး" လို့ အဓိပ္ပာယ်ရပါတယ်။', '"Akatsuki" means "dawn" in Japanese.') ,
      t('ငါးနှစ်ကြာ နေကို ပတ်ပြီးမှ ဒုတိယအကြိမ် ပတ်လမ်းဝင်နိုင်ခဲ့တာ အာကာသသမိုင်းမှာ ရှားပါးပါတယ်။', 'Entering orbit on a second try after five years is rare in space history.') ,
      t('အင်ဂျင်အဓိက မပါဘဲ သေးငယ်တဲ့ ထိန်းချုပ်အင်ဂျင်တွေနဲ့ပဲ ပတ်လမ်းဝင်ခဲ့ပါတယ်။', 'It entered orbit using only small steering thrusters, without its main engine.') ,
      t('ဂျပန်ရဲ့ အခြားဂြိုဟ်ကို ပတ်နိုင်ခဲ့တဲ့ ပထမဆုံးယာဉ် ဖြစ်ပါတယ်။', 'Japan\'s first spacecraft to orbit another planet.') ,
    ],
    model: null,
    credit: t('အချက်အလက် — JAXA / Wikipedia · 3D model နေရာ — model လာမည်', 'Information: JAXA / Wikipedia — 3D model slot, model coming'),
    sources: [
      { label: 'Wikipedia — Akatsuki (spacecraft)', url: 'https://en.wikipedia.org/wiki/Akatsuki_(spacecraft)' },
      { label: 'JAXA — Akatsuki', url: 'https://global.jaxa.jp/projects/sat/planet_c/' },
    ],
  },
  {
    id: 'pioneer-venus',
    name: t('Pioneer Venus (ပိုင်အိုနီးယား ဗီးနပ်စ်)', 'Pioneer Venus'),
    agency: t('NASA (အမေရိကန်)', 'NASA (United States)'),
    status: t('ခရီးစဉ်ပြီးဆုံး (၁၉၉၂ လေထုထဲ ဝင် ပျက်စီး)', 'Mission ended 1992 (burned up in the atmosphere)'),
    orbitLabel: t('ဘဲဥပုံပတ်လမ်း + လေထုစူးစမ်းယာဉ် ၄ စင်း', 'Elliptical orbit plus four atmosphere probes'),
    altitude: t('၁၅၀ × ၆၆,၉၀၀ km', '150 x 66,900 km'),
    period: t('၂၄ နာရီ တစ်ပတ်', '24 hours per orbit'),
    overview: t(
      'Pioneer Venus ဟာ ယာဉ်နှစ်စင်း ပါဝင်တဲ့ မစ်ရှင် ဖြစ်ပါတယ် — ပတ်လမ်းယာဉ်တစ်စင်းက ၁၉၇၈ ကနေ ၁၉၉၂ အထိ ၁၄ နှစ်ကြာ လေ့လာခဲ့ပြီး စူးစမ်းယာဉ် လေးစင်းက လေထုထဲကို ဆင်းသက်တိုင်းတာခဲ့ပါတယ်။ ပတ်လမ်းယာဉ်ရဲ့ ရေဒါက မျက်နှာပြင်အမြင့်မြေပုံကို ပထမဆုံး ဆွဲပေးခဲ့ပြီး ကုန်းမြင့်ဒေသကြီးတွေ ရှိကြောင်း ပြသခဲ့ပါတယ်။\n\nစူးစမ်းယာဉ်တွေထဲက တစ်စင်းဟာ မြေပြင်ပေါ် ဆင်းသက်ပြီးတောင် တစ်နာရီခန့် အချက်အလက် ပို့ပေးနိုင်ခဲ့ပါတယ် — အဲဒီလို လုပ်ဖို့ ဒီဇိုင်းဆွဲထားတာ မဟုတ်ပေမဲ့ပါ။',
      'Pioneer Venus was a two-part mission: an orbiter that worked from 1978 to 1992, and four probes that plunged through the atmosphere. The orbiter\'s radar made the first height map of the surface, revealing great highland regions.\n\nOne probe even kept transmitting from the surface for about an hour, though it was never designed to survive landing.',
    ),
    history: t(
      'Pioneer Venus Orbiter ကို ၁၉၇၈ မေလ ၂၀ ရက်မှာ လွှတ်တင်ခဲ့ပြီး ဒီဇင်ဘာ ၄ ရက်မှာ ပတ်လမ်းထဲ ဝင်ရောက်ခဲ့ပါတယ်။ ရက်အနည်းငယ်အကြာမှာ Multiprobe ယာဉ်က စူးစမ်းယာဉ် လေးစင်းကို လေထုထဲ လွှတ်ချခဲ့ပြီး နေ့ဘက်ရော ညဘက်ပါ နေရာတွေမှာ တိုင်းတာမှုတွေ လုပ်ခဲ့ပါတယ်။\n\nပတ်လမ်းယာဉ်က ရေဒါနဲ့ မျက်နှာပြင် အမြင့်တွေကို မြေပုံဆွဲပြီး Ishtar Terra နဲ့ Aphrodite Terra ကုန်းမြင့်ကြီးတွေကို ဖော်ထုတ်ခဲ့ပါတယ်။ တိမ်တွေ ဆာလဖျူရစ်အက်ဆစ် ဖြစ်ကြောင်း အတည်ပြုခဲ့ပြီး လေထုအပေါ်လွှာနဲ့ နေလေ အပြန်အလှန် သက်ရောက်ပုံကို လေ့လာခဲ့ပါတယ်။ စီစဉ်ထားတဲ့ သက်တမ်း ရှစ်လကို ကျော်လွန်ပြီး ၁၄ နှစ်ကြာ အလုပ်လုပ်ခဲ့ပါတယ်။\n\n၁၉၉၂ အောက်တိုဘာမှာ လောင်စာ ကုန်သွားပြီး လေထုထဲ ဝင်ရောက် ပျက်စီးသွားခဲ့ပါတယ်။ သူ့ရဲ့ မြေပုံတွေက Magellan အတွက် လမ်းခင်းပေးခဲ့ပါတယ်။',
      'The Pioneer Venus Orbiter launched on 20 May 1978 and entered orbit on 4 December. Days later the Multiprobe released four probes into the atmosphere, measuring day and night sides.\n\nThe orbiter\'s radar mapped surface heights, revealing the Ishtar Terra and Aphrodite Terra highlands. It confirmed the clouds are sulfuric acid and studied how the solar wind interacts with the upper atmosphere. Planned for eight months, it worked for 14 years.\n\nIn October 1992 it ran out of fuel and burned up in the atmosphere. Its maps paved the way for Magellan.',
    ),
    timeline: [
      { date: '1978-05-20', title: t('ပတ်လမ်းယာဉ် လွှတ်တင်', 'Orbiter launched'), body: t('Atlas-Centaur ဒုံးပျံနဲ့ ထွက်ခွာပါတယ်။', 'Departed on an Atlas-Centaur rocket.') },
      { date: '1978-08-08', title: t('Multiprobe လွှတ်တင်', 'Multiprobe launched'), body: t('စူးစမ်းယာဉ် လေးစင်း သယ်ဆောင်တဲ့ ယာဉ် လိုက်ပါလာပါတယ်။', 'The carrier with four atmosphere probes followed.') },
      { date: '1978-12-04', title: t('ပတ်လမ်းထဲ ဝင်', 'Orbit insertion'), body: t('သောကြာဂြိုဟ် ပတ်လမ်းထဲ ဝင်ရောက်ပါတယ်။', 'Entered orbit around Venus.') },
      { date: '1978-12-09', title: t('စူးစမ်းယာဉ်များ ဆင်း', 'Probes descend'), body: t('စူးစမ်းယာဉ် လေးစင်း လေထုထဲ ဆင်းသက်တိုင်းတာပါတယ်။', 'Four probes measured the atmosphere as they fell.') },
      { date: '1979-06-01', title: t('အမြင့်မြေပုံ ပထမဆုံး', 'First height map'), body: t('ရေဒါနဲ့ မျက်နှာပြင် အမြင့်မြေပုံ ဆွဲနိုင်ပါတယ်။', 'Radar produced the first topographic map.') },
      { date: '1986-02-09', title: t('Halley ကြယ်တံခွန် ကြည့်', 'Watches Halley\'s Comet'), body: t('သောကြာဂြိုဟ်ကနေ Halley ကြယ်တံခွန်ကို စောင့်ကြည့်ပါတယ်။', 'Observed Halley\'s Comet from Venus.') },
      { date: '1992-10-08', title: t('လေထုထဲ ဝင် ပျက်စီး', 'Burns up in atmosphere'), body: t('၁၄ နှစ်ကြာ အလုပ်လုပ်ပြီးနောက် မစ်ရှင် ပြီးဆုံးပါတယ်။', 'Mission ended after 14 years of work.') },
    ],
    instruments: [
      { name: t('ရေဒါအမြင့်တိုင်းကိရိယာ', 'Radar altimeter'), body: t('တိမ်တွေကို ဖောက်ပြီး မျက်နှာပြင် အမြင့်တွေကို မြေပုံဆွဲခဲ့ပါတယ်။', 'Mapped surface heights through the clouds.') },
      { name: t('ခရမ်းလွန် ပုံရိပ်ကိရိယာ', 'Ultraviolet imager'), body: t('တိမ်ထိပ်က လေပြင်းပုံစံတွေကို ရိုက်ကူးခဲ့ပါတယ်။', 'Imaged cloud-top wind patterns.') },
      { name: t('လေထုစူးစမ်းယာဉ်များ', 'Atmosphere probes'), body: t('စူးစမ်းယာဉ် လေးစင်းက ဆင်းသက်စဉ် အပူချိန်၊ ဖိအားနဲ့ ဖွဲ့စည်းပုံ တိုင်းတာခဲ့ပါတယ်။', 'Four probes measured temperature, pressure and composition while falling.') },
      { name: t('ပလာစမာနဲ့ သံလိုက်ကိရိယာများ', 'Plasma and magnetic instruments'), body: t('နေလေနဲ့ လေထု တိုက်မိပုံကို လေ့လာခဲ့ပါတယ်။', 'Studied the solar wind interaction with the atmosphere.') },
    ],
    discoveries: [
      t('မျက်နှာပြင် အမြင့်မြေပုံကို ပထမဆုံး ဆွဲနိုင်ခဲ့ပါတယ်။', 'Made the first topographic map of the surface.') ,
      t('တိမ်တွေ ဆာလဖျူရစ်အက်ဆစ် ဖြစ်ကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed the clouds are sulfuric acid.') ,
      t('ကုန်းမြင့်ဒေသကြီး Ishtar နဲ့ Aphrodite ကို ဖော်ထုတ်ခဲ့ပါတယ်။', 'Revealed the Ishtar and Aphrodite highlands.') ,
      t('လေထုဖွဲ့စည်းပုံ အသေးစိတ်ကို စူးစမ်းယာဉ်တွေက တိုင်းတာခဲ့ပါတယ်။', 'Probes measured the detailed composition of the atmosphere.') ,
    ],
    facts: [
      t('စူးစမ်းယာဉ်တစ်စင်းက မြေပြင်ပေါ်မှာ တစ်နာရီခန့် ဆက်အလုပ်လုပ်ခဲ့ပါတယ်။', 'One probe kept working on the surface for about an hour.') ,
      t('ရှစ်လ သက်တမ်းစီစဉ်ထားပေမဲ့ ၁၄ နှစ် အလုပ်လုပ်ခဲ့ပါတယ်။', 'Planned for eight months, it worked for 14 years.') ,
      t('ပတ်လမ်းယာဉ်က လည်ပတ်တည်ငြိမ်မှုနဲ့ သွားပြီး ပန်းကန်အင်တင်နာ မပါပါဘူး။', 'The orbiter was spin-stabilised and had no big dish.') ,
      t('Halley ကြယ်တံခွန်ကို သောကြာဂြိုဟ်ကနေ စောင့်ကြည့်နိုင်ခဲ့ပါတယ်။', 'It watched Halley\'s Comet from Venus.') ,
    ],
    model: null,
    credit: t('အချက်အလက် — NASA / Wikipedia · 3D model နေရာ — model လာမည်', 'Information: NASA / Wikipedia — 3D model slot, model coming'),
    sources: [
      { label: 'Wikipedia — Pioneer Venus Orbiter', url: 'https://en.wikipedia.org/wiki/Pioneer_Venus_Orbiter' },
      { label: 'NASA — Pioneer Venus', url: 'https://science.nasa.gov/mission/pioneer-venus/' },
    ],
  },
  {
    id: 'mariner-2',
    name: t('Mariner 2 (မာရီနာ ၂)', 'Mariner 2'),
    agency: t('NASA (အမေရိကန်)', 'NASA (United States)'),
    status: t('ခရီးစဉ်ပြီးဆုံး (၁၉၆၃) — နေကို ပတ်နေဆဲ', 'Mission ended 1963 — still orbiting the Sun'),
    orbitLabel: t('ဖြတ်ပျံခြင်း (flyby) တစ်ကြိမ်', 'Single flyby, never orbited'),
    altitude: t('အနီးဆုံး ၃၄,၇၇၃ km အထိ ဖြတ်ပျံ', 'Closest pass 34,773 km'),
    period: t('နေကို ၃၄၆ ရက် တစ်ပတ်', '346 days around the Sun'),
    overview: t(
      'Mariner 2 ဟာ အခြားဂြိုဟ်တစ်လုံးကို ပထမဆုံး အောင်မြင်စွာ ရောက်ရှိပြီး အချက်အလက် ပို့ပေးနိုင်ခဲ့တဲ့ အာကာသယာဉ် ဖြစ်ပါတယ်။ ၁၉၆၂ ဒီဇင်ဘာ ၁၄ ရက်မှာ သောကြာဂြိုဟ်အနီး ၃၄,၇၇၃ ကီလိုမီတာ အကွာကနေ ဖြတ်ပျံပြီး မျက်နှာပြင်က အလွန်ပူပြင်းကြောင်း၊ လေထုက ကာဗွန်ဒိုင်အောက်ဆိုဒ် အများစု ဖြစ်ကြောင်းနဲ့ သံလိုက်စက်ကွင်း မရှိကြောင်း တွေ့ရှိခဲ့ပါတယ်။\n\nအဲဒီအချိန်က လူအများက သောကြာဂြိုဟ်မှာ သမုဒ္ဒရာနဲ့ သစ်တောတွေ ရှိနိုင်တယ်လို့ မျှော်လင့်ခဲ့ကြပေမဲ့ Mariner 2 က အဲဒီအိပ်မက်ကို အဆုံးသတ်ပေးခဲ့ပါတယ်။',
      'Mariner 2 was the first spacecraft to successfully reach another planet and send back data. On 14 December 1962 it flew past Venus at 34,773 km, finding a searingly hot surface, a carbon-dioxide atmosphere and no magnetic field.\n\nMany had hoped for oceans and jungles beneath the clouds; Mariner 2 ended that dream.',
    ),
    history: t(
      'Mariner 2 ကို ၁၉၆၂ ဩဂုတ် ၂၇ ရက်မှာ Atlas-Agena ဒုံးပျံနဲ့ လွှတ်တင်ခဲ့ပါတယ်။ သူ့အမွှာ Mariner 1 ကတော့ လွှတ်တင်ပြီး စက္ကန့်ပိုင်းအတွင်း ပျက်စီးသွားခဲ့ပါတယ်။ သုံးလခွဲကြာ ခရီးမှာ ဆိုလာပြားတစ်ခု ပျက်စီးသွားပေမဲ့ ယာဉ်က ဆက်သွားနိုင်ခဲ့ပါတယ်။\n\nဒီဇင်ဘာ ၁၄ ရက်မှာ ၄၂ မိနစ်ကြာ ဖြတ်ပျံတိုင်းတာမှုမှာ မိုက်ခရိုဝေ့ဖ် ရေဒီယိုမီတာက တိမ်အောက်က မျက်နှာပြင် အပူချိန် ၄၂၅ °C ကျော် ရှိကြောင်း ပြသခဲ့ပါတယ်။ နေ့ဘက်ရော ညဘက်ပါ ပူပြင်းနေတာကြောင့် လေထုထူထပ်ပြီး အပူကို ဖြန့်ဝေနေကြောင်း သိနိုင်ခဲ့ပါတယ်။ သံလိုက်စက်ကွင်းလည်း မတွေ့ခဲ့ပါဘူး။\n\n၁၉၆၃ ဇန်နဝါရီ ၃ ရက်မှာ နောက်ဆုံး အချက်ပြမှု ရရှိခဲ့ပြီး ယာဉ်က နေပတ်လမ်းထဲမှာ အသံတိတ် ဆက်ပတ်နေဆဲ ဖြစ်ပါတယ်။',
      'Mariner 2 launched on 27 August 1962 on an Atlas-Agena rocket; its twin Mariner 1 had been destroyed seconds after launch. A solar panel failed during the three-and-a-half-month cruise, but the craft carried on.\n\nDuring the 42-minute flyby on 14 December, its microwave radiometer showed the surface beneath the clouds was hotter than 425 °C. Day and night sides were both hot, proving a thick atmosphere spreads the heat. No magnetic field was found.\n\nThe last signal came on 3 January 1963; the silent craft still orbits the Sun.',
    ),
    timeline: [
      { date: '1962-07-22', title: t('Mariner 1 ပျက်စီး', 'Mariner 1 destroyed'), body: t('အမွှာယာဉ် လွှတ်တင်ပြီး စက္ကန့်ပိုင်းအတွင်း ပျက်စီးသွားပါတယ်။', 'Its twin was destroyed seconds after launch.') },
      { date: '1962-08-27', title: t('Mariner 2 လွှတ်တင်', 'Mariner 2 launched'), body: t('Atlas-Agena ဒုံးပျံနဲ့ သောကြာဂြိုဟ်ဆီ ထွက်ခွာပါတယ်။', 'Departed for Venus on an Atlas-Agena rocket.') },
      { date: '1962-10-31', title: t('ဆိုလာပြား ပျက်စီး', 'Solar panel fails'), body: t('ဆိုလာပြားတစ်ခု ပျက်သွားပေမဲ့ ယာဉ်က ဆက်သွားနိုင်ပါတယ်။', 'One solar panel failed, but the craft carried on.') },
      { date: '1962-12-14', title: t('သောကြာဂြိုဟ် ဖြတ်ပျံ', 'Venus flyby'), body: t('၃၄,၇၇၃ km အကွာကနေ ဖြတ်ပျံပြီး အပူချိန် တိုင်းတာပါတယ်။', 'Flew past at 34,773 km and measured the heat.') },
      { date: '1963-01-03', title: t('နောက်ဆုံး အချက်ပြမှု', 'Last signal'), body: t('အဆက်အသွယ် ပြတ်တောက်ပြီး နေပတ်လမ်းထဲ ဆက်သွားပါတယ်။', 'Contact ended; it continues around the Sun.') },
    ],
    instruments: [
      { name: t('မိုက်ခရိုဝေ့ဖ် ရေဒီယိုမီတာ', 'Microwave radiometer'), body: t('တိမ်တွေကို ဖောက်ပြီး မျက်နှာပြင် အပူချိန်ကို တိုင်းတာခဲ့ပါတယ်။', 'Measured surface temperature through the clouds.') },
      { name: t('အနီအောက် ရေဒီယိုမီတာ', 'Infrared radiometer'), body: t('တိမ်ထိပ် အပူချိန်ကို တိုင်းတာခဲ့ပါတယ်။', 'Measured cloud-top temperatures.') },
      { name: t('သံလိုက်တိုင်းကိရိယာ', 'Magnetometer'), body: t('သံလိုက်စက်ကွင်း မရှိကြောင်း ပြသခဲ့ပါတယ်။', 'Showed there is no magnetic field.') },
      { name: t('နေလေကိရိယာများ', 'Solar wind instruments'), body: t('နေလေကို လမ်းတစ်လျှောက် တိုင်းတာခဲ့ပါတယ်။', 'Measured the solar wind along the way.') },
    ],
    discoveries: [
      t('မျက်နှာပြင်က ၄၂၅ °C ကျော် ပူပြင်းကြောင်း ပထမဆုံး ပြသခဲ့ပါတယ်။', 'First showed the surface is hotter than 425 °C.') ,
      t('လေထုက ကာဗွန်ဒိုင်အောက်ဆိုဒ် အများစု ဖြစ်ကြောင်း အတည်ပြုခဲ့ပါတယ်။', 'Confirmed the atmosphere is mostly carbon dioxide.') ,
      t('သံလိုက်စက်ကွင်း မရှိကြောင်း တွေ့ခဲ့ပါတယ်။', 'Found no magnetic field.') ,
      t('နေလေကို ပထမဆုံး တိုက်ရိုက် တိုင်းတာမှုတွေထဲက တစ်ခု လုပ်ခဲ့ပါတယ်။', 'Made some of the first direct solar wind measurements.') ,
    ],
    facts: [
      t('အခြားဂြိုဟ်ကို အောင်မြင်စွာ ရောက်တဲ့ ပထမဆုံးယာဉ် ဖြစ်ပါတယ်။', 'First spacecraft to successfully reach another planet.') ,
      t('အလေးချိန် ၂၀၃ ကီလိုဂရမ်ပဲ ရှိပြီး လူတစ်ယောက်ထက် နည်းနည်းပဲ လေးပါတယ်။', 'It weighed only 203 kg, little more than a person.') ,
      t('ကင်မရာ မပါပါဘူး — တိုင်းတာကိရိယာတွေပဲ ပါပါတယ်။', 'It carried no camera, only measuring instruments.') ,
      t('အခုထိ နေကို အသံတိတ် ပတ်နေဆဲ ဖြစ်ပါတယ်။', 'It still silently orbits the Sun today.') ,
    ],
    model: null,
    credit: t('အချက်အလက် — NASA / Wikipedia · 3D model နေရာ — model လာမည်', 'Information: NASA / Wikipedia — 3D model slot, model coming'),
    sources: [
      { label: 'Wikipedia — Mariner 2', url: 'https://en.wikipedia.org/wiki/Mariner_2' },
      { label: 'NASA — Mariner 2', url: 'https://science.nasa.gov/mission/mariner-2/' },
    ],
  },
];

export const VENUS_SOURCES: { label: string; url: string }[] = [
  { label: 'Wikipedia — Venus', url: 'https://en.wikipedia.org/wiki/Venus' },
  { label: 'NASA Science — Venus', url: 'https://science.nasa.gov/venus/' },
  { label: 'NASA NSSDC Venus Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html' },
  { label: 'ESA — Venus Express', url: 'https://www.esa.int/Science_Exploration/Space_Science/Venus_Express' },
  { label: 'JAXA — Akatsuki', url: 'https://global.jaxa.jp/projects/sat/planet_c/' },
  { label: 'NASA 3D Resources — Magellan', url: 'https://science.nasa.gov/3d-resources/magellan/' },
];
