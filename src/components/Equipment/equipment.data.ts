import type { Locale } from '../../i18n/types';
import type { EquipmentContent } from './equipment.types';

export const equipmentContent: Record<Locale, EquipmentContent> = {
  ru: {
    title: 'Лабораторное оборудование',
    eyebrow: 'Поставки и оснащение лабораторий',
    paragraphs: [
      'ООО «Хайпротек» регулярно поставляет американское, российское и китайское лабораторное оборудование и запасные части к нему для сторонних компаний, а также для собственных нужд.',
      'В научно-технологическом центре нашей организации в Новом Уренгое располагается большая стационарная испытательная лаборатория, в которой ежедневно, начиная с 2020 года, производятся тестирования буровых, тампонажных растворов и жидкостей гидравлического разрыва пласта.',
      'В ходе масштабирования собственного научно-технологического центра «Хайпротек» возникла необходимость в поиске надёжных производителей профессионального лабораторного оборудования.',
    ],
    imageAlt: 'Стенд HYPROTEC и GreaTest с профессиональным лабораторным оборудованием на отраслевой выставке',
    imageBadge: 'Ежедневные испытания с 2020 года',
    challengesTitle: 'Что учитываем при подборе оборудования',
    challengesLabel: 'Ключевые условия подбора лабораторного оборудования',
    challenges: [
      'Изменения в конъюнктуре рынка и доступности западного оборудования',
      'Поиск решений как на местном рынке, так и в дружественных странах',
      'Оценка надёжности и доступности оборудования',
    ],
  },
  en: {
    title: 'Laboratory Equipment',
    eyebrow: 'Laboratory supply and outfitting',
    paragraphs: [
      'HYPROTEC LLC regularly supplies American, Russian, and Chinese laboratory equipment and spare parts both for third-party companies and for its own operations.',
      'Our Scientific and Technological Center in Novy Urengoy hosts a large stationary testing laboratory, where—since 2020—daily testing of drilling, cementing, and hydraulic fracturing fluids has been performed.',
      'As the company scaled its own Scientific and Technological Center, HYPROTEC faced the need to find reliable manufacturers of professional laboratory equipment.',
    ],
    imageAlt: 'HYPROTEC and GreaTest professional laboratory equipment at an industry exhibition',
    imageBadge: 'Daily testing since 2020',
    challengesTitle: 'What we consider when selecting equipment',
    challengesLabel: 'Key considerations when selecting laboratory equipment',
    challenges: [
      'Changes in market conditions and the availability of Western equipment',
      'Searching for solutions both in the domestic market and in partner countries',
      'Assessing the reliability and accessibility of the supplied equipment',
    ],
  },
};
