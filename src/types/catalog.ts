
export type CategoryFilter = "all" | string;

export type ProductSort = "newest" | "price_asc" | "price_desc";

export interface Category {
  readonly id: string;
  readonly label: string;
  readonly slug: string;
  readonly description?: string;
}

export interface Pagination {
  readonly page: number;
  readonly limit: number;
  readonly total: number;
  readonly totalPages: number;
}

export interface ProductListResult {
  readonly products: readonly ProductDetails[];
  readonly pagination: Pagination;
}

export interface CategoryTab {
  readonly value: CategoryFilter;
  readonly label: string;
}

export interface Seller {
  readonly id: string;
  readonly name: string;
  readonly craft: string;
  readonly location: string;
  readonly bio: string;
}

export interface ProductSpecifications {
  readonly material: string;
  readonly dimensions: string;
  readonly color: string;
}

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly categoryId: string;
  readonly price: number;
  readonly shortDescription: string;
  readonly description: string;
  readonly images: readonly [string, ...string[]];
  readonly imageAlt: string;
  readonly stock: number;
  readonly specifications: ProductSpecifications;
  readonly sellerId: string;
  readonly featured: boolean;
}

export interface ProductDetails {
  readonly product: Product;
  readonly category: Category;
  readonly seller: Seller;
}

export interface ProductTabGroup extends CategoryTab {
  readonly products: readonly ProductDetails[];
}

export interface DeliveryInformation {
  readonly insideDhaka: string;
  readonly outsideDhaka: string;
  readonly dispatch: string;
  readonly returns: string;
}
