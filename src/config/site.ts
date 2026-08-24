import type { Locale } from '../i18n/types';
import type { Localized } from './routes';

export interface Office {
  id: 'tyumen' | 'novy-urengoy';
  name: Localized<string>;
  phone: string;
  phoneHref: string;
  email: string;
  schedule: Localized<string>;
  address: Localized<string>;
  map: {
    embedUrl: string;
    title: Localized<string>;
  };
  isHeadOffice?: boolean;
}

export const siteConfig = {
  name: 'HYPROTEC',
  legalName: 'ООО «ХАЙПРОТЕК»',
  legalDetails: {
    inn: '7203456345',
    kpp: '720301001',
    ogrn: '1187232020722',
  },
  defaultLocale: 'ru' as Locale,
  locales: ['ru', 'en'] as const satisfies readonly Locale[],
  offices: [
    {
      id: 'tyumen',
      name: { ru: 'Тюмень', en: 'Tyumen' },
      phone: '+7 922 318 00 00',
      phoneHref: 'tel:+79223180000',
      email: 'info@hyprotec.ru',
      schedule: { ru: 'пн–пт с 10:00 до 19:00', en: 'Mon–Fri, 10:00–19:00' },
      address: {
        ru: '625000, Тюменская область, г. Тюмень, ул. Грибоедова, д. 15, пом. 1',
        en: '15 Griboyedova St., office 1, Tyumen, 625000, Russia',
      },
      map: {
        embedUrl: 'https://yandex.ru/map-widget/v1/?um=constructor%3Af2b12c5ceae10d922c0fee41817b70696ff03f02db3c599ca4628d5f3698f18a&source=constructor',
        title: {
          ru: 'Карта: Тюмень, улица Грибоедова, 15 — ХАЙПРОТЕК',
          en: 'Map: HYPROTEC, 15 Griboyedova Street, Tyumen',
        },
      },
      isHeadOffice: true,
    },
    {
      id: 'novy-urengoy',
      name: { ru: 'Новый Уренгой', en: 'Novy Urengoy' },
      phone: '+7 912 422 10 80',
      phoneHref: 'tel:+79124221080',
      email: 'lab_nu@hyprotec.ru',
      schedule: { ru: 'пн–вс с 08:00 до 20:00', en: 'Mon–Sun, 08:00–20:00' },
      address: {
        ru: '629305, ЯНАО, г. Новый Уренгой, ул. Таёжная, д. 138А',
        en: '138A Tayozhnaya St., Novy Urengoy, 629305, Russia',
      },
      map: {
        embedUrl: 'https://yandex.ru/map-widget/v1/?um=constructor%3Aeea6ad1acbf3a93b688640a93eff8d045f04ccd065b183fe8a6d04f152b2d5c3&source=constructor',
        title: {
          ru: 'Карта: Новый Уренгой, улица Таёжная, 138А — ХАЙПРОТЕК',
          en: 'Map: HYPROTEC, 138A Tayozhnaya Street, Novy Urengoy',
        },
      },
    },
  ] satisfies readonly Office[],
};
