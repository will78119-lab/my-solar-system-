import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  Radio,
  RefreshCw,
  Rocket,
  X,
} from 'lucide-react';
import {
  SPACECRAFT_BY_ID,
  SPACECRAFT_DEF_BY_ID,
  spacecraftListForScope,
  type SpacecraftPlanetScope,
} from '../../data/spacecraft';
import { useI18n } from '../../i18n';
import { useIssLive } from './EarthExplorer';

type PanelTab = 'overview' | 'history' | 'instruments' | 'facts';

const STATUS_STYLE: Record<string, string> = {
  active: 'border-emerald-300/35 bg-emerald-400/10 text-emerald-200',
  completed: 'border-slate-300/25 bg-slate-400/10 text-slate-300',
  'en-route': 'border-sky-300/35 bg-sky-400/10 text-sky-200',
};

function StatusBadge({ status }: { status: string }) {
  const { t } = useI18n();
  const label =
    status === 'active'
      ? t('spacecraft.statusActive')
      : status === 'en-route'
        ? t('spacecraft.statusEnRoute')
        : t('spacecraft.statusCompleted');
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9.5px] font-semibold leading-[1.7] ${STATUS_STYLE[status] ?? STATUS_STYLE.completed}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}

/** Gallery overlay listing every spacecraft. */
const SCOPE_LABEL: Record<SpacecraftPlanetScope, { my: string; en: string }> = {
  earth: { my: 'ကမ္ဘာနှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Earth spacecraft' },
  mercury: { my: 'မာကျူရီနှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Mercury spacecraft' },
  venus: { my: 'သောကြာဂြိုဟ်နှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Venus spacecraft' },
  mars: { my: 'အင်္ဂါဂြိုဟ်နှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Mars spacecraft' },
  jupiter: { my: 'ကြာသပတေးဂြိုဟ်နှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Jupiter spacecraft' },
  saturn: { my: 'စနေဂြိုဟ်နှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Saturn spacecraft' },
  uranus: { my: 'ယူရေးနပ်စ်ဂြိုဟ်နှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Uranus spacecraft' },
  neptune: { my: 'နက်ပကျွန်းဂြိုဟ်နှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Neptune spacecraft' },
  sun: { my: 'နေနှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Sun spacecraft' },
  moon: { my: 'လနှင့် သက်ဆိုင်သော အာကာသယာဉ်များ', en: 'Moon spacecraft' },
};

export function SpacecraftGallery({
  open,
  scope = null,
  onClose,
  onSelect,
}: {
  open: boolean;
  /** Planet context: list only that planet's craft. Null = global gallery. */
  scope?: SpacecraftPlanetScope | null;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const { lang, t, num, rawDigits } = useI18n();
  if (!open) return null;
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  return (
    <div className="fixed inset-0 z-[65] flex items-end justify-center bg-[#02040c]/70 p-3 backdrop-blur-sm sm:items-center sm:p-6">
      <section
        className="flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass"
        aria-label={t('spacecraft.title')}
      >
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-white/10 px-4 pb-3 pt-4 sm:px-5">
          <div className="min-w-0">
            <p
              className={`text-[10px] font-medium leading-[1.8] text-cyan-200/80 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}
            >
              {t('spacecraft.eyebrow')}
            </p>
            <h2
              className={`mt-0.5 flex items-center gap-2 font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25]'}`}
            >
              <Rocket className="h-5 w-5 text-amber-200" aria-hidden="true" />
              {scope ? SCOPE_LABEL[scope][lang] : t('spacecraft.title')}
            </h2>
            <p className={`mt-0.5 text-[11.5px] text-slate-300 ${paragraph}`}>
              {t('spacecraft.galleryHint')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('spacecraft.close')}
            title={t('spacecraft.close')}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>
        <div className="inspector-scroll grid flex-1 grid-cols-1 gap-2 overflow-y-auto overscroll-contain p-3.5 sm:grid-cols-2 sm:p-4">
          {spacecraftListForScope(scope).map(({ def, content }) => (
            <button
              key={def.id}
              type="button"
              onClick={() => onSelect(def.id)}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3.5 text-left transition-all hover:border-cyan-300/35 hover:bg-cyan-400/[0.07] active:scale-[0.99]"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: def.accent, boxShadow: `0 0 10px ${def.accent}` }}
                    aria-hidden="true"
                  />
                  <span className="text-[13.5px] font-semibold leading-[1.7] text-white">
                    {rawDigits(content.name[lang])}
                  </span>
                </span>
                <StatusBadge status={content.status} />
              </span>
              <span className="mt-1 block text-[11px] leading-[1.75] text-slate-400">
                {rawDigits(content.name[lang === 'my' ? 'en' : 'my'])} ·{' '}
                {rawDigits(content.agency[lang])} ·{' '}
                {num(Number(content.launchDate.slice(0, 4)), {
                  useGrouping: false,
                  maximumFractionDigits: 0,
                })}
              </span>
              <span className={`mt-1.5 block text-[11.5px] text-slate-300 ${paragraph} line-clamp-2`}>
                {rawDigits(content.missionType[lang])} — {rawDigits(content.destination[lang])}
              </span>
              {def.modelSlot && (
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-semibold leading-[1.7] text-amber-100">
                  {lang === 'my' ? '3D model နေရာ — model လာမည်' : '3D model slot — model coming'}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

interface SpacecraftPanelProps {
  spacecraftId: string | null;
  /** Planet context: chips + prev/next stay within that planet's craft. */
  scope?: SpacecraftPlanetScope | null;
  onSelect: (id: string) => void;
  onOpenGallery: () => void;
  onExit: () => void;
}

/**
 * Spacecraft reading panel: deep history in four tabs (Overview /
 * History timeline / Instruments / Facts), bottom sheet on phones,
 * side panel on larger screens — same chrome as Earth Detailed Mode.
 */
export function SpacecraftPanel({
  spacecraftId,
  scope = null,
  onSelect,
  onOpenGallery,
  onExit,
}: SpacecraftPanelProps) {
  const { lang, t, num, rawDigits } = useI18n();
  const [tab, setTab] = useState<PanelTab>('overview');
  const scrollRef = useRef<HTMLDivElement>(null);
  const iss = useIssLive(spacecraftId === 'iss');

  useEffect(() => {
    setTab('overview');
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [spacecraftId]);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [tab]);
  const chipsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    chipsRef.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [spacecraftId]);

  if (!spacecraftId) return null;
  const content = SPACECRAFT_BY_ID[spacecraftId];
  const def = SPACECRAFT_DEF_BY_ID[spacecraftId];
  if (!content || !def) return null;

  const bi = (value: { my: string; en: string }) => rawDigits(value[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  const scopedList = spacecraftListForScope(scope);
  const scopedIds = scopedList.map(({ def: itemDef }) => itemDef.id);
  const index = Math.max(0, scopedIds.indexOf(spacecraftId));
  const step = (delta: number) =>
    onSelect(scopedIds[(index + delta + scopedIds.length) % scopedIds.length]);
  const paragraphs = (text: string) =>
    text.split(/\n\n+/).map((part, i) => (
      <p key={i} className={`${i > 0 ? 'mt-2.5' : ''} text-[13px] text-slate-100 ${paragraph}`}>
        {rawDigits(part)}
      </p>
    ));

  const tabs: { id: PanelTab; label: string }[] = [
    { id: 'overview', label: t('spacecraft.tabOverview') },
    { id: 'history', label: t('spacecraft.tabHistory') },
    { id: 'instruments', label: t('spacecraft.tabInstruments') },
    { id: 'facts', label: t('spacecraft.tabFacts') },
  ];

  return (
    <aside
      className="phone-panel fixed inset-x-3 bottom-[84px] z-[60] flex max-h-[50dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-24 sm:max-h-none sm:w-[400px]"
      aria-label={bi(content.name)}
    >
      <div className="shrink-0 border-b border-white/10 px-4 pb-3 pt-4 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p
              className={`text-[10px] font-medium leading-[1.8] text-cyan-200/80 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}
            >
              {t('spacecraft.eyebrow')}
            </p>
            <h2
              className={`mt-0.5 font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25] tracking-[-0.02em]'}`}
            >
              {bi(content.name)}
            </h2>
            <p className={`mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-300 ${paragraph}`}>
              <span>
                {bi(content.agency)} ·{' '}
                {num(Number(content.launchDate.slice(0, 4)), {
                  useGrouping: false,
                  maximumFractionDigits: 0,
                })}
              </span>
              <StatusBadge status={content.status} />
            </p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={onOpenGallery}
              aria-label={t('spacecraft.backToGallery')}
              title={t('spacecraft.backToGallery')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 transition-all hover:border-cyan-300/40 hover:text-white"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExit}
              aria-label={t('spacecraft.exit')}
              title={t('spacecraft.exit')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Prev / chips / next */}
        <div className="mt-3 flex items-center gap-1.5">
          <button
            type="button"
            aria-label={t('spacecraft.prev')}
            title={t('spacecraft.prev')}
            onClick={() => step(-1)}
            className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition-all hover:border-amber-300/40 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="relative min-w-0 flex-1">
          <div ref={chipsRef} className="inspector-scroll flex gap-1.5 overflow-x-auto overscroll-contain py-0.5 pr-6">
            {scopedList.map(({ def: itemDef, content: item }) => (
              <button
                key={itemDef.id}
                type="button"
                onClick={() => onSelect(itemDef.id)}
                aria-pressed={itemDef.id === spacecraftId}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] transition-all ${
                  itemDef.id === spacecraftId
                    ? 'border-amber-300/50 bg-amber-400/20 text-white'
                    : 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-amber-300/30 hover:text-white'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: itemDef.accent }}
                  aria-hidden="true"
                />
                {rawDigits(item.name[lang])}
              </button>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#060a19] to-transparent" aria-hidden="true" />
          </div>
          <button
            type="button"
            aria-label={t('spacecraft.next')}
            title={t('spacecraft.next')}
            onClick={() => step(1)}
            className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition-all hover:border-amber-300/40 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Content tabs */}
        <div className="mt-2 grid grid-cols-4 gap-1.5" role="tablist" aria-label={bi(content.name)}>
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex min-h-[40px] items-center justify-center rounded-2xl border px-1 py-1.5 text-[11.5px] font-bold leading-[1.7] transition-all ${
                tab === id
                  ? 'border-cyan-300/60 bg-cyan-400/25 text-white'
                  : 'border-white/10 bg-white/[0.05] text-slate-300 hover:border-cyan-300/30 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="inspector-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        {tab === 'overview' && (
          <section>
            {def.modelSlot && (
              <p className={`mb-3 rounded-2xl border border-amber-300/30 bg-amber-400/[0.09] p-3 text-[12px] text-amber-50 ${paragraph}`}>
                {lang === 'my'
                  ? 'ဒီယာဉ်ရဲ့ 3D model နေရာကို အဆင်သင့် ထားထားပါတယ် — model လာမည်။ အခုတော့ အမှတ်အသားကွင်းနဲ့ ပြထားပြီး သမိုင်းအပြည့်အစုံကို အောက်မှာ ဖတ်နိုင်ပါတယ်။'
                  : 'This craft\'s 3D model slot is ready — model coming. For now it is shown as a labelled ring, with its full history below.'}
              </p>
            )}
            {paragraphs(content.overview[lang])}
            <p
              className={`mt-3 rounded-2xl border p-3 text-[12px] text-slate-100 ${paragraph}`}
              style={{ borderColor: `${def.accent}55`, background: `${def.accent}14` }}
            >
              <span className="font-semibold text-white">{t('spacecraft.statusNow')}: </span>
              {bi(content.statusDetail)}
            </p>

            {spacecraftId === 'iss' && (
              <div className="mt-3 rounded-2xl border border-emerald-300/25 bg-emerald-400/[0.08] p-3.5">
                <h3 className="flex items-center gap-2 text-[12.5px] font-semibold leading-[1.75] text-white">
                  <Radio className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                  {t('earth.issLiveTitle')}
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 text-[9.5px] font-semibold leading-[1.6] text-emerald-200">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${iss.data && !iss.error ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]' : 'bg-slate-500'}`}
                      aria-hidden="true"
                    />
                    LIVE
                  </span>
                  {iss.loading && (
                    <RefreshCw className="h-3.5 w-3.5 animate-spin text-slate-400" aria-hidden="true" />
                  )}
                </h3>
                {iss.data ? (
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {[
                      [
                        t('earth.issLatitude'),
                        `${num(Math.abs(iss.data.latitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.latitude >= 0 ? t('earth.north') : t('earth.south')}`,
                      ],
                      [
                        t('earth.issLongitude'),
                        `${num(Math.abs(iss.data.longitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.longitude >= 0 ? t('earth.east') : t('earth.west')}`,
                      ],
                      [t('earth.issAltitude'), `${num(iss.data.altitude, { maximumFractionDigits: 0 })} km`],
                      [t('earth.issVelocity'), `${num(iss.data.velocity, { maximumFractionDigits: 0 })} km/h`],
                    ].map(([label, value]) => (
                      <div key={label} className="metric-card">
                        <div className="text-[10px] leading-[1.75] text-slate-400">{label}</div>
                        <div className="mt-0.5 text-[13.5px] font-semibold tabular-nums leading-[1.7] text-white">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className={`mt-2 text-[12px] text-slate-300 ${paragraph}`}>
                    {iss.error ? t('earth.issError') : t('earth.issLoading')}
                  </p>
                )}
              </div>
            )}

            <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                [t('spacecraft.launched'), rawDigits(content.launchDate)],
                [t('spacecraft.launchVehicle'), bi(content.launchVehicle)],
                [t('spacecraft.launchSite'), bi(content.launchSite)],
                [t('spacecraft.missionType'), bi(content.missionType)],
                [t('spacecraft.destination'), bi(content.destination)],
                [t('spacecraft.mass'), `${num(content.massKg)} kg`],
                [t('spacecraft.size'), bi(content.size)],
                [t('spacecraft.power'), bi(content.power)],
              ].map(([label, value]) => (
                <div key={label} className="metric-card">
                  <dt className="text-[10px] leading-[1.75] text-slate-400">{label}</dt>
                  <dd className="mt-1 text-[12px] font-medium leading-[1.8] text-white">{value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="section-label mt-5">{t('spacecraft.discoveries')}</h3>
            <ul className="mt-2.5 space-y-2">
              {content.discoveries.map((item, i) => (
                <li
                  key={i}
                  className={`flex gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 text-[12.5px] text-slate-100 ${paragraph}`}
                >
                  <span
                    className="mt-[9px] h-2 w-2 shrink-0 rounded-full"
                    style={{ background: def.accent }}
                    aria-hidden="true"
                  />
                  <span>{bi(item)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tab === 'history' && (
          <section>
            {paragraphs(content.history[lang])}
            <h3 className="section-label mt-5">{t('spacecraft.timeline')}</h3>
            <ol className="relative mt-3 space-y-4 border-l border-white/10 pl-5">
              {content.timeline.map((event, i) => (
                <li key={i} className="relative">
                  <span
                    className="absolute -left-[25px] top-[7px] h-2.5 w-2.5 rounded-full border-2 border-[#060a19]"
                    style={{ background: def.accent }}
                    aria-hidden="true"
                  />
                  <p className="text-[10.5px] font-semibold tabular-nums leading-[1.7] text-cyan-200/90">
                    {rawDigits(event.date)}
                  </p>
                  <h4 className="text-[13px] font-semibold leading-[1.75] text-white">
                    {bi(event.title)}
                  </h4>
                  <p className={`mt-0.5 text-[12.5px] text-slate-300 ${paragraph}`}>
                    {bi(event.body)}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {tab === 'instruments' && (
          <section className="space-y-2.5">
            {content.instruments.map((instrument, i) => (
              <article
                key={i}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5"
              >
                <h4 className="flex items-center gap-2 text-[13px] font-semibold leading-[1.75] text-white">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: def.accent }}
                    aria-hidden="true"
                  />
                  {bi(instrument.name)}
                </h4>
                <p className={`mt-1 text-[12.5px] text-slate-300 ${paragraph}`}>
                  {bi(instrument.body)}
                </p>
              </article>
            ))}
          </section>
        )}

        {tab === 'facts' && (
          <section>
            <h3 className="section-label">{t('spacecraft.technology')}</h3>
            <div className="mt-2.5">{paragraphs(content.technology[lang])}</div>
            <h3 className="section-label mt-5">{t('spacecraft.funFacts')}</h3>
            <ul className="mt-2.5 space-y-2">
              {content.funFacts.map((item, i) => (
                <li
                  key={i}
                  className={`rounded-2xl border border-amber-300/20 bg-amber-400/[0.06] p-3 text-[12.5px] text-amber-50 ${paragraph}`}
                >
                  {bi(item)}
                </li>
              ))}
            </ul>
            <h3 className="section-label mt-5">{t('spacecraft.sources')}</h3>
            <ul className="mt-2.5 space-y-1.5">
              {content.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium leading-[1.8] text-cyan-200 underline decoration-cyan-300/40 underline-offset-2 transition-colors hover:text-white"
                  >
                    {source.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className={`mt-3 text-[10.5px] text-slate-500 ${paragraph}`}>
              {t('spacecraft.modelCredit')}: {bi(def.credit)}
            </p>
          </section>
        )}

        <p className={`mt-4 text-[10.5px] text-slate-500 ${paragraph}`}>
          {t('spacecraft.pausedNote')}
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[12.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-white/[0.1] active:scale-[0.99]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('spacecraft.exit')}
        </button>
      </div>
    </aside>
  );
}
