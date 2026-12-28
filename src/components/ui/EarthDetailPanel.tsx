import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Rocket,
  RotateCcw,
  Satellite as SatelliteIcon,
  Search,
  X,
} from 'lucide-react';
import {
  DETAIL_STATION_IDS,
  EARTH_LAYERS,
  ORBIT_CRAFT,
  ORBIT_CRAFT_BY_ID,
  SATELLITE_BY_ID,
  SATELLITE_CATEGORIES,
  STATION_FACTS,
  type EarthDetailTab,
  type EarthLayerId,
  type SatelliteCategoryId,
  type SatelliteLayerState,
} from '../../data/earthExplorer';
import { SPEED_PRESETS, type SpeedId } from '../../sim/simulation';
import { useI18n } from '../../i18n';
import { useIssLive } from './EarthExplorer';

interface EarthDetailPanelProps {
  open: boolean;
  tab: EarthDetailTab;
  orbitFocusId: string | null;
  onFocusOrbitCraft: (id: string | null) => void;
  onShowcaseStation: (id: string) => void;
  layers: SatelliteLayerState;
  onToggleLayer: (id: SatelliteCategoryId) => void;
  playing: boolean;
  speedId: SpeedId;
  onTogglePlay: () => void;
  onSpeedChange: (id: SpeedId) => void;
  explode: number;
  onExplodeChange: (value: number) => void;
  onAnimateExplode: (target: number) => void;
  focusedStationId: string | null;
  selectedLayerId: EarthLayerId;
  onSelectLayer: (id: EarthLayerId) => void;
  cutaway: number;
  showLabels: boolean;
  onCutawayChange: (value: number) => void;
  onFocusStation: (id: string | null) => void;
  onOpenSpacecraft: (id: string) => void;
  onExit: () => void;
}

/**
 * Detailed Mode control + reading panel. Solid/opaque background, bottom
 * sheet on phones, side panel on larger screens.
 */
export function EarthDetailPanel({
  open,
  tab,
  orbitFocusId,
  onFocusOrbitCraft,
  onShowcaseStation,
  layers,
  onToggleLayer,
  playing,
  speedId,
  onTogglePlay,
  onSpeedChange,
  explode,
  onExplodeChange,
  onAnimateExplode,
  focusedStationId,
  selectedLayerId,
  onSelectLayer,
  cutaway,
  showLabels,
  onCutawayChange,
  onFocusStation,
  onOpenSpacecraft,
  onExit,
}: EarthDetailPanelProps) {
  const { lang, t, num, rawDigits } = useI18n();
  const iss = useIssLive(open && (focusedStationId === 'iss' || (tab === 'orbit' && orbitFocusId === 'iss')));
  const scrollRef = useRef<HTMLDivElement>(null);
  const orbitDetailRef = useRef<HTMLDivElement>(null);
  const [craftQuery, setCraftQuery] = useState('');
  // Switching target (Earth <-> station) starts reading from the top.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [focusedStationId, tab, open]);
  // Tapping a craft brings its explanation into view below the list.
  useEffect(() => {
    if (tab === 'orbit' && orbitFocusId) {
      orbitDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [tab, orbitFocusId]);
  if (!open) return null;

  const bi = (value: { my: string; en: string }) => rawDigits(value[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  const layer = EARTH_LAYERS.find((item) => item.id === selectedLayerId) ?? EARTH_LAYERS[0];
  const station = focusedStationId ? SATELLITE_BY_ID[focusedStationId] : null;
  const facts = focusedStationId ? STATION_FACTS[focusedStationId] : null;
  const orbitCraft = orbitFocusId ? ORBIT_CRAFT_BY_ID[orbitFocusId] : null;
  const orbitSatellite = orbitFocusId ? SATELLITE_BY_ID[orbitFocusId] : null;

  return (
    <>
      {tab === 'interior' && showLabels && (
        <LayerLabelOverlay
          explode={explode}
          selectedLayerId={selectedLayerId}
          onSelectLayer={onSelectLayer}
          labelFor={(id) => bi(EARTH_LAYERS.find((item) => item.id === id)!.name)}
        />
      )}
    <aside
      className="phone-panel fixed inset-x-3 bottom-[84px] z-[60] flex max-h-[46dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-24 sm:max-h-none sm:w-[384px]"
      aria-label={t('earth.detailTitle')}
    >
      {/* Header */}
      <div className="relative shrink-0 border-b border-white/10 px-4 pb-3 pt-4 sm:px-5">
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-cyan-400/20 active:scale-[0.99]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t('earth.hubBack')}
            </button>
            <p className={`mt-2 text-[10px] font-medium leading-[1.8] text-cyan-200/80 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}>
              {t('earth.detailEyebrow')}
            </p>
            <h2
              className={`mt-0.5 font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25] tracking-[-0.02em]'}`}
            >
              {tab === 'stations' && station
                ? bi(station.name)
                : tab === 'orbit'
                  ? orbitSatellite
                    ? bi(orbitSatellite.name)
                    : t('earth.orbitTitle')
                  : t('earth.detailTitle')}
            </h2>
            <p className={`mt-0.5 text-[11px] text-slate-300 ${paragraph}`}>
              {tab === 'stations'
                ? t('earth.stationsHint')
                : tab === 'orbit'
                  ? t('earth.orbitHint')
                  : t('earth.detailHint')}
            </p>
          </div>
          <button
            type="button"
            onClick={onExit}
            aria-label={t('earth.detailExit')}
            title={t('earth.detailExit')}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {tab === 'stations' && (
          <div className="relative mt-2 flex items-center gap-1.5">
            <button
              type="button"
              aria-label={t('earth.prevStation')}
              title={t('earth.prevStation')}
              onClick={() => {
                const idx = DETAIL_STATION_IDS.indexOf((focusedStationId ?? 'iss') as (typeof DETAIL_STATION_IDS)[number]);
                onFocusStation(DETAIL_STATION_IDS[(idx - 1 + DETAIL_STATION_IDS.length) % DETAIL_STATION_IDS.length]);
              }}
              className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition-all hover:border-amber-300/40 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex flex-1 flex-wrap justify-center gap-1.5">
              {DETAIL_STATION_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onFocusStation(id)}
                  aria-pressed={focusedStationId === id}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] transition-all ${
                    focusedStationId === id
                      ? 'border-amber-300/50 bg-amber-400/20 text-white'
                      : 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-amber-300/30 hover:text-white'
                  }`}
                >
                  <SatelliteIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {id === 'iss' ? 'ISS' : id === 'tiangong' ? 'Tiangong' : 'Hubble'}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={t('earth.nextStation')}
              title={t('earth.nextStation')}
              onClick={() => {
                const idx = DETAIL_STATION_IDS.indexOf((focusedStationId ?? 'iss') as (typeof DETAIL_STATION_IDS)[number]);
                onFocusStation(DETAIL_STATION_IDS[(idx + 1) % DETAIL_STATION_IDS.length]);
              }}
              className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition-all hover:border-amber-300/40 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div ref={scrollRef} className="inspector-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        {tab === 'orbit' ? (
          <section>
            {/* Find a craft: search + grouped list, all visible */}
            <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-3 py-2.5 focus-within:border-sky-300/50">
              <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={craftQuery}
                onChange={(event) => setCraftQuery(event.target.value)}
                placeholder={t('earth.orbitCraftSearch')}
                aria-label={t('earth.orbitCraftSearch')}
                className="w-full bg-transparent text-[12.5px] leading-[1.7] text-white placeholder:text-slate-500 focus:outline-none"
              />
            </label>
            {(() => {
              const q = craftQuery.trim().toLowerCase();
              const groups = SATELLITE_CATEGORIES.map((category) => ({
                category,
                craft: ORBIT_CRAFT.filter(
                  (craft) =>
                    craft.category === category.id &&
                    layers[craft.category] &&
                    (!q ||
                      craft.id.includes(q) ||
                      SATELLITE_BY_ID[craft.id]?.name.en.toLowerCase().includes(q) ||
                      SATELLITE_BY_ID[craft.id]?.name.my.includes(craftQuery.trim())),
                ),
              })).filter((group) => group.craft.length > 0);
              if (groups.length === 0) {
                return (
                  <p className={`mt-3 text-[12px] text-slate-400 ${paragraph}`}>{t('earth.orbitCraftNone')}</p>
                );
              }
              return groups.map(({ category, craft }) => (
                <div key={category.id} className="mt-3">
                  <h3 className="flex items-center gap-1.5 text-[11px] font-semibold leading-[1.8] text-slate-300">
                    <span className="h-2 w-2 rounded-full" style={{ background: category.color }} aria-hidden="true" />
                    {bi(category.name)}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {craft.map((item) => {
                      const sat = SATELLITE_BY_ID[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onFocusOrbitCraft(orbitFocusId === item.id ? null : item.id)}
                          aria-pressed={orbitFocusId === item.id}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold leading-[1.8] transition-all ${
                            orbitFocusId === item.id
                              ? 'border-amber-300/60 bg-amber-400/20 text-white'
                              : 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-amber-300/30 hover:text-white'
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full" style={{ background: sat?.color ?? '#7dd3fc' }} aria-hidden="true" />
                          {item.id === 'iss' ? 'ISS' : item.id === 'tiangong' ? 'Tiangong' : item.id === 'hubble' ? 'Hubble' : item.id === 'navstar-gps' ? 'GPS' : item.id === 'goes' ? 'GOES' : item.id === 'starlink' ? 'Starlink' : 'Landsat 9'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ));
            })()}

            {orbitCraft && orbitSatellite ? (
              <div ref={orbitDetailRef} className="mt-4 scroll-mt-2">
                <p className={`text-[13px] text-slate-100 ${paragraph}`}>{bi(orbitSatellite.history)}</p>
                <dl className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    [t('earth.orbitAltitude'), `${num(orbitCraft.altitudeKm)} km`],
                    [t('earth.orbitPeriod'), bi(orbitCraft.periodLabel)],
                    [t('earth.orbitInclination'), `${num(orbitCraft.inclinationDeg, { maximumFractionDigits: 1 })}°`],
                    [t('earth.satPurpose'), bi(orbitSatellite.purpose)],
                    [t('earth.satStatus'), bi(orbitSatellite.status)],
                    [t('earth.satOrbit'), bi(orbitSatellite.orbit)],
                  ].map(([label, value]) => (
                    <div key={label} className="metric-card">
                      <dt className="text-[10px] leading-[1.75] text-slate-400">{label}</dt>
                      <dd className="mt-1 text-[12px] font-medium leading-[1.8] text-white">{value}</dd>
                    </div>
                  ))}
                </dl>

                {orbitCraft.id === 'iss' && iss.data && (
                  <div className="mt-3 rounded-2xl border border-emerald-300/25 bg-emerald-400/[0.08] p-3.5">
                    <h3 className="flex items-center gap-2 text-[12.5px] font-semibold leading-[1.75] text-white">
                      <Radio className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                      {t('earth.issLiveTitle')}
                      <span className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 text-[9.5px] font-semibold leading-[1.6] text-emerald-200">LIVE</span>
                    </h3>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {[
                        [t('earth.issLatitude'), `${num(Math.abs(iss.data.latitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.latitude >= 0 ? t('earth.north') : t('earth.south')}`],
                        [t('earth.issLongitude'), `${num(Math.abs(iss.data.longitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.longitude >= 0 ? t('earth.east') : t('earth.west')}`],
                        [t('earth.issAltitude'), `${num(iss.data.altitude, { maximumFractionDigits: 0 })} km`],
                        [t('earth.issVelocity'), `${num(iss.data.velocity, { maximumFractionDigits: 0 })} km/h`],
                      ].map(([label, value]) => (
                        <div key={label} className="metric-card">
                          <div className="text-[10px] leading-[1.75] text-slate-400">{label}</div>
                          <div className="mt-0.5 text-[13.5px] font-semibold tabular-nums leading-[1.7] text-white">{value}</div>
                        </div>
                      ))}
                    </div>
                    <p className={`mt-2.5 text-[11px] text-slate-300 ${paragraph}`}>{t('earth.orbitLiveIss')}</p>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-1 gap-1.5">
                  {orbitCraft.hasDeepHistory && (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenSpacecraft(orbitCraft.id)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-400/15 px-3 py-2.5 text-[12.5px] font-bold leading-[1.8] text-white transition-all hover:bg-amber-400/25 active:scale-[0.99]"
                      >
                        <Rocket className="h-4 w-4" aria-hidden="true" />
                        {t('spacecraft.deepHistory')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onShowcaseStation(orbitCraft.id)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[12.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-white/[0.1] active:scale-[0.99]"
                      >
                        <SatelliteIcon className="h-4 w-4" aria-hidden="true" />
                        {t('earth.orbitShowcase')}
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => onFocusOrbitCraft(null)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-sky-300/35 bg-sky-400/10 px-3 py-2.5 text-[12.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-sky-400/20 active:scale-[0.99]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    {t('earth.orbitBackToEarth')}
                  </button>
                </div>
              </div>
            ) : (
              <p className={`mt-3 rounded-2xl border border-sky-300/25 bg-sky-400/[0.08] p-3 text-[12px] text-sky-50 ${paragraph}`}>
                {t('earth.orbitIllustrative')}
              </p>
            )}

            {/* Secondary controls, grouped and collapsed */}
            <details className="group mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.03]">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-[12px] font-semibold leading-[1.8] text-white [&::-webkit-details-marker]:hidden">
                {t('earth.orbitLayersTitle')}
                <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="flex flex-wrap gap-1.5 px-3.5 pb-3.5">
                {SATELLITE_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => onToggleLayer(category.id)}
                    aria-pressed={layers[category.id]}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-[1.8] transition-all ${
                      layers[category.id]
                        ? 'border-white/35 bg-white/[0.13] text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-500 hover:text-slate-200'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: category.color, opacity: layers[category.id] ? 1 : 0.35 }} aria-hidden="true" />
                    {bi(category.name)}
                  </button>
                ))}
              </div>
            </details>
            <details className="group mt-2 rounded-2xl border border-white/[0.08] bg-white/[0.03]">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-[12px] font-semibold leading-[1.8] text-white [&::-webkit-details-marker]:hidden">
                {t('earth.orbitSpeed')}
                <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="flex items-center gap-1.5 px-3.5 pb-3.5">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label={playing ? t('earth.orbitPause') : t('earth.orbitPlay')}
                  className="inline-flex h-[40px] w-[44px] shrink-0 items-center justify-center rounded-full border border-sky-300/40 bg-sky-400/15 text-white transition-all hover:bg-sky-400/25"
                >
                  {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                </button>
                <div className="relative min-w-0 flex-1">
                  <div className="inspector-scroll flex gap-1 overflow-x-auto pb-1 pr-6" role="group" aria-label={t('earth.orbitSpeed')}>
                    {SPEED_PRESETS.filter((preset) => preset.id !== 'month' && preset.id !== 'year').map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onSpeedChange(preset.id)}
                        aria-pressed={speedId === preset.id}
                        className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[10.5px] font-semibold leading-[1.7] transition-all ${
                          speedId === preset.id
                            ? 'border-sky-300/60 bg-sky-400/25 text-white'
                            : 'border-white/10 bg-white/[0.05] text-slate-300 hover:text-white'
                        }`}
                      >
                        {t(`time.speeds.${preset.id}`)}
                      </button>
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0a0f22] to-transparent" aria-hidden="true" />
                </div>
              </div>
            </details>
          </section>
        ) : tab === 'stations' && station && facts ? (
          <section>
            <p className="text-[10.5px] font-medium leading-[1.8] text-slate-400">
              {num(station.year, { useGrouping: false, maximumFractionDigits: 0 })} · {bi(station.operator)}
            </p>
            <p className={`mt-2 text-[13px] text-slate-100 ${paragraph}`}>{bi(station.history)}</p>
            <p className={`mt-2.5 rounded-2xl border border-amber-300/25 bg-amber-400/10 p-3 text-[12px] text-amber-50 ${paragraph}`}>
              {bi(facts.highlight)}
            </p>

            {station.id === 'iss' && (
              <div className="mt-3 rounded-2xl border border-emerald-300/25 bg-emerald-400/[0.08] p-3.5">
                <h3 className="flex items-center gap-2 text-[12.5px] font-semibold leading-[1.75] text-white">
                  <Radio className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                  {t('earth.issLiveTitle')}
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 text-[9.5px] font-semibold leading-[1.6] text-emerald-200">
                    <span className={`h-1.5 w-1.5 rounded-full ${iss.data && !iss.error ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]' : 'bg-slate-500'}`} aria-hidden="true" />
                    LIVE
                  </span>
                  {iss.loading && <RefreshCw className="h-3.5 w-3.5 animate-spin text-slate-400" aria-hidden="true" />}
                </h3>
                {iss.data ? (
                  <>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {[
                        [t('earth.issLatitude'), `${num(Math.abs(iss.data.latitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.latitude >= 0 ? t('earth.north') : t('earth.south')}`],
                        [t('earth.issLongitude'), `${num(Math.abs(iss.data.longitude), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}° ${iss.data.longitude >= 0 ? t('earth.east') : t('earth.west')}`],
                        [t('earth.issAltitude'), `${num(iss.data.altitude, { maximumFractionDigits: 0 })} km`],
                        [t('earth.issVelocity'), `${num(iss.data.velocity, { maximumFractionDigits: 0 })} km/h`],
                      ].map(([label, value]) => (
                        <div key={label} className="metric-card">
                          <div className="text-[10px] leading-[1.75] text-slate-400">{label}</div>
                          <div className="mt-0.5 text-[13.5px] font-semibold tabular-nums leading-[1.7] text-white">{value}</div>
                        </div>
                      ))}
                    </div>
                    <p className={`mt-2.5 text-[11px] text-slate-300 ${paragraph}`}>
                      {t('earth.issVisibility', {
                        state: iss.data.visibility === 'daylight' ? t('earth.issDaylight') : t('earth.issEclipsed'),
                      })}{' '}
                      {t('earth.issLiveNote')}
                    </p>
                  </>
                ) : (
                  <p className={`mt-2 text-[12px] text-slate-300 ${paragraph}`}>
                    {iss.error ? t('earth.issError') : t('earth.issLoading')}
                  </p>
                )}
              </div>
            )}

            <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                [t('earth.stationSize'), bi(facts.size)],
                [t('earth.stationMass'), bi(facts.mass)],
                [t('earth.stationCrew'), bi(facts.crew)],
                [t('earth.satPurpose'), bi(station.purpose)],
                [t('earth.satOrbit'), bi(station.orbit)],
                [
                  t('earth.satAltitude'),
                  station.altitudeKm !== null ? `${num(station.altitudeKm)} km` : '—',
                ],
                [t('earth.satStatus'), bi(station.status)],
              ].map(([label, value]) => (
                <div key={label} className="metric-card">
                  <dt className="text-[10px] leading-[1.75] text-slate-400">{label}</dt>
                  <dd className="mt-1 text-[12px] font-medium leading-[1.8] text-white">{value}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onOpenSpacecraft(station.id)}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-400/15 px-3 py-2.5 text-[12.5px] font-bold leading-[1.8] text-white transition-all hover:bg-amber-400/25 active:scale-[0.99]"
            >
              <Rocket className="h-4 w-4" aria-hidden="true" />
              {t('spacecraft.deepHistory')}
            </button>
            <p className={`mt-3 text-[10.5px] text-slate-500 ${paragraph}`}>{t('earth.detailPausedNote')}</p>
          </section>
        ) : (
          <section>
            {/* Layer picker */}
            <h3 className="section-label">{t('earth.detailLayersTitle')}</h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {EARTH_LAYERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectLayer(item.id)}
                  aria-pressed={item.id === selectedLayerId}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium leading-[1.8] transition-all ${
                    item.id === selectedLayerId
                      ? 'border-white/40 bg-white/[0.14] text-white'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: item.color }} aria-hidden="true" />
                  {bi(item.name)}
                </button>
              ))}
            </div>

            <div
              className="mt-3.5 rounded-3xl border p-4"
              style={{
                borderColor: `${layer.color}55`,
                background: `linear-gradient(150deg, ${layer.color}26 0%, rgba(6,10,25,0.65) 55%)`,
              }}
            >
              <h3 className={`font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25]'}`}>
                {bi(layer.name)}
              </h3>
              <p className={`mt-1.5 text-[12.5px] text-slate-100 ${paragraph}`}>{bi(layer.description)}</p>
              <dl className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  [t('earth.layerDepth'), bi(layer.depth)],
                  [t('earth.layerThickness'), bi(layer.thickness)],
                  [t('earth.layerComposition'), bi(layer.composition)],
                  [t('earth.layerTemperature'), bi(layer.temperature)],
                  [t('earth.layerState'), bi(layer.state)],
                ].map(([label, value]) => (
                  <div key={label} className="metric-card">
                    <dt className="text-[10px] leading-[1.75] text-slate-400">{label}</dt>
                    <dd className="mt-1 text-[12px] font-medium leading-[1.8] text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Exploded-layer animation */}
            <div className="mt-4 rounded-2xl border border-amber-300/25 bg-amber-400/[0.07] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[12px] font-semibold leading-[1.75] text-white">
                  {t('earth.explodeTitle')}
                </h3>
                <span className="text-[11px] font-semibold tabular-nums text-amber-200">
                  {num(Math.round(explode * 100))}%
                </span>
              </div>
              <button
                type="button"
                onClick={() => onAnimateExplode(explode > 0.5 ? 0 : 1)}
                className="mt-2 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/45 bg-amber-400/20 px-3 py-2 text-[12.5px] font-bold leading-[1.8] text-white transition-all hover:bg-amber-400/30 active:scale-[0.99]"
              >
                {explode > 0.5 ? (
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
                {explode > 0.5 ? t('earth.explodeReassemble') : t('earth.explodePlay')}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(explode * 100)}
                onChange={(event) => onExplodeChange(Number(event.target.value) / 100)}
                className="mt-2.5 w-full accent-amber-300"
                aria-label={t('earth.explodeTitle')}
              />
              <p className={`mt-1.5 text-[11px] text-slate-300 ${paragraph}`}>{t('earth.explodeHint')}</p>
            </div>

            {/* Cutaway slider */}
            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="earth-cutaway-slider" className="text-[12px] font-semibold leading-[1.75] text-white">
                  {t('earth.detailCutaway')}
                </label>
                <span className="text-[11px] font-semibold tabular-nums text-cyan-200">
                  {num(Math.round(cutaway * 100))}%
                </span>
              </div>
              <input
                id="earth-cutaway-slider"
                type="range"
                min={0}
                max={100}
                step={2}
                value={Math.round(cutaway * 100)}
                onChange={(event) => onCutawayChange(Number(event.target.value) / 100)}
                className="mt-2 w-full accent-cyan-300"
                aria-label={t('earth.detailCutaway')}
              />
              <div className="mt-1 flex justify-between text-[10px] leading-[1.7] text-slate-400">
                <span>{t('earth.detailCutawayClosed')}</span>
                <span>{t('earth.detailCutawayOpen')}</span>
              </div>
              <p className={`mt-2 text-[11px] text-slate-400 ${paragraph}`}>{t('earth.detailTapHint')}</p>
            </div>
          </section>
        )}

      </div>
    </aside>
    </>
  );
}

/**
 * Fixed side-column layer labels for the interior view. Projected 3D
 * labels kept stacking over the cutaway centre on portrait phones, so
 * labels now live in two DOM columns (outer layers left, inner right)
 * that can never overlap each other or cover the centre, with SVG leader
 * lines to approximate layer anchor points. Anchors shift with the
 * exploded amount so lines follow the separating shells.
 */
const LABEL_COLUMNS: { side: -1 | 1; ids: EarthLayerId[] }[] = [
  { side: -1, ids: ['atmosphere', 'crust', 'upper-mantle'] },
  { side: 1, ids: ['lower-mantle', 'outer-core', 'inner-core'] },
];
/** Mirrors EarthCutaway's exploded distances (radii) and anchor heights. */
const EXPLODE_DIST: Record<EarthLayerId, number> = {
  atmosphere: 1.18,
  crust: 0.95,
  'upper-mantle': 0.72,
  'lower-mantle': 0.5,
  'outer-core': 0.28,
  'inner-core': 0,
};
const ANCHOR_Y: Record<EarthLayerId, number> = {
  atmosphere: 0.5,
  crust: 0.36,
  'upper-mantle': 0.2,
  'lower-mantle': -0.04,
  'outer-core': -0.28,
  'inner-core': -0.04,
};

function LayerLabelOverlay({
  explode,
  selectedLayerId,
  onSelectLayer,
  labelFor,
}: {
  explode: number;
  selectedLayerId: EarthLayerId;
  onSelectLayer: (id: EarthLayerId) => void;
  labelFor: (id: EarthLayerId) => string;
}) {
  // Approximate subject geometry in viewport %, matching CameraRig's
  // detail framing (portrait band above the bottom sheet; desktop band
  // left of the side panel).
  const anchor = (id: EarthLayerId, side: -1 | 1, wide: boolean) => {
    const layer = EARTH_LAYERS.find((item) => item.id === id)!;
    const mid = (layer.outerFraction + layer.innerFraction) / 2;
    const centreX = wide ? 42 : 50;
    const centreY = wide ? 50 : 29;
    const radiusPctW = wide ? 22 : 27.5;
    const radiusPctH = wide ? 31 : 12.5;
    const explodeShift = ((EXPLODE_DIST[id] * 0.95 - 0.56) * explode * radiusPctW) / 1.045;
    return {
      x: centreX + side * mid * 0.8 * radiusPctW + explodeShift,
      y: centreY - ANCHOR_Y[id] * radiusPctH - explode * 1.5,
    };
  };
  const labelY = (index: number, wide: boolean) =>
    wide ? 14 + index * 36 : 10 + index * 17;

  const lines = (wide: boolean) => (
    <svg
      className={`absolute inset-0 h-full w-full ${wide ? 'hidden sm:block' : 'sm:hidden'}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {LABEL_COLUMNS.flatMap(({ side, ids }) =>
        ids.map((id, index) => {
          const layer = EARTH_LAYERS.find((item) => item.id === id)!;
          const a = anchor(id, side, wide);
          const selected = id === selectedLayerId;
          return (
            <g key={id}>
              <line
                x1={side < 0 ? (wide ? 9 : 24) : wide ? 64 : 76}
                y1={labelY(index, wide)}
                x2={a.x}
                y2={a.y}
                stroke={layer.color}
                strokeWidth={selected ? 1.6 : 1}
                opacity={selected ? 0.95 : 0.5}
                vectorEffect="non-scaling-stroke"
              />
              <circle cx={a.x} cy={a.y} r={selected ? 0.55 : 0.4} fill={layer.color} opacity={0.9} />
            </g>
          );
        }),
      )}
    </svg>
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-label="Earth layers">
      {lines(false)}
      {lines(true)}
      {LABEL_COLUMNS.map(({ side, ids }) => (
        <div
          key={side}
          className={`absolute top-[10%] flex h-[34%] flex-col justify-between sm:top-[14%] sm:h-[72%] ${
            side < 0 ? 'left-2 sm:left-5' : 'right-2 sm:right-[404px]'
          }`}
        >
          {ids.map((id) => {
            const layer = EARTH_LAYERS.find((item) => item.id === id)!;
            const selected = id === selectedLayerId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectLayer(id)}
                aria-pressed={selected}
                className="planet-tag pointer-events-auto max-w-[104px] cursor-pointer whitespace-normal text-left sm:max-w-[128px]"
                style={{
                  borderColor: selected ? layer.color : undefined,
                  background: selected ? 'rgba(10,16,36,0.95)' : 'rgba(4,8,22,0.88)',
                  boxShadow: selected ? `0 0 0 1px ${layer.color}, 0 6px 20px rgba(0,0,0,0.45)` : undefined,
                }}
              >
                <span className="planet-tag-dot" style={{ background: layer.color }} />
                <span className="planet-tag-name">{labelFor(id)}</span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
