import { useEffect, useState, type MutableRefObject } from 'react';
import { CalendarDays, Pause, Play } from 'lucide-react';
import { useI18n } from '../../i18n';
import {
  SPEED_PRESETS,
  dateInputToMs,
  msToDateInput,
  type SimClock,
  type SpeedId,
} from '../../sim/simulation';

const MONTHS_MY = [
  'ဇန်နဝါရီ',
  'ဖေဖော်ဝါရီ',
  'မတ်',
  'ဧပြီ',
  'မေ',
  'ဇွန်',
  'ဇူလိုင်',
  'ဩဂုတ်',
  'စက်တင်ဘာ',
  'အောက်တိုဘာ',
  'နိုဝင်ဘာ',
  'ဒီဇင်ဘာ',
];
const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

interface TimeControlsProps {
  clockRef: MutableRefObject<SimClock>;
  playing: boolean;
  speedId: SpeedId;
  onTogglePlay: () => void;
  onSpeedChange: (id: SpeedId) => void;
  onJumpToDate: (ms: number) => void;
  onToday: () => void;
}

export function TimeControls({
  clockRef,
  playing,
  speedId,
  onTogglePlay,
  onSpeedChange,
  onJumpToDate,
  onToday,
}: TimeControlsProps) {
  const { lang, t, rawDigits } = useI18n();
  const [displayMs, setDisplayMs] = useState(() => clockRef.current.ms);
  const [panelOpen, setPanelOpen] = useState(false);

  // Opening the search dropdown closes this panel (and vice versa), so the
  // two translucent panels never overlap each other or the toolbar.
  useEffect(() => {
    const handlePanelOpen = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== 'time') setPanelOpen(false);
    };
    window.addEventListener('solar:panel-open', handlePanelOpen);
    return () => window.removeEventListener('solar:panel-open', handlePanelOpen);
  }, []);

  const togglePanel = () => {
    setPanelOpen((prev) => {
      if (!prev) {
        window.dispatchEvent(new CustomEvent('solar:panel-open', { detail: 'time' }));
      }
      return !prev;
    });
  };

  // The scene advances the clock in a ref; poll it for the date readout.
  useEffect(() => {
    const timer = window.setInterval(() => setDisplayMs(clockRef.current.ms), 200);
    return () => window.clearInterval(timer);
  }, [clockRef]);

  const date = new Date(displayMs);
  const months = lang === 'my' ? MONTHS_MY : MONTHS_EN;
  const pad = (value: number) => String(value).padStart(2, '0');
  const dateLabel = rawDigits(
    `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`,
  );
  const timeLabel = rawDigits(`${pad(date.getHours())}:${pad(date.getMinutes())}`);

  const handleDateChange = (value: string) => {
    const ms = dateInputToMs(value);
    if (ms !== null) {
      onJumpToDate(ms);
      setDisplayMs(ms);
    }
  };

  return (
    <div className="relative flex items-center gap-1 sm:gap-1.5">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-pressed={!playing}
        aria-label={playing ? t('time.pause') : t('time.play')}
        title={playing ? t('time.pause') : t('time.play')}
        className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl bg-cyan-400/[0.12] text-cyan-50 shadow-[inset_0_0_0_1px_rgba(103,232,249,0.22)] transition-all hover:bg-cyan-400/[0.2]"
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <div
        className="min-w-0 rounded-lg bg-black/40 px-2 py-0.5 text-center leading-[1.45]"
        aria-label={`${t('time.label')}: ${dateLabel} ${timeLabel}`}
      >
        <div className="whitespace-nowrap text-[11.5px] font-semibold tabular-nums text-white sm:text-[12px]">
          {dateLabel}
        </div>
        <div className="whitespace-nowrap text-[9.5px] tabular-nums text-slate-400">
          {timeLabel} · {t(`time.speeds.${speedId}`)}
        </div>
      </div>

      <button
        type="button"
        onClick={onToday}
        title={t('time.todayDesc')}
        className="inline-flex h-[36px] shrink-0 items-center whitespace-nowrap rounded-xl px-2.5 text-[11.5px] font-medium leading-[1.7] text-slate-200 transition-all hover:bg-white/[0.07] hover:text-white sm:text-[12px]"
      >
        {t('time.today')}
      </button>

      <button
        type="button"
        onClick={togglePanel}
        aria-expanded={panelOpen}
        aria-label={t('time.dateLabel')}
        title={t('time.dateLabel')}
        className={`inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl transition-all ${
          panelOpen
            ? 'bg-cyan-400/[0.12] text-cyan-50 shadow-[inset_0_0_0_1px_rgba(103,232,249,0.22)]'
            : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
        }`}
      >
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
      </button>

      {panelOpen && (
        <div className="absolute left-1/2 top-[calc(100%+10px)] z-50 w-[min(92vw,340px)] -translate-x-1/2 max-sm:fixed max-sm:left-2.5 max-sm:right-2.5 max-sm:top-[196px] max-sm:w-auto max-sm:translate-x-0 rounded-2xl border border-white/10 bg-[#050817]/95 p-3 shadow-glass backdrop-blur-2xl">
          <div
            className="flex flex-wrap gap-1"
            role="group"
            aria-label={t('time.speedLabel')}
          >
            {SPEED_PRESETS.map((preset) => {
              const active = speedId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSpeedChange(preset.id)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium leading-[1.7] transition-all ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400/25 to-sky-400/10 text-white shadow-[inset_0_0_0_1px_rgba(125,211,252,0.26)]'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-slate-100'
                  }`}
                >
                  {t(`time.speeds.${preset.id}`)}
                </button>
              );
            })}
          </div>

          <label className="mt-3 block">
            <span className="mb-1 block text-[10.5px] font-medium leading-[1.7] text-slate-400">
              {t('time.dateLabel')}
            </span>
            <input
              type="date"
              value={msToDateInput(displayMs)}
              onChange={(event) => handleDateChange(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[12px] leading-[1.6] text-white [color-scheme:dark] focus:border-cyan-300/40 focus:outline-none"
            />
          </label>

          <p className="mt-2.5 text-[10.5px] leading-[1.85] text-slate-400">
            {t('time.birthdayHint')}
          </p>
          <p className="mt-1 text-[10px] leading-[1.8] text-slate-500">
            {t('time.approxNote')}
          </p>
        </div>
      )}
    </div>
  );
}
