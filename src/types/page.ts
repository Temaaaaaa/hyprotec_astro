import type { Locale } from '../i18n/types';
import type { Localized, ServiceRouteKey } from '../config/routes';

export interface PageSeo {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
}

export interface PageHeroContent {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  tone?: 'neutral' | 'accent';
  height?: 'default' | 'viewport';
  showRule?: boolean;
}

export interface PageNavigationItem {
  label: string;
  href: `#${string}`;
}

export interface ServicePageDefinition {
  route: ServiceRouteKey;
  seo: Localized<PageSeo>;
  hero: Localized<PageHeroContent>;
  navigation: Localized<readonly PageNavigationItem[]>;
}

export type ServicePageKey = ServicePageDefinition['route'];
export type PageContentByLocale<T> = Record<Locale, T>;
