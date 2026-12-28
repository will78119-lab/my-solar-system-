import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BODIES, BODY_ORDER, type BodyId } from '../../data/solarSystem';
import { SATELLITES } from '../../data/earthExplorer';
import { SPACECRAFT_LIST } from '../../data/spacecraft';
import { MERCURY_HUB, type MercuryCraftId, type MercuryView } from '../../data/mercury';
import { VENUS_HUB, type VenusCraftId, type VenusView } from '../../data/venus';
import { MARS_HUB, type MarsCraftId, type MarsView } from '../../data/mars';
import { OUTER_BODY_LIST, type OuterBodyId, type OuterView } from '../../data/outer';
import { MOON_SURFACES } from '../../data/moonSurfaces';
import en from '../../i18n/en.json';
import my from '../../i18n/my.json';
import { useI18n } from '../../i18n';

interface BodyNames {
  name: string;
  shortName: string;
}

const NAMES: Record<'my' | 'en', Record<string, BodyNames>> = {
  my: my.bodies as Record<string, BodyNames>,
  en: en.bodies as Record<string, BodyNames>,
};

function normalize(value: string): string {
  return value.toLowerCase().replace(/[\s_-]+/g, '');
}

interface SearchBoxProps {
  onSelect: (id: BodyId) => void;
  onSelectSatellite: (id: string) => void;
  onSelectSpacecraft: (id: string) => void;
  onOpenEarthOrbit: () => void;
  onOpenMercury: (view: MercuryView, craftId?: MercuryCraftId | null) => void;
  onOpenVenus: (view: VenusView, craftId?: VenusCraftId | null) => void;
  onOpenMars: (view: MarsView, craftId?: MarsCraftId | null) => void;
  onOpenOuter: (body: OuterBodyId | 'moon', view: OuterView, craftId?: string | null) => void;
}

type SearchResult =
  | { kind: 'mercury'; id: string; view: MercuryView; craftId: MercuryCraftId | null; title: { my: string; en: string }; subtitle: { my: string; en: string } }
  | { kind: 'venus'; id: string; view: VenusView; craftId: VenusCraftId | null; title: { my: string; en: string }; subtitle: { my: string; en: string } }
  | { kind: 'mars'; id: string; view: MarsView; craftId: MarsCraftId | null; title: { my: string; en: string }; subtitle: { my: string; en: string } }
  | { kind: 'outer'; id: string; body: OuterBodyId | 'moon'; view: OuterView; craftId?: string | null; title: { my: string; en: string }; subtitle: { my: string; en: string } }
  | { kind: 'orbit'; id: 'earth-orbit' }
  | { kind: 'body'; id: BodyId }
  | { kind: 'satellite'; id: string }
  | { kind: 'spacecraft'; id: string };

export function SearchBox({ onSelect, onSelectSatellite, onSelectSpacecraft, onOpenEarthOrbit, onOpenMercury, onOpenVenus, onOpenMars, onOpenOuter }: SearchBoxProps) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Opening the calendar panel closes search (and vice versa), so the two
  // translucent panels never overlap each other or the toolbar.
  useEffect(() => {
    const handlePanelOpen = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== 'search') setOpen(false);
    };
    window.addEventListener('solar:panel-open', handlePanelOpen);
    return () => window.removeEventListener('solar:panel-open', handlePanelOpen);
  }, []);

  const toggleOpen = () => {
    setOpen((prev) => {
      if (!prev) {
        window.dispatchEvent(new CustomEvent('solar:panel-open', { detail: 'search' }));
      }
      return !prev;
    });
  };

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const needle = normalize(query.trim());
    const bodies: SearchResult[] = BODY_ORDER.filter((id) => {
      if (!needle) return true;
      const candidates = [
        id,
        NAMES.my[id]?.name ?? '',
        NAMES.my[id]?.shortName ?? '',
        NAMES.en[id]?.name ?? '',
        NAMES.en[id]?.shortName ?? '',
      ];
      return candidates.some((candidate) => normalize(candidate).includes(needle));
    }).map((id) => ({ kind: 'body', id }));
    if (!needle) return bodies;
    const satellites: SearchResult[] = SATELLITES.filter((satellite) => satellite.id !== 'iss').filter((satellite) => {
      const candidates = [
        satellite.id,
        satellite.name.my,
        satellite.name.en,
        satellite.id === 'iss' ? 'international space station' : '',
        satellite.id === 'navstar-gps' ? 'gps' : '',
      ];
      return candidates.some((candidate) => normalize(candidate).includes(needle));
    }).map((satellite) => ({ kind: 'satellite', id: satellite.id }));
    const spacecraft: SearchResult[] = SPACECRAFT_LIST.filter(({ def, content }) => {
      const candidates = [
        def.id,
        content.name.my,
        content.name.en,
        content.destination.my,
        content.destination.en,
        content.missionType.my,
        content.missionType.en,
        def.id === 'iss' ? 'international space station' : '',
        def.id === 'jwst' ? 'james webb webb telescope' : '',
        def.id === 'parker' ? 'parker solar probe' : '',
        // Mercury craft: findable by planet + mission names, opening the
        // big isolated showcase like ISS/JWST.
        def.id === 'mariner-10' ? 'mariner mercury မာကျူရီ မာရီနာ' : '',
        def.id === 'messenger' ? 'messenger mercury မာကျူရီ မက်ဆင်ဂျာ' : '',
        def.id === 'mpo' ? 'bepicolombo mpo mercury planetary orbiter မာကျူရီ' : '',
        def.id === 'mio' ? 'bepicolombo mio mercury magnetospheric orbiter မာကျူရီ' : '',
        // Venus craft: findable by planet + mission names.
        def.id.startsWith('venera-') ? 'venera venus lander သောကြာ ဗီနီရာ ဆင်းသက်ယာဉ်' : '',
        def.id.startsWith('vega-') ? 'vega venus lander သောကြာ ဗီဂါ ဆင်းသက်ယာဉ်' : '',
        def.id === 'magellan' ? 'magellan venus radar သောကြာ မက်ဂျယ်လန်' : '',
        def.id === 'venus-express' ? 'venus express esa သောကြာ' : '',
        def.id === 'akatsuki' ? 'akatsuki venus climate orbiter jaxa သောကြာ အကာဆူကီ' : '',
        def.id === 'pioneer-venus' ? 'pioneer venus သောကြာ ပိုင်အိုနီးယား' : '',
        def.id === 'mariner-2' ? 'mariner 2 venus သောကြာ မာရီနာ' : '',
        // Mars craft: findable by planet + mission names.
        ['perseverance','curiosity','ingenuity','opportunity','spirit','sojourner','pathfinder','phoenix','insight','zhurong'].includes(def.id) ? 'mars rover lander အင်္ဂါ စက်ရုပ် ဆင်းသက်ယာဉ်' : '',
        def.id.startsWith('viking') ? 'viking mars lander အင်္ဂါ' : '',
        ['mro','maven','mars-odyssey','mars-express','mgs','hope','tianwen-1','tgo','mangalyaan','mariner-9'].includes(def.id) ? 'mars orbiter အင်္ဂါ ပတ်လမ်း' : '',
      ];
      return candidates.some((candidate) => normalize(candidate).includes(needle));
    }).map(({ def }) => ({ kind: 'spacecraft', id: def.id }));
    const orbitTerms = [
      'earth orbit', 'ကမ္ဘာပတ်လမ်း', 'ပတ်လမ်း', 'orbit view', 'earthorbit',
    ];
    const orbit: SearchResult[] = orbitTerms.some((term) =>
      normalize(term).includes(needle) || needle.includes(normalize(term)),
    )
      ? [{ kind: 'orbit', id: 'earth-orbit' }]
      : [];
    const mercury: SearchResult[] = [
      ...MERCURY_HUB.map((card) => ({
        kind: 'mercury' as const,
        id: `mercury-${card.view}`,
        view: card.view,
        craftId: null,
        title: card.title,
        subtitle: { my: 'မာကျူရီ', en: 'Mercury' },
        terms: [card.title.my, card.title.en, `mercury ${card.view}`, card.view],
      })),
    ]
      .filter((item) => item.terms.some((term) => term && normalize(term).includes(needle)))
      .map(({ terms: _terms, ...item }) => item);
    const venus: SearchResult[] = [
      ...VENUS_HUB.map((card) => ({
        kind: 'venus' as const,
        id: `venus-${card.view}`,
        view: card.view,
        craftId: null,
        title: card.title,
        subtitle: { my: 'သောကြာဂြိုဟ်', en: 'Venus' },
        terms: [card.title.my, card.title.en, `venus ${card.view}`, card.view],
      })),
    ]
      .filter((item) => item.terms.some((term) => term && normalize(term).includes(needle)))
      .map(({ terms: _terms, ...item }) => item);
    const mars: SearchResult[] = [
      ...MARS_HUB.map((card) => ({
        kind: 'mars' as const,
        id: `mars-${card.view}`,
        view: card.view,
        craftId: null,
        title: card.title,
        subtitle: { my: 'အင်္ဂါဂြိုဟ်', en: 'Mars' },
        terms: [card.title.my, card.title.en, `mars ${card.view}`, card.view, 'phobos deimos'],
      })),
    ]
      .filter((item) => item.terms.some((term) => term && normalize(term).includes(needle)))
      .map(({ terms: _terms, ...item }) => item);
    // Spacecraft first when the query matches one by name, so e.g.
    // "Voyager" or "Hubble" opens the deep-history explorer directly.
    const outer: SearchResult[] = [
      ...OUTER_BODY_LIST.flatMap((body) =>
        body.hub.map((card) => ({
          kind: 'outer' as const,
          id: `${body.id}-${card.view}`,
          body: body.id as OuterBodyId,
          view: card.view,
          title: card.title,
          subtitle: body.name,
          terms: [card.title.my, card.title.en, `${body.id} ${card.view}`, body.name.en, body.name.my,
            body.id === 'saturn' ? 'titan တိုက်တန် saturn rings' : '',
            body.id === 'jupiter' ? 'europa ganymede io callisto' : '',
            body.id === 'sun' ? 'solar probe corona နေရောင်ခြည်' : ''],
        })),
      ),
      ...Object.values(MOON_SURFACES).map((moon) => ({
        kind: 'outer' as const,
        id: `moon-${moon.id}`,
        body: (moon.parent === 'earth' ? 'moon' : moon.parent) as OuterBodyId | 'moon',
        view: 'surface' as OuterView,
        craftId: moon.parent === 'earth' ? null : moon.id,
        title: { my: `${moon.name.my} မျက်နှာပြင်`, en: `${moon.name.en} surface` },
        subtitle: { my: 'လမျက်နှာပြင် ဆင်းသက်လေ့လာရန်', en: 'Moon surface descent' },
        terms: [moon.name.my, moon.name.en, `${moon.id} surface`, moon.id === 'moon' ? 'moon လမျက်နှာပြင် apollo lander' : `${moon.id} moon`],
      })),
      {
        kind: 'outer' as const, id: 'moon-surface', body: 'moon' as const, view: 'surface' as OuterView,
        title: { my: 'လမျက်နှာပြင်', en: 'Moon surface' },
        subtitle: { my: 'လ', en: 'Moon' },
        terms: ['moon surface', 'လမျက်နှာပြင်', 'apollo lander', 'လ ဆင်းသက်ယာဉ်'],
      },
    ]
      .filter((item) => item.terms.some((term) => term && normalize(term).includes(needle)))
      .map(({ terms: _terms, ...item }) => item);
    return [...mercury, ...venus, ...mars, ...outer, ...orbit, ...spacecraft, ...bodies, ...satellites];
  }, [query]);

  useEffect(() => {
    setHighlight(0);
  }, [query, open]);

  const choose = (result: SearchResult) => {
    setOpen(false);
    setQuery('');
    if (result.kind === 'mercury') onOpenMercury(result.view, result.craftId);
    else if (result.kind === 'venus') onOpenVenus(result.view, result.craftId);
    else if (result.kind === 'mars') onOpenMars(result.view, result.craftId);
    else if (result.kind === 'outer') onOpenOuter(result.body, result.view, result.craftId ?? null);
    else if (result.kind === 'orbit') onOpenEarthOrbit();
    else if (result.kind === 'body') onSelect(result.id);
    else if (result.kind === 'spacecraft') onSelectSpacecraft(result.id);
    else onSelectSatellite(result.id);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setOpen(false);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((prev) => Math.min(prev + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((prev) => Math.max(prev - 1, 0));
    } else if (event.key === 'Enter' && results[highlight]) {
      event.preventDefault();
      choose(results[highlight]);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        aria-label={t('search.label')}
        title={t('search.label')}
        className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border transition-all ${
          open
            ? 'border-cyan-300/30 bg-cyan-400/10 text-white'
            : 'border-white/10 bg-white/[0.045] text-slate-200 hover:border-cyan-300/30 hover:bg-cyan-400/10 hover:text-white'
        }`}
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Search className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] z-[80] flex max-h-[calc(100dvh-150px)] w-[min(86vw,300px)] flex-col max-sm:fixed max-sm:left-2.5 max-sm:right-2.5 max-sm:top-[128px] max-sm:w-auto rounded-2xl border border-white/10 bg-[#050817] p-2 shadow-glass">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('search.placeholder')}
            aria-label={t('search.label')}
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[12.5px] leading-[1.7] text-white placeholder:text-slate-500 focus:border-cyan-300/40 focus:outline-none"
          />
          <ul className="mt-1.5 min-h-0 flex-1 overflow-y-auto overscroll-contain" role="listbox" aria-label={t('search.label')}>
            {results.map((result, index) => {
              const satellite =
                result.kind === 'satellite'
                  ? SATELLITES.find((item) => item.id === result.id)
                  : undefined;
              const craft =
                result.kind === 'spacecraft'
                  ? SPACECRAFT_LIST.find((item) => item.def.id === result.id)
                  : undefined;
              const body = result.kind === 'body' ? BODIES[result.id] : undefined;
              const primary =
                result.kind === 'mercury' || result.kind === 'venus' || result.kind === 'mars' || result.kind === 'outer'
                  ? result.title[lang]
                  : result.kind === 'orbit'
                  ? t('earth.orbitTitle')
                  : result.kind === 'body'
                  ? lang === 'my'
                    ? NAMES.my[result.id]?.name
                    : NAMES.en[result.id]?.name
                  : craft
                    ? craft.content.name[lang]
                    : satellite?.name[lang];
              const secondary =
                result.kind === 'mercury' || result.kind === 'venus' || result.kind === 'mars' || result.kind === 'outer'
                  ? result.subtitle[lang]
                  : result.kind === 'orbit'
                  ? t('earth.orbitSearch')
                  : result.kind === 'body'
                  ? lang === 'my'
                    ? NAMES.en[result.id]?.name
                    : NAMES.my[result.id]?.name
                  : craft
                    ? `${craft.content.name[lang === 'my' ? 'en' : 'my']} · ${t('spacecraft.searchSpacecraft')}`
                    : satellite
                      ? `${satellite.name[lang === 'my' ? 'en' : 'my']} · ${t('earth.searchSatellite')}`
                      : '';
              const dotColor = craft?.def.accent ?? satellite?.color ?? body?.accent ?? '#7dd3fc';
              const dotSoft = craft?.def.accent ?? satellite?.color ?? body?.accentSoft ?? '#bae6fd';
              const dotDeep = body?.gradient[0] ?? '#0b1226';
              return (
                <li key={`${result.kind}-${result.id}`}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={index === highlight}
                    onMouseEnter={() => setHighlight(index)}
                    onClick={() => choose(result)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      index === highlight ? 'bg-cyan-400/[0.12]' : 'hover:bg-white/[0.05]'
                    }`}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{
                        background: `radial-gradient(circle at 32% 28%, ${dotSoft} 0%, ${dotColor} 55%, ${dotDeep} 100%)`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[12.5px] font-medium leading-[1.7] text-white">
                        {primary}
                      </span>
                      <span className="block truncate text-[10px] leading-[1.6] text-slate-400">
                        {secondary}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            {results.length === 0 && (
              <li className="px-2.5 py-3 text-center text-[11.5px] leading-[1.8] text-slate-400">
                {t('search.noResults')}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
