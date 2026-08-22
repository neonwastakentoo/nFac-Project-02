import type OpenAI from "openai";
import { getVacancy, listCities, listVacancies } from "@/lib/vacancies";

export const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "search_vacancies",
      description:
        "Ищет вакансии по фильтрам. Используй, когда пользователь спрашивает про работу, вакансии, город, грейд или формат занятости.",
      parameters: {
        type: "object",
        properties: {
          city: { type: "string", description: "Город, например Алматы" },
          grade: {
            type: "string",
            enum: ["junior", "middle", "senior", "lead"],
            description: "Уровень позиции",
          },
          format: {
            type: "string",
            enum: ["remote", "office", "hybrid"],
            description: "Формат работы",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_vacancy_details",
      description: "Возвращает подробности одной вакансии по её id.",
      parameters: {
        type: "object",
        properties: {
          id: { type: "string", description: "ID вакансии" },
        },
        required: ["id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "list_cities",
      description: "Возвращает список городов, в которых есть открытые вакансии.",
      parameters: { type: "object", properties: {} },
    },
  },
];

export async function executeTool(name: string, input: Record<string, unknown>) {
  switch (name) {
    case "search_vacancies": {
      const vacancies = await listVacancies({
        city: input.city as string | undefined,
        grade: input.grade as string | undefined,
        format: input.format as string | undefined,
      });
      return vacancies.map((v) => ({
        id: v.id,
        title: v.title,
        company: v.company.name,
        city: v.city,
        grade: v.grade,
        format: v.format,
        salaryFrom: v.salaryFrom,
        salaryTo: v.salaryTo,
        skills: v.skills,
      }));
    }
    case "get_vacancy_details": {
      const vacancy = await getVacancy(input.id as string);
      if (!vacancy) return { error: "not_found" };
      return vacancy;
    }
    case "list_cities": {
      return listCities();
    }
    default:
      return { error: `unknown_tool:${name}` };
  }
}
