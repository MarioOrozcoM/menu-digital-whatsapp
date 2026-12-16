import type { CartItem, OrderForm } from "../types";
import { getTotal } from "./cart";
import { formatPrice } from "./format";

export type OrderErrors = Partial<Record<"items" | "name" | "address", string>>;

export function validateOrder(items: CartItem[], form: OrderForm): OrderErrors {
  const errors: OrderErrors = {};
  if (items.length === 0) errors.items = "Agrega al menos un producto.";
  if (form.name.trim().length < 2) errors.name = "Escribe tu nombre.";
  if (form.delivery === "domicilio" && form.address.trim().length < 5) {
    errors.address = "Escribe la dirección de entrega.";
  }
  return errors;
}

// Una sola línea y sin símbolos que WhatsApp interpreta como formato
const clean = (text: string) => text.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim();

export function buildOrderMessage(
  businessName: string,
  items: CartItem[],
  form: OrderForm
): string {
  const lines: string[] = [`*Nuevo pedido - ${businessName}*`, ""];

  lines.push(`*Cliente:* ${clean(form.name)}`);
  lines.push(
    form.delivery === "domicilio"
      ? `*Entrega:* Domicilio - ${clean(form.address)}`
      : "*Entrega:* Recoger en el local"
  );
  lines.push(
    form.payment === "efectivo"
      ? "*Pago:* Efectivo"
      : "*Pago:* Transferencia (por favor envíame los datos de la cuenta)"
  );

  lines.push("", "*Pedido:*");
  for (const { product, quantity, note } of items) {
    lines.push(`• ${quantity} x ${product.name} - ${formatPrice(product.price * quantity)}`);
    if (clean(note)) lines.push(`   Nota: ${clean(note)}`);
  }

  lines.push("", `*Total productos:* ${formatPrice(getTotal(items))}`);
  if (form.delivery === "domicilio") {
    lines.push("_El valor del domicilio se confirma aparte._");
  }
  if (clean(form.comments)) lines.push("", `*Comentarios:* ${clean(form.comments)}`);

  return lines.join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}