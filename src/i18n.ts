import type { Lang } from './content';

const KEY = 'lang';

/** Portuguese for any pt-* browser locale, English for everything else. */
export function langFromLocales(locales: readonly string[]): Lang {
  for (const l of locales) {
    const base = l.toLowerCase().split('-')[0];
    if (base === 'pt') return 'pt';
    if (base === 'en') return 'en';
  }
  return 'en';
}

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch {
    /* storage can be blocked; fall through to the browser's language */
  }
  return langFromLocales(navigator.languages?.length ? navigator.languages : [navigator.language]);
}

export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* ignore */
  }
}
