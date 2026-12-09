import { defineBoot } from '#q-app';
import { createI18n } from 'vue-i18n';
import { watch } from 'vue';

import messages from '@/i18n';

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = (typeof messages)['en-US'];

/* eslint-disable @typescript-eslint/no-empty-object-type */
declare module 'vue-i18n' {
  export interface DefineLocaleMessage extends MessageSchema {}
  export interface DefineDateTimeFormat {}
  export interface DefineNumberFormat {}
}
/* eslint-enable @typescript-eslint/no-empty-object-type */

const localeKey = 'portfolio.locale';

function getInitialLocale(): MessageLanguages {
  try {
    return localStorage.getItem(localeKey) === 'es' ? 'es' : 'en-US';
  } catch {
    return 'en-US';
  }
}

export default defineBoot(({ app }) => {
  const i18n = createI18n<[MessageSchema], MessageLanguages, false>({
    locale: getInitialLocale(),
    fallbackLocale: 'en-US',
    legacy: false,
    messages,
  });

  app.use(i18n);

  watch(
    i18n.global.locale,
    (locale) => {
      document.documentElement.lang = locale;
      try {
        localStorage.setItem(localeKey, locale);
      } catch {
        // Language selection still works without storage.
      }
    },
    { immediate: true },
  );
});
