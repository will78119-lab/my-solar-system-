import type { CSSProperties } from 'react';
import { BODIES, BODY_ORDER, type BodyId } from '../../data/solarSystem';
import { useI18n } from '../../i18n';

interface PlanetDockProps {
  selectedId: BodyId | null;
  onSelect: (id: BodyId) => void;
}

export function PlanetDock({ selectedId, onSelect }: PlanetDockProps) {
  const { t } = useI18n();

  return (
    <nav
      aria-label={t('dock.label')}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex justify-center px-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-4"
    >
      <div className="dock pointer-events-auto flex w-full max-w-full sm:w-auto items-center justify-between gap-0 rounded-2xl border border-white/10 bg-[#050817]/90 px-1 py-1.5 shadow-glass backdrop-blur-2xl sm:justify-center sm:gap-1 sm:rounded-[22px] sm:px-2 sm:py-2">
        {BODY_ORDER.map((id) => {
          const body = BODIES[id];
          const selected = selectedId === id;
          const name = t(`bodies.${id}.name`);
          const shortName = t(`bodies.${id}.shortName`);
          return (
            <button
              key={id}
              type="button"
              onClick={(event) => { event.currentTarget.blur(); onSelect(id); }}
              aria-current={selected ? 'true' : undefined}
              aria-label={name}
              title={`${name} — ${t(`bodies.${id}.tagline`)}`}
              className={`group flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-0.5 pb-1 pt-1.5 transition-all sm:min-w-[58px] sm:flex-none sm:px-2.5 ${
                selected ? 'dock-item-active' : 'hover:bg-white/[0.055]'
              }`}
            >
              <span
                className={`dock-orb ${selected ? 'dock-orb-active' : ''}`}
                style={
                  {
                    background: `radial-gradient(circle at 32% 28%, ${body.accentSoft} 0%, ${body.accent} 44%, ${body.gradient[0]} 100%)`,
                    '--orb-glow': `${body.accent}99`,
                  } as CSSProperties
                }
                aria-hidden="true"
              />
              <span
                className={`dock-label relative z-10 max-w-full whitespace-nowrap text-center text-[7.5px] leading-[1.55] tracking-[-0.01em] sm:text-[10.5px] sm:leading-[1.75] ${
                  selected
                    ? 'dock-label-active font-semibold text-white'
                    : 'text-slate-400 group-hover:text-slate-200'
                }`}
              >
                {shortName}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
