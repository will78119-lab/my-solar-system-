import { MousePointer2, Move, RotateCw, ZoomIn } from 'lucide-react';
import { useI18n } from '../../i18n';

export function OrbitHints() {
  const { t } = useI18n();

  const hints = [
    { icon: MousePointer2, label: t('scene.hintClick') },
    { icon: RotateCw, label: t('scene.hintOrbit') },
    { icon: ZoomIn, label: t('scene.hintZoom') },
    { icon: Move, label: t('scene.hintPan') },
  ];

  return (
    <div className="pointer-events-none fixed bottom-[112px] left-6 z-20 hidden 2xl:block" aria-hidden="true">
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-2xl border border-white/10 bg-[#050817]/50 px-4 py-3 shadow-glass backdrop-blur-xl">
        {hints.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-[10.5px] leading-[1.7] text-slate-300/80">
            <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-200/70" />
            <span className="whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
