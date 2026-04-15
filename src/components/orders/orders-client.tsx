"use client";

import Link from "next/link";

import { listOrders } from "@/lib/order-store";
import { formatMoney } from "@/lib/money";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function OrdersClient() {
  const orders = listOrders();

  if (orders.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="text-sm font-semibold">Aún no tienes pedidos</div>
        <p className="mt-1 text-sm text-muted">
          Cuando completes el checkout, tu pedido aparecerá aquí.
        </p>
        <Link
          href="/tienda"
          className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-medium text-white transition hover:bg-brand-2"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-border bg-background px-6 py-4">
        <div className="text-sm font-semibold">Mis pedidos</div>
        <div className="text-xs text-muted">{orders.length} pedido(s)</div>
      </div>

      <div className="divide-y divide-border">
        {orders.map((o) => (
          <Link
            key={o.id}
            href={`/pedidos/${o.id}`}
            className="block px-6 py-4 transition hover:bg-background"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold">Pedido {o.id}</div>
                <div className="mt-0.5 text-xs text-muted">{formatDate(o.createdAt)}</div>
              </div>
              <div className="text-sm font-semibold">{formatMoney(o.subtotalCents)}</div>
            </div>

            <div className="mt-2 text-xs text-muted">
              Tracking: <span className="font-medium text-foreground">{o.trackingCode}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
