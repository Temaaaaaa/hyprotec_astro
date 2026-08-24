import type { Locale } from '../../i18n/types';
import type { CardCarouselItem, CardCarouselLabels } from '../CardCarousel/cardCarousel.types';

interface SupervisingBenefitsContent {
  title: string;
  items: readonly CardCarouselItem[];
  labels: CardCarouselLabels;
}

export const supervisingBenefitsContent: Record<Locale, SupervisingBenefitsContent> = {
  ru: {
    title: 'Почему мы?',
    labels: {
      carousel: 'Преимущества супервайзинга HYPROTEC',
      previous: 'Предыдущее преимущество',
      next: 'Следующее преимущество',
      slide: (index, total) => `${index} из ${total}`,
    },
    items: [
      {
        title: 'Объективная оценка работ подрядчиков',
        text: 'Вы получаете полную и объективную оценку качества работ подрядчиков.',
        icon: 'assessment',
      },
      {
        title: 'Оперативность рекомендаций',
        text: 'Вы всегда оперативно будете получать эффективные рекомендации по улучшению технологии цементирования.',
        icon: 'recommendations',
      },
      {
        title: 'Сроки и безопасность',
        text: 'Мы сокращаем непроизводительное время и предотвращаем аварийность.',
        icon: 'schedule',
      },
      {
        title: 'Качество крепления скважин',
        text: 'Мы повышаем качество крепления скважин.',
        icon: 'well',
      },
      {
        title: 'Компенсирование затрат',
        text: 'Вы сможете компенсировать затраты, связанные с отклонением от плана работ ввиду низкого качества услуг по цементированию скважин.',
        icon: 'costs',
      },
    ],
  },
  en: {
    title: 'Why us?',
    labels: {
      carousel: 'Benefits of HYPROTEC supervision',
      previous: 'Previous benefit',
      next: 'Next benefit',
      slide: (index, total) => `${index} of ${total}`,
    },
    items: [
      {
        title: 'Objective contractor assessment',
        text: 'You receive a complete and impartial assessment of contractor performance and work quality.',
        icon: 'assessment',
      },
      {
        title: 'Timely recommendations',
        text: 'You promptly receive effective recommendations for improving cementing technology.',
        icon: 'recommendations',
      },
      {
        title: 'Schedule and safety',
        text: 'We reduce non-productive time and help prevent incidents.',
        icon: 'schedule',
      },
      {
        title: 'Well integrity quality',
        text: 'We improve the quality of well cementing and integrity.',
        icon: 'well',
      },
      {
        title: 'Cost recovery',
        text: 'You can recover costs arising from deviations from the work plan caused by poor-quality well cementing services.',
        icon: 'costs',
      },
    ],
  },
};
