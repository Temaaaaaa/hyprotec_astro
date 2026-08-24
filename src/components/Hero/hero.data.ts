import type { Locale } from '../../i18n/types';
import type { HeroContent } from './hero.types';

export const heroContent: Record<Locale, HeroContent> = {
  ru: {
    phrases: [
      'нефтесервисная компания',
      'супервайзинг и полевой аудит',
      'технологический консалтинг',
      'ремонт и техническое обслуживание',
      'центр профессионального обучения',
      'система мониторинга параметров бурового раствора',
    ],
    servicesLabel: 'Наши услуги',
  },
  en: {
    phrases: [
      'oilfield service company',
      'supervising and field audit',
      'technical consulting',
      'calibration and maintenance',
      'professional training center',
      'drilling fluid monitoring system',
    ],
    servicesLabel: 'Our Services',
  },
};
