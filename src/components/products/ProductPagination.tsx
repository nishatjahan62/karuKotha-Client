import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { DEFAULT_PRODUCT_SORT } from "@/constants/products";
import { cn } from "@/lib/utils";
import type { Pagination, ProductSort } from "@/types/catalog";

interface ProductPaginationProps {
  readonly pagination: Pagination;
  readonly filters: {
    readonly search: string;
    readonly category: string;
    readonly minPrice: number | undefined;
    readonly maxPrice: number | undefined;
    readonly sort: ProductSort;
  };
}

const pageLinkClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-cream-light text-sm font-medium text-charcoal shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/40 hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function getPageItems(
  currentPage: number,
  totalPages: number,
): readonly (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);

  const sortedPages = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: (number | "ellipsis")[] = [];

  sortedPages.forEach((page, index) => {
    const previousPage = sortedPages[index - 1];

    if (previousPage !== undefined && page - previousPage > 1) {
      items.push("ellipsis");
    }

    items.push(page);
  });

  return items;
}

export function ProductPagination({
  pagination,
  filters,
}: ProductPaginationProps) {
  if (pagination.totalPages <= 1) return null;

  const { page, totalPages } = pagination;

  const buildPageHref = (targetPage: number) => {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.category) params.set("category", filters.category);
    if (filters.minPrice !== undefined) {
      params.set("minPrice", String(filters.minPrice));
    }
    if (filters.maxPrice !== undefined) {
      params.set("maxPrice", String(filters.maxPrice));
    }
    if (filters.sort !== DEFAULT_PRODUCT_SORT) {
      params.set("sort", filters.sort);
    }
    if (targetPage > 1) params.set("page", String(targetPage));

    const query = params.toString();
    return query ? `/products?${query}` : "/products";
  };

  const pageItems = getPageItems(page, totalPages);

  return (
    <nav
      aria-label="Product pagination"
      className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row"
    >
      <p className="text-sm text-muted-foreground">
        Page <span className="font-semibold text-charcoal">{page}</span> of{" "}
        <span className="font-semibold text-charcoal">{totalPages}</span>
      </p>

      <div className="flex items-center gap-1.5">
        {page > 1 ? (
          <Link
            href={buildPageHref(page - 1)}
            aria-label="Go to previous page"
            className={cn(
              pageLinkClass,
              "w-auto gap-1.5 rounded-full px-4",
            )}
          >
            <ChevronLeft
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.9}
            />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className={cn(
              pageLinkClass,
              "w-auto gap-1.5 rounded-full px-4 pointer-events-none opacity-45",
            )}
          >
            <ChevronLeft
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.9}
            />
            <span className="hidden sm:inline">Previous</span>
          </span>
        )}

        <div className="hidden items-center gap-1.5 sm:flex">
          {pageItems.map((item, index) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="inline-flex size-10 items-center justify-center text-sm text-muted-foreground"
              >
                &hellip;
              </span>
            ) : (
              <Link
                key={item}
                href={buildPageHref(item)}
                aria-label={`Go to page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={cn(
                  pageLinkClass,
                  item === page &&
                    "border-transparent bg-primary text-primary-foreground hover:border-transparent hover:text-primary-foreground",
                )}
              >
                {item}
              </Link>
            ),
          )}
        </div>

        {page < totalPages ? (
          <Link
            href={buildPageHref(page + 1)}
            aria-label="Go to next page"
            className={cn(
              pageLinkClass,
              "w-auto gap-1.5 rounded-full px-4",
            )}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.9}
            />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className={cn(
              pageLinkClass,
              "w-auto gap-1.5 rounded-full px-4 pointer-events-none opacity-45",
            )}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.9}
            />
          </span>
        )}
      </div>
    </nav>
  );
}
