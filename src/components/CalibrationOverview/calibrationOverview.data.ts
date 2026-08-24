import type { Locale } from '../../i18n/types';

interface CalibrationOverviewContent {
  title: string;
  imageAlt: string;
  intro: string;
  facts: readonly string[];
}

export const calibrationOverviewContent: Record<Locale, CalibrationOverviewContent> = {
  ru: {
    title: 'Ремонт и техническое обслуживание лабораторного оборудования',
    imageAlt: 'Лабораторное оборудование в научно-технологическом центре HYPROTEC',
    intro:
      'Это важнейшая часть жизненного цикла испытательной лаборатории. Каждое средство измерения, испытательное и вспомогательное оборудование требуют своевременного ухода и проверки. Наши специалисты помогают поддерживать оборудование в состоянии, отвечающем отраслевым требованиям и стандартам.',
    facts: [
      'По результатам калибровки выдаётся сертификат, по итогам технического обслуживания — отчёт по диагностике и ремонту.',
      'Проводим регулярное техническое обслуживание и ремонт приборов OFITE, FANN, GRACE, CHANDLER, ATRISAU (GREATEST) и других производителей.',
      'Нам доверяют Schlumberger, РН-ГРП, Сильдюкар Геологоразведка, Интегра и многие другие заказчики.',
    ],
  },
  en: {
    title: 'Laboratory equipment repair and maintenance',
    imageAlt: 'Laboratory equipment at the HYPROTEC scientific and technological centre',
    intro:
      'This is an essential part of a testing laboratory’s lifecycle. Every measuring instrument, test unit and piece of auxiliary equipment requires timely maintenance and inspection. Our specialists help keep equipment compliant with industry requirements and standards.',
    facts: [
      'A calibration certificate is issued after calibration, while maintenance work is documented in a diagnostics and repair report.',
      'We provide scheduled maintenance and repair for OFITE, FANN, GRACE, CHANDLER, ATRISAU (GREATEST) and other manufacturers’ equipment.',
      'Our customers include Schlumberger, RN-GRP, Sildyukar Geological Exploration, Integra and many other companies.',
    ],
  },
};
