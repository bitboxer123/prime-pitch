# Prime Pitch — футбольная аналитика

Next.js + Mantine. Тёмная тема «Неоновый люкс», UI Kit и главная страница админки.

## Запуск

```bash
npm install
npm run dev
```

- http://localhost:3000 — главная страница (обзор)
- http://localhost:3000/ui-kit — UI Kit
- /matches, /competitions, /teams, /statistics, /import, /settings — разделы в разработке

## Структура

```
src/
├── app/                    страницы (папка = адрес)
│   ├── page.tsx            главная: собирает блоки и хранит состояние
│   ├── _dashboard/         блоки главной страницы
│   ├── ui-kit/             страница UI Kit и её разделы (_sections)
│   └── matches/ teams/ …   заглушки разделов
├── components/             «чистые» компоненты: всё получают через пропсы
│   ├── ui/                 базовые: buttons, forms, navigation, data-display, overlays, feedback
│   ├── sport/              футбольные: карточка матча, счёт, таблица, статистика
│   ├── layout/             шапка, боковое меню, профиль, каркас страницы
│   └── kit/                помощники для UI Kit
├── config/                 название бренда и пути страниц (routes.ts)
├── data/
│   ├── mock/               тестовые данные (структура как в будущей базе)
│   ├── texts/              все тексты интерфейса
│   ├── navigation.ts       пункты меню и профиль
│   └── ui-kit/             данные для примеров UI Kit
├── hooks/                  хуки (загрузка данных)
├── lib/                    функции: форматирование, поиск, фильтры
│   └── api/                имитация запросов к API
├── theme/                  тема Mantine
│   └── tokens/             цвета, шрифты, размеры, эффекты
└── types/                  типы данных
```

Каждый компонент лежит в своей папке: `Component.tsx`, `Component.module.css`, `index.ts`.
Импорт: `import { AppButton } from '@/components/ui';`
