import { prisma } from "@/lib/db";

export type VacancyFilters = {
  city?: string;
  grade?: string;
  format?: string;
};

export async function listVacancies(filters: VacancyFilters) {
  return prisma.vacancy.findMany({
    where: {
      city: filters.city ? { equals: filters.city } : undefined,
      grade: filters.grade ? { equals: filters.grade } : undefined,
      format: filters.format ? { equals: filters.format } : undefined,
    },
    include: { company: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getVacancy(id: string) {
  return prisma.vacancy.findUnique({
    where: { id },
    include: { company: true },
  });
}

export async function listCities() {
  const rows = await prisma.vacancy.findMany({
    select: { city: true },
    distinct: ["city"],
  });
  return rows.map((r) => r.city);
}
