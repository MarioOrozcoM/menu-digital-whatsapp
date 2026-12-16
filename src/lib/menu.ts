//Convertir las filas en productos trayendo la info del google sheets

import { CONFIG } from "../config";
import type { Product } from "../types";
import { parseCSV } from "./csv";

export function rowsToProducts(rows: string[][]): Product[] {
  const [header, ...data] = rows;
  if (!header) return [];
  const names = header.map((h) => h.trim().toLowerCase());
  const col = (name: string) => names.indexOf(name);

  const iCategory = col("categoria");
  const iName = col("nombre");
  const iDescription = col("descripcion");
  const iPrice = col("precio");
  const iAvailable = col("disponible");

  return data
    .filter((row) => ["si", "sí"].includes((row[iAvailable] ?? "").trim().toLowerCase()))
    .map((row) => ({
      id: `${row[iCategory]}-${row[iName]}`.trim(),
      category: (row[iCategory] ?? "").trim(),
      name: (row[iName] ?? "").trim(),
      description: (row[iDescription] ?? "").trim(),
      price: Number((row[iPrice] ?? "").replace(/\D/g, "")),
    }))
    .filter((p) => p.name !== "" && p.price > 0);
}

export async function fetchMenu(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(CONFIG.sheetUrl, { signal });
  if (!response.ok) throw new Error(`Error al cargar el menú: ${response.status}`);
  return rowsToProducts(parseCSV(await response.text()));
}