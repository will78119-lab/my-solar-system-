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
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-4"
    >
      <div className="no-scrollbar dock pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-2xl border border-white/10 bg-[#050817]/80 px-1.5 py-1.5 shadow-glass backdrop-blur-2xl sm:gap-1 sm:rounded-[22px] sm:px-2 sm:py-2">
        {BODY_ORDER.map((id) => {
          const body = BODIES[id];
          const selected = selectedId === id;
          const name = t(`bodies.${id}.name`);
          const shortName = t(`bodies.${id}.shortName`);
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={selected ? 'true' : undefined}
              aria-label={name}
              title={`${name} — ${t(`bodies.${id}.tagline`)}`}
              className={`group flex shrink-0 flex-col items-center gap-0.5 rounded-xl px-1.5 pb-1 pt-1.5 transition-all sm:min-w-[58px] sm:px-2.5 ${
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
                className={`whitespace-nowrap text-[9.5px] leading-[1.75] sm:text-[10.5px] ${
                  selected
                    ? 'font-semibold text-white'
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
