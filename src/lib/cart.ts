import type { CartItem, Product } from "../types";

export const MAX_QUANTITY = 20;

export type CartAction =
  | { type: "add"; product: Product }
  | { type: "increment"; id: string }
  | { type: "decrement"; id: string }
  | { type: "remove"; id: string }
  | { type: "setNote"; id: string; note: string }
  | { type: "sync"; products: Product[] }
  | { type: "clear" };

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "add": {
      const exists = state.some((item) => item.product.id === action.product.id);
      if (!exists) return [...state, { product: action.product, quantity: 1, note: "" }];
      return cartReducer(state, { type: "increment", id: action.product.id });
    }
    case "increment":
      return state.map((item) =>
        item.product.id === action.id
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
          : item
      );
    case "decrement":
      return state
        .map((item) =>
          item.product.id === action.id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
    case "remove":
      return state.filter((item) => item.product.id !== action.id);
    case "setNote":
      return state.map((item) =>
        item.product.id === action.id ? { ...item, note: action.note } : item
      );
    case "sync": {
      // Quita lo que ya no está disponible y actualiza nombres y precios con los de la hoja
      const current = new Map(action.products.map((p) => [p.id, p]));
      return state.flatMap((item) => {
        const product = current.get(item.product.id);
        return product ? [{ ...item, product }] : [];
      });
    }
    case "clear":
      return [];
  }
}

export const getTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

export const getCount = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);

export const getQuantity = (items: CartItem[], id: string) =>
  items.find((item) => item.product.id === id)?.quantity ?? 0;