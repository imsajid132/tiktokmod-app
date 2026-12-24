import ru from './ru.ts';
import en from './en.ts';
import type { Locale } from '../i18n/config.ts';

/** Every string of a language, in one object. */
export const DICT = { ru, en };

export function t(lang: Locale) {
  return DICT[lang];
}
