# Laurent Motors — каталог автомобилей с фильтрами

Демо-каталог автосалона: 15 автомобилей (`src/data/cars.ts`), поиск и фильтры, страница машины, форма тест-драйва. Честно: данные, цены и фото — демонстрационные.

## Демо

[Открыть Laurent Motors](https://laurent-motors.danyatochka.ru)

![Главная страница Laurent Motors](docs/screenshots/home.png)

## Возможности

- Поиск по марке/модели
- Фильтр по марке (модалка с логотипами марок OpenIconLibrary)
- Фильтр по типу кузова (модалка с силуэтами)
- Фильтр по цене от–до и году от
- Сортировка по цене и году
- Счётчик «Найдено: N» и пустое состояние со сбросом
- Страница `/car/[id]` с характеристиками
- Форма тест-драйва (имя, телефон с маской +7, дата; валидация на клиенте, без бэкенда — демо)

## Стек

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Tabler Icons
- Bun

## Запуск

```bash
bun install
bun run dev  # http://localhost:3000
bun run build
```

## Структура

- `src/data/cars.ts` — данные
- `src/app/car/[id]` — страница машины
- `src/components/Catalog.tsx` — каталог и фильтры
- `src/components/TestDriveForm.tsx` — форма

## Данные и права

- Фото автомобилей — Wikimedia Commons (указаны в подвале сайта)
- Логотипы марок — Open Icon Library (auto-brand-icons), товарные знаки принадлежат правообладателям, используются для идентификации
- Силуэты кузовов — OpenIconLibrary/Gemini (carpages), обрезаны под кнопки
