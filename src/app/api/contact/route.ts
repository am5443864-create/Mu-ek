import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { name?: string; email?: string; message?: string }
    | null;

  const name = body?.name?.trim() ?? "";
  const email = body?.email?.trim() ?? "";
  const message = body?.message?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Completa nombre, email y mensaje." },
      { status: 400 }
    );
  }

  // MVP: log in server. Next step: persist to DB / send email.
  console.log("[contact]", { name, email, message });

  return NextResponse.json({ ok: true });
}
