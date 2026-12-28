import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Pause, Play, Rocket, X } from 'lucide-react';
import { OUTER_BODIES, TITAN_SURFACE, MOON_SURFACE, type OuterBodyId, type OuterView } from '../../data/outer';
import { MOONS_BY_PARENT, resolveMoonSurface } from '../../data/moonSurfaces';
import { MOON_GEOGRAPHY } from '../../data/geography';
import { SPACECRAFT_BY_ID, SPACECRAFT_DEF_BY_ID } from '../../data/spacecraft';
import { useI18n } from '../../i18n';

interface Props {
  bodyId: OuterBodyId | 'moon';
  view: OuterView | null;
  explode: number;
  onExplodeChange: (v: number) => void;
  onAnimateExplode: (target: number) => void;
  selectedLayerId: string;
  onSelectLayer: (id: string) => void;
  focusCraftId: string | null;
  onSelectCraft: (id: string | null) => void;
  playing: boolean;
  onTogglePlay: () => void;
  onExit: () => void;
  onOpenSpacecraft: (id: string) => void;
  onDescendMoon?: (id: string) => void;
}

function CraftCard({ id, onOpenSpacecraft }: { id: string; onOpenSpacecraft: (id: string) => void }) {
  const { lang, rawDigits } = useI18n();
  const [open, setOpen] = useState(false);
  const craft = SPACECRAFT_BY_ID[id];
  if (!craft) return null;
  const bi = (v: { my: string; en: string }) => rawDigits(v[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  const slot = SPACECRAFT_DEF_BY_ID[id]?.modelSlot;
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
      <h3 className="text-[14px] font-bold leading-[1.7] text-white">{bi(craft.name)}</h3>
      <p className={`mt-1 text-[11.5px] text-amber-200/90 ${paragraph}`}>{bi(craft.agency)} · {bi(craft.statusDetail)}</p>
      {slot && <p className="mt-1 text-[11px] text-slate-400">{lang === 'my' ? '3D model နေရာ — model လာမည်' : '3D model slot — model coming'}</p>}
      <p className={`mt-2 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(craft.overview)}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => onOpenSpacecraft(id)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cyan-300/45 bg-cyan-400/15 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white hover:bg-cyan-400/25">
          <Rocket className="h-4 w-4" aria-hidden="true" />{lang === 'my' ? 'အကြီးကြည့်ရန်' : 'View big'}
        </button>
        <button type="button" onClick={() => setOpen((p) => !p)} aria-expanded={open}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white hover:bg-amber-400/20">
          {lang === 'my' ? 'သမိုင်းအပြည့်အစုံ' : 'Full history'}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
      {open && (
        <div className="mt-3 space-y-4">
          <p className={`whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(craft.history)}</p>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'အချိန်ဇယား' : 'Timeline'}</h4>
            <ol className="mt-2 space-y-2.5">
              {craft.timeline.map((event) => (
                <li key={`${event.date}-${event.title.en}`} className="border-l-2 border-amber-300/40 pl-3">
                  <p className="text-[11px] font-semibold leading-[1.8] text-amber-200">{rawDigits(event.date)} · {bi(event.title)}</p>
                  <p className={`text-[12px] text-slate-300 ${paragraph}`}>{bi(event.body)}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'ကိရိယာများ' : 'Instruments'}</h4>
            <ul className="mt-2 space-y-2">
              {craft.instruments.map((ins) => (
                <li key={ins.name.en} className={`text-[12px] text-slate-300 ${paragraph}`}>
                  <span className="font-semibold text-white">{bi(ins.name)}</span> — {bi(ins.body)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="section-label">{lang === 'my' ? 'ရှာဖွေတွေ့ရှိမှုများ' : 'Discoveries'}</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {craft.discoveries.map((item) => <li key={item.en} className={`text-[12px] text-slate-300 ${paragraph}`}>{bi(item)}</li>)}
            </ul>
          </div>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            {craft.sources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer"
                className="text-[11px] font-medium leading-[1.8] text-sky-300 underline decoration-sky-300/40 underline-offset-2">{s.label}</a>
            ))}
          </p>
        </div>
      )}
    </article>
  );
}

export function OuterPanel(props: Props) {
  const { bodyId, view, explode, onExplodeChange, onAnimateExplode, selectedLayerId, onSelectLayer,
    focusCraftId, onSelectCraft, playing, onTogglePlay, onExit, onOpenSpacecraft, onDescendMoon } = props;
  const { lang, rawDigits } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [view, bodyId]);
  if (!view) return null;
  const bi = (v: { my: string; en: string }) => rawDigits(v[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  const isMoon = bodyId === 'moon';
  const body = isMoon ? null : OUTER_BODIES[bodyId];
  const moonDef = view === 'surface' ? resolveMoonSurface(bodyId, focusCraftId) ?? undefined : undefined;
  const surface = isMoon ? MOON_SURFACE : TITAN_SURFACE;
  const title = isMoon ? surface.title
    : view === 'surface' && moonDef ? { my: `${moonDef.name.my} မျက်နှာပြင်`, en: `${moonDef.name.en} surface` }
    : body!.hub.find((c) => c.view === view)?.title ?? body!.name;
  const layer = body?.layers.find((l) => l.id === selectedLayerId) ?? body?.layers[0];
  const craftIds = isMoon ? MOON_SURFACE.craftIds : body!.craftIds;
  const orbitFocus = view === 'orbit' && focusCraftId ? focusCraftId : null;

  return (
    <>
      {view === 'layers' && body && (
        <div className="fixed left-2.5 top-[150px] z-[55] flex w-[52vw] max-w-[260px] flex-col gap-1.5 sm:left-5 sm:top-32 sm:w-[300px] sm:max-w-none">
          {body.layers.map((item) => (
            <button key={item.id} type="button" onClick={() => onSelectLayer(item.id)} aria-pressed={item.id === selectedLayerId}
              className={`flex min-h-[36px] w-full items-center gap-1.5 rounded-full border py-1 pl-2.5 pr-2 text-left text-[10.5px] font-semibold leading-[1.7] shadow-lg ${
                item.id === selectedLayerId ? 'border-amber-300/70 bg-[#1a1408] text-white' : 'border-white/15 bg-[#060a19] text-slate-200'}`}>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: item.color }} aria-hidden="true" />
              <span className="whitespace-nowrap">{bi(item.name)}</span>
            </button>
          ))}
        </div>
      )}
      <aside className="phone-panel fixed inset-x-3 bottom-[84px] z-[60] flex max-h-[46dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-24 sm:max-h-none sm:w-[384px]"
        aria-label={bi(title)}>
        <div className="relative shrink-0 border-b border-white/10 px-4 pb-3 pt-4 sm:px-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <button type="button" onClick={() => (orbitFocus ? onSelectCraft(null) : onExit())}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white hover:bg-amber-400/20">
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                {orbitFocus
                  ? lang === 'my' ? 'ပတ်လမ်းသို့ ပြန်ရန်' : 'Back to orbit'
                  : lang === 'my' ? 'လေ့လာခန်းသို့ ပြန်ရန်' : 'Back to hub'}
              </button>
              <h2 className={`mt-2 font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25]'}`}>
                {orbitFocus && SPACECRAFT_BY_ID[orbitFocus] ? bi(SPACECRAFT_BY_ID[orbitFocus].name) : bi(title)}
              </h2>
            </div>
            <button type="button" onClick={onExit} aria-label={lang === 'my' ? 'ပိတ်ရန်' : 'Close'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 hover:bg-white/15 hover:text-white">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div ref={scrollRef} className="inspector-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          {view === 'info' && body && (
            <section className="space-y-5">
              <div className="grid grid-cols-2 gap-2">
                {body.facts.map((fact) => (
                  <div key={fact.label.en} className="metric-card">
                    <p className="text-[10px] leading-[1.75] text-slate-400">{bi(fact.label)}</p>
                    <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(fact.value)}</p>
                  </div>
                ))}
              </div>
              {body.info.map((section) => (
                <article key={section.id}>
                  <h3 className="section-label">{bi(section.title)}</h3>
                  <p className={`mt-1.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(section.body)}</p>
                </article>
              ))}
              <p className="flex flex-wrap gap-x-3 gap-y-1">
                {body.sources.map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noreferrer"
                    className="text-[11px] font-medium leading-[1.8] text-sky-300 underline decoration-sky-300/40 underline-offset-2">{s.label}</a>
                ))}
              </p>
            </section>
          )}

          {view === 'layers' && body && layer && (
            <section>
              <p className={`text-[12.5px] text-slate-200 ${paragraph}`}>
                {lang === 'my'
                  ? 'အလွှာတစ်ခုချင်းစီကို နှိပ်ပြီး လေ့လာပါ။ အတွင်းပိုင်းအလွှာတွေရဲ့ အရွယ်အစားတွေဟာ သိပ္ပံပုံစံခန့်မှန်းချက်များ ဖြစ်ပါတယ်။'
                  : 'Tap each layer to study it. Interior layer sizes are scientific model estimates.'}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <button type="button" onClick={() => onAnimateExplode(explode > 0.5 ? 0 : 1)}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white hover:bg-amber-400/25">
                  <Play className="h-4 w-4" aria-hidden="true" />
                  {explode > 0.5 ? (lang === 'my' ? 'ပြန်စုရန်' : 'Reassemble') : (lang === 'my' ? 'အလွှာခွဲပြရန်' : 'Explode layers')}
                </button>
                <input type="range" min={0} max={1} step={0.01} value={explode}
                  onChange={(e) => onExplodeChange(Number(e.target.value))}
                  aria-label={lang === 'my' ? 'အလွှာခွဲထုတ်မှု' : 'Layer separation'} className="w-full accent-amber-300" />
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
                <p className={`mt-2.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(layer.body)}</p>
              </article>
            </section>
          )}

          {view === 'orbit' && body && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button type="button" onClick={onTogglePlay}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white">
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {playing ? (lang === 'my' ? 'ရပ်ရန်' : 'Pause') : (lang === 'my' ? 'ဆက်ရန်' : 'Play')}
                </button>
                {craftIds.map((id) => (
                  <button key={id} type="button" onClick={() => onSelectCraft(id)} aria-pressed={id === focusCraftId}
                    className={`inline-flex min-h-[38px] items-center rounded-full border px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] ${
                      id === focusCraftId ? 'border-amber-300/60 bg-amber-400/20 text-white' : 'border-white/10 bg-white/[0.05] text-slate-200'}`}>
                    {SPACECRAFT_BY_ID[id]?.name.en.split('(')[0].trim() ?? id}
                  </button>
                ))}
              </div>
              {orbitFocus
                ? <CraftCard id={orbitFocus} onOpenSpacecraft={onOpenSpacecraft} />
                : <p className={`text-[12.5px] text-slate-200 ${paragraph}`}>
                    {lang === 'my' ? 'ယာဉ်တစ်ခုကို နှိပ်ပြီး လေ့လာပါ။ ပတ်လမ်းအရွယ်အစားတွေဟာ သင်ကြားရေးအတွက် ချုံ့ထားပါတယ်။'
                      : 'Tap a craft to study it. Orbit sizes are compressed for learning.'}
                  </p>}
            </section>
          )}

          {view === 'surface' && moonDef && !isMoon && moonDef.id !== 'titan' ? (
            <section className="space-y-5">
              <p className={`whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(moonDef.intro)}</p>
              <div className="grid grid-cols-2 gap-2">
                {[{label:{my:'အချင်း',en:'Diameter'},value:{my:moonDef.diameter,en:moonDef.diameter}},{label:{my:'ဆွဲငင်အား',en:'Gravity'},value:{my:moonDef.gravity,en:moonDef.gravity}},{label:{my:'အပူချိန်',en:'Temperature'},value:moonDef.temp},{label:{my:'မျက်နှာပြင်',en:'Terrain'},value:moonDef.terrain}].map(f=>
                  <div key={f.label.en} className="metric-card"><p className="text-[10px] leading-[1.75] text-slate-400">{bi(f.label)}</p><p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(f.value)}</p></div>)}
              </div>
              <article><h3 className="section-label">{lang==='my'?'ဆင်းသက်ခဲ့သော ယာဉ်များ':'Landings'}</h3>
              <p className={`mt-1.5 text-[12.5px] text-slate-200 ${paragraph}`}>{bi(moonDef.landed)}</p></article>
              <p className="text-[11px] leading-[1.8] text-slate-400">{lang==='my'?'မြင်ကွင်းဟာ အချက်အလက်အခြေပြု ပုံဖော်မှုဖြစ်ပြီး မျက်နှာပြင်ပုံသဏ္ဍာန် အတိအကျမဟုတ်ပါ။':'Scene is a data-based illustration, not an exact surface replica.'}</p>
              <div className="space-y-3">{(MOON_GEOGRAPHY[moonDef.id]??[]).map(g=>(
                <article key={g.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <h3 className="text-[14px] font-bold leading-[1.7] text-white">📍 {g.name}</h3>
                  <p className="text-[11px] text-amber-200/90">{bi(g.kind)}</p>
                  <p className={`mt-1 text-[12.5px] text-slate-200 ${paragraph}`}>{bi(g.detail)}</p></article>))}</div>
              <div className="space-y-3">{moonDef.craftIds.map(id=><CraftCard key={id} id={id} onOpenSpacecraft={onOpenSpacecraft} />)}</div>
            </section>
          ) : view === 'surface' && (isMoon || moonDef?.id === 'titan') && (
            <section className="space-y-5">
              <p className={`whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(surface.intro)}</p>
              {isMoon && <p className="text-[11px] leading-[1.8] text-slate-400">{lang==='my'?'မြေပြင်: -Arthur- ရဲ့ Apollo 15 & 17 လမျက်နှာပြင် scan (Sketchfab, CC BY 4.0) · မြေပုံ: NASA LRO LROC WAC 4K (public domain)':'Ground: Apollo 15 & 17 Moon surface scan by -Arthur- (Sketchfab, CC BY 4.0), mirror-tiled · Map: NASA LRO LROC WAC 4K (public domain)'}</p>}
              {isMoon && <div className="space-y-3">{MOON_GEOGRAPHY.moon.map(g=>(
                <article key={g.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <h3 className="text-[14px] font-bold leading-[1.7] text-white">📍 {g.name}</h3>
                  <p className="text-[11px] text-amber-200/90">{bi(g.kind)}</p>
                  <p className={`mt-1 text-[12.5px] text-slate-200 ${paragraph}`}>{bi(g.detail)}</p></article>))}</div>}
              <div className="grid grid-cols-2 gap-2">
                {surface.facts.map((fact) => (
                  <div key={fact.label.en} className="metric-card">
                    <p className="text-[10px] leading-[1.75] text-slate-400">{bi(fact.label)}</p>
                    <p className="mt-1 text-[12.5px] font-medium leading-[1.75] text-white">{bi(fact.value)}</p>
                  </div>
                ))}
              </div>
              {surface.sections.map((section) => (
                <article key={section.id}>
                  <h3 className="section-label">{bi(section.title)}</h3>
                  <p className={`mt-1.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(section.body)}</p>
                </article>
              ))}
              <div className="space-y-3">
                {surface.craftIds.map((id) => <CraftCard key={id} id={id} onOpenSpacecraft={onOpenSpacecraft} />)}
              </div>
            </section>
          )}

          {view === 'spacecraft' && body && (
            <section className="space-y-3">
              {craftIds.map((id) => <CraftCard key={id} id={id} onOpenSpacecraft={onOpenSpacecraft} />)}
            </section>
          )}

          {view === 'moons' && body && (
            <section className="space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {MOONS_BY_PARENT(bodyId).map(moon=>(
                  <button key={moon.id} type="button" onClick={()=>onDescendMoon?.(moon.id)}
                    className="inline-flex min-h-[42px] items-center rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-2 text-[12px] font-semibold leading-[1.8] text-white hover:bg-amber-400/25">
                    ⬇ {moon.name.en} {lang==='my'?'မျက်နှာပြင်သို့ ဆင်းရန်':'surface'}
                  </button>))}
              </div>
              {body.moons.map((section) => (
                <article key={section.id}>
                  <h3 className="section-label">{bi(section.title)}</h3>
                  <p className={`mt-1.5 whitespace-pre-line text-[12.5px] text-slate-200 ${paragraph}`}>{bi(section.body)}</p>
                </article>
              ))}
            </section>
          )}
        </div>
      </aside>
    </>
  );
}
