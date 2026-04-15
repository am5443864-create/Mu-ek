import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = (url.searchParams.get("code") ?? "").trim();

  if (!code || code.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Número de guía inválido." },
      { status: 400 }
    );
  }

  // MVP: stub. Next step: lookup by order/shipment.
  return NextResponse.json({
    ok: true,
    code,
    status: "En tránsito",
    updatedAt: new Date().toISOString(),
    timeline: [
      { label: "Pedido confirmado", at: "Reciente" },
      { label: "Despachado", at: "Reciente" },
      { label: "En tránsito", at: "Actual" },
    ],
  });
}
