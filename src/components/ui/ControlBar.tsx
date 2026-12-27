import { useEffect, useState, type MutableRefObject } from 'react';
import {
  Camera,
  Check,
  GitCompareArrows,
  GraduationCap,
  Maximize,
  Minimize,
  Moon,
  Orbit,
  RotateCcw,
  Ruler,
  Share2,
  Tag,
} from 'lucide-react';
import type { ScaleMode } from '../../data/solarSystem';
import { useI18n } from '../../i18n';
import type { SimClock, SpeedId } from '../../sim/simulation';
import { TimeControls } from './TimeControls';

interface ControlBarProps {
  scaleMode: ScaleMode;
  onScaleModeChange: (mode: ScaleMode) => void;
  showOrbits: boolean;
  onToggleOrbits: () => void;
  showMoons: boolean;
  onToggleMoons: () => void;
  showLabels: boolean;
  onToggleLabels: () => void;
  onOpenCompare: () => void;
  onReset: () => void;
  onShare: () => void;
  shareCopied: boolean;
  onScreenshot: () => void;
  clockRef: MutableRefObject<SimClock>;
  playing: boolean;
  speedId: SpeedId;
  onTogglePlay: () => void;
  onSpeedChange: (id: SpeedId) => void;
  onJumpToDate: (ms: number) => void;
  onToday: () => void;
}

export function ControlBar({
  scaleMode,
  onScaleModeChange,
  showOrbits,
  onToggleOrbits,
  showMoons,
  onToggleMoons,
  showLabels,
  onToggleLabels,
  onOpenCompare,
  onReset,
  onShare,
  shareCopied,
  onScreenshot,
  clockRef,
  playing,
  speedId,
  onTogglePlay,
  onSpeedChange,
  onJumpToDate,
  onToday,
}: ControlBarProps) {
  const { t } = useI18n();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fullscreenSupported =
    typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  useEffect(() => {
    const handleChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else {
      document.documentElement.requestFullscreen().catch(() => undefined);
    }
  };

  const scaleButton = (mode: ScaleMode, label: string, description: string, Icon: typeof Ruler) => {
    const active = scaleMode === mode;
    return (
      <button
        type="button"
        onClick={() => onScaleModeChange(mode)}
        aria-pressed={active}
        title={description}
        className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[11px] sm:gap-1.5 sm:px-2.5 sm:text-[11.5px] font-medium leading-[1.7] transition-all sm:px-3 sm:text-[12px] ${
          active
            ? 'bg-gradient-to-r from-cyan-400/25 to-sky-400/10 text-white shadow-[inset_0_0_0_1px_rgba(125,211,252,0.26)]'
            : 'text-slate-400 hover:text-slate-100'
        }`}
      >
        <Icon className={`hidden h-3.5 w-3.5 shrink-0 sm:block ${active ? 'text-cyan-200' : 'text-slate-500'}`} aria-hidden="true" />
        {label}
      </button>
    );
  };

  const chipClass = (active: boolean) =>
    `inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl text-[11.5px] font-medium leading-[1.7] transition-all sm:h-[36px] sm:w-auto sm:px-2.5 sm:text-[12px] ${
      active
        ? 'bg-cyan-400/[0.12] text-cyan-50 shadow-[inset_0_0_0_1px_rgba(103,232,249,0.22)]'
        : 'text-slate-400 hover:bg-white/[0.06] hover:text-slate-100'
    }`;

  const iconButtonClass =
    'inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl text-slate-300 transition-all hover:bg-white/[0.07] hover:text-white sm:h-[36px] sm:w-[36px]';

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[72px] z-[55] flex justify-center px-2.5 sm:top-[88px] sm:px-5">
      <div
        role="toolbar"
        aria-label={t('controls.groupLabel')}
        className="pointer-events-auto flex w-full max-w-full flex-col items-center gap-1 rounded-2xl sm:w-auto border border-white/10 bg-[#050817]/95 p-1.5 shadow-glass backdrop-blur-2xl sm:p-2"
      >
        <div className="flex max-w-full flex-nowrap items-center justify-center gap-0.5 sm:flex-wrap sm:gap-1.5">
          <div
            className="flex shrink-0 items-center gap-0.5 rounded-xl bg-black/25 p-1"
            role="group"
            aria-label={t('controls.scaleLabel')}
          >
            {scaleButton('educational', t('controls.educational'), t('controls.educationalDesc'), GraduationCap)}
            {scaleButton('realistic', t('controls.realistic'), t('controls.realisticDesc'), Ruler)}
          </div>

          <span className="mx-0.5 hidden h-5 w-px shrink-0 bg-white/10 sm:block" aria-hidden="true" />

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
            <span className="hidden sm:inline">{t('controls.orbits')}</span>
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
            <span className="hidden sm:inline">{t('controls.moons')}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLabels}
            aria-pressed={showLabels}
            title={t('controls.labelsDesc')}
            className={chipClass(showLabels)}
          >
            <Tag
              className={`h-3.5 w-3.5 shrink-0 ${showLabels ? 'text-cyan-300' : 'text-slate-500'}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{t('controls.labels')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            title={t('controls.compareDesc')}
            className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl sm:h-[36px] sm:w-auto sm:px-2.5 text-[11.5px] font-medium leading-[1.7] text-slate-200 transition-all hover:bg-white/[0.07] hover:text-white sm:text-[12px]"
          >
            <GitCompareArrows className="h-3.5 w-3.5 shrink-0 text-indigo-200" aria-hidden="true" />
            <span className="hidden sm:inline">{t('controls.compare')}</span>
          </button>

          <span className="mx-0.5 hidden h-5 w-px shrink-0 bg-white/10 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={onShare}
            title={t('controls.shareDesc')}
            className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl sm:h-[36px] sm:w-auto sm:px-2.5 text-[11.5px] font-medium leading-[1.7] text-slate-200 transition-all hover:bg-white/[0.07] hover:text-white sm:text-[12px]"
          >
            {shareCopied ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
            ) : (
              <Share2 className="h-3.5 w-3.5 shrink-0 text-cyan-200" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{shareCopied ? t('controls.copied') : t('controls.share')}</span>
          </button>

          <button
            type="button"
            onClick={onScreenshot}
            title={t('controls.screenshotDesc')}
            aria-label={t('controls.screenshot')}
            className={`${iconButtonClass} max-sm:hidden`}
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
          </button>

          {fullscreenSupported && (
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? t('controls.exitFullscreen') : t('controls.fullscreen')}
              aria-label={isFullscreen ? t('controls.exitFullscreen') : t('controls.fullscreen')}
              className={`${iconButtonClass} max-sm:hidden`}
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            title={t('controls.resetDesc')}
            className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border sm:h-[36px] sm:w-auto border-amber-300/20 bg-amber-400/[0.09] px-2.5 text-[11.5px] font-medium leading-[1.7] text-amber-100 transition-all hover:border-amber-300/35 hover:bg-amber-400/[0.16] hover:text-white sm:px-3 sm:text-[12px]"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t('controls.reset')}</span>
          </button>
        </div>

        <div className="flex w-full items-center justify-center border-t border-white/[0.06] pt-1">
          <TimeControls
            clockRef={clockRef}
            playing={playing}
            speedId={speedId}
            onTogglePlay={onTogglePlay}
            onSpeedChange={onSpeedChange}
            onJumpToDate={onJumpToDate}
            onToday={onToday}
          />
        </div>
      </div>
    </div>
  );
}
