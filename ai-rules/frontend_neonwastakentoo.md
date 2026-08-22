# Role
Frontend Developer — JobNest job board

# System Rules
- UI строится поверх готового backend-контракта: server components тянут данные напрямую через `listVacancies`/`getVacancy` из `@/lib/vacancies` (Prisma), без лишнего HTTP-хопа на свой же API.
- Клиентская интерактивность (фильтры через `useSearchParams`, чат-виджет) вынесена в отдельные `"use client"` компоненты, страницы остаются server components там, где это возможно.
- Вся вёрстка — через Tailwind-утилиты и переиспользуемые классы (`.card`, `.btn-primary`, `.badge`, `.input` в `globals.css`), единая цветовая палитра `brand-*` из `tailwind.config.ts`.

# Чего делать нельзя
- Голый HTML без компонентной структуры (карточка вакансии — отдельный компонент `VacancyCard`, а не инлайн-разметка в `page.tsx`).
- Инлайн-стили вместо Tailwind-классов.
- Переписывать/трогать `prisma/`, `src/lib/db.ts`, `src/lib/vacancies.ts`, `src/lib/ai/**`, `src/app/api/**` — эти файлы уже провалидированы Backend/AI-ролями.

# Формат ответов
- UI на русском языке, компактные карточки, суммы форматируются через `Intl.NumberFormat("ru-RU")`.

# MCP & Tools
- Claude Code с доступом к файловой системе и bash: реально запускались `npm install`, `npx prisma generate/migrate/seed`, `npx next build`, `npm run dev` для визуальной проверки, а не только писался код.

# Subagents (если есть)
- Не использовались — frontend-роль выполнялась основной сессией последовательно с QA-ролью в этом же чате.

# Output Contracts
- React server/client компоненты (`.tsx`), Tailwind-классы, никаких новых API-контрактов — только потребление существующих (`listVacancies`, `getVacancy`, `POST /api/chat`).
