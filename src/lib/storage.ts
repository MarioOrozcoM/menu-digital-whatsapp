import type { CartItem } from "../types";

const STORAGE_KEY = "menu-digital:cart:v1";

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Partial<CartItem>;
  return (
    typeof item.quantity === "number" &&
    typeof item.note === "string" &&
    typeof item.product?.id === "string" &&
    typeof item.product.name === "string" &&
    typeof item.product.price === "number"
  );
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Si el almacenamiento está lleno, la app sigue funcionando sin guardar
  }
}