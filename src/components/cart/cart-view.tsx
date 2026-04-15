"use client";

import Link from "next/link";

import { useCart } from "@/hooks/use-cart";
import { formatMoney } from "@/lib/money";

export default function CartView() {
  const { items, subtotalCents, setQty, removeFromCart, clearCart } = useCart();

  return (
    <div className="rounded-lg border border-border bg-surface p-6">
      {items.length === 0 ? (
        <div>
          <div className="text-sm font-semibold">Tu carrito está vacío</div>
          <p className="mt-1 text-sm text-muted">Explora la tienda y agrega productos.</p>
          <Link
            href="/tienda"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-medium text-white transition hover:bg-brand-2"
          >
            Ir a la tienda
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">Tu carrito</div>
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium text-muted underline hover:text-foreground"
            >
              Vaciar
            </button>
          </div>

          <div className="divide-y divide-border rounded-lg border border-border bg-background">
            {items.map((x) => (
              <div key={`${x.id}:${x.option ?? ""}`} className="flex gap-4 p-4">
                <div className="h-16 w-16 rounded-lg bg-surface-2" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{x.name}</div>
                      {x.option ? (
                        <div className="mt-0.5 text-xs text-muted">{x.option}</div>
                      ) : null}
                      <div className="mt-2 text-xs text-muted">{formatMoney(x.priceCents)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart({ id: x.id, option: x.option })}
                      className="text-xs font-medium text-muted underline hover:text-foreground"
                    >
                      Quitar
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-border bg-surface">
                      <button
                        type="button"
                        className="h-9 w-9 text-sm"
                        onClick={() => setQty({ id: x.id, option: x.option }, Math.max(1, x.qty - 1))}
                        aria-label="Disminuir"
                      >
                        −
                      </button>
                      <div className="w-10 text-center text-sm font-medium">{x.qty}</div>
                      <button
                        type="button"
                        className="h-9 w-9 text-sm"
                        onClick={() => setQty({ id: x.id, option: x.option }, x.qty + 1)}
                        aria-label="Aumentar"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-sm font-semibold">
                      {formatMoney(x.priceCents * x.qty)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border bg-background p-4">
            <div className="text-sm font-medium text-muted">Subtotal</div>
            <div className="text-sm font-semibold">{formatMoney(subtotalCents)}</div>
          </div>

          <Link
            href="/checkout"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-brand px-5 text-sm font-medium text-white transition hover:bg-brand-2"
          >
            Continuar al pago
          </Link>
          <p className="text-xs text-muted">
            El pago con tarjeta (Stripe) se integra en el siguiente paso.
          </p>
        </div>
      )}
    </div>
  );
}
