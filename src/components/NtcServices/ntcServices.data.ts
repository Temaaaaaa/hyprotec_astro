import type { Locale } from '../../i18n/types';

interface NtcServiceItem {
  title: string;
  description: string;
}

interface NtcServicesContent {
  title: string;
  listLabel: string;
  items: readonly NtcServiceItem[];
}

export const ntcServicesContent: Record<Locale, NtcServicesContent> = {
  ru: {
    title: 'Услуги',
    listLabel: 'Услуги научно-технологического центра',
    items: [
      {
        title: 'Разработка и внедрение',
        description:
          'Разработка и помощь при внедрении инновационных технических и технологических решений, направленных на оптимизацию и повышение эффективности технологий строительства скважин в условиях зрелых месторождений, а также в регионах со сложными горно-геологическими и природно-климатическими условиями (ММП, АВПД, АНПД, ТРИЗ, SAGD, ВДВТ и др.).',
      },
      {
        title: 'Оптимизация бурения',
        description:
          'Оптимизация состава технологических жидкостей и выработка подходов для предупреждения осложнений при бурении, заканчивании и освоении скважин.',
      },
      {
        title: 'Подбор химических реагентов',
        description:
          'Оптимизация и подбор химических реагентов для улучшения качества готовых тампонажных и буровых растворов.',
      },
      {
        title: 'Разработка растворов и жидкостей',
        description:
          'Разработка рецептур буровых, тампонажных растворов и жидкостей глушения под конкретные горно-геологические условия.',
      },
      {
        title: 'Разработка и тестирование рецептур',
        description: 'Разработка и тестирование рецептур буферных жидкостей.',
      },
      {
        title: 'Входной контроль качества',
        description:
          'Входной контроль качества цемента, тампонажных смесей, буровых растворов и буферных жидкостей.',
      },
      {
        title: 'Входной контроль материалов',
        description:
          'Входной контроль материалов для приготовления тампонажных и буровых растворов, буферных жидкостей.',
      },
      {
        title: 'Повышение квалификации лаборантов и инженеров',
        description:
          'Обучение лаборантов и инженеров по работе с тампонажными и буровыми растворами.',
      },
    ],
  },
  en: {
    title: 'Services',
    listLabel: 'Research and technology centre services',
    items: [
      {
        title: 'Development and implementation',
        description:
          'Development and implementation support for innovative technical and technological solutions that improve well-construction efficiency at mature fields and in regions with complex geological and climatic conditions, including permafrost, abnormal pressures, tight reserves, SAGD and HPHT environments.',
      },
      {
        title: 'Drilling optimisation',
        description:
          'Optimisation of process-fluid formulations and development of methods to prevent complications during drilling, completion and well commissioning.',
      },
      {
        title: 'Chemical reagent selection',
        description:
          'Selection and optimisation of chemical reagents to improve the quality of finished cement and drilling fluids.',
      },
      {
        title: 'Fluid formulation development',
        description:
          'Development of drilling fluids, cement slurries and well-killing fluids for specific geological conditions.',
      },
      {
        title: 'Formulation development and testing',
        description: 'Development and testing of spacer-fluid formulations.',
      },
      {
        title: 'Incoming quality control',
        description:
          'Incoming quality control of cement, cement blends, drilling fluids and spacer fluids.',
      },
      {
        title: 'Incoming material control',
        description:
          'Incoming control of materials used to prepare cement slurries, drilling fluids and spacer fluids.',
      },
      {
        title: 'Professional training for laboratory staff and engineers',
        description:
          'Training for laboratory staff and engineers working with cement slurries and drilling fluids.',
      },
    ],
  },
};
