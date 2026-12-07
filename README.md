# Prime Pitch — Сайт и UI Kit футбольной платформы

Сайт и библиотека UI-компонентов на Next.js + Mantine.

## Запуск

```bash
npm install
npm run dev
```

Открыть в браузере:

- http://localhost:3000 - страница «Обзор» (матчи, таблица, статистика)
- http://localhost:3000/ui-kit - страница UI Kit (все компоненты и их состояния)

## Где что лежит

| Папка / файл | Что внутри |
| --- | --- |
| `src/config/brand.ts` | Название сайта (поменять здесь - поменяется везде) |
| `src/theme/tokens.ts` | Все цвета, шрифты, отступы, скругления, тени (единый источник) |
| `src/theme/theme.ts` | Тема для библиотеки Mantine, собранная из токенов |
| `src/components/ui` | 7 базовых компонентов: кнопка, поле, список, панель, бейдж, вкладки, уведомление |
| `src/components/sport` | Карточка матча, счёт, эмблема, турнирная таблица, блоки статистики |
| `src/app/page.tsx` | Главная страница «Обзор» |
| `src/app/ui-kit/page.tsx` | Страница UI Kit |
| `src/data/mock.ts` | Тестовые данные (клубы выдуманные) |

## Как использовать компонент на новой странице

```tsx
import { AppButton, Panel } from '@/components/ui';
import { MatchCard } from '@/components/sport';
```
