import type { Product } from "../types";

const KEY = "menu-digital:menu:v1";

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Partial<Product>;
  return (
    typeof p.id === "string" &&
    typeof p.category === "string" &&
    typeof p.name === "string" &&
    typeof p.description === "string" &&
    typeof p.price === "number"
  );
}

export function saveMenu(products: Product[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(products));
  } catch {
    // Si no se puede guardar, la app sigue funcionando
  }
}

export function loadMenu(): Product[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return null;
    const products = data.filter(isProduct);
    return products.length > 0 ? products : null;
  } catch {
    return null;
  }
}