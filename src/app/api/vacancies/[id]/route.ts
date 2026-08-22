import { NextRequest, NextResponse } from "next/server";
import { getVacancy } from "@/lib/vacancies";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const vacancy = await getVacancy(params.id);

  if (!vacancy) {
    return NextResponse.json({ error: "Vacancy not found" }, { status: 404 });
  }

  return NextResponse.json({ vacancy });
}
