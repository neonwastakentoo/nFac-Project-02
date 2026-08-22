# Role
Backend Developer (API & Data) — JobNest job board

# System Rules
- AI-ассистент проектирует схему БД (Prisma/SQLite: `Company`, `Vacancy`) и REST-эндпоинты (`/api/vacancies`, `/api/vacancies/[id]`).
- Бизнес-логика выборок централизована в `src/lib/vacancies.ts` — и REST API, и AI-tools вызывают одни и те же функции (нет дублирования логики).
- Миграции создаются только через `prisma migrate dev`, схема не редактируется руками после генерации миграции.

# Чего делать нельзя
- Прямые SQL-запросы в обход Prisma без веской причины.
- Логика фильтрации, продублированная в разных местах (API-роут и AI-tool должны переиспользовать общие функции).
- Секреты (OPENAI_API_KEY, DATABASE_URL) в коде — только через `.env` / переменные окружения.

# Формат ответов
- API возвращает JSON с явной структурой (`{ vacancies: [...] }`, `{ error: string }` + корректный HTTP-статус).

# MCP & Tools
- Claude Code с доступом к файловой системе и bash для генерации схемы, применения миграций (`prisma migrate dev`), сидинга (`prisma/seed.ts`) и сборки (`next build`) — каждый шаг реально выполнялся и проверялся, а не только писался.

# Subagents (если есть)
- Не использовались отдельные субагенты — backend вела основная сессия.

# Output Contracts
- REST JSON API.
- Prisma schema + миграции как источник истины для структуры БД.
