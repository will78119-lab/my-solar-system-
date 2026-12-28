import { ArrowUpRight, Database, Info, X } from 'lucide-react';
import { DATA_SOURCES } from '../../data/sources';
import { useI18n } from '../../i18n';
import { Modal } from './Modal';

interface SourcesModalProps {
  open: boolean;
  onClose: () => void;
}

export function SourcesModal({ open, onClose }: SourcesModalProps) {
  const { lang, t, tList, num } = useI18n();
  const titleId = 'sources-title';
  const notes = tList('sources.notes');

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} maxWidthClass="max-w-3xl">
      <div className="flex max-h-[calc(100dvh-20px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#070b1a]/95 shadow-glass backdrop-blur-2xl sm:max-h-[calc(100dvh-40px)]">
        {/* Header */}
        <div
          className="relative shrink-0 border-b border-white/10 px-4 pb-4 pt-5 sm:px-7 sm:pb-5 sm:pt-6"
          style={{
            background:
              'radial-gradient(80% 150% at 5% 0%, rgba(56,189,248,0.16) 0%, transparent 55%), radial-gradient(70% 140% at 95% 0%, rgba(251,191,36,0.1) 0%, transparent 55%)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className={`text-[10px] font-medium leading-[1.8] text-cyan-100/75 ${lang === 'en' ? 'uppercase tracking-[0.14em]' : ''}`}>
                {t('sources.eyebrow')}
              </p>
              <h2
                id={titleId}
                className={`mt-1 font-semibold text-white ${
                  lang === 'my'
                    ? 'text-[22px] leading-[1.65] sm:text-[27px]'
                    : 'text-[24px] leading-[1.15] tracking-[-0.025em] sm:text-[30px]'
                }`}
              >
                {t('sources.title')}
              </h2>
              <p className={`mt-2 max-w-2xl text-[11.5px] text-slate-400 sm:text-[12px] ${lang === 'my' ? 'leading-[1.95]' : 'leading-[1.7]'}`}>
                {t('sources.subtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('sources.close')}
              title={t('sources.close')}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="inspector-scroll flex-1 space-y-7 overflow-y-auto overscroll-contain px-4 py-5 sm:px-7 sm:py-6">
          <section>
            <div className="flex items-center justify-between gap-3">
              <h3 className="section-label">
                <Database className="h-3 w-3 text-cyan-200/80" aria-hidden="true" />
                {t('sources.dataSection')}
              </h3>
              <span className="hidden text-[10px] leading-[1.7] text-slate-500 sm:block">
                {t('sources.linksNote')}
              </span>
            </div>
            <div className="mt-3.5 space-y-2">
              {DATA_SOURCES.map((source, index) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3 transition-all hover:border-cyan-300/25 hover:bg-cyan-400/[0.06] sm:px-4"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/25 text-[10px] font-semibold tabular-nums text-cyan-100/85">
                    {num(index + 1, { minimumIntegerDigits: 2 })}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className={`text-[12px] font-semibold text-slate-100 transition-colors group-hover:text-white ${lang === 'my' ? 'leading-[1.8]' : 'leading-[1.5]'}`}>
                        {t(source.titleKey)}
                      </span>
                      <span className="text-[10px] leading-[1.7] text-cyan-200/65">{source.host}</span>
                    </span>
                    <span className={`mt-1 block text-[11px] text-slate-400 ${lang === 'my' ? 'leading-[1.9]' : 'leading-[1.7]'}`}>
                      {t(source.descKey)}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-200" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          <section>
            <h3 className="section-label">
              <Info className="h-3 w-3 text-amber-200/80" aria-hidden="true" />
              {t('sources.notesTitle')}
            </h3>
            <ol className="mt-3.5 space-y-3">
              {notes.map((note, index) => (
                <li key={index} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[9.5px] font-semibold tabular-nums text-slate-400">
                    {num(index + 1)}
                  </span>
                  <span className={`text-[11px] text-slate-400 sm:text-[11.5px] ${lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]'}`}>
                    {note}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-col gap-1.5 border-t border-white/10 bg-black/25 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-7">
          <span className="text-[10.5px] leading-[1.8] text-slate-300">{t('sources.checked')}</span>
          <span className="text-[10px] leading-[1.8] text-slate-500 sm:text-right">
            {t('sources.visualNote')} · <span className="font-semibold text-slate-400">v3.4</span>
          </span>
        </div>
      </div>
    </Modal>
  );
}
