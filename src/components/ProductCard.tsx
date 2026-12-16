import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/format";
import { getQuantity } from "../lib/cart";
import type { Product } from "../types";
import { QuantityStepper } from "./QuantityStepper";

export function ProductCard({ product }: { product: Product }) {
  const { items, add, increment, decrement } = useCart();
  const quantity = getQuantity(items, product.id);

  return (
    <article className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900 p-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-bold text-white">{product.name}</h2>
        <p className="shrink-0 font-bold text-amber-400">{formatPrice(product.price)}</p>
      </div>
      {product.description && (
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">{product.description}</p>
      )}
      <div className="mt-auto flex justify-end pt-4">
        {quantity === 0 ? (
          <button
            type="button"
            onClick={() => add(product)}
            className="rounded-full bg-amber-400 px-5 py-2 font-bold text-neutral-950 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Agregar
          </button>
        ) : (
          <QuantityStepper
            name={product.name}
            quantity={quantity}
            onIncrement={() => increment(product.id)}
            onDecrement={() => decrement(product.id)}
          />
        )}
      </div>
    </article>
  );
}