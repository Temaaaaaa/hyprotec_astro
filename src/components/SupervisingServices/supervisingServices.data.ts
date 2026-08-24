import type { Locale } from '../../i18n/types';
import type { AccordionSectionItem } from '../AccordionSection/accordionSection.types';

interface SupervisingServicesContent {
  title: string;
  listLabel: string;
  items: readonly AccordionSectionItem[];
}

export const supervisingServicesContent: Record<Locale, SupervisingServicesContent> = {
  ru: {
    title: 'Услуги',
    listLabel: 'Услуги супервайзинга и полевого аудита',
    items: [
      {
        title: 'Выездные аудиты',
        description: 'Выездные аудиты по цементированию на объектах Заказчика согласно техническому заданию.',
      },
      {
        title: 'Контроль оснастки',
        description: 'Контроль оснастки при спуске обсадных колонн, хвостовиков, мостов и проведении ремонтно-изоляционных работ.',
      },
      {
        title: 'Контроль параметров бурового раствора',
        description: 'Контроль параметров бурового раствора и количества циклов промывки перед цементированием.',
      },
      {
        title: 'Мониторинг процессов цементирования',
        description: 'Мониторинг выполнения технологических регламентов в процессе цементирования.',
      },
      {
        title: 'Отбор проб',
        description: 'Отбор проб воды, сухой тампонажной смеси, цементного и бурового раствора, а также буферных жидкостей.',
      },
      {
        title: 'Проведение физико-химических исследований',
        description: 'Проведение физико-химических исследований проб сухой тампонажной смеси, цементного и бурового раствора, а также буферных жидкостей.',
      },
      {
        title: 'Входной контроль материалов',
        description: 'Входной контроль материалов для приготовления тампонажных и буровых растворов, а также буферных жидкостей.',
      },
      {
        title: 'Внеплановый аудит',
        description: 'Внеплановый аудит склада, лаборатории и цементного завода сервисных компаний.',
      },
      {
        title: 'Отчётная документация и рекомендации',
        description: 'Предоставление отчётной документации с планом мероприятий и рекомендациями по повышению качества работ.',
      },
    ],
  },
  en: {
    title: 'Services',
    listLabel: 'Supervision and field audit services',
    items: [
      {
        title: 'On-site audits',
        description: 'On-site cementing audits at the Customer’s facilities in accordance with the technical specification.',
      },
      {
        title: 'Equipment inspection',
        description: 'Inspection of equipment during the running of casing strings, liners and plugs, as well as remedial cementing operations.',
      },
      {
        title: 'Drilling fluid parameter control',
        description: 'Control of drilling fluid parameters and the number of circulation cycles before cementing.',
      },
      {
        title: 'Cementing process monitoring',
        description: 'Monitoring compliance with technological procedures throughout the cementing process.',
      },
      {
        title: 'Sample collection',
        description: 'Collection of water, dry cement blend, cement slurry, drilling fluid and spacer fluid samples.',
      },
      {
        title: 'Physical and chemical testing',
        description: 'Physical and chemical testing of dry cement blend, cement slurry, drilling fluid and spacer fluid samples.',
      },
      {
        title: 'Incoming material inspection',
        description: 'Incoming inspection of materials used to prepare cement slurries, drilling fluids and spacer fluids.',
      },
      {
        title: 'Unscheduled audit',
        description: 'Unscheduled audits of service-company warehouses, laboratories and cement plants.',
      },
      {
        title: 'Reporting and recommendations',
        description: 'Delivery of reports containing an action plan and recommendations for improving work quality.',
      },
    ],
  },
};
