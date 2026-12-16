import { useEffect, useState } from "react";
import { fetchMenu } from "../lib/menu";
import { loadMenu, saveMenu } from "../lib/menuCache";
import type { Product } from "../types";

export type MenuState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; products: Product[]; offline: boolean };

export function useMenu(): MenuState {
  const [state, setState] = useState<MenuState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    fetchMenu(controller.signal)
      .then((products) => {
        saveMenu(products);
        setState({ status: "ready", products, offline: false });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        const saved = loadMenu();
        setState(
          saved
            ? { status: "ready", products: saved, offline: true }
            : { status: "error" }
        );
      });

    return () => controller.abort();
  }, []);

  return state;
}