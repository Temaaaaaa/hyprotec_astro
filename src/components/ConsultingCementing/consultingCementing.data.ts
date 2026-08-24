import type { Locale } from '../../i18n/types';

interface ConsultingCementingContent {
  title: string;
  imageAlt: string;
  items: readonly string[];
}

export const consultingCementingContent: Record<Locale, ConsultingCementingContent> = {
  ru: {
    title: 'Цементирование скважин',
    imageAlt: 'Моделирование эффективности вытеснения бурового раствора при цементировании скважины',
    items: [
      'Цементирование в условиях ММП — расплетение и обратное промерзание',
      'Цементирование хвостовиков с МГРП с использованием эластичных тампонажных систем',
      'Цементирование в несовместимых геологических условиях',
      'Крепление скважин с большим отходом от вертикали',
      'Крепление скважин в условиях АВПД — седиментационная устойчивость',
      'Предотвращение миграции газа и образования перетоков',
      'Цементирование в условиях поглощений — пеноцементные системы',
      'Самовосстанавливающиеся тампонажные системы',
      'Цементирование в условиях высокого содержания CO₂ и H₂S',
      'Крепление в условиях соляной тектоники',
      'Цементирование паронагнетательных скважин, в том числе SAGD',
      'Негерметичность МКП и подбор решений для РИР',
      'Цементирование в условиях ВДВТ — высокое давление и высокая температура',
    ],
  },
  en: {
    title: 'Well cementing',
    imageAlt: 'Simulation of drilling-fluid displacement efficiency during well cementing',
    items: [
      'Cementing in permafrost conditions — thawing and refreezing',
      'Cementing of multistage-fracturing liners using elastic cement systems',
      'Cementing in incompatible geological conditions',
      'Casing of highly deviated wells',
      'Well casing under abnormal formation pressure — sedimentation stability',
      'Prevention of gas migration and crossflow',
      'Cementing in lost-circulation conditions — foamed cement systems',
      'Self-healing cement systems',
      'Cementing in high-CO₂ and high-H₂S environments',
      'Well casing in salt-tectonic environments',
      'Cementing of steam-injection wells, including SAGD wells',
      'Sustained casing pressure and selection of remedial cementing solutions',
      'Cementing under HPHT conditions — high pressure and high temperature',
    ],
  },
};
