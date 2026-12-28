import type { LocalizedText } from './spacecraftContent';
const t=(my:string,en:string):LocalizedText=>({my,en});
export interface GeoFeature{name:string;kind:LocalizedText;detail:LocalizedText;pos:[number,number,number]}
const f=(name:string,kind:[string,string],detail:[string,string],pos:[number,number,number]):GeoFeature=>({name,kind:t(...kind),detail:t(...detail),pos});
export const MOON_GEOGRAPHY:Record<string,GeoFeature[]> = {
moon:[
 f('Mare Imbrium',['ချော်ရည်လွင်ပြင် (mare)','Lava plain (mare)'],['အချင်း ၁,၁၄၅ km၊ ရှေးဟောင်းချော်ရည်များက မှောင်မိုက်သော လွင်ပြင် ဖန်တီးထားပါတယ်။','1,145 km wide; ancient lava floods made this dark plain.'],[-34,7,-62]),
 f('Mare Tranquillitatis',['ချော်ရည်လွင်ပြင်','Lava plain'],['Apollo 11 လူသားများ ၁၉၆၉ မှာ ပထမဆုံး ဆင်းသက်ခဲ့တဲ့နေရာ။','Where Apollo 11 first landed humans in 1969.'],[30,6,-58]),
 f('Oceanus Procellarum',['အကြီးဆုံး mare','Largest mare'],['အကျယ် ၂,၅၆၈ km ခန့်၊ လရဲ့ အနောက်ဘက် ချော်ရည်လွင်ပြင်ဧရာမ။','About 2,568 km across, the vast western lava plain.'],[-58,8,-78]),
 f('Tycho Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၈၆ km၊ တောင်ဘက်မှ အလင်းတန်းများ ကီလိုမီတာ ထောင်ချီ ဆန့်ထွက်ပါတယ်။','86 km wide; bright rays stretch thousands of kilometres.'],[-8,5,-34]),
 f('Copernicus Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၉၃ km၊ အလယ်တောင်နှင့် အဆင့်ဆင့် နံရံများ ရှိပါတယ်။','93 km wide with terraced walls and central peaks.'],[-24,6,-46]),
 f('Montes Apenninus',['တောင်တန်း','Mountain range'],['အရှည် ၆၀၀ km၊ အမြင့် ၅ km ခန့်၊ Apollo 15 ဆင်းသက်ခဲ့ပါတယ်။','600 km long, peaks about 5 km high; Apollo 15 landed nearby.'],[-4,9,-70]),
 f('Vallis Alpes',['ချိုင့်ဝှမ်း','Valley'],['အရှည် ၁၆၆ km၊ အကျယ် ၁၀ km ခန့် ချိုင့်ဝှမ်း။','A 166 km long, roughly 10 km wide valley.'],[8,8,-76]),
 f('Southern Highlands',['ကုန်းမြင့်','Highlands'],['မီးတောင်ပေါက်ရာ သိပ်သည်းသော ရှေးဟောင်းကုန်းမြင့်များ။','Ancient, heavily cratered bright highlands.'],[22,7,-40]),
],
io:[f('Loki Patera',['ချော်ရည်ကန်','Lava lake'],['အကျယ် ၂၀၂ km၊ Io ရဲ့ အကြီးဆုံး မီးတောင်ချိုင့်။','202 km across, Io largest volcanic depression.'],[-20,8,-55]),f('Pele',['မီးတောင်','Volcano'],['ဖြာထွက်မှုအနီရောင်ကွင်း ၁,၄၀၀ km ခန့် ကျယ်ပါတယ်။','Its red plume deposit spans about 1,400 km.'],[24,9,-62]),f('Boösaule Montes',['တောင်တန်း','Mountains'],['အမြင့် ၁၇.၅ km ခန့်၊ Everest ထက် နှစ်ဆမြင့်ပါတယ်။','About 17.5 km high, twice Everest.'],[48,10,-78])],
europa:[f('Conamara Chaos',['ရေခဲကွဲအက်ဒေသ','Chaos terrain'],['ရေခဲတုံးများ ပြန်လည်အေးခဲထားသော ဒေသ။','Broken ice blocks refrozen in place.'],[-24,7,-55]),f('Pwyll Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၂၆ km၊ တောက်ပသော အလင်းတန်းများ ရှိပါတယ်။','26 km wide with bright rays.'],[26,6,-48]),f('Lineae',['အက်ကြောင်းများ','Cracks'],['အနီရောင်အက်ကြောင်းများက ရေခဲအခွံ ရွေ့လျားမှုကို ပြပါတယ်။','Reddish cracks record motion in the ice shell.'],[0,8,-72])],
ganymede:[f('Galileo Regio',['ရှေးဟောင်းဒေသ','Dark terrain'],['မီးတောင်ပေါက်ရာ သိပ်သည်းသော မှောင်မိုက်ဒေသ။','Dark, heavily cratered ancient terrain.'],[-28,7,-60]),f('Uruk Sulcus',['အစင်းကြောင်းဒေသ','Grooved terrain'],['ရေခဲအခွံ ဆန့်ထွက်ရာမှ ဖြစ်ပေါ်သော အစင်းများ။','Grooves formed as the ice shell stretched.'],[18,8,-66]),f('Tros Crater',['မီးတောင်ပေါက်ရာ','Crater'],['တောက်ပသော အလင်းတန်းများရှိပါတယ်။','A bright-rayed crater.'],[42,6,-44])],
callisto:[f('Valhalla',['လက်စွပ်ချိုင့်','Ring basin'],['အချင်း ၃,၈၀၀ km ခန့် ကွင်းများ ဆန့်ထွက်ပါတယ်။','Concentric rings span about 3,800 km.'],[-20,8,-70]),f('Asgard',['လက်စွပ်ချိုင့်','Ring basin'],['အချင်း ၁,၆၀၀ km ခန့်။','About 1,600 km across.'],[30,7,-58])],
enceladus:[f('Tiger Stripes',['အက်ကြောင်းများ','Fractures'],['အရှည် ၁၃၀ km ခန့်၊ ရေငွေ့များ ဖြာထွက်ပါတယ်။','About 130 km long; geysers erupt from them.'],[0,7,-50]),f('Baghdad Sulcus',['အက်ကြောင်း','Fracture'],['ရေငွေ့အတက်ကြွဆုံး အက်ကြောင်းတစ်ခုပါ။','One of the most active geyser fractures.'],[24,6,-62])],
titan:[f('Kraken Mare',['မီသိန်းပင်လယ်','Methane sea'],['အကျယ် ၁,၁၇၀ km ခန့်၊ Titan ရဲ့ အကြီးဆုံး ပင်လယ်။','About 1,170 km long, Titan largest sea.'],[-34,7,-72]),f('Xanadu',['ကုန်းမြင့်ဒေသ','Bright highland'],['အရွယ်အစား Australia ခန့် တောက်ပသော ဒေသ။','A bright region about the size of Australia.'],[24,8,-64]),f('Shangri-La',['သဲသောင်ပြင်','Dune field'],['Huygens ဆင်းသက်ခဲ့သော ဒေသအနီး။','Near where Huygens landed.'],[0,6,-42])],
rhea:[f('Tirawa Basin',['ချိုင့်','Basin'],['အချင်း ၃၆၀ km ခန့်။','About 360 km across.'],[-22,7,-58]),f('Inktomi Crater',['မီးတောင်ပေါက်ရာ','Crater'],['တောက်ပသော အလင်းတန်းများ ရှိပါတယ်။','Bright-rayed crater.'],[28,6,-48])],
miranda:[f('Verona Rupes',['ချောက်ကမ်းပါး','Cliff'],['အမြင့် ၂၀ km ခန့်၊ နေအဖွဲ့အစည်းမှာ အမြင့်ဆုံး ချောက်ကမ်းပါး။','About 20 km high, the tallest known cliff.'],[0,10,-55]),f('Arden Corona',['ချိုင့်ဒေသ','Corona'],['ထူးခြားသော ဘဲဥပုံ မြေမျက်နှာပြင်။','A distinctive oval terrain feature.'],[34,7,-66])],
titania:[f('Messina Chasma',['ချိုင့်ဝှမ်း','Canyon'],['အရှည် ၁,၄၉၂ km ခန့်။','About 1,492 km long.'],[0,8,-62]),f('Gertrude Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၃၂၆ km ခန့်။','About 326 km across.'],[36,7,-48])],
oberon:[f('Hamlet Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၂၀၆ km ခန့်၊ အမှောင်အလယ်ပိုင်း ရှိပါတယ်။','About 206 km wide with a dark floor.'],[-20,7,-55]),f('Mommur Chasma',['ချိုင့်ဝှမ်း','Canyon'],['အရှည် ၅၃၇ km ခန့်။','About 537 km long.'],[28,8,-68])],
triton:[f('Sputnik Planitia-like Cantaloupe Terrain',['ရေခဲမြေ','Cantaloupe terrain'],['အပေါက်ငယ်များစွာရှိသော ထူးခြားမြေမျက်နှာပြင်။','Dimpled terrain unlike anywhere else.'],[-24,7,-60]),f('Hili',['မီးတောင်ချိုင့်','Caldera'],['ရေခဲမီးတောင်လှုပ်ရှားမှု သက်သေ။','Evidence of cryovolcanism.'],[26,8,-66]),f('Nitrogen Geysers',['ရေငွေ့ဖြာထွက်မှု','Geysers'],['အနက်ရောင်အစင်းများ လေကြောင့် ဆန့်ထွက်ပါတယ်။','Dark streaks blown downwind.'],[0,9,-44])],
mimas:[f('Herschel Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၁၃၉ km၊ လအချင်းရဲ့ သုံးပုံတစ်ပုံနီးပါး။','139 km wide, nearly a third of Mimas.'],[0,8,-55])],
tethys:[f('Odysseus Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၄၄၅ km ခန့်။','About 445 km across.'],[-20,7,-58]),f('Ithaca Chasma',['ချိုင့်ရှည်','Canyon'],['အရှည် ၂,၀၀၀ km ခန့်။','About 2,000 km long.'],[26,8,-66])],
dione:[f('Evander Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၃၅၀ km ခန့်။','About 350 km across.'],[-18,7,-55]),f('Padua Chasmata',['ရေခဲချောက်များ','Ice cliffs'],['တောက်ပသော ရေခဲနံရံများ။','Bright ice cliff walls.'],[28,8,-64])],
iapetus:[f('Cassini Regio',['အနက်ရောင်ဒေသ','Dark terrain'],['ရှေ့ခြမ်းတစ်ခုလုံး အနက်ရောင်။','The dark leading hemisphere.'],[-24,7,-60]),f('Equatorial Ridge',['တောင်တန်း','Ridge'],['အမြင့် ၁၃ km အထိ၊ အီကွေတာတစ်လျှောက်။','Up to 13 km high along the equator.'],[20,9,-66])],
ariel:[f('Kachina Chasmata',['ချိုင့်ဝှမ်း','Canyon'],['အရှည် ၆၂၂ km ခန့်။','About 622 km long.'],[0,8,-58])],
umbriel:[f('Wunda Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၁၃၁ km၊ တောက်ပသောကွင်း ရှိပါတယ်။','131 km wide with a bright ring.'],[0,7,-55])],
proteus:[f('Pharos Crater',['မီးတောင်ပေါက်ရာ','Crater'],['အချင်း ၂၃၀ km ခန့်။','About 230 km across.'],[0,7,-55])],
nereid:[f('Stretched Orbit',['ပတ်လမ်း','Orbit'],['အနီးဆုံး ၁.၄ သန်း km၊ အဝေးဆုံး ၉.၇ သန်း km။','1.4 million km at closest, 9.7 million at farthest.'],[0,8,-58])],
};
export const MARS_FEATURES:GeoFeature[]=[
 f('Olympus Mons',['အမြင့်ဆုံး မီးတောင်/တောင်','Tallest volcano/mountain'],['အမြင့် ၂၁.၉ km (ပျမ်းမျှမျက်နှာပြင်အထက်)၊ အကျယ် ၆၀၀ km ခန့်၊ caldera အကျယ် ၈၀ km ခန့်။ Everest ထက် ၂.၅ ဆ မြင့်ပါတယ်။','21.9 km above datum, about 600 km wide, caldera about 80 km across — 2.5x Everest.'],[-30,17,-238]),
 f('Valles Marineris',['ချိုင့်ဝှမ်းဧရာမ','Grand canyon system'],['အရှည် ၄,၀၀၀ km၊ အကျယ် ၂၀၀ km၊ အနက် ၇ km အထိ။','4,000 km long, 200 km wide, up to 7 km deep.'],[18,8,-150]),
 f('Hellas Planitia',['တိုက်မိချိုင့်','Impact basin'],['အချင်း ၂,၃၀၀ km၊ အနက် ၇ km ခန့်။','2,300 km across and about 7 km deep.'],[58,7,-140]),
 f('Tharsis Montes',['မီးတောင်သုံးလုံး','Three volcanoes'],['Arsia၊ Pavonis၊ Ascraeus Mons — တစ်ခုချင်း ၁၄–၁၈ km မြင့်ပါတယ်။','Arsia, Pavonis and Ascraeus Mons, each 14–18 km high.'],[-72,10,-170]),
 f('North Polar Cap',['ဝင်ရိုးစွန်းရေခဲ','Polar cap'],['ရေခဲနှင့် CO₂ ရေခဲများ ရာသီအလိုက် ပြောင်းလဲပါတယ်။','Water and CO₂ ice that grows and shrinks with seasons.'],[72,10,-180]),
];
