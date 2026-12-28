import { useId } from 'react';
import { ArrowLeftRight, Database, Rocket } from 'lucide-react';
import type { BodyId } from '../../data/solarSystem';
import type { MercuryCraftId, MercuryView } from '../../data/mercury';
import type { VenusCraftId, VenusView } from '../../data/venus';
import type { MarsCraftId, MarsView } from '../../data/mars';
import type { OuterBodyId, OuterView } from '../../data/outer';
import { useI18n } from '../../i18n';
import { SearchBox } from './SearchBox';

export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 44 44" preserveAspectRatio="xMidYMid meet" className={className} aria-hidden="true" fill="none">
      <defs>
        <radialGradient id={`sun-${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff7dc" />
          <stop offset="40%" stopColor="#ffc65c" />
          <stop offset="78%" stopColor="#ff8a2a" />
          <stop offset="100%" stopColor="#c84a10" />
        </radialGradient>
        <linearGradient id={`ring-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9be7ff" />
          <stop offset="55%" stopColor="#4dd6ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8b7cff" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <ellipse
        cx="22"
        cy="22"
        rx="19"
        ry="7.4"
        transform="rotate(-28 22 22)"
        stroke={`url(#ring-${id})`}
        strokeWidth="1.25"
      />
      <ellipse
        cx="22"
        cy="22"
        rx="17.5"
        ry="6.4"
        transform="rotate(34 22 22)"
        stroke="#ffffff"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <circle cx="22" cy="22" r="6.4" fill={`url(#sun-${id})`} />
      <circle cx="22" cy="22" r="8.8" stroke="#ffb347" strokeOpacity="0.28" strokeWidth="1.4" />
      <circle cx="37.2" cy="13.2" r="1.6" fill="#d6f4ff" />
      <circle cx="9.3" cy="30.4" r="1.15" fill="#ffd08a" />
    </svg>
  );
}

interface TopBarProps {
  onOpenSources: () => void;
  onHome: () => void;
  onSelectBody: (id: BodyId) => void;
  onSelectSatellite: (id: string) => void;
  onOpenSpacecraft: () => void;
  onSelectSpacecraft: (id: string) => void;
  onOpenEarthOrbit: () => void;
  onOpenMercury: (view: MercuryView, craftId?: MercuryCraftId | null) => void;
  onOpenVenus: (view: VenusView, craftId?: VenusCraftId | null) => void;
  onOpenMars: (view: MarsView, craftId?: MarsCraftId | null) => void;
  onOpenOuter: (body: OuterBodyId | 'moon', view: OuterView, craftId?: string | null) => void;
}

export function TopBar({ onOpenSources, onHome, onSelectBody, onSelectSatellite, onOpenSpacecraft, onSelectSpacecraft, onOpenEarthOrbit, onOpenMercury, onOpenVenus, onOpenMars, onOpenOuter }: TopBarProps) {
  const { lang, setLang, numeralStyle, toggleNumeralStyle, t } = useI18n();

  const numeralName =
    numeralStyle === 'myanmar' ? t('topbar.numeralsMyanmarName') : t('topbar.numeralsLatinName');
  const numeralLabel = t('topbar.numeralsHint', { style: numeralName });

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[70] px-2.5 pt-2.5 sm:px-5 sm:pt-4">
      <div className="pointer-events-auto mx-auto flex h-[56px] max-w-[1680px] items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#050817]/90 px-2.5 shadow-glass backdrop-blur-2xl sm:h-[62px] sm:px-5">
        <button
          type="button"
          onClick={onHome}
          title={t('controls.resetDesc')}
          className="group flex min-w-0 items-center gap-2 rounded-xl px-0.5 py-1.5 text-left sm:gap-3 sm:px-1"
        >
          <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:rotate-12 sm:h-9 sm:w-9" />
          <span className="hidden min-[400px]:block min-w-0">
            <span
              className={`block whitespace-nowrap font-semibold text-white ${
                lang === 'my'
                  ? 'text-[13.5px] leading-[1.6] sm:text-[17px]'
                  : 'text-[15px] leading-[1.25] tracking-[-0.01em] sm:text-[18px]'
              }`}
            >
              {t('brand.title')}
            </span>
            <span
              className={`hidden truncate text-[10px] leading-[1.65] text-slate-400 sm:block ${
                lang === 'en' ? 'font-medium uppercase tracking-[0.16em]' : ''
              }`}
            >
              {t('brand.subtitle')}
            </span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSpacecraft}
            title={t('spacecraft.title')}
            aria-label={t('spacecraft.title')}
            className="inline-flex h-[34px] items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 text-[11.5px] font-semibold leading-[1.6] text-amber-100 transition-all hover:border-amber-300/50 hover:bg-amber-400/20 hover:text-white sm:px-3"
          >
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden min-[560px]:inline">{t('topbar.spacecraft')}</span>
          </button>

          <SearchBox
            onSelect={onSelectBody}
            onSelectSatellite={onSelectSatellite}
            onSelectSpacecraft={onSelectSpacecraft}
            onOpenEarthOrbit={onOpenEarthOrbit}
            onOpenMercury={onOpenMercury}
            onOpenVenus={onOpenVenus}
            onOpenMars={onOpenMars}
            onOpenOuter={onOpenOuter}
          />

          <div
            className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.045] p-0.5"
            role="group"
            aria-label={t('topbar.languageLabel')}
          >
            <button
              type="button"
              onClick={() => setLang('my')}
              aria-pressed={lang === 'my'}
              className={`rounded-full px-2 py-1 text-[11px] font-medium leading-[1.8] transition-all sm:px-3 sm:text-[12px] ${
                lang === 'my'
                  ? 'bg-gradient-to-r from-cyan-400/25 to-sky-400/15 text-white shadow-[inset_0_0_0_1px_rgba(125,211,252,0.28)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              မြန်မာ
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2 py-1 text-[11px] font-semibold leading-[1.8] tracking-[0.04em] transition-all sm:px-3 sm:text-[12px] ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-cyan-400/25 to-sky-400/15 text-white shadow-[inset_0_0_0_1px_rgba(125,211,252,0.28)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleNumeralStyle}
            title={numeralLabel}
            aria-label={numeralLabel}
            className="inline-flex h-[34px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.045] px-2 text-[11.5px] leading-none text-slate-300 sm:px-2.5 transition-all hover:border-white/20 hover:bg-white/[0.08]"
          >
            <ArrowLeftRight className="hidden h-3.5 w-3.5 text-slate-400 min-[560px]:block" aria-hidden="true" />
            <span className={numeralStyle === 'latin' ? 'font-semibold text-white' : 'hidden text-slate-500 min-[560px]:inline'}>
              123
            </span>
            <span
              className={`myanmar-digits text-[12.5px] leading-[1.9] ${numeralStyle === 'myanmar' ? 'font-semibold text-white' : 'hidden text-slate-500 min-[560px]:inline'}`}
            >
              ၁၂၃
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            title={t('topbar.sources')}
            aria-label={t('topbar.sources')}
            className="inline-flex h-[34px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-2.5 text-[11.5px] font-medium leading-[1.6] text-slate-200 transition-all hover:border-cyan-300/30 hover:bg-cyan-400/10 hover:text-white lg:px-3.5"
          >
            <Database className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
            <span className="hidden lg:inline">{t('topbar.sources')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
