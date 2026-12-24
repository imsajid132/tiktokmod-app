/* Two languages, one build. Russian sits at the root because that is the
   market the keyword research is about; English lives under /en/.

   The slugs differ per language on purpose (/obnovit/ vs /en/update/): a
   Russian reader types "обновить", an English one types "update", and a URL
   that matches the query is worth more than a tidy mirror. Everything that
   needs to pair the two pages goes through ROUTES below. */

export const LOCALES = ['ru', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ru';

export const LOCALE_TAGS: Record<Locale, string> = { ru: 'ru-RU', en: 'en' };
export const LOCALE_NAMES: Record<Locale, string> = { ru: 'RU', en: 'EN' };

export type PageKey = 'home' | 'update' | 'faq' | 'cloud';

export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home:   { ru: '/',         en: '/en/' },
  update: { ru: '/obnovit/', en: '/en/update/' },
  faq:    { ru: '/faq/',     en: '/en/faq/' },
  cloud:  { ru: '/cloud/',   en: '/en/cloud/' },
};

export const NAV_ORDER: PageKey[] = ['home', 'update', 'faq', 'cloud'];

/** Where that door leads. CHANGE with the channel. */

/* ---- dates -------------------------------------------------------------
   Written out rather than pulled from Intl: the build is static, the two
   formats are fixed, and this keeps the output byte-identical every run. */

const RU_MONTHS_GEN = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];
const RU_MONTHS_NOM = [
  'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
  'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь',
];
const EN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const RU_MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const EN_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 2026-12-24 → "24 декабря 2026" / "24 December 2026" */
export function longDate(iso: string, lang: Locale): string {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'ru'
    ? `${d} ${RU_MONTHS_GEN[m - 1]} ${y}`
    : `${d} ${EN_MONTHS[m - 1]} ${y}`;
}

/** 2026-12-24 → "24.12.2026" — for the tight cells of the version table. */
export function shortDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

/** 2026-12-24 → "24 дек" / "24 Dec" — chart labels. */
export function tinyDate(iso: string, lang: Locale): string {
  const [, m, d] = iso.split('-');
  const list = lang === 'ru' ? RU_MONTHS_SHORT : EN_MONTHS_SHORT;
  return `${Number(d)} ${list[Number(m) - 1]}`;
}

/** 2026-12-24 → "декабрь 2026" / "December 2026" — the dateline in <title>. */
export function monthYear(iso: string, lang: Locale): string {
  const [y, m] = iso.split('-').map(Number);
  return lang === 'ru'
    ? `${RU_MONTHS_NOM[m - 1]} ${y}`
    : `${EN_MONTHS[m - 1]} ${y}`;
}
