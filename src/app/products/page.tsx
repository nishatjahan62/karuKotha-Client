import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductPagination } from "@/components/products/ProductPagination";
import {
  ProductsEmptyState,
  ProductsErrorState,
} from "@/components/products/ProductsEmptyState";
import { ProductsExplorerSkeleton } from "@/components/products/ProductsExplorerSkeleton";
import { Badge } from "@/components/ui/badge";
import {
  DEFAULT_PRODUCT_SORT,
  PRODUCT_PAGE_SIZE,
  PRODUCT_SORT_OPTIONS,
} from "@/constants/products";
import { getCategories, getProducts } from "@/lib/catalog";
import type {
  Category,
  ProductListResult,
  ProductSort,
} from "@/types/catalog";

export const metadata: Metadata = {
  title: "All Products | KaruKotha",
  description:
    "Explore handmade crafts and traditional artistry from independent creators and small businesses.",
};

interface ProductsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function getSingleValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function parsePrice(value: string): number | undefined {
  if (!value) return undefined;

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return undefined;

  return parsed;
}

function parsePage(value: string): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

function parseSort(value: string): ProductSort {
  return PRODUCT_SORT_OPTIONS.some((option) => option.value === value)
    ? (value as ProductSort)
    : DEFAULT_PRODUCT_SORT;
}

async function ProductsCatalog({
  searchParams,
}: {
  readonly searchParams: ProductsPageProps["searchParams"];
}) {
  const params = await searchParams;

  const search = getSingleValue(params.search).trim();
  const categoryId = getSingleValue(params.category).trim();
  const sort = parseSort(getSingleValue(params.sort).trim());
  const page = parsePage(getSingleValue(params.page).trim());

  let minPrice = parsePrice(getSingleValue(params.minPrice).trim());
  let maxPrice = parsePrice(getSingleValue(params.maxPrice).trim());

  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice > maxPrice
  ) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  let categories: Category[];
  let result: ProductListResult;

  try {
    [categories, result] = await Promise.all([
      getCategories(),
      getProducts({
        page,
        limit: PRODUCT_PAGE_SIZE,
        search: search || undefined,
        categoryId: categoryId || undefined,
        minPrice,
        maxPrice,
        sort,
      }),
    ]);
  } catch {
    return <ProductsErrorState />;
  }

  const { products, pagination } = result;
  const hasFilters = Boolean(
    search ||
      categoryId ||
      minPrice !== undefined ||
      maxPrice !== undefined ||
      sort !== DEFAULT_PRODUCT_SORT ||
      page > 1,
  );
  const filterKey = [
    search,
    categoryId,
    minPrice ?? "",
    maxPrice ?? "",
    sort,
  ].join("|");

  const rangeStart =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const rangeEnd = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

  return (
    <>
      <ProductFilters
        key={filterKey}
        categories={categories}
        values={{
          search,
          category: categoryId,
          minPrice: minPrice?.toString() ?? "",
          maxPrice: maxPrice?.toString() ?? "",
          sort,
        }}
      />

      {products.length > 0 ? (
        <>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-charcoal">
                {rangeStart}–{rangeEnd}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-charcoal">
                {pagination.total}
              </span>{" "}
              {pagination.total === 1 ? "product" : "products"}
            </p>
            <p className="text-xs text-muted-foreground">
              Page {pagination.page} of {Math.max(pagination.totalPages, 1)}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {products.map((details) => (
              <ProductCard key={details.product.id} {...details} />
            ))}
          </div>

          <ProductPagination
            pagination={pagination}
            filters={{
              search,
              category: categoryId,
              minPrice,
              maxPrice,
              sort,
            }}
          />
        </>
      ) : (
        <ProductsEmptyState hasFilters={hasFilters} />
      )}
    </>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <main className="bg-cream pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="h-7 border-terracotta/25 bg-cream-light px-3.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-terracotta uppercase shadow-soft"
          >
            Shop Collection
          </Badge>

          <h1 className="mt-4 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.5rem]">
            All Handmade Products
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Browse traditional and contemporary crafts, each made by hand with
            care.
          </p>
        </div>

        <Suspense fallback={<ProductsExplorerSkeleton />}>
          <ProductsCatalog searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
