import type { Locale } from '../../i18n/types';

interface OutfitStat {
  value: string;
  label: string;
}

interface NtcOutfitContent {
  title: string;
  imageAlt: string;
  paragraphs: readonly string[];
  stats: readonly OutfitStat[];
}

export const ntcOutfitContent: Record<Locale, NtcOutfitContent> = {
  ru: {
    title: 'Оснащение',
    imageAlt: 'Вход в испытательную лабораторию HYPROTEC',
    paragraphs: [
      'Лаборатория включает более 100 единиц оборудования ведущих производителей: Grace, Fann, Matest, Memmert, LOIP, Thermo Scientific, GreaTest и OFITE.',
      'Большинство установок не имеет отечественных аналогов. Оснащение позволяет ежеквартально выполнять до 250 полных комплексов испытаний тампонажных смесей и до 650 комплексов испытаний буровых растворов.',
      'Работаем по российским и международным стандартам: ISO 13500, ISO 10414:2008, ГОСТ 33213–2014, РД 39-00147001-773–2004, ISO 10426, ISO 13503, ISO 10416 и ISO 9001:2015.',
    ],
    stats: [
      { value: '> 100', label: 'единиц оборудования' },
      { value: '> 1 000', label: 'испытаний проб тампонажных смесей' },
      { value: '> 2 500', label: 'испытаний проб буровых растворов' },
    ],
  },
  en: {
    title: 'Equipment',
    imageAlt: 'Entrance to the HYPROTEC testing laboratory',
    paragraphs: [
      'The laboratory operates more than 100 instruments from leading manufacturers, including Grace, Fann, Matest, Memmert, LOIP, Thermo Scientific, GreaTest and OFITE.',
      'Most of the equipment has no locally manufactured equivalent. Every quarter, the laboratory can complete up to 250 full cement-slurry test programmes and up to 650 drilling-fluid test programmes.',
      'Testing follows Russian and international standards, including ISO 13500, ISO 10414:2008, GOST 33213–2014, RD 39-00147001-773–2004, ISO 10426, ISO 13503, ISO 10416 and ISO 9001:2015.',
    ],
    stats: [
      { value: '> 100', label: 'instruments and systems' },
      { value: '> 1,000', label: 'cement-slurry sample tests' },
      { value: '> 2,500', label: 'drilling-fluid sample tests' },
    ],
  },
};
