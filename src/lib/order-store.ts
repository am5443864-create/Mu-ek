import type { CartItem } from "@/lib/cart-store";

export type OrderCarrier = "DHL" | "FedEx" | "Otro";

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotalCents: number;
  carrier: OrderCarrier;
  trackingCode: string;
};

const KEY = "orders.v1";
const MAX_ORDERS = 25;

function safeParse(value: string | null): Order[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as Order[];
  } catch {
    return [];
  }
}

function read(): Order[] {
  if (typeof window === "undefined") return [];
  return safeParse(window.localStorage.getItem(KEY));
}

function write(next: Order[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(next));
}

function makeId() {
  return `ord_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function makeTrackingCode() {
  return `MNK-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;
}

export function createOrder(params: {
  items: CartItem[];
  subtotalCents: number;
  carrier?: OrderCarrier;
}): Order {
  const order: Order = {
    id: makeId(),
    createdAt: new Date().toISOString(),
    items: params.items,
    subtotalCents: params.subtotalCents,
    carrier: params.carrier ?? "Otro",
    trackingCode: makeTrackingCode(),
  };

  const prev = read();
  const next = [order, ...prev].slice(0, MAX_ORDERS);
  write(next);
  return order;
}

export function listOrders(): Order[] {
  return read();
}

export function getOrderById(id: string): Order | null {
  return read().find((o) => o.id === id) ?? null;
}
