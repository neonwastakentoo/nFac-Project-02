import Link from "next/link";
import { notFound } from "next/navigation";
import { getVacancy } from "@/lib/vacancies";

const formatSalary = (value: number) => new Intl.NumberFormat("ru-RU").format(value);

export default async function VacancyPage({ params }: { params: { id: string } }) {
  const vacancy = await getVacancy(params.id);

  if (!vacancy) {
    notFound();
  }

  const skills = vacancy.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/" className="text-sm text-brand-600 hover:underline">
        ← Все вакансии
      </Link>

      <div className="card flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">{vacancy.title}</h1>
            <p className="text-sm text-slate-500">
              {vacancy.company.logoEmoji} {vacancy.company.name} · {vacancy.city}
            </p>
          </div>
          <span className="badge capitalize">{vacancy.grade}</span>
        </div>

        <p className="text-lg font-medium text-slate-800">
          {formatSalary(vacancy.salaryFrom)} – {formatSalary(vacancy.salaryTo)} ₸
        </p>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
              {skill}
            </span>
          ))}
        </div>

        <span className="w-fit rounded-md bg-brand-50 px-2.5 py-1 text-xs uppercase tracking-wide text-brand-700">
          {vacancy.format}
        </span>

        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{vacancy.description}</p>
      </div>

      <div className="card">
        <h2 className="text-sm font-semibold text-slate-900">О компании</h2>
        <p className="mt-2 text-sm text-slate-600">{vacancy.company.description}</p>
      </div>
    </div>
  );
}
