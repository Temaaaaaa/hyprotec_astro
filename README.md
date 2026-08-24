# HYPROTEC — Astro

Чистая Astro-версия сайта HYPROTEC. Главная страница доступна на русском (`/`)
и английском (`/en/`); следующие страницы добавляются в `src/pages`.

## Запуск

```bash
npm install
npm run dev
```

Сайт будет доступен по адресу, который Astro покажет в терминале (обычно `http://localhost:4321`).

## Проверка production-сборки

```bash
npm run build
npm run preview
```

## GitHub Pages

Деплой настроен через `.github/workflows/deploy.yml` и запускается при push в
`main`. В настройках репозитория выберите **Settings → Pages → Source: GitHub
Actions**.

Без дополнительных настроек workflow публикует проект по адресу
`https://<owner>.github.io/<repository>/`. Пути страниц, изображений, видео и
шрифтов автоматически получают префикс репозитория.

Для собственного домена создайте repository variables:

- `SITE_URL=https://www.hyprotec.ru`
- `BASE_PATH=/`

После этого укажите тот же домен в **Settings → Pages → Custom domain** и
настройте DNS. Локальные значения и формат переменных приведены в `.env.example`.

## Структура

- `src/pages` — страницы сайта;
- `src/views` — общая композиция локализованных страниц без дублирования;
- `src/layouts` — общие каркасы страниц;
- `src/components` — независимые секции и компоненты;
- `src/config/routes.ts` — единый реестр маршрутов и локализованных URL;
- `src/config/service-pages.ts` — SEO, hero и якорная навигация внутренних страниц;
- `src/config/site.ts` — общие данные компании и представительств;
- `src/types/page.ts` — контракты страниц и переиспользуемого контента;
- `src/styles` — глобальные стили, переменные и SCSS-хелперы;
- `public` — изображения, логотипы, шрифты и видео.

Архитектурные правила и пример добавления новой страницы описаны в
[`docs/architecture.md`](docs/architecture.md).

Полная карта перенесённых изображений и правила именования находятся в
[`public/images/README.md`](public/images/README.md).

Проект автономный: для работы ему не нужны файлы из родительской директории.
