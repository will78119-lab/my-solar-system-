import { useI18n } from '../../i18n';
import type { DistanceUnit, TempUnit } from './format';

interface UnitTogglesProps {
  distanceUnit: DistanceUnit;
  tempUnit: TempUnit;
  onDistanceUnitChange: (unit: DistanceUnit) => void;
  onTempUnitChange: (unit: TempUnit) => void;
  className?: string;
}

export function UnitToggles({
  distanceUnit,
  tempUnit,
  onDistanceUnitChange,
  onTempUnitChange,
  className = '',
}: UnitTogglesProps) {
  const { t } = useI18n();

  const buttonClass = (active: boolean) =>
    `min-w-[30px] rounded-md px-2 py-1 text-[11px] font-medium leading-[1.6] transition-colors ${
      active
        ? 'bg-cyan-400/20 text-cyan-50 shadow-[inset_0_0_0_1px_rgba(103,232,249,0.28)]'
        : 'text-slate-400 hover:text-slate-100'
    }`;

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <div
        className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.035] p-0.5"
        role="group"
        aria-label={t('inspector.unitDistance')}
      >
        <button
          type="button"
          className={buttonClass(distanceUnit === 'km')}
          aria-pressed={distanceUnit === 'km'}
          title={t('inspector.unitKmLong')}
          onClick={() => onDistanceUnitChange('km')}
        >
          km
        </button>
        <button
          type="button"
          className={buttonClass(distanceUnit === 'mi')}
          aria-pressed={distanceUnit === 'mi'}
          title={t('inspector.unitMiLong')}
          onClick={() => onDistanceUnitChange('mi')}
        >
          mi
        </button>
      </div>
      <div
        className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.035] p-0.5"
        role="group"
        aria-label={t('inspector.unitTemperature')}
      >
        <button
          type="button"
          className={buttonClass(tempUnit === 'C')}
          aria-pressed={tempUnit === 'C'}
          title={t('inspector.unitCLong')}
          onClick={() => onTempUnitChange('C')}
        >
          °C
        </button>
        <button
          type="button"
          className={buttonClass(tempUnit === 'K')}
          aria-pressed={tempUnit === 'K'}
          title={t('inspector.unitKLong')}
          onClick={() => onTempUnitChange('K')}
        >
          K
        </button>
      </div>
    </div>
  );
}
