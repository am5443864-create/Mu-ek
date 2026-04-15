"use client";

import Link from "next/link";

import { getOrderById } from "@/lib/order-store";
import { formatMoney } from "@/lib/money";

export default function OrderDetailClient({ id }: { id: string }) {
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="text-sm font-semibold">Pedido no encontrado</div>
        <p className="mt-1 text-sm text-muted">
          Este pedido no existe en este navegador (se guarda localmente).
        </p>
        <Link
          href="/pedidos"
          className="mt-4 inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition hover:bg-surface-2"
        >
          Volver a pedidos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="text-sm font-semibold">Pedido {order.id}</div>
            <div className="mt-1 text-xs text-muted">
              Creado: {new Date(order.createdAt).toLocaleString()}
            </div>
          </div>
          <div className="text-sm font-semibold">{formatMoney(order.subtotalCents)}</div>
        </div>

        <div className="mt-5 rounded-lg border border-border bg-background">
          <div className="border-b border-border px-4 py-3 text-xs font-semibold text-muted">
            Productos
          </div>
          <div className="divide-y divide-border">
            {order.items.map((x) => (
              <div key={`${x.id}:${x.option ?? ""}`} className="flex items-center justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">
                    {x.option ? `${x.name} · ${x.option}` : x.name}
                  </div>
                  <div className="mt-0.5 text-xs text-muted">Cantidad: {x.qty}</div>
                </div>
                <div className="text-sm font-semibold">{formatMoney(x.priceCents * x.qty)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="text-sm font-semibold">Seguimiento</div>
        <p className="mt-1 text-sm text-muted">
          Tu tracking se muestra aquí y también puedes consultarlo en la página de seguimiento.
        </p>

        <div className="mt-4 rounded-lg border border-border bg-background p-4">
          <div className="text-xs font-medium text-muted">Código</div>
          <div className="mt-1 text-sm font-semibold tracking-wide">{order.trackingCode}</div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/seguimiento?code=${encodeURIComponent(order.trackingCode)}&carrier=${encodeURIComponent(order.carrier)}`}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-medium text-white transition hover:bg-brand-2"
            >
              Consultar estado
            </Link>
            <Link
              href="/contacto"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground transition hover:bg-surface-2"
            >
              Necesito ayuda
            </Link>
          </div>

          <div className="mt-3 text-xs text-muted">
            Transportista: <span className="text-foreground">{order.carrier}</span>
          </div>
        </div>
      </div>

      <Link
        href="/pedidos"
        className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition hover:bg-surface-2"
      >
        Volver a pedidos
      </Link>
    </div>
  );
}
