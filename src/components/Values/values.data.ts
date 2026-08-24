import type { Locale } from '../../i18n/types';
import type { ValuesContent } from './values.types';

export const valuesContent: Record<Locale, ValuesContent> = {
  ru: {
    title: 'Ценности компании',
    carouselLabel: 'Ценности компании',
    previousLabel: 'Предыдущая ценность',
    nextLabel: 'Следующая ценность',
    navigationLabel: 'Навигация по ценностям',
    slideLabel: (index, total) => `${index} из ${total}`,
    goToSlideLabel: (index) => `Перейти к ценности ${index}`,
    items: [
      {
        title: 'Безопасность и здоровье',
        text: 'Компания обеспечивает безопасные условия труда и охрану здоровья, применяет международные практики HSE, проводит регулярные аудиты и обучение, предупреждает риски, чтобы каждый сотрудник работал уверенно и возвращался домой здоровым.',
        icon: 'safety',
      },
      {
        title: 'Технологии',
        text: 'Компания получает конкурентное преимущество за счёт непрерывного внедрения технологий: онлайн-мониторинг параметров, автоматизация процессов, аналитика данных и верифицированные методики, повышающие точность, скорость принятия решений и надёжность.',
        icon: 'technology',
      },
      {
        title: 'Результат',
        text: 'Мы ориентируемся на измеримый результат: решаем технологические задачи любой сложности, соблюдаем сроки и требования, подтверждаем качество документально и превращаем успех проектов в долгосрочное, взаимовыгодное партнёрство.',
        icon: 'results',
      },
      {
        title: 'Клиентоориентированность',
        text: 'Мы держим фокус на ожиданиях клиента: выстраиваем прозрачные процессы, ведём проактивную коммуникацию, берём персональную ответственность и предлагаем индивидуальные решения, укрепляя доверие и статус надёжного партнёра.',
        icon: 'customer',
      },
      {
        title: 'Команда',
        text: 'Сильная команда — наша основа: развиваем экспертизу, проводим обучение и наставничество, делимся практиками, поощряем инициативу и лидерство, чтобы расти быстрее рынка и удерживать высокий стандарт.',
        icon: 'team',
      },
    ],
  },
  en: {
    title: 'Company values',
    carouselLabel: 'Company values',
    previousLabel: 'Previous value',
    nextLabel: 'Next value',
    navigationLabel: 'Value navigation',
    slideLabel: (index, total) => `${index} of ${total}`,
    goToSlideLabel: (index) => `Go to value ${index}`,
    items: [
      {
        title: 'Safety and Health',
        text: 'We provide safe working conditions and protect employee health by applying international HSE practices, conducting regular audits and training, and preventing risks — so that everyone works with confidence and returns home safely.',
        icon: 'safety',
      },
      {
        title: 'Technology',
        text: 'The company gains its competitive advantage through continuous technology implementation: online parameter monitoring, process automation, data analytics, and verified methodologies that enhance accuracy, decision-making speed, and reliability.',
        icon: 'technology',
      },
      {
        title: 'Results',
        text: 'We focus on measurable outcomes — solving technological challenges of any complexity, meeting deadlines and requirements, providing documented quality assurance, and turning project success into long-term, mutually beneficial partnerships.',
        icon: 'results',
      },
      {
        title: 'Customer Focus',
        text: 'We stay focused on client expectations: building transparent processes, maintaining proactive communication, taking personal responsibility, and offering tailored solutions — strengthening trust and reinforcing our reputation as a reliable partner.',
        icon: 'customer',
      },
      {
        title: 'Team',
        text: 'A strong team is our foundation: we develop expertise, conduct training and mentorship, share best practices, and encourage initiative and leadership — to grow faster than the market and maintain a high professional standard.',
        icon: 'team',
      },
    ],
  },
};
