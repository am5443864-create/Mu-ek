"use client";

import { useMemo, useState } from "react";

import { addToCart } from "@/lib/cart-store";

export default function AddToCartButton({
  product,
  option,
  className,
}: {
  product: {
    id: string;
    slug: string;
    name: string;
    priceCents: number;
    imageUrl?: string;
  };
  option?: string;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);

  const label = useMemo(() => {
    if (busy) return "Agregando…";
    return "Agregar";
  }, [busy]);

  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => {
        setBusy(true);
        addToCart({ ...product, option, qty: 1 });
        window.setTimeout(() => setBusy(false), 250);
      }}
      className={`inline-flex items-center justify-center transition disabled:opacity-60 ${
        className ??
        "h-10 rounded-lg bg-brand px-4 text-sm font-medium text-white hover:bg-brand-2"
      }`}
    >
      {label}
    </button>
  );
}
