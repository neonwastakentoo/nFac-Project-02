import { listCities, listVacancies } from "@/lib/vacancies";
import { VacancyCard } from "@/components/VacancyCard";
import { FilterBar } from "@/components/FilterBar";

type PageProps = {
  searchParams: { city?: string; grade?: string; format?: string };
};

export default async function HomePage({ searchParams }: PageProps) {
  const [vacancies, cities] = await Promise.all([
    listVacancies({
      city: searchParams.city,
      grade: searchParams.grade,
      format: searchParams.format,
    }),
    listCities(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Вакансии</h1>
        <p className="text-sm text-slate-500">Найдено: {vacancies.length}</p>
      </div>

      <FilterBar cities={cities} />

      {vacancies.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          По выбранным фильтрам вакансий не найдено.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vacancies.map((v) => (
            <VacancyCard key={v.id} {...v} />
          ))}
        </div>
      )}
    </div>
  );
}
