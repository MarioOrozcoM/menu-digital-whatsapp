import { describe, expect, it } from "vitest";
import { parseCSV } from "./csv";
import { rowsToProducts } from "./menu";

describe("parseCSV", () => {
  it("lee filas simples", () => {
    expect(parseCSV("a,b\n1,2")).toEqual([["a", "b"], ["1", "2"]]);
  });

  it("respeta las comas dentro de comillas", () => {
    expect(parseCSV('a,b\n"x, y",2')).toEqual([["a", "b"], ["x, y", "2"]]);
  });

  it("interpreta comillas escapadas", () => {
    expect(parseCSV('a\n"dice ""hola"""')).toEqual([["a"], ['dice "hola"']]);
  });

  it("acepta saltos de línea de Windows", () => {
    expect(parseCSV("a,b\r\n1,2\r\n")).toEqual([["a", "b"], ["1", "2"]]);
  });

  it("ignora las líneas vacías", () => {
    expect(parseCSV("a\n\n1")).toEqual([["a"], ["1"]]);
  });

  it("acepta saltos de línea dentro de comillas", () => {
    expect(parseCSV('a\n"l1\nl2"')).toEqual([["a"], ["l1\nl2"]]);
  });
});

describe("rowsToProducts", () => {
  const header = ["categoria", "nombre", "descripcion", "precio", "disponible"];

  it("devuelve solo los productos disponibles", () => {
    const products = rowsToProducts([
      header,
      ["Hamburguesas", "Clásica", "Con tocineta", "25000", "si"],
      ["Bebidas", "Agua", "", "5000", "no"],
    ]);
    expect(products.map((p) => p.name)).toEqual(["Clásica"]);
  });

  it("acepta 'sí' con tilde y en mayúsculas", () => {
    const products = rowsToProducts([header, ["Bebidas", "Gaseosa", "", "6000", "SÍ"]]);
    expect(products).toHaveLength(1);
  });

  it("limpia el precio de puntos y símbolos", () => {
    const [product] = rowsToProducts([header, ["Bebidas", "Gaseosa", "", "$ 6.000", "si"]]);
    expect(product.price).toBe(6000);
  });

  it("descarta productos con precio inválido o sin nombre", () => {
    const products = rowsToProducts([
      header,
      ["Bebidas", "Sin precio", "", "abc", "si"],
      ["Bebidas", "", "", "5000", "si"],
    ]);
    expect(products).toEqual([]);
  });

  it("arma el id con categoría y nombre", () => {
    const [product] = rowsToProducts([header, ["Bebidas", "Agua", "", "5000", "si"]]);
    expect(product.id).toBe("Bebidas-Agua");
  });

  it("no depende del orden de las columnas", () => {
    const [product] = rowsToProducts([
      ["disponible", "nombre", "categoria", "precio", "descripcion"],
      ["si", "Agua", "Bebidas", "5000", "Fría"],
    ]);
    expect(product).toMatchObject({ name: "Agua", category: "Bebidas", price: 5000, description: "Fría" });
  });

  it("devuelve una lista vacía si no hay filas", () => {
    expect(rowsToProducts([])).toEqual([]);
  });
});