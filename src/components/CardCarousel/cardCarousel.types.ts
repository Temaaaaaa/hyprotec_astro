export type CardCarouselIconName =
  | 'safety'
  | 'technology'
  | 'results'
  | 'customer'
  | 'team'
  | 'assessment'
  | 'recommendations'
  | 'schedule'
  | 'well'
  | 'costs';

export interface CardCarouselItem {
  title: string;
  text: string;
  icon: CardCarouselIconName;
}

export interface CardCarouselLabels {
  carousel: string;
  previous: string;
  next: string;
  slide: (index: number, total: number) => string;
}
