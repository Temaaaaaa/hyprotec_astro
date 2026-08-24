import type { Locale } from '../../i18n/types';

interface SupervisingOverviewContent {
  title: string;
  imageAlt: string;
  paragraphs: readonly string[];
}

export const supervisingOverviewContent: Record<Locale, SupervisingOverviewContent> = {
  ru: {
    title: 'Супервайзинг',
    imageAlt: 'Специалист HYPROTEC контролирует работы на буровой площадке',
    paragraphs: [
      'Наша служба супервайзинга осуществляет контроль проведения работ на объекте Заказчика, включая все этапы бурения, цементирования и заканчивания, представляя прямые интересы Заказчика.',
      'Обеспечиваем соблюдение технологий и регламентов, оперативно корректируем рецептуры и параметры, ведём сменные и итоговые отчёты, координируем подрядчиков и соблюдение HSE-требований.',
    ],
  },
  en: {
    title: 'Supervising',
    imageAlt: 'HYPROTEC specialist supervising work at a drilling site',
    paragraphs: [
      'Our supervision team controls operations at the Customer’s site throughout drilling, cementing and well-completion activities, directly representing the Customer’s interests.',
      'We ensure compliance with technologies and regulations, promptly adjust formulations and parameters, prepare shift and final reports, coordinate contractors and monitor compliance with HSE requirements.',
    ],
  },
};
