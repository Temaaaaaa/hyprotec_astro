import type { Locale } from '../../i18n/types';
import type { AboutContent } from './about.types';

export const aboutContent: Record<Locale, AboutContent> = {
  ru: {
    title: 'О компании',
    items: [
      {
        type: 'text',
        text: 'ООО «Хайпротек» не является поставщиком услуг по цементированию и приготовлению буровых растворов, не поставляет химические добавки. Корневой бизнес компании – независимая экспертиза по направлению буровых и тампонажных растворов, жидкостей гидравлического разрыва пласта.',
      },
      {
        type: 'text',
        text: 'Научно-технологический центр (НТЦ) специализируется на современных технологиях цементирования и промывки скважин, выборе оптимального состава рецептур тампонажных и буровых растворов, адресном подборе технологий цементирования скважин, разработке гидравлических параметров режима промывки и цементирования скважин, подборе жидкостей заканчивания, глушения и ремонта.',
      },
      {
        type: 'text',
        text: 'В составе НТЦ команда высококвалифицированных сотрудников с опытом работы в международных нефтесервисных компаниях от 12 до 25 лет и высоким уровнем профессиональной экспертизы в области цементирования скважин, инженерного сервиса буровых растворов и жидкостей заканчивания. Технический потенциал специалистов позволяет эффективно решать технические вопросы, связанные с промывкой и креплением скважин на месторождениях со сложными геологическими условиями и высокой технологической сложностью скважины.',
      },
      {
        type: 'text',
        title: 'Центр Инноваций',
        text: 'Оказание сервисных услуг с применением автоматической системы онлайн-мониторинга параметров бурового раствора, размещаемой на буровой установке.',
      },
      {
        type: 'patent',
        alt: 'Патент HYPROTEC на изобретение № 2852367',
        caption: 'Патент на изобретение № 2852367',
      },
      {
        type: 'text',
        title: 'Научно-Технологический Центр',
        text: 'Независимые лабораторные испытания цементных и буровых растворов, а также жидкостей для гидроразрыва пласта (аккредитация ФСА ГОСТ ISO/IEC 17025-2019). Супервайзинг и аудит подрядчиков, процессов и лабораторий по буровым растворам и цементированию скважин. Экспертные заключения и подбор рецептур технических жидкостей.',
      },
      {
        type: 'text',
        title: 'Центр Профессионального Образования',
        text: 'Тренинги и обучение по буровым и цементным растворам для специалистов отрасли.',
      },
      {
        type: 'text',
        title: 'Торговый Дом',
        text: 'Поставка лабораторного оборудования с гарантийным и пост-гарантийным сервисом в России и за рубежом.',
      },
      {
        type: 'text',
        title: 'Сервисный Центр',
        text: 'Пуско-наладочные работы, ремонт, техническое обслуживание и калибровка лабораторного оборудования.',
      },
    ],
  },
  en: {
    title: 'About the Company',
    items: [
      {
        type: 'text',
        text: 'LLC "HYPROTEC" is not a provider of cementing or drilling fluid services and does not supply chemical additives. The company’s core business is independent expertise in drilling and cementing fluids, as well as hydraulic fracturing fluids.',
      },
      {
        type: 'text',
        text: 'The Scientific and Technological Center (STC) specializes in modern technologies for well cementing and circulation, optimizing the composition of cementing and drilling fluid formulations, selecting targeted cementing technologies, developing hydraulic parameters for well circulation and cementing modes, and selecting completion, kill, and workover fluids.',
      },
      {
        type: 'text',
        text: 'The STC team consists of highly qualified professionals with 12 to 25 years of experience in international oilfield service companies and a high level of expertise in well cementing, drilling fluid engineering, and completion fluids. The technical capabilities of the specialists allow them to effectively solve challenges related to well circulation and casing operations in fields with complex geological structures and high technological complexity.',
      },
      {
        type: 'text',
        title: 'Innovation Center',
        text: 'Provision of field services using an automated online drilling fluid monitoring system installed directly on the rig.',
      },
      {
        type: 'patent',
        alt: 'HYPROTEC invention patent No. 2852367',
        caption: 'Invention patent No. 2852367',
      },
      {
        type: 'text',
        title: 'Scientific and Technological Center',
        text: 'Independent laboratory testing of cement and drilling fluids as well as fracturing fluids (accredited by the Federal Accreditation Service — GOST ISO/IEC 17025-2019). Supervising and auditing of contractors, processes, and laboratories related to drilling fluids and well cementing. Expert evaluations and formulation design of technical fluids.',
      },
      {
        type: 'text',
        title: 'Professional Training Center',
        text: 'Training courses and workshops on drilling and cementing fluids for industry professionals.',
      },
      {
        type: 'text',
        title: 'Trading House',
        text: 'Supply of laboratory equipment with full warranty and post-warranty service across Russia and abroad.',
      },
      {
        type: 'text',
        title: 'Service Center',
        text: 'Commissioning, repair, maintenance, and calibration of laboratory equipment.',
      },
    ],
  },
};
