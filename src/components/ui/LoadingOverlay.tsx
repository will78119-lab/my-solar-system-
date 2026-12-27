import { useI18n } from '../../i18n';
import { BrandMark } from './TopBar';

interface LoadingOverlayProps {
  done: boolean;
}

export function LoadingOverlay({ done }: LoadingOverlayProps) {
  const { lang, t } = useI18n();

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030612] px-6 transition-all duration-700 ease-out ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-hidden={done}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 240px at 50% 42%, rgba(56,189,248,0.13) 0%, transparent 70%), radial-gradient(circle 200px at 72% 70%, rgba(129,140,248,0.10) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="relative flex w-full max-w-sm flex-col items-center px-2 text-center">
        <div className="relative flex aspect-square h-28 w-28 shrink-0 items-center justify-center">
          <span className="loading-orbit absolute inset-0 rounded-full border border-white/[0.07]" aria-hidden="true" />
          <span className="loading-orbit loading-orbit-delay absolute inset-3 rounded-full border border-cyan-300/15" aria-hidden="true" />
          <span className="loading-planet absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(103,232,249,0.9)]" aria-hidden="true" />
          <BrandMark className="relative aspect-square h-14 w-14 shrink-0" />
        </div>

        <h1
          className={`mt-6 font-semibold text-white ${
            lang === 'my'
              ? 'text-[23px] leading-[1.7] sm:text-[27px]'
              : 'text-[24px] leading-[1.2] tracking-[-0.025em] sm:text-[28px]'
          }`}
        >
          {t('brand.title')}
        </h1>
        <p className={`mt-2 text-[12px] text-cyan-100/75 ${lang === 'my' ? 'leading-[1.95]' : 'leading-[1.7]'}`}>
          {t('scene.loading')}
        </p>

        <div className="mt-5 h-1 w-56 overflow-hidden rounded-full bg-white/[0.07] sm:w-64" aria-hidden="true">
          <div className="loading-bar h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300" />
        </div>
        <p className={`mt-4 max-w-sm text-[10.5px] text-slate-500 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
          {t('scene.loadingSub')}
        </p>
      </div>
    </div>
  );
}
