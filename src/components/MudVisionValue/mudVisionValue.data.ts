import type { Locale } from '../../i18n/types';

interface MudVisionValueContent {
  title: string;
  subtitle: string;
  items: string[];
}

export const mudVisionValueContent: Record<Locale, MudVisionValueContent> = {
  ru: {
    title: 'Ценностное предложение',
    subtitle: 'по применению системы мониторинга параметров буровых растворов уже сейчас',
    items: [
      'Непредвзятость измерений и объективные данные для аргументированных переговоров: замеры выполняет система автоматически без участия человека',
      'Экономия бюджета заказчика и подрядчиков за счёт объективных аргументов при разборе причин НПВ.',
      'Снижение информационного разрыва между буровой и офисом.',
      'Усиление контроля за скважинными условиями и многофакторный анализ: онлайн-моделирование по ЭЦП, эффективность очистки, весовые модели и график трения, условия по свабрированию и поршневанию.',
      'Соответствие стратегическим планам по автоматизации и цифровизации процесса бурения.',
    ],
  },
  en: {
    title: 'Value proposition',
    subtitle: 'from implementing drilling-fluid monitoring today',
    items: [
      'Unbiased measurements and objective data for well-founded negotiations: measurements are performed automatically without human involvement.',
      'Budget savings for customers and contractors through objective evidence when investigating the causes of NPT.',
      'A smaller information gap between the drilling site and the office.',
      'Greater control over downhole conditions and multifactor analysis: online ECD modeling, solids-control efficiency, weight models and friction plots, swabbing and surging conditions.',
      'Alignment with strategic drilling-process automation and digitalization plans.',
    ],
  },
};
