import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/format";

export function CartBar({ onOpen }: { onOpen: () => void }) {
  const { count, total } = useCart();
  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 p-4">
      <button
        type="button"
        onClick={onOpen}
        className="mx-auto flex w-full max-w-3xl items-center justify-between rounded-xl bg-red-600 px-5 py-4 font-bold text-white shadow-lg hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        <span>
          Ver pedido · {count} {count === 1 ? "producto" : "productos"}
        </span>
        <span>{formatPrice(total)}</span>
      </button>
    </div>
  );
}