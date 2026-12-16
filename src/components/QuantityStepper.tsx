interface Props {
  name: string;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const buttonClass =
  "flex h-10 w-10 items-center justify-center rounded-full bg-neutral-700 text-xl font-bold text-white hover:bg-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";

export function QuantityStepper({ name, quantity, onIncrement, onDecrement }: Props) {
  return (
    <div className="flex items-center gap-3">
      <button type="button" aria-label={`Quitar una unidad de ${name}`} onClick={onDecrement} className={buttonClass}>
        −
      </button>
      <span aria-live="polite" className="min-w-6 text-center font-bold text-white">
        {quantity}
      </span>
      <button type="button" aria-label={`Agregar una unidad de ${name}`} onClick={onIncrement} className={buttonClass}>
        +
      </button>
    </div>
  );
}