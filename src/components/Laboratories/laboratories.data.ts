import type { Locale } from '../../i18n/types';

export interface LaboratoryCard {
  title: string;
  note?: string;
  image: string;
}

export interface LaboratoryGroup {
  title: string;
  cards: readonly LaboratoryCard[];
}

interface LaboratoriesContent {
  sectionLabel: string;
  previousLabel: string;
  nextLabel: string;
  groups: readonly LaboratoryGroup[];
}

const cementImages = '/images/laboratories/cement/tests';
const drillingImages = '/images/laboratories/drilling/tests';

export const laboratoriesContent: Record<Locale, LaboratoriesContent> = {
  ru: {
    sectionLabel: 'Лаборатории научно-технологического центра',
    previousLabel: 'Предыдущая лаборатория',
    nextLabel: 'Следующая лаборатория',
    groups: [
      {
        title: 'Лаборатория цементирования скважин',
        cards: [
          { title: 'Приготовление образцов', image: `${cementImages}/sample-preparation.jpg` },
          { title: 'Определение вязкости', image: `${cementImages}/viscosity-test.jpg` },
          { title: 'Определение прочности', note: 'разрушающим методом', image: `${cementImages}/compressive-strength-test-01.jpg` },
          { title: 'Определение прочности', note: 'при высокой температуре', image: `${cementImages}/compressive-strength-test-02.jpg` },
          { title: 'Определение прочности', note: 'неразрушающим методом (UCA)', image: `${cementImages}/nondestructive-strength-test.jpg` },
          { title: 'Определение водоотдачи', image: `${cementImages}/water-separation-test.jpg` },
          { title: 'Определение плотности и сжимаемости', image: `${cementImages}/laboratory-scale.jpg` },
          { title: 'Определение времени загустевания', note: 'с имитацией закачки', image: `${cementImages}/atmospheric-consistometer.jpg` },
          { title: 'Кондиционирование образцов', image: `${cementImages}/chc-test.jpg` },
          { title: 'Определение смачиваемости', image: `${cementImages}/wettability-test-01.jpg` },
          { title: 'Определение статического напряжения сдвига', note: 'SGS', image: `${cementImages}/wettability-test-02.jpg` },
          { title: 'Модуль Юнга и коэффициент Пуассона', image: `${cementImages}/young-modulus-test.jpg` },
          { title: 'Определение усадки и расширения', image: `${cementImages}/linear-expansion-test.jpg` },
        ],
      },
      {
        title: 'Лаборатория буровых растворов',
        cards: [
          { title: 'Приготовление образцов', image: `${drillingImages}/sample-preparation.jpg` },
          { title: 'Температура вспышки', note: 'в открытом тигле', image: `${drillingImages}/flash-point-test.jpg` },
          { title: 'Определение анилиновой точки', image: `${drillingImages}/aniline-point-test.jpg` },
          { title: 'Температура текучести и застывания', image: `${drillingImages}/flow-properties-test.jpg` },
          { title: 'Определение плотности', note: 'неразрушающим методом', image: `${drillingImages}/density-test-01.jpg` },
          { title: 'Определение плотности', note: 'под давлением', image: `${drillingImages}/density-test-02.jpg` },
          { title: 'Динамическое термостатирование', image: `${drillingImages}/laboratory-thermostat.jpg` },
          { title: 'Электросопротивление', image: `${drillingImages}/electrical-resistivity-test.jpg` },
          { title: 'Содержание водной и углеводородной фаз', image: `${drillingImages}/water-phase-test.jpg` },
          { title: 'Определение содержания песка', image: `${drillingImages}/sand-content-test.jpg` },
          { title: 'Определение электростабильности', note: 'SGS', image: `${drillingImages}/electrical-stability-test.jpg` },
          { title: 'Определение содержания CaCO₃', image: `${drillingImages}/calcium-carbonate-test.jpg` },
          { title: 'Определение вязкости', image: `${drillingImages}/viscosity-test-01.jpg` },
          { title: 'Определение вязкости', note: 'цифровым методом', image: `${drillingImages}/viscosity-test-02.jpg` },
          { title: 'Определение вязкости', note: 'полевым методом', image: `${drillingImages}/viscosity-test-red.jpg` },
          { title: 'Определение водоотдачи HPHT', image: `${drillingImages}/hpht-filtration-test.jpg` },
          { title: 'Определение содержания воды', image: `${drillingImages}/water-content-test.jpg` },
          { title: 'Химический анализ', image: `${drillingImages}/chemical-analysis.jpg` },
          { title: 'Определение твёрдых частиц в жидкости', image: `${drillingImages}/hardness-test.jpg` },
        ],
      },
    ],
  },
  en: {
    sectionLabel: 'Scientific and Technological Center laboratories',
    previousLabel: 'Previous laboratory',
    nextLabel: 'Next laboratory',
    groups: [
      {
        title: 'Well Cementing Laboratory',
        cards: [
          { title: 'Sample preparation', image: `${cementImages}/sample-preparation.jpg` },
          { title: 'Viscosity testing', image: `${cementImages}/viscosity-test.jpg` },
          { title: 'Compressive strength', note: 'destructive method', image: `${cementImages}/compressive-strength-test-01.jpg` },
          { title: 'Compressive strength', note: 'high-temperature testing', image: `${cementImages}/compressive-strength-test-02.jpg` },
          { title: 'Compressive strength', note: 'non-destructive UCA method', image: `${cementImages}/nondestructive-strength-test.jpg` },
          { title: 'Fluid-loss testing', image: `${cementImages}/water-separation-test.jpg` },
          { title: 'Density and compressibility', image: `${cementImages}/laboratory-scale.jpg` },
          { title: 'Thickening-time testing', note: 'with pumping simulation', image: `${cementImages}/atmospheric-consistometer.jpg` },
          { title: 'Sample conditioning', image: `${cementImages}/chc-test.jpg` },
          { title: 'Wettability testing', image: `${cementImages}/wettability-test-01.jpg` },
          { title: 'Static gel strength', note: 'SGS', image: `${cementImages}/wettability-test-02.jpg` },
          { title: 'Young’s modulus and Poisson’s ratio', image: `${cementImages}/young-modulus-test.jpg` },
          { title: 'Shrinkage and expansion', image: `${cementImages}/linear-expansion-test.jpg` },
        ],
      },
      {
        title: 'Drilling Fluids Laboratory',
        cards: [
          { title: 'Sample preparation', image: `${drillingImages}/sample-preparation.jpg` },
          { title: 'Flash-point temperature', note: 'open-cup method', image: `${drillingImages}/flash-point-test.jpg` },
          { title: 'Aniline-point testing', image: `${drillingImages}/aniline-point-test.jpg` },
          { title: 'Pour and solidification points', image: `${drillingImages}/flow-properties-test.jpg` },
          { title: 'Density testing', note: 'non-destructive method', image: `${drillingImages}/density-test-01.jpg` },
          { title: 'Density testing', note: 'under pressure', image: `${drillingImages}/density-test-02.jpg` },
          { title: 'Dynamic temperature conditioning', image: `${drillingImages}/laboratory-thermostat.jpg` },
          { title: 'Electrical resistivity', image: `${drillingImages}/electrical-resistivity-test.jpg` },
          { title: 'Water and hydrocarbon phases', image: `${drillingImages}/water-phase-test.jpg` },
          { title: 'Sand-content testing', image: `${drillingImages}/sand-content-test.jpg` },
          { title: 'Electrical stability', note: 'SGS', image: `${drillingImages}/electrical-stability-test.jpg` },
          { title: 'Calcium carbonate content', image: `${drillingImages}/calcium-carbonate-test.jpg` },
          { title: 'Viscosity testing', image: `${drillingImages}/viscosity-test-01.jpg` },
          { title: 'Viscosity testing', note: 'digital method', image: `${drillingImages}/viscosity-test-02.jpg` },
          { title: 'Viscosity testing', note: 'field method', image: `${drillingImages}/viscosity-test-red.jpg` },
          { title: 'HPHT fluid-loss testing', image: `${drillingImages}/hpht-filtration-test.jpg` },
          { title: 'Water-content testing', image: `${drillingImages}/water-content-test.jpg` },
          { title: 'Chemical analysis', image: `${drillingImages}/chemical-analysis.jpg` },
          { title: 'Solids-content testing', image: `${drillingImages}/hardness-test.jpg` },
        ],
      },
    ],
  },
};
