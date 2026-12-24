import type { ProductSort } from "@/types/catalog";

export const PRODUCT_PAGE_SIZE = 12;

export const PRODUCT_SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
] as const satisfies readonly {
  readonly value: ProductSort;
  readonly label: string;
}[];

export const DEFAULT_PRODUCT_SORT: ProductSort = "newest";
