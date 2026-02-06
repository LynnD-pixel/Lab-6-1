import { Product } from "../models/Product.js";

export type SortMode = "price" | "name";

export function sortProducts(products: Product[], mode: SortMode): Product[] {
  const copy = [...products];

  if (mode === "price") {
    copy.sort((a, b) => a.getPrice() - b.getPrice());
  } else {
    copy.sort((a, b) => a.getName().localeCompare(b.getName()));
  }

  return copy;
}