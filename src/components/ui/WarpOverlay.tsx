import type { CSSProperties } from 'react';
import { Rocket } from 'lucide-react';
import { useI18n } from '../../i18n';

export interface WarpState {
  key: number;
  durationMs: number;
  targetName: string;
}

interface WarpOverlayProps {
  flight: WarpState | null;
  onComplete: () => void;
}

export function WarpOverlay({ flight, onComplete }: WarpOverlayProps) {
  const { lang, t } = useI18n();

  if (!flight) return null;

  return (
    <div
      key={flight.key}
      className="warp-overlay pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ '--warp-duration': `${flight.durationMs}ms` } as CSSProperties}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onComplete();
      }}
    >
      <div className="warp-streaks" />
      <div className="warp-flash" />
      <div className="warp-vignette" />
      {flight.targetName ? (
        <div className="warp-caption">
          <Rocket className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
          <span className={lang === 'my' ? 'leading-[1.9]' : 'leading-[1.6]'}>
            {t('scene.travelling', { name: flight.targetName })}
          </span>
        </div>
      ) : null}
    </div>
  );
}
