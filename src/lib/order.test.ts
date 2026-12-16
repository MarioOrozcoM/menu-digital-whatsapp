import { describe, expect, it } from "vitest";
import { buildOrderMessage, buildWhatsAppUrl, validateOrder } from "./order";
import type { CartItem, OrderForm } from "../types";

const items: CartItem[] = [
  {
    product: { id: "h-1", category: "Hamburguesas", name: "Clásica", description: "", price: 25000 },
    quantity: 2,
    note: "sin *cebolla*",
  },
  {
    product: { id: "b-1", category: "Bebidas", name: "Limonada natural", description: "", price: 6000 },
    quantity: 1,
    note: "",
  },
];

const form: OrderForm = {
  name: "Mario",
  delivery: "domicilio",
  address: "Calle 10 # 5-20, Jordán",
  payment: "efectivo",
  comments: "",
};

describe("validateOrder", () => {
  it("acepta un pedido completo", () => {
    expect(validateOrder(items, form)).toEqual({});
  });

  it("exige al menos un producto", () => {
    expect(validateOrder([], form).items).toBeDefined();
  });

  it("exige un nombre", () => {
    expect(validateOrder(items, { ...form, name: " " }).name).toBeDefined();
  });

  it("exige dirección solo para domicilio", () => {
    expect(validateOrder(items, { ...form, address: "" }).address).toBeDefined();
    expect(validateOrder(items, { ...form, delivery: "recoger", address: "" })).toEqual({});
  });
});

describe("buildOrderMessage", () => {
  const message = buildOrderMessage("Comidas Rápidas Ibagué", items, form);

  it("incluye negocio, cliente y productos", () => {
    expect(message).toContain("Comidas Rápidas Ibagué");
    expect(message).toContain("Mario");
    expect(message).toContain("2 x Clásica");
    expect(message).toContain("1 x Limonada natural");
  });

  it("incluye el total de los productos", () => {
    expect(message).toContain("56.000");
  });

  it("incluye la dirección en un domicilio", () => {
    expect(message).toContain("Calle 10 # 5-20, Jordán");
  });

  it("quita los símbolos de formato de las notas", () => {
    expect(message).toContain("Nota: sin cebolla");
    expect(message).not.toContain("*cebolla*");
  });

  it("indica que se recoge en el local", () => {
    const pickup = buildOrderMessage("X", items, { ...form, delivery: "recoger" });
    expect(pickup).toContain("Recoger en el local");
    expect(pickup).not.toContain("Domicilio");
  });

  it("menciona la transferencia", () => {
    const transfer = buildOrderMessage("X", items, { ...form, payment: "transferencia" });
    expect(transfer).toContain("Transferencia");
  });

  it("agrega los comentarios solo si existen", () => {
    expect(message).not.toContain("Comentarios");
    const withComment = buildOrderMessage("X", items, { ...form, comments: "Billete de 100.000" });
    expect(withComment).toContain("Billete de 100.000");
  });
});

describe("buildWhatsAppUrl", () => {
  it("deja solo dígitos en el número y codifica el mensaje", () => {
    expect(buildWhatsAppUrl("+57 300 123 4567", "Hola mundo\nLínea 2")).toBe(
      "https://wa.me/573001234567?text=Hola%20mundo%0AL%C3%ADnea%202"
    );
  });
});