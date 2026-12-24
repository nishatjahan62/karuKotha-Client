import { apiFetch } from "@/lib/api";
import type {
  Category,
  Pagination,
  ProductDetails,
  ProductListResult,
  ProductSort,
  ProductSpecifications,
  ProductTabGroup,
} from "@/types/catalog";

interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
}

interface ApiSeller {
  id: string;
  name: string;
  shopName?: string | null;
  bio?: string | null;
  location?: string | null;
}

interface ApiProduct {
  id: string;
  name: string;
  description: string;
  price: string | number;
  stock: number;
  imageUrl: string | null;
  sellerId: string;
  categoryId: string;
  specifications?: Record<string, unknown> | null;
  category: ApiCategory;
  seller: ApiSeller;
}

interface ProductListResponse {
  products: ApiProduct[];
  pagination: Pagination;
}

interface CategoryListResponse {
  categories: ApiCategory[];
  pagination: Pagination;
}

export interface CatalogProductQuery {
  readonly page?: number;
  readonly limit?: number;
  readonly search?: string;
  readonly categoryId?: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly sort?: ProductSort;
}

function getSpecification(
  specifications: Record<string, unknown> | null | undefined,
  key: string,
): string {
  const value = specifications?.[key];

  return typeof value === "string" ? value : "Not specified";
}

function createShortDescription(description: string): string {
  const firstSentence = description.split(/[.!?]/)[0]?.trim();

  if (!firstSentence) {
    return description.slice(0, 120);
  }

  return firstSentence.length > 120
    ? `${firstSentence.slice(0, 117)}...`
    : firstSentence;
}

function mapCategory(category: ApiCategory): Category {
  return {
    id: category.id,
    label: category.name,
    slug: category.slug,
    description: category.description ?? undefined,
  };
}

function mapProduct(product: ApiProduct): ProductDetails {
  const specifications: ProductSpecifications = {
    material: getSpecification(product.specifications, "material"),
    dimensions: getSpecification(product.specifications, "dimensions"),
    color: getSpecification(product.specifications, "color"),
  };

  return {
    product: {
      id: product.id,
      name: product.name,
      categoryId: product.categoryId,
      price: Number(product.price),
      shortDescription: createShortDescription(product.description),
      description: product.description,
      images: [product.imageUrl ?? ""],
      imageAlt: product.name,
      stock: product.stock,
      specifications,
      sellerId: product.sellerId,
      featured: false,
    },
    category: mapCategory(product.category),
    seller: {
      id: product.seller.id,
      name: product.seller.name,
      craft: product.seller.shopName ?? "Independent artisan",
      location: product.seller.location ?? "Bangladesh",
      bio: product.seller.bio ?? "",
    },
  };
}

function buildProductQueryString(query: CatalogProductQuery): string {
  const params = new URLSearchParams();

  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.limit !== undefined) params.set("limit", String(query.limit));

  if (query.search?.trim()) params.set("search", query.search.trim());
  if (query.categoryId) params.set("categoryId", query.categoryId);
  if (query.minPrice !== undefined) {
    params.set("minPrice", String(query.minPrice));
  }
  if (query.maxPrice !== undefined) {
    params.set("maxPrice", String(query.maxPrice));
  }
  if (query.sort) params.set("sort", query.sort);

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

export async function getCategories(): Promise<Category[]> {
  const result = await apiFetch<CategoryListResponse>(
    "/categories?page=1&limit=100",
  );

  return result.categories.map(mapCategory);
}

export async function getProducts(
  query: CatalogProductQuery = {},
): Promise<ProductListResult> {
  const result = await apiFetch<ProductListResponse>(
    `/products${buildProductQueryString(query)}`,
  );

  return {
    products: result.products.map(mapProduct),
    pagination: result.pagination,
  };
}

export async function getProductById(id: string): Promise<ProductDetails> {
  const product = await apiFetch<ApiProduct>(
    `/products/${encodeURIComponent(id)}`,
  );

  return mapProduct(product);
}

export async function getCatalogGroups(): Promise<ProductTabGroup[]> {
  const [productResult, categoryResult] = await Promise.all([
    apiFetch<ProductListResponse>("/products?page=1&limit=100"),
    apiFetch<CategoryListResponse>("/categories?page=1&limit=100"),
  ]);

  const products = productResult.products.map(mapProduct);

  const allProductsGroup: ProductTabGroup = {
    value: "all",
    label: "All Products",
    products,
  };

  const categoryGroups: ProductTabGroup[] = categoryResult.categories.map(
    (category) => ({
      value: category.id,
      label: category.name,
      products: products.filter(
        (details) => details.product.categoryId === category.id,
      ),
    }),
  );

  return [allProductsGroup, ...categoryGroups];
}
