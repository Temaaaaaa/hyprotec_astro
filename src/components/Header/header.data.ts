import type { HeaderNavigation, Locale } from './header.types';
import {
  getHomeAnchor,
  getRouteLabel,
  getRoutePath,
  serviceRouteKeys,
} from '../../config/routes';

export const headerNavigation = {
  ru: {
    homeHref: getRoutePath('home', 'ru'),
    homeLabel: 'Главная страница HYPROTEC',
    menuLabel: 'Главное меню',
    languageLabel: 'Выбор языка',
    openMenuLabel: 'Открыть меню',
    closeMenuLabel: 'Закрыть меню',
    servicesLabel: 'Услуги',
    showServicesLabel: 'Показать подменю «Услуги»',
    hideServicesLabel: 'Скрыть подменю «Услуги»',
    primaryLinks: [
      { label: 'О компании', href: getHomeAnchor('ru', 'about') },
      { label: 'Оборудование', href: getHomeAnchor('ru', 'equipment') },
      { label: 'Контакты', href: getHomeAnchor('ru', 'contacts') },
    ],
    serviceLinks: serviceRouteKeys.map((route) => ({
      label: getRouteLabel(route, 'ru'),
      href: getRoutePath(route, 'ru'),
    })),
  },
  en: {
    homeHref: getRoutePath('home', 'en'),
    homeLabel: 'HYPROTEC home page',
    menuLabel: 'Main menu',
    languageLabel: 'Language selection',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    servicesLabel: 'Services',
    showServicesLabel: 'Show submenu “Services”',
    hideServicesLabel: 'Hide submenu “Services”',
    primaryLinks: [
      { label: 'About', href: getHomeAnchor('en', 'about') },
      { label: 'Equipment', href: getHomeAnchor('en', 'equipment') },
      { label: 'Contacts', href: getHomeAnchor('en', 'contacts') },
    ],
    serviceLinks: serviceRouteKeys.map((route) => ({
      label: getRouteLabel(route, 'en'),
      href: getRoutePath(route, 'en'),
    })),
  },
} satisfies Record<Locale, HeaderNavigation>;
