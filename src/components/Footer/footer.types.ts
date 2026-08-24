import type { Locale } from '../../i18n/types';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterContent {
  homeHref: string;
  homeLabel: string;
  menuLabel: string;
  menuTitle: string;
  copyright: string;
  links: FooterLink[];
}

export type FooterContentByLocale = Record<Locale, FooterContent>;
