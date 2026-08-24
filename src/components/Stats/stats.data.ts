import type { Locale } from '../../i18n/types';
import type { StatsContent } from './stats.types';

export const statsContent: Record<Locale, StatsContent> = {
  ru: {
    title: 'Лаборатория в цифрах',
    listLabel: 'Ключевые показатели лаборатории',
    items: [
      { area: 'wells', value: 437, label: 'скважин' },
      { area: 'tests', value: 5_470, label: 'испытаний' },
      { area: 'drilling', value: 3_747, label: 'тестирований буровых растворов', percentage: 70 },
      { area: 'cement', value: 1_723, label: 'тестирований цементных растворов', percentage: 30 },
      { area: 'samples', value: 4_254, label: 'проб с отклонениями', percentage: 78 },
      { area: 'drilling-deviations', value: 2_988, label: 'отклонений по БР', percentage: 80 },
      { area: 'cement-deviations', value: 343, label: 'отклонений по ЦР', percentage: 20 },
    ],
  },
  en: {
    title: 'Laboratory in Numbers',
    listLabel: 'Key laboratory metrics',
    items: [
      { area: 'wells', value: 437, label: 'wells' },
      { area: 'tests', value: 5_470, label: 'tests conducted' },
      { area: 'drilling', value: 3_747, label: 'drilling fluid tests', percentage: 70 },
      { area: 'cement', value: 1_723, label: 'cement slurry tests', percentage: 30 },
      { area: 'samples', value: 4_254, label: 'samples with deviations', percentage: 78 },
      { area: 'drilling-deviations', value: 2_988, label: 'deviations in drilling fluids', percentage: 80 },
      { area: 'cement-deviations', value: 343, label: 'deviations in cement slurries', percentage: 20 },
    ],
  },
};
