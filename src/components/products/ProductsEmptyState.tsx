import { AlertCircle, PackageSearch } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RetryButton } from "@/components/ui/retry-button";

const actionButtonClass =
  "h-11 gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function ProductsEmptyState({
  hasFilters,
}: {
  readonly hasFilters: boolean;
}) {
  return (
    <div className="mt-6 flex flex-col items-center rounded-2xl border border-border/80 bg-card px-6 py-14 text-center shadow-soft">
      <span className="flex size-14 items-center justify-center rounded-full border border-terracotta/20 bg-cream-light text-terracotta shadow-soft">
        <PackageSearch aria-hidden="true" className="size-6" strokeWidth={1.7} />
      </span>
      <h2 className="mt-5 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
        {hasFilters ? "No products match your filters" : "No products yet"}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        {hasFilters
          ? "Try adjusting your search, category, or price range to discover more handmade pieces."
          : "Our makers are preparing new handmade pieces. Please check back soon."}
      </p>
      {hasFilters ? (
        <Button asChild className={`mt-6 ${actionButtonClass}`}>
          <Link href="/products">Clear all filters</Link>
        </Button>
      ) : null}
    </div>
  );
}

export function ProductsErrorState() {
  return (
    <div
      role="alert"
      className="mt-10 flex flex-col items-center rounded-2xl border border-terracotta/20 bg-cream-light px-6 py-14 text-center shadow-soft"
    >
      <span className="flex size-14 items-center justify-center rounded-full border border-terracotta/20 bg-terracotta/5 text-terracotta">
        <AlertCircle aria-hidden="true" className="size-6" strokeWidth={1.7} />
      </span>
      <h2 className="mt-5 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
        Couldn&apos;t load products
      </h2>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        Something went wrong while fetching the product collection. Please try
        again in a moment.
      </p>
      <RetryButton className="mt-6" />
    </div>
  );
}
