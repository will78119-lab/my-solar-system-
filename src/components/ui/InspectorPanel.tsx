import { useEffect, useRef, type ReactNode } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  GitCompareArrows,
  BookOpen,
  History,
  Info,
  Layers,
  Moon,
  Orbit as OrbitIcon,
  RotateCcw,
  Rocket,
  RotateCw,
  Ruler,
  Satellite as SatelliteIcon,
  Sparkles,
  Thermometer,
  Weight,
  X,
} from 'lucide-react';
import {
  BODIES,
  BODY_ORDER,
  type BodyId,
} from '../../data/solarSystem';
import { useI18n } from '../../i18n';
import { useFormatters, type DistanceUnit, type TempUnit } from './format';
import { UnitToggles } from './UnitToggles';
import type { EarthView } from './EarthExplorer';
import { MERCURY_HUB, type MercuryView } from '../../data/mercury';
import { VENUS_HUB, type VenusView } from '../../data/venus';
import { MARS_HUB, type MarsView } from '../../data/mars';
import { OUTER_BODIES, type OuterBodyId, type OuterView } from '../../data/outer';

interface InspectorPanelProps {
  focusId: BodyId | null;
  open: boolean;
  onClose: () => void;
  onNavigate: (id: BodyId) => void;
  onOpenCompare: () => void;
  onOpenEarthExplorer: (view: EarthView) => void;
  onOpenEarthDetail: (tab: 'interior' | 'orbit' | 'stations') => void;
  onOpenSpacecraftGallery: () => void;
  onOpenMercuryDetail: (view: MercuryView) => void;
  onOpenVenusDetail: (view: VenusView) => void;
  onOpenMarsDetail: (view: MarsView) => void;
  onOpenOuterDetail: (body: OuterBodyId | 'moon', view: OuterView) => void;
  distanceUnit: DistanceUnit;
  tempUnit: TempUnit;
  onDistanceUnitChange: (unit: DistanceUnit) => void;
  onTempUnitChange: (unit: TempUnit) => void;
}

interface MetricCardProps {
  icon: typeof Ruler;
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  className?: string;
  accent: string;
}

function MetricCard({ icon: Icon, label, value, sub, className = '', accent }: MetricCardProps) {
  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-start gap-1.5 text-[10px] leading-[1.75] text-slate-400">
        <Icon className="mt-[3px] h-3 w-3 shrink-0" style={{ color: accent }} aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="mt-1.5 text-[12.5px] font-medium leading-[1.75] text-white sm:text-[13px]">
        {value}
      </div>
      {sub ? (
        <div className="mt-0.5 text-[10.5px] leading-[1.8] text-slate-400">{sub}</div>
      ) : null}
    </div>
  );
}

export function InspectorPanel({
  focusId,
  open,
  onClose,
  onNavigate,
  onOpenCompare,
  onOpenEarthExplorer,
  onOpenEarthDetail,
  onOpenSpacecraftGallery,
  onOpenMercuryDetail,
  onOpenVenusDetail,
  onOpenMarsDetail,
  onOpenOuterDetail,
  distanceUnit,
  tempUnit,
  onDistanceUnitChange,
  onTempUnitChange,
}: InspectorPanelProps) {
  const { lang, t, tList, num } = useI18n();
  const f = useFormatters();
  const scrollRef = useRef<HTMLDivElement>(null);
  // Uniform planet module (v2.5): every body shows the same structure —
  // hub cards, overview, highlights, science data, atmosphere, footer.

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [focusId]);

  if (!focusId || !open) return null;

  const body = BODIES[focusId];
  const isSun = body.id === 'sun';
  const orderIndex = BODY_ORDER.indexOf(body.id);
  const prevId = BODY_ORDER[(orderIndex - 1 + BODY_ORDER.length) % BODY_ORDER.length];
  const nextId = BODY_ORDER[(orderIndex + 1) % BODY_ORDER.length];

  const eyebrow = isSun
    ? t('inspector.starEyebrow')
    : `${t('inspector.planetEyebrow')} · ${num(body.index, {
        minimumIntegerDigits: 2,
      })} / ${num(8)}`;

  const mass = f.formatMass(body.massKg);
  const distanceAu = num(body.distanceAu, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });
  const rotation = f.formatRotationPeriod(body.rotationHours);
  const temperature = f.formatTemperatureParts(body, tempUnit);
  const orbital = body.orbitalPeriodDays !== null ? f.formatOrbitalPeriod(body.orbitalPeriodDays) : null;
  const shownMoons = body.moons.map((moon) => t(`moons.${moon.id}`)).join(' · ');

  const paragraphClass =
    lang === 'my'
      ? 'text-[12.5px] leading-[1.95] text-slate-300'
      : 'text-[12.5px] leading-[1.75] text-slate-300';

  return (
    <aside
      aria-label={t(`bodies.${body.id}.name`)}
      className="inspector-panel animate-fade-up fixed bottom-[80px] left-2 right-2 z-40 flex max-h-[54dvh] sm:max-h-[58dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass lg:bottom-[102px] lg:left-auto lg:right-5 lg:top-[224px] lg:max-h-none lg:w-[404px]"
    >
      {/* Header */}
      <div
        className="relative shrink-0 overflow-hidden border-b border-white/10 px-5 pb-4 pt-5"
        style={{
          background: 'radial-gradient(120% 130% at 88% 0%, rgba(56,189,248,0.14) 0%, transparent 56%), linear-gradient(140deg, rgba(10,18,42,0.97) 0%, rgba(6,10,25,0.95) 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full opacity-[0.16] blur-2xl"
          style={{ background: 'rgba(56,189,248,0.5)' }}
          aria-hidden="true"
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p
              className={`text-[10px] font-medium leading-[1.8] text-white/65 ${
                lang === 'en' ? 'uppercase tracking-[0.14em]' : ''
              }`}
            >
              {eyebrow}
            </p>
            <h2
              className={`mt-1 font-semibold text-white ${
                lang === 'my'
                  ? 'text-[23px] leading-[1.65] sm:text-[25px]'
                  : 'text-[25px] leading-[1.2] tracking-[-0.02em] sm:text-[28px]'
              }`}
            >
              {t(`bodies.${body.id}.name`)}
            </h2>
            <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/20 px-2.5 py-0.5 text-[10px] leading-[1.85] text-white/85">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: body.accentSoft }}
                aria-hidden="true"
              />
              <span>{t(`bodies.${body.id}.type`, undefined, { digits: false })}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('inspector.close')}
            title={t('inspector.close')}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/25 text-slate-200 backdrop-blur transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="relative mt-2 text-[11.5px] leading-[1.85] text-white/70">
          {t(`bodies.${body.id}.tagline`)}
        </p>
      </div>

      {/* Scrollable body */}
      <div
        ref={scrollRef}
        className="inspector-scroll flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5"
      >
        {body.id === 'mars' ? (
          <section aria-label={lang === 'my' ? 'အင်္ဂါဂြိုဟ် လေ့လာခန်း' : 'Mars hub'}>
            <h3 className="section-label">{t('earth.hubChoose')}</h3>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] leading-[1.8] text-slate-400">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              {t('earth.hubScroll')}
            </p>
            <div className="mt-3 space-y-2">
              {MARS_HUB.map((card) => {
                const Icon =
                  card.view === 'info' ? BookOpen
                  : card.view === 'layers' ? Layers
                  : card.view === 'orbit' ? OrbitIcon
                  : card.view === 'surface' ? Rocket
                  : card.view === 'spacecraft' ? History
                  : Moon;
                return (
                  <button
                    key={card.view}
                    type="button"
                    onClick={() => onOpenMarsDetail(card.view)}
                    className="flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-red-300/35 bg-red-400/[0.10] px-3.5 py-2.5 text-left transition-all hover:border-red-200/60 active:scale-[0.99]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-400/15 text-red-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-bold leading-[1.7] text-white">{card.title[lang]}</span>
                      <span className={`block text-[11px] text-slate-300 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                        {card.hint[lang]}
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        ) : body.id === 'venus' ? (
          <section aria-label={lang === 'my' ? 'သောကြာဂြိုဟ် လေ့လာခန်း' : 'Venus hub'}>
            <h3 className="section-label">{t('earth.hubChoose')}</h3>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] leading-[1.8] text-slate-400">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              {t('earth.hubScroll')}
            </p>
            <div className="mt-3 space-y-2">
              {VENUS_HUB.map((card) => {
                const Icon =
                  card.view === 'info' ? BookOpen
                  : card.view === 'layers' ? Layers
                  : card.view === 'orbit' ? OrbitIcon
                  : card.view === 'surface' ? Rocket
                  : card.view === 'spacecraft' ? History
                  : Moon;
                return (
                  <button
                    key={card.view}
                    type="button"
                    onClick={() => onOpenVenusDetail(card.view)}
                    className="flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-orange-300/35 bg-orange-400/[0.10] px-3.5 py-2.5 text-left transition-all hover:border-orange-200/60 active:scale-[0.99]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-400/15 text-orange-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-bold leading-[1.7] text-white">{card.title[lang]}</span>
                      <span className={`block text-[11px] text-slate-300 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                        {card.hint[lang]}
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        ) : body.id === 'mercury' ? (
          <section aria-label={lang === 'my' ? 'မာကျူရီလေ့လာခန်း' : 'Mercury hub'}>
            <h3 className="section-label">{t('earth.hubChoose')}</h3>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] leading-[1.8] text-slate-400">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              {t('earth.hubScroll')}
            </p>
            <div className="mt-3 space-y-2">
              {MERCURY_HUB.map((card) => {
                const Icon =
                  card.view === 'info' ? BookOpen
                  : card.view === 'layers' ? Layers
                  : card.view === 'orbit' ? OrbitIcon
                  : card.view === 'surface' ? Rocket
                  : card.view === 'spacecraft' ? History
                  : Moon;
                return (
                  <button
                    key={card.view}
                    type="button"
                    onClick={() => onOpenMercuryDetail(card.view)}
                    className="flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-amber-300/35 bg-amber-400/[0.10] px-3.5 py-2.5 text-left transition-all hover:border-amber-200/60 active:scale-[0.99]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-bold leading-[1.7] text-white">{card.title[lang]}</span>
                      <span className={`block text-[11px] text-slate-300 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                        {card.hint[lang]}
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        ) : body.id === 'earth' ? (
          <section aria-label={t('earth.explorerTitle')}>
            <h3 className="section-label">{t('earth.hubChoose')}</h3>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] leading-[1.8] text-slate-400">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              {t('earth.hubScroll')}
            </p>
            <div className="mt-3 space-y-2">
              {[
                {
                  icon: BookOpen,
                  title: t('earth.hubInfo'),
                  hint: t('earth.hubInfoHint'),
                  classes: 'border-cyan-300/35 bg-cyan-400/[0.10] hover:border-cyan-200/60',
                  iconClasses: 'bg-cyan-400/15 text-cyan-200',
                  onClick: () => scrollRef.current?.scrollBy({ top: 420, behavior: 'smooth' }),
                },
                {
                  icon: Layers,
                  title: t('earth.interiorStudy'),
                  hint: t('earth.interiorStudyHint'),
                  classes: 'border-amber-300/35 bg-amber-400/[0.10] hover:border-amber-200/60',
                  iconClasses: 'bg-amber-400/15 text-amber-200',
                  onClick: () => onOpenEarthDetail('interior'),
                },
                {
                  icon: OrbitIcon,
                  title: t('earth.orbitStudy'),
                  hint: t('earth.orbitStudyHint'),
                  classes: 'border-sky-300/35 bg-sky-400/[0.10] hover:border-sky-200/60',
                  iconClasses: 'bg-sky-400/15 text-sky-200',
                  onClick: () => onOpenEarthDetail('orbit'),
                },
                {
                  icon: SatelliteIcon,
                  title: t('earth.stationsStudy'),
                  hint: t('earth.stationsStudyHint'),
                  classes: 'border-violet-300/35 bg-violet-400/[0.10] hover:border-violet-200/60',
                  iconClasses: 'bg-violet-400/15 text-violet-200',
                  onClick: () => onOpenEarthDetail('stations'),
                },
                {
                  icon: Moon,
                  title: lang === 'my' ? 'လမျက်နှာပြင်' : 'Moon surface',
                  hint: lang === 'my' ? 'Apollo ကနေ Blue Ghost အထိ ဆင်းသက်ယာဉ်များ' : 'Landers from Apollo to Blue Ghost',
                  classes: 'border-slate-300/35 bg-slate-400/[0.10] hover:border-slate-200/60',
                  iconClasses: 'bg-slate-400/15 text-slate-200',
                  onClick: () => onOpenOuterDetail('moon', 'surface'),
                },
                {
                  icon: Rocket,
                  title: t('earth.hubGallery'),
                  hint: t('earth.hubGalleryHint'),
                  classes: 'border-rose-300/35 bg-rose-400/[0.10] hover:border-rose-200/60',
                  iconClasses: 'bg-rose-400/15 text-rose-200',
                  onClick: onOpenSpacecraftGallery,
                },
                {
                  icon: Layers,
                  title: t('earth.tabStructure'),
                  hint: t('earth.hubMore'),
                  classes: 'border-white/15 bg-white/[0.05] hover:border-white/35',
                  iconClasses: 'bg-white/10 text-slate-100',
                  onClick: () => onOpenEarthExplorer('structure'),
                },
                {
                  icon: SatelliteIcon,
                  title: t('earth.tabSatellites'),
                  hint: t('earth.hubMore'),
                  classes: 'border-white/15 bg-white/[0.05] hover:border-white/35',
                  iconClasses: 'bg-white/10 text-slate-100',
                  onClick: () => onOpenEarthExplorer('satellites'),
                },
                {
                  icon: History,
                  title: t('earth.tabHistory'),
                  hint: t('earth.hubMore'),
                  classes: 'border-white/15 bg-white/[0.05] hover:border-white/35',
                  iconClasses: 'bg-white/10 text-slate-100',
                  onClick: () => onOpenEarthExplorer('history'),
                },
              ].map(({ icon: Icon, title, hint, classes, iconClasses, onClick }) => (
                <button
                  key={title}
                  type="button"
                  onClick={onClick}
                  className={`flex min-h-[56px] w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all active:scale-[0.99] ${classes}`}
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClasses}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-bold leading-[1.7] text-white">{title}</span>
                    <span className={`block text-[11px] text-slate-300 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                      {hint}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        ) : body.id in OUTER_BODIES ? (
          <section aria-label={OUTER_BODIES[body.id as OuterBodyId].name[lang]}>
            <h3 className="section-label">{t('earth.hubChoose')}</h3>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] leading-[1.8] text-slate-400">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              {t('earth.hubScroll')}
            </p>
            <div className="mt-3 space-y-2">
              {OUTER_BODIES[body.id as OuterBodyId].hub.map((card) => {
                const Icon =
                  card.view === 'info' ? BookOpen
                  : card.view === 'layers' ? Layers
                  : card.view === 'orbit' ? OrbitIcon
                  : card.view === 'surface' ? Rocket
                  : card.view === 'spacecraft' ? History
                  : Moon;
                return (
                  <button key={card.view} type="button"
                    onClick={() => onOpenOuterDetail(body.id as OuterBodyId, card.view)}
                    className="flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-left transition-all hover:border-white/35 active:scale-[0.99]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-bold leading-[1.7] text-white">{card.title[lang]}</span>
                      <span className={`block text-[11px] text-slate-300 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>{card.hint[lang]}</span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          <section aria-label={t('earth.hubChoose')}>
            <h3 className="section-label">{t('earth.hubChoose')}</h3>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] leading-[1.8] text-slate-400">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              {t('earth.hubScroll')}
            </p>
            <div className="mt-3 space-y-2">
              {[
                {
                  icon: BookOpen,
                  title: lang === 'my' ? `${t(`bodies.${body.id}.name`)} အချက်အလက်` : `${t(`bodies.${body.id}.name`)} facts`,
                  hint: t('earth.hubInfoHint'),
                  onClick: () => scrollRef.current?.scrollBy({ top: 420, behavior: 'smooth' }),
                },
                {
                  icon: Moon,
                  title: lang === 'my' ? 'လများ' : 'Moons',
                  hint: `${num(body.moonCount)} · ${shownMoons || (lang === 'my' ? 'လမရှိပါ' : 'No moons')}`,
                  onClick: () => scrollRef.current?.scrollBy({ top: 900, behavior: 'smooth' }),
                },
                {
                  icon: GitCompareArrows,
                  title: t('compare.title'),
                  hint: t('compare.subtitle'),
                  onClick: onOpenCompare,
                },
              ].map(({ icon: Icon, title, hint, onClick }) => (
                <button
                  key={title}
                  type="button"
                  onClick={onClick}
                  className="flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-left transition-all hover:border-white/35 active:scale-[0.99]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-100">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-bold leading-[1.7] text-white">{title}</span>
                    <span className={`block text-[11px] text-slate-300 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>{hint}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        )}

        <>
        <section>
          <h3 className="section-label">{t('inspector.overview')}</h3>
          <p className={`mt-2.5 ${paragraphClass}`}>{t(`bodies.${body.id}.overview`)}</p>
        </section>

        <section>
          <h3 className="section-label">
            <Sparkles className="h-3 w-3 text-amber-200/80" aria-hidden="true" />
            {t('inspector.highlights')}
          </h3>
          <ul className="mt-3 space-y-2.5">
            {tList(`bodies.${body.id}.facts`).map((fact, index) => (
              <li key={index} className={`flex gap-2.5 ${paragraphClass}`}>
                <span
                  className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: body.accent, boxShadow: `0 0 8px ${body.accent}88` }}
                  aria-hidden="true"
                />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-2.5">
            <h3 className="section-label">{t('inspector.scienceData')}</h3>
            <UnitToggles
              distanceUnit={distanceUnit}
              tempUnit={tempUnit}
              onDistanceUnitChange={onDistanceUnitChange}
              onTempUnitChange={onTempUnitChange}
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <MetricCard
              icon={Ruler}
              accent={body.accent}
              className="col-span-2"
              label={isSun ? t('inspector.distanceFromEarth') : t('inspector.distanceFromSun')}
              value={
                <span className="tabular-nums">
                  {distanceAu} <span className="text-[11px] font-normal text-slate-300">AU</span>
                </span>
              }
              sub={<span className="tabular-nums">{f.formatDistance(body.distanceKm, distanceUnit)}</span>}
            />

            <MetricCard
              icon={OrbitIcon}
              accent={body.accent}
              label={isSun ? t('inspector.orbitalPeriodSun') : t('inspector.orbitalPeriod')}
              value={isSun ? t('inspector.galacticYear') : orbital?.main}
              sub={isSun ? undefined : orbital?.sub}
            />

            <MetricCard
              icon={RotateCw}
              accent={body.accent}
              label={isSun ? t('inspector.rotationSun') : t('inspector.rotationPeriod')}
              value={
                <span className="flex flex-col gap-1">
                  <span className="tabular-nums">{rotation.main}</span>
                  {rotation.retrograde && (
                    <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-300/25 bg-amber-400/10 px-2 py-0.5 text-[9.5px] font-normal leading-[1.6] text-amber-200">
                      <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                      {t('inspector.retrograde')}
                    </span>
                  )}
                </span>
              }
              sub={<span className="tabular-nums">{rotation.sub}</span>}
            />

            <MetricCard
              icon={CircleDot}
              accent={body.accent}
              label={t('inspector.diameter')}
              value={<span className="tabular-nums">{f.formatLength(body.diameterKm, distanceUnit)}</span>}
              sub={
                <span className="tabular-nums">
                  {t('inspector.radius')} · {f.formatLength(body.radiusKm, distanceUnit)}
                </span>
              }
            />

            <MetricCard
              icon={Weight}
              accent={body.accent}
              label={t('inspector.mass')}
              value={
                <span className="tabular-nums">
                  {mass.mantissa} × {num(10, { useGrouping: false, maximumFractionDigits: 0 })}
                  <sup className="ml-0.5 text-[0.72em]">{mass.exponent}</sup>{' '}
                  <span className="text-[11px] font-normal text-slate-300">kg</span>
                </span>
              }
              sub={t('inspector.earthMasses', { n: f.formatEarthMultiple(body.massEarth) })}
            />

            <MetricCard
              icon={Weight}
              accent={body.accent}
              label={t('inspector.gravity')}
              value={<span className="tabular-nums">{num(body.gravity, { minimumFractionDigits: body.gravity % 1 === 0 ? 1 : 2, maximumFractionDigits: 2 })} m/s²</span>}
              sub={t('inspector.earthGravity', { n: f.formatEarthMultiple(body.gravityEarth) })}
            />

            <MetricCard
              icon={OrbitIcon}
              accent={body.accent}
              label={t('inspector.axialTilt')}
              value={<span className="tabular-nums">{num(body.axialTiltDeg, { maximumFractionDigits: 2 })}°</span>}
            />

            <MetricCard
              icon={Thermometer}
              accent="#ffb56b"
              className="col-span-2"
              label={temperature.label}
              value={<span className="tabular-nums">{temperature.main}</span>}
              sub={temperature.sub ? <span className="tabular-nums">{temperature.sub}</span> : undefined}
            />

            <MetricCard
              icon={Moon}
              accent={body.accent}
              label={t('inspector.confirmedMoons')}
              value={<span className="tabular-nums">{num(body.moonCount)}</span>}
              sub={shownMoons || undefined}
            />

            <MetricCard
              icon={Layers}
              accent={body.accent}
              label={t('inspector.ringSystem')}
              value={
                <span className={body.hasRings ? 'text-cyan-100' : 'text-slate-200'}>
                  {body.hasRings ? t('compare.yes') : t('compare.no')}
                </span>
              }
              sub={body.hasRings ? t(`bodies.${body.id}.ringStatus`) : undefined}
            />
          </div>

          <div className="mt-3 space-y-1.5 text-[10px] leading-[1.8] text-slate-500">
            {!isSun && (
              <p className="flex items-start gap-1.5">
                <Info className="mt-[3px] h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
                <span>{t('inspector.moonCountNote')}</span>
              </p>
            )}
            <p className="flex items-start gap-1.5">
              <Info className="mt-[3px] h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
              <span>{t('inspector.orbitPositionsNote')}</span>
            </p>
          </div>
        </section>

        <section>
          <h3 className="section-label">{t('inspector.atmosphere')}</h3>
          {body.atmosphereTrace ? (
            <>
              <p className="mt-2.5 text-[10.5px] leading-[1.8] text-slate-400">
                {t('inspector.traceOnly')}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {body.atmosphere.map((component) => (
                  <span key={component.formula} className="formula-chip">
                    {component.formula}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-3 space-y-2.5">
              {body.atmosphere.map((component) => {
                const percent = component.percent ?? 0;
                return (
                  <div key={component.formula}>
                    <div className="flex items-baseline justify-between gap-3 text-[11.5px] leading-[1.7]">
                      <span className="font-medium text-slate-200">
                        {component.formula === 'Other' ? t('inspector.otherElement') : component.formula}
                      </span>
                      <span className="tabular-nums text-slate-400">{f.formatPercent(percent)}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(percent, 0.5)}%`,
                          background: `linear-gradient(90deg, ${body.accent}, ${body.accentSoft})`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <p className={`mt-3 text-[10.5px] text-slate-400 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.75]'}`}>
            {t(`bodies.${body.id}.atmosphereNote`)}
          </p>
        </section>
        </>
      </div>

      {/* Footer navigation */}
      <div className="flex shrink-0 items-stretch gap-1 border-t border-white/10 bg-[#050916]/80 px-2.5 py-2 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => onNavigate(prevId)}
          title={`${t('inspector.previous')}: ${t(`bodies.${prevId}.name`)}`}
          className="group flex min-w-0 flex-1 items-center gap-1.5 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-white/[0.06]"
        >
          <ChevronLeft className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:-translate-x-0.5 group-hover:text-cyan-200" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-[9.5px] leading-[1.7] text-slate-500">{t('inspector.previous')}</span>
            <span className="block truncate text-[11.5px] leading-[1.75] text-slate-200">
              {t(`bodies.${prevId}.shortName`)}
            </span>
          </span>
        </button>
        <span className="my-1.5 w-px shrink-0 bg-white/10" aria-hidden="true" />
        <button
          type="button"
          onClick={onOpenCompare}
          aria-label={t('compare.title')}
          title={t('compare.title')}
          className="inline-flex w-11 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-slate-400 transition-colors hover:bg-cyan-400/10 hover:text-cyan-100"
        >
          <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap text-[9px] leading-[1.7]">{t('controls.compare')}</span>
        </button>
        <span className="my-1.5 w-px shrink-0 bg-white/10" aria-hidden="true" />
        <button
          type="button"
          onClick={() => onNavigate(nextId)}
          title={`${t('inspector.next')}: ${t(`bodies.${nextId}.name`)}`}
          className="group flex min-w-0 flex-1 items-center justify-end gap-1.5 rounded-xl px-2 py-1.5 text-right transition-colors hover:bg-white/[0.06]"
        >
          <span className="min-w-0">
            <span className="block text-[9.5px] leading-[1.7] text-slate-500">{t('inspector.next')}</span>
            <span className="block truncate text-[11.5px] leading-[1.75] text-slate-200">
              {t(`bodies.${nextId}.shortName`)}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-200" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
