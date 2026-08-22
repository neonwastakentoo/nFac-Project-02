import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/vacancies", () => ({
  listVacancies: vi.fn(),
  getVacancy: vi.fn(),
  listCities: vi.fn(),
}));

import { getVacancy, listCities, listVacancies } from "@/lib/vacancies";
import { executeTool } from "@/lib/ai/tools";

const mockedListVacancies = listVacancies as unknown as ReturnType<typeof vi.fn>;
const mockedGetVacancy = getVacancy as unknown as ReturnType<typeof vi.fn>;
const mockedListCities = listCities as unknown as ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockedListVacancies.mockReset();
  mockedGetVacancy.mockReset();
  mockedListCities.mockReset();
});

describe("executeTool: search_vacancies", () => {
  it("forwards filters to listVacancies and reformats the result", async () => {
    mockedListVacancies.mockResolvedValue([
      {
        id: "v1",
        title: "Frontend Developer (middle)",
        city: "Алматы",
        grade: "middle",
        format: "remote",
        salaryFrom: 600000,
        salaryTo: 800000,
        skills: "React,TypeScript,Tailwind",
        company: { name: "Pixelworks" },
      },
    ]);

    const result = await executeTool("search_vacancies", { city: "Алматы", grade: "middle" });

    expect(mockedListVacancies).toHaveBeenCalledWith({
      city: "Алматы",
      grade: "middle",
      format: undefined,
    });
    expect(result).toEqual([
      {
        id: "v1",
        title: "Frontend Developer (middle)",
        company: "Pixelworks",
        city: "Алматы",
        grade: "middle",
        format: "remote",
        salaryFrom: 600000,
        salaryTo: 800000,
        skills: "React,TypeScript,Tailwind",
      },
    ]);
  });

  it("returns an empty array when nothing matches", async () => {
    mockedListVacancies.mockResolvedValue([]);

    const result = await executeTool("search_vacancies", {});

    expect(result).toEqual([]);
  });
});

describe("executeTool: get_vacancy_details", () => {
  it("returns the vacancy when found", async () => {
    const vacancy = { id: "v1", title: "AI Engineer" };
    mockedGetVacancy.mockResolvedValue(vacancy);

    const result = await executeTool("get_vacancy_details", { id: "v1" });

    expect(mockedGetVacancy).toHaveBeenCalledWith("v1");
    expect(result).toBe(vacancy);
  });

  it("returns {error: 'not_found'} when missing", async () => {
    mockedGetVacancy.mockResolvedValue(null);

    const result = await executeTool("get_vacancy_details", { id: "missing" });

    expect(result).toEqual({ error: "not_found" });
  });
});

describe("executeTool: list_cities", () => {
  it("returns the list of cities from listCities", async () => {
    mockedListCities.mockResolvedValue(["Алматы", "Астана"]);

    const result = await executeTool("list_cities", {});

    expect(result).toEqual(["Алматы", "Астана"]);
  });
});

describe("executeTool: unknown tool", () => {
  it("returns {error: 'unknown_tool:<name>'}", async () => {
    const result = await executeTool("delete_everything", {});

    expect(result).toEqual({ error: "unknown_tool:delete_everything" });
  });
});
