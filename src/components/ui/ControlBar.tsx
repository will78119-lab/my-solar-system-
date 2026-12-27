import {
  GitCompareArrows,
  GraduationCap,
  Moon,
  Orbit,
  RotateCcw,
  Ruler,
} from 'lucide-react';
import type { ScaleMode } from '../../data/solarSystem';
import { useI18n } from '../../i18n';

interface ControlBarProps {
  scaleMode: ScaleMode;
  onScaleModeChange: (mode: ScaleMode) => void;
  showOrbits: boolean;
  onToggleOrbits: () => void;
  showMoons: boolean;
  onToggleMoons: () => void;
  onOpenCompare: () => void;
  onReset: () => void;
}

export function ControlBar({
  scaleMode,
  onScaleModeChange,
  showOrbits,
  onToggleOrbits,
  showMoons,
  onToggleMoons,
  onOpenCompare,
  onReset,
}: ControlBarProps) {
  const { t } = useI18n();

  const scaleButton = (mode: ScaleMode, label: string, description: string, Icon: typeof Ruler) => {
    const active = scaleMode === mode;
    return (
      <button
        type="button"
        onClick={() => onScaleModeChange(mode)}
        aria-pressed={active}
        title={description}
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium leading-[1.7] transition-all sm:px-3 sm:text-[12px] ${
          active
            ? 'bg-gradient-to-r from-cyan-400/25 to-sky-400/10 text-white shadow-[inset_0_0_0_1px_rgba(125,211,252,0.26)]'
            : 'text-slate-400 hover:text-slate-100'
        }`}
      >
        <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-cyan-200' : 'text-slate-500'}`} aria-hidden="true" />
        {label}
      </button>
    );
  };

  const chipClass = (active: boolean) =>
    `inline-flex h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-[11.5px] font-medium leading-[1.7] transition-all sm:text-[12px] ${
      active
        ? 'bg-cyan-400/[0.12] text-cyan-50 shadow-[inset_0_0_0_1px_rgba(103,232,249,0.22)]'
        : 'text-slate-400 hover:bg-white/[0.06] hover:text-slate-100'
    }`;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[72px] z-40 flex justify-center px-2.5 sm:top-[88px] sm:px-5">
      <div
        role="toolbar"
        aria-label={t('controls.groupLabel')}
        className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/10 bg-[#050817]/62 p-1.5 shadow-glass backdrop-blur-2xl sm:flex-nowrap sm:justify-start sm:gap-1.5 sm:p-2"
      >
        <div
          className="flex shrink-0 items-center gap-0.5 rounded-xl bg-black/25 p-1"
          role="group"
          aria-label={t('controls.scaleLabel')}
        >
          {scaleButton('educational', t('controls.educational'), t('controls.educationalDesc'), GraduationCap)}
          {scaleButton('realistic', t('controls.realistic'), t('controls.realisticDesc'), Ruler)}
        </div>

        <span className="mx-0.5 h-5 w-px shrink-0 bg-white/10" aria-hidden="true" />

        <button
          type="button"
          onClick={onToggleOrbits}
          aria-pressed={showOrbits}
          title={t('controls.orbitsDesc')}
          className={chipClass(showOrbits)}
        >
          <Orbit
            className={`h-3.5 w-3.5 shrink-0 ${showOrbits ? 'text-cyan-300' : 'text-slate-500'}`}
            aria-hidden="true"
          />
          {t('controls.orbits')}
        </button>

        <button
          type="button"
          onClick={onToggleMoons}
          aria-pressed={showMoons}
          title={t('controls.moonsDesc')}
          className={chipClass(showMoons)}
        >
          <Moon
            className={`h-3.5 w-3.5 shrink-0 ${showMoons ? 'text-cyan-300' : 'text-slate-500'}`}
            aria-hidden="true"
          />
          {t('controls.moons')}
        </button>

        <button
          type="button"
          onClick={onOpenCompare}
          title={t('controls.compareDesc')}
          className="inline-flex h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-[11.5px] font-medium leading-[1.7] text-slate-200 transition-all hover:bg-white/[0.07] hover:text-white sm:text-[12px]"
        >
          <GitCompareArrows className="h-3.5 w-3.5 shrink-0 text-indigo-200" aria-hidden="true" />
          {t('controls.compare')}
        </button>

        <span className="mx-0.5 h-5 w-px shrink-0 bg-white/10" aria-hidden="true" />

        <button
          type="button"
          onClick={onReset}
          title={t('controls.resetDesc')}
          className="inline-flex h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-amber-300/20 bg-amber-400/[0.09] px-2.5 text-[11.5px] font-medium leading-[1.7] text-amber-100 transition-all hover:border-amber-300/35 hover:bg-amber-400/[0.16] hover:text-white sm:px-3 sm:text-[12px]"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {t('controls.reset')}
        </button>
      </div>
    </div>
  );
}
