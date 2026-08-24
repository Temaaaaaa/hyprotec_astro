import type { Locale } from '../../i18n/types';

interface EducationCourseContent {
  title: string;
  contentsTitle: string;
  topics: string[];
  note: string;
  imageAlt: string;
}

export const educationCourseContent: Record<Locale, EducationCourseContent> = {
  ru: {
    title: 'Курс по буровым растворам',
    contentsTitle: 'Содержание',
    topics: [
      'Буровые промывочные жидкости (классификация, функции, компоненты ПВО: полимеры, утяжелители и пр.).',
      'Краткие основы химии. Химия глин. Механизмы ингибирования/гидратации глинистых минералов.',
      'Инженерные расчёты (матбаланс, утяжеление, разбавление, расчёты при приготовлении растворов).',
      'Примеси в буровых растворах на водной основе.',
      'Растворы первичного вскрытия.',
      'Фильтрация в растворах (процесс, принципы и материалы для контроля фильтрации).',
      'Реология и гидродинамика буровых растворов (режимы течения, реологические модели, гидравлические потери, ЭЦП).',
      'Очистка ствола скважины от выбуренной породы.',
      'Анализ состава твёрдой фазы.',
      'Осложнения при бурении (поглощение раствора, прихват колонны, дестабилизация ствола и др.).',
      'Инженерные расчёты при ликвидации осложнений.',
      'Оборудование приготовления и очистки растворов (классификация частиц, сит, вибросит, песко-/ило-отделители, центрифуги; оценка эффективности системы очистки).',
    ],
    note: 'Наполнение курса меняется по запросу кураторов со стороны компаний-Заказчиков.',
    imageAlt: 'Лабораторное оборудование для исследования буровых растворов',
  },
  en: {
    title: 'Drilling fluids course',
    contentsTitle: 'Course content',
    topics: [
      'Drilling fluids: classification, functions and water-based fluid components, including polymers and weighting materials.',
      'Fundamentals of chemistry. Clay chemistry. Inhibition and hydration mechanisms of clay minerals.',
      'Engineering calculations: material balance, weighting, dilution and calculations for fluid preparation.',
      'Contaminants in water-based drilling fluids.',
      'Reservoir drilling fluids.',
      'Fluid filtration: the process, principles and filtration-control materials.',
      'Drilling-fluid rheology and hydrodynamics: flow regimes, rheological models, hydraulic losses and ECD.',
      'Wellbore cleaning from drilled cuttings.',
      'Solids-content analysis.',
      'Drilling complications: lost circulation, stuck pipe, wellbore instability and others.',
      'Engineering calculations for mitigating drilling complications.',
      'Fluid preparation and solids-control equipment: classification of particles, screens, shale shakers, desanders, desilters and centrifuges; solids-control efficiency assessment.',
    ],
    note: 'The course content can be adjusted at the request of the customer company’s coordinators.',
    imageAlt: 'Laboratory equipment used for drilling-fluid testing',
  },
};
