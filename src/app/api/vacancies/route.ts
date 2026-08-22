import { NextRequest, NextResponse } from "next/server";
import { listVacancies } from "@/lib/vacancies";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const vacancies = await listVacancies({
    city: searchParams.get("city") ?? undefined,
    grade: searchParams.get("grade") ?? undefined,
    format: searchParams.get("format") ?? undefined,
  });

  return NextResponse.json({ vacancies });
}
