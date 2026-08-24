import type { Locale } from '../../i18n/types';

interface ContactsContent {
  title: string;
  subtitle: string;
  scheduleLabel: string;
  addressLabel: string;
  legalLabel: string;
  officeLabel: string;
}

export const contactsContent = {
  ru: {
    title: 'Контакты',
    subtitle: 'Тюмень · Новый Уренгой',
    scheduleLabel: 'Режим работы',
    addressLabel: 'Адрес',
    legalLabel: 'Реквизиты головного офиса',
    officeLabel: 'Представительство',
  },
  en: {
    title: 'Contacts',
    subtitle: 'Tyumen · Novy Urengoy',
    scheduleLabel: 'Working hours',
    addressLabel: 'Address',
    legalLabel: 'Head office details',
    officeLabel: 'Office',
  },
} satisfies Record<Locale, ContactsContent>;
