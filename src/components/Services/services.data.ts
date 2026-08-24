import type { Locale } from '../../i18n/types';
import type { ServicesContent } from './services.types';
import { getRoutePath } from '../../config/routes';
import { withBase } from '../../utils/paths';

export const servicesContent: Record<Locale, ServicesContent> = {
  ru: {
    title: 'Услуги',
    linkLabel: 'Подробнее',
    listLabel: 'Услуги компании HYPROTEC',
    items: [
      {
        title: 'Научно-технологический центр',
        image: withBase('/images/services/ntc.jpg'),
        href: getRoutePath('ntc', 'ru'),
      },
      {
        title: 'Супервайзинг и полевой аудит',
        image: withBase('/images/services/supervising.jpg'),
        href: getRoutePath('supervising', 'ru'),
      },
      {
        title: 'Технологический консалтинг',
        image: withBase('/images/services/consulting.jpg'),
        href: getRoutePath('consulting', 'ru'),
      },
      {
        title: 'Ремонт и ТО',
        image: withBase('/images/services/maintenance.jpg'),
        href: getRoutePath('calibration', 'ru'),
      },
      {
        title: 'Система мониторинга параметров бурового раствора',
        image: withBase('/images/services/monitoring.jpg'),
        href: getRoutePath('mudvisionrt', 'ru'),
      },
      {
        title: 'Центр профессионального обучения',
        image: withBase('/images/services/education.jpg'),
        href: getRoutePath('education', 'ru'),
      },
    ],
  },
  en: {
    title: 'Services',
    linkLabel: 'Learn more',
    listLabel: 'HYPROTEC services',
    items: [
      {
        title: 'Scientific and Technological Center',
        image: withBase('/images/services/ntc.jpg'),
        href: getRoutePath('ntc', 'en'),
      },
      {
        title: 'Supervising and Field Audit',
        image: withBase('/images/services/supervising.jpg'),
        href: getRoutePath('supervising', 'en'),
      },
      {
        title: 'Technical Consulting',
        image: withBase('/images/services/consulting.jpg'),
        href: getRoutePath('consulting', 'en'),
      },
      {
        title: 'Calibration and Maintenance',
        image: withBase('/images/services/maintenance.jpg'),
        href: getRoutePath('calibration', 'en'),
      },
      {
        title: 'Drilling Fluid Monitoring System',
        image: withBase('/images/services/monitoring.jpg'),
        href: getRoutePath('mudvisionrt', 'en'),
      },
      {
        title: 'Professional Training Center',
        image: withBase('/images/services/education.jpg'),
        href: getRoutePath('education', 'en'),
      },
    ],
  },
};
