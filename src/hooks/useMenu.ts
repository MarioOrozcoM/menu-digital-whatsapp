import { useEffect, useState } from "react";
import { fetchMenu } from "../lib/menu";
import type { Product } from "../types";

export type MenuState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; products: Product[] };

export function useMenu(): MenuState {
  const [state, setState] = useState<MenuState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetchMenu(controller.signal)
      .then((products) => setState({ status: "ready", products }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setState({ status: "error" });
      });
    return () => controller.abort();
  }, []);

  return state;
}