import { useState, type FormEvent } from "react";
import { CONFIG } from "../config";
import { buildOrderMessage, buildWhatsAppUrl, validateOrder, type OrderErrors } from "../lib/order";
import type { CartItem, DeliveryType, OrderForm, PaymentMethod } from "../types";

const initialForm: OrderForm = {
  name: "",
  delivery: "domicilio",
  address: "",
  payment: "efectivo",
  comments: "",
};

const deliveryOptions: { value: DeliveryType; label: string }[] = [
  { value: "domicilio", label: "Domicilio" },
  { value: "recoger", label: "Recoger en el local" },
];

const paymentOptions: { value: PaymentMethod; label: string }[] = [
  { value: "efectivo", label: "Efectivo" },
  { value: "transferencia", label: "Transferencia" },
];

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-base text-white placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-amber-400";

export function CheckoutForm({ items }: { items: CartItem[] }) {
  const [form, setForm] = useState<OrderForm>(initialForm);
  const [errors, setErrors] = useState<OrderErrors>({});

  const update = <K extends keyof OrderForm>(key: K, value: OrderForm[K]) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateOrder(items, form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const message = buildOrderMessage(CONFIG.businessName, items, form);
    window.open(buildWhatsAppUrl(CONFIG.whatsappNumber, message), "_blank", "noopener");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 border-t border-neutral-800 p-4">
      <h3 className="text-lg font-extrabold">Tus datos</h3>

      <label className="block text-sm text-neutral-300">
        Nombre
        <input
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "error-nombre" : undefined}
          className={inputClass}
        />
        {errors.name && (
          <span id="error-nombre" role="alert" className="mt-1 block text-red-400">
            {errors.name}
          </span>
        )}
      </label>

      <fieldset>
        <legend className="text-sm text-neutral-300">¿Cómo lo recibes?</legend>
        <div className="mt-1 flex flex-wrap gap-4">
          {deliveryOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-2">
              <input
                type="radio"
                name="delivery"
                value={option.value}
                checked={form.delivery === option.value}
                onChange={() => update("delivery", option.value)}
                className="accent-amber-400"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {form.delivery === "domicilio" && (
        <label className="block text-sm text-neutral-300">
          Dirección
          <input
            type="text"
            autoComplete="street-address"
            value={form.address}
            onChange={(event) => update("address", event.target.value)}
            placeholder="Barrio, calle, número, referencias"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "error-direccion" : undefined}
            className={inputClass}
          />
          {errors.address && (
            <span id="error-direccion" role="alert" className="mt-1 block text-red-400">
              {errors.address}
            </span>
          )}
        </label>
      )}

      <fieldset>
        <legend className="text-sm text-neutral-300">Forma de pago</legend>
        <div className="mt-1 flex flex-wrap gap-4">
          {paymentOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value={option.value}
                checked={form.payment === option.value}
                onChange={() => update("payment", option.value)}
                className="accent-amber-400"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block text-sm text-neutral-300">
        Comentarios (opcional)
        <textarea
          rows={2}
          maxLength={200}
          value={form.comments}
          onChange={(event) => update("comments", event.target.value)}
          placeholder="Ej: pago con billete de 100.000"
          className={inputClass}
        />
      </label>

      {errors.items && (
        <p role="alert" className="text-red-400">{errors.items}</p>
      )}

      <button
        type="submit"
        className="w-full rounded-xl bg-green-600 px-5 py-4 text-lg font-bold text-white hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        Enviar pedido por WhatsApp
      </button>
    </form>
  );
}