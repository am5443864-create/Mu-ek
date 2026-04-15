"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { useCart } from "@/hooks/use-cart";
import { formatMoney } from "@/lib/money";
import { createOrder, type OrderCarrier } from "@/lib/order-store";

export default function CheckoutClient() {
  const router = useRouter();
  const { items, subtotalCents, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [carrier, setCarrier] = useState<OrderCarrier>("Otro");

  const disabled = items.length === 0;

  const summary = useMemo(() => {
    return items.map((x) => ({
      key: `${x.id}:${x.option ?? ""}`,
      label: x.option ? `${x.name} · ${x.option}` : x.name,
      qty: x.qty,
      total: x.qty * x.priceCents,
    }));
  }, [items]);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="text-sm font-semibold">Datos de envío</div>
        <form
          className="mt-4 grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const order = createOrder({
              items,
              subtotalCents,
              carrier,
            });
            clearCart();
            setSubmitted(true);
            router.push(`/pedidos/${order.id}`);
          }}
        >
          <label className="block">
            <span className="text-xs font-medium text-muted">Nombre</span>
            <input
              required
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted">Teléfono</span>
            <input
              required
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
              inputMode="tel"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-muted">Dirección</span>
            <input
              required
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
              placeholder="Calle, número, colonia"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted">Ciudad</span>
            <input
              required
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted">Código postal</span>
            <input
              required
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
              inputMode="numeric"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-muted">Transportista (demo)</span>
            <select
              value={carrier}
              onChange={(e) => setCarrier(e.target.value as OrderCarrier)}
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-brand"
            >
              <option value="Otro">Otro</option>
              <option value="DHL">DHL</option>
              <option value="FedEx">FedEx</option>
            </select>
          </label>

          <button
            disabled={disabled}
            className="sm:col-span-2 inline-flex h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-medium text-white transition hover:bg-brand-2 disabled:opacity-60"
          >
            Guardar y continuar
          </button>
          {disabled ? (
            <p className="sm:col-span-2 text-xs text-muted">
              Agrega productos al carrito para continuar.
            </p>
          ) : null}
          {submitted ? (
            <p className="sm:col-span-2 text-xs text-muted">
              Pedido creado (demo). Te redirigimos a tu detalle de pedido.
            </p>
          ) : null}
        </form>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="text-sm font-semibold">Resumen</div>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border bg-background">
          {summary.length === 0 ? (
            <div className="p-4 text-sm text-muted">Sin productos.</div>
          ) : (
            summary.map((x) => (
              <div key={x.key} className="flex items-center justify-between gap-4 p-4">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{x.label}</div>
                  <div className="text-xs text-muted">Cantidad: {x.qty}</div>
                </div>
                <div className="text-sm font-semibold">{formatMoney(x.total)}</div>
              </div>
            ))
          )}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-lg border border-border bg-background p-4">
          <div className="text-sm font-medium text-muted">Total</div>
          <div className="text-sm font-semibold">{formatMoney(subtotalCents)}</div>
        </div>
      </div>
    </div>
  );
}
