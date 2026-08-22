"use client";

import { useRouter, useSearchParams } from "next/navigation";

const GRADES = ["junior", "middle", "senior", "lead"];
const FORMATS = ["remote", "office", "hybrid"];

export function FilterBar({ cities }: { cities: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const city = searchParams.get("city") ?? "";
  const grade = searchParams.get("grade") ?? "";
  const format = searchParams.get("format") ?? "";

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/?${params.toString()}`);
  };

  const hasFilters = city || grade || format;

  return (
    <div className="card flex flex-wrap items-end gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-slate-500" htmlFor="city">
          Город
        </label>
        <select
          id="city"
          className="input"
          value={city}
          onChange={(e) => updateParam("city", e.target.value)}
        >
          <option value="">Все города</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-slate-500" htmlFor="grade">
          Грейд
        </label>
        <select
          id="grade"
          className="input"
          value={grade}
          onChange={(e) => updateParam("grade", e.target.value)}
        >
          <option value="">Любой грейд</option>
          {GRADES.map((g) => (
            <option key={g} value={g} className="capitalize">
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-slate-500" htmlFor="format">
          Формат
        </label>
        <select
          id="format"
          className="input"
          value={format}
          onChange={(e) => updateParam("format", e.target.value)}
        >
          <option value="">Любой формат</option>
          {FORMATS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <button type="button" className="text-sm text-brand-600 hover:underline" onClick={() => router.push("/")}>
          Сбросить фильтры
        </button>
      )}
    </div>
  );
}
