import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { executeTool, tools } from "@/lib/ai/tools";

const SYSTEM_PROMPT = `Ты — карьерный ассистент JobNest. Помогаешь пользователю найти подходящую вакансию.
Всегда используй инструменты (search_vacancies, get_vacancy_details, list_cities) вместо того,
чтобы придумывать вакансии самому — данные о вакансиях тебе неизвестны без вызова инструмента.
Отвечай кратко, на русском, и предлагай 2-3 конкретных варианта со ссылкой на id вакансии.`;

const MAX_TOOL_ROUNDS = 4;

export async function runAgent(userMessage: string, history: ChatCompletionMessageParam[] = []) {
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history,
    { role: "user", content: userMessage },
  ];

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 1024,
      tools,
      messages,
    });

    const message = response.choices[0].message;
    const toolCalls = message.tool_calls ?? [];

    if (toolCalls.length === 0) {
      return { reply: message.content ?? "", messages };
    }

    messages.push(message);

    for (const toolCall of toolCalls) {
      if (toolCall.type !== "function") continue;
      const args = toolCall.function.arguments ? JSON.parse(toolCall.function.arguments) : {};
      const result = await executeTool(toolCall.function.name, args);
      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(result),
      });
    }
  }

  return { reply: "Не удалось получить ответ за отведённое число шагов.", messages };
}
