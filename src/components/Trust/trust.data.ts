import type { Locale } from '../../i18n/types';
import type { TrustContent } from './trust.types';
import { withBase } from '../../utils/paths';

interface ClientSource {
  image: string;
  ru: string;
  en: string;
}

const clients: ClientSource[] = [
  { image: 'arcticgaz.jpg', ru: 'АРКТИКГАЗ', en: 'ARCTICGAZ' },
  { image: 'novatek.svg', ru: 'НОВАТЭК', en: 'NOVATEK' },
  { image: 'well-cementing-center.jpg', ru: 'Центр цементирования скважин', en: 'Well Cementing Center' },
  { image: 'novatek-english.jpg', ru: 'НОВАТЭК', en: 'NOVATEK' },
  { image: 'burservice.png', ru: 'Бурсервис', en: 'Burservice' },
  { image: 'elbrus-drilling.jpg', ru: 'Эльбрус Дриллинг', en: 'Elbrus Drilling' },
  { image: 'oil-equipment-plant.png', ru: 'Завод нефтяного оборудования', en: 'Oil Equipment Plant' },
  { image: 'schlumberger.jpg', ru: 'Schlumberger', en: 'Schlumberger' },
  { image: 'ofs.svg', ru: 'ОФС', en: 'OFS' },
  { image: 'integra.jpg', ru: 'Интегра', en: 'Integra' },
  { image: 'engs.jpg', ru: 'ЭНГС', en: 'ENGS' },
  { image: 'petroalliance.png', ru: 'Петроальянс', en: 'PetroAlliance' },
  { image: 'syuldyukar-geological-exploration.svg', ru: 'Сюльдюкар Геологоразведка', en: 'Syuldyukar Geological Exploration' },
  { image: 'samara-technical-university.png', ru: 'СамГТУ', en: 'Samara State Technical University' },
  { image: 'samaranipineft.png', ru: 'СамараНИПИнефть', en: 'SamaraNIPIneft' },
  { image: 'rng-supply.jpg', ru: 'РНГ Снабжение', en: 'RNG Supply' },
  { image: 'perm-polytechnic-university.png', ru: 'ПНИПУ', en: 'Perm National Research Polytechnic University' },
  { image: 'novex.svg', ru: 'NOVEX', en: 'NOVEX' },
  { image: 'sokol-hdd.png', ru: 'Сокол ГНБ', en: 'Sokol HDD' },
  { image: 'igs-group.png', ru: 'ИГС Группа компаний', en: 'IGS Group of Companies' },
  { image: 'igs-gns.svg', ru: 'ИГС Группа компаний', en: 'IGS Group of Companies' },
];

const localizedClients = (locale: Locale) => clients.map((client) => ({
  name: client[locale],
  image: withBase(`/images/partners/${client.image}`),
}));

export const trustContent: Record<Locale, TrustContent> = {
  ru: {
    title: 'Нам доверяют',
    subtitle: 'Компании, с которыми мы работаем',
    marqueeLabel: 'Логотипы клиентов HYPROTEC',
    clients: localizedClients('ru'),
  },
  en: {
    title: 'Trusted by',
    subtitle: 'Companies we work with',
    marqueeLabel: 'HYPROTEC client logos',
    clients: localizedClients('en'),
  },
};
