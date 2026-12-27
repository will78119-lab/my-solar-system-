import { useEffect, useMemo, useState } from 'react';
import {
  Eye,
  Gauge,
  History,
  Layers,
  Navigation,
  Radio,
  RefreshCw,
  Satellite as SatelliteIcon,
  X,
} from 'lucide-react';
import {
  EARTH_LAYERS,
  SATELLITES,
  SATELLITE_BY_ID,
  SATELLITE_CATEGORIES,
  type EarthLayerId,
  type SatelliteCategoryId,
  type SatelliteLayerState,
} from '../../data/earthExplorer';
import { useI18n } from '../../i18n';
import { Modal } from './Modal';

export type EarthView = 'structure' | 'satellites' | 'history';

interface EarthExplorerProps {
  open: boolean;
  view: EarthView;
  onViewChange: (view: EarthView) => void;
  onClose: () => void;
  layers: SatelliteLayerState;
  onToggleLayer: (id: SatelliteCategoryId) => void;
  selectedSatelliteId: string;
  onSelectSatellite: (id: string) => void;
}

export interface IssLive {
  latitude: number;
  longitude: number;
  altitude: number;
  velocity: number;
  visibility: string;
  footprint: number;
  timestamp: number;
}

const ISS_API = 'https://api.wheretheiss.at/v1/satellites/25544';

function annulusPath(cx: number, cy: number, outer: number, inner: number): string {
  if (inner <= 0) {
    return `M ${cx - outer} ${cy} a ${outer} ${outer} 0 1 0 ${outer * 2} 0 a ${outer} ${outer} 0 1 0 ${-outer * 2} 0 Z`;
  }
  return [
    `M ${cx - outer} ${cy}`,
    `a ${outer} ${outer} 0 1 0 ${outer * 2} 0`,
    `a ${outer} ${outer} 0 1 0 ${-outer * 2} 0 Z`,
    `M ${cx - inner} ${cy}`,
    `a ${inner} ${inner} 0 1 1 ${inner * 2} 0`,
    `a ${inner} ${inner} 0 1 1 ${-inner * 2} 0 Z`,
  ].join(' ');
}

export function useIssLive(active: boolean) {
  const [data, setData] = useState<IssLive | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    let cancelled = false;
    const controller = new AbortController();

    const load = async () => {
      setLoading(true);
      try {
        const response = await fetch(ISS_API, { signal: controller.signal });
        if (!response.ok) throw new Error(`ISS API ${response.status}`);
        const json = (await response.json()) as IssLive;
        if (!cancelled) {
          setData(json);
          setError(false);
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    const timer = window.setInterval(load, 10_000);
    return () => {
      cancelled = true;
      controller.abort();
      window.clearInterval(timer);
    };
  }, [active]);

  return { data, error, loading };
}

export function EarthExplorer({
  open,
  view,
  onViewChange,
  onClose,
  layers,
  onToggleLayer,
  selectedSatelliteId,
  onSelectSatellite,
}: EarthExplorerProps) {
  const { lang, t, num, rawDigits } = useI18n();
  const [layerId, setLayerId] = useState<EarthLayerId>('outer-core');
  const layer = EARTH_LAYERS.find((item) => item.id === layerId) ?? EARTH_LAYERS[0];
  const satellite = SATELLITE_BY_ID[selectedSatelliteId] ?? SATELLITE_BY_ID.iss;
  const iss = useIssLive(open && view === 'satellites');
  const timeline = useMemo(() => [...SATELLITES].sort((a, b) => a.year - b.year), []);

  const bi = (value: { my: string; en: string }) => rawDigits(value[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';

  const tabs: { id: EarthView; icon: typeof Layers; label: string }[] = [
    { id: 'structure', icon: Layers, label: t('earth.tabStructure') },
    { id: 'satellites', icon: SatelliteIcon, label: t('earth.tabSatellites') },
    { id: 'history', icon: History, label: t('earth.tabHistory') },
  ];

  return (
    <Modal open={open} onClose={onClose} labelledBy="earth-explorer-title" maxWidthClass="max-w-5xl">
      <div className="flex max-h-[calc(100dvh-20px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass backdrop-blur-2xl sm:max-h-[calc(100dvh-40px)]">
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-white/10 px-5 pb-4 pt-5 sm:px-7">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(90% 160% at 92% 0%, rgba(56,189,248,0.28) 0%, transparent 55%), radial-gradient(70% 140% at 0% 100%, rgba(245,158,11,0.16) 0%, transparent 55%)',
            }}
            aria-hidden="true"
          />
          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className={`text-[10px] font-medium leading-[1.8] text-cyan-200/80 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}>
                {t('earth.eyebrow')}
              </p>
              <h2
                id="earth-explorer-title"
                className={`mt-1 font-semibold text-white ${lang === 'my' ? 'text-[22px] leading-[1.65] sm:text-[26px]' : 'text-[24px] leading-[1.2] tracking-[-0.02em] sm:text-[28px]'}`}
              >
                {t('earth.title')}
              </h2>
              <p className={`mt-1 max-w-xl text-[11.5px] text-slate-300 ${paragraph}`}>
                {t('earth.subtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('earth.close')}
              title={t('earth.close')}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/25 text-slate-200 transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="relative mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={t('earth.title')}>
            {tabs.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={view === id}
                onClick={() => onViewChange(id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium leading-[1.8] transition-all ${
                  view === id
                    ? 'border-cyan-300/40 bg-cyan-400/15 text-white shadow-[inset_0_0_0_1px_rgba(125,211,252,0.25)]'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-300/25 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="inspector-scroll flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
          {view === 'structure' && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
              {/* Cutaway diagram */}
              <div>
                <svg
                  viewBox="0 0 360 360"
                  className="mx-auto w-full max-w-[400px] drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
                  role="img"
                  aria-label={t('earth.cutawayLabel')}
                >
                  <defs>
                    <radialGradient id="earth-core-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fff7d6" />
                      <stop offset="55%" stopColor="#fde68a" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </radialGradient>
                    <radialGradient id="earth-shade" cx="35%" cy="30%" r="80%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.20" />
                      <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
                    </radialGradient>
                  </defs>
                  {[...EARTH_LAYERS].reverse().map((item) => {
                    const outer = item.outerFraction * 158;
                    const inner = item.innerFraction * 158;
                    const selected = item.id === layerId;
                    return (
                      <path
                        key={item.id}
                        d={annulusPath(180, 180, outer, inner)}
                        fill={item.id === 'inner-core' ? 'url(#earth-core-glow)' : item.color}
                        fillRule="evenodd"
                        fillOpacity={item.id === 'atmosphere' ? 0.28 : selected ? 1 : 0.82}
                        stroke={selected ? '#ffffff' : 'rgba(2,6,20,0.55)'}
                        strokeWidth={selected ? 2.2 : 1}
                        className="cursor-pointer transition-opacity hover:opacity-100"
                        onClick={() => setLayerId(item.id)}
                      >
                        <title>{bi(item.name)}</title>
                      </path>
                    );
                  })}
                  {/* Cutaway wedge shading */}
                  <path
                    d="M 180 180 L 180 22 A 158 158 0 0 1 292 68 Z"
                    fill="rgba(2,6,20,0.30)"
                    className="pointer-events-none"
                  />
                  <path
                    d="M 180 180 L 180 22 A 158 158 0 0 1 292 68 Z"
                    fill="none"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                    className="pointer-events-none"
                  />
                  <circle cx="180" cy="180" r="158" fill="url(#earth-shade)" className="pointer-events-none" />
                  {/* Depth markers */}
                  <g className="pointer-events-none" stroke="rgba(226,232,240,0.5)" strokeWidth="1">
                    <line x1="180" y1="180" x2="180" y2="338" strokeDasharray="3 4" />
                  </g>
                  <circle cx="180" cy="180" r="3" fill="#fff7d6" className="pointer-events-none" />
                </svg>
                <p className={`mt-2 text-center text-[10.5px] text-slate-400 ${paragraph}`}>
                  {t('earth.cutawayHint')}
                </p>
                {/* Depth scale */}
                <div className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5">
                  <h3 className="section-label">{t('earth.depthScale')}</h3>
                  <div className="relative mt-3 h-2 rounded-full bg-gradient-to-r from-sky-300 via-orange-400 to-amber-200">
                    {[
                      { pct: 0.2, label: t('earth.depthDrill') },
                      { pct: 2, label: t('earth.depthCrust') },
                      { pct: 46, label: t('earth.depthMantle') },
                      { pct: 100, label: t('earth.depthCentre') },
                    ].map((mark) => (
                      <span
                        key={mark.label}
                        className="absolute top-1/2 h-3 w-[2px] -translate-y-1/2 rounded bg-white/85"
                        style={{ left: `calc(${mark.pct}% - 1px)` }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between gap-2 text-[9.5px] leading-[1.7] text-slate-400">
                    <span>{t('earth.depthDrill')}</span>
                    <span>{t('earth.depthMantle')}</span>
                    <span>{t('earth.depthCentre')}</span>
                  </div>
                  <p className={`mt-2 text-[11px] text-slate-300 ${paragraph}`}>{t('earth.depthNote')}</p>
                </div>
              </div>

              {/* Layer picker + detail */}
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {EARTH_LAYERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLayerId(item.id)}
                      aria-pressed={item.id === layerId}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-[1.8] transition-all ${
                        item.id === layerId
                          ? 'border-white/35 bg-white/[0.12] text-white'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: item.color }} aria-hidden="true" />
                      {bi(item.name)}
                    </button>
                  ))}
                </div>

                <div
                  className="mt-4 rounded-3xl border p-5"
                  style={{
                    borderColor: `${layer.color}55`,
                    background: `linear-gradient(150deg, ${layer.color}26 0%, rgba(6,10,25,0.6) 55%)`,
                  }}
                >
                  <h3 className={`font-semibold text-white ${lang === 'my' ? 'text-[20px] leading-[1.65]' : 'text-[22px] leading-[1.25]'}`}>
                    {bi(layer.name)}
                  </h3>
                  <p className={`mt-2 text-[12.5px] text-slate-200 ${paragraph}`}>{bi(layer.description)}</p>
                  <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      [t('earth.layerDepth'), bi(layer.depth)],
                      [t('earth.layerThickness'), bi(layer.thickness)],
                      [t('earth.layerComposition'), bi(layer.composition)],
                      [t('earth.layerTemperature'), bi(layer.temperature)],
                      [t('earth.layerState'), bi(layer.state)],
                    ].map(([label, value]) => (
                      <div key={label} className="metric-card">
                        <dt className="text-[10px] leading-[1.75] text-slate-400">{label}</dt>
                        <dd className="mt-1 text-[12.5px] font-medium leading-[1.8] text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className={`mt-3 text-[10.5px] text-slate-500 ${paragraph}`}>{t('earth.structureNote')}</p>
              </div>
            </div>
          )}

          {view === 'satellites' && (
            <div className="space-y-6">
              {/* Live ISS */}
              <section className="rounded-3xl border border-amber-300/25 bg-gradient-to-br from-amber-400/[0.12] via-white/[0.03] to-transparent p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-[15px] font-semibold leading-[1.7] text-white">
                    <Radio className="h-4 w-4 text-amber-200" aria-hidden="true" />
                    {t('earth.issLiveTitle')}
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 text-[9.5px] font-semibold leading-[1.6] text-emerald-200">
                      <span className={`h-1.5 w-1.5 rounded-full ${iss.data && !iss.error ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]' : 'bg-slate-500'}`} aria-hidden="true" />
                      LIVE
                    </span>
                  </h3>
                  {iss.loading && <RefreshCw className="h-3.5 w-3.5 animate-spin text-slate-400" aria-hidden="true" />}
                </div>
                {iss.data ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                      {[
                        [t('earth.issLatitude'), `${num(Math.abs(iss.data.latitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.latitude >= 0 ? t('earth.north') : t('earth.south')}`],
                        [t('earth.issLongitude'), `${num(Math.abs(iss.data.longitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.longitude >= 0 ? t('earth.east') : t('earth.west')}`],
                        [t('earth.issAltitude'), `${num(iss.data.altitude, { maximumFractionDigits: 0 })} km`],
                        [t('earth.issVelocity'), `${num(iss.data.velocity, { maximumFractionDigits: 0 })} km/h`],
                      ].map(([label, value]) => (
                        <div key={label} className="metric-card">
                          <div className="text-[10px] leading-[1.75] text-slate-400">{label}</div>
                          <div className="mt-1 text-[14px] font-semibold tabular-nums leading-[1.7] text-white">{value}</div>
                        </div>
                      ))}
                    </div>
                    <p className={`mt-3 text-[11px] text-slate-300 ${paragraph}`}>
                      {t('earth.issVisibility', {
                        state: iss.data.visibility === 'daylight' ? t('earth.issDaylight') : t('earth.issEclipsed'),
                      })}{' '}
                      {t('earth.issLiveNote')}
                    </p>
                  </>
                ) : (
                  <p className={`mt-3 text-[12px] text-slate-300 ${paragraph}`}>
                    {iss.error ? t('earth.issError') : t('earth.issLoading')}
                  </p>
                )}
              </section>

              {/* Category toggles */}
              <section>
                <h3 className="section-label">{t('earth.layersTitle')}</h3>
                <p className={`mt-2 text-[11.5px] text-slate-400 ${paragraph}`}>{t('earth.layersHint')}</p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {SATELLITE_CATEGORIES.map((category) => {
                    const on = layers[category.id];
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => onToggleLayer(category.id)}
                        aria-pressed={on}
                        className={`rounded-2xl border p-3 text-left transition-all ${
                          on
                            ? 'border-white/20 bg-white/[0.07]'
                            : 'border-white/[0.07] bg-white/[0.02] opacity-55 hover:opacity-85'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 text-[12px] font-semibold leading-[1.75] text-white">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: category.color, boxShadow: `0 0 8px ${category.color}` }} aria-hidden="true" />
                            {bi(category.name)}
                          </span>
                          <Eye className={`h-3.5 w-3.5 ${on ? 'text-cyan-200' : 'text-slate-500'}`} aria-hidden="true" />
                        </span>
                        <span className={`mt-1 block text-[10.5px] text-slate-400 ${paragraph}`}>
                          {bi(category.description)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Catalog + detail */}
              <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <div>
                  <h3 className="section-label">{t('earth.catalogTitle')}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {timeline.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onSelectSatellite(item.id)}
                          aria-pressed={item.id === satellite.id}
                          className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all ${
                            item.id === satellite.id
                              ? 'border-cyan-300/35 bg-cyan-400/[0.12]'
                              : 'border-white/[0.06] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: item.color }} aria-hidden="true" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[12.5px] font-medium leading-[1.75] text-white">
                              {bi(item.name)}
                            </span>
                            <span className="block truncate text-[10px] leading-[1.7] text-slate-400">
                              {bi(SATELLITE_CATEGORIES.find((c) => c.id === item.category)?.name ?? { my: '', en: '' })}
                            </span>
                          </span>
                          <span className="shrink-0 text-[11px] font-semibold tabular-nums text-slate-300">
                            {num(item.year, { useGrouping: false, maximumFractionDigits: 0 })}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className="h-fit rounded-3xl border p-5 lg:sticky lg:top-0"
                  style={{
                    borderColor: `${satellite.color}55`,
                    background: `linear-gradient(150deg, ${satellite.color}22 0%, rgba(6,10,25,0.6) 55%)`,
                  }}
                >
                  <p className="text-[10px] font-medium leading-[1.8] text-slate-400">
                    {num(satellite.year, { useGrouping: false, maximumFractionDigits: 0 })} · {bi(satellite.operator)}
                  </p>
                  <h3 className={`mt-1 font-semibold text-white ${lang === 'my' ? 'text-[20px] leading-[1.65]' : 'text-[22px] leading-[1.25]'}`}>
                    {bi(satellite.name)}
                  </h3>
                  <p className={`mt-2 text-[12.5px] text-slate-200 ${paragraph}`}>{bi(satellite.history)}</p>
                  <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      [t('earth.satPurpose'), bi(satellite.purpose)],
                      [t('earth.satOrbit'), bi(satellite.orbit)],
                      [
                        t('earth.satAltitude'),
                        satellite.altitudeKm !== null ? `${num(satellite.altitudeKm)} km` : '—',
                      ],
                      [t('earth.satStatus'), bi(satellite.status)],
                    ].map(([label, value]) => (
                      <div key={label} className="metric-card">
                        <dt className="text-[10px] leading-[1.75] text-slate-400">{label}</dt>
                        <dd className="mt-1 text-[12px] font-medium leading-[1.8] text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  {satellite.id === 'iss' && (
                    <p className={`mt-3 flex items-start gap-1.5 text-[11px] text-amber-100/90 ${paragraph}`}>
                      <Gauge className="mt-[3px] h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {t('earth.issSceneNote')}
                    </p>
                  )}
                </div>
              </section>
            </div>
          )}

          {view === 'history' && (
            <div>
              <p className={`max-w-2xl text-[12.5px] text-slate-300 ${paragraph}`}>{t('earth.historyIntro')}</p>
              <ol className="relative mt-6 space-y-5 border-l border-white/10 pl-6 sm:ml-3">
                {timeline.map((item) => (
                  <li key={item.id} className="relative">
                    <span
                      className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#060a19]"
                      style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }}
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSatellite(item.id);
                        onViewChange('satellites');
                      }}
                      className="block w-full rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-left transition-all hover:border-cyan-300/25 hover:bg-white/[0.06]"
                    >
                      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <span className="text-[16px] font-bold tabular-nums leading-[1.6] text-cyan-100">
                          {num(item.year, { useGrouping: false, maximumFractionDigits: 0 })}
                        </span>
                        <span className="text-[14px] font-semibold leading-[1.75] text-white">{bi(item.name)}</span>
                        <span className="text-[10.5px] leading-[1.75] text-slate-400">{bi(item.operator)}</span>
                      </span>
                      <span className={`mt-1.5 block text-[12px] text-slate-300 ${paragraph}`}>{bi(item.history)}</span>
                      <span className="mt-2 flex items-center gap-1.5 text-[10.5px] font-medium leading-[1.75] text-cyan-200/90">
                        <Navigation className="h-3 w-3" aria-hidden="true" />
                        {t('earth.historyOpen')}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className={`mt-5 text-[10.5px] text-slate-500 ${paragraph}`}>{t('earth.historyNote')}</p>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
