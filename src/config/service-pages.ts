import type { ServicePageDefinition, ServicePageKey } from '../types/page';
import { withBase } from '../utils/paths';

export const servicePages = {
  ntc: {
    route: 'ntc',
    seo: {
      ru: {
        title: 'Научно-технологический центр | HYPROTEC',
        description:
          'Лабораторные испытания буровых и тампонажных растворов по российским и международным стандартам.',
      },
      en: {
        title: 'Scientific and Technological Center | HYPROTEC',
        description:
          'Laboratory testing of drilling and cement slurries to Russian and international standards.',
      },
    },
    hero: {
      ru: {
        title: 'Научно-технологический центр',
        subtitle: 'Действующая аккредитация ФСА ГОСТ ISO/IEC 17025-2019',
        image: withBase('/images/services/ntc.jpg'),
        imageAlt: 'Испытательная лаборатория HYPROTEC',
      },
      en: {
        title: 'Scientific and Technological Center',
        subtitle: 'Accredited to ISO/IEC 17025:2019',
        image: withBase('/images/services/ntc.jpg'),
        imageAlt: 'HYPROTEC testing laboratory',
      },
    },
    navigation: {
      ru: [
        { label: 'Видео-тур', href: '#tour' },
        { label: 'Оснащение', href: '#outfit' },
        { label: 'Лаборатории', href: '#laboratories' },
        { label: 'Услуги', href: '#offering' },
        { label: 'Контакты', href: '#contacts' },
      ],
      en: [
        { label: 'Video tour', href: '#tour' },
        { label: 'Equipment', href: '#outfit' },
        { label: 'Laboratories', href: '#laboratories' },
        { label: 'Services', href: '#offering' },
        { label: 'Contacts', href: '#contacts' },
      ],
    },
  },
  supervising: {
    route: 'supervising',
    seo: {
      ru: {
        title: 'Супервайзинг и полевой аудит | HYPROTEC',
        description:
          'Независимый супервайзинг, полевой аудит подрядчиков и контроль качества строительства скважин.',
      },
      en: {
        title: 'Supervising and Field Audit | HYPROTEC',
        description:
          'Independent field supervision, contractor audits and well-construction quality control.',
      },
    },
    hero: {
      ru: {
        title: 'Супервайзинг',
        subtitle: 'и полевой аудит',
        image: withBase('/images/supervising/field-supervision.jpg'),
        imageAlt: 'Специалист HYPROTEC на буровой площадке',
        height: 'viewport',
        showRule: false,
      },
      en: {
        title: 'Supervising',
        subtitle: 'and field audit',
        image: withBase('/images/supervising/field-supervision.jpg'),
        imageAlt: 'HYPROTEC specialist at a drilling site',
        height: 'viewport',
        showRule: false,
      },
    },
    navigation: {
      ru: [
        { label: 'Супервайзинг', href: '#overview' },
        { label: 'Почему мы', href: '#benefits' },
        { label: 'Услуги', href: '#offering' },
        { label: 'Контакты', href: '#contacts' },
      ],
      en: [
        { label: 'Supervising', href: '#overview' },
        { label: 'Why us', href: '#benefits' },
        { label: 'Services', href: '#offering' },
        { label: 'Contacts', href: '#contacts' },
      ],
    },
  },
  consulting: {
    route: 'consulting',
    seo: {
      ru: {
        title: 'Технологический консалтинг | HYPROTEC',
        description:
          'Инженерный консалтинг по цементированию, промывке и технологическим жидкостям для строительства скважин.',
      },
      en: {
        title: 'Technical Consulting | HYPROTEC',
        description:
          'Engineering consulting for cementing, well circulation and drilling-fluid technologies.',
      },
    },
    hero: {
      ru: {
        title: 'Технологический консалтинг',
        image: withBase('/images/consulting/consulting-hero.jpg'),
        imageAlt: 'Инженерное рабочее место HYPROTEC',
        height: 'viewport',
        showRule: false,
      },
      en: {
        title: 'Technical consulting',
        image: withBase('/images/consulting/consulting-hero.jpg'),
        imageAlt: 'HYPROTEC engineering workstation',
        height: 'viewport',
        showRule: false,
      },
    },
    navigation: {
      ru: [
        { label: 'Цементирование', href: '#cementing' },
        { label: 'Примеры', href: '#examples' },
        { label: 'Контакты', href: '#contacts' },
      ],
      en: [
        { label: 'Cementing', href: '#cementing' },
        { label: 'Examples', href: '#examples' },
        { label: 'Contacts', href: '#contacts' },
      ],
    },
  },
  calibration: {
    route: 'calibration',
    seo: {
      ru: {
        title: 'Ремонт и техническое обслуживание | HYPROTEC',
        description:
          'Ремонт, аттестация, гарантийное и постгарантийное обслуживание лабораторного оборудования.',
      },
      en: {
        title: 'Calibration and Maintenance | HYPROTEC',
        description:
          'Repair, calibration, warranty and post-warranty maintenance of laboratory equipment.',
      },
    },
    hero: {
      ru: {
        title: 'Ремонт и техническое обслуживание',
        image: withBase('/images/calibration/calibration-service-hero.jpg'),
        imageAlt: 'Сервисный центр лабораторного оборудования HYPROTEC',
        height: 'viewport',
        showRule: false,
      },
      en: {
        title: 'Calibration and maintenance',
        image: withBase('/images/calibration/calibration-service-hero.jpg'),
        imageAlt: 'HYPROTEC laboratory equipment service center',
        height: 'viewport',
        showRule: false,
      },
    },
    navigation: {
      ru: [
        { label: 'О сервисе', href: '#overview' },
        { label: 'Сервисный центр', href: '#service-center' },
        { label: 'Контакты', href: '#contacts' },
      ],
      en: [
        { label: 'Overview', href: '#overview' },
        { label: 'Service center', href: '#service-center' },
        { label: 'Contacts', href: '#contacts' },
      ],
    },
  },
  education: {
    route: 'education',
    seo: {
      ru: {
        title: 'Центр профессионального обучения | HYPROTEC',
        description:
          'Профессиональные курсы по буровым растворам и цементированию скважин для специалистов отрасли.',
      },
      en: {
        title: 'Professional Training Center | HYPROTEC',
        description:
          'Professional drilling-fluid and well-cementing courses for oil and gas specialists.',
      },
    },
    hero: {
      ru: {
        title: 'Центр профессионального обучения',
        image: withBase('/images/education/training-gallery-06.jpg'),
        imageAlt: 'Профессиональное обучение специалистов нефтегазовой отрасли',
        height: 'viewport',
        showRule: false,
      },
      en: {
        title: 'Professional training center',
        image: withBase('/images/education/training-gallery-06.jpg'),
        imageAlt: 'Professional training for oil and gas specialists',
        height: 'viewport',
        showRule: false,
      },
    },
    navigation: {
      ru: [
        { label: 'Обучение', href: '#training' },
        { label: 'Курсы', href: '#courses' },
        { label: 'Лицензия', href: '#license' },
        { label: 'Галерея', href: '#gallery' },
        { label: 'Контакты', href: '#contacts' },
      ],
      en: [
        { label: 'Training', href: '#training' },
        { label: 'Courses', href: '#courses' },
        { label: 'License', href: '#license' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Contacts', href: '#contacts' },
      ],
    },
  },
  mudvisionrt: {
    route: 'mudvisionrt',
    seo: {
      ru: {
        title: 'MudVisionRT — мониторинг бурового раствора | HYPROTEC',
        description:
          'Автоматическая система непрерывного мониторинга параметров бурового раствора MudVisionRT.',
      },
      en: {
        title: 'MudVisionRT — drilling fluid monitoring | HYPROTEC',
        description:
          'MudVisionRT automated continuous monitoring system for drilling-fluid parameters.',
      },
    },
    hero: {
      ru: {
        title: 'Система мониторинга параметров бурового раствора',
        subtitle: 'MudVisionRT™',
        image: withBase('/images/monitoring/mudvisionrt-hero.png'),
        imageAlt: 'Система MudVisionRT на буровой площадке',
        tone: 'accent',
        height: 'viewport',
        showRule: false,
      },
      en: {
        title: 'Drilling fluid monitoring system',
        subtitle: 'MudVisionRT™',
        image: withBase('/images/monitoring/mudvisionrt-hero.png'),
        imageAlt: 'MudVisionRT system at a drilling site',
        tone: 'accent',
        height: 'viewport',
        showRule: false,
      },
    },
    navigation: {
      ru: [
        { label: 'Описание', href: '#overview' },
        { label: 'Возможности', href: '#capabilities' },
        { label: 'Преимущества', href: '#benefits' },
        { label: 'Результаты', href: '#results' },
        { label: 'Контакты', href: '#contacts' },
      ],
      en: [
        { label: 'Overview', href: '#overview' },
        { label: 'Capabilities', href: '#capabilities' },
        { label: 'Benefits', href: '#benefits' },
        { label: 'Results', href: '#results' },
        { label: 'Contacts', href: '#contacts' },
      ],
    },
  },
} as const satisfies Record<ServicePageKey, ServicePageDefinition>;

export const getServicePage = <Key extends ServicePageKey>(key: Key) => servicePages[key];
