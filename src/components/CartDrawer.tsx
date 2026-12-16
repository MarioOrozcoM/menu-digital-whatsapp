import { useEffect, useRef } from "react";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/format";
import { CheckoutForm } from "./CheckoutForm";
import { QuantityStepper } from "./QuantityStepper";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { items, total, increment, decrement, remove, setNote, clear } = useCart();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="titulo-pedido"
      className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[90vh] w-full max-w-none overflow-hidden rounded-t-2xl bg-neutral-900 text-neutral-100 backdrop:bg-black/70 sm:mx-auto sm:max-w-xl"
    >
      <div className="max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-800 bg-neutral-900 p-4">
          <h2 id="titulo-pedido" className="text-xl font-extrabold">Tu pedido</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-neutral-300 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            Cerrar
          </button>
        </div>

        {items.length === 0 ? (
          <p className="p-6 text-center text-neutral-300">Tu pedido está vacío. Agrega algo del menú.</p>
        ) : (
          <>
            <ul className="divide-y divide-neutral-800 px-4">
              {items.map(({ product, quantity, note }) => (
                <li key={product.id} className="py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-bold">{product.name}</p>
                    <p className="shrink-0 font-bold text-amber-400">
                      {formatPrice(product.price * quantity)}
                    </p>
                  </div>
                  <p className="text-sm text-neutral-400">{formatPrice(product.price)} c/u</p>

                  <div className="mt-3 flex items-center justify-between gap-4">
                    <QuantityStepper
                      name={product.name}
                      quantity={quantity}
                      onIncrement={() => increment(product.id)}
                      onDecrement={() => decrement(product.id)}
                    />
                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      className="text-sm text-red-400 underline hover:text-red-300"
                    >
                      Quitar
                    </button>
                  </div>

                  <label className="mt-3 block text-sm text-neutral-300">
                    Nota para {product.name}
                    <input
                      type="text"
                      value={note}
                      maxLength={100}
                      onChange={(event) => setNote(product.id, event.target.value)}
                      placeholder="Ej: sin cebolla, bien asada"
                      className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-base text-white placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-amber-400"
                    />
                  </label>
                </li>
              ))}
            </ul>

            <div className="border-t border-neutral-800 p-4">
              <div className="flex items-center justify-between text-lg font-extrabold">
                <span>Total</span>
                <span className="text-amber-400">{formatPrice(total)}</span>
              </div>
              <p className="mt-1 text-sm text-neutral-400">El domicilio se confirma por WhatsApp.</p>
              <button
                type="button"
                onClick={clear}
                className="mt-3 text-sm text-neutral-400 underline hover:text-neutral-200"
              >
                Vaciar pedido
              </button>
            </div>

            <CheckoutForm items={items} />
          </>
        )}
      </div>
    </dialog>
  );
}