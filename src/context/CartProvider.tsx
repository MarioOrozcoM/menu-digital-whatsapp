import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import { cartReducer, getCount, getTotal } from "../lib/cart";
import { loadCart, saveCart } from "../lib/storage";
import type { Product } from "../types";
import { CartContext } from "./cart-context";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const actions = useMemo(
    () => ({
      add: (product: Product) => dispatch({ type: "add", product }),
      increment: (id: string) => dispatch({ type: "increment", id }),
      decrement: (id: string) => dispatch({ type: "decrement", id }),
      remove: (id: string) => dispatch({ type: "remove", id }),
      setNote: (id: string, note: string) => dispatch({ type: "setNote", id, note }),
      sync: (products: Product[]) => dispatch({ type: "sync", products }),
      clear: () => dispatch({ type: "clear" }),
    }),
    []
  );

  const value = useMemo(
    () => ({ items, total: getTotal(items), count: getCount(items), ...actions }),
    [items, actions]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}