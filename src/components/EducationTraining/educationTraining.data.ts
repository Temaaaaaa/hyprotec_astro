import type { Locale } from '../../i18n/types';

interface EducationTrainingContent {
  title: string;
  paragraphs: string[];
  lead: string;
  outcomes: string[];
  imageAlt: string;
}

export const educationTrainingContent: Record<Locale, EducationTrainingContent> = {
  ru: {
    title: 'Обучение персонала',
    paragraphs: [
      'Современные вызовы сосредоточены не только вокруг достижения технических и инженерных задач, но также связаны с подготовкой новых кадров и поддержания квалификации опытных инженеров на должном уровне. Инструкторы "Хайпротек" открыто и доступно делятся своим опытом и рассказывают о лучших мировых практиках. Эксперты нашей компании прошли обучение в признанных международных школах (HAL, BH и SLB) и получили навыки как рубежом так и в лидирующих российских компаниях.',
      'Наши тренеры проводили курсы по цементированию и буровым растворам в США, Малайзии, Великобритании и России.',
    ],
    lead: 'На базе НТЦ в Новом Уренгое и на локациях Заказчиков "Хайпротек" производит:',
    outcomes: [
      'Оценку текущих знаний и компетенции сотрудников сторонних организаций',
      'Подготовку лаборантов с базового уровня до продвинутого',
      'Проведение промежуточных и итоговых тестирований',
      'Подтверждение полученных знаний.',
    ],
    imageAlt: 'Участники курса HYPROTEC в учебной аудитории',
  },
  en: {
    title: 'Personnel training',
    paragraphs: [
      'Modern challenges are focused not only on solving technical and engineering tasks, but also on training new specialists and maintaining the qualifications of experienced engineers at the appropriate level. HYPROTEC instructors share their experience openly and clearly and explain international best practices. Our experts have trained at recognized international schools (HAL, BH and SLB) and gained experience both abroad and at leading Russian companies.',
      'Our trainers have delivered well-cementing and drilling-fluid courses in the USA, Malaysia, the United Kingdom and Russia.',
    ],
    lead: 'At the NTC in Novy Urengoy and at customer locations, HYPROTEC provides:',
    outcomes: [
      'Assessment of the current knowledge and competencies of third-party personnel',
      'Training laboratory specialists from foundation to advanced level',
      'Intermediate and final testing',
      'Confirmation of acquired knowledge.',
    ],
    imageAlt: 'HYPROTEC course participants in a training room',
  },
};
