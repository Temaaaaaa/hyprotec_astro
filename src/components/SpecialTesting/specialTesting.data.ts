import type { Locale } from '../../i18n/types';

interface SpecialTestingItem {
  title: string;
  description: string;
}

interface SpecialTestingContent {
  title: string;
  items: readonly SpecialTestingItem[];
}

export const specialTestingContent: Record<Locale, SpecialTestingContent> = {
  ru: {
    title: 'Специальное тестирование тампонажных растворов',
    items: [
      {
        title: 'Арктические условия',
        description: 'Термоциклическая устойчивость, определение теплопроводности.',
      },
      {
        title: 'Эластичные цементные системы',
        description:
          'Определение модуля Юнга, коэффициента Пуассона, адгезионных свойств и стойкости к циклическим механическим нагрузкам.',
      },
      {
        title: 'Паронагнетательные и высокотемпературные скважины SAGD/HPHT',
        description: 'Термо- и термоциклическая стабильность.',
      },
      {
        title: 'Тестирование по стандартам заказчиков',
        description:
          'Chevron/Texaco Cementing Recommendations; ExxonMobil Cement Testing Requirement; Solids Suspension — On/Off Settling Test (AMOCO); Dynamic Settling Test (AMOCO).',
      },
    ],
  },
  en: {
    title: 'Special testing of cement slurries',
    items: [
      {
        title: 'Arctic conditions',
        description: 'Thermal-cycle resistance and thermal-conductivity testing.',
      },
      {
        title: 'Flexible cement systems',
        description:
          'Young’s modulus, Poisson’s ratio, adhesion properties and resistance to cyclic mechanical loading.',
      },
      {
        title: 'SAGD and HPHT wells',
        description: 'Thermal and thermal-cycle stability assessment.',
      },
      {
        title: 'Testing to customer standards',
        description:
          'Chevron/Texaco Cementing Recommendations; ExxonMobil Cement Testing Requirement; Solids Suspension — On/Off Settling Test (AMOCO); Dynamic Settling Test (AMOCO).',
      },
    ],
  },
};
