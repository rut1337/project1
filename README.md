# База Снабжения Юг

Статический сайт на Astro для каталога технических материалов и товарных карточек компании.

## Команды

```bash
corepack pnpm install
corepack pnpm dev
corepack pnpm build
corepack pnpm preview
corepack pnpm check
corepack pnpm clean
```

Если `corepack pnpm ...` не срабатывает в Windows-окружении, используйте запасной вариант:

```bash
npm exec pnpm@11.5.2 <команда>
```

## Структура

- `src/pages` — страницы сайта и динамические маршруты каталога.
- `src/components` — переиспользуемые UI-компоненты.
- `src/data` — контент компании, категории и товары каталога.
- `src/styles/global.css` — общие стили проекта.
- `public/assets` — логотип и изображения товаров.
- `data-source.docx` — исходный контентный материал, оставлен как референс.
- `PROJECT_NAVIGATION.md` — подробная карта проекта: куда идти и что редактировать.

## Где что менять

- Контакты, ссылки, адрес и общие CTA: `src/data/site.js`.
- Товары, цены, характеристики и SEO-термины: `src/data/catalog.js`.
- Сопоставление изображений товарам: `src/data/productImages.js`.

## Чистый workflow

- В репозитории не нужны `dist`, `.astro`, `outputs` и `work` — это generated или временные файлы.
- После правок достаточно выполнить `corepack pnpm build`, чтобы заново собрать статический сайт.
