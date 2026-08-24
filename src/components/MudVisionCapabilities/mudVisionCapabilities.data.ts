import type { Locale } from '../../i18n/types';

interface MudVisionCapabilitiesContent {
  title: string;
  descriptionTitle: string;
  paragraphs: string[];
  analysisTitle: string;
  analysisTime: string;
  parameters: string[];
  automatic: string;
  imageAlt: string;
}

export const mudVisionCapabilitiesContent: Record<Locale, MudVisionCapabilitiesContent> = {
  ru: {
    title: 'Описание возможностей системы мониторинга',
    descriptionTitle: 'Описание функционала',
    paragraphs: [
      'MudVisionRT — полностью автоматическая система, которая непрерывно контролирует широкий диапазон параметров от базовых, в т.ч. реологию, температуру, плотность, электростабильность, водородный показатель, до продвинутых, таких как фильтрационные свойства раствора и проведение ретортного анализа.',
      'Система помогает предотвращать нестабильность ствола, малое дифференциальное давление, скопление шлама и другие риски, сокращая НПВ. Архитектура «установил и забыл» исключает конфликт интересов при ручных измерениях.',
    ],
    analysisTitle: 'Автоматический анализ',
    analysisTime: 'каждые 10–18 минут',
    parameters: [
      'Температура 0—100 °C',
      'Реология: 600/300, 200/100, 6, 3 об/мин',
      'СНС: 10 сек. и 10 мин.',
      'Модели: n, K, PV, AV, YP, τy',
      'Плотность 0,9—2,8 г/см³',
      'pH 1—14',
      'Электростабильность до 2047 В',
      'Подогрев до требуемой температуры',
    ],
    automatic: 'Все измерения производятся автоматически',
    imageAlt: 'Автоматическая система мониторинга параметров бурового раствора MudVisionRT на объекте',
  },
  en: {
    title: 'Monitoring system capabilities',
    descriptionTitle: 'System functionality',
    paragraphs: [
      'MudVisionRT is a fully automated system that continuously monitors a broad range of parameters, from basic measurements including rheology, temperature, density, electrical stability and pH to advanced properties such as fluid filtration and retort analysis.',
      'The system helps prevent wellbore instability, low differential pressure, cuttings accumulation and other risks, reducing NPT. Its install-and-forget architecture eliminates the conflict of interest associated with manual measurements.',
    ],
    analysisTitle: 'Automated analysis',
    analysisTime: 'every 10–18 minutes',
    parameters: [
      'Temperature 0—100 °C',
      'Rheology: 600/300, 200/100, 6 and 3 rpm',
      'Gel strength: 10 sec. and 10 min.',
      'Models: n, K, PV, AV, YP, τy',
      'Density 0.9—2.8 g/cm³',
      'pH 1—14',
      'Electrical stability up to 2047 V',
      'Heating to the required temperature',
    ],
    automatic: 'All measurements are performed automatically',
    imageAlt: 'MudVisionRT automated drilling-fluid monitoring system at a field site',
  },
};
