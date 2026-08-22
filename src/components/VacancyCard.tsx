import Link from "next/link";

type VacancyCardProps = {
  id: string;
  title: string;
  city: string;
  grade: string;
  format: string;
  salaryFrom: number;
  salaryTo: number;
  skills: string;
  company: { name: string; logoEmoji: string };
};

const formatSalary = (value: number) =>
  new Intl.NumberFormat("ru-RU").format(value);

export function VacancyCard({
  id,
  title,
  city,
  grade,
  format,
  salaryFrom,
  salaryTo,
  skills,
  company,
}: VacancyCardProps) {
  const skillList = skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <Link href={`/vacancies/${id}`} className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-500">
            {company.logoEmoji} {company.name} · {city}
          </p>
        </div>
        <span className="badge capitalize">{grade}</span>
      </div>

      <p className="text-sm font-medium text-slate-800">
        {formatSalary(salaryFrom)} – {formatSalary(salaryTo)} ₸
      </p>

      <div className="flex flex-wrap gap-1.5">
        {skillList.map((skill) => (
          <span key={skill} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {skill}
          </span>
        ))}
      </div>

      <span className="mt-auto text-xs uppercase tracking-wide text-slate-400">{format}</span>
    </Link>
  );
}
