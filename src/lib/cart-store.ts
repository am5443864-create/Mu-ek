export type CartItem = {
  id: string;
  slug: string;
  name: string;
  priceCents: number;
  imageUrl?: string;
  qty: number;
  option?: string;
};

const KEY = "cart.v1";

type Listener = () => void;

const EMPTY: CartItem[] = [];

let hydrated = false;
let state: CartItem[] = EMPTY;

function safeParse(value: string | null): CartItem[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((x) => x as Partial<CartItem>)
      .filter((x) => typeof x.id === "string" && typeof x.qty === "number")
      .map((x) => ({
        id: x.id!,
        slug: x.slug ?? "",
        name: x.name ?? "",
        priceCents: x.priceCents ?? 0,
        imageUrl: x.imageUrl,
        qty: Math.max(1, Math.floor(x.qty!)),
        option: x.option,
      }));
  } catch {
    return [];
  }
}

function ensureHydrated() {
  if (hydrated) return;
  hydrated = true;
  if (typeof window === "undefined") {
    state = EMPTY;
    return;
  }
  state = safeParse(window.localStorage.getItem(KEY));
}

function persist(next: CartItem[]) {
  state = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
}

const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) l();
}

export function subscribe(listener: Listener) {
  ensureHydrated();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    const next = safeParse(e.newValue);
    state = next;
    emit();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function getSnapshot() {
  ensureHydrated();
  return state;
}

export function getServerSnapshot() {
  return EMPTY;
}

export function addToCart(item: Omit<CartItem, "qty"> & { qty?: number }) {
  ensureHydrated();
  const items = state;
  const qty = Math.max(1, Math.floor(item.qty ?? 1));
  const key = `${item.id}:${item.option ?? ""}`;

  const next = items.slice();
  const index = next.findIndex((x) => `${x.id}:${x.option ?? ""}` === key);
  if (index >= 0) {
    next[index] = { ...next[index], qty: next[index].qty + qty };
  } else {
    next.push({ ...item, qty });
  }

  persist(next);
  emit();
}

export function setQty(itemKey: { id: string; option?: string }, qty: number) {
  ensureHydrated();
  const nextQty = Math.max(1, Math.floor(qty));
  const key = `${itemKey.id}:${itemKey.option ?? ""}`;
  const items = state.map((x) =>
    `${x.id}:${x.option ?? ""}` === key ? { ...x, qty: nextQty } : x
  );
  persist(items);
  emit();
}

export function removeFromCart(itemKey: { id: string; option?: string }) {
  ensureHydrated();
  const key = `${itemKey.id}:${itemKey.option ?? ""}`;
  const items = state.filter((x) => `${x.id}:${x.option ?? ""}` !== key);
  persist(items);
  emit();
}

export function clearCart() {
  ensureHydrated();
  persist(EMPTY);
  emit();
}
