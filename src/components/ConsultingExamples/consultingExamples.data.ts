import type { Locale } from '../../i18n/types';

interface ConsultingExampleItem {
  title: string;
  image: string;
  width: number;
  height: number;
}

interface ConsultingExamplesContent {
  title: string;
  galleryLabel: string;
  openLabel: string;
  previousLabel: string;
  nextLabel: string;
  closeLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  resetZoomLabel: string;
  exampleLabel: (index: number, total: number) => string;
  items: readonly ConsultingExampleItem[];
}

const examples: readonly ConsultingExampleItem[] = [
  {
    title: 'Центрация ЭОК и заполнение затрубного пространства',
    image: '/images/consulting/analysis-chart-01.jpg',
    width: 1148,
    height: 858,
  },
  {
    title: 'Расчёт центрации ЭОК',
    image: '/images/consulting/analysis-chart-02.jpg',
    width: 987,
    height: 709,
  },
  {
    title: 'Замещение бурового раствора',
    image: '/images/consulting/analysis-chart-03.png',
    width: 747,
    height: 516,
  },
  {
    title: 'Реологическая иерархия жидкостей',
    image: '/images/consulting/analysis-chart-04.png',
    width: 436,
    height: 606,
  },
];

export const consultingExamplesContent: Record<Locale, ConsultingExamplesContent> = {
  ru: {
    title: 'Примеры',
    galleryLabel: 'Примеры инженерных расчётов',
    openLabel: 'Открыть изображение крупно',
    previousLabel: 'Предыдущий пример',
    nextLabel: 'Следующий пример',
    closeLabel: 'Закрыть просмотр',
    zoomInLabel: 'Увеличить изображение',
    zoomOutLabel: 'Уменьшить изображение',
    resetZoomLabel: 'Сбросить масштаб',
    exampleLabel: (index, total) => `${index} из ${total}`,
    items: examples,
  },
  en: {
    title: 'Examples',
    galleryLabel: 'Engineering calculation examples',
    openLabel: 'Open full-size image',
    previousLabel: 'Previous example',
    nextLabel: 'Next example',
    closeLabel: 'Close viewer',
    zoomInLabel: 'Zoom in',
    zoomOutLabel: 'Zoom out',
    resetZoomLabel: 'Reset zoom',
    exampleLabel: (index, total) => `${index} of ${total}`,
    items: [
      { ...examples[0], title: 'Casing centralisation and annular-space filling' },
      { ...examples[1], title: 'Casing centralisation calculation' },
      { ...examples[2], title: 'Drilling fluid displacement' },
      { ...examples[3], title: 'Fluid rheology hierarchy' },
    ],
  },
};
