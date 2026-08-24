import type { Locale } from '../../i18n/types';

interface VideoTourContent {
  title: string;
  caption: string;
  fallback: string;
}

export const videoTourContent: Record<Locale, VideoTourContent> = {
  ru: {
    title: 'Видео-тур',
    caption: 'Короткий обзор лаборатории и оборудования',
    fallback: 'Ваш браузер не поддерживает воспроизведение видео.',
  },
  en: {
    title: 'Video Tour',
    caption: 'A short overview of the laboratory and its equipment',
    fallback: 'Your browser does not support video playback.',
  },
};
