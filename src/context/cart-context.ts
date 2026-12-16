import { createContext } from "react";
import type { CartItem, Product } from "../types";

export interface CartContextValue {
  items: CartItem[];
  total: number;
  count: number;
  add: (product: Product) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  setNote: (id: string, note: string) => void;
  sync: (products: Product[]) => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);