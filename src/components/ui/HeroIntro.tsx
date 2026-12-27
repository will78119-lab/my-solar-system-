import { ArrowUpRight, Info, MousePointer2 } from 'lucide-react';
import { TOTAL_CONFIRMED_MOONS, type ScaleMode } from '../../data/solarSystem';
import { useI18n } from '../../i18n';

interface HeroIntroProps {
  scaleMode: ScaleMode;
  onExploreEarth: () => void;
}

export function HeroIntro({ scaleMode, onExploreEarth }: HeroIntroProps) {
  const { lang, t, num } = useI18n();

  const stats = [
    { value: num(8), label: t('hero.statsPlanets') },
    { value: num(1), label: t('hero.statsStar') },
    { value: num(TOTAL_CONFIRMED_MOONS), label: t('hero.statsMoons') },
    {
      value: num(4.6, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      label: t('hero.statsAgeUnit'),
    },
  ];

  return (
    <section className="pointer-events-none fixed inset-x-0 bottom-[88px] z-20 flex justify-start px-2.5 sm:bottom-auto sm:top-[232px] sm:px-6 lg:px-10">
      <div className="hero-card inspector-scroll pointer-events-auto w-full overflow-y-auto rounded-2xl border border-white/10 bg-[#050817]/62 p-4 shadow-glass backdrop-blur-2xl sm:max-w-[450px] sm:rounded-3xl sm:p-6 lg:max-w-[460px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" />
          </span>
          <span
            className={`text-[10px] font-medium leading-[1.8] text-cyan-100/90 sm:text-[10.5px] ${
              lang === 'en' ? 'uppercase tracking-[0.12em]' : ''
            }`}
          >
            {t('hero.eyebrow')}
          </span>
        </div>

        <h1
          className={`mt-3.5 font-semibold text-white sm:mt-4 ${
            lang === 'my'
              ? 'text-[23px] leading-[1.68] tracking-normal min-[400px]:text-[25px] sm:text-[31px] lg:text-[33px]'
              : 'text-[28px] leading-[1.08] tracking-[-0.03em] min-[400px]:text-[32px] sm:text-[40px] lg:text-[42px]'
          }`}
        >
          {t('hero.title')}
        </h1>

        <p
          className={`mt-2.5 text-slate-300/90 sm:text-[13.5px] ${
            lang === 'my' ? 'text-[12.5px] leading-[1.95]' : 'text-[13px] leading-[1.7]'
          }`}
        >
          {t('hero.subtitle')}
        </p>

        <div className="mt-4 hidden grid-cols-4 gap-1.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 sm:mt-5 sm:grid sm:gap-2">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`min-w-0 ${index > 0 ? 'border-l border-white/[0.07] pl-2 sm:pl-3' : ''}`}
            >
              <div className="whitespace-nowrap text-[17px] font-semibold leading-[1.4] tracking-[-0.01em] text-white tabular-nums sm:text-[19px]">
                {stat.value}
              </div>
              <div className="mt-1 text-[9px] leading-[1.7] text-slate-400 sm:text-[10px]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 hidden text-[10px] leading-[1.7] text-slate-500 sm:block">
          {t('hero.moonsNote')}
        </p>

        <button
          type="button"
          onClick={onExploreEarth}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-sky-400 px-4 py-2.5 text-[12px] font-semibold leading-[1.8] text-[#03101f] shadow-[0_12px_32px_-12px_rgba(56,189,248,0.9)] transition-all hover:brightness-110 active:scale-[0.99] sm:mt-5 sm:text-[12.5px]"
        >
          {t('hero.cta')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mt-3 hidden items-center gap-2 text-[11px] leading-[1.7] text-slate-400 sm:flex">
          <MousePointer2 className="h-3.5 w-3.5 shrink-0 text-cyan-200/80" aria-hidden="true" />
          <span>{t('hero.hint')}</span>
        </div>

        <div className="mt-3.5 hidden items-start gap-2 rounded-xl border border-white/[0.06] bg-black/15 px-3 py-2.5 text-[10.5px] leading-[1.85] text-slate-400 sm:flex">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-200/70" aria-hidden="true" />
          <span>
            {scaleMode === 'educational'
              ? t('hero.scaleNoteEducational')
              : t('hero.scaleNoteRealistic')}
          </span>
        </div>
      </div>
    </section>
  );
}
