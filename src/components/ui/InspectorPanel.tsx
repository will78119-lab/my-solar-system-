import { useEffect, useRef, type ReactNode } from 'react';
import {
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

interface InspectorPanelProps {
  focusId: BodyId | null;
  open: boolean;
  onClose: () => void;
  onNavigate: (id: BodyId) => void;
  onOpenCompare: () => void;
  onOpenEarthExplorer: (view: EarthView) => void;
  onOpenEarthDetail: (tab: 'interior' | 'orbit' | 'stations') => void;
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
  distanceUnit,
  tempUnit,
  onDistanceUnitChange,
  onTempUnitChange,
}: InspectorPanelProps) {
  const { lang, t, tList, num } = useI18n();
  const f = useFormatters();
  const scrollRef = useRef<HTMLDivElement>(null);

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
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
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
          background: `radial-gradient(120% 130% at 88% 0%, ${body.accent}33 0%, transparent 56%), linear-gradient(140deg, ${body.gradient[0]}f2 0%, ${body.gradient[1]}59 46%, rgba(6,10,25,0.95) 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full opacity-[0.16] blur-2xl"
          style={{ background: body.accent }}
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
        {body.id === 'earth' && (
          <section className="rounded-3xl border border-cyan-300/25 bg-[#0a1428] p-2.5 sm:p-3.5">
            <h3 className="section-label">{t('earth.explorerTitle')}</h3>
            {/* Two ways to study Earth: normal (this panel) or detailed 3D */}
            <div className="mt-2 grid grid-cols-2 gap-1.5 sm:gap-2">
              <div className="rounded-2xl border border-cyan-300/40 bg-cyan-400/[0.12] px-2 py-2 sm:px-3 sm:py-2.5" aria-current="true">
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold leading-[1.7] text-white sm:text-[13px] sm:leading-[1.8]">
                  <BookOpen className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
                  {t('earth.normalStudy')}
                </p>
                <p className={`mt-0.5 hidden text-[11px] text-slate-300 sm:block ${lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]'}`}>
                  {t('earth.normalStudyHint')}
                </p>
              </div>
                <button
                  type="button"
                  onClick={() => onOpenEarthDetail('interior')}
                  className="rounded-2xl border border-amber-300/40 bg-amber-400/[0.16] px-2 py-2 text-left sm:px-3 sm:py-2.5 transition-all hover:border-amber-200/60 hover:brightness-110 active:scale-[0.99]"
                >
                  <span className="flex items-center gap-1.5 text-[11.5px] font-bold leading-[1.7] sm:text-[12.5px] sm:leading-[1.8] text-white">
                    <Layers className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
                    {t('earth.interiorStudy')}
                  </span>
                  <span className={`mt-0.5 hidden text-[10.5px] text-slate-100 sm:block ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                    {t('earth.interiorStudyHint')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEarthDetail('orbit')}
                  className="rounded-2xl border border-sky-300/40 bg-sky-400/[0.16] px-2 py-2 text-left sm:px-3 sm:py-2.5 transition-all hover:border-sky-200/60 hover:brightness-110 active:scale-[0.99]"
                >
                  <span className="flex items-center gap-1.5 text-[11.5px] font-bold leading-[1.7] sm:text-[12.5px] sm:leading-[1.8] text-white">
                    <OrbitIcon className="h-4 w-4 shrink-0 text-sky-200" aria-hidden="true" />
                    {t('earth.orbitStudy')}
                  </span>
                  <span className={`mt-0.5 hidden text-[10.5px] text-slate-100 sm:block ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                    {t('earth.orbitStudyHint')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEarthDetail('stations')}
                  className="rounded-2xl border border-cyan-300/40 bg-cyan-400/[0.16] px-2 py-2 text-left sm:px-3 sm:py-2.5 transition-all hover:border-cyan-200/60 hover:brightness-110 active:scale-[0.99]"
                >
                  <span className="flex items-center gap-1.5 text-[11.5px] font-bold leading-[1.7] sm:text-[12.5px] sm:leading-[1.8] text-white">
                    <SatelliteIcon className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
                    {t('earth.stationsStudy')}
                  </span>
                  <span className={`mt-0.5 hidden text-[10.5px] text-slate-100 sm:block ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                    {t('earth.stationsStudyHint')}
                  </span>
                </button>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {(
                [
                  { view: 'structure' as EarthView, icon: Layers, label: t('earth.tabStructure') },
                  { view: 'satellites' as EarthView, icon: SatelliteIcon, label: t('earth.tabSatellites') },
                  { view: 'history' as EarthView, icon: History, label: t('earth.tabHistory') },
                ]
              ).map(({ view, icon: Icon, label }) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => onOpenEarthExplorer(view)}
                  className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-black/25 px-2 py-2 text-center text-[10.5px] font-medium leading-[1.7] text-slate-100 transition-all hover:border-cyan-300/40 hover:bg-cyan-400/15 active:scale-[0.99]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </section>
        )}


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
