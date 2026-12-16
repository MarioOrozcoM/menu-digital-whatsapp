import { describe, expect, it } from "vitest";
import { cartReducer, getCount, getTotal, MAX_QUANTITY } from "./cart";
import type { CartItem, Product } from "../types";

const clasica: Product = {
  id: "Hamburguesas-Clásica",
  category: "Hamburguesas",
  name: "Clásica",
  description: "",
  price: 25000,
};
const limonada: Product = {
  id: "Bebidas-Limonada natural",
  category: "Bebidas",
  name: "Limonada natural",
  description: "",
  price: 6000,
};

const add = (state: CartItem[], product: Product) =>
  cartReducer(state, { type: "add", product });

describe("cartReducer", () => {
  it("agrega un producto nuevo con cantidad 1", () => {
    expect(add([], clasica)).toEqual([{ product: clasica, quantity: 1, note: "" }]);
  });

  it("suma la cantidad si el producto ya está en el pedido", () => {
    const state = add(add([], clasica), clasica);
    expect(state).toHaveLength(1);
    expect(state[0].quantity).toBe(2);
  });

  it("no supera la cantidad máxima", () => {
    let state = add([], clasica);
    for (let i = 0; i < MAX_QUANTITY + 5; i++) state = add(state, clasica);
    expect(state[0].quantity).toBe(MAX_QUANTITY);
  });

  it("baja la cantidad en 1", () => {
    const state = cartReducer(add(add([], clasica), clasica), {
      type: "decrement",
      id: clasica.id,
    });
    expect(state[0].quantity).toBe(1);
  });

  it("elimina el producto cuando la cantidad llega a 0", () => {
    const state = cartReducer(add([], clasica), { type: "decrement", id: clasica.id });
    expect(state).toEqual([]);
  });

  it("quita un producto sin afectar a los demás", () => {
    const state = cartReducer(add(add([], clasica), limonada), {
      type: "remove",
      id: clasica.id,
    });
    expect(state.map((item) => item.product.id)).toEqual([limonada.id]);
  });

  it("guarda la nota solo en el producto indicado", () => {
    const state = cartReducer(add(add([], clasica), limonada), {
      type: "setNote",
      id: clasica.id,
      note: "sin cebolla",
    });
    expect(state[0].note).toBe("sin cebolla");
    expect(state[1].note).toBe("");
  });

  it("no modifica el estado anterior", () => {
    const before = add([], clasica);
    const snapshot = structuredClone(before);
    cartReducer(before, { type: "increment", id: clasica.id });
    expect(before).toEqual(snapshot);
  });

  it("sync quita lo que ya no está disponible y actualiza precios", () => {
    const state = add(add(add([], clasica), clasica), limonada);
    const synced = cartReducer(state, {
      type: "sync",
      products: [{ ...clasica, price: 27000 }],
    });
    expect(synced).toHaveLength(1);
    expect(synced[0].product.price).toBe(27000);
    expect(synced[0].quantity).toBe(2);
  });

  it("clear vacía el pedido", () => {
    expect(cartReducer(add([], clasica), { type: "clear" })).toEqual([]);
  });
});

describe("totales", () => {
  const state = add(add(add([], clasica), clasica), limonada);

  it("calcula el total", () => {
    expect(getTotal(state)).toBe(25000 * 2 + 6000);
  });

  it("cuenta las unidades", () => {
    expect(getCount(state)).toBe(3);
  });

  it("un pedido vacío vale 0", () => {
    expect(getTotal([])).toBe(0);
    expect(getCount([])).toBe(0);
  });
});