import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Globe,
  History,
  Layers,
  Play,
  Radio,
  RefreshCw,
  RotateCcw,
  Satellite as SatelliteIcon,
  X,
} from 'lucide-react';
import {
  DETAIL_STATION_IDS,
  EARTH_LAYERS,
  SATELLITE_BY_ID,
  STATION_FACTS,
  type EarthLayerId,
} from '../../data/earthExplorer';
import { useI18n } from '../../i18n';
import { useIssLive, type EarthView } from './EarthExplorer';

interface EarthDetailPanelProps {
  open: boolean;
  tab: 'interior' | 'stations';
  onSwitchTab: (tab: 'interior' | 'stations') => void;
  explode: number;
  onExplodeChange: (value: number) => void;
  onAnimateExplode: (target: number) => void;
  focusedStationId: string | null;
  selectedLayerId: EarthLayerId;
  onSelectLayer: (id: EarthLayerId) => void;
  cutaway: number;
  onCutawayChange: (value: number) => void;
  onFocusStation: (id: string | null) => void;
  onExit: () => void;
  onOpenExplorer: (view: EarthView) => void;
}

/**
 * Detailed Mode control + reading panel. Solid/opaque background, bottom
 * sheet on phones, side panel on larger screens.
 */
export function EarthDetailPanel({
  open,
  tab,
  onSwitchTab,
  explode,
  onExplodeChange,
  onAnimateExplode,
  focusedStationId,
  selectedLayerId,
  onSelectLayer,
  cutaway,
  onCutawayChange,
  onFocusStation,
  onExit,
  onOpenExplorer,
}: EarthDetailPanelProps) {
  const { lang, t, num, rawDigits } = useI18n();
  const iss = useIssLive(open && focusedStationId === 'iss');
  const scrollRef = useRef<HTMLDivElement>(null);
  // Switching target (Earth <-> station) starts reading from the top.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [focusedStationId, open]);
  if (!open) return null;

  const bi = (value: { my: string; en: string }) => rawDigits(value[lang]);
  const paragraph = lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]';
  const layer = EARTH_LAYERS.find((item) => item.id === selectedLayerId) ?? EARTH_LAYERS[0];
  const station = focusedStationId ? SATELLITE_BY_ID[focusedStationId] : null;
  const facts = focusedStationId ? STATION_FACTS[focusedStationId] : null;

  return (
    <aside
      className="fixed inset-x-3 bottom-3 z-[60] flex max-h-[50dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#060a19] shadow-glass sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-24 sm:max-h-none sm:w-[384px]"
      aria-label={t('earth.detailTitle')}
    >
      {/* Header */}
      <div className="relative shrink-0 border-b border-white/10 px-4 pb-3 pt-4 sm:px-5">
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className={`text-[10px] font-medium leading-[1.8] text-cyan-200/80 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}>
              {t('earth.detailEyebrow')}
            </p>
            <h2
              className={`mt-0.5 font-semibold text-white ${lang === 'my' ? 'text-[19px] leading-[1.65]' : 'text-[21px] leading-[1.25] tracking-[-0.02em]'}`}
            >
              {tab === 'stations' && station ? bi(station.name) : t('earth.detailTitle')}
            </h2>
            <p className={`mt-0.5 text-[11px] text-slate-300 ${paragraph}`}>
              {tab === 'stations' ? t('earth.stationsHint') : t('earth.detailHint')}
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

        {/* Separated study modes */}
        <div className="relative mt-3 grid grid-cols-2 gap-1.5" role="tablist" aria-label={t('earth.detailEyebrow')}>
          {(
            [
              { id: 'interior' as const, icon: Globe, label: t('earth.tabInterior') },
              { id: 'stations' as const, icon: SatelliteIcon, label: t('earth.tabStations') },
            ]
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => onSwitchTab(id)}
              className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-2xl border px-2 py-2 text-[12px] font-bold leading-[1.7] transition-all ${
                tab === id
                  ? 'border-cyan-300/60 bg-cyan-400/25 text-white'
                  : 'border-white/10 bg-white/[0.05] text-slate-300 hover:border-cyan-300/30 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {label}
            </button>
          ))}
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
        {tab === 'stations' && station && facts ? (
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

        {/* Existing explorer (SVG diagram / catalog / history) */}
        <section className="mt-5 grid grid-cols-3 gap-1.5 pb-1">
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
              onClick={() => onOpenExplorer(view)}
              className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-2 text-center text-[10.5px] font-medium leading-[1.7] text-slate-200 transition-all hover:border-cyan-300/30 hover:text-white"
            >
              <Icon className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              {label}
            </button>
          ))}
        </section>

        <button
          type="button"
          onClick={onExit}
          className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[12.5px] font-semibold leading-[1.8] text-white transition-all hover:bg-white/[0.1] active:scale-[0.99]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('earth.detailExit')}
        </button>
      </div>
    </aside>
  );
}
