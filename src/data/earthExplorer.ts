export interface Bilingual {
  my: string;
  en: string;
}

export type EarthLayerId =
  | 'atmosphere'
  | 'crust'
  | 'upper-mantle'
  | 'lower-mantle'
  | 'outer-core'
  | 'inner-core';

export interface EarthLayer {
  id: EarthLayerId;
  name: Bilingual;
  depth: Bilingual;
  thickness: Bilingual;
  composition: Bilingual;
  temperature: Bilingual;
  state: Bilingual;
  description: Bilingual;
  color: string;
  /** Outer radius as a fraction of Earth's radius (crust exaggerated). */
  outerFraction: number;
  innerFraction: number;
}

export const EARTH_LAYERS: EarthLayer[] = [
  {
    id: 'atmosphere',
    name: { my: 'လေထု', en: 'Atmosphere' },
    depth: { my: 'မျက်နှာပြင်မှ ~၁၀,၀၀၀ km အထိ ပါးပါးလေး ပျံ့နှံ့', en: 'Surface to ~10,000 km, fading into space' },
    thickness: { my: 'လေထုထုထည်၏ ၇၅% သည် ပထမ ၁၁ km အတွင်း', en: '75% of its mass lies in the first 11 km' },
    composition: { my: 'နိုက်ထရိုဂျင် ၇၈% · အောက်ဆီဂျင် ၂၁% · အာဂွန် ၀.၉%', en: 'Nitrogen 78% · Oxygen 21% · Argon 0.9%' },
    temperature: { my: '−၉၀ °C မှ ၁,၅၀၀ °C ကျော် (အလွှာအလိုက်)', en: '−90 °C to over 1,500 °C depending on layer' },
    state: { my: 'ဓာတ်ငွေ့', en: 'Gas' },
    description: {
      my: 'Troposphere တွင် ရာသီဥတု ဖြစ်ပေါ်သည်။ Stratosphere ရှိ အိုဇုန်းလွှာက ခရမ်းလွန်ရောင်ခြည်ကို ကာကွယ်ပေးပြီး Ionosphere က ရေဒီယိုလှိုင်းများကို ပြန်ဟပ်ပေးသည်။ ISS သည် Thermosphere/Exosphere နယ်နိမိတ်အနီးတွင် ပတ်နေသည်။',
      en: 'Weather happens in the troposphere. The ozone layer in the stratosphere shields us from ultraviolet light, the ionosphere reflects radio waves, and the ISS orbits near the thermosphere–exosphere boundary.',
    },
    color: '#7dd3fc',
    outerFraction: 1.06,
    innerFraction: 1.0,
  },
  {
    id: 'crust',
    name: { my: 'အပေါ်ယံလွှာ', en: 'Crust' },
    depth: { my: '၀–၇၀ km', en: '0–70 km' },
    thickness: { my: 'သမုဒ္ဒရာအောက်တွင် ၅–၁၀ km · တိုက်များအောက်တွင် ၃၀–၇၀ km', en: '5–10 km under oceans · 30–70 km under continents' },
    composition: { my: 'ဆီလီကွန်၊ အောက်ဆီဂျင်၊ အလူမီနီယမ်၊ သံ ပါဝင်သော ကျောက်များ', en: 'Silicate rocks rich in silicon, oxygen, aluminium and iron' },
    temperature: { my: 'မျက်နှာပြင် ~၁၅ °C မှ အောက်ခြေ ~၄၀၀ °C', en: '~15 °C at the surface to ~400 °C at its base' },
    state: { my: 'အစိုင်အခဲ', en: 'Solid' },
    description: {
      my: 'ကျွန်ုပ်တို့ နေထိုင်သော အခွံပါးလေးဖြစ်သည်။ လူသားတို့ အနက်ဆုံး တူးဖော်နိုင်ခဲ့သည်မှာ ~၁၂ km သာရှိပြီး ကမ္ဘာ့အချင်း၏ ၀.၂% ပင် မရှိသေးပါ။',
      en: 'The thin shell we live on. The deepest hole humans have ever drilled is only about 12 km — not even 0.2% of the way to the centre.',
    },
    color: '#b45309',
    outerFraction: 1.0,
    innerFraction: 0.955,
  },
  {
    id: 'upper-mantle',
    name: { my: 'အပေါ်မန်တယ်လွှာ', en: 'Upper Mantle' },
    depth: { my: '~၇၀–၆၆၀ km', en: '~70–660 km' },
    thickness: { my: '~၅၉၀ km', en: '~590 km' },
    composition: { my: 'သံနှင့် မဂ္ဂနီဆီယမ် ကြွယ်ဝသော silicate ကျောက်များ (peridotite)', en: 'Iron- and magnesium-rich silicate rock (peridotite)' },
    temperature: { my: '~၅၀၀–၁,၆၀၀ °C', en: '~500–1,600 °C' },
    state: { my: 'အစိုင်အခဲ၊ သို့သော် အလွန်နှေးကွေးစွာ စီးဆင်းနိုင်', en: 'Solid, but able to flow extremely slowly' },
    description: {
      my: 'Asthenosphere ဟုခေါ်သော ပျော့ပျောင်းသည့်အပိုင်းအပေါ်တွင် တိုက်ချပ်ပြားများ ရွေ့လျားနေပြီး ငလျင်နှင့် မီးတောင်များ ဖြစ်ပေါ်စေသည်။',
      en: 'Tectonic plates ride on its softer asthenosphere region; their motion drives earthquakes, volcanoes and mountain building.',
    },
    color: '#ea580c',
    outerFraction: 0.955,
    innerFraction: 0.896,
  },
  {
    id: 'lower-mantle',
    name: { my: 'အောက်မန်တယ်လွှာ', en: 'Lower Mantle' },
    depth: { my: '၆၆၀–၂,၉၀၀ km', en: '660–2,900 km' },
    thickness: { my: '~၂,၂၄၀ km', en: '~2,240 km' },
    composition: { my: 'ဖိအားအလွန်မြင့်သော silicate သတ္တုပုံစံများ (bridgmanite)', en: 'High-pressure silicate minerals such as bridgmanite' },
    temperature: { my: '~၁,၆၀၀–၃,၇၀၀ °C', en: '~1,600–3,700 °C' },
    state: { my: 'အစိုင်အခဲ၊ နှစ်သန်းချီ၍ နှေးကွေးစွာ လည်ပတ်စီးဆင်း', en: 'Solid, convecting slowly over millions of years' },
    description: {
      my: 'ကမ္ဘာ့ထုထည်၏ အများစုကို ဖွဲ့စည်းထားသည်။ အပူစီးဆင်းမှုက တိုက်ချပ်ပြားရွေ့လျားမှု၏ အင်ဂျင်ဖြစ်ပြီး နစ်မြုပ်သွားသော ရှေးသမုဒ္ဒရာကြမ်းပြင်များပင် ဤနေရာအထိ ရောက်ရှိနိုင်သည်။',
      en: 'It makes up most of Earth\u2019s volume. Its slow convection is the engine of plate tectonics, and slabs of ancient ocean floor can sink this deep.',
    },
    color: '#dc2626',
    outerFraction: 0.896,
    innerFraction: 0.546,
  },
  {
    id: 'outer-core',
    name: { my: 'အပြင်အူတိုင်', en: 'Outer Core' },
    depth: { my: '၂,၉၀၀–၅,၁၅၀ km', en: '2,900–5,150 km' },
    thickness: { my: '~၂,၂၅၀ km', en: '~2,250 km' },
    composition: { my: 'အရည်ပျော် သံနှင့် နီကယ် (ဆာလဖာ၊ အောက်ဆီဂျင် အနည်းငယ်)', en: 'Liquid iron and nickel, with some sulfur and oxygen' },
    temperature: { my: '~၄,၀၀၀–၅,၀၀၀ °C', en: '~4,000–5,000 °C' },
    state: { my: 'အရည်', en: 'Liquid' },
    description: {
      my: 'လျှပ်စစ်စီးကူးသော သံအရည်များ လည်ပတ်စီးဆင်းမှုက ကမ္ဘာ့သံလိုက်စက်ကွင်းကို ဖန်တီးပေးပြီး နေလေပြင်းနှင့် အာကာသရောင်ခြည်များမှ သက်ရှိများကို ကာကွယ်ပေးသည်။',
      en: 'Churning electrically conducting liquid iron generates Earth\u2019s magnetic field, which shields life from the solar wind and cosmic radiation.',
    },
    color: '#f59e0b',
    outerFraction: 0.546,
    innerFraction: 0.191,
  },
  {
    id: 'inner-core',
    name: { my: 'အတွင်းအူတိုင်', en: 'Inner Core' },
    depth: { my: '၅,၁၅၀–၆,၃၇၁ km (ဗဟိုချက်)', en: '5,150–6,371 km (the centre)' },
    thickness: { my: 'အချင်း ~၁,၂၂၀ km (လနှင့် နီးပါးတူ)', en: 'Radius ~1,220 km (about the size of the Moon)' },
    composition: { my: 'သံနှင့် နီကယ် သတ္တုစပ်', en: 'Iron–nickel alloy' },
    temperature: { my: '~၅,၄၀၀ °C (နေမျက်နှာပြင်နှင့် နီးပါး)', en: '~5,400 °C, about as hot as the Sun\u2019s surface' },
    state: { my: 'အစိုင်အခဲ (ဖိအားကြောင့်)', en: 'Solid, held so by immense pressure' },
    description: {
      my: 'နေမျက်နှာပြင်လောက် ပူနေသော်လည်း အလွန်မြင့်သော ဖိအားကြောင့် အစိုင်အခဲ ဖြစ်နေသည်။ ဖြည်းဖြည်းချင်း ကြီးထွားလာနေပြီး ထိုဖြစ်စဉ်က သံလိုက်စက်ကွင်းကို အားဖြည့်ပေးသည်။',
      en: 'As hot as the Sun\u2019s surface, yet solid because of crushing pressure. It slowly grows as iron crystallises, helping power the magnetic field.',
    },
    color: '#fde68a',
    outerFraction: 0.191,
    innerFraction: 0,
  },
];

export type SatelliteCategoryId =
  | 'stations'
  | 'telescopes'
  | 'navigation'
  | 'weather'
  | 'communications'
  | 'observation';

export interface SatelliteCategory {
  id: SatelliteCategoryId;
  name: Bilingual;
  description: Bilingual;
  color: string;
}

export const SATELLITE_CATEGORIES: SatelliteCategory[] = [
  {
    id: 'stations',
    name: { my: 'အာကာသစခန်းများ', en: 'Space stations' },
    description: { my: 'လူသားများ နေထိုင်အလုပ်လုပ်သော စခန်းများ', en: 'Crewed stations where people live and work' },
    color: '#fbbf24',
  },
  {
    id: 'telescopes',
    name: { my: 'အာကာသတယ်လီစကုပ်များ', en: 'Space telescopes' },
    description: { my: 'လေထုအထက်မှ စကြဝဠာကို ကြည့်ရှုသည်', en: 'Observing the universe above the atmosphere' },
    color: '#c4b5fd',
  },
  {
    id: 'navigation',
    name: { my: 'လမ်းညွှန် (GPS)', en: 'Navigation (GPS)' },
    description: { my: 'အလယ်ပတ်လမ်း (MEO) မှ တည်နေရာ ပြသသည်', en: 'Positioning from medium Earth orbit (MEO)' },
    color: '#34d399',
  },
  {
    id: 'weather',
    name: { my: 'ရာသီဥတု', en: 'Weather' },
    description: { my: 'ပထဝီတည်ငြိမ်ပတ်လမ်း (GEO) မှ ကမ္ဘာကို စောင့်ကြည့်သည်', en: 'Watching Earth from geostationary orbit (GEO)' },
    color: '#38bdf8',
  },
  {
    id: 'communications',
    name: { my: 'ဆက်သွယ်ရေး / Starlink', en: 'Communications / Starlink' },
    description: { my: 'နိမ့်ပတ်လမ်း (LEO) ဂြိုဟ်တုအစုအဝေးများ', en: 'Low Earth orbit (LEO) constellations' },
    color: '#f472b6',
  },
  {
    id: 'observation',
    name: { my: 'ကမ္ဘာလေ့လာရေး', en: 'Earth observation' },
    description: { my: 'မြေပြင်၊ သမုဒ္ဒရာနှင့် ရာသီဥတုပြောင်းလဲမှုကို တိုင်းတာသည်', en: 'Measuring land, oceans and climate change' },
    color: '#a3e635',
  },
];

export interface Satellite {
  id: string;
  name: Bilingual;
  year: number;
  operator: Bilingual;
  category: SatelliteCategoryId;
  purpose: Bilingual;
  orbit: Bilingual;
  altitudeKm: number | null;
  status: Bilingual;
  history: Bilingual;
  color: string;
}

export const SATELLITES: Satellite[] = [
  {
    id: 'sputnik-1',
    name: { my: 'Sputnik 1', en: 'Sputnik 1' },
    year: 1957,
    operator: { my: 'ဆိုဗီယက်ယူနီယံ', en: 'Soviet Union' },
    category: 'observation',
    purpose: { my: 'ကမ္ဘာကို ပတ်သော ပထမဆုံး လူလုပ်အရာဝတ္ထု', en: 'First human-made object to orbit Earth' },
    orbit: { my: 'LEO၊ ~၉၆ မိနစ်လျှင် တစ်ပတ်', en: 'LEO, one orbit every ~96 minutes' },
    altitudeKm: 577,
    status: { my: '၁၉၅၈ တွင် လေထုထဲ ပြန်ဝင်လောင်ကျွမ်းခဲ့သည်', en: 'Burned up on re-entry in 1958' },
    history: {
      my: 'အချင်း ၅၈ cm ရှိသော သတ္တုလုံးလေးက "ဘီပ် ဘီပ်" အချက်ပြသံကို လွှင့်ခဲ့သည်။ ၎င်း၏ အောင်မြင်မှုက အာကာသခေတ်ကို စတင်စေပြီး အမေရိကန်ကို NASA တည်ထောင်ရန် တွန်းအားပေးခဲ့သည်။',
      en: 'A 58 cm metal sphere broadcasting a simple "beep beep". Its success began the Space Age and pushed the United States to create NASA.',
    },
    color: '#e2e8f0',
  },
  {
    id: 'explorer-1',
    name: { my: 'Explorer 1', en: 'Explorer 1' },
    year: 1958,
    operator: { my: 'အမေရိကန် (အမေရိကန်စစ်တပ် / JPL)', en: 'USA (US Army / JPL)' },
    category: 'observation',
    purpose: { my: 'အမေရိကန်၏ ပထမဆုံး ဂြိုဟ်တု၊ အာကာသသိပ္ပံ တိုင်းတာမှု', en: 'First US satellite; space science measurements' },
    orbit: { my: 'LEO (ဘဲဥပုံပတ်လမ်း)', en: 'LEO (elliptical)' },
    altitudeKm: 2550,
    status: { my: '၁၉၇၀ တွင် လေထုထဲ ပြန်ဝင်ခဲ့သည်', en: 'Re-entered in 1970' },
    history: {
      my: 'Sputnik အပြီး ၄ လ အကြာတွင် လွှတ်တင်ခဲ့ပြီး ကမ္ဘာပတ်လည်ရှိ ရောင်ခြည်ခါးပတ် (Van Allen belts) ကို ရှာဖွေတွေ့ရှိခဲ့သည်။',
      en: 'Launched four months after Sputnik, it discovered the Van Allen radiation belts surrounding Earth.',
    },
    color: '#93c5fd',
  },
  {
    id: 'telstar-1',
    name: { my: 'Telstar 1', en: 'Telstar 1' },
    year: 1962,
    operator: { my: 'AT&T / Bell Labs (အမေရိကန်)', en: 'AT&T / Bell Labs (USA)' },
    category: 'communications',
    purpose: { my: 'ပထမဆုံး တက်ကြွသော ဆက်သွယ်ရေးဂြိုဟ်တု', en: 'First active communications satellite' },
    orbit: { my: 'LEO/MEO ဘဲဥပုံပတ်လမ်း', en: 'Elliptical LEO/MEO' },
    altitudeKm: 5632,
    status: { my: 'အလုပ်မလုပ်တော့သော်လည်း ပတ်လမ်းတွင် ရှိနေဆဲ', en: 'Inactive, still in orbit' },
    history: {
      my: 'အတ္တလန္တိတ်သမုဒ္ဒရာကို ဖြတ်၍ ပထမဆုံး တိုက်ရိုက်ရုပ်မြင်သံကြား ထုတ်လွှင့်မှုကို ပြုလုပ်ခဲ့ပြီး ကမ္ဘာလုံးဆိုင်ရာ ဆက်သွယ်ရေးခေတ်ကို ဖွင့်လှစ်ခဲ့သည်။',
      en: 'It carried the first live transatlantic television broadcast, opening the era of global satellite communications.',
    },
    color: '#f9a8d4',
  },
  {
    id: 'early-bird',
    name: { my: 'Early Bird (Intelsat I)', en: 'Early Bird (Intelsat I)' },
    year: 1965,
    operator: { my: 'Intelsat (နိုင်ငံတကာ)', en: 'Intelsat (international)' },
    category: 'communications',
    purpose: { my: 'ပထမဆုံး စီးပွားဖြစ် ပထဝီတည်ငြိမ် ဆက်သွယ်ရေးဂြိုဟ်တု', en: 'First commercial geostationary communications satellite' },
    orbit: { my: 'GEO၊ အီကွေတာအထက်', en: 'GEO, above the equator' },
    altitudeKm: 35786,
    status: { my: 'အလုပ်မလုပ်တော့သော်လည်း GEO ပတ်လမ်းတွင် ရှိနေဆဲ', en: 'Inactive, still in GEO' },
    history: {
      my: 'ကမ္ဘာလည်ပတ်မှုနှင့် အတူတူ လည်နေသောကြောင့် ကောင်းကင်တွင် တစ်နေရာတည်း ရပ်နေသကဲ့သို့ ဖြစ်ပြီး ဖုန်းနှင့် ရုပ်မြင်သံကြားကို သမုဒ္ဒရာဖြတ် ဆက်သွယ်ပေးခဲ့သည်။',
      en: 'Moving with Earth\u2019s rotation, it appeared fixed in the sky and relayed phone calls and television across the Atlantic.',
    },
    color: '#fda4af',
  },
  {
    id: 'landsat-1',
    name: { my: 'Landsat 1', en: 'Landsat 1' },
    year: 1972,
    operator: { my: 'NASA / USGS (အမေရိကန်)', en: 'NASA / USGS (USA)' },
    category: 'observation',
    purpose: { my: 'ကမ္ဘာ့မြေပြင်ကို စနစ်တကျ ဓာတ်ပုံရိုက်ခြင်း', en: 'Systematic imaging of Earth\u2019s land surface' },
    orbit: { my: 'LEO၊ ဝင်ရိုးစွန်းနီးပါးပတ်လမ်း', en: 'LEO, near-polar orbit' },
    altitudeKm: 917,
    status: { my: '၁၉၇၈ တွင် အလုပ်ရပ်ဆိုင်းခဲ့သည်', en: 'Retired in 1978' },
    history: {
      my: 'စိုက်ပျိုးရေး၊ သစ်တောနှင့် မြို့ပြပြန့်ပွားမှုကို အာကာသမှ စောင့်ကြည့်နိုင်ကြောင်း ပြသခဲ့ပြီး ယနေ့အထိ ဆက်လက်လည်ပတ်နေသော Landsat အစီအစဉ်ကို စတင်ခဲ့သည်။',
      en: 'It proved farms, forests and growing cities could be monitored from space, starting the Landsat programme that still operates today.',
    },
    color: '#bef264',
  },
  {
    id: 'navstar-gps',
    name: { my: 'Navstar / GPS', en: 'Navstar / GPS' },
    year: 1978,
    operator: { my: 'အမေရိကန် လေတပ် / အာကာသတပ်', en: 'US Air Force / Space Force' },
    category: 'navigation',
    purpose: { my: 'ကမ္ဘာတစ်ဝန်း တည်နေရာနှင့် အချိန် တိကျစွာ ပြသခြင်း', en: 'Precise worldwide positioning and timing' },
    orbit: { my: 'MEO၊ ဂြိုဟ်တု ၂၄ စင်းကျော် အစုအဝေး', en: 'MEO constellation of 24+ satellites' },
    altitudeKm: 20200,
    status: { my: 'အလုပ်လုပ်နေဆဲ၊ ဖုန်းတိုင်းနီးပါး အသုံးပြုသည်', en: 'Operational; used by nearly every phone' },
    history: {
      my: 'စစ်ရေးအတွက် စတင်ခဲ့သော်လည်း ၂၀၀၀ ပြည့်နှစ်တွင် အရပ်ဘက်အသုံးပြုမှုအတွက် အပြည့်အဝ ဖွင့်ပေးခဲ့သည်။ ယနေ့ မြေပုံ၊ ဘဏ်လုပ်ငန်းနှင့် လေယာဉ်ပျံသန်းမှုများက ၎င်း၏ အချိန်အချက်ပြမှုအပေါ် မှီခိုနေသည်။',
      en: 'Built for the military, it was fully opened to civilians in 2000. Today maps, banking and aviation all depend on its timing signals.',
    },
    color: '#6ee7b7',
  },
  {
    id: 'goes',
    name: { my: 'GOES ရာသီဥတုဂြိုဟ်တုများ', en: 'GOES weather satellites' },
    year: 1975,
    operator: { my: 'NOAA / NASA (အမေရိကန်)', en: 'NOAA / NASA (USA)' },
    category: 'weather',
    purpose: { my: 'မုန်တိုင်းနှင့် ရာသီဥတုကို အဆက်မပြတ် စောင့်ကြည့်ခြင်း', en: 'Continuous storm and weather monitoring' },
    orbit: { my: 'GEO၊ အမေရိကားတိုက်အထက်', en: 'GEO, above the Americas' },
    altitudeKm: 35786,
    status: { my: 'GOES-16/18/19 တို့ အလုပ်လုပ်နေဆဲ', en: 'GOES-16/18/19 operational' },
    history: {
      my: 'ပထမဆုံး GOES-1 ကို ၁၉၇၅ တွင် လွှတ်တင်ခဲ့သည်။ ယနေ့ GOES ဂြိုဟ်တုများသည် မိနစ်ပိုင်းအတွင်း ကမ္ဘာ့ပုံရိပ်အသစ်များ ပေးပို့ပြီး ဟာရီကိန်းမုန်တိုင်း သတိပေးချက်များကို ကယ်တင်ပေးသည်။',
      en: 'GOES-1 launched in 1975. Today\u2019s GOES satellites send fresh images every few minutes and underpin hurricane warnings that save lives.',
    },
    color: '#7dd3fc',
  },
  {
    id: 'hubble',
    name: { my: 'Hubble အာကာသတယ်လီစကုပ်', en: 'Hubble Space Telescope' },
    year: 1990,
    operator: { my: 'NASA / ESA', en: 'NASA / ESA' },
    category: 'telescopes',
    purpose: { my: 'လေထုအထက်မှ စကြဝဠာကို ကြည်လင်စွာ ကြည့်ရှုခြင်း', en: 'Sharp views of the universe above the atmosphere' },
    orbit: { my: 'LEO', en: 'LEO' },
    altitudeKm: 535,
    status: { my: 'အလုပ်လုပ်နေဆဲ (၂၀၂၆)', en: 'Still operating (2026)' },
    history: {
      my: 'အစပိုင်းတွင် မှန်ဘီလူးချို့ယွင်းချက်ကြောင့် ပုံများ မှုန်ဝါးခဲ့သော်လည်း ၁၉၉၃ တွင် အာကာသယာဉ်မှူးများက ပြုပြင်ပေးခဲ့သည်။ ထို့နောက် စကြဝဠာ၏ အသက်နှင့် ဂြိုဟ်များအကြောင်း အသိပညာကို ပြောင်းလဲပေးခဲ့သည်။',
      en: 'A flawed mirror blurred its first images, but astronauts repaired it in 1993. It went on to transform our knowledge of the universe\u2019s age and of planets.',
    },
    color: '#c4b5fd',
  },
  {
    id: 'iss',
    name: { my: 'နိုင်ငံတကာ အာကာသစခန်း (ISS)', en: 'International Space Station (ISS)' },
    year: 1998,
    operator: { my: 'NASA · Roscosmos · ESA · JAXA · CSA', en: 'NASA · Roscosmos · ESA · JAXA · CSA' },
    category: 'stations',
    purpose: { my: 'လူသားများ အမြဲနေထိုင်ပြီး သုတေသနပြုလုပ်သော ဓာတ်ခွဲခန်း', en: 'Permanently crewed research laboratory' },
    orbit: { my: 'LEO၊ ၉၃ မိနစ်လျှင် တစ်ပတ်၊ တစ်နေ့လျှင် ၁၆ ကြိမ် နေထွက်မြင်ရ', en: 'LEO, one orbit every 93 minutes; 16 sunrises a day' },
    altitudeKm: 420,
    status: { my: 'အလုပ်လုပ်နေဆဲ၊ ၂၀၀၀ ပြည့်နှစ်မှ စတင် လူအမြဲနေထိုင်', en: 'Operational; continuously crewed since 2000' },
    history: {
      my: '၁၉၉၈ တွင် ပထမဆုံး အစိတ်အပိုင်း Zarya ကို လွှတ်တင်ခဲ့ပြီး နိုင်ငံ ၅ ခု၏ အာကာသအဖွဲ့အစည်းများက အစိတ်အပိုင်း ၄၀ ကျော်ကို အာကာသထဲတွင် ဆက်စပ်တည်ဆောက်ခဲ့သည်။ ဘောလုံးကွင်းအရွယ်ရှိပြီး လူသားတို့ တည်ဆောက်ခဲ့သမျှ အကြီးဆုံး အာကာသအရာဝတ္ထုဖြစ်သည်။',
      en: 'Its first module, Zarya, launched in 1998. Five space agencies assembled 40+ pieces in orbit into a football-field-sized station — the largest human-made object in space.',
    },
    color: '#fbbf24',
  },
  {
    id: 'tiangong',
    name: { my: 'Tiangong အာကာသစခန်း', en: 'Tiangong Space Station' },
    year: 2021,
    operator: { my: 'တရုတ် (CMSA)', en: 'China (CMSA)' },
    category: 'stations',
    purpose: { my: 'တရုတ်၏ အမြဲနေထိုင်နိုင်သော အာကာသစခန်း', en: 'China\u2019s permanently crewed space station' },
    orbit: { my: 'LEO', en: 'LEO' },
    altitudeKm: 390,
    status: { my: 'အလုပ်လုပ်နေဆဲ၊ ၂၀၂၂ တွင် တည်ဆောက်ပြီးစီး', en: 'Operational; assembly completed in 2022' },
    history: {
      my: '"ကောင်းကင်နန်းတော်" ဟု အဓိပ္ပာယ်ရသော Tiangong ကို module ၃ ခုဖြင့် တည်ဆောက်ခဲ့ပြီး ISS ပြီးလျှင် ဒုတိယမြောက် အမြဲလူနေထိုင်သော စခန်းဖြစ်သည်။',
      en: 'Tiangong, meaning "Heavenly Palace", was built from three modules and is the second permanently crewed station after the ISS.',
    },
    color: '#f59e0b',
  },
  {
    id: 'starlink',
    name: { my: 'Starlink ဂြိုဟ်တုအစုအဝေး', en: 'Starlink constellation' },
    year: 2019,
    operator: { my: 'SpaceX (အမေရိကန်)', en: 'SpaceX (USA)' },
    category: 'communications',
    purpose: { my: 'ကမ္ဘာတစ်ဝန်း အင်တာနက် ဝန်ဆောင်မှု', en: 'Worldwide internet service' },
    orbit: { my: 'LEO၊ ဂြိုဟ်တုထောင်ချီ', en: 'LEO, thousands of satellites' },
    altitudeKm: 550,
    status: { my: 'အလုပ်လုပ်နေဆဲ၊ ဆက်လက်တိုးချဲ့နေသည်', en: 'Operational and growing' },
    history: {
      my: 'ဂြိုဟ်တုအသေးစားထောင်ချီကို အစုအဝေးဖြင့် လွှတ်တင်သော နည်းလမ်းသစ်ကို ပြသခဲ့သည်။ အဝေးဒေသများသို့ အင်တာနက် ရောက်ရှိစေသော်လည်း ကောင်းကင်ကြည့်ရှုမှုနှင့် အာကာသအမှိုက်များအကြောင်း ဆွေးနွေးမှုများလည်း ဖြစ်ပေါ်စေသည်။',
      en: 'It pioneered launching thousands of small satellites as one constellation — bringing internet to remote areas while raising debates about sky brightness and space debris.',
    },
    color: '#f472b6',
  },
  {
    id: 'landsat-9',
    name: { my: 'Landsat 9', en: 'Landsat 9' },
    year: 2021,
    operator: { my: 'NASA / USGS (အမေရိကန်)', en: 'NASA / USGS (USA)' },
    category: 'observation',
    purpose: { my: 'မြေပြင်ပြောင်းလဲမှုနှင့် ရာသီဥတုကို စောင့်ကြည့်ခြင်း', en: 'Monitoring land change and climate' },
    orbit: { my: 'LEO၊ ဝင်ရိုးစွန်းနီးပါး၊ ၈ ရက်လျှင် ကမ္ဘာတစ်ဝန်း', en: 'LEO, near-polar; images Earth every 8 days' },
    altitudeKm: 705,
    status: { my: 'အလုပ်လုပ်နေဆဲ', en: 'Operational' },
    history: {
      my: 'Landsat 1 မှ စတင်ခဲ့သော နှစ်ပေါင်း ၅၀ ကျော် မှတ်တမ်းကို ဆက်လက်ထိန်းသိမ်းထားပြီး သစ်တောဆုံးရှုံးမှုနှင့် မြစ်ချောင်းပြောင်းလဲမှုများကို နှိုင်းယှဉ်လေ့လာနိုင်စေသည်။',
      en: 'It continues the 50-year Landsat record begun in 1972, letting scientists compare forests, rivers and cities across decades.',
    },
    color: '#a3e635',
  },
];

export const SATELLITE_BY_ID: Record<string, Satellite> = Object.fromEntries(
  SATELLITES.map((satellite) => [satellite.id, satellite]),
);

export type SatelliteLayerState = Record<SatelliteCategoryId, boolean>;

export const DEFAULT_SATELLITE_LAYERS: SatelliteLayerState = {
  stations: true,
  telescopes: true,
  navigation: true,
  weather: true,
  communications: true,
  observation: true,
};

export interface StationFacts {
  size: Bilingual;
  mass: Bilingual;
  crew: Bilingual;
  highlight: Bilingual;
}

/** Extra facts shown big in Earth Detailed Mode when a station is focused. */
export const STATION_FACTS: Record<string, StationFacts> = {
  iss: {
    size: { my: 'အလျား ၁၀၉ m · အနံ ၇၃ m (ဘောလုံးကွင်းအရွယ်)', en: '109 m long · 73 m wide (football-field sized)' },
    mass: { my: '~၄၂၀ တန်', en: '~420 tonnes' },
    crew: { my: 'ပုံမှန် ၇ ဦး (အမေရိကန်၊ ရုရှား၊ ဥရောပ၊ ဂျပန်၊ ကနေဒါ)', en: 'Typically 7 crew (US, Russia, Europe, Japan, Canada)' },
    highlight: {
      my: 'တစ်စက္ကန့်လျှင် ၇.၆၆ km နှုန်းဖြင့် ပျံသန်းနေပြီး ၉၃ မိနစ်လျှင် ကမ္ဘာတစ်ပတ် ပြည့်သည်။ နေထွက်ကို တစ်နေ့လျှင် ၁၆ ကြိမ် မြင်ရသည်။',
      en: 'It flies at 7.66 km per second, circling Earth every 93 minutes and seeing 16 sunrises a day.',
    },
  },
  tiangong: {
    size: { my: 'အလျား ~၅၅ m (T ပုံစံ module ၃ ခု)', en: '~55 m across (three modules in a T shape)' },
    mass: { my: '~၁၀၀ တန်', en: '~100 tonnes' },
    crew: { my: 'ပုံမှန် ၃ ဦး (တရုတ် အာကာသယာဉ်မှူးများ)', en: 'Typically 3 crew (Chinese taikonauts)' },
    highlight: {
      my: '"ကောင်းကင်နန်းတော်" ဟု အဓိပ္ပာယ်ရပြီး တရုတ်နိုင်ငံက ကိုယ်တိုင်တည်ဆောက်ခဲ့သော အမြဲလူနေထိုင်နိုင်သည့် အာကာသစခန်းဖြစ်သည်။',
      en: 'Its name means "Heavenly Palace". China built it independently as a permanently crewed station.',
    },
  },
  hubble: {
    size: { my: 'အလျား ၁၃.၂ m · မှန်ဘီလူးအချင်း ၂.၄ m', en: '13.2 m long · 2.4 m primary mirror' },
    mass: { my: '~၁၁ တန်', en: '~11 tonnes' },
    crew: { my: 'လူမပါ — မြေပြင်မှ ထိန်းချုပ်သည်', en: 'Uncrewed — controlled from the ground' },
    highlight: {
      my: '၁၉၉၀ မှ စတင်၍ စကြဝဠာ၏ အနက်ရှိုင်းဆုံးပုံရိပ်များကို ရိုက်ကူးခဲ့ပြီး အာကာသယာဉ်မှူးများက ၅ ကြိမ် သွားရောက်ပြုပြင်ခဲ့သည်။',
      en: 'Since 1990 it has taken some of the deepest images of the universe; astronauts serviced it five times.',
    },
  },
};

export const DETAIL_STATION_IDS = ['iss', 'tiangong', 'hubble'] as const;

/** Earth study modes: interior only, Earth-centred orbit, stations only. */
export type EarthDetailTab = 'interior' | 'orbit' | 'stations';

export interface OrbitCraft {
  id: string;
  category: SatelliteCategoryId;
  /** Mean altitude above Earth's surface, km. */
  altitudeKm: number;
  /** Orbital period in days. */
  periodDays: number;
  periodLabel: Bilingual;
  inclinationDeg: number;
  /** Scene orbit radius in Earth radii (compressed, educational scale). */
  sceneRadius: number;
  /** True when a v1.6 deep-history spacecraft entry exists. */
  hasDeepHistory: boolean;
}

/**
 * Named craft shown orbiting Earth in the Earth Orbit view. ISS, Tiangong
 * and Hubble use real 3D models; the others are representative markers for
 * their constellation/shell (Landsat 9, one GPS, one GOES, one Starlink).
 * Scene radii are compressed so the GEO ring fits a portrait phone frame
 * with Earth large in the centre; real altitudes are shown in the panel.
 */
export const ORBIT_CRAFT: OrbitCraft[] = [
  {
    id: 'iss', category: 'stations', altitudeKm: 420, periodDays: 0.0646,
    periodLabel: { my: '~၉၃ မိနစ်', en: '~93 minutes' },
    inclinationDeg: 51.6, sceneRadius: 1.48, hasDeepHistory: true,
  },
  {
    id: 'tiangong', category: 'stations', altitudeKm: 390, periodDays: 0.0632,
    periodLabel: { my: '~၉၁ မိနစ်', en: '~91 minutes' },
    inclinationDeg: 41.5, sceneRadius: 1.58, hasDeepHistory: true,
  },
  {
    id: 'hubble', category: 'telescopes', altitudeKm: 535, periodDays: 0.066,
    periodLabel: { my: '~၉၅ မိနစ်', en: '~95 minutes' },
    inclinationDeg: 28.5, sceneRadius: 1.72, hasDeepHistory: true,
  },
  {
    id: 'starlink', category: 'communications', altitudeKm: 550, periodDays: 0.066,
    periodLabel: { my: '~၉၅ မိနစ်', en: '~95 minutes' },
    inclinationDeg: 53, sceneRadius: 1.54, hasDeepHistory: false,
  },
  {
    id: 'landsat-9', category: 'observation', altitudeKm: 705, periodDays: 0.0688,
    periodLabel: { my: '~၉၉ မိနစ်', en: '~99 minutes' },
    inclinationDeg: 98.2, sceneRadius: 1.84, hasDeepHistory: false,
  },
  {
    id: 'navstar-gps', category: 'navigation', altitudeKm: 20200, periodDays: 0.4986,
    periodLabel: { my: '~၁၁ နာရီ ၅၈ မိနစ်', en: '~11 h 58 min' },
    inclinationDeg: 55, sceneRadius: 2.2, hasDeepHistory: false,
  },
  {
    id: 'goes', category: 'weather', altitudeKm: 35786, periodDays: 0.9973,
    periodLabel: { my: '၂၃ နာရီ ၅၆ မိနစ် (ကမ္ဘာနှင့် အတူလည်)', en: '23 h 56 min (turns with Earth)' },
    inclinationDeg: 0, sceneRadius: 2.72, hasDeepHistory: false,
  },
];

export const ORBIT_CRAFT_BY_ID: Record<string, OrbitCraft> = Object.fromEntries(
  ORBIT_CRAFT.map((craft) => [craft.id, craft]),
);
