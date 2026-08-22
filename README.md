# JobNest

Job-board с AI-помощником по подбору вакансий.

## Стек

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite
- OpenAI API (function calling / tool-calling агент)
- Vitest (юнит-тесты)

## Функционал

- Список вакансий карточками на главной странице, фильтры по городу/грейду/формату (через query-параметры URL).
- Страница отдельной вакансии с деталями и информацией о компании, 404 если вакансия не найдена.
- REST API: `GET /api/vacancies`, `GET /api/vacancies/[id]`.
- AI-помощник (плавающий чат-виджет): `POST /api/chat` — карьерный ассистент на OpenAI с tool-calling (`search_vacancies`, `get_vacancy_details`, `list_cities`), подбирает вакансии через диалог.

## Локальный запуск

```bash
npm install
```

Создай `.env` в корне проекта:

```bash
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY="sk-..."
```

Примени миграции и засей базу:

```bash
npx prisma migrate deploy
npx tsx prisma/seed.ts
```

Запусти дев-сервер:

```bash
npm run dev
```

Приложение будет доступно на `http://localhost:3000`.

## Тесты

```bash
npm run test
```

## Сборка

```bash
npx next build
```

## Деплой

_Пока не задеплоено — плейсхолдер под ссылку на прод._
