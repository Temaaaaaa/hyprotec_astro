import type { Locale } from '../../i18n/types';

interface MudVisionBenefitsContent {
  title: string;
  benefits: string[];
  statementLead: string;
  statementText: string;
}

export const mudVisionBenefitsContent: Record<Locale, MudVisionBenefitsContent> = {
  ru: {
    title: 'Особенности и преимущества MudVisionRT®',
    benefits: [
      'Подходит для РУО, РВО и растворов на синтетической основе',
      'Модульный компактный дизайн, быстрый монтаж и запуск',
      'Автономная работа до 3-х месяцев на буровой',
      'Передача данных в сторонние системы мониторинга и в офис',
      'Встроенная промывка после каждого испытания',
      'Все элементы имеют взрывозащищённое исполнение',
      'Простота обслуживания и ремонта',
      'Замер СНС 10 секунд и 10 минут',
      'Сопоставимые результаты с ротационными вискозиметрами',
      'Уровень локализации свыше 95%',
    ],
    statementLead: 'Единственная в России',
    statementText: 'автоматическая система с ротационным вискозиметром',
  },
  en: {
    title: 'MudVisionRT® features and benefits',
    benefits: [
      'Suitable for oil-based, water-based and synthetic-based fluids',
      'Compact modular design, fast installation and commissioning',
      'Autonomous operation at a drilling site for up to three months',
      'Data transmission to third-party monitoring systems and the office',
      'Integrated flushing after every test',
      'All components are designed for operation in explosive atmospheres',
      'Easy maintenance and repair',
      'Gel-strength measurement at 10 seconds and 10 minutes',
      'Results comparable to rotational viscometers',
      'Localization level above 95%',
    ],
    statementLead: 'The only system in Russia',
    statementText: 'automated monitoring system with a rotational viscometer',
  },
};
