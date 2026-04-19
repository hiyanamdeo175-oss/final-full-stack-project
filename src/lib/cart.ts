import { useEffect, useState, useSyncExternalStore } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  emoji: string;
  unit: string;
  qty: number;
  image_url?: string | null;
};

const KEY = "berry_cart_v1";
let items: CartItem[] = [];
const listeners = new Set<() => void>();

function load() {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(KEY);
    items = raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    items = [];
  }
}
load();

function persist() {
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(items));
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export const cart = {
  add(item: Omit<CartItem, "qty">, qty = 1) {
    const existing = items.find((i) => i.id === item.id);
    if (existing) existing.qty += qty;
    else items.push({ ...item, qty });
    persist();
  },
  remove(id: string) {
    items = items.filter((i) => i.id !== id);
    persist();
  },
  setQty(id: string, qty: number) {
    if (qty <= 0) return cart.remove(id);
    const it = items.find((i) => i.id === id);
    if (it) it.qty = qty;
    persist();
  },
  clear() {
    items = [];
    persist();
  },
  get items() {
    return items;
  },
};

export function useCart() {
  const snap = useSyncExternalStore(
    subscribe,
    () => items,
    () => items,
  );
  // Avoid SSR/CSR hydration mismatch — show empty cart until mounted
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const safe = mounted ? snap : [];
  const subtotal = safe.reduce((s, i) => s + i.price * i.qty, 0);
  const count = safe.reduce((s, i) => s + i.qty, 0);
  return { items: safe, subtotal, count };
}
