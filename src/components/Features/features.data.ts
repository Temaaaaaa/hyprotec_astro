import type { Locale } from '../../i18n/types';
import type { FeaturesContent } from './features.types';

export const featuresContent: Record<Locale, FeaturesContent> = {
  ru: {
    title: 'Почему нас выбирают',
    items: [
      {
        icon: 'team',
        title: 'Профессиональный подход',
        text: 'Команда с многолетним опытом работы в крупнейших российских и иностранных компаниях нефтегазового сектора.',
      },
      {
        icon: 'technology',
        title: 'Современные технологии',
        text: 'Используем только передовое оборудование и технологии для повышения эффективности строительства скважин и контроля процессов.',
      },
      {
        icon: 'research',
        title: 'Собственные разработки',
        text: 'Разрабатываем уникальные технологии для мониторинга параметров технологических жидкостей.',
      },
    ],
  },
  en: {
    title: 'Why Choose Us',
    items: [
      {
        icon: 'team',
        title: 'Professional Expertise',
        text: 'A team with many years of experience in the largest Russian and international oil and gas companies.',
      },
      {
        icon: 'technology',
        title: 'Advanced Technologies',
        text: 'We use only state-of-the-art equipment and technologies to improve well construction efficiency and process control.',
      },
      {
        icon: 'research',
        title: 'In-House Solutions',
        text: 'We develop proprietary technologies for monitoring the parameters of process fluids.',
      },
    ],
  },
};
