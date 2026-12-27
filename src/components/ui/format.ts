import { KM_TO_MI, type BodyData } from '../../data/solarSystem';
import { useI18n } from '../../i18n';

export type DistanceUnit = 'km' | 'mi';
export type TempUnit = 'C' | 'K';

export interface FormatNumberOptions {
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
}

export function useFormatters() {
  const { t, num } = useI18n();

  const lengthUnitLabel = (unit: DistanceUnit) =>
    t(unit === 'mi' ? 'inspector.unitMi' : 'inspector.unitKm');

  const convertLength = (km: number, unit: DistanceUnit) =>
    unit === 'mi' ? km * KM_TO_MI : km;

  const formatLength = (
    km: number,
    unit: DistanceUnit,
    options: FormatNumberOptions = {},
  ): string => {
    const value = convertLength(km, unit);
    const maximumFractionDigits =
      options.maximumFractionDigits ?? (value >= 100 ? 0 : value >= 10 ? 1 : 2);
    return `${num(value, {
      maximumFractionDigits,
      minimumFractionDigits: options.minimumFractionDigits ?? 0,
    })} ${lengthUnitLabel(unit)}`;
  };

  const convertTemp = (celsius: number, unit: TempUnit) =>
    unit === 'K' ? celsius + 273.15 : celsius;

  const formatTemp = (celsius: number, unit: TempUnit): string => {
    const value = convertTemp(celsius, unit);
    return `${num(value, { maximumFractionDigits: 0 })} ${unit === 'K' ? 'K' : '°C'}`;
  };

  const formatTempNumber = (celsius: number, unit: TempUnit): string =>
    num(convertTemp(celsius, unit), { maximumFractionDigits: 0 });

  const tempSymbol = (unit: TempUnit) => (unit === 'K' ? 'K' : '°C');

  const formatDistance = (km: number, unit: DistanceUnit): string => {
    const value = convertLength(km, unit);
    const isBillion = value >= 1e9;
    const scaled = isBillion ? value / 1e9 : value / 1e6;
    const unitKey = isBillion
      ? unit === 'mi'
        ? 'inspector.billionMi'
        : 'inspector.billionKm'
      : unit === 'mi'
        ? 'inspector.millionMi'
        : 'inspector.millionKm';
    return `${num(scaled, {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    })} ${t(unitKey)}`;
  };

  const formatEarthMultiple = (value: number): string => {
    if (value >= 1000) return num(value, { maximumFractionDigits: 0 });
    if (value >= 100) return num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (value < 0.1) return num(value, { maximumFractionDigits: value < 0.01 ? 5 : 4 });
    return num(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const formatMass = (massKg: number): { mantissa: string; exponent: string } => {
    const exponent = Math.floor(Math.log10(massKg));
    let mantissa = massKg / Math.pow(10, exponent);
    if (Number(mantissa.toFixed(2)) >= 10) {
      mantissa /= 10;
      return {
        mantissa: num(mantissa, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
        exponent: num(exponent + 1, { maximumFractionDigits: 0 }),
      };
    }
    return {
      mantissa: num(mantissa, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
      exponent: num(exponent, { maximumFractionDigits: 0 }),
    };
  };

  const formatOrbitalPeriod = (days: number): { main: string; sub: string } => {
    const years = days / 365.256;
    if (days < 365) {
      return {
        main: `${num(days, {
          minimumFractionDigits: days < 100 ? 2 : 1,
          maximumFractionDigits: days < 100 ? 2 : 1,
        })} ${t('inspector.days')}`,
        sub: `${num(years, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} ${t('inspector.years')}`,
      };
    }
    return {
      main: `${num(years, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${t('inspector.years')}`,
      sub: `${num(days, { maximumFractionDigits: 0 })} ${t('inspector.days')}`,
    };
  };

  const formatRotationPeriod = (
    hours: number,
  ): { main: string; sub: string; retrograde: boolean } => {
    const absolute = Math.abs(hours);
    const retrograde = hours < 0;
    if (absolute >= 48) {
      return {
        main: `${num(absolute / 24, { maximumFractionDigits: 2 })} ${t('inspector.days')}`,
        sub: `${num(absolute, { maximumFractionDigits: 1 })} ${t('inspector.hours')}`,
        retrograde,
      };
    }
    return {
      main: `${num(absolute, { maximumFractionDigits: 2 })} ${t('inspector.hours')}`,
      sub: `${num(absolute / 24, { maximumFractionDigits: 3 })} ${t('inspector.days')}`,
      retrograde,
    };
  };

  const formatTemperatureParts = (
    body: BodyData,
    unit: TempUnit,
  ): { label: string; main: string; sub?: string } => {
    const label =
      body.tempKind === 'oneBar'
        ? t('inspector.temperatureOneBar')
        : t('inspector.temperature');
    if (body.tempKind === 'range' && body.tempMinC !== undefined && body.tempMaxC !== undefined) {
      const main = `${formatTemp(body.tempMinC, unit)} – ${formatTemp(body.tempMaxC, unit)}`;
      const sub = t('inspector.meanValue', { value: formatTemp(body.tempMeanC, unit) });
      return { label, main, sub };
    }
    return { label, main: formatTemp(body.tempMeanC, unit) };
  };

  const formatTemperatureTable = (body: BodyData, unit: TempUnit): string => {
    const sym = tempSymbol(unit);
    if (body.tempKind === 'range' && body.tempMinC !== undefined && body.tempMaxC !== undefined) {
      return `${formatTempNumber(body.tempMinC, unit)} – ${formatTempNumber(body.tempMaxC, unit)} ${sym}`;
    }
    return `${formatTempNumber(body.tempMeanC, unit)} ${sym}`;
  };

  const formatPercent = (percent: number): string => {
    if (percent < 0.01) return num(percent, { maximumFractionDigits: 4 });
    return num(percent, { maximumFractionDigits: percent < 1 ? 2 : 2 });
  };

  return {
    formatLength,
    formatTemp,
    formatTempNumber,
    formatDistance,
    formatEarthMultiple,
    formatMass,
    formatOrbitalPeriod,
    formatRotationPeriod,
    formatTemperatureParts,
    formatTemperatureTable,
    formatPercent,
    tempSymbol,
  };
}
