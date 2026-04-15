"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type TrackingResponse =
  | { ok: true; status: string; timeline: Array<{ label: string; at: string }> }
  | { ok: false; error: string };

export default function TrackingClient() {
  const searchParams = useSearchParams();
  const initialCarrier = searchParams.get("carrier") ?? "Otro";
  const initialCode = searchParams.get("code") ?? "";

  const [carrier, setCarrier] = useState(initialCarrier);
  const [code, setCode] = useState(initialCode);
  const [status, setStatus] = useState<TrackingResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const link = useMemo(() => {
    const t = code.trim();
    if (!t) return "";

    switch (carrier) {
      case "DHL":
        return `https://www.dhl.com/global-en/home/tracking.html?tracking-id=${encodeURIComponent(t)}`;
      case "FedEx":
        return `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(t)}`;
      default:
        return "";
    }
  }, [carrier, code]);

  return (
    <div>
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Seguimiento de envío</h1>
        <p className="text-sm text-muted">
          Ingresa tu número de guía o abre el seguimiento desde tu pedido.
        </p>
      </div>

      <div className="mt-8 max-w-2xl rounded-lg border border-border bg-surface p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-muted">Transportista</span>
            <select
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
            >
              <option>Otro</option>
              <option>DHL</option>
              <option>FedEx</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted">Número de guía</span>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="mt-2 ui-input"
              placeholder="Ej: 1234567890"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="ui-btn-primary disabled:opacity-60"
            onClick={() => {
              if (link) window.open(link, "_blank", "noopener,noreferrer");
            }}
            disabled={!link}
          >
            Abrir tracking
          </button>
          <button
            type="button"
            className="ui-btn-secondary disabled:opacity-60"
            disabled={loading || code.trim().length < 5}
            onClick={async () => {
              setLoading(true);
              setStatus(null);
              const res = await fetch(`/api/tracking?code=${encodeURIComponent(code.trim())}`);
              const body = (await res.json().catch(() => null)) as TrackingResponse | null;
              if (!body) {
                setStatus({ ok: false, error: "Respuesta inválida del servidor." });
              } else {
                setStatus(body);
              }
              setLoading(false);
            }}
          >
            {loading ? "Consultando…" : "Consultar estado"}
          </button>
          <div className="text-xs text-muted sm:self-center">
            Para “Otro”, la integración será por pedido.
          </div>
        </div>

        {status ? (
          <div className="mt-6 ui-card p-4">
            {status.ok ? (
              <div>
                <div className="text-sm font-semibold">Estado: {status.status}</div>
                <div className="mt-3 grid gap-2">
                  {status.timeline.map((t) => (
                    <div key={t.label} className="flex items-center justify-between text-sm">
                      <span>{t.label}</span>
                      <span className="text-muted">{t.at}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-sm text-brand">{status.error}</div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
