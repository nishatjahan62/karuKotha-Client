import { PRODUCT_PAGE_SIZE } from "@/constants/products";

export function ProductsExplorerSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading products</span>

      <div
        aria-hidden="true"
        className="mt-10 rounded-2xl border border-border/80 bg-card p-4 shadow-soft sm:p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="space-y-2">
              <div className="h-3 w-20 animate-pulse rounded-full bg-cream-dark" />
              <div className="h-11 w-full animate-pulse rounded-full bg-cream-dark" />
            </div>
          ))}
          <div className="flex items-end">
            <div className="h-11 w-full animate-pulse rounded-full bg-cream-dark" />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
      >
        {Array.from({ length: PRODUCT_PAGE_SIZE }, (_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft"
          >
            <div className="aspect-[4/3] animate-pulse bg-cream-dark" />
            <div className="space-y-3 px-4 pt-4 sm:px-5 sm:pt-5">
              <div className="h-5 w-4/5 animate-pulse rounded-full bg-cream-dark" />
              <div className="h-4 w-full animate-pulse rounded-full bg-cream-dark" />
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-cream-dark" />
              <div className="mt-4 h-7 w-28 animate-pulse rounded-full bg-cream-dark" />
            </div>
            <div className="px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
              <div className="h-11 w-full animate-pulse rounded-full bg-cream-dark" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
