import { useEffect, useState } from "react";
import { CartBar } from "./components/CartBar";
import { CartDrawer } from "./components/CartDrawer";
import { CategoryTabs } from "./components/CategoryTabs";
import { ProductCard } from "./components/ProductCard";
import { CONFIG } from "./config";
import { useCart } from "./hooks/useCart";
import { useMenu } from "./hooks/useMenu";

export default function App() {
  const menu = useMenu();
  const { sync } = useCart();
  const [selected, setSelected] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (menu.status === "ready") sync(menu.products);
  }, [menu, sync]);

  const products = menu.status === "ready" ? menu.products : [];
  const categories = [...new Set(products.map((p) => p.category))];
  const active = selected ?? categories[0];
  const visible = products.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b-4 border-red-600 bg-neutral-900 px-4 py-6 text-center">
        <h1 className="text-2xl font-extrabold text-white">
          {CONFIG.businessName}
        </h1>
        <p className="text-sm text-neutral-300">
          Arma tu pedido y envíalo por WhatsApp
        </p>
      </header>

      {menu.status === "ready" && menu.offline && (
        <p
          role="status"
          className="bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-neutral-950"
        >
          Sin conexión: mostrando el último menú guardado. Los precios pueden
          haber cambiado.
        </p>
      )}

      {menu.status === "loading" && (
        <p role="status" className="p-6 text-center text-neutral-300">
          Cargando el menú...
        </p>
      )}

      {menu.status === "error" && (
        <p role="alert" className="p-6 text-center text-red-400">
          No pudimos cargar el menú. Revisa tu conexión e intenta de nuevo.
        </p>
      )}

      {menu.status === "ready" && categories.length === 0 && (
        <p className="p-6 text-center text-neutral-300">
          No hay productos disponibles por ahora.
        </p>
      )}

      {categories.length > 0 && (
        <>
          <CategoryTabs
            categories={categories}
            active={active}
            onSelect={setSelected}
          />
          <main className="mx-auto grid max-w-3xl gap-3 p-4 pb-28 sm:grid-cols-2">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </main>
        </>
      )}

      <CartBar onOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
