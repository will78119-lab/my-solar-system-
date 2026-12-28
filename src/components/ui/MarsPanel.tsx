import { useEffect, useRef, useState } from 'react';
import { MARS_FEATURES } from '../../data/geography';
import {
  ArrowLeft,
  ChevronDown,
  Pause,
  Play,
  Rocket,
  Satellite as SatelliteIcon,
  X,
} from 'lucide-react';
import {
  MARS_CRAFT,
  MARS_FACTS,
  MARS_HOTSPOTS,
  MARS_INFO,
  MARS_LAYERS,
  MARS_MOONS,
  MARS_SOURCES,
  type MarsCraft,
  type MarsCraftId,
  type MarsLayerId,
  type MarsView,
} from '../../data/mars';
import { useI18n } from '../../i18n';
import { MARS_LANDER_CONTENT } from '../../data/mars';

interface MarsPanelProps {
  view: MarsView | null;
  explode: number;
  onExplodeChange: (value: number) => void;
  onAnimateExplode: (target: number) => void;
  selectedLayerId: MarsLayerId;
  onSelectLayer: (id: MarsLayerId) => void;
  focusCraftId: MarsCraftId | null;
  onSelectCraft: (id: MarsCraftId | null) => void;
  playing: boolean;
  onTogglePlay: () => void;
  onExit: () => void;
  /** Open the isolated big showcase (spacecraft gallery entry). */
  onOpenSpacecraft: (id: string) => void;
}

const VIEW_TITLES: Record<MarsView, { my: string; en: string }> = {
  info: { my: 'အင်္ဂါဂြိုဟ် အချက်အလက်', en: 'Mars information' },
  layers: { my: 'မြေလွှာများ', en: 'Surface & interior layers' },
  orbit: { my: 'အင်္ဂါဂြိုဟ် ပတ်လမ်း', en: 'Mars orbit' },
  surface: { my: 'မျက်နှာပြင်ပေါ်က စက်ရုပ်များ', en: 'Robots on the surface' },
  spacecraft: { my: 'အာကာသယာဉ်သမိုင်း', en: 'Spacecraft history' },
  moons: { my: 'လများ (Phobos နှင့် Deimos)', en: 'Moons (Phobos & Deimos)' },
};

const SHORT_NAMES: Partial<Record<MarsCraftId, string>> = Object.fromEntries(
  MARS_CRAFT.map((craft) => [craft.id, craft.name.en.split('(')[0].trim()]),
);

function CraftHistory({ craft, onOpenSpacecraft }: { craft: MarsCraft; onOpenSpacecraft: (id: string) => void }) {
  const { lang, rawDigits } = useI18n();
  const [open, setOpen] = useState(false);
  const bi = (value: { my: string; en: string }) => rawDigits(value[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
      <h3 className="text-[14px] font-bold leading-[1.7] text-white">{bi(craft.name)}</h3>
      <p className={`mt-1 text-[11.5px] text-amber-200/90 ${paragraph}`}>
        {bi(craft.agency)} · {bi(craft.status)}
      </p>
      <p className={`mt-2 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>
        {bi(craft.overview)}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => onOpenSpacecraft(craft.id)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cyan-300/45 bg-cyan-400/15 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white transition-all hover:bg-cyan-400/25 active:scale-[0.99]"
        >
          <Rocket className="h-4 w-4" aria-hidden="true" />
          {lang === 'my' ? 'အကြီးကြည့်ရန်' : 'View big'}
        </button>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white transition-all hover:bg-amber-400/20 active:scale-[0.99]"
      >
        {lang === 'my' ? 'သမိုင်းအပြည့်အစုံ' : 'Full history'}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      </div>
      {open && (
        <div className="mt-3 space-y-4">
          <p className={`whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>
            {bi(craft.history)}
          </p>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'အချိန်ဇယား' : 'Timeline'}</h4>
            <ol className="mt-2 space-y-2.5">
              {craft.timeline.map((event) => (
                <li key={`${event.date}-${event.title.en}`} className="border-l-2 border-amber-300/40 pl-3">
                  <p className="text-[11px] font-semibold leading-[1.8] text-amber-200">
                    {rawDigits(event.date)} · {bi(event.title)}
                  </p>
                  <p className={`text-[12px] text-slate-300 ${paragraph}`}>{bi(event.body)}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'ကိရိယာများ' : 'Instruments'}</h4>
            <ul className="mt-2 space-y-2">
              {craft.instruments.map((instrument) => (
                <li key={instrument.name.en} className={`text-[12px] text-slate-300 ${paragraph}`}>
                  <span className="font-semibold text-white">{bi(instrument.name)}</span> — {bi(instrument.body)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'ရှာဖွေတွေ့ရှိမှုများ' : 'Discoveries'}</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {craft.discoveries.map((item) => (
                <li key={item.en} className={`text-[12px] text-slate-300 ${paragraph}`}>{bi(item)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'စိတ်ဝင်စားဖွယ် အချက်များ' : 'Interesting facts'}</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {craft.facts.map((item) => (
                <li key={item.en} className={`text-[12px] text-slate-300 ${paragraph}`}>{bi(item)}</li>
              ))}
            </ul>
          </div>
          <p className={`text-[11px] text-slate-400 ${paragraph}`}>{bi(craft.credit)}</p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            {craft.sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-medium leading-[1.8] text-sky-300 underline decoration-sky-300/40 underline-offset-2 hover:text-sky-200"
              >
                {source.label}
              </a>
            ))}
          </p>
        </div>
      )}
    </article>
  );
}

export function MarsPanel({
  view,
  explode,
  onExplodeChange,
  onAnimateExplode,
  selectedLayerId,
  onSelectLayer,
  focusCraftId,
  onSelectCraft,
  playing,
  onTogglePlay,
  onExit,
  onOpenSpacecraft,
}: MarsPanelProps) {
  const { lang, rawDigits } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [view]);
  if (!view) return null;

  const bi = (value: { my: string; en: string }) => rawDigits(value[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  const layer = MARS_LAYERS.find((item) => item.id === selectedLayerId) ?? MARS_LAYERS[0];
  const focusCraft = focusCraftId
    ? MARS_CRAFT.find((craft) => craft.id === focusCraftId) ?? null
    : null;

  const orbitFocus = view === 'orbit' && focusCraft ? focusCraft : null;
  const handleBack = () => {
    if (orbitFocus) onSelectCraft(null);
    else onExit();
  };

  return (
    <>
    {view === 'layers' && (
      <div
        className="fixed left-2.5 top-[150px] z-[55] flex w-[52vw] max-w-[260px] flex-col gap-1.5 sm:left-5 sm:top-32 sm:w-[300px] sm:max-w-none"
        aria-label={lang === 'my' ? 'မြေလွှာများ' : 'Layers'}
      >
        {MARS_LAYERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectLayer(item.id)}
            aria-pressed={item.id === selectedLayerId}
            className={`flex min-h-[36px] w-full items-center gap-1.5 rounded-full border py-1 pl-2.5 pr-2 text-left text-[10.5px] font-semibold leading-[1.7] shadow-lg transition-all ${
              item.id === selectedLayerId
                ? 'border-amber-300/70 bg-[#1a1408] text-white'
                : 'border-white/15 bg-[#060a19] text-slate-200 hover:border-amber-300/40 hover:text-white'
            }`}
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: item.color }} aria-hidden="true" />
            <span className="whitespace-nowrap">{bi(item.name)}</span>
            <span
              className="ml-0.5 h-px min-w-6 flex-1"
              style={{ background: `linear-gradient(to right, ${item.color}cc, ${item.color})` }}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    )}
    <aside
      className="phone-panel fixed inset-x-3 bottom-[84px] z-[60] flex max-h-[46dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-24 sm:max-h-none sm:w-[384px]"
      aria-label={bi(VIEW_TITLES[view])}
    >
      <div className="relative shrink-0 border-b border-white/10 px-4 pb-3 pt-4 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-amber-400/20 active:scale-[0.99]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              {orbitFocus
                ? lang === 'my' ? 'အင်္ဂါဂြိုဟ် ပတ်လမ်းသို့ ပြန်ရန်' : 'Back to Mars orbit'
                : lang === 'my' ? 'အင်္ဂါဂြိုဟ် လေ့လာခန်းသို့ ပြန်ရန်' : 'Back to Mars hub'}
            </button>
            <p className={`mt-2 text-[10px] font-medium leading-[1.8] text-amber-200/80 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}>
              {lang === 'my' ? 'အင်္ဂါဂြိုဟ် အသေးစိတ်လေ့လာခန်း' : 'Mars detailed study'}
            </p>
            <h2 className={`mt-0.5 font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25] tracking-[-0.02em]'}`}>
              {view === 'orbit' && focusCraft ? bi(focusCraft.name) : bi(VIEW_TITLES[view])}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleBack}
            aria-label={lang === 'my' ? 'ပိတ်ရန်' : 'Close'}
            title={lang === 'my' ? 'ပိတ်ရန်' : 'Close'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="inspector-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        {view === 'info' && (
          <section className="space-y-5">
            <div className="grid grid-cols-2 gap-2">
              {MARS_FACTS.map((fact) => (
                <div key={fact.label.en} className="metric-card">
                  <p className="text-[10px] leading-[1.75] text-slate-400">{bi(fact.label)}</p>
                  <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(fact.value)}</p>
                </div>
              ))}
            </div>
            {MARS_INFO.map((section) => (
              <article key={section.id}>
                <h3 className="section-label">{bi(section.title)}</h3>
                <p className={`mt-1.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>
                  {bi(section.body)}
                </p>
              </article>
            ))}
            <p className="flex flex-wrap gap-x-3 gap-y-1">
              {MARS_SOURCES.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-medium leading-[1.8] text-sky-300 underline decoration-sky-300/40 underline-offset-2 hover:text-sky-200"
                >
                  {source.label}
                </a>
              ))}
            </p>
          </section>
        )}

        {view === 'layers' && (
          <section>
            <p className={`text-[12.5px] text-slate-200 ${paragraph}`}>
              {lang === 'my'
                ? 'ပါးလွှာတဲ့ လေထုကနေ အရည်သံအူတိုင်အထိ အလွှာတစ်ခုချင်းစီကို နှိပ်ပြီး လေ့လာပါ။ အလွှာခွဲပြခလုတ်ကို နှိပ်ရင် အလွှာတွေ တစ်ခုချင်း ခွဲထွက်လာပါမယ်။'
                : 'Tap each layer, from the thin atmosphere to the liquid iron core. Press Explode layers to separate them one by one.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {MARS_LAYERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectLayer(item.id)}
                  aria-pressed={item.id === selectedLayerId}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] transition-all ${
                    item.id === selectedLayerId
                      ? 'border-amber-300/60 bg-amber-400/20 text-white'
                      : 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-amber-300/30 hover:text-white'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} aria-hidden="true" />
                  {bi(item.name)}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onAnimateExplode(explode > 0.5 ? 0 : 1)}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white transition-all hover:bg-amber-400/25 active:scale-[0.99]"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {explode > 0.5
                  ? lang === 'my' ? 'ပြန်စုရန်' : 'Reassemble'
                  : lang === 'my' ? 'အလွှာခွဲပြရန်' : 'Explode layers'}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={explode}
                onChange={(event) => onExplodeChange(Number(event.target.value))}
                aria-label={lang === 'my' ? 'အလွှာခွဲထုတ်မှု' : 'Layer separation'}
                className="w-full accent-amber-300"
              />
            </div>
            <article className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <h3 className="text-[14px] font-bold leading-[1.7] text-white">{bi(layer.name)}</h3>
              <dl className={`mt-2 space-y-1.5 text-[12px] text-slate-300 ${paragraph}`}>
                <div><dt className="inline font-semibold text-slate-100">{lang === 'my' ? 'အနက်: ' : 'Depth: '}</dt><dd className="inline">{bi(layer.depth)}</dd></div>
                <div><dt className="inline font-semibold text-slate-100">{lang === 'my' ? 'အထူ: ' : 'Thickness: '}</dt><dd className="inline">{bi(layer.thickness)}</dd></div>
                <div><dt className="inline font-semibold text-slate-100">{lang === 'my' ? 'ဖွဲ့စည်းပုံ: ' : 'Composition: '}</dt><dd className="inline">{bi(layer.composition)}</dd></div>
                <div><dt className="inline font-semibold text-slate-100">{lang === 'my' ? 'အပူချိန်: ' : 'Temperature: '}</dt><dd className="inline">{bi(layer.temperature)}</dd></div>
                <div><dt className="inline font-semibold text-slate-100">{lang === 'my' ? 'အခြေအနေ: ' : 'State: '}</dt><dd className="inline">{bi(layer.state)}</dd></div>
              </dl>
              <p className={`mt-2.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>
                {bi(layer.body)}
              </p>
            </article>
          </section>
        )}

        {view === 'orbit' && (
          <section>
            <p className={`text-[12.5px] text-slate-200 ${paragraph}`}>
              {lang === 'my'
                ? 'အင်္ဂါဂြိုဟ်ပတ်လမ်းမှာ အခုလက်ရှိ အလုပ်လုပ်နေတဲ့ ယာဉ်တွေ ရှိနေပါတယ်။ ယာဉ်တစ်ခုကို နှိပ်ပြီး လေ့လာပါ။'
                : 'Working spacecraft still orbit Mars today. Tap a craft to study it.'}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={playing ? (lang === 'my' ? 'ရပ်ရန်' : 'Pause') : (lang === 'my' ? 'ဆက်သွားရန်' : 'Play')}
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition-all hover:border-amber-300/40 hover:text-white"
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              </button>
              {MARS_CRAFT.filter((craft) => ['mro','mars-odyssey','mars-express','maven','tgo','hope'].includes(craft.id)).map((craft) => (
                <button
                  key={craft.id}
                  type="button"
                  onClick={() => onSelectCraft(focusCraftId === craft.id ? null : craft.id)}
                  aria-pressed={focusCraftId === craft.id}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] transition-all ${
                    focusCraftId === craft.id
                      ? 'border-amber-300/60 bg-amber-400/20 text-white'
                      : 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-amber-300/30 hover:text-white'
                  }`}
                >
                  <SatelliteIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {SHORT_NAMES[craft.id] ?? craft.name.en}
                </button>
              ))}
            </div>
            {focusCraft ? (
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="metric-card">
                    <p className="text-[10px] leading-[1.75] text-slate-400">{lang === 'my' ? 'ပတ်လမ်း' : 'Orbit'}</p>
                    <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(focusCraft.orbitLabel)}</p>
                  </div>
                  <div className="metric-card">
                    <p className="text-[10px] leading-[1.75] text-slate-400">{lang === 'my' ? 'အမြင့်' : 'Altitude'}</p>
                    <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(focusCraft.altitude)}</p>
                  </div>
                  <div className="metric-card">
                    <p className="text-[10px] leading-[1.75] text-slate-400">{lang === 'my' ? 'ပတ်ချိန်' : 'Period'}</p>
                    <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(focusCraft.period)}</p>
                  </div>
                  <div className="metric-card">
                    <p className="text-[10px] leading-[1.75] text-slate-400">{lang === 'my' ? 'အခြေအနေ' : 'Status'}</p>
                    <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(focusCraft.status)}</p>
                  </div>
                </div>
                {!focusCraft.model && (
                  <p className={`rounded-2xl border border-amber-300/25 bg-amber-400/[0.08] p-3 text-[11.5px] text-amber-100 ${paragraph}`}>
                    {lang === 'my'
                      ? 'ဒီယာဉ်ရဲ့ 3D model နေရာကို အဆင်သင့် ထားထားပါတယ် — William ရဲ့ model link ရလာရင် ထည့်ပေးပါမယ်။ အခုတော့ အမှတ်အသားနဲ့ ပြထားပါတယ်။'
                      : "This craft's 3D model slot is ready — it will be filled from William's model link. For now it is shown as a marker."}
                  </p>
                )}
                <CraftHistory key={focusCraft.id} craft={focusCraft} onOpenSpacecraft={onOpenSpacecraft} />
              </div>
            ) : (
              <p className={`mt-4 text-[12px] text-slate-400 ${paragraph}`}>
                {lang === 'my'
                  ? 'ပတ်လမ်းအမြင့်တွေကို မြင်သာအောင် ချုံ့ပြထားပါတယ်။ အမှန်တကယ် ကိန်းဂဏန်းတွေကို ယာဉ်တစ်ခုချင်းစီမှာ ပြထားပါတယ်။'
                  : 'Orbit heights are compressed for visibility; real figures are shown per craft.'}
              </p>
            )}
          </section>
        )}

        {view === 'surface' && (
          <section className="space-y-4">
            <p className={`rounded-2xl border border-amber-300/30 bg-amber-400/[0.10] p-3.5 text-[12.5px] font-medium text-amber-50 ${paragraph}`}>
              {lang === 'my'
                ? 'အင်္ဂါဂြိုဟ်ပေါ် တကယ် ဆင်းခဲ့တဲ့ rover နဲ့ lander တွေ မြေပြင်ပေါ်မှာ အကွာအဝေးခြားပြီး ရပ်ထားပါတယ်။ တစ်ခုချင်းစီကို နှိပ်ရင် မြေပြင်ပေါ် ရပ်ထားတဲ့ ပုံစံနဲ့ သမိုင်း၊ ဖြစ်ပျက်ပုံနဲ့ တွေ့ရှိချက်တွေကို လေ့လာနိုင်ပါတယ်။'
                : 'The rovers and landers that really reached Mars rest spaced apart on the ground. Tap any craft to study it on the surface, with its history, what happened and what it discovered.'}
            </p>
            <p className={`text-[11px] text-slate-400 ${paragraph}`}>
              {lang === 'my' ? 'Mars မြေပြင် ပုံသဏ္ဍာန် — ' : 'Mars terrain shape by '}
              <a href="https://www.cgtrader.com/designers/gol3ms" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-200 underline decoration-amber-300/40 underline-offset-2">gol3ms</a>
              {lang === 'my' ? ' (CGTrader)' : ' (CGTrader)'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MARS_LANDER_CONTENT.map((craft) => (
                <button
                  key={craft.id}
                  type="button"
                  onClick={() => onOpenSpacecraft(craft.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-400/15 px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-amber-400/25 active:scale-[0.99]"
                >
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  {craft.name.en} · {craft.launchDate.slice(0, 4)}
                </button>
              ))}
            </div>
            {MARS_FEATURES.map((g) => (
              <article key={g.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <h3 className="text-[14px] font-bold leading-[1.7] text-white">📍 {g.name}</h3>
                <p className="text-[11px] text-amber-200/90">{bi(g.kind)}</p>
                <p className={`mt-1 text-[12.5px] text-slate-200 ${paragraph}`}>{bi(g.detail)}</p>
              </article>
            ))}
            {MARS_HOTSPOTS.map((hotspot) => (
              <article key={hotspot.id}>
                <h3 className="section-label">{bi(hotspot.title)}</h3>
                <p className={`mt-1.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>
                  {bi(hotspot.body)}
                </p>
              </article>
            ))}
          </section>
        )}

        {view === 'spacecraft' && (
          <section className="space-y-3">
            <p className={`flex items-start gap-2 text-[12.5px] text-slate-200 ${paragraph}`}>
              <Rocket className="mt-1 h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
              {lang === 'my'
                ? 'အင်္ဂါဂြိုဟ်ဟာ အများဆုံး သွားရောက်ခဲ့တဲ့ ဂြိုဟ်ဖြစ်ပါတယ် — Mariner 4 ကနေ Perseverance အထိ အဓိက မစ်ရှင်တွေကို ဒီမှာ စုစည်းထားပါတယ်။'
                : 'Mars is the most visited planet — the key missions from Mariner 4 to Perseverance are gathered here.'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MARS_CRAFT.map((craft) => (
                <button
                  key={craft.id}
                  type="button"
                  onClick={() => onOpenSpacecraft(craft.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-cyan-400/20 active:scale-[0.99]"
                >
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  {SHORT_NAMES[craft.id] ?? craft.name.en}
                  {lang === 'my' ? ' အကြီးကြည့်ရန်' : ' — view big'}
                </button>
              ))}
            </div>
            <p className={`text-[11px] text-slate-400 ${paragraph}`}>
              {lang === 'my' ? 'Mars မြေပြင် ပုံသဏ္ဍာန် — ' : 'Mars terrain shape by '}
              <a href="https://www.cgtrader.com/designers/gol3ms" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-200 underline decoration-amber-300/40 underline-offset-2">gol3ms</a>
              {lang === 'my' ? ' (CGTrader)' : ' (CGTrader)'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MARS_LANDER_CONTENT.map((craft) => (
                <button
                  key={craft.id}
                  type="button"
                  onClick={() => onOpenSpacecraft(craft.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-400/15 px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-amber-400/25 active:scale-[0.99]"
                >
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  {craft.name.en}
                  {lang === 'my' ? ' အကြီးကြည့်ရန်' : ' — view big'}
                </button>
              ))}
            </div>
            {MARS_CRAFT.map((craft) => (
              <CraftHistory key={craft.id} craft={craft} onOpenSpacecraft={onOpenSpacecraft} />
            ))}
          </section>
        )}

        {view === 'moons' && (
          <section className="space-y-4">
            {MARS_MOONS.map((section) => (
              <article key={section.title.en}>
                <h3 className="section-label">{bi(section.title)}</h3>
                <p className={`mt-1.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>
                  {bi(section.body)}
                </p>
              </article>
            ))}
          </section>
        )}
      </div>
    </aside>
    </>
  );
}
