import type { CardCarouselIconName } from '../CardCarousel/cardCarousel.types';

export type ValueIconName = Extract<
  CardCarouselIconName,
  'safety' | 'technology' | 'results' | 'customer' | 'team'
>;

export interface ValueItem {
  title: string;
  text: string;
  icon: ValueIconName;
}

export interface ValuesContent {
  title: string;
  carouselLabel: string;
  previousLabel: string;
  nextLabel: string;
  navigationLabel: string;
  slideLabel: (index: number, total: number) => string;
  goToSlideLabel: (index: number) => string;
  items: ValueItem[];
}
