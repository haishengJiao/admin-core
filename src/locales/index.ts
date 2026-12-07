import { i18n, setupI18n, loadLocaleMessages, elementLocale } from './i18n';

const $t = i18n.global.t;
const $te = i18n.global.te;

function translateTitle(title?: string) {
  if (!title) {
    return '';
  }

  return $te(title) ? $t(title) : title;
}

export * from './types';

export { $t, $te, translateTitle, i18n, setupI18n, loadLocaleMessages, elementLocale };
