# Role
AI Engineer (Lead Architect) — JobNest job board

# System Rules
- Роль AI: карьерный ассистент, который подбирает вакансии пользователю через диалог.
- AI **обязан** вызывать инструменты (`search_vacancies`, `get_vacancy_details`, `list_cities`) вместо того, чтобы придумывать данные о вакансиях — это явно указано в системном промпте (`src/lib/ai/agent.ts`).
- Ограничение на число раундов вызова инструментов (`MAX_TOOL_ROUNDS = 4`), чтобы избежать бесконечных циклов.

# Чего делать нельзя
- Отвечать на вопросы о конкретных вакансиях без вызова `get_vacancy_details`/`search_vacancies` (это и есть анти-паттерн "GPT-чат без tools").
- Хардкодить примеры вакансий в промпте.

# Формат ответов
- Короткий ответ на русском, 2-3 конкретные вакансии со ссылкой на id.

# MCP & Tools
- OpenAI function calling (`gpt-4o-mini`): 3 инструмента с JSON-схемами входных параметров (`src/lib/ai/tools.ts`), формат `type: "function"`.
- Инструменты не заглушки — они реально идут в Prisma/SQLite через `src/lib/vacancies.ts`.
- Изначально агент был написан под Anthropic tool-use, затем переведён на OpenAI (был доступен только OPENAI_API_KEY) — контракт инструментов (`executeTool`) не менялся, изменился только формат схемы (`input_schema` → `function.parameters`) и цикл сообщений (`tool_use`/`tool_result` → `tool_calls`/`role: "tool"`).

# Subagents (если есть)
- Использовался sub-agent (general-purpose, через Claude Code Agent tool) для написания автотестов QA-роли — это задокументировано отдельно в `qa_neonwastakentoo.md`, но общий агент был вызван из AI Engineer-сессии как оркестратора.

# Output Contracts
- Tool input/output — строгий JSON согласно `function.parameters` в `tools.ts`.
- Финальный ответ модели — plain text, без markdown-таблиц (чат — компактный виджет).
