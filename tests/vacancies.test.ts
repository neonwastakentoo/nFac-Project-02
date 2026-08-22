import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db", () => ({
  prisma: {
    vacancy: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
  },
}));

import { prisma } from "@/lib/db";
import { getVacancy, listCities, listVacancies } from "@/lib/vacancies";

const mockedFindMany = prisma.vacancy.findMany as unknown as ReturnType<typeof vi.fn>;
const mockedFindUnique = prisma.vacancy.findUnique as unknown as ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockedFindMany.mockReset();
  mockedFindUnique.mockReset();
});

describe("listVacancies", () => {
  it("passes undefined where filter for missing values", async () => {
    mockedFindMany.mockResolvedValue([]);

    await listVacancies({});

    expect(mockedFindMany).toHaveBeenCalledWith({
      where: {
        city: undefined,
        grade: undefined,
        format: undefined,
      },
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
  });

  it("filters by city only", async () => {
    mockedFindMany.mockResolvedValue([]);

    await listVacancies({ city: "Алматы" });

    expect(mockedFindMany).toHaveBeenCalledWith({
      where: {
        city: { equals: "Алматы" },
        grade: undefined,
        format: undefined,
      },
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
  });

  it("filters by grade only", async () => {
    mockedFindMany.mockResolvedValue([]);

    await listVacancies({ grade: "middle" });

    expect(mockedFindMany).toHaveBeenCalledWith({
      where: {
        city: undefined,
        grade: { equals: "middle" },
        format: undefined,
      },
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
  });

  it("filters by format only", async () => {
    mockedFindMany.mockResolvedValue([]);

    await listVacancies({ format: "remote" });

    expect(mockedFindMany).toHaveBeenCalledWith({
      where: {
        city: undefined,
        grade: undefined,
        format: { equals: "remote" },
      },
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
  });

  it("combines city, grade and format filters", async () => {
    mockedFindMany.mockResolvedValue([]);

    await listVacancies({ city: "Астана", grade: "senior", format: "hybrid" });

    expect(mockedFindMany).toHaveBeenCalledWith({
      where: {
        city: { equals: "Астана" },
        grade: { equals: "senior" },
        format: { equals: "hybrid" },
      },
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
  });

  it("returns whatever prisma resolves", async () => {
    const rows = [{ id: "1", title: "Backend Developer" }];
    mockedFindMany.mockResolvedValue(rows);

    const result = await listVacancies({});

    expect(result).toBe(rows);
  });
});

describe("getVacancy", () => {
  it("returns the vacancy when found", async () => {
    const vacancy = { id: "1", title: "AI Engineer" };
    mockedFindUnique.mockResolvedValue(vacancy);

    const result = await getVacancy("1");

    expect(mockedFindUnique).toHaveBeenCalledWith({
      where: { id: "1" },
      include: { company: true },
    });
    expect(result).toBe(vacancy);
  });

  it("returns null when not found", async () => {
    mockedFindUnique.mockResolvedValue(null);

    const result = await getVacancy("missing");

    expect(result).toBeNull();
  });
});

describe("listCities", () => {
  it("maps distinct rows to a flat array of city names", async () => {
    mockedFindMany.mockResolvedValue([{ city: "Алматы" }, { city: "Астана" }, { city: "Шымкент" }]);

    const result = await listCities();

    expect(mockedFindMany).toHaveBeenCalledWith({
      select: { city: true },
      distinct: ["city"],
    });
    expect(result).toEqual(["Алматы", "Астана", "Шымкент"]);
  });

  it("returns an empty array when there are no vacancies", async () => {
    mockedFindMany.mockResolvedValue([]);

    const result = await listCities();

    expect(result).toEqual([]);
  });
});
