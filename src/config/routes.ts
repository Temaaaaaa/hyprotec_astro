import type { Locale } from '../i18n/types';
import { withBase, withoutBase } from '../utils/paths';

export type Localized<T> = Record<Locale, T>;

export interface RouteDefinition {
  path: Localized<string>;
  label: Localized<string>;
}

export const siteRoutes = {
  home: {
    path: { ru: '/', en: '/en/' },
    label: { ru: 'Главная', en: 'Home' },
  },
  ntc: {
    path: { ru: '/ntc/', en: '/en/ntc/' },
    label: {
      ru: 'Научно-технологический центр',
      en: 'Scientific and Technological Center',
    },
  },
  supervising: {
    path: { ru: '/supervising/', en: '/en/supervising/' },
    label: { ru: 'Супервайзинг и полевой аудит', en: 'Supervising and Field Audit' },
  },
  consulting: {
    path: { ru: '/consulting/', en: '/en/consulting/' },
    label: { ru: 'Технологический консалтинг', en: 'Technical Consulting' },
  },
  calibration: {
    path: { ru: '/calibration/', en: '/en/calibration/' },
    label: {
      ru: 'Ремонт и техническое обслуживание',
      en: 'Calibration and Maintenance',
    },
  },
  education: {
    path: { ru: '/education/', en: '/en/education/' },
    label: {
      ru: 'Центр профессионального обучения',
      en: 'Professional Training Center',
    },
  },
  mudvisionrt: {
    path: { ru: '/mudvisionrt/', en: '/en/mudvisionrt/' },
    label: {
      ru: 'Система мониторинга параметров бурового раствора',
      en: 'Drilling Fluid Monitoring System',
    },
  },
  // MudLabIns, policy and news exist only in Russian (as on the legacy site):
  // English links lead to the Russian page.
  mudlabins: {
    path: { ru: '/mudlabins/', en: '/mudlabins/' },
    label: { ru: 'MudLabIns — сделано в России', en: 'MudLabIns — made in Russia' },
  },
  policy: {
    path: { ru: '/policy/', en: '/policy/' },
    label: { ru: 'Политика конфиденциальности', en: 'Privacy Policy' },
  },
  news: {
    path: { ru: '/news/', en: '/news/' },
    label: { ru: 'Новости', en: 'News' },
  },
} as const satisfies Record<string, RouteDefinition>;

export type RouteKey = keyof typeof siteRoutes;
export type ServiceRouteKey = Extract<
  RouteKey,
  'ntc' | 'supervising' | 'consulting' | 'calibration' | 'education' | 'mudvisionrt'
>;

export const serviceRouteKeys = [
  'ntc',
  'supervising',
  'consulting',
  'calibration',
  'education',
  'mudvisionrt',
] as const satisfies readonly ServiceRouteKey[];

export const getRoutePath = (route: RouteKey, locale: Locale) =>
  withBase(siteRoutes[route].path[locale]);

export const getRouteLabel = (route: RouteKey, locale: Locale) => siteRoutes[route].label[locale];

export const getHomeAnchor = (locale: Locale, id: string) =>
  `${getRoutePath('home', locale)}#${id}`;

export const getLanguageUrls = (route: RouteKey): Record<Locale, string> => ({
  ru: getRoutePath(route, 'ru'),
  en: getRoutePath(route, 'en'),
});

const normalizePath = (path: string) => {
  const normalized = path.split(/[?#]/, 1)[0] || '/';
  return normalized.endsWith('/') ? normalized : `${normalized}/`;
};

export const findRouteByPath = (pathname: string): RouteKey | undefined => {
  const target = normalizePath(withoutBase(pathname));

  return (Object.keys(siteRoutes) as RouteKey[]).find((route) =>
    Object.values(siteRoutes[route].path).some((path) => normalizePath(path) === target),
  );
};
