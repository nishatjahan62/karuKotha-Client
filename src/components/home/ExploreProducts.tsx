import { AlertCircle, ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ExploreProductCardSkeleton } from "@/components/home/ExploreProductCard";
import { ExploreProductsBrowser } from "@/components/home/ExploreProductsBrowser";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RetryButton } from "@/components/ui/retry-button";
import { getCategories, getProducts } from "@/lib/catalog";
import type { Category, ProductDetails } from "@/types/catalog";

const FEATURED_CATEGORY_SLUGS = [
  "nakshi-kantha",
  "bamboo-cane",
  "clay-pottery",
  "gypsum-resin",
] as const;

const PRODUCT_LIMIT = 4;

function ExploreSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading categories and products</span>

      <div
        aria-hidden="true"
        className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
      >
        {FEATURED_CATEGORY_SLUGS.map((slug) => (
          <div
            key={slug}
            className="h-11 w-32 animate-pulse rounded-full bg-cream-dark sm:w-36"
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
      >
        {Array.from({ length: PRODUCT_LIMIT }, (_, index) => (
          <ExploreProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

function ExploreErrorState() {
  return (
    <div
      role="alert"
      className="mt-8 flex flex-col items-center rounded-2xl border border-terracotta/20 bg-cream-light px-6 py-12 text-center shadow-soft sm:mt-10"
    >
      <span className="flex size-12 items-center justify-center rounded-full border border-terracotta/20 bg-terracotta/5 text-terracotta">
        <AlertCircle aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
        Couldn&apos;t load categories
      </h3>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        Something went wrong while fetching the craft categories. Please try
        again in a moment.
      </p>
      <RetryButton className="mt-6" />
    </div>
  );
}

function ExploreEmptyState() {
  return (
    <div className="mt-8 flex flex-col items-center rounded-2xl border border-border/80 bg-cream-light px-6 py-12 text-center shadow-soft sm:mt-10">
      <span className="flex size-12 items-center justify-center rounded-full border border-border bg-cream-dark/60 text-muted-foreground">
        <FolderOpen aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
        Categories are coming soon
      </h3>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        New handmade categories are being prepared by our makers. In the
        meantime, you can browse everything available.
      </p>
    </div>
  );
}

async function ExploreContent() {
  let categories: Category[];

  try {
    categories = await getCategories();
  } catch {
    return <ExploreErrorState />;
  }

  const orderedCategories = FEATURED_CATEGORY_SLUGS.map((slug) =>
    categories.find((category) => category.slug === slug),
  ).filter((category): category is Category => category !== undefined);

  if (orderedCategories.length === 0) {
    return <ExploreEmptyState />;
  }

  const initialCategory = orderedCategories[0];
  let initialProducts: ProductDetails[] | undefined;

  try {
    const result = await getProducts({
      categoryId: initialCategory.id,
      page: 1,
      limit: PRODUCT_LIMIT,
      sort: "newest",
    });
    initialProducts = result.products.slice(0, PRODUCT_LIMIT);
  } catch {
    initialProducts = undefined;
  }

  return (
    <ExploreProductsBrowser
      categories={orderedCategories}
      initialCategoryId={initialCategory.id}
      initialProducts={initialProducts}
    />
  );
}

export function ExploreProducts() {
  return (
    <section
      id="explore-creations"
      aria-labelledby="explore-creations-heading"
      className="border-t border-border/70 bg-cream"
    >
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="h-7 border-terracotta/25 bg-cream-light px-3.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-terracotta uppercase shadow-soft"
          >
            Shop by Craft
          </Badge>

          <h2
            id="explore-creations-heading"
            className="mt-4 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.5rem]"
          >
            Explore Handmade Creations
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Find something special, made by independent creators.
          </p>
        </div>

        <Suspense fallback={<ExploreSkeleton />}>
          <ExploreContent />
        </Suspense>

        <div className="mt-10 flex justify-center">
          <Button
            asChild
            className="group h-12 gap-2 rounded-full bg-primary px-7 text-sm font-semibold tracking-wide text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Link href="/products">
              View All Products
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
