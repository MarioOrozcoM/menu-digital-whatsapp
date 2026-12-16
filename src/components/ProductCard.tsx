import { formatPrice } from "../lib/format";
import type { Product } from "../types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-bold text-white">{product.name}</h2>
        <p className="shrink-0 font-bold text-amber-400">{formatPrice(product.price)}</p>
      </div>
      {product.description && (
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">{product.description}</p>
      )}
    </article>
  );
}