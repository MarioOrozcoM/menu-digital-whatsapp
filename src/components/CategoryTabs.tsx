interface Props {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export function CategoryTabs({ categories, active, onSelect }: Props) {
  return (
    <nav
      aria-label="Categorías del menú"
      className="sticky top-0 z-10 flex gap-2 overflow-x-auto bg-neutral-950/95 px-4 py-3 backdrop-blur"
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={category === active}
          onClick={() => onSelect(category)}
          className={`cursor-pointer shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
            category === active
              ? "bg-amber-400 text-neutral-950"
              : "bg-neutral-800 text-neutral-200 hover:bg-neutral-700"
          }`}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}