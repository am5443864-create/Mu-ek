"use client";

import { useMemo, useSyncExternalStore } from "react";

import {
  addToCart,
  clearCart,
  getServerSnapshot,
  getSnapshot,
  removeFromCart,
  setQty,
  subscribe,
} from "@/lib/cart-store";

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return useMemo(() => {
    const count = items.reduce((acc, x) => acc + x.qty, 0);
    const subtotalCents = items.reduce((acc, x) => acc + x.qty * x.priceCents, 0);

    return {
      items,
      count,
      subtotalCents,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
    };
  }, [items]);
}
