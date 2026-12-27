import { Check, Info, X } from 'lucide-react';
import { BODIES, KM_TO_MI, PLANET_ORDER } from '../../data/solarSystem';
import { useI18n } from '../../i18n';
import { Modal } from './Modal';
import { UnitToggles } from './UnitToggles';
import { useFormatters, type DistanceUnit, type TempUnit } from './format';

interface CompareModalProps {
  open: boolean;
  onClose: () => void;
  distanceUnit: DistanceUnit;
  tempUnit: TempUnit;
  onDistanceUnitChange: (unit: DistanceUnit) => void;
  onTempUnitChange: (unit: TempUnit) => void;
}

export function CompareModal({
  open,
  onClose,
  distanceUnit,
  tempUnit,
  onDistanceUnitChange,
  onTempUnitChange,
}: CompareModalProps) {
  const { lang, t, num } = useI18n();
  const f = useFormatters();
  const titleId = 'compare-planets-title';

  const myClass = lang === 'my' ? 'leading-[1.85]' : 'leading-[1.6]';

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} maxWidthClass="max-w-[1240px]">
      <div className="flex max-h-[calc(100dvh-20px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#070b1a]/95 shadow-glass backdrop-blur-2xl sm:max-h-[calc(100dvh-40px)]">
        {/* Header */}
        <div
          className="relative shrink-0 border-b border-white/10 px-4 pb-4 pt-5 sm:px-7 sm:pb-5 sm:pt-6"
          style={{
            background:
              'radial-gradient(90% 150% at 8% 0%, rgba(56,189,248,0.16) 0%, transparent 55%), radial-gradient(70% 140% at 95% 0%, rgba(129,140,248,0.13) 0%, transparent 55%)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className={`text-[10px] font-medium leading-[1.8] text-cyan-100/75 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}>
                {t('compare.eyebrow')}
              </p>
              <h2
                id={titleId}
                className={`mt-1 font-semibold text-white ${
                  lang === 'my'
                    ? 'text-[22px] leading-[1.65] sm:text-[27px]'
                    : 'text-[24px] leading-[1.15] tracking-[-0.025em] sm:text-[30px]'
                }`}
              >
                {t('compare.title')}
              </h2>
              <p className={`mt-1.5 max-w-2xl text-[11.5px] text-slate-400 sm:text-[12px] ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                {t('compare.subtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('compare.close')}
              title={t('compare.close')}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 text-[10px] leading-[1.7] text-slate-500">
              <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>NASA NSSDC · NASA Science</span>
            </div>
            <UnitToggles
              distanceUnit={distanceUnit}
              tempUnit={tempUnit}
              onDistanceUnitChange={onDistanceUnitChange}
              onTempUnitChange={onTempUnitChange}
            />
          </div>
        </div>

        {/* Table */}
        <div className="compare-scroll flex-1 overflow-auto overscroll-contain px-2 py-2 sm:px-5 sm:py-3">
          <table className="compare-table w-full min-w-[1140px] border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th className="compare-sticky sticky left-0 z-30 w-[142px] min-w-[142px] px-3 py-2.5">
                  {t('compare.planet')}
                </th>
                <th className="px-3 py-2.5">
                  <div>{t('compare.distance')}</div>
                  <div className="compare-unit">AU · {distanceUnit === 'mi' ? 'mi' : 'km'}</div>
                </th>
                <th className="px-3 py-2.5">{t('compare.orbitalPeriod')}</th>
                <th className="px-3 py-2.5">{t('compare.rotationPeriod')}</th>
                <th className="px-3 py-2.5">
                  <div>{t('compare.diameter')}</div>
                  <div className="compare-unit">{distanceUnit === 'mi' ? 'mi' : 'km'}</div>
                </th>
                <th className="px-3 py-2.5">
                  <div>{t('compare.mass')}</div>
                  <div className="compare-unit">{t('compare.earthUnits')}</div>
                </th>
                <th className="px-3 py-2.5">
                  <div>{t('compare.gravity')}</div>
                  <div className="compare-unit">m/s²</div>
                </th>
                <th className="px-3 py-2.5">{t('compare.temperature')}</th>
                <th className="px-3 py-2.5">{t('compare.moons')}</th>
                <th className="px-3 py-2.5">{t('compare.rings')}</th>
              </tr>
            </thead>
            <tbody>
              {PLANET_ORDER.map((id) => {
                const body = BODIES[id];
                const orbital = f.formatOrbitalPeriod(body.orbitalPeriodDays as number);
                const rotation = f.formatRotationPeriod(body.rotationHours);
                const diameterValue =
                  distanceUnit === 'mi' ? body.diameterKm * KM_TO_MI : body.diameterKm;
                const diameterPercent = Math.max(3, (body.diameterKm / 142_984) * 100);
                const massValue = num(body.massEarth, {
                  minimumFractionDigits: body.massEarth < 0.1 ? 0 : 2,
                  maximumFractionDigits: body.massEarth < 0.1 ? 4 : body.massEarth >= 100 ? 2 : 2,
                });
                return (
                  <tr key={id} className="compare-row">
                    <td className="compare-sticky sticky left-0 z-10 px-3 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-7 w-7 shrink-0 rounded-full shadow-[inset_-5px_-5px_9px_rgba(0,0,0,0.55),inset_2px_2px_4px_rgba(255,255,255,0.22),0_0_0_1px_rgba(255,255,255,0.08)]"
                          style={{
                            background: `radial-gradient(circle at 32% 28%, ${body.accentSoft} 0%, ${body.accent} 44%, ${body.gradient[0]} 100%)`,
                          }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className={`truncate text-[12px] font-semibold text-white ${myClass}`}>
                            {t(`bodies.${id}.shortName`)}
                          </div>
                          <div className={`truncate text-[9.5px] text-slate-500 ${myClass}`}>
                            {t(`bodies.${id}.type`, undefined, { digits: false })}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {num(body.distanceAu, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} AU
                      </div>
                      <div className={`mt-0.5 whitespace-nowrap text-[10px] tabular-nums text-slate-400 ${myClass}`}>
                        {f.formatDistance(body.distanceKm, distanceUnit)}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {orbital.main}
                      </div>
                      <div className={`mt-0.5 whitespace-nowrap text-[10px] tabular-nums text-slate-400 ${myClass}`}>
                        {orbital.sub}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {rotation.main}
                      </div>
                      <div className={`mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] tabular-nums text-slate-400 ${myClass}`}>
                        <span className="whitespace-nowrap">{rotation.sub}</span>
                        {rotation.retrograde && (
                          <span className="inline-flex items-center rounded-full border border-amber-300/20 bg-amber-400/10 px-1.5 py-0.5 text-[8.5px] leading-[1.5] text-amber-200">
                            {t('compare.retrograde')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {num(diameterValue, { maximumFractionDigits: 0 })}
                      </div>
                      <div className="mt-1.5 h-1 w-full max-w-[112px] overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${diameterPercent}%`,
                            background: `linear-gradient(90deg, ${body.accent}, ${body.accentSoft})`,
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {massValue}×
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {num(body.gravity, { maximumFractionDigits: 2 })}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className={`whitespace-nowrap text-[12px] font-medium tabular-nums text-white ${myClass}`}>
                        {f.formatTemperatureTable(body, tempUnit)}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex min-w-[48px] items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[12px] font-semibold tabular-nums leading-[1.6] text-white">
                        {num(body.moonCount)}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium leading-[1.7] ${
                          body.hasRings ? 'text-cyan-100' : 'text-slate-500'
                        }`}
                      >
                        {body.hasRings ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <X className="h-3 w-3" aria-hidden="true" />
                        )}
                        {body.hasRings ? t('compare.yes') : t('compare.no')}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer note */}
        <div className={`shrink-0 border-t border-white/10 bg-black/25 px-4 py-3 text-[10px] text-slate-500 sm:px-7 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.75]'}`}>
          {t('compare.note')}
        </div>
      </div>
    </Modal>
  );
}
