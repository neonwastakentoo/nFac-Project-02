import { NextRequest, NextResponse } from "next/server";
import { runAgent } from "@/lib/ai/agent";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!message) {
    return NextResponse.json({ error: "message is required" }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured on the server" },
      { status: 500 }
    );
  }

  try {
    const { reply } = await runAgent(message);
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("chat agent error:", err);
    const detail = err instanceof Error ? err.message : "unknown error";
    return NextResponse.json({ error: `Agent failed: ${detail}` }, { status: 500 });
  }
}
