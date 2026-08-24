import type { Locale } from '../../i18n/types';
import type { TcoContent } from './tco.types';
import { getRoutePath } from '../../config/routes';
import { withBase } from '../../utils/paths';

const products = {
  ru: [
    {
      name: 'Консистометр 1 HPHT (США)',
      shortName: '1 HPHT (США)',
      values: { purchase: 1000, parts: 650, service: 300 },
    },
    {
      name: 'Консистометр HPHT Greatest',
      shortName: 'HPHT Greatest',
      values: { purchase: 550, parts: 200, service: 300 },
    },
  ],
  en: [
    {
      name: 'Consistometer 1 HPHT (USA)',
      shortName: '1 HPHT (USA)',
      values: { purchase: 1000, parts: 650, service: 300 },
    },
    {
      name: 'Consistometer HPHT Greatest',
      shortName: 'HPHT Greatest',
      values: { purchase: 550, parts: 200, service: 300 },
    },
  ],
} satisfies Pick<Record<Locale, TcoContent['products']>, Locale>;

export const tcoContent: Record<Locale, TcoContent> = {
  ru: {
    title: 'Стоимость владения за 5000 тестов',
    period: 'на период 10 лет',
    tableLabel: 'Сравнительная таблица стоимости владения',
    tableCaption: 'Сравнение совокупной стоимости владения консистометров за 5000 тестов',
    metricHeading: 'Показатель',
    totalLabel: 'Итого',
    currency: 'у.е.',
    chartTitle: 'Структура затрат',
    chartDescription: 'Составное сравнение затрат двух консистометров в условных единицах',
    legendLabel: 'Категории затрат',
    notesLabel: 'Ключевые выводы',
    notes: [
      'Совокупная стоимость владения за 500 циклов в год на HPHT Greatest дешевле на 85% аналога из США',
      'Аналогичный межремонтный период',
      'Наличие сервиса, запасных и расходных частей на территории РФ',
    ],
    cardsLabel: 'Направления лабораторного оборудования',
    moreLabel: 'Подробнее',
    externalLinkLabel: 'ссылка откроется в новой вкладке',
    metrics: [
      { key: 'purchase', label: 'Цена' },
      { key: 'parts', label: 'Запчасти / Расходные материалы' },
      { key: 'service', label: 'Сервис' },
    ],
    products: products.ru,
    cards: [
      {
        title: 'Оборудование для тестирования тампонажных растворов',
        image: withBase('/images/tco/cement-testing.jpg'),
        href: 'https://greatestlab.ru/catalog',
        external: true,
      },
      {
        title: 'Оборудование для тестирования буровых растворов',
        image: withBase('/images/tco/drilling-testing.jpg'),
        href: 'https://greatestlab.ru/catalog',
        external: true,
      },
      {
        title: 'MudLabIns — сделано в России',
        image: withBase('/images/tco/mudlabins.jpg'),
        href: getRoutePath('mudlabins', 'ru'),
      },
    ],
    summary: {
      eyebrow: 'Опыт эксплуатации',
      introBefore: 'В течение более чем трёх лет использования лабораторного оборудования ',
      introBrands: 'Greatest и MudLabIns',
      introAfter: ' мы сами и наши покупатели отметили высокую работоспособность и надёжность данных инструментов.',
      paragraphs: [
        'Качество поставляемого нами оборудования отмечено десятком крупных нефтесервисных компаний.',
        'Положительный опыт использования, наряду с широким спектром гарантийных обязательств и наличием сервиса в России дают заказчикам уверенность в поставляемом нами оборудовании.',
      ],
      callout: 'Обратитесь к нашим специалистам — мы порекомендуем оптимальное оборудование с гарантией и сервисом исходя из ваших потребностей.',
      chartTitle: 'Оборудование НТЦ «ХАЙПРОТЕК»',
      chartDescription: 'Изменение доли американского оборудования и отечественных аналогов с 2020 по 2025 год',
      americanLabel: 'Американское оборудование',
      domesticLabel: 'Отечественные аналоги',
      mix: [
        { year: '2020', american: 100, domestic: 0 },
        { year: '2025', american: 80, domestic: 20 },
      ],
    },
  },
  en: {
    title: 'Total Cost of Ownership for 5,000 Tests',
    period: '10-year period',
    tableLabel: 'Comparative TCO table',
    tableCaption: 'Comparative total cost of ownership for consistometers over 5,000 tests',
    metricHeading: 'Metric',
    totalLabel: 'Total',
    currency: 'u.c.',
    chartTitle: 'Cost structure',
    chartDescription: 'Stacked comparison of costs for two consistometers in conventional units',
    legendLabel: 'Cost categories',
    notesLabel: 'Key takeaways',
    notes: [
      'The total cost of ownership for 500 cycles per year is 85% lower for HPHT Greatest compared with the US analogue',
      'Comparable time between overhauls',
      'Service, spare, and consumable parts available within the Russian Federation',
    ],
    cardsLabel: 'Laboratory equipment categories',
    moreLabel: 'Learn more',
    externalLinkLabel: 'opens in a new tab',
    metrics: [
      { key: 'purchase', label: 'Price' },
      { key: 'parts', label: 'Spare & Consumable Parts' },
      { key: 'service', label: 'Service' },
    ],
    products: products.en,
    cards: [
      {
        title: 'Equipment for Cement Slurry Testing',
        image: withBase('/images/tco/cement-testing.jpg'),
        href: 'https://greatestlab.ru/catalog',
        external: true,
      },
      {
        title: 'Equipment for Drilling Fluid Testing',
        image: withBase('/images/tco/drilling-testing.jpg'),
        href: 'https://greatestlab.ru/catalog',
        external: true,
      },
      {
        title: 'MudLabIns — Made in Russia',
        image: withBase('/images/tco/mudlabins.jpg'),
        href: getRoutePath('mudlabins', 'en'),
      },
    ],
    summary: {
      eyebrow: 'Operating experience',
      introBefore: 'Over more than three years of using ',
      introBrands: 'Greatest and MudLabIns',
      introAfter: ' laboratory equipment, both we and our customers have noted the high performance and reliability of these instruments.',
      paragraphs: [
        'The quality of the equipment we supply has been recognized by a dozen major oilfield service companies.',
        'Positive operational experience, along with extensive warranty coverage and the availability of service in Russia, gives customers confidence in the equipment we deliver.',
      ],
      callout: 'Contact our specialists — we will recommend the optimal equipment with warranty and service support based on your needs.',
      chartTitle: 'HYPROTEC STC equipment',
      chartDescription: 'Change in the share of American equipment and domestic alternatives from 2020 to 2025',
      americanLabel: 'American equipment',
      domesticLabel: 'Domestic alternatives',
      mix: [
        { year: '2020', american: 100, domestic: 0 },
        { year: '2025', american: 80, domestic: 20 },
      ],
    },
  },
};
