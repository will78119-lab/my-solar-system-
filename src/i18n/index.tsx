import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import en from './en.json';
import my from './my.json';

export type Language = 'my' | 'en';
export type NumeralStyle = 'myanmar' | 'latin';

const DICTIONARIES: Record<Language, unknown> = { my, en };

const MYANMAR_DIGITS = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'];

export function localizeDigits(input: string): string {
  // Convert standalone numbers only. Digits glued to Latin letters are
  // part of English terms ("3D", "2k", model names) and must stay
  // Latin, otherwise the UI mixes scripts mid-word.
  return input.replace(/[0-9]+/g, (run, offset: number, whole: string) => {
    const before = offset > 0 ? whole[offset - 1] : '';
    const after = whole[offset + run.length] ?? '';
    if (/[A-Za-z]/.test(before) || /[A-Za-z]/.test(after)) return run;
    return run.replace(/[0-9]/g, (digit) => MYANMAR_DIGITS[Number(digit)]);
  });
}

function getPath(source: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, source);
}

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

export interface FormatNumberOptions {
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
  /** Zero-pad the integer part (e.g. 2 -> "02"); not fraction digits. */
  minimumIntegerDigits?: number;
  useGrouping?: boolean;
}

interface I18nContextValue {
  lang: Language;
  numeralStyle: NumeralStyle;
  setLang: (lang: Language) => void;
  setNumeralStyle: (style: NumeralStyle) => void;
  toggleNumeralStyle: () => void;
  t: (
    key: string,
    vars?: Record<string, string | number>,
    options?: { digits?: boolean },
  ) => string;
  tList: (key: string, vars?: Record<string, string | number>) => string[];
  num: (value: number, options?: FormatNumberOptions) => string;
  rawDigits: (value: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_LANG = 'solar-system.lang';
const STORAGE_NUMERALS = 'solar-system.numerals';

function readInitialLang(): Language {
  if (typeof window === 'undefined') return 'my';
  try {
    const stored = window.localStorage.getItem(STORAGE_LANG);
    if (stored === 'my' || stored === 'en') return stored;
  } catch {
    /* localStorage can be blocked */
  }
  return 'my';
}

function readInitialNumerals(lang: Language): NumeralStyle {
  if (typeof window === 'undefined') return lang === 'my' ? 'myanmar' : 'latin';
  try {
    const stored = window.localStorage.getItem(STORAGE_NUMERALS);
    if (stored === 'myanmar' || stored === 'latin') return stored;
  } catch {
    /* ignore */
  }
  return lang === 'my' ? 'myanmar' : 'latin';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLang);
  const [numeralStyle, setNumeralStyleState] = useState<NumeralStyle>(() =>
    readInitialNumerals(readInitialLang()),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_NUMERALS, numeralStyle);
    } catch {
      /* ignore */
    }
  }, [numeralStyle]);

  const effectiveNumerals: NumeralStyle = lang === 'en' ? 'latin' : numeralStyle;

  const rawDigits = useCallback(
    (value: string) => (effectiveNumerals === 'myanmar' ? localizeDigits(value) : value),
    [effectiveNumerals],
  );

  const num = useCallback(
    (value: number, options: FormatNumberOptions = {}) => {
      const formatted = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: options.maximumFractionDigits ?? 2,
        minimumFractionDigits: options.minimumFractionDigits ?? 0,
        minimumIntegerDigits: options.minimumIntegerDigits ?? 1,
        useGrouping: options.useGrouping ?? true,
      }).format(value);
      return effectiveNumerals === 'myanmar' ? localizeDigits(formatted) : formatted;
    },
    [effectiveNumerals],
  );

  const t = useCallback(
    (
      key: string,
      vars?: Record<string, string | number>,
      options?: { digits?: boolean },
    ) => {
      const convertDigits = options?.digits ?? true;
      let value = getPath(DICTIONARIES[lang], key);
      if (typeof value !== 'string') value = getPath(DICTIONARIES.en, key);
      if (typeof value !== 'string') return key;
      const withVars = interpolate(value, vars);
      return convertDigits && effectiveNumerals === 'myanmar'
        ? localizeDigits(withVars)
        : withVars;
    },
    [lang, effectiveNumerals],
  );

  const tList = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let value = getPath(DICTIONARIES[lang], key);
      if (!Array.isArray(value)) value = getPath(DICTIONARIES.en, key);
      if (!Array.isArray(value)) return [];
      return (value as unknown[])
        .filter((item): item is string => typeof item === 'string')
        .map((item) => {
          const withVars = interpolate(item, vars);
          return effectiveNumerals === 'myanmar' ? localizeDigits(withVars) : withVars;
        });
    },
    [lang, effectiveNumerals],
  );

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    setNumeralStyleState(next === 'my' ? 'myanmar' : 'latin');
  }, []);

  const setNumeralStyle = useCallback((style: NumeralStyle) => {
    setNumeralStyleState(style);
  }, []);

  const toggleNumeralStyle = useCallback(() => {
    setNumeralStyleState((prev) => (prev === 'myanmar' ? 'latin' : 'myanmar'));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      numeralStyle,
      setLang,
      setNumeralStyle,
      toggleNumeralStyle,
      t,
      tList,
      num,
      rawDigits,
    }),
    [lang, numeralStyle, setLang, setNumeralStyle, toggleNumeralStyle, t, tList, num, rawDigits],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
