# WORKFLOW — JobNest

Как использовался AI (Claude Code) по каждой роли, на основе `git log --all --oneline`.

## Backend Developer
Коммиты: `30a63ec` (scaffold), `c886263` (Prisma schema + миграции + seed + REST API), `4926f0b` (ai-rules).
AI спроектировал схему Prisma (`Company`/`Vacancy`), сгенерировал миграцию, seed-скрипт и REST-эндпоинты `/api/vacancies`, `/api/vacancies/[id]`, централизовав бизнес-логику выборок в `src/lib/vacancies.ts`, чтобы её переиспользовал и AI-слой.

## AI Engineer
Коммиты: `2eb332e` (tool-calling агент), `d9b28dc` (ai-rules).
AI написал агента на OpenAI function calling (`src/lib/ai/agent.ts`, `src/lib/ai/tools.ts`) с тремя инструментами (`search_vacancies`, `get_vacancy_details`, `list_cities`), которые вызывают те же функции из `src/lib/vacancies.ts`, что и REST API — без дублирования логики.

## Frontend Developer
Коммиты: `adc671b` (layout+globals), `1aad51b` (список+фильтры), `2e4eac3` (страница вакансии), `0632a4d` (чат-виджет), `6d7961b` (ai-rules).
AI построил UI на Next.js App Router: server components тянут данные напрямую через `listVacancies`/`getVacancy` (без лишнего fetch на свой же API), клиентские фильтры через `useSearchParams`, компонентная структура (`VacancyCard`, `FilterBar`, `ChatWidget`) на Tailwind без инлайн-стилей. Каждый шаг проверялся `npx next build` и вручную через `npm run dev`.

## QA Engineer & Workflow Master
Коммиты: `2e33a74` (Vitest config), `071b9a9` (тесты `vacancies.ts`), `c3702d0` (тесты `executeTool`), плюс `docs:` коммиты (этот файл, README, ai-rules).
AI настроил Vitest с алиасом `@/`, замокал `@/lib/db` и `@/lib/vacancies` и написал 16 юнит-тестов на реальные сигнатуры из кода (не угадывая контракт), прогнал `npx vitest run` — все тесты реально проходят.

## Team Reflection

**Где AI сэкономил время:**
- Полный CRUD-контракт (Prisma schema → миграция → seed → REST API → AI tools, использующие тот же слой) был сгенерирован и провязан за один проход, без ручного дублирования логики фильтрации.
- Компонентная декомпозиция UI (`VacancyCard`/`FilterBar`/`ChatWidget`) и Tailwind-система классов написаны сразу переиспользуемо, без переписывания после ревью.
- Тесты писались по фактическому чтению кода (`src/lib/vacancies.ts`, `src/lib/ai/tools.ts`), а не по угаданным сигнатурам — это исключило раунд правок «тест не совпадает с реальным API».

**Где AI ошибался / что требовало внимания:**
- Ветка `claude/new-session-vc6vzq` отставала от `main` на пару коммитов (AI-слой), это надо было явно смёржить перед началом фронтенд-работы — иначе фронтенд собирался бы без `/api/chat`.
- Чат-виджет без реального `OPENAI_API_KEY` закономерно возвращает 500 — это ожидаемое поведение на этом этапе, а не баг, важно было не тратить время на «починку» несуществующей проблемы.

**Что заняло бы ×3 без AI:**
- Ручная синхронизация типов между Prisma-моделью, REST API и AI tool-schema заняла бы гораздо больше времени и породила бы рассинхрон (например, разное название полей City/city между слоями).
- Написание 16 юнит-тестов с моками Prisma-клиента и AI tool dispatch вручную — рутинная, но легко ошибочная работа (легко забыть кейс `not_found` или порядок аргументов `where`).

## Definition of Done

- [x] Репозиторий: единая ветка разработки, отдельные коммиты по ролям.
- [x] Деплой: https://n-fac-project-02.vercel.app/ (Vercel, автодеплой из `main`).
- [x] README.md: стек, функционал, инструкция запуска.
- [x] WORKFLOW.md: этот файл.
- [x] `ai-rules/` от каждой роли (`backend`, `ai`, `frontend`, `qa`).
- [x] MCP/sub-agents: см. `ai-rules/*.md` (Claude Code с файловой системой/bash по каждой роли).
- [x] AI-коммиты: весь git log выше — коммиты от Claude Code.
- [x] Автотесты: `npx vitest run` — 16/16 проходят (`tests/vacancies.test.ts`, `tests/ai-tools.test.ts`).
- [x] `npx next build` проходит без ошибок типов.
