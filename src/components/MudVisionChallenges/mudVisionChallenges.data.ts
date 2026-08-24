import type { Locale } from '../../i18n/types';

export type ChallengeIcon = 'control' | 'people' | 'data';

interface ChallengeItem {
  title: string;
  description: string;
  icon: ChallengeIcon;
}

interface MudVisionChallengesContent {
  title: string;
  items: ChallengeItem[];
}

export const mudVisionChallengesContent: Record<Locale, MudVisionChallengesContent> = {
  ru: {
    title: 'Технологические вызовы',
    items: [
      {
        title: 'Ограниченный контроль над параметрами буровых растворов',
        description: 'Измерения производятся в ручном режиме инженерами по буровым растворам, что является конфликтом интересов',
        icon: 'control',
      },
      {
        title: 'Дефицит квалифицированных кадров',
        description: 'На рынке труда по всем направлениям отмечается дефицит специалистов, который будет усиливаться и по прогнозам Минэкономразвития достигнет двух миллионов человек к 2030 году',
        icon: 'people',
      },
      {
        title: 'Плотность данных и смена парадигм',
        description: 'Плотность данных при ручных измерениях по замерам параметров буровых растворов с повышением скорости проходки не отвечает безопасной проводке скважин',
        icon: 'data',
      },
    ],
  },
  en: {
    title: 'Technology challenges',
    items: [
      {
        title: 'Limited control over drilling-fluid parameters',
        description: 'Measurements are performed manually by drilling-fluid engineers, which creates a conflict of interest.',
        icon: 'control',
      },
      {
        title: 'Shortage of qualified personnel',
        description: 'The labor market is experiencing a shortage of specialists across all areas. The deficit is expected to grow and, according to the Ministry of Economic Development, reach two million people by 2030.',
        icon: 'people',
      },
      {
        title: 'Data density and a paradigm shift',
        description: 'With drilling speed increasing, the data density provided by manual drilling-fluid measurements is no longer sufficient for safe well construction.',
        icon: 'data',
      },
    ],
  },
};
