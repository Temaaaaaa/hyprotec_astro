import type { FooterContentByLocale } from './footer.types';
import { getHomeAnchor, getRoutePath } from '../../config/routes';

export const footerContent = {
  ru: {
    homeHref: getRoutePath('home', 'ru'),
    homeLabel: 'Главная страница HYPROTEC',
    menuLabel: 'Меню в подвале',
    menuTitle: 'Меню',
    copyright: 'Все права защищены. HYPROTEC.',
    links: [
      { label: 'О нас', href: getHomeAnchor('ru', 'about') },
      { label: 'Услуги', href: getHomeAnchor('ru', 'services-section') },
      { label: 'Контакты', href: getHomeAnchor('ru', 'contacts') },
      { label: 'Политика конфиденциальности', href: getRoutePath('policy', 'ru') },
    ],
  },
  en: {
    homeHref: getRoutePath('home', 'en'),
    homeLabel: 'HYPROTEC home page',
    menuLabel: 'Footer menu',
    menuTitle: 'Menu',
    copyright: 'All rights reserved. HYPROTEC.',
    links: [
      { label: 'About', href: getHomeAnchor('en', 'about') },
      { label: 'Services', href: getHomeAnchor('en', 'services-section') },
      { label: 'Contacts', href: getHomeAnchor('en', 'contacts') },
      { label: 'Privacy Policy', href: getRoutePath('policy', 'en') },
    ],
  },
} satisfies FooterContentByLocale;
