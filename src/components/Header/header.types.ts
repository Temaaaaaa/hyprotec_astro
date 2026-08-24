import type { Locale } from '../../i18n/types';

export type { Locale };

export interface NavigationLink {
  label: string;
  href: string;
}

export interface HeaderNavigation {
  homeHref: string;
  homeLabel: string;
  menuLabel: string;
  languageLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  servicesLabel: string;
  showServicesLabel: string;
  hideServicesLabel: string;
  primaryLinks: NavigationLink[];
  serviceLinks: NavigationLink[];
}
